import data from '@/libs/data/stations.json';
import type { Station, TimeStatus } from '../types';

export async function getStationWithTimes(id: string): Promise<{
    station: Station;
    nextTimes: TimeStatus[];
}> {
    const station: Station | undefined = data.find(
        (station) => station.id.toString() === id,
    );

    if (!station) {
        throw new Error('Station not found');
    }

    const nextTimes: TimeStatus[] = [];
    for (let i = 0; i < 5; i++) {
        const randomMinutes = Math.floor(Math.random() * 3 + 1) + i * 2;
        const now = new Date();
        now.setMinutes(now.getMinutes() + randomMinutes);

        nextTimes.push({
            hour: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
        });
    }

    return { station, nextTimes };
}
