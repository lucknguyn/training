export interface Training {
  id: number;
  title: string;
  subtitle: string;
  status: 'completed' | 'current' | 'upcoming';
  date?: string;
  summary: string;
  sections: TrainingSection[];
}

export interface TrainingSection {
  title: string;
  content: string;
  items?: string[];
  subsections?: TrainingSubSection[];
}

export interface TrainingSubSection {
  title: string;
  description: string;
  items?: string[];
}

export const trainings: Training[] = [
  {
    id: 1,
    title: "Buổi 1",
    subtitle: "Giới thiệu CHAM TOEIC & Văn hóa CHAM",
    status: "completed",
    date: "Đã hoàn thành",
    summary: "Tìm hiểu về CHAM TOEIC, văn hóa doanh nghiệp 3 Xin - 5 Luôn và 5 giá trị cốt lõi.",
    sections: [
      {
        title: "Giới thiệu CHAM TOEIC",
        content: "CHAM TOEIC là trung tâm luyện thi TOEIC chuyên nghiệp, thành lập ngày 1/11/2016.",
        items: [
          "Founder: chị Nguyễn Thị Bích.",
          "CHAM viết tắt của CHAMPION/CHAMPIONS - Những Nhà Vô Địch.",
          "Sứ mệnh: Giúp sinh viên và người đi làm chinh phục mục tiêu TOEIC.",
          "CHAM mong muốn đồng hành cùng học viên, giúp học viên đạt mục tiêu TOEIC và tự tin hơn trong học tập/công việc."
        ]
      },
      {
        title: "Văn hóa doanh nghiệp",
        content: "Văn hóa CHAM xoay quanh 3 Xin và 5 Luôn.",
        subsections: [
          {
            title: "3 Xin",
            description: "Ba nguyên tắc giao tiếp cốt lõi tại CHAM.",
            items: ["Xin chào", "Xin cảm ơn", "Xin lỗi"]
          },
          {
            title: "5 Luôn",
            description: "Năm phẩm chất luôn được thực hành tại CHAM.",
            items: [
              "Luôn mỉm cười",
              "Luôn thấu hiểu",
              "Luôn động viên, khuyến khích",
              "Luôn kết nối và tương tác",
              "Luôn tập trung vào giải pháp"
            ]
          }
        ]
      },
      {
        title: "5 Giá trị cốt lõi",
        content: "Năm giá trị cốt lõi định hình văn hóa và phương châm hoạt động của CHAM TOEIC.",
        subsections: [
          {
            title: "Nhiệt huyết",
            description: "Thể hiện ở tinh thần lăn xả, tận tâm của đội ngũ giảng viên và nhân viên. Trung tâm luôn cố gắng truyền ngọn lửa đam mê học tiếng Anh, xóa bỏ sự e dè, sợ hãi ngôn ngữ cho học viên, đặc biệt là những bạn mất gốc."
          },
          {
            title: "Quyết liệt",
            description: "Tập trung hành động mạnh mẽ để hướng tới kết quả. Giá trị này gắn liền với cam kết đầu ra bằng văn bản, không chỉ là lời hứa mà là sự đồng hành và đôn đốc sát sao để học viên đạt mục tiêu."
          },
          {
            title: "Sáng tạo",
            description: "Luôn đổi mới phương pháp giảng dạy, tối ưu giáo trình và áp dụng các giải pháp/mẹo làm bài thực chiến giúp học viên tiết kiệm thời gian ôn luyện."
          },
          {
            title: "Kết nối",
            description: "Xây dựng môi trường cởi mở, nơi giảng viên và trợ giảng đóng vai trò như những người đồng hành. Việc tương tác, phản hồi và hỗ trợ luôn được giữ thông suốt."
          },
          {
            title: "Yêu thương",
            description: "Coi trọng yếu tố con người, thấu hiểu và kiên nhẫn với khó khăn của từng học viên, tạo ra không gian học tập thân thiện, tử tế và đầy cảm hứng."
          }
        ]
      },
      {
        title: "Câu hỏi thảo luận",
        content: "Tại sao CHAM lại đặt Nhiệt huyết là giá trị cốt lõi đầu tiên?",
        items: [
          "Nhiệt huyết là trạng thái luôn chủ động, sẵn sàng cống hiến và không ngừng tìm cách tạo ra giá trị, ngay cả khi không có ai nhắc nhở hay giám sát.",
          "Nhiệt huyết không được chứng minh bằng lời nói mà bằng hành động mỗi ngày: chủ động nhận việc, sẵn sàng hỗ trợ đồng đội, kiên trì theo sát học viên, dám nhận trách nhiệm và luôn tìm cách cải thiện kết quả.",
          "CHAM đặt Nhiệt huyết lên đầu tiên bởi đây là gốc rễ của các giá trị còn lại. Một người có nhiệt huyết sẽ tự thúc đẩy bản thân để quyết liệt theo đuổi mục tiêu, luôn học hỏi để phát triển, lan tỏa năng lượng tích cực, có trách nhiệm với học viên và đồng đội.",
          "Nhiệt huyết không phải là cảm xúc nhất thời, mà là thái độ làm việc được thể hiện bằng những hành động chủ động và bền bỉ."
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Buổi 2",
    subtitle: "Thuyết trình nhóm, Review Questions, Khóa học & Bài thu hoạch",
    status: "completed",
    date: "Đã hoàn thành",
    summary: "Thuyết trình nhóm về 3 Xin & 5 Luôn, ôn tập quiz, tìm hiểu khóa học và chính sách lương.",
    sections: [
      {
        title: "Mục đích buổi 2",
        content: "Đánh giá sự chuẩn bị, khả năng thuyết trình và phối hợp nhóm. Phổ cập kiến thức về các khóa đào tạo/mức lương tại CHAM.",
        items: [
          "Warm up bằng quiz ngắn.",
          "Ôn tập thông tin quan trọng từ buổi 1.",
          "Thuyết trình nhóm về 3 Xin và 5 Luôn."
        ]
      },
      {
        title: "Nguyên tắc góp ý",
        content: "Áp dụng nguyên tắc 3 khen 1 chê: luôn khen ngợi trước, góp ý xây dựng sau.",
        items: []
      },
      {
        title: "Điểm cần cải thiện",
        content: "Những điểm quan trọng rút ra từ buổi đào tạo.",
        items: [
          "Cần chuẩn bị kỹ lưỡng trước khi thực hành.",
          "Cần phối hợp tốt giữa các thành viên trong team để bài thuyết trình trôi chảy."
        ]
      },
      {
        title: "Nội dung cần ghi nhớ",
        content: "Những điều trợ giảng cần luôn nhớ và thực hành.",
        items: [
          "Luôn có mặt trước ít nhất 5 phút của buổi đào tạo/giảng dạy.",
          "Làm việc theo văn hóa doanh nghiệp: luôn mỉm cười, nhiệt huyết, tích cực với học viên và đồng nghiệp.",
          "Chuẩn bị kỹ trước khi lên lớp và trước các công việc được giao."
        ]
      },
      {
        title: "Mức lương trợ giảng",
        content: "Thông tin mức lương theo từng loại lớp.",
        items: [
          "Lớp PT: 150k/buổi.",
          "Lớp T: 180k/buổi.",
          "Lớp VIP: 225k/buổi."
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Buổi 3",
    subtitle: "Coming Soon",
    status: "upcoming",
    summary: "Nội dung buổi này sẽ được cập nhật sau khi hoàn thành buổi đào tạo.",
    sections: []
  },
  {
    id: 4,
    title: "Buổi 4",
    subtitle: "Coming Soon",
    status: "upcoming",
    summary: "Nội dung buổi này sẽ được cập nhật sau khi hoàn thành buổi đào tạo.",
    sections: []
  },
  {
    id: 5,
    title: "Buổi 5",
    subtitle: "Coming Soon",
    status: "upcoming",
    summary: "Nội dung buổi này sẽ được cập nhật sau khi hoàn thành buổi đào tạo.",
    sections: []
  }
];
