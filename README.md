# Complaint Management System

A full-stack web application for registering, tracking, and managing complaints. The frontend is built with React and Vite, and a lightweight REST API runs on JSON Server.

**Live Demo:** [complaint-management-system-react.netlify.app](https://complaint-management-system-react.netlify.app/)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## Overview

The Complaint Management System gives users one place to submit complaints and follow them through to resolution. The project is split into two independent applications:

- **Frontend:** a single-page application built with React, Vite, Redux Toolkit, and React Router.
- **Backend:** a REST API powered by JSON Server that stores complaint data.

The frontend talks to the backend over HTTP using Axios. The base API URL is set through an environment variable, so the same build works locally and in production.

---

## Features

- Register new complaints through a form
- View all complaints in one list
- Update complaint details and status
- Delete complaints that are no longer needed
- Centralized state management with Redux Toolkit
- Client-side routing with React Router, including refresh-safe routes on Netlify
- REST API integration through Axios
- Responsive interface built with Vite for fast development and optimized builds

---

## Tech Stack

| Layer      | Technology                      |
| ---------- | ------------------------------- |
| Frontend   | React, Vite                     |
| State      | Redux Toolkit                   |
| Routing    | React Router                    |
| HTTP       | Axios                           |
| Backend    | JSON Server (Node.js)           |
| Hosting    | Netlify (frontend), Render (backend) |

---

## Project Structure

```
Complaint-Management-System/
├── complaint-management-backend/    # JSON Server REST API
│   ├── db.json                      # Data store
│   └── package.json
│
├── complaint-management-frontend/   # React + Vite client
│   ├── public/
│   │   └── _redirects               # Netlify SPA routing rule
│   ├── src/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (included with Node.js)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Manoj9487/Complaint-Management-System.git
cd Complaint-Management-System
```

### 2. Start the backend

```bash
cd complaint-management-backend
npm install
PORT=3000 npm start
```

The API will be available at `http://localhost:3000`.

> **Windows users:** set the port with `set PORT=3000 && npm start` (Command Prompt) or `$env:PORT=3000; npm start` (PowerShell).

### 3. Start the frontend

Open a new terminal from the project root:

```bash
cd complaint-management-frontend
npm install
npm run dev
```

The application will be available at the URL Vite prints in the terminal (usually `http://localhost:5173`).

---

## Environment Variables

Create a `.env` file inside `complaint-management-frontend/`:

```env
VITE_API_URL=http://localhost:3000
```

| Variable       | Description                         | Example                                        |
| -------------- | ----------------------------------- | ---------------------------------------------- |
| `VITE_API_URL` | Base URL of the backend API         | `https://complaint-management-api.onrender.com` |

---

## Deployment

### Backend on Render

1. Create a new **Web Service** on [Render](https://render.com/) and connect this repository.
2. Set the **Root Directory** to `complaint-management-backend`.
3. Configure the service:
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Deploy and copy the service URL (for example, `https://complaint-management-api.onrender.com`).

> Free-tier Render services go to sleep when idle, so the first request after a period of inactivity may take a few seconds.

### Frontend on Netlify

1. Import this repository into [Netlify](https://www.netlify.com/).
2. Set the **Base Directory** to `complaint-management-frontend`.
3. Configure the build:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. Under **Environment Variables**, add `VITE_API_URL` with your Render backend URL.
5. Deploy the site.

The `public/_redirects` file contains the rule below, which sends every route to `index.html`. This prevents 404 errors when a React Router page is refreshed or opened directly.

```
/*    /index.html    200
```

---

## Screenshots

> Add screenshots of the application here.

| Home | Complaint Form | Complaint List |
| ---- | -------------- | -------------- |
| ![Home](./screenshots/home.png) | ![Form](./screenshots/form.png) | ![List](./screenshots/list.png) |

---

## Future Enhancements

- User authentication and role-based access (user and admin)
- Search, filtering, and sorting of complaints
- Email notifications when a complaint's status changes
- Migration from JSON Server to a persistent database such as MongoDB or PostgreSQL
- Dashboard with complaint statistics

---

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request.

---

## License

This project is available under the [MIT License](LICENSE).

---

## Author

**Manoj**

- GitHub: [@Manoj9487](https://github.com/Manoj9487)

If you found this project useful, please consider giving it a ⭐ on GitHub.
