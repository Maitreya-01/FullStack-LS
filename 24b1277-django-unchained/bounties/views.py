import logging

from django.conf import settings
from django.core.cache import cache
from rest_framework import generics, status, viewsets
from rest_framework.exceptions import Throttled
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import exception_handler as drf_exception_handler
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .models import Bounty
from .permissions import IsOwner
from .serializers import BountySerializer, RegisterSerializer
from .throttles import AuthRateThrottle

logger = logging.getLogger(__name__)


def wild_west_exception_handler(exc, context):
    """
    Wraps DRF's default exception handler so unexpected server errors
    don't leak stack traces / internal details to the client — the
    outside world just sees a flat, boring message. Expected API errors
    (validation, permission, auth, throttling) still return their normal
    DRF-shaped responses.
    """
    response = drf_exception_handler(exc, context)

    if response is None:
        # Something we didn't anticipate blew up — log it for us,
        # tell the client nothing more than "something went wrong".
        logger.exception('Unhandled exception in the sheriff\'s office')
        return Response(
            {'detail': 'Something went sideways in the sheriff\'s office.'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

    return response


def _bounty_list_cache_key(user_id):
    return f'bounty-list:user:{user_id}'


class RegisterView(generics.CreateAPIView):
    """POST /api/auth/register/ — open a new account in town."""

    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]
    throttle_classes = [AuthRateThrottle]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(
            {'id': user.id, 'username': user.username},
            status=status.HTTP_201_CREATED,
        )


class ThrottledTokenObtainPairView(TokenObtainPairView):
    """POST /api/auth/login/ — throttled to slow down guessed passwords."""

    throttle_classes = [AuthRateThrottle]


class ThrottledTokenRefreshView(TokenRefreshView):
    """POST /api/auth/refresh/ — also throttled, same reasoning."""

    throttle_classes = [AuthRateThrottle]


class BountyViewSet(viewsets.ModelViewSet):
    """
    /api/bounties/ and /api/bounties/<id>/

    A user only ever sees their own wanted posters. The queryset is
    always scoped to request.user, and IsOwner double-checks on any
    single-object operation — so even a guessed/incremented ID never
    resolves to someone else's claim.
    """

    serializer_class = BountySerializer
    permission_classes = [IsAuthenticated, IsOwner]

    def get_queryset(self):
        return Bounty.objects.filter(owner=self.request.user)

    # ---- caching (bonus) -------------------------------------------------
    #
    # The list endpoint is the read-heavy one, so it's the one we cache.
    # Cache key is scoped per-user (nobody ever sees another user's cached
    # page). Any write (create/update/delete) invalidates that user's
    # cached entry immediately, so the cache never serves stale data.

    def list(self, request, *args, **kwargs):
        cache_key = _bounty_list_cache_key(request.user.id)
        cached = cache.get(cache_key)
        if cached is not None:
            return Response(cached)

        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=True)
        cache.set(cache_key, serializer.data, settings.BOUNTY_LIST_CACHE_TTL)
        return Response(serializer.data)

    def _invalidate_list_cache(self, user_id):
        cache.delete(_bounty_list_cache_key(user_id))

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
        self._invalidate_list_cache(self.request.user.id)

    def perform_update(self, serializer):
        serializer.save()
        self._invalidate_list_cache(self.request.user.id)

    def perform_destroy(self, instance):
        owner_id = instance.owner_id
        instance.delete()
        self._invalidate_list_cache(owner_id)
