const features = [
    { icon: '🎥', title: 'HD Video Consultations', description: 'Crystal-clear video calls with licensed healthcare providers' },
    { icon: '🔒', title: 'HIPAA Compliant', description: 'Your medical data is encrypted and securely protected' },
    { icon: '⚡', title: '24/7 Availability', description: 'Access healthcare services anytime, anywhere' },
    { icon: '💬', title: 'Secure Messaging', description: 'Direct communication with your healthcare team' },
    { icon: '📋', title: 'Health Records', description: 'Complete access to your medical history and lab reports' },
    { icon: '👨‍⚕️', title: 'Expert Doctors', description: 'Network of qualified and experienced healthcare professionals' }
]

const FeaturesSection = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-4">Why Choose CuraConnect?</h2>
                <p className="text-lg text-gray-500">Everything you need for better healthcare</p>
            </div>

            <div className="grid grid-cols-3 gap-8">
                {features.map((feature, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6">
                        <div className="text-4xl mb-4">{feature.icon}</div>
                        <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                        <p className="text-gray-500">{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default FeaturesSection