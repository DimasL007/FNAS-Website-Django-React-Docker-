from django.contrib import admin
from .models import FeedbackMessage

@admin.register(FeedbackMessage)
class FeedbackMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'message_type', 'priority', 'sent_at', 'is_read']
    list_editable = ['priority', 'is_read']  # ← можна змінювати прямо в списку
    ordering = ['-priority', '-sent_at']
