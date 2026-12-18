with source as (
    {{ get_source_data('hubspot', 'contacts', 'seed_hubspot_contacts', {
        'hs_object_id': dbt.type_bigint(),
        'email': dbt.type_string(),
        'firstname': dbt.type_string(),
        'lastname': dbt.type_string(),
        'closedate': dbt.type_string()
    }) }}
),

renamed as (
    select
        cast(hs_object_id as {{ dbt.type_bigint() }}) as contact_id,
        email,
        firstname as first_name,
        lastname as last_name,
        closedate as closed_at
    from source
),

deduped as (
    select
        *,
        row_number() over (
            partition by contact_id
            order by closed_at desc
        ) as _rn
    from renamed
)

select
    contact_id,
    email,
    first_name,
    last_name,
    closed_at
from deduped
where _rn = 1
