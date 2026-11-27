import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";
import type { MonitorInfo } from "../../../types/index.js";

const handler = async (req: Request, res: Response) => {
    const monitorInfo: MonitorInfo = {
        name: "Monitor 1",
        videoSrc: "http://localhost:3000/upload/videos/monitor.mp4",
        // videoSrc: "",
        poster: "http://localhost:3000/upload/images/deviceNotify1.png",
        status: true
    }

    res.status(200).json({
        code: 200,
        msg: "success",
        data: monitorInfo
    });
}

export default defineRouteConf({
    method: "POST",
    handler
});