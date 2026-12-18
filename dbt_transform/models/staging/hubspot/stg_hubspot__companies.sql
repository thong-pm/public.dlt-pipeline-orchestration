with source as (
    {{ get_source_or_empty('hubspot', 'companies', {
        'hs_object_id': dbt.type_bigint(),
        'name': dbt.type_string(),
        'lifecyclestage': dbt.type_string(),
        'total_revenue': dbt.type_numeric()
    }) }}
),

renamed as (
    select
        cast(hs_object_id as {{ dbt.type_bigint() }}) as company_id,
        name as company_name,
        lifecyclestage as lifecycle_stage,
        cast(total_revenue as {{ dbt.type_numeric() }}) as total_revenue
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
    lifecycle_stage,
    total_revenue
from deduped
where _rn = 1
