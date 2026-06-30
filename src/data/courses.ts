export interface Course {
  id: string;
  name: string;
  category: 'L&R' | 'S&W';
  targetAudience: string;
  inputLevel?: string;
  outputLevel: string;
  highlights: string[];
  color: string;
}

export const courses: Course[] = [
  {
    id: "pre-toeic",
    name: "Pre TOEIC",
    category: "L&R",
    targetAudience: "Học viên mới học, mất gốc, TOEIC dưới 350.",
    outputLevel: "350+",
    highlights: [
      "Phát âm IPA",
      "Từ vựng khoảng 1.400 từ",
      "Ngữ pháp cơ bản A1",
      "Nghe Part 1 TOEIC",
      "Video hướng dẫn"
    ],
    color: "#F7C948"
  },
  {
    id: "toeic-level-1",
    name: "TOEIC Level 1",
    category: "L&R",
    targetAudience: "Học viên có nền tảng cơ bản nhưng chưa vững.",
    inputLevel: "350",
    outputLevel: "500+",
    highlights: [
      "Từ vựng khoảng 3.000 từ",
      "Củng cố ngữ pháp A2",
      "Nghe TOEIC 4 phần",
      "Video hướng dẫn"
    ],
    color: "#C5161D"
  },
  {
    id: "toeic-level-2",
    name: "TOEIC Level 2",
    category: "L&R",
    targetAudience: "Học viên có nền tảng tương đối.",
    inputLevel: "500",
    outputLevel: "650+",
    highlights: [
      "Luyện nghe theo bộ đề chuẩn format",
      "Đọc Part 5, 6, 7",
      "Ngữ pháp chuyên sâu",
      "Chữa đề"
    ],
    color: "#172033"
  },
  {
    id: "toeic-speaking",
    name: "TOEIC Speaking",
    category: "S&W",
    targetAudience: "Học viên đã có nền tảng L&R vững.",
    inputLevel: "600 (L&R)",
    outputLevel: "Speaking 120+",
    highlights: [
      "Luyện toàn bộ các dạng bài Speaking",
      "06 buổi cuối khóa tập trung chữa đề và luyện thi"
    ],
    color: "#B5121B"
  },
  {
    id: "toeic-writing",
    name: "TOEIC Writing",
    category: "S&W",
    targetAudience: "Học viên đã có nền tảng L&R vững.",
    inputLevel: "600 (L&R)",
    outputLevel: "Writing 120+",
    highlights: [
      "Luyện đầy đủ các dạng bài Writing",
      "07 buổi cuối khóa tập trung chữa đề và luyện thi"
    ],
    color: "#C5161D"
  }
];
