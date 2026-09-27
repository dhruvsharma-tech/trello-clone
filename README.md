# Trello Clone
 
A full-stack, Trello-inspired project management application built on the MERN stack (MongoDB, Express, React, Node.js). Organize work into boards, lists, and cards — with a dynamically themed UI that applies a fresh aesthetic color palette on every session.
 
## Table of Contents
 
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Color Palette System](#color-palette-system)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Contributing](#contributing)
- [License](#license)
## Features
 
### Dynamic Color Palette System
 
- Six curated aesthetic palettes — Midnight, Sunset, Forest, Ocean, Rose, Cyber
- A palette is randomly selected on every page load; the entire UI shifts together as one cohesive color family
- Each palette includes five shade variants (darkest → lightest) used across components for visual depth
- The board-creation color picker always draws from the active session's palette
### Board Management
 
- Create, edit, and delete boards
- Each board card displays a distinct shade from the active palette
- The board page renders a gradient background built from the palette's swatches
### List Management
 
- Add lists to any board, with position-based ordering
- Inline rename by clicking the list title
- Deleting a list cascades to delete all cards within it
### Card Management
 
- Add, edit, and delete cards within lists
- View full card details (title, description, created/updated timestamps) in a modal
- Cards are sorted by position within each list
## Tech Stack
 
### Frontend
 
| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 7 | Build tool & dev server |
| React Router DOM v7 | Client-side routing |
| Axios | HTTP client |
| Plain CSS + CSS Variables | Styling & theming |
| Google Fonts (Inter + Plus Jakarta Sans) | Typography |
 
### Backend
 
| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express 5 | REST API framework |
| MongoDB | Database |
| Mongoose | ODM |
| CORS | Cross-origin configuration |
| dotenv | Environment variable management |
| nodemon | Dev server with auto-restart |
 
## Project Structure
 
```
trello-clone/
├── backend/
│   ├── server.js                  # App entry point
│   ├── .env                       # Environment variables
│   └── src/
│       ├── app.js                 # Express app setup, middleware, routes
│       ├── config/
│       │   └── db.js              # MongoDB connection
│       ├── models/
│       │   ├── Board.model.js
│       │   ├── List.model.js
│       │   └── Card.model.js
│       ├── controllers/
│       │   ├── Board.controller.js
│       │   ├── List.controller.js
│       │   └── Card.controller.js
│       └── routes/
│           ├── Board.route.js
│           ├── List.routes.js
│           └── Card.routes.js
│
└── frontend/
    ├── index.html                 # HTML entry + Google Fonts
    ├── vite.config.js             # Vite config + API proxy
    ├── .env                       # VITE_API_URL
    └── src/
        ├── main.jsx               # App entry — applies random palette
        ├── App.jsx                # Router setup
        ├── index.css              # Global styles + CSS variable system
        ├── api/
        │   ├── axios.js           # Axios instance with base URL
        │   ├── boardApi.js        # Board CRUD API calls
        │   ├── listApi.js         # List CRUD API calls
        │   └── cardApi.js         # Card CRUD API calls
        ├── hooks/
        │   ├── useBoards.js       # Fetch all boards
        │   └── useBoard.js        # Fetch single board with lists & cards
        ├── utils/
        │   ├── palettes.js        # 6 color palette definitions
        │   ├── applyPalette.js    # Random palette injector
        │   └── position.js        # Sort items by position
        ├── pages/
        │   ├── BoardsPage.jsx     # All-boards grid view
        │   └── BoardPage.jsx      # Single board with lists and cards
        └── components/
            ├── common/
            │   ├── Button.jsx
            │   ├── Modal.jsx
            │   ├── Loader.jsx
            │   └── ErrorMessage.jsx
            ├── board/
            │   ├── BoardCard.jsx
            │   ├── BoardForm.jsx
            │   └── BoardHeader.jsx
            ├── list/
            │   ├── ListColumn.jsx
            │   ├── ListHeader.jsx
            │   └── ListForm.jsx
            └── card/
                ├── CardItem.jsx
                ├── CardForm.jsx
                └── CardModal.jsx
```
 
## Getting Started
 
### Prerequisites
 
- Node.js v18 or later
- MongoDB running locally, or a MongoDB Atlas connection string
- npm
### 1. Clone the Repository
 
```bash
git clone https://github.com/dhruvsharma-tech/trello-clone.git
cd trello-clone
```
 
### 2. Backend Setup
 
```bash
cd backend
npm install
```
 
Create a `.env` file in `backend/` (see [Environment Variables](#environment-variables)), then start the server:
 
```bash
npm start
```
 
The server runs on `http://localhost:3000` and uses nodemon for auto-restart on file changes.
 
### 3. Frontend Setup
 
```bash
cd frontend
npm install
```
 
Create a `.env` file in `frontend/` (see [Environment Variables](#environment-variables)), then start the dev server:
 
```bash
npm run dev
```
 
The app runs on `http://localhost:5173`. Vite proxies all `/api` requests to the backend, so there are no CORS issues in development.
 
## API Reference
 
### Boards — `/api/boards`
 
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/boards` | Get all boards |
| POST | `/api/boards` | Create a new board |
| GET | `/api/boards/:id` | Get a board with its lists and cards |
| PUT | `/api/boards/:id` | Update a board |
| DELETE | `/api/boards/:id` | Delete a board (cascades to lists and cards) |
 
**Board object:**
 
```json
{
  "_id": "...",
  "name": "My Board",
  "description": "Optional description",
  "color": "#3A7D5C",
  "lists": ["listId1", "listId2"],
  "createdAt": "...",
  "updatedAt": "..."
}
```
 
### Lists — `/api/lists`
 
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/lists` | Create a list (boardId in body) |
| PUT | `/api/lists/:id` | Update a list's name or position |
| DELETE | `/api/lists/:id` | Delete a list (cascades to cards) |
 
### Cards — `/api/cards`
 
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/cards` | Create a card (listId in body) |
| GET | `/api/cards/:id` | Get card details |
| PUT | `/api/cards/:id` | Update a card's title, description, or position |
| DELETE | `/api/cards/:id` | Delete a card |
 
## Color Palette System
 
The app applies a new aesthetic color palette on every page load:
 
- `main.jsx` calls `applyRandomPalette()` before React renders
- A palette is randomly chosen from six options
- All CSS custom properties are injected onto `:root` via JavaScript
- Every component consumes them through `var(--primary)`, `var(--surface)`, etc.
- The entire UI shifts together as one cohesive color family
### Available Palettes
 
| Name | Color Family | Mode |
|---|---|---|
| midnight | Indigo / Violet | Dark |
| sunset | Coral / Amber | Light |
| forest | Sage / Moss | Light |
| ocean | Teal / Cyan | Light |
| rose | Mauve / Blush | Light |
| cyber | Magenta / Electric | Dark |
 
**Debugging which palette loaded:** Open DevTools and inspect the `<html>` element:
 
```html
<html data-palette="forest" style="--primary: #3A7D5C; --bg: #F4F2ED; ...">
```
 
## Environment Variables
 
### Backend (`backend/.env`)
 
| Variable | Default | Description |
|---|---|---|
| PORT | 3000 | Server port |
| MONGO_URI | `mongodb://127.0.0.1:27017/trello-clone` | MongoDB connection string |
 
### Frontend (`frontend/.env`)
 
| Variable | Default | Description |
|---|---|---|
| VITE_API_URL | `http://localhost:3000/api` | Backend API base URL |
 
## Available Scripts
 
### Backend
 
```bash
npm start       # Start with nodemon (auto-restart)
```
 
### Frontend
 
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```
 
## Contributing
 
Contributions are welcome.
 
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request
## License
 
This project is open source and available under the MIT License.
 
---
 
<div align="center">
  <p><strong>Built with the MERN Stack</strong></p>
  <p><a href="https://github.com/dhruvsharma-tech/trello-clone">⭐ Star this repo</a> if you found it helpful.</p>
</div>
 
