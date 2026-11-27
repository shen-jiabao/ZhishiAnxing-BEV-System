<style lang="scss" scoped>
#_container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    padding: 20px;

    .logo {
        width: 120px;
        height: 120px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 20px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 60px;
        color: white;
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
    }

    .info {
        text-align: center;

        h1 {
            font-size: 24px;
            color: #333;
            margin-bottom: 10px;
        }

        .version {
            font-size: 14px;
            color: #666;
            background: #f5f5f5;
            padding: 5px 15px;
            border-radius: 15px;
            display: inline-block;
        }
    }

    .description {
        max-width: 600px;
        text-align: center;
        line-height: 1.8;
        color: #666;
        font-size: 14px;
    }

    .links {
        display: flex;
        gap: 20px;
        margin-top: 20px;

        a {
            color: #0089ff;
            text-decoration: none;
            font-size: 14px;

            &:hover {
                text-decoration: underline;
            }
        }
    }
}
</style>

<template>
    <section id="_container">
        <div class="logo">🚗</div>
        <div class="info">
            <h1>车辆盲区预测</h1>
            <div class="version">v{{ version }}</div>
        </div>
        <div class="description">
            <p>车辆盲区预测系统是一款专业的交通安全辅助软件，通过智能分析实时监控画面，</p>
            <p>精准识别车辆盲区内的潜在危险，及时发出预警，提升行车安全。</p>
        </div>
        <div class="links">
            <a href="#">官方网站</a>
            <a href="#">技术支持</a>
            <a href="#">用户手册</a>
        </div>
    </section>
</template>

<script lang="ts" setup>
const version = import.meta.env.VITE_APP_VERSION || '1.0.0';
</script>