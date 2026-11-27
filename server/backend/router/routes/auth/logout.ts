import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";

const handler = async (req: Request, res: Response) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');
        
        if (!token) {
            res.status(400).json({
                code: 400,
                message: "未提供认证令牌"
            });
            return;
        }

        res.status(200).json({
            code: 200,
            message: "登出成功",
            data: null
        });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({
            code: 500,
            message: "登出失败"
        });
    }
}

export default defineRouteConf({
    method: "POST",
    handler
});
