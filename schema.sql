-- Vikiora Website — Contact Form Submissions Schema (Lakebase Postgres on Neon)

CREATE TABLE IF NOT EXISTS contact_submissions (
  id          BIGINT        GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(254)  NOT NULL,
  company     VARCHAR(120)  NOT NULL DEFAULT '',
  category    VARCHAR(40)   NOT NULL,
  subject     VARCHAR(150)  NOT NULL,
  message     TEXT          NOT NULL,
  status      VARCHAR(20)   NOT NULL DEFAULT 'new',
  ip_address  VARCHAR(64)   DEFAULT NULL,
  user_agent  VARCHAR(512)  DEFAULT NULL,
  created_on  TIMESTAMPTZ   NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT ck_contact_submissions_category CHECK (
    category IN (
      'ai-solutions',
      'software-development',
      'digital-growth',
      'digital-products',
      'collaboration',
      'general-enquiry'
    )
  ),
  CONSTRAINT ck_contact_submissions_status CHECK (
    status IN ('new', 'read', 'replied', 'archived', 'spam')
  )
);

CREATE INDEX IF NOT EXISTS ix_contact_submissions_created_on
  ON contact_submissions (created_on DESC);

CREATE INDEX IF NOT EXISTS ix_contact_submissions_status
  ON contact_submissions (status, created_on DESC);
