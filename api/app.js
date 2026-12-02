import express from "express";
import session from "express-session";
import connectPg from "connect-pg-simple";
import Pool from "pg";
import "dotenv/config";

import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const pgSession = connectPg(session);
const pool = new Pool.Pool({
  connectionString: process.env.DATABASE_URL,
});

app.use(
  session({
    store: new pgSession({
      pool: pool,
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, secure: false, maxAge: 24 * 60 * 60 * 1000 }, // 1 day
  }),
);

app.use("/auth", authRoutes);

export default app;
