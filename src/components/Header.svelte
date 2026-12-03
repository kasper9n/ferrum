<script lang="ts">
	import { is_mac } from '#lib/data.svelte.ts'
	import { queue_visible } from '#lib/queue.ts'
	import { modals } from './Modal.svelte'

	interface Props {
		title: string
		subtitle: string
		description: string | undefined
	}
	let { title, subtitle, description }: Props = $props()
</script>

<div class="relative px-5 pt-3 pb-2">
	<div
		class="absolute top-0 left-0 h-10 w-full"
		class:dragbar={modals.count === 0 && is_mac}
		class:queue-visible={$queue_visible}
	></div>
	<div class="m-0 flex items-end justify-between pb-0.5">
		<h3 class="text-[19px] leading-none font-medium">{title}</h3>
		<div class="text-[13px] leading-4 font-medium opacity-70">{subtitle}</div>
	</div>
	{#if description}
		<div class="mt-1.5 text-sm text-[13px] opacity-70">{description}</div>
	{/if}
</div>

<style>
	.dragbar {
		-webkit-app-region: drag;
	}
	.queue-visible {
		width: calc(100% - var(--right-sidebar-width));
	}
</style>
