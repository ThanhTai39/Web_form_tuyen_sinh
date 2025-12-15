import { FaFacebookF, FaTiktok, FaYoutube, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1353B4] text-white text-sm pt-10 pb-4 px-4 md:px-42">
      <div className="grid grid-cols-1 md:grid-cols-3  border-b border-blue-400 pb-3 gap-6">
        {/* Cột 1: Logo */}

        <img
          src="/logo.png" // thay bằng đường dẫn logo bạn có
          alt="Van Hien University Logo"
          className="w-full h-full object-contain"
        />



        {/* Cột 2: Email */}
        <div className=" md:text-left">
          <p className="text-white/80">Email</p>
          <p className="font-semibold">info@vhu.edu.vn</p>
        </div>

        {/* Cột 3: Hotline */}
        <div className=" md:text-left">
          <p className="text-white/80">Hotline</p>
          <p className="font-semibold">1800 1568</p>
        </div>
      </div>

      {/* Nội dung chính */}
      <div className="grid md:grid-cols-3 gap-10 py-8 border-b border-blue-400">
        {/* Cột 1 */}
        <div>
          <h3 className="text-teal-300 font-bold mb-2">TRỤ SỞ CHÍNH</h3>
          <ul className="list-disc ml-6 leading-[1.6]">
            <li>HungHau House: 613 Âu Cơ, phường Tân Phú, TP.HCM.</li>
          </ul>

          <h3 className="text-teal-300 font-bold mt-4 mb-2">CÁC CƠ SỞ ĐÀO TẠO</h3>
          <ul className="list-disc ml-6 leading-[1.6]">
            <li>Harmony Campus: 624 Âu Cơ, phường Bảy Hiền, TP.HCM.</li>
            <li>
              HungHau Campus: Khu chức năng, 13E Đại lộ Nguyễn Văn Linh, xã Bình Hưng, TP.HCM.
            </li>
            <li>myU Campus: 665 - 667 - 669 Điện Biên Phủ, phường Bàn Cờ, TP.HCM.</li>
            <li>8-14 Nguyễn Bá Tuyên, phường Bảy Hiền, TP.HCM.</li>
            <li>2A2 Quốc lộ 1A, phường Thới An, TP.HCM.</li>
            <li>615 Âu Cơ, phường Tân Phú, TP.HCM.</li>
          </ul>
        </div>

        {/* Cột 2 */}
        <div>
          <h3 className="text-teal-300 font-bold mb-2">Trung tâm</h3>
          <ul className="leading-[1.6] space-y-1">
            <li>Trung tâm Tin học</li>
            <li>Trung tâm Ngoại ngữ</li>
            <li>Trung tâm Học liệu</li>
            <li>Trung tâm Tư vấn tuyển sinh</li>
            <li>Trung tâm Chăm sóc người học</li>
            <li>Trung tâm Hợp tác doanh nghiệp</li>
            <li>Trung tâm Phục vụ Cộng đồng Sinh viên</li>
            <li>Trung tâm Tham vấn tâm lý</li>
            <li>Trung tâm Khảo thí & Đảm bảo chất lượng</li>
          </ul>
        </div>

        {/* Cột 3 */}
        <div>
          <h3 className="text-teal-300 font-bold mb-2">Phòng - Ban</h3>
          <ul className="leading-[1.6] space-y-1">
            <li>Ban Quản lý đào tạo</li>
            <li>Ban Hành chính nhân sự</li>
            <li>Ban Tài chính</li>
            <li>Ban Quản lý khoa học</li>
            <li>Tạp chí khoa học</li>
            <li>Cựu Sinh viên</li>
            <li>Đoàn thanh niên - Hội sinh viên</li>
          </ul>
        </div>
      </div>

      {/* Dòng bản quyền & mạng xã hội */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-4 text-xs">
        <p>Copyright © 2025 Van Hien University. All rights reserved</p>
        <div className="flex gap-3 mt-3 md:mt-0">
          <a href="#" className="bg-[#3b5998] p-2 rounded-full">
            <FaFacebookF size={14} />
          </a>
          <a href="#" className="bg-black p-2 rounded-full">
            <FaTiktok size={14} />
          </a>
          <a href="#" className="bg-[#ff0000] p-2 rounded-full">
            <FaYoutube size={14} />
          </a>
          <a href="#" className="bg-[#0077b5] p-2 rounded-full">
            <FaLinkedinIn size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
