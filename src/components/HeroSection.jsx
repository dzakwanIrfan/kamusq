import { useState } from 'react';
import { HiSearch } from 'react-icons/hi';

const HeroSection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dictionaryType, setDictionaryType] = useState('kbbi');

  const handleSearch = (e) => {
    e.preventDefault();
    // Simulasi pencarian - pada implementasi nyata akan menavigasi ke halaman hasil
    console.log(`Searching for "${searchTerm}" in ${dictionaryType} dictionary`);
    alert(`Pencarian untuk "${searchTerm}" di kamus ${dictionaryType} akan dilakukan di implementasi nyata.`);
  };

  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 md:py-24">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 text-dark animate-fade-in">
            Cari Arti Kata dengan Mudah, Cepat, dan Akurat!
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 animate-fade-in" style={{ animationDelay: '100ms' }}>
            Kamus digital untuk semua: pelajar, guru, penulis, dan siapa saja.
          </p>

          <form 
            onSubmit={handleSearch} 
            className="bg-white p-3 md:p-4 rounded-2xl shadow-xl flex flex-col md:flex-row items-center gap-3 md:gap-4 animate-fade-in"
            style={{ animationDelay: '200ms' }}
          >
            <div className="relative flex-grow w-full">
              <input
                type="text"
                placeholder="Cari kata..."
                className="w-full pl-5 pr-12 py-4 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                required
              />
              <HiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            </div>

            <select
              value={dictionaryType}
              onChange={(e) => setDictionaryType(e.target.value)}
              className="w-full md:w-auto py-4 px-5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none bg-white text-gray-700"
            >
              <option value="kbbi">KBBI</option>
              <option value="indo-inggris">Indonesia → Inggris</option>
              <option value="inggris-indo">Inggris → Indonesia</option>
            </select>

            <button
              type="submit"
              className="btn-primary w-full md:w-auto whitespace-nowrap"
            >
              Cari Sekarang
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;