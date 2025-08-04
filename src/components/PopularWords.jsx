import { useState, useEffect } from 'react';
import { HiTrendingUp, HiTranslate, HiBookOpen } from 'react-icons/hi';

const PopularWords = () => {
  const popularWords = [
    { id: 1, word: "ekspor", type: "kbbi", icon: <HiBookOpen /> },
    { id: 2, word: "definisi", type: "kbbi", icon: <HiBookOpen /> },
    { id: 3, word: "ganglion", type: "indo-inggris", icon: <HiTranslate /> },
    { id: 4, word: "investasi", type: "kbbi", icon: <HiBookOpen /> },
    { id: 5, word: "akurasi", type: "inggris-indo", icon: <HiTranslate /> },
    { id: 6, word: "authenticity", type: "inggris-indo", icon: <HiTranslate /> }
  ];

  const [visibleWords, setVisibleWords] = useState([]);

  useEffect(() => {
    // Animate words appearance
    const timer = setTimeout(() => {
      setVisibleWords(popularWords);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const getBadgeColor = (type) => {
    switch (type) {
      case 'kbbi':
        return 'bg-blue-100 text-blue-800';
      case 'indo-inggris':
        return 'bg-green-100 text-green-800';
      case 'inggris-indo':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container-custom">
        <div className="flex items-center mb-8">
          <HiTrendingUp className="h-7 w-7 text-primary mr-3" />
          <h2 className="text-2xl md:text-3xl font-bold">Kata Populer Hari Ini</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {visibleWords.map((word, index) => (
            <div
              key={word.id}
              className="card flex items-center justify-between p-4 cursor-pointer hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center">
                <span className="text-primary mr-3">{word.icon}</span>
                <span className="font-medium">{word.word}</span>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ml-2 ${getBadgeColor(word.type)}`}>
                {word.type === 'kbbi' ? 'KBBI' : 
                 word.type === 'indo-inggris' ? 'ID-EN' : 'EN-ID'}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button className="inline-flex items-center text-primary hover:text-blue-700 font-medium">
            Lihat semua kata A-Z
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularWords;