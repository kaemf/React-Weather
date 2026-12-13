[English](README.md) | **Українська**

# React-Weather

Вебзастосунок для пошуку погоди на React, TypeScript, Chakra UI, Material UI icons, Framer Motion та OpenWeatherMap API.

## Можливості

- Пошук погоди за містом через OpenWeatherMap (`/data/2.5/weather`, метричні одиниці)
- Клієнтський модуль кешування (`src/utils/cache.tsx`)
- API-ключ береться зі змінної оточення (`REACT_APP_API`)
- Інтерфейс на Chakra UI v3, іконках MUI та анімаціях Framer Motion

## Стек

- React 19, TypeScript 5.8, Create React App (`react-scripts`)
- Chakra UI, Material UI, Emotion, Framer Motion
- Axios, React Router v7
- Jest & React Testing Library

## Запуск

1. Встановіть залежності:
   ```bash
   npm install
   ```
2. Створіть файл `.env` із ключем OpenWeatherMap API:
   ```env
   REACT_APP_API=your_openweathermap_api_key
   ```
3. Запустіть dev-сервер:
   ```bash
   npm start
   ```
4. Збірка для продакшену:
   ```bash
   npm run build
   ```

## Ліцензія

[MIT](LICENSE) © 2026 Yaroslav Volkivskyi
