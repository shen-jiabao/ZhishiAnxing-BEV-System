<style lang="scss" scoped>
.login-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    backdrop-filter: blur(5px);
    animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

.login-modal {
    /* 透明包裹层：登录页自带卡片样式，避免卡中卡与双重背景叠加 */
    max-width: 460px;
    width: 90%;
    animation: slideIn 0.3s ease-out;

    /* 弹框内去掉整页渐变背景，白色卡片直接悬浮在模糊遮罩上 */
    :deep(.login-container) {
        background: transparent;
        height: auto;
    }
}

@keyframes slideIn {
    from {
        transform: translateY(-50px);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

@media (max-width: 768px) {
    .login-modal {
        width: 90% !important;
    }
}
</style>

<template>
    <Teleport to="body">
        <div class="login-modal-overlay" v-if="isVisible">
            <div class="login-modal">
                <LoginComponent @login-success="handleLoginSuccess" @login-cancel="handleLoginCancel" />
            </div>
        </div>
    </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { myRouter } from '@/assets/ts/router';
import LoginComponent from '@/components/views/login.vue';

const isVisible = ref(true);

const handleLoginSuccess = () => {
    isVisible.value = false;
    myRouter.push('/');
};

const handleLoginCancel = () => {
    isVisible.value = false;
    myRouter.push('/login');
};

onMounted(() => {
    const token = localStorage.getItem('token');
    if (token) {
        isVisible.value = false;
        myRouter.push('/');
    }
});

defineExpose({
    show: () => {
        isVisible.value = true;
    },
    hide: () => {
        isVisible.value = false;
    }
});
</script>
