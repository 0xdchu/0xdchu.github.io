/* THE AGENTIC ERA — dữ liệu cảnh.
 *
 * Tệp này là nơi duy nhất cần sửa khi đưa ví dụ vào. Thứ tự, mốc phút và lời dẫn bám theo
 * ../04_storyboard/storyboard_150_min.md. Các ô ví dụ hiện dùng bản dựng minh họa (media.type = 'mock',
 * vẽ trong mocks.js, nhãn "Bản dựng minh họa"); thay bằng ví dụ thật khi đã duyệt nguồn.
 *
 * Gắn một ví dụ vào ô: thêm `media` và `evidence` vào slot, ví dụ
 *   media: { type: 'image', src: '../08_assets/w02-after.webp' }
 *   media: { type: 'compare', before: '../08_assets/w02-a.webp', after: '../08_assets/w02-b.webp' }
 *   media: { type: 'video', src: '../08_assets/w07.mp4', poster: '../08_assets/w07.webp' }
 *   media: { type: 'page', src: 'https://preview.example/…' }   // mở trong khung
 *   media: { type: 'mock', id: 'w01' }   // bản dựng minh họa trong mocks.js (window.MOCKS[id])
 *   evidence: 'live' | 'recording' | 'product' | 'simulation' | 'illustration'
 *     live = trực tiếp, recording = bản ghi chạy thật, product = sản phẩm có sẵn,
 *     simulation = mô phỏng với giả định công khai,
 *     illustration = bản dựng minh họa, không phải đầu ra thật.
 * Chỉ gắn evidence khi nguồn và quyền trình chiếu đã được duyệt (xem ../03_showcase/demo_inventory.md).
 */

window.SHOW = {
  title: 'THE AGENTIC ERA',
  promise: ['You bring the goal.', 'We deliver the output.'],
  // Đầu mối liên hệ cuối chương trình. Để null cho tới khi chốt; khi null, màn hình khán giả không hiện liên hệ.
  contact: null,
  breakMinutes: 10,
  // Giờ bắt đầu cho màn đếm ngược (giờ máy, HH:MM). Ghi đè bằng ?start=HH:MM trên địa chỉ. Để null: đếm 15 phút từ lúc mở trang.
  startAt: null,
  acts: [
    { id: 'I', name: 'The Shift' },
    { id: 'II', name: 'The Possibility' },
    { id: 'III', name: 'The Proof' },
    { id: 'break', name: 'Nghỉ' },
    { id: 'IV', name: 'The Competitive Gap' },
    { id: 'V', name: 'The New Role' },
    { id: 'VI', name: 'The Machine' }
  ],
  // Signature Challenge. Gói cơ sở và gói mở rộng theo ../03_showcase/signature_challenge.md.
  // Trạng thái do người điều phối đặt trong màn hình người trình bày; ứng dụng không tự suy ra.
  mission: [
    { id: 'competitors', name: 'Đối chiếu hai đối thủ có nguồn' },
    { id: 'approach', name: 'Hướng tiếp cận một phân khúc' },
    { id: 'landing', name: 'Landing page xem thử' },
    { id: 'ad', name: 'Một hình quảng cáo', extended: true },
    { id: 'social', name: 'Ba biến thể nội dung xã hội', extended: true },
    { id: 'kpi', name: 'Kế hoạch KPI', extended: true }
  ]
};

window.SCENES = [
  /* ================= I · THE SHIFT · 00–18 ================= */
  {
    id: 'countdown', type: 'countdown', act: 'I', at: 0, title: 'Đếm ngược',
    goal: 'Chờ vào',
    notes: 'Mở trước giờ. Đặt giờ bắt đầu bằng ?start=HH:MM trên địa chỉ, ví dụ index.html?start=20:00. Hết giờ thì bấm → sang bìa.'
  },
  {
    id: 'open', type: 'title', act: 'I', at: 0, title: 'Mở màn',
    goal: 'Tò mò',
    notes: 'Bắt đầu chia sẻ đúng cửa sổ. Để màn hình tên chương trình vài giây rồi mới nói.'
  },
  {
    id: 'goal', type: 'workforce', act: 'I', at: 1, title: 'Một mục tiêu · AI Workforce',
    goal: 'Thấy cả hệ thống',
    line: 'Một mục tiêu.',
    owner: { name: 'Business Owner', sub: 'Đưa ra mục tiêu và quyết định' },
    core: { name: 'AI Workforce', sub: 'Điều phối · Thực thi · Kiểm soát' },
    roles: ['Research', 'Analytics', 'Design', 'Content', 'Development', 'Marketing', 'Media', 'Operations', 'QA'],
    output: { name: 'Business Outputs', sub: 'Kết quả phục vụ mục tiêu kinh doanh' },
    notes: 'Bước 1: người chủ đặt mục tiêu. Bước 2: một đội AI chia vai, điều phối và tự kiểm. Bước 3: đầu ra phục vụ kinh doanh.\nCả buổi hôm nay là đi qua từng ô trong hình này.'
  },
  {
    id: 'act1', type: 'act', act: 'I', at: 3, title: 'Chapter I',
    vi: 'Từ dùng công cụ đến giao việc cho hệ thống',
    question: 'Tôi có thể giao việc gì?',
    notes: 'Đặt câu hỏi của chapter rồi chuyển ngay sang câu nhấn.'
  },
  {
    id: 'stat-teams', type: 'stat', act: 'I', at: 3, title: 'Con số · Đội nhỏ, giá trị lớn',
    goal: 'Choáng',
    kicker: 'Đội nhỏ. Giá trị lớn.',
    before: { when: '2012', value: '13 người', note: 'Instagram về tay Facebook với giá 1 tỷ USD. Hiếm đến mức thành giai thoại.' },
    after: { when: '2025', value: '1 người', note: 'Base44: một nhà sáng lập, sáu tháng, bán cho Wix 80 triệu USD.' },
    source: 'Nguồn: TechCrunch 18/6/2025 (Base44 có 8 nhân viên khi bán); Facebook 2012.',
    notes: 'Đừng giải thích công nghệ. Để hai con số tự nói.\nKiểm lại nguồn trước buổi diễn.'
  },
  {
    id: 'stat-solo', type: 'stat', act: 'I', at: 4, title: 'Con số · Startup một người',
    goal: 'Tò mò',
    kicker: 'Ngày càng nhiều người khởi nghiệp một mình.',
    before: { when: '2019', value: '23,7%', note: 'startup mới có một nhà sáng lập' },
    after: { when: 'Nửa đầu 2025', value: '36,3%', note: 'startup mới có một nhà sáng lập' },
    source: 'Nguồn: Carta, Solo Founders Report 2025.',
    notes: 'Giữ nhịp: con số này là cái bẫy cảm xúc, câu chốt ở hai màn sau.'
  },
  {
    id: 'arpe', type: 'keyword', act: 'I', at: 5, title: 'Từ khóa · ARPE',
    goal: 'Ghi nhớ',
    word: 'ARPE',
    full: 'Annual Revenue Per Employee',
    vi: 'Doanh thu mỗi năm trên mỗi nhân sự',
    notes: 'Dừng ở đây ba giây. Đây là từ khóa của cả buổi.'
  },
  {
    id: 'stat-arpe', type: 'stat', act: 'I', at: 5, title: 'Con số · ARPE',
    goal: 'Choáng',
    kicker: 'Doanh thu trên mỗi nhân sự.',
    before: { when: 'SaaS niêm yết', value: '$300K', note: 'mỗi người, mỗi năm' },
    after: { when: 'AI-native', value: '$2–4M', note: 'mỗi người, mỗi năm · gấp gần 10 lần' },
    source: 'Nguồn: Redpoint, dẫn trong Forbes 31/3/2026. Ví dụ: Lovable 400 triệu USD ARR / 146 người ≈ 2,7 triệu USD mỗi người.',
    notes: 'ARPE = Annual Revenue Per Employee. Chỉ nói một lần, sau đó dùng chữ "doanh thu mỗi người".'
  },
  {
    id: 'stat-saas', type: 'stat', act: 'I', at: 6, title: 'Con số · SaaS',
    goal: 'Giật mình',
    kicker: 'Phần mềm từng là cỗ máy in tiền.',
    before: { when: 'Trước', value: 'Bán công cụ', note: 'tính tiền theo số người dùng' },
    after: { when: '3/2/2026', value: '−285 tỷ $', note: 'vốn hóa bốc hơi trong một ngày khi agent làm thay người dùng' },
    source: 'Nguồn: Bloomberg 3/2/2026; S&P Global: chỉ số phần mềm Bắc Mỹ giảm hơn 20% từ đầu năm đến 6/2/2026.',
    notes: 'Thông điệp: khách không mua công cụ nữa, khách mua kết quả.'
  },
  {
    id: 'takeaway', type: 'statement', act: 'I', at: 7, title: 'Câu chốt · ARPE',
    goal: 'Tỉnh táo',
    lines: [
      { text: 'Đừng vội mơ công ty một người.', soft: true },
      { text: 'Hãy tăng <em>doanh thu mỗi người</em>.' }
    ],
    notes: 'Dẫn chứng nếu được hỏi: startup một nhà sáng lập chiếm 30% số startup mới năm 2024 nhưng chỉ nhận 14,7% vốn (Carta).\nĐây là lời hứa của cả buổi: đội của bạn giữ nguyên, sản lượng mỗi người tăng.'
  },
  {
    id: 'brief', type: 'prompt', act: 'I', at: 7, title: 'Mời đề bài',
    goal: 'Tham gia',
    question: 'Bạn muốn giao kết quả gì?',
    notes: 'Mời gửi đề bài qua chat; chọn một đề và chạy thật trong buổi.\nTiêu chí: mô tả được trong hai câu; một nhóm khách hàng; một mục tiêu bán hàng rõ; người gửi đồng ý cho trình chiếu.\nĐiều phối lọc quyền, độ rõ và khả năng làm trong buổi.\nNgười gửi xác nhận phần được phép hiển thị. Dùng brief dự phòng nếu cần, và nói rõ nguồn gốc.'
  },

  /* ================= II · THE POSSIBILITY · 18–49 ================= */
  {
    id: 'act2', type: 'act', act: 'II', at: 18, title: 'Chapter II',
    vi: 'Mở rộng điều có thể',
    question: 'Công việc của tôi có ví dụ nào?',
    notes: 'Montage: đầu ra trước, bình luận ngắn sau. Khi trễ, cắt phần bình luận.'
  },
  {
    id: 'g-visual', type: 'gallery', act: 'II', at: 18, title: 'Montage · Hình ảnh',
    headline: 'Một tấm ảnh. Cả một studio.',
    items: [
      { src: '../08_assets/web/visual/product-photo-pebblely-grid.jpg', cap: 'Ảnh studio cho cả catalogue', tool: 'Pebblely' },
      { src: '../08_assets/web/visual/product-photo-nanobanana-consistency.jpg', cap: 'Người mẫu cầm đúng sản phẩm của bạn', tool: 'Gemini' },
      { src: '../08_assets/web/visual/product-photo-pomelli-photoshoot.jpg', cap: 'Chai serum thành ảnh chiến dịch', tool: 'Google Pomelli' },
      { src: '../08_assets/web/visual/product-photo-photoroom-sunglasses.webp', cap: 'Đặt sản phẩm vào mọi bối cảnh', tool: 'Photoroom' },
      { src: '../08_assets/web/visual/photo-edit-nanobanana-before-after.png', cap: 'Sửa ảnh bằng một câu nói', tool: 'Nano Banana' },
      { src: '../08_assets/web/visual/photo-edit-gemini-reimagine.webp', cap: 'Đổi bối cảnh bằng lời', tool: 'Gemini' },
      { src: '../08_assets/web/visual/fashion-ideogram-shirt-before.webp', cap: 'Ảnh sản phẩm gốc', tool: 'Ideogram' },
      { src: '../08_assets/web/visual/fashion-ideogram-shirt-lookbook-after.webp', cap: 'Thành lookbook ba ảnh', tool: 'Ideogram' },
      { src: '../08_assets/web/visual/fashion-botika-denim-after.webp', cap: 'Người mẫu ảo mặc đồ thật', tool: 'Botika' },
      { src: '../08_assets/web/visual/fashion-botika-knit-after.webp', cap: 'Không cần buổi chụp', tool: 'Botika' },
      { src: '../08_assets/web/visual/fashion-nanobananapro-campaign-shoot.webp', cap: 'Sáu ảnh rời thành một chiến dịch', tool: 'Nano Banana Pro' },
      { src: '../08_assets/web/visual/fashion-recraft-art-direction.jpg', cap: 'Ảnh tạp chí', tool: 'Recraft' }
    ],
    notes: 'Để hình nói. Mỗi trang một nhịp ngắn, không giải thích công cụ.\nẢnh là ví dụ công khai của các hãng; nguồn ở 08_assets/web/*/SOURCES.md.'
  },
  {
    id: 'g-brand', type: 'gallery', act: 'II', at: 22, title: 'Montage · Quảng cáo',
    headline: 'Một thông điệp. Mọi định dạng.',
    items: [
      { src: '../08_assets/web/visual/ad-resize-nanobananapro-aspect-ratios.webp', cap: 'Một ảnh, mọi khung hình', tool: 'Nano Banana Pro' },
      { src: '../08_assets/web/visual/ad-variants-pomelli-4-backgrounds.jpg', cap: 'Bốn phiên bản quảng cáo', tool: 'Google Pomelli' },
      { src: '../08_assets/web/visual/ad-variants-runway-ads.png', cap: 'Quảng cáo kèm số liệu chiến dịch', tool: 'Runway Ads' },
      { src: '../08_assets/web/visual/packaging-nanobananapro-translate-before-after.webp', cap: 'Bao bì dịch sang tiếng Hàn', tool: 'Nano Banana Pro' },
      { src: '../08_assets/web/visual/packaging-brandmark-noble-tide.png', cap: 'Logo lên bao bì', tool: 'Brandmark' },
      { src: '../08_assets/web/visual/brand-identity-brandmark-merch.png', cap: 'Bộ nhận diện thương hiệu', tool: 'Brandmark' },
      { src: '../08_assets/web/visual/poster-recraft-boldy.jpg', cap: 'Poster ngoài trời', tool: 'Recraft' },
      { src: '../08_assets/web/visual/infographic-nanobananapro-chai-recipe.webp', cap: 'Infographic như menu quán', tool: 'Nano Banana Pro' },
      { src: '../08_assets/web/visual/infographic-nanobananapro-plant.webp', cap: 'Infographic hướng dẫn', tool: 'Nano Banana Pro' },
      { src: '../08_assets/web/visual/merch-design-ideogram-asap-tee.webp', cap: 'Thiết kế in áo', tool: 'Ideogram' },
      { src: '../08_assets/web/visual/video-heygen-avatar-presentation.png', cap: 'Video thuyết trình bằng avatar', tool: 'HeyGen' },
      { src: '../08_assets/web/visual/video-veo31-ingredients.png', cap: 'Video từ ảnh tham chiếu', tool: 'Google Veo 3.1' }
    ],
    notes: 'Để hình nói. Mỗi trang một nhịp ngắn, không giải thích công cụ.\nẢnh là ví dụ công khai của các hãng; nguồn ở 08_assets/web/*/SOURCES.md.'
  },
  {
    id: 'g-space', type: 'gallery', act: 'II', at: 26, title: 'Montage · Không gian',
    headline: 'Chưa xây đã thấy.',
    items: [
      { src: '../08_assets/web/visual/interior-interiorai-before.jpg', cap: 'Phòng ngủ gốc', tool: 'Interior AI' },
      { src: '../08_assets/web/visual/interior-interiorai-after-scandinavian.png', cap: 'Phong cách Bắc Âu', tool: 'Interior AI' },
      { src: '../08_assets/web/visual/interior-interiorai-after-artdeco.png', cap: 'Phong cách Art Deco', tool: 'Interior AI' },
      { src: '../08_assets/web/visual/interior-roomgpt-before-after.png', cap: 'Bừa bộn → gọn đẹp', tool: 'RoomGPT' },
      { src: '../08_assets/web/visual/realestate-virtualstagingai-before-after.png', cap: 'Phòng trống → sẵn sàng rao bán', tool: 'Virtual Staging AI' },
      { src: '../08_assets/web/visual/realestate-reimaginehome-backyard.webp', cap: 'Sân sau làm lại', tool: 'REimagineHome' }
    ],
    notes: 'Để hình nói. Mỗi trang một nhịp ngắn, không giải thích công cụ.\nẢnh là ví dụ công khai của các hãng; nguồn ở 08_assets/web/*/SOURCES.md.'
  },
  {
    id: 'g-web', type: 'gallery', act: 'II', at: 30, title: 'Montage · Website',
    headline: 'Một câu lệnh. Một website.',
    items: [
      { src: '../08_assets/web/build/lovable-home-decor-store.webp', cap: 'Cửa hàng nội thất online', tool: 'Lovable' },
      { src: '../08_assets/web/build/v0-furniture-brand-site.jpg', cap: 'Website thương hiệu', tool: 'v0' },
      { src: '../08_assets/web/build/lovable-fashion-storefront.webp', cap: 'Shop thời trang', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-barbershop-booking.webp', cap: 'Đặt lịch tiệm tóc', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-glamping-booking-site.webp', cap: 'Đặt chỗ khu nghỉ', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-bakery-order-page.webp', cap: 'Đặt bánh online', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-real-estate-site.webp', cap: 'Môi giới bất động sản', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-law-firm-site.webp', cap: 'Văn phòng luật', tool: 'Lovable' },
      { src: '../08_assets/web/build/v0-payments-landing.png', cap: 'Landing page', tool: 'v0' },
      { src: '../08_assets/web/build/framer-ai-agent-building-site.png', cap: 'Agent đang tự dựng website', tool: 'Framer AI' },
      { src: '../08_assets/web/build/a0dev-mobile-app-sports-picks.png', cap: 'App điện thoại hoàn chỉnh', tool: 'a0.dev' },
      { src: '../08_assets/web/build/beautifulai-smart-slides-gallery.png', cap: 'Slide thuyết trình', tool: 'Beautiful.ai' }
    ],
    notes: 'Để hình nói. Mỗi trang một nhịp ngắn, không giải thích công cụ.\nẢnh là ví dụ công khai của các hãng; nguồn ở 08_assets/web/*/SOURCES.md.'
  },
  {
    id: 'g-tools', type: 'gallery', act: 'II', at: 34, title: 'Montage · Công cụ nội bộ',
    headline: 'Phần mềm riêng cho đúng cách bạn làm.',
    items: [
      { src: '../08_assets/web/build/lovable-sales-crm-pipeline.webp', cap: 'CRM bán hàng', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-cfo-finance-dashboard.webp', cap: 'Dòng tiền đi đâu', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-customer-health-dashboard.webp', cap: 'Doanh thu nào sắp mất', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-marketing-campaign-hub.webp', cap: 'Điều phối chiến dịch', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-construction-cost-estimator.webp', cap: 'Báo giá xây dựng tự động', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-quote-generator.webp', cap: 'Soạn báo giá cho sales', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-hiring-ats.webp', cap: 'Tuyển dụng', tool: 'Lovable' },
      { src: '../08_assets/web/build/lovable-content-calendar.webp', cap: 'Lịch nội dung', tool: 'Lovable' },
      { src: '../08_assets/web/build/v0-energy-ops-dashboard.png', cap: 'Vận hành năng lượng', tool: 'v0' },
      { src: '../08_assets/web/build/v0-project-task-dashboard.jpg', cap: 'Quản lý dự án', tool: 'v0' },
      { src: '../08_assets/web/build/lovable-sales-attribution-dashboard.webp', cap: 'Kênh nào ra doanh số', tool: 'Lovable' },
      { src: '../08_assets/web/build/v0-investment-dashboard.png', cap: 'Danh mục đầu tư', tool: 'v0' }
    ],
    notes: 'Để hình nói. Mỗi trang một nhịp ngắn, không giải thích công cụ.\nẢnh là ví dụ công khai của các hãng; nguồn ở 08_assets/web/*/SOURCES.md.'
  },
  {
    id: 'g-analysis', type: 'gallery', act: 'II', at: 38, title: 'Montage · Phân tích',
    headline: 'Từ dữ liệu thô đến quyết định.',
    items: [
      { src: '../08_assets/web/work/excel-agent-mode-charts.png', cap: 'Excel tự dựng biểu đồ', tool: 'Excel Agent Mode' },
      { src: '../08_assets/web/work/claude-fs-comps-analysis.png', cap: 'So sánh định giá cùng ngành', tool: 'Claude' },
      { src: '../08_assets/web/work/claude-fs-price-chart.png', cap: 'Biểu đồ có chú thích sự kiện', tool: 'Claude' },
      { src: '../08_assets/web/work/tableau-pulse-metrics-digest.jpg', cap: 'Tự báo số liệu bất thường', tool: 'Tableau Pulse' },
      { src: '../08_assets/web/work/manus-ai-slides-sales-deck.png', cap: 'Bộ slide bán hàng có ROI', tool: 'Manus' },
      { src: '../08_assets/web/work/claude-research-sales-call-prep.png', cap: 'Chuẩn bị cuộc gọi bán hàng', tool: 'Claude Research' },
      { src: '../08_assets/web/work/teams-copilot-meeting-recap.jpg', cap: 'Tóm tắt cuộc họp', tool: 'Teams Copilot' },
      { src: '../08_assets/web/work/notion-ai-meeting-follow-up-tasks.png', cap: 'Họp xong, việc đã giao', tool: 'Notion AI' },
      { src: '../08_assets/web/work/notion-ai-meeting-notes-project.png', cap: 'Ghi chú họp vào dự án', tool: 'Notion AI' },
      { src: '../08_assets/web/work/fathom-ask-across-meetings.jpg', cap: 'Hỏi mọi cuộc họp đã ghi', tool: 'Fathom' }
    ],
    notes: 'Để hình nói. Mỗi trang một nhịp ngắn, không giải thích công cụ.\nẢnh là ví dụ công khai của các hãng; nguồn ở 08_assets/web/*/SOURCES.md.'
  },
  {
    id: 'g-ops', type: 'gallery', act: 'II', at: 42, title: 'Montage · Vận hành',
    headline: 'Agent không chỉ làm ra. Agent làm việc.',
    items: [
      { src: '../08_assets/web/work/intercom-fin-dispute-procedure.png', cap: 'CSKH xử lý trọn khiếu nại', tool: 'Intercom Fin' },
      { src: '../08_assets/web/work/intercom-fin-performance-dashboard.png', cap: '55% hội thoại AI tự giải quyết', tool: 'Intercom Fin' },
      { src: '../08_assets/web/work/zendesk-ai-agent-ticket-transfer.png', cap: 'Tự chuyển vé, tự gửi email', tool: 'Zendesk' },
      { src: '../08_assets/web/work/zendesk-ai-recommendations.png', cap: 'Tự viết quy trình đổi trả', tool: 'Zendesk' },
      { src: '../08_assets/web/work/zapier-agent-support-reply.png', cap: 'Đọc chính sách, soạn trả lời', tool: 'Zapier Agents' },
      { src: '../08_assets/web/work/zendesk-ai-automation-potential.png', cap: '63,5% yêu cầu tự động', tool: 'Zendesk' },
      { src: '../08_assets/web/work/hubspot-breeze-lead-qualification-agent.png', cap: 'Tự sàng lọc khách tiềm năng', tool: 'HubSpot Breeze' },
      { src: '../08_assets/web/work/agentforce-goal-plan-at-risk-deals.jpg', cap: 'Cứu các hợp đồng sắp mất', tool: 'Agentforce' },
      { src: '../08_assets/web/work/clay-lead-search-natural-language.png', cap: 'Tả khách lý tưởng, ra danh sách', tool: 'Clay' },
      { src: '../08_assets/web/work/zapier-agent-meeting-prep.png', cap: 'Chuẩn bị họp, gửi vào Slack', tool: 'Zapier Agents' },
      { src: '../08_assets/web/work/claude-chrome-gmail-agent.png', cap: 'Tự thao tác trong trình duyệt', tool: 'Claude for Chrome' },
      { src: '../08_assets/web/work/claude-computer-use-operations.jpg', cap: 'Dùng máy tính như nhân viên', tool: 'Claude' }
    ],
    notes: 'Để hình nói. Mỗi trang một nhịp ngắn, không giải thích công cụ.\nẢnh là ví dụ công khai của các hãng; nguồn ở 08_assets/web/*/SOURCES.md.'
  },
  {
    id: 'g-proactive', type: 'gallery', act: 'II', at: 46, title: 'Montage · Chủ động',
    headline: 'Không đợi bạn ra lệnh.',
    items: [
      { src: '../08_assets/web/work/claude-duet-morning-brief.jpg', cap: 'Mỗi sáng tự nhắn việc cần duyệt', tool: 'Claude Duet' },
      { src: '../08_assets/web/work/google-cc-your-day-ahead.png', cap: 'Ngày mai của bạn, gửi sẵn', tool: 'Google CC' },
      { src: '../08_assets/web/work/chatgpt-pulse-daily-brief.png', cap: 'Bản tin hôm nay, không cần hỏi', tool: 'ChatGPT Pulse' },
      { src: '../08_assets/web/work/manus-scheduled-tasks-calendar.png', cap: 'Việc tự chạy theo lịch', tool: 'Manus' },
      { src: '../08_assets/web/work/claude-duet-connectors.png', cap: 'Nối với mọi app doanh nghiệp', tool: 'Claude Duet' },
      { src: '../08_assets/web/work/gemini-spark-io-stage.png', cap: 'Agent chạy 24/7', tool: 'Gemini Spark' }
    ],
    notes: 'Để hình nói. Mỗi trang một nhịp ngắn, không giải thích công cụ.\nẢnh là ví dụ công khai của các hãng; nguồn ở 08_assets/web/*/SOURCES.md.'
  },

  /* ================= III · THE PROOF · 49–83 ================= */
  {
    id: 'act3', type: 'act', act: 'III', at: 49, title: 'Chapter III',
    vi: 'Sản phẩm thật, đầu ra chuyên nghiệp',
    question: 'Các đầu ra này hoạt động thật chứ?',
    notes: 'Từ đây ưu tiên tương tác thật và đối chiếu minh chứng.'
  },
  {
    id: 'case-open', type: 'statement', act: 'III', at: 49, title: 'Case thật · Chương trình này',
    goal: 'Bất ngờ',
    lines: [
      { text: 'Chương trình bạn đang xem.', soft: true },
      { text: 'Đoán xem cần <em>bao nhiêu người</em>, chuẩn bị trong <em>bao lâu</em>?' }
    ],
    notes: 'Hỏi khán giả, để họ đoán vài giây rồi mới bấm sang sơ đồ. Đáp án ở màn sau: trước đây 1 host + 7 nhân sự, nhiều tuần; lần này 1 orchestrator agent + 7 agent, 2 buổi trưa (sáng và chiều đều bận việc chính).'
  },
  {
    id: 'case-org', type: 'org', act: 'III', at: 51, title: 'Case thật · Sơ đồ tổ chức',
    goal: 'Thấy khối lượng việc',
    headline: 'Để làm chương trình này.',
    host: 'Host', hostAgent: 'Hermes Agent', hostLogo: 'hermes',
    branches: [
      { job: 'Nghiên cứu', human: 'Researcher', icon: 'Research', agent: 'Researcher', logo: 'grok', tool: 'Grok Build' },
      { job: 'Viết nội dung', human: 'Copywriter', icon: 'Content', agent: 'Writer', logo: 'antigravity', tool: 'Antigravity' },
      { job: 'Thiết kế hình', human: 'Designer', icon: 'Design', agent: 'Designer', logo: 'codex', tool: 'Codex' },
      { job: 'Landing page', human: 'Web dev', icon: 'Development', agent: 'Web Designer', logo: 'meta', tool: 'Meta Muse' },
      { job: 'Vé sự kiện', human: 'Event Manager', icon: 'Ticket', agent: 'Event Manager', logo: 'claude+hievents', tool: 'Claude Code + HiEvent' },
      { job: 'Email', human: 'Email Marketer', icon: 'Mail', agent: 'Email', logo: 'claude+resend', tool: 'Claude Code + Resend' },
      { job: 'Slide', human: 'Slide Designer', icon: 'Screen', agent: 'Slide', logo: 'claude', tool: 'Claude Code' }
    ],
    before: 'Trước đây · 1 host + 7 nhân sự · nhiều tuần',
    after: '1 orchestrator agent + 7 agent · 2 buổi trưa',
    notes: 'Bước 0: sơ đồ toàn người. Bấm 1: hiện "1 host + 7 nhân sự". Bấm 2: cả sơ đồ chuyển thành agent, host thành Hermes Agent. Bấm 3: hiện "1 orchestrator agent + 7 agent".'
  },
  {
    id: 'case-team', type: 'team', act: 'III', at: 54, title: 'Case thật · Đội agent',
    goal: 'Phân vai rõ',
    headline: 'Đội đã làm ra chương trình này.',
    members: [
      { icon: 'Research', role: 'Researcher', task: 'Tìm số liệu thị trường, đối chiếu nguồn', logo: 'grok', tool: 'Grok Build' },
      { icon: 'Content', role: 'Writer', task: 'Viết tiêu đề, copy landing, nội dung email', logo: 'antigravity', tool: 'Antigravity' },
      { icon: 'Design', role: 'Designer', task: 'Thiết kế nhân vật và hình ảnh', logo: 'codex', tool: 'Codex' },
      { icon: 'Development', role: 'Web Designer', task: 'Dựng landing page và trang đăng ký', logo: 'meta', tool: 'Meta Muse' },
      { icon: 'Ticket', role: 'Event Manager', task: 'Tạo sự kiện, phát vé, đóng đăng ký khi đủ', logo: 'claude+hievents', tool: 'Claude Code + HiEvent' },
      { icon: 'Mail', role: 'Email', task: 'Gửi email xác nhận và nhắc lịch', logo: 'claude+resend', tool: 'Claude Code + Resend' },
      { icon: 'Screen', role: 'Slide', task: 'Dựng bản trình chiếu này', logo: 'claude', tool: 'Claude Code' }
    ],
    notes: 'Mỗi bước hiện một dòng: vai trò, nhiệm vụ, công cụ.'
  },
  {
    id: 'case-landing', type: 'example', act: 'III', at: 56, title: 'Case thật · Landing page',
    goal: 'Tin cậy',
    headline: 'Landing page',
    slots: [
      { title: 'free.donniechu.com', hint: 'Landing page thật của chương trình', kind: 'page', media: { type: 'image', src: '../08_assets/case/landing-hero.png' }, evidence: 'product', credit: 'Web Designer · Meta Muse' }
    ],
    notes: 'Mở trang thật nếu mạng ổn: free.donniechu.com. Chỉ vào chữ SOLD OUT.'
  },
  {
    id: 'case-compare', type: 'compare', act: 'III', at: 60, title: 'Case thật · Người và agent',
    goal: 'Choáng',
    headline: 'Cùng một chương trình.',
    cols: ['Việc', 'Trước đây', 'Lần này'],
    rows: [
      ['Nghiên cứu thị trường', 'Researcher', 'Researcher · Grok Build'],
      ['Viết nội dung', 'Copywriter', 'Writer · Antigravity'],
      ['Thiết kế hình', 'Designer', 'Designer · Codex'],
      ['Landing page', 'Web designer + dev', 'Web Designer · Meta Muse'],
      ['Vé sự kiện', 'Điều phối sự kiện', 'Event Manager · Claude Code + HiEvent'],
      ['Email thông báo', 'Email marketer', 'Email · Claude Code + Resend'],
      ['Slide trình chiếu', 'Designer slide', 'Slide · Claude Code']
    ],
    total: ['Tổng', '5–7 người · nhiều tuần', 'Một người điều phối · 2 buổi trưa'],
    notes: 'Đọc từng dòng rồi dừng ở dòng tổng. Không thêm số giờ chi tiết nếu chưa đo.'
  },
  {
    id: 'gap', type: 'statement', act: 'III', at: 77, title: 'Khoảng cách',
    goal: 'Thấm',
    lines: [
      { text: 'Bạn có hiểu được <em>khoảng cách</em>' },
      { text: 'giữa một đội nhân sự', soft: true },
      { text: 'và một đội agent?', soft: true }
    ],
    notes: 'Dừng lại. Để câu hỏi lơ lửng vài giây rồi mới sang giờ nghỉ.'
  },
  {
    id: 'system', type: 'system', act: 'III', at: 79, title: 'Doanh nghiệp là nhiều luồng việc',
    goal: 'Thấy nút thắt',
    headline: 'Doanh nghiệp nào cũng là nhiều luồng việc.',
    root: 'Doanh nghiệp của bạn',
    lanes: [
      { name: 'Marketing', steps: [['Nghiên cứu', 'Researcher'], ['Nội dung', 'Copywriter'], ['Hình ảnh', 'Designer'], ['Quảng cáo', 'Ads'], ['Báo cáo', 'Analyst']] },
      { name: 'Bán hàng', steps: [['Tìm khách', 'SDR'], ['Tư vấn', 'Sales'], ['Báo giá', 'Sales admin'], ['Hợp đồng', 'Pháp chế'], ['Chốt', 'Account']] },
      { name: 'Vận hành', steps: [['Nhận đơn', 'Điều phối'], ['Kho', 'Thủ kho'], ['Giao hàng', 'Logistics'], ['Đối soát', 'Kế toán'], ['Báo cáo', 'Quản lý']] },
      { name: 'Chăm sóc', steps: [['Tiếp nhận', 'CSKH'], ['Xử lý', 'Kỹ thuật'], ['Theo dõi', 'CSKH'], ['Phản hồi', 'QA'], ['Giữ chân', 'CRM']] },
      { name: 'Tài chính', steps: [['Hóa đơn', 'Kế toán'], ['Công nợ', 'Kế toán'], ['Lương', 'HR'], ['Thuế', 'Kế toán trưởng'], ['Báo cáo', 'CFO']] }
    ],
    caption: 'Mỗi ô là một người. <em>Nhân sự</em> là nút thắt của hầu hết mô hình kinh doanh.',
    notes: 'Bấm lần lượt từng luồng. Bước cuối: mọi ô người đổi màu, đó là nút thắt: tuyển, đào tạo, nghỉ việc, giờ làm có hạn.'
  },
  {
    id: 'bottleneck', type: 'statement', act: 'III', at: 81, title: 'Nút thắt của bạn',
    goal: 'Tự soi',
    lines: [
      { text: '<em>Bottleneck</em> của bạn', },
      { text: 'nằm ở đâu?', soft: true }
    ],
    notes: 'Câu chốt trước giờ nghỉ. Mời khán giả nghĩ về một luồng việc trong doanh nghiệp mình đang kẹt vì thiếu người.'
  },
  {
    id: 'break', type: 'break', act: 'break', at: 83, title: 'Nghỉ',
    goal: 'Giữ nhịp',
    notes: 'Đặt giờ quay lại ở cột phải. Workflow và kiểm tra tiếp tục ngoài sóng.\nNhắc trước khi quay lại.'
  },

  /* ================= IV · ANATOMY OF AN AGENT · 93–114 ================= */
  {
    id: 'act4', type: 'act', act: 'IV', at: 93, title: 'Chapter IV',
    vi: 'Giải phẫu một agent, từ cơ bản tới vận hành thật',
    question: 'Bên trong một agent có gì?',
    notes: 'Chuyển giọng sang học thuật. Mỗi level mở khóa một tầng.'
  },
  {
    id: 'ch4-film', type: 'film', act: 'IV', at: 93, title: 'Video mở Chapter IV',
    goal: 'Mở nắp',
    kicker: 'Chapter IV',
    headline: 'Mở nắp một agent.',
    src: '../08_assets/video/ch4-intro.mp4',
    notes: 'Bấm → để phát (2 phút 45 giây). Zoom: Share Screen, tick "Share sound". Bấm ← để dừng. Hết video thì bấm → sang level 1.'
  },
  {
    id: 'ladder', type: 'ladder', act: 'IV', at: 96, title: 'Chín level',
    goal: 'Thấy lộ trình',
    headline: 'Chín level của một agent.',
    levels: ['Bộ não đoán chữ', 'Gắn thêm tay chân', 'Vòng lặp', 'Giải phẫu một agent', 'Quản lý ngữ cảnh', 'Mẫu luồng việc', 'Một đội agent', 'Giao thức kết nối', 'Vận hành thật'],
    notes: 'Từ cơ bản tới nâng cao. Mỗi level mở khóa một tầng.'
  },
  {
    id: 'lv-llm', type: 'level', act: 'IV', at: 97, title: 'Level 1 · Bộ não đoán chữ',
    goal: 'Mở khóa',
    n: 1, total: 9, en: 'LLM', headline: 'Bộ não đoán chữ', line: 'Chữ vào, chữ ra. Không nhớ, không tự làm gì.',
    items: [
      { src: '../08_assets/web/anatomy/llm-jalammar-gpt3-overview.gif', cap: 'Mô hình ngôn ngữ: chữ vào, chữ ra', credit: 'Jay Alammar' },
      { src: '../08_assets/web/anatomy/llm-jalammar-generate-tokens.gif', cap: 'Máy sinh từng token một, nối dần thành câu trả lời', credit: 'Jay Alammar' },
      { src: '../08_assets/web/anatomy/llm-jalammar-context-window.gif', cap: 'Mỗi token mới được đưa lại vào cửa sổ ngữ cảnh', credit: 'Jay Alammar' },
      { src: '../08_assets/web/anatomy/llm-bytebytego-how-chatgpt-works.jpeg', cap: 'ChatGPT hoạt động thế nào: huấn luyện và trả lời', credit: 'ByteByteGo' }
    ],
    notes: 'Mỗi bấm một sơ đồ.'
  },
  {
    id: 'lv-augmented', type: 'level', act: 'IV', at: 99, title: 'Level 2 · Gắn thêm tay chân',
    goal: 'Mở khóa',
    n: 2, total: 9, en: 'Augmented LLM', headline: 'Gắn thêm tay chân', line: 'Nối công cụ, tra cứu và bộ nhớ vào bộ não.',
    items: [
      { src: '../08_assets/web/anatomy/augmented-anthropic-augmented-llm.png', cap: 'LLM tăng cường: LLM nối với tìm kiếm, công cụ, bộ nhớ', credit: 'Anthropic' },
      { src: '../08_assets/web/anatomy/augmented-hf-system-prompt-tools.png', cap: 'Lời dặn hệ thống có kèm danh sách công cụ cho LLM', credit: 'Hugging Face Agents Course' },
      { src: '../08_assets/web/anatomy/augmented-microsoft-what-are-agents.png', cap: 'Agent là gì: LLM, công cụ, bộ nhớ, môi trường', credit: 'Microsoft' }
    ],
    notes: 'Mỗi bấm một sơ đồ.'
  },
  {
    id: 'lv-loop', type: 'level', act: 'IV', at: 101, title: 'Level 3 · Vòng lặp',
    goal: 'Mở khóa',
    n: 3, total: 9, en: 'Agent loop', headline: 'Vòng lặp', line: 'Nghĩ, làm, quan sát. Lặp tới khi xong việc.',
    items: [
      { src: '../08_assets/web/anatomy/loop-hf-thought-action-observation.gif', cap: 'Chu trình Thought-Action-Observation', credit: 'Hugging Face Agents Course' },
      { src: '../08_assets/web/anatomy/loop-hf-react.png', cap: 'ReAct: xen kẽ suy luận và hành động', credit: 'Hugging Face Agents Course' },
      { src: '../08_assets/web/anatomy/loop-anthropic-autonomous-agent.png', cap: 'Agent tự chủ: người giao việc, LLM lặp hành động với môi trường', credit: 'Anthropic' },
      { src: '../08_assets/web/anatomy/loop-anthropic-coding-agent-flow.png', cap: 'Luồng việc của một agent lập trình', credit: 'Anthropic' }
    ],
    notes: 'Mỗi bấm một sơ đồ.'
  },
  {
    id: 'lv-anatomy', type: 'level', act: 'IV', at: 103, title: 'Level 4 · Giải phẫu một agent',
    goal: 'Mở khóa',
    n: 4, total: 9, en: 'Anatomy', headline: 'Giải phẫu một agent', line: 'Lập kế hoạch, bộ nhớ, công cụ, hành động.',
    items: [
      { src: '../08_assets/web/anatomy/anatomy-lilianweng-overview.png', cap: 'Giải phẫu agent: lập kế hoạch, bộ nhớ, công cụ, hành động', credit: 'Lilian Weng' },
      { src: '../08_assets/web/anatomy/anatomy-lilianweng-memory-types.png', cap: 'Các loại bộ nhớ: ngắn hạn, dài hạn, giác quan', credit: 'Lilian Weng' },
      { src: '../08_assets/web/anatomy/anatomy-lilianweng-reflexion.png', cap: 'Reflexion: agent tự rút kinh nghiệm sau mỗi lần thử', credit: 'Lilian Weng' },
      { src: '../08_assets/web/anatomy/anatomy-survey-agent-framework.png', cap: 'Khung kiến trúc agent: hồ sơ, bộ nhớ, lập kế hoạch, hành động', credit: 'Wang et al., "A Survey on LLM-based Autonomous Agents"' }
    ],
    notes: 'Mỗi bấm một sơ đồ.'
  },
  {
    id: 'lv-context', type: 'level', act: 'IV', at: 105, title: 'Level 5 · Quản lý ngữ cảnh',
    goal: 'Mở khóa',
    n: 5, total: 9, en: 'Context engineering', headline: 'Quản lý ngữ cảnh', line: 'Đưa đúng thứ vào cửa sổ nhớ, đúng lúc, vừa đủ.',
    items: [
      { src: '../08_assets/web/anatomy/context-anthropic-prompt-vs-context.png', cap: 'Kỹ thuật prompt so với kỹ thuật ngữ cảnh', credit: 'Anthropic' },
      { src: '../08_assets/web/anatomy/context-langchain-write-select-compress-isolate.png', cap: 'Bốn cách quản ngữ cảnh: ghi, chọn, nén, tách', credit: 'LangChain (Lance Martin)' },
      { src: '../08_assets/web/anatomy/context-anthropic-system-prompt-calibration.png', cap: 'Viết lời dặn hệ thống vừa đủ: không quá cứng, không quá mơ hồ', credit: 'Anthropic' },
      { src: '../08_assets/web/anatomy/context-microsoft-agentic-rag-loop.png', cap: 'Agentic RAG: tìm, đánh giá, tìm lại cho tới khi đủ', credit: 'Microsoft' }
    ],
    notes: 'Mỗi bấm một sơ đồ.'
  },
  {
    id: 'lv-patterns', type: 'level', act: 'IV', at: 107, title: 'Level 6 · Mẫu luồng việc',
    goal: 'Mở khóa',
    n: 6, total: 9, en: 'Workflow patterns', headline: 'Mẫu luồng việc', line: 'Chuỗi, định tuyến, song song, điều phối, chấm và sửa.',
    items: [
      { src: '../08_assets/web/anatomy/patterns-anthropic-prompt-chaining.png', cap: 'Chuỗi prompt: bước này nối bước kia, có cổng kiểm', credit: 'Anthropic' },
      { src: '../08_assets/web/anatomy/patterns-anthropic-routing.png', cap: 'Định tuyến: phân loại rồi chuyển đúng nơi xử lý', credit: 'Anthropic' },
      { src: '../08_assets/web/anatomy/patterns-anthropic-parallelization.png', cap: 'Song song: chia việc chạy cùng lúc rồi gộp', credit: 'Anthropic' },
      { src: '../08_assets/web/anatomy/patterns-anthropic-orchestrator-workers.png', cap: 'Điều phối - thợ: một LLM chia việc cho nhiều LLM', credit: 'Anthropic' },
      { src: '../08_assets/web/anatomy/patterns-anthropic-evaluator-optimizer.png', cap: 'Chấm - sửa: một LLM làm, một LLM chấm, lặp lại', credit: 'Anthropic' }
    ],
    notes: 'Mỗi bấm một sơ đồ.'
  },
  {
    id: 'lv-multi', type: 'level', act: 'IV', at: 109, title: 'Level 7 · Một đội agent',
    goal: 'Mở khóa',
    n: 7, total: 9, en: 'Multi-agent', headline: 'Một đội agent', line: 'Một agent điều phối, nhiều agent chuyên môn.',
    items: [
      { src: '../08_assets/web/anatomy/multi-anthropic-research-architecture.png', cap: 'Hệ nghiên cứu nhiều agent: agent chính và các agent con', credit: 'Anthropic' },
      { src: '../08_assets/web/anatomy/multi-langgraph-supervisor.png', cap: 'Kiến trúc giám sát: một agent sếp điều các agent chuyên môn', credit: 'LangChain' },
      { src: '../08_assets/web/anatomy/multi-langgraph-swarm.png', cap: 'Kiến trúc bầy: các agent tự chuyển việc cho nhau', credit: 'LangChain' },
      { src: '../08_assets/web/anatomy/multi-anthropic-research-process.png', cap: 'Quy trình chi tiết: lập kế hoạch, giao việc, tổng hợp, trích dẫn', credit: 'Anthropic' }
    ],
    notes: 'Mỗi bấm một sơ đồ.'
  },
  {
    id: 'lv-protocols', type: 'level', act: 'IV', at: 111, title: 'Level 8 · Giao thức kết nối',
    goal: 'Mở khóa',
    n: 8, total: 9, en: 'Protocols', headline: 'Giao thức kết nối', line: 'MCP nối agent với công cụ. A2A nối agent với agent.',
    items: [
      { src: '../08_assets/web/anatomy/protocols-mcp-connects.gif', cap: 'MCP nối mọi thứ lại với nhau', credit: 'Model Context Protocol' },
      { src: '../08_assets/web/anatomy/protocols-mcp-simple-diagram.png', cap: 'MCP: ứng dụng AI nối với nhiều nguồn dữ liệu và công cụ', credit: 'Model Context Protocol (Anthropic)' },
      { src: '../08_assets/web/anatomy/protocols-a2a-and-mcp.png', cap: 'A2A giữa các agent, MCP giữa agent và công cụ', credit: 'A2A Project (Google)' },
      { src: '../08_assets/web/anatomy/protocols-a2a-agentic-stack.png', cap: 'Tầng lớp của hệ agent: mô hình, framework, MCP, A2A', credit: 'A2A Project (Google)' }
    ],
    notes: 'Mỗi bấm một sơ đồ.'
  },
  {
    id: 'lv-production', type: 'level', act: 'IV', at: 113, title: 'Level 9 · Vận hành thật',
    goal: 'Mở khóa',
    n: 9, total: 9, en: 'Production', headline: 'Vận hành thật', line: 'Theo dõi, chấm điểm, rào chắn, người duyệt.',
    items: [
      { src: '../08_assets/web/anatomy/production-smolagents-tracing.gif', cap: 'Xem vết từng bước agent chạy', credit: 'Hugging Face smolagents' },
      { src: '../08_assets/web/anatomy/production-hf-observability-evaluation.png', cap: 'Quan sát và chấm điểm agent khi chạy thật', credit: 'Hugging Face Agents Course' },
      { src: '../08_assets/web/anatomy/production-microsoft-human-in-the-loop.png', cap: 'Người duyệt trong vòng lặp trước khi agent hành động', credit: 'Microsoft' },
      { src: '../08_assets/web/anatomy/production-microsoft-threats.png', cap: 'Các mối đe doạ an toàn với agent', credit: 'Microsoft' },
      { src: '../08_assets/web/anatomy/production-smolagents-sandbox.png', cap: 'Chạy code của agent trong hộp cát an toàn', credit: 'Hugging Face smolagents' }
    ],
    notes: 'Mỗi bấm một sơ đồ.'
  },
  {
    id: 'hard-part', type: 'statement', act: 'IV', at: 113, title: 'Câu chốt Chapter IV',
    goal: 'Thấm',
    lines: [
      { text: 'Agent chạy được: <em>không khó</em>.', soft: true },
      { text: 'Cả đội agent ổn định' },
      { text: 'sau <em>hàng trăm session</em>:' },
      { text: 'đó mới là bài toán.' }
    ],
    notes: 'Nói chậm. Đây là lý do cần người dẫn đường ở Chapter VI.'
  },

  /* ================= V · THE NEW ROLE · 114–130 ================= */
  {
    id: 'act5', type: 'act', act: 'V', at: 114, title: 'Chapter V',
    vi: 'Sở hữu năng lực, giao triển khai và vận hành',
    question: 'Tôi giữ quyền quyết định ở đâu?',
    notes: 'Từ đây nói bằng ngôn ngữ trách nhiệm: ai duyệt, ai vận hành.'
  },
  {
    id: 'w52-w55', type: 'example', act: 'V', at: 114, title: 'W52, W55 · Chuyển tuyến và duyệt ưu đãi',
    goal: 'Chủ động',
    headline: 'Người có quyền quyết định luôn ở đúng chỗ',
    slots: [
      { code: 'W52', title: 'Bàn hỗ trợ có chuyển tuyến', hint: 'Chuyển ca khó cho người phụ trách', kind: 'page', media: { type: 'mock', id: 'w52' }, evidence: 'illustration' },
      { code: 'W55', title: 'Buồng duyệt ưu đãi', hint: 'Trả lại một ưu đãi để sửa', kind: 'page', media: { type: 'mock', id: 'w55' }, evidence: 'illustration' }
    ],
    notes: 'P06. Hiện rõ người có quyền quyết định. Dự phòng: chuỗi ảnh ghi nhãn.'
  },
  {
    id: 'w44', type: 'example', act: 'V', at: 121, title: 'W44 · Bản tin sáng theo lịch',
    goal: 'Tin cậy',
    headline: 'Giờ chạy, nguồn, và một việc cần quyết định',
    slots: [
      { code: 'W44', title: 'Bản tin sáng theo lịch', hint: 'Dấu thời gian, nguồn và một quyết định cho quản lý', kind: 'page', media: { type: 'mock', id: 'w44' }, evidence: 'illustration' }
    ],
    notes: 'P06. Chỉ gọi là chạy theo lịch khi có bằng chứng. Nếu thiếu, dùng ví dụ minh họa có nhãn.'
  },
  {
    id: 'w50', type: 'levels', act: 'V', at: 126, title: 'W50 · Bốn mức dịch vụ',
    goal: 'Chủ động',
    headline: 'Một gói creative tuần, bốn cách giao',
    levels: [
      { name: 'Done By You', make: 'Bạn', approve: 'Bạn', run: 'Bạn' },
      { name: 'Do With You', make: 'Bạn và chúng tôi', approve: 'Bạn', run: 'Bạn' },
      { name: 'Done For You', make: 'Chúng tôi', approve: 'Bạn', run: 'Bàn giao cho bạn' },
      { name: 'Done Without You', make: 'Chúng tôi', approve: 'Bạn, tại các điểm duyệt', run: 'Chúng tôi', target: true }
    ],
    notes: 'P06. Đặt bốn mức cạnh nhau qua quyền duyệt, trách nhiệm bàn giao và vận hành.\nKhông biến thành bảng giá.'
  },

  /* ================= VI · THE MACHINE · 130–150 ================= */
  {
    id: 'act6', type: 'act', act: 'VI', at: 130, title: 'Chapter VI',
    vi: 'Bên trong một cỗ máy Agent hoàn chỉnh',
    question: 'Tôi có tự xây được không?',
    notes: 'Khóa bản chiếu Signature Challenge ở phút 125.\nChương này mở nắp cỗ máy: từ khái niệm cơ bản nhất, tới niềm tin "tôi xây được, từng bước", tới người dẫn đường.'
  },
  {
    id: 'reveal', type: 'reveal', act: 'VI', at: 130, title: 'W49 · Công bố Signature Challenge',
    goal: 'Cao trào, tin cậy',
    kicker: 'Signature Challenge',
    headline: 'Từ đề bài đến đầu ra',
    notes: 'Mở brief cạnh kết quả. Chỉ mở phần đã duyệt; gọi đúng tình trạng phần còn lại.\nKiểm hành động của landing page và đối chiếu nguồn. P07.\nCâu chuyển: "Đây là đầu ra. Giờ mở nắp cỗ máy làm ra nó."'
  },
  {
    id: 'machine', type: 'machine', act: 'VI', at: 136, title: 'Cỗ máy Agent · chín bộ phận',
    goal: 'Hiểu',
    headline: 'Bên trong một cỗ máy Agent',
    parts: [
      { name: 'Model', vi: 'Bộ não', does: 'Đọc, hiểu và viết. Chỉ làm khi được hỏi.' },
      { name: 'Instructions', vi: 'Lời giao việc', does: 'Vai trò, quy tắc và thế nào là đạt.' },
      { name: 'Context', vi: 'Dữ liệu của bạn', does: 'Tài liệu, sản phẩm, khách hàng.' },
      { name: 'Tools', vi: 'Đôi tay', does: 'Tìm web, đọc file, mở bảng tính, gửi email.' },
      { name: 'Loop', vi: 'Vòng lặp', does: 'Lên kế hoạch, làm, tự xem lại, làm tiếp.', tag: 'Từ đây, nó thành Agent.', key: true },
      { name: 'Memory', vi: 'Trí nhớ', does: 'Nhớ điều đã học qua mỗi lần chạy.' },
      { name: 'Checks', vi: 'Kiểm tra', does: 'Thử trên ca thật, chấm đạt hay chưa.' },
      { name: 'Approval', vi: 'Điểm duyệt', does: 'Người có quyền quyết định ở đúng chỗ.' },
      { name: 'Operations', vi: 'Vận hành', does: 'Chạy theo lịch, nhiều Agent phối hợp.' }
    ],
    line: 'Chín bộ phận. Ráp từng cái một.',
    notes: 'Mỗi bước hé một bộ phận, nói một câu bằng lời thường, không đi vào công cụ hay cài đặt.\nBa bộ phận đầu là thứ ai cũng đã dùng khi chat với AI. Bộ phận 05 là chỗ đổi chất: AI tự làm tiếp tới khi xong.\nNối lại cảnh trước: 07 và 08 là các điểm duyệt đã thấy ở Chapter III và V.\nChỉ nói cỗ máy W49 có bộ phận nào khi đã kiểm.'
  },
  {
    id: 'path', type: 'path', act: 'VI', at: 141, title: 'Lộ trình tự xây',
    goal: 'Tin mình làm được',
    headline: 'Bạn có thể tự xây. Từng bước một.',
    steps: [
      'Chọn một việc thật',
      'Viết lời giao việc',
      'Nối dữ liệu của bạn',
      'Thêm một công cụ',
      'Chạy trọn một vòng',
      'Thử ca thật, sửa lỗi',
      'Dùng mỗi tuần'
    ],
    note: 'Mỗi bậc là một kỹ năng học được.',
    notes: 'Mỗi bậc ráp thêm bộ phận của cỗ máy vừa xem. Không dạy cách làm ở đây: chỉ cho thấy đường đi có thật và có thứ tự.\nBắt đầu bằng một việc nhỏ của chính mình, không phải cả hệ thống.'
  },
  {
    id: 'honest', type: 'statement', act: 'VI', at: 144, title: 'Câu chốt · Học và thử',
    goal: 'Tỉnh táo',
    lines: [
      { text: 'Ai cũng tự xây được.' },
      { text: 'Nhưng không ai xây đúng ngay lần đầu.', soft: true },
      { text: 'Cần <em>học</em> và <em>thử</em> nghiêm túc.' }
    ],
    notes: 'Nói thật: bản đầu sẽ lạc đề, thiếu dữ liệu hoặc ra kết quả chưa dùng được. Sửa được, nhưng phải có phương pháp và thời gian.\nKhông dọa, không hứa nhanh.'
  },
  {
    id: 'coach', type: 'example', act: 'VI', at: 145, title: 'Minh chứng của người trình bày',
    goal: 'Tin cậy',
    headline: 'Những cỗ máy đã xây và đang chạy',
    slots: [
      { title: 'Sản phẩm đã phát hành', hint: 'Sản phẩm thật của người trình bày, có tên và đường dẫn', kind: 'page' },
      { title: 'Cỗ máy đang chạy hằng ngày', hint: 'Một Agent người trình bày đang vận hành, có bằng chứng', kind: 'recording' }
    ],
    notes: 'Để sản phẩm tự nói. Không tự giới thiệu, không mời học, không gọi mình là thầy.\nChỉ đưa lên khi có minh chứng đã duyệt. Ô trống hiện "chờ ví dụ thật"; nếu thiếu thì bỏ qua cảnh này.'
  },
  {
    id: 'promise', type: 'promise', act: 'VI', at: 147, title: 'Câu chốt · 2027',
    goal: 'Cấp thiết',
    lines: ['2027: năm xây Agent.', 'Đừng để 2028 bỏ lại bạn.'],
    notes: 'Câu chốt cả buổi: 2027 là năm quan trọng nhất để xây Agent. Nói xong thì dừng, không mời gọi gì thêm.\nĐầu mối liên hệ chỉ hiện khi SHOW.contact trong scenes.js đã được điền.'
  },
  {
    id: 'qa', type: 'statement', act: 'VI', at: 148, title: 'Hỏi đáp và kết',
    goal: 'Quan hệ',
    lines: [
      { text: 'Hỏi đáp' }
    ],
    notes: 'Giữ 150 là mốc đóng. Trả lời đúng câu được hỏi, không chuyển sang mời học hay chào dịch vụ.'
  }
];
