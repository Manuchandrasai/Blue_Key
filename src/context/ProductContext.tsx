import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  image: string;
  video?: string;
  estimatedSize: string;
  designTips?: string[];
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([
    // Sample Kitchen Products
    {
      id: 'kitchen-1',
      name: 'Modern Kitchen Cabinets',
      category: 'Kitchen',
      subcategory: 'Cabinets',
      description: 'Sleek modern kitchen cabinets with soft-close doors and premium hardware. Features include adjustable shelves, full-extension drawers, and contemporary handles for a clean, minimalist look.',
      image: 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '10-15 linear feet',
      designTips: ['Choose handle-less designs for modern look', 'Use soft-close mechanisms for durability', 'Consider pull-out organizers for functionality']
    },
    {
      id: 'kitchen-2',
      name: 'Granite Countertops',
      category: 'Kitchen',
      subcategory: 'Countertops',
      description: 'Premium granite countertops with polished finish. Durable, heat-resistant, and available in various colors and patterns. Perfect for both cooking and entertaining spaces.',
      image: 'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '25-30 sq ft',
      designTips: ['Seal granite annually for protection', 'Choose colors that complement cabinets', 'Consider edge profiles for style']
    },
    {
      id: 'kitchen-3',
      name: 'Designer Water Taps',
      category: 'Kitchen',
      subcategory: 'Water Taps',
      description: 'High-end kitchen faucets with pull-down spray functionality. Features include single-handle operation, ceramic disc valves, and brushed stainless steel finish.',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Single unit',
      designTips: ['Match finish with cabinet hardware', 'Consider height for large pots', 'Choose quality brands for longevity']
    },
    // Sample Living Room Products
    {
      id: 'living-1',
      name: 'Luxury Sectional Sofa',
      category: 'Living Room',
      subcategory: 'Sofas & Seating',
      description: 'Premium sectional sofa with plush cushions and durable fabric upholstery. Features include removable covers, solid wood frame, and contemporary design perfect for family gatherings.',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '8-10 feet',
      designTips: ['Choose neutral colors for versatility', 'Consider room traffic flow', 'Add throw pillows for color accents']
    },
    {
      id: 'living-2',
      name: 'Modern Coffee Table',
      category: 'Living Room',
      subcategory: 'Coffee Tables',
      description: 'Contemporary glass-top coffee table with sleek metal legs. Features storage shelf and tempered glass surface. Perfect centerpiece for modern living rooms.',
      image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '4x2 feet',
      designTips: ['Keep proportional to sofa size', 'Leave walking space around table', 'Use for both function and display']
    },
    // Sample Bedroom Products
    {
      id: 'bedroom-1',
      name: 'King Size Platform Bed',
      category: 'Bedroom',
      subcategory: 'Beds & Mattresses',
      description: 'Modern platform bed with upholstered headboard and built-in nightstands. Features include USB charging ports, LED lighting, and premium fabric upholstery.',
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '6x7 feet',
      designTips: ['Choose headboard height for comfort', 'Consider under-bed storage options', 'Match with room color scheme']
    },
    {
      id: 'bedroom-2',
      name: 'Walk-in Wardrobe',
      category: 'Bedroom',
      subcategory: 'Wardrobes',
      description: 'Custom walk-in wardrobe with organized storage solutions. Features include hanging rods, shelving, drawers, and full-length mirrors for optimal organization.',
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '8x6 feet',
      designTips: ['Plan storage zones by clothing type', 'Include good lighting', 'Use mirrors to enhance space']
    },
    // Sample Bathroom Products
    {
      id: 'bathroom-1',
      name: 'Double Vanity Unit',
      category: 'Bathroom',
      subcategory: 'Vanities',
      description: 'Elegant double vanity with marble countertop and undermount sinks. Features include soft-close drawers, ample storage, and contemporary design.',
      image: 'https://images.pexels.com/photos/342800/pexels-photo-342800.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '6 feet wide',
      designTips: ['Ensure adequate lighting above mirrors', 'Choose water-resistant materials', 'Plan for electrical outlets']
    },
    // Additional subcategory products
    {
      id: 'living-sectional-1',
      name: 'L-Shaped Sectional Sofa',
      category: 'Living Room',
      subcategory: 'Sofas & Seating',
      description: 'Large L-shaped sectional sofa perfect for family gatherings.',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '10x8 feet',
      designTips: ['Choose neutral colors', 'Consider room traffic flow', 'Add throw pillows']
    },
    {
      id: 'living-recliner-1',
      name: 'Leather Recliner Chair',
      category: 'Living Room',
      subcategory: 'Sofas & Seating',
      description: 'Premium leather recliner with massage and heating functions.',
      image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '3x4 feet',
      designTips: ['Choose quality leather', 'Consider room layout', 'Test comfort level']
    },
    {
      id: 'living-armchair-2',
      name: 'Velvet Accent Armchair',
      category: 'Living Room',
      subcategory: 'Sofas & Seating',
      description: 'Luxurious velvet armchair with gold legs and button tufting.',
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '3x3 feet',
      designTips: ['Choose bold colors', 'Position for conversation', 'Add matching ottoman']
    },
    {
      id: 'kitchen-appliances-1',
      name: 'Stainless Steel Appliances',
      category: 'Kitchen',
      subcategory: 'Appliances',
      description: 'Complete set of energy-efficient stainless steel kitchen appliances.',
      image: 'https://images.pexels.com/photos/2089699/pexels-photo-2089699.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Various sizes',
      designTips: ['Match finishes', 'Consider energy efficiency', 'Plan for ventilation']
    },
    {
      id: 'kitchen-backsplash-1',
      name: 'Subway Tile Backsplash',
      category: 'Kitchen',
      subcategory: 'Backsplash',
      description: 'Classic subway tile backsplash with modern grout and finish options.',
      image: 'https://images.pexels.com/photos/2089700/pexels-photo-2089700.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '20-30 sq ft',
      designTips: ['Choose contrasting grout', 'Consider maintenance', 'Match with countertops']
    },
    {
      id: 'bedroom-mirrors-1',
      name: 'Decorative Wall Mirrors',
      category: 'Bedroom',
      subcategory: 'Mirrors',
      description: 'Elegant wall mirrors with decorative frames to enhance bedroom aesthetics.',
      image: 'https://images.pexels.com/photos/164596/pexels-photo-164596.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '3x4 feet',
      designTips: ['Position for natural light', 'Consider room proportions', 'Match frame with decor']
    },
    {
      id: 'bedroom-lighting-1',
      name: 'Bedroom Lighting Set',
      category: 'Bedroom',
      subcategory: 'Lighting',
      description: 'Complete bedroom lighting solution with ceiling, bedside, and accent lighting.',
      image: 'https://images.pexels.com/photos/164597/pexels-photo-164597.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Multiple fixtures',
      designTips: ['Layer different light types', 'Use dimmers', 'Consider reading needs']
    },
    {
      id: 'bathroom-tiles-1',
      name: 'Luxury Bathroom Tiles',
      category: 'Bathroom',
      subcategory: 'Tiles',
      description: 'Premium ceramic and porcelain tiles for walls and floors with modern patterns.',
      image: 'https://images.pexels.com/photos/342801/pexels-photo-342801.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '50-100 sq ft',
      designTips: ['Choose slip-resistant floor tiles', 'Consider maintenance', 'Plan tile layout']
    },
    {
      id: 'bathroom-lighting-1',
      name: 'Vanity Lighting Fixtures',
      category: 'Bathroom',
      subcategory: 'Lighting',
      description: 'Modern LED vanity lights with excellent color rendering for grooming tasks.',
      image: 'https://images.pexels.com/photos/342802/pexels-photo-342802.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '2-4 fixtures',
      designTips: ['Avoid shadows on face', 'Use LED for efficiency', 'Consider IP ratings']
    },
    {
      id: 'dining-lighting-1',
      name: 'Chandelier Dining Light',
      category: 'Dining Room',
      subcategory: 'Lighting',
      description: 'Elegant crystal chandelier perfect for formal dining room ambiance.',
      image: 'https://images.pexels.com/photos/1395968/pexels-photo-1395968.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '3x3 feet',
      designTips: ['Hang at proper height', 'Use dimmer switch', 'Consider table size']
    },
    {
      id: 'dining-storage-1',
      name: 'Dining Room Storage',
      category: 'Dining Room',
      subcategory: 'Storage',
      description: 'Elegant buffet and china cabinet for dining room storage and display.',
      image: 'https://images.pexels.com/photos/1395969/pexels-photo-1395969.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '6x2 feet',
      designTips: ['Match dining table style', 'Plan for serving space', 'Include display areas']
    },
    {
      id: 'office-decor-1',
      name: 'Office Wall Decor',
      category: 'Home Office',
      subcategory: 'Decor',
      description: 'Inspiring wall art and decorative elements to enhance productivity.',
      image: 'https://images.pexels.com/photos/159845/pexels-photo-159845.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Wall mounted',
      designTips: ['Choose motivating artwork', 'Consider color psychology', 'Avoid distractions']
    },
    {
      id: 'office-tech-1',
      name: 'Tech Setup Solutions',
      category: 'Home Office',
      subcategory: 'Tech Setup',
      description: 'Complete technology setup with cable management and ergonomic positioning.',
      image: 'https://images.pexels.com/photos/159846/pexels-photo-159846.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Desk area',
      designTips: ['Manage cables properly', 'Position monitors correctly', 'Plan for upgrades']
    },
    {
      id: 'kids-play-1',
      name: 'Play Area Setup',
      category: 'Kids Room',
      subcategory: 'Play Area',
      description: 'Safe and fun play area with storage for toys and creative activities.',
      image: 'https://images.pexels.com/photos/1648777/pexels-photo-1648777.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '6x6 feet',
      designTips: ['Use soft flooring', 'Ensure safety', 'Include storage solutions']
    },
    {
      id: 'kids-safety-1',
      name: 'Child Safety Items',
      category: 'Kids Room',
      subcategory: 'Safety Items',
      description: 'Essential safety features including outlet covers, corner guards, and window locks.',
      image: 'https://images.pexels.com/photos/1648778/pexels-photo-1648778.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Various items',
      designTips: ['Cover all outlets', 'Secure furniture', 'Check regularly']
    },
    {
      id: 'master-decor-1',
      name: 'Master Suite Decor',
      category: 'Master Suite',
      subcategory: 'Decor',
      description: 'Luxurious decorative elements including artwork, plants, and accent pieces.',
      image: 'https://images.pexels.com/photos/1743230/pexels-photo-1743230.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Room accents',
      designTips: ['Create focal points', 'Use layered textures', 'Add personal touches']
    },
    {
      id: 'master-storage-1',
      name: 'Master Suite Storage',
      category: 'Master Suite',
      subcategory: 'Storage',
      description: 'Custom storage solutions including built-ins and organizational systems.',
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Built-in units',
      designTips: ['Maximize vertical space', 'Include hidden storage', 'Plan for different items']
    },
    {
      id: 'outdoor-plants-1',
      name: 'Garden Plants & Planters',
      category: 'Outdoor/Patio',
      subcategory: 'Plants',
      description: 'Beautiful outdoor plants with decorative planters for patio and garden areas.',
      image: 'https://images.pexels.com/photos/1684188/pexels-photo-1684188.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Various sizes',
      designTips: ['Choose climate-appropriate plants', 'Consider maintenance', 'Plan for growth']
    },
    {
      id: 'outdoor-flooring-1',
      name: 'Outdoor Flooring Options',
      category: 'Outdoor/Patio',
      subcategory: 'Flooring',
      description: 'Weather-resistant flooring including deck tiles, pavers, and outdoor rugs.',
      image: 'https://images.pexels.com/photos/1684189/pexels-photo-1684189.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '100-500 sq ft',
      designTips: ['Choose weather-resistant materials', 'Consider drainage', 'Plan for maintenance']
    },
    {
      id: 'basement-games-1',
      name: 'Game Room Setup',
      category: 'Basement/Recreation',
      subcategory: 'Games',
      description: 'Complete game room with pool table, arcade games, and entertainment systems.',
      image: 'https://images.pexels.com/photos/1457845/pexels-photo-1457845.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '200-400 sq ft',
      designTips: ['Plan for adequate space', 'Include good lighting', 'Consider noise control']
    },
    {
      id: 'basement-storage-1',
      name: 'Basement Storage Solutions',
      category: 'Basement/Recreation',
      subcategory: 'Storage',
      description: 'Organized storage systems for basement including shelving and cabinets.',
      image: 'https://images.pexels.com/photos/1457846/pexels-photo-1457846.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Wall mounted',
      designTips: ['Use moisture-resistant materials', 'Label everything', 'Keep frequently used items accessible']
    },
    {
      id: 'entryway-seating-1',
      name: 'Entryway Seating',
      category: 'Entryway/Foyer',
      subcategory: 'Seating',
      description: 'Comfortable bench seating with storage for shoes and accessories.',
      image: 'https://images.pexels.com/photos/1080724/pexels-photo-1080724.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '4x1.5 feet',
      designTips: ['Include storage underneath', 'Choose durable materials', 'Consider traffic flow']
    },
    {
      id: 'entryway-decor-1',
      name: 'Entryway Decorations',
      category: 'Entryway/Foyer',
      subcategory: 'Decor',
      description: 'Welcoming decorative elements including artwork, plants, and accent pieces.',
      image: 'https://images.pexels.com/photos/1080725/pexels-photo-1080725.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Wall and table decor',
      designTips: ['Create welcoming atmosphere', 'Use seasonal elements', 'Keep it uncluttered']
    },
    {
      id: 'guest-amenities-1',
      name: 'Guest Room Amenities',
      category: 'Guest Room',
      subcategory: 'Amenities',
      description: 'Thoughtful amenities including toiletries, towels, and comfort items for guests.',
      image: 'https://images.pexels.com/photos/271621/pexels-photo-271621.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Various items',
      designTips: ['Provide essentials', 'Add personal touches', 'Include local information']
    },
    {
      id: 'guest-work-1',
      name: 'Guest Room Work Area',
      category: 'Guest Room',
      subcategory: 'Work Area',
      description: 'Compact work station with desk, chair, and good lighting for business travelers.',
      image: 'https://images.pexels.com/photos/271622/pexels-photo-271622.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '4x2 feet',
      designTips: ['Include power outlets', 'Provide good lighting', 'Keep it simple and functional']
    },
    // Additional Living Room Products
    {
      id: 'living-tv-1',
      name: 'Modern TV Unit',
      category: 'Living Room',
      subcategory: 'TV Units',
      description: 'Sleek wall-mounted TV unit with hidden cable management and storage.',
      image: 'https://images.pexels.com/photos/1571474/pexels-photo-1571474.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '6x2 feet',
      designTips: ['Hide cables properly', 'Consider viewing height', 'Add ambient lighting']
    },
    {
      id: 'living-armchair-1',
      name: 'Luxury Armchair',
      category: 'Living Room',
      subcategory: 'Sofas & Seating',
      description: 'Comfortable armchair with premium upholstery and ergonomic design.',
      image: 'https://images.pexels.com/photos/1571475/pexels-photo-1571475.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '3x3 feet',
      designTips: ['Choose quality fabric', 'Consider room layout', 'Add throw pillows']
    },
    {
      id: 'living-side-table-1',
      name: 'Designer Side Table',
      category: 'Living Room',
      subcategory: 'Coffee Tables',
      description: 'Elegant side table with marble top and metal legs.',
      image: 'https://images.pexels.com/photos/1571476/pexels-photo-1571476.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '2x2 feet',
      designTips: ['Match with main furniture', 'Consider height', 'Use for display']
    },
    // Additional Kitchen Products
    {
      id: 'kitchen-island-1',
      name: 'Kitchen Island',
      category: 'Kitchen',
      subcategory: 'Cabinets',
      description: 'Multi-functional kitchen island with storage and seating.',
      image: 'https://images.pexels.com/photos/2089701/pexels-photo-2089701.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '8x4 feet',
      designTips: ['Plan for workflow', 'Include electrical outlets', 'Consider seating height']
    },
    {
      id: 'kitchen-sink-1',
      name: 'Undermount Kitchen Sink',
      category: 'Kitchen',
      subcategory: 'Water Taps',
      description: 'Stainless steel undermount sink with modern design.',
      image: 'https://images.pexels.com/photos/2089702/pexels-photo-2089702.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '30x18 inches',
      designTips: ['Choose proper size', 'Consider maintenance', 'Match with countertop']
    },
    // Additional Bedroom Products
    {
      id: 'bedroom-dresser-1',
      name: 'Modern Dresser',
      category: 'Bedroom',
      subcategory: 'Wardrobes',
      description: 'Contemporary dresser with ample storage and clean lines.',
      image: 'https://images.pexels.com/photos/164598/pexels-photo-164598.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '5x2 feet',
      designTips: ['Organize by category', 'Use drawer dividers', 'Consider mirror placement']
    },
    {
      id: 'bedroom-nightstand-1',
      name: 'Bedside Nightstand',
      category: 'Bedroom',
      subcategory: 'Beds & Mattresses',
      description: 'Elegant nightstand with drawer and open shelf.',
      image: 'https://images.pexels.com/photos/164599/pexels-photo-164599.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '2x1.5 feet',
      designTips: ['Match bed height', 'Include charging station', 'Keep essentials handy']
    },
    // Additional Bathroom Products
    {
      id: 'bathroom-shower-1',
      name: 'Rain Shower System',
      category: 'Bathroom',
      subcategory: 'Vanities',
      description: 'Luxury rain shower with multiple spray settings.',
      image: 'https://images.pexels.com/photos/342803/pexels-photo-342803.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '4x4 feet',
      designTips: ['Ensure proper water pressure', 'Consider ceiling height', 'Add grab bars']
    },
    {
      id: 'bathroom-bathtub-1',
      name: 'Freestanding Bathtub',
      category: 'Bathroom',
      subcategory: 'Vanities',
      description: 'Modern freestanding bathtub for luxury bathing experience.',
      image: 'https://images.pexels.com/photos/342804/pexels-photo-342804.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '6x3 feet',
      designTips: ['Check floor support', 'Plan plumbing access', 'Consider room size']
    },
    // Additional Dining Room Products
    {
      id: 'dining-table-1',
      name: 'Extendable Dining Table',
      category: 'Dining Room',
      subcategory: 'Dining Tables',
      description: 'Beautiful extendable dining table for family gatherings.',
      image: 'https://images.pexels.com/photos/1395970/pexels-photo-1395970.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '6-8 feet',
      designTips: ['Choose quality wood', 'Consider extension mechanism', 'Plan for chairs']
    },
    {
      id: 'dining-chairs-1',
      name: 'Upholstered Dining Chairs',
      category: 'Dining Room',
      subcategory: 'Dining Tables',
      description: 'Comfortable dining chairs with premium upholstery.',
      image: 'https://images.pexels.com/photos/1395971/pexels-photo-1395971.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Set of 6',
      designTips: ['Match table height', 'Choose durable fabric', 'Consider comfort']
    },
    // Additional Home Office Products
    {
      id: 'office-desk-1',
      name: 'Executive Office Desk',
      category: 'Home Office',
      subcategory: 'Desks',
      description: 'Large executive desk with built-in storage and cable management.',
      image: 'https://images.pexels.com/photos/159847/pexels-photo-159847.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: '6x3 feet',
      designTips: ['Ensure adequate legroom', 'Plan for equipment', 'Include storage']
    },
    {
      id: 'office-chair-1',
      name: 'Ergonomic Office Chair',
      category: 'Home Office',
      subcategory: 'Desks',
      description: 'High-quality ergonomic chair for long work sessions.',
      image: 'https://images.pexels.com/photos/159848/pexels-photo-159848.jpeg?auto=compress&cs=tinysrgb&w=800',
      video: '',
      estimatedSize: 'Single chair',
      designTips: ['Adjust for proper posture', 'Choose breathable material', 'Test before buying']
    }
  ]);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString()
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id: string, updatedProduct: Omit<Product, 'id'>) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id ? { ...updatedProduct, id } : product
      )
    );
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
};