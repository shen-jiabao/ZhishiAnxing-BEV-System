<style lang="scss" scoped>
.login-container {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #0a1424 0%, #16283f 100%);
    position: relative;
    overflow: hidden;

    .login-box {
        background: rgba(255, 255, 255, 0.95);
        padding: 40px;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        width: 420px;
        max-width: 90vw;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
        z-index: 10;
        backdrop-filter: blur(10px);

        .login-header {
            text-align: center;
            margin-bottom: 30px;

            .logo {
                width: 80px;
                height: 80px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border-radius: 50%;
                margin: 0 auto 15px;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 40px;
                color: white;
                box-shadow: 0 10px 30px rgba(102, 126, 234, 0.5);
            }

            h1 {
                color: #333;
                font-size: 28px;
                margin: 0;
                font-weight: 600;
            }

            p {
                color: #666;
                font-size: 14px;
                margin-top: 10px;
            }
        }

        .login-form {
            .form-item {
                margin-bottom: 25px;
                position: relative;

                .input-icon {
                    position: absolute;
                    left: 15px;
                    top: 50%;
                    transform: translateY(-50%);
                    font-size: 18px;
                    color: #999;
                    transition: all 0.3s;
                    z-index: 2;
                }

                .password-toggle {
                    position: absolute;
                    right: 15px;
                    top: 50%;
                    transform: translateY(-50%);
                    font-size: 18px;
                    color: #999;
                    cursor: pointer;
                    transition: all 0.3s;
                    z-index: 2;
                    user-select: none;

                    &:hover {
                        color: #667eea;
                    }
                }

                input {
                    width: 100%;
                    padding: 15px 45px 15px 45px;
                    border: 2px solid #e0e0e0;
                    border-radius: 10px;
                    font-size: 16px;
                    transition: all 0.3s;
                    outline: none;
                    background: #f8f9fa;
                    box-sizing: border-box;

                    &:focus {
                        border-color: #667eea;
                        background: white;
                        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);

                        & + .input-icon,
                        & ~ .input-icon,
                        & ~ .password-toggle {
                            color: #667eea;
                        }
                    }

                    &::placeholder {
                        color: #aaa;
                    }
                }

                &.error {
                    input {
                        border-color: #ff4757;
                        background: #fff5f5;
                    }

                    .input-icon,
                    .password-toggle {
                        color: #ff4757;
                    }
                }

                .error-message {
                    color: #ff4757;
                    font-size: 12px;
                    margin-top: 5px;
                    margin-left: 5px;
                }

                .password-strength {
                    margin-top: 8px;
                    display: flex;
                    gap: 5px;

                    .strength-bar {
                        flex: 1;
                        height: 4px;
                        background: #e0e0e0;
                        border-radius: 2px;
                        transition: all 0.3s;

                        &.weak {
                            background: #ff4757;
                        }

                        &.medium {
                            background: #ffa502;
                        }

                        &.strong {
                            background: #2ed573;
                        }
                    }

                    .strength-text {
                        font-size: 12px;
                        color: #666;
                        margin-left: 5px;
                    }
                }
            }

            .form-options {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                font-size: 14px;

                .remember-me {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    cursor: pointer;
                    user-select: none;

                    input[type="checkbox"] {
                        width: 16px;
                        height: 16px;
                        cursor: pointer;
                    }
                }

                .forgot-password {
                    a {
                        color: #667eea;
                        text-decoration: none;
                        transition: all 0.3s;

                        &:hover {
                            color: #764ba2;
                            text-decoration: underline;
                        }
                    }
                }
            }

            .button-group {
                display: flex;
                gap: 15px;
                margin-top: 10px;

                .btn {
                    flex: 1;
                    padding: 15px;
                    border: none;
                    border-radius: 10px;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s;
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);

                    &:hover:not(:disabled) {
                        transform: translateY(-2px);
                        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
                    }

                    &:active:not(:disabled) {
                        transform: translateY(0);
                    }

                    &:disabled {
                        opacity: 0.6;
                        cursor: not-allowed;
                    }
                }

                .btn-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }

                .btn-secondary {
                    background: #f5f5f5;
                    color: #333;

                    &:hover:not(:disabled) {
                        background: #e0e0e0;
                    }
                }
            }

            .login-info {
                margin-top: 15px;
                padding: 10px;
                background: #fff3cd;
                border-left: 3px solid #ffa502;
                border-radius: 5px;
                font-size: 13px;
                color: #856404;

                p {
                    margin: 5px 0;
                }
            }

            .lockout-info {
                margin-top: 15px;
                padding: 10px;
                background: #f8d7da;
                border-left: 3px solid #ff4757;
                border-radius: 5px;
                font-size: 13px;
                color: #721c24;
                text-align: center;
            }
        }
    }
}

@media (max-width: 768px) {
    .login-box {
        width: 90% !important;
        padding: 30px 20px !important;
    }

    .login-box .login-header h1 {
        font-size: 24px !important;
    }

    .login-box .button-group {
        flex-direction: column;
    }

    .login-box .btn {
        width: 100% !important;
    }
}
</style>

<template>
    <div class="login-container">
        <div class="login-box">
            <div class="login-header">
                <div class="logo">🚗</div>
                <h1>车辆盲区检测系统</h1>
                <p>欢迎登录</p>
            </div>

            <div class="login-form">
                <div class="form-item" :class="{ error: usernameError }">
                    <input 
                        ref="usernameInput"
                        type="text" 
                        v-model="formData.username"
                        placeholder="请输入用户名"
                        :disabled="isLocked"
                        @input="onUsernameInput"
                        @keyup.enter="focusPassword"
                    />
                    <span class="input-icon">👤</span>
                    <div class="error-message" v-if="usernameError">{{ usernameError }}</div>
                </div>

                <div class="form-item" :class="{ error: passwordError }">
                    <input 
                        ref="passwordInput"
                        :type="showPassword ? 'text' : 'password'"
                        v-model="formData.password"
                        placeholder="请输入密码"
                        :disabled="isLocked"
                        @input="onPasswordInput"
                        @keyup.enter="handleLogin"
                    />
                    <span class="input-icon">🔒</span>
                    <span class="password-toggle" @click="togglePasswordVisibility">
                        {{ showPassword ? '👁' : '👁‍🗨' }}
                    </span>
                    <div class="error-message" v-if="passwordError">{{ passwordError }}</div>
                    
                    <div class="password-strength" v-if="formData.password && !passwordError">
                        <div 
                            class="strength-bar" 
                            :class="passwordStrength.class"
                            v-for="(_, index) in 3" 
                            :key="index"
                        ></div>
                        <span class="strength-text">{{ passwordStrength.text }}</span>
                    </div>
                </div>

                <div class="form-options">
                    <label class="remember-me">
                        <input 
                            type="checkbox" 
                            v-model="formData.remember"
                            :disabled="isLocked"
                        />
                        <span>记住我</span>
                    </label>
                    <div class="forgot-password">
                        <a href="#" @click.prevent="handleForgotPassword">忘记密码？</a>
                    </div>
                </div>

                <div class="lockout-info" v-if="isLocked && remainingLockTime > 0">
                    <p>⚠️ 登录失败次数过多，账户已锁定 {{ Math.floor(remainingLockTime / 60) }} 分 {{ remainingLockTime % 60 }} 秒</p>
                </div>

                <div class="button-group">
                    <button 
                        class="btn btn-secondary" 
                        @click="handleCancel"
                        :disabled="isLocked"
                    >
                        取消
                    </button>
                    <button 
                        class="btn btn-primary" 
                        @click="handleLogin"
                        :disabled="loading || isLocked"
                    >
                        {{ loading ? '登录中...' : '登 录' }}
                    </button>
                </div>

                <div class="login-info" v-if="!isLocked">
                    <p><strong>测试账号：</strong></p>
                    <p>用户名：admin | 密码：admin123</p>
                </div>

                <div class="login-info" v-if="loginAttempts > 0 && !isLocked">
                    <p>⚠️ 剩余尝试次数：{{ maxLoginAttempts - loginAttempts }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue';
import { myRouter } from '@/assets/ts/router';
import { ElMessage } from 'element-plus';

interface LoginFormData {
    username: string;
    password: string;
    remember: boolean;
}

interface PasswordStrength {
    score: number;
    class: string;
    text: string;
}

const usernameInput = ref<HTMLInputElement | null>(null);
const passwordInput = ref<HTMLInputElement | null>(null);

// 登录成功事件：嵌入 LoginModal 时由父组件关闭弹层；路由页面中无害
const emit = defineEmits<{ (e: 'login-success'): void }>();

const formData = reactive<LoginFormData>({
    username: '',
    password: '',
    remember: false
});

const usernameError = ref('');
const passwordError = ref('');
const loading = ref(false);
const showPassword = ref(false);

const maxLoginAttempts = 5;
const lockoutDuration = 5 * 60;
const loginAttempts = ref(0);
const isLocked = ref(false);
const remainingLockTime = ref(0);
let lockoutTimer: number | null = null;

const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const passwordStrength = computed<PasswordStrength>(() => {
    const password = formData.password;
    if (!password) {
        return { score: 0, class: '', text: '' };
    }

    let score = 0;
    
    if (password.length >= 6) score++;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    if (score <= 2) {
        return { score, class: 'weak', text: '密码强度：弱' };
    } else if (score <= 4) {
        return { score, class: 'medium', text: '密码强度：中' };
    } else {
        return { score, class: 'strong', text: '密码强度：强' };
    }
});

const validateUsername = (): boolean => {
    if (!formData.username.trim()) {
        usernameError.value = '请输入用户名';
        return false;
    }

    if (formData.username.trim().length < 3) {
        usernameError.value = '用户名长度不能少于 3 个字符';
        return false;
    }

    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    if (!usernameRegex.test(formData.username.trim())) {
        usernameError.value = '用户名只能包含字母、数字和下划线（3-20 位）';
        return false;
    }

    usernameError.value = '';
    return true;
};

const validatePassword = (): boolean => {
    if (!formData.password) {
        passwordError.value = '请输入密码';
        return false;
    }

    if (formData.password.length < 6) {
        passwordError.value = '密码长度不能少于 6 位';
        return false;
    }

    if (formData.password.length > 20) {
        passwordError.value = '密码长度不能超过 20 位';
        return false;
    }

    const hasLetter = /[a-zA-Z]/.test(formData.password);
    const hasNumber = /\d/.test(formData.password);
    
    if (!hasLetter || !hasNumber) {
        passwordError.value = '密码必须包含字母和数字';
        return false;
    }

    passwordError.value = '';
    return true;
};

const validateForm = (): boolean => {
    const isUsernameValid = validateUsername();
    const isPasswordValid = validatePassword();
    return isUsernameValid && isPasswordValid;
};

const onUsernameInput = () => {
    if (usernameError.value) {
        usernameError.value = '';
    }
};

const onPasswordInput = () => {
    if (passwordError.value) {
        passwordError.value = '';
    }
};

const focusPassword = () => {
    if (validateUsername() && passwordInput.value) {
        passwordInput.value.focus();
    }
};

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value;
};

const handleForgotPassword = () => {
    ElMessage.info('请联系管理员重置密码');
};

const handleCancel = () => {
    formData.username = '';
    formData.password = '';
    formData.remember = false;
    usernameError.value = '';
    passwordError.value = '';
    if (usernameInput.value) {
        usernameInput.value.focus();
    }
};

const startLockoutTimer = () => {
    if (lockoutTimer) {
        clearInterval(lockoutTimer);
    }

    lockoutTimer = window.setInterval(() => {
        if (remainingLockTime.value > 0) {
            remainingLockTime.value--;
        } else {
            isLocked.value = false;
            loginAttempts.value = 0;
            localStorage.removeItem('loginAttempts');
            localStorage.removeItem('lockTime');
            if (lockoutTimer) {
                clearInterval(lockoutTimer);
                lockoutTimer = null;
            }
            ElMessage.success('账户已解锁，请重新尝试登录');
        }
    }, 1000);
};

const handleLogin = async () => {
    if (!validateForm()) {
        return;
    }

    if (isLocked.value) {
        ElMessage.warning('账户已被锁定，请稍后再试');
        return;
    }

    loading.value = true;

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        const response = await fetch(`${apiUrl}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: formData.username.trim(),
                password: formData.password
            }),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const result = await response.json();

        if (result.code === 200 && result.data) {
            loginAttempts.value = 0;
            // 登录成功后清除锁定记录，避免下次进入被误锁
            localStorage.removeItem('loginAttempts');
            localStorage.removeItem('lockTime');
            
            if (formData.remember) {
                localStorage.setItem('rememberedUsername', formData.username.trim());
            } else {
                localStorage.removeItem('rememberedUsername');
            }

            localStorage.setItem('token', result.data.token);
            localStorage.setItem('user', JSON.stringify(result.data.user));
            localStorage.setItem('loginTime', Date.now().toString());

            emit('login-success');
            
            ElMessage.success('登录成功');
            
            setTimeout(() => {
                myRouter.push('/');
            }, 500);
        } else {
            handleLoginFailure(result.message || '用户名或密码错误');
        }
    } catch (error) {
        console.error('Login error:', error);
        if (error instanceof Error && error.name === 'AbortError') {
            handleLoginFailure('请求超时，请检查网络连接');
        } else {
            handleLoginFailure('网络错误，请稍后重试');
        }
    } finally {
        loading.value = false;
    }
};

const handleLoginFailure = (errorMessage: string) => {
    loginAttempts.value++;
    passwordError.value = errorMessage;
    localStorage.setItem('loginAttempts', loginAttempts.value.toString());

    if (loginAttempts.value >= maxLoginAttempts) {
        isLocked.value = true;
        remainingLockTime.value = lockoutDuration;
        // 仅在触发锁定那一刻记录锁定起始时间，避免刷新页面续期
        localStorage.setItem('lockTime', Date.now().toString());
        startLockoutTimer();
        ElMessage.error(`登录失败次数过多，账户已锁定 ${Math.floor(lockoutDuration / 60)} 分钟`);
    } else {
        ElMessage.error(`${errorMessage} (剩余 ${maxLoginAttempts - loginAttempts.value} 次尝试机会)`);
    }
};

const loadRememberedUsername = () => {
    const rememberedUsername = localStorage.getItem('rememberedUsername');
    if (rememberedUsername) {
        formData.username = rememberedUsername;
        formData.remember = true;
    }
};

const checkLockoutStatus = () => {
    const attempts = localStorage.getItem('loginAttempts');
    const lockTime = localStorage.getItem('lockTime');
    
    if (attempts && lockTime) {
        const parsedAttempts = parseInt(attempts);
        const parsedLockTime = parseInt(lockTime);
        const elapsedTime = Math.floor((Date.now() - parsedLockTime) / 1000);
        
        if (parsedAttempts >= maxLoginAttempts && elapsedTime < lockoutDuration) {
            isLocked.value = true;
            remainingLockTime.value = lockoutDuration - elapsedTime;
            loginAttempts.value = parsedAttempts;
            startLockoutTimer();
        } else {
            localStorage.removeItem('loginAttempts');
            localStorage.removeItem('lockTime');
        }
    }
};

onMounted(() => {
    loadRememberedUsername();
    checkLockoutStatus();
    
    if (usernameInput.value && !formData.username) {
        usernameInput.value.focus();
    }
});

onUnmounted(() => {
    if (lockoutTimer) {
        clearInterval(lockoutTimer);
    }
});
</script>
