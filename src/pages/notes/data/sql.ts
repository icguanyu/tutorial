import type { NotesConfig } from "../types";

// 整理自 public/sql.md：後端新手基礎 SQL 語法集（PostgreSQL 語法、訂單系統範例）
export const sqlNotes: NotesConfig = {
  language: "sql",
  name: "SQL",
  color: "#336791",
  repo: "public/sql.md",
  lessons: [
    {
      id: "ddl",
      title: "資料表設計（DDL：建表與關聯）",
      source: "schema.sql",
      date: "2026-12-24",
      tags: ["DDL", "Schema", "關聯"],
      summary: "後端 API 的基礎是先把資料表結構（Schema）定義好。",
      points: [
        "`SERIAL PRIMARY KEY`：自動遞增的主鍵。",
        "`NOT NULL`：必填；`UNIQUE`：不可重複，例如 `email`。",
        "`DEFAULT NOW()`：沒給值時預設填入建立時間。",
        "`REFERENCES users(id)`：**Foreign Key**，`orders.user_id` 必須對應到存在的 `users.id`。",
        "`ON DELETE CASCADE`：刪除會員時，該會員的訂單一併刪除。",
        "`CHECK (amount >= 0)`：在資料庫層限制金額不能為負。",
      ],
      code: `-- 建立會員表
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
);`,
    },
    {
      id: "crud",
      title: "日常 CRUD 操作（DML：增、刪、改、查）",
      source: "crud.sql",
      date: "2026-12-24",
      tags: ["DML", "CRUD", "分頁"],
      summary: "最常寫進後端 Controller / Repository 裡的四個動作。",
      points: [
        "**【C】INSERT**：建議加 `RETURNING`，直接拿回剛建立的資料（如 `id`）。",
        "**【R】SELECT**：搭配 `WHERE` 條件、`ORDER BY` 排序與 `LIMIT / OFFSET` 分頁。",
        "`LIKE 'N%'`：模糊查詢，`%` 代表任意字元（這裡是 N 開頭）。",
        "`LIMIT 10 OFFSET 0`：一次取 10 筆，跳過 0 筆。",
        "**【U】UPDATE**：務必確認 `WHERE` 條件，避免改到整張表。",
        "**【D】DELETE**：實務上重要資料常用「軟刪除」（加 `deleted_at` 欄位）。",
      ],
      code: `-- 【C】新增 (Create) - 建議用 RETURNING 直接拿回剛建立的資料 (如 id)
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
WHERE id = 101 AND status = 'cancelled';`,
      pitfalls: [
        "`UPDATE` / `DELETE` 少了 `WHERE` 會影響**整張表**。",
      ],
    },
    {
      id: "join",
      title: "多表關聯查詢（JOIN）",
      source: "join.sql",
      date: "2026-12-24",
      tags: ["JOIN", "查詢"],
      summary: "真實專案很少只查一張表，最常用的是 `INNER JOIN` 跟 `LEFT JOIN`。",
      points: [
        "`INNER JOIN`：兩邊都有資料才出現。",
        "`LEFT JOIN`：保留左邊全部資料，右邊沒符合就補 `NULL`。",
        "`FROM orders o`：替資料表取別名，之後用 `o.id`、`u.name` 指定欄位來源。",
        "`AS order_id`：替輸出欄位取別名。",
      ],
      code: `-- 查詢所有「已付款」訂單，以及下單的會員名字
SELECT
    o.id AS order_id,
    u.name AS user_name,
    o.amount,
    o.created_at
FROM orders o
INNER JOIN users u ON o.user_id = u.id
WHERE o.status = 'paid';

-- 查詢所有會員，以及他們的訂單（沒下過單的會員也要列出來）
SELECT
    u.name,
    o.id AS order_id
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;`,
    },
    {
      id: "group-by",
      title: "分組與統計（GROUP BY / Aggregate）",
      source: "report.sql",
      date: "2026-12-24",
      tags: ["GROUP BY", "統計", "報表"],
      summary: "做後台儀表板、報表 API 必備。",
      points: [
        "`COUNT(*)`：計算筆數；`SUM(amount)`：加總金額。",
        "執行順序：`WHERE` 先篩選單筆資料 → `GROUP BY` 分組 → `HAVING` 篩選分組結果 → `ORDER BY` 排序。",
      ],
      code: `-- 統計每位會員的「總消費金額」與「訂單數」，並只列出總消費 >= 1000 的人
SELECT
    user_id,
    COUNT(*) AS order_count,
    SUM(amount) AS total_spent
FROM orders
WHERE status = 'paid'         -- 先篩選「單筆資料」
GROUP BY user_id              -- 再依會員分組
HAVING SUM(amount) >= 1000    -- 最後篩選「分組統計結果」
ORDER BY total_spent DESC;`,
      pitfalls: [
        "**新手常踩雷**：`WHERE` 用來篩選分組**前**的原始資料，`HAVING` 用來篩選 `GROUP BY` **後**的統計結果。",
      ],
    },
    {
      id: "transaction",
      title: "交易控制（Transaction）",
      source: "transaction.sql",
      date: "2026-12-24",
      tags: ["Transaction"],
      summary: "寫入多張表時，必須確保「**全部成功，或全部失敗**」。",
      points: [
        "典型情境：建立訂單同時扣除庫存、轉帳 A 扣錢 B 加錢。",
        "`BEGIN`：開始交易。",
        "`COMMIT`：每一步都沒錯，正式寫入資料庫。",
        "`ROLLBACK`：中間任何一步出錯，全部還原。",
      ],
      code: `BEGIN; -- 開始交易

UPDATE accounts SET balance = balance - 500 WHERE user_id = 1;
UPDATE accounts SET balance = balance + 500 WHERE user_id = 2;

COMMIT;   -- 兩步都沒錯，正式寫入資料庫
-- ROLLBACK; -- 若中間任何一步出錯，執行這個全部還原`,
    },
    {
      id: "index-security",
      title: "效能與安全基本功（Index & 防注入）",
      source: "index.sql",
      date: "2026-12-24",
      tags: ["Index", "效能", "安全"],
      summary: "資料變多時靠索引維持查詢速度，寫後端程式時靠參數化查詢防止 SQL Injection。",
      points: [
        "**建立索引（Index）**：常出現在 `WHERE`、`JOIN ON` 或 `ORDER BY` 的欄位（例如 `orders.user_id`、`users.email`）記得加索引。",
        "**觀察查詢計畫**：覺得查詢慢時，在 `SELECT` 前面加上 `EXPLAIN ANALYZE`，看是不是在做全表掃描（Seq Scan）。",
        "**參數化查詢**：一律使用占位符（如 `$1`、`$2` 或 ORM 內建的參數綁定）。",
      ],
      code: `CREATE INDEX idx_orders_user_id ON orders(user_id);`,
      pitfalls: [
        "在後端程式碼裡，**絕對不要用字串拼接 SQL**，這是後端資安最基本的防線。",
      ],
    },
  ],
  reference: {
    title: "下一步進階方向",
    columns: ["主題", "用途"],
    rows: [
      ["CTE（`WITH` 語法）", "讓複雜的子查詢更容易閱讀與維護"],
      ["視窗函數（`ROW_NUMBER()` / `RANK()`）", "處理分組排名、累計計算等進階報表需求"],
    ],
  },
};
