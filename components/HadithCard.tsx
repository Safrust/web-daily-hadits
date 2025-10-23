interface HadithCardProps {
  hadith: {
    id: string;
    arabic: string;
    translation: string;
    narrator: string;
    source: string;
    category?: string;
  };
}

export default function HadithCard({ hadith }: HadithCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-xl p-8 border-t-4 border-green-600">
      {/* Arabic Text */}
      <div className="mb-6 text-right">
        <p className="text-2xl leading-relaxed text-gray-800 font-arabic">
          {hadith.arabic}
        </p>
      </div>

      {/* Translation */}
      <div className="mb-6 border-t pt-6">
        <h3 className="text-lg font-semibold text-green-700 mb-3">
          Terjemahan:
        </h3>
        <p className="text-gray-700 leading-relaxed text-lg">
          {hadith.translation}
        </p>
      </div>

      {/* Metadata */}
      <div className="border-t pt-4 space-y-2">
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-24">Perawi:</span>
          <span className="text-gray-800">{hadith.narrator}</span>
        </div>
        <div className="flex items-start">
          <span className="font-semibold text-gray-600 w-24">Sumber:</span>
          <span className="text-gray-800">{hadith.source}</span>
        </div>
        {hadith.category && (
          <div className="flex items-start">
            <span className="font-semibold text-gray-600 w-24">Kategori:</span>
            <span className="text-gray-800">{hadith.category}</span>
          </div>
        )}
      </div>
    </div>
  );
}
