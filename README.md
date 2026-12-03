# Complaint Management System

Same stack as Travel Explorer: React + Vite, React Router, Axios, Redux Toolkit, JSON Server.
Frontend -> Netlify, Backend -> Render.

## Run locally
Backend:  cd complaint-management-backend && npm install && PORT=3000 npm start
Frontend: cd complaint-management-frontend && npm install && npm run dev

## Deploy backend (Render)
New + > Web Service > repo complaint-management-backend
Runtime Node | Build: npm install | Start: npm start
URL example: https://complaint-management-api.onrender.com

## Deploy frontend (Netlify)
Import repo complaint-management-frontend
Build: npm run build | Publish: dist
Environment variable: VITE_API_URL = https://complaint-management-api.onrender.com
(public/_redirects already fixes the React Router refresh 404)

Demo login: teja@gmail.com / admin123
