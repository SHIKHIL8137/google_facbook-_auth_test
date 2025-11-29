# AuthTest Frontend

This is the integrated authentication frontend that works with both Google and Facebook OAuth.

## Environment Variables

Copy the `.env.example` file to `.env` and update the values:

```bash
cp .env.example .env
```

### Required Environment Variables

- `VITE_API_BASE_URL` - The base URL for the backend API (default: http://localhost:5000)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables (see above)

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000` by default.