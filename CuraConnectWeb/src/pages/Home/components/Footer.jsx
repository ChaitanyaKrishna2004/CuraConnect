const Footer = () => {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-4 gap-8 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">🏥</span>
                            <span className="font-bold">CuraConnect</span>
                        </div>
                        <p className="text-sm text-gray-500">Secure telehealth appointments at your convenience</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-blue-600 transition">Features</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Pricing</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Security</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-blue-600 transition">About</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Blog</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-blue-600 transition">Privacy</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Terms</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Compliance</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-200 pt-8 flex items-center justify-between">
                    <p className="text-sm text-gray-500">© 2025 CuraConnect. All rights reserved.</p>
                    <div className="flex gap-4 text-gray-500">
                        <a href="#" className="hover:text-blue-600 transition">Twitter</a>
                        <a href="#" className="hover:text-blue-600 transition">LinkedIn</a>
                        <a href="#" className="hover:text-blue-600 transition">Facebook</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer