const steps = [
    { step: '1', title: 'Create Account', description: 'Sign up in minutes with your basic information' },
    { step: '2', title: 'Browse Doctors', description: 'Find the right healthcare provider for your needs' },
    { step: '3', title: 'Schedule & Consult', description: 'Book an appointment and start your video consultation' }
]

const HowItWorks = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl px-8 py-16">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">How It Works</h2>
                    <p className="text-lg text-gray-500">Get connected to a doctor in 3 simple steps</p>
                </div>

                <div className="grid grid-cols-3 gap-8">
                    {steps.map((item, idx) => (
                        <div key={idx} className="text-center">
                            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                {item.step}
                            </div>
                            <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                            <p className="text-gray-500">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowItWorks