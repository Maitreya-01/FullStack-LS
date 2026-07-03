from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    BountyViewSet,
    RegisterView,
    ThrottledTokenObtainPairView,
    ThrottledTokenRefreshView,
)

router = DefaultRouter()
router.register(r'bounties', BountyViewSet, basename='bounty')

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='auth-register'),
    path('auth/login/', ThrottledTokenObtainPairView.as_view(), name='auth-login'),
    path('auth/refresh/', ThrottledTokenRefreshView.as_view(), name='auth-refresh'),
    path('', include(router.urls)),
]
