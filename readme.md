#K Reservation


## Data Structure

--- User ---
- id
- name
- email
- telephone
- password
- timestamps

--- Role ---
- id
- key
- name
- description
- timestamps


--- Permision ---
- id
- key
- name
- description
- timestamps


--- Platform ---
- id
- owner_id
- name
- description
- logo

--- Platform Category ---
- id
- name
- description
- type
- timestamps

--- Refresh Token ---
- id
- user_id
- platform_id
- token
- expires_at
- timestamps


--- User On Role On Platform ---
- id
- user_id
- role_id
- permision_id
- timestamps

--- User On Permision On Platform ---
- id
- user_id
- permision_id
- platform_id
- timestamps


--- User On Platform ---
- id
- platform_id
- timestamps

--- Guest ---
- id
- name
- email
- telephone
- timestamps

--- Reservation ---
- id
- platform_id
- guest_id
- reserve_start_at
- reserve_end_at
- time
- timestamps
