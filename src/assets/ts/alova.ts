import { createAlova } from "alova";
import adapterFetch from "alova/fetch";
import vueHook from "alova/vue";
import { ElMessage } from "element-plus";

export const myAlova = createAlova({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
    statesHook: vueHook,
    requestAdapter: adapterFetch(),
    timeout: 10000,
    beforeRequest: (method) => {
        // 统一附加认证令牌，登出等接口需要读取 Authorization
        const token = localStorage.getItem('token');
        if (token) {
            (method.config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
        }
    },
    responded: {
        onSuccess: async (response) => {
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            const data = await response.json();
            if (!data) {
                ElMessage.error('返回数据为空');
                throw new Error('返回数据为空');
            }
            if (data.code !== 200) {
                const errorMsg = data.message || data.msg || '请求失败';
                ElMessage.error(errorMsg);
                throw new Error(errorMsg);
            }
            return data;
        },
        onError: (error) => {
            console.error('API Error:', error);
            // 非 Error 对象或网络异常时 message 可能为 undefined，需防御取值
            const msg: string = typeof error?.message === 'string' ? error.message : '';
            let errorMsg = msg || '网络错误，请稍后重试';
            if (msg.includes('fetch') || msg.includes('Network') || msg.includes('Failed to fetch')) {
                errorMsg = '网络连接失败，请检查网络';
            } else if (!msg.includes('请求失败') && !msg.includes('返回数据为空')) {
                errorMsg = '操作失败，请稍后重试';
            }
            ElMessage.error(errorMsg);
            throw error;
        }
    }
});