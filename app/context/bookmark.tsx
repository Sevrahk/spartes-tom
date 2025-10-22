'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { Bookmark } from '@/types';
import { useAuth } from './auth';

type BookmarkContextType = {
    bookmarks: Bookmark[];
    addBookmark: (stationId: string) => Promise<void>;
    removeBookmark: (id: string) => Promise<void>;
    getBookmark: (stationId: string) => Bookmark | undefined;
};

const BookmarkContext = createContext<BookmarkContextType>({
    bookmarks: [],
    addBookmark: async () => {},
    removeBookmark: async () => {},
    getBookmark: () => undefined,
});

export const BookmarkProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const { currentUser } = useAuth();
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

    useEffect(() => {
        if (!currentUser) {
            return;
        }

        const fetchBookmarks = async () => {
            const response = await fetch(
                `/api/bookmark?user_id=${currentUser.uid}`,
            );
            const data = await response.json();
            setBookmarks(data.bookmarks);
        };

        fetchBookmarks();
    }, [currentUser]);

    const addBookmark = async (stationId: string) => {
        if (!currentUser) {
            return;
        }

        const response = await fetch('/api/bookmark', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                user_id: currentUser.uid,
                station_id: stationId,
            }),
        });

        const { bookmark }: { bookmark: Bookmark } = await response.json();

        setBookmarks((bookmarks) => [...bookmarks, bookmark]);
    };

    const removeBookmark = async (id: string) => {
        const response = await fetch('/api/bookmark', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                bookmark_id: id,
            }),
        });

        await response.json();

        setBookmarks((bookmarks) => bookmarks.filter((b) => b.id !== id));
    };

    // const getBookmark = (stationId: string) =>
    //     bookmarks.some((b) => b.station_id === stationId);

    const getBookmark = (stationId: string) =>
        bookmarks.find((bookmark) => {
            return (
                // (bookmark.user_id === currentUser?.uid || '') &&
                bookmark.station_id === stationId
            );
        });

    return (
        <BookmarkContext.Provider
            value={{
                bookmarks,
                addBookmark,
                removeBookmark,
                getBookmark,
            }}
        >
            {children}
        </BookmarkContext.Provider>
    );
};

export const useBookmarks = () => {
    return useContext(BookmarkContext);
};
