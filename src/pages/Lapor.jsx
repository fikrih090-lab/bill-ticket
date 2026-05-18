import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, AlertCircle, CheckCircle2, MapPin } from 'lucide-react';

const Lapor = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  const [location, setLocation] = useState('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert('Browser Anda tidak mendukung fitur lokasi otomatis.');
      return;
    }

    setIsLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(`${position.coords.latitude}, ${position.coords.longitude}`);
        setIsLoadingLocation(false);
      },
      (error) => {
        alert('Gagal mendapatkan lokasi. Pastikan izin lokasi (GPS) diaktifkan pada browser Anda.');
        setIsLoadingLocation(false);
      }
    );
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (e) => {
    e.preventDefault(); // Prevent form submission if clicked inside
    setPhoto(null);
    setPhotoPreview(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location) {
      alert('Harap dapatkan koordinat lokasi Anda terlebih dahulu dengan mengklik tombol "Ambil Lokasi".');
      return;
    }
    // Di sini nantinya data form (nama, alamat, lokasi, foto, dll) dikirim ke backend/admin
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-card p-8 rounded-3xl border border-border shadow-xl text-center"
        >
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Laporan Diterima!</h2>
          <p className="text-muted-foreground mb-6">
            Nomor Tiket Anda: <span className="font-bold text-primary">#TKT-{Math.floor(Math.random() * 10000)}</span><br/>
            Tim teknisi kami akan segera memproses laporan Anda. Status perbaikan dapat dipantau melalui dashboard.
          </p>
          <button 
            onClick={() => window.location.href = '/dashboard'}
            className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors"
          >
            Lihat Status Tiket
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Form Lapor Gangguan</h1>
          <p className="text-muted-foreground">Silakan lengkapi data di bawah ini agar teknisi kami dapat segera menangani kendala Anda.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-3xl shadow-lg overflow-hidden"
        >
          <div className="bg-primary/5 p-4 border-b border-border flex items-start gap-3">
            <AlertCircle className="h-6 w-6 text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Perhatian:</strong> Pastikan Anda telah mencoba merestart router/modem Anda sebelum membuat laporan. Banyak kendala selesai hanya dengan restart perangkat.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Nama Lengkap</label>
                <input required type="text" className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Masukkan nama" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">ID Pelanggan (Opsional)</label>
                <input type="text" className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Contoh: 123456789" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Nomor WhatsApp</label>
              <input required type="tel" className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="08xx xxxx xxxx" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Alamat Lengkap</label>
              <textarea required rows="3" className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" placeholder="Masukkan alamat lengkap rumah/lokasi internet"></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Jenis Gangguan</label>
              <select required className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none">
                <option value="">Pilih jenis gangguan</option>
                <option value="lambat">Internet Lambat</option>
                <option value="mati">Tidak Ada Koneksi / Mati Total</option>
                <option value="router">Router Bermasalah (Lampu Merah/Mati)</option>
                <option value="putus">Koneksi Putus-Putus</option>
                <option value="kabel">Gangguan Fisik Kabel (Putus/Tertimpa pohon)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Upload Foto Router / Indikator (Opsional)</label>
              
              {!photoPreview ? (
                <label htmlFor="photo-upload" className="block border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-secondary/50 transition-colors cursor-pointer group">
                  <UploadCloud className="h-10 w-10 text-muted-foreground mx-auto mb-3 group-hover:text-primary transition-colors" />
                  <p className="text-sm text-foreground font-medium mb-1">Klik untuk upload foto</p>
                  <p className="text-xs text-muted-foreground">Maksimal ukuran file 5MB (JPG, PNG)</p>
                  <input 
                    id="photo-upload" 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handlePhotoChange} 
                  />
                </label>
              ) : (
                <div className="relative border border-border rounded-xl p-2 bg-secondary flex items-center justify-between">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <img src={photoPreview} alt="Preview" className="h-12 w-12 object-cover rounded-lg shrink-0" />
                    <div className="truncate pr-4">
                      <p className="text-sm font-medium text-foreground truncate">{photo.name}</p>
                      <p className="text-xs text-muted-foreground">{(photo.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button 
                    onClick={removePhoto} 
                    className="p-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive hover:text-white transition-colors shrink-0"
                    title="Hapus foto"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Koordinat Lokasi</label>
              <div className="flex gap-2">
                <button 
                  type="button" 
                  onClick={getLocation}
                  disabled={isLoadingLocation}
                  className="flex items-center gap-2 bg-secondary border border-border px-4 py-3 rounded-xl text-foreground hover:bg-secondary/80 transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <MapPin className={`h-5 w-5 text-primary ${isLoadingLocation ? 'animate-bounce' : ''}`} />
                  {isLoadingLocation ? 'Mencari...' : 'Ambil Lokasi'}
                </button>
                <input 
                  disabled 
                  type="text" 
                  value={location}
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-foreground font-medium cursor-not-allowed" 
                  placeholder="Koordinat belum didapatkan" 
                />
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <button type="submit" className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40">
                Kirim Laporan Gangguan
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Lapor;
