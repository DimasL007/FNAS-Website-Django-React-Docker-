from django import forms
from .models import FeedbackMessage

class FeedbackForm(forms.ModelForm):
    class Meta:
        model = FeedbackMessage
        fields = ['name', 'email', 'message_type', 'message']
        widgets = {
            'name': forms.TextInput(attrs={'placeholder': "Ваше ім'я"}),
            'email': forms.EmailInput(attrs={'placeholder': 'your@email.com'}),
            'message': forms.Textarea(attrs={'placeholder': 'Ваше повідомлення...', 'rows': 5}),
        }
