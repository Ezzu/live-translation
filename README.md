# Live Translation App

A real-time voice translation application that captures spoken sentences and translates them using AI. The application uses Web Speech Recognition API for voice input and Socket.IO for real-time bidirectional communication between the frontend and backend.

## Introduction

This full-stack application demonstrates modern web development practices with a focus on real-time communication, type safety, and clean architecture. The frontend is built with React and TypeScript, providing an intuitive interface for voice recording and translation display. The backend serves as a WebSocket server that processes translation requests through a service layer architecture.

**Key Features:**

- Real-time voice recognition using the Web Speech Recognition API
- Bidirectional real-time communication via Socket.IO
- Type-safe communication between frontend and backend using shared types
- Clean architecture with separation of concerns
- Comprehensive error handling and validation
- Internationalization support (i18n) ready
- Component-based UI with reusable patterns
- Unit testing for critical business logic

## Previews

<div align="center">
  <table>
    <tr>
      <td width="50%">
        <h3 align="center">Desktop View</h3>
        <img src="client/public/desktop-preview.png" alt="Desktop Preview" />
      </td>
      <td width="50%">
        <h3 align="center">Mobile View</h3>
        <img src="client/public/mobile-preview.png" alt="Mobile Preview" />
      </td>
    </tr>
  </table>
</div>

## Dependencies and Versions

### Backend Dependencies

**Runtime Dependencies:**

- **Node.js**: v18+ (tested with v22.21.1)
- **express**: ^5.2.1 - Web framework for the HTTP server
- **socket.io**: ^4.8.3 - Real-time bidirectional event-based communication
- **cors**: ^2.8.5 - Cross-Origin Resource Sharing middleware
- **dotenv**: ^17.2.3 - Environment variable management
- **random-words**: ^2.0.1 - Mock translation word generation
- **typescript**: ^5.9.3 - Static type checking

**Testing Dependencies:**

- **jest**: ^30.2.0 - Testing framework
- **ts-jest**: ^29.4.6 - TypeScript preprocessor for Jest
- **@types/jest**: ^30.0.0 - TypeScript definitions for Jest

**Development Dependencies:**

- **ts-node-dev**: ^2.0.0 - TypeScript execution with auto-reload
- **tsconfig-paths**: ^4.2.0 - Path mapping support for TypeScript
- **prettier**: ^3.7.4 - Code formatter
- **concurrently**: ^9.2.1 - Run multiple commands concurrently

### Frontend Dependencies

**Runtime Dependencies:**

- **react**: ^19.2.0 - UI library
- **react-dom**: ^19.2.0 - React DOM rendering
- **socket.io-client**: ^4.8.3 - Socket.IO client for real-time communication
- **react-intl**: ^8.0.10 - Internationalization framework
- **react-hot-toast**: ^2.6.0 - Toast notifications
- **react-icons**: ^5.5.0 - Icon library
- **@emotion/react**: ^11.14.0 - CSS-in-JS library
- **@emotion/styled**: ^11.14.1 - Styled components for Emotion

**Testing Dependencies:**

- **vitest**: ^4.0.16 - Fast unit test framework
- **@testing-library/react**: ^16.3.1 - React testing utilities
- **@testing-library/jest-dom**: ^6.9.1 - Custom Jest matchers for DOM
- **jsdom**: ^27.4.0 - JavaScript DOM implementation

**Build Tools:**

- **vite**: ^7.2.4 - Fast build tool and dev server
- **@vitejs/plugin-react**: ^5.1.2 - Vite plugin for React
- **typescript**: ~5.9.3 - Static type checking
- **eslint**: ^9.39.1 - Code linting

## Project Setup

### Prerequisites

- Node.js v18 or higher
- npm v9 or higher
- A modern browser with Web Speech Recognition API support (Chrome, Edge, Safari)

### Quick Setup (Automated)

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd live-translation
   ```

2. **Run the automated setup script**
   ```bash
   chmod +x scripts/setup.sh
   scripts/setup.sh
   ```

This script will:

- Check prerequisites (Node.js v18+, npm)
- Install all dependencies (backend and frontend)
- Set up environment variables
- Install git hooks
- Verify the setup
- Start the application automatically

### Manual Installation Steps

If you prefer to set up manually or need more control:

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd live-translation
   ```

2. **Install root dependencies**

   ```bash
   npm install
   ```

3. **Install client dependencies**

   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables**

   **Backend (.env in root):**

   ```bash
   cp .env.example .env
   ```

   Default configuration:

   ```
   PORT=4000
   ```

   **Frontend (client/.env):**

   ```bash
   cp client/.env.example client/.env
   ```

   Default configuration:

   ```
   VITE_API_URL=http://localhost:4000
   ```

5. **Start the application**

   **Option 1: Start both frontend and backend concurrently (recommended)**

   ```bash
   npm start
   ```

   This will start:
   - Backend server on `http://localhost:4000`
   - Frontend dev server on `http://localhost:5173`

   **Option 2: Start services separately**

   Terminal 1 (Backend):

   ```bash
   npm run dev
   ```

   Terminal 2 (Frontend):

   ```bash
   cd client
   npm run dev
   ```

6. **Access the application**

   Open your browser and navigate to: `http://localhost:5173`

## Run Tests

### Backend Tests

Run all backend tests:

```bash
npm test
```

Run tests with coverage:

```bash
npm test -- --coverage
```

Run specific test file:

```bash
npm test -- src/services/translation-service.service.test.ts
```

### Frontend Tests

Please make sure you're in `client` directory before running the following command:

```bash
npm test
```

Run tests in UI mode:

```bash
cd client
npm test -- --ui
```

### Test Coverage

The project includes unit tests for:

- **Backend**: Translation service with happy path scenarios
- **Frontend**: Translation context with React Testing Library

## Project Structure

```
live-translation/
├── src/                          # Backend source code
│   ├── index.ts                  # Application entry point
│   ├── errors/                   # Custom error classes
│   │   ├── app.error.ts          # Base error class
│   │   ├── translation.error.ts  # Translation-specific errors
│   │   └── validaton.error.ts    # Validation errors
│   ├── externals/                # External service integrations
│   │   └── fake-ai.service.ts    # Mock AI translation service
│   ├── realtime/                 # Socket.IO implementation
│   │   ├── socket.server.ts      # Socket server setup
│   │   └── socket.handlers.ts    # Socket event handlers
│   ├── services/                 # Business logic layer
│   │   ├── translation-service.service.ts
│   │   └── translation-service.service.test.ts
│   └── utils/                    # Utility functions
│       └── generate-words.util.ts
├── shared/                       # Shared types between FE and BE
│   └── types/
│       └── socket.types.ts       # WebSocket event types
├── client/                       # Frontend application
│   ├── src/
│   │   ├── App.tsx               # Root component
│   │   ├── main.tsx              # Application entry
│   │   ├── components/           # Reusable UI components
│   │   │   ├── buttons/          # Button components
│   │   │   ├── containers/       # Layout components
│   │   │   ├── icons/            # Icon components
│   │   │   ├── messages/         # Message display components
│   │   │   └── typography/       # Text components
│   │   ├── contexts/             # React Context providers
│   │   │   └── translation-context.tsx
│   │   ├── hooks/                # Custom React hooks
│   │   │   ├── use-speech-recognition.ts
│   │   │   └── use-translation-context.ts
│   │   ├── hocs/                 # Higher-order components
│   │   │   └── with-icon.tsx
│   │   ├── pages/                # Page components
│   │   │   └── translation-page.tsx
│   │   ├── realtime/             # Socket.IO client
│   │   │   └── socket.client.ts
│   │   ├── i18n/                 # Internationalization
│   │   │   └── messages/
│   │   └── test/                 # Test utilities
│       └── setup.ts
├── lib/                          # Git hooks
│   └── hooks/
│       └── pre-commit            # Pre-commit hook for code quality
├── scripts/                      # Utility scripts
    ├── install-hooks.sh          # To setup the project using 1 command
│   └── setup.sh                  # Git hooks installation
├── jest.config.ts                # Jest configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies and scripts
```

## Architecture & Design Decisions

### Backend Architecture

**Layered Architecture:**

- **Presentation Layer**: Express server + Socket.IO handlers
- **Service Layer**: Business logic (TranslationService)
- **External Layer**: Third-party integrations (FakeAiService)
- **Shared Layer**: Type definitions shared with frontend

**Key Design Patterns:**

- **Dependency Injection**: Services receive dependencies through constructor
- **Error Handling**: Custom error classes for different error types
- **Single Responsibility**: Each module has a single, well-defined purpose
- **Type Safety**: Shared types ensure contract between frontend and backend

### Frontend Architecture

**Component Architecture:**

- **Atomic Design Pattern**: Components organized by complexity (buttons, containers, pages)
- **Context API**: Global state management for translation functionality
- **Custom Hooks**: Reusable logic extraction (speech recognition, context access)
- **HOC Pattern**: Component enhancement with additional functionality

**State Management:**

- React Context for global translation state
- Local state for component-specific data
- Socket.IO for real-time state synchronization

### Real-time Communication

**Socket.IO Events:**

- `translate:text` - Client requests translation
- `translate:text:response` - Server sends translation result
- `translate:text:error` - Server sends error information

**Event Flow:**

1. User speaks → Speech Recognition captures text
2. Client emits `translate:text` with sentence and target language
3. Server validates request and processes translation
4. Server emits response or error
5. Client updates UI with result or displays error toast

## Assumptions

### Technical Assumptions

1. **Speech Recognition over MediaRecorder API**
   - Used the Web Speech Recognition API instead of the MediaRecorder API
   - **Rationale**: The task requires capturing "sentences" for translation, not raw audio files
   - **Assumption**: In a production environment, an external speech-to-text service (e.g., Google Speech-to-Text, AWS Transcribe) would be integrated, and the Speech Recognition API provides a similar text-based interface
   - **Trade-off**: Speech Recognition API has limited browser support compared to MediaRecorder, but provides better UX with direct text output

2. **Mock AI Translation Service**
   - Implemented `FakeAiService` that generates random words instead of actual translations
   - **Rationale**: Focus on architecture and real-time communication rather than AI API integration
   - **Production Path**: Easy to swap with OpenAI, Google Translate, or other translation APIs by implementing the same interface

3. **Mono-linguistic Application**
   - Set a static language (`en-US`) for speech recognition
   - Used a single language for UI internationalization
   - **Rationale**: Simplifies the initial implementation while maintaining i18n infrastructure
   - **Future Enhancement**: Add language selection dropdown for both source and target languages

4. **Target Language as String**
   - Target language is passed as a simple string (e.g., "Spanish", "French")
   - **Assumption**: In production, this would use ISO language codes (e.g., "es", "fr")
   - **Trade-off**: Current implementation is more readable but less standardized

5. **No Authentication/Authorization**
   - Socket.IO connections are anonymous
   - No user sessions or authentication
   - **Rationale**: Out of scope for the technical assessment
   - **Production Requirement**: Would need JWT tokens, user sessions, and proper authorization

6. **In-Memory State**
   - Translation results are stored in React state only
   - No persistence layer or database
   - **Rationale**: Focus on real-time functionality
   - **Production Requirement**: Would need database for history, user sessions, etc.

7. **Single Client Focus**
   - Each socket connection is independent
   - No multi-user or room functionality
   - **Rationale**: Simplified scope for individual user experience
   - **Future Enhancement**: Could add rooms for collaborative translation sessions

8. **Error Handling Strategy**
   - Custom error classes for different error types
   - Toast notifications for user-facing errors
   - Console logging for development errors
   - **Production Requirement**: Would need proper logging service (e.g., Sentry, LogRocket)

9. **Browser Compatibility**
   - Assumes modern browser with ES6+ support
   - Requires Speech Recognition API support
   - **Limitation**: Not supported in Firefox (as of current version)
   - **Production Solution**: Would need fallback to MediaRecorder + speech-to-text API

10. **No Rate Limiting**
    - No throttling or debouncing on speech recognition events
    - No rate limiting on socket events
    - **Production Requirement**: Would need rate limiting to prevent abuse

11. **Development Environment**
    - Uses `ts-node-dev` for hot reloading in development
    - Not production-optimized
    - **Production Requirement**: Would need proper build process, PM2, or containerization

12. **Continuous Speech Recognition**
    - Speech recognition continues until manually stopped
    - Processes each sentence as a separate event
    - **Assumption**: Users want to translate multiple sentences in one session
    - **Alternative**: Could implement single-sentence mode with auto-stop

## Development Workflow

### Code Quality

**Pre-commit Hooks:**

- Automatic code formatting with Prettier
- Installed via `npm run install-hooks`

**Linting:**

- ESLint configured for React and TypeScript
- Run: `cd client && npm run lint`

**Type Checking:**

- TypeScript strict mode enabled
- Shared types ensure frontend-backend contract

### Available Scripts

**Root Level:**

- `npm start` - Start both frontend and backend
- `npm run dev` - Start backend only
- `npm test` - Run backend tests
- `npm run install-hooks` - Install git hooks

**Client Level:**

- `npm run dev` - Start frontend dev server
- `npm run build` - Build for production
- `npm test` - Run frontend tests
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## API Endpoints

### HTTP Endpoints

- `GET /pulse` - Health check endpoint
  - Returns: `200 OK` with message "API is healthy!"

### WebSocket Events

**Client → Server:**

| Event            | Payload                                        | Description         |
| ---------------- | ---------------------------------------------- | ------------------- |
| `translate:text` | `{ sentence: string, targetLanguage: string }` | Request translation |

**Server → Client:**

| Event                     | Payload                                    | Description        |
| ------------------------- | ------------------------------------------ | ------------------ |
| `translate:text:response` | `{ translated: string, original: string }` | Translation result |
| `translate:text:error`    | `{ message: string, field?: string }`      | Error information  |

## Browser Support

**Required Features:**

- ES6+ JavaScript support
- WebSocket support
- Web Speech Recognition API (for Chrome, Edge, Safari)

**Supported Browsers:**

- ✅ Chrome 25+
- ✅ Edge 79+
- ✅ Safari 14.1+
- ❌ Firefox (Speech Recognition not supported)

## Known Limitations

1. **Speech Recognition API Limitations:**
   - Requires internet connection (cloud-based processing)
   - Browser-dependent availability
   - May have varying accuracy based on accent and audio quality
   - Requires HTTPS in production (security requirement)

2. **No Persistence:**
   - Translation history is lost on page refresh
   - No user accounts or saved preferences

3. **Single Language Source:**
   - Only supports English speech input
   - Target language selection affects only the mock translation output

4. **No Audio Processing:**
   - No audio file upload support
   - No audio playback of translations
   - No volume control or audio visualization

5. **Scalability:**
   - In-memory state doesn't scale across multiple server instances
   - Would need Redis or similar for production socket scaling

## Future Enhancements

- [ ] Add language selectors for source and target languages
- [ ] Implement real AI translation API integration (OpenAI, Google Translate)
- [ ] Add translation history persistence
- [ ] Implement user authentication
- [ ] Implement caching for repeated translations
- [ ] Add SonarJs or any other linter for backend code quality and a precommit hook
- [ ] Dockerize of backend and frontend services
- [ ] CI/CD pipeline to run the `eslint` `prettier` and `tests` for frontend and backend
- [ ] Standardize on the webhook `events`
- [ ] Add `Wingston` logger to the express project
- [ ] Make code production ready and deploy to cloud platform (Heroku, Vercel, AWS)

## Troubleshooting

### Common Issues

**1. Speech Recognition not working:**

- Ensure you're using a supported browser (Chrome, Edge, Safari)
- Check microphone permissions in browser settings
- Verify HTTPS connection (required in production)
- Check browser console for specific error messages

**2. Socket connection fails:**

- Verify backend server is running on port `4000`
- Check `VITE_API_URL` in `client/.env` matches backend URL
- Ensure no firewall blocking WebSocket connections
- Check browser console for connection errors

**3. Tests failing:**

- Run `npm install` in both root and client directories
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Ensure TypeScript version compatibility
- Check `jest.config.ts` path mappings

**4. Port already in use:**

- Change PORT in .env file
- Kill existing process: `lsof -ti:4000 | xargs kill -9` (macOS/Linux)
- Update VITE_API_URL in client/.env to match new port

**5. Build errors:**

- Clear build cache: `rm -rf dist .vite`
- Ensure all dependencies are installed
- Check for TypeScript errors: `npx tsc --noEmit`

## Contributing

### Code Style

- Follow existing patterns and conventions
- Use TypeScript for all new code
- Write unit tests for business logic
- Update documentation for new features

## Acknowledgments

- Web Speech API documentation
- Socket.IO documentation
- React and TypeScript communities
- All open-source contributors

---

**Built with ❤️ as a technical assessment project**
