# 🦆 Đua Vịt

Minigame đua vịt: nhập danh sách tên, mỗi người một con vịt, 3 con về đích đầu tiên là top 3.
Hai chế độ: **Host** mở phòng và điều khiển, **Join** vào xem trên máy của mình. Không cần build.

## Cài đặt Firebase (làm một lần)

1. Vào https://console.firebase.google.com, tạo project mới (gói Spark miễn phí, không cần Google Analytics).
2. **Realtime Database**: tạo database, chọn khu vực Singapore, chế độ **locked**.
3. Tab **Rules** của database: dán nội dung `database.rules.json` rồi bấm **Publish** (không cần sửa gì).
4. **Authentication**: bật phương thức đăng nhập **Google** (cho host) và **Anonymous** (cho người chơi tự điền tên).
5. **Authentication → Settings → Authorized domains**: thêm `vungn.github.io`.
6. **Project settings → Your apps**: thêm một **Web app**, sao chép `firebaseConfig`.
7. Dán vào `firebase-config.js`, kiểm tra có dòng `databaseURL`, rồi commit và push.

Khi `firebase-config.js` là `null`, game chạy ở chế độ một máy.

## Cách chơi

**Host**

1. Bấm **Host: mở phòng** và đăng nhập Google.
2. Chọn kiểu chơi:
   - **📋 Host nhập danh sách:** dán danh sách tên (3–60 người), bấm **Sẵn sàng**. Người vào chỉ xem.
   - **🙋 Người chơi tự điền tên:** người vào điền tên để đua. Host xoá được tên bằng nút ✕.
3. Gửi link mời hoặc mã phòng cho mọi người.
4. Chọn thời gian đua rồi bấm **Xuất phát!**
5. Chơi xong bấm **Đua ván mới**.

**Join:** mở link mời, hoặc nhập mã phòng rồi bấm **Join: vào phòng**. Không cần đăng nhập Google.

## Đua có thử thách

Ở kiểu **Người chơi tự điền tên**, host đánh dấu **⚡ Có thử thách** trước khi xuất phát (ván từ 60 giây).
Trong khi đua có 3 đợt, mỗi đợt 6 giây: bấm nhanh, bắt vịt, tính nhẩm hoặc đèn xanh.
Vượt qua thì vịt được 🚀 tăng tốc hoặc 🌊 cưỡi sóng. Trượt không bị phạt.
Thử thách được chấm trên máy người chơi, nên chỉ phù hợp cho trò chơi vui.

Người chơi bấm **Rời phòng** thì tên được xoá khỏi danh sách đua. Đang đua thì chưa rời được, có top 3 là rời được.

Tạo phòng xong, màn hình chủ phòng hiện **mã QR**, mã phòng và link mời cho đến khi xuất phát.

**🏁 Bảng xếp hạng** cho xem thứ tự về đích. **📜 Lịch sử** cho host xem lại và xoá các ván mình đã đua.

## Lưu ý

- Ai có mã phòng đều xem được danh sách tên trong phòng. Nên dùng biệt danh nếu cần.
- Bất kỳ tài khoản Google nào cũng mở được phòng.
- Gói Spark cho tối đa 100 kết nối cùng lúc, mỗi tab đang mở tính một kết nối.
