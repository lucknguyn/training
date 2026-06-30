export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
  needsConfirmation?: boolean;
}

export const quizzes: QuizQuestion[] = [
  {
    id: 1,
    question: "Ý nghĩa của từ CHAM?",
    options: ["Chăm chỉ", "Champion", "Chạm", "Chàm"],
    correctAnswer: "Champion",
    explanation: "CHAM là viết tắt của CHAMPION/CHAMPIONS - Những Nhà Vô Địch."
  },
  {
    id: 2,
    question: "Ngày bắt đầu đổi tên thành CHAM?",
    options: ["21/10/2023", "21/11/2023", "01/11/2023", "30/10/2023"],
    correctAnswer: "01/11/2023",
    explanation: "CHAM chính thức đổi tên/thương hiệu vào ngày 01/11/2023."
  },
  {
    id: 3,
    question: "Đâu là địa chỉ của trụ sở chính của CHAM?",
    options: [
      "Tầng 6 số 16 ngõ 304, đường Hồ Tùng Mậu, quận Bắc Từ Liêm, Hà Nội.",
      "Số 62A Dương Khuê, quận Bắc Từ Liêm, Hà Nội.",
      "Số 3 Dương Quảng Hàm, Quan Hoa, Cầu Giấy, Hà Nội.",
      "Số 60, Ngõ 41 Thái Hà, Trung Liệt, Đống Đa, Hà Nội."
    ],
    correctAnswer: "Tầng 6 số 16 ngõ 304, đường Hồ Tùng Mậu, quận Bắc Từ Liêm, Hà Nội.",
    explanation: "Trụ sở chính của CHAM nằm trên đường Hồ Tùng Mậu."
  },
  {
    id: 4,
    question: "Hiện tại CHAM đang hoạt động ONLINE hay OFFLINE?",
    options: [
      "Chỉ online",
      "Lúc online lúc offline",
      "Cả online và offline",
      "Chỉ offline",
      "Không biết"
    ],
    correctAnswer: "Cả online và offline",
    explanation: "CHAM hiện hoạt động song song cả hình thức online và offline."
  },
  {
    id: 5,
    question: "Trung tâm thành lập vào năm nào?",
    options: ["2015", "2016", "2017", "2018"],
    correctAnswer: "2016",
    explanation: "CHAM TOEIC được thành lập ngày 1/11/2016."
  },
  {
    id: 6,
    question: "Founder của Trung tâm ngoại ngữ CHAM TOEIC là ai?",
    options: [
      "Anh Bùi Kim Điều",
      "Anh Hoàng Xuân Đức",
      "Chị Nguyễn Ngọc Bích",
      "Chị Nguyễn Thị Bích"
    ],
    correctAnswer: "Chị Nguyễn Thị Bích",
    explanation: "Chị Nguyễn Thị Bích là Founder của CHAM TOEIC."
  },
  {
    id: 7,
    question: "Anh Bùi Kim Điều là?",
    options: [
      "Em không biết anh này",
      "CEO",
      "Bạn thân anh Minh",
      "Không quan tâm"
    ],
    correctAnswer: "CEO",
    explanation: "Anh Bùi Kim Điều giữ chức vụ CEO tại CHAM."
  },
  {
    id: 8,
    question: "Có bao nhiêu tính từ trong Giá trị cốt lõi của CHAM?",
    options: ["Ba", "4", "Năm", "Six"],
    correctAnswer: "Năm",
    explanation: "5 giá trị cốt lõi: Nhiệt huyết, Quyết liệt, Sáng tạo, Kết nối, Yêu thương."
  },
  {
    id: 9,
    question: "Giá trị cốt lõi thứ 2 và 4 là?",
    options: [
      "Nhiệt huyết - Kết nối",
      "Quyết liệt - Yêu thương",
      "Kết nối - Sáng tạo",
      "Quyết liệt - Kết nối"
    ],
    correctAnswer: "Quyết liệt - Kết nối",
    explanation: "Thứ tự 5 giá trị: Nhiệt huyết, Quyết liệt, Sáng tạo, Kết nối, Yêu thương.",
    needsConfirmation: true // TODO: Đáp án gốc ghi "Nhiệt huyết - kết nội" có thể là lỗi đánh máy. Đã sửa thành "Quyết liệt - Kết nối" (giá trị thứ 2 và 4). Cần xác nhận lại.
  },
  {
    id: 10,
    question: "Điều nào không xuất hiện trong văn hóa 3 XIN?",
    options: ["Xin chào", "Xin mời", "Xin cảm ơn", "Xin lỗi"],
    correctAnswer: "Xin mời",
    explanation: "3 Xin gồm: Xin chào, Xin cảm ơn, Xin lỗi. Không có 'Xin mời'."
  },
  {
    id: 11,
    question: "Điều nào xuất hiện trong văn hóa 5 LUÔN?",
    options: [
      "Luôn lắng nghe",
      "Luôn suy nghĩ cho người khác",
      "Luôn mỉm cười",
      "Luôn tỉnh ngủ"
    ],
    correctAnswer: "Luôn mỉm cười",
    explanation: "5 Luôn: Mỉm cười, Thấu hiểu, Động viên khuyến khích, Kết nối tương tác, Tập trung giải pháp."
  },
  {
    id: 12,
    question: "TOEIC 2 kỹ năng tại CHAM có bao nhiêu khóa học?",
    options: [
      "2 khóa (Pre, Lv1)",
      "3 khóa (Pre, Lv1, Speaking)",
      "3 khóa (Pre, Lv1, Writing)",
      "3 khóa (Pre, Lv1, Lv2)"
    ],
    correctAnswer: "3 khóa (Pre, Lv1, Lv2)",
    explanation: "TOEIC Listening & Reading (2 kỹ năng) có 3 khóa: Pre TOEIC, Level 1, Level 2."
  },
  {
    id: 13,
    question: "Lớp TOEIC Speaking và Writing tại CHAM yêu cầu đầu vào học viên phải đạt TOEIC 2 kỹ năng tối thiểu?",
    options: ["550", "600", "650", "700"],
    correctAnswer: "600",
    explanation: "Yêu cầu đầu vào TOEIC L&R từ 600+ để học Speaking hoặc Writing."
  },
  {
    id: 14,
    question: 'Sứ mệnh của CHAM: "Giúp sinh viên và người đi làm ... ... mục tiêu TOEIC." Chỗ trống là 2 từ gì?',
    options: ["chinh phục", "đạt được", "hoàn thành", "vượt qua"],
    correctAnswer: "chinh phục",
    explanation: 'Sứ mệnh đầy đủ: "Giúp sinh viên và người đi làm chinh phục mục tiêu TOEIC."'
  }
];
