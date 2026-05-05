from django.db import models

class GalleryImage(models.Model):
    title = models.CharField(max_length=200, verbose_name='Назва')
    image = models.ImageField(upload_to='gallery/', verbose_name='Зображення')
    uploaded_at = models.DateTimeField(auto_now_add=True, verbose_name='Дата завантаження')
    priority = models.IntegerField(default=0, verbose_name='Пріоритет')  # ← додай

    class Meta:
        ordering = ['-priority', '-uploaded_at']  # ← зміни сортування
        verbose_name = 'Зображення'
        verbose_name_plural = 'Галерея'

    def __str__(self):
        return self.title