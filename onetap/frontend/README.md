# Google One Tap Frontend

This is the Google One Tap authentication frontend.

## Environment Variables

Copy the `.env.example` file to `.env` and update the values:

```bash
cp .env.example .env
```

### Required Environment Variables

- `VITE_GOOGLE_CLIENT_ID` - Your Google OAuth client ID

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

The application will be available at `http://localhost:3003` by default.