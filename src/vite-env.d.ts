/// <reference types="vite/client" />

// 环境变量类型定义
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_TITLE: string
  readonly VITE_APP_VERSION: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// 全局类型声明
declare global {
  interface Window {
    electronAPI?: {
      platform: string;
      quitApp?: () => void;
    }
  }

  // Alova 响应类型（置于 declare global 中，供各视图文件全局使用）
  interface AlovaResponse<T = any> {
    code: number;
    msg?: string;
    message?: string;
    data: T;
  }
}

// 导出空声明以支持模块
export {};
