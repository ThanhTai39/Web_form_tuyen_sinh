import { FaFacebookF, FaLinkedinIn, FaTiktok, FaYoutube } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className='bg-[#1353B4] text-white text-sm pt-5 pb-4 px-4 md:px-42'>
      {/* Nội dung chính */}
      <div className='grid md:grid-cols-2 gap-10 py-8 border-b border-blue-400'>
        {/* Cột 1 */}
        <div cl>
          {/* <img
            src='/logo.png' // thay bằng đường dẫn logo bạn có
            alt='Van Hien University Logo'
            className='w-[350px] h-auto '
          /> */}
          <h3 className='text-teal-300 font-bold mb-2'>TRỤ SỞ CHÍNH</h3>
          <ul className='list-disc  leading-[1.6]'>
            <p>HungHau House: 613 Âu Cơ, phường Tân Phú, TP.HCM.</p>
          </ul>
          {/* Cột 2: Email */}
          <div className=' md:text-left leading-[1.6]  mt-4'>
            <p className='text-white/80'>Email: info@vhu.edu.vn</p>
          </div>

          {/* Cột 3: Hotline */}
          <div className=' md:text-left leading-[1.6] mt-2'>
            <p className='text-white/80'>Hotline: 1800 1568</p>
          </div>
          <div className=' md:text-left leading-[1.6] mt-2'>
            <p className='text-white/80'>Website: www.vhu.edu.vn</p>
          </div>
          <div className='flex gap-3 mt-5'>
            <a href='#' className='bg-[#3b5998] p-2 rounded-full'>
              <FaFacebookF size={14} />
            </a>
            <a href='#' className='bg-black p-2 rounded-full'>
              <FaTiktok size={14} />
            </a>
            <a href='#' className='bg-[#ff0000] p-2 rounded-full'>
              <FaYoutube size={14} />
            </a>
            <a href='#' className='bg-[#0077b5] p-2 rounded-full'>
              <FaLinkedinIn size={14} />
            </a>
          </div>
        </div>
        {/* Cột 2 */}
        <div>
          <h3 className='text-teal-300 font-bold mb-2'>CÁC CƠ SỞ ĐÀO TẠO</h3>
          <ul className='list-disc ml-6 leading-[2.0]'>
            <li>Harmony Campus: 624 Âu Cơ, phường Bảy Hiền, TP.HCM.</li>
            <li>HungHau Campus: Khu chức năng, 13E Đại lộ Nguyễn Văn Linh, xã Bình Hưng, TP.HCM.</li>
            <li>myU Campus: 665 - 667 - 669 Điện Biên Phủ, phường Bàn Cờ, TP.HCM.</li>
            <li>8-14 Nguyễn Bá Tuyên, phường Bảy Hiền, TP.HCM.</li>
            <li>2A2 Quốc lộ 1A, phường Thới An, TP.HCM.</li>
            <li>615 Âu Cơ, phường Tân Phú, TP.HCM.</li>
          </ul>
        </div>
      </div>

      {/* Dòng bản quyền & mạng xã hội */}
      <div className='  items-center mt-4 text-xs'>
        <p className=' text-center'>Copyright © 2025 Van Hien University. All rights reserved</p>
        {/* <div className='flex gap-3 mt-3 md:mt-0'>
          <a href='#' className='bg-[#3b5998] p-2 rounded-full'>
            <FaFacebookF size={14} />
          </a>
          <a href='#' className='bg-black p-2 rounded-full'>
            <FaTiktok size={14} />
          </a>
          <a href='#' className='bg-[#ff0000] p-2 rounded-full'>
            <FaYoutube size={14} />
          </a>
          <a href='#' className='bg-[#0077b5] p-2 rounded-full'>
            <FaLinkedinIn size={14} />
          </a>
        </div> */}
      </div>
    </footer>
  )
}
