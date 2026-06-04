// =============================================================
// HSE Accident Reporter Pro — Firebase Configuration
// HSEDocsPro.com
// =============================================================
//
// TWO WAYS TO SET UP:
//
// OPTION A — Easy (Recommended for most users):
//   Open START-HERE.html in your browser.
//   The setup wizard will guide you through everything and
//   save your keys automatically. No file editing needed.
//
// OPTION B — Manual:
//   Replace each PASTE-YOUR-... value below with your
//   actual Firebase project keys from the Firebase Console.
//
// =============================================================

(function () {
  // First: check if keys were saved via the START-HERE.html wizard
  try {
    var saved = localStorage.getItem('hse_firebase_config');
    if (saved) {
      var parsed = JSON.parse(saved);
      var keys = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
      var allFilled = keys.every(function (k) {
        return parsed[k] && parsed[k].length > 4 && parsed[k].indexOf('PASTE-YOUR') === -1;
      });
      if (allFilled) {
        window.firebaseConfig = parsed;
        return; // Done — keys loaded from wizard
      }
    }
  } catch (e) { /* localStorage not available */ }

  // Fallback: manual config — edit these values if using Option B
  window.firebaseConfig = {
    apiKey:            "PASTE-YOUR-API-KEY-HERE",
    authDomain:        "PASTE-YOUR-PROJECT-ID.firebaseapp.com",
    projectId:         "PASTE-YOUR-PROJECT-ID",
    storageBucket:     "PASTE-YOUR-PROJECT-ID.appspot.com",
    messagingSenderId: "PASTE-YOUR-SENDER-ID",
    appId:             "PASTE-YOUR-APP-ID"
  };
})();
