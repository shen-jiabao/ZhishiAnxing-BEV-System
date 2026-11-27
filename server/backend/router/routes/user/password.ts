import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";
import DataHandler from "../../../data/handler/index.js";

interface UserRecord {
    id: number;
    username: string;
    password: string;
    role: string;
}

interface PasswordRequest {
    username?: string;
    oldPassword?: string;
    newPassword?: string;
}

// 与登录接口保持一致的密码格式校验（6-20 位，必须同时包含字母和数字）
const validatePassword = (password: string): boolean => {
    if (password.length < 6 || password.length > 20) {
        return false;
    }
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    return hasLetter && hasNumber;
};

const handler = async (req: Request, res: Response) => {
    try {
        const { username, oldPassword, newPassword } = req.body as PasswordRequest;

        if (!username || !oldPassword || !newPassword) {
            res.status(400).json({
                code: 400,
                message: "用户名、旧密码和新密码不能为空"
            });
            return;
        }

        if (!validatePassword(newPassword)) {
            res.status(400).json({
                code: 400,
                message: "新密码格式不正确（6-20 位，包含字母和数字）"
            });
            return;
        }

        if (oldPassword === newPassword) {
            res.status(400).json({
                code: 400,
                message: "新密码不能与旧密码相同"
            });
            return;
        }

        const dataHandler = await DataHandler.connect();
        const usersResult = await dataHandler.getData<UserRecord[]>("users");
        const users = usersResult.code === 200 && Array.isArray(usersResult.data)
            ? usersResult.data
            : [];
        const user = users.find(u => u.username === username.trim());

        if (!user) {
            res.status(404).json({
                code: 404,
                message: "用户不存在"
            });
            return;
        }

        if (user.password !== oldPassword) {
            res.status(401).json({
                code: 401,
                message: "旧密码不正确"
            });
            return;
        }

        const saved = await dataHandler.upData("users", user.id, { password: newPassword });

        if (!saved) {
            res.status(500).json({
                code: 500,
                message: "密码保存失败"
            });
            return;
        }

        res.status(200).json({
            code: 200,
            message: "密码修改成功"
        });
    } catch (error) {
        console.error("修改密码失败:", error);
        res.status(500).json({
            code: 500,
            message: "修改密码失败，请稍后重试"
        });
    }
};

export default defineRouteConf({
    method: "PUT",
    handler
});
