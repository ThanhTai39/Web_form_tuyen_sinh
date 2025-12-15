import React from 'react';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Autocomplete from '@mui/material/Autocomplete';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import { MOCK_SCHOOLS, PROVINCES, WARDS } from '../form1/constants';


export default function ThongTinThiSinh({
    formData,
    handleChange,
    errors,
    handleSchoolChange,
    handleGradeInput,
    isCopyAddress,
    setIsCopyAddress
}) {
    return (
        <>
            {/* 1. Thông tin thí sinh */}
            <div className="mb-8">
                <div className="flex items-center mb-4">
                    <div className="bg-green-800 text-white w-10 h-10 flex items-center justify-center rounded-sm">
                        <span className="font-bold text-lg">1</span>
                    </div>
                    <div className="flex-1 ml-3">
                        <h2 className="font-bold uppercase text-green-800">Thông tin thí sinh</h2>
                        <div className="h-[3px] bg-green-800 mt-1"></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <TextField
                        label="Họ lót"
                        variant="outlined"
                        name="hoLot"
                        value={formData.hoLot}
                        onChange={handleChange}
                        required
                        fullWidth
                        error={!!errors.hoLot}
                        helperText={errors.hoLot}
                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <TextField
                            label="Tên"
                            variant="outlined"
                            name="ten"
                            value={formData.ten}
                            onChange={handleChange}
                            required
                            fullWidth
                            error={!!errors.ten}
                            helperText={errors.ten}
                            InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                        />
                        <TextField
                            select
                            label="Giới tính"
                            name="gioiTinh"
                            value={formData.gioiTinh}
                            onChange={handleChange}
                            required
                            fullWidth
                            error={!!errors.gioiTinh}
                            helperText={errors.gioiTinh}
                            InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                        >
                            <MenuItem value="Nam">Nam</MenuItem>
                            <MenuItem value="Nữ">Nữ</MenuItem>
                        </TextField>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <TextField
                        label="Ngày Sinh"
                        type="date"
                        name="ngaySinh"
                        value={formData.ngaySinh}
                        onChange={handleChange}
                        required
                        fullWidth
                        InputLabelProps={{
                            shrink: true,
                            sx: { "& .MuiFormLabel-asterisk": { color: "red" } }
                        }}
                        error={!!errors.ngaySinh}
                        helperText={errors.ngaySinh}
                    />
                    <TextField
                        label="Nơi Sinh: (tỉnh hoặc thành phố)"
                        name="noiSinh"
                        value={formData.noiSinh}
                        onChange={handleChange}
                        required
                        fullWidth
                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                        error={!!errors.noiSinh}
                        helperText={errors.noiSinh}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <TextField
                        label="Số điện thoại"
                        name="sdt"
                        value={formData.sdt}
                        required
                        fullWidth
                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                        inputProps={{ maxLength: 10, inputMode: "numeric", pattern: "[0-9]*" }}
                        onChange={(e) => {
                            if (!/^\d*$/.test(e.target.value)) return;
                            if (e.target.value.length > 10) return;
                            handleChange(e);
                        }}
                        error={!!errors.sdt}
                        helperText={errors.sdt}
                    />
                    <TextField
                        label="Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        fullWidth
                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                        error={!!errors.email || (formData.email !== "" && !formData.email.includes("@"))}
                        helperText={errors.email || (formData.email !== "" && !formData.email.includes("@") ? "Email phải chứa ký tự @" : "")}
                    />
                </div>
                <div className="md:w-1/2 pr-2 mb-6">
                    <TextField
                        label="Nhập CCCD"
                        name="cmnd"
                        value={formData.cmnd}
                        required
                        fullWidth
                        InputLabelProps={{
                            sx: { "& .MuiFormLabel-asterisk": { color: "red" } }
                        }}
                        inputProps={{
                            maxLength: 12,
                            inputMode: "numeric",
                            pattern: "[0-9]*"
                        }}
                        onChange={(e) => {
                            const val = e.target.value;

                            // chỉ cho nhập số
                            if (!/^\d*$/.test(val)) return;

                            // giới hạn 12 số
                            if (val.length > 12) return;

                            handleChange(e);
                        }}
                        error={formData.cmnd !== "" && formData.cmnd.length !== 12}
                        helperText={
                            formData.cmnd !== "" && formData.cmnd.length !== 12
                                ? "CCCD phải đúng 12 số"
                                : ""
                        }
                    />

                </div>

                {/* Hộ khẩu thường trú */}
                <h3 className="font-bold text-green-900 mb-4">Hộ khẩu thường trú</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <TextField
                        select
                        label="Tỉnh/Thành phố thường trú"
                        name="tinhThuongTru"
                        value={formData.tinhThuongTru}
                        onChange={handleChange}
                        required
                        fullWidth
                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                        error={!!errors.tinhThuongTru}
                        helperText={errors.tinhThuongTru}
                    >
                        {PROVINCES.map(p => <MenuItem key={p} value={p}>{p}</MenuItem>)}
                    </TextField>

                    <TextField
                        select
                        label="Phường/xã thường trú"
                        name="phuongThuongTru"
                        value={formData.phuongThuongTru}
                        onChange={handleChange}
                        fullWidth
                    >
                        {WARDS.map(w => <MenuItem key={w} value={w}>{w}</MenuItem>)}
                    </TextField>
                </div>
                <div className="mb-6">
                    <TextField
                        label="Địa chỉ chi tiết: Số nhà, tên đường, tổ/xóm, Khu phố/thôn"
                        name="diaChiChiTietThuongTru"
                        value={formData.diaChiChiTietThuongTru}
                        onChange={handleChange}
                        required
                        fullWidth
                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                        error={!!errors.diaChiChiTietThuongTru}
                        helperText={errors.diaChiChiTietThuongTru}
                    />
                </div>

                {/* Địa chỉ liên lạc */}
                <div className="flex items-center mb-4">
                    <h3 className="font-bold text-green-900 mr-4">Địa chỉ liên lạc</h3>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={isCopyAddress}
                                onChange={(e) => setIsCopyAddress(e.target.checked)}
                            />
                        }
                        label="Như trên"
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <TextField
                        select
                        label="Tỉnh/Thành phố đ/c liên lạc"
                        name="tinhLienLac"
                        value={formData.tinhLienLac}
                        onChange={(e) => !isCopyAddress && handleChange(e)}
                        disabled={isCopyAddress}
                        required
                        fullWidth
                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                        error={!!errors.tinhLienLac}
                        helperText={errors.tinhLienLac}
                    >
                        {PROVINCES.map(p => <MenuItem key={p} value={p}>{p}</MenuItem>)}
                    </TextField>

                    <TextField
                        select
                        label="Phường xã đ/c liên lạc"
                        name="phuongLienLac"
                        value={formData.phuongLienLac}
                        onChange={(e) => !isCopyAddress && handleChange(e)}
                        disabled={isCopyAddress}
                        fullWidth
                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                    >
                        {WARDS.map(w => <MenuItem key={w} value={w}>{w}</MenuItem>)}
                    </TextField>
                </div>
                <div className="mb-6">
                    <TextField
                        label="Địa chỉ liên lạc: Số nhà, tên đường, tổ/xóm, Khu phố/thôn"
                        name="diaChiChiTietLienLac"
                        value={formData.diaChiChiTietLienLac}
                        onChange={(e) => !isCopyAddress && handleChange(e)}
                        disabled={isCopyAddress}
                        required
                        fullWidth
                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                        error={!!errors.diaChiChiTietLienLac}
                        helperText={errors.diaChiChiTietLienLac}
                    />
                </div>

                {/* Tên trường học lớp 10,11,12 */}
                <h3 className="font-bold text-green-900 mb-6">Tên trường học lớp 10,11,12</h3>

                {['10', '11', '12'].map((grade) => (
                    <div key={grade} className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6 items-start pb-4">
                        <div className="md:col-span-6">
                            <Autocomplete
                                value={formData[`truongLop${grade}`]}
                                onChange={(event, newValue) => handleSchoolChange(grade, newValue)}
                                options={MOCK_SCHOOLS}
                                getOptionLabel={(option) => option.name}
                                isOptionEqualToValue={(option, value) => option.code === value?.code}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label={`Trường lớp ${grade}`}
                                        placeholder="Gõ mã trường hoặc tên trường..."
                                        helperText={errors[`truongLop${grade}`] || `Trường hợp bạn không tìm thấy vui lòng chọn trường khác`}
                                        error={!!errors[`truongLop${grade}`]}
                                        required
                                        InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                                    />
                                )}
                            />
                        </div>
                        <div className="md:col-span-3">
                            <TextField
                                label={`Mã trường lớp ${grade}`}
                                value={formData[`maTruongLop${grade}`]}
                                InputProps={{ readOnly: true }}
                                variant="filled"
                                fullWidth
                                size="small"
                                required
                                InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                            />
                        </div>
                        <div className="md:col-span-3">
                            <TextField
                                label={`Mã tỉnh lớp ${grade}`}
                                value={formData[`maTinhLop${grade}`]}
                                InputProps={{ readOnly: true }}
                                variant="filled"
                                fullWidth
                                size="small"
                                required
                                InputLabelProps={{ sx: { "& .MuiFormLabel-asterisk": { color: "red" } } }}
                            />
                        </div>
                    </div>
                ))}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
                    <div>
                        <TextField
                            select
                            label="Khu vực ưu tiên"
                            name="khuVucUuTien"
                            value={formData.khuVucUuTien}
                            onChange={handleChange}
                            fullWidth
                        >
                            <MenuItem value="">Chọn khu vực</MenuItem>
                            <MenuItem value="KV1">KV1</MenuItem>
                            <MenuItem value="KV2">KV2</MenuItem>
                            <MenuItem value="KV2-NT">KV2-NT</MenuItem>
                            <MenuItem value="KV3">KV3</MenuItem>
                        </TextField>
                    </div>
                    <div>
                        <TextField
                            select
                            label="Chọn đối tượng ưu tiên"
                            name="doiTuongUuTien"
                            value={formData.doiTuongUuTien}
                            onChange={handleChange}
                            fullWidth
                        >
                            <MenuItem value="00 - Không thuộc đối tượng ưu tiên">00 - Không thuộc đối tượng ưu tiên</MenuItem>
                            <MenuItem value="01">01</MenuItem>
                            <MenuItem value="02">02</MenuItem>
                        </TextField>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">

                    <TextField
                        label="Điểm TB lớp 10"
                        name="diemTBLop10"
                        value={formData.diemTBLop10}
                        type="text"
                        onChange={handleGradeInput}
                        helperText="Nhập điểm đúng và chính xác vd: 8.08"
                        fullWidth
                    />

                    <TextField
                        label="Điểm TB lớp 11"
                        name="diemTBLop11"
                        value={formData.diemTBLop11}
                        type="text"
                        onChange={handleGradeInput}
                        helperText="Nhập điểm đúng và chính xác vd: 8.08"
                        fullWidth
                    />

                    <TextField
                        label="Điểm TB HK1 lớp 12"
                        name="diemTBHK1Lop12"
                        value={formData.diemTBHK1Lop12}
                        type="text"
                        onChange={handleGradeInput}
                        helperText="Nhập điểm đúng và chính xác vd: 8.08"
                        fullWidth
                    />

                </div>


            </div>
        </>
    )
}
