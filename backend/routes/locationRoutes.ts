import { Router, Request, Response } from "express";
import { getLocations, searchLocation } from "../controllers/locationController.ts";

const router = Router();

router.get("/", getLocations);
router.get("/search", searchLocation);

export default router;
