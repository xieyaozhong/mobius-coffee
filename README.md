# Mobius Coffee｜官方網站

> 品味就是對生活的認知  
> 線上網址：https://xieyaozhong.github.io/mobius-coffee/

Mobius Coffee（台中北屯精品咖啡館）的正式商業靜態官網，採用霧黑 × 暖木 × 金銅的深色精品烘焙美學，直接部署於 GitHub Pages（`main` 分支根目錄）。

## 門市資訊

- **地址**：台中市北屯區南京東路三段12巷28弄23號
- **營業時間**：每日 12:00–20:00（公休另於 Instagram 公告）
- **電話**：0975-818-368
- **Email**：handsomeboy784@gmail.com

## 主要功能

- **即時營業狀態**：依台北時間自動顯示「營業中／目前休息中」。
- **今日菜單與詢問清單**：內建 24 項精選品項（咖啡 8／非咖啡 4／限定 2／咖啡豆 7／甜點 3），支援分類篩選與數量計數、咖啡豆焙度 5 段指示與次篩選（淺焙至深焙）、風味標籤、點擊圖片燈箱放大、售完狀態，並可將多項商品累加至詢問清單自動帶入訂位表單。
- **作品展示與燈箱**：12 張由品牌 IG 作品集裁切並壓縮為 WebP 的實景圖，支援點擊放大、鍵盤左右鍵切換與 `Esc` 關閉。
- **線上訂位與 LINE 導流**：日期防呆（不可選過去日期）、電話驗證、產生專屬預約編號，並提供一鍵複製摘要、LINE 傳送確認與可選 Google Form 自動收單。
- **咖啡路人盃活動報名**：前台報名即同步寫入後台紀錄。
- **門市位置與導航**：嵌入互動式 Google 地圖，提供 Google Maps / Apple Maps 一鍵導航與地址複製。
- **前後台即時聯動（`admin.html`）**：透過 `store.js` 共享 `localStorage` 資料，支援管理訂位狀態、活動報名、菜單新增／上下架、匯出 Excel 相容 CSV（UTF-8 BOM），以及直接在介面設定 LINE 與 Google Form 串接。
- **SEO 與社群分享**：內建 `CafeOrCoffeeShop` JSON-LD 結構化資料、1200×630 JPEG Open Graph 分享圖（`assets/og-mobius.jpg`）、`canonical`、`robots.txt` 與 `sitemap.xml`。

## 檔案結構

```text
index.html        官網前台
admin.html        門市管理後台（noindex）
style.css         全站深色精品樣式系統（含響應式與燈箱）
store.js          前後台共用資料層（localStorage / CSV / Google Form / LINE）
script.js         前台互動邏輯
admin.js          後台管理邏輯
robots.txt        搜尋引擎索引規則
sitemap.xml       網站地圖
assets/
  favicon.svg     ∞ 品牌網站圖示
  og-mobius.jpg   1200×630 社群分享圖
  photos/*.webp   壓縮優化後的 27 張品牌、飲品、咖啡豆與甜點照片
```

## Google Form 與 LINE 串接

詳細步驟請參考 [FORM_SETUP.md](FORM_SETUP.md)。現在可直接於 `admin.html` 的「門市設定與串接」分頁貼上網址，無需修改程式碼。
