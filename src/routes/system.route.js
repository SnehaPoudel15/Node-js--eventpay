import express from "express";
const router = express.Router();
import { getAbout, getHealth } from "../controller/system.controller.js";
// const { getAbout, getHealth } = systemController;


router.get("/about", getAbout);
router.get("/health", getHealth);

export default router;