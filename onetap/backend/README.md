# Google One Tap Auth Backend

This is the Google One Tap authentication backend.

## Environment Variables

Copy the `.env.example` file to `.env` and update the values:

```bash
cp .env.example .env
```

### Required Environment Variables

- `PORT` - The port the server will run on (default: 5003)
- `GOOGLE_CLIENT_ID` - Your Google OAuth client ID
- `DB_HOST` - Database host (default: localhost)
- `DB_USER` - Database username
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name
- `JWT_SECRET` - Secret key for JWT token generation (make it long and random)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables (see above)

3. Initialize the database:
   ```bash
   npm run init-db
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```