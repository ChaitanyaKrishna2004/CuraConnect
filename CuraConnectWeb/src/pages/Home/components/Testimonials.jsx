const testimonials = [
    { name: 'Sarah Johnson', role: 'Patient', rating: 5, text: 'CuraConnect has made it so convenient to get medical advice without leaving my home. Highly recommended!' },
    { name: 'Dr. Michael Chen', role: 'Healthcare Provider', rating: 5, text: 'The platform is user-friendly and allows me to provide better care to my patients. Great technology!' },
    { name: 'Emily Rodriguez', role: 'Patient', rating: 5, text: 'The doctors on CuraConnect are professional and the quality of care is excellent. Worth every penny!' }
]

const Testimonials = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-4">What Patients Say</h2>
                <p className="text-lg text-gray-500">Join thousands of satisfied users</p>
            </div>

            <div className="grid grid-cols-3 gap-8">
                {testimonials.map((testimonial, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6">
                        <div className="flex gap-1 mb-4">
                            {[...Array(testimonial.rating)].map((_, i) => (
                                <span key={i} className="text-yellow-400">★</span>
                            ))}
                        </div>
                        <p className="text-gray-500 mb-4">"{testimonial.text}"</p>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Testimonials