# DNS Basics & Resolution Hierarchy — Lộ Trình Visual Key Từ Con Số 0 (T1 – T5)

Bộ học liệu tương tác này được thiết kế lại toàn diện dành riêng cho người mới bắt đầu thuộc nhóm **Visual Key Learner**:
- **Một câu chuyện đời thường duy nhất xuyên suốt:** Đặt hàng tại chuỗi quán **`trasuangon.vn`** để liên kết mọi khái niệm từ nền tảng (Chương 0) tới cả 5 bài toán phỏng vấn nâng cao (**T1 – T5**).
- **Từ điển Hover Bubble tức thì:** Rê chuột vào bất kỳ thuật ngữ nào có gạch chân chấm bi (`DNS`, `ISP`, `Stub Resolver`, `TTL`, `BGP Anycast`, `Zone Apex`, `CNAME`, `Split-Horizon`, `TCP Pool`, `K8s Pod`, `UDP/53`, `DoH`, `DNSSEC`...) để xem ngay bong bóng giải thích bình dân mà không bị đứt mạch đọc.
- **7 Trang phụ chuyên sâu có mô phỏng riêng (`concepts/*.html`):** Bấm trực tiếp vào thuật ngữ để mở trang giải thích cặn kẽ kèm thí nghiệm tương tác riêng, và bấm **`← Quay lại Bài Chính`** để trở về đúng đoạn đang đọc.
- **Kiểm định hiển thị 100% bằng trình duyệt thực (Playwright):** Đạt **0 lỗi đè chữ / chạm viền** trên cả màn hình máy tính (`1280px`) và điện thoại (`390px`).

## 1. Cách Mở & Học Ngay
Click đúp mở trực tiếp file **[`index.html`](./index.html)** trên bất kỳ trình duyệt nào (Edge / Chrome / Firefox / Safari) — không cần cài server.

## 2. Cấu Trúc Thư Mục
- [`index.html`](./index.html) — Trang chính: Chương 0 (Nền tảng 30 giây) + 5 bài toán **T1 → T5** kèm Scene Player từng bước và thanh trượt Live Simulator.
- [`assets/glossary.js`](./assets/glossary.js) & [`assets/glossary.css`](./assets/glossary.css) — Bộ từ điển 25 thuật ngữ + Engine hiển thị Hover Bubble & lưu vị trí quay về.
- `concepts/` — **7 Trang phụ nền tảng** cho người mới:
  1. [`concepts/dns-ip-ttl.html`](./concepts/dns-ip-ttl.html) — DNS, Số nhà IP & Đồng hồ đếm ngược giấy nhớ TTL.
  2. [`concepts/isp-stub-firewall.html`](./concepts/isp-stub-firewall.html) — Ba người gác cổng: Stub Resolver, Nhà mạng ISP & Bảo vệ Firewall.
  3. [`concepts/bgp-anycast.html`](./concepts/bgp-anycast.html) — Unicast vs Cloudflare BGP Anycast (Thử đánh sập trạm Sài Gòn xem bẻ làn `< 2s`).
  4. [`concepts/zone-apex-records.html`](./concepts/zone-apex-records.html) — Giải phẫu Sổ hộ khẩu tên miền: Zone Apex (`@`), `A`, `CNAME`, `MX`, `SOA`, `ALIAS`.
  5. [`concepts/split-horizon-vpc.html`](./concepts/split-horizon-vpc.html) — Khu bếp nội bộ VPC, bẫy VPN của Split-Horizon & Private MagicDNS (`*.ts.net`).
  6. [`concepts/tcp-pool-k8s-pod.html`](./concepts/tcp-pool-k8s-pod.html) — Ống dẫn đơn cố định TCP Connection Pool, Quầy Go Microservice & Máy pha chế K8s Pod.
  7. [`concepts/udp53-doh-dot-dnssec.html`](./concepts/udp53-doh-dot-dnssec.html) — Máy soi X-quang: Cổng mạng (Port), Bưu thiếp `UDP/53`, Xe bọc thép `DoT/DoH` & Dấu sáp `DNSSEC`.

## 3. Cách Chỉnh Sửa & Build Lại Kèm Kiểm Tra Chụp Màn Hình Tự Động
Mỗi trang đều có file mã nguồn `.src.html` tương ứng. Khi sửa nội dung hoặc sơ đồ SVG, chạy lệnh sau để biên dịch và tự động quét lỗi đè chữ bằng Playwright:

```powershell
node ".agents/skills/visual-explainer/kit/render.mjs" "DNS basics & resolution hierarchy/dns-visual-masterclass.src.html" -o "DNS basics & resolution hierarchy/index.html"
```
