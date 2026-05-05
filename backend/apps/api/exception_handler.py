from django.http import HttpResponse
from django.shortcuts import render
from rest_framework.views import exception_handler
from rest_framework.exceptions import NotAuthenticated, AuthenticationFailed

def custom_exception_handler(exc, context):
    # Спочатку даємо DRF зробити свою роботу
    response = exception_handler(exc, context)

    # Якщо помилка пов'язана з авторизацією і клієнт хоче HTML (браузер)
    if isinstance(exc, (NotAuthenticated, AuthenticationFailed)):
        request = context.get('request')
        # Перевіряємо, чи клієнт очікує HTML (текст/html)
        if request and 'text/html' in request.headers.get('Accept', ''):
            return render(request, '404.html', status=403)

    return response