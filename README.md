# CrackCode

A full-stack MERN coding platform where users can browse coding problems, write solutions, and practice their skills — built as a project to learn and to showcase.

## Tech Stack

**Frontend**
- React 19 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui
- React Router
- Axios
- Zod (validation)

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose
- JWT authentication (with cookies)
- bcrypt (password hashing)
- Nodemailer + Mailgen (transactional email)
- Multer (file uploads)

## Project Structure

```
CrackCode/
├── Frontend/        # React + Vite client
│   └── src/
└── Backend/         # Express + MongoDB API
    └── src/
        ├── controllers/
        ├── models/
        ├── routes/
        ├── middlewares/
        ├── validators/
        ├── db/
        └── utils/
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or a connection string, e.g. MongoDB Atlas)

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd CrackCode
```

### 2. Backend setup

```bash
cd Backend
npm install
```

Create a `.env` file in `Backend/` with:

```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017/crackcode
CORS_ORIGIN=http://localhost:5173

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

# Email (optional, for verification / password reset)
MAILTRAP_SMTP_HOST=
MAILTRAP_SMTP_PORT=
MAILTRAP_SMTP_USER=
MAILTRAP_SMTP_PASS=
```

Run the dev server:

```bash
npm run dev
```

### 3. Frontend setup

```bash
cd Frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Scripts

**Backend**
- `npm run dev` — start the API with nodemon

**Frontend**
- `npm run dev` — start the Vite dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint

## Roadmap

- [ ] User authentication (sign up / login)
- [ ] Problem listing and detail pages
- [ ] Code editor with multi-language support
- [ ] Code execution / submission engine
- [ ] Submission history and progress tracking

## License

ISC
