import React from 'react'

const PricingSection = () => {
  
    const plans = [
                { name: 'Basic', price: '49', features: ['Access to gym facilities', 'Free fitness assessment', 'Locker room access', 'No contract'] },
                { name: 'Pro', price: '79', popular: true, features: ['All Basic features', 'Group classes', '3 personal training sessions', 'Nutrition planning'] },
                { name: 'Elite', price: '119', features: ['All Pro features', 'Unlimited personal training', 'Cryotherapy recovery', 'Supplement guidance', '24/7 access'] }
            ];

            return (
                <section id="pricing" className="py-20 bg-white">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900">MEMBERSHIP PLANS</h2>
                        <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
                            Choose the plan that works best for you and get started on your fitness journey today.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
                            {plans.map((plan, index) => (
                                <div key={index} className={`pricing-card bg-gray-50 p-8 rounded-xl shadow-md ${plan.popular ? 'popular bg-orange-50' : ''}`}>
                                    <h3 className="text-2xl font-bold text-gray-900 text-center">{plan.name}</h3>
                                    <div className="text-center mt-6">
                                        <span className="text-4xl font-bold">${plan.price}</span>
                                        <span className="text-gray-600">/month</span>
                                    </div>
                                    <ul className="mt-8 space-y-4">
                                        {plan.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-center">
                                                <i className="fas fa-check text-green-500 mr-3"></i>
                                                <span className="text-gray-600">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button className={`mt-10 w-full py-3 rounded-full font-semibold transition ${plan.popular ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-gray-800 hover:bg-gray-900 text-white'}`}>
                                        Select Plan
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            );
        }

export default PricingSection
