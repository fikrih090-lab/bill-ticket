import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Wifi, Clock, FileText, CheckCircle2, ChevronRight, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', ping: 24 },
  { time: '04:00', ping: 22 },
  { time: '08:00', ping: 45 },
  { time: '12:00', ping: 35 },
  { time: '16:00', ping: 28 },
  { time: '20:00', ping: 40 },
  { time: '24:00', ping: 25 },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Pelanggan</h1>
            <p className="text-muted-foreground">Selamat datang kembali. Berikut ringkasan status jaringan dan tiket Anda.</p>
          </div>
          <div className="flex items-center gap-2 bg-green-500/10 text-green-600 dark:text-green-400 px-4 py-2 rounded-xl border border-green-500/20">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="font-medium text-sm">Status Server: Normal</span>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border p-6 rounded-3xl shadow-sm cursor-pointer hover:border-green-500/50 transition-colors group"
            onClick={() => document.getElementById('ping-chart')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Status Koneksi Anda</p>
                <h3 className="text-2xl font-bold text-foreground">Online</h3>
              </div>
              <div className="p-3 bg-green-500/10 rounded-2xl">
                <Wifi className="h-6 w-6 text-green-500" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Uptime: 14 hari 2 jam</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border p-6 rounded-3xl shadow-sm cursor-pointer hover:border-yellow-500/50 transition-colors group"
            onClick={() => document.getElementById('ticket-tracking')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Tiket Aktif</p>
                <h3 className="text-2xl font-bold text-foreground">1 Tiket</h3>
              </div>
              <div className="p-3 bg-yellow-500/10 rounded-2xl">
                <AlertTriangle className="h-6 w-6 text-yellow-500" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-yellow-600 dark:text-yellow-400">
              <Activity className="h-4 w-4" />
              <span>Dalam penanganan teknisi</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border p-6 rounded-3xl shadow-sm cursor-pointer hover:border-primary/50 transition-colors group"
            onClick={() => window.location.href='/lapor'}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">Gangguan Baru?</p>
                <h3 className="text-xl font-bold text-primary group-hover:text-primary-dark transition-colors">Buat Tiket</h3>
              </div>
              <div className="p-3 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                <FileText className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-primary font-medium">
              <span>Lapor sekarang</span>
              <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <motion.div 
            id="ping-chart"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-card border border-border p-6 sm:p-8 rounded-3xl shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-foreground">Kualitas Jaringan (Ping)</h3>
                <p className="text-sm text-muted-foreground">Grafik latensi koneksi Anda 24 jam terakhir</p>
              </div>
              <div className="px-3 py-1 bg-secondary rounded-lg text-sm font-medium text-foreground">
                Rata-rata: 28ms
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorPing" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                  <XAxis dataKey="time" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px', color: 'var(--color-foreground)' }}
                    itemStyle={{ color: 'var(--color-primary)' }}
                  />
                  <Area type="monotone" dataKey="ping" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorPing)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Ticket Tracking */}
          <motion.div 
            id="ticket-tracking"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border p-6 sm:p-8 rounded-3xl shadow-sm"
          >
            <div className="mb-6">
              <h3 className="text-lg font-bold text-foreground">Tracking Tiket Aktif</h3>
              <p className="text-sm text-muted-foreground">#TKT-8492 (Internet Lambat)</p>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-card bg-green-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow md:absolute md:left-1/2 z-10">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-secondary/50">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-foreground text-sm">Tiket Dibuat</h4>
                  </div>
                  <div className="text-xs text-muted-foreground">Hari ini, 09:30 WIB</div>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-card bg-green-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow md:absolute md:left-1/2 z-10">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-secondary/50">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-foreground text-sm">Diproses Sistem</h4>
                  </div>
                  <div className="text-xs text-muted-foreground">Hari ini, 09:45 WIB</div>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-primary/20 bg-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow md:absolute md:left-1/2 z-10">
                  <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-primary/30 bg-primary/5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-primary text-sm">Teknisi Menuju Lokasi</h4>
                  </div>
                  <div className="text-xs text-primary/80">Teknisi: Budi Santoso<br/>Estimasi tiba: 14:00 WIB</div>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-card bg-muted shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow md:absolute md:left-1/2 z-10">
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-transparent opacity-50">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-foreground text-sm">Selesai</h4>
                  </div>
                  <div className="text-xs text-muted-foreground">Menunggu perbaikan</div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
