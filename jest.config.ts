module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  moduleNameMapper: {
    '^externals(.*)$': '<rootDir>/src/externals$1',
    '^services(.*)$': '<rootDir>/src/services$1',
    '^errors(.*)$': '<rootDir>/src/errors$1',
    '^utils(.*)$': '<rootDir>/src/utils$1',
    '^realtime(.*)$': '<rootDir>/src/realtime$1',
    '^shared(.*)$': '<rootDir>/src/shared$1',
  },
};
