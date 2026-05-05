from django.contrib import admin
from .models import Character

@admin.register(Character)
class CharacterAdmin(admin.ModelAdmin):
    list_display = ['name', 'priority', 'is_antagonist']
    list_editable = ['priority']  # ← можна змінювати прямо в списку
    ordering = ['-priority', 'name']
