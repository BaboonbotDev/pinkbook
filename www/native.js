/* Pink Book: bridge used only inside the Android app (Capacitor).
   A WebView cannot download a file from a blob link, so backups, calendar files and the doctor's summary
   are written to the app's cache and handed to the Android share sheet: save to Files or Drive, open in Calendar, send to LINE, and so on.
   In a normal browser this file does nothing. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = C.Plugins || {};
  if (!P.Filesystem || !P.Share) return;
  var safe = function (name) { return String(name || 'pinkbook-file').replace(/[^\w.\-]+/g, '_').slice(0, 120); };
  window.PBNative = {
    save: async function (filename, data /*, type */) {
      var path = safe(filename);
      var res = await P.Filesystem.writeFile({ path: path, data: String(data), directory: 'CACHE', encoding: 'utf8' });
      await P.Share.share({ title: path, files: [res.uri], dialogTitle: path });
    }
  };
})();
