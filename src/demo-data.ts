export const grades = ['10', '11', '12'] as const;
export type Grade = typeof grades[number];

export type ExamDraft = {
  title: string;
  grade: Grade;
  minutes: number;
  topic: string;
  passage: string;
  reading: string;
  writing: string;
};

export type Exam = ExamDraft & {
  id: string;
  description: string;
  public: boolean;
};

export type Classroom = {
  id: string;
  name: string;
  pin: string;
  examIds: string[];
};

export type Answers = { reading: string; writing: string };
export type Review = { score: number; note: string };
export type Attempt = {
  id: string;
  examId: string;
  classroomId: string | null;
  author: string;
  answers: Answers;
  expiresAt: number;
  submittedAt: number | null;
  review: Review | null;
};

export type Resource = {
  id: string;
  grade: Grade;
  category: string;
  title: string;
  description: string;
  sections: { id: string; title: string; body: string }[];
};

export const sampleExams: Exam[] = [
  {
    id: 'doc-cham', title: 'Nghị luận về thói quen đọc', grade: '12', minutes: 45,
    topic: 'Nghị luận xã hội', public: true,
    description: 'Đọc một tản văn ngắn và bàn về vai trò của việc đọc chậm trong đời sống hôm nay.',
    passage: 'Mỗi buổi chiều, bà tôi đặt một cuốn sách lên bậc cửa. Bà đọc rất chậm. Có lúc, bà dừng lại lâu hơn thời gian cần để đọc hết một trang. Tôi từng hỏi bà chờ điều gì. Bà nói đôi khi cần im lặng một chút để nghe được tiếng nói của mình giữa những câu chữ.',
    reading: 'Chỉ ra một chi tiết cho thấy bà đọc chậm và giải thích ý nghĩa của chi tiết ấy.',
    writing: 'Viết bài nghị luận ngắn về vai trò của việc đọc chậm trong đời sống hôm nay. Dùng một dẫn chứng từ trải nghiệm hoặc quan sát của em.',
  },
  {
    id: 'tho-tu-do', title: 'Đọc một đoạn thơ tự do', grade: '11', minutes: 35,
    topic: 'Thơ', public: true,
    description: 'Khám phá hình ảnh thơ và viết đoạn văn về sự chuyển động của cảm xúc.',
    passage: 'Sân nhà đầy nắng cuối mùa\nChiếc ghế đợi người đi xa\nCon chim nghiêng đầu bên cửa\nNghe mưa trở về trong lá.',
    reading: 'Chọn một hình ảnh gợi cảm giác chờ đợi và giải thích cách em hiểu hình ảnh đó.',
    writing: 'Phân tích sự chuyển động của cảm xúc từ hai dòng đầu đến hai dòng cuối của đoạn thơ.',
  },
  {
    id: 'chi-tiet-truyen', title: 'Chi tiết trong truyện ngắn', grade: '10', minutes: 40,
    topic: 'Truyện ngắn', public: true,
    description: 'Đọc một đoạn truyện và phân tích cách một đồ vật bộc lộ tính cách nhân vật.',
    passage: 'Chiều ấy, Nam tìm thấy một chiếc cúc áo trong ngăn bàn cũ. Em đặt nó cạnh hộp phấn rồi đóng cửa lớp. Sáng hôm sau, chiếc cúc đã nằm trên bàn của cô lao công, cùng một mảnh giấy nhỏ: “Con nghĩ cô đang tìm cái này.”',
    reading: 'Theo em, vì sao nhân vật Nam giữ lại chiếc cúc áo?',
    writing: 'Viết đoạn văn phân tích tác dụng của chi tiết chiếc cúc áo trong việc thể hiện tính cách nhân vật Nam.',
  },
];

export const resources: Resource[] = [
  {
    id: 'luan-diem', grade: '12', category: 'Phiếu luyện', title: 'Từ luận điểm đến dẫn chứng',
    description: 'Nhận ra mối liên hệ giữa ý kiến, lý lẽ và bằng chứng trong một đoạn nghị luận.',
    sections: [
      { id: 'lap-luan', title: 'Mục 1 · Lập luận trong bốn bước', body: 'Viết luận điểm trong một câu. Nêu lý do khiến người đọc nên đồng ý. Chọn một dẫn chứng cụ thể. Viết thêm một câu giải thích dẫn chứng làm sáng tỏ luận điểm như thế nào.' },
      { id: 'dan-chung', title: 'Mục 2 · Tự kiểm tra dẫn chứng', body: 'Hãy thử bỏ dẫn chứng ra khỏi đoạn văn. Nếu lập luận vẫn y nguyên, dẫn chứng có thể đang thiếu liên kết. Bổ sung một câu nêu rõ chi tiết của dẫn chứng chứng minh điều gì.' },
    ],
  },
  {
    id: 'hinh-anh-tho', grade: '11', category: 'Bài giảng', title: 'Đọc hình ảnh thơ',
    description: 'Đặt hình ảnh vào ngữ cảnh và giải thích tác dụng bằng chính câu chữ của bài thơ.',
    sections: [
      { id: 'ngu-canh', title: 'Mục 1 · Đọc trong ngữ cảnh', body: 'Ghi lại từ ngữ xuất hiện trong hình ảnh. Đọc câu trước và câu sau để xác định mối liên hệ. Sau đó giải thích hình ảnh gợi cảm giác hoặc ý nghĩa nào trong đoạn thơ.' },
      { id: 'bai-tap', title: 'Mục 2 · Thử hai cách hiểu', body: 'Chọn một hình ảnh thiên nhiên. Viết hai cách hiểu rồi nêu từ ngữ nào ủng hộ mỗi cách. Giữ cách hiểu có căn cứ rõ hơn trong văn bản.' },
    ],
  },
  {
    id: 'tom-tat-truyen', grade: '10', category: 'Hướng dẫn', title: 'Tóm tắt truyện ngắn',
    description: 'Tìm những sự kiện làm thay đổi tình huống hoặc lựa chọn của nhân vật.',
    sections: [
      { id: 'su-kien', title: 'Mục 1 · Chọn sự kiện', body: 'Đọc truyện một lượt và ghi lại ai làm gì. Đánh dấu những hành động làm thay đổi tình huống hoặc bộc lộ một lựa chọn quan trọng của nhân vật.' },
      { id: 'tom-tat', title: 'Mục 2 · Viết lại', body: 'Viết bản tóm tắt từ bốn đến sáu câu. Kiểm tra xem người chưa đọc truyện có hiểu vì sao sự kiện sau xảy ra hay không.' },
    ],
  },
  {
    id: 'tu-doc-lai', grade: '12', category: 'Phiếu luyện', title: 'Tự đọc lại bài nghị luận',
    description: 'Một danh sách kiểm tra ngắn để tự sửa bài trước khi nộp.',
    sections: [{ id: 'tu-sua', title: 'Mục 1 · Ba dấu hiệu cần tìm', body: 'Tô đậm câu trả lời trực tiếp cho đề. Khoanh đoạn chứa dẫn chứng. Gạch chân câu giải thích dẫn chứng. Nếu thiếu câu giải thích, bổ sung một câu liên hệ sự việc với luận điểm.' }],
  },
];

export const sampleClassroom: Classroom = { id: '12a1', name: '12A1', pin: '248610', examIds: ['doc-cham'] };
export const sampleAttempt: Attempt = {
  id: 'seed-an', examId: 'doc-cham', classroomId: '12a1', author: 'An · Bài mẫu',
  answers: {
    reading: 'Bà dừng lại lâu hơn thời gian cần để đọc hết một trang. Chi tiết này cho thấy bà dừng lại để suy ngẫm khi đọc.',
    writing: 'Đọc chậm tạo khoảng lặng để người đọc hiểu sâu hơn. Khi đọc truyện, em từng trở lại một đoạn hai lần và nhận ra cùng một sự việc được nhìn từ hai nhân vật. Nếu đọc vội em chỉ biết chuyện gì xảy ra. Khi đọc lại, em hiểu vì sao mỗi người có một cách nhìn.',
  },
  expiresAt: 0, submittedAt: 1, review: null,
};

export const emptyDraft: ExamDraft = { title: '', grade: '12', minutes: 45, topic: 'Nghị luận', passage: '', reading: '', writing: '' };
export const importedDraft: ExamDraft = {
  ...emptyDraft,
  title: 'Đọc hiểu và viết về ký ức',
  passage: 'Mỗi lần đi qua con đường cũ, tôi lại nhớ tiếng rao buổi sáng. Âm thanh rất nhỏ ấy đã đi theo tôi đến nhiều nơi khác.',
  reading: 'Nêu một chi tiết gợi ký ức và giải thích vai trò của chi tiết đó trong đoạn văn.',
  writing: 'Trình bày suy nghĩ của em về ý nghĩa của ký ức trong việc hình thành bản sắc cá nhân.',
};

export const rubric = [
  { criterion: 'Bám đề', suggested: 2, max: 2 },
  { criterion: 'Lập luận', suggested: 2.3, max: 3 },
  { criterion: 'Dẫn chứng', suggested: 2.1, max: 3 },
  { criterion: 'Diễn đạt', suggested: 1.6, max: 2 },
];

export function normalize(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
}
