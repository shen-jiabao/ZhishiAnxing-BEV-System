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
        gap: 15px;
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

            :deep(.el-input),
            :deep(.el-textarea),
            :deep(.el-select) {
                width: 100%;
            }
        }

        .submit-btn {
            width: 100%;
            margin-top: 20px;
        }
    }
}
</style>

<template>
    <section id="_container">
        <div class="title">意见与反馈</div>
        <div class="form">
            <div class="form-item">
                <label>反馈类型</label>
                <el-select v-model="formData.type" placeholder="请选择反馈类型">
                    <el-option label="功能建议" value="suggestion" />
                    <el-option label="问题反馈" value="bug" />
                    <el-option label="产品咨询" value="consult" />
                    <el-option label="其他" value="other" />
                </el-select>
            </div>
            <div class="form-item">
                <label>联系方式（选填）</label>
                <el-input v-model="formData.contact" placeholder="您的邮箱或手机号，方便我们回复您" />
            </div>
            <div class="form-item">
                <label>反馈内容</label>
                <el-input
                    v-model="formData.content"
                    type="textarea"
                    :rows="6"
                    placeholder="请详细描述您的问题或建议..."
                />
            </div>
            <el-button type="primary" class="submit-btn" @click="handleSubmit" :loading="isLoading">
                {{ isLoading ? '提交中...' : '提交反馈' }}
            </el-button>
        </div>
    </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { myAlova } from '@/assets/ts/alova';

const isLoading = ref(false);
const formData = ref({
    type: 'suggestion',
    contact: '',
    content: ''
});

const validateContact = (contact: string): boolean => {
    if (!contact.trim()) return true; // 空联系人允许
    
    // 验证手机号或邮箱
    const phoneRegex = /^1[3-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (phoneRegex.test(contact) || emailRegex.test(contact)) {
        return true;
    }
    
    return false;
};

const handleSubmit = async () => {
    if (!formData.value.type) {
        ElMessage.warning('请选择反馈类型');
        return;
    }

    if (!formData.value.content.trim()) {
        ElMessage.warning('请填写反馈内容');
        return;
    }

    if (formData.value.content.trim().length < 10) {
        ElMessage.warning('反馈内容不能少于 10 个字');
        return;
    }

    if (!validateContact(formData.value.contact)) {
        ElMessage.warning('请输入有效的手机号或邮箱地址');
        return;
    }

    try {
        await ElMessageBox.confirm('确定要提交反馈吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'info'
        });

        isLoading.value = true;
        
        const response = await myAlova.Post<AlovaResponse>('/api/feedback', formData.value);
        
        if (response.code === 200) {
            ElMessage.success('反馈提交成功，感谢您的宝贵意见！');
            formData.value.content = '';
            formData.value.contact = '';
            formData.value.type = 'suggestion';
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.error('提交反馈失败:', error);
        }
    } finally {
        isLoading.value = false;
    }
};
</script>