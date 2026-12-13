import express from "express";
const router = express.Router();
import { getEvents, getEventById, queryEvent } from "../controller/event.controller.js";
// const { getAbout, getHealth } = systemController;


router.get("/", getEvents);
router.get("/query", queryEvent);
router.get("/:id", getEventById);

export default router;