import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Wifi, RefreshCw, Lock, AlertTriangle } from 'lucide-react';

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      icon: <RefreshCw className="h-6 w-6 text-blue-500" />,
      question: "Tata Cara Reset / Restart Modem WiFi",
      answer: (
        <div className="space-y-4 text-muted-foreground">
          <p>Jika internet Anda melambat atau terputus, langkah pertama yang paling efektif adalah melakukan restart (reboot) pada modem Anda:</p>
          <ol className="list-decimal pl-5 space-y-2 text-sm">
            <li>Cari tombol Power di bagian belakang modem, lalu tekan untuk mematikannya (atau cabut kabel adaptor dari stopkontak).</li>
            <li>Tunggu selama <strong>1 hingga 2 menit</strong>. Langkah ini penting agar sisa arus listrik pada modem benar-benar kosong.</li>
            <li>Nyalakan kembali modem dengan menekan tombol Power (atau colokkan kembali adaptor).</li>
            <li>Tunggu 3-5 menit hingga lampu indikator PON/Internet berwarna hijau stabil.</li>
            <li>Coba hubungkan kembali perangkat Anda ke WiFi.</li>
          </ol>
          <div className="bg-yellow-500/10 p-3 rounded-xl border border-yellow-500/20 flex gap-3 items-start mt-4">
            <AlertTriangle className="h-5 w-5 text-yellow-600 shrink-0 mt-0.5" />
            <p className="text-sm text-yellow-700 dark:text-yellow-500"><strong>Catatan Penting:</strong> Hindari menekan tombol "Reset" (lubang kecil) dengan jarum, karena itu akan menghapus seluruh konfigurasi sistem modem Anda yang mengharuskan teknisi datang ke lokasi.</p>
          </div>
        </div>
      )
    },
    {
      icon: <Lock className="h-6 w-6 text-green-500" />,
      question: "Cara Mengganti Kata Sandi (Password) WiFi",
      answer: (
        <div className="space-y-4 text-muted-foreground">
          <p>Untuk menjaga keamanan jaringan, disarankan untuk mengganti password WiFi Anda secara berkala. Berikut caranya (Umum untuk router ZTE/Huawei):</p>
          <ol className="list-decimal pl-5 space-y-2 text-sm">
            <li>Pastikan HP/Laptop Anda <strong>sudah terhubung</strong> ke jaringan WiFi rumah Anda.</li>
            <li>Buka browser (Chrome/Safari) dan ketik IP Address modem Anda: <strong>192.168.1.1</strong> atau <strong>192.168.100.1</strong>.</li>
            <li>Masukkan Username dan Password admin modem (Biasanya tertulis di stiker belakang modem, contoh: <em>user/user</em> atau <em>admin/admin</em>).</li>
            <li>Masuk ke menu <strong>Network</strong> &gt; <strong>WLAN</strong> &gt; <strong>Security</strong>.</li>
            <li>Cari kolom <strong>WPA Passphrase</strong> atau <strong>Pre-Shared Key</strong>. Hapus titik-titik yang ada dan ketikkan password WiFi baru Anda (Minimal 8 karakter).</li>
            <li>Klik tombol <strong>Submit</strong> atau <strong>Apply</strong> untuk menyimpan.</li>
            <li>Modem akan terputus sesaat. Lupakan (Forget) jaringan WiFi lama di HP Anda, lalu sambungkan kembali menggunakan password baru.</li>
          </ol>
        </div>
      )
    },
    {
      icon: <Wifi className="h-6 w-6 text-purple-500" />,
      question: "Solusi Jika Lampu LOS Berkedip Merah",
      answer: (
        <div className="space-y-2 text-muted-foreground">
          <p>Lampu indikator LOS (Loss of Signal) yang berwarna merah dan berkedip menandakan kabel fiber optik yang masuk ke rumah Anda terputus atau bermasalah.</p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>Periksa kabel kuning tipis (patchcord) di belakang modem, pastikan tidak tertekuk tajam atau terjepit.</li>
            <li>Pastikan konektor hijau menancap erat pada port PON di modem.</li>
            <li>Jika kabel di dalam rumah aman, maka kemungkinan besar kabel di tiang luar terputus (tertimpa pohon/layangan).</li>
            <li>Segera buat <strong>Tiket Laporan Gangguan</strong> melalui portal kami agar teknisi segera meluncur ke lokasi.</li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4">
            <HelpCircle className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">Pusat Bantuan & FAQ</h1>
          <p className="text-lg text-muted-foreground">Temukan solusi cepat untuk masalah umum seputar jaringan internet Anda.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-card border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === idx ? 'border-primary shadow-md shadow-primary/10' : 'border-border hover:border-primary/50'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-secondary rounded-xl shrink-0">
                    {faq.icon}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{faq.question}</h3>
                </div>
                <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform duration-300 shrink-0 ${openIndex === idx ? 'rotate-180 text-primary' : ''}`} />
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-border/50 ml-[4.5rem]">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 bg-secondary border border-border p-8 rounded-3xl text-center">
          <h3 className="text-xl font-bold text-foreground mb-2">Masih Mengalami Kendala?</h3>
          <p className="text-muted-foreground mb-6">Tim teknisi kami siap membantu Anda 24/7. Jangan ragu untuk membuat laporan gangguan.</p>
          <a href="/lapor" className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors">
            Buat Laporan Gangguan
          </a>
        </div>

      </div>
    </div>
  );
};

export default Faq;
