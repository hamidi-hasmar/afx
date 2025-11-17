/** @type {import('ts-jest/dist/types').InitialOptionsTsJest} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom", // use jsdom for browser-like environment
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1", // handle Next.js alias "@/"
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};
