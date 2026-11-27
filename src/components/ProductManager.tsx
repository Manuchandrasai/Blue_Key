import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Image, Video, Upload, X, Crop, Save, Move } from 'lucide-react';
import { useProductContext } from '../context/ProductContext';

const ProductManager: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useProductContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    subcategory: '',
    description: '',
    image: '',
    video: '',
    estimatedSize: '',
    designTips: ['']
  });
  const [dragActive, setDragActive] = useState(false);
  const [imageEditor, setImageEditor] = useState({
    isOpen: false,
    imageUrl: '',
    cropData: { x: 0, y: 0, width: 100, height: 100 },
    imageWidth: 800,
    aspectRatio: '16:9'
  });

  const categories = [
    'Living Room', 'Kitchen', 'Bedroom', 'Bathroom', 'Dining Room',
    'Home Office', 'Kids Room', 'Master Suite', 'Outdoor/Patio',
    'Basement/Recreation', 'Entryway/Foyer', 'Guest Room'
  ];

  const subcategoriesMap: Record<string, string[]> = {
    'Living Room': ['Sofas & Seating', 'Coffee Tables', 'TV Units', 'Lighting', 'Curtains & Blinds', 'Rugs & Carpets'],
    'Kitchen': ['Cabinets', 'Countertops', 'Water Taps', 'Sinks', 'Appliances', 'Backsplash', 'Kitchen Islands', 'Pantry Storage'],
    'Bedroom': ['Beds & Mattresses', 'Wardrobes', 'Dressing Tables', 'Nightstands', 'Mirrors', 'Lighting'],
    'Bathroom': ['Vanities', 'Mirrors', 'Shower Systems', 'Bathtubs', 'Tiles', 'Lighting', 'Faucets', 'Towel Racks'],
    'Dining Room': ['Dining Tables', 'Chairs', 'Buffets', 'Lighting', 'Wall Decor', 'Storage'],
    'Home Office': ['Desks', 'Chairs', 'Storage', 'Lighting', 'Decor', 'Tech Setup', 'Bookshelves', 'Filing Cabinets'],
    'Kids Room': ['Beds', 'Study Tables', 'Storage', 'Play Area', 'Decor', 'Safety Items'],
    'Master Suite': ['Beds', 'Seating Area', 'Walk-in Closet', 'Lighting', 'Decor', 'Storage', 'Dressing Tables', 'Reading Nooks'],
    'Outdoor/Patio': ['Furniture', 'Lighting', 'Plants', 'Umbrellas', 'Decor', 'Flooring'],
    'Basement/Recreation': ['Seating', 'Entertainment', 'Bar Area', 'Games', 'Storage', 'Lighting', 'Home Theater', 'Exercise Equipment'],
    'Entryway/Foyer': ['Console Tables', 'Mirrors', 'Lighting', 'Storage', 'Seating', 'Decor'],
    'Guest Room': ['Beds', 'Storage', 'Seating', 'Lighting', 'Decor', 'Amenities', 'Work Area', 'Welcome Baskets']
  };

  const handleFileUpload = (file: File, type: 'image' | 'video') => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setFormData(prev => ({
        ...prev,
        [type]: result
      }));
    };
    reader.readAsDataURL(file);
  };

  const openImageEditor = (imageUrl: string) => {
    setImageEditor({
      isOpen: true,
      imageUrl,
      cropData: { x: 0, y: 0, width: 100, height: 100 },
      imageWidth: 800,
      aspectRatio: '16:9'
    });
  };

  const saveEditedImage = () => {
    // In a real app, this would process the image with the crop and resize settings
    setFormData(prev => ({
      ...prev,
      image: imageEditor.imageUrl
    }));
    setImageEditor(prev => ({ ...prev, isOpen: false }));
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent, type: 'image' | 'video') => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (type === 'image' && file.type.startsWith('image/')) {
        handleFileUpload(file, 'image');
      } else if (type === 'video' && file.type.startsWith('video/')) {
        handleFileUpload(file, 'video');
      }
    }
  };

  // Filter products based on category and search term
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === '' || product.category === selectedCategory;
    const matchesSearch = searchTerm === '' || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.subcategory?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const productData = {
      ...formData,
      designTips: formData.designTips.filter(tip => tip.trim() !== '')
    };
    
    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      addProduct(productData);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      subcategory: '',
      description: '',
      image: '',
      video: '',
      estimatedSize: '',
      designTips: ['']
    });
    setEditingProduct(null);
    setIsModalOpen(false);
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category || '',
      subcategory: product.subcategory || '',
      description: product.description,
      image: product.image,
      video: product.video || '',
      estimatedSize: product.estimatedSize,
      designTips: product.designTips || ['']
    });
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addDesignTip = () => {
    setFormData(prev => ({
      ...prev,
      designTips: [...prev.designTips, '']
    }));
  };

  const updateDesignTip = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      designTips: prev.designTips.map((tip, i) => i === index ? value : tip)
    }));
  };

  const removeDesignTip = (index: number) => {
    setFormData(prev => ({
      ...prev,
      designTips: prev.designTips.filter((_, i) => i !== index)
    }));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Product Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Products
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, description, or subcategory..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-end">
            <div className="text-sm text-gray-600">
              <p>Total Products: <span className="font-semibold">{products.length}</span></p>
              <p>Filtered: <span className="font-semibold">{filteredProducts.length}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-6">
              {selectedCategory || searchTerm 
                ? 'Try adjusting your filters or search terms'
                : 'Start by adding your first product'
              }
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
            >
              Add Product
            </button>
          </div>
        ) : (
          filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="aspect-video relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.video && (
                <div className="absolute top-2 right-2 bg-white rounded-full p-1">
                  <Video className="w-4 h-4 text-blue-900" />
                </div>
              )}
            </div>
            
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
              <p className="text-xs text-blue-600 mb-2">{product.category} → {product.subcategory}</p>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</p>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(product)}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200 transition-colors flex items-center justify-center space-x-1"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => {
                    setFormData({
                      name: '',
                      category: product.category,
                      subcategory: '',
                      description: '',
                      image: '',
                      video: '',
                      estimatedSize: '',
                      designTips: ['']
                    });
                    setIsModalOpen(true);
                  }}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm hover:bg-green-200 transition-colors flex items-center justify-center space-x-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Sub</span>
                </button>
                <button
                  onClick={() => deleteProduct(product.id)}
                  className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200 transition-colors flex items-center justify-center space-x-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter product name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select a category</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {formData.category && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Subcategory *
                    </label>
                    <select
                      name="subcategory"
                      value={formData.subcategory}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select a subcategory</option>
                      {subcategoriesMap[formData.category]?.map((subcategory) => (
                        <option key={subcategory} value={subcategory}>{subcategory}</option>
                      ))}
                    </select>
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter product description..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Product Image *
                    </label>
                    <div
                      className={`border-2 border-dashed rounded-lg p-4 text-center ${
                        dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={(e) => handleDrop(e, 'image')}
                    >
                      {formData.image ? (
                        <div className="relative">
                          <img src={formData.image} alt="Preview" className="w-full h-32 object-cover rounded" />
                          <button
                            type="button"
                            onClick={() => openImageEditor(formData.image)}
                            className="absolute top-1 left-1 bg-blue-500 text-white rounded-full p-1 hover:bg-blue-600"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">Drag & drop image or</p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], 'image')}
                            className="hidden"
                            id="image-upload"
                          />
                          <label
                            htmlFor="image-upload"
                            className="text-blue-600 hover:text-blue-800 cursor-pointer"
                          >
                            browse files
                          </label>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Video Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Product Video (Optional)
                    </label>
                    <div
                      className={`border-2 border-dashed rounded-lg p-4 text-center ${
                        dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={(e) => handleDrop(e, 'video')}
                    >
                      {formData.video ? (
                        <div className="relative">
                          <video src={formData.video} className="w-full h-32 object-cover rounded" controls />
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, video: '' }))}
                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <Video className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">Drag & drop video or</p>
                          <input
                            type="file"
                            accept="video/*"
                            onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], 'video')}
                            className="hidden"
                            id="video-upload"
                          />
                          <label
                            htmlFor="video-upload"
                            className="text-blue-600 hover:text-blue-800 cursor-pointer"
                          >
                            browse files
                          </label>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estimated Size *
                  </label>
                  <input
                    type="text"
                    name="estimatedSize"
                    value={formData.estimatedSize}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 200-400 sq ft"
                  />
                </div>

                {/* Design Tips */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Design Tips
                  </label>
                  <div className="space-y-2">
                    {formData.designTips.map((tip, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="text-gray-400">•</span>
                        <input
                          type="text"
                          value={tip}
                          onChange={(e) => updateDesignTip(index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter design tip..."
                        />
                        {formData.designTips.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeDesignTip(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addDesignTip}
                      className="text-blue-600 hover:text-blue-800 text-sm flex items-center space-x-1"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add another tip</span>
                    </button>
                  </div>
                </div>
                
                <div className="flex space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Image Editor Modal */}
      {imageEditor.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Edit Image</h3>
                <button
                  onClick={() => setImageEditor(prev => ({ ...prev, isOpen: false }))}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Image Preview */}
                <div className="lg:col-span-2">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
                    <img 
                      src={imageEditor.imageUrl} 
                      alt="Edit preview" 
                      className="w-full h-64 object-contain rounded"
                      style={{ maxWidth: `${imageEditor.imageWidth}px` }}
                    />
                    <div className="mt-2 text-center text-sm text-gray-500">
                      Preview - Width: {imageEditor.imageWidth}px
                    </div>
                  </div>
                </div>
                
                {/* Controls */}
                <div className="space-y-6">
                  {/* Crop Controls */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Crop className="w-4 h-4 mr-2" />
                      Crop Settings
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Aspect Ratio
                        </label>
                        <select
                          value={imageEditor.aspectRatio}
                          onChange={(e) => {
                            const ratio = e.target.value;
                            let newCropData = { ...imageEditor.cropData };
                            
                            // Adjust crop dimensions based on aspect ratio
                            if (ratio === '16:9') {
                              newCropData = { x: 10, y: 20, width: 80, height: 45 };
                            } else if (ratio === '4:3') {
                              newCropData = { x: 10, y: 15, width: 80, height: 60 };
                            } else if (ratio === '1:1') {
                              newCropData = { x: 20, y: 10, width: 60, height: 60 };
                            } else if (ratio === '3:2') {
                              newCropData = { x: 10, y: 17, width: 80, height: 53 };
                            }
                            
                            setImageEditor(prev => ({ 
                              ...prev, 
                              aspectRatio: ratio,
                              cropData: newCropData
                            }));
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="16:9">16:9 (Widescreen)</option>
                          <option value="4:3">4:3 (Standard)</option>
                          <option value="1:1">1:1 (Square)</option>
                          <option value="3:2">3:2 (Photo)</option>
                          <option value="free">Free Form</option>
                        </select>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs text-gray-600">X Position</label>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={imageEditor.cropData.x}
                            onChange={(e) => setImageEditor(prev => ({
                              ...prev,
                              cropData: { ...prev.cropData, x: parseInt(e.target.value) }
                            }))}
                            className="w-full"
                          />
                          <span className="text-xs text-gray-500">{imageEditor.cropData.x}%</span>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600">Y Position</label>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={imageEditor.cropData.y}
                            onChange={(e) => setImageEditor(prev => ({
                              ...prev,
                              cropData: { ...prev.cropData, y: parseInt(e.target.value) }
                            }))}
                            className="w-full"
                          />
                          <span className="text-xs text-gray-500">{imageEditor.cropData.y}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Resize Controls */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Move className="w-4 h-4 mr-2" />
                      Resize Settings
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Width (px)
                        </label>
                        <input
                          type="number"
                          min="100"
                          max="2000"
                          step="50"
                          value={imageEditor.imageWidth}
                          onChange={(e) => setImageEditor(prev => ({ ...prev, imageWidth: parseInt(e.target.value) }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div className="flex space-x-2">
                        <button
                          type="button"
                          onClick={() => setImageEditor(prev => ({ ...prev, imageWidth: 400 }))}
                          className="flex-1 px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200"
                        >
                          Small
                        </button>
                        <button
                          type="button"
                          onClick={() => setImageEditor(prev => ({ ...prev, imageWidth: 800 }))}
                          className="flex-1 px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200"
                        >
                          Medium
                        </button>
                        <button
                          type="button"
                          onClick={() => setImageEditor(prev => ({ ...prev, imageWidth: 1200 }))}
                          className="flex-1 px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200"
                        >
                          Large
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="space-y-3 pt-4 border-t">
                    <button
                      onClick={saveEditedImage}
                      className="w-full px-4 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save Changes</span>
                    </button>
                    
                    <button
                      onClick={() => setImageEditor(prev => ({ ...prev, isOpen: false }))}
                      className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;