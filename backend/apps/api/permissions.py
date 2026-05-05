from rest_framework.permissions import BasePermission
from django.http import Http404


class IsAuthenticatedOr404(BasePermission):
    """
    Якщо користувач не залогінений — показує 404 замість 403.
    """
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            raise Http404("Сторінку не знайдено")
        return True