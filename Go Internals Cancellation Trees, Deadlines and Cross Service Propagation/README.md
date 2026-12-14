# Go Internals: Cancellation Trees, Deadlines & Cross-Service Propagation — Visual Key Lab (Q1–Q7, T1–T5 & E1)

Bộ học liệu tương tác này giải thích từ con số 0 toàn bộ cơ chế bên trong gói `context` của Go và cách tín hiệu hủy lan truyền xuyên qua hàng chục Microservices xuống tận nhân PostgreSQL.

## 1. Cách Mở & Học Ngay
Mở trực tiếp file **[`index.html`](./index.html)** trên trình duyệt (Edge / Chrome / Firefox / Safari).
- **Rê chuột (Hover)** vào bất kỳ thuật ngữ gạch chấm bi nào để xem bong bóng giải nghĩa đời thường + kỹ thuật.
- **Bấm vào (Click)** thuật ngữ để mở **1 trong 7 Trang phụ nền tảng (`concepts/*.html`)** kèm thí nghiệm tương tác riêng và nút quay lại đúng vị trí đang đọc.

## 2. Cấu Trúc 3 Phần Chính & 7 Trang Phụ
### Ba Phần Chính (Trọn bộ 13 câu hỏi: Q1–Q7 · T1–T5 · E1 60s)
1. **[`index.html`](./index.html) — Phần 1: Chương 0 + Active Recall Q1, Q2, Q3**
   - **Q1:** Giải phẫu `emptyCtx`, `cancelCtx`, `timerCtx`, `valueCtx` trong `src/context/context.go` & vì sao lệnh hủy chỉ truyền 1 chiều từ Cha xuống Con.
   - **Q2:** Tại sao lan truyền Deadline/Cancel xuyên 30+ Go Microservices là sống còn khi DB chậm cục bộ *(kèm Live Simulator tính độ vỡ DB Connection Pool dưới bão Retry)*.
   - **Q3:** Truy vết từng mili-giây khi khách ngắt kết nối ở `50ms / 500ms`: `TCP RST` → `API Gateway` → `gRPC Authz` (`grpc-timeout` & `HTTP/2 RST_STREAM`) → `pgx` mở kết nối TCP phụ thứ 2 gửi `CancelRequest(PID, SecretKey)` tới `PostgreSQL`.
2. **[`q4-q7.html`](./q4-q7.html) — Phần 2: Active Recall Q4, Q5, Q6, Q7**
   - **Q4:** HTTP `202 Accepted` + Async Compliance Audit Worker: vì sao truyền `r.Context()` thất bại ngay khi `ServeHTTP` thoát và cách dùng `context.WithoutCancel` + `WithTimeout` mới an toàn.
   - **Q5:** Multi-tenant Middleware: vì sao bắt buộc dùng `type tenantKey struct{}` (0 byte, cách ly kiểu theo package) thay vì chuỗi `"tenant_id"`.
   - **Q6:** Rò rỉ kép (`P.timers` heap & `parent.children` map) khi đặt `defer cancel()` bên trong vòng lặp Retry.
   - **Q7:** Hai bug Context mà AI coding agents liên tục sinh ra (nhét `ctx` vào `struct` và thay `ctx` bằng `context.Background()` giữa chừng) cùng bộ linter chặn đứng trên CI.
3. **[`t1-t5-e1.html`](./t1-t5-e1.html) — Phần 3: 5 Trade-offs (T1–T5) & Phòng Tập Explain Back 60 Giây (E1)**
   - **T1:** `context.WithoutCancel(ctx)` + Timeout mới vs `context.Background()` cho tác vụ hậu RPC.
   - **T2:** Hạn chót tổng End-to-End vs Ngân sách từng chặng Per-Hop qua 5 dịch vụ *(kèm Live Budget Slicer)*.
   - **T3:** Ranh giới cứng giữa `context.WithValue` và tham số hàm tường minh.
   - **T4:** Go 1.21+ `context.AfterFunc(ctx, cleanup)` vs Watcher Goroutine `<-ctx.Done()`.
   - **T5:** Fail-fast theo `ctx.Err()` vs Khiên chắn bảo vệ chuỗi ghi không có Transaction sau Điểm Không Thể Quay Đầu (Stripe + DB).
   - **E1:** Phòng luyện nói 60 giây hủy 15 nhánh Fan-out kèm máy quét từ cấm (`tree / cây`, `global / toàn cục`, `thread-local`).
