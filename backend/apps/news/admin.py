from django.contrib import admin
from .models import NewsPost

@admin.register(NewsPost)
class NewsPostAdmin(admin.ModelAdmin):
    list_display = ['title', 'priority', 'created_at', 'is_published']
    list_editable = ['priority']  # ← тепер пріоритет можна міняти прямо в списку новин
    ordering = ['-priority', '-created_at']