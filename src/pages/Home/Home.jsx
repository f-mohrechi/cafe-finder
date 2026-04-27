import { Link } from "react-router-dom"

export default function Home() {
    return (
        <div className="p-4">
            <h2>Home Page</h2>
            <Link to="/map" className="text-blue-500">
                Go to Map
            </Link>
        </div>
    )
}