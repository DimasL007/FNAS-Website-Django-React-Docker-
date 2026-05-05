from django.db import models

class FeedbackMessage(models.Model):
    TYPE_CHOICES = [
        ('bug', 'Репорт багу'),
        ('suggestion', 'Пропозиція'),
        ('other', 'Інше'),
    ]

    name = models.CharField(max_length=100, verbose_name="Ім'я")
    email = models.EmailField(verbose_name='Email')
    message_type = models.CharField(
        max_length=20,
        choices=TYPE_CHOICES,
        default='other',
        verbose_name='Тип звернення'
    )
    message = models.TextField(verbose_name='Повідомлення')
    sent_at = models.DateTimeField(auto_now_add=True, verbose_name='Дата надсилання')
    is_read = models.BooleanField(default=False, verbose_name='Прочитано')
    priority = models.IntegerField(default=0, verbose_name='Пріоритет')  # ← додай це поле

    class Meta:
        ordering = ['-priority', '-sent_at']  # ← зміни сортування
        verbose_name = 'Повідомлення'
        verbose_name_plural = 'Зворотний зв\'язок'

    def __str__(self):
        return f"{self.name} — {self.get_message_type_display()} ({self.sent_at:%d.%m.%Y})"
