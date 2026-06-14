import { Router } from "express";
import axios from "axios";

const router = Router();
const API_URL = process.env.API_URL


router.get("/:idLtinerary", async (req, res) => {
  console.log(`${API_URL}/api/DetailsOfLtinerary/${req.params.idLtinerary}`)
  try {
    
    const response = await axios.get(
      `${API_URL}/api/DetailsOfLtinerary/${req.params.idLtinerary}`
    );
    // console.log("response");
    res.status(response.status).json(response.data);
  } catch (error: any) {
    res.status(error.response?.status || 500).json(
      error.response?.data || {
        message: error.message,
      }
    );
  }
});
export default router;