// =============================================================
// HSE Accident Reporter Pro — Firebase Initialization
// Shared by officer-app and manager-dashboard
// HSEDocsPro.com
// =============================================================

(function () {
  if (!window.firebaseConfig) {
    showSetupOverlay('Firebase config not found. Please run the setup wizard first.');
    return;
  }

  var cfg = window.firebaseConfig;
  var requiredKeys = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
  var missing = requiredKeys.filter(function (k) {
    return !cfg[k] || cfg[k].indexOf('PASTE-YOUR') !== -1 || cfg[k].length < 5;
  });

  if (missing.length > 0) {
    showSetupOverlay(null);
    return;
  }

  try {
    firebase.initializeApp(cfg);
    window.db      = firebase.firestore();
    window.storage = firebase.storage();
    window.auth    = firebase.auth();

    window.db.enablePersistence({ synchronizeTabs: true }).catch(function (err) {
      if (err.code !== 'failed-precondition' && err.code !== 'unimplemented') {
        console.warn('Firestore persistence error:', err.code);
      }
    });

    console.log('Firebase ready:', cfg.projectId);
  } catch (err) {
    showSetupOverlay('Firebase failed to start: ' + err.message);
  }

  // ── Setup overlay ──────────────────────────────────────
  function showSetupOverlay(customMsg) {
    document.addEventListener('DOMContentLoaded', function () {
      var overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,28,46,0.92);display:flex;align-items:center;justify-content:center;z-index:9999;padding:24px;backdrop-filter:blur(4px)';

      overlay.innerHTML = [
        '<div style="background:#fff;border-radius:18px;padding:36px 28px;max-width:440px;width:100%;text-align:center;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;box-shadow:0 30px 60px rgba(0,0,0,0.4)">',
          '<div style="width:64px;height:64px;border-radius:16px;background:linear-gradient(135deg,#0277BD,#03A9F4);display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 18px">&#9881;&#65039;</div>',
          '<h2 style="color:#111827;font-size:20px;font-weight:800;margin:0 0 10px;letter-spacing:-0.3px">Setup Required</h2>',
          '<p style="color:#6B7280;font-size:14px;line-height:1.6;margin:0 0 24px">',
            customMsg || 'Your Firebase keys are not set up yet.<br>The setup wizard takes only 5 minutes.',
          '</p>',
          '<a href="../START-HERE.html" style="display:block;padding:14px;background:linear-gradient(135deg,#0277BD,#03A9F4);color:#fff;border-radius:10px;font-size:15px;font-weight:700;text-decoration:none;margin-bottom:12px;box-shadow:0 4px 14px rgba(3,169,244,0.4)">',
            'Open Setup Wizard &rarr;',
          '</a>',
          '<p style="color:#9CA3AF;font-size:12px;margin:0">',
            'Included in your download: <strong>START-HERE.html</strong><br>',
            'Need help? Visit <a href="https://hsedocspro.com" style="color:#03A9F4">HSEDocsPro.com</a>',
          '</p>',
        '</div>'
      ].join('');

      document.body.appendChild(overlay);
    });
  }
})();
