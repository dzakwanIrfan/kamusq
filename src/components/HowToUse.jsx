import { HiPencil, HiSelector, HiDocumentSearch } from 'react-icons/hi';

const HowToUse = () => {
  const steps = [
    {
      id: 1,
      icon: <HiPencil className="h-10 w-10 text-white" />,
      title: "Ketik Kata",
      description: "Masukkan kata yang ingin Anda cari di kotak pencarian"
    },
    {
      id: 2,
      icon: <HiSelector className="h-10 w-10 text-white" />,
      title: "Pilih Jenis Kamus",
      description: "Tentukan apakah Anda ingin mencari di KBBI, Indonesia-Inggris, atau Inggris-Indonesia"
    },
    {
      id: 3,
      icon: <HiDocumentSearch className="h-10 w-10 text-white" />,
      title: "Lihat Hasil",
      description: "Dapatkan definisi lengkap beserta contoh penggunaan kata"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">Cara Menggunakan KamusQ</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Cukup tiga langkah sederhana untuk mendapatkan definisi kata yang Anda cari
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 justify-center">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className="flex-1 flex flex-col items-center text-center max-w-xs mx-auto animate-fade-in"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative mb-8">
                <div className="bg-primary rounded-full p-6 flex items-center justify-center shadow-lg">
                  {step.icon}
                </div>
                <div className="absolute -top-3 -right-3 bg-secondary w-8 h-8 rounded-full flex items-center justify-center font-bold text-dark">
                  {step.id}
                </div>
                
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 left-full w-12 h-0.5 bg-gray-300 -translate-y-1/2" style={{ width: 'calc(100% - 2rem)' }}></div>
                )}
              </div>
              
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="/tutorial" className="btn-secondary inline-flex items-center">
            Lihat Tutorial Lengkap
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowToUse;