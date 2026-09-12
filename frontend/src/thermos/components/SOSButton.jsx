import React, { useState } from 'react';

const SOSButton = ({ location = "Building B, Floor 2" }) => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  // Target Phone Numbers (9978675567 aur 8349090726)
  const targetNumbers = [
    "9978675567",
    "8349090726"
  ];

  const handleSendAlert = async () => {
    setLoading(true);
    setStatus('📡 Sending Emergency SMS Alerts...');

    try {
      // Connects to SANKET backend on :8000 or fallback :5000
      let response;
      try {
        response = await fetch('http://localhost:8000/api/send-fire-sos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            numbers: targetNumbers,
            location: location
          })
        });
      } catch (e) {
        response = await fetch('http://localhost:5000/api/send-fire-sos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            numbers: targetNumbers,
            location: location
          })
        });
      }

      const data = await response.json();

      if (data.success) {
        setStatus(`✅ Real Emergency SMS dispatched to ${targetNumbers.length} contacts!`);
      } else {
        setStatus(`❌ ${data.error || 'Failed to send SMS. Check Fast2SMS API key or balance.'}`);
      }
    } catch (err) {
      setStatus('❌ Backend server connection error. Make sure SANKET backend is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', margin: '10px auto', fontFamily: 'Arial, sans-serif' }}>
      <button
        onClick={handleSendAlert}
        disabled={loading}
        style={{
          backgroundColor: '#d32f2f',
          color: '#ffffff',
          padding: '12px 24px',
          fontSize: '14px',
          fontWeight: 'bold',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: '0 4px 12px rgba(211, 47, 47, 0.4)',
          width: '100%'
        }}
      >
        {loading ? '🚨 SENDING SMS...' : '🚨 TRIGGER REAL FIRE SOS SMS'}
      </button>

      {status && (
        <p style={{ marginTop: '10px', fontWeight: 'bold', fontSize: '13px', color: '#ff6b6b' }}>
          {status}
        </p>
      )}
    </div>
  );
};

export default SOSButton;
