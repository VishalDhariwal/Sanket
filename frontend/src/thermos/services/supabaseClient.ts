import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

let client: SupabaseClient | null = null;

/**
 * Returns the Supabase client instance, or null if credentials are not yet configured.
 */
export function getSupabase(): SupabaseClient | null {
  if (client) return client;
  if (supabaseUrl && supabaseAnonKey) {
    client = createClient(supabaseUrl, supabaseAnonKey);
    return client;
  }
  return null;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

/**
 * Subscribe to realtime NASA thermal detections streamed into Supabase.
 */
export function subscribeToThermalDetections(onInsert: (payload: any) => void) {
  const sb = getSupabase();
  if (!sb) return null;

  const channel = sb
    .channel('realtime:thermal_detections')
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'thermal_detections' },
      (payload) => onInsert(payload.new)
    )
    .subscribe();

  return () => {
    sb.removeChannel(channel);
  };
}

/**
 * Subscribe to realtime industrial anomaly alerts.
 */
export function subscribeToAnomalyAlerts(onAlert: (alert: any) => void) {
  const sb = getSupabase();
  if (!sb) return null;

  const channel = sb
    .channel('realtime:anomaly_alerts')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'anomaly_alerts' },
      (payload) => onAlert(payload.new)
    )
    .subscribe();

  return () => {
    sb.removeChannel(channel);
  };
}
