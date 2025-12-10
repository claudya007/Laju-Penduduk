"use client";
import dynamic from 'next/dynamic';

// Load SwaggerUI secara dynamic agar tidak error di server
const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

export default function ApiDocPage() {
    // Config manual dokumentasi API kamu
    const spec = {
        openapi: "3.0.0",
        info: {
            title: "Dokumentasi API Laju Penduduk",
            version: "1.0.0",
            description: "API untuk mengambil data pertumbuhan penduduk Indonesia dari Supabase"
        },
        servers: [
            { url: "http://localhost:3000", description: "Local Server" }
        ],
        paths: {
            "/api/laju-penduduk": {
                "get": {
                    "summary": "Ambil Data Penduduk",
                    "description": "Mengambil semua data atau filter by provinsi",
                    "parameters": [
                        {
                            "name": "provinsi",
                            "in": "query",
                            "schema": { "type": "string" },
                            "description": "Kata kunci nama provinsi (Opsional)"
                        }
                    ],
                    "responses": {
                        "200": { "description": "Berhasil mengambil data" }
                    }
                }
            }
        }
    };

    return (
        <div className="p-10 bg-white min-h-screen">
            <SwaggerUI spec={spec} />
        </div>
    );
}