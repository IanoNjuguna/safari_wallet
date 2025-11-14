import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
    res.json({ message: "Safari Wallet API", status: "ok" });
});

router.get("/health", (req, res) => {
    res.json({ status: "healthy" });
});

export default router;
