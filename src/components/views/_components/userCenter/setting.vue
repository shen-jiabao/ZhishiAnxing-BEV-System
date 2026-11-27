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
}
</style>

<template>
    <section id="_container">
        <div class="title">通用设置</div>
        
        <div class="section">
            <div class="section-title">启动设置</div>
            <div class="setting-item">
                <div class="info">
                    <div class="label">启动时自动进入首页</div>
                    <div class="description">开启后启动应用直接进入实时监控页面</div>
                </div>
                <el-switch v-model="settings.autoEnterHome" @change="handleAutoEnterHomeChange" />
            </div>
        </div>

        <div class="section">
            <div class="section-title">数据管理</div>
            <div class="setting-item">
                <div class="info">
                    <div class="label">清理缓存</div>
                    <div class="description">清理应用缓存数据</div>
                </div>
                <el-button @click="handleClearCache" :loading="isLoading">
                    清理缓存
                </el-button>
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { myAlova } from '@/assets/ts/alova';

const isLoading = ref(false);
const settings = ref({
    autoEnterHome: true
});

onMounted(async () => {
    try {
        const response = await myAlova.Get<AlovaResponse<{ autoEnterHome: boolean }>>('/api/settings');
        if (response.code === 200) {
            settings.value.autoEnterHome = response.data.autoEnterHome;
        }
    } catch (error) {
        console.error('加载通用设置失败:', error);
    }
});

const handleClearCache = async () => {
    try {
        await ElMessageBox.confirm('确定要清理缓存吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        });

        isLoading.value = true;

        // 保留登录态与用户偏好，清理其余本地缓存
        const keepKeys = ['token', 'user', 'rememberedUsername', 'loginTime', 'autoEnterHome'];
        sessionStorage.clear();
        const removeKeys = Object.keys(localStorage).filter(key => !keepKeys.includes(key));
        removeKeys.forEach(key => localStorage.removeItem(key));

        ElMessage.success(`缓存清理完成，共清理 ${removeKeys.length} 项`);
    } catch (error) {
        if (error !== 'cancel') {
            console.error('清理缓存失败:', error);
        }
    } finally {
        isLoading.value = false;
    }
};

const handleAutoEnterHomeChange = async () => {
    try {
        await myAlova.Put('/api/settings/update', { autoEnterHome: settings.value.autoEnterHome });
        // 同步本地缓存，路由守卫启动时可立即读取
        localStorage.setItem('autoEnterHome', String(settings.value.autoEnterHome));
        ElMessage.success(settings.value.autoEnterHome ? '已开启启动时自动进入首页' : '已关闭启动时自动进入首页');
    } catch (error) {
        console.error('更新启动设置失败:', error);
        // 保存失败时回滚开关状态，保持与服务端一致
        settings.value.autoEnterHome = !settings.value.autoEnterHome;
    }
};
</script>
