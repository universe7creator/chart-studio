export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { type, data, options } = req.body;

  if (!type || !data) {
    return res.status(400).json({ error: 'Missing required fields: type, data' });
  }

  try {
    const chartConfig = {
      type: type,
      data: data,
      options: options || {}
    };

    return res.status(200).json({
      success: true,
      config: chartConfig,
      embed: `<canvas id="chart-${Date.now()}"></canvas><script src="https://cdn.jsdelivr.net/npm/chart.js"></script><script>new Chart(document.getElementById('chart-${Date.now()}'), ${JSON.stringify(chartConfig)});</script>`
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to process chart data', message: error.message });
  }
}
