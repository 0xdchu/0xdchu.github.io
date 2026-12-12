# Ứng dụng trình chiếu · THE AGENTIC ERA

Bản dựng khung (Phase 03, đề xuất). Có 41 cảnh theo [storyboard 150 phút](../04_storyboard/storyboard_150_min.md), gồm sáu thẻ mở chapter. Các ô ví dụ hiện là **bản dựng minh họa** (vẽ bằng HTML/CSS/SVG, gắn nhãn *Bản dựng minh họa*, không phải đầu ra thật); ví dụ thật được thay vào dần sau.

## Chạy

Mở `index.html` bằng Chrome hoặc Edge. Khi có ví dụ dạng trang (iframe) hoặc video, nên chạy qua máy chủ cục bộ:

```
python -m http.server 8000
```

rồi mở `http://localhost:8000/` từ thư mục này.

- **Cửa sổ khán giả** `index.html`: cửa sổ được chia sẻ trên Zoom. Sân khấu 1920×1080, tự co theo cửa sổ.
- **Cửa sổ người trình bày** `index.html?view=presenter` (phím `N`): ghi chú, cảnh tiếp theo, đồng hồ so với mốc kịch bản, xem trước màn hình khán giả, và bảng điều khiển Signature Challenge.

Hai cửa sổ đồng bộ với nhau khi mở trên cùng một trình duyệt.

## Phím tắt (cửa sổ khán giả)

| Phím | Việc |
|---|---|
| → Space PgDn | Bước tiếp theo (hé lộ dần), hết bước thì sang cảnh |
| ← PgUp | Lùi |
| G | Danh sách cảnh |
| N | Mở cửa sổ người trình bày |
| B hoặc . | Màn đen |
| F | Toàn màn hình |
| ↑ ↓ | Đổi số việc đến trong mô phỏng W36 |
| ? | Bảng phím tắt |

## Nguyên tắc trung thực đã cài sẵn

- Trạng thái đầu ra, giờ khởi chạy và đường dẫn của Signature Challenge **chỉ** do người điều phối nhập. Ứng dụng không tự suy ra hay giả lập tiến độ.
- Ở màn công bố, đầu ra chỉ có nút mở khi được đặt **Đã duyệt** và có đường dẫn `https://`. Các mục khác hiện đúng trạng thái: đang chạy, đang kiểm tra, lỗi hoặc đã rút khỏi phạm vi.
- Đề bài chỉ lên màn hình khi bấm **Đưa lên màn hình**. Đề bài dự phòng và đầu ra lấy từ bản ghi tổng duyệt được gắn nhãn riêng.
- Giờ khởi chạy là giờ người điều phối ghi nhận; sửa được theo giờ của workflow.
- Cửa sổ người trình bày cảnh báo khi còn trạng thái từ lần chạy trước.
- Gói mở rộng ẩn cho tới khi người trình bày bật.
- Liên hệ cuối chương trình không hiện cho tới khi `SHOW.contact` trong `scenes.js` được điền.
- Mỗi ví dụ có nhãn nguồn: Trực tiếp, Bản ghi chạy thật, Sản phẩm có sẵn, Mô phỏng hoặc Bản dựng minh họa. Bản dựng minh họa chỉ dùng thương hiệu, người và số liệu hư cấu.

## Thêm ví dụ

Chỉ cần sửa `scenes.js`. Đặt tệp vào `../08_assets/`, rồi thêm `media` và `evidence` vào slot tương ứng. Hướng dẫn và các kiểu `media` (image, compare, video, page) nằm ở đầu tệp. Chỉ gắn `evidence` khi nguồn và quyền trình chiếu đã được duyệt.

## Tệp

| Tệp | Vai trò |
|---|---|
| `index.html` | Khung trang |
| `scenes.js` | Nội dung: cảnh, lời dẫn, ghi chú, phạm vi Signature Challenge |
| `app.js` | Bộ chạy: điều hướng, hé lộ dần, đồng bộ hai cửa sổ, mô phỏng W36 |
| `style.css` | Hệ hình ảnh: nền tối, chữ lớn, một màu nhấn, đọc rõ qua Zoom |
| `mocks.js`, `mocks.css` | Bản dựng minh họa cho các ô ví dụ (`window.MOCKS`, gắn bằng `media: { type: 'mock', id }`) |

Trạng thái trình chiếu lưu trong trình duyệt (localStorage). Nút **Đặt lại toàn bộ** trong cửa sổ người trình bày xóa trạng thái trước buổi diễn.
