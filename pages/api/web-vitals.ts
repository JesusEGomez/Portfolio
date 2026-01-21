import { NextApiRequest, NextApiResponse } from 'next'

interface WebVitalMetric {
  id: string
  name: string
  value: number
  label: string
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const metric: WebVitalMetric = req.body

  if (!metric || !metric.name || typeof metric.value !== 'number') {
    return res.status(400).json({ message: 'Invalid metric data' })
  }

  // Log the metric (in a real app, you'd save this to a database or send to an analytics service)
  console.log('Web Vital received:', {
    name: metric.name,
    value: metric.value,
    id: metric.id,
    timestamp: new Date().toISOString(),
    userAgent: req.headers['user-agent'],
    url: req.headers.referer,
  })

  // Here you could:
  // 1. Save to database
  // 2. Send to analytics service (DataDog, New Relic, etc.)
  // 3. Alert on poor performance

  res.status(200).json({ message: 'Metric received' })
}
