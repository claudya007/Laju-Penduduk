import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET(request) {
    // Ambil parameter pencarian dari URL (contoh: ?provinsi=Jawa)
    const { searchParams } = new URL(request.url);
    const searchProvinsi = searchParams.get('provinsi');

    let query = supabase
        .from('laju_pertumbuhan_penduduk') // Pastikan nama tabel benar
        .select('*');

    // Logic filter pencarian
    if (searchProvinsi) {
        query = query.ilike('Provinsi', `%${searchProvinsi}%`);
    }

    const { data, error } = await query;

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
        message: "Success",
        data: data
    }, { status: 200 });
}