

import { Router } from "express";
import axios from "axios";

const router = Router();
const API_URL = process.env.API_URL

router.post("/Ltinerary/prev", async (req, res) => {
  console.log(`${API_URL}/api/Ltinerary/Ltinerary`)
  try {
    const id = req.body;
    const response = await axios.post(
      `${API_URL}/api/Ltinerary/get`,
      {
        id: id
      }
    );
    const items = response.data;
    const detailedData = await Promise.all(
      items.map(async (item) => {
        const res = await axios.get(
          `${API_URL}/api/DetailsOfLtinerary/get/`,
          {
            idLtinerary:item.id
          }
        );
        return res.data;
      })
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
})


router.post("/Ltinerary", async (req, res) => {
  console.log(`${API_URL}/api/Ltinerary/Ltinerary`)
  try {
    const response = await axios.post(
      `${API_URL}/api/Ltinerary/Ltinerary`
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
})

router.get("/:id", async (req, res) => {
  console.log(`${API_URL}/api/Ltinerary/${req.params.id}`)
  try {

    const response = await axios.get(
      `${API_URL}/api/Ltinerary/${req.params.id}`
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