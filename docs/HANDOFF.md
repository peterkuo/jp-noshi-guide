# jp-noshi-guide 接手紀錄

## 目標與使用情境
- **產品名稱**：ご祝儀・香典マナー＆表書き（JP Noshi Guide）
- **核心情境**：赴日參加婚禮、祝賀、葬禮或法要前，於手機或電腦 5 秒內查出正確金額相場、水引結法、表書き、お札／外袋折り方／ふくさ方向，並開啟全螢幕マス目（格線）直式大字手本（壱・弐・参・萬）照抄書寫。
- **地區分類**：**(A) 類硬地區限定 App**，地區代碼 **`JP`**，公開清單須標記 **`data-region="JP"`** 與 **`Beta`** 標籤。
- **語系策略**：依 `webapp-kit/languages.md` 地區豁免條款，產品內文 UI 僅提供 `ja`＋`en`（其餘語系安全回退 `en`）；`tools/directory-names.json` 已填齊 18 語系簡短名稱並附註日本適用地區。
- **目前版本**：`v001 · Beta`（`version.js` = `v001`）。

## 本機建置與自動化驗收結果
- 已執行 `node tools/icons.mjs` 產生 180/192/512 紅白熨斗袋幾何 PNG 圖示。
- 已執行 `node tools/prepare-preview.mjs` 產製 `offline.html`（`v001`）。
- `node --test tools/verify.mjs`：19/19 PASS（含 18 語系 `directory-names.json`、大字轉換 `toDaijiString`、避諱金額提醒、GoatCounter 隔離、離線白名單與雙語 `ja`/`en` 回退）。
- `node tools/stability-lint.mjs jp-noshi-guide --strict`：PASS（0 error, 0 warn）。
- `node tools/stability-smoke.mjs jp-noshi-guide`：PASS（5/5 gates）。
- 無頭 Edge CDP 互動實測（`1280x800`、`390x844` 及 `file://offline.html`）：0 console/page errors、0 水平溢位、全可見控件 Hit-Test 與最小觸控高度達標。

## Git 與 GitHub 發布狀態（遇建倉速率限制暫停）
- **本機 Git**：已建立獨立 `main` 分支與乾淨提交（首筆提交含完整 `v001` 原始碼、圖示與 `offline.html`），工作區無未提交修改。
- **GitHub 遠端**：尚未建立 `peterkuo/jp-noshi-guide`。執行 `gh repo create` 時觸發 GitHub `createRepository` 速率限制（`You have created too many repositories, too quickly`）。
- **冷卻登記**：已透過 `gh-throttle.mjs cooldown 1800` 記錄冷卻至 `2026-12-26T05:41:21.142Z`（台灣時間約 13:41）。
- **本機共用清單**：已透過 `node tools/catalog.mjs --add jp-noshi-guide "JP Noshi Guide"` 登記。

## 冷卻結束後一鍵補推與投遞指令

冷卻時間過後（先確認 `gh-throttle.mjs status` 顯示 `allowed: true`），於 PowerShell 執行以下指令即可一次建倉、推送、啟用 Pages 並投遞至 `webApps` 佇列：

```powershell
cd C:\projects\webApp\webapp-kit
node tools/gh-throttle.mjs acquire --wait 90 --owner jp-noshi-guide-resume
if ($LASTEXITCODE -ne 0) { throw "gh-throttle 仍在冷卻中，請稍後再試" }

cd C:\projects\webApp\jp-noshi-guide
gh repo create peterkuo/jp-noshi-guide --public --source=. --remote=origin --description "Offline Japanese wedding & funeral cash etiquette (goshugi/koden), mizuhiki knots, and full-screen Daiji Kanji vertical writing guide." --homepage "https://peterkuo.github.io/jp-noshi-guide/"
if ($LASTEXITCODE -ne 0) { throw "gh repo create 失敗" }

git push -u origin main
gh api --method POST repos/peterkuo/jp-noshi-guide/pages -f "source[branch]=main" -f "source[path]=/"

cd C:\projects\webApp\webapp-kit
node tools/publish-app.mjs jp-noshi-guide --publish --queue
```

## 已知限制與下一步
- 本機檔案完整可預覽與離線使用（`node tools/preview.mjs`）。
- `webApps` 公關窗口消化佇列進行首次收錄時，請為 `jp-noshi-guide` 加上 `data-region="JP"` 與 `Beta` 標籤。
- 未來由 `Beta` 轉正式版前，須通過 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T08:43:45.198Z
- **GitHub 儲存庫**：https://github.com/peterkuo/jp-noshi-guide（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/jp-noshi-guide/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs jp-noshi-guide --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
