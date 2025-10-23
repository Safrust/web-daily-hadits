import Link from "next/link";
import HadithCard from "@/components/HadithCard";

export default async function Home() {
  // Fetch today's hadith
  const response = await fetch(`${process.env.NEXTAUTH_URL}/api/hadith/daily`, {
    cache: 'no-store'
  });
  
  const hadith = await response.json();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-green-700 mb-4">
            🕌 Daily Hadith
          </h1>
          <p className="text-xl text-gray-600">
            Hadits Harian untuk Inspirasi Setiap Hari
          </p>
        </div>

        {/* Daily Hadith Card */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
            Hadits Hari Ini
          </h2>
          {hadith.error ? (
            <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded">
              <p className="text-yellow-700">{hadith.error}</p>
              <p className="text-sm text-yellow-600 mt-2">
                Silakan login sebagai admin untuk menambahkan hadits.
              </p>
            </div>
          ) : (
            <HadithCard hadith={hadith} />
          )}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 space-y-4">
          <p className="text-gray-600">
            Ingin mengakses fitur lengkap?
          </p>
          <div className="space-x-4">
            <Link
              href="/login"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="inline-block bg-white text-green-600 border-2 border-green-600 px-8 py-3 rounded-lg hover:bg-green-50 transition"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
