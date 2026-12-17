# Google Form 與 LINE 串接教學

本網站已內建前後台設定介面，不需要修改程式碼即可啟用正式收單與 LINE 預約導流。

## 一、透過管理後台設定（推薦）

1. 開啟網站的 `admin.html`（或點選官網頁尾右下角「門市管理」）。
2. 切換至 **「門市設定與串接」** 分頁。
3. **LINE 預約連結**：填入您的 LINE 官方帳號加入好友網址（例如 `https://lin.ee/xxxxxxx`）；若留空，按鈕會自動改用 LINE 分享連結並帶入客人填寫的預約摘要。
4. **Google Form 自動收單**：
   - 建立一份 Google Form，包含欄位：`姓名`、`電話`、`日期`、`時間`、`人數`、`備註`。
   - 取得表單送出網址（結尾為 `/formResponse`，例如 `https://docs.google.com/forms/d/e/XXXX/formResponse`）。
   - 於表單「取得預先填入的連結」或原始碼中找到各欄位的 `entry.數字` ID，分別填入後台對應欄位。
5. 點擊 **「儲存設定並同步前台」**。

> 注意：後台設定儲存在目前瀏覽器的 `localStorage`。若希望**所有訪客裝置**打開官網時都自動串接同一份 Google Form 與 LINE 官方帳號，請將上述網址與 `entry.xxx` 直接寫入 `store.js` 的 `DEFAULT_SETTINGS` 後推送至 GitHub `main` 分支。
