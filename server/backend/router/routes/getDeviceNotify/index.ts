import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";
import type { DeviceNotify } from "../../../types/index.js";
import DataHandler from "../../../data/handler/index.js";

const handler = async (req: Request, res: Response) => {
    const dataHandler = await DataHandler.connect();
    const deviceNotify = await dataHandler.getData<DeviceNotify[]>(["realTimeMonitor", "deviceNotify"]);
    
    res.status(200).json(deviceNotify);
}

export default defineRouteConf({
    method: "POST",
    handler
});