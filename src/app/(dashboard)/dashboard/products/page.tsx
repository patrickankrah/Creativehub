'use client';

import { useState } from 'react';
import { Plus, Package, Search, MoreVertical, Edit, Trash2, Eye, DollarSign, Loader2 } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

export default function ProductsPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', price: '', comparePrice: '',
    type: 'DIGITAL', tags: '',
  });
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    setCreating(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price),
          comparePrice: form.comparePrice ? parseFloat(form.comparePrice) : undefined,
          tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        }),
      });
      if (res.ok) {
        setShowCreate(false);
        setForm({ title: '', description: '', price: '', comparePrice: '', type: 'DIGITAL', tags: '' });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white">Products</h1>
          <p className="text-stone-500 text-sm mt-1">Manage your digital and physical products</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-brand"><Plus size={18} /> Add Product</button>
      </div>

      {/* Create modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCreate(false)} />
          <div className="relative w-full max-w-lg bg-white dark:bg-stone-900 rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-display font-bold mb-6">Add Product</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Title</label>
                <input type="text" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} className="input-field" placeholder="Product name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Description</label>
                <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="input-field resize-none" rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Price ($)</label>
                  <input type="number" value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} className="input-field" placeholder="0.00" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Compare Price</label>
                  <input type="number" value={form.comparePrice} onChange={(e) => setForm((p) => ({ ...p, comparePrice: e.target.value }))} className="input-field" placeholder="0.00" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Type</label>
                <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))} className="input-field">
                  <option value="DIGITAL">Digital</option>
                  <option value="PHYSICAL">Physical</option>
                  <option value="SERVICE">Service</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Tags (comma-separated)</label>
                <input type="text" value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))} className="input-field" placeholder="design, template, branding" />
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowCreate(false)} className="btn-outline flex-1 justify-center">Cancel</button>
                <button onClick={handleCreate} disabled={creating} className="btn-brand flex-1 justify-center">
                  {creating ? <Loader2 size={18} className="animate-spin" /> : 'Create Product'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      <div className="text-center py-20 card">
        <Package className="w-16 h-16 text-stone-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No products yet</h3>
        <p className="text-stone-500 mb-6">Start selling digital assets, physical products, or services</p>
        <button onClick={() => setShowCreate(true)} className="btn-brand mx-auto"><Plus size={18} /> Create First Product</button>
      </div>
    </div>
  );
}
