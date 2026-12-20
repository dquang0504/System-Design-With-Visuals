# System Design With Visuals — Thư Viện Học System Design & Go Internals Bằng Mô Phỏng Động

Kho học liệu tương tác tiếng Việt được thiết kế riêng cho người học thuộc nhóm **Visual Key Learner** (dựa trên lý thuyết nhận thức *Dual Coding*, *Spatial/Temporal Contiguity*, *Segmenting* và bộ công cụ [`visual-explainer`](https://github.com/nicobailon/visual-explainer)).

🌐 **Xem trực tiếp trên GitHub Pages:** **[https://dquang0504.github.io/System-Design-With-Visuals/](https://dquang0504.github.io/System-Design-With-Visuals/)**

Mỗi chuyên đề đều đi từ **con số 0 cho người mới bắt đầu** thông qua một câu chuyện đời thường xuyên suốt, tích hợp:
- **Scene Player từng bước (`Play` / `←` `→` / Thanh kéo):** Quan sát gói tin, goroutine và trạng thái cache/channel biến đổi theo thời gian.
- **Live Simulators:** Kéo thanh trượt tham số (TTL, số kết nối, CPU Quota, số nhân 64-core, tỷ lệ Đọc/Ghi Cache, Per-hop Timeout) để cảm nhận trực tiếp điểm gãy của hệ thống.
- **Từ điển Hover Bubble & Trang phụ chuyên sâu:** Rê chuột vào bất kỳ thuật ngữ chuyên ngành nào để đọc giải nghĩa bình dân ngay tại chỗ, hoặc bấm vào để mở trang minh họa gốc rễ riêng biệt.

---

## Danh Sách 4 Chuyên Đề Hiện Có (41 Trang HTML Độc Lập)

| # | Chuyên đề | Nội dung bao phủ | Điểm nhấn tương tác |
| :-: | :--- | :--- | :--- |
| **01** | **[DNS Basics & Resolution Hierarchy](./DNS%20basics%20%26%20resolution%20hierarchy/index.html)** | 5 bài toán Trade-off (T1–T5): DNS 60s TTL vs BGP Anycast, Zone Apex CNAME vs ALIAS/Flattening, Split-Horizon vs MagicDNS, Go Connection Pool trên K8s Headless, DoH/DoT + DNSSEC vs UDP/53. | Câu chuyện chuỗi quán `trasuangon.vn` + 7 trang phụ nền tảng + máy soi X-quang gói tin DNS. |
| **02** | **[Go GMP Scheduler & Goroutine Lifecycle](./Go%20GMP%20Scheduler%20%26%20Goroutine%20Lifecycle/index.html)** | 7 câu Active Recall (Q1–Q7) + 5 câu Trade-off (T1–T5): G-M-P & `runnext`, Stack 2KB `M:N`, `netpoll` vs `handoffp/sysmon`, K8s CFS Throttling, Unbuffered Chan Leak → OOM, `SIGURG` Preemption, `cgo`, `LockOSThread`, Worker Pool & Backpressure. | Câu chuyện **Nhà hàng Bếp Go** + 10 trang phụ nền tảng + bộ tính CFS Throttle & đếm ngược OOM. |
| **03** | **[Go Internals: Cancellation Trees, Deadlines & Cross-Service Propagation](./Go%20Internals%20Cancellation%20Trees%2C%20Deadlines%20and%20Cross%20Service%20Propagation/index.html)** | 7 câu Active Recall (Q1–Q7) + 5 câu Trade-off (T1–T5) + 1 câu Explain Back 60s (E1): `emptyCtx/cancelCtx/timerCtx/valueCtx`, bão Retry ở lưới 30+ service, truy vết hủy 50ms qua `gRPC RST_STREAM` & `pgx CancelRequest`, HTTP 202 `WithoutCancel`, Struct Key, Timer Leak, `AfterFunc` & Khiên chắn Stripe. | 7 trang phụ nền tảng + Bàn cắt ngân sách 5 chặng RPC + **Phòng luyện nói 60s có máy quét từ cấm**. |
| **04** | **[Go Concurrency Primitives (chan, select, Mutex, Atomics & -race)](./Go%20Concurrency%20Primitives%20%28chan%2C%20select%2C%20Mutex/index.html)** | 7 câu Active Recall (Q1–Q7) + 5 câu Trade-off (T1–T5) + 1 câu Explain Back 60s (E1): Ruột `hchan` (`buf`, `sudog`, `sendDirect`) & `Mutex` Starvation `1ms`, `-race` ThreadSanitizer, nghẽn `RWMutex` 64-core WAF vs `atomic.Pointer[T]`, bẫy `errgroup` sau `Wait()`, mẹo `ch = nil` trong `select`, bảng 9 ô Channel, 3 Bug AI (`WaitGroup`, Copy `Mutex`, Multi-close), `sync.Map` vs 64-Shard Map, Canary `-race` 1% & Vụ nổ Map 60s. | 7 trang phụ nền tảng + Bàn kéo tải 64-core WAF + Bàn thử 9 ô Channel + Bàn cân Cache Read/Write + **Phòng luyện nói 60s nổ Map**. |

---

## Cách Mở Xem Ngay Trên Máy
Không cần cài đặt web server hay phụ thuộc mạng nội bộ:
1. Mở trực tiếp **[`index.html`](./index.html)** ở thư mục gốc bằng Chrome / Edge / Firefox / Safari để đi vào cổng chính của cả 4 chuyên đề.
2. Hoặc mở `index.html` bên trong từng thư mục chuyên đề tương ứng.

## Cách Biên Dịch Lại Khi Chỉnh Sửa Mã Nguồn (`.src.html`)
```powershell
node ".agents/skills/visual-explainer/kit/render.mjs" "<duong-dan-file>.src.html" -o "<duong-dan-file>.html"
```