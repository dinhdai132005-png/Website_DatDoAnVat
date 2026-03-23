# Plan thiết kế frontend website đặt món ăn trực tuyến

## 1. Mục tiêu
Xây dựng giao diện frontend cho website đặt món ăn trực tuyến của nhà hàng đồ ăn nhanh, tập trung vào:
- Dễ xem món và đặt món nhanh.
- Trải nghiệm tốt trên mobile trước, sau đó tối ưu desktop.
- Giao diện rõ ràng, hấp dẫn, phù hợp ngành F&B.
- Hỗ trợ đầy đủ flow từ xem menu đến xác nhận đơn hàng.

## 2. Mục tiêu người dùng
- Khách truy cập mới muốn xem menu và giá nhanh.
- Khách quen muốn đặt lại món nhanh.
- Người dùng muốn tùy chọn size, topping, số lượng.
- Người dùng muốn kiểm tra giỏ hàng và hoàn tất thanh toán đơn giản.

## 3. Phạm vi frontend
### Giai đoạn 1
- Trang chủ
- Trang danh sách món ăn
- Trang chi tiết món ăn
- Giỏ hàng
- Trang checkout
- Trang theo dõi / xác nhận đơn hàng
- Responsive cho mobile, tablet, desktop

### Giai đoạn 2
- Đăng nhập / đăng ký
- Lịch sử đơn hàng
- Yêu thích món ăn
- Mã giảm giá
- Gợi ý món liên quan / combo

## 4. Cấu trúc trang
### 4.1 Trang chủ
Mục tiêu: tạo ấn tượng đầu tiên chuyên nghiệp, thể hiện rõ thương hiệu nhà hàng, giúp người dùng hiểu ngay sản phẩm chính, nhanh chóng khám phá món ăn và đi vào hành động đặt món.

#### Vai trò của trang chủ
Trang chủ không chỉ là nơi giới thiệu thương hiệu mà còn là landing page chuyển đổi. Người dùng khi truy cập lần đầu cần ngay lập tức hiểu được:
- Nhà hàng bán gì.
- Món chủ lực là gì.
- Chất lượng và điểm khác biệt nằm ở đâu.
- Cách đặt món có đơn giản hay không.
- Vì sao họ nên tiếp tục xem menu và đặt hàng ngay.

#### Nguyên tắc thiết kế cho trang chủ
- Thông điệp chính phải rõ ngay trong màn hình đầu tiên.
- Ảnh món ăn cần hấp dẫn, chuyên nghiệp, chân thực và tạo cảm giác ngon miệng.
- CTA phải nổi bật, dễ nhìn, xuất hiện đúng vị trí.
- Bố cục cần sạch, có nhịp điệu, không quá dày chữ.
- Nội dung phải cân bằng giữa hình ảnh thương hiệu và mục tiêu bán hàng.
- Trên mobile, người dùng phải có thể vào menu chỉ sau 1-2 thao tác.

#### Cấu trúc section đề xuất cho trang chủ

##### 1. Header / Top navigation
Mục tiêu: định hướng nhanh, tăng độ tin cậy và hỗ trợ truy cập các khu vực quan trọng.

Nội dung nên có:
- Logo thương hiệu.
- Menu điều hướng chính: Trang chủ, Thực đơn, Combo, Khuyến mãi, Theo dõi đơn, Liên hệ.
- Nút tìm kiếm nhanh.
- Biểu tượng giỏ hàng kèm số lượng món.
- Nút đăng nhập / tài khoản nếu có.
- CTA nổi bật: “Đặt món ngay” hoặc “Xem thực đơn”.

Yêu cầu UX:
- Header sticky khi cuộn để giữ khả năng điều hướng.
- Mobile dùng hamburger menu kết hợp icon giỏ hàng.
- Giỏ hàng phải luôn dễ tiếp cận.

##### 2. Hero section
Mục tiêu: truyền tải giá trị cốt lõi và thúc đẩy người dùng bắt đầu hành trình đặt món.

Nội dung chính:
- Headline mạnh, ngắn, dễ nhớ.
- Subheadline mô tả ngắn về chất lượng món ăn, tốc độ phục vụ, sự tiện lợi khi đặt online.
- 1-2 CTA chính:
  - Xem thực đơn
  - Đặt món ngay
- Hình ảnh hero chất lượng cao: món chủ lực, combo nổi bật hoặc set món hấp dẫn.
- Thông tin hỗ trợ tạo niềm tin nhanh như:
  - Món bán chạy
  - Chuẩn bị nhanh
  - Nguyên liệu tươi
  - Phục vụ tại quầy / giao tận nơi

Gợi ý nội dung thể hiện:
- Thông điệp nên nhấn mạnh món ăn được chuẩn bị trực tiếp tại cửa hàng, không mang cảm giác marketplace.
- Có thể thêm nhãn nhỏ như “Best seller”, “Chuẩn bị nhanh”, “Hot hôm nay”.

Yêu cầu thiết kế:
- Bố cục 2 cột trên desktop: nội dung bên trái, hình ảnh bên phải.
- Trên mobile ưu tiên headline, CTA và ảnh món nổi bật.
- Hero phải đẹp ngay cả khi chưa cuộn trang.

##### 3. Quick category / Danh mục nổi bật
Mục tiêu: giúp người dùng vào nhanh nhóm món mình quan tâm.

Nội dung:
- Các chip hoặc card danh mục như: Burger, Gà rán, Pizza, Mì ý, Combo, Đồ uống, Tráng miệng.
- Mỗi danh mục có icon hoặc ảnh đại diện nhỏ.
- Có liên kết trực tiếp đến trang menu đã lọc sẵn.

Yêu cầu UX:
- Dễ bấm trên mobile.
- Hiển thị ít nhưng đủ nhóm chính, tránh quá nhiều lựa chọn gây rối.

##### 4. Best seller / Món bán chạy
Mục tiêu: đẩy người dùng đến những món có khả năng chuyển đổi cao nhất.

Nội dung:
- Tiêu đề section rõ ràng như “Món được chọn nhiều nhất” hoặc “Best seller hôm nay”.
- 4-8 card món nổi bật.
- Mỗi card nên có:
  - Ảnh món
  - Tên món
  - Mô tả ngắn 1 dòng
  - Giá bán
  - Tag nổi bật nếu có: bán chạy, mới, cay nhẹ, tiết kiệm
  - Nút xem chi tiết hoặc thêm vào giỏ

Yêu cầu thiết kế:
- Card món cần đồng nhất, sạch và ưu tiên ảnh.
- Giá và CTA phải nhìn thấy ngay không cần đọc nhiều.

##### 5. Combo / Ưu đãi nổi bật
Mục tiêu: tăng giá trị đơn hàng trung bình và làm nổi bật các lựa chọn tiết kiệm.

Nội dung:
- Banner hoặc card combo nổi bật.
- Thông tin giá gốc, giá ưu đãi, phần tiết kiệm.
- Mô tả ngắn thành phần combo.
- CTA dẫn tới trang combo hoặc thêm combo vào giỏ.

Yêu cầu UX:
- Không trình bày quá rối như poster khuyến mãi offline.
- Tập trung 1-3 ưu đãi chính thay vì quá nhiều chương trình cùng lúc.

##### 6. Brand story / Điểm khác biệt thương hiệu
Mục tiêu: xây dựng cảm nhận chuyên nghiệp và tăng độ tin cậy.

Nội dung:
- Giới thiệu ngắn về thương hiệu.
- Những điểm khác biệt cốt lõi, ví dụ:
  - Chế biến tại cửa hàng
  - Quy trình chuẩn, nhanh và ổn định
  - Nguyên liệu được chọn lọc
  - Hương vị đặc trưng
- Có thể dùng icon + text ngắn để truyền đạt.

Lưu ý nội dung:
- Phần này nên ngắn gọn, không kể chuyện quá dài.
- Tập trung vào điều khách hàng quan tâm: ngon, sạch, nhanh, đáng tin.

##### 7. Quy trình đặt món
Mục tiêu: làm rõ trải nghiệm đặt món online là đơn giản, nhanh chóng.

Nội dung:
- Trình bày 3-4 bước ngắn gọn:
  1. Chọn món
  2. Xác nhận đơn
  3. Cửa hàng chuẩn bị món
  4. Nhận tại quầy hoặc giao đến nơi

Yêu cầu thiết kế:
- Dùng icon minh họa đơn giản.
- Ngôn ngữ ngắn, dễ hiểu.
- Trình bày thành stepper hoặc card ngang.

##### 8. Món mới / Gợi ý theo mùa
Mục tiêu: tạo cảm giác website luôn có cập nhật mới và khuyến khích quay lại.

Nội dung:
- 3-6 món mới hoặc sản phẩm đang được đẩy.
- Tag “Mới”, “Theo mùa”, “Giới hạn”.
- CTA khám phá thêm.

##### 9. Review / Social proof
Mục tiêu: tăng niềm tin với người dùng mới.

Nội dung:
- Đánh giá ngắn từ khách hàng.
- Điểm rating trung bình nếu có.
- Trích dẫn về chất lượng món, tốc độ phục vụ, trải nghiệm đặt hàng.
- Có thể kèm avatar hoặc tên viết tắt để tăng cảm giác thật.

Yêu cầu trình bày:
- Không quá dài.
- Ưu tiên 3-5 review chất lượng thay vì quá nhiều.

##### 10. CTA cuối trang
Mục tiêu: chốt hành động sau khi người dùng đã xem đủ thông tin.

Nội dung:
- Một thông điệp rõ ràng, ví dụ: “Sẵn sàng chọn món cho bữa ăn của bạn?”
- Nút CTA chính: “Xem thực đơn”
- Nút CTA phụ: “Đặt món ngay” hoặc “Xem combo ưu đãi”

Yêu cầu thiết kế:
- Section này phải nổi bật hơn nền chung.
- Nội dung ngắn và tập trung vào hành động.

##### 11. Footer
Mục tiêu: hoàn thiện thông tin thương hiệu và hỗ trợ điều hướng phụ.

Nội dung nên có:
- Logo / tên thương hiệu.
- Mô tả ngắn.
- Địa chỉ cửa hàng.
- Số điện thoại.
- Giờ mở cửa.
- Link chính sách nếu có.
- Link mạng xã hội.
- Các liên kết nhanh đến menu, combo, theo dõi đơn.

#### Nội dung ưu tiên hiển thị ở nửa trên trang (above the fold)
Đây là phần quan trọng nhất vì quyết định người dùng có tiếp tục hay không. Cần ưu tiên:
- Logo và điều hướng rõ ràng.
- Headline thể hiện rõ nhà hàng bán gì.
- Một mô tả ngắn tạo cảm giác tin cậy và hấp dẫn.
- CTA chính để vào menu.
- Hình ảnh món chủ lực thật đẹp.
- Dấu hiệu social proof hoặc USP ngắn.

#### Các thành phần UI cần chuẩn bị riêng cho trang chủ
- Header desktop
- Header mobile
- Hero content block
- Hero image block
- CTA primary / secondary
- Category chip / category card
- Product card featured
- Combo banner
- USP icon list
- Steps section
- Review card
- CTA banner cuối trang
- Footer

#### Tiêu chí đánh giá một trang chủ tốt
- Trong 5 giây đầu, người dùng hiểu ngay website bán gì.
- Trong 10 giây đầu, người dùng thấy món hấp dẫn và biết bấm vào đâu.
- Trang tạo cảm giác thương hiệu đáng tin, sạch, hiện đại.
- Tỷ lệ chuyển từ trang chủ sang trang menu cao.
- Trên mobile vẫn đọc tốt, bấm dễ và không rối.

#### Copy mẫu đề xuất cho trang chủ
Lưu ý: phần copy dưới đây là khung nội dung mẫu để định hướng thiết kế và triển khai. Khi chốt thương hiệu cuối cùng có thể tinh chỉnh giọng văn cho phù hợp hơn.

##### A. Header / Điều hướng
Mục tiêu: ngắn gọn, rõ ràng, ưu tiên điều hướng và hành động đặt món.

Cấu trúc gợi ý:
- Logo: HoaKyFood
- Navigation:
  - Trang chủ
  - Thực đơn
  - Combo ưu đãi
  - Theo dõi đơn
  - Liên hệ
- CTA chính: Đặt món ngay
- CTA phụ hoặc icon: Giỏ hàng

Microcopy gợi ý:
- Nút chính: “Đặt món ngay”
- Nút phụ: “Xem thực đơn”
- Ô tìm kiếm placeholder: “Tìm burger, gà rán, combo..."
- Giỏ hàng empty state: “Chưa có món nào”
- Giỏ hàng có sản phẩm: “Bạn đang có 2 món trong giỏ”

Nguyên tắc nội dung:
- Tên menu ngắn, dễ hiểu.
- Không dùng quá nhiều mục ở thanh điều hướng.
- CTA phải rõ hành động mua hàng, không quá chung chung.

##### B. Hero section
Mục tiêu: tạo ấn tượng đầu tiên mạnh, làm rõ giá trị cốt lõi và dẫn người dùng vào menu.

Headline mẫu 1:
- Đặt món nhanh, thưởng thức món ngon chuẩn vị tại HoaKyFood

Headline mẫu 2:
- Món ăn nóng hổi, chuẩn bị tại quán, sẵn sàng cho bữa ăn của bạn

Subheadline mẫu 1:
- Khám phá thực đơn đồ ăn nhanh hấp dẫn với burger, gà rán, combo tiết kiệm và nhiều lựa chọn tiện lợi cho mọi bữa ăn.

Subheadline mẫu 2:
- Từ những món bán chạy đến combo tiết kiệm, mọi món đều được chuẩn bị trực tiếp tại cửa hàng HoaKyFood để đảm bảo trải nghiệm ngon miệng và ổn định.

CTA gợi ý:
- CTA chính: “Xem thực đơn”
- CTA phụ: “Khám phá combo”

USP ngắn đặt ngay dưới CTA:
- Chuẩn bị trực tiếp tại cửa hàng
- Món nóng, lên đơn nhanh
- Dễ chọn món, dễ đặt hàng

Badge / tag gợi ý:
- Best seller
- Hot hôm nay
- Combo tiết kiệm
- Món mới

##### C. Danh mục nổi bật
Tiêu đề mẫu:
- Chọn theo danh mục yêu thích
- Thực đơn đa dạng cho mọi khẩu vị

Mô tả ngắn mẫu:
- Tìm nhanh món bạn muốn với các nhóm món được sắp xếp rõ ràng, dễ lựa chọn.

Tên danh mục gợi ý:
- Burger
- Gà rán
- Pizza
- Mì ý
- Combo
- Đồ uống
- Tráng miệng

##### D. Best seller / Món bán chạy
Tiêu đề mẫu:
- Món bán chạy tại HoaKyFood
- Khách hàng chọn nhiều nhất

Mô tả ngắn mẫu:
- Những món được yêu thích nhất, phù hợp để bắt đầu nếu bạn chưa biết chọn gì.

Nội dung trên card món:
- Tên món
- Mô tả 1 dòng
- Giá bán
- Tag nếu có: “Bán chạy”, “Mới”, “Ưa thích”
- CTA: “Xem chi tiết” / “Thêm vào giỏ”

Mô tả món mẫu:
- Burger bò phô mai: “Thịt bò đậm vị, phô mai béo nhẹ, rau tươi cân bằng vị.”
- Gà rán giòn cay: “Lớp vỏ giòn rụm, cay vừa, phù hợp cho bữa ăn đầy hứng khởi.”
- Combo tiết kiệm 2 người: “Kết hợp món chính, món ăn kèm và đồ uống với mức giá hợp lý.”

##### E. Combo / Ưu đãi nổi bật
Tiêu đề mẫu:
- Combo tiết kiệm cho bữa ăn trọn vẹn
- Ưu đãi nổi bật hôm nay

Mô tả ngắn mẫu:
- Lựa chọn nhanh những combo được kết hợp sẵn để vừa ngon miệng vừa tối ưu chi phí.

CTA gợi ý:
- “Xem combo”
- “Chọn ưu đãi này”

Nội dung phụ có thể hiển thị:
- Tiết kiệm 15%
- Phù hợp cho 2 người
- Gồm món chính + món ăn kèm + đồ uống

##### F. Brand story / Điểm khác biệt
Tiêu đề mẫu:
- Vì sao khách hàng chọn HoaKyFood?
- Trải nghiệm đồ ăn nhanh chỉn chu từ món ăn đến cách phục vụ

Mô tả ngắn mẫu:
- HoaKyFood tập trung vào trải nghiệm đặt món đơn giản, món ăn được chuẩn bị trực tiếp tại cửa hàng và phục vụ nhanh cho nhu cầu ăn ngon mỗi ngày.

Các ý USP gợi ý:
- Chuẩn bị trực tiếp tại cửa hàng
- Quy trình phục vụ nhanh và ổn định
- Món ăn được chọn lọc theo khẩu vị dễ dùng
- Dễ đặt món cho cá nhân, bạn bè hoặc gia đình nhỏ

##### G. Quy trình đặt món
Tiêu đề mẫu:
- Đặt món dễ dàng chỉ với vài bước

Mô tả ngắn mẫu:
- Từ lúc chọn món đến khi hoàn tất đơn hàng, trải nghiệm được tối ưu để nhanh, rõ ràng và thuận tiện.

Nội dung step mẫu:
1. Chọn món yêu thích
2. Tùy chỉnh và thêm vào giỏ
3. Xác nhận thông tin đơn hàng
4. Cửa hàng chuẩn bị và giao / sẵn sàng nhận tại quầy

##### H. Món mới / Theo mùa
Tiêu đề mẫu:
- Món mới đáng thử
- Gợi ý hôm nay cho bạn

Mô tả ngắn mẫu:
- Cập nhật những lựa chọn mới để thực đơn luôn có cảm giác tươi mới và hấp dẫn.

Tag gợi ý:
- Mới ra mắt
- Giới hạn
- Đề xuất hôm nay

##### I. Review / Social proof
Tiêu đề mẫu:
- Khách hàng nói gì về HoaKyFood?
- Được yêu thích bởi nhiều khách hàng quay lại

Review mẫu:
- “Món lên nhanh, đóng gói gọn gàng và hương vị ổn định. Rất phù hợp cho bữa trưa bận rộn.”
- “Website dễ dùng, chọn món nhanh và combo khá hợp lý cho 2 người.”
- “Ấn tượng vì món ăn nhìn ngon, nhận hàng vẫn còn nóng và dễ ăn.”

##### J. CTA cuối trang
Tiêu đề mẫu:
- Sẵn sàng chọn món cho bữa ăn của bạn?
- Khám phá thực đơn và đặt món thật nhanh tại HoaKyFood

Mô tả ngắn mẫu:
- Xem ngay các món bán chạy, combo tiết kiệm và lựa chọn phù hợp cho bữa ăn hôm nay.

CTA gợi ý:
- “Xem thực đơn”
- “Đặt món ngay”

##### K. Footer
Mục tiêu: tạo cảm giác hoàn chỉnh, đáng tin cậy và hỗ trợ người dùng tìm thông tin nhanh.

Cấu trúc nội dung đề xuất:
- Cột 1: Logo + mô tả thương hiệu
- Cột 2: Liên kết nhanh
- Cột 3: Thông tin liên hệ
- Cột 4: Giờ hoạt động / mạng xã hội

Copy mẫu:
- Mô tả thương hiệu: “HoaKyFood mang đến trải nghiệm đặt món trực tuyến đơn giản, nhanh chóng với các món đồ ăn nhanh được chuẩn bị trực tiếp tại cửa hàng.”
- Nhóm liên kết nhanh:
  - Trang chủ
  - Thực đơn
  - Combo ưu đãi
  - Theo dõi đơn
  - Liên hệ
- Thông tin liên hệ:
  - Địa chỉ: [Điền địa chỉ cửa hàng]
  - Hotline: [Điền số điện thoại]
  - Email: [Điền email]
- Giờ hoạt động:
  - Mỗi ngày: 08:00 - 22:00
- Dòng chân trang:
  - “© HoaKyFood. All rights reserved.”

Nguyên tắc cho footer:
- Không quá dày thông tin.
- Ưu tiên thông tin thật sự hữu ích.
- Giữ khoảng trắng tốt để footer nhìn cao cấp và dễ đọc.

#### Ghi chú triển khai cho Header và Footer
- Header và Footer nên được xem là component dùng chung cho toàn website, không chỉ riêng trang chủ.
- Header cần ưu tiên điều hướng nhanh đến thực đơn và giỏ hàng.
- Footer cần giúp người dùng dễ tìm thông tin liên hệ, giờ hoạt động và các liên kết chính.
- Cả hai phần này cần có phiên bản desktop và mobile rõ ràng.

#### Nội dung homepage hoàn chỉnh đề xuất
Mục tiêu của phần này là tạo một bản nội dung mẫu ngắn gọn, rõ ràng, chuyên nghiệp và có thể dùng trực tiếp làm cơ sở cho thiết kế UI hoặc triển khai frontend.

##### 1. Header
- Logo: HoaKyFood
- Menu điều hướng:
  - Trang chủ
  - Thực đơn
  - Combo ưu đãi
  - Theo dõi đơn
  - Liên hệ
- CTA chính: Đặt món ngay
- Icon phụ: Tìm kiếm, Giỏ hàng

##### 2. Hero section
Nhãn phụ:
- Món ngon chuẩn bị tại cửa hàng

Headline:
- Đặt món nhanh, thưởng thức hương vị hấp dẫn tại HoaKyFood

Subheadline:
- Khám phá thực đơn đồ ăn nhanh với những món được chuẩn bị trực tiếp tại cửa hàng, dễ chọn, dễ đặt và phù hợp cho mọi bữa ăn trong ngày.

CTA:
- Nút chính: Xem thực đơn
- Nút phụ: Khám phá combo

USP ngắn dưới CTA:
- Chuẩn bị tại cửa hàng
- Món nóng, phục vụ nhanh
- Đặt món dễ dàng

##### 3. Danh mục nổi bật
Tiêu đề:
- Chọn món theo danh mục yêu thích

Mô tả:
- Tìm nhanh món bạn muốn với các nhóm món được sắp xếp rõ ràng, dễ lựa chọn.

Danh mục gợi ý:
- Burger
- Gà rán
- Pizza
- Mì ý
- Combo
- Đồ uống
- Tráng miệng

##### 4. Best seller
Tiêu đề:
- Món bán chạy tại HoaKyFood

Mô tả:
- Những lựa chọn được khách hàng yêu thích nhiều nhất, phù hợp để bắt đầu nếu bạn muốn chọn món nhanh.

Card món mẫu:
- Burger bò phô mai
  - Thịt bò đậm vị, phô mai béo nhẹ, rau tươi cân bằng vị.
  - Giá: 59.000đ
  - Tag: Bán chạy
  - CTA: Xem chi tiết

- Gà rán giòn cay
  - Lớp vỏ giòn rụm, vị cay vừa, phù hợp cho bữa ăn nhiều năng lượng.
  - Giá: 49.000đ
  - Tag: Ưa thích
  - CTA: Xem chi tiết

- Combo 2 người tiết kiệm
  - Kết hợp món chính, món ăn kèm và đồ uống với mức giá hợp lý.
  - Giá: 129.000đ
  - Tag: Tiết kiệm
  - CTA: Xem chi tiết

##### 5. Combo ưu đãi
Tiêu đề:
- Combo tiết kiệm cho bữa ăn trọn vẹn

Mô tả:
- Lựa chọn nhanh những set món được kết hợp sẵn để vừa ngon miệng vừa tối ưu chi phí.

Banner mẫu:
- Combo Gia đình
- Đầy đủ món chính, món ăn kèm và đồ uống cho nhiều người cùng thưởng thức.
- Tiết kiệm đến 15%
- CTA: Xem combo

##### 6. Điểm khác biệt thương hiệu
Tiêu đề:
- Vì sao khách hàng chọn HoaKyFood?

Mô tả ngắn:
- HoaKyFood tập trung vào trải nghiệm đặt món đơn giản, món ăn được chuẩn bị trực tiếp tại cửa hàng và phục vụ nhanh cho nhu cầu ăn ngon mỗi ngày.

Các điểm nổi bật:
- Chuẩn bị trực tiếp tại cửa hàng
- Quy trình phục vụ nhanh và ổn định
- Món dễ chọn, phù hợp nhiều khẩu vị
- Trải nghiệm đặt món rõ ràng, thuận tiện

##### 7. Quy trình đặt món
Tiêu đề:
- Đặt món dễ dàng chỉ với vài bước

Mô tả:
- Từ lúc chọn món đến khi hoàn tất đơn hàng, mọi thao tác đều được tối ưu để nhanh và rõ ràng.

Các bước:
1. Chọn món yêu thích
2. Tùy chỉnh và thêm vào giỏ
3. Xác nhận thông tin đơn hàng
4. Cửa hàng chuẩn bị món và giao / sẵn sàng nhận tại quầy

##### 8. Món mới hoặc gợi ý hôm nay
Tiêu đề:
- Gợi ý hôm nay cho bạn

Mô tả:
- Cập nhật những lựa chọn mới để thực đơn luôn hấp dẫn và có thêm nhiều trải nghiệm thú vị.

Nội dung mẫu:
- Burger gà sốt đặc biệt — Mới ra mắt
- Khoai lắc phô mai — Ăn kèm được yêu thích
- Trà chanh mát lạnh — Lựa chọn cân bằng vị cho bữa ăn

##### 9. Review khách hàng
Tiêu đề:
- Khách hàng nói gì về HoaKyFood?

Review mẫu:
- “Món lên nhanh, hương vị ổn định và rất phù hợp cho bữa trưa bận rộn.”
- “Website dễ dùng, chọn món nhanh và combo khá hợp lý cho 2 người.”
- “Món ăn nhìn hấp dẫn, nhận hàng vẫn còn nóng và dễ ăn.”

##### 10. CTA cuối trang
Tiêu đề:
- Sẵn sàng chọn món cho bữa ăn của bạn?

Mô tả:
- Xem ngay các món bán chạy, combo tiết kiệm và những lựa chọn phù hợp cho hôm nay.

CTA:
- Nút chính: Xem thực đơn
- Nút phụ: Đặt món ngay

##### 11. Footer
Cột 1 - Thương hiệu:
- HoaKyFood
- Trải nghiệm đặt món trực tuyến đơn giản, nhanh chóng với các món đồ ăn nhanh được chuẩn bị trực tiếp tại cửa hàng.

Cột 2 - Liên kết nhanh:
- Trang chủ
- Thực đơn
- Combo ưu đãi
- Theo dõi đơn
- Liên hệ

Cột 3 - Liên hệ:
- Địa chỉ: [Điền địa chỉ cửa hàng]
- Hotline: [Điền số điện thoại]
- Email: [Điền email]

Cột 4 - Thời gian hoạt động:
- Mỗi ngày: 08:00 - 22:00
- Theo dõi chúng tôi trên các nền tảng mạng xã hội

Dòng chân trang:
- © HoaKyFood. All rights reserved.

#### Ghi chú biên tập nội dung
- Giữ câu ngắn, rõ nghĩa, dễ quét mắt.
- Ưu tiên ngôn ngữ bán hàng tinh gọn thay vì mô tả dài.
- Mỗi section chỉ nên có 1 thông điệp chính.
- CTA nên thống nhất xuyên suốt: ưu tiên “Xem thực đơn” và “Đặt món ngay”.

#### Wireframe text đề xuất cho homepage
Mục tiêu của phần này là mô tả bố cục trang chủ theo thứ tự từ trên xuống dưới để designer và frontend có thể bám sát khi triển khai.

##### A. Cấu trúc tổng thể trang chủ
1. Header
2. Hero section
3. Danh mục nổi bật
4. Best seller
5. Combo ưu đãi
6. Điểm khác biệt thương hiệu
7. Quy trình đặt món
8. Gợi ý hôm nay / Món mới
9. Review khách hàng
10. CTA cuối trang
11. Footer

##### B. Wireframe text cho desktop

```text
[HEADER - sticky]
| Logo | Trang chủ | Thực đơn | Combo ưu đãi | Theo dõi đơn | Liên hệ | Search | Cart | [Đặt món ngay] |

[HERO SECTION]
| Badge: Món ngon chuẩn bị tại cửa hàng |
| H1: Đặt món nhanh, thưởng thức hương vị hấp dẫn tại HoaKyFood |
| Text: Khám phá thực đơn đồ ăn nhanh với những món được chuẩn bị trực tiếp tại cửa hàng... |
| [Xem thực đơn] [Khám phá combo] |
| USP: Chuẩn bị tại cửa hàng • Món nóng, phục vụ nhanh • Đặt món dễ dàng |
|                           Hero Image: món chủ lực / combo nổi bật                           |

[DANH MỤC NỔI BẬT]
| Title: Chọn món theo danh mục yêu thích |
| Text: Tìm nhanh món bạn muốn với các nhóm món được sắp xếp rõ ràng... |
| [Burger] [Gà rán] [Pizza] [Mì ý] [Combo] [Đồ uống] [Tráng miệng] |

[BEST SELLER]
| Title: Món bán chạy tại HoaKyFood |
| Text: Những lựa chọn được khách hàng yêu thích nhiều nhất... |
| [Card món 1] [Card món 2] [Card món 3] |
| [Card món 4] [Card món 5] [Card món 6] |

[COMBO ƯU ĐÃI]
| Banner lớn bên trái: Combo Gia đình / Tiết kiệm đến 15% / [Xem combo] |
| Card phụ bên phải: Combo 2 người |
| Card phụ bên phải: Combo ăn nhẹ |

[ĐIỂM KHÁC BIỆT THƯƠNG HIỆU]
| Title: Vì sao khách hàng chọn HoaKyFood? |
| Text ngắn giới thiệu |
| [Icon + USP 1] [Icon + USP 2] [Icon + USP 3] [Icon + USP 4] |

[QUY TRÌNH ĐẶT MÓN]
| Title: Đặt món dễ dàng chỉ với vài bước |
| [B1 Chọn món] -> [B2 Thêm vào giỏ] -> [B3 Xác nhận đơn] -> [B4 Nhận hàng] |

[GỢI Ý HÔM NAY / MÓN MỚI]
| Title: Gợi ý hôm nay cho bạn |
| [Card món mới 1] [Card món mới 2] [Card món mới 3] |

[REVIEW KHÁCH HÀNG]
| Title: Khách hàng nói gì về HoaKyFood? |
| [Review 1] [Review 2] [Review 3] |

[CTA CUỐI TRANG]
| Title: Sẵn sàng chọn món cho bữa ăn của bạn? |
| Text: Xem ngay các món bán chạy, combo tiết kiệm... |
| [Xem thực đơn] [Đặt món ngay] |

[FOOTER]
| Cột 1: Logo + mô tả |
| Cột 2: Liên kết nhanh |
| Cột 3: Liên hệ |
| Cột 4: Giờ hoạt động + mạng xã hội |
| Bottom bar: © HoaKyFood. All rights reserved. |
```

##### C. Wireframe text cho mobile

```text
[HEADER MOBILE]
| Logo | Search | Cart | Menu |

[HERO]
| Badge |
| H1 |
| Text ngắn |
| [Xem thực đơn] |
| [Khám phá combo] |
| Hero image |
| USP xếp dọc hoặc dạng chip |

[DANH MỤC NỔI BẬT]
| Title |
| Danh mục dạng scroll ngang |

[BEST SELLER]
| Title |
| Card món 1 |
| Card món 2 |
| Card món 3 |
| Nút xem thêm |

[COMBO ƯU ĐÃI]
| Banner combo chính |
| 1-2 combo phụ xếp dọc |

[ĐIỂM KHÁC BIỆT]
| Title |
| USP card 1 |
| USP card 2 |
| USP card 3 |
| USP card 4 |

[QUY TRÌNH ĐẶT MÓN]
| Step 1 |
| Step 2 |
| Step 3 |
| Step 4 |

[GỢI Ý HÔM NAY]
| Card món mới 1 |
| Card món mới 2 |

[REVIEW]
| Review slider hoặc card xếp dọc |

[CTA CUỐI TRANG]
| Title |
| Text |
| [Xem thực đơn] |
| [Đặt món ngay] |

[FOOTER]
| Logo + mô tả |
| Liên kết nhanh |
| Liên hệ |
| Giờ hoạt động |
| Mạng xã hội |
| Copyright |
```

##### D. Ghi chú layout cho từng khu vực
- Header nên có chiều cao gọn, sạch và luôn giữ CTA rõ ràng.
- Hero là khu vực quan trọng nhất, cần ưu tiên ảnh món lớn và headline mạnh.
- Danh mục nổi bật nên đặt sớm để người dùng vào menu nhanh.
- Best seller cần xuất hiện trước khi kể nhiều về thương hiệu để tăng chuyển đổi.
- Combo ưu đãi nên có visual nổi bật hơn card món thông thường.
- Phần thương hiệu và quy trình nên ngắn gọn, không chiếm quá nhiều chiều cao màn hình.
- CTA cuối trang cần đủ khác biệt để làm điểm chốt hành động.
- Footer nên thoáng, không quá dày chữ, tạo cảm giác cao cấp.

##### E. Gợi ý khoảng cách nội dung
- Khoảng cách giữa các section: rộng và rõ để tạo cảm giác thoáng.
- Hero và Best seller là 2 khu vực nên được đầu tư khoảng trắng nhiều hơn.
- Trên mobile, giảm bớt text và tăng khoảng cách giữa card để dễ bấm.

##### F. Gợi ý thứ tự ưu tiên khi triển khai UI
1. Header
2. Hero
3. Danh mục nổi bật
4. Best seller
5. Combo ưu đãi
6. CTA cuối trang
7. Footer
8. Các section hỗ trợ như review, brand story, quy trình

#### Spec chi tiết cho Header
Mục tiêu: tạo điều hướng rõ ràng, tăng độ tin cậy thương hiệu, giúp người dùng truy cập nhanh đến thực đơn và giỏ hàng ở mọi thời điểm.

##### 1. Vai trò của Header
Header là khu vực điều hướng chính của toàn website. Đây là thành phần xuất hiện lặp lại nhiều nhất nên cần:
- Nhất quán trên toàn bộ website.
- Rõ ràng, gọn gàng, dễ sử dụng.
- Luôn ưu tiên hành động chính là xem thực đơn và đặt món.
- Hỗ trợ tốt cả desktop lẫn mobile.

##### 2. Thành phần bắt buộc trong Header
- Logo thương hiệu HoaKyFood.
- Menu điều hướng chính.
- Nút hoặc icon tìm kiếm.
- Icon giỏ hàng kèm badge số lượng món.
- CTA chính: “Đặt món ngay” hoặc “Xem thực đơn”.
- Mobile menu button trên màn hình nhỏ.

##### 3. Cấu trúc Header desktop
Bố cục đề xuất:
- Bên trái: Logo.
- Ở giữa: Navigation menu.
- Bên phải: Search, Cart, CTA chính.

Thứ tự ưu tiên hiển thị:
1. Logo
2. Navigation
3. Cart
4. CTA chính
5. Search

Menu điều hướng đề xuất:
- Trang chủ
- Thực đơn
- Combo ưu đãi
- Theo dõi đơn
- Liên hệ

Lưu ý:
- Không nên đưa quá nhiều mục vào header.
- Nếu có thêm trang như Khuyến mãi, Giới thiệu, Blog thì nên cân nhắc đưa xuống footer hoặc gom trong menu mobile.

##### 4. Cấu trúc Header mobile
Bố cục đề xuất:
- Bên trái: Logo.
- Bên phải: Search icon, Cart icon, Menu icon.

Khi mở mobile menu:
- Hiển thị danh sách navigation theo chiều dọc.
- Hiển thị CTA nổi bật ở đầu hoặc cuối menu.
- Có thể hiển thị thêm thông tin ngắn như hotline hoặc giờ hoạt động.

Menu mobile nên có:
- Trang chủ
- Thực đơn
- Combo ưu đãi
- Theo dõi đơn
- Liên hệ
- Nút “Đặt món ngay”

##### 5. Hành vi của Header
- Header nên sticky khi người dùng cuộn trang.
- Khi ở đầu trang: header có thể thoáng hơn, nền trong hoặc nền nhẹ.
- Khi cuộn xuống: header chuyển sang nền đặc hơn, có shadow nhẹ để tăng độ tách lớp.
- Cart badge phải cập nhật theo số lượng món trong giỏ.
- CTA luôn khả dụng và dễ nhìn.

Trạng thái đề xuất:
- Default: nền sáng, gọn, sạch.
- Scrolled: nền trắng / kem, đổ bóng nhẹ.
- Hover menu item: đổi màu text hoặc thêm underline tinh tế.
- Active item: đánh dấu rõ để người dùng biết đang ở trang nào.

##### 6. Chi tiết UI cho từng thành phần trong Header

###### Logo
- Dễ nhận diện, không quá nhỏ.
- Có thể gồm icon + wordmark hoặc chỉ wordmark.
- Click vào logo sẽ quay về trang chủ.

###### Navigation item
- Text ngắn, dễ hiểu.
- Khoảng cách đều nhau.
- Trạng thái active cần rõ nhưng không quá nặng.

###### Search
- Desktop: có thể dùng icon hoặc ô search thu gọn.
- Mobile: ưu tiên icon để tiết kiệm không gian.
- Placeholder gợi ý: “Tìm burger, gà rán, combo...”

###### Cart
- Luôn hiển thị biểu tượng dễ nhận biết.
- Badge số lượng nằm ở góc trên icon.
- Khi hover hoặc click có thể mở mini-cart nếu triển khai sau.

###### CTA chính
- Nội dung ưu tiên: “Đặt món ngay” hoặc “Xem thực đơn”.
- Màu nổi bật hơn các thành phần khác.
- Kích thước vừa đủ để nổi bật nhưng không lấn át logo.

##### 7. Quy tắc spacing và layout cho Header
- Chiều cao desktop: gọn, thoáng, đủ cảm giác cao cấp.
- Chiều cao mobile: nhỏ hơn nhưng vẫn đảm bảo dễ bấm.
- Padding ngang đủ rộng trên desktop để giao diện thoáng.
- Khoảng cách giữa các icon và CTA phải đồng đều.
- Không để header quá cao làm mất diện tích hero.

##### 8. Nội dung và microcopy cho Header
- CTA chính: “Đặt món ngay”
- CTA phụ nếu có: “Xem thực đơn”
- Placeholder search: “Tìm burger, gà rán, combo...”
- Empty cart: “Chưa có món nào”
- Cart summary ngắn: “Bạn đang có 2 món trong giỏ”

##### 9. Responsive rules cho Header
- Desktop: hiển thị đầy đủ menu, CTA, search, cart.
- Tablet: có thể rút gọn search thành icon.
- Mobile: ẩn navigation thành drawer/menu panel.
- Trên mobile, giữ logo và cart là 2 thành phần dễ thấy nhất.

##### 10. Tiêu chí đánh giá Header tốt
- Người dùng nhìn vào là hiểu cách điều hướng ngay.
- CTA đặt món luôn rõ ràng.
- Giỏ hàng luôn dễ truy cập.
- Sticky nhưng không gây che nội dung hoặc cảm giác nặng giao diện.
- Trên mobile vẫn gọn, sạch và dễ thao tác bằng một tay.

#### Spec chi tiết cho Footer
Mục tiêu: hoàn thiện trải nghiệm cuối trang, tăng độ tin cậy thương hiệu, cung cấp thông tin liên hệ và hỗ trợ điều hướng phụ.

##### 1. Vai trò của Footer
Footer là nơi củng cố cảm nhận chuyên nghiệp của website. Footer tốt cần:
- Cho người dùng thấy website có thông tin rõ ràng, đáng tin cậy.
- Hỗ trợ truy cập nhanh đến các khu vực quan trọng.
- Cung cấp thông tin liên hệ, giờ hoạt động, địa chỉ.
- Là điểm kết thúc trang rõ ràng, gọn gàng và đẹp mắt.

##### 2. Thành phần bắt buộc trong Footer
- Logo hoặc tên thương hiệu HoaKyFood.
- Mô tả thương hiệu ngắn.
- Nhóm liên kết nhanh.
- Thông tin liên hệ.
- Giờ hoạt động.
- Liên kết mạng xã hội nếu có.
- Dòng copyright cuối trang.

##### 3. Cấu trúc Footer desktop
Bố cục đề xuất 4 cột:
- Cột 1: Logo + mô tả thương hiệu.
- Cột 2: Liên kết nhanh.
- Cột 3: Liên hệ.
- Cột 4: Giờ hoạt động + mạng xã hội.

Chi tiết từng cột:

###### Cột 1 - Thương hiệu
- Logo HoaKyFood.
- Mô tả ngắn 1-2 câu.

Copy gợi ý:
- “HoaKyFood mang đến trải nghiệm đặt món trực tuyến đơn giản, nhanh chóng với các món đồ ăn nhanh được chuẩn bị trực tiếp tại cửa hàng.”

###### Cột 2 - Liên kết nhanh
- Trang chủ
- Thực đơn
- Combo ưu đãi
- Theo dõi đơn
- Liên hệ

Nếu có thêm liên kết phụ:
- Chính sách giao hàng
- Chính sách thanh toán
- Điều khoản sử dụng

###### Cột 3 - Liên hệ
- Địa chỉ cửa hàng
- Hotline
- Email

Ví dụ trình bày:
- Địa chỉ: [Điền địa chỉ cửa hàng]
- Hotline: [Điền số điện thoại]
- Email: [Điền email]

###### Cột 4 - Thời gian hoạt động và mạng xã hội
- Giờ mở cửa mỗi ngày
- Facebook
- Instagram
- TikTok nếu có

Ví dụ:
- Mỗi ngày: 08:00 - 22:00
- Theo dõi chúng tôi trên các nền tảng mạng xã hội

##### 4. Cấu trúc Footer mobile
Thứ tự đề xuất:
1. Logo + mô tả
2. Liên kết nhanh
3. Liên hệ
4. Giờ hoạt động
5. Mạng xã hội
6. Copyright

Yêu cầu:
- Nội dung xếp dọc, khoảng cách rõ ràng.
- Link đủ lớn để dễ bấm.
- Không nhồi quá nhiều thông tin vào một khối.

##### 5. Hành vi và tương tác của Footer
- Link trong footer có trạng thái hover rõ ràng.
- Link mạng xã hội nên có icon hoặc text dễ nhận biết.
- Các thông tin liên hệ như hotline, email có thể click được trên mobile.
- Footer cần có khoảng cách đủ với CTA cuối trang để không bị dính thành một khối.

##### 6. Chi tiết UI cho từng thành phần trong Footer

###### Logo / tên thương hiệu
- Giữ kích thước vừa phải.
- Không nên quá nổi so với phần còn lại nhưng vẫn cần dễ nhận diện.

###### Mô tả thương hiệu
- Chỉ nên 1-2 câu.
- Nội dung tập trung vào lợi ích và tính chuyên nghiệp.

###### Link nhóm
- Sắp xếp rõ ràng, dễ quét mắt.
- Không dùng quá nhiều liên kết phụ nếu chưa cần thiết.

###### Thông tin liên hệ
- Trình bày thành từng dòng rõ ràng.
- Có thể thêm icon nhỏ để tăng khả năng quét.

###### Social links
- Chỉ để các nền tảng thật sự sử dụng.
- Không cần thêm quá nhiều icon nếu thương hiệu chưa hoạt động đầy đủ trên nhiều kênh.

##### 7. Quy tắc spacing và layout cho Footer
- Footer nên có nền tách biệt với phần nội dung chính.
- Padding trên dưới rộng để tạo cảm giác thoáng.
- Khoảng cách giữa các cột rõ ràng.
- Dòng copyright nên tách nhẹ bằng border top hoặc khoảng cách.

##### 8. Nội dung và microcopy cho Footer
Mô tả thương hiệu gợi ý:
- “HoaKyFood mang đến trải nghiệm đặt món trực tuyến đơn giản, nhanh chóng với các món đồ ăn nhanh được chuẩn bị trực tiếp tại cửa hàng.”

Nhãn nhóm nội dung gợi ý:
- Liên kết nhanh
- Liên hệ
- Giờ hoạt động
- Theo dõi chúng tôi

Dòng cuối trang:
- “© HoaKyFood. All rights reserved.”

##### 9. Responsive rules cho Footer
- Desktop: hiển thị 4 cột rõ ràng.
- Tablet: có thể chuyển 2 cột / 2 hàng.
- Mobile: xếp dọc theo thứ tự ưu tiên thông tin.
- Trên mobile, link và thông tin liên hệ phải dễ bấm, không sát nhau.

##### 10. Tiêu chí đánh giá Footer tốt
- Footer nhìn gọn, cao cấp, không bị cảm giác như danh sách link thô.
- Người dùng dễ tìm thấy thông tin liên hệ.
- Điều hướng phụ rõ ràng nhưng không cạnh tranh với header.
- Trên mobile vẫn dễ đọc và không quá dài.
- Kết thúc trang một cách chuyên nghiệp và đáng tin cậy.

#### Ghi chú chung khi triển khai Header và Footer
- Header và Footer cần thống nhất màu sắc, typography và spacing với toàn bộ homepage.
- Cả hai nên được build thành shared components cho toàn site.
- Header ưu tiên hành động; Footer ưu tiên thông tin và độ tin cậy.
- Không nên nhồi quá nhiều tính năng vào 2 khu vực này ở giai đoạn đầu.
- Nếu cần nâng cấp sau, có thể bổ sung mini-cart, account menu, newsletter hoặc social feed mà không ảnh hưởng cấu trúc chính.

#### Style direction cho homepage
Mục tiêu của phần này là định hướng thẩm mỹ tổng thể cho homepage theo hướng chuyên nghiệp, hiện đại, dễ tạo chuyển đổi và phù hợp với ngành đồ ăn nhanh. Đồng thời ưu tiên khả năng hiển thị tốt trên mobile trước, sau đó mở rộng đẹp và thoáng trên desktop.

##### 1. Tinh thần thiết kế tổng thể
Homepage nên mang cảm giác:
- Hiện đại
- Sạch sẽ
- Ngon mắt
- Năng động
- Dễ đặt món
- Đáng tin cậy

Ấn tượng người dùng nên nhận được khi vừa vào trang:
- Website rõ ràng, chuyên nghiệp.
- Hình ảnh món ăn hấp dẫn, có đầu tư.
- Điều hướng đơn giản, không rối.
- Màu sắc có năng lượng nhưng không chói.
- Thao tác đặt món nhanh và tự nhiên.

##### 2. Hướng visual tổng thể
Định hướng visual phù hợp:
- Tươi sáng, sạch và appetizing.
- Hình ảnh món ăn là trung tâm, không để graphic lấn át sản phẩm.
- Mảng màu lớn dùng có chủ đích để tạo điểm nhấn cho CTA, combo, tag nổi bật.
- Card bo góc vừa phải, hiện đại nhưng không quá mềm.
- Bóng đổ nhẹ, tinh tế, tránh hiệu ứng nặng hoặc quá “app-like”.

Không nên làm theo hướng:
- Quá nhiều màu cạnh tranh nhau.
- Quá nhiều icon trang trí không phục vụ nội dung.
- Quá dày text như poster quảng cáo offline.
- Dùng quá nhiều gradient mạnh gây cảm giác thiếu cao cấp.

##### 3. Bảng màu đề xuất
Phong cách màu nên lấy cảm hứng từ ngành F&B hiện đại:
- Primary: đỏ ấm hoặc đỏ cam để tạo năng lượng và thúc đẩy hành động.
- Secondary: vàng kem hoặc be sáng để tạo cảm giác ấm áp, thân thiện.
- Background: trắng ngà, kem rất nhạt hoặc trắng sạch để làm nền cho ảnh món.
- Text chính: xám đậm gần đen để dễ đọc.
- Text phụ: xám trung tính để tạo thứ bậc.
- Success: xanh lá vừa phải cho trạng thái thành công.
- Error: đỏ đậm rõ ràng cho cảnh báo.

Gợi ý phối màu:
- Nền chính: sáng và sạch.
- CTA chính: đỏ / đỏ cam.
- CTA phụ: nền sáng, viền nhẹ.
- Tag “Best seller”: đỏ hoặc cam nổi bật.
- Tag “Mới”: vàng ấm hoặc xanh lá nhẹ.
- Footer: nền đậm hơn phần thân trang để kết thúc giao diện chắc chắn hơn.

Nguyên tắc dùng màu:
- Dùng 1 màu chủ đạo mạnh và 1 màu phụ hỗ trợ là đủ.
- Không dùng quá nhiều màu rực trên cùng một màn hình.
- Các section có thể thay đổi nền sáng - hơi đậm xen kẽ để tạo nhịp điệu, nhưng vẫn phải đồng bộ.

##### 4. Typography direction
Phong cách chữ nên:
- Rõ ràng
- Chắc chắn
- Dễ đọc trên mobile
- Có cảm giác hiện đại, thân thiện

Định hướng phân cấp:
- H1: mạnh, ngắn, rõ, ưu tiên chuyển đổi.
- H2: rõ nội dung từng section, dễ quét.
- Body: ngắn gọn, thoáng, tránh đoạn văn dài.
- Caption / meta text: nhỏ hơn nhưng vẫn đủ tương phản.
- Giá tiền: đậm hơn body và dễ nhìn ngay.

Gợi ý cảm giác font:
- Heading: sans-serif hiện đại, chắc nét.
- Body: sans-serif tối ưu đọc lâu, đơn giản.

Nguyên tắc typography:
- Không dùng quá nhiều cỡ chữ khác nhau.
- Hero headline cần nổi bật nhất trang.
- Trên mobile, line-height thoáng để dễ đọc.
- Không dùng chữ quá mảnh trên nền ảnh hoặc nền màu.

##### 5. Hình ảnh và art direction
Hình ảnh là yếu tố quyết định cảm nhận chất lượng của homepage.

Định hướng ảnh món ăn:
- Ảnh thật, ánh sáng tốt, rõ texture món ăn.
- Món nhìn nóng, tươi, có độ hấp dẫn cao.
- Góc chụp nhất quán giữa các sản phẩm.
- Nền ảnh đơn giản để món ăn nổi bật.
- Ưu tiên ảnh crop gần vừa đủ để thấy được độ ngon của món.

Cho hero:
- Dùng 1 hình chủ lực thật mạnh.
- Có thể là món best seller hoặc combo đại diện cho thương hiệu.
- Không nên dùng collage quá nhiều hình nếu chưa xử lý tốt bố cục.

Cho product cards:
- Ảnh tỷ lệ đồng nhất.
- Cùng phong cách ánh sáng và hậu kỳ.
- Tránh ảnh chất lượng không đều giữa các card.

##### 6. Button direction
Button cần là thành phần thể hiện sự chuyên nghiệp và chuyển đổi.

Primary button:
- Dùng cho hành động chính như “Xem thực đơn”, “Đặt món ngay”.
- Màu nổi bật, tương phản tốt.
- Bo góc vừa phải.
- Kích thước đủ lớn để bấm tốt trên mobile.

Secondary button:
- Dùng cho hành động phụ như “Khám phá combo”, “Xem chi tiết”.
- Có thể dùng nền sáng, viền nhẹ hoặc text button rõ ràng.

Nguyên tắc:
- Không dùng quá nhiều kiểu button khác nhau.
- Hover state rõ ràng nhưng tinh tế.
- Disabled state phải nhìn được là không tương tác.
- Trên mobile, button full-width hoặc đủ rộng để dễ bấm.

##### 7. Card direction
Product card và content card nên mang cảm giác gọn, ngon mắt, dễ đọc.

Định hướng card:
- Nền sáng.
- Bo góc vừa phải.
- Shadow nhẹ hoặc border rất mảnh.
- Ảnh ở trên, nội dung ở dưới.
- Giá và CTA dễ thấy.

Card món ăn nên gồm:
- Ảnh món
- Tên món
- Mô tả rất ngắn
- Giá
- Tag nổi bật nếu có
- CTA

Card review nên:
- Sạch và nhẹ hơn card món.
- Tập trung vào nội dung review và tên người đánh giá.

Card USP / quy trình:
- Dùng icon đơn giản, text ngắn.
- Không cần quá nhiều trang trí.

##### 8. Layout direction cho desktop
Desktop cần tạo cảm giác rộng rãi, chỉn chu và cao cấp hơn mobile.

Nguyên tắc:
- Tận dụng chiều ngang để tạo bố cục thoáng.
- Hero nên có 2 cột rõ ràng: nội dung và hình ảnh.
- Section nên có max-width hợp lý để tránh kéo quá dài.
- Dùng grid ổn định cho card món và combo.
- Khoảng trắng giữa các section cần rõ để tạo nhịp thở.

Ưu tiên desktop:
- Hero đẹp, rộng, có visual mạnh.
- Danh mục nổi bật trình bày gọn và dễ quét.
- Best seller hiển thị nhiều card hơn mobile.
- Footer 4 cột rõ ràng.

##### 9. Layout direction cho mobile
Mobile là ưu tiên chính vì người dùng đặt món nhiều trên điện thoại.

Nguyên tắc:
- Nội dung phải vào thẳng trọng tâm.
- Điều hướng phải đơn giản.
- CTA luôn rõ, dễ bấm.
- Ảnh món vẫn phải hấp dẫn dù diện tích nhỏ.
- Section không quá dài hoặc quá nhiều text.

Ưu tiên mobile:
- Header gọn với logo, cart, menu.
- Hero hiển thị headline ngắn, CTA rõ, ảnh món nổi bật.
- Danh mục có thể scroll ngang.
- Product card xếp dọc hoặc 2 cột tùy độ rộng màn hình.
- CTA cuối trang nên full-width hoặc gần full-width.
- Footer xếp dọc, dễ chạm.

##### 10. Responsive strategy cho homepage
Nguyên tắc chung:
- Thiết kế mobile-first.
- Từ mobile mở rộng dần lên tablet và desktop.
- Không chỉ co giãn kích thước, mà cần thay đổi cách sắp xếp nội dung hợp lý.

Các điểm cần chú ý:
- Hero desktop là 2 cột, mobile chuyển thành 1 cột.
- Category desktop có thể là grid hoặc hàng ngang; mobile nên là scroll ngang.
- Best seller desktop hiển thị nhiều card; mobile nên giới hạn số card đầu và có nút xem thêm.
- Review desktop có thể là 3 card ngang; mobile nên slider hoặc xếp dọc.
- Footer desktop nhiều cột; mobile xếp thành từng nhóm rõ ràng.

##### 11. Spacing system và nhịp điệu thị giác
Homepage chuyên nghiệp thường khác ở khoảng trắng và nhịp bố cục.

Nguyên tắc spacing:
- Section lớn cần khoảng cách rõ ràng với nhau.
- Các block bên trong section cần liên kết chặt hơn section-to-section.
- Khoảng trắng quanh hero, combo banner và CTA cuối trang nên rộng hơn để tạo điểm nhấn.
- Trên mobile, giữ spacing gọn hơn nhưng vẫn thoáng đủ để không bị bí.

Nhịp điệu thị giác đề xuất:
- Hero lớn
- Category gọn
- Best seller nhiều nội dung hơn
- Combo banner nổi bật
- USP và quy trình ngắn, dễ quét
- Review nhẹ nhàng
- CTA cuối trang mạnh và rõ

##### 12. Phong cách chuyển động và tương tác
Animation nên nhẹ, nhanh và có mục đích.

Nên dùng:
- Hover nhẹ cho button và card.
- Fade / slide ngắn khi xuất hiện section.
- Sticky header chuyển trạng thái mượt.
- Cart badge cập nhật rõ ràng.

Không nên dùng:
- Animation chậm.
- Parallax nặng.
- Quá nhiều hiệu ứng làm giảm tốc độ hoặc gây rối.

##### 13. Ưu tiên hiển thị theo thiết bị

Trên mobile, ưu tiên:
- Header đơn giản
- Hero headline + CTA
- Danh mục nhanh
- Best seller
- Combo
- CTA cuối trang

Trên desktop, ưu tiên:
- Hero có visual mạnh
- Best seller grid đẹp
- Combo banner nổi bật
- USP và review bổ trợ cho độ tin cậy
- Footer nhiều thông tin nhưng vẫn thoáng

##### 14. Trạng thái UI cần thống nhất trên toàn homepage
- Hover state cho menu, button, card.
- Active state cho navigation.
- Loading skeleton cho card món nếu cần tải dữ liệu.
- Empty state gọn gàng cho các khu vực động.
- Disabled state rõ ràng cho nút hoặc món tạm hết.

##### 15. Tiêu chí đánh giá style direction thành công
- Nhìn vào thấy ngay đây là website đồ ăn nhanh hiện đại và đáng tin.
- Món ăn là trung tâm thị giác, không bị layout lấn át.
- CTA rõ ràng và nhất quán.
- Mobile dễ dùng, desktop thoáng và đẹp.
- Toàn trang có nhịp điệu, không bị rời rạc giữa các section.
- Header, hero, card, CTA và footer tạo thành một hệ thống giao diện đồng nhất.

#### Spec chi tiết cho từng section homepage
Mục tiêu của phần này là mô tả rõ vai trò, nội dung, thành phần UI, hành vi và ưu tiên responsive của từng section để designer và frontend có thể triển khai thống nhất.

##### 1. Hero section
Mục tiêu:
- Tạo ấn tượng đầu tiên mạnh.
- Giải thích ngay website bán gì.
- Dẫn người dùng vào hành động chính là xem thực đơn hoặc đặt món.

Thông điệp chính:
- Món ăn hấp dẫn, được chuẩn bị trực tiếp tại cửa hàng.
- Trải nghiệm đặt món nhanh, rõ ràng và tiện lợi.

Thành phần nội dung:
- Badge / eyebrow text.
- Headline chính.
- Subheadline ngắn.
- 1 CTA chính.
- 1 CTA phụ.
- Cụm USP ngắn.
- Hero image.

Yêu cầu nội dung:
- Headline nên ngắn, rõ và dễ nhớ.
- Subheadline chỉ nên 1-2 câu.
- USP là các cụm rất ngắn, quét nhanh được.
- Không nhồi quá nhiều ưu đãi trong hero.

Yêu cầu UI:
- Desktop: layout 2 cột, text bên trái, ảnh bên phải.
- Mobile: xếp 1 cột, text lên trước, ảnh xuống dưới.
- CTA chính nổi bật rõ hơn CTA phụ.
- Ảnh món phải là điểm nhấn thị giác mạnh nhất section.

Responsive priority:
- Mobile ưu tiên headline, CTA, ảnh món.
- Desktop ưu tiên cân bằng giữa text và visual.

Tiêu chí hoàn thành:
- Người dùng hiểu website bán gì ngay khi vào trang.
- CTA chính nhìn thấy ngay không cần cuộn.
- Ảnh hero đủ hấp dẫn để kéo người dùng ở lại.

##### 2. Danh mục nổi bật
Mục tiêu:
- Giúp người dùng đi nhanh vào nhóm món mình quan tâm.
- Rút ngắn thời gian từ trang chủ sang menu.

Thành phần nội dung:
- Section title.
- Mô tả ngắn.
- Danh sách category chip hoặc category card.

Danh mục gợi ý:
- Burger
- Gà rán
- Pizza
- Mì ý
- Combo
- Đồ uống
- Tráng miệng

Yêu cầu UI:
- Category nên dễ quét mắt, dễ bấm.
- Có icon hoặc hình minh họa đơn giản nếu cần.
- Trạng thái hover/active phải rõ.

Responsive priority:
- Mobile: ưu tiên scroll ngang hoặc chip list dễ chạm.
- Desktop: có thể hiển thị theo grid hoặc hàng ngang đều nhau.

Tiêu chí hoàn thành:
- Người dùng thấy ngay các nhóm món chính.
- Có thể chuyển sang menu theo category chỉ với một lần bấm.

##### 3. Best seller section
Mục tiêu:
- Đưa ra các món có tỷ lệ chuyển đổi cao nhất.
- Hỗ trợ người dùng chọn nhanh khi chưa biết ăn gì.

Thành phần nội dung:
- Section title.
- Mô tả ngắn.
- Grid card món nổi bật.
- CTA phụ nếu cần: “Xem toàn bộ thực đơn”.

Cấu trúc card món:
- Ảnh món.
- Tên món.
- Mô tả 1 dòng.
- Giá bán.
- Tag nổi bật.
- CTA: “Xem chi tiết” hoặc “Thêm vào giỏ”.

Yêu cầu UI:
- Ảnh món phải là điểm bắt mắt nhất card.
- Giá bán và CTA phải thấy nhanh.
- Card đồng nhất về kích thước và khoảng cách.

Responsive priority:
- Mobile: hiển thị 1 cột hoặc 2 cột tùy chiều rộng.
- Desktop: grid 3-4 cột tùy layout tổng thể.

Tiêu chí hoàn thành:
- Người dùng quét nhanh và hiểu món nào nổi bật.
- Card nhìn ngon mắt, không rối, dễ dẫn tới click.

##### 4. Combo ưu đãi section
Mục tiêu:
- Tăng giá trị đơn hàng trung bình.
- Tạo cảm giác chọn nhanh và tiết kiệm.

Thành phần nội dung:
- Title.
- Mô tả ngắn.
- 1 combo banner chính.
- 1-2 combo phụ nếu cần.
- CTA đến trang combo hoặc menu lọc theo combo.

Nội dung nên có:
- Tên combo.
- Mô tả ngắn thành phần.
- Mức tiết kiệm nếu có.
- CTA.

Yêu cầu UI:
- Banner combo nên khác card món thường để tạo điểm nhấn.
- Có thể dùng nền màu nhấn nhẹ.
- Không nên biến section này thành một poster khuyến mãi nhiều chữ.

Responsive priority:
- Mobile: 1 banner chính, các combo phụ xếp dọc.
- Desktop: 1 banner lớn + card phụ hoặc layout chia cột.

Tiêu chí hoàn thành:
- Người dùng thấy combo là lựa chọn đáng chú ý.
- Thông điệp “tiết kiệm, tiện chọn” thể hiện rõ.

##### 5. Điểm khác biệt thương hiệu / USP section
Mục tiêu:
- Tăng độ tin cậy.
- Làm rõ vì sao khách hàng nên chọn thương hiệu.

Thành phần nội dung:
- Title.
- Mô tả ngắn 1-2 câu.
- Danh sách 3-4 USP.

USP gợi ý:
- Chuẩn bị trực tiếp tại cửa hàng.
- Phục vụ nhanh và ổn định.
- Dễ chọn món cho nhiều nhu cầu.
- Trải nghiệm đặt món đơn giản.

Yêu cầu UI:
- Có thể trình bày bằng icon + text.
- Text phải ngắn, dễ quét.
- Không biến section này thành đoạn giới thiệu dài.

Responsive priority:
- Mobile: card hoặc list xếp dọc.
- Desktop: 3-4 item ngang.

Tiêu chí hoàn thành:
- Người dùng cảm nhận được thương hiệu đáng tin và chuyên nghiệp hơn sau section này.

##### 6. Quy trình đặt món section
Mục tiêu:
- Giảm lo lắng khi đặt hàng.
- Cho người dùng thấy flow đơn giản và dễ thực hiện.

Thành phần nội dung:
- Title.
- Mô tả ngắn.
- 3-4 bước minh họa.

Các bước gợi ý:
1. Chọn món
2. Thêm vào giỏ
3. Xác nhận đơn hàng
4. Cửa hàng chuẩn bị và giao / sẵn sàng nhận tại quầy

Yêu cầu UI:
- Dùng stepper hoặc card step đơn giản.
- Mỗi bước chỉ có tiêu đề ngắn và mô tả cực ngắn.
- Có icon minh họa đồng nhất.

Responsive priority:
- Mobile: step xếp dọc.
- Desktop: step nằm ngang theo luồng trái sang phải.

Tiêu chí hoàn thành:
- Chỉ nhìn qua là hiểu quy trình đặt món.
- Tạo cảm giác thao tác nhanh, không phức tạp.

##### 7. Gợi ý hôm nay / Món mới section
Mục tiêu:
- Tạo cảm giác website có cập nhật.
- Khuyến khích người dùng khám phá thêm món mới.

Thành phần nội dung:
- Title.
- Mô tả ngắn.
- Danh sách 3-6 card món mới hoặc món được đề xuất.

Nội dung card:
- Ảnh món.
- Tên món.
- Tag: Mới / Đề xuất / Theo mùa.
- Giá hoặc CTA ngắn.

Yêu cầu UI:
- Nhẹ hơn best seller nhưng vẫn phải hấp dẫn.
- Tag nên rõ để thể hiện tính mới.

Responsive priority:
- Mobile: số lượng card ít hơn, có thể scroll ngang.
- Desktop: hiển thị thành grid gọn.

Tiêu chí hoàn thành:
- Tạo cảm giác thực đơn có sức sống và luôn được làm mới.

##### 8. Review khách hàng section
Mục tiêu:
- Tăng social proof.
- Củng cố niềm tin cho người dùng mới.

Thành phần nội dung:
- Title.
- 3-5 review nổi bật.
- Có thể thêm rating tổng quan nếu muốn.

Cấu trúc review card:
- Nội dung review ngắn.
- Tên hoặc viết tắt người dùng.
- Rating hoặc icon sao nếu có.

Yêu cầu UI:
- Review phải ngắn, thật, dễ đọc.
- Card review nên nhẹ, sạch, không quá giống card sản phẩm.
- Không dùng review quá dài gây nặng section.

Responsive priority:
- Mobile: slider hoặc card xếp dọc.
- Desktop: 3 card ngang.

Tiêu chí hoàn thành:
- Section tăng cảm giác tin cậy mà không làm chậm nhịp trang.

##### 9. CTA cuối trang
Mục tiêu:
- Chốt hành động sau khi người dùng đã xem toàn bộ nội dung chính.
- Dẫn người dùng sang menu hoặc flow đặt món.

Thành phần nội dung:
- Title ngắn.
- Mô tả ngắn.
- CTA chính.
- CTA phụ nếu cần.

Nội dung gợi ý:
- Title: “Sẵn sàng chọn món cho bữa ăn của bạn?”
- Text: “Xem ngay các món bán chạy, combo tiết kiệm và những lựa chọn phù hợp cho hôm nay.”
- CTA chính: “Xem thực đơn”
- CTA phụ: “Đặt món ngay”

Yêu cầu UI:
- Nền hoặc cách xử lý visual phải nổi bật hơn section thường.
- Nội dung ngắn, súc tích.
- CTA rõ và dễ bấm.

Responsive priority:
- Mobile: button full-width hoặc gần full-width.
- Desktop: button đặt cạnh nhau hoặc theo hàng ngang cân đối.

Tiêu chí hoàn thành:
- Đây phải là section chốt rõ ràng, đủ mạnh để kéo click sang menu hoặc order flow.

##### 10. Footer section
Mục tiêu:
- Kết thúc trang chuyên nghiệp.
- Cung cấp thông tin cần thiết và tăng độ tin cậy.

Thành phần nội dung:
- Logo / tên thương hiệu.
- Mô tả ngắn.
- Liên kết nhanh.
- Liên hệ.
- Giờ hoạt động.
- Social links.
- Copyright.

Yêu cầu UI:
- Nền tách biệt với phần thân trang.
- Bố cục rõ ràng, thoáng.
- Link dễ bấm và dễ đọc.

Responsive priority:
- Mobile: xếp dọc theo thứ tự ưu tiên.
- Desktop: chia cột rõ ràng.

Tiêu chí hoàn thành:
- Footer nhìn gọn, đáng tin, không rối, hỗ trợ điều hướng phụ tốt.

#### Thứ tự ưu tiên section theo góc nhìn chuyển đổi
Nhóm ưu tiên cao nhất:
1. Header
2. Hero
3. Danh mục nổi bật
4. Best seller
5. Combo ưu đãi
6. CTA cuối trang

Nhóm hỗ trợ chuyển đổi và tăng niềm tin:
7. USP thương hiệu
8. Quy trình đặt món
9. Review khách hàng
10. Footer

Nhóm tạo độ mới và tăng khám phá:
11. Gợi ý hôm nay / Món mới

#### Ghi chú triển khai tổng thể
- Không nhất thiết phải đẩy tất cả section lên độ ưu tiên ngang nhau.
- Nếu cần bản homepage gọn hơn cho giai đoạn đầu, có thể giữ các section cốt lõi: Hero, Category, Best seller, Combo, CTA, Footer.
- Các section như USP, Review, Gợi ý hôm nay có thể bổ sung ngay từ đầu hoặc triển khai sau tùy tiến độ.
- Toàn bộ section cần thống nhất về spacing, typography, card system và CTA style để tránh cảm giác chắp vá.

### 4.2 Trang danh sách món
Mục tiêu: giúp người dùng lọc và chọn món nhanh.

Thành phần chính:
- Thanh tìm kiếm
- Bộ lọc theo danh mục
- Bộ lọc giá / trạng thái còn hàng
- Danh sách card món ăn
- Sắp xếp theo phổ biến, giá, mới nhất

### 4.3 Trang chi tiết món
Mục tiêu: tăng tỷ lệ thêm vào giỏ.

Thành phần chính:
- Ảnh món ăn
- Tên món, giá, mô tả
- Tuỳ chọn size / topping
- Ghi chú cho món
- Bộ chọn số lượng
- Nút thêm vào giỏ
- Món liên quan

### 4.4 Giỏ hàng
Mục tiêu: cho phép chỉnh sửa đơn nhanh.

Thành phần chính:
- Danh sách món đã chọn
- Chỉnh số lượng
- Xoá món
- Ghi chú đơn hàng
- Mã giảm giá
- Tạm tính / phí / tổng tiền
- CTA đi đến checkout

### 4.5 Checkout
Mục tiêu: hoàn tất đặt hàng với ít bước nhất.

Thành phần chính:
- Thông tin khách hàng
- Địa chỉ nhận hàng hoặc chọn nhận tại cửa hàng
- Phương thức thanh toán
- Tóm tắt đơn hàng
- Nút xác nhận đặt món

### 4.6 Trang xác nhận đơn hàng
Mục tiêu: tạo sự yên tâm sau khi đặt hàng.

Thành phần chính:
- Mã đơn hàng
- Trạng thái đơn
- Danh sách món đã đặt
- Tổng tiền
- Nút tiếp tục mua hàng

## 5. User flow chính
1. Người dùng vào trang chủ.
2. Chọn danh mục hoặc tìm món.
3. Xem chi tiết món.
4. Tùy chỉnh món và thêm vào giỏ hàng.
5. Kiểm tra giỏ hàng.
6. Nhập thông tin giao hàng / nhận tại quầy.
7. Chọn thanh toán.
8. Xác nhận đơn hàng.
9. Xem trạng thái đơn.

## 6. Hệ thống component cần thiết
- Header
- Mobile menu
- Search bar
- Category tabs
- Food card
- Product gallery
- Option selector
- Quantity selector
- Cart item
- Price summary
- Button
- Input / textarea / select
- Modal / drawer
- Toast notification
- Order status stepper
- Footer

## 7. Định hướng UI/UX
### Phong cách thiết kế
- Hiện đại, sạch, đậm chất đồ ăn nhanh.
- Màu sắc nổi bật, tạo cảm giác ngon miệng.
- Hình ảnh món ăn lớn, rõ, bắt mắt.
- CTA nổi bật để tăng chuyển đổi.

### UX ưu tiên
- Mobile-first.
- Menu dễ quét mắt.
- Thêm món vào giỏ với ít thao tác.
- Checkout ngắn gọn.
- Luôn hiển thị trạng thái giỏ hàng rõ ràng.

## 8. Design system sơ bộ
### Màu sắc gợi ý
- Primary: đỏ / cam
- Secondary: vàng nhạt / kem
- Neutral: trắng, xám đậm, xám nhạt
- Success: xanh lá cho trạng thái thành công
- Error: đỏ cảnh báo

### Typography
- Heading đậm, dễ đọc.
- Body text đơn giản, rõ ràng.
- Giá tiền nổi bật hơn nội dung mô tả.

### Spacing và layout
- Grid rõ ràng.
- Card món ăn thống nhất.
- Khoảng trắng đủ để giao diện thoáng.

## 9. Trạng thái cần thiết của giao diện
- Loading state cho danh sách món
- Empty state cho giỏ hàng
- Error state khi tải dữ liệu thất bại
- Disabled state khi món tạm hết
- Success state sau khi đặt hàng thành công

## 10. Dữ liệu frontend cần xử lý
- Danh mục món ăn
- Danh sách món
- Chi tiết món
- Tùy chọn món (size, topping)
- Giỏ hàng local state
- Thông tin khách hàng
- Đơn hàng và trạng thái đơn

## 11. Công nghệ frontend đề xuất
- Framework: Next.js hoặc React
- Styling: Tailwind CSS
- UI primitives: shadcn/ui hoặc component tự xây dựng
- State management: React Context hoặc Zustand
- Form handling: React Hook Form
- Validation: Zod

## 12. Kế hoạch triển khai theo bước
### Bước 1: Xác định brand và style
- Chốt màu sắc, font, phong cách hình ảnh.
- Thu thập logo, ảnh món ăn, nội dung chính.

### Bước 2: Thiết kế sitemap và user flow
- Vẽ sơ đồ các trang chính.
- Chốt luồng đặt món từ đầu đến cuối.

### Bước 3: Thiết kế wireframe
- Tạo wireframe mobile cho các trang chính.
- Sau đó mở rộng sang tablet và desktop.

### Bước 4: Thiết kế UI high-fidelity
- Thiết kế màn hình hoàn chỉnh.
- Chuẩn hóa component và design tokens.

### Bước 5: Xây dựng component frontend
- Làm layout chung.
- Xây component reusable.
- Kiểm tra responsive.

### Bước 6: Tích hợp state và dữ liệu
- Kết nối dữ liệu menu.
- Xử lý giỏ hàng, checkout, validation.

### Bước 7: Kiểm thử trải nghiệm
- Test mobile / desktop.
- Test flow đặt món.
- Tối ưu tốc độ và khả năng sử dụng.

## 13. Ưu tiên thực hiện
### Ưu tiên cao
- Trang chủ
- Trang menu
- Trang chi tiết món
- Giỏ hàng
- Checkout

### Ưu tiên trung bình
- Theo dõi đơn hàng
- Tìm kiếm nâng cao
- Combo / gợi ý món

### Ưu tiên sau
- Tài khoản người dùng
- Yêu thích
- Lịch sử mua hàng

## 14. Kết quả mong đợi
- Có bộ giao diện rõ ràng, nhất quán và responsive.
- Người dùng có thể hoàn tất đặt món dễ dàng trên điện thoại.
- Frontend sẵn sàng để kết nối backend / API đặt hàng.
- Có nền tảng tốt để mở rộng thêm tính năng sau này.

## 15. Homepage spec rút gọn
Phần này là bản tóm tắt gọn, sạch và có thể dùng như tài liệu bàn giao nhanh cho designer hoặc frontend.

### 15.1 Mục tiêu homepage
- Giới thiệu rõ thương hiệu và loại sản phẩm.
- Tạo ấn tượng thị giác tốt ngay từ màn hình đầu tiên.
- Dẫn người dùng nhanh đến thực đơn và hành động đặt món.
- Tăng độ tin cậy bằng cấu trúc nội dung rõ ràng và chuyên nghiệp.
- Tối ưu chuyển đổi trên mobile trước, sau đó mở rộng tốt trên desktop.

### 15.2 Nội dung cốt lõi cần truyền tải
- HoaKyFood là website đặt món ăn trực tuyến cho nhà hàng đồ ăn nhanh.
- Món ăn được chuẩn bị trực tiếp tại cửa hàng.
- Người dùng có thể xem menu, chọn món, thêm vào giỏ và hoàn tất đơn hàng nhanh chóng.
- Website ưu tiên trải nghiệm đơn giản, rõ ràng, dễ thao tác.

### 15.3 Cấu trúc homepage chuẩn
1. Header
2. Hero
3. Danh mục nổi bật
4. Best seller
5. Combo ưu đãi
6. Điểm khác biệt thương hiệu
7. Quy trình đặt món
8. Gợi ý hôm nay / Món mới
9. Review khách hàng
10. CTA cuối trang
11. Footer

### 15.4 Thứ tự ưu tiên khi triển khai thật
#### Bắt buộc ở phiên bản đầu
- Header
- Hero
- Danh mục nổi bật
- Best seller
- Combo ưu đãi
- CTA cuối trang
- Footer

#### Nên có để tăng chất lượng thương hiệu
- Điểm khác biệt thương hiệu
- Quy trình đặt món
- Review khách hàng

#### Có thể bổ sung sau
- Gợi ý hôm nay / Món mới

### 15.5 Hướng trình bày nội dung
- Câu ngắn, rõ, dễ quét mắt.
- Mỗi section chỉ có 1 thông điệp chính.
- CTA thống nhất xuyên suốt: “Xem thực đơn”, “Đặt món ngay”.
- Hạn chế đoạn văn dài.
- Ưu tiên hình ảnh món ăn hơn text mô tả.

### 15.6 Hướng thiết kế tổng thể
- Hiện đại, sạch, appetizing.
- Tông màu năng động nhưng không chói.
- Ảnh món ăn là trọng tâm thị giác.
- Khoảng trắng đủ rộng để giao diện thoáng.
- Card, button, banner và footer phải đồng bộ ngôn ngữ thiết kế.

### 15.7 Responsive priority
#### Mobile
- Ưu tiên điều hướng đơn giản.
- CTA rõ, dễ bấm.
- Danh mục dễ chọn nhanh.
- Product card dễ nhìn, dễ chạm.
- Footer xếp dọc, thông tin dễ đọc.

#### Desktop
- Hero 2 cột rõ ràng.
- Grid món ăn đẹp và thoáng.
- Combo banner nổi bật hơn.
- Footer chia cột rõ.

## 16. Component architecture cho homepage
Phần này chuyển homepage spec sang tư duy triển khai frontend: page structure, component tree, dữ liệu đầu vào và thứ tự build.

### 16.1 Page structure đề xuất
```text
HomePage
 ├─ SiteHeader
 ├─ HeroSection
 ├─ CategorySection
 ├─ BestSellerSection
 ├─ ComboSection
 ├─ BrandUSPSection
 ├─ OrderingStepsSection
 ├─ FeaturedSuggestionsSection
 ├─ ReviewsSection
 ├─ FinalCTASection
 └─ SiteFooter
```

### 16.2 Component tree chi tiết
#### A. SiteHeader
```text
SiteHeader
 ├─ Logo
 ├─ DesktopNav
 │   ├─ NavItem
 │   ├─ NavItem
 │   ├─ NavItem
 │   ├─ NavItem
 │   └─ NavItem
 ├─ HeaderActions
 │   ├─ SearchButton
 │   ├─ CartButton
 │   └─ PrimaryCTAButton
 └─ MobileMenuTrigger
```

#### B. HeroSection
```text
HeroSection
 ├─ HeroBadge
 ├─ HeroHeading
 ├─ HeroDescription
 ├─ HeroActions
 │   ├─ PrimaryCTAButton
 │   └─ SecondaryCTAButton
 ├─ HeroUSPList
 │   ├─ USPItem
 │   ├─ USPItem
 │   └─ USPItem
 └─ HeroImage
```

#### C. CategorySection
```text
CategorySection
 ├─ SectionHeader
 │   ├─ Eyebrow(optional)
 │   ├─ Title
 │   └─ Description
 └─ CategoryList
     ├─ CategoryChip/Card
     ├─ CategoryChip/Card
     └─ CategoryChip/Card...
```

#### D. BestSellerSection
```text
BestSellerSection
 ├─ SectionHeader
 ├─ ProductGrid
 │   ├─ ProductCard
 │   ├─ ProductCard
 │   ├─ ProductCard
 │   └─ ProductCard...
 └─ SectionCTA(optional)
```

#### E. ComboSection
```text
ComboSection
 ├─ SectionHeader
 ├─ FeaturedComboBanner
 └─ ComboGrid(optional)
     ├─ ComboCard
     └─ ComboCard
```

#### F. BrandUSPSection
```text
BrandUSPSection
 ├─ SectionHeader
 └─ USPGrid
     ├─ USPCard
     ├─ USPCard
     ├─ USPCard
     └─ USPCard
```

#### G. OrderingStepsSection
```text
OrderingStepsSection
 ├─ SectionHeader
 └─ StepsList
     ├─ StepCard
     ├─ StepCard
     ├─ StepCard
     └─ StepCard
```

#### H. FeaturedSuggestionsSection
```text
FeaturedSuggestionsSection
 ├─ SectionHeader
 └─ ProductGrid or ProductCarousel
     ├─ ProductCard
     ├─ ProductCard
     └─ ProductCard
```

#### I. ReviewsSection
```text
ReviewsSection
 ├─ SectionHeader
 └─ ReviewsList
     ├─ ReviewCard
     ├─ ReviewCard
     └─ ReviewCard
```

#### J. FinalCTASection
```text
FinalCTASection
 ├─ CTAHeading
 ├─ CTADescription
 └─ CTAActions
     ├─ PrimaryCTAButton
     └─ SecondaryCTAButton
```

#### K. SiteFooter
```text
SiteFooter
 ├─ FooterBrand
 ├─ FooterQuickLinks
 ├─ FooterContact
 ├─ FooterHoursAndSocials
 └─ FooterBottomBar
```

## 17. Shared components và reusable blocks
Mục tiêu là tránh build section nào cũng làm lại từ đầu. Các block sau nên tái sử dụng xuyên suốt homepage.

### 17.1 Shared UI components
- Button
- IconButton
- Badge
- Tag
- SectionHeader
- ProductCard
- ComboCard
- USPCard
- StepCard
- ReviewCard
- Container
- Grid
- Stack / Section wrapper

### 17.2 Shared layout helpers
- `PageContainer`
- `SectionContainer`
- `SectionSpacing`
- `ResponsiveGrid`
- `HorizontalScroller`

### 17.3 Shared interactive components
- MobileMenuDrawer
- SearchTrigger
- CartButton
- CTAGroup
- Carousel controls nếu cần cho mobile

## 18. Data model gợi ý cho từng section
Mục tiêu là để frontend có thể map dữ liệu vào UI một cách rõ ràng.

### 18.1 Navigation item
```ts
{
  label: string
  href: string
  isHighlighted?: boolean
}
```

### 18.2 Hero data
```ts
{
  badge: string
  title: string
  description: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  uspItems: string[]
  image: {
    src: string
    alt: string
  }
}
```

### 18.3 Category item
```ts
{
  id: string
  name: string
  slug: string
  icon?: string
  image?: string
}
```

### 18.4 Product card data
```ts
{
  id: string
  name: string
  description: string
  price: number
  image: string
  tags?: string[]
  href: string
}
```

### 18.5 Combo banner data
```ts
{
  id: string
  title: string
  description: string
  priceLabel?: string
  savingsLabel?: string
  image?: string
  cta: { label: string; href: string }
}
```

### 18.6 USP item
```ts
{
  id: string
  title: string
  description: string
  icon?: string
}
```

### 18.7 Step item
```ts
{
  id: string
  step: number
  title: string
  description: string
  icon?: string
}
```

### 18.8 Review item
```ts
{
  id: string
  quote: string
  author: string
  rating?: number
}
```

### 18.9 Footer data
```ts
{
  brandDescription: string
  quickLinks: { label: string; href: string }[]
  contact: {
    address: string
    phone: string
    email: string
  }
  openingHours: string
  socials: { label: string; href: string }[]
}
```

## 19. Mapping section -> component -> data
| Section | Component chính | Dữ liệu chính |
|---|---|---|
| Header | `SiteHeader` | navItems, cartCount |
| Hero | `HeroSection` | heroData |
| Danh mục | `CategorySection` | categories[] |
| Best seller | `BestSellerSection` | featuredProducts[] |
| Combo | `ComboSection` | featuredCombo, comboItems[] |
| USP | `BrandUSPSection` | uspItems[] |
| Quy trình | `OrderingStepsSection` | steps[] |
| Gợi ý hôm nay | `FeaturedSuggestionsSection` | suggestedProducts[] |
| Review | `ReviewsSection` | reviews[] |
| CTA cuối trang | `FinalCTASection` | ctaTitle, ctaText, actions |
| Footer | `SiteFooter` | footerData |

## 20. Thứ tự build component thực tế
### Giai đoạn 1: Foundation
- Container
- Button
- Badge
- SectionHeader
- ProductCard
- SiteHeader
- SiteFooter

### Giai đoạn 2: Core homepage sections
- HeroSection
- CategorySection
- BestSellerSection
- ComboSection
- FinalCTASection

### Giai đoạn 3: Supporting sections
- BrandUSPSection
- OrderingStepsSection
- ReviewsSection
- FeaturedSuggestionsSection

### Giai đoạn 4: Responsive refinement
- Mobile menu
- Horizontal scroller cho category / review / suggestions
- Tối ưu spacing mobile / tablet / desktop
- Tối ưu ảnh và thứ tự hiển thị section

## 21. Props design gợi ý
Mục tiêu: giữ component dễ tái sử dụng và không bị hard-code quá sớm.

### 21.1 SectionHeader props
```ts
{
  title: string
  description?: string
  eyebrow?: string
  align?: 'left' | 'center'
}
```

### 21.2 ProductCard props
```ts
{
  name: string
  description: string
  price: number
  image: string
  tags?: string[]
  href: string
  ctaLabel?: string
}
```

### 21.3 CTAGroup props
```ts
{
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
}
```

### 21.4 SiteHeader props
```ts
{
  navItems: { label: string; href: string }[]
  cartCount?: number
  primaryCta: { label: string; href: string }
}
```

### 21.5 SiteFooter props
```ts
{
  brandDescription: string
  quickLinks: { label: string; href: string }[]
  contact: {
    address: string
    phone: string
    email: string
  }
  openingHours: string
  socials?: { label: string; href: string }[]
}
```

## 22. Responsive implementation notes
### Mobile first
- Xây layout mobile trước.
- Hero, category, product list và CTA là ưu tiên hàng đầu.
- Tăng kích thước touch target cho button, cart, menu.

### Tablet
- Mở rộng grid từ 1 cột sang 2 cột.
- Tối ưu khoảng cách và width của content blocks.

### Desktop
- Chuyển hero sang 2 cột.
- Product grid 3-4 cột.
- Footer 4 cột.
- Tăng khoảng trắng để tạo cảm giác cao cấp hơn.

## 23. Kết luận triển khai
Nếu bắt đầu code ngay, homepage nên được build theo hướng:
- shared layout trước
- shared UI components trước
- section chuyển đổi cao trước
- responsive refinement sau cùng

Điều này giúp homepage vừa sạch về cấu trúc, vừa dễ mở rộng sang các trang khác như menu, product detail, cart và checkout.

## 24. Final cleanup summary
Phần này là bản tóm tắt cuối cùng, gọn và thực dụng để dùng khi bắt đầu thiết kế hoặc code.

### 24.1 Design principles chốt
- Giao diện dùng tông màu sáng.
- Cảm giác tổng thể: chuyên nghiệp, premium, hiện đại.
- Món ăn là trọng tâm thị giác của homepage.
- Sử dụng icon SVG để giao diện sắc nét, đồng bộ và nhẹ.
- Có effect và animation nhưng tiết chế, chỉ dùng để tăng chất lượng cảm nhận chứ không gây rối.
- Mobile-first, sau đó mở rộng desktop theo hướng thoáng và cao cấp hơn.

### 24.2 Homepage structure final
1. SiteHeader
2. HeroSection
3. CategorySection
4. BestSellerSection
5. ComboSection
6. BrandUSPSection
7. OrderingStepsSection
8. FeaturedSuggestionsSection
9. ReviewsSection
10. FinalCTASection
11. SiteFooter

### 24.3 MVP homepage đề xuất
Nếu cần bắt đầu nhanh mà vẫn đủ tốt:
- SiteHeader
- HeroSection
- CategorySection
- BestSellerSection
- ComboSection
- FinalCTASection
- SiteFooter

Các section nên thêm sớm sau MVP:
- BrandUSPSection
- OrderingStepsSection
- ReviewsSection

### 24.4 Visual direction final
- Background sáng, sạch, nhiều khoảng trắng.
- CTA nổi bật bằng màu primary nhưng không quá gắt.
- Card món ăn bo góc vừa phải, bóng đổ nhẹ.
- Typography hiện đại, rõ ràng, dễ đọc trên mobile.
- Ảnh món thật, hấp dẫn, đồng bộ ánh sáng và bố cục.
- Footer nền đậm hơn thân trang để tạo điểm kết thúc chắc chắn.

### 24.5 Motion direction final
- Sticky header chuyển trạng thái mượt khi scroll.
- Hover nhẹ cho button, nav item, card món.
- Fade/slide ngắn cho section nếu cần.
- Không dùng quá nhiều animation liên tiếp.
- Không dùng hiệu ứng nặng gây cảm giác thiếu premium.

## 25. File structure frontend đề xuất
Phần này giả định triển khai theo Next.js/React với cách tổ chức tách rõ layout, section, shared UI và dữ liệu.

### 25.1 Cấu trúc thư mục gợi ý
```text
src/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ components/
│  ├─ layout/
│  │  ├─ site-header.tsx
│  │  ├─ site-footer.tsx
│  │  ├─ mobile-menu-drawer.tsx
│  │  └─ page-container.tsx
│  ├─ home/
│  │  ├─ hero-section.tsx
│  │  ├─ category-section.tsx
│  │  ├─ best-seller-section.tsx
│  │  ├─ combo-section.tsx
│  │  ├─ brand-usp-section.tsx
│  │  ├─ ordering-steps-section.tsx
│  │  ├─ featured-suggestions-section.tsx
│  │  ├─ reviews-section.tsx
│  │  └─ final-cta-section.tsx
│  ├─ ui/
│  │  ├─ button.tsx
│  │  ├─ icon-button.tsx
│  │  ├─ badge.tsx
│  │  ├─ tag.tsx
│  │  ├─ section-header.tsx
│  │  ├─ product-card.tsx
│  │  ├─ combo-card.tsx
│  │  ├─ usp-card.tsx
│  │  ├─ step-card.tsx
│  │  ├─ review-card.tsx
│  │  ├─ cart-button.tsx
│  │  └─ search-button.tsx
│  └─ icons/
│     ├─ cart-icon.tsx
│     ├─ search-icon.tsx
│     ├─ menu-icon.tsx
│     ├─ arrow-right-icon.tsx
│     └─ social-icons.tsx
├─ data/
│  └─ home-data.ts
├─ types/
│  └─ home.ts
├─ lib/
│  └─ utils.ts
└─ styles/
   └─ tokens.css
```

### 25.2 Vai trò từng nhóm file
#### `app/`
- Chứa route và layout tổng.
- `page.tsx` là nơi assemble homepage từ các section component.

#### `components/layout/`
- Chứa các component dùng chung toàn site như header, footer, mobile menu, container.

#### `components/home/`
- Mỗi section homepage tách thành 1 file riêng.
- Giúp dễ maintain, dễ thay đổi thứ tự hoặc tắt/mở section.

#### `components/ui/`
- Các building blocks có thể tái sử dụng cho homepage và các trang khác như menu, cart, checkout.

#### `components/icons/`
- Chứa icon SVG dưới dạng React component.
- Giữ icon đồng nhất, dễ style bằng CSS hoặc props.

#### `data/`
- Chứa mock data hoặc static content cho homepage ở giai đoạn đầu.

#### `types/`
- Chứa type/interface cho data và props.

#### `styles/`
- Chứa design tokens như màu, radius, spacing, shadow nếu cần tách riêng.

## 26. File mapping đề xuất cho homepage
### `src/app/page.tsx`
Nhiệm vụ:
- Import các section của homepage.
- Import dữ liệu từ `data/home-data.ts`.
- Render theo đúng thứ tự ưu tiên.

Pseudo structure:
```tsx
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <CategorySection />
        <BestSellerSection />
        <ComboSection />
        <BrandUSPSection />
        <OrderingStepsSection />
        <FeaturedSuggestionsSection />
        <ReviewsSection />
        <FinalCTASection />
      </main>
      <SiteFooter />
    </>
  )
}
```

### `src/data/home-data.ts`
Nhiệm vụ:
- Tập trung dữ liệu mock/static của homepage vào một nơi.
- Dễ thay thế bằng API sau này.

Nên chứa:
- `navItems`
- `heroData`
- `categories`
- `bestSellerProducts`
- `featuredCombo`
- `uspItems`
- `orderingSteps`
- `suggestedProducts`
- `reviews`
- `footerData`

### `src/types/home.ts`
Nhiệm vụ:
- Khai báo type cho dữ liệu homepage.
- Giúp props của section rõ ràng và an toàn hơn.

## 27. Thứ tự code frontend đề xuất
### Bước 1: Foundation
- `globals.css`
- `tokens.css`
- `page-container.tsx`
- `button.tsx`
- `badge.tsx`
- `section-header.tsx`
- `icons/*`

### Bước 2: Shared layout
- `site-header.tsx`
- `site-footer.tsx`
- `mobile-menu-drawer.tsx`
- `cart-button.tsx`
- `search-button.tsx`

### Bước 3: Reusable cards
- `product-card.tsx`
- `combo-card.tsx`
- `usp-card.tsx`
- `step-card.tsx`
- `review-card.tsx`

### Bước 4: Homepage sections
- `hero-section.tsx`
- `category-section.tsx`
- `best-seller-section.tsx`
- `combo-section.tsx`
- `brand-usp-section.tsx`
- `ordering-steps-section.tsx`
- `featured-suggestions-section.tsx`
- `reviews-section.tsx`
- `final-cta-section.tsx`

### Bước 5: Assembly + responsive polish
- `page.tsx`
- spacing giữa section
- responsive grid
- hover states
- scroll/sticky behavior
- tối ưu hình ảnh

## 28. Quy ước triển khai UI nên giữ thống nhất
- Tất cả icon ưu tiên dùng SVG component.
- Chỉ dùng effect khi có mục đích rõ: hover, focus, scroll state, reveal nhẹ.
- Không lạm dụng blur, gradient mạnh, parallax hay animation kéo dài.
- Button primary/secondary phải nhất quán ở mọi section.
- Card sản phẩm và card nội dung cần dùng chung border-radius, shadow và spacing system.
- Responsive phải được kiểm tra từ mobile trước rồi mới mở rộng lên desktop.

## 29. Bản chốt để bắt đầu làm giao diện
Nếu bắt đầu build ngay, nên đi theo checklist sau:
1. Chốt tokens màu sáng, premium.
2. Chốt typography và spacing.
3. Tạo icon SVG base.
4. Build header + footer shared.
5. Build hero + category + best seller + combo.
6. Build CTA cuối trang.
7. Bổ sung USP, steps, review.
8. Rà soát responsive mobile trước, desktop sau.
9. Tối ưu effect để giao diện có chiều sâu nhưng không spam.
