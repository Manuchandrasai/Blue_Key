import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, ChevronLeft, Phone, Mail, User } from 'lucide-react';
import { useProductContext } from '../context/ProductContext';


  const categories = [
    {
      name: 'Living Room',
      icon: '🛋️',
      subcategories: [
        {
          name: 'Sofas & Seating',
          items: ['Sectional Sofas', 'Recliners', 'Armchairs', 'Loveseats', 'Ottoman', 'Bean Bags']
        },
        {
          name: 'Coffee Tables',
          items: ['Glass Coffee Tables', 'Wooden Coffee Tables', 'Metal Coffee Tables', 'Storage Coffee Tables', 'Nesting Tables']
        },
        {
          name: 'TV Units',
          items: ['Wall Mounted TV Units', 'Floor Standing TV Units', 'Corner TV Units', 'TV Cabinets']
        },
        {
          name: 'Lighting',
          items: ['Ceiling Lights', 'Floor Lamps', 'Table Lamps', 'Wall Sconces', 'Chandeliers']
        },
        {
          name: 'Curtains & Blinds',
          items: ['Blackout Curtains', 'Sheer Curtains', 'Venetian Blinds', 'Roller Blinds', 'Roman Blinds']
        },
        {
          name: 'Rugs & Carpets',
          items: ['Area Rugs', 'Persian Rugs', 'Modern Rugs', 'Outdoor Rugs', 'Runner Rugs']
        }
      ]
    },
    {
      name: 'Kitchen',
      icon: '🍳',
      subcategories: [
        {
          name: 'Cabinets',
          items: ['Upper Cabinets', 'Base Cabinets', 'Tall Cabinets', 'Kitchen Islands', 'Pantry Cabinets']
        },
        {
          name: 'Countertops',
          items: ['Granite Countertops', 'Marble Countertops', 'Quartz Countertops', 'Wooden Countertops']
        },
        {
          name: 'Water Taps',
          items: ['Kitchen Faucets', 'Pull-Down Faucets', 'Commercial Faucets', 'Touchless Faucets']
        },
        {
          name: 'Sinks',
          items: ['Undermount Sinks', 'Farmhouse Sinks', 'Double Bowl Sinks', 'Bar Sinks']
        },
        {
          name: 'Appliances',
          items: ['Refrigerators', 'Dishwashers', 'Ovens', 'Microwaves', 'Range Hoods']
        },
        {
          name: 'Backsplash',
          items: ['Subway Tiles', 'Mosaic Tiles', 'Natural Stone', 'Glass Tiles', 'Metal Backsplash']
        }
      ]
    },
    {
      name: 'Bedroom',
      icon: '🛏️',
      subcategories: [
        {
          name: 'Beds & Mattresses',
          items: ['Platform Beds', 'Storage Beds', 'Bunk Beds', 'Memory Foam Mattresses', 'Spring Mattresses']
        },
        {
          name: 'Wardrobes',
          items: ['Walk-in Wardrobes', 'Sliding Door Wardrobes', 'Hinged Wardrobes', 'Modular Wardrobes']
        },
        {
          name: 'Dressing Tables',
          items: ['Modern Dressing Tables', 'Vintage Dressing Tables', 'Wall Mounted Vanities', 'Corner Dressing Tables']
        },
        {
          name: 'Nightstands',
          items: ['Wooden Nightstands', 'Metal Nightstands', 'Floating Nightstands', 'Storage Nightstands']
        },
        {
          name: 'Mirrors',
          items: ['Full Length Mirrors', 'Decorative Mirrors', 'LED Mirrors', 'Antique Mirrors']
        },
        {
          name: 'Lighting',
          items: ['Pendant Lights', 'Bedside Lamps', 'Ceiling Fans', 'String Lights', 'Reading Lights']
        }
      ]
    },
    {
      name: 'Bathroom',
      icon: '🚿',
      subcategories: [
        {
          name: 'Vanities',
          items: ['Single Vanities', 'Double Vanities', 'Floating Vanities', 'Traditional Vanities']
        },
        {
          name: 'Mirrors',
          items: ['LED Mirrors', 'Medicine Cabinets', 'Decorative Mirrors', 'Magnifying Mirrors']
        },
        {
          name: 'Shower Systems',
          items: ['Rain Showers', 'Handheld Showers', 'Steam Showers', 'Shower Panels']
        },
        {
          name: 'Bathtubs',
          items: ['Freestanding Tubs', 'Built-in Tubs', 'Corner Tubs', 'Whirlpool Tubs']
        },
        {
          name: 'Tiles',
          items: ['Ceramic Tiles', 'Porcelain Tiles', 'Natural Stone', 'Mosaic Tiles']
        },
        {
          name: 'Lighting',
          items: ['Vanity Lights', 'Recessed Lights', 'Exhaust Fans', 'Heat Lamps']
        }
      ]
    },
    {
      name: 'Dining Room',
      icon: '🍽️',
      subcategories: [
        {
          name: 'Dining Tables',
          items: ['Extendable Tables', 'Round Tables', 'Rectangular Tables', 'Counter Height Tables']
        },
        {
          name: 'Chairs',
          items: ['Dining Chairs', 'Bar Stools', 'Bench Seating', 'Accent Chairs']
        },
        {
          name: 'Buffets',
          items: ['Sideboards', 'China Cabinets', 'Bar Carts', 'Display Cabinets']
        },
        {
          name: 'Lighting',
          items: ['Chandeliers', 'Pendant Lights', 'Track Lighting', 'Wall Sconces']
        },
        {
          name: 'Wall Decor',
          items: ['Artwork', 'Mirrors', 'Wall Shelves', 'Photo Frames']
        },
        {
          name: 'Storage',
          items: ['Wine Racks', 'Serving Carts', 'Storage Benches', 'Coat Racks']
        }
      ]
    },
    {
      name: 'Home Office',
      icon: '💼',
      subcategories: [
        {
          name: 'Desks',
          items: ['Executive Desks', 'Standing Desks', 'Computer Desks', 'Writing Desks']
        },
        {
          name: 'Chairs',
          items: ['Ergonomic Chairs', 'Executive Chairs', 'Task Chairs', 'Gaming Chairs']
        },
        {
          name: 'Storage',
          items: ['Filing Cabinets', 'Bookcases', 'Storage Cabinets', 'Desk Organizers']
        },
        {
          name: 'Lighting',
          items: ['Desk Lamps', 'Floor Lamps', 'Ceiling Lights', 'Under Cabinet Lights']
        },
        {
          name: 'Decor',
          items: ['Wall Art', 'Plants', 'Desk Accessories', 'Motivational Posters']
        },
        {
          name: 'Tech Setup',
          items: ['Monitor Stands', 'Cable Management', 'Keyboard Trays', 'CPU Holders']
        }
      ]
    },
    {
      name: 'Kids Room',
      icon: '🧸',
      subcategories: [
        {
          name: 'Beds',
          items: ['Bunk Beds', 'Loft Beds', 'Toddler Beds', 'Trundle Beds']
        },
        {
          name: 'Study Tables',
          items: ['Kids Desks', 'Study Chairs', 'Art Tables', 'Computer Desks']
        },
        {
          name: 'Storage',
          items: ['Toy Chests', 'Bookcases', 'Closet Organizers', 'Storage Bins']
        },
        {
          name: 'Play Area',
          items: ['Play Mats', 'Tents', 'Slides', 'Climbing Frames']
        },
        {
          name: 'Decor',
          items: ['Wall Decals', 'Night Lights', 'Curtains', 'Rugs']
        },
        {
          name: 'Safety Items',
          items: ['Corner Guards', 'Outlet Covers', 'Cabinet Locks', 'Window Guards']
        }
      ]
    },
    {
      name: 'Master Suite',
      icon: '👑',
      subcategories: [
        {
          name: 'Beds',
          items: ['King Size Beds', 'California King Beds', 'Canopy Beds', 'Platform Beds']
        },
        {
          name: 'Seating Area',
          items: ['Lounge Chairs', 'Chaise Lounges', 'Benches', 'Reading Nooks']
        },
        {
          name: 'Walk-in Closet',
          items: ['Closet Systems', 'Shoe Racks', 'Jewelry Storage', 'Dressing Islands']
        },
        {
          name: 'Lighting',
          items: ['Chandeliers', 'Pendant Lights', 'Bedside Lamps', 'Accent Lighting']
        },
        {
          name: 'Decor',
          items: ['Artwork', 'Sculptures', 'Vases', 'Throw Pillows']
        },
        {
          name: 'Storage',
          items: ['Armoires', 'Chest of Drawers', 'Under Bed Storage', 'Ottoman Storage']
        }
      ]
    },
    {
      name: 'Outdoor/Patio',
      icon: '🌿',
      subcategories: [
        {
          name: 'Furniture',
          items: ['Patio Sets', 'Lounge Chairs', 'Outdoor Sofas', 'Dining Sets']
        },
        {
          name: 'Lighting',
          items: ['String Lights', 'Solar Lights', 'Lanterns', 'Pathway Lights']
        },
        {
          name: 'Plants',
          items: ['Planters', 'Garden Beds', 'Hanging Plants', 'Outdoor Trees']
        },
        {
          name: 'Umbrellas',
          items: ['Market Umbrellas', 'Cantilever Umbrellas', 'Beach Umbrellas', 'Umbrella Stands']
        },
        {
          name: 'Decor',
          items: ['Outdoor Rugs', 'Cushions', 'Wind Chimes', 'Garden Statues']
        },
        {
          name: 'Flooring',
          items: ['Deck Tiles', 'Outdoor Rugs', 'Pavers', 'Artificial Grass']
        }
      ]
    },
    {
      name: 'Basement/Recreation',
      icon: '🎮',
      subcategories: [
        {
          name: 'Seating',
          items: ['Sectional Sofas', 'Recliners', 'Bar Stools', 'Gaming Chairs']
        },
        {
          name: 'Entertainment',
          items: ['TV Units', 'Sound Systems', 'Gaming Consoles', 'Projectors']
        },
        {
          name: 'Bar Area',
          items: ['Home Bars', 'Wine Fridges', 'Bar Stools', 'Glassware Storage']
        },
        {
          name: 'Games',
          items: ['Pool Tables', 'Foosball Tables', 'Arcade Games', 'Dart Boards']
        },
        {
          name: 'Storage',
          items: ['Storage Cabinets', 'Shelving Units', 'Storage Bins', 'Tool Storage']
        },
        {
          name: 'Lighting',
          items: ['Track Lighting', 'Pendant Lights', 'LED Strips', 'Table Lamps']
        }
      ]
    },
    {
      name: 'Entryway/Foyer',
      icon: '🚪',
      subcategories: [
        {
          name: 'Console Tables',
          items: ['Entry Tables', 'Hall Tables', 'Sofa Tables', 'Accent Tables']
        },
        {
          name: 'Mirrors',
          items: ['Entry Mirrors', 'Decorative Mirrors', 'Full Length Mirrors', 'Sunburst Mirrors']
        },
        {
          name: 'Lighting',
          items: ['Chandeliers', 'Pendant Lights', 'Wall Sconces', 'Table Lamps']
        },
        {
          name: 'Storage',
          items: ['Coat Racks', 'Shoe Storage', 'Umbrella Stands', 'Storage Benches']
        },
        {
          name: 'Seating',
          items: ['Entry Benches', 'Accent Chairs', 'Storage Ottomans', 'Stools']
        },
        {
          name: 'Decor',
          items: ['Wall Art', 'Vases', 'Plants', 'Welcome Mats']
        }
      ]
    },
    {
      name: 'Guest Room',
      icon: '🛎️',
      subcategories: [
        {
          name: 'Beds',
          items: ['Queen Beds', 'Full Beds', 'Daybeds', 'Sofa Beds']
        },
        {
          name: 'Storage',
          items: ['Dressers', 'Nightstands', 'Luggage Racks', 'Closet Organizers']
        },
        {
          name: 'Seating',
          items: ['Accent Chairs', 'Reading Chairs', 'Benches', 'Ottomans']
        },
        {
          name: 'Lighting',
          items: ['Bedside Lamps', 'Ceiling Lights', 'Floor Lamps', 'Reading Lights']
        },
        {
          name: 'Decor',
          items: ['Artwork', 'Mirrors', 'Plants', 'Throw Pillows']
        },
        {
          name: 'Amenities',
          items: ['Welcome Baskets', 'Toiletries', 'Extra Bedding', 'Room Service Trays']
        }
      ]
    }
  ];
const Header = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  interface ScrollRef {
    current: HTMLDivElement | null;
  }

  type ScrollDirection = "left" | "right";

  const scroll = (direction: ScrollDirection) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "right" ? 300 : -300,
        behavior: "smooth",
      });
    }
  };

  function scrollToSection(sectionId: string): void {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }
  return (
    <header className="bg-white shadow-sm">
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/logo.png"
              alt="Blue Key Logo"
              className="w-20 h-20 object-contain "
            />
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Blue Key</h1>
              <p className="text-sm text-gray-600">Happiness through Elegance!</p>
            </div>
          </Link>

          <nav className="flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-900 font-medium transition-colors">Home</Link>
              <button onClick={() => scrollToSection('categories')}
                className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
                Categories
              </button>
              <button onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
                About
              </button>
              <button onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
                Contact
              </button>
            <div className="flex items-center space-x-4">
              <a href="tel:+919876543210" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+91 9876543210</span>
              </a>
              <a href="mailto:info@bluekey.com" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                <Mail className="w-4 h-4" />
                <span className="text-sm">info@bluekey.com</span>
              </a>
              <Link to="/admin/login" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                <User className="w-4 h-4" />
                <span className="text-sm">Admin</span>
              </Link>
            </div>
          </nav>
        </div>
      </div>

      {/* Category Scroll Bar */}
      <div className="relative w-full bg-white border-t">
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 bg-white border border-gray-200 text-black rounded-full w-9 h-9 flex items-center justify-center shadow"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div
          ref={scrollRef}
          className="flex gap-10 px-16 py-5 overflow-x-auto scrollbar-hide items-start"
          style={{ scrollBehavior: "smooth" }}
        >
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/category/${cat.name.toLowerCase().replace(/[\s&%/]+/g, '-').replace(/-+/g, '-')}`}
              className="flex flex-col items-center min-w-[95px] hover:underline cursor-pointer"
            >
              <div className="mb-2 text-4xl">{cat.icon}</div>
              <span className="text-[16px] text-gray-800 text-center">{cat.name}</span>
            </Link>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-white border border-gray-200 text-black rounded-full w-9 h-9 flex items-center justify-center shadow"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      <hr className="border-t-2 border-gray-100 mt-1"/>
    </header>
  );
};

export default Header;