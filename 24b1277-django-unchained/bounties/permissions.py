from rest_framework.permissions import BasePermission


class IsOwner(BasePermission):
    """
    Just because you know the filing number doesn't mean the claim is
    yours. Only the bounty's owner may read, edit, or delete it.
    """

    message = "That claim isn't yours to cash, stranger."

    def has_object_permission(self, request, view, obj):
        return obj.owner_id == request.user.id
