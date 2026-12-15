/* TÕÕLé ID — scanner dans l'app (plugin @capacitor-mlkit/barcode-scanning). Charger après toole-id-more.js. */
(function(){
  function T(m){(window.TooleIDToast||function(x){console.log(x)})(m)}
  function token(v){try{var u=new URL(v);var t=u.searchParams.get('t');if(t)return t}catch(e){}
    var m=String(v).match(/[0-9a-f]{32}/);return m?m[0]:null}
  async function scan(){
    var C=window.Capacitor;
    if(!(C&&C.isNativePlatform&&C.isNativePlatform()))return T("Le scanner marche seulement dans l'app");
    var BS=(C.Plugins&&C.Plugins.BarcodeScanner)||(C.registerPlugin?C.registerPlugin('BarcodeScanner'):null);
    if(!BS)return T("Scanner indisponible : mets à jour l'app");
    try{var a=await BS.isGoogleBarcodeScannerModuleAvailable();
      if(!a.available){await BS.installGoogleBarcodeScannerModule();return T('Module de scan en installation. Réessaie dans quelques secondes.')}}catch(e){}
    try{var p=await BS.requestPermissions();if(p.camera!=='granted'&&p.camera!=='limited')return T('Autorise la caméra pour scanner');
      var r=await BS.scan();var raw=r.barcodes&&r.barcodes[0]&&r.barcodes[0].rawValue;if(!raw)return;
      var t=token(raw);if(!t)return T("Ce QR n'est pas un TÕÕLé ID");
      if(window.TooleIDOpenFiche)window.TooleIDOpenFiche(t);else T('Fiche indisponible');
    }catch(e){var m=String(e&&e.message||e);if(!/cancel|dismiss/i.test(m))T('Erreur : '+m)}
  }
  window.TooleIDScan=scan;
})();
