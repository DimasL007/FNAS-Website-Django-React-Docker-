from rest_framework import viewsets, permissions
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from apps.characters.models import Character
from apps.news.models import NewsPost
from apps.feedback.models import FeedbackMessage
from apps.gallery.models import GalleryImage
from .permissions import IsAuthenticatedOr404

from .serializers import (
    CharacterSerializer,
    NewsPostSerializer,
    FeedbackMessageSerializer,
    GalleryImageSerializer,
)


class CharacterViewSet(viewsets.ModelViewSet):
    queryset = Character.objects.all()
    serializer_class = CharacterSerializer
    permission_classes = [IsAuthenticatedOr404]


class NewsPostViewSet(viewsets.ModelViewSet):
    queryset = NewsPost.objects.all()
    serializer_class = NewsPostSerializer
    permission_classes = [IsAuthenticatedOr404]


class FeedbackMessageViewSet(viewsets.ModelViewSet):
    queryset = FeedbackMessage.objects.all()
    serializer_class = FeedbackMessageSerializer
    permission_classes = [permissions.AllowAny]   # ← додай цей рядок


class GalleryImageViewSet(viewsets.ModelViewSet):
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImageSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    permission_classes = [IsAuthenticatedOr404]