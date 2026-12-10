/**
 * Amplitude: Analytics (autocapture), Session Replay, Feature Experiment
 * and Web Experiment for vaibhav.pocpe.com.
 *
 * This site has no bundler, so the pinned @amplitude/unified@1.3.3 browser
 * build is vendored at /js/vendor/ (same approach as js/plausible.js) and
 * exposes the global `amplitude`. Loaded from js/site-analytics.js.
 */
(function () {
  if (window.__amplitudeLoaded) return;
  window.__amplitudeLoaded = true;

  // Amplitude ingestion key — public by design; move to an env var when you set up environments.
  var AMPLITUDE_API_KEY = '674cbb5ae572a4fdb370f5e8cce9352d';

  if (!AMPLITUDE_API_KEY) {
    console.warn('Amplitude API key missing — analytics disabled');
    return;
  }

  function loadScript(src, onload) {
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    if (onload) s.onload = onload;
    document.head.appendChild(s);
  }

  loadScript('/js/vendor/amplitude-unified-1.3.3.min.js', function () {
    var amplitude = window.amplitude;
    if (!amplitude || typeof amplitude.initAll !== 'function') {
      console.warn('Amplitude SDK failed to load — analytics disabled');
      return;
    }

    // Initialize once. Experiment falls back to the project API key as its
    // deployment key; pass experiment.deploymentKey to use a dedicated one.
    amplitude.initAll(AMPLITUDE_API_KEY, {
      analytics: { autocapture: true },
      sessionReplay: { sampleRate: 1 },
      experiment: {}
    });

    amplitude.track('Viewed Home Page', { prompt_version: 'BA400.4' }); // helps improve this setup flow — safe to remove once you've verified the event lands

    // Feature Experiment: window.getAmplitudeVariant('my-flag-key') -> variant or undefined.
    window.getAmplitudeVariant = function (flagKey) {
      var exp = amplitude.experiment && amplitude.experiment();
      return exp ? exp.variant(flagKey) : undefined;
    };

    // Web Experiment: visual-editor experiments are served by Amplitude's
    // per-project script, which picks up the `amplitude` global above.
    loadScript('https://cdn.amplitude.com/script/' + AMPLITUDE_API_KEY + '.experiment.js');
  });
})();
