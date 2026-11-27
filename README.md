# 车辆盲区预测系统

一款专业的交通安全辅助软件，通过智能分析实时监控画面，精准识别车辆盲区内的潜在危险，及时发出预警，提升行车安全。

## 技术栈

- **前端**: Vue 3 + TypeScript + Vite + Element Plus
- **后端**: Express + TypeScript
- **桌面应用**: Electron
- **状态管理**: Vue Reactivity API
- **路由**: Vue Router
- **HTTP 客户端**: Alova

## 功能特性

### 实时监控
- 设备通知列表展示
- 设备状态监控（在线/离线）
- 设备信息显示
- 实时视频播放
- 设备通知详情查看

### 路况模拟
- 天气类型选择（晴天、雨天、雾天、雪天）
- 天气参数滑块调节
- 视频播放

### 消息通知
- 系统消息、通知、历史消息分类
- 未读消息计数
- 消息详情查看
- 消息状态标记

### 用户中心
- 账号与安全（修改密码、退出登录）
- 通用设置（主题、启动设置、数据管理）
- 通知设置（通知开关、免打扰模式）
- 意见与反馈
- 帮助与客服（常见问题、联系方式）
- 关于页面

## 快速开始

### 环境要求

- Node.js >= 18.x
- npm >= 9.x

### 安装依赖

```bash
npm install
```

### 开发模式

启动开发服务器（前端 + 后端）：

```bash
# 方式一：同时启动前后端
npm run start

# 方式二：分别启动
# 启动前端
npm run dev

# 启动后端（新终端）
npm run backend
```

### 构建打包

```bash
# 构建 Electron 应用
npm run ebuild
```

### 预览构建结果

```bash
# 预览前端构建
npm run preview
```

## 项目结构

```
车辆盲区检测源代码/
├── electron/              # Electron 主进程和预加载脚本
│   ├── main.cjs          # Electron 主进程入口
│   └── preload.cjs       # 预加载脚本
├── server/               # 后端服务器代码
│   ├── backend/
│   │   ├── data/        # JSON 文件数据存储
│   │   ├── router/      # 路由系统
│   │   │   ├── routes/  # 路由处理函数
│   │   │   ├── route.ts # 路由配置
│   │   │   └── router.ts # 路由管理器
│   │   ├── types/       # TypeScript 类型定义
│   │   └── upload/      # 静态资源文件
│   └── server.ts        # 服务器入口
├── src/                 # 前端 Vue 代码
│   ├── assets/          # 静态资源和工具函数
│   │   ├── image/       # 图片资源
│   │   ├── sass/        # SCSS 样式
│   │   └── ts/          # TypeScript 工具函数
│   ├── components/      # Vue 组件
│   │   ├── _common/     # 通用组件
│   │   └── views/       # 页面组件
│   ├── App.vue          # 根组件
│   └── main.ts          # 应用入口
├── index.html           # HTML 模板
├── package.json         # 项目配置
├── vite.config.ts       # Vite 配置
└── tsconfig.json        # TypeScript 配置
```

## 环境变量

项目使用环境变量配置不同环境：

- `.env.development` - 开发环境配置
- `.env.production` - 生产环境配置

主要变量：
- `VITE_API_BASE_URL` - 后端 API 地址
- `VITE_APP_TITLE` - 应用标题
- `VITE_APP_VERSION` - 应用版本

## API 文档

### 认证相关
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/logout` - 用户登出

### 设备相关
- `POST /api/getMonitorInfo` - 获取监控设备信息
- `POST /api/getDeviceNotify` - 获取设备通知列表
- `POST /api/changeDeviceStatus` - 更改设备状态

### 消息相关
- `POST /api/getMessageNotifyHistory` - 获取消息历史
- `POST /api/lookMessage` - 查看消息

### 设置相关
- `GET /api/settings` - 获取用户设置
- `PUT /api/settings` - 更新用户设置

### 反馈相关
- `POST /api/feedback` - 提交反馈

## 开发规范

### 代码风格

- 使用 TypeScript 编写代码
- 遵循 Vue 3 Composition API 规范
- 使用 ESLint 进行代码检查
- 使用 Prettier 进行代码格式化

### Git 提交规范

```
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整
refactor: 重构代码
test: 测试相关
chore: 构建/工具链相关
```

## 常见问题

### Q: 如何修改默认登录账号？
A: 默认账号为 `admin`，密码为 `123456`。可以在后端路由中修改验证逻辑。

### Q: 如何添加新的页面？
A: 
1. 在 `src/components/views/` 下创建新的 Vue 组件
2. 在 `src/assets/ts/router.ts` 中添加路由配置
3. 在 `src/assets/ts/components.ts` 中添加组件信息

### Q: 如何添加新的 API 接口？
A:
1. 在 `server/backend/router/routes/` 下创建对应的路由文件
2. 按照现有路由格式编写处理函数
3. 系统会自动加载路由

## 许可证

MIT License

## 联系方式

- 官方网站：[待添加]
- 技术支持：support@example.com
- 客服热线：400-123-4567
