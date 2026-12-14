(function () {
  var C1 = "Ruột Context · Trang phụ 1";
  var C2 = "Lưới dịch vụ · Trang phụ 2";
  var C3 = "Hủy xuyên mạng · Trang phụ 3";
  var C4 = "Tách dây hủy · Trang phụ 4";
  var C5 = "Khóa WithValue · Trang phụ 5";
  var C6 = "Timer & AfterFunc · Trang phụ 6";
  var C7 = "Fan-out & Khiên chắn · Trang phụ 7";

  var GLOSSARY = {
    "emptyctx": { cat: C1, title: "emptyCtx (Background / TODO) — Tờ bìa gốc trắng tinh",
      analogy: "Tờ bìa cứng đầu tiên của cuốn sổ đơn hàng: không có hẹn giờ, không có chuông hủy, không ghi chú gì cả và không bao giờ hết hạn.",
      tech: "Kiểu gốc trong gói context (0 byte). context.Background() và context.TODO() đều trả về emptyCtx với Done() == nil.",
      page: "concepts/four-ctx-types.html#sec-empty" },
    "cancelctx": { cat: C1, title: "cancelCtx — Hộp chuông khẩn cấp một chiều",
      analogy: "Hộp có gắn nút bấm đỏ: hễ Cha bấm nút là chuông của Cha và toàn bộ hộp Con nối bên dưới đồng loạt reo vang, nhưng Con bấm thì Cha không hề bị ảnh hưởng.",
      tech: "Chứa channel done, danh sách children map[canceler]struct{} khóa bằng Mutex và lỗi err. Hủy bằng cách close(done) để đánh thức mọi nơi đang chờ.",
      page: "concepts/four-ctx-types.html#sec-cancel" },
    "timerctx": { cat: C1, title: "timerCtx — Hộp chuông có gắn đồng hồ hẹn giờ",
      analogy: "Chính là hộp chuông cancelCtx nhưng gắn thêm quả đồng hồ đếm ngược: ai bấm tay cũng nổ, mà hết giờ đồng hồ tự gõ cũng nổ!",
      tech: "Nhúng cancelCtx bên trong, cộng thêm mốc deadline và con trỏ *time.Timer trong runtime timer heap. Phải gọi cancel() để gỡ timer sớm khi xong việc.",
      page: "concepts/four-ctx-types.html#sec-timer" },
    "valuectx": { cat: C1, title: "valueCtx — Tờ giấy ghi chú dán chồng lên trên",
      analogy: "Mỗi lần dán thêm mã khách hàng hay mã theo dõi là dán chồng 1 tờ giấy mới lên xấp giấy cũ; lúc tìm thì lật ngược từng tờ từ dưới lên trên.",
      tech: "Chỉ giữ đúng 1 cặp (key, val) và con trỏ tới Context cha (không dùng map). Tra cứu Value(k) đi ngược lên cha với độ phức tạp O(số lớp bọc).",
      page: "concepts/four-ctx-types.html#sec-value" },
    "parent-child": { cat: C1, title: "Lan truyền 1 chiều Cha → Con (One-way Propagation)",
      analogy: "Tổng chỉ huy rút còi hủy tiệc thì cả 10 bếp phụ dừng nấu; nhưng bếp tráng miệng làm hỏng 1 chiếc bánh thì không được tự ý bấm còi dẹp cả buổi tiệc của Tổng chỉ huy!",
      tech: "Con đăng ký vào map children của Cha nên Cha hủy sẽ duyệt hủy mọi Con; Con không giữ hàm cancel của Cha nên không thể tự hủy ngược lên trên.",
      page: "concepts/four-ctx-types.html#sec-oneway" },
    "mesh": { cat: C2, title: "Microservice Mesh (Lưới 30+ dịch vụ gọi dây chuyền)",
      analogy: "Một đơn đặt tiệc đi qua Quầy Lễ Tân → Quầy Soát Vé → Quầy Kho → 15 Bếp Phụ. Một khâu ở cuối bị nghẽn sẽ dội ngược lên toàn bộ chuỗi.",
      tech: "Kiến trúc nhiều dịch vụ Go nhỏ gọi nhau qua HTTP/gRPC. Đòi hỏi truyền hạn chót (deadline) và tín hiệu hủy xuyên qua mạng để tránh sập dây chuyền.",
      page: "concepts/microservice-mesh-cascade.html#sec-mesh" },
    "zombie-work": { cat: C2, title: "Zombie Work — Nấu món cho vị khách đã bỏ về",
      analogy: "Khách chờ lâu quá đã bực mình rời khỏi quán, nhưng trong bếp 10 đầu bếp vẫn không biết, cứ hì hục nướng thịt làm kẹt cứng lò nướng của khách mới!",
      tech: "Các truy vấn DB và RPC vẫn tiếp tục đốt CPU, RAM và giữ khóa kết nối sau khi client ban đầu đã ngắt kết nối hoặc hết hạn chờ.",
      page: "concepts/microservice-mesh-cascade.html#sec-zombie" },
    "retry-storm": { cat: C2, title: "Cascading Retry Storm — Bão bấm thử lại nhân gấp 3 tải",
      analogy: "Bếp đang quá tải làm chậm, khách sốt ruột bấm nút 'Đặt lại' 3 lần liên tiếp: bếp vừa phải nấu đơn cũ chưa hủy, vừa gánh thêm 3 đơn mới y hệt!",
      tech: "Khi DB chậm cục bộ mà đơn cũ không bị hủy theo timeout, mỗi lần client retry sẽ cộng dồn tải song song (tải thực = RPS × số lần retry) đánh sập toàn bộ cụm.",
      page: "concepts/microservice-mesh-cascade.html#sec-storm" },
    "grpc-timeout": { cat: C3, title: "Header grpc-timeout — Đồng hồ cát gửi kèm qua dây mạng",
      analogy: "Khi Quầy Lễ Tân gọi điện sang Trạm Soát Vé, họ đọc luôn trên dây: 'Khách này chỉ còn đúng 450 mili-giây kiên nhẫn thôi nhé!'.",
      tech: "Metadata chuẩn của gRPC trên HTTP/2 (ví dụ '450m' cho 450ms). Server bên nhận tự tạo timerCtx khớp với thời gian còn lại của bên gọi.",
      page: "concepts/grpc-http2-pgx-cancel.html#sec-grpctimeout" },
    "rst-stream": { cat: C3, title: "TCP RST & HTTP/2 RST_STREAM — Cúp máy khẩn cấp trên dây mạng",
      analogy: "Khách hàng dập máy cái rụp (TCP RST); Quầy Lễ Tân lập tức bấm nút hủy luồng cuộc gọi đang nối sang Trạm Soát Vé (HTTP/2 RST_STREAM CANCEL).",
      tech: "Khi client đóng kết nối đột ngột, Go HTTP/gRPC server nhận sự kiện đóng socket/stream và tự động hủy r.Context() / stream.Context() của request đó.",
      page: "concepts/grpc-http2-pgx-cancel.html#sec-rst" },
    "pgx-cancel": { cat: C3, title: "pgx Out-of-Band CancelRequest — Đường dây nóng báo dừng PostgreSQL",
      analogy: "Đường ống chính nói chuyện với Kho Dữ Liệu đang bị kẹt chờ câu trả lời, nên trình điều khiển pgx phải mở một cuộc gọi khẩn thứ 2 đọc đúng mật khẩu để bảo Kho dừng tìm!",
      tech: "Giao thức PostgreSQL không đọc thêm lệnh trên socket đang chạy query. Khi ctx hủy, pgx mở kết nối TCP phụ gửi CancelRequest kèm (Backend PID + SecretKey) để Postgres ngắt query.",
      page: "concepts/grpc-http2-pgx-cancel.html#sec-pgx" },
    "http-202": { cat: C4, title: "HTTP 202 Accepted & Cái bẫy r.Context() tự hủy",
      analogy: "Lễ tân đóng dấu 'Đã nhận đơn (202)' trả khách ra về ngay cho khỏi chờ, nhưng vừa tiễn khách ra cửa là lễ tân rút luôn phích điện của tờ phiếu r.Context()!",
      tech: "Thư viện chuẩn net/http tự động gọi cancel() lên r.Context() ngay khi hàm ServeHTTP return. Mọi goroutine chạy nền dùng tiếp r.Context() sẽ bị lỗi context canceled tức thì.",
      page: "concepts/withoutcancel-detached.html#sec-202" },
    "without-cancel": { cat: C4, title: "context.WithoutCancel (Go 1.21+) — Cắt dây chuông hủy nhưng giữ nguyên nhãn dán",
      analogy: "Photo tờ phiếu ra bản mới giữ nguyên Mã Khách Hàng và Mã Theo Dõi (trace_id, tenant_id), nhưng cắt bỏ sợi dây điện nối với nút hủy của lễ tân!",
      tech: "Trả về một Context bọc cha vẫn đọc được mọi Value(key), nhưng có Done() == nil và Err() == nil dù cha đã bị hủy. Luôn bọc thêm WithTimeout mới cho tác vụ nền.",
      page: "concepts/withoutcancel-detached.html#sec-withoutcancel" },
    "struct-key": { cat: C5, title: "Unexported Struct Key (type key struct{}) — Con dấu riêng không thể làm giả",
      analogy: "Nếu hai phòng ban cùng dán nhãn chữ 'mã_khách' thì dán đè lên nhau ngay; nhưng nếu mỗi phòng đóng bằng con dấu khuôn thép riêng cất trong két phòng đó thì không ai đè hay giả mạo được!",
      tech: "Go so sánh key kiểu any bằng cả (Kiểu động + Giá trị). Kiểu không xuất khẩu 'type tenantKey struct{}' là duy nhất cho từng package và tốn 0 byte bộ nhớ.",
      page: "concepts/withvalue-struct-key.html#sec-structkey" },
    "key-collision": { cat: C5, title: "String Key Collision — Tai nạn đè dữ liệu giữa hai thư viện",
      analogy: "Thư viện đăng nhập ghi 'user' = 'Khách_VIP_A', lát sau thư viện ghi log vô tình ghi đè 'user' = 'anonymous' vì dùng chung chữ 'user' kiểu string!",
      tech: "Hai package khác nhau cùng dùng chuỗi \"tenant_id\" làm key trong WithValue sẽ có cùng kiểu string và cùng giá trị nên ghi đè hoặc lộ dữ liệu đa khách hàng (multi-tenant).",
      page: "concepts/withvalue-struct-key.html#sec-collision" },
    "timer-leak": { cat: C6, title: "Retry Loop Timer Leak — Bỏ quên hàng loạt đồng hồ hẹn giờ chưa gỡ",
      analogy: "Thử gọi lại 5 lần, mỗi lần đặt 1 quả chuông báo thức 30 giây nhưng thành công ở lần thứ 2 mà không tắt 2 quả chuông đã lên dây cót — chúng cứ nằm tích tắc trong kho suốt 30 giây!",
      tech: "Gọi defer cancel() bên trong vòng lặp for khiến cancel chỉ chạy khi thoát cả hàm; các timerCtx cũ vẫn nằm trong heap timer của runtime và danh sách children của cha.",
      page: "concepts/timer-leak-afterfunc.html#sec-timerleak" },
    "afterfunc": { cat: C6, title: "context.AfterFunc (Go 1.21+) — Hẹn việc dọn dẹp không tốn 1 Goroutine đứng canh",
      analogy: "Thay vì phải thuê 1 nhân viên đứng khoanh tay nhìn chằm chằm vào đèn báo cháy suốt ca, bạn gắn thẳng công tắc tự động vào hộp chuông: khi nào nổ nó mới bật chạy!",
      tech: "Đăng ký hàm callback trực tiếp vào cấu trúc cancelCtx của Go runtime. Tiết kiệm ~2KB stack/request so với mẫu cũ 'go func() { <-ctx.Done(); cleanup() }()'.",
      page: "concepts/timer-leak-afterfunc.html#sec-afterfunc" },
    "ctx-in-struct": { cat: C7, title: "Anti-pattern: Nhét Context vào trong Struct",
      analogy: "Hàn chết tờ phiếu hẹn giờ của vị khách đầu tiên vào cuốn Sổ Tay Cửa Hàng: vị khách đầu tiên về xong, mọi vị khách đến sau mở sổ ra đều bị báo 'Hết giờ phục vụ'!",
      tech: "Lưu request ctx vào struct dùng lâu dài khiến mọi lời gọi về sau bị dính trạng thái canceled của request đầu tiên và làm mơ hồ phạm vi hủy của từng hàm.",
      page: "concepts/withoutcancel-detached.html#sec-antipattern" },
    "per-hop-budget": { cat: C2, title: "Per-Hop Budget vs End-to-End Deadline — Ngân sách từng chặng vs Tổng hạn chót",
      analogy: "Khách cho tổng cộng 500ms cho 5 khâu: nếu Khâu 1 ngốn mất 490ms thì thà cắt Khâu 1 ở 100ms để kịp báo lỗi hoặc dùng phương án dự phòng còn hơn để Khâu 5 chỉ còn 2ms!",
      tech: "Kết hợp hạn chót tổng xuyên suốt với giới hạn riêng ngắn hơn cho từng RPC con (Go tự lấy min(deadline_cha, timeout_con)) để khoanh vùng dịch vụ chậm và chừa thời gian fallback.",
      page: "concepts/microservice-mesh-cascade.html#sec-budget" },
    "fanout-cancel": { cat: C7, title: "Fan-out Shared Signal & Critical Shield — Phát loa hủy 15 nhánh & Khiên chắn giao dịch",
      analogy: "15 bếp phụ cùng nối tai nghe vào 1 ống chuông chung: 1 bếp chính báo hết nguyên liệu là đóng ống chuông dừng cả 14 bếp kia; trừ khâu 'Đã quẹt thẻ trừ tiền khách' thì phải bọc khiên ghi nốt biên lai!",
      tech: "Dùng chung kênh tín hiệu đóng (close channel broadcast) qua errgroup để dừng tức thì các nhánh song song, và dùng WithoutCancel + timeout ngắn cho bước ghi nhận sau thanh toán không có transaction.",
      page: "concepts/fanout-shield-60s.html#sec-fanout" }
  };

  var path = window.location.pathname.replace(/\\/g, "/");
  var isSubPage = path.indexOf("/concepts/") !== -1;
  var prefix = isSubPage ? "../" : "";
  var curFile = decodeURIComponent(path.substring(path.lastIndexOf("/") + 1)) || "index.html";

  function resolveHref(relPage, sourceEl) {
    var base = prefix + relPage;
    if (!isSubPage) {
      var sec = sourceEl && sourceEl.closest ? sourceEl.closest("section, header") : null;
      var secId = sec && sec.id ? sec.id : "overview";
      var parts = base.split("#");
      var back = "?back=" + encodeURIComponent("../" + curFile + "#" + secId);
      return parts[0] + back + (parts[1] ? "#" + parts[1] : "");
    }
    return base;
  }

  var bubble = document.createElement("div");
  bubble.className = "ve-glossary-bubble";
  bubble.setAttribute("role", "tooltip");
  bubble.innerHTML =
    '<div class="ve-gb-cat" id="ve-gb-cat"></div>' +
    '<div class="ve-gb-title" id="ve-gb-title"></div>' +
    '<div class="ve-gb-box"><strong>★ Ví dụ dễ hiểu:</strong> <span id="ve-gb-analogy"></span></div>' +
    '<div class="ve-gb-tech" id="ve-gb-tech"></div>' +
    '<a class="ve-gb-cta" id="ve-gb-cta" href="#">Bấm để mở trang minh họa chi tiết →</a>';
  document.body.appendChild(bubble);

  var hideTimer = null;
  var activeLink = null;

  function positionBubble(target) {
    var rect = target.getBoundingClientRect();
    var bw = Math.min(360, window.innerWidth - 24);
    var left = rect.left + rect.width / 2 - bw / 2;
    if (left < 12) left = 12;
    if (left + bw > window.innerWidth - 12) left = window.innerWidth - bw - 12;
    bubble.style.left = Math.round(left) + "px";
    bubble.style.top = "0px";
    var bh = bubble.offsetHeight || 220;
    var top = rect.bottom + 10;
    if (top + bh > window.innerHeight - 12 && rect.top - bh - 10 > 8) top = rect.top - bh - 10;
    bubble.style.top = Math.round(Math.max(8, top)) + "px";
  }

  function showBubble(link) {
    var entry = GLOSSARY[link.getAttribute("data-term")];
    if (!entry) return;
    clearTimeout(hideTimer);
    activeLink = link;
    var dest = resolveHref(entry.page, link);
    link.setAttribute("href", dest);
    document.getElementById("ve-gb-cat").textContent = entry.cat;
    document.getElementById("ve-gb-title").textContent = entry.title;
    document.getElementById("ve-gb-analogy").textContent = entry.analogy;
    document.getElementById("ve-gb-tech").textContent = entry.tech;
    document.getElementById("ve-gb-cta").setAttribute("href", dest);
    bubble.classList.add("is-open");
    positionBubble(link);
  }

  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      bubble.classList.remove("is-open");
      activeLink = null;
    }, 180);
  }

  var links = document.querySelectorAll("a.ve-term[data-term]");
  for (var i = 0; i < links.length; i++) {
    (function (lnk) {
      var key = lnk.getAttribute("data-term");
      if (GLOSSARY[key]) lnk.setAttribute("href", resolveHref(GLOSSARY[key].page, lnk));
      lnk.addEventListener("mouseenter", function () { showBubble(lnk); });
      lnk.addEventListener("focus", function () { showBubble(lnk); });
      lnk.addEventListener("mouseleave", scheduleHide);
      lnk.addEventListener("blur", scheduleHide);
    })(links[i]);
  }

  bubble.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
  bubble.addEventListener("mouseleave", scheduleHide);
  window.addEventListener("scroll", function () {
    if (activeLink && bubble.classList.contains("is-open")) positionBubble(activeLink);
  }, { passive: true });

  var backBtn = document.getElementById("concept-back-link");
  if (backBtn) {
    var backTarget = new URLSearchParams(window.location.search).get("back");
    if (backTarget && /^\.\.\/[A-Za-z0-9_.\-]+\.html(#[\w\-]*)?$/.test(backTarget)) {
      backBtn.setAttribute("href", backTarget);
    }
  }
})();
