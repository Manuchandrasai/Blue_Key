import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const categories = [
    {
      name: 'Living Room',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Create a welcoming space for relaxation and entertainment'
    },
    {
      name: 'Kitchen',
      image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Design a functional and stylish culinary space'
    },
    {
      name: 'Bedroom',
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Transform your bedroom into a peaceful sanctuary'
    },
    {
      name: 'Bathroom',
      image: 'https://images.pexels.com/photos/342800/pexels-photo-342800.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Create a luxurious spa-like experience'
    },
    {
      name: 'Dining Room',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Design an inviting dining space for gatherings'
    },
    {
      name: 'Home Office',
      image: 'https://images.pexels.com/photos/159844/pexels-photo-159844.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Create a productive workspace with inspiring design'
    },
    {
      name: 'Kids Room',
      image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Design a fun and functional space for children'
    },
    {
      name: 'Master Suite',
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Create the ultimate luxury retreat'
    },
    {
      name: 'Outdoor/Patio',
      image: 'https://images.pexels.com/photos/1684187/pexels-photo-1684187.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Extend your living space outdoors'
    },
    {
      name: 'Basement/Recreation',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Transform your basement into an entertainment hub'
    },
    {
      name: 'Entryway/Foyer',
      image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Make a stunning first impression'
    },
    {
      name: 'Guest Room',
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Create a welcoming space for visitors'
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % categories.length);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [categories.length]);

  const scrollToCategories = () => {
    const element = document.getElementById('categories');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Transform Your Space with 
              <span className="text-amber-400"> Elegant Design</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Discover the perfect blend of aesthetics and functionality with our expert house interior design services. 
              We craft spaces that reflect your unique lifestyle and taste, combining modern trends with timeless elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105"
                onClick={scrollToCategories}
              >
                <span>Explore Designs</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-blue-900 font-semibold rounded-lg transition-all duration-300"
                onClick={scrollToContact}
              >
                Get Consultation
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg mb-3 mx-auto">
                  <Star className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-blue-200 text-sm">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg mb-3 mx-auto">
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold">15+</div>
                <div className="text-blue-200 text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg mb-3 mx-auto">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold">98%</div>
                <div className="text-blue-200 text-sm">Client Satisfaction</div>
              </div>
            </div>
          </div>
          
          <div className="relative overflow-hidden">
            <div className="relative z-10 h-96 rounded-lg overflow-hidden shadow-2xl">
              {/* Auto-sliding showcase */}
              <div 
                className="flex transition-transform duration-1000 ease-in-out h-full"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {categories.map((category, index) => (
                  <div key={index} className="min-w-full h-full relative">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                      <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                      <p className="text-blue-100 text-sm">{category.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Slide indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {categories.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide ? 'bg-amber-400 w-6' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
              
              {/* Category name overlay */}
              <div className="absolute top-4 right-4 bg-blue-900/80 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-white font-semibold text-sm">
                  {categories[currentSlide]?.name}
                </span>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-full h-full bg-amber-500 rounded-lg opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;