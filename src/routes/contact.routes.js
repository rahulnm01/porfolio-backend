import express from "express";
import { submitContactForm, getMessages } from "../controllers/contact.controller.js";

const router = express.Router();

router.post("/submit", submitContactForm);
router.get("/all", getMessages);

export default router;
