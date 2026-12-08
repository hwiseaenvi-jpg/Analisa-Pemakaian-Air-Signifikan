// Konfigurasi Firebase untuk website Analisa Pemakaian Air Signifikan.
// Ambil nilainya dari Firebase Console → Project settings → General → Your apps → Web app (SDK setup and configuration → Config).
// Nilai ini memang dipakai di browser dan boleh ada di repo publik; keamanan data diatur oleh Firestore Rules (file firestore.rules).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC-kbzrFbnL-5Lm_lsj7Ndqk-4H17wggT4",
  authDomain: "hwi-groundwater-monitoring.firebaseapp.com",
  projectId: "hwi-groundwater-monitoring",
  storageBucket: "hwi-groundwater-monitoring.firebasestorage.app",
  messagingSenderId: "850288152509",
  appId: "1:850288152509:web:69d0b96639e2e7c1a7ccd4"
};
// Awalan nama koleksi Firestore. Dengan awalan "wu_", data tersimpan di koleksi wu_months dan wu_ops,
// jadi aman dipakai di project Firebase yang sama dengan Groundwater Monitoring System.
window.COLLECTION_PREFIX = "wu_";
