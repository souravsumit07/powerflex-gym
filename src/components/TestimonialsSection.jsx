import React from 'react'

const TestimonialsSection = () => {
   const testimonials = [
                { name: 'James Wilson', role: 'Member for 2 years', content: 'PowerFlex Gym transformed my life. I lost 50 pounds and gained so much confidence. The trainers are amazing!', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60' },
                { name: 'Lisa Thompson', role: 'Member for 1 year', content: 'The community here is incredible. I look forward to my workouts now. The group classes are challenging and fun!', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60' },
                { name: 'Robert Garcia', role: 'Member for 3 years', content: 'Best decision I ever made. The facilities are top-notch, and the trainers really know how to push you to be your best.', image: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHByb2ZpbGUlMjBwaWN0dXJlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60' }
            ];

            return (
                <section id="testimonials" className="py-20 bg-gray-900 text-white">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-center">WHAT OUR MEMBERS SAY</h2>
                        <p className="text-gray-400 text-center mt-4 max-w-2xl mx-auto">
                            Don't just take our word for it. Here's what our members have to say about their experience.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                            {testimonials.map((testimonial, index) => (
                                <div key={index} className="testimonial-card bg-gray-800 p-8 rounded-xl shadow-lg">
                                    <div className="flex items-center">
                                        <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover" />
                                        <div className="ml-4">
                                            <h3 className="font-bold text-lg">{testimonial.name}</h3>
                                            <p className="text-orange-500 text-sm">{testimonial.role}</p>
                                        </div>
                                    </div>
                                    <p className="mt-6 text-gray-300 italic">"{testimonial.content}"</p>
                                    <div className="mt-6 text-orange-500">
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            );
}

export default TestimonialsSection
