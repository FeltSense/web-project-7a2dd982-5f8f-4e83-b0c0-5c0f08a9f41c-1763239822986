'use client';

import { Package, Truck, CreditCard, Headphones } from 'lucide-react';

const services = [
  {
    icon: Package,
    title: 'Quality Products',
    description: 'Curated selection of premium products from trusted brands. Every item is carefully selected to meet our high standards of quality and value.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Quick and reliable shipping to your doorstep. Track your orders in real-time and enjoy free shipping on orders over $50.',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Safe and encrypted payment processing. Multiple payment options including credit cards, PayPal, and digital wallets for your convenience.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated customer service team ready to help. Get assistance anytime through phone, email, or live chat for a seamless shopping experience.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We're committed to providing you with the best retail experience through exceptional service and quality products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <service.icon className="h-8 w-8 text-blue-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}