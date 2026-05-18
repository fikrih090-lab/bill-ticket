import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Clock, ChevronRight, Activity, Server, Smartphone, Globe, Wifi } from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: <Clock className="h-6 w-6 text-blue-500" />,
      title: "Layanan 24 Jam",
      description: "Tim teknisi kami siap merespon dan memperbaiki gangguan jaringan Anda kapanpun, siang maupun malam."
    },
    {
      icon: <Activity className="h-6 w-6 text-green-500" />,
      title: "Real-time Tracking",
      description: "Pantau progress perbaikan tiket gangguan Anda secara langsung melalui dashboard interaktif."
    },
    {
      icon: <Zap className="h-6 w-6 text-yellow-500" />,
      title: "Respon Cepat",
      description: "SLA (Service Level Agreement) penanganan gangguan maksimal 3 jam sejak dilaporkan."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-purple-500" />,
      title: "Teknisi Tersertifikasi",
      description: "Ditangani langsung oleh teknisi berpengalaman dan bersertifikat di bidang jaringan."
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 -z-10 bg-background">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-sm font-medium">Sistem Helpdesk Aktif</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                Layanan Helpdesk Gangguan Internet <span className="text-gradient">24 Jam</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Solusi cepat untuk setiap kendala internet Anda. Laporkan gangguan, pantau status perbaikan, dan kembalikan koneksi Anda dalam hitungan jam.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/lapor" className="group flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1">
                  Lapor Gangguan
                  <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/dashboard" className="flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-secondary/80 transition-all border border-border">
                  <Activity className="h-5 w-5" />
                  Cek Status Jaringan
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-full aspect-square">
                {/* Center Node */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-card rounded-3xl glass-card flex items-center justify-center z-20 border-2 border-primary/30">
                  <Globe className="h-16 w-16 text-primary animate-pulse" />
                </div>
                
                {/* Orbit Elements */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-10 border border-primary/20 rounded-full border-dashed"
                >
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-card rounded-2xl glass-card flex items-center justify-center">
                    <Server className="h-6 w-6 text-purple-500" />
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-card rounded-2xl glass-card flex items-center justify-center">
                    <Smartphone className="h-6 w-6 text-cyan-500" />
                  </div>
                </motion.div>
                
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border border-muted rounded-full"
                >
                   <div className="absolute top-1/2 -left-6 transform -translate-y-1/2 w-12 h-12 bg-card rounded-2xl glass-card flex items-center justify-center">
                    <Wifi className="h-6 w-6 text-green-500" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Mengapa Memilih Layanan Kami?</h2>
            <p className="text-muted-foreground text-lg">Infrastruktur modern dipadukan dengan pelayanan support terbaik untuk pengalaman berinternet tanpa batas.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
