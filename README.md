# CHAM TA Training Hub 🏆

**Cổng Đào Tạo Trợ Giảng CHAM TOEIC**

Tổng hợp nội dung đào tạo trợ giảng CHAM TOEIC — xem buổi đào tạo, văn hóa doanh nghiệp, khóa học, quiz ôn tập, upload tài liệu và viết bài thu hoạch.

## 🚀 Bắt đầu

### Yêu cầu
- **Node.js** >= 18
- **npm** >= 9

### Cài đặt

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

### Build production

```bash
npm run build
npm start
```

## 🌐 Deploy lên Vercel

1. Push code lên GitHub
2. Truy cập [vercel.com](https://vercel.com)
3. Import repository
4. Vercel sẽ tự detect Next.js và cấu hình
5. Click **Deploy**

Hoặc dùng Vercel CLI:

```bash
npx vercel
```

## 📁 Cấu trúc dự án

```
cham-training-hub/
├── public/
│   ├── images/
│   │   └── campuses/      # Ảnh 7 cơ sở (campus-1.png ... campus-7.png)
│   └── files/              # Tài liệu tĩnh
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles + Tailwind v4 theme
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Main page
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── OverviewSection.tsx
│   │   ├── TrainingSection.tsx
│   │   ├── CultureSection.tsx
│   │   ├── CampusSection.tsx
│   │   ├── CourseSection.tsx
│   │   ├── QuizSection.tsx
│   │   ├── SituationSection.tsx
│   │   ├── DocumentSection.tsx
│   │   ├── ReflectionSection.tsx
│   │   ├── AdminGuide.tsx
│   │   └── Footer.tsx
│   └── data/
│       ├── trainings.ts    # Dữ liệu buổi đào tạo
│       ├── quizzes.ts      # Câu hỏi quiz
│       ├── courses.ts      # Khóa học
│       ├── culture.ts      # Văn hóa doanh nghiệp
│       ├── campuses.ts     # Cơ sở
│       └── situations.ts   # Tình huống trợ giảng
├── package.json
├── tsconfig.json
├── next.config.mjs
├── postcss.config.mjs
└── eslint.config.mjs
```

## 📝 Cập nhật dữ liệu

| Muốn thêm... | Sửa file |
|---|---|
| Buổi đào tạo mới | `src/data/trainings.ts` |
| Câu hỏi quiz | `src/data/quizzes.ts` |
| Khóa học | `src/data/courses.ts` |
| Cơ sở | `src/data/campuses.ts` |
| Tình huống | `src/data/situations.ts` |
| Ảnh/file tĩnh | `public/images/` hoặc `public/files/` |

## 🔧 Nâng cấp sau này

- **Upload thật**: Thay localStorage bằng **Supabase Storage** hoặc **Vercel Blob**
- **Database**: Thay data tĩnh bằng **Supabase Database**
- **Auth**: Thêm đăng nhập bằng **Supabase Auth** hoặc **NextAuth.js**

## ⚠️ Lưu ý

- Câu hỏi quiz #9 có đáp án gốc `"Nhiệt huyết - kết nội"` có thể là lỗi đánh máy. Đã sửa thành `"Quyết liệt - Kết nối"` (giá trị cốt lõi thứ 2 và 4). Có flag `needsConfirmation: true` trong code.
- Upload tài liệu và bài thu hoạch hiện lưu bằng **localStorage** (demo trên trình duyệt).

## 🎨 Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **lucide-react** (icons)
- **jsPDF** (export PDF)

---

Made with ❤️ by CHAM Team — CHAMPION 🏆
