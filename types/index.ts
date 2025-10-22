export type Station = {
    id: number;
    name: string;
    lines: number[];
};

export type TimeStatus = {
    hour: string;
};

export type Bookmark = {
    id: string;
    user_id: string;
    station_id: string;
};
