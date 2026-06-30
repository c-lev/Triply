import { Router } from "express";
import axios from "axios";

const router = Router();
const API_URL = process.env.API_URL



router.post("/full", async (req, res) => {
  try {
    const response = await axios.post(
      `${API_URL}/api/Ltinerary/full`,
      req.body.customerId
    );

    return res.status(response.status).json(response.data);
  } catch (error: any) {
    return res.status(error.response?.status || 500).json(
      error.response?.data || { message: error.message }
    );
  }
});

export default router;