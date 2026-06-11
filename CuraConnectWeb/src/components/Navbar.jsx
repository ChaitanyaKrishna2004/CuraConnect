import { Link } from "react-router"

const Navbar = () => {
    return (
        <nav className="border-b border-gray-200 sticky top-0 z-40 bg-white/95 backdrop-blur">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="text-3xl">🏥</span>
                    <span className="text-xl font-bold">CuraConnect</span>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/login" className="font-medium hover:text-blue-600 transition">
                        Sign In
                    </Link>
                    <Link to="/signup" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition">
                        Get Started
                    </Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar