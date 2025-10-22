import type { NextRequest } from 'next/server';
import {
    addDoc,
    collection,
    db,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    where,
} from '@/libs/firebase';
import type { Bookmark } from '@/types';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const user_id = searchParams.get('user_id');

        if (!user_id) {
            return Response.json({ bookmarks: [] }, { status: 400 });
        }

        const bookmarksCollection = collection(db, 'bookmarks');

        const querySnapshot = await getDocs(
            query(bookmarksCollection, where('user_id', '==', user_id)),
        );

        const bookmarks: Bookmark[] = querySnapshot.docs.map((doc) => {
            const { user_id, station_id } = doc.data();
            return {
                id: doc.id,
                user_id: user_id ?? '',
                station_id: station_id ?? '',
            };
        });

        return Response.json({ bookmarks }, { status: 200 });
    } catch (error) {
        console.error(error);
        return Response.json({ bookmarks: [] }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const { user_id, station_id } = await request.json();
        const bookmarksCollection = collection(db, 'bookmarks');

        const bookmarkRef = await addDoc(bookmarksCollection, {
            user_id,
            station_id,
        });

        const bookmarkSnapshot = await getDoc(bookmarkRef);

        const bookmark = {
            id: bookmarkSnapshot.id,
            ...bookmarkSnapshot.data(),
        };

        return Response.json({ bookmark }, { status: 201 });
    } catch (error) {
        console.error(error);
        return Response.json(null, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { bookmark_id } = await request.json();

        if (!bookmark_id) {
            return Response.json({ bookmarks: [] }, { status: 400 });
        }

        const bookmarkRef = doc(db, 'bookmarks', bookmark_id);
        const bookmarkSnapshot = await getDoc(bookmarkRef);

        if (!bookmarkSnapshot.exists()) {
            return Response.json({ bookmarks: [] }, { status: 404 });
        }

        await deleteDoc(bookmarkRef);

        return Response.json({ status: 200 });
    } catch (error) {
        console.error(error);
        return Response.json({ bookmarks: [] }, { status: 500 });
    }
}
