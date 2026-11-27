import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";
import type { DeviceNotify } from "../../../types/index.js";
import DataHandler from "../../../data/handler/index.js";

const handler = async (req: Request, res: Response) => {
    const dataHandler = await DataHandler.connect();
    const { deviceNotifyId, status } = req.body;

    const deviceNotify = await dataHandler.getData<DeviceNotify>(["realTimeMonitor", "deviceNotify"], deviceNotifyId);

    if (deviceNotify.code === 200) {
        const resp = await dataHandler.upData(["realTimeMonitor", "deviceNotify"], deviceNotifyId, {
            status
        });

        if (resp) {
            res.status(200).json({
                code: 200,
                message: "success"
            });
        } else {
            res.status(200).json({
                code: 400,
                message: "error"
            });
        }
    } else {
        res.status(200).json({
            code: 200,
            message: "success"
        });
    }
}

export default defineRouteConf({
    method: "POST",
    handler
});