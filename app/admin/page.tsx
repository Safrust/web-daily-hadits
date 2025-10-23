"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Hadith {
  id: string;
  arabic: string;
  translation: string;
  narrator: string;
  source: string;
  category?: string;
  dayOfYear: number;
}

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingHadith, setEditingHadith] = useState<Hadith | null>(null);
  const [error, setError] = useState("");

  // Form state
  const [formData, setFormData] = useState({
    arabic: "",
    translation: "",
    narrator: "",
    source: "",
    category: "",
    dayOfYear: "",
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && session?.user?.role !== "admin") {
      router.push("/");
    } else if (status === "authenticated") {
      fetchHadiths();
    }
  }, [status, session, router]);

  const fetchHadiths = async () => {
    try {
      const response = await fetch("/api/hadith");
      const data = await response.json();
      setHadiths(data);
    } catch (error) {
      setError("Gagal mengambil data hadits");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const url = editingHadith ? "/api/hadith" : "/api/hadith";
      const method = editingHadith ? "PUT" : "POST";
      const body = editingHadith
        ? { ...formData, id: editingHadith.id }
        : formData;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Terjadi kesalahan");
      } else {
        setFormData({
          arabic: "",
          translation: "",
          narrator: "",
          source: "",
          category: "",
          dayOfYear: "",
        });
        setShowForm(false);
        setEditingHadith(null);
        fetchHadiths();
      }
    } catch (error) {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    }
  };

  const handleEdit = (hadith: Hadith) => {
    setEditingHadith(hadith);
    setFormData({
      arabic: hadith.arabic,
      translation: hadith.translation,
      narrator: hadith.narrator,
      source: hadith.source,
      category: hadith.category || "",
      dayOfYear: hadith.dayOfYear.toString(),
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus hadits ini?")) return;

    try {
      const response = await fetch(`/api/hadith?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchHadiths();
      }
    } catch (error) {
      setError("Gagal menghapus hadits");
    }
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (session?.user?.role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-green-700">
              Admin Dashboard
            </h1>
            <button
              onClick={() => {
                setShowForm(!showForm);
                setEditingHadith(null);
                setFormData({
                  arabic: "",
                  translation: "",
                  narrator: "",
                  source: "",
                  category: "",
                  dayOfYear: "",
                });
              }}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              {showForm ? "Tutup Form" : "Tambah Hadits"}
            </button>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="mb-8 space-y-4 border-b pb-8"
            >
              <h2 className="text-xl font-semibold">
                {editingHadith ? "Edit Hadits" : "Tambah Hadits Baru"}
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hari ke- (1-366)
                </label>
                <input
                  type="number"
                  min="1"
                  max="366"
                  value={formData.dayOfYear}
                  onChange={(e) =>
                    setFormData({ ...formData, dayOfYear: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teks Arab
                </label>
                <textarea
                  value={formData.arabic}
                  onChange={(e) =>
                    setFormData({ ...formData, arabic: e.target.value })
                  }
                  required
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-right"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Terjemahan
                </label>
                <textarea
                  value={formData.translation}
                  onChange={(e) =>
                    setFormData({ ...formData, translation: e.target.value })
                  }
                  required
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Perawi
                </label>
                <input
                  type="text"
                  value={formData.narrator}
                  onChange={(e) =>
                    setFormData({ ...formData, narrator: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sumber
                </label>
                <input
                  type="text"
                  value={formData.source}
                  onChange={(e) =>
                    setFormData({ ...formData, source: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kategori (Opsional)
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
              >
                {editingHadith ? "Update Hadits" : "Simpan Hadits"}
              </button>
            </form>
          )}

          <div>
            <h2 className="text-xl font-semibold mb-4">
              Daftar Hadits ({hadiths.length})
            </h2>

            {hadiths.length === 0 ? (
              <p className="text-gray-600">
                Belum ada hadits. Tambahkan hadits pertama!
              </p>
            ) : (
              <div className="space-y-4">
                {hadiths.map((hadith) => (
                  <div
                    key={hadith.id}
                    className="border rounded-lg p-4 hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                          Hari ke-{hadith.dayOfYear}
                        </span>
                        {hadith.category && (
                          <span className="ml-2 bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                            {hadith.category}
                          </span>
                        )}
                      </div>
                      <div className="space-x-2">
                        <button
                          onClick={() => handleEdit(hadith)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(hadith.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm line-clamp-2">
                      {hadith.translation}
                    </p>
                    <p className="text-gray-500 text-xs mt-2">
                      Perawi: {hadith.narrator} | Sumber: {hadith.source}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
