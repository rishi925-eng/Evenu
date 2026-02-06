-- Migration: Add availability calendar
-- Version: 002
-- Date: 2026-01-29

CREATE TABLE IF NOT EXISTS availability (
    availability_id SERIAL PRIMARY KEY,
    home_id INTEGER REFERENCES homes(home_id) ON DELETE CASCADE,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_blocked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_availability_home_date ON availability(home_id, date);
