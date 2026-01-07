import { Award, BookOpen, CalendarDays, GraduationCap, School } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function TuyenSinhSection() {
  const navigate = useNavigate()
  const items = [
    {
      title: 'GHI DANH HỌC BẠ NHẬN HỌC BỔNG ĐẠI HỌC CHÍNH QUY 2026',
      start: '23/10/2025',
      end: '26/10/2025',
      icon: GraduationCap,
      path: '/registration',
    },
    {
      title: 'XÉT TUYỂN TIẾN SĨ ĐỢT 01 NĂM 2025',
      start: '23/10/2025',
      end: '26/10/2025',
      icon: Award,
      path: '/registration-form2',
    },
    {
      title: 'XÉT TUYỂN LIÊN THÔNG ĐỢT 04 NĂM 2025',
      start: '21/08/2025',
      end: '30/11/2025',
      icon: BookOpen,
      path: '/registration',
    },
    {
      title: 'XÉT TUYỂN VĂN BẰNG 2 ĐỢT 04 NĂM 2025',
      start: '23/10/2025',
      end: '26/10/2025',
      icon: School,
      path: '/registration',
    },
  ]

  return (
    <section className='relative py-20 bg-cover bg-center' style={{ backgroundImage: "url('BG.png')" }}>
      <div className='relative max-w-7xl mx-auto px-6'>
        <h2 className='text-center text-white text-4xl font-bold mb-14'>ĐĂNG KÝ XÉT TUYỂN</h2>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {items.map((item, index) => {
            const Icon = item.icon

            return (
              <div
                key={index}
                className='bg-[#eaf3ff] rounded-2xl p-4 text-center
                transition-all duration-300
               
                hover:-translate-y-3 hover:shadow-2xl'
              >
                {/* Icon */}
                <div className='flex justify-center mb-5'>
                  <div className='w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center'>
                    <Icon size={28} />
                  </div>
                </div>

                <h3 className='text-blue-700 font-bold uppercase text-lg mb-6 leading-6'>{item.title}</h3>

                <div className='text-gray-700 mb-2 flex items-center justify-center gap-2'>
                  <CalendarDays size={16} />
                  <span>
                    Ngày bắt đầu: <strong>{item.start}</strong>
                  </span>
                </div>

                <div className='text-gray-700 mb-6 flex items-center justify-center gap-2'>
                  <CalendarDays size={16} />
                  <span>
                    Hạn đăng ký: <strong>{item.end}</strong>
                  </span>
                </div>

                <button onClick={() => navigate(item.path)} className='w-full bg-orange-500 hover:bg-orange-600 cursor-pointer text-white font-semibold py-2 rounded-lg transition'>
                  Đăng ký
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
