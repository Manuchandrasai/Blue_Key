import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Play, Ruler } from 'lucide-react';
import ContactModal from './ContactModal';

interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  video?: string;
  estimatedSize: string;
  productCount?: number;
}

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
        <Link to={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}>
          <div className="relative">
            <div className="aspect-video relative overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {category.video && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-blue-900 ml-1" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </Link>
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3">{category.name}</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">{category.description}</p>
          
          <div className="mb-4">
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
              {category.productCount || 0} designs
            </span>
          </div>
          
          <button
            onClick={() => setIsContactModalOpen(true)}
            className="w-full px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Contact for Quick Support</span>
          </button>
        </div>
      </div>
      
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        category={category.name}
      />
    </>
  );
};

export default CategoryCard;