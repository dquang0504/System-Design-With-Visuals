# Chuyên đề 04 · Go Concurrency Primitives (`chan`, `select`, `sync.Mutex`, `atomic.Pointer` & `-race`)

Học liệu tương tác theo phương pháp **Visual Key** (tiếp nối ẩn dụ **Nhà hàng Bếp Go**) giải quyết trọn vẹn 13 câu hỏi phỏng vấn System Design & Go Runtime chuyên sâu:

## Cấu trúc học liệu (10 trang HTML độc lập)

### 3 Trang Chính
- [`index.html`](index.html) — **Phần 1 (Chương 0 + Q1–Q3):** Giải phẫu ruột `hchan` (`buf`, `sendq`/`recvq` `*sudog`, `sendDirect` stack-to-stack copy), `sync.Mutex` Normal vs Starvation Mode (`1ms`), cơ chế `Shadow Memory + Vector Clocks` của `-race` (ThreadSanitizer) và bài toán WAF `500k RPS` trên máy chủ `64 nhân` (`sync.RWMutex` cache-line bouncing vs `atomic.Pointer[T]`).
- [`q4-q7.html`](q4-q7.html) — **Phần 2 (Q4–Q7):** Bẫy tái sử dụng `gCtx` của `errgroup.WithContext` sau `g.Wait()`, cơ chế bốc thăm & khóa theo địa chỉ của `select` + mẹo gán `ch = nil` trị bệnh quay rỗng `100% CPU`, bảng ma trận 9 ô trạng thái Channel (`nil / open / closed` × `send / receive / close`), và 3 lỗi Concurrency kinh điển của AI Coding Agent (`WaitGroup`, Value-Receiver `Mutex`, Multi-sender `close`).
- [`t1-t5-e1.html`](t1-t5-e1.html) — **Phần 3 (Trade-offs T1–T5 + Phòng tập E1 60s):** Channels vs `Mutex`, `RWMutex` vs `atomic.Pointer` CoW vs Sharded Mutexes, `sync.Map` vs typed `Mutex + map[K]V`, `errgroup` fail-fast vs bounded `WaitGroup` thu kết quả một phần, chạy `-race` trên `1%` Canary Pod, và Phòng luyện phản xạ nói 60s câu **E1** (giải thích vì sao vừa đọc vừa ghi `map` làm sập tiến trình mà không dùng từ cấm `"thread-safe"`, `"lock"`, `"queue"`).

### 7 Trang Phụ Từ Điển Cho Người Mới (`concepts/`)
1. [`concepts/hchan-sudog-mutex.html`](concepts/hchan-sudog-mutex.html) — Ruột `hchan`, `sudog`, Direct Copy & `Mutex` 1ms.
2. [`concepts/race-detector-tsan.html`](concepts/race-detector-tsan.html) — Máy dò `-race` (ThreadSanitizer) & `Happens-Before`.
3. [`concepts/rwmutex-cacheline-atomic.html`](concepts/rwmutex-cacheline-atomic.html) — Cache-Line Bouncing 64 byte & `atomic.Pointer[T]`.
4. [`concepts/select-nil-channel-table.html`](concepts/select-nil-channel-table.html) — `select`, mẹo `ch = nil` & bảng 9 ô tương tác.
5. [`concepts/errgroup-waitgroup-traps.html`](concepts/errgroup-waitgroup-traps.html) — Bẫy `errgroup.Wait()` & 3 Bug Concurrency của AI.
6. [`concepts/syncmap-sharded-cache.html`](concepts/syncmap-sharded-cache.html) — Hai ngăn `sync.Map` (`read`/`dirty`) vs 64-Shard Map.
7. [`concepts/map-crash-60s.html`](concepts/map-crash-60s.html) — Cơ chế nổ `fatal error: concurrent map read and map write`.
