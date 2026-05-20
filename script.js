
const container = document.getElementById('imageContainer');
const image = document.getElementById('targetImage');

image.addEventListener('load', () => {
    // 1. 画像の本当の高さ（400px）を取得
    const finalHeight = image.offsetHeight; 
    
    // 2. 現在の枠の高さ（最初は0）
    let currentHeight = 0; 
    
    // 3. 【ここが心臓部】0.05秒（50ミリ秒）ごとに、何度も実行するタイマーを作る
    const timer = setInterval(() => {
        
        // 4. 1回につき「20px」ずつ、ガタッと高さを増やす
        currentHeight += 20; 
        
        if (currentHeight >= finalHeight) {
            // 5. もし目標の高さ（400px）に達したら、ぴったり合わせてタイマーを止める
            container.style.height = finalHeight + 'px';
            clearInterval(timer); 
        } else {
            // 6. まだ途中なら、カクッと高さを更新する
            container.style.height = currentHeight + 'px';
        }
        
    },　1000); // 👈 1000ミリ秒ごとに実行するという意味
});

// 保険ルート（すでに読み込み済みのとき用）
if (image.complete) {
    image.dispatchEvent(new Event('load'));
}