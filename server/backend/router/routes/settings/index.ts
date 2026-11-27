import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";
import DataHandler from "../../../data/handler/index.js";

interface Notifications {
    enabled: boolean;
    deviceAlert: boolean;
    systemMessage: boolean;
    doNotDisturb: boolean;
    doNotDisturbStart: string;
    doNotDisturbEnd: string;
    sound: boolean;
    volume: number;
}

interface Settings {
    theme: string;
    autoEnterHome: boolean;
    notifications: Notifications;
}

// 默认设置：数据文件缺失或字段不全时的回退值
const defaultSettings: Settings = {
    theme: "light",
    autoEnterHome: true,
    notifications: {
        enabled: true,
        deviceAlert: true,
        systemMessage: true,
        doNotDisturb: false,
        doNotDisturbStart: "22:00",
        doNotDisturbEnd: "08:00",
        sound: true,
        volume: 50
    }
};

const handler = async (req: Request, res: Response) => {
    try {
        const dataHandler = await DataHandler.connect();
        const result = await dataHandler.getData<Settings>("settings", 1);

        let settings: Settings = defaultSettings;
        if (result.code === 200 && result.data) {
            // 逐层合并默认值，保证新增字段在旧数据文件上也有默认值
            settings = {
                ...defaultSettings,
                ...result.data,
                notifications: {
                    ...defaultSettings.notifications,
                    ...result.data.notifications
                }
            };
        }

        res.status(200).json({
            code: 200,
            data: settings
        });
    } catch (error) {
        console.error("获取设置失败:", error);
        res.status(500).json({
            code: 500,
            message: "获取设置失败"
        });
    }
};

export default defineRouteConf({
    method: "GET",
    handler
});
