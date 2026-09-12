const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

// Fast2SMS API Key from SANKET Emergency Config
const FAST2SMS_API_KEY = process.env.FAST2SMS_API_KEY || "VNquPHwGesn54EYe62m5iFppgmOAqUIbmzH6DiluTLbZGgdJB2iglyE9jWlF";

app.post('/api/send-fire-sos', async (req, res) => {
  const { numbers = ["9978675567", "8349090726"], location = "Building B, Floor 2" } = req.body;
  
  // Array ko Fast2SMS ke liye comma-separated string banata hai: "9978675567,8349090726"
  const numbersString = Array.isArray(numbers) ? numbers.join(',') : String(numbers);

  // SMS Text Content (160 characters ke andar rakha hai taaki sirf 1 SMS credit kate)
  const messageText = `GOVT SAFETY ALERT: FIRE DETECTED at ${location}. Evacuate immediately!`;

  try {
    const response = await axios.post(
      'https://www.fast2sms.com/dev/bulkV2',
      {
        route: 'q',                 // Quick SMS (Bina DLT Registration ke)
        message: messageText,       // Main SMS Content
        language: 'english',
        flash: 0,
        numbers: numbersString       // Target Numbers: 9978675567, 8349090726
      },
      {
        headers: {
          'authorization': FAST2SMS_API_KEY
        }
      }
    );

    console.log('Fast2SMS Response:', response.data);
    res.json({ success: true, data: response.data, contacts: numbers, location });
  } catch (error) {
    console.error('SMS Send Error:', error.response ? error.response.data : error.message);
    const errData = error.response ? error.response.data : null;
    res.status(500).json({
      success: false,
      error: (errData && errData.message) || 'Failed to send SMS',
      data: errData
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 SOS Backend Server running on http://localhost:${PORT}`);
});
