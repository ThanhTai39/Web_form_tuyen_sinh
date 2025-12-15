import React from 'react';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import { FaPlus, FaTimes } from 'react-icons/fa';
import { MAJORS } from './constants';

export default function NganhHocQuanTam({
    majors,
    handleMajorChange,
    handleRemoveMajor,
    handleAddMajor,
    errors,
    formData,
    handleChange
}) {
    return (
        <div className="mb-8">
            <div className="flex items-center mb-4">
                <div className="bg-green-800 text-white w-10 h-10 flex items-center justify-center rounded-sm">
                    <span className="font-bold text-lg">2</span>
                </div>
                <div className="flex-1 ml-3">
                    <h2 className="font-bold uppercase text-green-800">NGÀNH HỌC QUAN TÂM</h2>
                    <div className="h-[3px] bg-green-800 mt-1"></div>
                </div>
            </div>

            <div className="space-y-4">
                {majors.map((major, index) => (
                    <div key={major.id} className="flex items-center gap-4">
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
                        <div className="flex-1">
                            <TextField
                                select
                                label="Ngành đăng ký"
                                value={major.name}
                                onChange={(e) => handleMajorChange(major.id, e.target.value)}
                                fullWidth
                                required
                                InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                                error={!!errors[`major_${index}`]}
                                helperText={errors[`major_${index}`]}
                            >
                                <MenuItem value="">-- Chọn ngành --</MenuItem>
                                {MAJORS.map((m) => (
                                    <MenuItem key={m} value={m}>{m}</MenuItem>
                                ))}
                            </TextField>
                        </div>
                        {majors.length > 1 && (
                            <button onClick={() => handleRemoveMajor(major.id)} className="mt-2 text-gray-500 hover:text-red-500">
                                <FaTimes size={20} />
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {majors.length < 3 && (
                <div className="mt-4">
                    <Button
                        variant="contained"
                        color="success"
                        startIcon={<FaPlus />}
                        onClick={handleAddMajor}
                        sx={{ backgroundColor: '#166534', '&:hover': { backgroundColor: '#14532d' } }}
                    >
                        Thêm ngành đăng ký
                    </Button>
                </div>
            )}

            <div className="mt-8">
                <FormLabel component="legend" className="font-bold text-red-600 mb-2">Vào thời điểm nộp hồ sơ này, tôi:</FormLabel>
                <RadioGroup
                    name="trangThaiTotNghiep"
                    value={formData.trangThaiTotNghiep}
                    onChange={handleChange}
                >
                    <FormControlLabel value="Đã có bằng Tốt nghiệp" control={<Radio color="success" />} label="Đã có bằng Tốt nghiệp" />
                    <FormControlLabel value="Đã có giấy chứng nhận Tốt nghiệp tạm thời" control={<Radio color="success" />} label="Đã có giấy chứng nhận Tốt nghiệp tạm thời" />
                    <FormControlLabel value="Chưa có giấy chứng nhận Tốt nghiệp tạm thời." control={<Radio color="success" />} label="Chưa có giấy chứng nhận Tốt nghiệp tạm thời." />
                </RadioGroup>
            </div>
        </div>
    );
}
