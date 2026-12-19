# Chính sách cookie

Bạn có thể đọc website công khai mà không cần đăng nhập. Khi mở trang đăng nhập hoặc đăng ký của bảng điều khiển, trình duyệt có thể lưu cookie xác thực và bảo mật ngay cả khi bạn chưa nhập thông tin.

## 1. Website công khai và bảng điều khiển

Trong lần truy cập mới vào trang chủ, Blog, Docs và Chính sách quyền riêng tư trên `signapse.cloud`, chúng tôi không ghi nhận các trang này tự đặt cookie hoặc ghi dữ liệu vào bộ nhớ cục bộ hay bộ nhớ phiên. Khi bạn đồng ý, website đo hiệu suất như mô tả ở mục 3.

Khi bạn truy cập `dashboard.signapse.cloud`, dịch vụ đăng nhập Clerk kết nối với `clerk.signapse.cloud`. Một số cookie đặt cho tên miền chung `signapse.cloud` có thể đi kèm yêu cầu tới cả website và bảng điều khiển. Những cookie chỉ dành cho `clerk.signapse.cloud` không được gửi trực tiếp tới trang chủ.

## 2. Cookie và bộ nhớ trình duyệt

Các mục dưới đây phục vụ xác thực hoặc bảo vệ truy cập. Thời hạn tính từ khi ghi hoặc cập nhật, có thể ngắn hơn tùy trình duyệt. Thời hạn lưu cookie không quyết định thời gian bạn được duy trì đăng nhập.

| Tên và bên đặt | Phạm vi và thời hạn | Mục đích và ảnh hưởng nếu chặn |
|---|---|---|
| `__client` · Clerk | `clerk.signapse.cloud` · tối đa khoảng 400 ngày | Giúp Clerk cấp thông tin xác thực phiên. Chặn có thể làm đăng nhập hoặc làm mới phiên thất bại. |
| `__client_uat` và `__client_uat_w5hlfVdT` · Clerk | `signapse.cloud` và tên miền con · tối đa khoảng 400 ngày | Giúp kiểm tra trạng thái phiên. Chặn có thể khiến trạng thái đăng nhập không đồng bộ. Hậu tố có thể khác theo cấu hình. |
| `__session` và `__session_w5hlfVdT` · Clerk | `dashboard.signapse.cloud` · tối đa khoảng 365 ngày từ lần ghi gần nhất | Xác thực yêu cầu sau đăng nhập. Mã xác thực bên trong có thời hạn ngắn hơn cookie và được làm mới. Chặn có thể làm bạn mất quyền truy cập phiên hiện tại. |
| `clerk_active_context` · Clerk | `dashboard.signapse.cloud` · phiên trình duyệt | Giúp Clerk xác định phiên đang hoạt động. Chặn có thể ảnh hưởng việc cập nhật phiên giữa các thẻ. |
| `__cf_bm` · Cloudflare | `clerk.signapse.cloud` · 30 phút không hoạt động | Phát hiện lưu lượng tự động. Chặn có thể dẫn tới kiểm tra bảo mật bổ sung. |
| `_cfuvid` · Cloudflare | `clerk.signapse.cloud` · phiên trình duyệt | Phân biệt người dùng chung địa chỉ IP khi giới hạn yêu cầu. Chặn có thể khiến bạn bị tính chung giới hạn với người khác. |
| `__clerk_environment` · Clerk | Bộ nhớ cục bộ của `dashboard.signapse.cloud` · không có thời hạn tự hết của trình duyệt, đến khi bị thay thế hoặc xóa | Lưu cấu hình đăng nhập để dùng lại. Nếu xóa, trang có thể cần tải lại cấu hình. |

Tên cookie Clerk có thể mang hậu tố khác nhau. Trình duyệt từng dùng nhiều cấu hình đăng nhập có thể lưu nhiều biến thể cùng lúc.

**Cookie hiển thị của Signapse trên bảng điều khiển**

| Tên | Phạm vi và thời hạn | Mục đích và ảnh hưởng nếu chặn |
|---|---|---|
| `signapse-browser-time-zone` | `dashboard.signapse.cloud` · 365 ngày | Đồng bộ múi giờ trình duyệt để hiển thị thời gian theo giờ địa phương. Nếu không lưu, hãy xem múi giờ ghi bên cạnh thời gian hiển thị. |
| `sidebar_state` | `dashboard.signapse.cloud` · 7 ngày | Ghi nhớ lựa chọn mở hoặc thu gọn thanh bên. Nếu chặn, bạn có thể phải chọn lại khi tải trang. |

Bộ nhớ cục bộ không tự đi kèm yêu cầu mạng như cookie. Bạn có thể xóa riêng dữ liệu của từng trang trong trình duyệt.

## 3. Đo hiệu suất trên website và bảng điều khiển

Chỉ sau khi bạn đồng ý với nhóm phân tích và hiệu suất, Cloudflare Web Analytics mới nhận thông tin như địa chỉ trang, mã lượt tải, thời gian tải và thời điểm nội dung đầu tiên hiển thị qua `signapse.cloud/cdn-cgi/rum`. Quy tắc này áp dụng cả khi phép đo không đặt cookie riêng.

Nếu đã mở trang đăng nhập, trình duyệt có thể gửi kèm các cookie thuộc nhóm `__client_uat` ở mục 2 khi tải lại website và gửi số liệu tới cùng tên miền. Việc gửi kèm không cho biết bên nhận có dùng các cookie này để phân tích hay không.

Bảng điều khiển cũng chỉ gửi số liệu hiệu suất khi bạn đã đồng ý với nhóm này. Chúng tôi không ghi nhận cookie đo hiệu suất riêng trên trang Tổng quan.

## 4. Lựa chọn của bạn

Quy tắc của Signapse ở mọi quốc gia là chỉ dùng cookie không thiết yếu sau khi bạn chủ động đồng ý theo từng mục đích. Khi chưa chọn hoặc từ chối, chỉ cookie thiết yếu được phép dùng. Nếu bạn rút lại đồng ý, chúng tôi ngừng dùng cookie cho mục đích đó.

- **Ghi nhớ tùy chọn** giúp giữ cách hiển thị. Khi từ chối, bạn có thể cần chọn lại.
- **Phân tích hành vi và hiệu suất** giúp đánh giá cách sử dụng và tốc độ trang. Từ chối cookie đo lường không ảnh hưởng đến quyền đọc nội dung.

Signapse không dùng cookie quảng cáo hay tiếp thị lại. Chúng tôi không dùng dữ liệu hành vi để chọn người nhận hoặc cá nhân hóa email tiếp thị. Đồng ý nhận email và đồng ý về cookie là hai lựa chọn độc lập.

Khi được hỏi, chọn **Chấp nhận tất cả**, **Từ chối tất cả** hoặc **Tùy chỉnh** để bật từng nhóm rồi **Lưu lựa chọn**. Đóng mà chưa lưu giữ nguyên lựa chọn trước đó. Chúng tôi lưu quyết định, thời điểm và phiên bản thông tin bạn đã xem để thực hiện lựa chọn đó.

Bạn có thể mở **Cài đặt cookie** ở chân trang website, trên trang đăng nhập hoặc trong bảng điều khiển để đổi hoặc rút lại lựa chọn. Thay đổi có hiệu lực ngay trên cả website và bảng điều khiển trong cùng hồ sơ trình duyệt, kể cả các thẻ đang mở. Khi bạn tắt nhóm phân tích và hiệu suất, chúng tôi dừng thu thập và gửi số liệu. Trên trình duyệt hoặc thiết bị khác, bạn chọn riêng.

Trong phần quyền riêng tư của trình duyệt, tìm dữ liệu của `signapse.cloud` và các tên miền con để chặn hoặc xóa. Xóa cookie xác thực có thể khiến bạn đăng xuất. Xóa dữ liệu trên thiết bị không tự gửi yêu cầu rút lại đồng ý. Nếu cần hỗ trợ, liên hệ Customer Service qua [Afinance.verify@gmail.com](mailto:Afinance.verify@gmail.com) hoặc [0967743713](tel:+84967743713), nêu trang và mục đích liên quan. Xem [Chính sách quyền riêng tư](https://signapse.cloud/vi/privacy-policy).
