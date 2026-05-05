from django.urls import path, include
from rest_framework.routers import DefaultRouter
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from rest_framework import permissions
from .permissions import IsAuthenticatedOr404

from .views import (
    CharacterViewSet,
    NewsPostViewSet,
    FeedbackMessageViewSet,
    GalleryImageViewSet,
)

# Router для автоматичного створення URL
router = DefaultRouter()
router.register(r'characters', CharacterViewSet)
router.register(r'news', NewsPostViewSet)
router.register(r'feedback', FeedbackMessageViewSet)
router.register(r'gallery', GalleryImageViewSet)

# Swagger UI
schema_view = get_schema_view(
    openapi.Info(
        title="FNAS API",
        default_version='Alphav1.1',
    ),
    public=False,
    permission_classes=[IsAuthenticatedOr404],
)

urlpatterns = [
    path('', include(router.urls)),
    path('swagger/', schema_view.with_ui('swagger', cache_timeout=0), name='swagger-ui'),
    path('redoc/', schema_view.with_ui('redoc', cache_timeout=0), name='redoc'),
]