import { 
  HiSearchCircle, 
  HiLightningBolt, 
  HiDeviceMobile, 
  HiAcademicCap, 
  HiChat, 
  HiArrowNarrowRight 
} from 'react-icons/hi';

const Features = () => {
  const features = [
    {
      id: 1,
      icon: <HiSearchCircle className="h-12 w-12 text-primary" />,
      title: "Ribuan Entri KBBI dan Bilingual",
      description: "Akses lengkap ke semua kata dalam KBBI dan kamus Indonesia-Inggris/Inggris-Indonesia."
    },
    {
      id: 2,
      icon: <HiLightningBolt className="h-12 w-12 text-primary" />,
      title: "Pencarian Super Cepat",
      description: "Dapatkan hasil pencarian dalam hitungan milidetik dengan teknologi modern."
    },
    {
      id: 3,
      icon: <HiDeviceMobile className="h-12 w-12 text-primary" />,
      title: "Akses Mobile-Friendly",
      description: "Gunakan di perangkat apa saja: smartphone, tablet, atau desktop."
    },
    {
      id: 4,
      icon: <HiAcademicCap className="h-12 w-12 text-primary" />,
      title: "Cocok untuk Pendidikan",
      description: "Sumber referensi terpercaya untuk pelajar, mahasiswa, guru, dan dosen."
    },
    {
      id: 5,
      icon: <HiChat className="h-12 w-12 text-primary" />,
      title: "Definisi Mudah Dipahami",
      description: "Penjelasan kata dengan bahasa yang jelas dan contoh penggunaan."
    },
    {
      id: 6,
      icon: <HiArrowNarrowRight className="h-12 w-12 text-primary" />,
      title: "Rute Kata SEO-Friendly",
      description: "URL yang terstruktur untuk memudahkan akses dan pencarian di mesin pencari."
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">Keunggulan KamusQ</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kamus digital terbaik dengan fitur-fitur yang memudahkan pembelajaran bahasa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.id} 
              className="card p-6 md:p-8 flex flex-col items-start animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-5">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;