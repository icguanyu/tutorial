import type { NotesConfig } from "../types";

// 移植自 go-training/notes/lessons.js
export const goNotes: NotesConfig = {
  language: "go",
  name: "Go",
  color: "#007d9c",
  repo: "go-training/",
  lessons: [
    {
      id: "hello",
      title: "Hello, Go — 第一支程式",
      source: "hello/",
      date: "2026-09-22",
      tags: ["基礎", "fmt", "建置"],
      summary: "認識 Go 程式的最小骨架，以及「撰寫 → 建置 → 執行」的流程。",
      points: [
        "可執行程式必須是 `package main`，並且有 `func main()` 作為進入點。",
        "`import \"fmt\"` 引入標準函式庫的格式化輸出套件。",
        "名稱**大寫開頭**才能被套件外部使用（Exported），例如 `math.Pi` 可以用、`math.pi` 不行；Go 沒有 `export` / `public` 關鍵字。",
        "`fmt.Println()` 輸出後會**自動換行**。",
        "`go run hello.go`：直接編譯並執行，不留下檔案，適合練習。",
        "`go build hello.go`：產生可執行檔（Windows 上是 `hello.exe`），可以單獨拿去執行。",
      ],
      code: `package main

import "fmt"

func main() {
	fmt.Println("Hello, Golang!")
}`,
      output: "Hello, Golang!",
      pitfalls: [
        "左大括號 `{` 必須和 `func main()` 在同一行，換行會編譯錯誤。",
        "import 了卻沒用到的套件會直接編譯失敗，Go 不允許多餘的 import。",
      ],
    },
    {
      id: "data-var",
      title: "資料型別與變數",
      source: "data-var/",
      date: "2026-09-22",
      tags: ["基礎", "型別", "變數"],
      summary: "五種基本型別，以及用 var 宣告變數。",
      points: [
        "宣告語法：`var 名稱 型別 = 值`，例如 `var a int = -10`。",
        "`int` 整數、`float64` 浮點數、`string` 字串、`bool` 布林、`rune` 單一字元。",
        "雙引號 `\"...\"` 是字串；單引號 `'a'` 是 **rune**，本質是 Unicode 編碼的整數。",
        "所以 `fmt.Println('a')` 印出的是 `97`，不是 `a`。",
        "`fmt.Println(a, b, c)` 可一次印多個值，中間自動以空格分隔。",
      ],
      sections: [
        {
          title: "宣告方式：var 與 :=",
          items: [
            "`var a int = 10`：完整寫法。",
            "`var a = 10`：省略型別，Go 依右邊的值推斷。",
            "`a := 10`：短宣告，最常用，**只能用在函式內**，函式外一定要用 `var`。",
            "`:=` 是**宣告新變數**，`=` 是**修改已存在的變數**。",
          ],
        },
        {
          title: "型別推斷",
          items: [
            "`42` 推斷為 `int`，`3.14` 推斷為 `float64`，`\"hi\"` 推斷為 `string`。",
            "型別一旦決定就固定：`v := 42` 之後不能再寫 `v = \"hello\"`（和 TypeScript 一樣）。",
            "用 `fmt.Printf(\"%T\\n\", v)` 可以印出變數的型別。",
          ],
        },
        {
          title: "型別轉換",
          items: [
            "Go **不會自動轉型**，連 `int` 和 `float64` 相加都會編譯錯誤。",
            "用 `型別(值)` 明確轉換：`float64(i)`、`int(f)`。",
            "小數轉整數會**直接捨去**：`int(3.9)` 是 `3`，不是四捨五入。",
          ],
        },
        {
          title: "常數 const",
          items: [
            "`const MaxRetry = 3`，值設定後不能修改。",
            "常數**不能用 `:=`** 宣告。",
            "只能放數字、字串、`bool`，不像 JS 的 `const` 可以放物件。",
            "沒寫型別的數字常數，會依使用的地方自動變成需要的型別，不需要手動轉型。",
          ],
        },
      ],
      code: `package main

import "fmt"

func main() {
	var a int = -10
	var b float64 = 3.14
	var c string = "Hello, Golang!"
	var d bool = true
	var e rune = 'a'

	fmt.Println(a, b, c, d, e)
}`,
      output: "-10 3.14 Hello, Golang! true 97",
      pitfalls: [
        "宣告了卻沒使用的區域變數會編譯失敗。",
        "沒給初始值的變數會是「零值」：`int` 為 `0`、`string` 為 `\"\"`、`bool` 為 `false`。",
        "想印出 rune 對應的字元可用 `fmt.Printf(\"%c\", e)` 或 `string(e)`。",
      ],
    },
    {
      id: "basic-io",
      title: "基本輸入輸出",
      source: "basic-io/",
      date: "2026-09-30",
      tags: ["基礎", "fmt", "輸入"],
      summary: "用 fmt.Scanln 讀取使用者輸入，並把結果算出來印出。",
      points: [
        "`fmt.Print()` 不換行，適合用在提示文字後面直接讓使用者輸入。",
        "`fmt.Scanln(&a, &b)` 讀一行輸入，以空格分隔依序存進 `a`、`b`。",
        "變數前要加 `&`（取位址），Scanln 才能把值**寫回**變數裡 — 這跟後面的指標章節有關。",
      ],
      code: `package main

import "fmt"

func main() {
	var a int
	var b int
	fmt.Print("請輸入兩個整數，用空格分隔: ")
	fmt.Scanln(&a, &b)
	var result int = a + b
	fmt.Println("兩個整數的和為: ", a, " + ", b, " = ", result)
}`,
      output: "請輸入兩個整數，用空格分隔: 3 4\n兩個整數的和為:  3  +  4  =  7",
      pitfalls: [
        "Println 會在每個參數之間自動加空格，所以字串裡再加空格會變成兩格。想精準排版用 `fmt.Printf(\"%d + %d = %d\\n\", a, b, result)`。",
        "忘了加 `&` 寫成 `fmt.Scanln(a)`，變數不會被改到。",
      ],
    },
    {
      id: "flow-if",
      title: "流程控制：if / else",
      source: "flow-if/",
      date: "2026-09-30",
      tags: ["流程控制"],
      summary: "依條件決定要走哪一段程式。",
      points: [
        "條件**不需要**小括號：`if money > 10000 { ... }`。",
        "大括號是**必須**的，即使只有一行也不能省略。",
        "`else` 必須和前一個 `}` 寫在同一行：`} else {`。",
        "多個條件可串接 `else if`。",
      ],
      code: `package main

import "fmt"

func main() {
	var money int
	fmt.Println("你想領多少錢: ")
	fmt.Scanln(&money)

	if money > 10000 {
		fmt.Println("你領的錢太多了，請重新輸入")
	} else {
		fmt.Println("你領的錢是: ", money)
	}

	fmt.Println("執行完畢")
}`,
      pitfalls: [
        "`}` 換行後才寫 `else` 會編譯錯誤（Go 會在行尾自動補分號）。",
        "比較運算子：`==` `!=` `>` `<` `>=` `<=`；邏輯運算子：`&&` `||` `!`。",
      ],
    },
    {
      id: "for",
      title: "迴圈：for、break、continue",
      source: "for/",
      date: "2026-09-30",
      tags: ["流程控制", "迴圈", "函式"],
      summary: "Go 只有 for 一種迴圈，但可以寫出三種形式。",
      points: [
        "**經典三段式**：`for i := 1; i <= 10; i++ { ... }`。",
        "**像 while**：`for x > 0 { ... }`，只寫條件。",
        "**無限迴圈**：`for { ... }`（或 `for true`），靠 `break` 跳出。",
        "`:=` 是短變數宣告，自動推斷型別，只能用在函式內。",
        "`break` 直接結束整個迴圈；`continue` 跳過這一圈剩下的程式，進入下一圈。",
        "自訂函式：`func doSum(msg string) { ... }`，參數寫成 `名稱 型別`。",
      ],
      code: `func main() {
	var result int
	for i := 1; i <= 10; i++ {
		result += i
	}
	fmt.Println(result) // 55

	doBreak()
}

func doBreak() {
	var x int = 0
	for x < 100 {
		fmt.Println("數到:", x)
		x++
		if x == 1 {
			fmt.Println("跳過:", x)
			x++
			continue
		}
		if x == 5 {
			break
		}
	}
}

func doSum(msg string) {
	var result int = 0
	fmt.Println(msg, "-請輸入數字:(0結束)")
	for {
		var n int
		fmt.Scanln(&n)
		if n == 0 {
			break
		}
		result += n
	}
	fmt.Println("總和:", result)
}`,
      output: "55\n數到: 0\n跳過: 1\n數到: 2\n數到: 3\n數到: 4",
      pitfalls: [
        "doBreak 的輸出可以自己手動追蹤一次：`x` 在 continue 前多加了一次，所以不會印出「數到: 1」。",
        "`x++` 在 Go 是陳述句，不能寫成 `y := x++`。",
        "無限迴圈忘記寫 break 條件，程式會停不下來（Ctrl+C 中斷）。",
      ],
    },
    {
      id: "return",
      title: "函式回傳值（多回傳）",
      source: "return/",
      date: "2026-09-30",
      tags: ["函式"],
      summary: "Go 的函式可以一次回傳多個值。",
      points: [
        "回傳型別寫在參數後面；多個回傳值用括號包起來：`func sum(n1 int, n2 int) (int, string)`。",
        "`return result, text` 依序回傳。",
        "接收：`r, x = sum(3, 4)`，或直接用 `r, x := sum(3, 4)` 宣告加接收。",
        "`fmt.Sprintf()` 格式化後**回傳字串**，不會印出；`%d` 代表整數。",
        "相同型別的參數可合併：`func sum(n1, n2 int)`。",
      ],
      code: `package main

import "fmt"

func main() {
	var r int
	var x string
	r, x = sum(3, 4)
	fmt.Println(r, x)
}

func sum(n1 int, n2 int) (int, string) {
	var result int = n1 + n2
	return result, fmt.Sprintf("總和=%d", result)
}`,
      output: "7 總和=7",
      pitfalls: [
        "不需要的回傳值用 `_` 丟掉：`r, _ := sum(3, 4)`。",
        "多回傳最常見的用法是 `value, err := ...`，之後學錯誤處理會一直看到。",
      ],
    },
    {
      id: "struct",
      title: "結構體：struct",
      source: "struct/",
      date: "2026-09-30",
      tags: ["型別", "struct"],
      summary: "用 struct 把相關資料欄位組合成一個自訂型別。",
      points: [
        "`type Student struct { ... }` 宣告一個包含多個欄位的自訂型別。",
        "建立值時可用 `Student{Name: \"小明\", Age: 18}`，欄位名稱和值以冒號配對。",
        "用點號存取或修改欄位，例如 `student.Name`、`student.Age++`。",
        "結構體值可以直接指定給變數；這個例子不需要指標。",
      ],
      code: `package main

import "fmt"

type Student struct {
	Name string
	Age  int
}

func main() {
	student := Student{
		Name: "小明",
		Age:  18,
	}

	fmt.Println("姓名:", student.Name)
	fmt.Println("年齡:", student.Age)

	student.Age++
	fmt.Println("明年年齡:", student.Age)
}`,
      output: "姓名: 小明\n年齡: 18\n明年年齡: 19",
      pitfalls: [
        "建立結構體值時，欄位名稱要和定義中的欄位一致，型別也要相符。",
        "欄位名稱要**大寫開頭**，套件外部才能存取；小寫開頭的欄位在轉成 JSON 時會直接消失，而且不會報錯。",
        "存取欄位使用 `.`，不是指標用的 `*`。",
      ],
    },
    {
      id: "point",
      title: "指標：& 與 *",
      source: "point/",
      date: "2026-09-30",
      tags: ["指標", "函式"],
      summary: "用指標讓函式能修改外面的變數（pass by pointer）。",
      points: [
        "`&w`：取得變數 `w` 的**記憶體位址**。",
        "`*string`：「指向 string 的指標」這個型別，例如 `var wPtr *string = &w`。",
        "`*wPtr`：**反解（dereference）**，透過位址拿到 / 修改原本的值。",
        "**Pass by value**：一般參數傳的是副本，函式內改了，外面不會變。",
        "**Pass by pointer**：傳入位址 `add2(&a)`，函式內用 `*xPtr += 1` 就能改到外面的 `a`。",
        "`fmt.Scanln(&msg)` 就是 pass by pointer 的實例。",
      ],
      code: `package main

import "fmt"

func main() {
	var w string = "Hello"
	var wPtr *string = &w
	fmt.Printf("記憶體位置:%p\\n", wPtr)
	fmt.Printf("反解:%s\\n", *wPtr)

	var a int = 10
	add2(&a)
	fmt.Println("add2() a=", a) // 11
}

// 只是修改副本，外面的值不變
func add(x int) {
	x = x + 1
}

// 透過指標參數修改原本的值
func add2(xPtr *int) {
	*xPtr += 1
}`,
      output: "記憶體位置:0xc000014070\n反解:Hello\nadd2() a= 11",
      pitfalls: [
        "印記憶體位址用的是 `%p`，`%s` 是字串（練習檔 point.go 的註解寫成 %s，記得修正）。",
        "`*` 出現在型別前（`*int`）是「指標型別」；出現在變數前（`*xPtr`）是「取值」。",
        "指標的零值是 `nil`，對 nil 指標取值會讓程式 panic。",
      ],
    },
    {
      id: "struct-literal",
      title: "Struct literal 與複合值寫法",
      source: "go-basics/main.go",
      date: "2026-12-08",
      tags: ["型別", "struct"],
      summary: "建立 struct 值的幾種寫法，以及 Go 所有複合值共用的 `型別{內容}` 格式。",
      points: [
        "具名式：`Vertex{X: 1, Y: 2}`；位置式：`Vertex{1, 2}`，依欄位順序對應。",
        "沒填的欄位是零值：`Vertex{X: 1}` 得到 `{1 0}`，`Vertex{}` 得到 `{0 0}`。",
        "`&Vertex{X: 1, Y: 2}` 建立後直接取得指標（型別 `*Vertex`），不用先建變數再取 `&`。",
        "**實務上一律用具名式**：之後 struct 加欄位時，位置式會編譯失敗或對錯欄位。",
      ],
      sections: [
        {
          title: "型別{內容}",
          items: [
            "`[6]int{2, 3, 5, 7, 11, 13}` 中，`[6]int` 是型別，`{...}` 才是內容。",
            "Go 的 `[]` 只用在**型別**（`[]int`）和**取值**（`s[0]`、`s[1:4]`），`{}` 負責裝內容。",
            "struct、array、slice、map 都是同一個格式：`Vertex{...}`、`[3]int{...}`、`[]int{...}`、`map[string]int{...}`。",
            "最外層的型別不能省略：`var s []int = {2, 3, 4}` 會編譯錯誤（syntax error: unexpected {）。",
            "例外：外層已寫型別時，**元素**可以省略型別，例如 `[]Order{{ID: \"WO-001\"}}`、`map[string]Vertex{\"A\": {1, 2}}`。",
            "多行寫法時，**最後一個元素後面也要逗號**；JS 可省略，Go 不行。",
          ],
        },
      ],
      code: `type Vertex struct {
	X, Y int
}

func moveRight(p *Vertex) {
	p.X++
}

func main() {
	v1 := Vertex{X: 1, Y: 2}
	v2 := Vertex{X: 1}
	v3 := Vertex{}
	p := &Vertex{X: 1, Y: 2}

	moveRight(p)
	moveRight(p)
	fmt.Println(v1, v2, v3, *p)
}`,
      output: "{1 2} {1 0} {0 0} {3 2}",
      pitfalls: [
        "中括號裡有數字是 array（`[3]int`），沒有數字是 slice（`[]int`），只差一個字但型別完全不同。",
        "說明文件裡的 `[]T`、`*T`，`T` 只是「任意型別」的代稱，寫程式時要換成真正的型別。",
      ],
    },
    {
      id: "array-slice",
      title: "Array 與 Slice",
      source: "go-basics/main.go",
      date: "2026-12-08",
      tags: ["型別", "slice"],
      summary: "Array 長度固定、很少直接用；slice 是看著底層 array 的窗口，是實務上最常用的「陣列」。",
      points: [
        "Array：`[n]T`，長度固定，而且長度是型別的一部分（`[2]int` 和 `[3]int` 是不同型別）。只用在數量天生固定的資料，例如 RGB。",
        "Slice：`[]T`，長度可變，最接近 JS 的 array。**不確定時就用 slice**。",
        "`s[low:high]`：包含 low、不包含 high，規則同 JS 的 `slice(1, 4)`。",
        "省略 low 預設是 `0`，省略 high 預設是長度：`s[:10]` 取前 10 筆、`s[1:]` 跳過第一筆。",
        "`len(s)` 是元素個數，等於 JS 的 `.length`。",
      ],
      sections: [
        {
          title: "Slice 不複製資料",
          items: [
            "Slice 只是窗口：`b := names[1:3]` **不會複製**，改 `b[0]` 就是改 `names[1]`，看著同一段的其他 slice 也會變。這點和 JS 的 `slice()` 不同。",
            "Slice 傳進函式時，複製的是窗口，兩個窗口看同一個底層 array，所以函式內**改元素**外面看得到，不需要指標。",
            "但在函式內 `append` **加元素**，外面看不到，要把結果回傳。",
            "Struct 傳進函式是完整複製，要修改仍然需要指標 `*T`。",
          ],
        },
        {
          title: "cap 容量",
          items: [
            "`cap(s)`：從窗口起點到底層 array 結尾的格數（包含看得到的部分）。",
            "只有移動起點（改 low，例如 `s[2:]`）cap 才會變小；`s[:1]` 只改終點，cap 不變。",
            "cap 不是拿來主動操作的，主要影響 `append` 是否需要擴充。確切數字由 Go 決定，**不要依賴**。",
          ],
        },
      ],
      code: `func main() {
	names := [4]string{"John", "Paul", "George", "Ringo"}

	a := names[0:2]
	b := names[1:3]
	b[0] = "XXX" // 改到的是 names[1]
	fmt.Println(a, b)
	fmt.Println(names)

	s := []int{2, 3, 5, 7, 11, 13}
	fmt.Println(s[1:4], s[:2], s[4:], len(s))
}`,
      output: "[John XXX] [XXX George]\n[John XXX George Ringo]\n[3 5 7] [2 3] [11 13] 6",
      pitfalls: [
        "`list[:10]` 超過 cap 會 panic，不像 JS 的 `slice(0, 10)` 會默默回傳現有筆數；先用 `len()` 檢查再切。",
        "不要把 Go 的 `[low:high]` 當成 JS 的 `slice()`，以為改了不會影響原本的資料。",
      ],
    },
    {
      id: "slice-nil-make-append",
      title: "nil slice、make 與 append",
      source: "go-basics/main.go",
      date: "2026-12-08",
      tags: ["slice", "零值"],
      summary: "slice 的零值是 nil；用 append 加元素、用 make 預留空間。回傳給前端時要注意 JSON 的 null。",
      points: [
        "`var s []int` 不給值 → 零值 `nil`，len、cap 都是 0，還沒有底層 array。",
        "`s := []int{}` 是**自己建立的空 slice**，不是零值，`s == nil` 為 `false`。",
        "nil slice 可以安全使用：`len()` 回傳 0、可以 `append`、可以 range。判斷有沒有資料統一用 `len(s) == 0`。",
        "`s = append(s, 1)`：加到後面並**回傳新的 slice，一定要接回來**；可一次加多個：`append(s, 2, 3, 4)`。",
        "`make([]T, len, cap)`：`make([]int, 5)` 是 5 格零值；`make([]int, 0, 5)` 是 0 格但預留 5 格。",
      ],
      sections: [
        {
          title: "nil 與空 slice 轉 JSON",
          items: [
            "nil slice 轉 JSON 是 `null`，空 slice 是 `[]`；但 `fmt.Println` 兩者都印 `[]`，**光看印出來分不出來**。",
            "用 `var result []T` 再 append，查無資料時迴圈一次都沒跑，回傳 nil → 前端 `res.data.map()` 報錯。",
            "要回傳給前端的 slice 用 `[]T{}` 或 `make` 建立；實務上依團隊既有做法為準。",
          ],
        },
        {
          title: "append 擴充與預留空間",
          items: [
            "空間不夠時 append 會「搬家」：建更大的 array → 複製舊資料 → 舊空間交給 Go 自動回收。cap 大約翻倍成長。",
            "實測 1000 筆只搬家約 10 次，一般業務資料量感受不到差異。",
            "知道筆數時寫 `make([]T, 0, n)`：成本低、能表達「結果有 n 筆」的意圖，資料量很大時才有明顯效益。",
            "`make([]T, 0, n)` 搭配 `append`；`make([]T, n)` 搭配 `s[i] = ...`。用錯會在前面多出 n 個零值。",
          ],
        },
      ],
      code: `// 從工單中找出 pending 的工單編號
func findPending(ids []string, statuses []string) []string {
	result := []string{} // 若寫 var result []string，查無資料時 JSON 會是 null

	for i := 0; i < len(ids); i++ {
		if statuses[i] == "pending" {
			result = append(result, ids[i])
		}
	}
	return result
}

func main() {
	var a []int
	b := []int{}
	fmt.Println(a == nil, b == nil, len(a), len(b))

	ids := []string{"WO-001", "WO-002"}
	fmt.Println(findPending(ids, []string{"pending", "done"}))
	fmt.Println(findPending(ids, []string{"done", "done"}))

	pre := make([]string, 0, 10)
	fmt.Println(len(pre), cap(pre))
}`,
      output: "true false 0 0\n[WO-001]\n[]\n0 10",
      pitfalls: [
        "寫 `append(s, 1)` 沒有用 `s =` 接回來，編譯器會報錯，結果也會被丟掉。",
        "`make([]string, 3)` 之後再 append，結果是 `[   WO-001]`，前面多了 3 個空字串。",
        "`:=` 和 `var ... =` 結果相同；決定是 nil 還是空 slice 的是**右邊有沒有給值**，不是用哪種宣告。",
      ],
    },
    {
      id: "range",
      title: "range 與二維 slice",
      source: "go-basics/main.go",
      date: "2026-12-08",
      tags: ["迴圈", "slice"],
      summary: "用 range 走訪 slice；注意拿到的值是複本。二維 slice 每一列都要自己建立。",
      points: [
        "`for i, v := range s`：每一圈給索引和**元素的複本**。順序和 JS 的 `forEach((v, i))` 相反。",
        "`for _, v := range s` 只要值；`for i := range s` 只要索引。",
        "`_` 用來丟掉不需要的值，因為 Go 宣告了卻沒用的變數會編譯失敗。",
        "**讀資料用 `v`，改資料用 `s[i]`**。只讀時寫 `for _, v`，讀程式的人一看就知道這裡不會修改。",
      ],
      sections: [
        {
          title: "v 是複本（和 JS 直覺相反）",
          items: [
            "`o.Status = \"done\"` 只改到複本，原本的 slice 不變；要寫 `orders[i].Status = \"done\"`。",
            "JS 陣列裡的物件是參考，`forEach` 改屬性會改到原陣列；Go 的 struct 是值，行為像 JS 的數字（會被複製）。",
            "類似 Vue 3 解構 `reactive` 後失去響應性：拿到的是當下值的複本，和源頭斷了關係。",
          ],
        },
        {
          title: "二維 slice",
          items: [
            "`[][]string`：外層是 slice，每個元素是 `[]string`。取值 `board[列][欄]`，先列後欄，就像 `<tr>` 裡面包 `<td>`。",
            "`make([][]uint8, dy)` 只建了外層，每一列還是 nil，**每一列都要自己再 make**。",
            "實務上二維多見於 CSV / Excel 匯入、交叉報表；超過二維建議改用 struct，用欄位名稱取代數字索引。",
            "`uint8` 是 0～255 的整數（`byte` 是它的別名），超過 255 會繞回 0。一般整數用 `int` 就好。",
          ],
        },
      ],
      code: `type Order struct {
	ID     string
	Status string
	Qty    int
}

func main() {
	orders := []Order{
		{ID: "WO-001", Status: "pending", Qty: 10},
		{ID: "WO-002", Status: "done", Qty: 5},
		{ID: "WO-003", Status: "pending", Qty: 20},
	}
	markDone(orders, "WO-003")
	fmt.Println(orders)
	fmt.Println(totalQty(orders))
	fmt.Println(Pic(4, 3))
}

func markDone(orders []Order, id string) {
	for i, o := range orders {
		if o.ID == id { // 讀：用 o
			orders[i].Status = "done" // 改：用 orders[i]
			return                    // 找到就結束
		}
	}
}

func totalQty(orders []Order) int {
	sum := 0
	for _, o := range orders {
		sum += o.Qty
	}
	return sum
}

// moretypes/18 練習：dy 列 × dx 欄
func Pic(dx, dy int) [][]uint8 {
	result := make([][]uint8, dy) // 只建了外層，每一列還是 nil
	for y := range result {
		result[y] = make([]uint8, dx)
		for x := range result[y] {
			result[y][x] = uint8(x + y)
		}
	}
	return result
}`,
      output: "[{WO-001 pending 10} {WO-002 done 5} {WO-003 done 20}]\n35\n[[0 1 2 3] [1 2 3 4] [2 3 4 5]]",
      pitfalls: [
        "`return` 要放在 `if` 裡面；放在外面，第一圈就結束函式。",
        "`markDone` 傳入不存在的 ID 會默默不做事；實務上呼叫端需要知道結果，之後會用 `error` 處理。",
        "同一份查詢結果要用多次時，先存進變數，不要重複呼叫同一個查詢函式。",
      ],
    },
    {
      id: "map",
      title: "Map",
      source: "go-basics/main.go",
      date: "2026-12-08",
      tags: ["型別", "map"],
      summary: "用 key 找 value 的查詢表，類似 JS 拿物件當查詢表的用法；用之前一定要先建立。",
      points: [
        "`map[K]V`：key 型別是 K、值型別是 V，例如 `map[string]int`。同一張 map 的 key 和值型別都固定。",
        "建立：`make(map[string]int)` 或 literal `map[string]int{\"M-100\": 500}`。",
        "新增 / 修改：`m[k] = v`；讀取：`m[k]`；刪除：`delete(m, k)`，刪除不存在的 key 不會出錯。",
        "讀不存在的 key 會得到**值型別的零值**，所以計數可以直接寫 `count[k]++`（JS 要寫 `(count[k] || 0) + 1`）。",
        "`v, ok := m[k]`：`ok` 為 `false` 表示 key 不存在，用來分辨「值剛好是 0」和「根本沒有這個 key」。",
      ],
      sections: [
        {
          title: "nil map",
          items: [
            "`var m map[string]int` 是 nil map：可以讀、可以 `len`，但**寫入會 panic**（assignment to entry in nil map）。",
            "和 nil slice 不同：nil slice 可以 append，因為 append 會回傳新的 slice；map 寫入是直接放進現有的 map，沒建立就沒地方放。",
            "nil map 轉 JSON 是 `null`，空 map 是 `{}`；印出來都是 `map[]`，要用 `m == nil` 才分得出來。",
            "原則：slice 和 map 用之前都先建立（`[]T{}`、`map[K]V{}` 或 `make`）。",
          ],
        },
        {
          title: "key 與實務用途",
          items: [
            "key 常用 `string`、`int`；slice 不能當 key（無法用 `==` 比較）。JS 物件的 key 一律轉成字串，Go 的 int key 就是 int。",
            "用 ID 查資料：把 slice 轉成 `map[string]Order`，不用每次跑迴圈比對。",
            "內容固定的對照表用 literal，例如狀態代碼 → 中文標籤。",
            "零值有意義時（庫存 0、金額 0）要用 `ok` 判斷；寫 API 時「庫存 0」和「查無此料號（404）」是不同結果。",
            "`fmt.Println` 印 map 時會依 key 排序。",
          ],
        },
      ],
      code: `package main

import (
	"fmt"
	"strings"
)

// moretypes/23 練習：計算每個字出現幾次
func WordCount(s string) map[string]int {
	words := strings.Fields(s) // 依空白切成 []string
	result := make(map[string]int)
	for _, w := range words {
		result[w]++ // 不存在的 key 讀出零值 0
	}
	return result
}

func main() {
	fmt.Println(WordCount("I am learning Go Go"))
	fmt.Println(WordCount(""))

	stock := map[string]int{
		"M-100": 500,
		"M-200": 0,
	}
	qty, ok := stock["M-200"]
	fmt.Println(qty, ok)
	qty, ok = stock["M-999"]
	fmt.Println(qty, ok)

	delete(stock, "M-100")
	fmt.Println(stock, len(stock))
}`,
      output: "map[Go:2 I:1 am:1 learning:1]\nmap[]\n0 true\n0 false\nmap[M-200:0] 1",
      pitfalls: [
        "`strings.Fields` 只依空白切開，標點符號會黏在字上（例如 `student.`）。",
        "只測空字串抓不到 nil map 的 bug（迴圈沒跑就不會寫入），一般情況和邊界情況都要測。",
        "map 的值是 struct 時，literal 可以省略型別：`map[string]Vertex{\"A\": {1, 2}}`。",
      ],
    },
    {
      id: "slice-vs-map",
      title: "Slice 與 Map 的選擇",
      source: "go-basics/main.go",
      date: "2026-12-11",
      tags: ["slice", "map"],
      summary: "slice 用「位置」找資料，map 用「名字（key）」找資料；依在不在意順序、要不要用 ID 查來選擇。",
      points: [
        "「差別在有沒有 key」不夠精確：slice 的 index 也像 key，但只能是 `0` 到 `len-1` 的整數；map 的 key 可以是 `string`、`int` 等型別。",
        "slice ≈ JS 的 Array；map ≈ JS 拿物件當查詢表的用法。",
        "slice **有順序**；map **沒有順序**，`for range` 每次跑出來的順序都可能不同，不要依賴。JS 物件大致會保留插入順序，Go map 不會。",
        "存取不存在的位置：`s[99]` 會 panic；`m[\"T-999\"]` 回傳零值，不會出錯。",
        "map **不能切**：`m[1:3]` 編譯錯誤（cannot slice）。map 沒有「第幾個」的概念；JS 物件也沒有 `.slice()`。",
      ],
      sections: [
        {
          title: "怎麼選",
          items: [
            "在意順序、要照順序跑一遍 → slice，例如列出低庫存的輪胎。",
            "用名字或 ID 快速找到資料、分類統計 → map，例如依尺寸加總庫存。",
            "用 Code 找一筆資料：slice 要跑迴圈逐筆比對，map 用 `m[code]` 直接拿。",
            "真的要「取 map 其中幾筆」：先把 key 收進 slice 再切，但取到哪幾筆不固定；要固定順序得先排序。",
          ],
        },
        {
          title: "建立 map：make 或 literal",
          items: [
            "`make(map[string]int)` 和 `map[string]int{}` 結果相同，都是可以直接寫入的空 map。",
            "一開始是空的、之後再塞資料 → 習慣用 `make`；建立時就知道初始值 → 用 literal。",
            "`make(map[string]int, 1000)` 可以給預估容量，資料量很大才有感。",
            "兩種都可以時，**同一份檔案統一寫法**比選哪一種重要。",
          ],
        },
      ],
      code: `func main() {
	codes := []string{"T-001", "T-002", "T-003"}
	fmt.Println(codes[1])   // 用位置找
	fmt.Println(codes[0:2]) // slice 可以切

	stock := map[string]int{"T-001": 3, "T-002": 12}
	fmt.Println(stock["T-002"]) // 用 key 找
	fmt.Println(stock["T-999"]) // 不存在 → 零值
	// stock[0:1]               // 編譯錯誤：cannot slice

	// 要切 map，先把 key 收進 slice（順序不固定）
	keys := []string{}
	for k := range stock {
		keys = append(keys, k)
	}
	fmt.Println(len(keys[0:1]))
}`,
      output: "T-002\n[T-001 T-002]\n12\n0\n1",
      pitfalls: [
        "`fmt.Println` 印 map 會依 key 排序，但那只是印出時的處理；`for range` 的順序仍然是隨機的。",
        "只宣告沒建立的 nil map 寫入會 panic；nil slice 卻可以直接 `append`，兩者不同。",
      ],
    },
    {
      id: "func-values",
      title: "Function values：函式也是值",
      source: "go-basics/main.go",
      date: "2026-12-11",
      tags: ["函式"],
      summary: "函式可以存進變數、當參數傳遞，概念等同 JS 的 callback；Go 會在編譯時檢查函式的型別。",
      points: [
        "函式和 `int`、`string` 一樣是值：可以存進變數、當參數傳、當回傳值（closure 會用到）。",
        "函式型別：`func(Tire) bool` 代表「收一個 `Tire`、回傳 `bool`」的函式；傳進去的函式參數和回傳都要完全符合，否則編譯失敗。",
        "傳函式本身寫 `is17`，**不是 `is17()`**；加括號是馬上執行。",
        "沒有名字、直接寫在呼叫處的叫匿名函式：`func(t Tire) bool { return t.Size == \"17吋\" }`，等於 JS 的 `t => t.size === \"17吋\"`。",
        "Go 的 slice 沒有內建 `.filter`，常自己寫一個篩選函式，把「條件」用參數傳進去。",
      ],
      sections: [
        {
          title: "判斷需要額外參數時",
          items: [
            "`isLow(t Tire, threshold int)` 的型別是 `func(Tire, int) bool`，不能直接傳給要求 `func(Tire) bool` 的參數。",
            "在呼叫處包一層匿名函式當**轉接頭**：`func(t Tire) bool { return isLow(t, 5) }`，把額外參數補上去。",
            "JS 一樣的思路：`tires.filter(t => isLow(t, 5))`。",
            "匿名函式可以讀到外面的變數（例如 `threshold`），這就是 closure 的開頭。",
          ],
        },
      ],
      code: `// 篩選流程只寫一次，條件由呼叫端傳入
func filterTires(tires []Tire, match func(Tire) bool) []Tire {
	result := []Tire{}
	for _, t := range tires {
		if match(t) {
			result = append(result, t)
		}
	}
	return result
}

func is17(t Tire) bool {
	return t.Size == "17吋"
}

func isLow(t Tire, threshold int) bool {
	return t.Stock < threshold
}

func main() {
	tires := []Tire{
		{Code: "T-001", Size: "15吋", Stock: 3},
		{Code: "T-002", Size: "17吋", Stock: 12},
		{Code: "T-005", Size: "17吋", Stock: 4},
	}

	// 傳函式本身：is17，不是 is17()
	fmt.Println(filterTires(tires, is17))

	// 需要額外參數時，包一層匿名函式當轉接頭
	threshold := 5
	fmt.Println(filterTires(tires, func(t Tire) bool {
		return isLow(t, threshold)
	}))
}`,
      output: "[{T-002 17吋 12} {T-005 17吋 4}]\n[{T-001 15吋 3} {T-005 17吋 4}]",
      pitfalls: [
        "Tour 範例的 `compute(hypot)` 固定拿 `3, 4` 計算，只是語法示範，實務不會這樣寫。",
        "只有一種條件時，直接寫 `lowStock(tires, 5)` 比 `filterTires` + 判斷函式簡單；什麼時候值得抽出來，見「何時抽出共用函式」。",
      ],
    },
    {
      id: "closures",
      title: "Function closures",
      source: "go-basics/main.go",
      date: "2026-12-14",
      tags: ["函式", "closure"],
      summary: "closure 是會記住外面變數的函式，可以在多次呼叫之間保留狀態；行為和 JS 的 closure 一樣。",
      points: [
        "外層函式執行完，被回傳函式用到的變數**不會消失**，會跟著那個函式一起留下來。",
        "`func adder() func(int) int`：`adder` 不收參數，回傳一個「收 `int`、回傳 `int`」的函式。",
        "**每呼叫一次外層函式，就產生一份新的、獨立的變數**：`pos, neg := adder(), adder()` 各有自己的 `sum`，互不影響。",
        "`fibonacci()` 回傳的是函式，要先 `f := fibonacci()` 存起來，之後重複呼叫 `f()` 才會用到同一份狀態。",
      ],
      sections: [
        {
          title: "結構：只做一次 vs 每次呼叫",
          items: [
            "只做一次的（建立狀態）放在**外層函式**，例如 `idx := 0`。",
            "每次呼叫要做的事放在**匿名函式**裡。",
            "要回傳「更新前」的值時：先存起來 → 更新狀態 → 回傳存起來的值。`return` 之後的程式不會執行。",
            "`a, b = b, a+b`：右邊先全部算完再一起指定，同 JS 的 `[a, b] = [b, a + b]`。",
          ],
        },
        {
          title: "實務用途與替代寫法",
          items: [
            "**記住設定**（最常見）：`stockBelow(5)` 回傳一個記住門檻的判斷函式，可以直接當參數傳出去。",
            "需要**好幾組獨立狀態**：兩條產線各自 `newShift()`，進度互不影響；用 package 層級變數只有一份，會互相干擾。",
            "只是依序印一次，用迴圈的 `i` 就夠了：`shifts[i%len(shifts)]`，不需要 closure。",
            "需要記住狀態又要有多組實例時，Go 實務上更常用 **struct + method**（Methods and interfaces 章節）。",
            "`(idx + 1) % len(shifts)` 是「輪流、到底回到第一個」的常見寫法，看到時知道意思就好，`if/else` 比較好讀。",
          ],
        },
      ],
      code: `// 輪班：每呼叫一次回傳下一個班別
func newShift() func() string {
	shifts := []string{"早班", "中班", "晚班"} // 外層：只做一次
	idx := 0
	return func() string {
		shift := shifts[idx] // 先存起來
		if idx < len(shifts)-1 {
			idx++
		} else {
			idx = 0
		}
		return shift
	}
}

// 記住設定：回傳「庫存低於 threshold」的判斷函式
func stockBelow(threshold int) func(int) bool {
	return func(stock int) bool {
		return stock < threshold
	}
}

// moretypes/26 練習
func fibonacci() func() int {
	a, b := 0, 1
	return func() int {
		current := a
		a, b = b, a+b
		return current
	}
}

func main() {
	lineA := newShift()
	lineB := newShift()
	fmt.Println(lineA(), lineA(), lineB()) // 各自記住自己的進度

	below5 := stockBelow(5)
	fmt.Println(below5(3), below5(12))

	f := fibonacci()
	nums := []int{}
	for i := 0; i < 10; i++ {
		nums = append(nums, f())
	}
	fmt.Println(nums)
	fmt.Println(fibonacci()()) // 每次都建立新的狀態 → 永遠是 0
}`,
      output: "早班 中班 早班\ntrue false\n[0 1 1 2 3 5 8 13 21 34]\n0",
      pitfalls: [
        "`fmt.Println(fibonacci())` 印出的是函式的記憶體位址（如 `0x47b2a0`），不是數字。",
        "迴圈裡寫 `fibonacci()()` 每一圈都會建立新的狀態，永遠拿到第一個值。",
        "先 `return a` 再寫更新，更新永遠不會執行，每次都回傳同一個值。",
        "把狀態宣告在函式外（`var shifts = ...`）語法正確，但整個 package 都能改；只有 closure 用到就放進外層函式。",
        "Fibonacci 練習的重點和數學無關，概念和輪班練習完全相同；卡在數學可以跳過。",
      ],
    },
    {
      id: "extract-common",
      title: "何時抽出共用函式（庫存查詢三輪練習）",
      source: "go-basics/main.go",
      date: "2026-12-14",
      tags: ["函式", "設計"],
      summary: "用「主管陸續提需求」的庫存查詢，比較每個需求各寫一個函式和抽出共用篩選函式的差異與代價。",
      points: [
        "值得抽出來的時機：**好幾個地方有「一定要一起改」的共同部分**。同樣的結構重複到第三次，再考慮抽出。",
        "抽出來不會讓各查詢的條件消失：條件就是需求本身，省掉的是重複的迴圈、`append` 和共同規則。每個查詢只寫「跟別人不一樣的地方」。",
        "只有一個需求時，`lowStock(tires, 5)` 最好；`filterTires` + `isLow` 反而更複雜，門檻還被寫死。",
        "條件複雜、有業務意義、又在多處使用，才值得取名字，例如 `needsRestock(t)`；只用一次的短條件直接寫在呼叫處。",
      ],
      sections: [
        {
          title: "三輪練習的過程",
          items: [
            "第一輪：每個需求各寫一個函式（17 吋、庫存超過 10、15 吋且庫存少於 5），每個函式真正不同的只有 `if` 那一行。",
            "第二輪：新增 `Discontinued` 欄位，規定「停產品不得出現在任何查詢」→ 要改 4 個地方，而且之前寫的 `filterTires` 被漏改了。",
            "第三輪：共同規則放進篩選函式，再新增「負數庫存是資料錯誤，一律排除」→ 只改 1 個地方，所有查詢自動套用。",
            "漏改不會有編譯錯誤，程式照樣跑，只是結果錯誤，是最難發現的 bug。",
          ],
        },
        {
          title: "抽出來的代價",
          items: [
            "**規則被藏起來**：只看呼叫處 `t.Size == \"18吋\"`，看不出停產品和負數庫存已被排除，要點進共用函式才知道。",
            "**例外需求會卡住**：「列出所有停產品」時，共用函式先把停產品濾掉了，只能另寫函式或加參數控制。",
            "**名稱要誠實**：函式含有公司規則時，`filterActiveTires` 比 `filterTires` 更能讓人知道有額外規則。",
            "legacy 專案常見兩種狀況：同樣條件散在十幾個地方，或共用函式裡塞滿處理例外的 `if`。兩者都是這個取捨沒處理好的結果。",
          ],
        },
      ],
      code: `type Tire struct {
	Code         string
	Size         string
	Stock        int
	Discontinued bool // 是否停產
}

// 共同規則只寫一次：排除停產品與負數庫存（資料錯誤）
func filterActiveTires(tires []Tire, match func(Tire) bool) []Tire {
	result := []Tire{}
	for _, t := range tires {
		if !t.Discontinued && t.Stock >= 0 && match(t) {
			result = append(result, t)
		}
	}
	return result
}

func main() {
	tires := []Tire{
		{Code: "T-001", Size: "15吋", Stock: 3},
		{Code: "T-002", Size: "17吋", Stock: 12, Discontinued: true},
		{Code: "T-005", Size: "17吋", Stock: 4},
		{Code: "T-006", Size: "15吋", Stock: 0, Discontinued: true},
		{Code: "T-007", Size: "18吋", Stock: 15},
		{Code: "T-008", Size: "18吋", Stock: -2},
	}

	// 每個查詢只寫自己特有的條件
	fmt.Println(filterActiveTires(tires, func(t Tire) bool {
		return t.Size == "17吋"
	}))
	fmt.Println(filterActiveTires(tires, func(t Tire) bool {
		return t.Size == "15吋" && t.Stock < 5
	}))
	fmt.Println(filterActiveTires(tires, func(t Tire) bool {
		return t.Size == "18吋"
	}))
}`,
      output: "[{T-005 17吋 4 false}]\n[{T-001 15吋 3 false}]\n[{T-007 18吋 15 false}]",
      pitfalls: [
        "沒用到的**變數和 import** 會編譯失敗，但沒用到的**函式**不會；改寫後留下的舊函式容易被誤用（練習中留下的 `SizeOver18` 就沒有排除負數庫存）。",
        "struct 新增欄位時，具名式 literal 沒寫的欄位是零值（`Discontinued` 為 `false`），既有資料不用改。",
        "函式名稱開頭大寫是 exported，只在自己 package 用的函式用小寫開頭（例如 `StockOver10` → `stockOver10`）。",
        "函式名稱要和行為一致：判斷「等於 17 吋」的函式取名 `sizeOver17` 會讓人誤會。",
      ],
    },
    {
      id: "methods",
      title: "Method 與 pointer receiver",
      source: "go-basics/main.go",
      date: "2026-12-15",
      tags: ["函式", "指標", "struct"],
      summary: "method 是綁在型別上的函式；要修改 struct 的資料，receiver 要用 `*`。對應 Go Tour methods/1–8。",
      points: [
        "`func (t Tire) IsAvailable() bool`：`(t Tire)` 是 receiver，可以把它想成「移到函式名稱前面的第一個參數」。",
        "**method 要修改資料，receiver 就要用 `*Tire`**。用 `Tire` 拿到的是複製品，改完就丟掉了。",
        "receiver 寫錯**不會有編譯錯誤**，程式照樣跑，只是資料沒改到。",
        "用 `.` 呼叫 method 時，`&` 和 `*` 都不用自己寫：`tire.Restock(10)` 會自動轉成 `(&tire).Restock(10)`，`p.IsAvailable()` 也會自動轉成 `(*p).IsAvailable()`。",
        "一般 function **不會自動轉換**：參數是 `*Tire` 就一定要傳 `&tire`，少了 `&` 會編譯錯誤。",
      ],
      sections: [
        {
          title: "method 與 function 對照",
          items: [
            "定義：`func (t *Tire) Restock(qty int)` vs `func Restock(t *Tire, qty int)`。",
            "呼叫：`tire.Restock(10)` vs `Restock(&tire, 10)`。",
            "跟單一型別本身相關的操作（`IsAvailable`）通常寫成 method；處理一整批資料的（`filterTires`）寫成 function 比較自然。",
          ],
        },
        {
          title: "怎麼選 Tire 還是 *Tire（methods/8）",
          items: [
            "有任何一個 method 要修改資料 → **全部用 `*`**，同一個型別不要混用。",
            "struct 很大，或代表共用的東西（例如持有資料庫連線的 `OrderService`）→ 全部用 `*`。",
            "struct 很小、只是單純的值 → 可以全部用非指標。拿不定主意時，用 `*` 通常不會錯。",
            "實務上用 method 改欄位的情境不多，資料異動大多直接寫 SQL `UPDATE`；`*` receiver 最常見於 Service / Handler。",
          ],
        },
        {
          title: "& 與 * 對照",
          items: [
            "`&tire`：取得輪胎的地址，`Tire` → `*Tire`。",
            "`*p`：從地址取回輪胎本體，`*Tire` → `Tire`。",
            "`p := &tire` 之後，`p` 和 `&tire` 指向同一顆輪胎；特地存成 `p` 多半只是教學範例拆開寫。",
          ],
        },
      ],
      code: `type Tire struct {
	Code         string
	Stock        int
	Discontinued bool
}

// 只讀取：判斷是否可販售
func (t *Tire) IsAvailable() bool {
	return t.Stock > 0 && !t.Discontinued
}

// 會修改資料：一定要用 *Tire
func (t *Tire) Restock(qty int) {
	t.Stock += qty
}

func (t *Tire) Discontinue() {
	t.Discontinued = true
}

// 錯誤示範：receiver 是複製品，改了也沒用（實務上也不要混用 Tire / *Tire）
func (t Tire) DiscontinueWrong() {
	t.Discontinued = true
}

// function 版本：呼叫時要自己寫 &
func DiscontinueTire(t *Tire) {
	t.Discontinued = true
}

func main() {
	tire := Tire{Code: "T-004", Stock: 1}

	tire.Restock(10) // Go 自動轉成 (&tire).Restock(10)
	fmt.Println(tire.Stock)

	tire.DiscontinueWrong()
	fmt.Println(tire.IsAvailable()) // 還是 true，沒改到

	tire.Discontinue()
	fmt.Println(tire.IsAvailable())

	other := Tire{Code: "T-007", Stock: 15}
	DiscontinueTire(&other) // 少了 & 會編譯錯誤
	fmt.Println(other.Discontinued)

	// range 的 v 是複本：要修改 slice 內的資料要用索引
	tires := []Tire{{Code: "T-001", Stock: 3}, {Code: "T-002", Stock: 5}}
	for _, v := range tires {
		v.Restock(100) // 改到的是複本 v
	}
	for i := range tires {
		tires[i].Restock(1) // 改到 slice 裡的本體
	}
	fmt.Println(tires)
}`,
      output: "11\ntrue\nfalse\ntrue\n[{T-001 4 false} {T-002 6 false}]",
      pitfalls: [
        "`func (t Tire) Discontinue()` 能編譯、能執行，但 `Discontinued` 永遠不會變成 `true`。",
        "`DiscontinueTire(tire)` 編譯錯誤：`cannot use tire (variable of struct type Tire) as *Tire value`，意思是「要的是地址，給的是本體」，加上 `&` 即可。",
        "`&tire.Restock(5)` 編譯錯誤：`.` 優先於 `&`，會被解讀成 `&(tire.Restock(5))`；要寫 `(&tire).Restock(5)`，但直接 `tire.Restock(5)` 就好。",
        "`for _, v := range tires` 裡呼叫 `v.Restock()` 可以編譯（Go 自動取 `&v`），但改到的是複本 `v`，不是 `tires[i]`。能不能呼叫，和會不會改到本體是兩回事。",
      ],
    },
    {
      id: "interfaces",
      title: "Interface：只認 method 的型別",
      source: "go-basics/methods/main.go",
      date: "2026-12-15",
      tags: ["interface", "struct", "指標"],
      summary: "interface 是一份「要有哪些 method」的清單；有這些 method 的型別就自動符合，可以當成這個 interface 來用。對應 Go Tour methods/9–10。",
      points: [
        "interface 像使用端門口的檢查：`Sellable` 只檢查**有沒有 `IsAvailable() bool`**，有就放行，沒有就編譯錯誤。",
        "**struct 描述「有什麼資料」（欄位），interface 描述「會做什麼」（method）**。interface 不能放欄位。",
        "不用宣告「我要符合哪個 interface」，method 對上就自動符合（implicitly）。一個型別可以同時符合好幾個 interface。",
        "method 的**名稱、參數、回傳型別**都要完全一致：`IsTireAvailable()`、`IsAvailable() string` 都對不上。",
        "因為 interface 也是型別，`[]Product` 可以放輪胎、內胎、輪框：每個元素的型別都是 `Product`。",
      ],
      sections: [
        {
          title: "要不要加 &",
          items: [
            "method 寫在 `*Tire` 上 → 只有 `*Tire` 符合，放進 interface 要寫 `&tire` 或 `&Tire{...}`。",
            "method 寫在 `Tire` 上 → `Tire` 和 `*Tire` 都符合，加不加 `&` 都可以。",
            "用 `.` 直接呼叫 method 時 Go 會自動補 `&`；放進 interface 時**不會**自動補。",
            "同一個型別的 method 統一用 `*` 是慣例，看的是型別**所有**的 method（包含不在 interface 裡的 `Restock`）。混用可以編譯、結果也正確，只是容易搞混。",
          ],
        },
        {
          title: "使用端只能用清單上的 method",
          items: [
            "每個型別的 method 各自用自己的欄位：`Tube` 沒有 `Discontinued` 也沒關係，它的 `IsAvailable()` 只看 `Stock`。",
            "拿到 interface 後只能呼叫清單上的 method：`p.Stock`、`p.Size` 都是編譯錯誤，就算每個型別都有 `Stock` 也一樣。",
            "所以要顯示的內容由各型別的 `Label()` 自己組，使用端只呼叫 `p.Label()`。",
          ],
        },
        {
          title: "實務：通常是符合別人寫好的 interface",
          items: [
            "`fmt` 定義了 `Stringer`（`String() string`），`fmt.Println` 內部會檢查值有沒有 `String()`，有就用它來印。",
            "分工：`fmt` 寫好 interface 和檢查，你只要幫型別寫 `String()`，不用改 `fmt.Println`。",
            "`tire.String()` 只是回傳字串，要印出來還是要交給 `fmt.Println`。",
            "查詢方式：pkg.go.dev（例如 `pkg.go.dev/fmt#Stringer`），或在 VS Code 按住 `Ctrl` 點型別看定義。最常用的是 `Stringer` 和之後會教的 `error`。",
          ],
        },
        {
          title: "什麼時候值得用",
          items: [
            "沒有 interface：`[]Tire`、`[]Tube`、`[]Rim` 分開傳，同樣的迴圈寫三次。",
            "有 interface：一個 `[]Product`、一段迴圈；新增氣嘴 `Valve` 時只要寫它的兩個 method，`printProductList` 不用改。",
            "各型別的 `IsAvailable()` 還是要各寫一個，因為規則本來就不同；省掉的是**使用端**的重複。",
            "只有一個使用端、邏輯又很短時，不一定需要 interface。",
          ],
        },
      ],
      code: `type Tire struct {
	Code         string
	Size         string
	Stock        int
	Discontinued bool
}

type Tube struct {
	Code  string
	Stock int
}

type Rim struct {
	Code     string
	Stock    int
	Reserved int // 已被訂走的數量
}

// 三種商品各自決定怎麼顯示、怎麼判斷能不能賣
func (t *Tire) Label() string {
	return "輪胎 " + t.Code + "（" + t.Size + "）"
}

func (t *Tire) IsAvailable() bool {
	return t.Stock > 0 && !t.Discontinued
}

func (t *Tube) Label() string {
	return "內胎 " + t.Code
}

func (t *Tube) IsAvailable() bool {
	return t.Stock > 0
}

func (r *Rim) Label() string {
	return "輪框 " + r.Code
}

func (r *Rim) IsAvailable() bool {
	return r.Stock-r.Reserved > 0
}

// 符合 fmt.Stringer：fmt.Println 會自動呼叫
func (t *Tire) String() string {
	return "輪胎 " + t.Code + "（" + t.Size + "），庫存 " + fmt.Sprint(t.Stock)
}

// 有 Label() 和 IsAvailable() 的型別都符合 Product
type Product interface {
	Label() string
	IsAvailable() bool
}

func printProductList(products []Product) {
	count := 0
	for _, p := range products {
		if p.IsAvailable() {
			fmt.Println("✔", p.Label())
			count++
		} else {
			fmt.Println("✘", p.Label())
		}
	}
	fmt.Println("可販售品項:", count, "/", len(products))
}

func main() {
	// 三種不同型別放在同一個 slice，元素型別都是 Product
	products := []Product{
		&Tire{Code: "T-001", Size: "15吋", Stock: 3},
		&Tire{Code: "T-002", Size: "17吋", Stock: 12, Discontinued: true},
		&Tube{Code: "U-001", Stock: 5},
		&Rim{Code: "R-001", Stock: 4, Reserved: 4},
	}
	printProductList(products)

	tire := Tire{Code: "T-001", Size: "15吋", Stock: 3}
	fmt.Println(tire)  // 沒有 &：Tire 沒有 String()，用預設格式
	fmt.Println(&tire) // *Tire 有 String()，fmt 自動呼叫
}`,
      output: "✔ 輪胎 T-001（15吋）\n✘ 輪胎 T-002（17吋）\n✔ 內胎 U-001\n✘ 輪框 R-001\n可販售品項: 2 / 4\n{T-001 15吋 3 false}\n輪胎 T-001（15吋），庫存 3",
      pitfalls: [
        "沒有對應 method：`*Valve does not implement Sellable (missing method IsAvailable)`。",
        "回傳型別不一致：interface 寫成 `IsAvailable()`（少了 `bool`）會出現 `wrong type for method IsAvailable`，以及 `s.IsAvailable() (no value) used as value`。",
        "method 寫在 `*Tire` 上，卻放 `Tire{...}`（少了 `&`）進 `[]Product`：編譯錯誤，`Tire` 沒有這些 method。",
        "`String()` 寫在 `*Tire` 上時，`fmt.Println(tire)` 不會用到它，要 `fmt.Println(&tire)`。",
      ],
    },
    {
      id: "interface-values",
      title: "Interface 的值、nil 與 any",
      source: "go-basics/methods/main.go",
      date: "2026-12-17",
      tags: ["interface", "指標", "零值"],
      summary: "interface 變數裡裝了「值 + 型別」；型別決定呼叫哪個版本的 method。對應 Go Tour methods/11–14。",
      points: [
        "interface 像**貼了型別標籤的盒子**：`var s Sellable = &Tube{...}` 裡裝的是（值：那顆內胎，型別：`*Tube`）。",
        "呼叫 `s.IsAvailable()` 時，Go 看盒子上的型別決定執行誰的版本；同一個 `s` 換裝 `*Rim`，就改執行 `Rim` 的版本。",
        "`Sellable` 是型別、不是值，不能寫 `Sellable.IsAvailable()`；要先有一個值放進變數，再用變數呼叫。",
        "`type Sellable interface {...}` 是**定義型別**；`var s Sellable = ...` 是**宣告這個型別的變數**，和 `type Tire struct` / `var t Tire` 的關係一樣。參數 `func printStatus(s Sellable)` 也是同一回事。",
      ],
      sections: [
        {
          title: "Tube、*Tube、&tube",
          items: [
            "`Tube`：型別，內胎本體。",
            "`*Tube`：型別，內胎的「儲位編號」（地址）。",
            "`&tube`：動作，查出 `tube` 的儲位；得到的是一個型別為 `*Tube` 的**值**。不能說 `&tube` 等於 `*Tube`，就像不能說 `5` 等於 `int`。",
            "`&` 要接在值（`&tube`、`&Tube{...}`）前面，不能接在型別前面。`*Tube` 寫在「要求」的地方（參數、receiver），`&` 寫在「提供」的地方。",
            "Go 的變數宣告時就決定型別，之後不變：`var tube *Tube` 雖然值是 `nil`，型別一直是 `*Tube`。",
          ],
        },
        {
          title: "兩種 nil（methods/12、13）",
          items: [
            "**有型別、值是 nil**：`var tube *Tube` 再放進 `s1`。Go 知道要執行 `Tube` 的 method，所以呼叫成功；在 method 裡讀 `t.Stock` 才會當掉。",
            "**沒有型別、也沒有值**：只寫 `var s2 Sellable`。Go 不知道要執行誰的版本，`s2.IsAvailable()` 一呼叫就當掉。",
            "兩種都是 `panic: runtime error: invalid memory address or nil pointer dereference`，類似 JS 的 `Cannot read properties of null`。",
            "在 method 裡檢查 `if t == nil` 的寫法不常見，知道有這回事就好。",
          ],
        },
        {
          title: "空的 interface：interface{} 與 any（methods/14）",
          items: [
            "`interface{}` 的 method 清單是空的，門口什麼都不檢查，所以任何值都能放進去。",
            "`any` 是新寫法，意思和 `interface{}` 完全一樣；Go Tour 寫在 `any` 出現之前，所以用 `interface{}`。",
            "`fmt.Println` 能印任何東西，就是因為參數型別是 `any`。",
            "**能不用就不用**：放進 `any` 後什麼都不能做（`v.Stock` 編譯錯誤），等於放棄型別檢查；要用時得先用 type assertion 取回原本的型別。",
          ],
        },
      ],
      code: `type Tube struct {
	Code  string
	Stock int
}

func (t *Tube) IsAvailable() bool {
	if t == nil { // 沒有這段檢查，下一行 t.Stock 會當掉
		fmt.Println("沒有內胎資料")
		return false
	}
	return t.Stock > 0
}

type Sellable interface {
	IsAvailable() bool
}

func describe(v any) {
	fmt.Printf("(%v, %T)\\n", v, v)
}

func main() {
	// 有值、有型別
	var s Sellable = &Tube{Code: "U-001", Stock: 5}
	fmt.Printf("(%v, %T)\\n", s, s)
	fmt.Println(s.IsAvailable())

	// 有型別、值是 nil：method 照樣會被呼叫
	var tube *Tube
	var s1 Sellable = tube
	fmt.Printf("(%v, %T)\\n", s1, s1)
	fmt.Println(s1.IsAvailable())

	// 沒有型別也沒有值：呼叫 method 直接當掉
	var s2 Sellable
	fmt.Printf("(%v, %T)\\n", s2, s2)
	// s2.IsAvailable() // panic

	// any：什麼都能放
	describe(42)
	describe("U-001")
	describe(Tube{Code: "U-002", Stock: 0})
}`,
      output: "(&{U-001 5}, *main.Tube)\ntrue\n(<nil>, *main.Tube)\n沒有內胎資料\nfalse\n(<nil>, <nil>)\n(42, int)\n(U-001, string)\n({U-002 0}, main.Tube)",
      pitfalls: [
        "`%T` 印出的 `*main.Tube`，`main.` 是 package 名稱。",
        "官方範例的 `I`、`T`、`S`、`M` 只是單字母名稱：`I` 是 interface、`T` 是 struct、`S` 是欄位（不是 method）、`M()` 才是 method。",
        "放進 interface 時 Go **不會**自動補 `&`：method 寫在 `*Tube` 上，`var s Sellable = Tube{...}` 會編譯錯誤。自動補 `&` 只發生在直接用變數呼叫 method（`tube.IsAvailable()`）。",
      ],
    },
    {
      id: "type-assertion-stringer",
      title: "Type assertion、type switch 與 Stringer",
      source: "go-basics/methods/main.go",
      date: "2026-12-17",
      tags: ["interface", "fmt"],
      summary: "從 interface 取回原本的型別，以及讓 `fmt.Println` 自動使用自訂格式。對應 Go Tour methods/15–18。",
      points: [
        "`v.(Tube)`：「我認為 `v` 裡裝的是 `Tube`，請拿出來」。**一律寫 `tube, ok := v.(Tube)`**，猜錯時 `ok` 是 `false`、拿到零值，程式不會當掉；寫法和 map 的 `value, ok := m[key]` 一樣。",
        "不加 `ok` 又猜錯會當掉：`panic: interface conversion: interface {} is main.Tube, not string`。",
        "`switch x := v.(type)` 一次判斷多種型別；`.(type)` 只能用在 switch 裡。在 `case Tube:` 裡 `x` 就是 `Tube`，讀 `x.Size` 會編譯錯誤。",
        "幫型別寫 `String() string`，`fmt.Println` 就會自動用它來印。這個 interface 叫 `fmt.Stringer`，不需要在程式裡寫出這個名字。",
      ],
      sections: [
        {
          title: "為什麼 fmt.Println 會呼叫 String()",
          items: [
            "寫 `fmt` 的人在 `Println` 裡預先寫好檢查：用 type assertion 問值是不是 `Stringer`，是就呼叫 `String()`，否則用預設格式。",
            "前提是套件的 function **真的寫了檢查並呼叫**；光是套件定義了某個 interface 不會有作用。會不會呼叫，要看 function 的文件。",
            "`fmt.Println(&tire)`：由 `Println` 呼叫 `String()`。`fmt.Println(tire.String())`：你自己呼叫，`Println` 只收到字串。印出結果相同。",
            "差別在沒有 `String()` 時：前者照樣用預設格式印出，後者編譯錯誤。實務上通常寫前者。",
            "`fmt.Println(name, ip)` 會**一個一個分開處理**：`name` 是字串直接印，只有 `ip` 會觸發 `String()`。",
          ],
        },
        {
          title: "寫 String() 的四個部分",
          items: [
            "receiver `(ip IPAddr)`：這個 method 屬於誰；它不是參數，`String()` 本身沒有參數。",
            "名稱一定要叫 `String`，回傳型別一定是 `string`，內容用 `return` 回傳組好的字串。",
            "receiver 用不用 `*`：看這個型別的**其他** method。有 method 要改值就全部用 `*`，`fmt.Println` 時也要傳 `&tire`；IPAddr 練習沒有要改值的 method，所以用 `(ip IPAddr)`。",
          ],
        },
        {
          title: "fmt.Sprintf",
          items: [
            "`Println` 會**印出來**；`Sprintf` 只**組字串回傳**（S = String），不會印。",
            "類似 JS 的 template literal：`` `${a}.${b}` `` ≈ `fmt.Sprintf(\"%v.%v\", a, b)`。Go 先用 `%v` 佔位，再把值依序放在後面，數量要一致。",
            "`String()` 的工作是回傳字串，所以裡面用 `Sprintf`，不用 `Println`。數字不能直接用 `+` 接字串，所以 IPAddr 用 `Sprintf`。",
          ],
        },
      ],
      code: `type Tire struct {
	Code string
	Size string
}

type Tube struct {
	Code  string
	Stock int
}

type IPAddr [4]byte

// 符合 fmt.Stringer：fmt.Println(ip) 會自動呼叫
func (ip IPAddr) String() string {
	return fmt.Sprintf("%v.%v.%v.%v", ip[0], ip[1], ip[2], ip[3])
}

func describe(v any) {
	switch x := v.(type) {
	case Tire:
		fmt.Println("輪胎", x.Code, "尺寸", x.Size)
	case Tube:
		fmt.Println("內胎", x.Code, "庫存", x.Stock)
	default:
		fmt.Println("不認識的東西：", x)
	}
}

func main() {
	var v any = Tube{Code: "U-001", Stock: 5}

	// type assertion：一律加 ok
	tube, ok := v.(Tube)
	fmt.Println(tube.Stock, ok)
	n, ok := v.(int)
	fmt.Println(n, ok)

	// type switch
	describe(Tire{Code: "T-001", Size: "15吋"})
	describe(v)
	describe(42)

	// Stringer
	ip := IPAddr{127, 0, 0, 1}
	fmt.Println(ip)
	fmt.Println("loopback", ip) // 每個值分開處理，只有 ip 會呼叫 String()
}`,
      output: "5 true\n0 false\n輪胎 T-001 尺寸 15吋\n內胎 U-001 庫存 5\n不認識的東西： 42\n127.0.0.1\nloopback 127.0.0.1",
      pitfalls: [
        "`fmt.Sprintf(...)` 單獨放在迴圈裡沒接回傳值：`result of fmt.Sprintf call not used`，什麼都不會印。",
        "`fmt.Printf(ip)`：第一個參數一定要是格式字串，會出現 `cannot use ip (variable of array type IPAddr) as string value`；改用 `fmt.Println(ip)` 或 `fmt.Printf(\"%v\\n\", ip)`。",
        "官方 IPAddr 練習的 `\"loopback\"`、`\"googleDNS\"` 是 map 的 key，不是欄位；`IPAddr` 已定義為 `[4]byte`，不用改。",
        "interface 加上 `String() string` 後，沒有 `String()` 的型別（`*Tube`、`*Rim`）就不再符合：`missing method String`。",
        "map 用 `range` 跑時順序不固定，每次執行的輸出順序可能不同。",
      ],
    },
    {
      id: "errors",
      title: "Error：錯誤也是 interface",
      source: "go-basics/errors/main.go",
      date: "2026-12-17",
      tags: ["error", "interface", "fmt"],
      summary: "Go 沒有 try/catch，錯誤是 function 的回傳值；`error` 是內建的 interface，只要求 `Error() string`。對應 Go Tour methods/19–20。",
      points: [
        "**實務上先會這三個就夠**：`fmt.Errorf(\"...%v\", qty)` 建立含變數的錯誤（最常用）、`errors.New(\"...\")` 建立固定文字的錯誤、呼叫端用 `if err != nil` 檢查。",
        "`type error interface { Error() string }` 是 Go **全域內建、看不到**的定義，到處都能直接用。所以**要當成 `error` 回傳的值，型別一定要有 `Error() string`**；`fmt.Errorf`、`errors.New` 能用，也是因為它們內部的型別寫好了 `Error()`。",
        "回傳值最後一個放 `error`：有錯回傳「零值 + 錯誤」，沒錯回傳「結果 + `nil`」。",
        "`qty, err := strconv.Atoi(input)`：`err` 不是 method，是第二個回傳值；名稱自己取，習慣叫 `err`。",
        "和 JS 對照：JS 是錯誤「丟出來」用 `catch` 接；Go 是錯誤「回傳給你」用 `if` 檢查。",
      ],
      sections: [
        {
          title: "三站連起來：interface → Stringer → error",
          items: [
            "第 1 站：`printStatus` 門口的清單是 `Sellable`，要有 `IsAvailable()`；進門後呼叫 `s.IsAvailable()`，執行的是值自己的版本。",
            "第 2 站：`fmt.Println` 門口有 `Stringer` 清單，要有 `String()`；有就呼叫它，沒有就用預設格式。",
            "第 3 站：`fmt.Println` 門口也有 `error` 清單，要有 `Error()`；有就呼叫它印出文字。",
            "`error` 是 Go **全域內建**的（`type error interface { Error() string }`），不用 import；`Stringer` 則在 `fmt` 套件裡。全域的是型別 `error`（小寫），規定的 method 是 `Error()`（大寫）。",
          ],
        },
        {
          title: "interface 的本質：約定名稱",
          items: [
            "印出什麼內容，**邏輯永遠要自己寫**；interface 做的是「約定一個名稱」，讓別人寫好的程式碼能呼叫到你的邏輯。",
            "類比 Vue 的 `v-model`：元件邏輯自己寫，但要用約定的 `modelValue` / `update:modelValue`，`v-model` 才會自動接上。",
            "自己取名 `format()` 也能印出 `127.0.0.1`，但 `fmt` 不認識它：`fmt.Println(ips)` 印 slice 時只有 `String()` 會被自動套用到每個元素。",
            "怎麼知道有哪些約定：看文件、教學、別人的程式碼。",
          ],
        },
        {
          title: "誰寫了什麼",
          items: [
            "`errors.New` 的原始碼：一個 struct `errorString{ s string }`、一個 `func (e *errorString) Error() string { return e.s }`，回傳 `&errorString{text}`。和自己寫 `Tube` + method + `&Tube{...}` 一樣。",
            "`errors.New(\"...\")` 回傳的 `error` 裡裝的型別是 `*errorString`；文字只是它的欄位 `s`。",
            "`Error()` 由**各型別自己寫**（`BadQty` 是你、`*NumError` 是 `strconv`、`fmt.Errorf` 的是 `fmt`）；`fmt.Println` 只寫了「檢查並呼叫」，等於幫你執行 `err.Error()`。",
            "`fmt.Println` 內部用 type switch：`case error:` 呼叫 `v.Error()`、`case Stringer:` 呼叫 `v.String()`，都不符合才用預設格式（原始碼 `fmt/print.go`）。只有一個 `Println`，預設格式只是其中一個分支。",
            "收 `any` 的工具（`fmt.Println`、轉 JSON）才需要判斷型別；收 interface 或具體型別的 function 不用判斷，大部分 function 屬於後者。",
            "`strconv.Atoi` 失敗時回傳 `*NumError` struct（`Func`、`Num`、`Err` 三個欄位），組出 `strconv.Atoi: parsing \"abc\": invalid syntax`。用 struct 是因為要存好幾個資訊。",
          ],
        },
        {
          title: "Go Tour 練習：自訂 error 型別（實務少見）",
          items: [
            "練習目的：看到 error 就是 interface，**任何型別只要有 `Error() string` 就是 error**，連數字都可以。實務上用 `fmt.Errorf`；只有呼叫端要判斷「是哪一種錯誤」時才自訂型別。",
            "`type BadQty int` + `func (e BadQty) Error() string`；型別名稱不要含 `Error`，否則容易和 method 名稱混淆。",
            "`BadQty(qty)` 是**型別轉換**（`型別(值)`，像 `int(e)`），不是 function：值還是 -3，只是換成有 `Error()` 的型別；能換是因為底層都是 `int`。",
            "不能直接 `return 0, qty`：`int does not implement error (missing method Error)`。也不能幫 `int` 加 method：`cannot define new methods on non-local type int`，所以才要自訂型別。",
            "判斷方式：名稱前面沒有 `.`（`BadQty(qty)`）是型別轉換；前面有 `.`（`err.Error()`）是呼叫 method。",
          ],
        },
        {
          title: "errors.New 與 fmt.Errorf 怎麼選",
          items: [
            "訊息是**固定的一句話**，不需要帶入變數 → `errors.New(\"補貨數量必須大於 0\")`。",
            "訊息要**帶入變數**，例如實際輸入的數量 → `fmt.Errorf(\"補貨數量不正確：%v\", qty)`。`errors.New` 只收一段字串，沒有 `%v`。",
            "兩個都很常見。錯誤訊息寫成「該怎麼修正」（必須大於 0）比只說「不正確」更好懂。",
            "import：`errors.New` 要 `import \"errors\"`；`fmt.Errorf` 只要 `fmt`。import 了沒用到會編譯錯誤（`\"errors\" imported and not used`），所以沒用到就要拿掉。",
            "`error`（型別，全域內建，不用 import）和 `errors`（套件，多了 s，用 `errors.New` 時才 import）不是同一個東西。",
            "一個 function 可以有好幾個檢查，**遇到第一個錯誤就 `return`**，後面的檢查不會執行。例如出貨：先檢查 `orderID == \"\"` → `errors.New(\"工單編號不可空白\")`，再檢查 `qty > stock` → `errors.New(\"庫存不足，無法出貨\")`，都通過才 `return stock - qty, nil`。",
          ],
        },
        {
          title: "fmt.Errorf 與 fmt.Sprintf",
          items: [
            "`func Errorf(format string, a ...any) error`：**產生** error，不是收 error。",
            "`fmt.Sprintf` 回傳 `string`，`fmt.Errorf` 回傳 `error`，寫法完全一樣。",
            "`...any` 表示可以放任意個、任意型別的值。",
          ],
        },
      ],
      code: `// 實務最常用：fmt.Errorf
func restock(stock int, qty int) (int, error) {
	if qty <= 0 {
		return 0, fmt.Errorf("補貨數量不正確：%v", qty)
	}
	return stock + qty, nil
}

// Go Tour 練習：自訂 error 型別（實務少見，用來理解 error 是 interface）
type BadQty int

func (e BadQty) Error() string {
	return fmt.Sprintf("補貨數量不正確：%v", int(e)) // 要用 int(e)，寫 e 會無限呼叫自己
}

func restockCustom(stock int, qty int) (int, error) {
	if qty <= 0 {
		return 0, BadQty(qty)
	}
	return stock + qty, nil
}

// 簡化版的 fmt.Println：只示範「檢查並呼叫」
func myPrintln(v any) {
	switch x := v.(type) {
	case error:
		fmt.Println(x.Error())
	case fmt.Stringer:
		fmt.Println(x.String())
	default:
		fmt.Println(x)
	}
}

func main() {
	// 標準寫法：呼叫端用 if err != nil 檢查
	newStock, err := restock(5, 10)
	if err != nil {
		fmt.Println(err)
		return
	}
	fmt.Println("補貨後庫存：", newStock)

	_, err = restock(5, -3)
	fmt.Println(err)

	_, err = restockCustom(5, -3)
	fmt.Println(err)

	// 內建 function 也是同樣的模式
	_, err = strconv.Atoi("abc")
	fmt.Println(err)

	myPrintln(BadQty(-3))
}`,
      output: "補貨後庫存： 15\n補貨數量不正確：-3\n補貨數量不正確：-3\nstrconv.Atoi: parsing \"abc\": invalid syntax\n補貨數量不正確：-3",
      pitfalls: [
        "`Error()` 裡寫 `fmt.Sprintf(\"...%v\", e)`：`Sprintf` 發現 `e` 有 `Error()` 又去呼叫，無限循環 → `fatal error: stack overflow`。`go vet` 會提示 `causes recursive ... Error method call`，改成 `int(e)`。",
        "`if err != nil` 裡處理完要 `return`，否則會繼續用到錯誤的結果。",
        "`err == nil` 就是 methods/13 的空 interface：盒子裡什麼都沒裝 = 沒有錯誤。",
        "不要在自己的檔案裡真的寫出 `type error interface {...}`：會產生一個「自己的 `error`」蓋掉內建的，容易混淆。想留作筆記就用 `//` 註解掉。",
      ],
    },
    {
      id: "readers",
      title: "Reader：可以讀資料的 interface",
      source: "go-basics/errors/main.go",
      date: "2026-12-18",
      tags: ["interface", "io"],
      summary: "`io.Reader` 是「可以讀資料的東西」的門口清單；實務上把 Reader 交給 `io.ReadAll` 讀完，很少自己呼叫或實作 `Read`。對應 Go Tour methods/21–22（23–25 跳過）。",
      points: [
        "`io.Reader` 是 interface，清單上只有 `Read`：有 `Read` method 的就是 Reader。檔案、網路連線、HTTP request 內容、字串都符合。",
        "**實務寫法**：`data, err := io.ReadAll(r)` 一次讀完，回傳 `[]byte` 和 `error`；用 `string(data)` 轉成字串。之後寫 API 時，前端送來的 JSON 就在 request 內容（一個 Reader）裡。",
        "`strings.NewReader(\"...\")` 是 function（像 `errors.New`），回傳的 `*strings.Reader` 有 `Read`，所以能傳給 `io.ReadAll`。",
        "Go Tour 官方範例用迴圈每次讀 8 個 byte，只是示範 `Read` 的運作；實務上不會自己這樣寫。",
      ],
      sections: [
        {
          title: "別人負責流程，你負責自己才知道的部分",
          items: [
            "直覺上像「把值帶去別人家，別人叫你讀自己」：因為**只有值自己知道資料在哪**（記憶體、硬碟、網路）。",
            "`io.ReadAll` 只負責流程：「給我下一段 → 收起來 → 再給我下一段 → … → 沒有了 → 全部交給你」，所以會重複呼叫 `r.Read`。",
            "和之前同一個模式：`printStatus` 叫 `s.IsAvailable()`、`fmt.Println` 叫 `err.Error()`、`io.ReadAll` 叫 `r.Read(...)`。",
            "`r.Read` 就是呼叫 `r` 的 `Read` method（像 `tire.Label()`）；內容是 `strings` 套件寫的，呼叫的是 `io.ReadAll`，不用懂細節。",
          ],
        },
        {
          title: "io.Reader 和 strings.Reader",
          items: [
            "兩個**都是型別**：`io.Reader` 是 interface（像 `Sellable`），`strings.Reader` 是 struct（像 `Tire`），`Read` 是 `strings.Reader` 的 method（像 `IsAvailable`）。",
            "`xx.` 是套件名稱：和本地寫的 interface、struct、method 是同樣的東西，只是定義在別的套件，使用時要加前綴。",
            "**連同套件名稱一起讀**：`io.Reader` = 可以讀的清單；`strings.Reader` = 從字串讀的實際型別；`bytes.Reader` = 從 byte 讀的實際型別。",
          ],
        },
        {
          title: "Read 的格式（看懂就好）",
          items: [
            "`Read(b []byte) (n int, err error)`：你給它一個**空箱子** `b`，它把資料裝進去，告訴你**裝了幾格** `n`，以及**有沒有出錯** `err`。",
            "這部分由 `io.ReadAll` 在內部處理，看不懂不影響使用。",
          ],
        },
        {
          title: "Go Tour 練習：自己寫 Reader（methods/22，實務少見）",
          items: [
            "和 `BadQty` 實作 `Error()` 同一件事：寫 `Read` method，讓 `MyReader` 符合 `io.Reader`。",
            "`type MyReader struct{}` 是沒有欄位的 struct，只用來掛 method。",
            "參數要取名字（`b []byte`），method 裡才能操作它；只寫 `Read([]byte)` 會用不到。",
            "`'A'` 用單引號是一個字元；`\"A\"` 是字串，這裡不能用。",
            "`reader.Validate` 是 Go Tour 網站專用，本機沒有；本機測試改成 `make([]byte, 5)` 準備空箱子，自己呼叫 `Read`。",
          ],
        },
        {
          title: "跳過 methods/23–25 的原因",
          items: [
            "觀念相同：都是「幫型別寫 method，符合別人定義的 interface」，已用 `Error()`、`String()`、`Read()` 練過。",
            "難點在數學（rot13 字母位移、圖片座標與顏色），對理解 interface 沒幫助。",
            "和 BPM / API 工作關係小，後面的 Generics、Concurrency 也不會用到；需要處理圖片時再回來看。",
          ],
        },
      ],
      code: `// Go Tour 練習：自己寫一個 Reader（實務少見）
type MyReader struct{}

// 有 Read 就符合 io.Reader：把空箱子 b 的每一格填成 'A'
func (r MyReader) Read(b []byte) (int, error) {
	for i := range b {
		b[i] = 'A'
	}
	return len(b), nil
}

func main() {
	// 實務寫法：把 Reader 交給 io.ReadAll 一次讀完
	r := strings.NewReader("T-001,T-002")
	data, err := io.ReadAll(r)
	if err != nil {
		fmt.Println("讀取失敗：", err)
		return
	}
	fmt.Println(string(data))

	// 自己準備一個 5 格的空箱子，呼叫 MyReader 的 Read
	b := make([]byte, 5)
	n, err := MyReader{}.Read(b)
	fmt.Println(n, err, string(b))
}`,
      output: "T-001,T-002\n5 <nil> AAAAA",
      pitfalls: [
        "註解或程式裡寫 `read`（小寫）是錯的：Go 區分大小寫，method 是 `Read`。",
        "說「`io.ReadAll` 門口有 interface read 檢查」不精確：清單名稱是 `io.Reader`，`Read` 是清單上的 method。",
        "本機呼叫 `reader.Validate` 會出現 `undefined: reader`。",
      ],
    },
    {
      id: "generics",
      title: "Generics：讓 function 和 struct 用在不同型別",
      source: "Go Tour generics/1–2",
      date: "2026-12-18",
      tags: ["generics", "slice", "struct"],
      summary: "`[T 限制]` 讓同一段程式碼用在不同型別，又不像 `any` 失去型別資訊。實務上多半是**使用**內建的 `slices` 等套件，自己寫的機會不多。對應 Go Tour generics/1–2。",
      points: [
        "`func Index[T comparable](s []T, x T) int`：`T` 是代號，代表「某個型別」，呼叫時才決定；`comparable` 是限制條件。",
        "**function**：呼叫時 Go 自動判斷 `T`，`Index(codes, \"T-002\")` 的 `codes` 是 `[]string`，所以 `T` 是 `string`。",
        "**struct**：`type Response[T any] struct { Data T }`，使用時要自己寫出 `T`：`Response[Tire]{...}`。",
        "和 `any` 的差別：`Data any` 要先 type assertion 才能讀 `Stock`；`Response[Tire]` 的 `Data` 就是 `Tire`，`r.Data.Stock` 直接可用。",
        "沒有 generics 就要分別寫 `IndexString`、`IndexInt` 兩個幾乎一樣的 function。",
      ],
      sections: [
        {
          title: "限制條件：comparable 與 any",
          items: [
            "`comparable`：`T` 必須能用 `==` 比較，因為 function 裡寫了 `v == x`。",
            "可以用 `==`：`int`、`float64`、`string`、`bool`、指標（`*Tire`）、欄位全部可比較的 struct（`Tire`）。",
            "不能用 `==`：slice、map、function，以及含有 slice 或 map 欄位的 struct（例如 `Order` 有 `Items []string`）。",
            "slice 不能比較，類似 JS 的 `[1, 2] === [1, 2]` 是 `false`：Go 不會自動逐一比較裡面的值。",
            "`any`：什麼型別都可以；用在沒有 `==` 等操作的地方，例如 `Response[T any]`。",
          ],
        },
        {
          title: "實務上在哪裡用到",
          items: [
            "**最常見：使用內建 `slices` 套件**：`slices.Contains`、`slices.Index`、`slices.Sort`，`[]string`、`[]int` 都能用。類似 JS 的 `.includes()`、`.indexOf()`、`.sort()`。",
            "偶爾自己寫：統一的外層格式，例如 API 回應 `Response[T]`、分頁結果 `Page[T] { Items []T; Total int }`。",
            "很少：計算庫存、檢查工單等業務邏輯，型別固定，不需要 generics。",
            "Go Tour 的 `List[T]` 鏈結串列是資料結構示範，業務程式碼用 slice 就夠了。",
          ],
        },
        {
          title: "怎麼分辨是不是泛型",
          items: [
            "能接不同型別的不一定是泛型，也可能是 interface 或 `any`。**看定義有沒有中括號 `[ ]`**。",
            "泛型：`func Index[S ~[]E, E comparable](s S, v E) int`（`slices.Index`；`S ~[]E` 這類寫法不用懂）。",
            "`any`：`func Println(a ...any)`。interface：`func ReadAll(r io.Reader)`。",
            "在 VS Code 把滑鼠移到 function 名稱上，就能看到定義。",
          ],
        },
      ],
      code: `type Tire struct {
	Code  string
	Stock int
}

// generic function：找出 x 在 s 裡的位置，找不到回傳 -1
func Index[T comparable](s []T, x T) int {
	for i, v := range s {
		if v == x {
			return i
		}
	}
	return -1
}

// generic type：API 回應的外層格式，Data 的型別由使用時決定
type Response[T any] struct {
	Success bool
	Data    T
}

func main() {
	codes := []string{"T-003", "T-001", "T-002"}
	stocks := []int{12, 3, 8}

	// 呼叫 function 時，Go 自動判斷 T
	fmt.Println(Index(codes, "T-001"))
	fmt.Println(Index(stocks, 99))

	// struct 要自己寫出 T
	r := Response[Tire]{Success: true, Data: Tire{Code: "T-001", Stock: 3}}
	fmt.Println(r.Data.Stock) // Go 知道 Data 是 Tire，可以直接讀

	// 實務最常見：使用內建的 slices 套件
	fmt.Println(slices.Contains(codes, "T-002"))
	slices.Sort(codes)
	slices.Sort(stocks)
	fmt.Println(codes, stocks)
}`,
      output: "1\n-1\n3\ntrue\n[T-001 T-002 T-003] [3 8 12]",
      pitfalls: [
        "把含有 slice 欄位的 struct 傳給 `[T comparable]` 的 function 會編譯錯誤，因為它不能用 `==`。",
        "generic struct 使用時忘了寫 `[Tire]`：struct 不會自動判斷 `T`，只有 function 會。",
        "`slices` 是套件要 import；`slices.Sort` 會直接修改原本的 slice，不是回傳新的。",
      ],
    },
    {
      id: "goroutine-channel",
      title: "Concurrency：goroutine、channel 與 select",
      source: "Go Tour concurrency/1–6；go-basics/ch/main.go（channel 傳錯誤練習）",
      date: "2026-12-18",
      tags: ["concurrency", "goroutine", "channel", "select", "error"],
      summary: "`go` 讓 function 在背景同時執行（goroutine），channel 負責把結果傳回來。寫 API 時同時查多個來源、設定逾時都會用到。對應 Go Tour concurrency/1–6。",
      points: [
        "**goroutine**：在 function 呼叫前面加 `go`，它就在背景執行，`main` 不會等它。`main` 結束時，所有 goroutine 會被直接中止。",
        "**channel**：goroutine 之間傳資料的管道。`ch := make(chan StockResult)` 建立，`ch <- v` 送出，`v := <-ch` 接收。",
        "**送和接會互相等待**：沒人接，送的一方會卡住；沒人送，接的一方會卡住。所有 goroutine 都卡住時會出現 `deadlock`。",
        "**送幾次就接幾次**：啟動 3 個 goroutine 就接 3 次，常用 `for range codes` 控制次數。",
        "**先完成的先接到**：接到的順序不固定，所以結果要帶 `Code`，收進 map 再用 key 取，不要靠順序。",
        "前端類比：像同時發出多個 `fetch`，再用 `Promise.all` 收結果；但 Go 沒有 `await`，是用 `<-ch` 等待。",
      ],
      sections: [
        {
          title: "buffered channel（暫存區）",
          items: [
            "`make(chan string, 2)`：有 2 格暫存區，暫存區沒滿時，送的一方放進去就能離開，不用等人接。",
            "接收方式一樣是 `<-ch`，從暫存區依序拿出來。",
            "全部都會接收時，有沒有暫存區結果一樣。",
            "有差的情況：**只接一部分**（例如只要最快的那個）。沒有暫存區時，其他 goroutine 送不出去，會永遠卡住（goroutine leak）；有足夠暫存區，它們放進去就結束了。",
            "實務上不常用，大部分情況用一般 channel 即可。",
          ],
        },
        {
          title: "range 與 close",
          items: [
            "不知道會送幾筆時，送的一方送完呼叫 `close(ch)`，接的一方用 `for v := range ch` 一直接，直到 channel 被關閉。",
            "**只有送的一方可以 close**，接的一方不要 close。",
            "沒有 close 的話，`range` 會一直等下一筆，最後變成 deadlock。",
          ],
        },
        {
          title: "select：同時等多個 channel",
          items: [
            "`select` 會等其中一個 `case` 可以執行，**誰先準備好就執行誰**，只執行一個。",
            "`case <-time.After(1 * time.Second)`：超過時間就走這條，用來設定逾時。",
            "加上 `default`：所有 case 都還沒準備好時，直接執行 `default`，不等待。",
            "實務用途：同時查 ERP 和 MES 用先回來的結果、外部 API 太慢就回傳逾時錯誤。",
            "實務上取消和逾時通常會用 `context`（尚未學）。",
          ],
        },
        {
          title: "channel 傳錯誤：把資料和 error 包成 struct",
          items: [
            "goroutine 沒辦法像一般 function 那樣 `return` error 給呼叫端，所以**錯誤要跟資料一起放進 channel**。",
            "定義 `type Result struct { Name string; Stock int; Err error }`：成功時 `Err` 是 `nil`，失敗時 `Stock` 是 0。",
            "不用 `chan string`：把錯誤寫成文字，接收端只能比對字串，`errors.Is` 就用不了。",
            "不另開 `chan error`：資料和錯誤分在兩條管道，收到錯誤時不知道是哪一筆的，配對會亂掉。",
            "**成功或失敗都要送出一筆**：失敗的分支也要 `ch <- r`，接收端才會剛好收到 N 筆。",
            "接收端用 `if / else if / else` 分別處理每一筆，**不要 `return`**。這是在迴圈裡處理多筆各自獨立的結果，一筆失敗不該丟掉其他筆（和「單次呼叫遇到錯誤就 early return」不同）。",
            "判斷錯誤種類用 `errors.Is(r.Err, ErrOffline)`，不靠文字；建立錯誤時要用 `%w` 包住 sentinel error。",
            "送出的順序是完成順序，所以結果要帶 `Name`，要固定順序顯示時，收進 map 再依名單輸出。",
          ],
        },
      ],
      code: `type StockResult struct {
	Code  string
	Stock int
}

// 模擬查詢庫存：0.1 秒後把結果送進 channel
func checkStock(code string, stock int, ch chan StockResult) {
	time.Sleep(100 * time.Millisecond)
	ch <- StockResult{Code: code, Stock: stock}
}

// 送完全部工單後 close，讓接收端的 range 知道結束
func loadOrders(ch chan string) {
	for _, no := range []string{"WO-001", "WO-002"} {
		ch <- no
	}
	close(ch)
}

var ErrOffline = errors.New("倉庫離線")

// 資料和 error 包成一個 struct，成功時 Err 是 nil
type Result struct {
	Name  string
	Stock int
	Err   error
}

// 成功或失敗都要送出一筆，接收端才收得到固定的次數
func queryWarehouse(name string, stock int, ch chan Result) {
	var r Result
	if name == "倉庫C" {
		r = Result{Name: name, Err: fmt.Errorf("%w", ErrOffline)}
	} else {
		r = Result{Name: name, Stock: stock}
	}
	ch <- r
}

func query(source string, d time.Duration, ch chan string) {
	time.Sleep(d)
	ch <- source
}

func main() {
	// 1. goroutine + channel：同時查三筆，送幾次就接幾次
	ch := make(chan StockResult)
	codes := []string{"T-001", "T-002", "T-003"}
	for i, code := range codes {
		go checkStock(code, (i+1)*10, ch)
	}
	stockByCode := make(map[string]int)
	for range codes {
		r := <-ch // 誰先完成就先接到誰，所以用 Code 當 key
		stockByCode[r.Code] = r.Stock
	}
	fmt.Println(stockByCode["T-001"], stockByCode["T-002"], stockByCode["T-003"])

	// 2. range + close：不知道會送幾筆時使用
	orders := make(chan string)
	go loadOrders(orders)
	for no := range orders {
		fmt.Println("處理", no)
	}

	// 3. select：誰先回來用誰，太久就放棄
	result := make(chan string, 2) // 有暫存區，慢的那個送得出去，不會卡住
	go query("ERP", 300*time.Millisecond, result)
	go query("MES", 500*time.Millisecond, result)
	select {
	case src := <-result:
		fmt.Println("使用", src, "的結果")
	case <-time.After(1 * time.Second):
		fmt.Println("逾時")
	}

	// 4. channel 傳錯誤：結果和 error 包成 struct 一起送
	wh := make(chan Result)
	names := []string{"倉庫A", "倉庫B", "倉庫C"}
	stocks := []int{5, 12, 0}
	for i, name := range names {
		go queryWarehouse(name, stocks[i], wh)
	}
	msgByName := make(map[string]string)
	for range names {
		r := <-wh // 每筆結果各自處理，不要在這裡 return
		if errors.Is(r.Err, ErrOffline) {
			msgByName[r.Name] = "離線，請稍後再試"
		} else if r.Err != nil {
			msgByName[r.Name] = "系統錯誤"
		} else {
			msgByName[r.Name] = fmt.Sprintf("庫存 %d", r.Stock)
		}
	}
	for _, name := range names {
		fmt.Println(name, msgByName[name])
	}
}`,
      output: "10 20 30\n處理 WO-001\n處理 WO-002\n使用 ERP 的結果\n倉庫A 庫存 5\n倉庫B 庫存 12\n倉庫C 離線，請稍後再試",
      pitfalls: [
        "`go checkStock(...)` 之後沒有 `<-ch`，`main` 直接結束，goroutine 的結果全部看不到。",
        "接收次數比送出次數多：多出來的 `<-ch` 永遠等不到，出現 `fatal error: all goroutines are asleep - deadlock!`。",
        "用 `a := <-ch`、`b := <-ch` 並假設 `a` 是 T-001：順序不固定，要靠結果裡的 `Code` 判斷。",
        "接收端呼叫 `close`，或 close 之後還送資料：會 panic。",
        "失敗的分支漏了 `ch <-`：接收端少收一筆，永遠等不到，出現 deadlock。",
        "接收迴圈裡遇到錯誤就 `return`：先到的錯誤會讓後面的結果全部被丟掉，程式不報錯但結果不完整（比 deadlock 更難發現）。",
      ],
    },
    {
      id: "mutex-waitgroup",
      title: "Concurrency：sync.Mutex 與 sync.WaitGroup",
      source: "Go Tour concurrency/9（WaitGroup 為額外補充）",
      date: "2026-12-18",
      tags: ["concurrency", "mutex", "waitgroup", "sync"],
      summary: "多個 goroutine 修改同一份資料要用 `sync.Mutex` 上鎖；不需要回傳結果、只需要「等全部做完」時用 `sync.WaitGroup`。對應 Go Tour concurrency/9，WaitGroup 不在 Go Tour 裡。",
      points: [
        "**race condition**：多個 goroutine 同時讀寫同一個變數，結果會錯。例如 1000 個 goroutine 各扣 1 次庫存，最後不一定是 0。",
        "**Mutex**：`mu.Lock()` 上鎖，同一時間只有一個 goroutine 能進去；`mu.Unlock()` 解鎖。常寫成 `defer mu.Unlock()`，避免忘記。",
        "**只要有任何一個 method 會修改資料**，所有讀寫那份資料的地方都要上鎖（例如 `Ship` 和 `Restock` 都要）。",
        "struct 裡有 `sync.Mutex`，method 要用 pointer receiver（`*Inventory`），不然複製出來的是另一把鎖。",
        "**WaitGroup** 是計數器：`wg.Add(1)` 加 1、`wg.Done()` 減 1、`wg.Wait()` 等到歸零。",
        "前端類比：WaitGroup 類似 `Promise.all` 只等全部完成、不拿結果；要拿結果用 channel。",
      ],
      sections: [
        {
          title: "wg.Go（Go 1.25 以上）",
          items: [
            "`wg.Go(inv.Ship)` 等於 `wg.Add(1)` + `go func() { defer wg.Done(); inv.Ship() }()`，自動處理 Add 和 Done。",
            "傳的是 function 本身，**不要加 `()`**。",
            "只接受沒有參數、沒有回傳值的 function；需要參數就包一層：`wg.Go(func() { inv.Restock(10) })`。",
            "公司專案要先看 `go.mod` 的 Go 版本，低於 1.25 只能用 `Add`／`Done`。",
          ],
        },
        {
          title: "WaitGroup 和 channel 怎麼選",
          items: [
            "**需要 goroutine 回傳結果**（例如查庫存）：用 channel。",
            "**只需要等全部做完**（例如批次出貨、批次寫入）：用 WaitGroup。",
            "兩者可以一起用：WaitGroup 等全部完成後 `close(ch)`。",
          ],
        },
      ],
      code: `type Inventory struct {
	mu    sync.Mutex
	stock int
}

// 多個 goroutine 同時修改 stock，要先上鎖
func (inv *Inventory) Ship() {
	inv.mu.Lock()
	defer inv.mu.Unlock()
	inv.stock--
}

func (inv *Inventory) Restock(qty int) {
	inv.mu.Lock()
	defer inv.mu.Unlock()
	inv.stock += qty
}

func main() {
	inv := Inventory{stock: 1000}
	var wg sync.WaitGroup

	// 舊寫法：Add、go、defer Done 自己處理
	for i := 0; i < 500; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			inv.Ship()
		}()
	}

	// Go 1.25+：wg.Go 自動處理 Add 和 Done
	for i := 0; i < 500; i++ {
		wg.Go(inv.Ship)
	}
	wg.Go(func() {
		inv.Restock(10) // 需要參數時包一層
	})

	wg.Wait() // 等計數器歸零
	fmt.Println("剩餘庫存：", inv.stock)
}`,
      output: "剩餘庫存： 10",
      pitfalls: [
        "拿掉 `Lock`／`Unlock`：程式不會報錯，但結果每次可能不同，很難發現。",
        "只在 `Ship` 上鎖、`Restock` 沒有上鎖：一樣會 race condition。",
        "忘了 `wg.Done()`：計數器不會歸零，`wg.Wait()` 一直等。練習程式會報 deadlock；API server 還有其他 goroutine 在跑，不會報錯，只會默默卡住。",
        "`wg.Add(1)` 寫在 goroutine 裡面：`wg.Wait()` 可能在 Add 之前就執行，提早結束。要寫在 `go` 之前，或直接用 `wg.Go`。",
        "`wg.Go(inv.Ship())`：加了 `()` 會先執行，傳進去的是回傳值，編譯錯誤。",
      ],
    },
    {
      id: "context",
      title: "context：取消與逾時",
      source: "額外補充（Go Tour 沒有這一頁）；go-basics/context/main.go",
      date: "2026-12-18",
      tags: ["concurrency", "context", "timeout", "api"],
      summary: "`context` 是可以一路傳下去的「取消訊號」：時間到了或使用者離開了，就通知底下正在跑的工作停下來。寫 API 一定會用到。範例自己用 `select` 監聽取消訊號是為了看懂原理，實務上通常把 `ctx` 傳給別人寫好的 function（例如 `db.QueryContext`），由它們處理取消。",
      points: [
        "**`context.WithTimeout(起點, 1*time.Second)`**：包一層「1 秒後自動取消」，回傳 `ctx` 和 `cancel`。",
        "**`ctx.Done()`** 是一個 channel，取消時會收到訊號；**`ctx.Err()`** 是取消原因，逾時是 `context deadline exceeded`。",
        "**起點**：練習時用 `context.Background()`（空白的 context）；寫 API 時用 `r.Context()`，使用者關掉頁面或斷線時會自動取消。",
        "**父子關係**：`WithTimeout(父, 時間)` 括號裡的第一個參數是父，回傳的 `ctx` 是子。記法：`With...(父, ...)` 回傳的是子。",
        "**父取消，子一定跟著取消**：從 `r.Context()` 長出來的 `ctx`，使用者 0.5 秒就離開，`ctx` 也在 0.5 秒取消，不用等到逾時。**子取消（逾時或自己 `cancel()`），父不受影響**。",
        "**`WithCancel`**：沒有時間限制，呼叫 `cancel()` 的那一刻才取消。取消原因看 `ctx.Err()`：主動取消是 `context canceled`，逾時是 `context deadline exceeded`。",
        "**`WithTimeout` 的時間參數必填，沒有預設值**。不想設時間上限就直接用 `ctx := r.Context()`，但底層卡住時，請求會一直等到使用者離開。",
        "**慣例**：`ctx context.Context` 放在 function 的第一個參數，一層一層往下傳，取消訊號才能傳到最底層真正在等待的地方。",
        "前端類比：像 `fetch` 搭配 `AbortController`，時間到或元件 unmount 時 `abort()`。",
      ],
      sections: [
        {
          title: "defer cancel() 是收尾，不是逾時",
          items: [
            "超過時間的取消是 `WithTimeout` 自己做的，跟 `cancel()` 無關。",
            "`defer cancel()`：function 結束時一定呼叫 `cancel()`。0.3 秒就查完的話，0.3 秒就收掉計時器，不用白白等到 1 秒。",
            "已經逾時取消後，再呼叫一次 `cancel()` 也沒問題。",
            "類比 JS：`setTimeout` 之後提早完成就 `clearTimeout(timer)`；Go 用 `defer` 包起來，從哪個 `return` 離開都不會漏掉。",
            "`WithTimeout` 之後一定要接 `defer cancel()`，`go vet` 也會檢查。",
            "漏寫的影響：`WithTimeout` 的計時器到時間會自己釋放，所以只是**多留到逾時為止**；`WithCancel` 沒有計時器，漏了會留到父被取消或程式結束。不用去判斷，一律寫 `defer cancel()`。",
          ],
        },
        {
          title: "父子 context：誰取消誰",
          items: [
            "`r.Context()` 是 HTTP server 為每個請求建好的**父**：使用者斷線、請求處理完時，由 **server** 取消它。瀏覽器不會呼叫你的 `cancel`，你也拿不到父的 `cancel`。",
            "你拿得到 `cancel` 的，只有自己用 `WithTimeout` / `WithCancel` 建出來的子。",
            "`context.Background()` 是空白的起點，永遠不會被取消，**只在最外層用**：練習時的 `main`。寫 API 的起點是現成的 `r.Context()`。",
            "**收到 `ctx` 就原封不動往下傳，不要自己另外建**。常見原因是中間某個 function 一開始沒有 `ctx` 參數，隨手補一個 `context.Background()` 讓它能編譯：不會報錯，但取消訊號就在這一層被切斷。",
            "寫法固定：參數名稱慣例叫 `ctx`，型別是 `context.Context`（`套件名.型別名`），放在第一個參數。",
          ],
        },
        {
          title: "WithCancel：主動取消",
          items: [
            "`ctx, cancel := context.WithCancel(父)`：呼叫 `cancel()` 的那一刻才取消，用在「有事件發生就停止」的情況（例如使用者按了取消）。",
            "這裡的 `cancel()` 是真的在取消；`WithTimeout` 後面的 `defer cancel()` 則是收尾。",
            "前端類比：`controller.abort()`；`WithTimeout` 則像 `setTimeout(() => controller.abort(), 1000)`。",
          ],
        },
        {
          title: "實作：多倉庫查詢加上逾時（go-basics/context/main.go）",
          items: [
            "情境：同時查三個倉庫，整體最多等 1 秒，超過的就放棄。倉庫A 0.2 秒、倉庫B 0.5 秒、倉庫C 3 秒。",
            "三個 goroutine **共用同一個 `ctx`**，`ctx` 放第一個參數，原封不動傳進去。",
            "每個 goroutine 用 `select` 同時等「工作完成」和 `ctx.Done()`。**不管走哪個 case，都要送出一筆 `Result`**，主程式收三次才對得上。",
            "被取消時送 `Result{Name: name, Err: ctx.Err()}`。**不能寫 `Err: nil`**：接收端會當成成功，倉庫C 會顯示「庫存 0」，程式不報錯，但結果是錯的。",
            "接收端用 `errors.Is(r.Err, context.DeadlineExceeded)` 判斷是不是逾時。`context.DeadlineExceeded` 是 `context` 套件預先定義好的錯誤，跟自己定義的 sentinel error 是同一種東西。",
            "整體約 1 秒就結束，不是 3 秒：1 秒時倉庫C 的 `select` 走 `ctx.Done()`，立刻送出錯誤並結束，不用等滿 3 秒，也沒有 goroutine 繼續占資源。",
            "輸出順序是完成順序。這個範例三個倉庫的完成時間差距夠大（0.2、0.5、1 秒），順序才穩定；時間接近時不要依賴順序。",
          ],
        },
      ],
      code: `// 模擬查詢 ERP 庫存：要花 2 秒
// 實務上不用自己寫 select，把 ctx 傳給 db.QueryContext 等 function 即可
func queryERP(ctx context.Context, code string) (int, error) {
	select {
	case <-time.After(2 * time.Second):
		return 30, nil
	case <-ctx.Done():
		return 0, ctx.Err()
	}
}

// 慣例：ctx 放第一個參數，一路往下傳
func getStock(ctx context.Context, code string) (int, error) {
	return queryERP(ctx, code)
}

type Result struct {
	Name  string
	Stock int
	Err   error
}

// delay 是這個倉庫要花的時間。成功或被取消，都要送出一筆 Result
func queryWarehouse(ctx context.Context, name string, stock int, delay time.Duration, ch chan Result) {
	select {
	case <-time.After(delay):
		ch <- Result{Name: name, Stock: stock}
	case <-ctx.Done():
		ch <- Result{Name: name, Err: ctx.Err()}
	}
}

// 寫 API 時：用 r.Context() 當起點，使用者離開也會取消
func stockHandler(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 1*time.Second)
	defer cancel()

	stock, err := getStock(ctx, "T-001")
	if err != nil {
		http.Error(w, "查詢逾時", http.StatusGatewayTimeout)
		return
	}
	fmt.Fprintf(w, "庫存：%d", stock)
}

func main() {
	// 1. WithTimeout：時間到自動取消。練習時用 context.Background() 當起點
	ctx, cancel := context.WithTimeout(context.Background(), 1*time.Second)
	defer cancel() // 收尾：function 結束時收掉計時器

	stock, err := getStock(ctx, "T-001")
	if err != nil {
		fmt.Println("查詢失敗：", err)
	} else {
		fmt.Println("庫存：", stock)
	}

	// 2. WithCancel：沒有時間限制，呼叫 cancel() 才取消
	ctx2, cancel2 := context.WithCancel(context.Background())
	defer cancel2()
	go func() {
		time.Sleep(500 * time.Millisecond)
		cancel2() // 0.5 秒後有人主動取消
	}()

	_, err = getStock(ctx2, "T-001")
	fmt.Println("查詢失敗：", err)

	// 3. 多個 goroutine 共用同一個 ctx：逾時的那個自己停下來
	ctx3, cancel3 := context.WithTimeout(context.Background(), 1*time.Second)
	defer cancel3()
	ch := make(chan Result)
	go queryWarehouse(ctx3, "倉庫A", 5, 200*time.Millisecond, ch)
	go queryWarehouse(ctx3, "倉庫B", 12, 500*time.Millisecond, ch)
	go queryWarehouse(ctx3, "倉庫C", 8, 3*time.Second, ch)
	for range 3 {
		r := <-ch // 每筆各自處理，不要 return
		if errors.Is(r.Err, context.DeadlineExceeded) {
			fmt.Println(r.Name, "逾時")
		} else if r.Err != nil {
			fmt.Println("系統錯誤")
		} else {
			fmt.Println(r.Name, "庫存", r.Stock)
		}
	}
}`,
      output: "查詢失敗： context deadline exceeded\n查詢失敗： context canceled\n倉庫A 庫存 5\n倉庫B 庫存 12\n倉庫C 逾時",
      pitfalls: [
        "以為 `defer cancel()` 是「超過時間才取消」：它是收尾，逾時是 `WithTimeout` 自己處理的。",
        "忘了 `defer cancel()`：提早完成時計時器不會收掉，`go vet` 會警告。",
        "寫 API 時用 `context.Background()` 當起點：使用者離開了，查詢還是繼續跑。",
        "中間某一層沒有傳 `ctx`、自己改用 `context.Background()`：底下就收不到取消訊號。",
        "以為子逾時會讓父一起取消：不會，取消只會從父傳給子。",
        "`WithTimeout` 少寫時間參數：編譯錯誤，沒有預設值；改成不設上限（直接用 `r.Context()`）則底層卡住時會一直等。",
        "以為父的 `cancel` 是瀏覽器呼叫的：是 HTTP server 偵測到斷線後取消，而且你拿不到父的 `cancel`。",
        "被取消的分支送出 `Err: nil`：接收端把取消當成成功，顯示預設值（例如庫存 0），不報錯但結果錯誤。",
        "goroutine 只在成功時送出結果、被取消時直接 `return`：主程式少收一筆，永遠等不到，出現 deadlock。",
      ],
    },
  ],
  reference: {
    title: "fmt 格式化速查",
    columns: ["動詞", "用途", "範例"],
    rows: [
      ["`%d`", "整數", "`fmt.Printf(\"%d\", 42) → 42`"],
      ["`%f / %.2f`", "浮點數 / 指定小數位", "`fmt.Printf(\"%.2f\", 3.14159) → 3.14`"],
      ["`%s`", "字串", "`fmt.Printf(\"%s\", \"Go\") → Go`"],
      ["`%t`", "布林", "`fmt.Printf(\"%t\", true) → true`"],
      ["`%c`", "字元（rune）", "`fmt.Printf(\"%c\", 'a') → a`"],
      ["`%p`", "指標位址", "`fmt.Printf(\"%p\", &x) → 0xc000…`"],
      ["`%v`", "任何值的預設格式", "`fmt.Printf(\"%v\", x)`"],
      ["`%T`", "印出型別", "`fmt.Printf(\"%T\", 3.14) → float64`"],
      ["`\\n`", "換行（Printf 不會自動換行）", "`fmt.Printf(\"hi\\n\")`"],
    ],
  },
};
