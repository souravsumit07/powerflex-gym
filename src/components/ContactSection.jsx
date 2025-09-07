import React from 'react'

const ContactSection = () => {
   return (
                <section id="contact" className="py-20 bg-white">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900">GET IN TOUCH</h2>
                        <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
                            Have questions? Want to schedule a tour? Contact us today and we'll be happy to help.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-6">CONTACT INFORMATION</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start">
                                        <div className="text-orange-500 text-xl mr-4">
                                            <i className="fas fa-map-marker-alt"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">Address</h4>
                                            <p className="text-gray-600">123 Fitness Street, Health City, HC 12345</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="text-orange-500 text-xl mr-4">
                                            <i className="fas fa-phone"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">Phone</h4>
                                            <p className="text-gray-600">(555) 123-4567</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="text-orange-500 text-xl mr-4">
                                            <i className="fas fa-envelope"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">Email</h4>
                                            <p className="text-gray-600">info@powerflexgym.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="text-orange-500 text-xl mr-4">
                                            <i className="fas fa-clock"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">Hours</h4>
                                            <p className="text-gray-600">Monday-Friday: 5am - 11pm</p>
                                            <p className="text-gray-600">Saturday-Sunday: 7am - 9pm</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-6">SEND US A MESSAGE</h3>
                                <form className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Name</label>
                                        <input type="text" id="name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="Your name" />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                                        <input type="email" id="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="Your email" />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Message</label>
                                        <textarea id="message" rows="5" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="Your message"></textarea>
                                    </div>
                                    <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition">
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            );
        
}

export default ContactSection
