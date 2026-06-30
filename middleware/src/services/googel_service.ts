import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const GOOGLE_BASE_URL =
  "https://maps.googleapis.com/maps/api/place/nearbysearch/json";

export class GooglePlacesService {

    /**
     * פונקציה כללית לקבלת מקומות מ-Google
     * אפשר להשתמש בה גם עכשיו וגם בפרויקט האמיתי
     */
    static async getPlaces(lat: number, lng: number, radius: number = 2000) {
        try {
            const response = await axios.get(GOOGLE_BASE_URL, {
                params: {
                    location: `${lat},${lng}`,
                    radius,
                    key: process.env.GOOGLE_API_KEY
                }
            });

            return response.data;

        } catch (error) {
            console.error("Google Places error:", error);
            throw error;
        }
    }
}