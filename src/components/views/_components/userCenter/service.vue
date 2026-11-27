<style lang="scss" scoped>
#_container {
    width: 100%;
    height: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    overflow-y: auto;

    .tabs {
        display: flex;
        gap: 10px;
        border-bottom: 2px solid #f0f0f0;

        .tab {
            padding: 10px 20px;
            cursor: pointer;
            border-bottom: 2px solid transparent;
            margin-bottom: -2px;
            transition: all 0.3s;

            &.active {
                border-bottom-color: #0089ff;
                color: #0089ff;
                font-weight: 500;
            }

            &:hover {
                color: #0089ff;
            }
        }
    }

    .content {
        flex: 1;

        .faq-list {
            display: flex;
            flex-direction: column;
            gap: 15px;

            .faq-item {
                background: #f9f9f9;
                border-radius: 10px;
                padding: 15px;
                cursor: pointer;
                transition: all 0.3s;

                &:hover {
                    background: #f0f0f0;
                }

                &.active {
                    background: #e6f7ff;
                }

                .question {
                    font-size: 15px;
                    font-weight: 500;
                    color: #333;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;

                    .icon {
                        font-size: 18px;
                        transition: all 0.3s;
                    }
                }

                .answer {
                    margin-top: 10px;
                    padding-top: 10px;
                    border-top: 1px solid #e0e0e0;
                    font-size: 14px;
                    color: #666;
                    line-height: 1.6;
                }
            }
        }

        .contact-info {
            display: flex;
            flex-direction: column;
            gap: 20px;

            .contact-item {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 15px;
                background: #f9f9f9;
                border-radius: 10px;

                .icon {
                    width: 50px;
                    height: 50px;
                    background: #0089ff;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 24px;
                }

                .info {
                    flex: 1;

                    .label {
                        font-size: 14px;
                        color: #666;
                    }

                    .value {
                        font-size: 18px;
                        color: #333;
                        font-weight: 500;
                    }
                }
            }
        }
    }
}
</style>

<template>
    <section id="_container">
        <div class="tabs">
            <div :class="['tab', activeTab === 'faq' ? 'active' : '']" @click="activeTab = 'faq'">
                常见问题
            </div>
            <div :class="['tab', activeTab === 'contact' ? 'active' : '']" @click="activeTab = 'contact'">
                联系我们
            </div>
        </div>
        <div class="content">
            <div v-if="activeTab === 'faq'" class="faq-list">
                <div
                    v-for="(item, index) in faqList"
                    :key="index"
                    :class="['faq-item', index === expandedIndex ? 'active' : '']"
                    @click="toggleFaq(index)"
                >
                    <div class="question">
                        {{ item.question }}
                        <span class="icon">{{ index === expandedIndex ? '−' : '+' }}</span>
                    </div>
                    <div v-if="index === expandedIndex" class="answer">
                        {{ item.answer }}
                    </div>
                </div>
            </div>
            <div v-else class="contact-info">
                <div class="contact-item">
                    <div class="icon">📞</div>
                    <div class="info">
                        <div class="label">客服热线</div>
                        <div class="value">400-123-4567</div>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="icon">✉️</div>
                    <div class="info">
                        <div class="label">技术支持邮箱</div>
                        <div class="value">support@example.com</div>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="icon">💬</div>
                    <div class="info">
                        <div class="label">在线客服</div>
                        <div class="value">工作时间：9:00 - 18:00</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const activeTab = ref<'faq' | 'contact'>('faq');
const expandedIndex = ref<number | null>(0);

const faqList = ref([
    {
        question: '什么是车辆盲区预测系统？',
        answer: '车辆盲区预测系统是一款专业的交通安全辅助软件，通过智能分析实时监控画面，精准识别车辆盲区内的潜在危险，及时发出预警，提升行车安全。'
    },
    {
        question: '如何查看实时监控画面？',
        answer: '在首页"实时监控"模块中，您可以查看设备的实时视频流。点击左侧列表中的设备通知，可以查看详细的预警信息和相关视频。'
    },
    {
        question: '路况模拟功能如何使用？',
        answer: '在"路况模拟"模块中，您可以选择不同的天气类型（晴天、雨天、雾天、雪天），并调节各种天气参数，模拟不同的路况环境。'
    },
    {
        question: '如何查看历史消息？',
        answer: '在"消息通知"模块中，点击顶部的"历史消息"标签，可以查看所有历史消息和通知记录。'
    },
    {
        question: '设备离线了怎么办？',
        answer: '如果设备显示离线状态，请检查设备网络连接和电源供应。如问题持续，请联系技术支持。'
    }
]);

const toggleFaq = (index: number) => {
    expandedIndex.value = expandedIndex.value === index ? null : index;
};
</script>