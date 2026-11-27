import React from 'react';
import { Award, Users, Star, Clock } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            About Blue Key Interior Design
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            With over 15 years of experience, we transform spaces into beautiful, functional environments 
            that reflect your unique style and enhance your daily living experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-4 mx-auto">
              <Award className="w-8 h-8 text-blue-900" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Award Winning</h3>
            <p className="text-gray-600">Recognized for excellence in interior design and customer satisfaction</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-4 mx-auto">
              <Users className="w-8 h-8 text-blue-900" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Team</h3>
            <p className="text-gray-600">Professional designers with diverse expertise and creative vision</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-4 mx-auto">
              <Star className="w-8 h-8 text-blue-900" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Focus</h3>
            <p className="text-gray-600">Premium materials and attention to detail in every project</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-4 mx-auto">
              <Clock className="w-8 h-8 text-blue-900" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Timely Delivery</h3>
            <p className="text-gray-600">Projects completed on schedule with efficient project management</p>
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Design Philosophy</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                At Blue Key Interior Design, we believe that great design is more than just aesthetics. 
                It's about creating spaces that enhance your lifestyle, reflect your personality, and 
                provide comfort and functionality for years to come.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our collaborative approach ensures that every project is uniquely tailored to our 
                clients' needs, preferences, and budget, resulting in spaces that truly feel like home.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Our Design Process" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;