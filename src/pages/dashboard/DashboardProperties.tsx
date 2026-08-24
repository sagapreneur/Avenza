import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Property } from '../../types';
import { Search, Plus, Eye, Edit2, Trash2, CheckCircle2, ExternalLink } from 'lucide-react';

interface DashboardPropertiesProps {
  onNavigate: (path: string) => void;
}

export const DashboardProperties: React.FC<DashboardPropertiesProps> = ({ onNavigate }) => {
  const { properties, addToast } = useApp();
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New property form state
  const [newName, setNewName] = useState('');
  const [newCity, setNewCity] = useState('Mumbai');
  const [newNeighborhood, setNewNeighborhood] = useState('');
  const [newPrice, setNewPrice] = useState('₹18.5 Cr');
  const [newType, setNewType] = useState('Luxury Penthouse');
  const [newBedrooms, setNewBedrooms] = useState(4);
  const [newBathrooms, setNewBathrooms] = useState(4);
  const [newArea, setNewArea] = useState(4800);

  const filteredProperties = properties.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.location.neighborhood.toLowerCase().includes(search.toLowerCase()) ||
    p.location.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAddModal(false);
    setNewName('');
    setNewNeighborhood('');
    addToast('success', 'Estate Published', 'New property representation has been added to the active portfolio.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A40]">
            Estate Management
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
            Managed Properties & Inventory
          </h1>
          <p className="text-xs text-[#1A1A1A]/70 mt-0.5">
            Architectural representations, acquisition statuses, and marketing collateral across all territories.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#5A5A40] text-white text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4 text-white" />
          <span>+ Add New Estate</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 border-l-4 border-[#5A5A40] shadow-sm flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#1A1A1A]/40 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by residence name or neighborhood..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-1.5 pl-9 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
          />
        </div>

        <span className="text-xs text-[#1A1A1A]/60">
          {filteredProperties.length} Properties Cataloged
        </span>
      </div>

      {/* Properties Table */}
      <div className="bg-white border border-[#1A1A1A]/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#F5F2ED] border-b border-[#1A1A1A]/10 text-[#1A1A1A]/60 uppercase text-[9px] tracking-wider">
                <th className="p-4 font-bold">Property</th>
                <th className="p-4 font-bold">Location</th>
                <th className="p-4 font-bold">Typology</th>
                <th className="p-4 font-bold">Guide Price</th>
                <th className="p-4 font-bold">Floor Area</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1A1A]/5">
              {filteredProperties.map((prop) => (
                <tr key={prop.id} className="hover:bg-[#F5F2ED]/60 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={prop.heroImage}
                      alt={prop.name}
                      className="w-12 h-12 object-cover flex-shrink-0 border border-[#1A1A1A]/10"
                    />
                    <div>
                      <div className="font-medium text-[#1A1A1A]">{prop.name}</div>
                      <div className="text-[10px] text-[#1A1A1A]/50">{prop.bedrooms} Bed · {prop.bathrooms} Bath</div>
                    </div>
                  </td>
                  <td className="p-4 text-[#1A1A1A]/70">
                    {prop.location.neighborhood}, {prop.location.city}
                  </td>
                  <td className="p-4 text-[#1A1A1A]/70">
                    {prop.propertyType}
                  </td>
                  <td className="p-4 font-semibold text-[#1A1A1A]">
                    {prop.priceDisplay}
                  </td>
                  <td className="p-4 text-[#1A1A1A]/70">
                    {prop.areaSqFt.toLocaleString()} sq.ft.
                  </td>
                  <td className="p-4">
                    <span className="inline-flex px-2 py-0.5 text-[9px] font-bold uppercase bg-[#F5F2ED] text-[#5A5A40] border border-[#5A5A40]/30">
                      {prop.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => onNavigate(`/properties/${prop.id}`)}
                      className="p-2 text-[#1A1A1A]/60 hover:text-[#5A5A40] hover:bg-[#F5F2ED] transition-colors"
                      title="View Public Listing"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Property Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white p-8 max-w-lg w-full border-l-4 border-[#5A5A40] shadow-2xl space-y-5">
            <h3 className="font-serif text-2xl text-[#1A1A1A]" style={{ fontFamily: 'Georgia, serif' }}>
              Add New Estate to Portfolio
            </h3>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[9px] uppercase font-bold text-[#1A1A1A]/60 mb-1">Estate Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. The Glass Pavilion"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs focus:outline-none focus:border-[#5A5A40]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] uppercase font-bold text-[#1A1A1A]/60 mb-1">City</label>
                  <select
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs focus:outline-none focus:border-[#5A5A40]"
                  >
                    <option value="Mumbai">Mumbai</option>
                    <option value="Pune">Pune</option>
                    <option value="Goa">Goa</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Alibaug">Alibaug</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] uppercase font-bold text-[#1A1A1A]/60 mb-1">Neighborhood</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Worli Sea Face"
                    value={newNeighborhood}
                    onChange={(e) => setNewNeighborhood(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] uppercase font-bold text-[#1A1A1A]/60 mb-1">Guide Price Display</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹18.5 Cr"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>

                <div>
                  <label className="block text-[9px] uppercase font-bold text-[#1A1A1A]/60 mb-1">Typology</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs focus:outline-none focus:border-[#5A5A40]"
                  >
                    <option value="Luxury Penthouse">Luxury Penthouse</option>
                    <option value="Private Residence">Private Residence</option>
                    <option value="Heritage Villa">Heritage Villa</option>
                    <option value="Waterfront Estate">Waterfront Estate</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[9px] uppercase font-bold text-[#1A1A1A]/60 mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={newBedrooms}
                    onChange={(e) => setNewBedrooms(Number(e.target.value))}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase font-bold text-[#1A1A1A]/60 mb-1">Bathrooms</label>
                  <input
                    type="number"
                    value={newBathrooms}
                    onChange={(e) => setNewBathrooms(Number(e.target.value))}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase font-bold text-[#1A1A1A]/60 mb-1">Area (sq.ft.)</label>
                  <input
                    type="number"
                    value={newArea}
                    onChange={(e) => setNewArea(Number(e.target.value))}
                    className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 text-xs focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#1A1A1A]/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#5A5A40] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  Publish Estate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
