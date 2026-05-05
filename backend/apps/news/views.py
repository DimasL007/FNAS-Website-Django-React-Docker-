from django.shortcuts import render
from .models import NewsPost

def news_list(request):
    posts = NewsPost.objects.filter(is_published=True)
    return render(request, 'news/news_list.html', {'posts': posts})

def index(request):
    latest_posts = NewsPost.objects.filter(is_published=True)[:3]
    return render(request, 'index.html', {'latest_posts': latest_posts})
