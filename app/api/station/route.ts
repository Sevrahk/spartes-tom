import type { NextRequest } from 'next/server';
import data from '@/libs/data/stations.json';
import type { Station } from '@/types';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;

    const line =
        typeof searchParams.get('line') === 'string' &&
        searchParams.get('line') !== ''
            ? parseInt(searchParams.get('line') as string, 10)
            : null;

    const stations: Station[] = line
        ? data.filter((station) => station.lines.includes(line))
        : data;

    return Response.json(stations, { status: 200 });
}
