// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )



// import React from 'react'
// import { createRoot } from 'react-dom/client'
// import App from './App'
// import { Provider } from 'react-redux'
// import { store } from './app/store'
// import { BrowserRouter } from 'react-router-dom'
// import './index.css'

// const root = createRoot(document.getElementById('root')!)
// root.render(
//   <Provider store={store}>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </Provider>
// )


import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { GoogleOAuthProvider } from "@react-oauth/google";
const container = document.getElementById('root')
if (!container) throw new Error("Root container not found")

const root = createRoot(container)
root.render
(
      <GoogleOAuthProvider clientId="590859615710-vtjblem7ivtdsm9s6lbusis3d1lil0d5.apps.googleusercontent.com">

<App />
 </GoogleOAuthProvider>
)