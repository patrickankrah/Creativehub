'use client';

import { useState } from 'react';
import { Search, Filter, MoreHorizontal, Shield, Ban, Mail, Eye, ChevronLeft, ChevronRight, UserCheck, UserX } from 'lucide-react';
import { cn } from '@/lib/utils';

type UserStatus = 'all' | 'active' | 'suspended' | 'pending';
type UserRole = 'all' | 'USER' | 'CREATIVE' | 'ADMIN';

interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'CREATIVE' | 'ADMIN';
  status: 'active' | 'suspended' | 'pending';
  joined: string;
  posts: number;
  orders: number;
  avatar?: string;
}

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<UserStatus>('all');
  const [roleFilter, setRoleFilter] = useState<UserRole>('all');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [actionMenu, setActionMenu] = useState<string | null>(null);

  const users: PlatformUser[] = [
    { id: '1', name: 'Adwoa Mensah', email: 'adwoa@email.com', role: 'CREATIVE', status: 'active', joined: 'Jan 15, 2025', posts: 42, orders: 18 },
    { id: '2', name: 'Kwesi Appiah', email: 'kwesi@email.com', role: 'USER', status: 'active', joined: 'Feb 3, 2025', posts: 0, orders: 7 },
    { id: '3', name: 'Nana Ama Darko', email: 'nana@email.com', role: 'CREATIVE', status: 'pending', joined: 'Mar 20, 2025', posts: 5, orders: 0 },
    { id: '4', name: 'Yaw Boateng', email: 'yaw@email.com', role: 'USER', status: 'suspended', joined: 'Nov 8, 2024', posts: 0, orders: 3 },
    { id: '5', name: 'Efua Sarpong', email: 'efua@email.com', role: 'CREATIVE', status: 'active', joined: 'Dec 1, 2024', posts: 87, orders: 34 },
    { id: '6', name: 'Kofi Agyeman', email: 'kofi.a@email.com', role: 'CREATIVE', status: 'active', joined: 'Jan 22, 2025', posts: 23, orders: 9 },
    { id: '7', name: 'Akua Owusu', email: 'akua@email.com', role: 'USER', status: 'active', joined: 'Feb 14, 2025', posts: 0, orders: 12 },
    { id: '8', name: 'Kwame Frimpong', email: 'kwame.f@email.com', role: 'CREATIVE', status: 'active', joined: 'Mar 5, 2025', posts: 56, orders: 22 },
  ];

  const filtered = users.filter((u) => {
    if (statusFilter !== 'all' && u.status !== statusFilter) return false;
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const toggleSelect = (id: string) => {
    setSelectedUsers((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const toggleAll = () => {
    setSelectedUsers((prev) => prev.length === filtered.length ? [] : filtered.map((u) => u.id));
  };

  const roleColors: Record<string, string> = {
    ADMIN: 'bg-red-500/20 text-red-300',
    CREATIVE: 'bg-violet-500/20 text-violet-300',
    USER: 'bg-blue-500/20 text-blue-300',
  };

  const statusColors: Record<string, string> = {
    active: 'bg-green-500/20 text-green-300',
    suspended: 'bg-red-500/20 text-red-300',
    pending: 'bg-amber-500/20 text-amber-300',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">User Management</h1>
          <p className="text-stone-400 text-sm mt-1">{users.length} total users</p>
        </div>
        {selectedUsers.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-400">{selectedUsers.length} selected</span>
            <button className="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-300 text-sm hover:bg-red-500/30 transition-colors">
              Suspend Selected
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users by name or email..."
              className="w-full bg-stone-900 border border-stone-700 text-white rounded-lg pl-9 pr-4 py-2 text-sm placeholder:text-stone-500 focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as UserStatus)}
            className="bg-stone-900 border border-stone-700 text-white rounded-lg px-3 py-2 text-sm"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="pending">Pending</option>
          </select>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as UserRole)}
            className="bg-stone-900 border border-stone-700 text-white rounded-lg px-3 py-2 text-sm"
          >
            <option value="all">All Roles</option>
            <option value="USER">Consumer</option>
            <option value="CREATIVE">Creative</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-stone-800/50 border border-stone-700/50 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-stone-700">
                <th className="px-4 py-3 text-left">
                  <input type="checkbox" checked={selectedUsers.length === filtered.length && filtered.length > 0} onChange={toggleAll} className="rounded border-stone-600" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-stone-400 uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-stone-400 uppercase tracking-wider">Role</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-stone-400 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-stone-400 uppercase tracking-wider">Joined</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-stone-400 uppercase tracking-wider">Posts</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-stone-400 uppercase tracking-wider">Orders</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-stone-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-700/50">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-stone-800/30 transition-colors">
                  <td className="px-4 py-3">
                    <input type="checkbox" checked={selectedUsers.includes(user.id)} onChange={() => toggleSelect(user.id)} className="rounded border-stone-600" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center text-xs font-bold text-stone-300">
                        {user.name[0]}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{user.name}</div>
                        <div className="text-xs text-stone-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-medium', roleColors[user.role])}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-medium capitalize', statusColors[user.status])}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-stone-400">{user.joined}</td>
                  <td className="px-4 py-3 text-sm text-stone-400">{user.posts}</td>
                  <td className="px-4 py-3 text-sm text-stone-400">{user.orders}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() => setActionMenu(actionMenu === user.id ? null : user.id)}
                        className="p-1 rounded hover:bg-stone-700 transition-colors"
                      >
                        <MoreHorizontal size={16} className="text-stone-400" />
                      </button>
                      {actionMenu === user.id && (
                        <div className="absolute right-0 top-8 w-44 bg-stone-800 border border-stone-700 rounded-lg shadow-xl z-10 py-1">
                          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-stone-300 hover:bg-stone-700 transition-colors">
                            <Eye size={14} /> View Profile
                          </button>
                          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-stone-300 hover:bg-stone-700 transition-colors">
                            <Mail size={14} /> Send Email
                          </button>
                          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-stone-300 hover:bg-stone-700 transition-colors">
                            <Shield size={14} /> Change Role
                          </button>
                          <hr className="border-stone-700 my-1" />
                          {user.status === 'active' ? (
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-stone-700 transition-colors">
                              <Ban size={14} /> Suspend User
                            </button>
                          ) : (
                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-green-400 hover:bg-stone-700 transition-colors">
                              <UserCheck size={14} /> Activate User
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-stone-700">
          <span className="text-xs text-stone-500">Showing {filtered.length} of {users.length} users</span>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded hover:bg-stone-700 transition-colors text-stone-400"><ChevronLeft size={16} /></button>
            <button className="px-2.5 py-1 rounded bg-brand-500/20 text-brand-300 text-xs font-medium">1</button>
            <button className="px-2.5 py-1 rounded hover:bg-stone-700 text-stone-400 text-xs">2</button>
            <button className="px-2.5 py-1 rounded hover:bg-stone-700 text-stone-400 text-xs">3</button>
            <button className="p-1.5 rounded hover:bg-stone-700 transition-colors text-stone-400"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
