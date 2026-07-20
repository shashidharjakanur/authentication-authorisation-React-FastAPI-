# Authentication Demo

This project contains a small full-stack authentication and authorization demo:

- `backend`: FastAPI API using a JSON file as the user database
- `frontend`: React app that logs in, shows auth results, and redirects to a home page
- authentication: JWT access tokens with expiration

## Folder Structure

```text
authentication/
  backend/
    app/
    data/
    requirements.txt
  frontend/
    src/
    package.json
```

## Demo Users

- `alice` / `alice123` with `user` role
- `admin` / `admin123` with `admin` role

## Run Backend

```bash
cd authentication/backend
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

The backend runs on `http://localhost:8000`.

If PowerShell says `uvicorn` is not recognized, use `python -m uvicorn` as shown above. This runs the installed module directly and does not depend on your `PATH`.

## Production Notes

- Copy `backend/.env.example` to `backend/.env`
- Replace `JWT_SECRET_KEY` with a long random secret before deployment
- JWT tokens now expire automatically based on `ACCESS_TOKEN_EXPIRE_MINUTES`

## Run Frontend

```bash
cd authentication/frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.
