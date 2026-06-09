import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

const API_URL = "http://api:5010";

// Middleware שממיר את הנתיב ל־API
app.use("/api", async (req, res) => {
  try {
    console.log("====================================================");
    console.log(`➡️ INCOMING: ${req.method} ${req.originalUrl}`);
    console.log("Body:", req.body);

    // חיתוך הנתיב
    let pathToSend = req.originalUrl.replace("/api", "");

    // אם זה GET עם פסיק, נפריד את הערכים
    if (req.method === "GET" && pathToSend.includes(",")) {
      const [first, second] = pathToSend.split(",");
      // נתיב חדש שמתאים ל־API שלך
      pathToSend = first + "/" + second;
    }

    const fullUrl = `${API_URL}/api${pathToSend}`;

    console.log("----------------------------------------------------");
    console.log("➡️ TRANSLATION DEBUG:");
    console.log("Original URL     :", req.originalUrl);
    console.log("Path after strip :", pathToSend);
    console.log("Final API URL    :", fullUrl);

    const axiosConfig: any = {
      method: req.method,
      url: fullUrl,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (req.method !== "GET") {
      const modifiedBody = {
        ...req.body,
        middlewareTimestamp: new Date().toISOString(),
      };
      axiosConfig.data = modifiedBody;
      console.log("Data sent to API :", modifiedBody);
    }

    console.log("----------------------------------------------------");
    console.log(`➡️ SENDING TO API: ${req.method} ${fullUrl}`);

    const response = await axios(axiosConfig);

    console.log("⬅️ API RESPONSE STATUS:", response.status);
    console.log("⬅️ API RESPONSE DATA:", response.data);

    return res.status(response.status).json(response.data);
  } catch (error: any) {
    console.log("❌ ERROR OCCURRED");
    console.log("Message:", error.message);

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Data:", error.response.data);
      console.log("URL that failed:", error.config?.url);
    }

    return res.status(error.response?.status || 500).json(
      error.response?.data || {
        message: "Server error",
        details: error.message,
      }
    );
  }
});

app.use((req, res) => {
  console.log(`⚠️ 404 NOT FOUND: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ message: "Route not found in middleware" });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Middleware running on port 3000");
});