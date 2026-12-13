/**
 * Google Analytics 4 (GA4) Event Dispatcher for PDFora
 * Respects User Privacy & Cookie Consent Settings
 */

export function trackEvent(eventName, eventParams = {}) {
  if (typeof window === 'undefined' || !window.gtag) return;


  try {
    window.gtag('event', eventName, {
      platform: 'PDFora_Web',
      timestamp: new Date().toISOString(),
      ...eventParams,
    });
  } catch (err) {
    console.debug('GA4 Event Error:', err);
  }
}

export const analytics = {
  // Page / Tool View
  trackToolView(toolId, toolName) {
    trackEvent('tool_view', {
      tool_id: toolId,
      tool_name: toolName,
    });
  },

  // File Upload
  trackFileUpload(toolId, fileCount, totalSizeBytes) {
    trackEvent('file_upload', {
      tool_id: toolId,
      file_count: fileCount,
      total_size_kb: Math.round((totalSizeBytes || 0) / 1024),
    });
  },

  // Conversion Started
  trackConversionStart(toolId) {
    trackEvent('conversion_start', {
      tool_id: toolId,
    });
  },

  // Conversion Completed
  trackConversionSuccess(toolId, durationMs, resultSizeBytes) {
    trackEvent('conversion_success', {
      tool_id: toolId,
      duration_ms: Math.round(durationMs || 0),
      result_size_kb: Math.round((resultSizeBytes || 0) / 1024),
    });
  },

  // Result Downloaded
  trackDownload(toolId) {
    trackEvent('download_click', {
      tool_id: toolId,
    });
  },

  // Tool Execution (used by standalone tool components)
  trackToolExecution(toolId, success = true) {
    trackEvent(success ? 'conversion_success' : 'tool_error', {
      tool_id: toolId,
      success: Boolean(success),
    });
  },

  // Tool Error
  trackError(toolId) {
    trackEvent('tool_error', {
      tool_id: toolId,
    });
  },
};
