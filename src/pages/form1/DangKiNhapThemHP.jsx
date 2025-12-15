import React from 'react';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

export default function DangKiNhapThemHP({
    formData,
    handleChange,
    setFormData // Need this for checkbox because it needs direct state manipulation or a specific handler
}) {
    return (
        <div className="mb-8">
            <div className="flex items-center mb-4">
                <div className="bg-green-800 text-white w-10 h-10 flex items-center justify-center rounded-sm">
                    <span className="font-bold text-lg">3</span>
                </div>
                <div className="flex-1 ml-3">
                    <h2 className="font-bold uppercase text-green-800">Đăng ký nhận thêm học bổng</h2>
                    <div className="h-[3px] bg-green-800 mt-1"></div>
                </div>
            </div>

            <h3 className="font-bold text-red-600 mb-2">Học bổng "Hội nhập công dân toàn cầu"</h3>
            <FormControlLabel
                control={
                    <Checkbox
                        checked={formData.chungChiIELTS}
                        onChange={(e) => setFormData({ ...formData, chungChiIELTS: e.target.checked })}
                    />
                }
                label={<span className="text-blue-500">Chứng chỉ IELTS trên 6.0</span>}
            />

            <h3 className="font-bold text-red-600 mb-2 mt-4">Học bổng "Tài năng"</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <TextField
                    select
                    label="Chọn giải tài năng"
                    name="giaiTaiNang"
                    value={formData.giaiTaiNang}
                    onChange={handleChange}
                    fullWidth
                >
                    <MenuItem value="">Chọn giải tài năng</MenuItem>
                    <MenuItem value="Học sinh giỏi cấp tỉnh">Học sinh giỏi cấp tỉnh</MenuItem>
                    <MenuItem value="Học sinh giỏi cấp quốc gia">Học sinh giỏi cấp quốc gia</MenuItem>
                </TextField>
                <TextField
                    label="Lĩnh vực/Môn đạt giải"
                    name="linhVucTaiNang"
                    value={formData.linhVucTaiNang}
                    onChange={handleChange}
                    fullWidth
                />
                <TextField
                    select
                    label="Điểm số/Thứ hạng"
                    name="hangTaiNang"
                    value={formData.hangTaiNang}
                    onChange={handleChange}
                    fullWidth
                >
                    <MenuItem value="">Điểm số/Thứ hạng</MenuItem>
                    <MenuItem value="Giải Nhất">Giải Nhất</MenuItem>
                    <MenuItem value="Giải Nhì">Giải Nhì</MenuItem>
                </TextField>
            </div>
        </div>
    );
}
