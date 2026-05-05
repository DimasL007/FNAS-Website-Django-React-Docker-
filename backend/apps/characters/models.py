from django.db import models

class Character(models.Model):
    name = models.CharField(max_length=100, verbose_name="Ім'я")
    description = models.TextField(verbose_name='Опис')
    history = models.TextField(blank=True, verbose_name='Історія')
    image = models.ImageField(upload_to='characters/', blank=True, verbose_name='Зображення')
    is_antagonist = models.BooleanField(default=False, verbose_name='Антагоніст')
    priority = models.IntegerField(default=0, verbose_name='Пріоритет')  # ← додай

    class Meta:
        ordering = ['-priority', 'name']  # ← зміни сортування
        verbose_name = 'Персонаж'
        verbose_name_plural = 'Персонажі'

    def __str__(self):
        return self.name