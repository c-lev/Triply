// let showErrorFn: ((message: string) => void) | null = null;

// export const registerErrorHandler = (fn: (message: string) => void) => {
//   showErrorFn = fn;
// };

// export const emitError = (message: string) => {
//   if (showErrorFn) {
//     showErrorFn(message);
//   }
// };









let showErrorFn: ((message: string, type?: string) => void) | null = null;

export const registerErrorHandler = (fn: (message: string, type?: string) => void) => {
  showErrorFn = fn;
};

export const emitError = (message: string, type?: string) => {
  if (showErrorFn) {
    showErrorFn(message, type);
  }
};