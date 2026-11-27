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
    gap: 15px;

    .menu {
        width: var(--listWidth);
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-start;
        gap: 10px;

        .title {
            width: 100%;
            height: 35px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 15px;
            font-weight: bold;
            color: #fff;
            background-color: #1e90ff;
            border-radius: 0 10px 10px 0;
        }

        .list {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: flex-start;
            background-color: #fff;
            border-radius: 0 10px 10px 0;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            padding: 0 10px;

            .item {
                width: 100%;
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                align-items: flex-start;
                font-size: 13px;
                color: #333;
                border-bottom: 1px solid #eee;
                padding: 10px 5px;

                .label {
                    width: 100px;
                    display: flex;
                    justify-content: flex-start;
                    align-items: center;

                    img {
                        width: 20px;
                        height: 20px;
                        margin-right: 2px;
                        border-radius: 50%;
                    }
                }

                .value {
                    width: 100%;

                    // 天气类型改为竖行排列
                    :deep(.el-radio-group) {
                        display: flex;
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 8px;
                    }

                    :deep(.el-radio) {
                        margin-right: 0;
                    }
                }
            }
        }
    }

    .content {
        width: calc(100% - var(--listWidth) - 35px);
        height: 100%;
        margin-right: 20px;
        position: relative;
        /* 纯黑底与视频黑边融合，画面饱满无空洞 */
        background-color: #000;
        border-radius: 10px;
        overflow: hidden;

        video {
            width: 100%;
            height: 100%;
            object-fit: contain;
            border-radius: 10px;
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
                <div class="menu">
                    <div class="title">天气选择</div>
                    <div class="list" ref="list">
                        <div class="item">
                            <div class="label">选择天气类型</div>
                            <div class="value">
                                <el-radio-group v-model="weatherType">
                                    <el-radio value="default">夜晚</el-radio>
                                    <el-radio value="sunny">晴天</el-radio>
                                    <el-radio value="rainy">雨天</el-radio>
                                    <el-radio value="foggy">雾天</el-radio>
                                    <el-radio value="snowy">雪天</el-radio>
                                </el-radio-group>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="content">
                    <video ref="videoPlayer" class="monitorVideo" :src="videoSrc" autoplay muted loop
                        playsinline @canplay="onVideoReady"></video>
                </div>
            </section>
        </template>
    </Frame>
</template>

<script setup lang="ts">
type WeatherType = "sunny" | "rainy" | "foggy" | "snowy" | "default";
import Frame from '@/components/_common/frame.vue';
import { components } from '@/assets/ts/components';
import { ref, watch } from 'vue';

const thisComponentInfo = components.roadConditionSimulation;

// 视频地址跟随环境变量，避免硬编码端口导致换环境失效
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

// 默认播放晴天画面（default 为夜晚视频，仅作可选项保留）
const weatherType = ref<WeatherType | 'default'>('sunny');
const videoPlayer = ref<HTMLVideoElement>();
const videoSrc = ref<string>(`${apiBaseUrl}/upload/videos/sunny.mp4`);

watch(weatherType, (newVal) => {
    if (newVal) {
        videoSrc.value = `${apiBaseUrl}/upload/videos/${newVal}.mp4`;
    }
});

const onVideoReady = () => {
    if (videoPlayer.value) {
        videoPlayer.value.play();
    }
}
</script>
