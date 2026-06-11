import { useState } from "react"
import { Link } from "react-router"

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [rememberMe, setRememberMe] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log({ email, password, rememberMe })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex flex-col items-center justify-center px-4">

            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">🏥</div>
                <h1 className="text-3xl font-bold">CuraConnect</h1>
                <p className="text-gray-500 mt-2">Welcome back to your healthcare</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-md">
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="patient@example.com"
                        className="w-full px-4 py-3 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-xs text-gray-400 mt-1">Try: patient@example.com</p>
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-xs text-gray-400 mt-1">Try: password</p>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                        <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                        />
                        Remember me
                    </label>
                    <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
                </div>

                <button
                    onClick={handleSubmit}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
                >
                    Sign In
                </button>
            </div>

            <p className="text-gray-500 mt-6 text-sm">
                Don't have an account? <Link to="/signup" className="text-blue-600 font-semibold hover:underline">Create one</Link>
            </p>

            <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 w-full max-w-md text-sm">
                <p className="font-semibold mb-2">Demo Credentials:</p>
                <p>👤 Patient: patient@example.com</p>
                <p>👨‍⚕️ Doctor: doctor@example.com</p>
                <p>Password: password</p>
            </div>

        </div>
    )
}

export default Login