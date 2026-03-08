# 日式風五十音學習網站 (Gojuon Learning Website)

這是一個使用純 HTML, CSS, JavaScript 建立的五十音學習網站。網站以優雅的日式風格為主題，結合櫻花飄落動畫、毛玻璃效果，提供舒適且直覺的日語學習體驗。

![Gojuon Demo Video](assets/demo.webp)
![Katakana Screenshot](assets/demo_screenshot.png)

## 🌟 核心特色 (Features)

- **互動發音模組**：支援全五十音點擊發音 (透過瀏覽器內建 Web Speech API)。
- **五十音字表呈現**：右下角標註清晰的羅馬拼音，輔助初學者記憶。
- **平/片假名一鍵切換**：上方按鈕可即時無縫切換當前學習模式。
- **極致日式美學 UI**：
  - 🌸 動態櫻花花瓣飄落動畫 (純 CSS Animation)
  - 🌫️ 具現代感的 Glassmorphism 毛玻璃卡片設計
  - ✨ 精緻的微互動 (Micro-interactions) 與點擊回饋特效

## 📁 檔案結構 (File Structure)

專案採用最輕量的三檔結構，無需任何構建工具 (Build tools) 或套件管理器：

- `index.html`: 網站骨架結構。
- `style.css`: 視覺樣式、動畫效果、響應式排版。
- `script.js`: 五十音資料庫、UI 切換邏輯與語音合成功能。

## 🚀 快速開始 (Getting Started)

本專案完全基於純前端技術，不需依賴任何伺服器環境 (Node.js/Python 等) 或繁雜的特定安裝步驟。

1. **下載或複製本專案資料夾**至您的電腦中。
2. **直接點擊開啟** `index.html` 檔案。
3. 您的預設瀏覽器會自動開啟網頁。
   - *注意：請確保您的設備音量已開啟，點擊卡片即可聆聽標準日語發音。若無發音，請確認您的瀏覽器是否支援 Web Speech API。*

## 🛠 技術棧 (Tech Stack)

- **HTML5** (語意化標籤)
- **CSS3** (CSS Variables, Flexbox, Grid, Animations, Backdrop-filter 毛玻璃特效)
- **Vanilla JavaScript** (DOM 操作, Web Speech API)

---
*打造優雅、沉浸的日語學習起點。*
