import { Link } from "react-router"

const HeroSection = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="grid grid-cols-2 gap-12 items-center">

                <div>
                    <h1 className="text-6xl font-bold leading-tight mb-6">
                        Healthcare at Your Fingertips
                    </h1>
                    <p className="text-xl text-gray-500 mb-8">
                        Connect with qualified doctors, schedule appointments, and manage your health records—all from the comfort of your home.
                    </p>
                    <div className="flex gap-4">
                        <Link to="/signup" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition">
                            Start Free Trial
                        </Link>
                        <button className="px-8 py-4 border-2 border-gray-200 hover:border-blue-600 rounded-lg font-semibold transition">
                            Watch Demo
                        </button>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl h-96 flex items-center justify-center text-6xl">
                    🩺
                </div>

            </div>
        </section>
    )
}

export default HeroSection