'use client';

import Link from 'next/link';
import { type ChangeEvent, useEffect, useState } from 'react';
import ReactPaginate from 'react-paginate';
import ToggleBookMark from '@/components/ToggleBookMark';
import LineLogo from '@/components/ui/LineLogo';
import type { Station } from '@/types';
import { useBookmarks } from '../context/bookmark';

export default function Home() {
    const [selectedLine, setSelectedLine] = useState<number>(0);
    const [showBookmarks, setShowBookmarks] = useState<boolean>(false);
    const { bookmarks } = useBookmarks();
    const [stations, setStations] = useState<Station[]>([]);
    const [currentPage, setCurrentPage] = useState(0);
    const stationsPerPage = 10;

    const lines = Array.from({ length: 14 }, (_, i) => i + 1);

    const selectLine = (event: ChangeEvent<HTMLSelectElement>) => {
        setSelectedLine(Number(event.target.value));
        setCurrentPage(0);
    };

    useEffect(() => {
        const param = selectedLine !== 0 ? `?line=${selectedLine}` : '';

        fetch(`/api/station${param}`)
            .then((res) => res.json())
            .then((data) => setStations(data));
    }, [selectedLine]);

    const handlePageChange = ({ selected }: { selected: number }) => {
        setCurrentPage(selected);
    };

    const onChangeShowBookmarks = (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        setShowBookmarks(event.target.checked);
    };

    const visibleStations = showBookmarks
        ? stations.filter((station) =>
              bookmarks.some(
                  (bookmark) => bookmark.station_id === station.id.toString(),
              ),
          )
        : stations;

    const offset = currentPage * stationsPerPage;
    const currentStations = visibleStations.slice(
        offset,
        offset + stationsPerPage,
    );
    const pageCount = Math.ceil(visibleStations.length / stationsPerPage);

    return (
        <div className="flex flex-col gap-4">
            <h1>Lignes de métro</h1>
            <div className="flex gap-4">
                <label>
                    Filtrer :{''}
                    <select
                        name="lines"
                        onChange={selectLine}
                        value={selectedLine}
                        className="mx-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value={0}>Tout</option>
                        {lines.map((line) => (
                            <option key={line} value={line}>
                                Ligne {line}
                            </option>
                        ))}
                    </select>
                </label>
                <label className="flex gap-1">
                    Voir mes favoris :{''}
                    <input type="checkbox" onChange={onChangeShowBookmarks} />
                </label>
            </div>
            <ul className="space-y-2">
                {currentStations.map((station) => (
                    <li key={station.id}>
                        <Link
                            href={`/station/${station.id}`}
                            className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg flex flex-col gap-2"
                        >
                            <div className="flex flex-row gap-2 items-center">
                                {station.lines.map((line, key) => (
                                    <LineLogo key={key} lineNumber={line} />
                                ))}
                                <strong>{station.name}</strong>
                                <div className="ml-auto">
                                    <ToggleBookMark
                                        stationId={`${station.id}`}
                                    />
                                </div>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
            <ReactPaginate
                forcePage={currentPage}
                previousLabel="<"
                nextLabel=">"
                breakLabel="..."
                pageCount={pageCount}
                marginPagesDisplayed={1}
                pageRangeDisplayed={3}
                onPageChange={handlePageChange}
                containerClassName="pagination flex gap-2 m-auto"
                activeClassName="font-bold"
                pageLinkClassName="w-8 h-8 flex items-center justify-center rounded-full cursor-pointer bg-gray-200 hover:bg-gray-300"
                previousLinkClassName="w-8 h-8 flex items-center justify-center rounded-full cursor-pointer bg-gray-200 hover:bg-gray-300"
                nextLinkClassName="w-8 h-8 flex items-center justify-center rounded-full cursor-pointer bg-gray-200 hover:bg-gray-300"
            />
        </div>
    );
}
