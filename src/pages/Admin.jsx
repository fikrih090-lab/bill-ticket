import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Ticket, Users, BarChart3, Settings, LogOut, Search, Bell, Menu, X, CalendarClock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const ticketData = [
  { name: 'Jan', selesai: 400, pending: 240 },
  { name: 'Feb', selesai: 300, pending: 139 },
  { name: 'Mar', selesai: 200, pending: 980 },
  { name: 'Apr', selesai: 278, pending: 390 },
  { name: 'Mei', selesai: 189, pending: 480 },
  { name: 'Jun', selesai: 239, pending: 380 },
];

const defaultUsers = [
  { id: 'USR-001', name: 'Admin', email: 'admin@gayuh.id', password: 'admin', role: 'admin', whatsapp: '085156923124' },
  { id: 'USR-002', name: 'Budi Pratama', email: 'teknisi1@gayuh.id', password: 'teknisi1', role: 'teknisi', whatsapp: '08111111111' },
  { id: 'USR-003', name: 'Reza Firmansyah', email: 'teknisi2@gayuh.id', password: 'teknisi2', role: 'teknisi', whatsapp: '08222222222' },
  { id: 'USR-004', name: 'Andi Wijaya', email: 'teknisi3@gayuh.id', password: 'teknisi3', role: 'teknisi', whatsapp: '08333333333' },
];

const ROLE_LABELS = {
  admin: { label: 'Superadmin', color: 'bg-blue-500/10 text-blue-600' },
  teknisi: { label: 'User Read', color: 'bg-green-500/10 text-green-600' },
};

const emptyForm = { name: '', email: '', password: '', role: 'teknisi', whatsapp: '' };

const PengaturanPanel = () => {
  const [users, setUsers] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('users') || '[]');
    const combined = [...defaultUsers];
    saved.forEach(u => { if (!combined.find(d => d.email === u.email)) combined.push(u); });
    return combined;
  });
  const [showUserModal, setShowUserModal] = useState(false);
  const [editUser, setEditUser] = useState(null); // null = create mode
  const [form, setForm] = useState(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [uToast, setUToast] = useState('');

  const saveToStorage = (list) => {
    // Simpan hanya user buatan admin (bukan default)
    const extra = list.filter(u => !defaultUsers.find(d => d.email === u.email));
    localStorage.setItem('users', JSON.stringify(extra));
  };

  const showUToast = (msg) => { setUToast(msg); setTimeout(() => setUToast(''), 3500); };

  const openCreate = () => { setForm(emptyForm); setEditUser(null); setShowUserModal(true); };
  const openEdit = (u) => { setForm({ ...u }); setEditUser(u.id); setShowUserModal(true); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editUser) {
      const updated = users.map(u => u.id === editUser ? { ...u, ...form } : u);
      setUsers(updated); saveToStorage(updated);
      showUToast(`✅ User "${form.name}" berhasil diperbarui.`);
    } else {
      const newUser = { ...form, id: `USR-${Date.now()}` };
      const updated = [...users, newUser];
      setUsers(updated); saveToStorage(updated);
      showUToast(`✅ User "${form.name}" berhasil dibuat.`);
    }
    setShowUserModal(false);
  };

  const handleDelete = (id) => {
    const u = users.find(x => x.id === id);
    if (u?.email === 'admin@gayuh.id') { showUToast('❌ Akun Admin utama tidak bisa dihapus.'); setDeleteConfirm(null); return; }
    const updated = users.filter(x => x.id !== id);
    setUsers(updated); saveToStorage(updated);
    showUToast(`🗑️ User "${u?.name}" berhasil dihapus.`);
    setDeleteConfirm(null);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl">
      {uToast && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="fixed top-4 right-4 z-50 bg-card border border-border shadow-xl rounded-2xl px-5 py-3 text-sm font-medium text-foreground max-w-sm">
          {uToast}
        </motion.div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-foreground">Pengaturan</h2>
        <p className="text-muted-foreground text-sm mt-1">Kelola user, role, dan informasi sistem helpdesk.</p>
      </div>

      {/* Manajemen User */}
      <div className="bg-card border border-border p-6 rounded-3xl shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-bold text-foreground">Manajemen User</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Buat, edit, atau hapus akun user</p>
          </div>
          <button onClick={openCreate}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary-dark transition-all shadow-md">
            + Buat User
          </button>
        </div>

        {/* Legenda Role */}
        <div className="flex gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="inline-block px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 font-bold text-[10px]">Superadmin</span>
            <span>Akses penuh (Admin)</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="inline-block px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 font-bold text-[10px]">User Read</span>
            <span>Hanya bisa ambil tiket (Teknisi)</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 border-b border-border">
              <tr>
                <th className="px-4 py-3 rounded-tl-xl">ID</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">WhatsApp</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3 rounded-tr-xl">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-4 py-3 text-xs text-primary font-bold">{u.id}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">{u.name}</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{u.email}</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{u.whatsapp || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-1 rounded-full text-[10px] font-bold ${ROLE_LABELS[u.role]?.color}`}>
                      {ROLE_LABELS[u.role]?.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => openEdit(u)}
                      className="text-xs font-medium border border-primary text-primary hover:bg-primary hover:text-white px-3 py-1.5 rounded-lg transition-all">
                      Edit
                    </button>
                    {u.email !== 'admin@gayuh.id' && (
                      <button onClick={() => setDeleteConfirm(u.id)}
                        className="text-xs font-medium border border-red-400 text-red-500 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-lg transition-all">
                        Hapus
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Sistem */}
      <div className="bg-card border border-border p-6 rounded-3xl shadow-sm">
        <h3 className="text-base font-bold text-foreground border-b border-border pb-3 mb-4">Informasi Sistem</h3>
        <div className="space-y-3 text-sm">
          {[
            { label: 'Nama Aplikasi', value: 'Helpdesk Gayuh Portal' },
            { label: 'Versi', value: 'v1.0.0' },
            { label: 'Alamat Kantor', value: 'Jl. Halim Perdana Kusuma No.88, Jurumudi, Benda, Tangerang 15124' },
            { label: 'Telepon Layanan', value: '0851-5692-3124' },
          ].map((info, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row sm:items-start gap-1">
              <span className="text-muted-foreground sm:w-44 shrink-0">{info.label}</span>
              <span className="text-foreground font-medium">: {info.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Create/Edit User */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-foreground">{editUser ? 'Edit User' : 'Buat User Baru'}</h3>
              <button onClick={() => setShowUserModal(false)}
                className="p-2 rounded-xl hover:bg-secondary text-muted-foreground transition-colors">✕</button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Nama Lengkap *</label>
                  <input required value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="Nama lengkap" />
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Email *</label>
                  <input required type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="email@gayuh.id" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Password *</label>
                  <input required value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="password" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">No. WhatsApp</label>
                  <input value={form.whatsapp} onChange={e => setForm(p => ({ ...p, whatsapp: e.target.value }))}
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="08xx-xxxx" />
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Role *</label>
                  <select required value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all appearance-none">
                    <option value="admin">Admin — Superadmin (Akses Penuh)</option>
                    <option value="teknisi">Teknisi — User Read (Hanya Ambil Tiket)</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setShowUserModal(false)}
                  className="flex-1 px-4 py-3 border border-border rounded-xl text-sm text-muted-foreground hover:bg-secondary transition-colors">Batal</button>
                <button type="submit"
                  className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary-dark transition-all">
                  {editUser ? '💾 Simpan Perubahan' : '✅ Buat User'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Konfirmasi Delete */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
            <div className="text-4xl mb-3">🗑️</div>
            <h3 className="font-bold text-foreground text-lg mb-1">Hapus User?</h3>
            <p className="text-sm text-muted-foreground mb-5">User <strong>{users.find(u => u.id === deleteConfirm)?.name}</strong> akan dihapus secara permanen.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)}
                className="flex-1 border border-border py-2.5 rounded-xl text-sm text-muted-foreground hover:bg-secondary transition-colors">Batal</button>
              <button onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-500 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-red-600 transition-all">Hapus</button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};


const Admin = () => {
  const role = localStorage.getItem('role');
  const userName = localStorage.getItem('userName') || 'Admin';
  const isAdmin = role === 'admin';
  const isTeknisi = role === 'teknisi';

  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState(isAdmin ? 'Dashboard' : 'Manajemen Tiket');
  const [searchPelanggan, setSearchPelanggan] = useState('');

  // Route guard: redirect ke login jika bukan admin atau teknisi
  useEffect(() => {
    if (role !== 'admin' && role !== 'teknisi') {
      window.location.href = '/login';
    }
  }, [role]);

  if (role !== 'admin' && role !== 'teknisi') return null;

  const allPelanggan = [
    { id: 'PLG-001', name: 'Budi Santoso', whatsapp: '08123456789', alamat: 'Jl. Merdeka No.12, Tangerang', paket: '10 Mbps', status: 'Aktif', tiket: 1 },
    { id: 'PLG-002', name: 'Siti Aminah', whatsapp: '08567891234', alamat: 'Jl. Anggrek Blok B No.5, Tangerang', paket: '20 Mbps', status: 'Aktif', tiket: 0 },
    { id: 'PLG-003', name: 'PT. Maju Jaya', whatsapp: '02155667788', alamat: 'Kawasan Industri No.88, Tangerang', paket: '50 Mbps', status: 'Aktif', tiket: 1 },
    { id: 'PLG-004', name: 'Ahmad Dahlan', whatsapp: '08998877665', alamat: 'Perumahan Griya Indah No.3, Tangerang', paket: '10 Mbps', status: 'Nonaktif', tiket: 0 },
    { id: 'PLG-005', name: 'Warnet G-Force', whatsapp: '08777654321', alamat: 'Jl. Pahlawan No.22, Tangerang', paket: '30 Mbps', status: 'Aktif', tiket: 1 },
    { id: 'PLG-006', name: 'Rini Wulandari', whatsapp: '08113344556', alamat: 'Jl. Kenanga No.7, Tangerang', paket: '20 Mbps', status: 'Aktif', tiket: 0 },
  ];
  const [filterStatus, setFilterStatus] = useState('all');

  const initialTickets = [
    { id: '#TKT-8901', name: 'Budi Santoso', issue: 'Internet Mati Total', time: 'Hari ini, 09:30', status: 'Pending' },
    { id: '#TKT-8900', name: 'Siti Aminah', issue: 'Koneksi Sering Putus', time: 'Hari ini, 08:15', status: 'Pending' },
    { id: '#TKT-8899', name: 'PT. Maju Jaya', issue: 'Router Indikator Merah', time: 'Kemarin, 14:20', status: 'Selesai' },
    { id: '#TKT-8898', name: 'Ahmad Dahlan', issue: 'Kabel Fiber Terputus', time: 'Kemarin, 10:05', status: 'Selesai' },
    { id: '#TKT-8897', name: 'Warnet G-Force', issue: 'Ping Tinggi (Lagging)', time: '12 Mei, 16:45', status: 'Pending' },
  ];
  const [allTickets, setAllTickets] = useState(initialTickets);

  const ambilTiket = (id) => {
    setAllTickets(prev => prev.map(t => t.id === id && t.status === 'Pending'
      ? { ...t, status: 'Proses', teknisi: userName }
      : t
    ));
    setToast(`✅ Tiket ${id} berhasil diambil! Segera kunjungi lokasi pelanggan.`);
    setTimeout(() => setToast(''), 4000);
  };

  const closeTiket = (id) => {
    setAllTickets(prev => prev.map(t => t.id === id ? { ...t, status: 'Selesai' } : t));
    setToast(`🔒 Tiket ${id} telah ditutup dan dinyatakan selesai.`);
    setTimeout(() => setToast(''), 4000);
  };

  const [toast, setToast] = useState('');

  // Modal buat tiket baru
  const [showModal, setShowModal] = useState(false);
  const [newTicket, setNewTicket] = useState({
    name: '', whatsapp: '', alamat: '', issue: '', jenis: ''
  });

  const handleCreateTicket = (e) => {
    e.preventDefault();
    const id = `#TKT-${Math.floor(8000 + Math.random() * 900)}`;
    const ticket = {
      id,
      name: newTicket.name,
      issue: newTicket.jenis || newTicket.issue,
      time: 'Baru saja',
      status: 'Pending',
      teknisi: null,
      whatsapp: newTicket.whatsapp,
      alamat: newTicket.alamat,
    };
    setAllTickets(prev => [ticket, ...prev]);
    setShowModal(false);
    setNewTicket({ name: '', whatsapp: '', alamat: '', issue: '', jenis: '' });
    setToast(`🎫 Tiket ${id} berhasil dibuat untuk pelanggan ${newTicket.name}!`);
    setTimeout(() => setToast(''), 4000);
    setActiveTab('Manajemen Tiket');
  };
  
  const filteredTickets = filterStatus === 'all' 
    ? allTickets 
    : allTickets.filter(t => t.status.toLowerCase() === filterStatus);

  // Menu berbeda antara Admin dan Teknisi
  const menuItems = isAdmin ? [
    { id: 'Dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { id: 'Manajemen Tiket', icon: <Ticket size={20} />, label: 'Manajemen Tiket' },
    { id: 'Jadwal Teknisi', icon: <CalendarClock size={20} />, label: 'Jadwal Teknisi' },
    { id: 'Data Pelanggan', icon: <Users size={20} />, label: 'Data Pelanggan' },
    { id: 'Statistik', icon: <BarChart3 size={20} />, label: 'Statistik' },
    { id: 'Pengaturan', icon: <Settings size={20} />, label: 'Pengaturan' },
  ] : [
    { id: 'Manajemen Tiket', icon: <Ticket size={20} />, label: 'Tiket Saya' },
    { id: 'Jadwal Teknisi', icon: <CalendarClock size={20} />, label: 'Jadwal Saya' },
  ];

  return (
    <div className="min-h-screen bg-secondary flex">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: isSidebarOpen ? 0 : -300 }}
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-card border-r border-border shadow-xl lg:shadow-none transition-transform duration-300 ${!isSidebarOpen && 'hidden lg:block lg:-ml-64'}`}
      >
        <div className="p-6">
          <a href="/" className="flex items-center gap-2 mb-10 group cursor-pointer hover:opacity-80 transition-opacity">
            <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
              <LayoutDashboard className="h-6 w-6 text-primary" />
            </div>
            <span className="font-bold text-xl text-foreground">Helpdesk Gayuh<span className="text-primary">.</span></span>
          </a>
          <nav className="space-y-2">
            {menuItems.map((item, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25' 
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="absolute bottom-0 w-full p-6 border-t border-border">
          {/* Info role di sidebar */}
          <div className="flex items-center gap-3 px-4 py-3 mb-2 bg-secondary rounded-xl">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
              {userName.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-foreground truncate">{userName}</p>
              <p className="text-xs text-muted-foreground">{isAdmin ? 'Superadmin' : 'Teknisi'}</p>
            </div>
          </div>
          <button
            onClick={() => { localStorage.clear(); window.location.href = '/login'; }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Keluar</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="bg-card border-b border-border h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-30 relative">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 text-muted-foreground hover:text-foreground">
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="hidden sm:flex relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input type="text" placeholder="Cari tiket, pelanggan..." className="w-full bg-secondary border border-border rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-secondary">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-border pl-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                A
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-foreground">{userName}</p>
                <p className="text-xs text-muted-foreground">{isAdmin ? 'Superadmin' : 'Teknisi'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto h-[calc(100vh-4rem)]">
          
          {/* Toast Notification */}
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="fixed top-4 right-4 z-50 bg-card border border-border shadow-xl rounded-2xl px-5 py-3 text-sm font-medium text-foreground flex items-center gap-2 max-w-sm"
            >
              {toast}
            </motion.div>
          )}
          {activeTab === 'Dashboard' && (
            <>
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-foreground">Overview Hari Ini</h1>
                <p className="text-muted-foreground">Statistik performa helpdesk dan laporan gangguan.</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  { label: 'Total Tiket Masuk', value: '142', trend: '+12%', color: 'text-blue-500', bg: 'bg-blue-500/10' },
                  { label: 'Tiket Pending', value: '28', trend: '-5%', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
                  { label: 'Sedang Dikerjakan', value: '45', trend: '+2%', color: 'text-purple-500', bg: 'bg-purple-500/10' },
                  { label: 'Tiket Selesai', value: '69', trend: '+18%', color: 'text-green-500', bg: 'bg-green-500/10' },
                ].map((stat, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-card border border-border p-6 rounded-3xl shadow-sm"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-2xl ${stat.bg}`}>
                        <Ticket className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <span className={`text-sm font-medium ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                        {stat.trend}
                      </span>
                    </div>
                    <h3 className="text-3xl font-bold text-foreground mb-1">{stat.value}</h3>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart */}
                <div className="lg:col-span-2 bg-card border border-border p-6 rounded-3xl shadow-sm">
                  <h3 className="text-lg font-bold text-foreground mb-6">Statistik Laporan Bulanan</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={ticketData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                        <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px' }}
                        />
                        <Bar dataKey="selesai" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="pending" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recent Tickets */}
                <div className="bg-card border border-border p-6 rounded-3xl shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-foreground">Tiket Terbaru</h3>
                    <button onClick={() => setActiveTab('Manajemen Tiket')} className="text-sm text-primary hover:text-primary-dark font-medium transition-colors">Lihat Semua</button>
                  </div>
                  <div className="space-y-4">
                    {[
                      { id: '#TKT-8901', name: 'Budi Santoso', issue: 'Internet Mati', time: '10 min ago', status: 'Pending' },
                      { id: '#TKT-8900', name: 'Siti Aminah', issue: 'Koneksi Lambat', time: '1 hour ago', status: 'Proses' },
                      { id: '#TKT-8899', name: 'PT. Maju Jaya', issue: 'Router Error', time: '3 hours ago', status: 'Selesai' },
                      { id: '#TKT-8898', name: 'Ahmad Dahlan', issue: 'Kabel Putus', time: '5 hours ago', status: 'Selesai' },
                    ].map((ticket, idx) => (
                      <div key={idx} onClick={() => setActiveTab('Manajemen Tiket')} className="flex items-center justify-between p-3 hover:bg-secondary/50 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-border">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-foreground">
                            {ticket.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-foreground">{ticket.id}</p>
                            <p className="text-xs text-muted-foreground">{ticket.issue}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`inline-block px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider mb-1 ${
                            ticket.status === 'Selesai' ? 'bg-green-500/10 text-green-500' :
                            ticket.status === 'Proses' ? 'bg-purple-500/10 text-purple-500' :
                            'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {ticket.status}
                          </span>
                          <p className="text-[10px] text-muted-foreground block">{ticket.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'Manajemen Tiket' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border p-6 rounded-3xl shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Daftar Tiket Gangguan</h2>
                  <p className="text-muted-foreground text-sm mt-1">Kelola dan pantau semua laporan pelanggan di sini.</p>
                </div>
                <div className="flex items-center gap-2">
                  <select 
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-secondary border border-border rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  >
                    <option value="all">Semua Status</option>
                    <option value="pending">Pending</option>
                    <option value="proses">Proses</option>
                    <option value="selesai">Selesai</option>
                  </select>
                  {isAdmin && (
                    <button
                      onClick={() => setShowModal(true)}
                      className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary-dark transition-all shadow-md shadow-primary/20"
                    >
                      <span className="text-lg leading-none">+</span> Buat Tiket
                    </button>
                  )}
                </div>
              </div>
              {!isAdmin && (
                <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-start gap-3">
                  <span className="text-blue-500 text-lg shrink-0">ℹ️</span>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    Halo <strong>{userName}</strong>! Klik tombol <strong>"Ambil Tiket"</strong> pada tiket berstatus <strong>Pending</strong> untuk mulai menangani gangguan. Setelah selesai perbaikan, hubungi Admin untuk menutup tiket.
                  </p>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 border-b border-border">
                    <tr>
                      <th className="px-4 py-3 rounded-tl-xl">ID Tiket</th>
                      <th className="px-4 py-3">Pelanggan</th>
                      <th className="px-4 py-3">Gangguan</th>
                      <th className="px-4 py-3">Waktu Lapor</th>
                      <th className="px-4 py-3">Teknisi</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 rounded-tr-xl">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredTickets.map((ticket, idx) => (
                      <tr key={idx} className="hover:bg-secondary/20 transition-colors group">
                        <td className="px-4 py-4 font-bold text-foreground">{ticket.id}</td>
                        <td className="px-4 py-4 text-foreground">{ticket.name}</td>
                        <td className="px-4 py-4 text-muted-foreground">{ticket.issue}</td>
                        <td className="px-4 py-4 text-muted-foreground text-xs">{ticket.time}</td>
                        <td className="px-4 py-4 text-xs">
                          {ticket.teknisi
                            ? <span className="font-semibold text-primary">{ticket.teknisi}</span>
                            : <span className="text-muted-foreground">—</span>
                          }
                        </td>
                        <td className="px-4 py-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider ${
                            ticket.status === 'Selesai' ? 'bg-green-500/10 text-green-500' :
                            ticket.status === 'Proses' ? 'bg-purple-500/10 text-purple-500' :
                            'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {ticket.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 flex gap-2 flex-wrap items-center">
                          {ticket.status === 'Pending' && (
                            <button onClick={() => ambilTiket(ticket.id)} className="text-blue-500 font-medium text-xs border border-blue-500 hover:bg-blue-500 hover:text-white px-3 py-1.5 rounded-lg transition-all">Ambil Tiket</button>
                          )}
                          {ticket.status === 'Proses' && isAdmin && (
                            <button onClick={() => closeTiket(ticket.id)} className="text-green-600 font-medium text-xs border border-green-500 hover:bg-green-500 hover:text-white px-3 py-1.5 rounded-lg transition-all">Selesai</button>
                          )}
                          {ticket.status === 'Proses' && !isAdmin && (
                            <span className="text-xs text-purple-500 font-semibold px-2 py-1 bg-purple-500/10 rounded-lg">Sedang Dikerjakan</span>
                          )}
                          {ticket.status === 'Selesai' && (
                            <span className="text-xs text-green-500 font-semibold px-2 py-1 bg-green-500/10 rounded-lg">✓ Ditutup</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'Data Pelanggan' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border p-6 rounded-3xl shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Data Pelanggan</h2>
                  <p className="text-muted-foreground text-sm mt-1">Daftar seluruh pelanggan terdaftar.</p>
                </div>
                <div className="flex items-center gap-2 bg-secondary border border-border rounded-xl px-4 py-2">
                  <Search size={16} className="text-muted-foreground shrink-0" />
                  <input
                    type="text"
                    placeholder="Cari nama / ID pelanggan..."
                    value={searchPelanggan}
                    onChange={(e) => setSearchPelanggan(e.target.value)}
                    className="bg-transparent text-sm text-foreground placeholder-muted-foreground focus:outline-none w-48"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 border-b border-border">
                    <tr>
                      <th className="px-4 py-3 rounded-tl-xl">ID</th>
                      <th className="px-4 py-3">Nama Pelanggan</th>
                      <th className="px-4 py-3">No. WhatsApp</th>
                      <th className="px-4 py-3">Alamat</th>
                      <th className="px-4 py-3">Paket</th>
                      <th className="px-4 py-3">Tiket Aktif</th>
                      <th className="px-4 py-3 rounded-tr-xl">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {allPelanggan
                      .filter(p =>
                        p.name.toLowerCase().includes(searchPelanggan.toLowerCase()) ||
                        p.id.toLowerCase().includes(searchPelanggan.toLowerCase())
                      )
                      .map((p, idx) => (
                        <tr key={idx} className="hover:bg-secondary/20 transition-colors">
                          <td className="px-4 py-4 font-bold text-primary text-xs">{p.id}</td>
                          <td className="px-4 py-4 font-semibold text-foreground">{p.name}</td>
                          <td className="px-4 py-4 text-muted-foreground">
                            <a href={`https://wa.me/62${p.whatsapp.substring(1)}`} target="_blank" rel="noreferrer" className="text-green-500 hover:underline font-medium">{p.whatsapp}</a>
                          </td>
                          <td className="px-4 py-4 text-muted-foreground text-xs max-w-[180px] truncate" title={p.alamat}>{p.alamat}</td>
                          <td className="px-4 py-4">
                            <span className="bg-primary/10 text-primary px-2 py-1 rounded-lg text-xs font-bold">{p.paket}</span>
                          </td>
                          <td className="px-4 py-4">
                            {p.tiket > 0
                              ? <button onClick={() => setActiveTab('Manajemen Tiket')} className="flex items-center gap-1 text-yellow-500 font-bold text-xs hover:underline"><Ticket size={12} /> {p.tiket} Tiket</button>
                              : <span className="text-muted-foreground text-xs">—</span>
                            }
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                              p.status === 'Aktif' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                            }`}>{p.status}</span>
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'Statistik' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-foreground">Statistik Layanan</h2>
                <p className="text-muted-foreground text-sm mt-1">Ringkasan performa helpdesk dan jaringan bulan ini.</p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Tiket Masuk', value: '124', sub: '+12 minggu ini', color: 'text-blue-500', bg: 'bg-blue-500/10' },
                  { label: 'Tiket Selesai', value: '98', sub: '79% resolved rate', color: 'text-green-500', bg: 'bg-green-500/10' },
                  { label: 'Tiket Pending', value: '18', sub: '8 butuh tindak lanjut', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
                  { label: 'Total Pelanggan', value: '6', sub: '5 aktif, 1 nonaktif', color: 'text-purple-500', bg: 'bg-purple-500/10' },
                ].map((card, idx) => (
                  <div key={idx} className="bg-card border border-border p-5 rounded-2xl shadow-sm">
                    <div className={`inline-flex p-2 rounded-xl ${card.bg} mb-3`}>
                      <BarChart3 size={18} className={card.color} />
                    </div>
                    <p className="text-2xl font-bold text-foreground">{card.value}</p>
                    <p className="text-xs font-medium text-foreground mt-0.5">{card.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{card.sub}</p>
                  </div>
                ))}
              </div>
              <div className="bg-card border border-border p-6 rounded-3xl shadow-sm">
                <h3 className="text-lg font-bold text-foreground mb-1">Tiket Masuk per Bulan</h3>
                <p className="text-sm text-muted-foreground mb-6">Perbandingan tiket selesai vs pending</p>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ticketData} barGap={6}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                      <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px', color: 'var(--color-foreground)' }} />
                      <Bar dataKey="selesai" name="Selesai" fill="#22c55e" radius={[6,6,0,0]} />
                      <Bar dataKey="pending" name="Pending" fill="#8b5cf6" radius={[6,6,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-card border border-border p-6 rounded-3xl shadow-sm">
                <h3 className="text-lg font-bold text-foreground mb-4">Jenis Gangguan Terbanyak</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Internet Mati Total', count: 42, pct: 34, color: 'bg-red-500' },
                    { label: 'Koneksi Lambat / Lagging', count: 38, pct: 31, color: 'bg-yellow-500' },
                    { label: 'Koneksi Putus-Putus', count: 25, pct: 20, color: 'bg-blue-500' },
                    { label: 'Router / Modem Bermasalah', count: 12, pct: 10, color: 'bg-purple-500' },
                    { label: 'Gangguan Kabel Fisik', count: 7, pct: 5, color: 'bg-green-500' },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-foreground font-medium">{item.label}</span>
                        <span className="text-muted-foreground">{item.count} tiket ({item.pct}%)</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.pct}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Jadwal Teknisi' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Jadwal Teknisi</h2>
                <p className="text-muted-foreground text-sm mt-1">Daftar penugasan dan jadwal teknisi lapangan hari ini.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: 'Budi Pratama', status: 'Sedang Bertugas', tiket: '#TKT-8901', area: 'Jurumudi, Benda', badge: 'bg-yellow-500/10 text-yellow-500' },
                  { name: 'Reza Firmansyah', status: 'Perjalanan ke Lokasi', tiket: '#TKT-8900', area: 'Griya Indah, Tangerang', badge: 'bg-blue-500/10 text-blue-500' },
                  { name: 'Andi Wijaya', status: 'Tersedia', tiket: '—', area: 'Siap Ditugaskan', badge: 'bg-green-500/10 text-green-500' },
                ].map((t, idx) => (
                  <div key={idx} className="bg-card border border-border p-5 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">{t.name.charAt(0)}</div>
                      <div>
                        <p className="font-bold text-foreground text-sm">{t.name}</p>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${t.badge}`}>{t.status}</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">Tiket:</span> {t.tiket}</p>
                    <p className="text-xs text-muted-foreground mt-1"><span className="font-semibold text-foreground">Area:</span> {t.area}</p>
                  </div>
                ))}
              </div>
              <div className="bg-card border border-border p-6 rounded-3xl shadow-sm">
                <h3 className="text-lg font-bold text-foreground mb-4">Jadwal Penugasan Hari Ini</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 border-b border-border">
                      <tr>
                        <th className="px-4 py-3 rounded-tl-xl">Teknisi</th>
                        <th className="px-4 py-3">ID Tiket</th>
                        <th className="px-4 py-3">Pelanggan</th>
                        <th className="px-4 py-3">Masalah</th>
                        <th className="px-4 py-3">Waktu</th>
                        <th className="px-4 py-3 rounded-tr-xl">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {[
                        { teknisi: 'Budi Pratama', tiket: '#TKT-8901', pelanggan: 'Budi Santoso', masalah: 'Internet Mati', waktu: '10:00 WIB', status: 'Sedang Bertugas', sc: 'bg-yellow-500/10 text-yellow-500' },
                        { teknisi: 'Reza Firmansyah', tiket: '#TKT-8900', pelanggan: 'Siti Aminah', masalah: 'Koneksi Lambat', waktu: '11:30 WIB', status: 'Perjalanan', sc: 'bg-blue-500/10 text-blue-500' },
                        { teknisi: 'Andi Wijaya', tiket: '#TKT-8897', pelanggan: 'Warnet G-Force', masalah: 'Ping Tinggi', waktu: '13:00 WIB', status: 'Dijadwalkan', sc: 'bg-purple-500/10 text-purple-500' },
                        { teknisi: 'Budi Pratama', tiket: '#TKT-8895', pelanggan: 'Rini Wulandari', masalah: 'Kabel Putus', waktu: '15:00 WIB', status: 'Dijadwalkan', sc: 'bg-purple-500/10 text-purple-500' },
                      ].map((row, idx) => (
                        <tr key={idx} className="hover:bg-secondary/20 transition-colors">
                          <td className="px-4 py-4 font-semibold text-foreground">{row.teknisi}</td>
                          <td className="px-4 py-4 text-primary font-bold text-xs">{row.tiket}</td>
                          <td className="px-4 py-4 text-foreground">{row.pelanggan}</td>
                          <td className="px-4 py-4 text-muted-foreground">{row.masalah}</td>
                          <td className="px-4 py-4 text-muted-foreground text-xs font-medium">{row.waktu}</td>
                          <td className="px-4 py-4"><span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${row.sc}`}>{row.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Pengaturan' && isAdmin && <PengaturanPanel />}

          {false && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <div className="w-24 h-24 bg-secondary rounded-3xl flex items-center justify-center mb-6">
                <Settings className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Halaman {activeTab}</h2>
              <p className="text-muted-foreground max-w-md">
                Modul ini sedang dalam tahap pengembangan. Silakan kembali ke halaman Dashboard untuk melihat statistik aktif.
              </p>
              <button 
                onClick={() => setActiveTab('Dashboard')}
                className="mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary-dark transition-all"
              >
                Kembali ke Dashboard
              </button>
            </motion.div>
          )}
        </div>
      </main>

      {/* Modal Buat Tiket Baru */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-card border border-border rounded-3xl shadow-2xl w-full max-w-lg p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-foreground">Buat Tiket Gangguan Baru</h3>
                <p className="text-sm text-muted-foreground mt-0.5">Isi data pelanggan yang mengalami gangguan</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Nama Pelanggan *</label>
                  <input
                    required
                    value={newTicket.name}
                    onChange={e => setNewTicket(p => ({ ...p, name: e.target.value }))}
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="Nama pelanggan"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">No. WhatsApp *</label>
                  <input
                    required
                    type="tel"
                    value={newTicket.whatsapp}
                    onChange={e => setNewTicket(p => ({ ...p, whatsapp: e.target.value }))}
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="08xx xxxx xxxx"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Alamat Lengkap *</label>
                <textarea
                  required
                  rows="2"
                  value={newTicket.alamat}
                  onChange={e => setNewTicket(p => ({ ...p, alamat: e.target.value }))}
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  placeholder="Jl. Nama Jalan No. RT/RW, Kelurahan, Kecamatan"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Jenis Gangguan *</label>
                <select
                  required
                  value={newTicket.jenis}
                  onChange={e => setNewTicket(p => ({ ...p, jenis: e.target.value }))}
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all appearance-none"
                >
                  <option value="">-- Pilih jenis gangguan --</option>
                  <option value="Internet Mati Total">Internet Mati Total</option>
                  <option value="Koneksi Lambat / Lagging">Koneksi Lambat / Lagging</option>
                  <option value="Koneksi Putus-Putus">Koneksi Putus-Putus</option>
                  <option value="Router / Modem Bermasalah">Router / Modem Bermasalah</option>
                  <option value="Kabel Fiber Terputus">Kabel Fiber Terputus</option>
                  <option value="Ping Tinggi (Lagging)">Ping Tinggi (Lagging)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Keterangan Tambahan</label>
                <textarea
                  rows="2"
                  value={newTicket.issue}
                  onChange={e => setNewTicket(p => ({ ...p, issue: e.target.value }))}
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  placeholder="Deskripsikan masalah lebih detail (opsional)..."
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border border-border rounded-xl text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                >
                  🎫 Buat Tiket
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Admin;
