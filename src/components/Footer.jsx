import React from 'react';
import { Wifi, MapPin, Phone, Mail, MessageCircle, Globe, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 text-primary">
              <Wifi className="h-6 w-6" />
              <span className="font-bold text-xl text-foreground">Helpdesk Gayuh Portal</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Solusi terpadu layanan aduan gangguan internet 24 jam untuk ISP, RT/RW Net, dan pengguna rumah. Kami siap mengembalikan koneksi Anda.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Layanan</h3>
            <ul className="space-y-3">
              <li><a href="/lapor" className="text-muted-foreground hover:text-primary transition-colors">Lapor Gangguan</a></li>
              <li><a href="/admin" className="text-muted-foreground hover:text-primary transition-colors">Cek Status Tiket (Admin)</a></li>
              <li><a href="/admin" className="text-muted-foreground hover:text-primary transition-colors">Jadwal Teknisi (Admin)</a></li>
              <li><a href="/faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ & Bantuan</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Hubungi Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <span>Jl.Halim Perdana Kusuma No.88, RT.001/RW.006<br />Jurumudi, Kec. Benda, Kota Tangerang, Banten 15124</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <span>0851-5692-3124 (24 Jam)</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 shrink-0 text-primary" />
                <span>support@gayuh.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Helpdesk Gayuh Portal. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Kebijakan Privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
