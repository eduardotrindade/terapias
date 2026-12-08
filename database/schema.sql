-- ============================================================================
-- SaaS Terapêuticas - Database Schema (PostgreSQL / Supabase)
-- ============================================================================

create extension if not exists "uuid-ossp";

create table public.professionals (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid references auth.users(id) on delete cascade,
    full_name varchar(255) not null,
    email varchar(255) unique not null,
    crp_or_license varchar(50) not null,
    specialty varchar(100),
    subscription_plan varchar(50) default 'pro',
    subscription_status varchar(50) default 'active',
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table public.clients (
    id uuid primary key default uuid_generate_v4(),
    professional_id uuid references public.professionals(id) on delete cascade not null,
    full_name varchar(255) not null,
    email varchar(255),
    phone varchar(50),
    birth_date date,
    notes text,
    status varchar(50) default 'active',
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table public.tools (
    id uuid primary key default uuid_generate_v4(),
    slug varchar(100) unique not null,
    title varchar(255) not null,
    category varchar(100) not null,
    description text not null,
    instructions text not null,
    config_schema jsonb default '{}'::jsonb,
    questions_schema jsonb not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table public.tool_assignments (
    id uuid primary key default uuid_generate_v4(),
    professional_id uuid references public.professionals(id) on delete cascade not null,
    client_id uuid references public.clients(id) on delete cascade not null,
    tool_id uuid references public.tools(id) on delete cascade not null,
    token varchar(64) unique not null,
    custom_title varchar(255),
    custom_instructions text,
    status varchar(50) default 'pending',
    expires_at timestamp with time zone,
    completed_at timestamp with time zone,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table public.tool_responses (
    id uuid primary key default uuid_generate_v4(),
    assignment_id uuid references public.tool_assignments(id) on delete cascade not null,
    responses_data jsonb not null,
    session_notes text,
    submitted_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table public.ai_insights (
    id uuid primary key default uuid_generate_v4(),
    response_id uuid references public.tool_responses(id) on delete cascade not null,
    professional_id uuid references public.professionals(id) on delete cascade not null,
    clinical_summary text not null,
    emotional_patterns jsonb default '[]'::jsonb,
    suggested_interventions jsonb default '[]'::jsonb,
    risk_indicators jsonb default '[]'::jsonb,
    generated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

