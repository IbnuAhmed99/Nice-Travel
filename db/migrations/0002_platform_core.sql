-- 0002_platform_core.sql
-- Nice Travel affiliate, analytics, supplier pricing and payment foundation.
-- Safe additive migration; run against the NICE PLC production branch.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS organizations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, slug text NOT NULL UNIQUE,
 default_currency char(3) NOT NULL DEFAULT 'ETB', created_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO organizations(name,slug,default_currency) VALUES ('NICE PLC','nice-travel','ETB') ON CONFLICT(slug) DO NOTHING;

CREATE TABLE IF NOT EXISTS platform_settings (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 setting_key text NOT NULL, setting_value jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(),
 updated_by uuid, UNIQUE(organization_id,setting_key)
);
INSERT INTO platform_settings(organization_id,setting_key,setting_value)
SELECT id,'affiliate.commission_per_qualified_customer','2000'::jsonb FROM organizations WHERE slug='nice-travel'
ON CONFLICT(organization_id,setting_key) DO NOTHING;
INSERT INTO platform_settings(organization_id,setting_key,setting_value)
SELECT id,'affiliate.commission_currency','"ETB"'::jsonb FROM organizations WHERE slug='nice-travel'
ON CONFLICT(organization_id,setting_key) DO NOTHING;
INSERT INTO platform_settings(organization_id,setting_key,setting_value)
SELECT id,'supplier.default_markup_percent','10'::jsonb FROM organizations WHERE slug='nice-travel'
ON CONFLICT(organization_id,setting_key) DO NOTHING;
INSERT INTO platform_settings(organization_id,setting_key,setting_value)
SELECT id,'supplier.refresh_interval_minutes','50'::jsonb FROM organizations WHERE slug='nice-travel'
ON CONFLICT(organization_id,setting_key) DO NOTHING;

CREATE TABLE IF NOT EXISTS users (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 email text NOT NULL, full_name text NOT NULL, phone text, password_hash text,
 account_type text NOT NULL DEFAULT 'customer' CHECK(account_type IN ('admin','staff','partner','customer')),
 status text NOT NULL DEFAULT 'active' CHECK(status IN ('invited','active','suspended','pending_verification')),
 email_verified_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(organization_id,email)
);
CREATE INDEX IF NOT EXISTS users_org_type_idx ON users(organization_id,account_type,status);

CREATE TABLE IF NOT EXISTS affiliate_partners (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 user_id uuid NOT NULL UNIQUE REFERENCES users(id), referral_code text NOT NULL UNIQUE,
 commission_override numeric(14,2), commission_currency char(3) NOT NULL DEFAULT 'ETB',
 payout_details jsonb NOT NULL DEFAULT '{}'::jsonb,
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','paused','rejected')),
 joined_at timestamptz NOT NULL DEFAULT now(), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS referral_attributions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 partner_id uuid NOT NULL REFERENCES affiliate_partners(id), customer_user_id uuid REFERENCES users(id),
 customer_email text, referral_code text NOT NULL, attributed_at timestamptz NOT NULL DEFAULT now(),
 attribution_source text, landing_path text, ip_hash text, user_agent text,
 UNIQUE(partner_id,customer_user_id)
);
CREATE INDEX IF NOT EXISTS referral_partner_time_idx ON referral_attributions(partner_id,attributed_at DESC);
CREATE TABLE IF NOT EXISTS affiliate_commissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 partner_id uuid NOT NULL REFERENCES affiliate_partners(id), attribution_id uuid NOT NULL UNIQUE REFERENCES referral_attributions(id),
 amount numeric(14,2) NOT NULL CHECK(amount>=0), currency char(3) NOT NULL DEFAULT 'ETB',
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','paid','reversed')),
 qualified_at timestamptz, approved_at timestamptz, paid_at timestamptz, payout_reference text,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS affiliate_commissions_status_idx ON affiliate_commissions(organization_id,status);

CREATE TABLE IF NOT EXISTS customers (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 user_id uuid REFERENCES users(id), full_name text NOT NULL, email text, phone text,
 preferred_language text NOT NULL DEFAULT 'en', created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS customer_events (
 id bigserial PRIMARY KEY, organization_id uuid NOT NULL REFERENCES organizations(id),
 user_id uuid REFERENCES users(id), anonymous_id text, event_name text NOT NULL,
 page_path text, referrer text, source text, medium text, campaign text, partner_code text,
 metadata jsonb NOT NULL DEFAULT '{}'::jsonb, ip_hash text, user_agent text,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS customer_events_time_idx ON customer_events(organization_id,created_at DESC);
CREATE INDEX IF NOT EXISTS customer_events_name_idx ON customer_events(organization_id,event_name);

CREATE TABLE IF NOT EXISTS travel_packages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 title jsonb NOT NULL, slug text NOT NULL, description jsonb NOT NULL DEFAULT '{}'::jsonb,
 category text NOT NULL CHECK(category IN ('holiday','umrah','business','other')),
 base_price numeric(14,2), currency char(3) NOT NULL DEFAULT 'ETB', is_published boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(organization_id,slug)
);
CREATE TABLE IF NOT EXISTS bookings (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 customer_id uuid REFERENCES customers(id), booking_reference text NOT NULL,
 service_type text NOT NULL CHECK(service_type IN ('flight','holiday','visa','umrah','other')),
 status text NOT NULL DEFAULT 'enquiry' CHECK(status IN ('enquiry','pending','confirmed','cancelled','completed')),
 travel_start_date date, travel_end_date date, total_amount numeric(14,2), currency char(3) NOT NULL DEFAULT 'ETB',
 created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(organization_id,booking_reference)
);
CREATE TABLE IF NOT EXISTS payments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 booking_id uuid REFERENCES bookings(id), customer_user_id uuid REFERENCES users(id),
 amount numeric(14,2) NOT NULL CHECK(amount>0), currency char(3) NOT NULL,
 provider text NOT NULL DEFAULT 'chapa', status text NOT NULL DEFAULT 'pending'
 CHECK(status IN ('pending','paid','failed','refunded')),
 tx_ref text NOT NULL UNIQUE, provider_reference text, checkout_url text,
 verified_at timestamptz, raw_response jsonb, created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS supplier_sources (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 name text NOT NULL, source_type text NOT NULL CHECK(source_type IN ('api','authorized_feed','manual_import','scraper')),
 base_url text, credential_ref text, refresh_interval_minutes integer NOT NULL DEFAULT 50 CHECK(refresh_interval_minutes BETWEEN 5 AND 1440),
 markup_percent numeric(7,3) NOT NULL DEFAULT 10 CHECK(markup_percent BETWEEN 0 AND 1000),
 is_enabled boolean NOT NULL DEFAULT false, last_checked_at timestamptz, last_success_at timestamptz,
 last_error text, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS supplier_products (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL REFERENCES organizations(id),
 source_id uuid NOT NULL REFERENCES supplier_sources(id) ON DELETE CASCADE,
 external_id text, service_type text NOT NULL, title text NOT NULL, description text,
 supplier_price numeric(14,2) NOT NULL, sell_price numeric(14,2) NOT NULL,
 currency char(3) NOT NULL, availability jsonb NOT NULL DEFAULT '{}'::jsonb,
 source_updated_at timestamptz, fetched_at timestamptz NOT NULL DEFAULT now(),
 is_available boolean NOT NULL DEFAULT true, UNIQUE(source_id,external_id)
);
CREATE INDEX IF NOT EXISTS supplier_products_public_idx ON supplier_products(organization_id,service_type,is_available);
CREATE TABLE IF NOT EXISTS supplier_price_history (
 id bigserial PRIMARY KEY, product_id uuid NOT NULL REFERENCES supplier_products(id) ON DELETE CASCADE,
 supplier_price numeric(14,2) NOT NULL, sell_price numeric(14,2) NOT NULL,
 markup_percent numeric(7,3) NOT NULL, currency char(3) NOT NULL, fetched_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS supplier_sync_runs (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), source_id uuid NOT NULL REFERENCES supplier_sources(id),
 status text NOT NULL CHECK(status IN ('running','success','failed')), started_at timestamptz NOT NULL DEFAULT now(),
 finished_at timestamptz, items_seen integer NOT NULL DEFAULT 0, error_message text
);

CREATE TABLE IF NOT EXISTS audit_logs (
 id bigserial PRIMARY KEY, organization_id uuid NOT NULL REFERENCES organizations(id),
 actor_user_id uuid REFERENCES users(id), action text NOT NULL, entity_type text NOT NULL,
 entity_id uuid, metadata jsonb NOT NULL DEFAULT '{}'::jsonb, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS audit_logs_org_created_idx ON audit_logs(organization_id,created_at DESC);
