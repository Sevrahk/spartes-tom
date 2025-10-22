'use client';

import { useState } from 'react';
import { useAuth } from '@/app/context/auth';
import { useBookmarks } from '@/app/context/bookmark';
import Button from '@/components/ui/Button';
import type { Bookmark } from '@/types';

interface Props {
    stationId: string;
}

export default function ToggleBookMark({ stationId }: Props) {
    const { currentUser } = useAuth();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { addBookmark, removeBookmark, getBookmark } = useBookmarks();

    const currentBookmark: Bookmark | undefined = getBookmark(stationId);

    const add = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        setIsLoading(true);
        addBookmark(stationId);
        setIsLoading(false);
    };

    const remove = async (e: React.MouseEvent, bookmark: Bookmark) => {
        e.preventDefault();
        e.stopPropagation();

        setIsLoading(true);
        removeBookmark(bookmark.id);
        setIsLoading(false);
    };

    if (!currentUser) {
        return;
    }

    if (currentBookmark) {
        return (
            <Button
                type="button"
                title="Retirer des favoris"
                onClick={(e: React.MouseEvent) => remove(e, currentBookmark)}
                loading={isLoading}
                size="xs"
            />
        );
    }

    return (
        <Button
            type="button"
            title="Ajouter aux favoris"
            onClick={add}
            loading={isLoading}
            size="xs"
        />
    );
}
