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
        gap: 20px;

        .header {
            width: 100%;
            height: 100px;
            display: flex;
            flex-direction: row;
            justify-content: flex-start;
            align-items: center;
            background-color: #fff;
            border-radius: 0 10px 10px 0;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            gap: 15px;
            padding: 0 10px;
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            position: relative;
            top: 0px;

            &:hover {
                top: 2px;
                box-shadow: 0 0 0;
            }

            .avatar {
                width: 80px;
                height: 80px;
                border-radius: 50%;

                img {
                    width: 100%;
                    height: 100%;
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.6);
                    border-radius: 50%;
                }
            }

            .info {
                width: calc(100% - 100px);
                height: 100%;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                gap: 5px;

                .name {
                    width: 100%;
                    font-size: 20px;
                }

                .id {
                    width: 100%;
                    font-size: 12px;
                    color: #999999;
                }
            }
        }

        .list {
            width: 100%;
            height: calc(100% - 100px);
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: flex-start;
            gap: 10px;
            padding: 0 10px;

            .group {
                width: 100%;
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                align-items: flex-start;
                background-color: #fff;
                border-radius: 10px;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);

                .item {
                    width: 100%;
                    height: 50px;
                    display: flex;
                    flex-direction: row;
                    justify-content: flex-start;
                    align-items: center;
                    gap: 15px;
                    padding: 0 10px;
                    cursor: pointer;
                    transition: all 0.2s ease-in-out;
                    border-radius: inherit;
                    position: relative;

                    &[data-type]:not([data-type=""])::after {
                        content: ">";
                        position: absolute;
                        right: 10px;
                        top: 50%;
                        transform: translateY(-50%) scaleY(0.5) rotate(90deg);
                        font-size: 25px;
                        font-weight: bolder;
                        transition: all 0.2s ease-in-out;
                    }

                    &:nth-child(1) {
                        border-radius: 10px 10px 0 0;
                    }

                    &:nth-last-child(1) {
                        border-radius: 0 0 10px 10px;
                    }

                    &:hover,
                    &.active {
                        background-color: #f5f5f5;
                    }

                    &.active {
                        &::after {
                            transform: translateY(-50%) scaleX(0.5) rotate(0deg) !important;
                        }
                    }

                    .icon {
                        width: 30px;
                        height: 30px;
                        border-radius: 50%;

                        img {
                            width: 100%;
                            height: 100%;
                            box-shadow: 0 0 10px rgba(0, 0, 0, 0.6);
                            border-radius: 50%;
                        }
                    }

                    .title {
                        width: calc(100% - 30px);
                        height: 100%;
                        font-size: 16px;
                        display: flex;
                        flex-direction: row;
                        justify-content: flex-start;
                        align-items: center;
                    }
                }
            }
        }
    }

    .content {
        width: calc(100% - var(--listWidth));
        height: 100%;
        margin-right: 20px;
        position: relative;
        background-color: #fff;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        border-radius: 10px;

        &:deep(#_container) {
            position: absolute;
            top: 0;
            left: 0;
        }
    }
}
</style>

<template>
    <Frame :show="{ headerUser: false }">
        <template #title>
            <span>{{ thisComponentInfo.title }}</span>
        </template>
        <template #content>
            <section id="container">
                <div class="menu">
                    <div class="header">
                        <div class="avatar">
                            <img src="../../assets/image/user.png" />
                        </div>
                        <div class="info">
                            <div class="name">车辆盲区预测</div>
                            <div class="id">ID: 10000</div>
                        </div>
                    </div>
                    <div class="list" ref="list">
                        <div class="group">
                            <div class="item" @click="itemChoose" data-type="user">
                                <div class="icon">
                                    <img src="../../assets/image/set_user.png" />
                                </div>
                                <div class="title">账号与安全</div>
                            </div>
                            <div class="item" @click="itemChoose" data-type="setting">
                                <div class="icon">
                                    <img src="../../assets/image/set_setting.png" />
                                </div>
                                <div class="title">通用设置</div>
                            </div>
                            <div class="item" @click="itemChoose" data-type="notify">
                                <div class="icon">
                                    <img src="../../assets/image/set_notify.png" />
                                </div>
                                <div class="title">通知设置</div>
                            </div>
                            <div class="item" @click="itemChoose" data-type="logout">
                                <div class="icon">
                                    <img src="../../assets/image/set_logout.png" />
                                </div>
                                <div class="title">退出登录</div>
                            </div>
                        </div>
                        <div class="group">
                            <div class="item" @click="itemChoose" data-type="opinion">
                                <div class="icon">
                                    <img src="../../assets/image/set_opinion.png" />
                                </div>
                                <div class="title">意见与反馈</div>
                            </div>
                            <div class="item" @click="itemChoose" data-type="service">
                                <div class="icon">
                                    <img src="../../assets/image/set_service.png" />
                                </div>
                                <div class="title">帮助与客服</div>
                            </div>
                            <div class="item" @click="itemChoose" data-type="about">
                                <div class="icon">
                                    <img src="../../assets/image/set_about.png" />
                                </div>
                                <div class="title">关于</div>
                            </div>
                        </div>
                        <div class="group">
                            <div class="item" @click="exitApp(); itemChoose($event);">
                                <div class="icon">
                                    <img src="../../assets/image/set_quit.png" />
                                </div>
                                <div class="title">退出应用</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="content">
                    <Transition name="component">
                        <component :is="nowListTypeComponent" />
                    </Transition>
                </div>
            </section>
        </template>
    </Frame>
</template>

<script setup lang="ts">
type NowListType = "user" | "setting" | "notify" | "opinion" | "service" | "about" | "logout";
import Frame from '@/components/_common/frame.vue';
import { components } from '@/assets/ts/components';
import { shallowRef, type Component, onMounted, ref, useTemplateRef, watch } from 'vue';

const thisComponentInfo = components.userCenter;

const list = useTemplateRef("list");
const nowListType = ref<NowListType>();
const nowListTypeComponent = shallowRef<Component>();

watch(nowListType, async (val) => {
    if (val && val !== 'logout') {
        const { default: component } = await import(`./_components/userCenter/${val}.vue`);
        nowListTypeComponent.value = component;
    } else if (val === 'logout') {
        handleLogout();
        nowListType.value = undefined;
    }
});

const handleLogout = async () => {
    const { ElMessage, ElMessageBox } = await import('element-plus');
    const { myAlova } = await import('@/assets/ts/alova');
    const { myRouter } = await import('@/assets/ts/router');

    try {
        await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        });

        try {
            await myAlova.Post('/api/auth/logout');
        } catch (error) {
            // 登出接口失败不阻塞本地清理，避免用户无法退出
            console.error('登出接口调用失败:', error);
        }

        localStorage.removeItem('token');
        localStorage.removeItem('user');

        ElMessage.success('已退出登录');
        myRouter.push('/login');
    } catch (error) {
        // 用户取消操作
        if (error !== 'cancel') {
            console.error('退出登录失败:', error);
        }
    }
};

const exitApp = async () => {
    if (window.electronAPI?.quitApp) {
        // contextIsolation 下渲染进程无法直接 import electron，只能走 preload 暴露的 IPC
        window.electronAPI.quitApp();
    } else {
        const { ElMessage } = await import('element-plus');
        ElMessage.info('浏览器模式不支持退出应用，请直接关闭页面');
    }
};

const itemChoose = (e: Event) => {
    const thisItem = e.currentTarget as HTMLDivElement;
    const type = thisItem.dataset.type;
    if (!type) {
        return;
    }
    nowListType.value = type as NowListType;
    list.value?.querySelectorAll<HTMLDivElement>(".item").forEach(item => {
        item.classList.remove("active");
    });
    thisItem.classList.add("active");
}

onMounted(() => {
    const firstItem = list.value?.querySelectorAll<HTMLDivElement>(".item")[0];

    firstItem?.click();
});
</script>
