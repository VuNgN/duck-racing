# 🦆 Đua Vịt Happy Hour

Minigame đua vịt: nhập danh sách tên, mỗi người một con vịt, 3 con về đích đầu tiên là top 3.
Một chủ trò điều khiển, mọi người xem trên máy của mình. Không cần build.

## Cài đặt Firebase (làm một lần)

1. Vào https://console.firebase.google.com, tạo project mới (gói Spark miễn phí, không cần Google Analytics).
2. **Realtime Database**: tạo database, chọn khu vực Singapore, chế độ **locked**.
3. Tab **Rules** của database: dán nội dung `database.rules.json`, thay **tất cả** các chỗ `EMAIL_CHU_TRO@gmail.com`
   bằng Gmail của chủ trò, rồi bấm **Publish**. Không cần commit email này lên repo.
4. **Authentication**: bật phương thức đăng nhập **Google**.
5. **Authentication → Settings → Authorized domains**: thêm `vungn.github.io`.
6. **Project settings → Your apps**: thêm một **Web app**, sao chép `firebaseConfig`.
7. Dán vào `firebase-config.js` (thay `null`), kiểm tra có dòng `databaseURL`, rồi commit và push.

Khi `firebase-config.js` còn là `null`, game chạy ở chế độ một máy.

## Cách chơi

1. Chủ trò mở trang, bấm **Chủ trò đăng nhập**.
2. Dán danh sách tên (mỗi dòng một người, 3–60 người), bấm **Sẵn sàng**.
3. Gửi link cho mọi người kiểm tra tên (người xem không cần đăng nhập).
4. Chọn thời gian đua rồi bấm **Xuất phát!**
   Bấm **🏁 Bảng xếp hạng** để xem thứ tự về đích của tất cả vịt.
5. Chơi xong bấm **Đua ván mới** để xoá danh sách trên máy chủ.

## Lịch sử đua

Chủ trò bấm **📜 Lịch sử** để xem lại hoặc xoá các ván đã đua. Chỉ chủ trò đọc được.

## Lưu ý

- Ai có link đều xem được danh sách tên đang chơi. Nên dùng biệt danh nếu cần.
- Gói Spark cho tối đa 100 kết nối cùng lúc, mỗi tab đang mở tính một kết nối.
