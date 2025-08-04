import { HiGlobe, HiMail, HiHeart } from 'react-icons/hi';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <a href="/" className="text-2xl font-bold text-white inline-flex items-center">
              KamusQ<span className="text-secondary">.</span>
            </a>
            <p className="mt-4 text-gray-300 max-w-md">
              Kamus digital terlengkap dengan fitur pencarian cepat untuk kebutuhan pendidikan dan pembelajaran bahasa.
            </p>
            <div className="mt-6 flex items-center">
              <HiGlobe className="mr-2 text-gray-300" />
              <span className="text-gray-300">Bahasa Indonesia & Inggris</span>
            </div>
            <div className="mt-2 flex items-center">
              <HiMail className="mr-2 text-gray-300" />
              <a href="mailto:info@kamusq.com" className="text-gray-300 hover:text-white">info@kamusq.com</a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Navigasi Cepat</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Beranda</a></li>
              <li><a href="/kbbi" className="text-gray-300 hover:text-white transition-colors">Kamus KBBI</a></li>
              <li><a href="/indo-inggris" className="text-gray-300 hover:text-white transition-colors">Indonesia ke Inggris</a></li>
              <li><a href="/inggris-indo" className="text-gray-300 hover:text-white transition-colors">Inggris ke Indonesia</a></li>
              <li><a href="/tentang" className="text-gray-300 hover:text-white transition-colors">Tentang</a></li>
              <li><a href="/kontak" className="text-gray-300 hover:text-white transition-colors">Kontak</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Kebijakan</h3>
            <ul className="space-y-2">
              <li><a href="/kebijakan-privasi" className="text-gray-300 hover:text-white transition-colors">Kebijakan Privasi</a></li>
              <li><a href="/syarat-ketentuan" className="text-gray-300 hover:text-white transition-colors">Syarat & Ketentuan</a></li>
              <li><a href="/disclaimer" className="text-gray-300 hover:text-white transition-colors">Disclaimer</a></li>
              <li><a href="/faq" className="text-gray-300 hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400">© 2025 KamusQ. Hak Cipta Dilindungi.</p>
          <p className="text-gray-400 mt-2 md:mt-0 flex items-center">
            Dibuat dengan <HiHeart className="text-red-500 mx-1" /> di Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;