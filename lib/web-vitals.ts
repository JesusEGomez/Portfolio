// Performance monitoring and Core Web Vitals tracking
import { NextWebVitalsMetric } from 'next/app'

export function reportWebVitals(metric: NextWebVitalsMetric) {
  // Log metrics in development
  if (process.env.NODE_ENV === 'development') {
    console.log('Web Vitals:', metric)
  }

  // Send to analytics in production
  if (process.env.NODE_ENV === 'production') {
    // You can send to various analytics services:

    // Google Analytics 4
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', metric.name, {
        event_category: 'Web Vitals',
        event_label: metric.id,
        value: Math.round(
          metric.name === 'CLS' ? metric.value * 1000 : metric.value
        ),
        non_interaction: true,
      })
    }

    // Vercel Analytics (already included with @vercel/analytics)
    // The package automatically tracks Web Vitals

    // Custom analytics endpoint
    fetch('/api/web-vitals', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(metric),
    }).catch(error => {
      console.error('Failed to send web vitals:', error)
    })
  }
}

// Performance observer for additional metrics
if (typeof window !== 'undefined') {
  // Track custom performance metrics
  window.addEventListener('load', () => {
    // Track page load time
    const navigationEntry = performance.getEntriesByType(
      'navigation'
    )[0] as PerformanceNavigationTiming
    if (navigationEntry) {
      const loadTime = navigationEntry.loadEventEnd - navigationEntry.fetchStart
      console.log('Page load time:', loadTime)
    }
  })
}
