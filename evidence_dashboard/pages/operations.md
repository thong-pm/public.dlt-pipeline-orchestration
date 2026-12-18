---
title: "Operations & Catalog Analytics"
full_width: true
sidebar: never
hide_toc: true
hide_header: true
hide_breadcrumbs: true
---

<script>
  import DemoDisclaimer from '$lib/DemoDisclaimer.svelte';
  const DASHBOARD_DAY = new Date().toISOString().slice(0, 10);

  function formatDate(date) {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  }

  function getFormattedDateRange(filter, refStr) {
    const ref = new Date(refStr + 'T00:00:00');
    const endText = formatDate(ref);

    if (filter === 'mtd') {
      const start = new Date(ref.getFullYear(), ref.getMonth(), 1);
      return `${formatDate(start)} - ${endText}`;
    }
    if (filter === 'qtd') {
      const quarterMonth = Math.floor(ref.getMonth() / 3) * 3;
      const start = new Date(ref.getFullYear(), quarterMonth, 1);
      return `${formatDate(start)} - ${endText}`;
    }
    if (filter === 'ytd') {
      const start = new Date(ref.getFullYear(), 0, 1);
      return `${formatDate(start)} - ${endText}`;
    }
    return `All Time - ${endText}`;
  }

  let activeFilter = 'ytd';
  $: activeFilter = inputs?.time_filter || 'ytd';
  $: dateRangeText = getFormattedDateRange(activeFilter, DASHBOARD_DAY);

  function buildNavUrl(path) {
    if (!browser) return path;
    const cleanPath = path.endsWith('/') ? path : path + '/';
    const params = new URLSearchParams(window.location.search);
    const searchStr = params.toString().replace(/%2C/g, ',');
    const query = searchStr ? `?${searchStr}` : '';
    const basePath = typeof addBasePath === 'function' ? addBasePath(cleanPath) : cleanPath;
    return basePath + query;
  }

  onMount(() => {
    if (browser) {
      localStorage.setItem('evidence-theme', 'light');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  });
</script>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@500;600;700;800&display=swap');

  :global(:root) {
    --bg-color: #05070b;
    --surface-color: #ffffff; /* Reverted to white */
    --text-color: #2d3748; /* Reverted to dark */
    --text-secondary: #718096; /* Reverted to gray */
    --primary-color: #0d9488;
    --accent-color: #fbbf24;
    --border-color: #e2e8f0; /* Reverted to light border */
  }

  /* Hide the top navigation bar (which contains the Evidence logo) */
  :global(header) { display: none !important; }
  
  /* Hide the left sidebar navigation completely */
  :global(aside) { display: none !important; }
  
  /* Hide the "Built with Evidence" footer */
  :global(footer) { display: none !important; }
  
  /* Hide the default page title header to save vertical space */
  :global(h1) { display: none !important; }
  
  /* Hide the default Svelte breadcrumbs / Home link at the top of the page */
  :global(.breadcrumbs), :global(.breadcrumb) { display: none !important; }
  
  :global(.over-container), :global([class*="over-container"]) {
    display: none !important;
    height: 0 !important;
    min-height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
  }
  
  /* Set global background and text colors */
  :global(body) { 
    background-color: #0b111c !important; 
    overflow-y: auto !important; 
  }

  @media (min-width: 1024px) {
    :global(body) {
      overflow-y: hidden !important;
    }
  }
  
  :global(div[data-sveltekit-preload-data] > div.max-w-full) {
    padding-left: 0 !important;
    padding-right: 0 !important;
  }

  :global(main) { 
    background-color: #0b111c !important; 
    max-width: 100% !important; 
    margin: 0 !important;
    padding: 0 !important;
  }

  .cockpit-shell {
    display: flex;
    flex-direction: column;
    gap: 0;
    box-sizing: border-box;
  }

  @media (min-width: 1200px) {
    .cockpit-shell {
      min-height: 100vh;
    }
  }

  :global(.kpi-card) { container-type: inline-size; }
  :global(.kpi-label) { font-size: clamp(10px, 0.65vw, 11.5px) !important; }
  :global(.kpi-value) { font-size: clamp(20px, 1.4vw, 26px) !important; }
  :global(.kpi-foot) { font-size: clamp(10px, 0.62vw, 11.5px) !important; }
  :global(.chart-title) { font-size: clamp(12px, 0.78vw, 14px) !important; }
  :global(.src-pill) { font-size: 10px; font-weight: 700; padding: 0.1rem 0.45rem; border-radius: 999px; background: #f1f5f9; color: #64748b; white-space: nowrap; }

  /* Thin white border outline for all cards */
  :global(.bg-white) {
    outline: 1px solid rgba(255, 255, 255, 0.35) !important;
  }

  /* Apply Outfit font to headings, big metrics, and buttons */
  :global(h1), :global(h2), :global(h3), :global(h4), :global(h5), :global(h6), :global(button) {
    font-family: 'Outfit', sans-serif !important;
  }

  /* Apply Inter font to body elements, tables, values, and paragraphs */
  :global(body), :global(main), :global(div), :global(span), :global(p), :global(td), :global(th) {
    font-family: 'Inter', sans-serif !important;
  }

  /* Apply monospace font for code snippets */
  :global(code), :global(pre) {
    font-family: ui-monospace, SFMono-Regular, Consolas, monospace !important;
  }

  /* Style Dropdown slicer controls to ALWAYS have solid WHITE background, fixed width & text truncation */
  :global(div.dropdown-container),
  :global(.evidence-dropdown),
  :global(div[class*="dropdown"]),
  :global(button[role="combobox"]),
  :global(.relative > button),
  :global(select) {
    background-color: #ffffff !important;
    background: #ffffff !important;
    color: #2d3748 !important;
    border: 1px solid #cbd5e1 !important;
    border-radius: 4px !important;
    font-family: 'Outfit', sans-serif !important;
    font-size: 10px !important;
    font-weight: 600 !important;
    height: 26px !important;
    width: 210px !important;
    min-width: 190px !important;
    max-width: 260px !important;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05) !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 0 0.5rem !important;
    box-sizing: border-box !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    cursor: pointer !important;
  }
</style>

<!-- SQL Queries -->

```sql bu_list
select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${inputs.region.value} or (select null where 0) in ${inputs.region.value} or cast(region_id as text) in ${inputs.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)
```

```sql region_list
select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${inputs.business_unit.value} or (select null where 0) in ${inputs.business_unit.value} or cast(business_unit_id as text) in ${inputs.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)
```

```sql kpi_active_projects
select count(distinct project_id) as active_projects
from analytics.dim_projects
where is_active = true
```

```sql kpi_completion_rate
select
    coalesce(count(case when is_active = false then 1 end) * 1.0 / nullif(count(*), 0), 0) as completion_rate
from analytics.dim_projects
where created_at >= case
    when '${inputs.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${inputs.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${inputs.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
```

```sql kpi_total_catalog_value
select avg(price) as avg_price
from analytics.dim_products
```

```sql kpi_total_variants
select count(*) as total_variants
from analytics.dim_products
```

```sql detailed_projects
select
    project_number,
    project_name,
    company_name,
    case when is_active = true then '🟢 Active' else '⚪ Completed' end as status
from analytics.dim_projects
where created_at >= case
    when '${inputs.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${inputs.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${inputs.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
order by status asc, project_name asc
```

```sql vendor_matrix
select
    vendor,
    avg(price) as average_price
from analytics.dim_products
where created_at >= case
    when '${inputs.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${inputs.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${inputs.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
group by all
order by average_price desc
```

```sql cockpit_summary
select
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(wip_value), 0) as wip_value
from analytics.fct_executive_cockpit
where month_date >= case
    when '${inputs.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${inputs.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${inputs.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${inputs.business_unit.value} or (select null where 0) in ${inputs.business_unit.value} or cast(business_unit_id as text) in ${inputs.business_unit.value})
and ('%' in ${inputs.region.value} or (select null where 0) in ${inputs.region.value} or cast(region_id as text) in ${inputs.region.value})
```

<!-- UI Layout -->

<div class="cockpit-shell">
<DashboardHeader activePage="operations" compact={true} {buildNavUrl}>
  <div class="flex items-center gap-1.5">
    <span class="text-xs font-medium text-slate-300">Operations & Product Catalog</span>
    <DemoDisclaimer title="Operations & Product Catalog" description="Procore contract delivery, job costing margins, project progress, and Shopify product performance." />
  </div>
  <div slot="filters" class="flex flex-wrap items-center gap-2">
    <GlobalSingleSelect name="time_filter" defaultValue="ytd" />
    <div class="text-[10px] text-slate-200 font-semibold bg-slate-800/80 border border-slate-700/70 px-2.5 py-1 rounded-md flex items-center gap-1.5 whitespace-nowrap">
      <span class="text-slate-400">📅</span> {dateRangeText}
    </div>
    <GlobalMultiSelect name="business_unit" title="Business Unit" data={bu_list} valueColumn="business_unit_id" labelColumn="business_unit" />
    <GlobalMultiSelect name="region" title="Region" data={region_list} valueColumn="region_id" labelColumn="region" />
  </div>
</DashboardHeader>

<!-- Main 80/20 Split: Left Analytics (80%) | Right Diagnostic Copilot (20%) -->
<div class="grid grid-cols-1 lg:grid-cols-[4fr_1fr] gap-5 flex-1 min-h-0" style="padding: 1.75rem 8rem 3rem 8rem;">
<div class="flex flex-col gap-4 min-w-0">

<!-- Row 1: Operations KPIs -->
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
  
  <!-- KPI 1: Project Completion Rate -->
  <div class="kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#1D5F60] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md">
    <div>
      <div class="flex justify-between items-center">
        <span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Project Completion Rate</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#1D5F60]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h2 class="kpi-value font-extrabold mt-0.5 text-gray-800">
        <Value data={kpi_completion_rate} column=completion_rate fmt="pct1" />
      </h2>
    </div>
    <div class="kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1">Ratio of completed jobs in date range</div>
  </div>

  <!-- KPI 2: Active Projects -->
  <div class="kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#264773] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md">
    <div>
      <div class="flex justify-between items-center">
        <span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Ongoing Active Projects</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#264773]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      </div>
      <h2 class="kpi-value font-extrabold mt-0.5 text-gray-800">
        <Value data={kpi_active_projects} column=active_projects />
      </h2>
    </div>
    <div class="kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1">Active builds tracked in Procore</div>
  </div>

  <!-- KPI 3: Average Variant Catalog Price -->
  <div class="kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#7B8DA6] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md">
    <div>
      <div class="flex justify-between items-center">
        <span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Avg Variant Pricing</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#7B8DA6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h2 class="kpi-value font-extrabold mt-0.5 text-gray-800">
        <Value data={kpi_total_catalog_value} column=avg_price fmt=usd />
      </h2>
    </div>
    <div class="kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1">Mean price of Shopify variants</div>
  </div>

  <!-- KPI 4: Total Variants Registered -->
  <div class="kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#7B8DA6] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md">
    <div>
      <div class="flex justify-between items-center">
        <span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Shopify Variant Count</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#7B8DA6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>
      <h2 class="kpi-value font-extrabold mt-0.5 text-gray-800">
        <Value data={kpi_total_variants} column=total_variants />
      </h2>
    </div>
    <div class="kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1">Total unique variants registered</div>
  </div>

</div>

<!-- Row 2: Capacity & Catalog Charts -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2.5">
  
  <div class="bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto overflow-hidden flex flex-col justify-start">
    <div class="flex items-center gap-1.5 mb-1.5">
      <span class="chart-title font-bold text-gray-700">Detailed Procore Projects List</span>
      <Info description="Lists individual projects managed in Procore with their numbers, names, client names, and active status." />
      <span class="src-pill">Procore</span>
    </div>
    <DataTable data={detailed_projects} search={false} rows={5} rowNumbers={false}>
      <Column id="project_number" label="Number" />
      <Column id="project_name" label="Project Name" />
      <Column id="company_name" label="Client" />
      <Column id="status" label="Status" />
    </DataTable>
  </div>

  <div class="bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto overflow-hidden flex flex-col justify-start">
    <div class="flex items-center gap-1.5 mb-1.5">
      <span class="chart-title font-bold text-gray-700">Shopify Average Variant Price by Vendor</span>
      <Info description="Computes the average catalog price of all product variants registered under each Shopify vendor brand." />
      <span class="src-pill">Shopify</span>
    </div>
    <BarChart
        data={vendor_matrix}
        x=vendor
        y=average_price
        swapXY=true
        fillOpacity=0.9
        yFmt="usd0"
        labels={true}
        labelFmt="usd0"
        labelColor="#383D40"
        labelPosition="outside"
        colorPalette={['#264773']}
        height={210}
        echartsOptions={{
            xAxis: { splitNumber: 3 },
            grid: { top: 25, bottom: 15, left: 40, right: 45 }
        }}
    />
  </div>

</div>
</div>

<!-- Right 20%: Diagnostic Copilot Sidebar -->
<div class="min-w-0 h-full">
  <CockpitDiagnosticAiCard summaryData={cockpit_summary} pageName="Operations & Vendors" sidebar={true} />
</div>
</div>
</div>
