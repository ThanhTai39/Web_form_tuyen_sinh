// Danh sách ngành học cho form2
export const MAJORS2 = [
    { code: "7320108", name: "Quản hệ công chúng" },
    { code: "7310401", name: "Tâm lý học" },
    { code: "7340301", name: "Luật" },
    { code: "7340101", name: "Luật kinh tế" },
    { code: "7380101", name: "Kinh tế" },
    { code: "7340201", name: "Quản trị kinh doanh" },
    { code: "7340115", name: "Marketing" },
    { code: "7340122", name: "Kế toán" },
    { code: "7340307", name: "Tài chính - Ngân hàng" },
    { code: "7480201", name: "Công nghệ thông tin" },
];

// Danh sách tổ hợp môn xét tuyển
export const SUBJECT_COMBINATIONS = [
    {
        code: "C00",
        name: "C00 (Ngữ văn, Lịch sử, Địa lý)",
        subjects: [
            { title: "Ngữ Văn", code: "van" },
            { title: "Lịch Sử", code: "su" },
            { title: "Địa Lý", code: "dia" }
        ]
    },
    {
        code: "D01",
        name: "D01 (Toán, Ngữ văn, Tiếng Anh)",
        subjects: [
            { title: "Toán", code: "toan" },
            { title: "Ngữ Văn", code: "van" },
            { title: "Tiếng Anh", code: "tieng_anh" }
        ]
    },
    {
        code: "A00",
        name: "A00 (Toán, Lý, Hóa)",
        subjects: [
            { title: "Toán", code: "toan" },
            { title: "Vật Lý", code: "ly" },
            { title: "Hóa Học", code: "hoa" }
        ]
    },
    {
        code: "A01",
        name: "A01 (Toán, Lý, Tiếng Anh)",
        subjects: [
            { title: "Toán", code: "toan" },
            { title: "Vật Lý", code: "ly" },
            { title: "Tiếng Anh", code: "tieng_anh" }
        ]
    },
    {
        code: "B00",
        name: "B00 (Toán, Hóa học, Sinh học)",
        subjects: [
            { title: "Toán", code: "toan" },
            { title: "Hóa Học", code: "hoa" },
            { title: "Sinh Học", code: "sinh" }
        ]
    },
    {
        code: "D07",
        name: "D07 (Toán, Hóa, Tiếng Anh)",
        subjects: [
            { title: "Toán", code: "toan" },
            { title: "Hóa Học", code: "hoa" },
            { title: "Tiếng Anh", code: "tieng_anh" }
        ]
    },
];

// Hình thức xét tuyển
export const ADMISSION_METHODS = [
    {
        id: "1",
        name: "Hình thức 1 (5 học kỳ): Xét điểm 2 học kỳ lớp 10, 2 học kỳ lớp 11 và HK1 lớp 12",
        semesters: ["HK1 lớp 10", "HK2 lớp 10", "HK1 lớp 11", "HK2 lớp 11", "HK1 lớp 12"]
    },
    {
        id: "2",
        name: "Hình thức 2 (3 học kỳ): Xét điểm 2 học kỳ lớp 11 và HK1 lớp 12",
        semesters: ["HK1 lớp 11", "HK2 lớp 11", "HK1 lớp 12"]
    },
    {
        id: "3",
        name: "Hình thức 3 (2 học kỳ): Xét điểm 2 học kỳ lớp 12",
        semesters: ["HK1 lớp 12", "HK2 lớp 12"]
    },
    {
        id: "4",
        name: "Hình thức 4: Xét điểm trung bình năm lớp 12",
        semesters: ["Điểm TB năm lớp 12"]
    }
];

// Trạng thái tốt nghiệp
export const GRADUATION_STATUS = [
    "Đã có bằng Tốt nghiệp",
    "Đã có giấy chứng nhận Tốt nghiệp tạm thời",
    "Chưa có giấy chứng nhận Tốt nghiệp tạm thời.(Tôi sẽ nộp bổ sung giấy chứng nhận tốt nghiệp tạm thời trước khi Nhà trường tiến hành xét tuyển)"
];
