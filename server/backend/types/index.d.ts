export interface DeviceNotify {
    id: number,
    name: string,
    description: string,
    poster: string,
    video: string,
    level: 1 | 2 | 3,
    position: string,
    distance: number,
    object: {
        type: string,
        color: string,
    },
    behavior: string,
    timestamp: number,
    status: boolean
}

export interface MonitorInfo {
    name: string,
    videoSrc: string,
    poster: string,
    status: boolean
}

export type NowType = "message" | "notify" | "history";

export interface MessageHistory {
    id: number,
    type: Exclude<NowType, "history">,
    icon: string,
    title: string,
    content: string,
    timestamp: number,
    status: boolean
}