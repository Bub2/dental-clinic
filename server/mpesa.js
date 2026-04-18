export async function initiateStkPush({ phone, amount, reference }) {
  const {
    MPESA_BASE_URL,
    MPESA_SHORTCODE,
    MPESA_PASSKEY,
    MPESA_CONSUMER_KEY,
    MPESA_CONSUMER_SECRET,
  } = process.env;

  if (
    !MPESA_BASE_URL ||
    !MPESA_SHORTCODE ||
    !MPESA_PASSKEY ||
    !MPESA_CONSUMER_KEY ||
    !MPESA_CONSUMER_SECRET
  ) {
    return {
      provider: 'mpesa',
      checkoutRequestId: `SIM-${Date.now()}`,
      merchantRequestId: `SIM-MR-${Date.now()}`,
      responseCode: '0',
      responseDescription: 'Simulated M-Pesa STK push (configure env for live)',
      customerMessage: 'M-Pesa prompt simulated in development mode.',
    };
  }

  const authRes = await fetch(
    `${MPESA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
    {
      headers: {
        Authorization: `Basic ${Buffer.from(`${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`).toString(
          'base64'
        )}`,
      },
    }
  );
  const authJson = await authRes.json();
  const accessToken = authJson.access_token;

  const timestamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
  const password = Buffer.from(`${MPESA_SHORTCODE}${MPESA_PASSKEY}${timestamp}`).toString('base64');

  const payload = {
    BusinessShortCode: MPESA_SHORTCODE,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: amount,
    PartyA: phone,
    PartyB: MPESA_SHORTCODE,
    PhoneNumber: phone,
    CallBackURL: process.env.MPESA_CALLBACK_URL || 'https://example.com/api/payments/mpesa/callback',
    AccountReference: reference,
    TransactionDesc: 'Dental booking payment',
  };

  const response = await fetch(`${MPESA_BASE_URL}/mpesa/stkpush/v1/processrequest`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(payload),
  });
  return response.json();
}
