import React from 'react'

const ServicesSection = () => {
   const services = [
                { icon: 'dumbbell', title: 'Strength Training', description: 'Build muscle and increase your strength with our premium equipment.' },
                { icon: 'running', title: 'Cardio Programs', description: 'Improve your cardiovascular health with our varied cardio equipment.' },
                { icon: 'user-friends', title: 'Group Classes', description: 'Join our group classes for motivation and community support.' },
                { icon: 'apple-alt', title: 'Nutrition Planning', description: 'Get personalized nutrition plans from our certified dietitians.' },
                { icon: 'heartbeat', title: 'Personal Training', description: 'One-on-one sessions with expert trainers for maximum results.' },
                { icon: 'spa', title: 'Recovery Services', description: 'Massage, cryotherapy, and other recovery services to help you heal.' }
            ];

            return (
                <section id="services" className="py-20 bg-white">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900">OUR SERVICES</h2>
                        <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
                            We offer a wide range of services to help you achieve your fitness goals, no matter what they are.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
                            {services.map((service, index) => (
                                <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-lg transition">
                                    <div className="text-orange-500 text-4xl mb-4">
                                        <i className={`fas fa-${service.icon}`}></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                                    <p className="text-gray-600">{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            );
}

export default ServicesSection
