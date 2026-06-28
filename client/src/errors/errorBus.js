// let showErrorFn: ((message: string) => void) | null = null;
// export const registerErrorHandler = (fn: (message: string) => void) => {
//   showErrorFn = fn;
// };
// export const emitError = (message: string) => {
//   if (showErrorFn) {
//     showErrorFn(message);
//   }
// };
let showErrorFn = null;
export const registerErrorHandler = (fn) => {
    showErrorFn = fn;
};
export const emitError = (message, type) => {
    if (showErrorFn) {
        showErrorFn(message, type);
    }
};
