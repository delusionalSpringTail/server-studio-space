# StudioSpace API

A RESTful backend API for **StudioSpace**, a peer-to-peer creative studio rental marketplace. It provides studio catalogue management, hourly session booking operations, MongoDB persistence, and JWT authentication verification powered by Better Auth and `jose`.

**Live API:** https://server-studio-space.vercel.app/  
**Client Repository:** https://github.com/delusionalSpringTail/studiospace-marketplace

---

## Features

- **Studio Management** – Create, retrieve, update, and delete creative studio listings across photography, film, and audio categories.
- **Host & Detail Queries** – Fetch all published studios, look up individual spaces by MongoDB `ObjectId`, and filter listings by host email.
- **Hourly Booking System** – Create studio reservations and retrieve or cancel bookings by guest email and booking ID.
- **JWT Authentication Middleware** – Verify incoming Bearer/JWT tokens cryptographically using `jose` against Better Auth's JWKS endpoint.
- **CORS Protection** – Restrict cross-origin API access to configured client origins (`CLIENT_URL`).
- **MongoDB Integration** – Native MongoDB driver (`mongodb` v7) operations with `ObjectId` validation.

## Tech Stack

| Category | Technology |
|---|---|
| Runtime | Node.js (ES Modules) |
| Language | JavaScript |
| Framework | Express 5 |
| Database | MongoDB |
| JWT Verification | `jose` (Better Auth JWKS) |
| Cross-Origin Resource Sharing | `cors` |
| Environment Config | `dotenv` |
| Deployment | Vercel |
| Package Manager | npm |

## Project Structure

```text
server-studio-space/
├── index.js
├── package.json
├── .env
└── .gitignore
```

## API Endpoints

### Studios

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/studios` | Public | Retrieve all published creative studios |
| `GET` | `/studio/id/:id` | Public / JWT | Retrieve detailed information for a single studio |
| `GET` | `/studio/email/:email` | Public / JWT | Retrieve all studios listed by a specific host email |
| `POST` | `/add-studio` | Protected (JWT) | Publish a new studio listing |
| `PUT` / `PATCH` | `/studio/:id` | Protected (JWT) | Update an existing studio listing |
| `DELETE` | `/studio/:id` | Protected (JWT) | Delete a studio listing by ID |

### Bookings

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/booking/:email` | Public / JWT | Retrieve all bookings made under a guest email |
| `POST` | `/booking` | Protected (JWT) | Create a new hourly studio booking |
| `DELETE` | `/booking/:id` | Protected (JWT) | Cancel and remove a booking by ID |

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm
- MongoDB Atlas or local MongoDB connection string

### Installation

1. Clone the repository:

```bash
git clone https://github.com/delusionalSpringTail/server-studio-space.git
cd server-studio-space
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root and configure the required variables:

```env
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:3000
```

4. Start the server locally:

```bash
node index.js
```

By default, the local server listens on port `8000` (`http://localhost:8000`).

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB connection string for studios and bookings collections |
| `CLIENT_URL` | Yes | Allowed frontend origin for CORS (e.g., `http://localhost:3000` or your Vercel domain) |

**Security note:** Never commit your `.env` file or expose database credentials in version control.

## Deployment

The Express API is deployed on **Vercel**.

**Production API:** https://server-studio-space.vercel.app/

When deploying to Vercel:

1. Add `MONGODB_URI` and `CLIENT_URL` (set to `https://studiospace-marketplace-mu.vercel.app`) in the Vercel project's **Environment Variables** settings.
2. Ensure your MongoDB Network Access whitelist allows connections from Vercel's serverless IP ranges.

## Related Repository

- [StudioSpace Client](https://github.com/delusionalSpringTail/studiospace-marketplace)

---

## Author

**Md. Iqbal Hasan**

- [GitHub](https://github.com/delusionalSpringTail)
- [LinkedIn](https://linkedin.com/in/itsiqbalhasan)

---

*StudioSpace API — Powering hourly creative workspace bookings.*