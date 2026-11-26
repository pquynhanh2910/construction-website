"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="bg-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-xl">
            YÊN LỘC PHÁT
          </h1>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#home">Trang chủ</a>
            <a href="#about">Giới thiệu</a>
            <a href="#services">Dịch vụ</a>
            <a href="#commitment">Cam kết</a>
            <a href="#projects">Dự án</a>
            <a href="#guide">Cẩm nang</a>
            <a href="#contact">Liên hệ</a>
          </nav>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="flex flex-col px-6 py-4 gap-4">
              <a href="#home">Trang chủ</a>
              <a href="#about">Giới thiệu</a>
              <a href="#services">Dịch vụ</a>
              <a href="#commitment">Cam kết</a>
              <a href="#projects">Dự án</a>
              <a href="#guide">Cẩm nang</a>
              <a href="#contact">Liên hệ</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="bg-slate-900 text-white py-28"
      >
        <div className="max-w-6xl mx-auto px-6">
          <p className="uppercase tracking-widest text-yellow-400 mb-4">
            CÔNG TY TNHH TM - DV - XD YÊN LỘC PHÁT
          </p>

          <h2 className="text-4xl md:text-7xl font-bold leading-tight max-w-4xl">
            KIẾN TẠO CÔNG TRÌNH
            <br />
            DỰNG XÂY NIỀM TIN
          </h2>

          <p className="mt-6 text-slate-300 max-w-2xl text-lg">
            Chuyên xây dựng, thi công và cải tạo công trình
            với tinh thần tận tâm, trách nhiệm và đồng hành
            cùng khách hàng trên mỗi hành trình kiến tạo.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold">
              Tư vấn miễn phí
            </button>

            <button className="border border-white px-6 py-3 rounded-lg">
              Xem dự án
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-24"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8">
            Chúng tôi là ai?
          </h2>

          <h3 className="text-2xl text-yellow-600 font-semibold mb-6">
            Khởi nguồn từ tâm, vươn tầm giá trị
          </h3>

          <p className="text-gray-700 leading-8">
            Xuất phát từ mong muốn tạo nên những không gian
            không chỉ vững chắc về kết cấu, mà còn là nơi
            con người được sống trọn với cảm xúc, tự do theo
            đuổi ước mơ và viết nên những câu chuyện của
            riêng mình, Yên Lộc Phát ra đời với tâm huyết
            kiến tạo những giá trị qua mỗi dự án.
          </p>
        </div>
      </section>

      {/* VISION */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8">
            Tầm nhìn
          </h2>

          <p className="leading-8">
            Yên Lộc Phát mong muốn mỗi công trình, mỗi sản
            phẩm và mỗi dịch vụ được tạo nên đều xuất phát
            từ sự tận tâm và trách nhiệm. Chúng tôi không
            chỉ hướng đến việc đáp ứng nhu cầu, mà còn
            mong muốn mang lại sự an tâm, những trải nghiệm
            tốt đẹp và giá trị ý nghĩa cho mỗi khách hàng
            trên hành trình đồng hành.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8">
            Sứ mệnh
          </h2>

          <p className="leading-8">
            Mang đến những giải pháp xây dựng và dịch vụ thiết thực,
            tạo nên những không gian chất lượng, bền vững và phù hợp
            với nhu cầu thực tế của khách hàng. Chúng tôi tin rằng
            mỗi công trình được hoàn thiện không chỉ là kết quả của
            kỹ thuật mà còn là kết tinh của trách nhiệm, sự tận tâm
            và niềm tin được xây dựng qua thời gian.
          </p>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-slate-900 text-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4">
            Giá trị cốt lõi
          </h2>

          <p className="text-yellow-400 mb-12">
            Nền tảng vững chắc cho hành trình vươn xa
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <h3 className="font-bold mb-3">UY TÍN</h3>
              <p>Giữ trọn niềm tin, vững vàng cam kết.</p>
            </div>

            <div>
              <h3 className="font-bold mb-3">CHẤT LƯỢNG</h3>
              <p>Chỉn chu trong từng sản phẩm, công trình.</p>
            </div>

            <div>
              <h3 className="font-bold mb-3">TRÁCH NHIỆM</h3>
              <p>Tận tâm trong từng hành động.</p>
            </div>

            <div>
              <h3 className="font-bold mb-3">PHÁT TRIỂN</h3>
              <p>Không ngừng đổi mới, vươn đến tương lai.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="py-24"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">
            Lĩnh vực hoạt động
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border p-8 rounded-xl">
              Xây nhà trọn gói
            </div>

            <div className="border p-8 rounded-xl">
              Thi công nhà xưởng
            </div>

            <div className="border p-8 rounded-xl">
              Cải tạo công trình
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">
            Vì sao nên chọn chúng tôi?
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>✓ Tư vấn miễn phí</div>
            <div>✓ Chi phí cạnh tranh</div>
            <div>✓ Báo giá minh bạch</div>
            <div>✓ Đồng hành tận tâm</div>
            <div>✓ Thi công đúng tiến độ</div>
            <div>✓ Đảm bảo chất lượng</div>
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section
        id="commitment"
        className="py-24"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">
            Cam kết của chúng tôi
          </h2>

          <ul className="space-y-4">
            <li>✓ Thi công đúng tiến độ</li>
            <li>✓ Tư vấn tận tâm</li>
            <li>✓ Chất lượng đặt lên hàng đầu</li>
            <li>✓ Báo giá minh bạch</li>
            <li>✓ Hỗ trợ khách hàng nhanh chóng</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="bg-gray-100 py-24"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">
            Dự án
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-300 h-56 rounded-xl flex items-center justify-center">
              Hình ảnh công trình cập nhật sau
            </div>

            <div className="bg-slate-300 h-56 rounded-xl flex items-center justify-center">
              Hình ảnh công trình cập nhật sau
            </div>

            <div className="bg-slate-300 h-56 rounded-xl flex items-center justify-center">
              Hình ảnh công trình cập nhật sau
            </div>
          </div>
        </div>
      </section>

      {/* GUIDE */}
      <section
        id="guide"
        className="py-24"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8">
            Cẩm nang
          </h2>

          <p>
            Nội dung đang được cập nhật. Trong thời gian tới,
            Yên Lộc Phát sẽ chia sẻ các kiến thức xây dựng,
            kinh nghiệm thi công và các thông tin hữu ích
            dành cho khách hàng.
          </p>
        </div>
      </section>

      {/* CONTACT */}
<section
  id="contact"
  className="bg-slate-900 text-white py-24"
>
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-4xl font-bold mb-8">
      Liên Hệ
    </h2>

    <p className="text-slate-300 mb-10">
      Yên Lộc Phát luôn sẵn sàng lắng nghe, tư vấn và đồng
      hành cùng khách hàng trên mọi công trình.
    </p>

    <div className="flex flex-wrap gap-4 mb-10">
      <a
        href="tel:0918488660"
        className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold"
      >
        📞 Gọi ngay
      </a>

      <a
        href="https://zalo.me/0918488660"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold"
      >
        💬 Chat Zalo
      </a>

      <a
        href="#"
        className="bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold"
      >
        👍 Facebook (Sắp cập nhật)
      </a>
    </div>

    <div className="space-y-3 text-slate-300 mb-10">
      <p>📞 Hotline: 0918 488 660</p>

      <p>📧 Email: Đang cập nhật</p>

      <p>
        📍 Địa chỉ: 20/1/13 Đặng Thùy Trâm,
        P. Bình Lợi Trung,
        TP. Hồ Chí Minh
      </p>
    </div>

    <div className="rounded-xl overflow-hidden shadow-xl">
      <iframe
        src="https://www.google.com/maps?q=20/1/13%20Dang%20Thuy%20Tram,%20TPHCM&output=embed"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  </div>
</section>
      <footer className="bg-black text-white text-center py-6">
  © 2026 CÔNG TY TNHH TM - DV - XD YÊN LỘC PHÁT
</footer>
{/* Floating Contact Buttons */}
<div className="fixed right-4 bottom-24 z-50 flex flex-col gap-3">

  <a
    href="tel:0918488660"
    className="floating-btn w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl shadow-lg hover:scale-110 transition"
  >
    📞
  </a>

  <a
    href="https://zalo.me/0918488660"
    target="_blank"
    rel="noopener noreferrer"
    className="floating-btn w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition font-bold"
  >
    Z
  </a>

  <a
    href="#"
    className="floating-btn w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl shadow-lg hover:scale-110 transition"
  >
    f
  </a>

  <a
    href="https://www.google.com/maps/search/?api=1&query=20/1/13+Dang+Thuy+Tram+Binh+Loi+Trung+TPHCM"
    target="_blank"
    rel="noopener noreferrer"
    className="floating-btn w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white text-xl shadow-lg hover:scale-110 transition"
  >
    📍
  </a>

</div>

</main>
  );
}