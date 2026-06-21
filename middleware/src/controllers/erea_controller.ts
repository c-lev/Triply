import { Router } from "express";
import axios from "axios";

const router = Router();
const API_URL = process.env.API_URL



router.get("/names", async (req, res) => {
  console.log(`${API_URL}/api/Erea/names`);

  try {
    const response = await axios.get(
      `${API_URL}/api/Erea/names`
    );

    // response.data = string[]
    res.status(response.status).json(response.data);
  } catch (error: any) {
    res.status(error.response?.status || 500).json(
      error.response?.data || {
        message: error.message,
      }
    );
  }
});



router.get("/:name", async (req, res) => {
  console.log(`${API_URL}/api/Erea/${req.params.name}`)
  try {
    
    const response = await axios.get(
      `${API_URL}/api/Erea/${req.params.name}`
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