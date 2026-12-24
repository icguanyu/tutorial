# 後端新手基礎 SQL 語法集

對後端開發新手來說，與其把整本 SQL 字典背下來，不如先掌握**日常 API 開發 90% 都會用到**的語法。本文件採用 **PostgreSQL** 的語法風格整理出一套最精簡、實戰導向的基礎 SQL 語法集（搭配簡單的「訂單系統」概念，方便直接對照理解）。

---

## 1. 資料表設計 (DDL：建表與關聯)

後端 API 的基礎是先把資料表結構（Schema）定義好。

```sql
-- 建立會員表
CREATE TABLE users (
    id SERIAL PRIMARY KEY,                 -- 自動遞增主鍵
    email VARCHAR(255) NOT NULL UNIQUE,    -- 不可重複且必填
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()     -- 預設填入建立時間
);

-- 建立訂單表（用 Foreign Key 關聯 users）
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount INT NOT NULL CHECK (amount >= 0), -- 限制金額不能為負
    status VARCHAR(20) DEFAULT 'pending',    -- pending / paid / cancelled
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 2. 日常 CRUD 操作 (DML：增、刪、改、查)

這是最常寫進後端 Controller / Repository 裡的四個動作。

```sql
-- 【C】新增 (Create) - 建議用 RETURNING 直接拿回剛建立的資料 (如 id)
INSERT INTO users (email, name)
VALUES ('nick@example.com', 'Nick')
RETURNING id, name, created_at;

-- 【R】查詢 (Read) - 搭配條件、排序與分頁
SELECT id, name, email
FROM users
WHERE name LIKE 'N%'        -- 模糊查詢 (N 開頭)
ORDER BY created_at DESC    -- 依建立時間由新到舊
LIMIT 10 OFFSET 0;          -- 分頁：一次取 10 筆，跳過 0 筆

-- 【U】更新 (Update) - ⚠️ 務必確認 WHERE 條件，避免改到整張表
UPDATE orders
SET status = 'paid'
WHERE id = 101 AND status = 'pending'
RETURNING id, status;

-- 【D】刪除 (Delete) - 實務上重要資料常用「軟刪除」(加 deleted_at 欄位)
DELETE FROM orders
WHERE id = 101 AND status = 'cancelled';
```

---

## 3. 多表關聯查詢 (JOIN)

真實專案很少只查一張表，最常用的是 `INNER JOIN`（兩邊都有資料才出現）跟 `LEFT JOIN`（保留左邊全部資料，右邊沒符合就補 NULL）。

```sql
-- 查詢所有「已付款」訂單，以及下單的會員名字
SELECT 
    o.id AS order_id,
    u.name AS user_name,
    o.amount,
    o.created_at
FROM orders o
INNER JOIN users u ON o.user_id = u.id
WHERE o.status = 'paid';

-- 查詢所有會員，以及他們的訂單數（沒下過單的會員也要列出來）
SELECT 
    u.name,
    o.id AS order_id
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;
```

---

## 4. 分組與統計 (GROUP BY / Aggregate)

做後台儀表板、報表 API 必備。

```sql
-- 統計每位會員的「總消費金額」與「訂單數」，並只列出總消費 >= 1000 的人
SELECT 
    user_id,
    COUNT(*) AS order_count,
    SUM(amount) AS total_spent
FROM orders
WHERE status = 'paid'         -- 先篩選「單筆資料」
GROUP BY user_id              -- 再依會員分組
HAVING SUM(amount) >= 1000    -- 最後篩選「分組統計結果」
ORDER BY total_spent DESC;
```

> **新手常踩雷**：`WHERE` 用來篩選分組**前**的原始資料，`HAVING` 用來篩選 `GROUP BY` **後**的統計結果。

---

## 5. 交易控制 (Transaction)

後端寫入多張表時（例如：建立訂單同時扣除庫存、或轉帳 A 扣錢 B 加錢），必須確保「**全部成功，或全部失敗**」。

```sql
BEGIN; -- 開始交易

UPDATE accounts SET balance = balance - 500 WHERE user_id = 1;
UPDATE accounts SET balance = balance + 500 WHERE user_id = 2;

COMMIT;   -- 兩步都沒錯，正式寫入資料庫
-- ROLLBACK; -- 若中間任何一步出錯，執行這個全部還原
```

---

## 6. 效能與安全基本功 (Index & 防注入)

* **建立索引 (Index)**：常出現在 `WHERE`、`JOIN ON` 或 `ORDER BY` 的欄位（例如 `orders.user_id`、`users.email`）記得加索引，避免資料變多時查詢變慢。
  ```sql
  CREATE INDEX idx_orders_user_id ON orders(user_id);
  ```
* **觀察查詢計畫 (`EXPLAIN ANALYZE`)**：覺得查詢慢時，在 `SELECT` 前面加上這兩個字，看資料庫是不是在做全表掃描（Seq Scan）。
* **參數化查詢 (防 SQL Injection)**：在後端程式碼裡，**絕對不要用字串拼接 SQL**，一律使用占位符（如 `$1`, `$2` 或 ORM 內建的參數綁定），這是後端資安最基本的防線。

---

## 下一步進階方向

這套語法熟練之後，足以應付絕大多數 RESTful API 的資料存取需求；進階一點可以接著學習：
1. **CTE (`WITH` 語法)**：讓複雜的子查詢更容易閱讀與維護。
2. **視窗函數 (`ROW_NUMBER()` / `RANK()`)**：處理分組排名、累計計算等進階報表需求。