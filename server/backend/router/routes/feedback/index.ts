import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";

interface FeedbackRequest {
    type: string;
    contact?: string;
    content: string;
}

const handler = async (req: Request, res: Response) => {
    try {
        const { type, contact, content } = req.body as FeedbackRequest;

        if (!type || !content) {
            res.status(400).json({
                code: 400,
                message: "反馈类型和内容不能为空"
            });
            return;
        }

        if (content.length < 10) {
            res.status(400).json({
                code: 400,
                message: "反馈内容不能少于 10 个字"
            });
            return;
        }

        if (contact) {
            const phoneRegex = /^1[3-9]\d{9}$/;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!phoneRegex.test(contact) && !emailRegex.test(contact)) {
                res.status(400).json({
                    code: 400,
                    message: "请输入有效的手机号或邮箱地址"
                });
                return;
            }
        }

        console.log('收到用户反馈:', { type, contact, content });

        res.status(200).json({
            code: 200,
            message: "反馈提交成功，感谢您的宝贵意见！",
            data: null
        });
    } catch (error) {
        console.error('提交反馈失败:', error);
        res.status(500).json({
            code: 500,
            message: "提交失败，请稍后重试"
        });
    }
}

export default defineRouteConf({
    method: "POST",
    handler
});
