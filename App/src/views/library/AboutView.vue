<template>
  <div class="card p-4 my-4">
    <Tabs value="0">
      <TabList>
        <Tab value="0">GIỚI THIỆU</Tab>
        <Tab value="1">CHÍNH SÁCH</Tab>
        <Tab value="2">TUYỂN DỤNG</Tab>
      </TabList>
      
      <TabPanels>

        <TabPanel value="0" class="space-y-6">
          <!-- Giới Thiệu Infinity Reads -->
          <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-blue-700 flex items-center gap-2">📘 Giới Thiệu Infinity Reads</h2>
            <p>Chào mừng bạn đến với 
              <strong><router-link to="/" class="text-blue-600 font-bold hover:underline">Infinity Reads</router-link></strong> 
              – cánh cổng dẫn lối vào thế giới tri thức không giới hạn!</p>
            <p>Chúng tôi là một tập thể những người trẻ đầy nhiệt huyết, mang trong mình khát vọng lan tỏa tri thức bằng công nghệ 
              hiện đại. Với niềm tin rằng mỗi cuốn sách là một cánh cửa mở ra chân trời mới, Infinity Reads không chỉ mang đến trải 
              nghiệm đọc sách tiện lợi mà còn xây dựng một cộng đồng học hỏi, chia sẻ và phát triển bền vững cùng nhau.</p>
          </div>

          <!-- Sứ Mệnh Của Chúng Tôi -->
          <div class="bg-green-50 border-l-4 border-green-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-green-700 flex items-center gap-2">🎯 Sứ Mệnh Của Chúng Tôi</h2>
            <p>Tri thức là chiếc chìa khóa khai mở tiềm năng con người.</p>
            <p><strong><router-link to="/" class="text-blue-600 font-bold hover:underline">Infinity Reads</router-link></strong> 
              không chỉ là một nền tảng đọc sách – mà còn là cầu nối giữa giá trị truyền thống và công nghệ hiện đại, mang đến trải 
              nghiệm đọc sâu sắc, thuận tiện và đầy cảm hứng cho mọi thế hệ độc giả.</p>
          </div>

          <!-- Điều Gì Khiến Chúng Tôi Khác Biệt? -->
          <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-yellow-700 flex items-center gap-2">✨ Điều Gì Khiến Chúng Tôi Khác Biệt?</h2>
            <ul class="list-disc list-inside space-y-1">
              <li><strong>Thư viện tri thức khổng lồ:</strong> Hơn 100.000 đầu sách đa lĩnh vực, luôn sẵn sàng đồng hành cùng bạn 
                trên hành trình khám phá.</li>
              <li><strong>Tìm kiếm thông minh:</strong> Công nghệ hiện đại giúp bạn tiếp cận tri thức nhanh chóng, chính xác chỉ trong 
                vài giây.</li>
              <li><strong>Truy cập linh hoạt:</strong> Đọc sách mọi lúc, mọi nơi – không giới hạn không gian hay thời gian với nền tảng 
                trực tuyến 24/7.</li>
              <li><strong>Cộng đồng đam mê đọc sách:</strong> Kết nối, thảo luận và chia sẻ góc nhìn sâu sắc với những người có cùng đam 
                mê.</li>
              <li><strong>Gợi ý từ AI:</strong> Hệ thống đề xuất sách thông minh, cá nhân hóa theo sở thích và hành vi đọc của bạn.</li>
              <li><strong>Đồng bộ đa thiết bị:</strong> Tiếp tục đọc trên bất kỳ thiết bị nào mà không bỏ lỡ một dòng nào.</li>
              <li><strong>Không quảng cáo:</strong> Tập trung hoàn toàn vào nội dung, không bị gián đoạn bởi những yếu tố gây xao 
                nhãng.</li>
              <li><strong>Thống kê & theo dõi thói quen đọc:</strong> Hiểu rõ hành trình đọc sách của bạn và đặt mục tiêu phát triển 
                bản thân rõ ràng hơn.</li>
            </ul>
          </div>

          <!-- Khởi Đầu Hành Trình Tri Thức -->
          <div class="bg-indigo-50 border-l-4 border-indigo-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-indigo-700 flex items-center gap-2">🚀 Khởi Đầu Hành Trình Tri Thức</h2>
            <ol class="list-decimal list-inside space-y-1">
              <li><strong>Đăng ký tài khoản:</strong> Hoàn toàn miễn phí, thao tác nhanh chóng để bắt đầu hành trình chạm đến tri thức.</li>
              <li><strong>Khám phá thư viện:</strong> Hàng ngàn đầu sách thuộc mọi lĩnh vực đang chờ bạn khám phá và chắt lọc giá trị.</li>
              <li><strong>Mượn sách dễ dàng:</strong> Chỉ vài cú click là bạn đã sở hữu quyền đọc, không thủ tục phức tạp hay chờ đợi.</li>
              <li><strong>Thưởng thức nội dung:</strong> Đọc trực tuyến mượt mà hoặc tải về đọc mọi lúc – theo cách bạn thấy thoải mái nhất.</li>
            </ol>
          </div>

          <!-- Cam Kết Từ Infinity Reads -->
          <div class="bg-red-50 border-l-4 border-red-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-red-700 flex items-center gap-2">🤝 Cam Kết Từ Infinity Reads</h2>
            <ul class="list-disc list-inside space-y-1">
              <li><strong>Chất lượng nội dung:</strong> Kho sách liên tục được cập nhật và kiểm duyệt kỹ lưỡng, đảm bảo giá trị kiến 
                thức và trải nghiệm đọc cao nhất.</li>
              <li><strong>Bảo mật tuyệt đối:</strong> Mọi dữ liệu cá nhân đều được mã hóa và bảo vệ nghiêm ngặt – vì sự riêng tư và an 
                tâm của bạn là ưu tiên hàng đầu.</li>
              <li><strong>Hỗ trợ tận tâm 24/7:</strong> Đội ngũ sẵn sàng lắng nghe và đồng hành cùng bạn qua nhiều kênh – bất cứ khi 
                nào bạn cần.</li>
            </ul>
          </div>

          <!-- Liên Hệ & Kết Nối Cùng Chúng Tôi -->
          <div class="bg-gray-50 border-l-4 border-gray-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-gray-700 flex items-center gap-2">📞 Liên Hệ & Kết Nối Cùng Chúng Tôi</h2>
            <ul class="space-y-1">
              <li><strong>Email:</strong> taib2207560@student.ctu.edu.vn</li>
              <li><strong>Điện thoại:</strong> 0776558070</li>
              <li><strong>Facebook:</strong> <a href="https://facebook.com" class="text-blue-600 underline">Trang facebook Infinity Reads</a></li>
              <li><strong>TikTok:</strong> <a href="https://www.tiktok.com" class="text-blue-600 underline">Trang tiktok Infinity Reads</a></li>
              <li><strong>YouTube:</strong> <a href="https://www.youtube.com" class="text-blue-600 underline">Trang youtube Infinity Reads</a></li>
              <li><strong>Twitter:</strong> <a href="https://twitter.com" class="text-blue-600 underline">Trang twitter Infinity Reads</a></li>
            </ul>
          </div>

          <!-- Lời kêu gọi -->
          <div class="bg-white border border-orange-300 p-4 rounded-xl shadow text-center italic text-gray-700">
            Hãy đồng hành cùng chúng tôi ngay hôm nay để mở lối vào hành trình khám phá tri thức không giới hạn – nơi mỗi trang sách 
            là một bước tiến đến hiểu biết và khai sáng.
          </div>
        </TabPanel>


        <TabPanel value="1" class="space-y-6">
          <!-- Bảo mật và Quyền riêng tư -->
          <div class="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-orange-700 flex items-center gap-2">🔐 Bảo mật và Quyền riêng tư</h2>
            <p>Cam kết bảo vệ dữ liệu và quyền riêng tư của bạn</p>
            <p>Chúng tôi xem trọng tuyệt đối quyền riêng tư và bảo mật thông tin cá nhân của người dùng. Mọi dữ liệu đều được xử lý 
              theo chuẩn bảo mật cao nhất, nhằm đảm bảo an toàn và minh bạch trong mọi tương tác.</p>
          </div>
          
          <!-- Điều khoản sử dụng -->
          <div class="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-orange-700 flex items-center gap-2">📄 Điều khoản sử dụng</h2>
            <p>Người dùng cần đăng ký tài khoản bằng thông tin đầy đủ và chính xác. Mọi hoạt động phát sinh từ tài khoản đã đăng ký 
              đều thuộc trách nhiệm của người sở hữu, và cần tuân thủ các quy định chung nhằm đảm bảo sự minh bạch, an toàn và tôn 
              trọng cộng đồng sử dụng 
              <strong><router-link to="/" class="text-blue-600 font-bold hover:underline">Infinity Reads</router-link></strong></p>
          </div>

          <!-- Chính sách mượn và trả -->
          <div class="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-orange-700 flex items-center gap-2">📚 Chính sách mượn & trả sách</h2>
            <p>Thời gian mượn sách tối đa là <strong>14 ngày</strong> cho mỗi lượt mượn. Người dùng có thể gia hạn thời gian sử dụng 
              nếu tài liệu chưa được người khác đặt trước, nhằm đảm bảo quyền tiếp cận công bằng cho mọi thành viên trong cộng đồng.</p>
          </div>

          <!-- Quyền sở hữu trí tuệ -->
          <div class="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-orange-700 flex items-center gap-2">⚖️ Quyền sở hữu trí tuệ</h2>
            <p>Toàn bộ nội dung hiển thị trên website 
              <strong><router-link to="/" class="text-blue-600 font-bold hover:underline">Infinity Reads</router-link></strong> – bao 
              gồm văn bản, hình ảnh, thiết kế, mã nguồn và tài nguyên số – đều thuộc quyền sở hữu của 
              <strong><router-link to="/" class="text-blue-600 font-bold hover:underline">Infinity Reads</router-link></strong> hoặc 
              các bên liên kết được cấp phép. Mọi hành vi sao chép, tái sử dụng, phân phối hoặc trích dẫn đều phải có sự cho phép bằng 
              văn bản từ <strong><router-link to="/" class="text-blue-600 font-bold hover:underline">Infinity Reads</router-link></strong>, 
              trừ khi được quy định khác bởi pháp luật.</p>
          </div>

          <!-- Hỗ trợ người dùng -->
          <div class="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-orange-700 flex items-center gap-2">🆘 Hỗ trợ người dùng</h2>
            <p>Đội ngũ <strong><router-link to="/" class="text-blue-600 font-bold hover:underline">Infinity Reads</router-link></strong> 
              luôn sẵn sàng hỗ trợ bạn thông qua email và điện thoại trong khung giờ hành chính: từ 8h00 đến 17h00, từ thứ Hai đến thứ 
              Sáu (trừ ngày lễ). Mọi thắc mắc và yêu cầu sẽ được tiếp nhận và phản hồi trong thời gian sớm nhất nhằm đảm bảo trải nghiệm 
              liền mạch cho người dùng.</p>
          </div>

          <!-- Thông báo khác -->
          <div class="bg-white border border-orange-300 p-4 rounded-xl shadow text-center italic text-gray-700">
            Bằng việc truy cập và sử dụng website Infinity Reads, bạn đồng nghĩa với việc đã đọc, hiểu và đồng ý tuân thủ đầy đủ các 
            chính sách, điều khoản và quy định được nêu trong hệ thống văn bản của chúng tôi. Việc không tuân thủ có thể dẫn đến các 
            biện pháp xử lý phù hợp theo quy định hiện hành.
          </div>
        </TabPanel>

        <TabPanel value="2" class="space-y-6">
          <!-- Cơ Hội Nghề Nghiệp tại Infinity Reads -->
          <div class="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-xl shadow-sm">
            <h2 class="text-xl font-bold text-purple-700 flex items-center gap-2">💼 Cơ Hội Nghề Nghiệp tại Infinity Reads</h2>
            <p><strong><router-link to="/" class="text-blue-600 font-bold hover:underline">Infinity Reads</router-link></strong> tin 
              rằng con người là yếu tố cốt lõi làm nên thành công bền vững. Nếu bạn đam mê tri thức, yêu thích công nghệ và mong muốn 
              tạo ra giá trị cho cộng đồng, chúng tôi luôn chào đón bạn đồng hành trên hành trình xây dựng một nền tảng đọc sách đổi 
              mới và nhân văn.</p>
            <p>Bạn có thể tham khảo những vị trí việc làm dưới đây để khám phá thêm lựa chọn phù hợp với năng lực và đam mê 
              của mình.</p>
          </div>

          <!-- Vị trí 1 -->
          <div class="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-xl shadow-sm">
            <h4 class="text-lg font-semibold text-purple-800">👩‍💼 1. Chuyên Viên Hỗ Trợ Độc Giả</h4>
            <ul class="list-disc list-inside space-y-1">
              <li><strong>Yêu cầu:</strong> Kỹ năng giao tiếp tốt, kiên nhẫn, có tinh thần phục vụ và yêu thích sách.</li>
              <li><strong>Mô tả công việc:</strong> Hướng dẫn người dùng sử dụng nền tảng, tiếp nhận và giải đáp thắc mắc, xử lý phản 
                hồi để nâng cao trải nghiệm đọc sách.</li>
              <li><strong>Quyền lợi:</strong> Môi trường thân thiện, được đào tạo kỹ năng chăm sóc khách hàng, có cơ hội trở thành quản 
                lý cộng đồng.</li>
              <li><strong>Hình thức:</strong> Làm việc tại chỗ hoặc hybrid (linh hoạt theo ca).</li>
              <li><strong>Địa điểm:</strong> Văn phòng chính của <strong>Infinity Reads</strong> hoặc làm việc online một phần.</li>
              <li><strong>Ưu tiên:</strong> Ứng viên từng làm tại thư viện, trung tâm tư vấn, hoặc có kinh nghiệm hỗ trợ khách hàng.</li>
            </ul>
          </div>

          <!-- Vị trí 2 -->
          <div class="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-xl shadow-sm">
            <h4 class="text-lg font-semibold text-purple-800">📝 2. Biên Tập Viên Nội Dung</h4>
            <ul class="list-disc list-inside space-y-1">
              <li><strong>Yêu cầu:</strong> Kỹ năng viết tốt, óc sáng tạo, yêu thích ngôn ngữ và có kiến thức nền về văn học hoặc các 
                lĩnh vực học thuật.</li>
              <li><strong>Mô tả công việc:</strong> Biên tập và sáng tạo nội dung cho blog, bản tin, tài liệu hướng dẫn; xây dựng nội 
                dung truyền thông lan tỏa thông điệp của LibraZone tới cộng đồng.</li>
              <li><strong>Quyền lợi:</strong> Làm việc trong môi trường sáng tạo, tự do phát triển ý tưởng, có hỗ trợ đào tạo nâng cao 
                kỹ năng viết và truyền thông nội dung.</li>
              <li><strong>Hình thức:</strong> Linh hoạt (part-time hoặc remote)</li>
              <li><strong>Địa điểm:</strong> Online hoặc tại văn phòng cộng tác của <strong>Infinity Reads</strong></li>
              <li><strong>Ưu tiên:</strong> Ứng viên từng tham gia các CLB viết lách, tạp chí sinh viên hoặc có blog cá nhân.</li>
            </ul>
          </div>

          <!-- Vị trí 3 -->
          <div class="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-xl shadow-sm">
            <h4 class="text-lg font-semibold text-purple-800">📱 3. Lập Trình Viên Mobile</h4>
            <ul class="list-disc list-inside space-y-1">
              <li><strong>Yêu cầu:</strong> Thành thạo React Native hoặc Flutter, có kinh nghiệm phát triển ứng dụng iOS/Android, hiểu 
                biết về UX/UI.</li>
              <li><strong>Mô tả công việc:</strong> Phát triển và bảo trì ứng dụng đọc sách di động, tối ưu hiệu năng và đảm bảo trải 
                nghiệm người dùng mượt mà.</li>
              <li><strong>Quyền lợi:</strong> Làm việc với đội ngũ công nghệ trẻ trung, được tham gia vào quá trình thiết kế sản phẩm, 
                cơ hội thăng tiến rõ ràng.</li>
              <li><strong>Hình thức:</strong> Full-time, làm việc từ xa hoặc tại văn phòng.</li>
              <li><strong>Địa điểm:</strong> Tùy chọn làm việc từ xa hoặc tại văn phòng ở TP.HCM.</li>
              <li><strong>Ưu tiên:</strong> Có ứng dụng đã triển khai thực tế, kinh nghiệm với Firebase, CI/CD hoặc App Store/Google 
                Play.</li>
            </ul>
          </div>

          <!-- Vị trí 4 -->
          <div class="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-xl shadow-sm">
            <h4 class="text-lg font-semibold text-purple-800">📊 4. Phân Tích Dữ Liệu & AI</h4>
            <ul class="list-disc list-inside space-y-1">
              <li><strong>Yêu cầu:</strong> Có kiến thức về Python, SQL, machine learning, khả năng phân tích hành vi người dùng.</li>
              <li><strong>Mô tả công việc:</strong> Phân tích dữ liệu người dùng để cải tiến đề xuất sách, hỗ trợ phát triển hệ thống 
                AI cá nhân hóa nội dung.</li>
              <li><strong>Quyền lợi:</strong> Tham gia vào dự án AI thực tế, làm việc với dữ liệu lớn, có cơ hội công bố nghiên cứu.</li>
              <li><strong>Hình thức:</strong> Part-time hoặc full-time, linh hoạt thời gian.</li>
              <li><strong>Địa điểm:</strong> Làm việc từ xa hoặc tại trung tâm nghiên cứu <strong>Infinity Reads</strong>.</li>
              <li><strong>Ưu tiên:</strong> Có kinh nghiệm với hệ thống đề xuất, từng làm việc tại startup công nghệ giáo dục.</li>
            </ul>
          </div>

          <!-- Vị trí 5 -->
          <div class="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-xl shadow-sm">
            <h4 class="text-lg font-semibold text-purple-800">🎨 5. Thiết Kế Giao Diện & Trải Nghiệm Người Dùng (UI/UX)</h4>
            <ul class="list-disc list-inside space-y-1">
              <li><strong>Yêu cầu:</strong> Thành thạo Figma hoặc Adobe XD, tư duy thiết kế hiện đại, hiểu hành vi người dùng số.</li>
              <li><strong>Mô tả công việc:</strong> Thiết kế giao diện thân thiện cho website/app <strong>Infinity Reads</strong>, phối 
                hợp với team phát triển để tối ưu trải nghiệm.</li>
              <li><strong>Quyền lợi:</strong> Môi trường sáng tạo, portfolio dự án thật, được cố vấn bởi chuyên gia thiết kế.</li>
              <li><strong>Hình thức:</strong> Làm việc linh hoạt, nhận việc theo dự án hoặc full-time.</li>
              <li><strong>Địa điểm:</strong> Remote hoặc làm việc tại văn phòng TP.HCM.</li>
              <li><strong>Ưu tiên:</strong> Có sản phẩm demo, từng thiết kế cho nền tảng học tập hoặc cộng đồng.</li>
            </ul>
          </div>


          <!-- Quy trình ứng tuyển -->
          <div class="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-xl shadow-sm">
            <h3 class="text-lg font-semibold text-purple-800">📝 Quy Trình Ứng Tuyển</h3>
            <ul class="list-disc list-inside space-y-1">
              <li>Gửi CV cùng thư ngỏ thể hiện đam mê và phù hợp với vị trí 
                đến: <a href="mailto:taib2207560@student.ctu.edu.vn" class="text-blue-600 underline">Email</a>.</li>
              <li>Tham gia vòng sơ tuyển qua điện thoại để trao đổi định hướng và mục tiêu nghề nghiệp.</li>
              <li>Thực hiện bài kiểm tra kỹ năng (nếu cần) để đánh giá năng lực chuyên môn hoặc tư duy sáng tạo.</li>
              <li>Phỏng vấn trực tiếp với đội ngũ <strong>Infinity Reads</strong> nhằm tìm hiểu sâu hơn về bạn và sự hòa hợp với văn 
                hóa tổ chức.</li>
              <li>Nhận phản hồi chính thức và bước vào hành trình phát triển cùng <strong>Infinity Reads</strong> nếu được lựa chọn.</li>
            </ul>
          </div>

          <!-- Liên hệ -->
          <div class="bg-gray-50 border-l-4 border-gray-400 p-4 rounded-xl shadow-sm">
            <h3 class="text-xl font-bold text-gray-700 flex items-center gap-2">📞 Liên Hệ</h3>
            <ul class="space-y-1">
              <li><strong>Email:</strong> taib2207560@student.ctu.edu.vn</li>
              <li><strong>Điện thoại:</strong> 0776558070</li>
              <li><strong>Facebook:</strong> <a href="https://facebook.com" class="text-blue-600 underline">Trang facebook Infinity Reads</a></li>
              <li><strong>TikTok:</strong> <a href="https://www.tiktok.com" class="text-blue-600 underline">Trang tiktok Infinity Reads</a></li>
              <li><strong>YouTube:</strong> <a href="https://www.youtube.com" class="text-blue-600 underline">Trang youtube Infinity Reads</a></li>
              <li><strong>Twitter:</strong> <a href="https://twitter.com" class="text-blue-600 underline">Trang twitter Infinity Reads</a></li>
            </ul>
          </div>

          <!-- Thông báo khác -->
          <div class="bg-white border border-orange-300 p-4 rounded-xl shadow text-center italic text-gray-700">
            <p><strong>Infinity Reads</strong> không chỉ là nơi làm việc, mà là không gian để bạn thể hiện đam mê, cùng cộng đồng thắp 
              sáng tinh thần học hỏi và lan tỏa giá trị của sách.</p>
            <p>Hãy bắt đầu hành trình mới – nơi công việc không chỉ là nhiệm vụ, mà là sứ mệnh mang giá trị tới cộng đồng.</p>
          </div>
        </TabPanel>

      </TabPanels>
    </Tabs>
  </div>
</template>

<script setup>
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'
</script>
