/**
 * ギャラリー機能を管理するJavaScriptファイル
 * 画像フィルタリングやモーダル表示などを制御
 */

// DOMが読み込まれたら実行
document.addEventListener('DOMContentLoaded', () => {
  console.log('Gallery script loaded');
  
  // この時点では基本構造のみを作成
  // 詳細な機能は個別ページで実装
}); 

/**
 * グローバルで利用可能な初期化関数
 * テスト用およびグローバルアクセス用
 * @returns {Promise} ギャラリーの初期化プロセスを表すプロミス
 */
window.initGallery = async function() {
  console.log('Initializing gallery globally...');
  
  try {
    // gallery-data.jsonからデータを取得
    const response = await fetch('./assets/js/gallery-data.json');
    if (!response.ok) {
      throw new Error(`Gallery data could not be loaded: ${response.status}`);
    }
    
    const galleryData = await response.json();
    console.log(`gallery-data.jsonから${galleryData.length}件のデータを読み込みました`);
    
    // カテゴリ情報を配列形式に変換
    const processedData = galleryData.map(item => ({
      ...item,
      categories: Array.isArray(item.categories) ? item.categories : [item.category],
      thumbnail: item.thumbnail || item.src,
      src: item.src.startsWith('./') ? item.src : './' + item.src,
    }));
    
    // グローバル変数に確実に保存
    window.galleryImages = processedData;
    
    // カテゴリ一覧を取得（重複を除去）
    const categories = Array.from(new Set(
      processedData.flatMap(item => item.categories),
    ));
    
    // フィルターボタンを生成
    generateFilterButtons(categories);
    
    // 初期表示（すべての画像）
    window.renderGallery(window.galleryImages);
    
    return window.galleryImages.length;
  } catch (error) {
    console.error('Gallery initialization failed:', error);
    // エラーメッセージを表示
    const gallery = document.getElementById('gallery');
    if (gallery) {
      gallery.innerHTML = '<p class="error-message">ギャラリーデータの読み込みに失敗しました。</p>';
    }
    return 0;
  }
};

/**
 * カテゴリフィルターボタンを生成する
 * @param {Array} categories カテゴリ一覧
 */
function generateFilterButtons(categories) {
  const filtersContainer = document.querySelector('.gallery-filters');
  if (!filtersContainer) {
    console.error('フィルターコンテナが見つかりません');
    return;
  }
  
  // "すべて表示"ボタンの確実な検出と処理
  const allButton = filtersContainer.querySelector('.filter-btn[data-filter="all"]');
  
  // 既存のイベントリスナーをクリア（重複防止）
  if (allButton) {
    const newAllButton = allButton.cloneNode(true);
    if (allButton.parentNode) {
      allButton.parentNode.replaceChild(newAllButton, allButton);
    }
    
    // 新しいイベントリスナーを追加
    newAllButton.addEventListener('click', function() {
      console.log('「すべて表示」ボタンがクリックされました');
      // アクティブ状態の更新
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      // ギャラリー表示更新
      if (window.galleryImages && Array.isArray(window.galleryImages)) {
        console.log(`ギャラリー更新: ${window.galleryImages.length}件の画像を表示します`);
        window.renderGallery(window.galleryImages);
      } else {
        console.error('ギャラリーデータが利用できません');
      }
    });
  } else {
    console.error('「すべて表示」ボタンが見つかりません');
  }
  
  // 既存のボタン（"すべて表示"以外）を削除
  const existingButtons = filtersContainer.querySelectorAll('.filter-btn:not([data-filter="all"])');
  existingButtons.forEach(btn => btn.remove());
  
  // カテゴリごとにボタンを追加
  categories.forEach(category => {
    const button = document.createElement('button');
    button.className = 'filter-btn';
    button.dataset.filter = category;
    button.textContent = formatCategoryName(category);
    
    // クリックイベントを追加
    button.addEventListener('click', () => {
      // アクティブボタンの更新
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // フィルタリング実行
      const filtered = window.galleryImages.filter(img => img.categories.includes(category));
      window.renderGallery(filtered);
    });
    
    filtersContainer.appendChild(button);
  });
}

/**
 * カテゴリ名を表示用にフォーマット
 * @param {string} category カテゴリ名
 * @returns {string} 表示用カテゴリ名
 */
function formatCategoryName(category) {
  return category
    .replace(/_/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * ギャラリーを描画する関数
 * @param {Array} images 表示する画像の配列
 */
window.renderGallery = function(images) {
  const galleryContainer = document.getElementById('gallery');
  if (!galleryContainer) {return;}
  
  // ギャラリーをクリア
  galleryContainer.innerHTML = '';
  
  if (images.length === 0) {
    galleryContainer.innerHTML = '<p class="no-results">このカテゴリの画像はありません。</p>';
    return;
  }
  
  // 画像を表示
  images.forEach((image, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    
    const img = document.createElement('img');
    img.src = image.thumbnail || image.src;
    img.alt = image.alt || image.title || '';
    img.loading = 'lazy';
    
    const info = document.createElement('div');
    info.className = 'gallery-item-info';
    
    const title = document.createElement('h3');
    title.textContent = image.title || formatCategoryName(image.category);
    
    const desc = document.createElement('p');
    desc.textContent = image.description || '';
    
    info.appendChild(title);
    info.appendChild(desc);
    
    item.appendChild(img);
    item.appendChild(info);
    
    // クリックイベントでモーダル表示
    item.addEventListener('click', () => {
      openImageModal(image, index, images);
    });
    
    galleryContainer.appendChild(item);
  });
};

/**
 * 画像モーダルを開く
 * @param {Object} image 画像データ
 * @param {number} index インデックス
 * @param {Array} images 画像配列
 */
function openImageModal(image, index, images) {
  // 既存のモーダルを探す
  let modal = document.getElementById('gallery-modal');
  
  // モーダルがなければ作成
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'gallery-modal';
    modal.className = 'gallery-modal';
    
    // モーダルの内容を作成
    modal.innerHTML = `
      <div class="modal-content">
        <span class="modal-close">&times;</span>
        <img id="modal-img" src="" alt="">
        <div id="modal-caption"></div>
        <button id="prev-btn" class="modal-nav-btn">&#10094;</button>
        <button id="next-btn" class="modal-nav-btn">&#10095;</button>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // 閉じるボタンのイベント
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });
    
    // モーダル外クリックで閉じる
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  }
  
  // モーダル内の要素を取得
  const modalImg = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  
  // 画像とキャプションを設定
  modalImg.src = image.src;
  modalCaption.textContent = image.title || formatCategoryName(image.category);
  
  // ナビゲーションボタンの制御
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === images.length - 1;
  
  // 前後の画像に移動するイベント
  prevBtn.onclick = () => {
    if (index > 0) {
      openImageModal(images[index - 1], index - 1, images);
    }
  };
  
  nextBtn.onclick = () => {
    if (index < images.length - 1) {
      openImageModal(images[index + 1], index + 1, images);
    }
  };
  
  // モーダルを表示
  modal.style.display = 'block';
}

// ページ読み込み完了時に適切な順序で初期化を行う
document.addEventListener('DOMContentLoaded', async () => {
  // ギャラリーページ以外（#gallery を持たないページ）では初期化しない
  if (!document.getElementById('gallery')) {return;}

  console.log('DOM読み込み完了、ギャラリー初期化開始');

  try {
    // 初期化を確実に待つ
    const count = await window.initGallery();
    console.log(`ギャラリー初期化完了: ${count}件の画像をロードしました`);
    
    // すべてのボタンが正しくイベントを持つか確認
    document.querySelectorAll('.filter-btn').forEach(btn => {
      if (!btn.onclick && !btn.getAttribute('listener')) {
        console.warn(`ボタン "${btn.textContent}" にイベントリスナーがありません`);
        // イベントリスナーを再設定
        btn.addEventListener('click', function() {
          const filter = this.dataset.filter;
          console.log(`フィルター "${filter}" が選択されました`);
          
          // アクティブ状態を更新
          document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
          this.classList.add('active');
          
          // 該当フィルターでギャラリーを更新
          if (filter === 'all') {
            window.renderGallery(window.galleryImages);
          } else {
            const filtered = window.galleryImages.filter(img => img.categories.includes(filter));
            window.renderGallery(filtered);
          }
        });
        btn.setAttribute('listener', 'true');
      }
    });
  } catch (error) {
    console.error('ギャラリー初期化エラー:', error);
  }
});
