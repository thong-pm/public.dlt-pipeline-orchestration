<script>
  import { goto } from '$app/navigation';

  export let activePage = 'overview';
  export let companyName = 'Your Company';
  export let buildNavUrl = (path) => path;
  export let compact = false;

  const NAV_ITEMS = [
    { id: 'overview', path: '/overview', label: 'Overview Cockpit' },
    { id: 'sales', path: '/sales', label: 'Sales & Win-Loss' },
    { id: 'operations', path: '/operations', label: 'Operations & Vendors' }
  ];
</script>

<div class={compact ? 'flex flex-col gap-3 w-full bg-[#141e30] border-b border-slate-700/60 px-6 py-3.5 shadow-sm' : 'flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-1.5 mb-1'}>
  <div class="flex flex-col items-start gap-0.5 leading-tight">
    <div class="text-white text-sm font-extrabold tracking-wide uppercase">
      {companyName}
    </div>
    <slot />
  </div>

  <div class={compact ? 'flex flex-wrap items-center justify-between gap-2 w-full' : 'flex flex-wrap items-center gap-1.5'}>
    <div class="inline-flex flex-wrap items-center gap-1 bg-slate-800/80 border border-slate-700/70 p-1 rounded-lg" role="navigation" aria-label="Dashboard pages">
      {#each NAV_ITEMS as item}
        <button
          type="button"
          on:click={() => goto(buildNavUrl(item.path))}
          aria-current={activePage === item.id ? 'page' : undefined}
          class={activePage === item.id
            ? 'px-3 py-1 rounded-md bg-[#0d9488] text-white text-[11px] font-bold shadow-sm transition-all cursor-pointer'
            : 'px-3 py-1 rounded-md bg-transparent text-slate-300 hover:text-white hover:bg-slate-700/60 text-[11px] font-semibold transition-all cursor-pointer'}
        >
          {item.label}
        </button>
      {/each}
    </div>
    <slot name="filters" />
  </div>
</div>
