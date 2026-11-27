<style lang="scss" scoped>
#frame {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;

    --startBgColor: rgb(10 20 36);
    --endBgColor: rgb(13 43 69);
    /* 车载深色渐变基调 */
    background: linear-gradient(160deg, var(--startBgColor) 0%, rgb(16 32 58) 55%, var(--endBgColor) 100%) no-repeat;

    $headerHeight: 64px;
    $footerHeight: 60px;

    .header {
        width: 100%;
        height: $headerHeight;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 20px;
        user-select: none;
        color: #fff;

        .user {
            width: $headerHeight - 20px;
            height: $headerHeight - 20px;
            background-image: url(../../assets/image/user.png);
            background-repeat: no-repeat;
            background-size: cover;
            background-color: white;
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.2s ease-in-out;

            &:hover {
                filter: brightness(0.8);
                transform: scale(1.2);
            }
        }

        .title {
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            transition: all 0.2s ease-in-out;
            cursor: pointer;
            font-weight: bolder;
            /* 车载大字标题，远距离可读 */
            font-size: 22px;
            letter-spacing: 4px;

            &:deep(>*) {
                transition: all 0.2s ease-in-out;

                &:hover {
                    filter: brightness(0.8);
                    transform: scale(1.2);
                }
            }
        }

        .function {
            width: $headerHeight;
            height: $headerHeight;
            transition: all 0.2s ease-in-out;
            cursor: pointer;
        }
    }

    .content {
        width: 100%;
        height: calc(100% - #{$headerHeight} - #{$footerHeight});
        overflow: hidden;
    }
}
</style>

<template>
    <section id="frame" ref="frame">
        <div class="header">
            <div class="user" v-if="props.show.headerUser"></div>
            <div class="title" v-if="$slots.title">
                <slot name="title"></slot>
            </div>
            <div class="function" v-if="$slots.function">
                <slot name="function"></slot>
            </div>
        </div>
        <div class="content">
            <slot name="content"></slot>
        </div>
    </section>
</template>

<script lang="ts" setup>
interface FrameProps {
    show?: {
        headerUser: boolean;
    }
}

import { withDefaults, defineProps, ref } from 'vue';

const props = withDefaults(defineProps<FrameProps>(), {
    show: () => ({
        headerUser: true
    })
});

const frame = ref<HTMLDivElement>();
</script>