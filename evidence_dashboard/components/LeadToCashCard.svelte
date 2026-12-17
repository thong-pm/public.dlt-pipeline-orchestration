<script>
  export let title = 'Lead to Cash Cycle Time (Days)';
  export let source = 'HubSpot / Xero';
  export let rows = []; // [{ business_unit, avg_days }]

  let hoverIdx = null;

  $: items = Array.from(rows || []);
  $: maxVal = Math.max(1, ...items.map((r) => Number(r.avg_days) || 0));
  $: overallAvg = items.length
    ? items.reduce((acc, r) => acc + (Number(r.avg_days) || 0), 0) / items.length
    : 0;
  $: fastest = items.length
    ? items.reduce((min, r) => ((Number(r.avg_days) || 0) < (Number(min.avg_days) || 0) ? r : min), items[0])
    : null;
</script>

<style>
  .panel-card {
    container-type: inline-size;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    height: 100%;
    gap: 0.45rem;
  }
  .card-head {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 0.45rem;
  }
  .ct-title {
    font-size: clamp(12px, 2.2cqi, 14px);
    font-weight: 700;
    color: #374151;
  }
  .src-badge {
    font-size: clamp(9.5px, 1.6cqi, 10.5px);
    font-weight: 700;
    padding: 0.12rem 0.45rem;
    border-radius: 999px;
    background: #f1f5f9;
    color: #64748b;
    white-space: nowrap;
  }
  .summary-strip {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.6rem;
    border-bottom: 1px solid #f1f5f9;
    padding-bottom: 0.4rem;
  }
  .stat-pill {
    font-size: clamp(11px, 1.9cqi, 12.5px);
    color: #475569;
  }
  .stat-pill b {
    color: #0f172a;
    font-size: clamp(12px, 2.2cqi, 14px);
  }
  .col-head {
    display: flex;
    justify-content: space-between;
    font-size: clamp(9.5px, 1.6cqi, 11px);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #94a3b8;
  }
  .bars {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    flex: 1;
    justify-content: center;
  }
  .bar-row {
    position: relative;
    display: grid;
    grid-template-columns: minmax(120px, 34%) 1fr 72px;
    align-items: center;
    gap: 0.65rem;
    padding: 0.2rem 0.25rem;
    border-radius: 6px;
    cursor: default;
  }
  .bar-row:hover { background: #f8fafc; }
  .bu-name {
    font-size: clamp(11px, 2cqi, 13px);
    font-weight: 600;
    color: #334155;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .track {
    height: 10px;
    background: #f1f5f9;
    border-radius: 999px;
    overflow: hidden;
  }
  .fill-bar {
    height: 100%;
    background: #264773;
    border-radius: 999px;
    transition: width 0.2s ease;
  }
  .val-col {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.3rem;
    font-size: clamp(11.5px, 2cqi, 13px);
    font-weight: 700;
    color: #0f172a;
  }
  .days-pill {
    font-size: clamp(9.5px, 1.6cqi, 11px);
    font-weight: 700;
    padding: 0.06rem 0.35rem;
    border-radius: 999px;
    background: #e0f2fe;
    color: #0369a1;
  }
  .tip {
    position: absolute;
    right: 0;
    top: -28px;
    background: #0f172a;
    color: #ffffff;
    font-size: 11px;
    font-weight: 600;
    padding: 0.22rem 0.55rem;
    border-radius: 5px;
    white-space: nowrap;
    pointer-events: none;
    z-index: 30;
    box-shadow: 0 4px 10px rgba(15, 23, 42, 0.25);
  }
  .empty {
    font-size: 12px;
    color: #94a3b8;
    text-align: center;
    padding: 1rem 0;
  }
</style>

<div class="panel-card">
  <div class="card-head">
    <span class="ct-title">{title}</span>
    <slot name="info" />
    <span class="src-badge">{source}</span>
  </div>
  <div class="summary-strip">
    <div class="stat-pill">Overall Avg: <b>{overallAvg.toFixed(1)} Days</b></div>
    {#if fastest}
      <div class="stat-pill">Fastest: <b style="color:#0d9488;">{Math.round(Number(fastest.avg_days) || 0)}d</b> ({fastest.business_unit})</div>
    {/if}
  </div>
  <div class="col-head">
    <span>Business Unit</span>
    <span>Avg Cycle Time</span>
  </div>
  {#if items.length === 0}
    <div class="empty">No cycle time data for selected filters</div>
  {:else}
    <div class="bars">
      {#each items as r, idx}
        {@const days = Number(r.avg_days) || 0}
        {@const pct = Math.max(4, Math.min(100, (days / maxVal) * 100))}
        <div
          class="bar-row"
          role="listitem"
          on:mouseenter={() => (hoverIdx = idx)}
          on:mouseleave={() => (hoverIdx = null)}
        >
          <span class="bu-name" title={r.business_unit}>{r.business_unit}</span>
          <div class="track">
            <div class="fill-bar" style="width: {pct}%;"></div>
          </div>
          <div class="val-col">
            <span>{Math.round(days)}</span>
            <span class="days-pill">days</span>
          </div>
          {#if hoverIdx === idx}
            <div class="tip">{r.business_unit}: {days.toFixed(1)} days avg</div>
          {/if}
        </div>
      {/each}
    </div>
  {/if}
</div>
