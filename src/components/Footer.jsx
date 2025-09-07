import React from 'react'

const Footer = () => {
  return (
                <footer className="bg-gray-900 text-white py-12">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            <div>
                                <h3 className="text-2xl font-bold mb-4">
                                    <span className="text-orange-500">Power</span>Flex
                                </h3>
                                <p className="text-gray-400">
                                    Your premier fitness destination with state-of-the-art facilities and expert trainers to help you achieve your goals.
                                </p>
                                <div className="flex space-x-4 mt-6">
                                    <a href="#" className="text-gray-400 hover:text-orange-500 transition">
                                        <i className="fab fa-facebook-f"></i>
                                    </a>
                                    <a href="#" className="text-gray-400 hover:text-orange-500 transition">
                                        <i className="fab fa-twitter"></i>
                                    </a>
                                    <a href="#" className="text-gray-400 hover:text-orange-500 transition">
                                        <i className="fab fa-instagram"></i>
                                    </a>
                                    <a href="#" className="text-gray-400 hover:text-orange-500 transition">
                                        <i className="fab fa-linkedin-in"></i>
                                    </a>
                                </div>
                            </div>
                            
                            <div>
                                <h4 className="text-lg font-bold mb-4">QUICK LINKS</h4>
                                <ul className="space-y-2">
                                    <li><a href="#home" className="text-gray-400 hover:text-orange-500 transition">Home</a></li>
                                    <li><a href="#services" className="text-gray-400 hover:text-orange-500 transition">Services</a></li>
                                    <li><a href="#trainers" className="text-gray-400 hover:text-orange-500 transition">Trainers</a></li>
                                    <li><a href="#pricing" className="text-gray-400 hover:text-orange-500 transition">Pricing</a></li>
                                    <li><a href="#testimonials" className="text-gray-400 hover:text-orange-500 transition">Testimonials</a></li>
                                </ul>
                            </div>
                            
                            <div>
                                <h4 className="text-lg font-bold mb-4">HOURS</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li>Monday-Friday: 5am - 11pm</li>
                                    <li>Saturday: 7am - 9pm</li>
                                    <li>Sunday: 7am - 9pm</li>
                                    <li>Holidays: 8am - 5pm</li>
                                </ul>
                            </div>
                            
                            <div>
                                <h4 className="text-lg font-bold mb-4">NEWSLETTER</h4>
                                <p className="text-gray-400 mb-4">Subscribe to our newsletter for fitness tips and special offers.</p>
                                <form className="flex">
                                    <input type="email" placeholder="Your email" className="px-4 py-2 w-full rounded-l-lg focus:outline-none" />
                                    <button type="submit" className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-lg">
                                        <i className="fas fa-paper-plane"></i>
                                    </button>
                                </form>
                            </div>
                        </div>
                        
                        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
                            <p>&copy; 2023 PowerFlex Gym. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            );
        }

export default Footer
