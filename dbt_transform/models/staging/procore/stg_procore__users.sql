with source as (
    select * from {{ source('procore', 'users') }}
),

renamed as (
    select
        cast(id as bigint) as user_id,
        name as user_name,
        first_name,
        last_name,
        email_address as email,
        is_active,
        job_title
    from source
),

deduped as (
    select
        *,
        row_number() over (
            partition by user_id
            order by user_id
        ) as _rn
    from renamed
)

select
    user_id,
    user_name,
    first_name,
    last_name,
    email,
    is_active,
    job_title
from deduped
where _rn = 1
