// import { Router } from "express";
// import axios from "axios";

// const router = Router();
// const API_URL = "http://api:5010";

// // router.get("/:id", async (req, res) => {
// //   try {
// //     const response = await axios.get(`${API_URL}/api/user/${req.params.name}/{req.params.PhoneOrEmail}`);
// //     res.status(response.status).json(response.data);
// //   } catch (error: any) {
// //     res.status(error.response?.status || 500).json(error.response?.data || { message: error.message });
// //   }
// // });

// router.get("/:name/:PhoneOrEmail", async (req, res) => {
//   try {
//     const response = await axios.get(`${API_URL}/api/user/${req.params.name}/${req.params.PhoneOrEmail}`);
//     res.status(response.status).json(response.data);
//   } catch (error: any) {
//     res.status(error.response?.status || 500).json(error.response?.data || { message: error.message });
//   }
// });

// export default router;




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
// router.get("/:name/:PhoneOrEmail", async (req, res) => {
//   try {const response = await axios.get(
//       `${API_URL}/api/User/${req.params.name}/${req.params.PhoneOrEmail}`);
//     res.status(response.status).json(response.data);}catch (error: any) {
//     if (error.response?.status === 404) {console.log("my error is 404")
//       try {console.log(`"${API_URL}/api/User/Users" :this is a url;  `);
//         console.log(`name: ${req.params.name}, PhoneOrEmail:${req.params.PhoneOrEmail}`);
//         const response = await axios.post(
//           `${API_URL}/api/User/Users`,
//           {
//             name: req.params.name,
//             PhoneOrEmail: req.params.PhoneOrEmail
//           }

//         );
//         // res.status(201).json(response.data);
//       } catch (error: any) {
//         console.log(`The 404 are error: ${error.message}`)
//         res.status(error.response?.status || 500).json(
//           error.response?.data || {
//             message: error.message,
//           }
//         );
//       }
//     }
//     else {
//       console.log("not 404")
//       res.status(error.response?.status || 500).json(
//         error.response?.data || {
//           message: error.message,
//         }
//       );

//     }


//   }

// });











// router.post("/Users",async(req,res)=>{
//   try{
//     const response = await axios.post(
//       `${API_URL}/api/User/Users`,
//     {
//       name:"",
//       PhoneOrEmail:""
//     }
//     );
//     res.status(response.status).json(response.data);
//   }catch(error:any){
//     res.status(error.response?.status || 500).json(
//       error.response?.data || {
//         message: error.message,
//       }
//     );
//   }





// })

export default router;