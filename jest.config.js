module.exports = {
    // Чтобы игнорировать модули из node_modules (которые не нуждаются в трансформации)
    transformIgnorePatterns: [
      "/node_modules/(?!axios)/", // Это укажет Jest игнорировать только axios
    ],
    transform: {
      "^.+\\.(ts|tsx)$": "ts-jest", // Для TypeScript файлов
    },
  };
  