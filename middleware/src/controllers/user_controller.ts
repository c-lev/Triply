
import { Router } from "express";
import axios from "axios";

const router = Router();
const API_URL = process.env.API_URL




router.post("/found", async (req, res) => {
  console.log("BODY:", req.body);
   
  try {
    const { name, iphoneOrEmail } = req.body;
    console.log(name);
    console.log(iphoneOrEmail);
    
    const response = await axios.post(
      `${API_URL}/api/User/Users`,
      {
        name:name,
        PhoneOrEmail:iphoneOrEmail
      }
    );
    return res.status(response.status).json(response.data);
  }catch(error:any){
    return res.status(error.response?.status || 500).json(
      error.response?.data || {
        message: error.message,
      }
    )
  }
});

export default router;