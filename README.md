# 🦆 Đua Vịt Happy Hour

Minigame đua vịt: nhập danh sách tên, mỗi người một con vịt, 3 con về đích đầu tiên là top 3.
Hai chế độ: **Host** mở phòng và điều khiển, **Join** vào xem trên máy của mình. Không cần build.

## Cài đặt Firebase (làm một lần)

1. Vào https://console.firebase.google.com, tạo project mới (gói Spark miễn phí, không cần Google Analytics).
2. **Realtime Database**: tạo database, chọn khu vực Singapore, chế độ **locked**.
3. Tab **Rules** của database: dán nội dung `database.rules.json` rồi bấm **Publish** (không cần sửa gì).
4. **Authentication**: bật phương thức đăng nhập **Google**.
5. **Authentication → Settings → Authorized domains**: thêm `vungn.github.io`.
6. **Project settings → Your apps**: thêm một **Web app**, sao chép `firebaseConfig`.
7. Dán vào `firebase-config.js`, kiểm tra có dòng `databaseURL`, rồi commit và push.

Khi `firebase-config.js` là `null`, game chạy ở chế độ một máy.

## Cách chơi

**Host**

1. Bấm **Host: mở phòng** và đăng nhập Google.
2. Dán danh sách tên (mỗi dòng một người, 3–60 người), bấm **Sẵn sàng**.
3. Gửi link mời hoặc mã phòng cho mọi người kiểm tra tên.
4. Chọn thời gian đua rồi bấm **Xuất phát!**
5. Chơi xong bấm **Đua ván mới**.

**Join:** mở link mời, hoặc nhập mã phòng rồi bấm **Join: vào xem**. Không cần đăng nhập.

**🏁 Bảng xếp hạng** cho xem thứ tự về đích. **📜 Lịch sử** cho host xem lại và xoá các ván mình đã đua.

## Lưu ý

- Ai có mã phòng đều xem được danh sách tên trong phòng. Nên dùng biệt danh nếu cần.
- Bất kỳ tài khoản Google nào cũng mở được phòng.
- Gói Spark cho tối đa 100 kết nối cùng lúc, mỗi tab đang mở tính một kết nối.
