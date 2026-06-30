export interface CultureValue {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CulturePrinciple {
  id: string;
  title: string;
  items: string[];
  description: string;
}

export const coreValues: CultureValue[] = [
  {
    id: "nhiet-huyet",
    title: "Nhiệt huyết",
    description: "Thể hiện ở tinh thần lăn xả, tận tâm của đội ngũ giảng viên và nhân viên. Trung tâm luôn cố gắng truyền ngọn lửa đam mê học tiếng Anh, xóa bỏ sự e dè, sợ hãi ngôn ngữ cho học viên, đặc biệt là những bạn mất gốc.",
    icon: "flame"
  },
  {
    id: "quyet-liet",
    title: "Quyết liệt",
    description: "Tập trung hành động mạnh mẽ để hướng tới kết quả. Giá trị này gắn liền với cam kết đầu ra bằng văn bản, không chỉ là lời hứa mà là sự đồng hành và đôn đốc sát sao để học viên đạt mục tiêu.",
    icon: "target"
  },
  {
    id: "sang-tao",
    title: "Sáng tạo",
    description: "Luôn đổi mới phương pháp giảng dạy, tối ưu giáo trình và áp dụng các giải pháp/mẹo làm bài thực chiến giúp học viên tiết kiệm thời gian ôn luyện.",
    icon: "lightbulb"
  },
  {
    id: "ket-noi",
    title: "Kết nối",
    description: "Xây dựng môi trường cởi mở, nơi giảng viên và trợ giảng đóng vai trò như những người đồng hành. Việc tương tác, phản hồi và hỗ trợ luôn được giữ thông suốt.",
    icon: "link"
  },
  {
    id: "yeu-thuong",
    title: "Yêu thương",
    description: "Coi trọng yếu tố con người, thấu hiểu và kiên nhẫn với khó khăn của từng học viên, tạo ra không gian học tập thân thiện, tử tế và đầy cảm hứng.",
    icon: "heart"
  }
];

export const culturePrinciples: CulturePrinciple[] = [
  {
    id: "3-xin",
    title: "3 Xin",
    description: "Ba nguyên tắc giao tiếp cốt lõi thể hiện sự tôn trọng và chuyên nghiệp tại CHAM.",
    items: ["Xin chào", "Xin cảm ơn", "Xin lỗi"]
  },
  {
    id: "5-luon",
    title: "5 Luôn",
    description: "Năm phẩm chất được thực hành hàng ngày, tạo nên văn hóa đặc trưng của CHAM.",
    items: [
      "Luôn mỉm cười",
      "Luôn thấu hiểu",
      "Luôn động viên, khuyến khích",
      "Luôn kết nối và tương tác",
      "Luôn tập trung vào giải pháp"
    ]
  }
];
