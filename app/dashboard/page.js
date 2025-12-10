"use client";

import { useState, useEffect } from 'react';

export default function DashboardPage() {
    const [dataPenduduk, setDataPenduduk] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(true);

    // Function ambil data (Sama seperti sebelumnya)
    async function ambilData(search = "") {
        setLoading(true);
        try {
            const url = search
                ? `/api/laju-penduduk?provinsi=${search}`
                : `/api/laju-penduduk`;

            const response = await fetch(url);
            const result = await response.json();

            if (result.data) {
                setDataPenduduk(result.data);
            }
        } catch (error) {
            console.error("Gagal ambil data:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        ambilData();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        ambilData(keyword);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-[95%] mx-auto"> {/* Lebar container ditambah biar muat */}

                {/* Header */}
                <div className="bg-white p-6 rounded-xl shadow-sm mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">📊 Data Laju Pertumbuhan Penduduk</h1>
                        <p className="text-gray-500 text-sm">Periode Lengkap (1971 - 2024)</p>
                    </div>

                    <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto">
                        <input
                            type="text"
                            placeholder="Cari provinsi..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                            Cari
                        </button>
                    </form>
                </div>

                {/* Tabel Data Lengkap */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                    {loading ? (
                        <div className="p-10 text-center text-gray-500 animate-pulse">
                            Sedang memuat data...
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wider">
                                    <tr>
                                        <th className="p-3 border-b font-bold sticky left-0 bg-gray-100 z-10">Provinsi</th>
                                        {/* Kolom Tahun Lama */}
                                        <th className="p-3 border-b font-semibold">1971-1980</th>
                                        <th className="p-3 border-b font-semibold">1980-1990</th>
                                        <th className="p-3 border-b font-semibold">1990-2000</th>
                                        <th className="p-3 border-b font-semibold">2000-2010</th>
                                        {/* Kolom Tahun Baru */}
                                        <th className="p-3 border-b font-semibold text-blue-600">2010-2020</th>
                                        <th className="p-3 border-b font-semibold">2020-2022</th>
                                        <th className="p-3 border-b font-semibold text-green-600">2020-2024</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {dataPenduduk.length > 0 ? (
                                        dataPenduduk.map((item, index) => (
                                            <tr key={index} className="hover:bg-blue-50 transition duration-150 text-gray-700">
                                                {/* Nama Provinsi Sticky agar tetap terlihat saat scroll ke kanan */}
                                                <td className="p-3 font-bold text-gray-900 sticky left-0 bg-white hover:bg-blue-50 z-10 border-r">
                                                    {item.Provinsi}
                                                </td>

                                                {/* Data Tahun Lama (Cek null/undefined jika ada data kosong) */}
                                                <td className="p-3">{item.a1971_1980 ? item.a1971_1980 + '%' : '-'}</td>
                                                <td className="p-3">{item.a1980_1990 ? item.a1980_1990 + '%' : '-'}</td>
                                                <td className="p-3">{item.a1990_2000 ? item.a1990_2000 + '%' : '-'}</td>
                                                <td className="p-3">{item.a2000_2010 ? item.a2000_2010 + '%' : '-'}</td>

                                                {/* Data Tahun Baru */}
                                                <td className="p-3 font-medium text-blue-600 bg-blue-50/30">
                                                    {item.a2010_2020}%
                                                </td>
                                                <td className="p-3">{item.a2020_2022}%</td>
                                                <td className="p-3 font-bold text-green-600 bg-green-50/30">
                                                    {item.a2020_2024}%
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="p-8 text-center text-gray-500 italic">
                                                Tidak ada data yang ditemukan.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="mt-4 text-xs text-gray-400 text-center">
                    *Tanda (-) berarti data tidak tersedia untuk periode tersebut.
                </div>

            </div>
        </div>
    );
}