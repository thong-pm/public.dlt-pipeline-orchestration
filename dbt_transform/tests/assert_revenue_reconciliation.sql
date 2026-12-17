with staging_xero as (
    select coalesce(sum(total_amount), 0) as total_rev
    from {{ ref('stg_xero__invoices') }}
    where invoice_status in ('PAID', 'AUTHORISED')
),
staging_shopify as (
    select coalesce(sum(total_amount), 0) as total_rev
    from {{ ref('stg_shopify__orders') }}
    where total_amount > 0
),
backfill as (
    select coalesce(sum(revenue_amount), 0) as total_rev
    from {{ ref('int_revenue_backfill') }}
),
expected_source_total as (
    select x.total_rev + s.total_rev + b.total_rev as total_rev
    from staging_xero x
    cross join staging_shopify s
    cross join backfill b
),
fct_revenue_total as (
    select coalesce(sum(revenue_amount), 0) as total_rev
    from {{ ref('fct_revenue') }}
),
cockpit_total as (
    select coalesce(sum(total_billed_revenue), 0) as total_rev
    from {{ ref('fct_executive_cockpit') }}
),
checks as (
    select
        'staging_to_fct_revenue' as check_name,
        e.total_rev as expected_revenue,
        f.total_rev as actual_revenue,
        abs(e.total_rev - f.total_rev) as diff
    from expected_source_total e
    cross join fct_revenue_total f

    union all

    select
        'fct_revenue_to_cockpit' as check_name,
        f.total_rev as expected_revenue,
        c.total_rev as actual_revenue,
        abs(f.total_rev - c.total_rev) as diff
    from fct_revenue_total f
    cross join cockpit_total c
)

select *
from checks
where diff > 0.01
