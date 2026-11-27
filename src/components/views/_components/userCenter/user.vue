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

    .form {
        display: flex;
        flex-direction: column;
        gap: 20px;
        flex: 1;

        .form-item {
            display: flex;
            flex-direction: column;
            gap: 8px;

            label {
                font-size: 14px;
                color: #666;
                font-weight: 500;
            }

            :deep(.el-input) {
                width: 100%;
            }
        }

        .button-group {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }
    }
}
</style>

<template>
    <section id="_container">
        <div class="title">账号与安全</div>
        <div class="form">
            <div class="form-item">
                <label>当前账号</label>
                <el-input v-model="userInfo.username" disabled />
            </div>
            <div class="form-item">
                <label>旧密码</label>
                <el-input v-model="formData.oldPassword" type="password" placeholder="请输入旧密码" />
            </div>
            <div class="form-item">
                <label>新密码</label>
                <el-input v-model="formData.newPassword" type="password" placeholder="请输入新密码" />
            </div>
            <div class="form-item">
                <label>确认新密码</label>
                <el-input v-model="formData.confirmPassword" type="password" placeholder="请再次输入新密码" />
            </div>
            <div class="button-group">
                <el-button type="primary" @click="handleChangePassword" :loading="isLoading">
                    修改密码
                </el-button>
                <el-button @click="handleLogout" :loading="isLoading">
                    退出登录
                </el-button>
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { myAlova } from '@/assets/ts/alova';
import { myRouter } from '@/assets/ts/router';

const isLoading = ref(false);
const userInfo = ref({
    username: ''
});

const formData = ref({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
});

onMounted(() => {
    const user = localStorage.getItem('user');
    if (user) {
        userInfo.value = JSON.parse(user);
    }
});

const handleChangePassword = async () => {
    if (!formData.value.oldPassword || !formData.value.newPassword || !formData.value.confirmPassword) {
        ElMessage.warning('请填写完整密码信息');
        return;
    }

    if (formData.value.newPassword !== formData.value.confirmPassword) {
        ElMessage.error('两次输入的新密码不一致');
        return;
    }

    if (!/^(?=.*[a-zA-Z])(?=.*\d).{6,20}$/.test(formData.value.newPassword)) {
        ElMessage.warning('新密码需为 6-20 位且同时包含字母和数字');
        return;
    }

    if (formData.value.oldPassword === formData.value.newPassword) {
        ElMessage.warning('新密码不能与旧密码相同');
        return;
    }

    try {
        isLoading.value = true;

        await myAlova.Put('/api/user/password', {
            username: userInfo.value.username,
            oldPassword: formData.value.oldPassword,
            newPassword: formData.value.newPassword
        });

        ElMessage.success('密码修改成功');
        formData.value.oldPassword = '';
        formData.value.newPassword = '';
        formData.value.confirmPassword = '';
    } catch (error) {
        // 错误提示已由 alova responded 统一处理，此处仅记录日志避免重复弹窗
        console.error('修改密码失败:', error);
    } finally {
        isLoading.value = false;
    }
};

const handleLogout = async () => {
    try {
        await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        });

        isLoading.value = true;
        
        try {
            await myAlova.Post('/api/auth/logout');
        } catch (error) {
            console.error('Logout API call failed:', error);
        }
        
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        ElMessage.success('已退出登录');
        myRouter.push('/login');
    } catch (error) {
        if (error !== 'cancel') {
            console.error('退出登录失败:', error);
            ElMessage.error('退出登录失败');
        }
    } finally {
        isLoading.value = false;
    }
};
</script>
