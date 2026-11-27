import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";
import type { MessageHistory } from "../../../types/index.js";
import DataHandler from "../../../data/handler/index.js";

const handler = async (req: Request, res: Response) => {
    const dataHandler = await DataHandler.connect();
    const { messageId, status } = req.body;

    const messageNotify = await dataHandler.getData<MessageHistory>("messageNotifyHistory", messageId);

    if (messageNotify.code === 200) {
        const resp = await dataHandler.upData("messageNotifyHistory", messageId, {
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