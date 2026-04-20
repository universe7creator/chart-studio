export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { meta, data } = req.body;

  console.log('Webhook received:', {
    event: meta?.event_name,
    timestamp: new Date().toISOString(),
    data: data?.attributes || data
  });

  switch (meta?.event_name) {
    case 'order_created':
    case 'checkout_completed':
      console.log('Payment completed:', data?.attributes?.customer_email);
      break;
    case 'subscription_created':
      console.log('Subscription created:', data?.attributes?.customer_email);
      break;
    default:
      console.log('Unknown event:', meta?.event_name);
  }

  return res.status(200).json({ received: true });
}
