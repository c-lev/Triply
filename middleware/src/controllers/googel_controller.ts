// import express from "express";
// import axios from "axios";

// const router = express.Router();

// /**
//  * GET /api/google/places
//  * מקבל lat + lng ומחזיר מקומות מ-Google Places API
//  */
// router.get("/places", async (req, res) => {
//     try {
//         // קבלת נתונים מהבקשה של הלקוח
//         const lat = req.query.lat;
//         const lng = req.query.lng;

//         // בדיקה בסיסית
//         if (!lat || !lng) {
//             return res.status(400).json({
//                 message: "lat and lng are required"
//             });
//         }

//         // קריאה ל-Google Places API
//         const response = await axios.get(
//             "https://maps.googleapis.com/maps/api/place/nearbysearch/json",
//             {
//                 params: {
//                     location: `${lat},${lng}`,
//                     radius: 2000,
//                     key: process.env.GOOGLE_API_KEY
//                 }
//             }
//         );

//         // החזרת הנתונים כמו שהם (שלב ראשון בלבד)
//         return res.status(200).json(response.data);

//     } catch (error) {
//         console.error("Google API error:", error);

//         return res.status(500).json({
//             message: "Failed to fetch data from Google Places API"
//         });
//     }
// });

// export default router;