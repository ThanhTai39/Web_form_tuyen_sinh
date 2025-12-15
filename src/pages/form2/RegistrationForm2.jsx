import { useState, useEffect, useCallback, useRef } from 'react';
import ThongTinThiSinh from './ThongTinThiSinh';
import ThongTinDangKy from './ThongTinDangKy';
import GiayToYeuCau from './GiayToYeuCau';

export default function RegistrationForm2() {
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
        // Form2 specific
        admissionMethod: '',
        graduationStatus: 'Chưa có giấy chứng nhận Tốt nghiệp tạm thời.(Tôi sẽ nộp bổ sung giấy chứng nhận tốt nghiệp tạm thời trước khi Nhà trường tiến hành xét tuyển)',
        cccdFile: null,
        hocBaFile: null
    });

    const [registrations, setRegistrations] = useState([
        { id: 1, major: '', subjectCombination: '' }
    ]);

    const [gradeData, setGradeData] = useState({});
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

    // Registration Handling
    const handleAddRegistration = () => {
        if (registrations.length < 3) {
            setRegistrations([...registrations, { id: Date.now(), major: '', subjectCombination: '' }]);
        }
    };

    const handleRemoveRegistration = (id) => {
        setRegistrations(registrations.filter(r => r.id !== id));
    };

    const handleRegistrationChange = (id, field, value) => {
        setRegistrations(registrations.map(r =>
            r.id === id ? { ...r, [field]: value } : r
        ));
    };

    // Grade Data Handling with useCallback for performance
    const handleGradeChange = useCallback((subject, semester, value) => {
        setGradeData(prev => ({
            ...prev,
            [subject]: {
                ...prev[subject],
                [semester]: value
            }
        }));
    }, []);

    // File Handling
    const handleFileChange = (fieldName, file) => {
        setFormData(prev => ({
            ...prev,
            [fieldName]: file
        }));
        if (errors[fieldName]) {
            setErrors(prev => ({ ...prev, [fieldName]: '' }));
        }
    };

    const handleRemoveFile = (fieldName) => {
        setFormData(prev => ({
            ...prev,
            [fieldName]: null
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        // 1. Basic Info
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

        // 4. Admission Method
        if (!formData.admissionMethod) newErrors.admissionMethod = "Vui lòng chọn hình thức xét tuyển";

        // 5. Registrations
        registrations.forEach((reg, index) => {
            if (!reg.major) {
                newErrors[`registration_major_${index}`] = "Vui lòng chọn ngành";
            }
            if (!reg.subjectCombination) {
                newErrors[`registration_combination_${index}`] = "Vui lòng chọn tổ hợp môn";
            }
        });

        // 6. Files
        if (!formData.cccdFile) newErrors.cccdFile = "Vui lòng tải lên CCCD";
        if (!formData.hocBaFile) newErrors.hocBaFile = "Vui lòng tải lên học bạ";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validateForm()) {
            alert("Vui lòng kiểm tra lại các trường thông tin còn thiếu hoặc không hợp lệ.");
            return;
        }

        const submissionData = {
            ...formData,
            truongLop10: formData.truongLop10?.name || '',
            truongLop11: formData.truongLop11?.name || '',
            truongLop12: formData.truongLop12?.name || '',
            registrations: registrations,
            gradeData: gradeData,
            cccdFileName: formData.cccdFile?.name,
            hocBaFileName: formData.hocBaFile?.name
        };

        console.log("Submitting Registration Data (Form2):", submissionData);
        alert("Đăng ký thành công! (Dữ liệu đã được gửi - xem console)");
    };

    // Grade input handler
    const handleGradeInput = (e) => {
        let val = e.target.value;
        val = val.replace(",", ".");
        if (val !== "" && (val < 0 || val > 10)) return;
        if (!/^\d*\.?\d{0,2}$/.test(val) && val !== "") return;
        e.target.value = val;
        handleChange(e);
    };

    return (
        <div className="max-w-5xl mx-auto p-6 bg-white shadow-md my-8">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-green-800 uppercase">
                    Đăng ký xét tuyển đại học chính quy 2026
                </h1>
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

            <ThongTinDangKy
                registrations={registrations}
                handleRegistrationChange={handleRegistrationChange}
                handleRemoveRegistration={handleRemoveRegistration}
                handleAddRegistration={handleAddRegistration}
                errors={errors}
                formData={formData}
                handleChange={handleChange}
                gradeData={gradeData}
                handleGradeChange={handleGradeChange}
            />

            <GiayToYeuCau
                formData={formData}
                handleFileChange={handleFileChange}
                handleRemoveFile={handleRemoveFile}
                errors={errors}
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
