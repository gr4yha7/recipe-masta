## Recipe Masta

Recipe Masta is an opinionated, modern web app that helps home cooks plan meals, discover recipes, and learn techniques through an AI assistant. The application provides:
- **AI cooking assistant**: Conversational chatbot interface that answers questions, suggests recipes, and helps with substitutions and techniques. Chat messages are sent to a Sensay replica via `createCompletion`, and prior sessions are accessible through conversations and messages APIs.
- **Recipe exploration**: From chat suggestions, users can view structured recipe details including ingredients, instructions, nutrition, and reviews.
- **Meal planning**: A weekly calendar with quick actions and macro/metric summaries to organize breakfasts, lunches, and dinners.
- **User profile and preferences**: Account settings, dietary preferences, and privacy controls influence the assistant’s guidance and recipe recommendations.

### Tech Stack
- React 18, Vite 5
- React Router v6
- TailwindCSS 3 (+ forms, animate)
- Redux + Redux Persist (store wiring expected)
- Sensay API client (`src/utils/sensayAPI.js`)

### Getting Started
1. Install dependencies
```bash
npm install
```

2. Configure environment
Create a `.env` file in the project root:
```bash
VITE_SENSAY_API_KEY=YOUR_ORG_SECRET
VITE_SENSAY_REPLICA_UUID=YOUR_REPLICA_UUID
```

3. Run the dev server
```bash
npm start
```
Dev server runs at `http://localhost:4028`.

4. Build for production
```bash
npm run build
```
Output is written to `build/`.

### Key Scripts
- `npm start`: Start Vite dev server
- `npm run build`: Production build with sourcemaps
- `npm run serve`: Preview production build

### Project Structure
```
src/
  App.jsx                # Redux Provider + PersistGate wrapper
  Routes.jsx             # Route definitions (login, chat, planner, etc.)
  pages/
    ai-chat-interface/   # Chat UI and components
    login/               # Email + display-name login
    register/            # Registration flow
    meal-planner/        # Planner, stats, calendar
    recipe-details/      # Recipe view tabs
    user-profile/        # Account & preferences
  utils/
    sensayAPI.js         # Sensay HttpClient + endpoints
  styles/                # Tailwind and global CSS
```

### Environment Variables
- `VITE_SENSAY_API_KEY`: Organization secret for Sensay API (do not expose publicly in production; prefer a backend proxy).
- `VITE_SENSAY_REPLICA_UUID`: Target replica for chat, conversations, and messages.

### Features
- AI Chat Interface (`/ai-chat-interface`)
  - Sends messages via `createCompletion`
  - Lists conversations and loads messages for a selection
- Login (`/` and `/login`)
  - Basic form; checks user existence via Sensay users API
- Additional pages: Meal planner, recipe details, user profile
- Tailwind-driven theme with CSS variables

### Important Notes
- Security: `VITE_SENSAY_API_KEY` is an org-level secret. For production, route API requests through a server-side proxy and avoid shipping the secret to browsers.
- Store: `App.jsx` references `store` and `persistor` from `src/store`. Ensure `src/store` exists or remove Redux wiring if unused.
- Routing: `Routes.jsx` defines top-level routes. Add guards if authentication is required for specific pages.

### Development Tips
- UI colors come from CSS variables configured in `tailwind.config.js`. Ensure variables are set in `src/styles/index.css`.
- The chat and conversations mapping in `ai-chat-interface` is tolerant of API shapes; adjust field mapping if your API differs.



