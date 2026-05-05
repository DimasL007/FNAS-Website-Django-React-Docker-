from django.db import models

class NewsPost(models.Model):
    title = models.CharField(max_length=200, verbose_name='Заголовок')
    content = models.TextField(verbose_name='Текст')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='Дата публікації')
    is_published = models.BooleanField(default=True, verbose_name='Опубліковано')
    priority = models.IntegerField(default=0, verbose_name='Пріоритет')  # ← додай це поле

    class Meta:
        ordering = ['-priority', '-created_at']  # ← зміни сортування
        verbose_name = 'Новина'
        verbose_name_plural = 'Новини'

    def __str__(self):
        return self.title
