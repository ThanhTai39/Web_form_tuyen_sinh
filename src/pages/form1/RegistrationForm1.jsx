import { useState, useEffect } from 'react';
import ThongTinThiSinh from './ThongTinThiSinh';
import NganhHocQuanTam from './NganhHocQuanTam';
import DangKiNhapThemHP from './DangKiNhapThemHP';

export default function RegistrationForm1() {
    const [formData, setFormData] = useState({
        hoLot: '',
        ten: '',
        gioiTinh: 'Nam',
        ngaySinh: '',
        noiSinh: '',
        cmnd: '',
        sdt: '',
        email: '',
        // Permanent Address
        tinhThuongTru: '',

        phuongThuongTru: '',
        diaChiChiTietThuongTru: '',
        // Contact Address
        tinhLienLac: '',

        phuongLienLac: '',
        diaChiChiTietLienLac: '',
        // School Details
        truongLop10: null,
        truongLop11: null,
        truongLop12: null,

        maTruongLop10: '',
        maTinhLop10: '',
        diemTBLop10: '',

        maTruongLop11: '',
        maTinhLop11: '',
        diemTBLop11: '',

        maTruongLop12: '',
        maTinhLop12: '',
        diemTBHK1Lop12: '',

        // Priority
        khuVucUuTien: '',
        doiTuongUuTien: '00 - Không thuộc đối tượng ưu tiên',
        // Scholarship
        chungChiIELTS: false,
        giaiTaiNang: '',
        linhVucTaiNang: '',
        hangTaiNang: '',

        trangThaiTotNghiep: 'Chưa có giấy chứng nhận Tốt nghiệp tạm thời.'
    });

    const [majors, setMajors] = useState([{ id: 1, name: '' }]);
    const [isCopyAddress, setIsCopyAddress] = useState(false);
    const [errors, setErrors] = useState({});

    // Handle Input Change for basic fields
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    // Handle Address Copy Logic
    useEffect(() => {
        if (isCopyAddress) {
            setFormData(prev => ({
                ...prev,
                tinhLienLac: prev.tinhThuongTru,

                phuongLienLac: prev.phuongThuongTru,
                diaChiChiTietLienLac: prev.diaChiChiTietThuongTru
            }));
            // Also clear errors for contact address if copying
            setErrors(prev => ({
                ...prev,
                tinhLienLac: '',

                phuongLienLac: '',
                diaChiChiTietLienLac: ''
            }));
        }
    }, [isCopyAddress, formData.tinhThuongTru, formData.phuongThuongTru, formData.diaChiChiTietThuongTru]);

    // Handle School Selection
    const handleSchoolChange = (grade, newValue) => {
        setFormData(prev => ({
            ...prev,
            [`truongLop${grade}`]: newValue,
            [`maTruongLop${grade}`]: newValue ? newValue.code : '',
            [`maTinhLop${grade}`]: newValue ? newValue.provinceCode : ''
        }));
        if (errors[`truongLop${grade}`]) {
            setErrors(prev => ({ ...prev, [`truongLop${grade}`]: '' }));
        }
    };

    // Major Handling
    const handleAddMajor = () => {
        if (majors.length < 3) {
            setMajors([...majors, { id: Date.now(), name: '' }]);
        }
    };

    const handleRemoveMajor = (id) => {
        setMajors(majors.filter(m => m.id !== id));
    };

    const handleMajorChange = (id, value) => {
        setMajors(majors.map(m => m.id === id ? { ...m, name: value } : m));
    };

    const validateForm = () => {
        const newErrors = {};

        // 1. Info
        if (!formData.hoLot) newErrors.hoLot = "Vui lòng nhập họ lót";
        if (!formData.ten) newErrors.ten = "Vui lòng nhập tên";
        if (!formData.gioiTinh) newErrors.gioiTinh = "Vui lòng chọn giới tính";
        if (!formData.ngaySinh) newErrors.ngaySinh = "Vui lòng chọn ngày sinh";
        if (!formData.noiSinh) newErrors.noiSinh = "Vui lòng nhập nơi sinh";

        if (!formData.sdt) {
            newErrors.sdt = "Vui lòng nhập số điện thoại";
        } else if (formData.sdt.length !== 10) {
            newErrors.sdt = "Số điện thoại phải có 10 số";
        }

        if (!formData.email) {
            newErrors.email = "Vui lòng nhập email";
        } else if (!formData.email.includes('@')) {
            newErrors.email = "Email không hợp lệ";
        }

        if (!formData.cmnd) {
            newErrors.cmnd = "Vui lòng nhập CCCD";
        } else if (formData.cmnd.length !== 12) {
            newErrors.cmnd = "Nhập CCCD phải đúng 12 số";
        }


        // 2. Address
        if (!formData.tinhThuongTru) newErrors.tinhThuongTru = "Vui lòng chọn Tỉnh/TP";

        if (!formData.diaChiChiTietThuongTru) newErrors.diaChiChiTietThuongTru = "Vui lòng nhập địa chỉ";

        if (!formData.tinhLienLac) newErrors.tinhLienLac = "Vui lòng chọn Tỉnh/TP";

        if (!formData.diaChiChiTietLienLac) newErrors.diaChiChiTietLienLac = "Vui lòng nhập địa chỉ";

        // 3. Schools
        if (!formData.truongLop10) newErrors.truongLop10 = "Vui lòng chọn trường lớp 10";
        if (!formData.truongLop11) newErrors.truongLop11 = "Vui lòng chọn trường lớp 11";
        if (!formData.truongLop12) newErrors.truongLop12 = "Vui lòng chọn trường lớp 12";

        // 4. Majors
        // Check if any major is empty
        majors.forEach((m, index) => {
            if (!m.name) {
                newErrors[`major_${index}`] = "Vui lòng chọn ngành";
            }
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validateForm()) {
            alert("Vui lòng kiểm tra lại các trường thông tin còn thiếu hoặc không hợp lệ.");
            return;
        }

        // Tạo object thông tin học bổng để stringify theo yêu cầu
        const scholarshipData = {
            ielts_6: formData.chungChiIELTS ? "có" : "không",
            tainang: formData.giaiTaiNang || "",
            linhvuc: formData.linhVucTaiNang || "",
            diemso: formData.hangTaiNang || ""
        };

        const submissionData = {
            ...formData,
            truongLop10: formData.truongLop10?.name || '',
            truongLop11: formData.truongLop11?.name || '',
            truongLop12: formData.truongLop12?.name || '',
            majors: majors.map(m => m.name),
            thongtin_hocbong: JSON.stringify(scholarshipData)
        };
        console.log("Submitting Registration Data:", submissionData);
        alert("Đăng ký thành công! (Dữ liệu đã được gửi - xem console)");
    };

    // hàm nhập điểm chuyển từ phẩy sang chấm, chấm thì giữ nguyên và sẽ lấy 2 số sau chấm
    const handleGradeInput = (e) => {
        let val = e.target.value;

        // Nếu người dùng nhập dấu phẩy → tự đổi thành dấu chấm
        val = val.replace(",", ".");

        // Giới hạn giá trị 0–10
        if (val !== "" && (val < 0 || val > 10)) return;

        // Giới hạn tối đa 2 số thập phân
        if (!/^\d*\.?\d{0,2}$/.test(val) && val !== "") return;

        // Gắn lại vào event để handleChange nhận giá trị đã xử lý
        e.target.value = val;
        handleChange(e);
    };

    return (
        <div className="max-w-5xl mx-auto p-6 bg-white shadow-md my-8">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-green-800 uppercase">Ghi danh học bạ nhận học bổng đại học chính quy 2026</h1>
            </div>

            <ThongTinThiSinh
                formData={formData}
                handleChange={handleChange}
                errors={errors}
                handleSchoolChange={handleSchoolChange}
                handleGradeInput={handleGradeInput}
                isCopyAddress={isCopyAddress}
                setIsCopyAddress={setIsCopyAddress}
            />

            <NganhHocQuanTam
                majors={majors}
                handleMajorChange={handleMajorChange}
                handleRemoveMajor={handleRemoveMajor}
                handleAddMajor={handleAddMajor}
                errors={errors}
                formData={formData}
                handleChange={handleChange}
            />

            <DangKiNhapThemHP
                formData={formData}
                handleChange={handleChange}
                setFormData={setFormData}
            />

            <div className="text-center">
                <button
                    onClick={handleSubmit}
                    className="bg-[#056839] hover:bg-[#04562F] text-white font-medium py-3 px-8 rounded shadow-lg uppercase text-lg transition-colors"
                >
                    Đăng ký
                </button>
            </div>
        </div>
    );
}
