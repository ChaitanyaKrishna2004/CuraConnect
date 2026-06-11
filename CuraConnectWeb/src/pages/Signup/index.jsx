import { useState } from "react"
import { Link } from "react-router"

const Signup = () => {
    const [role, setRole] = useState("patient")
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [agreed, setAgreed] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log({ role, name, email, password, confirmPassword, agreed })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex flex-col items-center justify-center px-4 py-12">

            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">🏥</div>
                <h1 className="text-3xl font-bold">CuraConnect</h1>
                <p className="text-gray-500 mt-2">Create your account to get started</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-md">

                <div className="mb-6">
                    <label className="block text-sm font-medium mb-3">I am a:</label>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setRole("patient")}
                            className={`flex-1 py-3 rounded-xl border-2 font-medium transition ${role === "patient" ? "border-blue-600 text-blue-600" : "border-gray-200 text-gray-600"}`}
                        >
                            👤 Patient
                        </button>
                        <button
                            onClick={() => setRole("doctor")}
                            className={`flex-1 py-3 rounded-xl border-2 font-medium transition ${role === "doctor" ? "border-blue-600 text-blue-600" : "border-gray-200 text-gray-600"}`}
                        >
                            👨‍⚕️ Doctor
                        </button>
                    </div>
                </div>

                <div className="mb-5">
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="mb-5">
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="mb-5">
                    <label className="block text-sm font-medium mb-2">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="mb-5">
                    <label className="block text-sm font-medium mb-2">Confirm Password</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="mb-6">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                        <input
                            type="checkbox"
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                        />
                        I agree to the Terms of Service and Privacy Policy
                    </label>
                </div>

                <button
                    onClick={handleSubmit}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
                >
                    Create Account
                </button>
            </div>

            <p className="text-gray-500 mt-6 text-sm">
                Already have an account? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Sign in</Link>
            </p>

        </div>
    )
}

export default Signup