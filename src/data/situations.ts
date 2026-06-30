export interface Situation {
  id: number;
  title: string;
  scenario: string;
  approaches: SituationApproach[];
}

export interface SituationApproach {
  principle: string;
  action: string;
}

export const situations: Situation[] = [
  {
    id: 1,
    title: "Học viên mất động lực",
    scenario: "Học viên mất động lực và muốn tạm dừng khóa học.",
    approaches: [
      {
        principle: "Mỉm cười",
        action: "Tiếp cận học viên bằng thái độ tích cực, thân thiện, không tạo áp lực."
      },
      {
        principle: "Thấu hiểu",
        action: "Lắng nghe lý do, hỏi thăm tình hình cá nhân, tìm hiểu gốc rễ vấn đề."
      },
      {
        principle: "Động viên",
        action: "Khuyến khích, nhắc lại mục tiêu ban đầu, chia sẻ câu chuyện thành công của học viên khác."
      },
      {
        principle: "Kết nối",
        action: "Kết nối với giảng viên, đồng nghiệp để cùng hỗ trợ học viên."
      },
      {
        principle: "Giải pháp",
        action: "Đề xuất điều chỉnh lịch học, phương pháp học phù hợp, hỗ trợ thêm ngoài giờ."
      }
    ]
  },
  {
    id: 2,
    title: "Giảng viên chưa vào lớp",
    scenario: "Đến giờ học nhưng giảng viên chưa vào lớp.",
    approaches: [
      {
        principle: "Mỉm cười",
        action: "Giữ bình tĩnh, mỉm cười với học viên, tạo không khí thoải mái."
      },
      {
        principle: "Thấu hiểu",
        action: "Hiểu rằng có thể có sự cố bất ngờ, không vội phán xét."
      },
      {
        principle: "Động viên",
        action: "Trấn an học viên, cho họ biết tình hình đang được xử lý."
      },
      {
        principle: "Kết nối",
        action: "Liên hệ ngay với giảng viên và quản lý để nắm tình hình."
      },
      {
        principle: "Giải pháp",
        action: "Tổ chức hoạt động warm-up, ôn tập hoặc trò chơi tiếng Anh trong lúc chờ."
      }
    ]
  },
  {
    id: 3,
    title: "Gửi nhầm tài liệu",
    scenario: "Trợ giảng mới gửi nhầm tài liệu cho học viên.",
    approaches: [
      {
        principle: "Mỉm cười",
        action: "Không hoảng hốt, giữ thái độ bình tĩnh và chuyên nghiệp."
      },
      {
        principle: "Thấu hiểu",
        action: "Nhận ra sai sót là bình thường, đặc biệt khi mới bắt đầu."
      },
      {
        principle: "Động viên",
        action: "Tự động viên bản thân, rút kinh nghiệm cho lần sau."
      },
      {
        principle: "Kết nối",
        action: "Thông báo ngay với giảng viên và quản lý về sự cố."
      },
      {
        principle: "Giải pháp",
        action: "Gửi lại tài liệu đúng kèm lời xin lỗi chân thành, kiểm tra lại quy trình gửi tài liệu."
      }
    ]
  },
  {
    id: 4,
    title: "Học viên vi phạm nội quy",
    scenario: "Học viên sai phạm/nói chuyện riêng/đi muộn nhiều lần: cần cân bằng giữa \"luôn mỉm cười\" và sự nghiêm túc.",
    approaches: [
      {
        principle: "Mỉm cười",
        action: "Vẫn giữ thái độ thân thiện, không tỏ ra bực bội hay khó chịu."
      },
      {
        principle: "Thấu hiểu",
        action: "Tìm hiểu lý do đi muộn/nói chuyện, có thể do vấn đề cá nhân."
      },
      {
        principle: "Động viên",
        action: "Nhắc nhở nhẹ nhàng, khen ngợi khi họ cải thiện."
      },
      {
        principle: "Kết nối",
        action: "Nói chuyện riêng với học viên sau giờ học, trao đổi với giảng viên."
      },
      {
        principle: "Giải pháp",
        action: "Đặt ra quy tắc rõ ràng ngay từ đầu, nhắc nhở chung cả lớp thay vì chỉ tên cá nhân."
      }
    ]
  }
];
