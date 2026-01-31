-- Create the contact_submissions table
create table if not exists public.contact_submissions (
    id uuid default gen_random_uuid() primary key,
    created_at timestamptz default now() not null,
    first_name text not null,
    last_name text not null,
    email text not null,
    phone text,
    organization text,
    role text,
    interest text not null,
    message text,
    
    -- Ensure no null entries for required fields
    constraint first_name_not_empty check (char_length(trim(first_name)) > 0),
    constraint last_name_not_empty check (char_length(trim(last_name)) > 0),
    constraint email_not_empty check (char_length(trim(email)) > 0),
    constraint interest_not_empty check (char_length(trim(interest)) > 0)
);

-- Enable Row Level Security (RLS) for contact_submissions
alter table public.contact_submissions enable row level security;

-- Create a policy that allows anyone to insert into contact_submissions
create policy "Enable insert for everyone" 
on public.contact_submissions 
for insert 
to public, anon, authenticated 
with check (true);

-- Create the chapter_applications table
create table if not exists public.chapter_applications (
    id uuid default gen_random_uuid() primary key,
    created_at timestamptz default now() not null,
    full_name text not null,
    city text not null,
    email text not null,
    vision text not null,
    
    -- Ensure no null entries for required fields
    constraint full_name_not_empty check (char_length(trim(full_name)) > 0),
    constraint city_not_empty check (char_length(trim(city)) > 0),
    constraint email_not_empty check (char_length(trim(email)) > 0),
    constraint vision_not_empty check (char_length(trim(vision)) > 0)
);

-- Enable Row Level Security (RLS) for chapter_applications
alter table public.chapter_applications enable row level security;

-- Create a policy that allows anyone to insert into chapter_applications
create policy "Enable insert for everyone" 
on public.chapter_applications 
for insert 
to public, anon, authenticated 
with check (true);
