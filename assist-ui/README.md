# Assist UI - React Frontend

React-based user interface for the AIAssist application. Provides a modern chat-based interface for users to interact with the AI-powered assistant.

## 📋 Overview

The frontend application features:
- Real-time chat interface
- Message history tracking
- Markdown formatting support for responses
- Responsive Bootstrap design
- Integration with FastAPI backend
- User-friendly message display with timestamps

## 🛠️ Technology Stack

| Component | Package | Version | Purpose |
|-----------|---------|---------|---------|
| **Framework** | React | 18.2.0 | UI component library |
| **DOM Rendering** | React-DOM | 18.2.0 | React web rendering |
| **HTTP Client** | Axios | 1.6.0 | API requests |
| **CSS Framework** | Bootstrap | 5.3.3 | Responsive styling |
| **Markdown Rendering** | React-Markdown | 8.0.7 | Format markdown responses |
| **Build Tool** | React-Scripts | 5.0.1 | Create React App build system |

## 📦 Project Structure

```
assist-ui/
├── package.json                 # Node dependencies & scripts
├── public/
│   ├── index.html              # Main HTML file
│   ├── favicon.ico             # App icon
│   └── manifest.json           # PWA manifest
│
├── src/
│   ├── App.js                  # Root component
│   ├── index.js                # React entry point
│   ├── index.css               # Global styles
│   │
│   ├── components/             # UI Components
│   │   ├── ChatWidget.js       # Main chat container
│   │   ├── ChatWidget.css      # Chat styling
│   │   ├── ChatMessage.js      # Individual message display
│   │   └── ChatMessage.css     # Message styling (markdown)
│   │
│   ├── services/               # API integration
│   │   └── api.js              # Axios HTTP client setup
│   │
│   ├── config/                 # Configuration
│   │   └── uiConfig.js         # UI settings & constants
│   │
│   ├── constants/              # App constants
│   │   └── appConstants.js     # Shared constants
│   │
│   └── styles/                 # Global stylesheets
│       └── index.css           # Global CSS
│
└── .env.local                  # Local environment variables
```

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- Running FastAPI backend at `http://localhost:8000`

### 1. Installation

```bash
# Navigate to frontend directory
cd assist-ui

# Install dependencies
npm install
```

### 2. Configuration

No configuration needed for local development (defaults to `http://localhost:8000`).

For custom backend URL, create `.env.local`:

```env
REACT_APP_API_URL=http://localhost:8000
```

### 3. Start Development Server

```bash
npm start
```

Application opens automatically at: `http://localhost:3000`

## 🎯 Application Components

### Component Hierarchy

```
App
└── ChatWidget
    ├── Message List
    │   └── ChatMessage (for each message)
    │       └── ReactMarkdown (for AI responses)
    └── Input Form
        └── Send Button
```

### Component Breakdown

#### `App.js` - Root Component
Main application component that wraps the entire app.

```javascript
import ChatWidget from './components/ChatWidget';

function App() {
  return <ChatWidget />;
}
```

#### `ChatWidget.js` - Chat Interface

Main chat component handling:
- Message state management
- Message sending logic
- Message history
- UI layout

**Features:**
- Chat message display area
- Input field for user messages
- Send button
- Auto-scroll to latest message
- Timestamp for each message

```javascript
const [messages, setMessages] = useState([]);
const [inputValue, setInputValue] = useState('');
```

#### `ChatMessage.js` - Message Display

Displays individual chat messages with:
- User/AI differentiation (emoji avatars)
- Markdown rendering for AI responses
- Styled message bubbles
- Timestamp display

**Key Props:**
```javascript
ChatMessage.propTypes = {
  message: PropTypes.shape({
    sender: PropTypes.string,      // 'user' or 'assistant'
    text: PropTypes.string,        // Message content
    timestamp: PropTypes.string    // Time sent
  })
}
```

#### `api.js` - API Service

Axios instance configured for backend communication:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const askAssistant = async (question) => {
  const response = await api.post('/api/v1/assistant/ask', {
    question: question
  });
  return response.data.answer;
};
```

## 📡 API Integration

### Backend Communication

**Endpoint:** `POST /api/v1/assistant/ask`

**Request:**
```javascript
{
  "question": "What is the company policy?"
}
```

**Response:**
```javascript
{
  "answer": "## Policy Title\n\n**Bold text** here..."
}
```

**Implementation:**
```javascript
// In ChatWidget.js
const response = await api.post('/api/v1/assistant/ask', {
  question: userMessage
});

const answer = response.data.answer;
```

## 🎨 Styling

### Markdown Styling (`ChatMessage.css`)

All markdown elements are styled in `ChatMessage.css`:

```css
.markdown-content h1 { font-size: 1.5rem; }
.markdown-content h2 { font-size: 1.3rem; }
.markdown-content h3 { font-size: 1.1rem; }
.markdown-content p { line-height: 1.6; }
.markdown-content strong { font-weight: 600; }
.markdown-content em { font-style: italic; }
.markdown-content ul { margin-left: 1.5rem; }
.markdown-content code { background-color: rgba(0, 0, 0, 0.1); }
.markdown-content pre { background-color: rgba(0, 0, 0, 0.1); }
```

### Bootstrap Classes

All styling uses Bootstrap 5:

```html
<div className="d-flex justify-content-end">
  <div className="bg-success text-white rounded-3 p-2">
    Message text here
  </div>
</div>
```

**Common Classes:**
- `d-flex` - Flexbox display
- `justify-content-*` - Horizontal alignment
- `align-items-center` - Vertical alignment
- `bg-success` / `bg-light` - Background colors
- `text-white` / `text-dark` - Text colors
- `rounded-3` - Border radius
- `p-2` - Padding
- `gap-2` - Gap between flex items

## 🔄 User Flow

```
User Types Message in Input Field
    ↓
Click "Send" Button
    ↓
Message appears in chat (marked as "You")
    ↓
Send via API to Backend
    ↓
Show Loading State
    ↓
Wait for Response from Backend
    ↓
Receive Answer with Markdown Formatting
    ↓
Display as "Assistant" with Rendered Markdown
    ↓
Add Timestamp & Archive in Message History
```

## 🚀 Development

### Available Scripts

```bash
# Start development server (with hot reload)
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App (irreversible)
npm run eject
```

### Development Mode

```bash
npm start
```

- Server runs on `http://localhost:3000`
- Auto-reloads on file changes
- Shows lint warnings in console

### Production Build

```bash
npm run build
```

Creates optimized production build in `build/` folder:
- Minified JavaScript
- Optimized CSS
- Compiled assets

## 🔧 Configuration

### Environment Variables

Create `.env.local` for development:

```env
# Backend API URL
REACT_APP_API_URL=http://localhost:8000

# Optional: Debug settings
REACT_APP_DEBUG=true
```

### UI Configuration (`uiConfig.js`)

Centralized UI settings:

```javascript
export const UI_CONFIG = {
  API_BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  MESSAGE_MAX_LENGTH: 5000,
  POLLING_INTERVAL: 1000,
  TIMEOUT: 30000
};
```

## 🎨 Customization

### Change Colors

**User Messages (Green):**
In `ChatMessage.js`, modify:
```javascript
const bgClass = isUser ? 'bg-success text-white' : 'bg-light text-dark';
```

Change `bg-success` to:
- `bg-primary` - Blue
- `bg-info` - Cyan
- `bg-warning` - Orange
- `bg-danger` - Red

**Assistant Messages (Light):**
Change `bg-light` to any Bootstrap color.

### Modify Avatars

In `ChatMessage.js`:
```javascript
const avatar = isUser ? '🧑' : '🤖';  // Change emojis here
```

### Adjust Message Styling

Edit `ChatMessage.css`:
```css
.markdown-content {
  font-size: 1rem;
  line-height: 1.6;
  /* Add custom styles */
}
```

## 📦 Dependencies

### Production Dependencies

```json
{
  "axios": "^1.6.0",           // HTTP requests
  "bootstrap": "^5.3.3",       // CSS framework
  "react": "^18.2.0",          // UI library
  "react-dom": "^18.2.0",      // DOM rendering
  "react-markdown": "^8.0.7",  // Markdown rendering
  "react-scripts": "5.0.1"     // Build tools
}
```

### Adding New Dependencies

```bash
npm install package-name
npm install --save-dev package-name  # Development dependency
```

Update packages:
```bash
npm outdated          # Check for updates
npm update            # Update all packages
npm install --latest  # Specific package
```

## 🧪 Testing

### Run Tests

```bash
npm test
```

Launches Jest test runner in interactive watch mode.

### Example Test

```javascript
import { render, screen } from '@testing-library/react';
import ChatWidget from './ChatWidget';

test('renders chat widget', () => {
  render(<ChatWidget />);
  expect(screen.getByPlaceholderText(/enter your message/i)).toBeInTheDocument();
});
```

## 🐛 Debugging

### Browser DevTools

1. Open Developer Tools (F12)
2. Check Console tab for errors
3. Use Network tab to inspect API calls

### React Developer Tools

Install [React DevTools Extension](https://chrome.google.com/webstore/detail/react-developer-tools)

### Common Issues

**Issue: Blank page**
- Check browser console for errors
- Verify backend is running
- Check network tab for failed requests

**Issue: Markdown not rendering**
- Ensure `react-markdown` is installed: `npm list react-markdown`
- Check Console for errors
- Verify backend returns markdown formatted text

**Issue: API requests failing**
- Check CORS settings on backend
- Verify backend URL in `.env.local`
- Check Network tab for 404 or 500 errors

## 🚢 Production Deployment

### Build for Production

```bash
npm run build
```

### Serve with Static Server

```bash
npm install -g serve
serve -s build
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop 'build' folder to Netlify
```

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment for Production

```env
REACT_APP_API_URL=https://api.yourcompany.com
REACT_APP_DEBUG=false
```

## 📱 Responsive Design

App is fully responsive using Bootstrap:

**Breakpoints:**
- xs: < 576px
- sm: ≥ 576px
- md: ≥ 768px
- lg: ≥ 992px
- xl: ≥ 1200px
- xxl: ≥ 1400px

Test responsiveness:
1. Open DevTools (F12)
2. Toggle Device Toolbar (Ctrl+Shift+M)
3. Try different screen sizes

## ♿ Accessibility

The app follows WCAG guidelines:
- Semantic HTML (`<button>`, `<div>` with roles)
- Alt text for images
- Keyboard navigation support
- ARIA labels for screen readers

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Bootstrap Documentation](https://getbootstrap.com/docs)
- [Axios Documentation](https://axios-http.com/)
- [React-Markdown GitHub](https://github.com/remarkjs/react-markdown)
- [Create React App Docs](https://create-react-app.dev/)

---

**Last Updated:** April 2026  
**Version:** 1.0.0
