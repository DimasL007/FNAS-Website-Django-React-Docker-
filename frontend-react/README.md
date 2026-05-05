# FNAS Frontend (React)

Фронтенд-додаток для сайту гри Five Nights At Stickman. React + Vite + React Router.

## Як запустити

1. Переконатися, що встановлена Node.js:
   node --version
   npm --version
   Якщо не працює — скачати з https://nodejs.org.

2. Перейти в папку проєкту:
   cd frontend-react

3. Встановити залежності:
   npm install

4. Запустити сервер:
   npm run dev

5. Відкрити в браузері: http://localhost:5173

6. Зупинити сервер: Ctrl + C у терміналі.

## Структура проєкту

```
frontend-react/
├── node_modules/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   └── Navbar.jsx              ← меню навігації
│   ├── pages/
│   │   ├── Characters.jsx          ← персонажі
│   │   ├── Contact.jsx             ← контакти
│   │   ├── Gallery.jsx             ← галерея
│   │   ├── Home.jsx                ← головна сторінка
│   │   ├── News.jsx                ← новини
│   │   └── NotFound.jsx            ← 404
│   ├── App.css
│   ├── App.jsx                     ← головний компонент із маршрутами
│   ├── index.css
│   └── main.jsx                    ← точка входу
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Маршрути

| URL | Сторінка | Файл |
|-----|----------|------|
| / | Головна | Home.jsx |
| /characters | Персонажі | Characters.jsx |
| /news | Новини | News.jsx |
| /gallery | Галерея | Gallery.jsx |
| /contact | Контакти | Contact.jsx |
| * (все інше) | 404 | NotFound.jsx |

## Опис сторінок

### Головна (/)
Назва гри, опис, кнопка «Завантажити гру» (веде на GameJolt), версія гри.

### Персонажі (/characters)
6 карток із заглушками фото, іменами та описами персонажів.

### Новини (/news)
Список новин із заголовками, датами та текстом (статичні дані).

### Галерея (/gallery)
Сітка зображень із підписами (заглушки).

### Контакти (/contact)
Форма зворотного зв'язку: ім'я, email, тип звернення, повідомлення, кнопка «Надіслати».

### 404 (*)
Повідомлення «Сторінку не знайдено» та кнопка «На головну».

## Технології

- React 18
- Vite
- React Router DOM

## Примітка

Усі дані на сторінках — статичні заглушки. У реальному проєкті вони б завантажувалися через API з Django-сервера.