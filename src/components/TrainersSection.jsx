import React from 'react'

const TrainersSection = () => {
   const trainers = [
                { name: 'Mike Johnson', specialty: 'Strength Training', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGd5bSUyMHRyYWluZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60' },
                { name: 'Sarah Williams', specialty: 'Yoga & Flexibility', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8eW9nYSUyMHRyYWluZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60' },
                { name: 'David Chen', specialty: 'CrossFit', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHRyYWluZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60' },
                { name: 'Emily Rodriguez', specialty: 'Nutrition & Wellness', image: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHRyYWluZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60' }
            ];

            return (
                <section id="trainers" className="py-20 bg-gray-900 text-white">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-center">MEET OUR TRAINERS</h2>
                        <p className="text-gray-400 text-center mt-4 max-w-2xl mx-auto">
                            Our certified trainers are here to guide, motivate, and help you achieve your fitness goals.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
                            {trainers.map((trainer, index) => (
                                <div key={index} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg">
                                    <img src={trainer.image} alt={trainer.name} className="w-full h-64 object-cover" />
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold">{trainer.name}</h3>
                                        <p className="text-orange-500 mt-2">{trainer.specialty}</p>
                                        <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition">
                                            View Profile
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            );
}

export default TrainersSection
