# Portfolio Gia sư IELTS

Trang portfolio một trang (one-page), phong cách học thuật – hiện đại, có hiệu ứng gradient động, dùng để giới thiệu bản thân khi đi dạy kèm.

## Cấu trúc file

```
portfolio/
├── index.html   ← khung trang (không cần sửa)
├── style.css    ← giao diện, màu sắc, hiệu ứng (không cần sửa)
├── script.js    ← TOÀN BỘ nội dung của bạn nằm ở đây (bạn sẽ sửa file này)
├── profile.jpg  ← ảnh đại diện của bạn (bạn tự thêm vào)
└── README.md
```

## Cách chỉnh sửa nội dung

Mở file **`script.js`**, sửa các giá trị trong object `CONFIG` ở đầu file:

- `profile`: tên, tuổi, số điện thoại, địa chỉ, trường, ngành, GPA, giới thiệu bản thân, hoạt động ngoại khoá.
- `stats`: 4 con số nổi bật (số năm kinh nghiệm, số học sinh, band điểm cải thiện trung bình...).
- `subjects`: các môn/dạng bài bạn dạy.
- `timeline`: các cột mốc trong quá trình giảng dạy.
- `videos`: danh sách video hướng dẫn — dán link YouTube thật vào `url`.
- `hallOfFame`: học sinh tiêu biểu, điểm trước/sau và một câu cảm nhận.
- `contact`: email, số điện thoại, Zalo, Facebook/Fanpage.

Mỗi mục đều có thể thêm/bớt bằng cách copy một dòng `{ ... }` trong mảng và sửa nội dung — giao diện sẽ tự động cập nhật, không cần đụng đến HTML/CSS.

Nội dung hồ sơ, phương châm dạy học và các trải nghiệm giảng dạy đã được điền theo thông tin bạn cung cấp. Các chỗ còn `[ ]` là placeholder cần bạn tự bổ sung:

- `profile.gpa` — điền GPA nếu muốn hiển thị (nếu không muốn hiện GPA, xoá luôn dòng `["GPA", CONFIG.profile.gpa],` trong `script.js`).
- `videos` — hiện đang là 3 video mẫu, thay `url` bằng link YouTube thật và `title`/`desc` cho đúng nội dung video của bạn (nếu chưa có video, có thể xoá cả mục `<section id="videos">` trong `index.html`).
- `contact` → `Facebook` — điền link Fanpage/Facebook cá nhân nếu muốn hiển thị.

## Thêm ảnh đại diện

Đặt một file ảnh tên **`profile.jpg`** vào cùng thư mục với `index.html`. Nếu muốn dùng tên khác, sửa dòng `photo: "profile.jpg"` trong `script.js` cho khớp tên file.

## Xem thử trên máy

Chỉ cần mở `index.html` bằng trình duyệt (double-click là được). Muốn mượt hơn (auto-reload khi sửa file), có thể dùng extension "Live Server" của VS Code.

## Đưa lên GitHub Pages (miễn phí)

1. Tạo một repository mới trên GitHub, ví dụ đặt tên `portfolio` (Public).
2. Upload 4 file (`index.html`, `style.css`, `script.js`, `profile.jpg`) lên repo đó — có thể kéo-thả trực tiếp trên giao diện web GitHub (nút "Add file" → "Upload files"), hoặc dùng Git:
   ```bash
   git init
   git add .
   git commit -m "Portfolio đầu tiên"
   git branch -M main
   git remote add origin https://github.com/<username>/portfolio.git
   git push -u origin main
   ```
3. Vào repo trên GitHub → **Settings** → mục **Pages** (bên trái).
4. Ở phần "Build and deployment", chọn **Source: Deploy from a branch**, **Branch: main**, thư mục **/ (root)** → **Save**.
5. Sau khoảng 1–2 phút, trang sẽ có địa chỉ dạng:
   `https://<username>.github.io/portfolio/`

Mỗi lần bạn cập nhật nội dung trong `script.js` và push lên GitHub, trang sẽ tự động cập nhật theo (có thể mất vài phút để build lại).

## Ghi chú thiết kế

- Font chữ: **Fraunces** (tiêu đề, có nét serif học thuật) + **Inter** (nội dung) + **IBM Plex Mono** (số liệu/nhãn).
- Thanh dải màu bên trái (violet → coral → amber) lấp đầy dần khi cuộn trang — tượng trưng cho hành trình tăng band điểm từ thấp lên cao, cũng chính là "hiệu ứng gradient động" bạn yêu cầu.
- Mục Hall of Fame dùng thanh tiến trình tương tự để thể hiện điểm trước/sau của từng học sinh.
- Toàn bộ hiệu ứng chuyển động tôn trọng cài đặt "giảm hiệu ứng chuyển động" (`prefers-reduced-motion`) của trình duyệt.
