import { ChevronLeftStroke, Train3Duotone } from '@lineiconshq/free-icons';
import { Lineicons } from '@lineiconshq/react-lineicons';
import type { Metadata } from 'next';
import Link from 'next/link';
import ToggleBookMark from '@/components/ToggleBookMark';
import LineLogo from '@/components/ui/LineLogo';
import { getStationWithTimes } from '@/libs/station';

export const metadata: Metadata = {
    title: 'Station',
};

export default async function StationDetails({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const { station, nextTimes } = await getStationWithTimes(id);

    function getMinutesDiff(hhmm: string): number {
        const now = new Date();
        const [hour, minute] = hhmm.split(':');
        const targetDate = new Date(now);

        targetDate.setHours(parseInt(hour, 10), parseInt(minute, 10), 0, 0);

        const diff = targetDate.getTime() - now.getTime();

        return Math.round(diff / (1000 * 60));
    }

    return (
        <div className="flex flex-col gap-4 justify-start">
            <Link
                href="/"
                className="flex flex-row gap-2 items-center place-self-start"
            >
                <Lineicons icon={ChevronLeftStroke} />
                Retour
            </Link>
            <h1 className="text-xl font-bold flex flex-row gap-2 items-center">
                {station.lines.map((line, key) => (
                    <LineLogo key={key} lineNumber={line} />
                ))}
                Station : {station.name}
            </h1>
            <ToggleBookMark stationId={`${station.id}`} />
            <ul className="space-y-2">
                {nextTimes.map((nextTime, key) => (
                    <li
                        key={key}
                        className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg flex flex-row items-center justify-start gap-2"
                    >
                        <Lineicons icon={Train3Duotone} />
                        {nextTime.hour}
                        {getMinutesDiff(nextTime.hour) < 2
                            ? " (à l'approche !)"
                            : ''}
                    </li>
                ))}
            </ul>
        </div>
    );
}
