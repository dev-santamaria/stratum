-- ============================================================================
-- STRATUM RESEARCH PLATFORM — SUPABASE POSTGRES HARDENING MIGRATION
-- 1. Automatic updated_at trigger function & triggers (64 tables)
-- 2. Frappe-style atomic Naming Series allocator: public.next_naming_series()
-- 3. pgvector HNSW semantic index on graph_nodes.embedding
-- 4. Full-Text Search (GIN tsvector) & Trigram (pg_trgm) search indexes
-- 5. Idempotent domain & Frappe Submittable CHECK constraints (26 DocTypes)
-- 6. Row-Level Security (RLS) lock-down across all 115 public tables
-- ============================================================================

-- 1. Automatic updated_at Trigger Function (SECURITY INVOKER, pinned search_path)
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;--> statement-breakpoint

REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM PUBLIC, anon, authenticated;--> statement-breakpoint

DO $$
DECLARE
  tbl text;
  tables_with_updated_at text[] := ARRAY[
    'countries',
    'currencies',
    'regulatory_jurisdictions',
    'trade_corridors',
    'accounts',
    'members',
    'organizations',
    'sessions',
    'users',
    'verifications',
    'naming_series',
    'roles',
    'panels',
    'qualitative_sessions',
    'research_projects',
    'respondents',
    'survey_quotas',
    'surveys',
    'poll_series',
    'polls',
    'graph_edges',
    'market_insights',
    'deal_opportunities',
    'deal_rooms',
    'distributor_profiles',
    'field_agents',
    'field_campaigns',
    'blog_comments',
    'blog_posts',
    'editorial_authors',
    'research_briefs',
    'research_reports',
    'auctions',
    'catalog_products',
    'market_listings',
    'order_shipments',
    'orders',
    'product_reviews',
    'product_variants',
    'shipping_addresses',
    'shopping_carts',
    'tested_products',
    'vendor_stores',
    'escrow_accounts',
    'invoices',
    'organization_subscriptions',
    'payment_transactions',
    'subscription_plans',
    'consultation_inquiries',
    'job_applications',
    'job_postings',
    'webhook_endpoints',
    'departments',
    'workforce_profiles',
    'volunteer_hours_logs',
    'announcements',
    'research_papers',
    'research_paper_reviews',
    'research_paper_comments',
    'workspace_tasks',
    'conversations',
    'notification_preferences',
    'ethics_approvals',
    'consent_forms'
  ];
BEGIN
  FOREACH tbl IN ARRAY tables_with_updated_at
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated_at ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();',
      tbl,
      tbl
    );
  END LOOP;
END $$;--> statement-breakpoint

-- 2. Frappe-Style Atomic Naming Series Allocator
CREATE OR REPLACE FUNCTION public.next_naming_series(
  p_series_key text,
  p_org_id text DEFAULT NULL
)
RETURNS text
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_row public.naming_series%ROWTYPE;
  v_now timestamptz := NOW();
  v_period_key text;
  v_next_seq integer;
  v_prefix text;
BEGIN
  SELECT *
  INTO v_row
  FROM public.naming_series
  WHERE series_key = p_series_key
    AND is_active = true
    AND (
      (p_org_id IS NOT NULL AND organization_id = p_org_id)
      OR organization_id IS NULL
    )
  ORDER BY CASE WHEN organization_id IS NOT NULL THEN 0 ELSE 1 END
  LIMIT 1
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Active naming series not found for key: %', p_series_key;
  END IF;

  IF v_row.reset_period = 'YEARLY' THEN
    v_period_key := to_char(v_now AT TIME ZONE 'UTC', 'YYYY');
  ELSIF v_row.reset_period = 'MONTHLY' THEN
    v_period_key := to_char(v_now AT TIME ZONE 'UTC', 'YYYY-MM');
  ELSE
    v_period_key := 'NEVER';
  END IF;

  IF v_row.reset_period <> 'NEVER' AND (v_row.last_reset_key IS DISTINCT FROM v_period_key) THEN
    v_next_seq := 1;
  ELSE
    v_next_seq := v_row.current_sequence + 1;
  END IF;

  UPDATE public.naming_series
  SET current_sequence = v_next_seq,
      last_reset_key = v_period_key,
      updated_at = v_now
  WHERE id = v_row.id;

  v_prefix := v_row.prefix_template;
  v_prefix := replace(v_prefix, '.YYYY.', to_char(v_now AT TIME ZONE 'UTC', 'YYYY'));
  v_prefix := replace(v_prefix, '.YY.',   to_char(v_now AT TIME ZONE 'UTC', 'YY'));
  v_prefix := replace(v_prefix, '.MM.',   to_char(v_now AT TIME ZONE 'UTC', 'MM'));
  v_prefix := replace(v_prefix, '.DD.',   to_char(v_now AT TIME ZONE 'UTC', 'DD'));

  RETURN v_prefix || lpad(v_next_seq::text, v_row.pad_length, '0');
END;
$$;--> statement-breakpoint

REVOKE EXECUTE ON FUNCTION public.next_naming_series(text, text) FROM PUBLIC, anon, authenticated;--> statement-breakpoint

-- 3. pgvector HNSW Cosine Similarity Index on Intelligence Graph Nodes
CREATE INDEX IF NOT EXISTS idx_graph_nodes_embedding_hnsw
  ON public.graph_nodes
  USING hnsw (embedding vector_cosine_ops);--> statement-breakpoint

-- 4. Full-Text Search (GIN) & Trigram Search Indexes
CREATE INDEX IF NOT EXISTS idx_blog_posts_fts
  ON public.blog_posts
  USING gin (
    to_tsvector(
      'english',
      coalesce(title, '') || ' ' || coalesce(subtitle, '') || ' ' || coalesce(summary, '') || ' ' || coalesce(body_markdown, '')
    )
  );--> statement-breakpoint

CREATE INDEX IF NOT EXISTS idx_research_reports_fts
  ON public.research_reports
  USING gin (
    to_tsvector(
      'english',
      coalesce(code, '') || ' ' || coalesce(title, '') || ' ' || coalesce(sector, '') || ' ' || coalesce(executive_summary, '')
    )
  );--> statement-breakpoint

CREATE INDEX IF NOT EXISTS idx_research_papers_fts
  ON public.research_papers
  USING gin (
    to_tsvector(
      'english',
      coalesce(doc_code, '') || ' ' || coalesce(title, '') || ' ' || coalesce(subtitle, '') || ' ' || coalesce(abstract, '') || ' ' || coalesce(body_markdown, '')
    )
  );--> statement-breakpoint

CREATE INDEX IF NOT EXISTS idx_catalog_products_fts
  ON public.catalog_products
  USING gin (
    to_tsvector(
      'english',
      coalesce(title, '') || ' ' || coalesce(brand, '') || ' ' || coalesce(short_description, '') || ' ' || coalesce(description_markdown, '')
    )
  );--> statement-breakpoint

CREATE INDEX IF NOT EXISTS idx_polls_fts
  ON public.polls
  USING gin (
    to_tsvector(
      'english',
      coalesce(title, '') || ' ' || coalesce(question_text, '') || ' ' || coalesce(description, '')
    )
  );--> statement-breakpoint

CREATE INDEX IF NOT EXISTS idx_blog_posts_title_trgm
  ON public.blog_posts USING gin (title gin_trgm_ops);--> statement-breakpoint

CREATE INDEX IF NOT EXISTS idx_catalog_products_title_trgm
  ON public.catalog_products USING gin (title gin_trgm_ops);--> statement-breakpoint

CREATE INDEX IF NOT EXISTS idx_research_reports_title_trgm
  ON public.research_reports USING gin (title gin_trgm_ops);--> statement-breakpoint

CREATE INDEX IF NOT EXISTS idx_research_papers_title_trgm
  ON public.research_papers USING gin (title gin_trgm_ops);--> statement-breakpoint

-- 5. Idempotent Domain & Frappe Submittable CHECK Constraints (26 DocTypes)
DO $$
DECLARE
  sub_tbl text;
  submittable_tables text[] := ARRAY[
    'research_projects',
    'surveys',
    'field_campaigns',
    'field_quality_audits',
    'polls',
    'deal_opportunities',
    'deal_rooms',
    'blog_posts',
    'research_reports',
    'research_briefs',
    'orders',
    'commercialization_orders',
    'order_shipments',
    'auctions',
    'invoices',
    'payment_transactions',
    'escrow_accounts',
    'organization_subscriptions',
    'consultation_inquiries',
    'job_postings',
    'volunteer_hours_logs',
    'announcements',
    'research_papers',
    'research_paper_reviews',
    'ethics_approvals',
    'consent_forms'
  ];
  chk_name text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_product_reviews_rating') THEN
    ALTER TABLE public.product_reviews
      ADD CONSTRAINT chk_product_reviews_rating CHECK (rating >= 1 AND rating <= 5);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_poll_votes_weight_positive') THEN
    ALTER TABLE public.poll_votes
      ADD CONSTRAINT chk_poll_votes_weight_positive CHECK (weight_factor > 0);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_product_variants_price_nonneg') THEN
    ALTER TABLE public.product_variants
      ADD CONSTRAINT chk_product_variants_price_nonneg CHECK (unit_price >= 0);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_product_variants_stock_nonneg') THEN
    ALTER TABLE public.product_variants
      ADD CONSTRAINT chk_product_variants_stock_nonneg CHECK (stock_quantity >= 0);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_order_items_qty_positive') THEN
    ALTER TABLE public.order_items
      ADD CONSTRAINT chk_order_items_qty_positive CHECK (quantity > 0);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_cart_items_qty_positive') THEN
    ALTER TABLE public.cart_items
      ADD CONSTRAINT chk_cart_items_qty_positive CHECK (quantity > 0);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_auctions_valid_window') THEN
    ALTER TABLE public.auctions
      ADD CONSTRAINT chk_auctions_valid_window CHECK (ends_at > starts_at);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_auction_bids_positive') THEN
    ALTER TABLE public.auction_bids
      ADD CONSTRAINT chk_auction_bids_positive CHECK (bid_amount > 0);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_escrow_release_bounds') THEN
    ALTER TABLE public.escrow_accounts
      ADD CONSTRAINT chk_escrow_release_bounds CHECK (funded_amount >= 0 AND released_amount >= 0 AND released_amount <= total_amount);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_orders_total_nonneg') THEN
    ALTER TABLE public.orders
      ADD CONSTRAINT chk_orders_total_nonneg CHECK (subtotal_amount >= 0 AND total_amount >= 0);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_naming_series_pad_bounds') THEN
    ALTER TABLE public.naming_series
      ADD CONSTRAINT chk_naming_series_pad_bounds CHECK (pad_length >= 1 AND pad_length <= 12 AND current_sequence >= 0);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_volunteer_hours_positive') THEN
    ALTER TABLE public.volunteer_hours_logs
      ADD CONSTRAINT chk_volunteer_hours_positive CHECK (hours_logged > 0 AND hours_logged <= 24);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_paper_reviews_scores') THEN
    ALTER TABLE public.research_paper_reviews
      ADD CONSTRAINT chk_paper_reviews_scores CHECK (
        (methodology_score IS NULL OR (methodology_score >= 1 AND methodology_score <= 5))
        AND (clarity_score IS NULL OR (clarity_score >= 1 AND clarity_score <= 5))
        AND (empirical_rigor_score IS NULL OR (empirical_rigor_score >= 1 AND empirical_rigor_score <= 5))
      );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'chk_ethics_expiry_after_approval') THEN
    ALTER TABLE public.ethics_approvals
      ADD CONSTRAINT chk_ethics_expiry_after_approval CHECK (
        approved_at IS NULL OR expires_at IS NULL OR expires_at > approved_at
      );
  END IF;

  -- Frappe Submittable invariant: SUBMITTED documents CANNOT be soft-deleted directly
  FOREACH sub_tbl IN ARRAY submittable_tables
  LOOP
    chk_name := 'chk_' || sub_tbl || '_no_delete_when_submitted';
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = chk_name) THEN
      EXECUTE format(
        'ALTER TABLE public.%I ADD CONSTRAINT %I CHECK (NOT (deleted_at IS NOT NULL AND doc_status = ''SUBMITTED''));',
        sub_tbl,
        chk_name
      );
    END IF;
  END LOOP;
END $$;--> statement-breakpoint

-- 6. Row-Level Security (RLS) Lock-Down across ALL 115 Public Tables
ALTER TABLE public.countries ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.currencies ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.regions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.regulatory_jurisdictions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.trade_corridor_countries ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.trade_corridors ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.accounts ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.api_keys ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.verifications ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.document_status_logs ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.naming_series ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.permission_overrides ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.permissions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.user_role_assignments ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.media_attachments ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.panels ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.qualitative_sessions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.research_projects ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.respondent_reward_transactions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.respondents ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.survey_answers ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.survey_invitations ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.survey_quotas ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.survey_responses ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.surveys ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.synthetic_runs ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.poll_options ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.poll_series ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.poll_votes ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.polls ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.graph_edges ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.graph_nodes ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.market_insights ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.market_signals ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.deal_documents ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.deal_opportunities ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.deal_room_messages ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.deal_room_participants ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.deal_rooms ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.distributor_profiles ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.field_agents ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.field_campaign_assignments ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.field_campaigns ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.field_quality_audits ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.field_submissions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.blog_post_tags ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.blog_reactions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.content_categories ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.editorial_authors ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.research_briefs ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.research_reports ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.auction_bids ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.auctions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.catalog_products ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.commercialization_metrics ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.commercialization_order_items ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.commercialization_orders ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.digital_entitlements ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.market_listings ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.marketplace_categories ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.order_shipments ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.product_reviews ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.shipping_addresses ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.shopping_carts ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.tested_products ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.vendor_stores ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.escrow_accounts ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.organization_subscriptions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.subscription_plans ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.consultation_inquiries ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.job_postings ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.webhook_deliveries ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.webhook_endpoints ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.volunteer_hours_logs ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.workforce_profiles ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.research_paper_citations ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.research_paper_collaborators ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.research_paper_comments ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.research_paper_reviews ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.research_paper_versions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.research_papers ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.workspace_tasks ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.conversation_participants ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.message_reactions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.consent_forms ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.consent_records ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE public.ethics_approvals ENABLE ROW LEVEL SECURITY;
