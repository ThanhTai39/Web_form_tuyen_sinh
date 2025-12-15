import React, { useState } from 'react';
import FormLabel from '@mui/material/FormLabel';
import { FaUpload, FaTimes } from 'react-icons/fa';

export default function GiayToYeuCau({ formData, handleFileChange, handleRemoveFile, errors }) {
    const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB in bytes

    const handleFileInput = (e, fieldName) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            alert(`File quá lớn! Vui lòng chọn file nhỏ hơn 100MB. File hiện tại: ${(file.size / 1024 / 1024).toFixed(2)}MB`);
            e.target.value = ''; // Reset input
            return;
        }

        handleFileChange(fieldName, file);
    };

    return (
        <div className="mb-8">
            <div className="flex items-center mb-4">
                <div className="bg-green-800 text-white w-10 h-10 flex items-center justify-center rounded-sm">
                    <span className="font-bold text-lg">3</span>
                </div>
                <div className="flex-1 ml-3">
                    <h2 className="font-bold uppercase text-green-800">GIẤY TỜ YÊU CẦU</h2>
                    <div className="h-[3px] bg-green-800 mt-1"></div>
                </div>
            </div>

            <div className="space-y-6">
                {/* CCCD Upload */}
                <div>
                    <FormLabel className="font-semibold text-gray-700 mb-2 block">
                        CMND/ CCCD <span className="text-blue-500">Tải file lên định dạng .png, .jpeg, dung lượng &lt; 100MB</span>
                    </FormLabel>

                    {!formData.cccdFile ? (
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-500 transition-colors">
                            <input
                                type="file"
                                id="cccd-upload"
                                accept="image/png,image/jpeg,image/jpg"
                                onChange={(e) => handleFileInput(e, 'cccdFile')}
                                className="hidden"
                            />
                            <label
                                htmlFor="cccd-upload"
                                className="cursor-pointer flex flex-col items-center"
                            >
                                <FaUpload className="text-4xl text-gray-400 mb-2" />
                                <span className="text-gray-600">Chưa có đính kèm file</span>
                                <span className="text-sm text-gray-500 mt-1">Click để chọn file</span>
                            </label>
                        </div>
                    ) : (
                        <div className="border border-green-500 rounded-lg p-4 bg-green-50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="text-green-600">
                                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-800">{formData.cccdFile.name}</p>
                                        <p className="text-sm text-gray-500">
                                            {(formData.cccdFile.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleRemoveFile('cccdFile')}
                                    className="text-red-500 hover:text-red-700 transition-colors"
                                >
                                    <FaTimes size={20} />
                                </button>
                            </div>
                        </div>
                    )}
                    {errors.cccdFile && (
                        <p className="text-red-600 text-sm mt-1">{errors.cccdFile}</p>
                    )}
                </div>

                {/* Học bạ Upload */}
                <div>
                    <FormLabel className="font-semibold text-gray-700 mb-2 block">
                        Học bạ <span className="text-blue-500">Tải file lên định dạng .jpg, .pdf, dung lượng &lt; 100MB</span>
                    </FormLabel>

                    {!formData.hocBaFile ? (
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-500 transition-colors">
                            <input
                                type="file"
                                id="hocba-upload"
                                accept="application/pdf,image/jpeg,image/jpg"
                                onChange={(e) => handleFileInput(e, 'hocBaFile')}
                                className="hidden"
                            />
                            <label
                                htmlFor="hocba-upload"
                                className="cursor-pointer flex flex-col items-center"
                            >
                                <FaUpload className="text-4xl text-gray-400 mb-2" />
                                <span className="text-gray-600">Chưa có đính kèm file</span>
                                <span className="text-sm text-gray-500 mt-1">Click để chọn file</span>
                            </label>
                        </div>
                    ) : (
                        <div className="border border-green-500 rounded-lg p-4 bg-green-50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="text-green-600">
                                        {formData.hocBaFile.type === 'application/pdf' ? (
                                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                                            </svg>
                                        ) : (
                                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                                            </svg>
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-800">{formData.hocBaFile.name}</p>
                                        <p className="text-sm text-gray-500">
                                            {(formData.hocBaFile.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleRemoveFile('hocBaFile')}
                                    className="text-red-500 hover:text-red-700 transition-colors"
                                >
                                    <FaTimes size={20} />
                                </button>
                            </div>
                        </div>
                    )}
                    {errors.hocBaFile && (
                        <p className="text-red-600 text-sm mt-1">{errors.hocBaFile}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
