# System Design With Visuals — Agent Instructions (Visual Key Learner Profile)

Người học trong workspace này thuộc nhóm **Visual Key Learner** (học qua hình ảnh, chuyển động, không gian và tương phản trạng thái; khó ghi nhớ nhanh nếu chỉ đọc văn bản thuần túy).

## 1. Skill Chủ Lực Đã Cài Đặt
Luôn ưu tiên kích hoạt skill **`visual-explainer`** tại `.agents/skills/visual-explainer/SKILL.md` mỗi khi giải thích kiến trúc hệ thống, so sánh trade-off, luồng gói tin, state machine, hoặc câu hỏi phỏng vấn System Design.

Cách biên dịch file `.src.html` sang file HTML độc lập hoàn chỉnh:
```powershell
node ".agents/skills/visual-explainer/kit/render.mjs" "<duong-dan>.src.html" -o "<duong-dan-output>.html"
```

## 2. Nguyên Tắc Sư Phạm Cho Người Học Visual Key (5 Quy Tắc Vàng)
1. **Visual Key Anchor (Chìa khóa thị giác 1 câu):** Mỗi chủ đề phải mở đầu bằng một hình ảnh ẩn dụ cơ học sắc bén gắn liền với sơ đồ thực tế để não bộ neo giữ trong 3 giây.
2. **Dual Coding & Spatial Contiguity (Gắn nhãn tại chỗ):** Đặt con số (TTL, RTT, IP, trạng thái lỗi `✕`) nằm ngay trên node và cạnh của SVG thay vì bắt mắt đọc dò từ bảng chú thích dài bên dưới.
3. **Segmenting & Temporal Control (Chia bước có nút tua):** Mọi luồng bất đồng bộ hoặc race condition phải dùng `.ve-steps` Scene Player (Play / Pause / Step `←` `→` / Scrub thanh trượt) kèm hạt chuyển động `.ve-tok` để người học tự điều khiển tốc độ thời gian.
4. **Contrastive Side-by-Side (Vẽ sự khác biệt trên cùng hệ trục):** Khi so sánh A vs B (ví dụ DNS TTL vs BGP Anycast, UDP/53 vs DoH+DNSSEC), đặt hai luồng song song hoặc có nút bật/tắt trên cùng tọa độ để mắt thấy ngay phần tử nào thêm vào, đứt gãy hoặc đổi hướng.
5. **Interactive Live Feeling (Cảm nhận tham số bằng tay):** Với các đại lượng định lượng (TTL, độ trễ Health Check, số lượng K8s Pod khi scale-out), cung cấp thanh trượt / nút chọn chế độ (`Live Figure`) tính toán lại đồ thị ngay tức thì.
