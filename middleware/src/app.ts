console.log("atart app");
import express from "express";
import userController from "./controllers/user_controller";
import fullController from "./controllers/full_controller";
// import routeController from "./controllers/route_controller";
// import datailsOfLtinerarycontroller from "./controllers/datailsOfLtinerary_controller";
import ereaController from "./controllers/erea_controller";
import interestsController from "./controllers/interests_controller";
import typeController from "./controllers/type_controller";
import googelController from "./controllers/googel_controller";
import cors from "cors";
const MY_PORT = process.env.MY_PORT;
const API_CORS = process.env.API_CORS;
const app = express();
app.use(express.json());
console.log(`${API_CORS}--------------------`);
app.use(cors({
  origin: API_CORS,
  credentials:true
}));
// app.options("*", cors());
console.log(`--------------${app}------------`);

app.get('/', (req, res)=>{
  console.log('server works')
  res.status(200).send('server works')
})

// מחברים את ה־Controllers
app.use("/api/User", userController);
// app.use("/api/Ltinerary" ,ltineraryController);
// app.use("/api/Site" ,routeController);
// app.use("/api/DetailsOfLtinerary", datailsOfLtinerarycontroller);
app.use("/api/Erea",ereaController);
app.use("/api/Interests",interestsController);
app.use("/api/Type",typeController);
app.use("/api/trip",fullController);
app.use("/api/googel",googelController);


// app.site("/api/site")

// Not Found Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Start Server
app.listen(Number(MY_PORT)||3000, "0.0.0.0", () => {
  console.log(Number(MY_PORT))
  console.log("Server running on port 3000");
});