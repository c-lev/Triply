// import axios from "axios";
// import { getErrorMessage } from "../utils/getErrorMessage";
// import { emitError } from "../errors/errorBus";

// const axiosClient = axios.create({
//   baseURL: import.meta.env.VITE_MIDDLEWARE,
// });

// axiosClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const message = getErrorMessage(error);

//     emitError(message);

//     return Promise.reject(error);
//   }
// );

// export default axiosClient;



import axios from "axios";
import { getErrorMessage } from "../utils/getErrorMessage";
import { emitError } from "../errors/errorBus";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_MIDDLEWARE,
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const result = getErrorMessage(error);

    emitError(result.message, result.type); // 🔥 עכשיו גם type

    return Promise.reject(error);
  }
);

export default axiosClient;