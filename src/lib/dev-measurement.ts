import { readChoice, type Choice } from './consent';

// This host uses its own manually installed RUM site. The automatic zone-wide
// snippet belongs to a different site and must never be used by the preview.
let started = false;
export function syncMeasurement(choice: Choice | null) {
  const site = import.meta.env.PUBLIC_DEV_CF_SITE;
  if (
    location.origin !== 'https://dev.signapse.cloud' ||
    !site ||
    !/^[\da-f]{32}$/i.test(site)
  )
    return;
  if (!choice?.analytics) {
    if (started) {
      // Prevent unload beacons before disposing observers and pending callbacks.
      const stop = document.createElement('meta');
      stop.httpEquiv = 'Content-Security-Policy';
      stop.content = "connect-src 'self' https://dev-api.signapse.cloud";
      document.head.append(stop);
      location.reload();
    }
    return;
  }
  // A first opt-in on an already loaded page does not authorize earlier timings.
  if (
    started ||
    choice.time > performance.timeOrigin ||
    !readChoice()?.analytics
  )
    return;
  started = true;
  document
    .querySelectorAll('script[data-cf-beacon]')
    .forEach((script) => script.remove());
  const script = document.createElement('script');
  script.type = 'module';
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  script.dataset.cfBeacon = JSON.stringify({
    token: site,
    spa: false,
    send: { to: 'https://cloudflareinsights.com/cdn-cgi/rum' },
  });
  document.head.append(script);
}
