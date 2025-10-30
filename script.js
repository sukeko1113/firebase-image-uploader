// Firebase SDKから必要な機能をインポート
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// ★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★
// あなたのFirebaseプロジェクトの設定情報に書き換えてください
const firebaseConfig = {
  apiKey: "AIzaSyBLdFm8qUbVkuoerObgxk-YL_59Q-pFA3Y",
  authDomain: "vietnam-food-5cef0.firebaseapp.com",
  projectId: "vietnam-food-5cef0",
  storageBucket: "vietnam-food-5cef0.firebasestorage.app",
  messagingSenderId: "661323748507",
  appId: "1:661323748507:web:0b826c7fd1c0447ee5223e",
  measurementId: "G-26NR12P8BL"
};
// ★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★

// Firebaseを初期化
const app = initializeApp(firebaseConfig);
// Firebase Storageのインスタンスを取得
const storage = getStorage(app);

// HTMLの要素を取得
const imageInput = document.getElementById('imageInput');
const uploadButton = document.getElementById('uploadButton');
const imageContainer = document.getElementById('imageContainer');

// アップロードボタンがクリックされたときの処理
uploadButton.addEventListener('click', () => {
  const file = imageInput.files[0];
  if (!file) {
    alert('ファイルを選択してください。');
    return;
  }

  // ファイルへの参照を作成（'images/'フォルダにファイル名で保存）
  const storageRef = ref(storage, 'images/' + file.name);

  // ファイルをアップロード
  uploadBytes(storageRef, file).then((snapshot) => {
    console.log('アップロードに成功しました！');

    // アップロードした画像のURLを取得
    getDownloadURL(snapshot.ref).then((downloadURL) => {
      console.log('ファイルURL:', downloadURL);

      // 画像を表示
      imageContainer.innerHTML = `<img src="${downloadURL}" alt="アップロードされた画像">`;
    });
  }).catch((error) => {
    console.error('アップロードエラー:', error);
    alert('アップロードに失敗しました。');
  });
});