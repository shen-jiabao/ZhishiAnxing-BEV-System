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
        gap: 10px;

        .header {
            width: 100%;
            height: 90px;
            display: flex;
            flex-direction: row;
            justify-content: space-around;
            align-items: center;
            background-color: #fff;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            transition: all 0.2s ease-in-out;

            &.mnChosen {
                border-radius: 0 10px 10px 0;
            }

            .item {
                width: 100px;
                height: 100%;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                cursor: pointer;
                gap: 2px;
                transition: all 0.2s ease-in-out;
                filter: brightness(1) drop-shadow(0 0 10px #969696);

                &.new {
                    .icon::after {
                        opacity: 1;
                    }
                }

                .icon {
                    width: 50px;
                    height: 50px;
                    display: flex;
                    flex-direction: row;
                    justify-content: center;
                    align-items: center;
                    border-radius: 50%;
                    background-color: #f5f5f5;
                    transition: inherit;
                    position: relative;

                    &::after {
                        content: attr(data-ncount);
                        position: absolute;
                        top: 0;
                        right: 0;
                        width: 20px;
                        height: 20px;
                        display: flex;
                        flex-direction: row;
                        justify-content: center;
                        align-items: center;
                        border-radius: 50%;
                        background-color: #ff4242;
                        color: #fff;
                        font-size: 12px;
                        line-height: 0px;
                        transition: all 0.2s ease-in-out;
                        box-shadow: 0 0 5px 1px #ff4242;
                        opacity: 0;
                    }

                    img {
                        width: 30px;
                        height: 30px;
                    }
                }

                span {
                    font-size: 14px;
                    color: #999;
                    transition: inherit;
                }

                &.active,
                &:hover {
                    transform: scale(0.95);
                    filter: brightness(1) drop-shadow(0 0 10px #409eff);

                    .icon {
                        background-color: #409eff;
                    }

                    span {
                        color: #409eff;
                        font-weight: bolder;
                    }
                }

                &:not(.active):active {
                    transform: scale(0.9);
                    filter: brightness(0.8) drop-shadow(0 0 0 #409eff);
                }

                &.active {
                    filter: brightness(1) drop-shadow(0 0 0 #409eff);
                }
            }
        }

        .mnList {
            width: calc(100% - 20px);
            height: 80px;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            padding: 10px;
            cursor: pointer;
            background-color: #fafafa;
            box-shadow: 0 4px 10px #cacaca;
            border-radius: 10px;
            transition: all 0.2s ease-in-out;
            position: relative;
            gap: 10px;

            &.true {
                margin-top: 30px;

                &::before {
                    content: attr(data-day);
                    position: absolute;
                    top: -35px;
                    left: 5px;
                    width: 100%;
                    height: 30px;
                    display: flex;
                    justify-content: flex-start;
                    align-items: center;
                    color: #000;
                    font-weight: bolder;
                    font-size: 18px;
                    transition: inherit;
                }

                &:hover {
                    &::before {
                        transform: scale(0.98);
                    }

                    &.active,
                    &:active {
                        &::before {
                            transform: scale(1.02);
                        }
                    }
                }
            }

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

            .icon {
                width: 50px;
                aspect-ratio: 1;
                display: flex;
                flex-direction: row;
                justify-content: center;
                align-items: center;
                overflow: hidden;
                border-radius: 50%;
                background-color: #ffffff;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: inherit;
                }
            }

            .info {
                width: calc(100% - 100px);
                height: 100%;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: flex-start;
                gap: 5px;

                .title {
                    font-size: 15px;
                    width: 100%;
                    font-weight: bolder;
                }

                .time {
                    font-size: 12px;
                    width: 100%;
                    color: #666666;
                }
            }

            .status {
                width: 30px;
                height: 100%;
                display: flex;
                justify-content: center;
                align-items: center;

                div {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    background-color: #f00;
                }
            }
        }
    }

    .container {
        width: calc(100% - var(--listWidth));
        height: 100%;
        position: relative;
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
        overflow-x: hidden;
        overflow-y: auto;
        margin: 20px;

        .title {
            width: 100%;
            height: 100px;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            font-size: 20px;
            font-weight: bolder;
            border-radius: 20px;
            gap: 20px;

            .icon {
                width: 50px;
                aspect-ratio: 1;
                display: flex;
                flex-direction: row;
                justify-content: center;
                align-items: center;
                overflow: hidden;
                border-radius: 50%;
                background-color: #ffffff;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: inherit;
                }
            }

            .info {
                height: 100%;
                display: flex;
                flex-direction: row;
                justify-content: center;
                align-items: center;
                gap: 20px;

                .title {
                    font-size: 20px;
                    font-weight: bolder;
                }

                .time {
                    width: 70px;
                    font-size: 12px;
                    color: #666666;
                }
            }
        }

        .content {
            width: 100%;
            height: calc(100% - 100px);
            padding: 0 20px;
            overflow-x: hidden;
            overflow-y: auto;
        }

        .button {
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            transition: all 0.2s ease-in-out;
            width: 100px;
            height: 30px;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            font-size: 15px;
            font-weight: bolder;
            border-radius: 20px;
            background-color: #0089ff;
            color: #ffffff;
            cursor: pointer;
            box-shadow: 0 0 10px 2px #0089ff;

            &:hover {
                transform: translateX(-50%) scale(1.1);
                box-shadow: 0 0 20px 2px #0089ff;
            }

            &:active {
                transform: translateX(-50%) scale(0.9);
                box-shadow: 0 0 0 2px #0089ff;
            }
        }
    }
}
</style>

<template>
    <Frame>
        <template #title>
            <span>{{ messageNotify.title }}</span>
        </template>
        <template #content>
            <section id="container">
                <div class="list">
                    <TransitionGroup name="component">
                        <div :class="`header${nowMessageInfo ? ' mnChosen' : ''}`" key="l_header">
                            <div :class="`item${nowType === 'message' ? ' active' : ''}${unreadMessageCount > 0 ? ' new' : ''}`"
                                data-type="message" @click="switchType">
                                <div class="icon" :data-ncount="unreadMessageCount">
                                    <img src="@/assets/image/message.png" />
                                </div>
                                <span>系统消息</span>
                            </div>
                            <div :class="`item${nowType === 'notify' ? ' active' : ''}${unreadNotifyCount > 0 ? ' new' : ''}`"
                                data-type="notify" @click="switchType">
                                <div class="icon" :data-ncount="unreadNotifyCount">
                                    <img src="@/assets/image/notify.png" />
                                </div>
                                <span>通知</span>
                            </div>
                        </div>
                        <template v-for="(item, index) in messageHistory" :key="item.id">
                            <div v-if="item.type === nowType"
                                :class="`mnList${isSameDay(item, index)}${nowMessageId === item.id ? ' active' : ''}`"
                                :data-day="getTimeBefore(getFormattedTime(item.timestamp), 'day')"
                                @click="lookMessage(item.id)">
                                <div class="icon">
                                    <img :src="item.icon" />
                                </div>
                                <div class="info">
                                    <span class="title">{{ item.title }}</span>
                                    <span class="time">{{ getTimeBefore(getFormattedTime(item.timestamp)) }}</span>
                                </div>
                                <div class="status">
                                    <div v-if="!item.status"></div>
                                </div>
                            </div>
                        </template>
                    </TransitionGroup>
                </div>
                <Transition name="component">
                    <div class="container" v-if="nowMessageInfo">
                        <TransitionGroup name="component">
                            <div class="title" key="c_title">
                                <TransitionGroup name="component">
                                    <div class="icon" key="c_t_icon">
                                        <img :src="nowMessageInfo.icon" />
                                    </div>
                                    <div class="info" key="c_t_info">
                                        <span class="title">{{ nowMessageInfo.title }}</span>
                                        <span class="time">{{ getTimeBefore(getFormattedTime(nowMessageInfo.timestamp))
                                            }}</span>
                                    </div>
                                </TransitionGroup>
                            </div>
                            <div class="content" key="c_content">
                                {{ nowMessageInfo.content }}
                            </div>
                            <div class="button" key="c_button" @click="nowMessageId = 0">关闭</div>
                        </TransitionGroup>
                    </div>
                </Transition>
            </section>
        </template>
    </Frame>
</template>

<script setup lang="ts">
type NowType = "message" | "notify";
interface MessageHistory {
    id: number,
    type: NowType,
    icon: string,
    title: string,
    content: string,
    timestamp: number,
    status: boolean
}

import Frame from '@/components/_common/frame.vue';
import { components } from '@/assets/ts/components';
import { computed, onMounted, ref } from 'vue';
import { myAlova } from '@/assets/ts/alova';
import { getTimeBefore } from '@/assets/ts/getTimeBefore';
import { getFormattedTime } from '@/assets/ts/time';

const messageNotify = components.messageNotify;

const nowType = ref<NowType>("message");
const messageHistory = ref<MessageHistory[]>([]);
const unreadMessageCount = computed(() => {
    return messageHistory.value.filter(item => item.type === "message" && !item.status).length;
});
const unreadNotifyCount = computed(() => {
    return messageHistory.value.filter(item => item.type === "notify" && !item.status).length;
});
const nowMessageId = ref<number>(0);
const nowMessageInfo = computed(() => {
    return messageHistory.value.find(item => item.id === nowMessageId.value);
});

const switchType = (e: MouseEvent) => {
    const target = e.currentTarget as HTMLDivElement;
    const type = target.dataset.type as NowType;

    if (type) {
        nowType.value = type;
    }
}

const isSameDay = (item: MessageHistory, index: number) => {
    if (index === 0) {
        return " true";
    }

    const prevItem = messageHistory.value[index - 1];

    if (getTimeBefore(getFormattedTime(item.timestamp), "day") === getTimeBefore(getFormattedTime(prevItem.timestamp), "day")) {
        return "";
    } else {
        return " true";
    }
}

const lookMessage = async (id: number) => {
    if (nowMessageId.value === id) {
        nowMessageId.value = 0;
        return;
    }
    
    nowMessageId.value = id;
    const messageIndex = messageHistory.value.findIndex(item => item.id === id);

    if (messageIndex !== -1) {
        messageHistory.value[messageIndex] = { ...messageHistory.value[messageIndex], status: true };

        try {
            await myAlova.Post(`/api/lookMessage`, {
                messageId: id,
                status: true
            });
        } catch (error) {
            console.error('标记消息已读失败:', error);
        }
    }
}

onMounted(async () => {
    try {
        const response = await myAlova.Post<AlovaResponse<MessageHistory[]>>(`/api/getMessageNotifyHistory`);

        if (response.code === 200) {
            const result = (response.data || []).sort((a, b) => b.id - a.id);
            messageHistory.value = result;
        }
    } catch (error) {
        console.error('加载消息历史失败:', error);
        messageHistory.value = [];
    }
});
</script>
