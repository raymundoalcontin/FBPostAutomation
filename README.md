# HealthPost Studio

A single-user starter app for uploading a JPG/PNG image, writing a caption, and scheduling it to publish to a Facebook Page through Meta Graph API. It does not use OpenAI or any paid AI API.

## What it does

- Upload an image and enter a caption.
- Choose a future date and time in your computer's local timezone.
- Save the post in Supabase PostgreSQL.
- A Spring Boot scheduler checks every 30 seconds and publishes due posts to the configured Facebook Page.
- View scheduled, published, and failed posts; manually retry a failed post or publish a scheduled post immediately.

## Requirements

- Java 21
- Maven 3.9+
- Node.js 20+
- A Supabase PostgreSQL project
- A Facebook Page and a Meta app configured by an eligible Page administrator

## 1. Configure Supabase

In Supabase, open **Connect** and choose the PostgreSQL connection string / URI. This starter uses the pooler values you supplied. The example values are in `backend/.env.example`.

Create `backend/.env` by copying `.env.example`, then replace:

- `DB_URL` with your JDBC URL. Example: `jdbc:postgresql://HOST:5432/postgres`
- `DB_USERNAME` with your pooler username: `postgres.lprkeksaaqsmfveplqlq`
- `DB_PASSWORD` with your Supabase database password

Do not paste passwords or tokens into chat or commit `.env` to Git.

## 2. Configure Meta

The Meta app and Page token must be configured before scheduled publishing can work. Set these server environment variables in `backend/.env`:

- `META_PAGE_ID`
- `META_PAGE_ACCESS_TOKEN`
- `META_GRAPH_VERSION=v27.0`

The Page token must belong to the Page and the person authorizing it must have the Page task that allows content creation. Meta's Page Photos API currently documents `pages_show_list`, `pages_manage_posts`, and `pages_read_engagement` requirements. See:

- https://developers.facebook.com/docs/graph-api/reference/page/photos/
- https://developers.facebook.com/docs/graph-api/reference/page/feed/

Meta may require app review / access approval depending on who will use the app. Do not attempt to bypass age, identity, or app-review requirements. An eligible adult Page administrator should handle Meta developer setup if required.

## 3. Run the backend in VS Code

Open a terminal:

```bash
cd backend
```

Export the values from `.env` into the terminal environment. Spring Boot does not automatically read `.env` files. For a quick local test on macOS, run each command (replace the values):

```bash
export DB_URL='jdbc:postgresql://aws-1-eu-west-1.pooler.supabase.com:5432/postgres'
export DB_USERNAME='postgres.your-project-ref'
export DB_PASSWORD='YOUR_DATABASE_PASSWORD'
export META_PAGE_ID='YOUR_PAGE_ID'
export META_PAGE_ACCESS_TOKEN='YOUR_PAGE_ACCESS_TOKEN'
export META_GRAPH_VERSION='v27.0'
```

Then start Spring Boot:

```bash
mvn spring-boot:run
```

Check `http://localhost:8080/api/health`.

## 4. Run the frontend

Open a second VS Code terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

If the backend is hosted at a different URL, create `frontend/.env` with:

```env
VITE_API_URL=https://YOUR-BACKEND-DOMAIN
```

Restart Vite after changing frontend environment variables.

## 5. How scheduling works

The browser converts the selected local date/time to an ISO timestamp. Spring stores it as an instant and polls every 30 seconds. When the time is due, the backend uploads the photo to `/{page-id}/photos` with the caption and publishes it. The server must remain running for the scheduler to execute.

## Deployment warning

A sleeping/free web service is not reliable for scheduled publishing. The backend needs to remain awake and the uploaded image files need persistent storage. On Render, use an always-on backend instance and attach a persistent disk mounted at the configured `UPLOAD_DIR` (for example `/var/data/uploads`). Configure the same environment variables in the hosting dashboard. Do not run multiple backend instances with this simple scheduler because they could race to publish the same due post.

The starter stores image files on the backend filesystem, not Supabase Storage. For production deployment, use persistent disk storage or replace local file storage with Supabase Storage. Database rows alone do not preserve the image file.

## Important security limitations

This starter is intended for local development / a private test environment. It has no login or user authentication. Do not expose it publicly as-is: anyone who can reach the API could schedule or publish to the connected Page. Add authentication, authorization, rate limiting, secure secret management, and upload scanning before public deployment. Keep the Page token on the backend only.

Health content should be reviewed for accuracy before scheduling. Do not publish unsupported medical claims or private health information without appropriate consent.
