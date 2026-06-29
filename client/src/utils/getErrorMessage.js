// import axios from "axios";
// export function getErrorMessage(error: unknown): string {
//   if (axios.isAxiosError(error)) {
//     return error.response?.data?.message || "שגיאה מהשרת";
//   }
//   if (error instanceof Error) {
//     return error.message;
//   }
//   return "שגיאה לא צפויה";
// }
import axios from "axios";
export function getErrorMessage(error) {
    if (axios.isAxiosError(error)) {
        if (!error.response) {
            return {
                message: "אין חיבור לשרת",
                type: "network",
            };
        }
        const status = error.response.status;
        if (status === 400) {
            return {
                message: error.response.data?.message || "בקשה לא תקינה",
                type: "validation",
            };
        }
        if (status >= 500) {
            return {
                message: "שגיאת שרת",
                type: "api",
            };
        }
        return {
            message: "שגיאה מהשרת",
            type: "api",
        };
    }
    if (error instanceof Error) {
        return {
            message: error.message,
            type: "unknown",
        };
    }
    return {
        message: "שגיאה לא צפויה",
        type: "unknown",
    };
}
