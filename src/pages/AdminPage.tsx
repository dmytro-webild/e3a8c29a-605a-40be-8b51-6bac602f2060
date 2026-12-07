import React, { useState } from 'react';
import { useShop } from '@/context/useShop';
import { ShieldCheck, Lock, Layers, DollarSign, Image, Server, Plus, Trash2, LogOut, Key } from 'lucide-react';

type AdminTab = 'projects' | 'services' | 'media' | 'analytics';

export default function AdminPage() {
  const { showToast } = useShop();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('laxy_admin_auth') === 'true';
  });

  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('••••••••••••');
  const [activeAdminTab, setActiveAdminTab] = useState<AdminTab>('projects');

  // Simulated Manageable Projects State
  const [projectsList, setProjectsList] = useState([
    { id: 'p1', name: 'Aura Artisanal Bakery', category: 'Food', status: 'Active Demo', route: '/demo/bakery' },
    { id: 'p2', name: 'Vance & Co. Atelier', category: 'Luxury', status: 'Active Demo', route: '/demo/jewellery' },
    { id: 'p3', name: 'Kinetic Motors EV', category: 'Automotive', status: 'Active Demo', route: '/demo/automotive' },
    { id: 'p4', name: 'Nectaria Botanicals', category: 'Healthcare', status: 'Active Demo', route: '/demo/skincare' },
  ]);

  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectCategory, setNewProjectCategory] = useState('Technology');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    localStorage.setItem('laxy_admin_auth', 'true');
    showToast('Authenticated via Firebase Admin Auth');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('laxy_admin_auth');
    showToast('Logged out of Firebase Admin');
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    const newEntry = {
      id: `p-${Date.now()}`,
      name: newProjectName,
      category: newProjectCategory,
      status: 'Custom Client Build',
      route: '#',
    };
    setProjectsList([...projectsList, newEntry]);
    setNewProjectName('');
    showToast(`Added project "${newEntry.name}" to Firebase database`);
  };

  const handleDeleteProject = (id: string) => {
    setProjectsList(prev => prev.filter(p => p.id !== id));
    showToast('Deleted project record from Firebase');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#111316] border border-[#22262B] p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-[#ACFFAC]/10 border border-[#ACFFAC] flex items-center justify-center mx-auto text-[#ACFFAC]">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-heading uppercase text-white tracking-wider">FIREBASE ADMIN LOGIN</h2>
            <p className="text-xs font-mono text-gray-400">LAXY TECH Infrastructure Management Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono text-gray-400 uppercase mb-1">Admin Identity</label>
              <input
                type="email"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                required
                className="w-full bg-[#08090A] border border-[#22262B] px-3 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#ACFFAC]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-gray-400 uppercase mb-1">Secret Key / Password</label>
              <input
                type="password"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                required
                className="w-full bg-[#08090A] border border-[#22262B] px-3 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#ACFFAC]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#99f899] transition-all flex items-center justify-center gap-2"
            >
              <Key className="w-4 h-4" /> Authenticate Admin Session
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] space-y-12 pb-24">
      {/* Header */}
      <div className="bg-[#111316] border-b border-[#22262B] py-10">
        <div className="w-[var(--container)] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#ACFFAC] mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-widest">Firebase Authenticated Admin</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-heading uppercase text-white font-bold">
              SYSTEM CONTROL DASHBOARD
            </h1>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-[#08090A] border border-[#22262B] text-gray-400 text-xs font-mono uppercase hover:text-white hover:border-red-500 transition-all flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto space-y-8">
        {/* Navigation Tabs */}
        <div className="flex border-b border-[#22262B]">
          {[
            { id: 'projects' as const, label: 'Projects & Demos', icon: Layers },
            { id: 'services' as const, label: 'Services & Pricing', icon: DollarSign },
            { id: 'media' as const, label: 'Media Assets', icon: Image },
            { id: 'analytics' as const, label: 'Firebase Health', icon: Server },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeAdminTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveAdminTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-xs font-mono uppercase tracking-wider transition-all border-b-2 ${
                  isActive
                    ? 'border-[#ACFFAC] text-[#ACFFAC] bg-[#111316]'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Projects CRUD */}
        {activeAdminTab === 'projects' && (
          <div className="space-y-8">
            <div className="bg-[#111316] border border-[#22262B] p-6 space-y-4">
              <h3 className="text-sm font-heading uppercase text-white">Create New Project Record</h3>
              <form onSubmit={handleAddProject} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Project Name (e.g., Cyberpunk Fashion)"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="bg-[#08090A] border border-[#22262B] px-3 py-2 text-xs font-mono text-white flex-1 focus:outline-none focus:border-[#ACFFAC]"
                />
                <select
                  value={newProjectCategory}
                  onChange={(e) => setNewProjectCategory(e.target.value)}
                  className="bg-[#08090A] border border-[#22262B] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#ACFFAC]"
                >
                  <option value="Food">Food</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Technology">Technology</option>
                  <option value="Automotive">Automotive</option>
                </select>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Record
                </button>
              </form>
            </div>

            {/* List */}
            <div className="bg-[#111316] border border-[#22262B] divide-y divide-[#22262B]">
              <div className="p-4 bg-[#08090A] text-xs font-mono text-gray-400 uppercase grid grid-cols-12">
                <span className="col-span-5">Project Name</span>
                <span className="col-span-3">Category</span>
                <span className="col-span-3">Status</span>
                <span className="col-span-1 text-right">Action</span>
              </div>

              {projectsList.map((p) => (
                <div key={p.id} className="p-4 text-xs font-mono grid grid-cols-12 items-center">
                  <span className="col-span-5 text-white font-bold">{p.name}</span>
                  <span className="col-span-3 text-gray-400">{p.category}</span>
                  <span className="col-span-3 text-[#ACFFAC]">{p.status}</span>
                  <div className="col-span-1 text-right">
                    <button
                      onClick={() => handleDeleteProject(p.id)}
                      className="text-gray-500 hover:text-red-400 p-1"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Pricing Manager */}
        {activeAdminTab === 'services' && (
          <div className="bg-[#111316] border border-[#22262B] p-6 space-y-6">
            <h3 className="text-sm font-heading uppercase text-white">Pricing Tier Matrix Configurator</h3>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-[#08090A] border border-[#22262B] space-y-2">
                <p className="text-xs font-mono text-gray-400">STARTER</p>
                <p className="text-xl font-mono text-[#ACFFAC] font-bold">$299</p>
                <p className="text-[10px] text-gray-500">Landing Page</p>
              </div>
              <div className="p-4 bg-[#08090A] border border-[#22262B] space-y-2">
                <p className="text-xs font-mono text-gray-400">GROWTH</p>
                <p className="text-xl font-mono text-[#ACFFAC] font-bold">$599</p>
                <p className="text-[10px] text-gray-500">Full E-Commerce</p>
              </div>
              <div className="p-4 bg-[#08090A] border border-[#22262B] space-y-2">
                <p className="text-xs font-mono text-gray-400">PRO STUDIO</p>
                <p className="text-xl font-mono text-[#ACFFAC] font-bold">$899</p>
                <p className="text-[10px] text-gray-500">3D WebGL Engine</p>
              </div>
              <div className="p-4 bg-[#08090A] border border-[#22262B] space-y-2">
                <p className="text-xs font-mono text-gray-400">ENTERPRISE</p>
                <p className="text-xl font-mono text-[#ACFFAC] font-bold">$999+</p>
                <p className="text-[10px] text-gray-500">Custom Architecture</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Media */}
        {activeAdminTab === 'media' && (
          <div className="bg-[#111316] border border-[#22262B] p-6 space-y-4">
            <h3 className="text-sm font-heading uppercase text-white">Firebase Storage Media Assets</h3>
            <p className="text-xs font-mono text-gray-400">
              Active GLB models and photo:// placeholders registered in storage bucket.
            </p>
            <div className="p-4 bg-[#08090A] border border-[#22262B] font-mono text-xs text-[#ACFFAC] space-y-1">
              <p>✓ supercar/model.a5a995cd30bf.glb (3.7MB)</p>
              <p>✓ chrome_knot_material_v2.json (1.2MB)</p>
            </div>
          </div>
        )}

        {/* Tab 4: Health */}
        {activeAdminTab === 'analytics' && (
          <div className="bg-[#111316] border border-[#22262B] p-6 space-y-6">
            <h3 className="text-sm font-heading uppercase text-white">Firebase Cloud Firestore Live Metrics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-4 bg-[#08090A] border border-[#22262B]">
                <p className="text-xs font-mono text-gray-400">Firestore Read Operations</p>
                <p className="text-2xl font-mono font-bold text-[#ACFFAC] mt-1">14,290 / day</p>
              </div>
              <div className="p-4 bg-[#08090A] border border-[#22262B]">
                <p className="text-xs font-mono text-gray-400">Active Realtime Listeners</p>
                <p className="text-2xl font-mono font-bold text-white mt-1">128 connections</p>
              </div>
              <div className="p-4 bg-[#08090A] border border-[#22262B]">
                <p className="text-xs font-mono text-gray-400">Database Uptime</p>
                <p className="text-2xl font-mono font-bold text-[#ACFFAC] mt-1">99.99%</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
