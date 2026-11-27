import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";
import DataHandler from "../../../data/handler/index.js";

interface Notifications {
    enabled?: boolean;
    deviceAlert?: boolean;
    systemMessage?: boolean;
    doNotDisturb?: boolean;
    doNotDisturbStart?: string;
    doNotDisturbEnd?: string;
    sound?: boolean;
    volume?: number;
}

interface UpdateSettingsRequest {
    theme?: string;
    autoEnterHome?: boolean;
    notifications?: Notifications;
}

interface Settings {
    theme: string;
    autoEnterHome: boolean;
    notifications: {
        enabled: boolean;
        deviceAlert: boolean;
        systemMessage: boolean;
        doNotDisturb: boolean;
        doNotDisturbStart: string;
        doNotDisturbEnd: string;
        sound: boolean;
        volume: number;
    };
}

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
        const incoming = req.body as UpdateSettingsRequest;

        // 白名单过滤，避免把无关字段写入数据文件
        const patch: UpdateSettingsRequest = {};
        if (incoming.theme !== undefined) patch.theme = incoming.theme;
        if (incoming.autoEnterHome !== undefined) patch.autoEnterHome = incoming.autoEnterHome;
        if (incoming.notifications !== undefined) patch.notifications = incoming.notifications;

        if (Object.keys(patch).length === 0) {
            res.status(400).json({
                code: 400,
                message: "没有可更新的设置项"
            });
            return;
        }

        const dataHandler = await DataHandler.connect();
        const current = await dataHandler.getData<Settings>("settings", 1);
        const base: Settings = current.code === 200 && current.data
            ? { ...defaultSettings, ...current.data }
            : defaultSettings;

        // notifications 是嵌套对象，需深合并，否则局部更新会覆盖其他子项
        const merged: Settings = {
            ...base,
            ...patch,
            notifications: {
                ...base.notifications,
                ...(patch.notifications ?? {})
            }
        };

        const saved = await dataHandler.upData("settings", 1, merged);

        if (!saved) {
            res.status(500).json({
                code: 500,
                message: "保存设置失败"
            });
            return;
        }

        res.status(200).json({
            code: 200,
            message: "设置已更新",
            data: merged
        });
    } catch (error) {
        console.error("更新设置失败:", error);
        res.status(500).json({
            code: 500,
            message: "更新设置失败"
        });
    }
};

export default defineRouteConf({
    method: "PUT",
    handler
});
