import React from "react"
import ReactDOM from "react-dom/client"
import { RouterProvider } from "react-router-dom"
import { router } from "./app/router/router"
import ReactQueryProvider from "./app/providers/ReactQueryProvider"

import "./index.css"

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <ReactQueryProvider>
            <RouterProvider router={router} />
        </ReactQueryProvider>
    </React.StrictMode>
)