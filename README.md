# Frontend

## Folder Structure

```
frontend/
├── src/
│   ├── api/
│   │   ├── axiosInstance.ts       # axios base URL config
│   │   ├── userApi.ts             # register, login, logout, deleteUser
│   │   └── postApi.ts             # createPost, getPosts, updatePost
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── PostCard.tsx
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── PostsPage.tsx          # list + create + update
│   │   └── ProfilePage.tsx        # shows user info + delete account
│   ├── context/
│   │   └── AuthContext.tsx        # stores logged-in user in state + localStorage
│   ├── App.tsx                    # routes setup with react-router-dom
│   └── main.tsx
└── package.json
```

## Page & Component Breakdown


- LoginPage — email + password form → calls POST /users/login → saves user to AuthContext
- RegisterPage — username + email + password form → calls POST /users/register → redirects to login
- PostsPage — fetches and lists all posts; "Create Post" form (name, description, age); inline edit/update form per post card
- ProfilePage — shows logged-in user info; logout button (POST /users/logout); delete account button (DELETE /users/delete/:id)
- Navbar — links to Posts / Profile; shows login/register when logged out
- PostCard — displays a single post with an edit toggle

## Key Implementation Notes

- AuthContext persists user to localStorage so page refresh keeps session alive
- Protected routes: PostsPage and ProfilePage redirect to /login if no user in context
- CORS: the backend has no CORS middleware; Added a Vite proxy in vite.config.ts, if browser blocks requests. (The Vite proxy forwards all /api requests to http://localhost:8000)

### To run the app:

`Start the backend`: cd backend && npm run dev (runs on port 8000)
`Start the frontend`: cd frontend && npm run dev (Vite dev server, default port 5173)