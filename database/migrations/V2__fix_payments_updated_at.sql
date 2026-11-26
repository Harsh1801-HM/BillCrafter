-- ==============================================================================
-- BILLCRAFTER DATABASE SCHEMA V2
-- Fix: Add missing updated_at column to payments table
-- Root cause: payments table in V1 was missing updated_at which is required
--             by BaseEntity (mapped as @LastModifiedDate, NOT NULL).
-- All other BaseEntity-backed tables (users, refresh_tokens, business_profiles,
-- business_settings, customers, products, invoices) already have updated_at.
-- ==============================================================================

-- Add updated_at to payments.
-- Use DATETIME(3) to match the precision used by all other tables.
-- NOT NULL with a sensible default (created_at value) for any existing rows.
ALTER TABLE payments
    ADD COLUMN updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
        AFTER created_at;

-- Remove the DEFAULT so Hibernate / application code fully controls the value
-- going forward (BaseEntity.preUpdate() sets it on every write).
-- The DEFAULT was only needed to satisfy NOT NULL for existing rows during ADD.
ALTER TABLE payments
    ALTER COLUMN updated_at DROP DEFAULT;
