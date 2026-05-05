from django.contrib import admin
from .models import GalleryImage

@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ['title', 'priority', 'uploaded_at']
    list_editable = ['priority']  # ← можна змінювати прямо в списку
    ordering = ['-priority', '-uploaded_at']
