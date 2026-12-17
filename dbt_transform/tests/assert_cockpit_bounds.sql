select
    executive_cockpit_key,
    month_date,
    business_unit,
    region,
    total_billed_revenue,
    overdue_invoices_count,
    wip_value
from {{ ref('fct_executive_cockpit') }}
where total_billed_revenue < 0
   or overdue_invoices_count < 0
   or wip_value < 0
