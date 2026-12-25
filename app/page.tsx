"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#FBF9F5] text-[#241710] selection:bg-[#C89D54]/30 selection:text-[#241710]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E5DAC8]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="flex flex-col leading-none">
            <span className="font-serif text-xl md:text-2xl font-bold tracking-[0.18em] text-[#241710]">
              YÊN LỘC PHÁT
            </span>
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#A67C37] mt-1">
              Architecture &amp; Construction
            </span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.14em] text-[#3B281E]">
            <a href="#home" className="hover:text-[#A67C37] transition">
              Trang chủ
            </a>
            <a href="#about" className="hover:text-[#A67C37] transition">
              Giới thiệu
            </a>
            <a href="#services" className="hover:text-[#A67C37] transition">
              Dịch vụ
            </a>
            <a href="#commitment" className="hover:text-[#A67C37] transition">
              Cam kết
            </a>
            <a href="#projects" className="hover:text-[#A67C37] transition">
              Dự án
            </a>
            <a href="#guide" className="hover:text-[#A67C37] transition">
              Cẩm nang
            </a>
            <a
              href="#contact"
              className="border border-[#241710] px-4 py-2 text-[#241710] hover:bg-[#241710] hover:text-[#FBF9F5] transition"
            >
              Liên hệ
            </a>
          </nav>

          {/* Mobile Button */}
          <button
            className="lg:hidden text-2xl text-[#241710] p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Mở menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-[#E5DAC8] bg-[#FBF9F5]">
            <div className="flex flex-col px-6 py-5 gap-4 text-xs uppercase tracking-[0.16em] text-[#3B281E]">
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Trang chủ
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                Giới thiệu · About
              </a>
              <a href="#services" onClick={() => setMenuOpen(false)}>
                Dịch vụ · Services
              </a>
              <a href="#commitment" onClick={() => setMenuOpen(false)}>
                Cam kết · Commitment
              </a>
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                Dự án · Projects
              </a>
              <a href="#guide" onClick={() => setMenuOpen(false)}>
                Cẩm nang · Journal
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Liên hệ · Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative bg-gradient-to-br from-[#241710] via-[#322017] to-[#3B281E] text-[#FBF9F5] py-28 md:py-36 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-10 bg-[#C89D54]"></span>
            <p className="uppercase tracking-[0.25em] text-xs font-medium text-[#C89D54]">
              CÔNG TY TNHH TM - DV - XD YÊN LỘC PHÁT
            </p>
          </div>

          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-normal leading-[1.12] tracking-wide max-w-4xl text-[#FBF9F5]">
            KIẾN TẠO CÔNG TRÌNH
            <br />
            <span className="text-[#E6C994]">DỰNG XÂY NIỀM TIN</span>
          </h2>

          <p className="mt-8 text-[#E8DFD1] max-w-2xl text-base md:text-lg leading-relaxed font-light">
            Chuyên xây dựng, thi công và cải tạo công trình với tinh thần tận
            tâm, trách nhiệm và đồng hành cùng khách hàng trên mỗi hành trình
            kiến tạo.
          </p>

          <div className="flex flex-wrap gap-4 mt-12">
            <a
              href="#contact"
              className="bg-[#C89D54] hover:bg-[#B88C42] text-[#241710] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition"
            >
              Tư vấn miễn phí
            </a>

            <a
              href="#projects"
              className="border border-[#C89D54]/70 hover:bg-[#C89D54]/15 text-[#FBF9F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition"
            >
              Xem dự án
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 md:py-28 bg-[#FBF9F5]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#A67C37] font-medium mb-3">
            About Us
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-[#241710] mb-5">
            Chúng tôi là ai?
          </h2>
          <div className="w-16 h-px bg-[#C89D54] mx-auto mb-8"></div>

          <h3 className="font-serif italic text-xl md:text-2xl text-[#8C652A] mb-6">
            Khởi nguồn từ tâm, vươn tầm giá trị
          </h3>

          <p className="text-[#4A3B32] leading-8 text-base md:text-lg max-w-3xl mx-auto font-light">
            Xuất phát từ mong muốn tạo nên những không gian không chỉ vững chắc
            về kết cấu, mà còn là nơi con người được sống trọn với cảm xúc, tự do
            theo đuổi ước mơ và viết nên những câu chuyện của riêng mình, Yên Lộc
            Phát ra đời với tâm huyết kiến tạo những giá trị qua mỗi dự án.
          </p>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-[#F3EDE2] py-24 border-y border-[#E5DAC8]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-16">
          {/* VISION */}
          <div className="bg-[#FBF9F5] border border-[#E5DAC8] p-10 md:p-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#A67C37] font-medium mb-2">
              Vision
            </p>
            <h2 className="font-serif text-3xl text-[#241710] mb-6">
              Tầm nhìn
            </h2>
            <p className="text-[#4A3B32] leading-8 text-base font-light">
              Yên Lộc Phát mong muốn mỗi công trình, mỗi sản phẩm và mỗi dịch vụ
              được tạo nên đều xuất phát từ sự tận tâm và trách nhiệm. Chúng tôi
              không chỉ hướng đến việc đáp ứng nhu cầu, mà còn mong muốn mang lại
              sự an tâm, những trải nghiệm tốt đẹp và giá trị ý nghĩa cho mỗi
              khách hàng trên hành trình đồng hành.
            </p>
          </div>

          {/* MISSION */}
          <div className="bg-[#FBF9F5] border border-[#E5DAC8] p-10 md:p-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#A67C37] font-medium mb-2">
              Mission
            </p>
            <h2 className="font-serif text-3xl text-[#241710] mb-6">
              Sứ mệnh
            </h2>
            <p className="text-[#4A3B32] leading-8 text-base font-light">
              Mang đến những giải pháp xây dựng và dịch vụ thiết thực, tạo nên
              những không gian chất lượng, bền vững và phù hợp với nhu cầu thực
              tế của khách hàng. Chúng tôi tin rằng mỗi công trình được hoàn
              thiện không chỉ là kết quả của kỹ thuật mà còn là kết tinh của
              trách nhiệm, sự tận tâm và niềm tin được xây dựng qua thời gian.
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-[#241710] text-[#FBF9F5] py-24 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C89D54] font-medium mb-3">
              Core Values
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-[#FBF9F5] mb-4">
              Giá trị cốt lõi
            </h2>
            <p className="text-[#E6C994] font-light text-base md:text-lg">
              Nền tảng vững chắc cho hành trình vươn xa
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                title: "UY TÍN",
                en: "Integrity",
                desc: "Giữ trọn niềm tin, vững vàng cam kết.",
              },
              {
                num: "02",
                title: "CHẤT LƯỢNG",
                en: "Quality",
                desc: "Chỉn chu trong từng sản phẩm, công trình.",
              },
              {
                num: "03",
                title: "TRÁCH NHIỆM",
                en: "Responsibility",
                desc: "Tận tâm trong từng hành động.",
              },
              {
                num: "04",
                title: "PHÁT TRIỂN",
                en: "Growth",
                desc: "Không ngừng đổi mới, vươn đến tương lai.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="border border-[#C89D54]/30 bg-[#2E1E15] p-8 hover:border-[#C89D54] transition"
              >
                <span className="font-serif text-sm text-[#C89D54] tracking-widest block mb-6">
                  {item.num}
                </span>
                <h3 className="font-serif text-xl text-[#FBF9F5] tracking-wider mb-1">
                  {item.title}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C89D54]/90 mb-4">
                  {item.en}
                </p>
                <p className="text-[#E8DFD1] text-sm leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 md:py-28 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#A67C37] font-medium mb-3">
              Services
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-[#241710]">
              Lĩnh vực hoạt động
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Xây nhà trọn gói", en: "Turnkey Residential" },
              { title: "Thi công nhà xưởng", en: "Industrial Construction" },
              { title: "Cải tạo công trình", en: "Renovation & Remodeling" },
            ].map((service) => (
              <div
                key={service.title}
                className="bg-[#F3EDE2] border border-[#E5DAC8] p-10 text-center hover:border-[#C89D54] transition"
              >
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#A67C37] mb-3">
                  {service.en}
                </p>
                <h3 className="font-serif text-2xl text-[#241710]">
                  {service.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US & COMMITMENT */}
      <section
        id="commitment"
        className="bg-[#F3EDE2] py-24 border-y border-[#E5DAC8]"
      >
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#A67C37] font-medium mb-2">
              Why Choose Us
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#241710] mb-8">
              Vì sao nên chọn chúng tôi?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Tư vấn miễn phí",
                "Chi phí cạnh tranh",
                "Báo giá minh bạch",
                "Đồng hành tận tâm",
                "Thi công đúng tiến độ",
                "Đảm bảo chất lượng",
              ].map((reason) => (
                <div
                  key={reason}
                  className="bg-[#FBF9F5] border border-[#E5DAC8] px-5 py-4 text-sm text-[#3B281E] flex items-center gap-3"
                >
                  <span className="text-[#C89D54]">✦</span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#241710] text-[#FBF9F5] p-10 md:p-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C89D54] font-medium mb-2">
              Our Commitment
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#FBF9F5] mb-8">
              Cam kết của chúng tôi
            </h2>
            <ul className="space-y-4 text-[#E8DFD1] font-light">
              {[
                "Thi công đúng tiến độ",
                "Tư vấn tận tâm",
                "Chất lượng đặt lên hàng đầu",
                "Báo giá minh bạch",
                "Hỗ trợ khách hàng nhanh chóng",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b border-[#C89D54]/20 pb-3 last:border-0"
                >
                  <span className="text-[#C89D54] text-sm">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 md:py-28 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#A67C37] font-medium mb-3">
              Projects
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-[#241710]">
              Dự án
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-[#F3EDE2] border border-[#E5DAC8] text-[#6E5C51] h-64 flex flex-col items-center justify-center p-6 text-center"
              >
                <span className="font-serif text-2xl text-[#C89D54] mb-2">
                  0{i}
                </span>
                <p className="text-sm font-light">
                  Hình ảnh công trình cập nhật sau
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUIDE */}
      <section
        id="guide"
        className="py-24 bg-[#F3EDE2] border-y border-[#E5DAC8]"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#A67C37] font-medium mb-3">
            Journal &amp; Guide
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#241710] mb-6">
            Cẩm nang
          </h2>
          <p className="text-[#4A3B32] leading-8 text-base md:text-lg font-light">
            Nội dung đang được cập nhật. Trong thời gian tới, Yên Lộc Phát sẽ chia
            sẻ các kiến thức xây dựng, kinh nghiệm thi công và các thông tin hữu
            ích dành cho khách hàng.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#241710] text-[#FBF9F5] py-24 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C89D54] font-medium mb-3">
            Contact Us
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-[#FBF9F5] mb-6">
            Liên hệ
          </h2>

          <p className="text-[#E8DFD1] mb-10 text-base md:text-lg font-light max-w-2xl">
            Yên Lộc Phát luôn sẵn sàng lắng nghe, tư vấn và đồng hành cùng khách
            hàng trên mọi công trình.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="tel:0918488660"
              className="bg-[#C89D54] hover:bg-[#B88C42] text-[#241710] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition"
            >
              Gọi ngay: 0918 488 660
            </a>

            <a
              href="https://zalo.me/0918488660"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#C89D54] text-[#FBF9F5] hover:bg-[#C89D54]/15 px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium transition"
            >
              Chat Zalo
            </a>

            <a
              href="#"
              className="border border-[#E5DAC8]/40 text-[#E8DFD1] hover:border-[#C89D54] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium transition"
            >
              Facebook (Sắp cập nhật)
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-[#E8DFD1] text-sm font-light mb-12 border-t border-[#C89D54]/20 pt-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C89D54] mb-1">
                Hotline
              </p>
              <p className="text-base text-[#FBF9F5]">0918 488 660</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C89D54] mb-1">
                Email
              </p>
              <p className="text-base text-[#FBF9F5]">Đang cập nhật</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C89D54] mb-1">
                Address
              </p>
              <p className="text-base text-[#FBF9F5]">
                20/1/13 Đặng Thùy Trâm, P. Bình Lợi Trung, TP. Hồ Chí Minh
              </p>
            </div>
          </div>

          <div className="overflow-hidden border border-[#C89D54]/30">
            <iframe
              src="https://www.google.com/maps?q=20/1/13%20Dang%20Thuy%20Tram,%20TPHCM&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <footer className="bg-[#1A100B] text-[#CBBBA8] text-center py-8 px-4 text-xs tracking-[0.18em] uppercase border-t border-[#C89D54]/20">
        © 2026 YEN LOC PHAT CO., LTD. All rights reserved.
      </footer>

      {/* Floating Contact Buttons */}
      <div className="fixed right-5 bottom-8 z-50 flex flex-col gap-3">
        <a
          href="tel:0918488660"
          aria-label="Gọi ngay"
          className="w-12 h-12 bg-[#241710] border border-[#C89D54] text-[#C89D54] rounded-full flex items-center justify-center shadow-lg hover:bg-[#C89D54] hover:text-[#241710] transition"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
            />
          </svg>
        </a>

        <a
          href="https://zalo.me/0918488660"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Zalo"
          className="w-12 h-12 bg-[#241710] border border-[#C89D54] text-[#C89D54] rounded-full flex items-center justify-center shadow-lg hover:bg-[#C89D54] hover:text-[#241710] transition text-xs font-serif font-bold tracking-wider"
        >
          Zalo
        </a>

        <a
          href="https://www.google.com/maps/search/?api=1&query=20/1/13+Dang+Thuy+Tram+Binh+Loi+Trung+TPHCM"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Xem bản đồ"
          className="w-12 h-12 bg-[#241710] border border-[#C89D54] text-[#C89D54] rounded-full flex items-center justify-center shadow-lg hover:bg-[#C89D54] hover:text-[#241710] transition"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
        </a>
      </div>
    </main>
  );
}