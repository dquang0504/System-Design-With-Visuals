(function () {
  var C1 = "Ruột hchan & Mutex · Trang phụ 1";
  var C2 = "Máy dò Race · Trang phụ 2";
  var C3 = "Cache Line & Atomic · Trang phụ 3";
  var C4 = "Select & 9 ô Channel · Trang phụ 4";
  var C5 = "Errgroup & Bug AI · Trang phụ 5";
  var C6 = "sync.Map & Sharding · Trang phụ 6";
  var C7 = "Nổ Map 60 giây · Trang phụ 7";

  var GLOSSARY = {
    "hchan": { cat: C1, title: "hchan — Cấu trúc ruột thật của một Channel",
      analogy: "Chiếc bàn băng chuyền trao món gồm: 1 băng chuyền tròn (buf), 2 hàng ghế ngồi chờ (sendq/recvq) và 1 ổ khóa nhỏ bảo vệ bàn.",
      tech: "Struct nội bộ trong runtime/chan.go cấp phát trên Heap khi gọi make(chan T). Biến chan bạn cầm thực chất là con trỏ *hchan.",
      page: "concepts/hchan-sudog-mutex.html#sec-hchan" },
    "sudog": { cat: C1, title: "sudog — Tấm phiếu ngồi ghế chờ sendq / recvq",
      analogy: "Khi băng chuyền đầy (hoặc chưa có ai nhận), đầu bếp lấy 1 tấm phiếu chờ sudog ghi tên mình và địa chỉ đĩa thức ăn rồi ngồi vào dãy ghế sendq ngủ.",
      tech: "Đại diện cho một goroutine đang nằm trong danh sách chờ liên kết đôi sendq hoặc recvq của hchan, giữ con trỏ tới G và ô nhớ dữ liệu elem.",
      page: "concepts/hchan-sudog-mutex.html#sec-sudog" },
    "direct-copy": { cat: C1, title: "Direct Stack Copy (sendDirect) — Đút món thẳng sang bàn người chờ",
      analogy: "Thấy người phục vụ đã ngồi chờ sẵn ở ghế recvq, đầu bếp không đặt đĩa lên băng chuyền nữa mà đặt thẳng sang mặt bàn của người phục vụ!",
      tech: "Tối ưu đặc biệt của Go: goroutine gửi dùng memmove chép thẳng dữ liệu vào stack của goroutine đang chờ nhận, tiết kiệm 1 lần copy qua bộ đệm.",
      page: "concepts/hchan-sudog-mutex.html#sec-direct" },
    "mutex-starvation": { cat: C1, title: "Mutex Normal vs Starvation Mode (Ngưỡng 1 ms)",
      analogy: "Bình thường ưu tiên người đang đứng sẵn ở cửa (Normal) cho nhanh; nhưng nếu người đầu hàng chờ bị cướp lượt quá 1 ms, khóa bật chế độ Cứu Đói trao tận tay người đầu hàng!",
      tech: "sync.Mutex có 2 chế độ: Normal cho phép goroutine đang chạy trên CPU đua thắng người vừa thức dậy; quá 1ms chờ sẽ sang Starvation trao thẳng khóa theo FIFO.",
      page: "concepts/hchan-sudog-mutex.html#sec-mutex" },
    "race-detector": { cat: C2, title: "Race Detector (-race / ThreadSanitizer)",
      analogy: "Gắn camera ghi lại 'ai chạm vào tờ giấy nào, lúc mấy giờ' trong lúc bếp đang chạy thật để bắt quả tang 2 người cùng sửa 1 tờ giấy không xin phép.",
      tech: "Dựa trên động cơ ThreadSanitizer (C++): chèn lệnh theo dõi mọi thao tác đọc/ghi bộ nhớ kèm Vector Clocks (tốn 2–10× CPU, 5–10× RAM). Chỉ bắt lỗi trên đường code thực sự chạy qua!",
      page: "concepts/race-detector-tsan.html#sec-tsan" },
    "happens-before": { cat: C2, title: "Happens-Before — Giao ước Trước-Sau rõ ràng",
      analogy: "Người A viết xong bỏ bút xuống, bấm chuông báo rồi Người B mới bước vào đọc — có thứ tự trước sau rành mạch nên không bao giờ đụng tay nhau.",
      tech: "Quan hệ thứ tự bộ nhớ do channel, Mutex, atomic hoặc WaitGroup thiết lập. Thiếu quan hệ này khi ≥2 goroutine cùng chạm 1 biến (có ≥1 ghi) là Data Race.",
      page: "concepts/race-detector-tsan.html#sec-hb" },
    "rwmutex": { cat: C3, title: "sync.RWMutex — Ổ khóa Đọc chung / Ghi riêng",
      analogy: "Cho phép nhiều người cùng vào đọc bảng nội quy một lúc, nhưng mỗi người bước vào đều phải bấm máy đếm số người ở cửa (+1 lúc vào, -1 lúc ra).",
      tech: "Dùng tốt ở số nhân ít, nhưng ở 64 nhân với 500k RPS, lệnh atomic.AddInt32(&readerCount) làm 64 lõi CPU tranh giành cùng 1 dòng Cache Line gây nghẽn nặng!",
      page: "concepts/rwmutex-cacheline-atomic.html#sec-rw" },
    "cache-line": { cat: C3, title: "Cache-Line Bouncing (False Contention 64 byte)",
      analogy: "64 đầu bếp ở 64 phòng không ai sửa nội quy, nhưng tất cả phải ký tên vào CÙNG 1 cuốn sổ điểm danh duy nhất — cuốn sổ bị giật qua giật lại giữa 64 phòng làm cả bếp tê liệt!",
      tech: "CPU đồng bộ bộ nhớ đệm theo từng khối 64 byte (giao thức MESI). Nhiều lõi cùng ghi atomic vào 1 biến đếm readerCount làm vô hiệu hóa L1/L2 cache liên tục.",
      page: "concepts/rwmutex-cacheline-atomic.html#sec-bounce" },
    "atomic-pointer": { cat: C3, title: "atomic.Pointer[T] (Copy-on-Write) — Đọc không chạm sổ đếm",
      analogy: "Treo tấm bảng nội quy cố định lên tường cho 64 đầu bếp chỉ nhìn bằng mắt (0 ai ký sổ!). Khi đổi luật mới, quản lý in sẵn bảng mới hoàn chỉnh rồi tráo bảng trong 1 tích tắc!",
      tech: "Ra mắt từ Go 1.19: người đọc chỉ gọi ptr.Load() (chỉ đọc thuần túy, nằm yên ở L1 Cache của cả 64 nhân); người ghi tạo bản sao mới rồi ptr.Store() nguyên tử.",
      page: "concepts/rwmutex-cacheline-atomic.html#sec-atomicptr" },
    "select-stmt": { cat: C4, title: "Lệnh select — Bốc thăm công bằng giữa nhiều Channel",
      analogy: "Khi cả 3 cửa giao hàng đều có món cùng lúc, đầu bếp tung xúc xắc chọn ngẫu nhiên 1 cửa để không cửa nào bị thiên vị hay bỏ đói.",
      tech: "Runtime trộn ngẫu nhiên thứ tự kiểm tra các case (fastrand) và khóa các channel theo đúng thứ tự địa chỉ bộ nhớ tăng dần để chống deadlock.",
      page: "concepts/select-nil-channel-table.html#sec-select" },
    "nil-channel": { cat: C4, title: "Nil Channel Trick — Gán ch = nil để tắt nhánh select đã đóng",
      analogy: "Cửa giao hàng số 1 đã đóng cửa nghỉ bán: nếu không tháo biển hiệu (gán nil), đầu bếp cứ quay sang mở cửa số 1 thấy trống không hàng triệu lần/giây đốt cháy 100% sức lực!",
      tech: "Đọc channel đã đóng trả về (zero, false) NGAY LẬP TỨC không chặn; còn đọc/ghi nil channel sẽ chặn vĩnh viễn nên select tự động bỏ qua nhánh nil!",
      page: "concepts/select-nil-channel-table.html#sec-niltrick" },
    "chan-table": { cat: C4, title: "Bảng 9 ô trạng thái Channel (nil / open / closed)",
      analogy: "Bảng cửu chương sống còn của Go: nhớ chính xác khi nào Đứng chờ mãi (Block), khi nào Nổ chương trình (Panic) và khi nào Trả về số 0.",
      tech: "Gửi vào closed hoặc đóng nil/closed đều gây PANIC; gửi/nhận trên nil đều BLOCK mãi mãi; nhận từ closed luôn trả ngay giá trị 0 kèm ok=false.",
      page: "concepts/select-nil-channel-table.html#sec-table" },
    "errgroup-ctx": { cat: C5, title: "Cái bẫy errgroup.WithContext tự hủy sau g.Wait()",
      analogy: "Tờ giấy thông hành nhóm gCtx chỉ có hiệu lực trong lúc 8 người đang đi làm nhiệm vụ nhóm; vừa điểm danh xong (g.Wait() trả về) là trưởng nhóm xé bỏ tờ gCtx ngay!",
      tech: "Hàm g.Wait() của errgroup LUÔN gọi cancel() lên context con gCtx trước khi return (dù thành công 100%). Cầm gCtx đi gọi DB tiếp sau Wait() sẽ lỗi context canceled!",
      page: "concepts/errgroup-waitgroup-traps.html#sec-errgroup" },
    "value-mutex": { cat: C5, title: "Lỗi Copy Mutex theo giá trị (Value-Receiver Mutex)",
      analogy: "Thay vì cùng xếp hàng trước 1 ổ khóa thật ở cửa kho, mỗi người lại tự photo ra 1 bức ảnh ổ khóa cầm riêng trên tay rồi tự mở — trộm vào kho thoải mái!",
      tech: "Viết method (s Store) Get() (không có dấu sao con trỏ *Store) làm Go chép toàn bộ struct gồm cả sync.Mutex sang bản sao mới, vô hiệu hóa hoàn toàn khóa!",
      page: "concepts/errgroup-waitgroup-traps.html#sec-copylock" },
    "wg-trap": { cat: C5, title: "Lỗi đặt wg.Add(1) bên trong goroutine con",
      analogy: "Trưởng nhóm hô 'Kiểm đếm xong chưa, về thôi!' (wg.Wait) trước cả khi nhân viên kịp bước vào phòng bấm máy điểm danh (wg.Add)!",
      tech: "Gọi wg.Add(1) bên trong go func() gây đua tốc độ với wg.Wait() ở hàm cha (Wait thấy bộ đếm vẫn = 0 nên thoát sớm hoặc panic tái sử dụng WaitGroup).",
      page: "concepts/errgroup-waitgroup-traps.html#sec-wg" },
    "sync-map": { cat: C6, title: "sync.Map — Bản đồ hai ngăn Read (không khóa) & Dirty (có khóa)",
      analogy: "Có một tủ kính trưng bày bên ngoài (Read) ai nhìn cũng được không cần khóa, và một kho nháp bên trong (Dirty) có khóa. Thêm món mới liên tục bắt phải chép lại nguyên cả tủ!",
      tech: "Tối ưu riêng cho 2 trường hợp: key ghi 1 lần đọc mãi mãi, hoặc các nhân ghi vào tập key rời nhau. Rất chậm khi thêm key mới liên tục vì phải copy O(N) giữa read và dirty.",
      page: "concepts/syncmap-sharded-cache.html#sec-syncmap" },
    "sharded-map": { cat: C6, title: "Sharded Map (64 ngăn khóa độc lập)",
      analogy: "Thay vì 64 người tranh 1 cuốn sổ to duy nhất, chia từ điển thành 64 cuốn mỏng từ A→Z (mỗi cuốn 1 ổ khóa nhỏ riêng) — giảm va chạm khóa đi 64 lần!",
      tech: "Băm key (hash(k) % 64) vào 64 shard, mỗi shard là struct { sync.RWMutex; m map[K]V } có kiểu tĩnh rõ ràng — cân bằng hoàn hảo khi vừa đọc nhiều vừa ghi nhiều.",
      page: "concepts/syncmap-sharded-cache.html#sec-sharded" },
    "map-crash": { cat: C7, title: "Vụ nổ fatal error: concurrent map read and map write",
      analogy: "Một người đang tháo tung kệ sách cũ để dời sang kệ mới gấp đôi kích thước, đúng lúc người kia thò tay rút sách ở ngăn đang dời dở — Go chủ động giật sập cầu dao cả quán để chống hỏng dữ liệu ngầm!",
      tech: "Map của Go phát hiện cờ ghi đồng thời hoặc dời bucket (evacuation/rehash) đang dở dang và gọi runtime.throw (fatal, KHÔNG thể bắt bằng recover()!).",
      page: "concepts/map-crash-60s.html#sec-crash" }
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
    '<div class="ve-gb-box"><strong>★ Ví dụ nhà hàng:</strong> <span id="ve-gb-analogy"></span></div>' +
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
