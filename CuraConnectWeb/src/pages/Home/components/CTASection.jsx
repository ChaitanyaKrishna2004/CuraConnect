import { Link } from "react-router"

const CTASection = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-2xl py-20 text-center">
                <h2 className="text-4xl font-bold text-white mb-6">Ready to Take Control of Your Health?</h2>
                <p className="text-xl text-white/90 mb-8">Join CuraConnect today and experience better healthcare</p>
                <Link to="/signup" className="inline-block px-8 py-4 bg-white hover:bg-gray-100 text-blue-600 rounded-lg font-semibold transition">
                    Get Started for Free
                </Link>
            </div>
        </section>
    )
}

export default CTASection