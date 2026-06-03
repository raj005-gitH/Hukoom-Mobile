# Hukoom MVP

Hukoom is a two-role service marketplace MVP built with Expo React Native, Node.js, Express, and MongoDB.

## Structure

- `backend` - Express API, MongoDB schemas, JWT authentication.
- `mobile` - Expo React Native app, React Navigation, Axios integration.

## Run Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Set `MONGODB_URI` and `JWT_SECRET` in `backend/.env`.

## Run Mobile

```bash
cd mobile
npm install
npm start
```

Set `EXPO_PUBLIC_API_URL` in `mobile/.env` if your API is not running at `http://localhost:5000/api`.

## Core Flows

1. Register or login as a user.
2. Optionally register as a hero from the Hero Registration screen.
3. Users create service requests.
4. Heroes view open requests and accept them.
5. Assigned heroes mark accepted requests as completed.

## API

- `POST /api/auth/register` - create a user account.
- `POST /api/auth/login` - login and receive a JWT.
- `GET /api/auth/me` - fetch the authenticated user.
- `POST /api/heroes/register` - create or update the current user's hero profile.
- `GET /api/heroes/me` - fetch the current user's hero profile.
- `POST /api/requests` - create a service request.
- `GET /api/requests?scope=mine|open|assigned` - list requests.
- `PATCH /api/requests/:id/accept` - accept an open request as a hero.
- `PATCH /api/requests/:id/complete` - mark an assigned request completed.
