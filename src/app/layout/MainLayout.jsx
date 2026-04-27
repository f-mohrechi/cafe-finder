import { Outlet } from "react-router-dom"

export default function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="p-4 border-b">
                <h1 className="text-lg font-bold">Cafe Finder</h1>
            </header>

            {/* Page Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="p-4 border-t text-center text-sm">
                © 2026
            </footer>
        </div>
    )
}