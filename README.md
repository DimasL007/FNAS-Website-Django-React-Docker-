# Five Nights At Stickman — Website

Офіційний вебсайт гри Five Nights At Stickman (FNAS).
Пародія на FNAF.
Поточна версія гри: v1.24.1

---

## Структура проєкту

```
Five Nights At Stickman (Site)/
├── backend/
│   ├── apps/
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── serializers.py
│   │   │   ├── urls.py
│   │   │   └── views.py
│   │   ├── characters/
│   │   │   ├── migrations/
│   │   │   ├── __init__.py
│   │   │   ├── admin.py
│   │   │   ├── models.py
│   │   │   ├── urls.py
│   │   │   └── views.py
│   │   ├── feedback/
│   │   │   ├── migrations/
│   │   │   ├── __init__.py
│   │   │   ├── admin.py
│   │   │   ├── forms.py
│   │   │   ├── models.py
│   │   │   ├── urls.py
│   │   │   └── views.py
│   │   ├── gallery/
│   │   │   ├── migrations/
│   │   │   ├── __init__.py
│   │   │   ├── admin.py
│   │   │   ├── models.py
│   │   │   ├── urls.py
│   │   │   └── views.py
│   │   └── news/
│   │       ├── migrations/
│   │       ├── __init__.py
│   │       ├── admin.py
│   │       ├── models.py
│   │       ├── urls.py
│   │       └── views.py
│   ├── fnas/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── views.py
│   │   └── wsgi.py
│   ├── templates/
│   │   ├── characters/
│   │   │   └── character_list.html
│   │   ├── feedback/
│   │   │   ├── feedback.html
│   │   │   └── success.html
│   │   ├── gallery/
│   │   │   └── gallery.html
│   │   ├── news/
│   │   │   └── news_list.html
│   │   ├── 404.html
│   │   ├── base.html
│   │   └── index.html
│   ├── manage.py
│   └── requirements.txt
├── docker/
│   ├── backend.Dockerfile
│   └── nginx.Dockerfile
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── 16.png
│   │   └── 32.png
│   └── js/
├── .env
├── .env.example
├── .gitignore
├── docker-compose.yml
├── nginx.conf
└── README.md
```

---

## Технологічний стек

| Компонент     | Технологія                  |
|---------------|-----------------------------|
| Backend       | Python 3.11 + Django 4.2    |
| База даних    | PostgreSQL 15               |
| Веб-сервер    | Nginx 1.25                  |
| WSGI сервер   | Gunicorn                    |
| API           | Django REST Framework 3.14  |
| Документація  | Swagger UI (drf-yasg)       |
| Контейнери    | Docker + Docker Compose     |
| Шрифт         | Press Start 2P (Google Fonts)|

---

## Змінні середовища (.env)

```env
# Django
SECRET_KEY=example
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# PostgreSQL
POSTGRES_DB=exampleDataBase
POSTGRES_USER=UserAdminDataBaseProjectExample
POSTGRES_PASSWORD=examplepasswordproject
POSTGRES_HOST=db
POSTGRES_PORT=5432
```

---

## Запуск проєкту

### Перший запуск

```bash
# 1. Зібрати і запустити контейнери
docker-compose up --build

# 2. Виконати міграції (в окремому терміналі)
docker-compose exec web python manage.py makemigrations news characters gallery feedback
docker-compose exec web python manage.py migrate

# 3. Створити адміністратора
docker-compose exec web python manage.py createsuperuser
```

### Звичайний запуск

```bash
docker-compose up
```

### Зупинка

```bash
docker-compose down
```

### Зупинка з видаленням даних (volumes)

```bash
docker-compose down -v
```

---

## Перевірка працездатності

| URL | Що відкривається |
|-----|-----------------|
| http://localhost | Головна сторінка сайту |
| http://localhost/news/ | Новини та оновлення |
| http://localhost/characters/ | Персонажі гри |
| http://localhost/gallery/ | Медіагалерея |
| http://localhost/feedback/ | Форма зворотного зв'язку |
| http://localhost/admin/ | Адмін-панель Django |
| http://localhost/api/ | REST API |
| http://localhost/api/swagger/ | Swagger UI документація |
| http://localhost/api/redoc/ | ReDoc документація |

---

## API документація

### Відкрити Swagger UI

```
http://localhost/api/swagger/
```

### Доступні endpoints

| Метод | URL                   | Опис                    | Відповідь |
|-------|-----------------------|-------------------------|-----------|
| GET | /api/characters/      | Список всіх персонажів  | 200 |
| GET | /api/characters/{id}/ | Один персонаж           | 200 / 404 |
| POST | /api/characters/      | Створити персонажа      | 201 / 400 |
| PUT | /api/characters/{id}/ | Оновити персонажа       | 200 / 400 |
| PATCH | /api/characters/{id}/ | Частково оновити        | 200 / 400 |
| DELETE | /api/characters/{id}/ | Видалити персонажа      | 204 / 404 |
| GET | /api/news/            | Список новин            | 200 |
| GET | /api/news/{id}/       | Одна новина             | 200 / 404 |
| POST | /api/news/            | Створити новину         | 201 / 400 |
| PUT | /api/news/{id}/       | Оновити новину          | 200 / 400 |
| PATCH | /api/news/{id}/       | Частково оновити новину | 200 / 400 |
| DELETE | /api/news/{id}/       | Видалити новину         | 204 / 404 |
| GET | /api/gallery/         | Список зображень        | 200 |
| GET | /api/gallery/{id}/    | Одне зображення         | 200 / 404 |
| POST | /api/gallery/         | Додати зображення       | 201 / 400 |
| PUT | /api/gallery/{id}/    | Оновити зображення      | 200 / 400 |
| PATCH | /api/gallery/{id}/    | Оновити зображення      | 200 / 400 |
| DELETE | /api/gallery/{id}/    | Видалити зображення     | 204 / 404 |
| GET | /api/feedback/        | Список звернень         | 200 |
| GET | /api/feedback/{id}/   | Одне звернення          | 200 / 404 |
| POST | /api/feedback/        | Надіслати звернення     | 201 / 400 |
| PUT | /api/feedback/{id}/   | Оновити новину          | 200 / 400 |
| PATCH | /api/feedback/{id}/   | Частково оновити новину | 200 / 400 |
| DELETE | /api/feedback/{id}/   | Видалити новину         | 204 / 404 |


### Серіалізатори

- CharacterSerializer — модель Character (name, description, history, image, is_antagonist)
- NewsPostSerializer — модель NewsPost (title, content, created_at, is_published)
- GalleryImageSerializer — модель GalleryImage (title, image, uploaded_at)
- FeedbackMessageSerializer — модель FeedbackMessage (name, email, message_type, message, sent_at, is_read)

### Приклади запитів

**1. Отримати список персонажів:**
```
GET http://localhost/api/characters/
```
Відповідь (200 OK):
```json
[
  {
    "id": 1,
    "name": "example",
    "description": "example.",
    "history": "...",
    "image": "/media/characters/example.jpg",
    "is_antagonist": true
  }
]
```

**2. Отримати одного персонажа:**
```
GET http://localhost/api/characters/1/
```
Відповідь (200 OK):
```json
{
    "id": 1,
    "name": "example",
    "description": "example.",
    "history": "...",
    "image": "/media/characters/example.jpg",
    "is_antagonist": true
}
```

**3. Надіслати зворотній зв'язок:**
```
POST http://localhost/api/feedback/
Content-Type: application/json

{
  "name": "example",
  "email": "test@test.com",
  "message_type": "bug",
  "message": "Знайшов баг на 5 ночі, генератор не реагує на двері"
}
```
Відповідь (201 Created):
```json
{
  "id": 1,
  "name": "example",
  "email": "test@test.com",
  "message_type": "bug",
  "message": "Знайшов баг на 5 ночі...",
  "sent_at": "2026-01-01T12:00:00Z",
  "is_read": false
}
```

---

## Docker Compose сервіси

```yaml
services:
  db:        # PostgreSQL 15 + volume db_data
  web:       # Django + Gunicorn, depends_on: db
  nginx:     # Nginx reverse proxy, depends_on: web

volumes:
  db_data:       # дані PostgreSQL (зберігаються після перезапуску)
  media_files:   # завантажені зображення
  static_files:  # зібрані статичні файли
```

---

## Про гру

Five Nights At Stickman (FNAS) - пародія на FNAF.
Версія: v1.24.1 | Платформа: PC (Windows)

Персонажі: Mainly Stick, Red Stick, A Little Maniac,
           A Cold Ghost, Golden Stick, White Stick

Завантажити: https://gamejolt.com/games/FNAS/581880