with source as (
    select * from {{ source('procore', 'companies') }}
),

renamed as (
    select
        cast(id as bigint) as company_id,
        name as company_name,
        is_active,
        my_company as is_my_company
    from source
),

deduped as (
    select
        *,
        row_number() over (
            partition by company_id
            order by company_id
        ) as _rn
    from renamed
)

select
    company_id,
    company_name,
    is_active,
    is_my_company
from deduped
where _rn = 1
