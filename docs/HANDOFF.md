# jp-noshi-guide 接手紀錄

## 目標與使用情境
- **產品名稱**：ご祝儀・香典マナー＆表書き（JP Noshi Guide）
- **核心情境**：赴日參加婚禮、祝賀、葬禮或法要前，於手機或電腦 5 秒內查出正確金額相場、水引結法、表書き、お札／外袋折り方／ふくさ方向，並開啟全螢幕マス目（格線）直式大字手本（壱・弐・参・萬）照抄書寫。
- **地區分類**：**(A) 類硬地區限定 App**，地區代碼 **`JP`**，公開清單應標記 **`data-region="JP"`**。
- **語系策略**：依授權規格，產品 UI 僅提供 `ja`＋`en`（其餘語系回退 `en`）；公開目錄 `tools/directory-names.json` 已填齊 18 語系名稱並附註日本適用地區。
- **目前版本**：`v001 · Beta`（`version.js` = `v001`）。

## 預覽編號與本機驗證
- 已執行 `node tools/icons.mjs` 產生專屬 180/192/512 紅白熨斗袋幾何 PNG 圖示。
- 已執行 `node tools/prepare-preview.mjs` 產製 `offline.html`（`v001`）。
- 已通過：`node --test tools/verify.mjs`、`node tools/stability-lint.mjs jp-noshi-guide`、`node tools/stability-smoke.mjs jp-noshi-guide`。

## 共用清單與 GitHub 公開目錄狀態
- 本機共用清單：`webapp-kit` `catalog.mjs` 已登記並刷新 `jp-noshi-guide`。
- GitHub 儲存庫：`https://github.com/peterkuo/jp-noshi-guide`（`main` 根目錄 GitHub Pages）。
- 公開網址：`https://peterkuo.github.io/jp-noshi-guide/`
- 公開清單投遞：`publish-app.mjs jp-noshi-guide --publish --queue`（交由 `webApps` 公關批次收錄，標註 `data-region="JP"` 與 `Beta` 標籤）。

## 已知限制與下一步
- 目前為 `v001 · Beta`，僅提供 `ja`／`en` 雙語介面；轉正式版前須通過 5 角色黑盒假人驗貨（Persona QA）。
- `tools/directory-queue.mjs` 目前收錄時若為首次收錄（`new-or-renamed`）且需加上 `data-region="JP"` 與 `Beta` 標籤，由 `webApps` 專屬窗口依投遞資訊補齊公開列。
