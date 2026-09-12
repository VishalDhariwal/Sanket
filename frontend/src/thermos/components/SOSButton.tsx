import React, { useState } from 'react';
import { AlertTriangle, Send, CheckCircle2, XCircle, PhoneCall, MapPin, Radio, ShieldAlert } from 'lucide-react';
import { sendFireSOSAlert, type FireSOSResponse } from '../services/api';

interface SOSButtonProps {
  location?: string;
  defaultNumbers?: string[];
  variant?: 'compact' | 'full' | 'inline';
  className?: string;
  onDispatched?: (res: FireSOSResponse) => void;
}

export const SOSButton: React.FC<SOSButtonProps> = ({
  location = 'Industrial Sector, Zone 4',
  defaultNumbers = ['9978675567', '8349090726'],
  variant = 'full',
  className = '',
  onDispatched,
}) => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string>('');
  const [statusType, setStatusType] = useState<'success' | 'error' | 'info' | ''>('');
  const [targetNumbers, setTargetNumbers] = useState<string[]>(defaultNumbers);
  const [customLocation, setCustomLocation] = useState<string>(location);
  const [modalOpen, setModalOpen] = useState(false);
  const [simulate, setSimulate] = useState(false);

  // Sync if prop changes
  React.useEffect(() => {
    if (location) setCustomLocation(location);
  }, [location]);

  const messagePreview = `GOVT SAFETY ALERT: FIRE DETECTED at ${customLocation}. Evacuate immediately!`;

  const handleSendAlert = async () => {
    setLoading(true);
    setStatus('📡 Transmitting Emergency SOS to Fast2SMS Gateway...');
    setStatusType('info');

    try {
      const res = await sendFireSOSAlert(targetNumbers, customLocation, simulate);

      if (res.success) {
        const msg = res.simulated
          ? `✅ Emergency SOS simulation dispatched to ${targetNumbers.length} contacts!`
          : `✅ Real Emergency SMS dispatched to ${targetNumbers.length} contacts!`;
        setStatus(msg);
        setStatusType('success');
      } else {
        const errMsg = res.error || 'Failed to send SMS. Check Fast2SMS credentials or balance.';
        setStatus(`❌ ${errMsg}`);
        setStatusType('error');
      }

      if (onDispatched) onDispatched(res);
    } catch (err: any) {
      setStatus(`❌ Dispatch Error: ${err.message || 'Could not connect to SANKET backend.'}`);
      setStatusType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'inline-block', width: variant === 'full' ? '100%' : 'auto' }} className={className}>
      {/* Primary Trigger Button */}
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        disabled={loading}
        style={{
          width: variant === 'full' ? '100%' : 'auto',
          backgroundColor: '#dc2626',
          backgroundImage: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
          color: '#ffffff',
          padding: variant === 'compact' ? '8px 14px' : '12px 20px',
          fontSize: variant === 'compact' ? '12px' : '13px',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          border: '1px solid rgba(255, 100, 100, 0.4)',
          borderRadius: '6px',
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: '0 4px 14px rgba(220, 38, 38, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          if (!loading) e.currentTarget.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.65)';
        }}
        onMouseLeave={(e) => {
          if (!loading) e.currentTarget.style.boxShadow = '0 4px 14px rgba(220, 38, 38, 0.45)';
        }}
      >
        <Radio size={variant === 'compact' ? 14 : 16} className="animate-pulse" style={{ color: '#ffffff' }} />
        <span>{loading ? 'TRANSMITTING SOS...' : '🚨 TRIGGER REAL FIRE SOS SMS'}</span>
      </button>

      {/* Inline quick status if visible outside modal */}
      {status && !modalOpen && (
        <div
          style={{
            marginTop: '8px',
            padding: '8px 12px',
            borderRadius: '4px',
            fontSize: '11px',
            lineHeight: '1.4',
            backgroundColor: statusType === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
            border: `1px solid ${statusType === 'success' ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
            color: statusType === 'success' ? '#34d399' : '#f87171',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          {statusType === 'success' ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
          <span>{status}</span>
        </div>
      )}

      {/* Emergency Dispatch Confirmation Modal */}
      {modalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
          onClick={() => setModalOpen(false)}
        >
          <div
            style={{
              backgroundColor: '#0f172a',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: '12px',
              padding: '24px',
              maxWidth: '480px',
              width: '100%',
              maxHeight: '88vh',
              overflowY: 'auto',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.8), 0 0 30px rgba(220, 38, 38, 0.25)',
              color: '#f8fafc',
              fontFamily: 'inherit',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Eyebrow & Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <ShieldAlert size={20} style={{ color: '#ef4444' }} />
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#f87171', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                GOVERNMENT SAFETY ALERT · FAST2SMS DISPATCH
              </span>
            </div>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '18px', fontWeight: 700, color: '#ffffff' }}>
              Dispatch Real Fire SOS SMS
            </h3>

            <p style={{ margin: '0 0 16px 0', fontSize: '12px', color: '#94a3b8', lineHeight: '1.5' }}>
              Triggers an authentic telecom SMS alert via Fast2SMS Quick Route directly to on-ground emergency responders.
            </p>

            {/* Target Contacts */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                <PhoneCall size={13} style={{ color: '#38bdf8' }} /> Emergency Responder Mobile Numbers:
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
                {targetNumbers.map((num, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: 'rgba(56, 189, 248, 0.12)',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                      color: '#38bdf8',
                      fontSize: '12px',
                      padding: '4px 10px',
                      borderRadius: '4px',
                      fontWeight: 600,
                      fontFamily: 'monospace',
                    }}
                  >
                    +91 {num}
                  </span>
                ))}
              </div>
            </div>

            {/* Location */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                <MapPin size={13} style={{ color: '#fbbf24' }} /> Incident Location:
              </label>
              <input
                type="text"
                value={customLocation}
                onChange={(e) => setCustomLocation(e.target.value)}
                style={{
                  width: '100%',
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  padding: '8px 12px',
                  color: '#ffffff',
                  fontSize: '13px',
                }}
              />
            </div>

            {/* Live Message Preview */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>
                <span>Telecom Message Content</span>
                <span>{messagePreview.length}/160 chars (1 credit)</span>
              </div>
              <div
                style={{
                  backgroundColor: '#090d16',
                  border: '1px solid #1e293b',
                  borderRadius: '6px',
                  padding: '10px 12px',
                  fontSize: '12px',
                  color: '#f1f5f9',
                  lineHeight: '1.4',
                  fontFamily: 'monospace',
                }}
              >
                {messagePreview}
              </div>
            </div>

            {/* Simulation mode toggle */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', padding: '8px 12px', backgroundColor: '#1e293b', borderRadius: '6px' }}>
              <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                Simulation Mode (Bypass Fast2SMS IP check for local tests):
              </span>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: '6px', fontSize: '12px', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={simulate}
                  onChange={(e) => setSimulate(e.target.checked)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ color: simulate ? '#34d399' : '#64748b' }}>{simulate ? 'Active' : 'Off (Live)'}</span>
              </label>
            </div>

            {/* Status Feedback */}
            {status && (
              <div
                style={{
                  marginBottom: '16px',
                  padding: '10px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  lineHeight: '1.4',
                  backgroundColor: statusType === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  border: `1px solid ${statusType === 'success' ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
                  color: statusType === 'success' ? '#34d399' : '#f87171',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  {statusType === 'success' ? <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: '2px' }} /> : <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />}
                  <span>{status}</span>
                </div>
                {statusType === 'error' && (status.includes('IP is blacklisted') || status.includes('Security') || status.includes('414') || status.includes('Policy') || status.includes('100 INR') || status.includes('wallet')) && (
                  <div style={{ marginTop: '4px', paddingTop: '8px', borderTop: '1px solid rgba(239, 68, 68, 0.2)', fontSize: '11px', color: '#cbd5e1' }}>
                    <div style={{ marginBottom: '8px' }}>
                      {status.includes('100 INR') || status.includes('Policy')
                        ? 'Fast2SMS requires a ₹100 wallet recharge to send live telecom SMS on a newly activated account. For presentations or hackathon testing, click below to test immediately:'
                        : <>Your public IP is <strong style={{ color: '#38bdf8', fontFamily: 'monospace' }}>103.47.74.66</strong>. Add this IP to Fast2SMS Dashboard &rarr; <strong>Dev API &rarr; IP Whitelist</strong>.</>}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSimulate(true);
                        // Trigger immediate simulated dispatch
                        setStatus('📡 Transmitting Emergency SOS (Demo Simulation)...');
                        setStatusType('info');
                        sendFireSOSAlert(targetNumbers, customLocation, true).then((res) => {
                          setStatus(`✅ Emergency SOS simulation dispatched to ${targetNumbers.length} contacts!`);
                          setStatusType('success');
                          if (onDispatched) onDispatched(res);
                        });
                      }}
                      style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.2)',
                        border: '1px solid #10b981',
                        color: '#34d399',
                        padding: '6px 12px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      ⚡ 1-Click: Switch to Simulation / Demo Mode & Send
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Modal Actions */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{
                  backgroundColor: '#1e293b',
                  color: '#94a3b8',
                  border: '1px solid #334155',
                  padding: '10px 16px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSendAlert}
                disabled={loading}
                style={{
                  backgroundColor: '#dc2626',
                  backgroundImage: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(220, 38, 38, 0.4)',
                }}
              >
                {loading ? (
                  <>
                    <Radio size={14} className="animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Real SOS Now</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SOSButton;
