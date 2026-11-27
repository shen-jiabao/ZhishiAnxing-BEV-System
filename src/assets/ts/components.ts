import { reactive } from "vue";

export type ComponentNames = "realTimeMonitor" | "roadConditionSimulation" | "messageNotify" | "userCenter";

export type Components = {
    [key in ComponentNames]: {
        index: number;
        name: string;
        title: string;
        icon?: string;
    };
};

const componentsRaw = reactive<Components>({
    realTimeMonitor: {
        index: 0,
        name: "realTimeMonitor",
        title: '实时监控',
    },
    roadConditionSimulation: {
        index: 1,
        name: "roadConditionSimulation",
        title: '路况模拟',
    },
    messageNotify: {
        index: 2,
        name: "messageNotify",
        title: '消息通知',
    },
    userCenter: {
        index: 3,
        name: "userCenter",
        title: '用户中心',
    },
});

await Promise.allSettled(
    (Object.keys(componentsRaw) as ComponentNames[]).map(async (key) => {
        componentsRaw[key].icon = (await import(`@/assets/image/${key}.png`)).default;
    })
);

export const components = componentsRaw;