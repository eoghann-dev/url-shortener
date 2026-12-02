import {
  login,
  logout,
  getCurrentSession,
} from "../controllers/auth.controller.js";
import express from "express";

const router = express.Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", getCurrentSession);

export default router;
