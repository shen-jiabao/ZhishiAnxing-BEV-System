import { reactive, type Reactive } from 'vue';
import { createWebHashHistory, createRouter, type Router, type RouteRecordRaw } from 'vue-router'

export const routes: Reactive<RouteRecordRaw[]> = reactive([
    {
        path: '/login',
        name: '登录',
        component: () => import('@/components/views/login.vue'),
        meta: {
            transition: "fade",
            requiresAuth: false
        }
    },
    {
        path: '/',
        name: '首页',
        component: () => import('@/components/views/realTimeMonitor.vue'),
        meta: {
            transition: "fade",
            requiresAuth: true
        }
    },
    {
        path: '/roadConditionSimulation',
        name: '路况模拟',
        component: () => import('@/components/views/roadConditionSimulation.vue'),
        meta: {
            transition: "fade",
            requiresAuth: true
        }
    },
    {
        path: '/messageNotify',
        name: '消息通知',
        component: () => import('@/components/views/messageNotify.vue'),
        meta: {
            transition: "fade",
            requiresAuth: true
        }
    },
    {
        path: '/userCenter',
        name: '用户中心',
        component: () => import('@/components/views/userCenter.vue'),
        meta: {
            transition: "fade",
            requiresAuth: true
        }
    }
]);
const router: Router = createRouter({
    history: createWebHashHistory(),
    routes: routes,
});

router.beforeEach(async (to, _from, next) => {
    const token = localStorage.getItem('token');
    const requiresAuth = to.meta.requiresAuth !== false;

    if (requiresAuth && !token) {
        next('/login');
    } else if (to.path === '/login' && token) {
        // 关闭"启动时自动进入首页"后，已登录用户允许停留在登录页
        if (localStorage.getItem('autoEnterHome') === 'false') {
            next();
        } else {
            next('/');
        }
    } else {
        next();
    }
});

export const myRouter = router;