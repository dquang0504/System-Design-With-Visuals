# Go GMP Scheduler, Goroutine Lifecycle, Leaks & Preemption — Visual Key Lab (Q1–Q7 & T1–T5)

Bộ học liệu tương tác này được xây dựng chuyên biệt cho người học **Visual Key** từ con số 0, liên kết toàn bộ 12 bài toán phỏng vấn System Design & Go Runtime qua câu chuyện xuyên suốt **"Nhà hàng Bếp Go"**.

## 1. Cách Mở & Học Ngay
Mở trực tiếp file **[`index.html`](./index.html)** trên trình duyệt (Edge / Chrome / Firefox / Safari) — không cần cài server.
- **Rê chuột (Hover)** vào bất kỳ thuật ngữ gạch chân chấm bi nào (`goroutine`, `P`, `runnext`, `netpoll`, `handoffp`, `sysmon`, `CFS throttling`, `goleak`, `pprof`, `SIGURG`, `STW`, `cgo`, `LockOSThread`...) để hiện **Bong bóng giải thích** bằng hình ảnh nhà hàng + bản chất kỹ thuật.
- **Bấm vào (Click)** thuật ngữ để mở **1 trong 10 Trang phụ chuyên sâu (`concepts/*.html`)** có bàn thí nghiệm tương tác riêng, kèm nút **`← Quay lại Bài Chính`** tự nhớ đúng mục bạn vừa đọc.

## 2. Cấu Trúc 3 Phần Chính & 10 Trang Phụ
### Ba Phần Chính (Trả lời trọn bộ 7 Câu hỏi Lý thuyết/Sự cố + 5 Câu hỏi Đánh đổi)
1. **[`index.html`](./index.html) — Phần 1: Chương 0 (Nhà hàng Bếp Go) + Q1, Q2, Q3**
   - **Q1:** Mô hình GMP (`G`, `M`, `P`, `runnext`, `local/global run queue`, `work stealing`) & 4 lý do sống còn phải sinh ra `P`.
   - **Q2:** Lập lịch `M:N` vs `1:1 OS Thread` (Stack 2 KB tự co giãn & đổi ngữ cảnh User-space ~150 ns ở Gateway 100k kết nối).
   - **Q3:** Đọc TCP Socket qua `netpoll` (`epoll`) vs Blocking OS/CGO Syscall (`sysmon` + `handoffp`).
2. **[`q4-q7.html`](./q4-q7.html) — Phần 2: Sự cố Thực chiến Q4, Q5, Q6, Q7**
   - **Q4:** Pod `limits.cpu: "2"` trên Node 64 nhân không có `automaxprocs` (Go < 1.25) bị cầu dao CFS khóa 97 ms khiến `p99` vọt 10×.
   - **Q5:** Truy vết rò rỉ Goroutine trên `unbuffered channel` khi `ctx` timeout dẫn tới `OOMKilled` (kèm máy tính thời gian nổ OOM).
   - **Q6:** Cơ chế `SIGURG` Async Preemption từ Go 1.14+ sửa vòng lặp chặt & các trường hợp ngoại lệ vẫn gây đói `P` hoặc kẹt `STW GC`.
   - **Q7:** Các họ bug vòng đời Goroutine mà AI coding agent hay sinh ra & quy trình bắt sống trên CI (`goleak`, `-race`, `synctest`) và Prod (`pprof -base`).
3. **[`t1-t5.html`](./t1-t5.html) — Phần 3: 5 Bài Toán Đánh Đổi Kiến Trúc T1 – T5**
   - **T1:** Unbounded `go` per task vs Worker Pool / Semaphore & Backpressure ở Log Shipper.
   - **T2:** Gọi C qua `cgo` vs Pure Go ở Proxy 50.000 RPS (chi phí cầu nối `g0` & ghim Thread `M`).
   - **T3:** `runtime.LockOSThread()` cho Linux Network Namespace / eBPF (Tailscale, Teleport, CNI).
   - **T4:** Tinh chỉnh `GOMAXPROCS` cao hơn vs khớp đúng CPU Quota trong tải trộn I/O + CPU.
   - **T5:** Buffered channel `size = 1` cho kết quả 1 lần vs Hàm đồng bộ để Caller tự quản lý Concurrency.

### Mười Trang Phụ Nền Tảng (`concepts/`)
1. [`concepts/g-m-p.html`](./concepts/g-m-p.html) — Ba nhân vật G – M – P, bài học từ thời Go 1.0 & giải phẫu tỉ lệ 1:1:1:1 của `P`.
2. [`concepts/run-queues.html`](./concepts/run-queues.html) — Bàn thí nghiệm bấm thả đơn vào `runnext`, Local, Global & Work Stealing.
3. [`concepts/stack-context-switch.html`](./concepts/stack-context-switch.html) — Mô phỏng nhân đôi/thu gọn Stack 2 KB & đổi ca 150 ns.
4. [`concepts/netpoll-syscall.html`](./concepts/netpoll-syscall.html) — Bảng chờ Netpoll vs Kho lạnh Syscall & giới hạn 10.000 Thread.
5. [`concepts/gomaxprocs-cfs.html`](./concepts/gomaxprocs-cfs.html) — Đồng hồ điện 100 ms của Linux CFS, `automaxprocs` & Go 1.25+.
6. [`concepts/channel-leak.html`](./concepts/channel-leak.html) — Mô phỏng rò rỉ Unbuffered Channel, `goleak` & `pprof`.
7. [`concepts/preemption-stw.html`](./concepts/preemption-stw.html) — Đồng hồ 10 ms, chuông `SIGURG` & kiểm kho `STW GC`.
8. [`concepts/cgo-lockosthread.html`](./concepts/cgo-lockosthread.html) — Trạm hải quan `cgo` & dây xích `LockOSThread` cho `setns`.
9. [`concepts/worker-pool-backpressure.html`](./concepts/worker-pool-backpressure.html) — Băng chuyền Worker Pool, Semaphore & van an toàn Backpressure.
10. [`concepts/mcache-mutex.html`](./concepts/mcache-mutex.html) — Phân biệt `mcache` (Memory Cache) với `Memcached`, 3 tầng cấp phát RAM & giải ngố ổ khóa `Mutex` trong GMP.
