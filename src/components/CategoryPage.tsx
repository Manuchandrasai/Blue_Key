import React, { useState } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Play, Ruler, MessageCircle, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { useProductContext } from '../context/ProductContext';
import ContactModal from './ContactModal';

const defaultCategoryData: Record<string, { title: string; items: any[] }> = {
  'living-room': {
    title: 'Living Room Designs',
    items: [
      {
        id: '1',
        title: 'Create Zones',
        description: 'Because of the expansive ceilings in this Florida living room, designer Sara Malek designed different hangout zones throughout the space. Each zone is differentiated by a different seating arrangement and lighting scheme. The key to making this work is ensuring that each zone has products you can see in a modern, livable way.',
        image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        tips: ['Use different lighting for each zone', 'Vary seating arrangements', 'Maintain visual flow between areas']
      },
      {
        id: '2',
        title: 'Add a Pattern',
        description: 'A solid-color sofa can be a great way to color-block your living room, but sometimes you need something more. Incorporating a patterned accent chair, designer Cortney Bishop paired the subtle blue sofa with a dramatic rug and bold artwork to create visual interest and depth.',
        image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
        tips: ['Mix patterns with solid colors', 'Use accent pieces for visual interest', 'Balance bold elements with neutrals']
      },
      {
        id: '3',
        title: 'Embrace a Colored Sofa',
        description: 'There\'s no rule that says sofas have to be beige, living room without overwhelming the eye, opt for a bold, saturated fabric. Here, designer Stephanie Sabbe chose a deep emerald green that anchors the space while allowing other elements to shine.',
        image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Choose rich, saturated colors', 'Balance with neutral accessories', 'Consider the room\'s natural light']
      }
    ]
  },
  'kitchen': {
    title: 'Kitchen Designs',
    items: [
      {
        id: '1',
        title: 'Modern Minimalism',
        description: 'Clean lines and uncluttered surfaces define this contemporary kitchen design. The seamless integration of appliances and hidden storage solutions create a serene cooking environment that emphasizes functionality without sacrificing style.',
        image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        tips: ['Maximize counter space', 'Use hidden storage solutions', 'Choose quality over quantity']
      },
      {
        id: '2',
        title: 'Farmhouse Charm',
        description: 'Rustic elements meet modern convenience in this farmhouse-inspired kitchen. Exposed beams, vintage fixtures, and natural materials create a warm, inviting atmosphere perfect for family gatherings and entertaining.',
        image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Incorporate natural materials', 'Mix vintage with modern', 'Create a cozy atmosphere']
      },
      {
        id: '3',
        title: 'Luxury Statement',
        description: 'Premium materials and sophisticated finishes elevate this kitchen to luxury status. Marble countertops, custom cabinetry, and professional-grade appliances create a space that\'s both beautiful and highly functional.',
        image: 'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Invest in quality materials', 'Focus on craftsmanship', 'Plan for entertaining']
      }
    ]
  },
  'bedroom': {
    title: 'Bedroom Designs',
    items: [
      {
        id: '1',
        title: 'Serene Sanctuary',
        description: 'Transform your bedroom into a peaceful retreat with soft, neutral tones and luxurious textures. Layer different fabrics and incorporate natural elements to create a calming environment that promotes rest and relaxation.',
        image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
        tips: ['Use calming color palettes', 'Layer textures for comfort', 'Minimize clutter']
      },
      {
        id: '2',
        title: 'Bold Statement',
        description: 'Make a dramatic impact with rich colors and striking patterns. A bold accent wall or statement headboard can transform a simple bedroom into a sophisticated personal retreat that reflects your unique style.',
        image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Create a focal point', 'Balance bold with neutral', 'Consider lighting effects']
      },
      {
        id: '3',
        title: 'Cozy Comfort',
        description: 'Embrace hygge principles with warm, inviting elements that make your bedroom feel like a cozy cocoon. Soft lighting, plush textiles, and personal touches create an intimate space perfect for unwinding.',
        image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Focus on comfort', 'Use warm lighting', 'Add personal touches']
      }
    ]
  },
  'bathroom': {
    title: 'Bathroom Designs',
    items: [
      {
        id: '1',
        title: 'Spa-Like Luxury',
        description: 'Create a resort-style bathroom experience with premium fixtures, natural materials, and thoughtful lighting. Incorporate elements like rainfall showers, heated floors, and ambient lighting for the ultimate relaxation space.',
        image: 'https://images.pexels.com/photos/342800/pexels-photo-342800.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        tips: ['Invest in quality fixtures', 'Use natural materials', 'Create ambient lighting']
      },
      {
        id: '2',
        title: 'Modern Minimalist',
        description: 'Clean lines and uncluttered surfaces define this contemporary bathroom design. Floating vanities, frameless glass, and neutral color palettes create a serene, spa-like atmosphere.',
        image: 'https://images.pexels.com/photos/1454804/pexels-photo-1454804.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Maximize space efficiency', 'Choose timeless materials', 'Focus on functionality']
      },
      {
        id: '3',
        title: 'Classic Elegance',
        description: 'Timeless design elements like marble surfaces, traditional fixtures, and sophisticated color schemes create a bathroom that will never go out of style. Perfect for those who appreciate enduring beauty.',
        image: 'https://images.pexels.com/photos/1910472/pexels-photo-1910472.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Choose classic materials', 'Focus on symmetry', 'Invest in quality details']
      }
    ]
  },
  'dining-room': {
    title: 'Dining Room Designs',
    items: [
      {
        id: '1',
        title: 'Formal Elegance',
        description: 'Create an impressive dining experience with sophisticated furniture, dramatic lighting, and rich textures. A statement chandelier and quality dining set set the stage for memorable gatherings.',
        image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
        tips: ['Invest in statement lighting', 'Choose quality furniture', 'Create intimate atmosphere']
      },
      {
        id: '2',
        title: 'Casual Comfort',
        description: 'Design a relaxed dining space perfect for everyday meals and casual entertaining. Comfortable seating, warm colors, and flexible layouts make this space both functional and inviting.',
        image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Prioritize comfort', 'Use flexible seating', 'Create warm atmosphere']
      },
      {
        id: '3',
        title: 'Modern Sophistication',
        description: 'Contemporary design meets functional dining in this sleek space. Clean lines, innovative materials, and thoughtful details create a dining room that\'s both stylish and practical.',
        image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Focus on clean lines', 'Use innovative materials', 'Balance style with function']
      }
    ]
  },
  'home-office': {
    title: 'Home Office Designs',
    items: [
      {
        id: '1',
        title: 'Productive Workspace',
        description: 'Design a home office that maximizes productivity with ergonomic furniture, ample storage, and inspiring decor. Good lighting and organization systems are key to creating an efficient work environment.',
        image: 'https://images.pexels.com/photos/159844/pexels-photo-159844.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        tips: ['Invest in ergonomic furniture', 'Maximize natural light', 'Create organized storage']
      },
      {
        id: '2',
        title: 'Creative Studio',
        description: 'Foster creativity with an inspiring workspace that reflects your personal style. Incorporate artwork, plants, and unique furniture pieces to create a space that energizes and motivates.',
        image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Add inspiring elements', 'Use creative storage solutions', 'Personalize the space']
      },
      {
        id: '3',
        title: 'Executive Suite',
        description: 'Create a professional home office that commands respect with high-quality furniture, sophisticated finishes, and thoughtful details. Perfect for client meetings and important calls.',
        image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Choose professional furniture', 'Focus on quality details', 'Create impressive backdrop']
      }
    ]
  },
  'kids-room': {
    title: 'Kids Room Designs',
    items: [
      {
        id: '1',
        title: 'Playful Paradise',
        description: 'Create a fun and functional space that grows with your child. Incorporate bright colors, creative storage solutions, and flexible furniture that can adapt as needs change.',
        image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
        tips: ['Use durable materials', 'Create flexible spaces', 'Incorporate fun elements']
      },
      {
        id: '2',
        title: 'Study Haven',
        description: 'Design a space that encourages learning and creativity with dedicated study areas, organized storage, and inspiring decor. Balance fun with functionality for the perfect kids\' room.',
        image: 'https://images.pexels.com/photos/1648771/pexels-photo-1648771.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Create dedicated study areas', 'Use educational decor', 'Organize supplies efficiently']
      },
      {
        id: '3',
        title: 'Teen Retreat',
        description: 'Transform a child\'s room into a teen-friendly space with sophisticated colors, comfortable seating, and personal expression areas. Create a space they\'ll love spending time in.',
        image: 'https://images.pexels.com/photos/1648772/pexels-photo-1648772.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Allow personal expression', 'Create social spaces', 'Use mature color schemes']
      }
    ]
  },
  'master-suite': {
    title: 'Master Suite Designs',
    items: [
      {
        id: '1',
        title: 'Luxury Retreat',
        description: 'Create the ultimate master suite with premium materials, sophisticated design, and spa-like amenities. This is your personal sanctuary where every detail contributes to relaxation and comfort.',
        image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        tips: ['Invest in premium materials', 'Create spa-like atmosphere', 'Focus on comfort details']
      },
      {
        id: '2',
        title: 'Modern Sanctuary',
        description: 'Contemporary design meets ultimate comfort in this sleek master suite. Clean lines, innovative storage, and thoughtful lighting create a sophisticated retreat.',
        image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Use clean, modern lines', 'Incorporate smart storage', 'Focus on quality lighting']
      },
      {
        id: '3',
        title: 'Romantic Haven',
        description: 'Design a romantic master suite with soft textures, warm lighting, and intimate seating areas. Create a space that feels like a luxury hotel suite in your own home.',
        image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Use soft, romantic lighting', 'Add intimate seating', 'Choose luxurious textures']
      }
    ]
  },
  'outdoor-patio': {
    title: 'Outdoor/Patio Designs',
    items: [
      {
        id: '1',
        title: 'Outdoor Living Room',
        description: 'Extend your living space outdoors with comfortable seating, weather-resistant materials, and ambient lighting. Create an outdoor room that\'s perfect for entertaining and relaxation.',
        image: 'https://images.pexels.com/photos/1684187/pexels-photo-1684187.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
        tips: ['Choose weather-resistant materials', 'Create comfortable seating', 'Add ambient lighting']
      },
      {
        id: '2',
        title: 'Garden Paradise',
        description: 'Integrate beautiful landscaping with functional outdoor spaces. Combine dining areas, lounging spaces, and garden elements for a cohesive outdoor experience.',
        image: 'https://images.pexels.com/photos/1684149/pexels-photo-1684149.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Integrate landscaping', 'Create multiple zones', 'Use natural materials']
      },
      {
        id: '3',
        title: 'Entertainment Hub',
        description: 'Design the perfect outdoor entertainment space with cooking areas, dining spaces, and comfortable seating. Perfect for hosting gatherings and enjoying outdoor living.',
        image: 'https://images.pexels.com/photos/1684151/pexels-photo-1684151.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Plan for entertaining', 'Include cooking facilities', 'Create flexible seating']
      }
    ]
  },
  'basement-recreation': {
    title: 'Basement/Recreation Designs',
    items: [
      {
        id: '1',
        title: 'Entertainment Center',
        description: 'Transform your basement into the ultimate entertainment hub with comfortable seating, media systems, and game areas. Create a space the whole family will love.',
        image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        tips: ['Focus on comfort', 'Include entertainment systems', 'Create multiple activity zones']
      },
      {
        id: '2',
        title: 'Home Theater',
        description: 'Create a cinematic experience with professional-grade audio-visual equipment, comfortable theater seating, and proper acoustics. Bring the movie theater experience home.',
        image: 'https://images.pexels.com/photos/1457843/pexels-photo-1457843.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Invest in quality AV equipment', 'Focus on acoustics', 'Choose comfortable seating']
      },
      {
        id: '3',
        title: 'Multi-Purpose Space',
        description: 'Design a flexible basement space that can serve multiple functions - from workout area to office to entertainment space. Smart storage and flexible furniture are key.',
        image: 'https://images.pexels.com/photos/1457844/pexels-photo-1457844.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Use flexible furniture', 'Maximize storage', 'Create defined zones']
      }
    ]
  },
  'entryway-foyer': {
    title: 'Entryway/Foyer Designs',
    items: [
      {
        id: '1',
        title: 'Grand Entrance',
        description: 'Make a stunning first impression with dramatic lighting, elegant furniture, and thoughtful details. Your entryway sets the tone for your entire home.',
        image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
        tips: ['Create dramatic impact', 'Use statement lighting', 'Focus on first impressions']
      },
      {
        id: '2',
        title: 'Functional Welcome',
        description: 'Design an entryway that\'s both beautiful and practical with smart storage solutions, seating, and organization systems. Perfect for busy families.',
        image: 'https://images.pexels.com/photos/1080722/pexels-photo-1080722.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Maximize storage', 'Include seating', 'Organize efficiently']
      },
      {
        id: '3',
        title: 'Compact Style',
        description: 'Make the most of a small entryway with clever design solutions, mirrors to create space, and multi-functional furniture. Prove that size doesn\'t limit style.',
        image: 'https://images.pexels.com/photos/1080723/pexels-photo-1080723.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Use mirrors to expand space', 'Choose multi-functional pieces', 'Keep it uncluttered']
      }
    ]
  },
  'guest-room': {
    title: 'Guest Room Designs',
    items: [
      {
        id: '1',
        title: 'Hotel-Style Comfort',
        description: 'Create a guest room that rivals luxury hotels with premium bedding, thoughtful amenities, and elegant decor. Make your guests feel truly welcomed and pampered.',
        image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
        video: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        tips: ['Invest in quality bedding', 'Provide thoughtful amenities', 'Create welcoming atmosphere']
      },
      {
        id: '2',
        title: 'Multi-Purpose Space',
        description: 'Design a guest room that can also serve as an office or hobby room when not in use. Smart furniture choices and flexible layouts make this possible.',
        image: 'https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Use flexible furniture', 'Create dual-purpose areas', 'Maximize functionality']
      },
      {
        id: '3',
        title: 'Cozy Retreat',
        description: 'Design a warm, inviting guest room that feels like a cozy bed and breakfast. Personal touches and comfortable furnishings create a memorable stay.',
        image: 'https://images.pexels.com/photos/271620/pexels-photo-271620.jpeg?auto=compress&cs=tinysrgb&w=800',
        tips: ['Add personal touches', 'Focus on comfort', 'Create cozy atmosphere']
      }
    ]
  }
};

const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [searchParams] = useSearchParams();
  const subcategoryFilter = searchParams.get('subcategory');
  const { products } = useProductContext();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  
  // Get products for this category
  const categoryProducts = products.filter(product => 
    product.category.toLowerCase().replace(/[\s/]/g, '-') === categoryName
  );
  
  // Filter by subcategory if specified
  const filteredProducts = subcategoryFilter 
    ? categoryProducts.filter(product => 
        product.subcategory && product.subcategory.toLowerCase().replace(/\s+/g, '-') === subcategoryFilter
      )
    : categoryProducts;
  
  // Use admin products if available, otherwise use default data
  const category = categoryName ? {
    title: filteredProducts.length > 0 
      ? `${filteredProducts[0].category} ${subcategoryFilter ? `- ${filteredProducts[0].subcategory}` : 'Designs'}`
      : defaultCategoryData[categoryName]?.title || 'Category Designs',
    items: filteredProducts.length > 0 
      ? filteredProducts.map(product => ({
          id: product.id,
          title: product.name,
          description: product.description,
          image: product.image,
          video: product.video,
          tips: product.designTips || []
        }))
      : defaultCategoryData[categoryName]?.items || []
  } : null;
  
  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <Link to="/" className="text-blue-900 hover:text-blue-800">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const estimatedSizes = {
    'living-room': '200-400 sq ft',
    'kitchen': '100-250 sq ft',
    'bedroom': '120-300 sq ft',
    'bathroom': '40-120 sq ft',
    'dining-room': '120-200 sq ft',
    'home-office': '80-150 sq ft',
    'kids-room': '100-200 sq ft',
    'master-suite': '300-600 sq ft',
    'outdoor-patio': '100-500 sq ft',
    'basement-recreation': '200-800 sq ft',
    'entryway-foyer': '30-100 sq ft',
    'guest-room': '100-250 sq ft'
  };

  // Get subcategories for this category
  const subcategoriesMap: Record<string, string[]> = {
    'Living Room': ['Sofas & Seating', 'Coffee Tables', 'TV Units', 'Lighting', 'Curtains & Blinds', 'Rugs & Carpets'],
    'Kitchen': ['Cabinets', 'Countertops', 'Water Taps', 'Sinks', 'Appliances', 'Backsplash'],
    'Bedroom': ['Beds & Mattresses', 'Wardrobes', 'Dressing Tables', 'Nightstands', 'Mirrors', 'Lighting'],
    'Bathroom': ['Vanities', 'Mirrors', 'Shower Systems', 'Bathtubs', 'Tiles', 'Lighting'],
    'Dining Room': ['Dining Tables', 'Chairs', 'Buffets', 'Lighting', 'Wall Decor', 'Storage'],
    'Home Office': ['Desks', 'Chairs', 'Storage', 'Lighting', 'Decor', 'Tech Setup'],
    'Kids Room': ['Beds', 'Study Tables', 'Storage', 'Play Area', 'Decor', 'Safety Items'],
    'Master Suite': ['Beds', 'Seating Area', 'Walk-in Closet', 'Lighting', 'Decor', 'Storage'],
    'Outdoor/Patio': ['Furniture', 'Lighting', 'Plants', 'Umbrellas', 'Decor', 'Flooring'],
    'Basement/Recreation': ['Seating', 'Entertainment', 'Bar Area', 'Games', 'Storage', 'Lighting'],
    'Entryway/Foyer': ['Console Tables', 'Mirrors', 'Lighting', 'Storage', 'Seating', 'Decor'],
    'Guest Room': ['Beds', 'Storage', 'Seating', 'Lighting', 'Decor', 'Amenities']
  };

  const categoryDisplayName = categoryName?.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ') || '';

  const subcategories = subcategoriesMap[categoryDisplayName] || [];

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const maxPages = Math.min(totalPages, 10); // Limit to 10 pages max
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = () => {
    if (maxPages <= 1) return null;

    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(maxPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Previous button
    pages.push(
      <button
        key="prev"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Previous
      </button>
    );

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-2 text-sm font-medium border-t border-b border-r border-gray-300 ${
            i === currentPage
              ? 'bg-blue-50 text-blue-600 border-blue-500'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          {i}
        </button>
      );
    }

    // Show ellipsis and last page if needed
    if (endPage < maxPages) {
      if (endPage < maxPages - 1) {
        pages.push(
          <span key="ellipsis" className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border-t border-b border-r border-gray-300">
            ...
          </span>
        );
      }
      pages.push(
        <button
          key={maxPages}
          onClick={() => handlePageChange(maxPages)}
          className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border-t border-b border-r border-gray-300 hover:bg-gray-50"
        >
          {maxPages}
        </button>
      );
    }

    // Next button
    pages.push(
      <button
        key="next"
        onClick={() => handlePageChange(Math.min(currentPage + 1, maxPages))}
        disabled={currentPage === maxPages}
        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
      >
        Next
        <ChevronRight className="w-4 h-4 ml-1" />
      </button>
    );

    return (
      <div className="flex justify-center mt-8">
        <nav className="flex" aria-label="Pagination">
          {pages}
        </nav>
      </div>
    );
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link 
              to="/" 
              className="inline-flex items-center space-x-2 text-blue-900 hover:text-blue-800 mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Categories</span>
            </Link>
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{category.title}</h1>
              </div>
              <button
                onClick={() => setIsContactModalOpen(true)}
                className="px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg transition-colors duration-300 flex items-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Contact for Support</span>
              </button>
            </div>
          </div>
        </div>

        {/* Subcategories */}
        {subcategories.length > 0 && (
          <div className="bg-gray-100 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Browse by Subcategories:</h3>
              <div className="flex flex-wrap gap-2">
                <Link
                  to={`/category/${categoryName}`}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    !subcategoryFilter 
                      ? 'bg-blue-900 text-white' 
                      : 'bg-white text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  All ({categoryProducts.length})
                </Link>
                {subcategories.map((subcategory) => {
                  const count = categoryProducts.filter(p => p.subcategory === subcategory).length;
                  const subcategorySlug = subcategory.toLowerCase().replace(/\s+/g, '-');
                  return (
                    <Link
                      key={subcategory}
                      to={`/category/${categoryName}?subcategory=${subcategorySlug}`}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        subcategoryFilter === subcategorySlug
                          ? 'bg-blue-900 text-white'
                          : 'bg-white text-gray-700 hover:bg-blue-50'
                      }`}
                    >
                      {subcategory} ({count})
                    </Link>
                  );
                })}
              </div>
              
              {/* Subcategory Products Grid */}
              {filteredProducts.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    {subcategoryFilter ? `${subcategoryFilter.replace(/-/g, ' ')} Products` : 'All Products'}
                    <span className="text-sm text-gray-500 ml-2">
                      ({Math.min(filteredProducts.length, maxPages * itemsPerPage)} total, showing {startIndex + 1}-{Math.min(endIndex, filteredProducts.length)} of page {currentPage}/{maxPages})
                    </span>
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {currentProducts.map((product) => (
                      <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                        <div className="aspect-square relative">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-3">
                          <h5 className="font-medium text-gray-900 text-sm mb-1 line-clamp-2">{product.name}</h5>
                          <p className="text-xs text-blue-600 mb-1">{product.subcategory}</p>
                          <p className="text-xs text-gray-500">{product.estimatedSize}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Pagination */}
                  {renderPagination()}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {category.items.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No designs yet</h3>
              <p className="text-gray-500 mb-6">
                {subcategoryFilter 
                  ? `No designs found for ${subcategoryFilter.replace(/-/g, ' ')}`
                  : 'No designs have been added to this category yet.'
                }
              </p>
              <button
                onClick={() => setIsContactModalOpen(true)}
                className="px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg transition-colors duration-300"
              >
                Contact for Custom Design
              </button>
            </div>
          ) : (
          <div className="space-y-16">
            {category.items.map((item, index) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-8">
                  {/* Image/Video Section */}
                  <div className="relative mb-8">
                    {/* Number Badge */}
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-900 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg z-10">
                      {index + 1}
                    </div>
                    
                    <div className="aspect-[4/3] relative overflow-hidden rounded-lg">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">{item.title}</h2>
                    <p className="text-gray-700 text-lg leading-relaxed mb-8">
                      {item.description}
                    </p>
                    
                    {/* Tips */}
                    {item.tips && item.tips.length > 0 && (
                      <div className="mb-8">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Design Tips:</h3>
                        <ul className="space-y-2">
                          {item.tips.map((tip: string, tipIndex: number) => (
                            <li key={tipIndex} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-blue-900 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-600">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                    {/* Video Section */}
                    {item.video && (
                      <div className="mb-8">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Watch Design Process:</h3>
                        <div className="aspect-video relative overflow-hidden rounded-lg">
                          <video
                            src={item.video}
                            controls
                            poster={item.image}
                            className="w-full h-full object-cover"
                          >
                            Your browser does not support the video tag.
                          </video>
                        </div>
                      </div>
                    )}


                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button
                        onClick={() => setIsContactModalOpen(true)}
                        className="px-8 py-3 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>Get Quote</span>
                      </button>
                    </div>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </div>

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        category={category.title}
      />
    </>
  );
};

export default CategoryPage;