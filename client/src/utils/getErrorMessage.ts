import axios from "axios";

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || "שגיאה מהשרת";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "שגיאה לא צפויה";
}