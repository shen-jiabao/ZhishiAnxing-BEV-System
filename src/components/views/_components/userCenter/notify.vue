<style lang="scss" scoped>
#_container {
    width: 100%;
    height: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    overflow-y: auto;

    .title {
        font-size: 20px;
        font-weight: bold;
        color: #333;
    }

    .section {
        background: #f9f9f9;
        border-radius: 10px;
        padding: 20px;
        display: flex;
        flex-direction: column;
        gap: 15px;

        .section-title {
            font-size: 16px;
            font-weight: 500;
            color: #333;
            margin-bottom: 10px;
        }

        .setting-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 0;

            .info {
                flex: 1;

                .label {
                    font-size: 14px;
                    color: #333;
                    margin-bottom: 5px;
                }

                .description {
                    font-size: 12px;
                    color: #999;
                }
            }
        }
    }

    .sound-section {
        margin-top: 10px;
        padding-top: 15px;
        border-top: 1px solid #e0e0e0;
    }
}
</style>

<template>
    <section id="_container">
        <div class="title">通知设置</div>

        <div class="section">
            <div class="section-title">通知开关</div>
            <div class="setting-item">
                <div class="info">
                    <div class="label">启用通知</div>
                    <div class="description">开启后接收所有类型的通知</div>
                </div>
                <el-switch v-model="notifications.enabled" @change="handleEnabledChange" />
            </div>
            <div class="setting-item">
                <div class="info">
                    <div class="label">设备预警通知</div>
                    <div class="description">接收设备监测到的预警信息</div>
                </div>
                <el-switch v-model="notifications.deviceAlert" :disabled="!notifications.enabled" />
            </div>
            <div class="setting-item">
                <div class="info">
                    <div class="label">系统消息通知</div>
                    <div class="description">接收系统更新、公告等消息</div>
                </div>
                <el-switch v-model="notifications.systemMessage" :disabled="!notifications.enabled" />
            </div>
        </div>

        <div class="section">
            <div class="section-title">免打扰模式</div>
            <div class="setting-item">
                <div class="info">
                    <div class="label">开启免打扰</div>
                    <div class="description">开启后不再接收通知推送</div>
                </div>
                <el-switch v-model="notifications.doNotDisturb" @change="handleDoNotDisturbChange" />
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
import { ref, watch, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { myAlova } from '@/assets/ts/alova';

interface NotifySettings {
    enabled?: boolean;
    deviceAlert?: boolean;
    systemMessage?: boolean;
    doNotDisturb?: boolean;
    doNotDisturbStart?: string;
    doNotDisturbEnd?: string;
}

const isSaving = ref(false);
// 初始加载完成前不响应 watch，避免回填时反向覆盖后端数据
const isReady = ref(false);

const notifications = ref({
    enabled: true,
    deviceAlert: true,
    systemMessage: true,
    doNotDisturb: false,
    doNotDisturbStart: '22:00',
    doNotDisturbEnd: '08:00'
});

onMounted(async () => {
    try {
        const response = await myAlova.Get<AlovaResponse<{ notifications: NotifySettings }>>('/api/settings');
        if (response.code === 200 && response.data?.notifications) {
            notifications.value = { ...notifications.value, ...response.data.notifications };
        }
    } catch (error) {
        console.error('加载通知设置失败:', error);
    } finally {
        isReady.value = true;
    }
});

const saveNotification = async () => {
    try {
        isSaving.value = true;

        await myAlova.Put('/api/settings/update', {
            notifications: {
                enabled: notifications.value.enabled,
                deviceAlert: notifications.value.deviceAlert,
                systemMessage: notifications.value.systemMessage,
                doNotDisturb: notifications.value.doNotDisturb,
                doNotDisturbStart: notifications.value.doNotDisturbStart,
                doNotDisturbEnd: notifications.value.doNotDisturbEnd
            }
        });
    } catch (error) {
        // 错误提示已由 alova responded 统一处理
        console.error('保存通知设置失败:', error);
    } finally {
        isSaving.value = false;
    }
};

watch(notifications, (newVal, oldVal) => {
    // 初始化加载完成前不触发保存
    if (isReady.value && oldVal && JSON.stringify(oldVal) !== JSON.stringify(newVal)) {
        saveNotification();
    }
}, { deep: true });

const handleEnabledChange = () => {
    if (!notifications.value.enabled) {
        ElMessage.info('已关闭所有通知');
    }
};

const handleDoNotDisturbChange = () => {
    if (notifications.value.doNotDisturb) {
        ElMessage.info(`免打扰模式已开启 (${notifications.value.doNotDisturbStart} - ${notifications.value.doNotDisturbEnd})`);
    } else {
        ElMessage.success('免打扰模式已关闭');
    }
};
</script>
