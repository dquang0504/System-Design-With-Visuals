(function () {
  var C1 = "Nền tảng GMP · Trang phụ 1";
  var C2 = "Hàng đợi · Trang phụ 2";
  var C3 = "Stack & chuyển ngữ cảnh · Trang phụ 3";
  var C4 = "Netpoll & Syscall · Trang phụ 4";
  var C5 = "GOMAXPROCS & CFS · Trang phụ 5";
  var C6 = "Leak & Channel · Trang phụ 6";
  var C7 = "Preemption & STW · Trang phụ 7";
  var C8 = "cgo & LockOSThread · Trang phụ 8";
  var C9 = "Worker pool · Trang phụ 9";
  var C10 = "mcache & Mutex · Trang phụ 10";

  var GLOSSARY = {
    "goroutine": { cat: C1, title: "Goroutine (G) — Tờ phiếu order món",
      analogy: "Một tờ phiếu order nhỏ xíu ghi 'làm món gì, đang làm tới bước nào'. Nhẹ đến mức bếp cầm cả trăm nghìn tờ cùng lúc vẫn được.",
      tech: "Đơn vị công việc của Go: có stack riêng (bắt đầu ~2KB), con trỏ lệnh (PC) và trạng thái (runnable, running, waiting...). Tạo bằng từ khóa go.",
      page: "concepts/g-m-p.html#sec-g" },
    "m-thread": { cat: C1, title: "M (Machine) — Đầu bếp thật bằng xương bằng thịt",
      analogy: "Người thật được trả lương, chiếm chỗ đứng và rất tốn công khi phải đổi ca. Muốn nấu thì phải đứng ở một quầy bếp.",
      tech: "M là một luồng của hệ điều hành (OS thread). Chỉ M mới thực sự chạy code trên CPU; nhưng M phải gắn với một P mới được chạy code Go.",
      page: "concepts/g-m-p.html#sec-m" },
    "p-processor": { cat: C1, title: "P (Processor) — Quầy bếp có khay đơn riêng",
      analogy: "Một quầy bếp có bếp lò, bộ dụng cụ và khay đơn riêng của quầy. Đầu bếp (M) phải đứng đúng ở một quầy mới nấu được.",
      tech: "Bộ xử lý logic. Số P = GOMAXPROCS. Mỗi P giữ hàng đợi goroutine cục bộ, bộ nhớ đệm cấp phát (mcache) và ô runnext, nên các lõi ít phải tranh khóa chung.",
      page: "concepts/g-m-p.html#sec-p" },
    "gmp": { cat: C1, title: "Mô hình GMP (G + M + P)",
      analogy: "Phiếu order (G) được đặt vào khay của quầy bếp (P), và một đầu bếp (M) đứng ở quầy đó lần lượt nấu từng phiếu.",
      tech: "Bộ lập lịch của Go ghép N goroutine lên M luồng OS, thông qua P làm 'giấy phép chạy + hàng đợi riêng'.",
      page: "concepts/g-m-p.html#sec-overview" },
    "local-queue": { cat: C2, title: "Local run queue — Khay đơn riêng của quầy",
      analogy: "Mỗi quầy bếp có một khay đơn riêng chứa tối đa 256 phiếu. Lấy đơn từ khay mình thì không cần xin phép ai.",
      tech: "Hàng đợi vòng 256 phần tử của mỗi P. Truy cập gần như không cần khóa. Đầy thì đẩy một nửa sang hàng đợi toàn cục.",
      page: "concepts/run-queues.html#sec-local" },
    "global-queue": { cat: C2, title: "Global run queue — Bảng đơn chung ở cửa sổ",
      analogy: "Bảng đơn chung cho cả nhà hàng. Ai lấy đơn từ đây phải xếp hàng xin chìa khóa nên chậm hơn; bếp chỉ ghé qua thỉnh thoảng.",
      tech: "Hàng đợi dùng chung cho mọi P, được bảo vệ bằng một mutex. Scheduler cứ khoảng 61 lần lập lịch lại kiểm tra nó một lần để tránh đói.",
      page: "concepts/run-queues.html#sec-global" },
    "runnext": { cat: C2, title: "runnext — Ô đơn nóng cạnh tay đầu bếp",
      analogy: "Phiếu vừa được tạo hoặc vừa được gọi dậy sẽ đặt ngay cạnh tay đầu bếp để làm liền, khỏi xếp cuối khay.",
      tech: "Một ô riêng trên mỗi P. Goroutine vừa được đánh thức (ví dụ qua channel) vào đây, chạy kế tiếp và dùng chung time slice, giúp tận dụng cache CPU.",
      page: "concepts/run-queues.html#sec-runnext" },
    "work-stealing": { cat: C2, title: "Work stealing — Quầy rảnh sang quầy bên 'xin' đơn",
      analogy: "Quầy hết đơn không ngồi chơi mà sang quầy bên cạnh lấy một nửa số đơn trong khay của họ.",
      tech: "Khi local queue và global queue đều rỗng, P chọn ngẫu nhiên P khác và 'trộm' một nửa hàng đợi của nó để cân bằng tải.",
      page: "concepts/run-queues.html#sec-steal" },
    "stack-growth": { cat: C3, title: "Stack growth — Bàn bếp co giãn theo món",
      analogy: "Phiếu order bắt đầu với một bàn nhỏ 2KB; món phức tạp thì chuyển sang bàn to hơn, xong việc thì thu nhỏ lại.",
      tech: "Stack goroutine khởi đầu ~2KB và tự nhân đôi khi thiếu (copy sang vùng lớn hơn). Thread OS thường dành sẵn 1–8MB bộ nhớ ảo cố định.",
      page: "concepts/stack-context-switch.html#sec-stack" },
    "context-switch": { cat: C3, title: "Context switch — Chi phí đổi người làm",
      analogy: "Đổi phiếu trong cùng một đầu bếp chỉ mất 1 giây ghi chú. Đổi sang đầu bếp khác thì phải qua quản lý, dọn bàn, nhờ kernel can thiệp.",
      tech: "Chuyển goroutine là chuyển trong user-space, chỉ lưu vài thanh ghi (~100–200ns). Chuyển thread OS đi qua kernel, tốn ~1–5µs và làm nguội cache/TLB.",
      page: "concepts/stack-context-switch.html#sec-ctxswitch" },
    "m-n": { cat: C3, title: "M:N scheduling — N phiếu chạy trên M đầu bếp",
      analogy: "Hàng chục nghìn phiếu order được chia cho vài chục đầu bếp, thay vì mỗi phiếu thuê hẳn một đầu bếp riêng (1:1).",
      tech: "Go ghép N goroutine lên M thread OS. Khác 1:1 (mỗi tác vụ một thread) ở chỗ rất rẻ để tạo và đổi, nên hợp với hàng trăm nghìn kết nối đồng thời.",
      page: "concepts/stack-context-switch.html#sec-mn" },
    "netpoll": { cat: C4, title: "Netpoll — Bảng 'đơn đang chờ hàng về'",
      analogy: "Phiếu chờ nguyên liệu ship tới thì dán lên bảng chờ, đầu bếp làm phiếu khác. Hàng về, nhân viên bấm chuông, phiếu quay lại khay.",
      tech: "Socket ở chế độ non-blocking. Khi chưa có dữ liệu, goroutine bị park, runtime nhờ epoll (Linux) báo khi sẵn sàng; không có thread nào bị chặn.",
      page: "concepts/netpoll-syscall.html#sec-netpoll" },
    "syscall-block": { cat: C4, title: "Blocking syscall — Đầu bếp bị gọi đi khuân hàng kho lạnh",
      analogy: "Đầu bếp phải ra kho lạnh và không thể làm gì khác tới khi xong. Quầy của anh ấy bị bỏ trống.",
      tech: "Lời gọi hệ thống chặn thread trong kernel (ví dụ đọc file, một số cgo). Thread bị kẹt nhưng runtime có thể giành P ra cho thread khác.",
      page: "concepts/netpoll-syscall.html#sec-syscall" },
    "handoffp": { cat: C4, title: "handoffp — Giao quầy cho đầu bếp dự bị",
      analogy: "Thấy quầy bị bỏ trống, quản lý gọi đầu bếp dự bị tới đứng quầy đó, cùng khay đơn, để việc không bị kẹt.",
      tech: "Hàm runtime tách P khỏi M đang kẹt trong syscall rồi giao cho một M khác (đánh thức hoặc tạo mới) để tiếp tục chạy các goroutine còn lại.",
      page: "concepts/netpoll-syscall.html#sec-handoff" },
    "sysmon": { cat: C4, title: "sysmon — Quản lý đi tuần không cần quầy",
      analogy: "Một quản lý đi tuần liên tục, không đứng quầy nào: thấy quầy nào bị bỏ trống quá lâu hoặc đầu bếp nấu quá lâu thì can thiệp.",
      tech: "Thread nền của runtime chạy không cần P, tỉnh dậy mỗi 20µs–10ms: thu hồi P khỏi syscall dài, gửi tín hiệu ngắt goroutine chạy quá 10ms, gom netpoll.",
      page: "concepts/netpoll-syscall.html#sec-sysmon" },
    "cgo": { cat: C8, title: "cgo — Gọi thợ nước ngoài (thư viện C)",
      analogy: "Bếp Go gọi thợ nước ngoài nói ngôn ngữ khác. Mỗi lần gọi phải qua phiên dịch, và trong lúc đó đầu bếp không làm gì khác được.",
      tech: "Cho phép Go gọi code C. Mỗi lệnh gọi chuyển sang stack hệ thống, tốn vài chục ns, M bị giữ trong C, và runtime không ngắt được code C đang chạy.",
      page: "concepts/cgo-lockosthread.html#sec-cgo" },
    "lockosthread": { cat: C8, title: "LockOSThread — Khóa chặt một đầu bếp riêng",
      analogy: "Ép một phiếu order chỉ được dùng đúng một đầu bếp suốt đời, vì đầu bếp đó đang mang găng tay đặc biệt hoặc đứng trong căn phòng riêng.",
      tech: "runtime.LockOSThread ghim goroutine vào thread hiện tại, và thread đó chỉ chạy goroutine này. Cần khi trạng thái nằm ở từng thread (network namespace, vài thư viện C).",
      page: "concepts/cgo-lockosthread.html#sec-lockthread" },
    "netns": { cat: C8, title: "Network namespace — Căn phòng mạng riêng của một thread",
      analogy: "Mỗi căn phòng có hệ thống dây điện riêng. Đầu bếp bước vào phòng nào thì mọi ổ cắm chỉ nối với dây của phòng đó.",
      tech: "Cơ chế Linux cô lập mạng. Lệnh setns đổi namespace chỉ cho thread đang gọi, vì vậy phải LockOSThread để goroutine không bị chuyển sang thread khác.",
      page: "concepts/cgo-lockosthread.html#sec-netns" },
    "gomaxprocs": { cat: C5, title: "GOMAXPROCS — Số quầy bếp mở cùng lúc",
      analogy: "Số quầy bếp được bật. Mở 64 quầy thì tối đa 64 đầu bếp nấu song song.",
      tech: "Số P tối đa, tức số goroutine chạy code Go song song. Trước Go 1.25 mặc định bằng số lõi của máy, không quan tâm giới hạn CPU của container.",
      page: "concepts/gomaxprocs-cfs.html#sec-gomaxprocs" },
    "cfs-throttle": { cat: C5, title: "CFS throttling — Cầu dao tự ngắt khi hết điện được cấp",
      analogy: "Nhà hàng được cấp 200 phút·bếp mỗi 100 phút thực. Bật 64 bếp thì hết điện sau 3 phút, cầu dao ngắt 97 phút còn lại.",
      tech: "Cơ chế giới hạn CPU của Linux cgroup: mỗi chu kỳ 100ms chỉ được dùng quota ms CPU. Hết quota là mọi thread của container bị tạm dừng tới chu kỳ sau.",
      page: "concepts/gomaxprocs-cfs.html#sec-cfs" },
    "automaxprocs": { cat: C5, title: "automaxprocs — Dặn bếp chỉ mở đúng số quầy được cấp điện",
      analogy: "Tờ giấy dặn: 'Điện chỉ đủ 2 quầy, chỉ bật 2 quầy thôi'.",
      tech: "Thư viện go.uber.org/automaxprocs đặt GOMAXPROCS theo quota cgroup. Từ Go 1.25 runtime làm việc này mặc định.",
      page: "concepts/gomaxprocs-cfs.html#sec-automaxprocs" },
    "unbuffered-chan": { cat: C6, title: "Unbuffered channel — Trao tay trực tiếp",
      analogy: "Người đưa món và người nhận phải gặp nhau cùng lúc. Người đưa đến mà chưa có ai nhận thì phải đứng chờ tại chỗ.",
      tech: "Channel không có bộ đệm: lệnh gửi chặn tới khi có goroutine nhận (và ngược lại). Không ai nhận nghĩa là người gửi bị chặn mãi.",
      page: "concepts/channel-leak.html#sec-chan" },
    "goroutine-leak": { cat: C6, title: "Goroutine leak — Đầu bếp đứng chờ mãi không ai nhận món",
      analogy: "Khách đã bỏ về nhưng phiếu và món vẫn nằm đó. Càng nhiều khách bỏ về, bàn càng đầy cho tới khi hết chỗ.",
      tech: "Goroutine bị chặn vĩnh viễn nên không bao giờ kết thúc. Stack và mọi dữ liệu nó tham chiếu không được GC thu hồi, bộ nhớ tăng dần.",
      page: "concepts/channel-leak.html#sec-leak" },
    "ctx": { cat: C6, title: "context.Context — Chuông báo 'khách đã bỏ về, dừng việc'",
      analogy: "Một chiếc chuông chung gắn vào mọi phiếu: nó rung (hết giờ hoặc bị hủy) thì ai cầm phiếu đều phải dừng.",
      tech: "Mang tín hiệu hủy, hạn chót và giá trị theo request. Goroutine con phải chủ động lắng nghe ctx.Done() thì mới dừng được.",
      page: "concepts/channel-leak.html#sec-ctx" },
    "oom": { cat: C6, title: "OOMKilled — Kho đầy, bị đuổi khỏi nhà hàng",
      analogy: "Kho chỉ chứa được 1GB. Rác chất tới 1GB, bảo vệ dọn sạch cả quầy.",
      tech: "Kernel/Kubernetes giết process vượt giới hạn bộ nhớ (exit code 137). Pod được khởi động lại, rồi có thể lại leak và lại bị giết.",
      page: "concepts/channel-leak.html#sec-oom" },
    "goleak": { cat: C6, title: "goleak — Máy dò đầu bếp còn sót sau khi đóng cửa",
      analogy: "Cuối ca test, kiểm đếm xem có đầu bếp nào còn đứng lại không. Còn là test báo đỏ.",
      tech: "Thư viện go.uber.org/goleak: VerifyNone(t) hoặc VerifyTestMain(m) làm test fail nếu còn goroutine chưa kết thúc.",
      page: "concepts/channel-leak.html#sec-goleak" },
    "pprof": { cat: C6, title: "pprof — Chụp X-quang bếp đang chạy",
      analogy: "Chụp ảnh toàn bộ phiếu, ai đang đứng chờ ở đâu, rồi so ảnh hôm qua với hôm nay.",
      tech: "Công cụ profiling của Go. /debug/pprof/goroutine?debug=2 liệt kê stack của mọi goroutine; so hai bản chụp bằng go tool pprof -base để thấy chỗ tăng.",
      page: "concepts/channel-leak.html#sec-pprof" },
    "preemption": { cat: C7, title: "Preemption — Ép đổi món khi nấu quá lâu",
      analogy: "Đồng hồ cát 10ms: nấu một món quá lâu thì phải nhường quầy cho phiếu khác.",
      tech: "Cơ chế lấy lại CPU từ goroutine chạy quá lâu. Trước Go 1.14 chỉ lịch sự (cooperative) tại lệnh gọi hàm; từ 1.14 có thể ngắt bất đồng bộ bằng tín hiệu.",
      page: "concepts/preemption-stw.html#sec-preempt" },
    "sigurg": { cat: C7, title: "SIGURG — Chuông báo khẩn của quản lý",
      analogy: "Quản lý bấm chuông thẳng vào tai đầu bếp đang cắm đầu nấu và bắt đổi món ngay.",
      tech: "Tín hiệu Unix dùng cho async preemption. sysmon gửi tới thread của goroutine chạy >10ms; handler chèn lời gọi vào scheduler tại một điểm an toàn.",
      page: "concepts/preemption-stw.html#sec-sigurg" },
    "stw": { cat: C7, title: "STW (Stop-The-World) — Cả bếp dừng tay để kiểm kho",
      analogy: "Quản lý hô 'tất cả dừng tay' để kiểm kho. Một người không chịu dừng thì cả bếp đứng chờ.",
      tech: "Giai đoạn GC cần mọi goroutine dừng ở điểm an toàn. Một goroutine không thể bị ngắt sẽ kéo dài STW và làm tăng độ trễ toàn dịch vụ.",
      page: "concepts/preemption-stw.html#sec-stw" },
    "worker-pool": { cat: C9, title: "Worker pool — Cố định N đầu bếp nhận đơn từ băng chuyền",
      analogy: "Chỉ thuê 8 đầu bếp; đơn dư thì xếp hàng trên băng chuyền thay vì thuê thêm người.",
      tech: "N goroutine cố định đọc việc từ một channel. Giới hạn bộ nhớ và tài nguyên, đồng thời tạo backpressure ngược về bên gửi.",
      page: "concepts/worker-pool-backpressure.html#sec-pool" },
    "semaphore": { cat: C9, title: "Semaphore — Số thẻ vào bếp có hạn",
      analogy: "Chỉ phát 8 thẻ vào bếp: ai lấy được thẻ mới được nấu, trả thẻ khi xong.",
      tech: "Giới hạn số tác vụ đồng thời (buffered channel hoặc golang.org/x/sync/semaphore) trong khi vẫn dùng mô hình goroutine cho mỗi tác vụ.",
      page: "concepts/worker-pool-backpressure.html#sec-semaphore" },
    "backpressure": { cat: C9, title: "Backpressure — Bếp quá tải thì báo ngược cho quầy nhận đơn",
      analogy: "Bếp đầy thì quầy nhận đơn nói với khách 'chờ chút', thay vì cứ nhận đơn rồi chất đống.",
      tech: "Cơ chế làm bên sản xuất chậm lại hoặc bị chặn khi bên tiêu thụ không kịp, giúp bộ nhớ không tăng vô hạn.",
      page: "concepts/worker-pool-backpressure.html#sec-backpressure" },
    "mcache": { cat: C10, title: "mcache (Memory Cache) — Ngăn kéo phát RAM 0 khóa trên Quầy P",
      analogy: "Hộp tiền lẻ để sẵn dưới ngăn kéo từng Quầy bếp P: đầu bếp thò tay rút ô nhớ trong ~3ns không cần chìa khóa. Hoàn toàn KHÔNG PHẢI server Memcached ngoài mạng!",
      tech: "Bộ nhớ đệm cấp phát Heap cục bộ trên mỗi P (chứa các mspan cắt sẵn từ 8B đến 32KB). Cấp biến nhỏ lock-free (0 Mutex); hết vỉ mới xuống mcentral/mheap.",
      page: "concepts/mcache-mutex.html#sec-mcache" },
    "sched-mutex": { cat: C10, title: "Mutex trong GMP — Chỉ khóa Bảng chung, KHÔNG khóa từng Goroutine!",
      analogy: "Từng tờ phiếu Goroutine và khay riêng trên Quầy P KHÔNG HỀ có ổ khóa nào! Ổ khóa chỉ treo ở Bảng đơn chung giữa sảnh và Két sắt RAM tổng.",
      tech: "Goroutine và Local Queue/mcache của P hoạt động không Mutex. Runtime chỉ dùng Mutex ở tài nguyên chia sẻ toàn cục (Global Run Queue sched.lock, mcentral, mheap).",
      page: "concepts/mcache-mutex.html#sec-mutex-myth" }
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
