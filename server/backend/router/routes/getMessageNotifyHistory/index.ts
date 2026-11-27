import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";
import type { MessageHistory } from "../../../types/index.js";
import DataHandler from "../../../data/handler/index.js";

const handler = async (req: Request, res: Response) => {
    const dataHandler = await DataHandler.connect();
    const messageNotifyHistoryVerify = await dataHandler.getData<MessageHistory[]>("messageNotifyHistory");
    let messageNotifyHistory = messageNotifyHistoryVerify;

    if (messageNotifyHistoryVerify.code === 200) {
        if (messageNotifyHistoryVerify.data && messageNotifyHistoryVerify.data.length > 0) { } else {
            const nowURl = req.protocol + "://" + req.get("host");
            await dataHandler.addData("messageNotifyHistory", {
                type: "message",
                icon: nowURl + "/upload/images/welcome.png",
                title: "欢迎使用车辆盲区预测",
                content: "欢迎使用车辆盲区预测软件，祝您使用愉快！",
                status: false
            });

            messageNotifyHistory = await dataHandler.getData<MessageHistory[]>("messageNotifyHistory");
        }

        res.status(200).json(messageNotifyHistory);
    } else {
        res.status(200).json({
            code: messageNotifyHistoryVerify.code,
            message: "Error"
        });
    }
}

export default defineRouteConf({
    method: "POST",
    handler
});