with source as (
    {{ get_source_data('hubspot', 'deals', 'seed_hubspot_deals', {
        'hs_object_id': dbt.type_bigint(),
        'dealname': dbt.type_string(),
        'dealstage': dbt.type_string(),
        'amount': dbt.type_numeric(),
        'deal_currency_code': dbt.type_string(),
        'hubspot_owner_id': dbt.type_bigint(),
        'num_notes': dbt.type_int(),
        'notes_last_updated': dbt.type_string(),
        'closed_won_reason': dbt.type_string(),
        'closedate': dbt.type_string(),
        'probability': dbt.type_numeric(),
        'hs_forecast_amount': dbt.type_numeric(),
        'hs_cost_of_goods_sold': dbt.type_numeric()
    }) }}
),

renamed as (
    select
        cast(hs_object_id as {{ dbt.type_bigint() }}) as deal_id,
        dealname as deal_name,
        dealstage as deal_stage,
        cast(amount as {{ dbt.type_numeric() }}) as amount,
        deal_currency_code as currency_code,
        hubspot_owner_id as owner_id,
        cast(num_notes as {{ dbt.type_int() }}) as num_notes,
        notes_last_updated as notes_last_updated_at,
        closed_won_reason,
        closedate as closed_at,
        cast(probability as {{ dbt.type_numeric() }}) as probability,
        cast(hs_forecast_amount as {{ dbt.type_numeric() }}) as forecast_amount,
        cast(hs_cost_of_goods_sold as {{ dbt.type_numeric() }}) as cost_of_goods_sold
    from source
),

deduped as (
    select
        *,
        row_number() over (
            partition by deal_id
            order by notes_last_updated_at desc, closed_at desc
        ) as _rn
    from renamed
)

select
    deal_id,
    deal_name,
    deal_stage,
    amount,
    currency_code,
    owner_id,
    num_notes,
    notes_last_updated_at,
    closed_won_reason,
    closed_at,
    probability,
    forecast_amount,
    cost_of_goods_sold
from deduped
where _rn = 1
