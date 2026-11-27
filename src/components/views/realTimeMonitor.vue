<style lang="scss" scoped>
#container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    /* 车载比例化侧栏：宽屏铺满不留空洞 */
    --listWidth: clamp(360px, 26vw, 560px);

    .list {
        width: var(--listWidth);
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;

        .tab {
            width: 100%;
            height: 50px;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            background-color: #fff;
            border-radius: 0 10px 10px 0;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            z-index: 1;

            .item {
                width: 100%;
                height: 100%;
                display: flex;
                flex-direction: row;
                justify-content: center;
                align-items: center;
                position: relative;
                cursor: pointer;
                transition: all 0.2s ease-in-out;

                &::after {
                    content: "";
                    position: absolute;
                    left: 50%;
                    bottom: 0;
                    width: 0%;
                    height: 5px;
                    background-color: #0089ff;
                    border-radius: 10px;
                    transform: translate(-50%, -100%);
                    transition: all 0.2s ease-in-out;
                }

                &:last-child {
                    border-radius: 0 10px 10px 0;
                }

                &:hover {
                    color: #0089ff;
                    background-color: #f5f5f5;

                    &::after {
                        width: 10%;
                    }
                }

                &.active {
                    font-weight: bolder;
                    color: #0089ff;

                    &::after {
                        width: 20%;
                    }
                }
            }
        }

        .tabContent {
            width: 100%;
            height: calc(100% - 50px);
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            background-color: #fff;
            border-radius: 0 10px 10px 0;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            overflow-x: hidden;
            overflow-y: auto;
            gap: 12px;
            padding: 10px 0;
            position: relative;

            .dnList {
                width: calc(100% - 20px);
                height: 120px;
                display: flex;
                flex-direction: row;
                justify-content: flex-start;
                align-items: center;
                padding: 10px;
                cursor: pointer;
                background-color: #f2f2f2;
                box-shadow: 0 4px 10px #cacaca;
                border-radius: 10px;
                transition: all 0.2s ease-in-out;
                position: relative;
                gap: 10px;

                &:hover {
                    transform: scale(1.02);
                    box-shadow: 0 2px 5px #a3a3a3;
                    filter: brightness(1.1);
                }

                &.active,
                &:active {
                    transform: scale(0.98);
                    box-shadow: 0 0 0 #a3a3a3;
                    filter: brightness(0.9);
                }

                .poster {
                    width: 150px;
                    height: 100px;
                    display: flex;
                    flex-direction: row;
                    justify-content: center;
                    align-items: center;
                    overflow: hidden;
                    border-radius: 10px;
                    background-color: #ffffff;

                    img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                    }
                }

                .info {
                    width: calc(100% - 150px);
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-start;
                    align-items: flex-start;
                    gap: 10px;

                    .title {
                        font-size: 20px;
                        width: 100%;
                        height: 20px;
                        font-weight: bolder;
                    }

                    .description {
                        font-size: 14px;
                        width: 100%;
                        height: calc(100% - 54px);
                    }

                    .time {
                        font-size: 12px;
                        width: 100%;
                        height: 14px;
                        color: #666666;
                    }
                }
            }

            .deviceInfo {
                position: absolute;
                width: 100%;
                height: 50px;
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                align-items: center;
                gap: 10px;
                padding: 0 10px;
                top: 0;
                left: 0;
                border-radius: 0 0 10px 10px;
                box-shadow: 0 0 10px #9fd2ff;

                .item {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    flex-direction: row;
                    justify-content: center;
                    align-items: center;
                    gap: 10px;

                    .label {
                        font-weight: bolder;
                    }
                }
            }
        }
    }

    .container {
        width: calc(100% - var(--listWidth));
        height: 100%;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        position: relative;

        .monitor {
            width: 100%;
            height: 100%;
            border-radius: 20px;
            /* 纯黑底与视频黑边融合，画面饱满无空洞 */
            background-color: #000;
            overflow: hidden;

            .monitorVideo {
                width: 100%;
                height: 100%;
                border-radius: inherit;
                object-fit: contain;
                box-shadow: 0 0 10px #969696;
                transition: all 0.2s ease-in-out;
            }
        }

        .deviceNotifyInfo {
            width: 95%;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            gap: 10px;
            padding: 10px;
            background-color: #ffffff;
            border-radius: 20px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            transition: all 0.2s ease-in-out;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 1;
            overflow-x: hidden;
            overflow-y: auto;

            .info_title {
                span {
                    padding-right: 10px;

                    &:nth-child(1) {
                        font-size: 20px;
                        width: 100%;
                        height: 20px;
                        font-weight: bolder;
                    }

                    &:nth-child(2) {
                        font-size: 16px;
                        width: 100%;
                        height: 14px;
                        color: #f00;
                        font-weight: bolder;
                    }

                    &:nth-child(3) {
                        font-size: 14px;
                        width: 100%;
                        height: 14px;
                        color: #666666;
                    }

                    &:nth-child(4) {
                        font-size: 14px;
                        width: 100%;
                        height: 14px;
                        color: #666666;
                    }

                    &.backToMonitor {
                        background-color: #0089ff;
                        padding-right: 0;
                        border-radius: 5px;
                        color: #fff;
                        padding: 5px 10px 7px 10px;
                        cursor: pointer;
                        font-size: 12px;
                        transition: all 0.2s ease-in-out;
                        box-shadow: 0 0 10px #0089ff;
                        display: inline-block;

                        &:hover {
                            transform: scale(1.05);
                        }

                        &:active {
                            transform: scale(0.95);
                        }
                    }
                }
            }

            .info_description {
                font-size: 14px;
                width: 100%;
            }

            .info_poster {
                width: 100%;
                border-radius: inherit;
                box-shadow: 0 0 10px #969696;
                cursor: pointer;
                transition: all 0.2s ease-in-out;

                &:hover {
                    transform: scale(1.01);
                }
            }

            .info_video {
                width: 100%;
                border-radius: inherit;
                box-shadow: 0 0 10px #969696;
                cursor: pointer;
                transition: all 0.2s ease-in-out;

                &:hover {
                    transform: scale(1.01);
                }
            }
        }
    }
}
</style>

<template>
    <Frame>
        <template #title>
            <span>{{ thisComponentInfo.title }}</span>
        </template>
        <template #content>
            <section id="container">
                <div class="list">
                    <div class="tab" ref="tab">
                        <div class="item" data-index="0">设备通知</div>
                        <div class="item" data-index="1">设备状态</div>
                        <div class="item" data-index="2">设备信息</div>
                    </div>
                    <div class="tabContent">
                        <TransitionGroup name="component">
                            <template v-if="tabIndex === '0'">
                                <div class="dnList" v-for="item in deviceNotificies" :key="item.id" :data-id="item.id"
                                    ref="dnList" @click="lookDeviceInfo(item.id)">
                                    <div class="poster">
                                        <img :src="item.poster" alt="poster">
                                    </div>
                                    <div class="info">
                                        <div class="title">{{ item.name }}</div>
                                        <div class="description">{{ getDescription(item) }}</div>
                                        <div class="time">
                                            {{ getFormattedTime(item.timestamp) }}
                                        </div>
                                    </div>
                                </div>
                            </template>
                            <template v-else-if="tabIndex === '1'">
                                <div class="deviceInfo">
                                    <div class="item">
                                        <div class="label">状态</div>
                                        <div class="value" :style="{ color: monitorInfo.status ? '#158327' : '#f00' }">
                                            {{ monitorInfo.status ? "在线" : "离线" }}</div>
                                    </div>
                                </div>
                            </template>
                            <template v-else-if="tabIndex === '2'">
                                <div class="deviceInfo">
                                    <div class="item">
                                        <div class="label">名称</div>
                                        <div class="value">{{ monitorInfo.name }}</div>
                                    </div>
                                </div>
                            </template>
                        </TransitionGroup>
                    </div>
                </div>
                <div class="container">
                    <Transition name="component">
                        <div class="monitor" v-if="showMonitor">
                            <video class="monitorVideo" :src="monitorInfo.videoSrc" loop autoplay muted
                                :poster="monitorInfo.poster"></video>
                        </div>
                        <div class="deviceNotifyInfo" v-else-if="nowDeviceNotify">
                            <div class="info_title">
                                <span>{{ nowDeviceNotify.name }}</span>
                                <span>{{ getLevel(nowDeviceNotify.level) }}</span>
                                <span>{{ getFormattedTime(nowDeviceNotify.timestamp) }}</span>
                                <span>{{ nowDeviceNotify.status ? "已读" : "未读" }}</span>
                                <span class="backToMonitor" @click="showMonitor = true">返回</span>
                            </div>
                            <div class="info_description">
                                {{ getDescription(nowDeviceNotify) }}
                            </div>
                            <img class="info_poster" :src="nowDeviceNotify?.poster" alt="poster">
                            <video class="info_video" :src="nowDeviceNotify?.video" controls autoplay muted></video>
                        </div>
                    </Transition>
                </div>
            </section>
        </template>
    </Frame>
</template>

<script setup lang="ts">
interface DeviceNotify {
    id: number,
    name: string,
    description: string,
    poster: string,
    video: string,
    level: 1 | 2 | 3,
    position: string,
    distance: number,
    object: {
        type: string,
        color: string,
    },
    behavior: string,
    timestamp: number,
    status: boolean
}

interface MonitorInfo {
    name: string,
    videoSrc: string,
    poster: string,
    status: boolean
}

import Frame from '@/components/_common/frame.vue';
import { components } from '@/assets/ts/components';
import { onMounted, reactive, ref, useTemplateRef, watch } from 'vue';
import { myAlova } from '@/assets/ts/alova';
import { getFormattedTime } from '@/assets/ts/time';

const thisComponentInfo = components.realTimeMonitor;

const tab = useTemplateRef<HTMLDivElement>('tab');
const tabIndex = ref<string>('0');
const deviceNotificies = ref<DeviceNotify[]>([]);
const nowDeviceNotify = ref<DeviceNotify | null>(null);
const dnList = useTemplateRef<HTMLDivElement[]>('dnList');

const showMonitor = ref<boolean>(true);
const monitorInfo = reactive<MonitorInfo>({
    name: '监控设备',
    videoSrc: '',
    poster: '',
    status: false
});
try {
    const response = await myAlova.Post<AlovaResponse<MonitorInfo>>("/api/getMonitorInfo");
    if (response.code === 200) {
        monitorInfo.name = response.data.name;
        monitorInfo.videoSrc = response.data.videoSrc;
        monitorInfo.poster = response.data.poster;
        monitorInfo.status = response.data.status;
    }
} catch (error) {
    // 接口异常时使用默认监控信息渲染，避免页面白屏
    console.error('获取监控信息失败:', error);
}

const switchTab = (index: string | undefined) => {
    if (!index) return;
    tabIndex.value = index;

    const events = new Map<string, () => void>();
    events.set('0', async () => {
        try {
            const response = await myAlova.Post<AlovaResponse<DeviceNotify[]>>("/api/getDeviceNotify");
            if (response.code === 200) {
                deviceNotificies.value = response.data || [];
            }
        } catch (error) {
            console.error('获取设备通知失败:', error);
            deviceNotificies.value = [];
        }
    });
    events.set('1', () => {
        // 设备状态已在初始化时加载
    });
    events.set('2', () => {
        // 设备信息已在初始化时加载
    });

    showMonitor.value = true;

    tab.value?.querySelectorAll<HTMLDivElement>(".item").forEach(item => {
        if (item.dataset.index === index) {
            item.classList.add('active');
            events.get(index)?.();
        } else {
            item.classList.remove('active');
        }
    });
}

const getDescription = (item: DeviceNotify) => {
    return `设备监测到${item.position}${!!item.distance ? `${item.distance}m处` : ""}有${item.object.color}${item.object.type}正在${item.behavior}`;
}

const getLevel = (level: 1 | 2 | 3) => {
    switch (level) {
        case 1:
            return '一级';
        case 2:
            return '二级';
        case 3:
            return '三级';
    }
}

onMounted(() => {
    switchTab('0');

    tab.value?.querySelectorAll<HTMLDivElement>(".item").forEach(item => {
        item.addEventListener('click', () => {
            switchTab(item.dataset.index);
        });
    });
});

const lookDeviceInfo = async (id: number) => {
    const item = dnList.value?.find(thisItem => thisItem.dataset.id === id.toString());
    if (!item) return;

    showMonitor.value = false;

    let isSame: boolean = false;
    dnList.value?.forEach(thisItem => {
        if (item.dataset.id === thisItem.dataset.id && item.classList.contains('active')) {
            isSame = true;
            showMonitor.value = true;
        }
        thisItem.classList.remove('active');
    });

    if (!isSame && item.dataset.id !== undefined) {
        const nowId = parseInt(item.dataset.id);
        item.classList.add('active');
        const selectedDevice = deviceNotificies.value.find(dn => dn.id === nowId);
        
        if (selectedDevice) {
            nowDeviceNotify.value = { ...selectedDevice, status: true };
            deviceNotificies.value = deviceNotificies.value.map(dn => 
                dn.id === nowId ? { ...dn, status: true } : dn
            );

            try {
                await myAlova.Post("/api/changeDeviceStatus", {
                    deviceNotifyId: nowId,
                    status: true
                });
            } catch (error) {
                console.error('更新设备状态失败:', error);
            }
        }
    }
}

watch(showMonitor, (val) => {
    if (val) {
        dnList.value?.forEach(thisItem => {
            thisItem.classList.remove('active');
        });
    }
});
</script>
