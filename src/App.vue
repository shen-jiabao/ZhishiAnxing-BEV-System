<style lang="scss">
@use "./assets/sass/style.scss" as *;

*::-webkit-scrollbar {
	width: 3px;
	height: 3px;
}

*::-webkit-scrollbar-thumb {
	background-color: #547c9e;
	border-radius: 10px;

	&:hover {
		background-color: #0089ff;
	}
}

.routerView-animName_fade-move,
.routerView-animName_fade-enter-active,
.routerView-animName_fade-leave-active {
	opacity: 1;
	transition: opacity 0.3s;
}

.routerView-animName_fade-enter-from,
.routerView-animName_fade-leave-to {
	opacity: 0;
}
</style>

<style lang="scss">
.component-move,
.component-enter-active,
.component-leave-active {
	opacity: 1;
	transition: all 0.3s !important;
}

.component-enter-from,
.component-leave-to {
	opacity: 0;
}
</style>

<style lang="scss" scoped>
.footer {
	$footerHeight: 60px;
	position: absolute;
	width: 100%;
	height: $footerHeight;
	bottom: 0;
	left: 0;
	background: rgba(10, 20, 36, 0.92);
	color: #cfe0ff;
	display: flex;
	flex-direction: row;
	justify-content: space-evenly;
	align-items: center;
	transition: all 0.3s ease-in-out;
	box-shadow: 0 -2px 12px 0 rgba(0, 0, 0, 0.55);
	border-radius: 10px 10px 0 0;

	.item {
		width: $footerHeight - 20px;
		height: $footerHeight;
		cursor: pointer;
		transition: all 0.3s ease-in-out;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;

		.icon {
			width: 100%;
			height: 65%;
			background-repeat: no-repeat;
			background-size: 100% 100%;
		}

		span {
			font-size: 10px;
			display: inline-block;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		&.active,
		&:hover {
			filter: brightness(1.2) drop-shadow(0 0 6px #22d3ee);

			span {
				color: #22d3ee;
				font-weight: bolder;
			}
		}
	}

	&.hide {
		transform: translateY(calc(100% + 10px));
	}
}

/* 桌面端（宽屏）底部导航优化：仅增大字号，不加宽条目避免图标被拉伸 */
@media (min-width: 769px) {
	.footer {
		.item {
			span {
				font-size: 14px;
			}
		}
	}
}
</style>

<template>
	<Suspense>
		<router-view v-slot="{ Component, route }">
			<transition :name="`routerView-animName_${route.meta.transition || 'fade'}`" mode="out-in">
				<component :is="Component" :key="route.path" />
			</transition>
		</router-view>
	</Suspense>

	<LoginModal ref="loginModal" v-if="!isAuthenticated" />

	<div class="footer hide" ref="footer" v-if="isAuthenticated">
		<template v-for="item in footerItemData" :key="item.name">
			<div class="item" ref="footerItem" :data-name="item.name">
				<div class="icon" :style="{ backgroundImage: `url(${item.componentInfo.icon})` }"></div>
				<span>{{ item.componentInfo.title }}</span>
			</div>
		</template>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef, watch } from 'vue';
import { components, type ComponentNames } from './assets/ts/components';
import { myRouter } from './assets/ts/router';
import { myAlova } from './assets/ts/alova';
import LoginModal from './components/LoginModal.vue';

const footer = useTemplateRef<HTMLDivElement>("footer");
const isMouseInFooter = ref<boolean>(false);
const isFooterShow = ref<boolean>(false);
const isHidingFooter = ref<boolean>(false);
const isAuthenticated = ref<boolean>(!!localStorage.getItem('token'));
const loginModal = ref<InstanceType<typeof LoginModal> | null>(null);

const footerItemData = computed(() => {
	return Object.keys(components).map(key => {
		return {
			name: key,
			isActive: key,
			componentInfo: components[key as ComponentNames]
		}
	});
});

const _show = () => {
	footer.value?.classList.remove('hide');
	isFooterShow.value = true;
	isHidingFooter.value = false;

	// 取消待执行的隐藏计时，避免导航栏闪烁
	if (hideFooterTimer.value) {
		clearTimeout(hideFooterTimer.value);
		hideFooterTimer.value = null;
	}
}
const hideFooterTimer = ref<number | null>(null);

const _hide = () => {
	if (isFooterShow.value && !isHidingFooter.value) {
		isHidingFooter.value = true;

		if (hideFooterTimer.value) {
			clearTimeout(hideFooterTimer.value);
		}

		hideFooterTimer.value = window.setTimeout(() => {
			footer.value?.classList.add('hide');
			isFooterShow.value = false;
			isHidingFooter.value = false;
			hideFooterTimer.value = null;
		}, 3000);
	}
}

const handleFooter = (e: MouseEvent) => {
	// 桌面端宽屏下导航栏常驻，避免自动隐藏导致无法点击
	if (window.innerWidth > 768) {
		_show();
		return;
	}

	isMouseInFooter.value = e.clientY > window.innerHeight - 80;

	isMouseInFooter.value ? _show() : _hide();
}

const footerItem = useTemplateRef<HTMLDivElement[]>('footerItem');

// 根据当前路由同步底部导航高亮（登录后首次渲染、路由切换时均需要）
const syncActiveItem = () => {
	const currentRoutePath = myRouter.currentRoute.value.path.split('/')[1];
	const targetName = currentRoutePath === "" ? "realTimeMonitor" : currentRoutePath;

	footerItem.value?.forEach(item => {
		item.classList.toggle('active', item.dataset.name === targetName);
	});
}

watch(footerItem, (val) => {
	val?.forEach(item => {
		item.addEventListener('click', () => {
			const name = item.getAttribute('data-name');

			val?.forEach(item => {
				item.classList.remove('active');
			});
			item.classList.add('active');

			myRouter.push({
				path: `/${name === "realTimeMonitor" ? "" : name}`
			});
		});
	})
	syncActiveItem();
}, {
	flush: "post"
});

onMounted(async () => {
	// 路由切换后同步登录状态：登录成功后导航栏立即显示、登录弹层自动关闭
	myRouter.afterEach(() => {
		isAuthenticated.value = !!localStorage.getItem('token');
		syncActiveItem();
	});

	_show();
	// 桌面端宽屏下导航栏常驻，不启动自动隐藏
	if (window.innerWidth <= 768) {
		_hide();
	}

	window.addEventListener('mousemove', handleFooter);

	await myRouter.isReady();

	// 启动时同步"自动进入首页"设置：关闭后已登录用户回到登录页
	try {
		const response = await myAlova.Get<AlovaResponse<{ autoEnterHome: boolean }>>('/api/settings');
		if (response.code === 200) {
			localStorage.setItem('autoEnterHome', String(response.data.autoEnterHome));
			if (!response.data.autoEnterHome && localStorage.getItem('token') && myRouter.currentRoute.value.path !== '/login') {
				myRouter.replace('/login');
			}
		}
	} catch (error) {
		console.error('加载设置失败:', error);
	}

	syncActiveItem();
});

onUnmounted(() => {
	window.removeEventListener('mousemove', handleFooter);
});
</script>
