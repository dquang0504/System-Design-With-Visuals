(function () {
  var GLOSSARY = {
    "dns": {
      cat: "Nền tảng cốt lõi · Trang phụ 1",
      title: "DNS (Hệ thống phân giải tên miền)",
      analogy: "Giống cuốn Danh bạ Tổng đài: bạn chỉ nhớ tên quán 'trasuangon.vn', DNS dịch cái tên đó ra số nhà thật '198.51.100.10' để shipper chạy tới.",
      tech: "Máy tính trên Internet chỉ tìm được nhau bằng con số IP. DNS là hệ thống máy chủ toàn cầu giúp dịch tên miền con người dễ đọc sang địa chỉ IP.",
      page: "concepts/dns-ip-ttl.html"
    },
    "ip": {
      cat: "Nền tảng cốt lõi · Trang phụ 1",
      title: "Địa chỉ IP (Internet Protocol Address)",
      analogy: "Chính là 'Số nhà + Tên đường' chính xác trên bản đồ Internet (ví dụ: 198.51.100.10 = Số 10 Nguyễn Huệ, Quận 1).",
      tech: "Mỗi máy chủ hoặc thiết bị kết nối mạng đều có một mã số định danh (như 198.51.100.10 ở IPv4) để các gói tin biết đích đến.",
      page: "concepts/dns-ip-ttl.html#sec-ip"
    },
    "ttl": {
      cat: "Nền tảng cốt lõi · Trang phụ 1",
      title: "TTL (Time To Live — Hạn sử dụng giấy nhớ)",
      analogy: "Giống dòng chữ 'Chỉ dùng tờ giấy nháp này trong 60 giây thôi nhé, quá 60 giây phải gọi tổng đài hỏi lại xem quán có dời địa chỉ không!'.",
      tech: "Con số tính bằng giây đính kèm mỗi kết quả DNS, quy định thiết bị và nhà mạng được phép lưu tạm (cache) địa chỉ IP đó bao lâu trước khi phải hỏi lại.",
      page: "concepts/dns-ip-ttl.html#sec-ttl"
    },
    "stub": {
      cat: "Trạm kiểm soát · Trang phụ 2",
      title: "Stub Resolver (Sổ tay dán trên tủ lạnh nhà bạn)",
      analogy: "Trợ lý nhỏ xíu nằm sẵn trong Windows/Mac/iPhone của bạn. Khi app hỏi địa chỉ quán, nó ngó tờ giấy dán trên tủ lạnh trước; không có mới gọi lên nhà mạng.",
      tech: "Thành phần của hệ điều hành nhận lệnh tra cứu tên miền từ trình duyệt/ứng dụng, giữ bộ nhớ đệm cục bộ ngắn hạn rồi chuyển tiếp câu hỏi lên Recursive DNS.",
      page: "concepts/isp-stub-firewall.html#sec-stub"
    },
    "isp": {
      cat: "Trạm kiểm soát · Trang phụ 2",
      title: "ISP (Nhà cung cấp mạng — Viettel, VNPT, FPT...)",
      analogy: "Công ty lắp đường dây Wi-Fi cho nhà bạn, kiêm luôn tổng đài 1080 mặc định đứng ra đi hỏi địa chỉ các trang web giúp bạn.",
      tech: "Đơn vị cung cấp kết nối Internet. Hầu hết người dùng mặc định dùng máy chủ DNS của ISP; nhiều ISP tự ý giữ cache lâu hơn TTL gốc để tiết kiệm băng thông.",
      page: "concepts/isp-stub-firewall.html#sec-isp"
    },
    "recursive": {
      cat: "Trạm kiểm soát · Trang phụ 2",
      title: "Recursive DNS (Tổng đài viên chạy đi hỏi giúp từ A→Z)",
      analogy: "Bạn chỉ cần hỏi 1 câu, người tổng đài viên này tự chạy đi hỏi từ cấp Trung ương xuống Quận, Phường tới khi lấy được số nhà mang về cho bạn mới thôi.",
      tech: "Máy chủ DNS trung gian (như DNS của Viettel, Cloudflare 1.1.1.1, Google 8.8.8.8) thay mặt thiết bị người dùng đi truy vấn nhiều tầng DNS và lưu cache kết quả.",
      page: "concepts/isp-stub-firewall.html#sec-isp"
    },
    "firewall": {
      cat: "Trạm kiểm soát · Trang phụ 2",
      title: "Firewall / Egress SOC (Bác bảo vệ cổng công ty)",
      analogy: "Bác bảo vệ đứng ở cổng văn phòng, kiểm tra mọi bưu kiện gửi ra ngoài (Egress) để chặn nhân viên vô tình gửi tài liệu mật cho ổ lừa đảo.",
      tech: "Hệ thống tường lửa và giám sát an ninh mạng doanh nghiệp, thường đọc các câu hỏi DNS đi ra ngoài để phát hiện và cắt đứt kết nối của phần mềm độc hại (Malware).",
      page: "concepts/isp-stub-firewall.html#sec-fw"
    },
    "bgp": {
      cat: "Định tuyến tầng mạng · Trang phụ 3",
      title: "BGP (Border Gateway Protocol — Bản đồ giao thông liên thành phố)",
      analogy: "Hệ thống biển báo & cảnh sát giao thông đứng ở các ngã tư cao tốc lớn trên Internet: đường nào tắc hay sập cầu, cảnh sát vẫy tay bẻ làn xe sang đường khác ngay.",
      tech: "Giao thức định tuyến cốt lõi kết nối các nhà mạng lớn trên toàn cầu, quyết định gói tin đi theo tuyến cáp quang nào là ngắn nhất và còn hoạt động.",
      page: "concepts/bgp-anycast.html#sec-bgp"
    },
    "anycast": {
      cat: "Định tuyến tầng mạng · Trang phụ 3",
      title: "BGP Anycast (1 số nhà chung cho 300 chi nhánh)",
      analogy: "Thay vì mỗi chi nhánh 1 số riêng, cả 300 cửa hàng toàn cầu đeo chung 1 biển số '104.16.0.1'. Bạn ở gần chi nhánh nào, cảnh sát BGP tự lái xe bạn vào chi nhánh đó!",
      tech: "Kỹ thuật nhiều máy chủ ở các quốc gia khác nhau cùng quảng bá một địa chỉ IP duy nhất qua BGP. Khi 1 trạm sập, mạng tự động đẩy gói tin sang trạm gần kế tiếp trong <2 giây.",
      page: "concepts/bgp-anycast.html#sec-anycast"
    },
    "edge-pop": {
      cat: "Định tuyến tầng mạng · Trang phụ 3",
      title: "Edge PoP / CDN (Trạm giao hàng đặt sát vách nhà bạn)",
      analogy: "Thay vì bắt bạn chạy sang tận Mỹ lấy ly trà sữa, hãng mở sẵn quầy chi nhánh ngay tại TP.HCM và Hà Nội để phục vụ tức thì.",
      tech: "Point of Presence — cụm máy chủ biên của Cloudflare/AWS đặt tại hàng trăm thành phố lớn để đón kết nối người dùng ở khoảng cách gần nhất.",
      page: "concepts/bgp-anycast.html#sec-anycast"
    },
    "auth-ns": {
      cat: "Sổ hộ khẩu tên miền · Trang phụ 4",
      title: "Authoritative DNS (Sổ hộ khẩu gốc của chủ quán)",
      analogy: "Cuốn sổ gốc có đóng mộc đỏ do chính chủ thương hiệu trasuangon.vn nắm giữ. Mọi tổng đài viên cuối cùng đều phải hỏi cuốn sổ này mới có số nhà chuẩn.",
      tech: "Máy chủ DNS có thẩm quyền gốc chứa dữ liệu bản ghi chính thức (A, CNAME, MX...) do chủ sở hữu tên miền cấu hình (ví dụ trên Route53 hoặc Cloudflare).",
      page: "concepts/zone-apex-records.html#sec-auth"
    },
    "zone-apex": {
      cat: "Sổ hộ khẩu tên miền · Trang phụ 4",
      title: "Zone Apex / Root Domain (Tên miền gốc không có tiền tố)",
      analogy: "Chính là cái tên thương hiệu trần trụi 'trasuangon.vn' (viết tắt là ký hiệu @), phân biệt với các quầy nhánh con như 'www.trasuangon.vn' hay 'order.trasuangon.vn'.",
      tech: "Đỉnh cao nhất của một vùng tên miền (ví dụ example.com). Theo chuẩn mạng, đỉnh này bắt buộc phải giữ giấy khai sinh vùng (SOA, NS) nên không thể đặt CNAME thông thường.",
      page: "concepts/zone-apex-records.html#sec-apex"
    },
    "cname": {
      cat: "Sổ hộ khẩu tên miền · Trang phụ 4",
      title: "Bản ghi CNAME (Dấu bằng tuyệt đối: Tên A = Tên B)",
      analogy: "Tuyên bố 'Tên A chỉ là biệt danh, mọi giấy tờ của A chính là của B'. Hễ tổng đài nhà mạng lưu câu này vào Cache, lần sau ai hỏi hòm thư Email nó cũng đá sang B và bỏ qua các dòng khác của A!",
      tech: "Canonical Name — trỏ tên miền này sang tên miền khác. Luật RFC 1034 cấm viết thêm MX/SOA/NS chung với CNAME vì bộ nhớ Cache trung gian hễ thấy CNAME là bẻ lái toàn bộ truy vấn sang tên đích, làm 'mù' các dòng còn lại.",
      page: "concepts/zone-apex-records.html#sec-why-ban"
    },
    "alias-flattening": {
      cat: "Sổ hộ khẩu tên miền · Trang phụ 4",
      title: "ALIAS / ANAME / CNAME Flattening (Thư ký dịch ngầm số nhà)",
      analogy: "Thay vì đưa tờ giấy CNAME phạm luật cho khách, thư ký ở sổ gốc lén gọi hỏi số nhà mới nhất của quầy tự động rồi ghi con số nhà thật (bản ghi A) đưa cho khách.",
      tech: "Tính năng thông minh của Cloudflare/Route53 tại Zone Apex: tự phân giải tên miền đích ở hậu trường rồi trả về bản ghi A/AAAA hợp chuẩn, không làm hỏng Email MX.",
      page: "concepts/zone-apex-records.html#sec-flat"
    },
    "soa-ns-mx": {
      cat: "Sổ hộ khẩu tên miền · Trang phụ 4",
      title: "Bản ghi SOA, NS và MX (Giấy phép gốc & Hòm thư Email)",
      analogy: "SOA & NS là 'Giấy chứng nhận chủ hộ khẩu', còn MX là 'Địa chỉ hòm thư nhận Email công ty' — cả 3 bắt buộc phải nằm ở trang bìa gốc (Zone Apex).",
      tech: "SOA (Start of Authority) và NS (Name Server) định danh ai quản lý tên miền; MX (Mail Exchange) chỉ định máy chủ nhận thư điện tử @tenmien.com.",
      page: "concepts/zone-apex-records.html#sec-records"
    },
    "vpc": {
      cat: "Mạng nội bộ · Trang phụ 5",
      title: "VPC / Private Network (Khu bếp hậu cần khóa thẻ từ)",
      analogy: "Khu nhà xưởng và két sắt phía sau quán chỉ nhân viên đeo thẻ nội bộ mới bước vào được, dùng số phòng riêng (10.x.x.x) không có trên bản đồ ngoài phố.",
      tech: "Virtual Private Cloud — mạng riêng ảo cô lập hoàn toàn trên đám mây (AWS/GCP), nơi đặt cơ sở dữ liệu và các dịch vụ nội bộ không cho Internet truy cập trực tiếp.",
      page: "concepts/split-horizon-vpc.html#sec-vpc"
    },
    "split-horizon": {
      cat: "Mạng nội bộ · Trang phụ 5",
      title: "Split-Horizon DNS (Hai cuốn sổ trùng tên cho Trong & Ngoài)",
      analogy: "Cùng hỏi 'kho.trasuangon.vn': khách ngoài đường hỏi thì tổng đài bảo 'Không có chỗ này!', còn nhân viên trong bếp hỏi thì chỉ vào 'Phòng số 15 sau quầy'.",
      tech: "Kỹ thuật vận hành 2 vùng DNS cùng một tên miền: trả về IP nội bộ cho máy trong mạng VPC/VPN và trả về IP công cộng (hoặc ẩn đi) cho người ngoài Internet.",
      page: "concepts/split-horizon-vpc.html#sec-split"
    },
    "magicdns": {
      cat: "Mạng nội bộ · Trang phụ 5",
      title: "Private MagicDNS / Đuôi tên miền nội bộ riêng (*.ts.net)",
      analogy: "Thay vì xài chung tên với biển hiệu ngoài phố dễ nhầm lẫn, khu bếp đặt hẳn quy ước tên bộ đàm riêng 'kho-sua.bep-noi-bo' chỉ bộ đàm nhân viên mới hiểu.",
      tech: "Cơ chế DNS riêng tự động trong mạng VPN hiện đại (như Tailscale MagicDNS *.ts.net hoặc Private Zone *.internal) giúp gọi tên máy nội bộ an toàn mà không sợ đụng độ DNS công cộng.",
      page: "concepts/split-horizon-vpc.html#sec-magic"
    },
    "public-internal-dns": {
      cat: "Mạng nội bộ · Trang phụ 5",
      title: "Bẫy tiện tay Public DNS cho IP nội bộ (10.x.x.x)",
      analogy: "Vì nghĩ 'cửa kho khóa rồi ai vào được mà sợ', kỹ sư lười dán luôn số phòng nội bộ lên danh bạ ngoài phố để khỏi dựng tổng đài riêng và dễ xin ổ khóa xanh HTTPS.",
      tech: "Trỏ bản ghi A công cộng vào Private IP tốn 10 giây, dễ lấy chứng chỉ Let's Encrypt và không lo lỗi VPN laptop, nhưng phơi bày sơ đồ mạng nội bộ tiếp tay cho tấn công SSRF.",
      page: "concepts/split-horizon-vpc.html#sec-why-public"
    },
    "tcp-pool": {
      cat: "Kết nối & K8s · Trang phụ 6",
      title: "TCP Keep-Alive & Connection Pool (Ống dẫn đơn gắn sẵn)",
      analogy: "Thay vì mỗi lần chuyển 1 tờ hóa đơn lại phải mở khóa cửa, chào hỏi rồi đóng cửa (rất tốn thời gian), quầy thu ngân lắp sẵn một đường ống nhựa thông thẳng vào bếp để bắn vạn tờ đơn liên tục!",
      tech: "Kỹ thuật giữ kết nối mạng mở sẵn để tái sử dụng cho hàng nghìn request HTTP/gRPC tiếp theo. Nhược điểm: đang dùng ống cũ thì ứng dụng không cần tra cứu lại DNS nữa.",
      page: "concepts/tcp-pool-k8s-pod.html#sec-pool"
    },
    "tcp-4tuple": {
      cat: "Kết nối & K8s · Trang phụ 6",
      title: "Ống TCP 4-Tuple (Vì sao ống mở sẵn bị 'mù' DNS mới?)",
      analogy: "Giống cuộc điện thoại đang áp vào tai không cúp máy: bạn chỉ nhìn danh bạ đúng 1 giây trước khi bấm gọi; nối máy xong thì danh bạ trên tường có thêm số mới cuộc gọi cũng không tự nhảy sang tai người khác!",
      tech: "Sau net.Dial(), socket trong nhân OS chỉ hàn cứng 4 con số (IP nguồn, Port nguồn, IP đích, Port đích) và xóa sạch tên miền chữ. Với HTTP/2 & gRPC, 1 ống duy nhất gánh hàng nghìn request nên không bao giờ tự tra lại DNS.",
      page: "concepts/tcp-pool-k8s-pod.html#sec-why-blind"
    },
    "max-conn-age": {
      cat: "Kết nối & K8s · Trang phụ 6",
      title: "MaxConnectionAge + Jitter (Hẹn giờ thay ống êm ái)",
      analogy: "Không đập sập cả dàn ống cùng lúc, mà hẹn giờ mỗi ống làm việc ~30–120 giây (lệch nhau ±10%) thì báo hết ca, chạy nốt đơn đang dở rồi mở ống mới để đọc lại DNS!",
      tech: "Server gửi tín hiệu HTTP/2 GOAWAY (hoặc Connection: close) khi ống hết hạn tuổi thọ, buộc Go Client mở kết nối mới (kích hoạt tra cứu lại DNS) mà không làm rớt request đang bay.",
      page: "concepts/tcp-pool-k8s-pod.html#sec-max-age"
    },
    "grpc-round-robin": {
      cat: "Kết nối & K8s · Trang phụ 6",
      title: "gRPC Re-resolver / Service Mesh Watch (Giữ ống cũ, mở thêm ống mới)",
      analogy: "Nuôi một lính gác ngầm canh danh bạ: khi bật thêm Máy 3, Máy 4 thì GIỮ NGUYÊN 2 ống đang chảy ngon vào Máy 1, 2 và chủ động cắm THÊM 2 ống mới sang Máy 3, 4!",
      tech: "Dùng gRPC dns:/// + round_robin (định kỳ đọc lại DNS ở nền) hoặc Envoy/Linkerd (nhận sự kiện PUSH trực tiếp từ K8s API) để mở thêm kết nối tới Pod mới mà không cần đóng ống cũ.",
      page: "concepts/tcp-pool-k8s-pod.html#sec-watcher"
    },
    "go-microservice": {
      cat: "Kết nối & K8s · Trang phụ 6",
      title: "Go Microservice (Quầy chuyên trách viết bằng ngôn ngữ Go)",
      analogy: "Thay vì 1 đầu bếp ôm hết mọi việc, quán tách thành Quầy Đặt Đơn, Quầy Thu Tiền, Quầy Pha Chế riêng biệt (Microservices) nói chuyện siêu nhanh với nhau.",
      tech: "Các dịch vụ phần mềm nhỏ độc lập viết bằng ngôn ngữ Golang (rất phổ biến ở hệ thống tải cao). Thư viện mạng mặc định của Go cực kỳ ưu tiên giữ ống kết nối cũ.",
      page: "concepts/tcp-pool-k8s-pod.html#sec-go"
    },
    "k8s-pod": {
      cat: "Kết nối & K8s · Trang phụ 6",
      title: "Kubernetes (K8s) Pod & Headless Service (Máy pha chế tự nhân bản)",
      analogy: "Mỗi Pod là 1 máy pha chế mini có số máy riêng. Lúc vắng chạy 2 máy; lúc khách đông K8s tự bật thêm Máy số 3, Máy số 4; khi nâng cấp công thức mới thì tắt dần máy cũ.",
      tech: "Đơn vị chạy ứng dụng nhỏ nhất trong Kubernetes. Với Headless Service, DNS trả thẳng danh sách IP của từng Pod để ứng dụng tự chia tải thay vì qua một cổng trung gian.",
      page: "concepts/tcp-pool-k8s-pod.html#sec-pod"
    },
    "udp53": {
      cat: "Bảo mật DNS · Trang phụ 7",
      title: "UDP/53 (Gửi 1 gói UDP không bắt tay qua ô cửa số 53)",
      analogy: "Viết câu hỏi lên tấm bưu thiếp trần rồi ném vèo qua ô cửa số 53: không cần gõ cửa bắt tay chào hỏi nên tốn đúng 1 vòng đi-về (~10 ms), nhưng ai ngồi chung Wi-Fi cũng liếc đọc và tráo thẻ giả được!",
      tech: "99% DNS truyền thống dùng UDP ở Port 53 (chỉ tốn 1 RTT và 0 byte RAM giữ phiên trên Server; chỉ chuyển sang TCP/53 khi gói trả lời quá dài > 512–1232 byte).",
      page: "concepts/udp53-doh-dot-dnssec.html#sec-udp"
    },
    "tcp-handshake": {
      cat: "Bảo mật DNS · Trang phụ 7",
      title: "UDP (1 RTT) vs Bắt tay TCP 3 bước + TLS (3 RTT)",
      analogy: "UDP là ném thẳng tờ giấy hỏi qua cửa sổ (1 nhịp). Còn TCP bắt phải 'Alo nghe rõ không? → Nghe rõ! → Oke bắt đầu nói nhé!' (mất đứt 1 nhịp bắt tay 3 bước), cộng thêm 1 nhịp trao chìa khóa TLS nữa mới được hỏi!",
      tech: "Mở mới DoT/DoH trên TCP tốn 3 RTT (1 RTT TCP SYN/SYN-ACK/ACK + 1 RTT TLS 1.3 + 1 RTT DNS) và tốn RAM giữ kết nối, nên Client phải giữ ống Keep-Alive tái sử dụng nhiều lần.",
      page: "concepts/udp53-doh-dot-dnssec.html#sec-udp-vs-tcp"
    },
    "net-port": {
      cat: "Bảo mật DNS · Trang phụ 7",
      title: "Ký hiệu /53, /853, /443 — Số cổng mạng (Network Port) là gì?",
      analogy: "Nếu IP là địa chỉ 1 tòa nhà chung cư, thì con số sau dấu '/' là số hiệu ô cửa phòng ban (có 65.535 cửa): cửa /53 nhận DNS thường, cửa /853 nhận DNS bọc thép DoT, còn cửa /443 là cổng chính của mọi trang Web HTTPS!",
      tech: "Port (1–65535) giúp hệ điều hành phân loại gói tin vào đúng ứng dụng. Firewall nhìn số Port để lọc: chặn /853 rất dễ, nhưng không dám chặn /443 vì sẽ cắt đứt toàn bộ trình duyệt Web.",
      page: "concepts/udp53-doh-dot-dnssec.html#sec-ports"
    },
    "dot": {
      cat: "Bảo mật DNS · Trang phụ 7",
      title: "DoT — DNS-over-TLS (Xe bọc thép đi làn đường riêng số 853)",
      analogy: "Bỏ câu hỏi DNS vào két khóa kín (TLS) nhưng chạy trên làn đường riêng có biển hiệu 'Cổng 853 — Chuyên chở DNS'. Kẻ trộm không đọc được, còn bảo vệ công ty vẫn biết có xe DNS đi qua.",
      tech: "Mã hóa truy vấn DNS bằng TLS trên cổng chuyên biệt TCP/853. Chống nghe lén ở Wi-Fi công cộng nhưng tường lửa doanh nghiệp vẫn dễ dàng quản lý hoặc chặn cổng 853.",
      page: "concepts/udp53-doh-dot-dnssec.html#sec-dot"
    },
    "doh": {
      cat: "Bảo mật DNS · Trang phụ 7",
      title: "DoH — DNS-over-HTTPS (Xe bọc thép hóa trang lẫn vào dòng xe Web 443)",
      analogy: "Không chỉ khóa kín câu hỏi, mà còn sơn chiếc xe giống hệt hàng triệu chiếc xe lướt Facebook/YouTube thông thường (cổng 443). Trộm bó tay, nhưng bảo vệ cổng công ty cũng mù luôn!",
      tech: "Đóng gói câu hỏi DNS thành lưu lượng HTTPS thông thường trên cổng 443. Rất tốt cho quyền riêng tư cá nhân, nhưng gây đau đầu cho bộ phận an ninh công ty vì virus có thể lợi dụng để vượt tường lửa.",
      page: "concepts/udp53-doh-dot-dnssec.html#sec-doh"
    },
    "dnssec": {
      cat: "Bảo mật DNS · Trang phụ 7",
      title: "DNSSEC (Con dấu sáp chống giả đóng trực tiếp lên tờ giấy)",
      analogy: "Xe bọc thép chỉ bảo vệ lúc vận chuyển; còn DNSSEC là chữ ký & con dấu sáp chống giả của chính chủ ngân hàng in trên tờ giấy — dù ai đọc được tờ giấy cũng không thể tẩy xóa đổi sang số nhà lừa đảo!",
      tech: "Hệ thống chữ ký mật mã (RRSIG / DNSKEY) xác thực kết quả DNS đúng là do chủ tên miền phát hành, chưa bị làm giả dọc đường (nhưng bản thân DNSSEC không che giấu nội dung câu hỏi).",
      page: "concepts/udp53-doh-dot-dnssec.html#sec-dnssec"
    }
  };

  var isSubPage = window.location.pathname.replace(/\\/g, "/").indexOf("/concepts/") !== -1;
  var prefix = isSubPage ? "../" : "";

  function resolveHref(relPage, sourceEl) {
    var base = prefix + relPage;
    if (!isSubPage) {
      var sec = sourceEl && sourceEl.closest ? sourceEl.closest("section, header") : null;
      var secId = sec && sec.id ? sec.id : "overview";
      var parts = base.split("#");
      var backParam = "?back=" + encodeURIComponent("../index.html#" + secId);
      return parts[0] + backParam + (parts[1] ? "#" + parts[1] : "");
    }
    return base;
  }

  var bubble = document.createElement("div");
  bubble.className = "ve-glossary-bubble";
  bubble.setAttribute("role", "tooltip");
  bubble.innerHTML =
    '<div class="ve-gb-cat" id="ve-gb-cat"></div>' +
    '<div class="ve-gb-title" id="ve-gb-title"></div>' +
    '<div class="ve-gb-box"><strong>★ Ví dụ đời thường:</strong> <span id="ve-gb-analogy"></span></div>' +
    '<div class="ve-gb-tech" id="ve-gb-tech"></div>' +
    '<a class="ve-gb-cta" id="ve-gb-cta" href="#">👆 Bấm để mở trang minh họa chi tiết →</a>';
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
    if (top + bh > window.innerHeight - 12 && rect.top - bh - 10 > 8) {
      top = rect.top - bh - 10;
    }
    bubble.style.top = Math.round(Math.max(8, top)) + "px";
  }

  function showBubble(link) {
    var key = link.getAttribute("data-term");
    var entry = GLOSSARY[key];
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
      if (GLOSSARY[key]) {
        lnk.setAttribute("href", resolveHref(GLOSSARY[key].page, lnk));
      }
      lnk.addEventListener("mouseenter", function () { showBubble(lnk); });
      lnk.addEventListener("focus", function () { showBubble(lnk); });
      lnk.addEventListener("mouseleave", scheduleHide);
      lnk.addEventListener("blur", scheduleHide);
    })(links[i]);
  }

  bubble.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
  bubble.addEventListener("mouseleave", scheduleHide);
  window.addEventListener("scroll", function () {
    if (activeLink && bubble.classList.contains("is-open")) {
      positionBubble(activeLink);
    }
  }, { passive: true });

  var backBtn = document.getElementById("concept-back-link");
  if (backBtn) {
    var params = new URLSearchParams(window.location.search);
    var backTarget = params.get("back");
    if (backTarget && backTarget.indexOf("../index.html") === 0) {
      backBtn.setAttribute("href", backTarget);
    }
  }
})();
