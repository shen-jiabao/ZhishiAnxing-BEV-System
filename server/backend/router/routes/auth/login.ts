import type { Request, Response } from "express";
import { defineRouteConf } from "../../route.js";
import DataHandler from "../../../data/handler/index.js";
import crypto from "crypto";

interface LoginRequest {
    username: string;
    password: string;
}

interface UserRecord {
    id: number;
    username: string;
    password: string;
    role: string;
}

interface LoginResponse {
    token: string;
    user: {
        id: number;
        username: string;
        role: string;
    };
    expiresAt: number;
}

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

const validateUsername = (username: string): boolean => {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
};

const validatePassword = (password: string): boolean => {
    if (password.length < 6 || password.length > 20) {
        return false;
    }
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    return hasLetter && hasNumber;
};

const generateToken = (username: string): string => {
    const timestamp = Date.now();
    const random = crypto.randomBytes(32).toString('hex');
    return `token_${username}_${timestamp}_${random}`;
};

const handler = async (req: Request, res: Response) => {
    try {
        const { username, password } = req.body as LoginRequest;

        if (!username || !password) {
            res.status(400).json({
                code: 400,
                message: "用户名和密码不能为空"
            });
            return;
        }

        const trimmedUsername = username.trim();

        if (!validateUsername(trimmedUsername)) {
            res.status(400).json({
                code: 400,
                message: "用户名格式不正确（3-20 位字母、数字或下划线）"
            });
            return;
        }

        if (!validatePassword(password)) {
            res.status(400).json({
                code: 400,
                message: "密码格式不正确（6-20 位，包含字母和数字）"
            });
            return;
        }

        // 用户数据从 data/users 目录读取，密码修改后可持久生效
        const dataHandler = await DataHandler.connect();
        const usersResult = await dataHandler.getData<UserRecord[]>("users");
        const users = usersResult.code === 200 && Array.isArray(usersResult.data)
            ? usersResult.data
            : [];

        const user = users.find(
            u => u.username === trimmedUsername && u.password === password
        );

        if (!user) {
            res.status(401).json({
                code: 401,
                message: "用户名或密码错误"
            });
            return;
        }

        const token = generateToken(trimmedUsername);
        const expiresAt = Date.now() + SESSION_DURATION;

        res.status(200).json({
            code: 200,
            message: "登录成功",
            data: {
                token,
                user: {
                    id: user.id,
                    username: trimmedUsername,
                    role: user.role
                },
                expiresAt
            } as LoginResponse
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            code: 500,
            message: "登录失败，请稍后重试"
        });
    }
}

export default defineRouteConf({
    method: "POST",
    handler
});
