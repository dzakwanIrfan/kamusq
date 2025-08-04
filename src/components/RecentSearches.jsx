import { HiClock } from 'react-icons/hi';

const RecentSearches = () => {
  const recentSearches = [
    { id: 1, word: "inovasi", type: "kbbi", time: "5 menit yang lalu" },
    { id: 2, word: "accomplish", type: "inggris-indo", time: "10 menit yang lalu" },
    { id: 3, word: "keberlanjutan", type: "indo-inggris", time: "15 menit yang lalu" },
    { id: 4, word: "integrity", type: "inggris-indo", time: "30 menit yang lalu" },
  ];

  return (
    <section className="py-10 bg-white border-t border-gray-100">
      <div className="container-custom">
        <div className="flex items-center mb-6">
          <HiClock className="h-6 w-6 text-primary mr-3" />
          <h2 className="text-xl font-bold">Pencarian Terakhir</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {recentSearches.map((search) => (
            <div key={search.id} className="bg-gray-50 hover:bg-gray-100 transition-all rounded-lg p-4 cursor-pointer">
              <div className="font-medium mb-1">{search.word}</div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">{search.time}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  {search.type === 'kbbi' ? 'KBBI' : 
                   search.type === 'indo-inggris' ? 'ID-EN' : 'EN-ID'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentSearches;