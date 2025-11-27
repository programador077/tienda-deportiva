import React, { useState } from 'react';
import { X, Sparkles, Upload, Loader2 } from 'lucide-react';
import { Product } from '../types';
import { generateProductDescription } from '../services/geminiService';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: Product) => void;
}

const AddProductModal: React.FC<AddProductModalProps> = ({ isOpen, onClose, onAddProduct }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Helmets',
    price: '',
    specs: '',
    description: '',
  });

  if (!isOpen) return null;

  const handleGenerateDescription = async () => {
    if (!formData.name) return;
    setLoading(true);
    try {
      const description = await generateProductDescription(formData.name, formData.category, formData.specs);
      setFormData(prev => ({ ...prev, description }));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: Date.now(),
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price) || 0,
      image: `https://picsum.photos/seed/${Date.now()}/600/600`, // Placeholder for demo
      description: formData.description,
      specs: formData.specs.split(',').map(s => s.trim()).filter(s => s),
    };
    onAddProduct(newProduct);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-racing-slate w-full max-w-lg rounded-xl border border-gray-700 shadow-2xl overflow-hidden animate-fadeIn">
        <div className="flex items-center justify-between p-6 border-b border-gray-800 bg-black/30">
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
            <Upload className="text-racing-neon w-5 h-5" />
            LIST YOUR GEAR
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-400 mb-1">Product Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-racing-neon focus:outline-none"
              placeholder="e.g. Hyper-G Gloves"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-1">Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
                className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-racing-neon focus:outline-none"
              >
                {['Helmets', 'Suits', 'Gloves', 'Footwear', 'Tech', 'Accessories'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-1">Price ($)</label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})}
                className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-racing-neon focus:outline-none"
                placeholder="0.00"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-400 mb-1">Specs (comma separated)</label>
            <input
              type="text"
              value={formData.specs}
              onChange={e => setFormData({...formData, specs: e.target.value})}
              className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-racing-neon focus:outline-none"
              placeholder="Carbon Fiber, FIA Approved, Size L"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-bold text-gray-400">Description</label>
              <button
                type="button"
                onClick={handleGenerateDescription}
                disabled={loading || !formData.name}
                className="text-xs flex items-center gap-1 text-racing-neon hover:text-white transition-colors disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                Generate with AI
              </button>
            </div>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-racing-neon focus:outline-none text-sm"
              placeholder="Click 'Generate with AI' to auto-create..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-racing-red hover:bg-red-600 text-white font-bold py-4 rounded uppercase tracking-wider transition-colors mt-4"
          >
            List Item
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;