**English** | [Українська](README.uk.md)

# React-Weather

A weather lookup web app built with React, TypeScript, Chakra UI, Material UI icons, Framer Motion, and the OpenWeatherMap API.

## Features

- City weather search via OpenWeatherMap (`/data/2.5/weather`, metric units, English)
- Client-side caching helper (`src/utils/cache.tsx`)
- API key read from environment variable (`REACT_APP_API`)
- Styled with Chakra UI v3, MUI icons, and Framer Motion animations

## Tech Stack

- React 19, TypeScript 5.8, Create React App (`react-scripts`)
- Chakra UI, Material UI, Emotion, Framer Motion
- Axios, React Router v7
- Jest & React Testing Library

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file with your OpenWeatherMap API key:
   ```env
   REACT_APP_API=your_openweathermap_api_key
   ```
3. Run the development server:
   ```bash
   npm start
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## License

[MIT](LICENSE) © 2026 Yaroslav Volkivskyi
