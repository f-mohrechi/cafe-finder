import { createBrowserRouter } from "react-router-dom"
import MainLayout from "../layout/MainLayout"

// Pages
import Home from "@/pages/Home/Home"
import MapPage from "@/pages/Map/MapPage"
import CafeDetails from "@/pages/CafeDetails/CafeDetails"
import NotFound from "@/pages/NotFound/NotFound"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <NotFound />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "map",
                element: <MapPage />,
            },
            {
                path: "cafe/:id",
                element: <CafeDetails />,
            },
        ],
    },
])