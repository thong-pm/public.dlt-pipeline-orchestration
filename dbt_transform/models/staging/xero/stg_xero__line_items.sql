with source as (
    select * from {{ source('xero', 'invoices__line_items') }}
),

renamed as (
    select
        line_item_id,
        _dlt_root_id as invoice_dlt_id,
        description,
        cast(unit_amount as numeric) as unit_price,
        cast(tax_amount as numeric) as tax_amount,
        cast(line_amount as numeric) as line_amount,
        cast(quantity as numeric) as quantity,
        account_code,
        item_code
    from source
),

deduped as (
    select
        *,
        row_number() over (
            partition by line_item_id, invoice_dlt_id
            order by line_item_id
        ) as _rn
    from renamed
)

select
    line_item_id,
    invoice_dlt_id,
    description,
    unit_price,
    tax_amount,
    line_amount,
    quantity,
    account_code,
    item_code
from deduped
where _rn = 1
