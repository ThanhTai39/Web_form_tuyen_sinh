import React, { useState, useMemo, memo } from 'react';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import { FaPlus, FaTimes } from 'react-icons/fa';
import { MAJORS2, SUBJECT_COMBINATIONS, ADMISSION_METHODS, GRADUATION_STATUS } from './constants2';

// Memoized grade input component with local state for better performance
const GradeInput = memo(({ subject, semester, value, onChange }) => {
    const [localValue, setLocalValue] = React.useState(value || '');
    const timeoutRef = React.useRef(null);

    // Sync with parent value when it changes externally
    React.useEffect(() => {
        setLocalValue(value || '');
    }, [value]);

    const handleChange = (e) => {
        let val = e.target.value;

        // Replace comma with period
        val = val.replace(',', '.');

        // Only allow numbers, one period, and empty string
        if (val !== '' && !/^\d*\.?\d{0,2}$/.test(val)) {
            return; // Don't update if invalid format
        }

        // Check if value exceeds 10
        const numValue = parseFloat(val);
        if (!isNaN(numValue) && numValue > 10) {
            return; // Don't update if greater than 10
        }

        setLocalValue(val);

        // Debounce update to parent
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            onChange(subject, semester, val);
        }, 300);
    };

    // Cleanup on unmount
    React.useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <input
            type="text"
            inputMode="decimal"
            className="w-full px-2 py-1 border border-gray-300 rounded text-center focus:outline-none focus:ring-1 focus:ring-green-500"
            value={localValue}
            onChange={handleChange}
            placeholder="0"
        />
    );
});

GradeInput.displayName = 'GradeInput';

export default function ThongTinDangKy({
    registrations,
    handleRegistrationChange,
    handleRemoveRegistration,
    handleAddRegistration,
    errors,
    formData,
    handleChange,
    gradeData,
    handleGradeChange
}) {
    // Lấy danh sách tất cả các môn học từ các tổ hợp đã chọn
    const allSubjects = useMemo(() => {
        const subjectsMap = new Map(); // Use Map to avoid duplicates by code
        registrations.forEach(reg => {
            if (reg.subjectCombination) {
                const combination = SUBJECT_COMBINATIONS.find(c => c.code === reg.subjectCombination);
                if (combination) {
                    combination.subjects.forEach(subject => {
                        // subject is now { title: "Toán", code: "toan" }
                        subjectsMap.set(subject.code, subject);
                    });
                }
            }
        });
        return Array.from(subjectsMap.values());
    }, [registrations]);

    // Lấy danh sách học kỳ dựa trên hình thức xét tuyển
    const semesters = useMemo(() => {
        const method = ADMISSION_METHODS.find(m => m.id === formData.admissionMethod);
        return method ? method.semesters : [];
    }, [formData.admissionMethod]);

    return (
        <div className="mb-8">
            <div className="flex items-center mb-4">
                <div className="bg-green-800 text-white w-10 h-10 flex items-center justify-center rounded-sm">
                    <span className="font-bold text-lg">2</span>
                </div>
                <div className="flex-1 ml-3">
                    <h2 className="font-bold uppercase text-green-800">THÔNG TIN ĐĂNG KÝ</h2>
                    <div className="h-[3px] bg-green-800 mt-1"></div>
                </div>
            </div>

            {/* Chọn hình thức xét tuyển */}
            <div className="mb-6">
                <FormLabel component="legend" className="font-bold text-red-600 mb-2">
                    Chọn hình thức xét tuyển <span className="text-red-600">*</span>
                </FormLabel>
                <RadioGroup
                    name="admissionMethod"
                    value={formData.admissionMethod}
                    onChange={handleChange}
                >
                    {ADMISSION_METHODS.map((method) => (
                        <FormControlLabel
                            key={method.id}
                            value={method.id}
                            control={<Radio color="success" />}
                            label={method.name}
                        />
                    ))}
                </RadioGroup>
                {errors.admissionMethod && (
                    <p className="text-red-600 text-sm mt-1">{errors.admissionMethod}</p>
                )}
            </div>

            {/* Danh sách ngành đăng ký */}
            {formData.admissionMethod && (
                <>
                    <div className="space-y-4 mb-4">
                        {registrations.map((registration, index) => (
                            <div key={registration.id} className="border border-gray-300 p-4 rounded relative">
                                <div className="flex flex-wrap items-start gap-4">
                                    <div className="w-20">
                                        <TextField
                                            label="Thứ tự"
                                            value={index + 1}
                                            InputProps={{ readOnly: true }}
                                            variant="filled"
                                            size="small"
                                            fullWidth
                                            inputProps={{ style: { textAlign: 'center' } }}
                                        />
                                    </div>
                                    <div className="flex-1 min-w-[200px]">
                                        <TextField
                                            select
                                            label="Ngành đăng ký"
                                            value={registration.major}
                                            onChange={(e) => handleRegistrationChange(registration.id, 'major', e.target.value)}
                                            fullWidth
                                            required
                                            InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                                            error={!!errors[`registration_major_${index}`]}
                                            helperText={errors[`registration_major_${index}`]}
                                        >
                                            <MenuItem value="">-- Chọn ngành --</MenuItem>
                                            {MAJORS2.map((major) => (
                                                <MenuItem key={major.code} value={major.code}>
                                                    {major.code} - {major.name}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </div>
                                    <div className="flex-1 min-w-[200px]">
                                        <TextField
                                            select
                                            label="Tổ hợp môn"
                                            value={registration.subjectCombination}
                                            onChange={(e) => handleRegistrationChange(registration.id, 'subjectCombination', e.target.value)}
                                            fullWidth
                                            required
                                            InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                                            error={!!errors[`registration_combination_${index}`]}
                                            helperText={errors[`registration_combination_${index}`]}
                                        >
                                            <MenuItem value="">-- Chọn tổ hợp môn --</MenuItem>
                                            {SUBJECT_COMBINATIONS.map((combination) => (
                                                <MenuItem key={combination.code} value={combination.code}>
                                                    {combination.name}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </div>
                                    {registrations.length > 1 && (
                                        <button
                                            onClick={() => handleRemoveRegistration(registration.id)}
                                            className="absolute md:static top-2 right-2 md:top-auto md:right-auto md:mt-2 text-gray-500 hover:text-red-500 z-10"
                                        >
                                            <FaTimes size={20} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {registrations.length < 3 && (
                        <div className="mb-6">
                            <Button
                                variant="contained"
                                color="success"
                                startIcon={<FaPlus />}
                                onClick={handleAddRegistration}
                                sx={{ backgroundColor: '#166534', '&:hover': { backgroundColor: '#14532d' } }}
                            >
                                Thêm ngành đăng ký
                            </Button>
                        </div>
                    )}

                    {/* Bảng điểm */}
                    {allSubjects.length > 0 && semesters.length > 0 && (
                        <div className="overflow-x-auto mb-6">
                            <table className="w-full border-collapse border border-gray-300">
                                <thead>
                                    <tr className="bg-green-100">
                                        <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                                            Môn
                                        </th>
                                        {semesters.map((semester, idx) => (
                                            <th key={idx} className="border border-gray-300 px-4 py-2 text-center font-semibold">
                                                {semester}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {allSubjects.map((subject) => (
                                        <tr key={subject.code}>
                                            <td className="border border-gray-300 px-4 py-2 font-medium text-green-700">
                                                {subject.title}
                                            </td>
                                            {semesters.map((semester, idx) => (
                                                <td key={idx} className="border border-gray-300 px-2 py-2">
                                                    <GradeInput
                                                        subject={subject.code}
                                                        semester={semester}
                                                        value={gradeData[subject.code]?.[semester]}
                                                        onChange={handleGradeChange}
                                                    />
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    <p className="text-xs text-gray-500 mt-2 italic">
                        Vuốt sang phải để xem thêm cột
                    </p>
                </>
            )}

            {/* Trạng thái tốt nghiệp */}
            <div className="mt-8">
                <FormLabel component="legend" className="font-bold text-red-600 mb-2">
                    Vào thời điểm nộp hồ sơ này, tôi:
                </FormLabel>
                <RadioGroup
                    name="graduationStatus"
                    value={formData.graduationStatus}
                    onChange={handleChange}
                >
                    {GRADUATION_STATUS.map((status, index) => (
                        <FormControlLabel
                            key={index}
                            value={status}
                            control={<Radio color="success" />}
                            label={status}
                        />
                    ))}
                </RadioGroup>
            </div>
        </div>
    );
}
