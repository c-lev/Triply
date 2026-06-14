import {Router} from "express";
import axios from "axios";

const router = Router();
const API_URL = process.env.API_URL

router.get("/Area/:idArea",async(req,res)=>{
    console.log(`${API_URL}/api/Site/Area/${req.params.idArea}`);
    try{
        const response = await axios.get(
            `${API_URL}/api/Site/Area/${req.params.idArea}`
        );
        res.status(response.status).json(response.data);
    }
    catch(error:any){
        res.status(error.response?.status || 500).json(
            error.response?.data||{
                message: error.message,
            }
        );
    }
});

router.get("/site/:id",async(req,res)=>{
    console.log(`${API_URL}/api/Site/site/${req.params.id}`);
    try{
        const response = await axios.get(
            `${API_URL}/api/Site/site/${req.params.id}`
        );
        res.status(response.status).json(response.data);
    }
    catch(error:any){
        res.status(error.response?.status || 500).json(
            error.response?.data||{
                message: error.message,
            }
        );
    }
});

router.get("",async(req,res)=>{
    console.log(`${API_URL}/api/Site`);
    try{
        const response = await axios.get(
            `${API_URL}/api/Site`
        );
        res.status(response.status).json(response.data);
    }
    catch(error:any){
        res.status(error.response?.status || 500).json(
            error.response?.data||{
                message: error.message,
            }
        );
    }
});
export default router;