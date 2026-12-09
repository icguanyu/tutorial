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
