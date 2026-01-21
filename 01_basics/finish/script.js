// 練習問題 01: 変数と演算子 (解答)

// 1. 変数 `height` に 1.7 を代入してください (身長m)
let height = 1.7;

// 2. 変数 `weight` に 60 を代入してください (体重kg)
let weight = 60;

// 3. 定数 `bmi` にBMIの計算結果を代入してください
// 計算式: 体重 / (身長 * 身長)
const bmi = weight / (height * height);

// 4. コンソールに "あなたのBMIは ○○ です" と表示してください (文字列連結を使用)
console.log("あなたのBMIは " + bmi + " です");
