import { Router } from "express";
import {
  getTokenDetail,
  getTokenCurrentPrice,
  getNftDetail,
  getTransactionHistory
} from "../controllers/userController.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "User Routes Base" });
});

// Define routes
router.get("/getTokenDetail/:id", getTokenDetail);
router.get("/getTokenCurrentPrice/:id", getTokenCurrentPrice);
router.get("/getNftDetail/:address/:id", getNftDetail);
router.get("/getTransaction/:address",getTransactionHistory);
export default router;
