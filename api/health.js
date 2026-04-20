export default function handler(req, res) {
  res.status(200).json({
    status: 'healthy',
    service: 'chart-studio',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
}
