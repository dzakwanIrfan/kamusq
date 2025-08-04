const RoutePreview = () => {
  const alphabets = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
  
  return (
    <section className="py-10 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold">Jelajahi Kata Berdasarkan Abjad</h2>
          <p className="text-gray-600 mt-2">Klik huruf untuk melihat semua kata yang dimulai dengan huruf tersebut</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {alphabets.map((letter) => (
            <a 
              key={letter} 
              href={`/kbbi/${letter.toLowerCase()}`}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:bg-primary hover:text-white transition-colors"
            >
              {letter}
            </a>
          ))}
        </div>
        
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/kbbi" className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
            Jelajahi KBBI
          </a>
          <a href="/indo-inggris" className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
            Jelajahi Indo-Inggris
          </a>
          <a href="/inggris-indo" className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
            Jelajahi Inggris-Indo
          </a>
        </div>
      </div>
    </section>
  );
};

export default RoutePreview;