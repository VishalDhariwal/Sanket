-- ============================================================================
-- SANKET / THERMOS — Official Supabase Database Schema
-- Industrial Thermal Monitoring, Crop Burning Verification, & Satellite Realtime
-- ============================================================================

-- 1. Facilities Registry (2,583 Industrial & Agricultural Sites)
CREATE TABLE IF NOT EXISTS facilities (
    facility_id TEXT PRIMARY KEY,
    facility_name TEXT,
    facility_type TEXT,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    prior_detections INT DEFAULT 0,
    months_seen INT DEFAULT 0,
    base_frp_median REAL,
    base_frp_p99 REAL,
    servable BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Thermal Detections (Live NASA FIRMS Satellite Observations)
CREATE TABLE IF NOT EXISTS thermal_detections (
    detection_id TEXT PRIMARY KEY,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    brightness REAL,
    scan REAL,
    track REAL,
    acq_date DATE NOT NULL,
    acq_time VARCHAR(10) NOT NULL,
    satellite VARCHAR(50),
    instrument VARCHAR(30),
    confidence REAL,
    version VARCHAR(20),
    bright_t31 REAL,
    frp REAL,
    daynight VARCHAR(5),
    classification VARCHAR(50),
    cell VARCHAR(30),
    facility_id TEXT REFERENCES facilities(facility_id) ON DELETE SET NULL,
    nearest_heavy_name TEXT,
    nearest_heavy_m REAL,
    frac_crop REAL,
    frac_tree REAL,
    frac_built REAL,
    inserted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Anomaly Alerts (Industrial Flaring & Surge Detection)
CREATE TABLE IF NOT EXISTS anomaly_alerts (
    alert_id VARCHAR(100) PRIMARY KEY,
    facility_id TEXT REFERENCES facilities(facility_id) ON DELETE CASCADE,
    facility_name TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    observed_frp REAL,
    baseline_p99 REAL,
    frp_vs_baseline REAL,
    anomaly_score REAL,
    status VARCHAR(30) DEFAULT 'ACTIVE',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Incident Reports (Farmer Claims, Field Verification & Certificates)
CREATE TABLE IF NOT EXISTS incident_reports (
    report_id VARCHAR(100) PRIMARY KEY,
    detection_id TEXT,
    facility_id TEXT,
    title TEXT,
    classification VARCHAR(50),
    severity VARCHAR(30),
    assigned_team TEXT,
    summary TEXT,
    action_taken TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Geofences (Spatial Watch perimeters)
CREATE TABLE IF NOT EXISTS geofences (
    fence_id VARCHAR(100) PRIMARY KEY,
    name TEXT NOT NULL,
    category VARCHAR(50),
    polygon_geojson JSONB NOT NULL,
    alert_threshold_frp REAL DEFAULT 10.0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_detections_date ON thermal_detections (acq_date, acq_time);
CREATE INDEX IF NOT EXISTS idx_detections_coords ON thermal_detections (latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_detections_class ON thermal_detections (classification);
CREATE INDEX IF NOT EXISTS idx_detections_facility ON thermal_detections (facility_id);
CREATE INDEX IF NOT EXISTS idx_alerts_status ON anomaly_alerts (status);
CREATE INDEX IF NOT EXISTS idx_facilities_coords ON facilities (latitude, longitude);

-- Enable Row Level Security (RLS)
ALTER TABLE facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE thermal_detections ENABLE ROW LEVEL SECURITY;
ALTER TABLE anomaly_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE incident_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE geofences ENABLE ROW LEVEL SECURITY;

-- Read policies for public / anon client access
CREATE POLICY "Allow public read facilities" ON facilities FOR SELECT USING (true);
CREATE POLICY "Allow public read thermal_detections" ON thermal_detections FOR SELECT USING (true);
CREATE POLICY "Allow public read anomaly_alerts" ON anomaly_alerts FOR SELECT USING (true);
CREATE POLICY "Allow public read incident_reports" ON incident_reports FOR SELECT USING (true);
CREATE POLICY "Allow public read geofences" ON geofences FOR SELECT USING (true);

-- Insert/Write policies for service_role or authenticated
CREATE POLICY "Allow service write facilities" ON facilities FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Allow service write thermal_detections" ON thermal_detections FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Allow service write anomaly_alerts" ON anomaly_alerts FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Allow service write incident_reports" ON incident_reports FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow service write geofences" ON geofences FOR ALL USING (true) WITH CHECK (true);

-- Enable Supabase Realtime for live detections and alerts
ALTER PUBLICATION supabase_realtime ADD TABLE thermal_detections;
ALTER PUBLICATION supabase_realtime ADD TABLE anomaly_alerts;
