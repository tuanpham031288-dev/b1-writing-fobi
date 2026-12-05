import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req) {
  const body = await req.json();
  const { studentName, sbd, testTitle, part1Questions, part1Answers, part2Prompt, part2Text } = body;

  let result = null;
  let aiErrorMsg = '';

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('Chưa cài đặt biến GEMINI_API_KEY trên Vercel.');
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const wordCount = part2Text.trim() ? part2Text.trim().split(/\s+/).length : 0;

    const prompt = `Bạn là giám khảo chấm thi tiếng Anh chuẩn B1 NNKC. Hãy chấm điểm chính xác và giải thích chi tiết bằng tiếng Việt cho bài thi Writing gồm 2 phần sau:

=== PHẦN 1: VIẾT LẠI CÂU (TỐI ĐA 10 ĐIỂM) ===
${part1Questions.map((q, idx) => `Câu ${idx + 1}:
- Câu gốc: ${q.original}
- Khung câu yêu cầu: ${q.prefix} [___] ${q.suffix}
- Đáp án tham khảo: ${q.sampleAnswer}
- Bài làm của học viên: "${part1Answers[idx] || '(Bỏ trống)'}"`).join('\n\n')}

Quy tắc chấm Phần 1 (RẤT QUAN TRỌNG):
- Tổng điểm tối đa Phần 1 là 10.0 điểm (chia đều cho ${part1Questions.length} câu, mỗi câu tối đa ${(10 / part1Questions.length).toFixed(2)} điểm).
- KHÔNG phân biệt chữ viết hoa hay viết thường; KHÔNG bắt lỗi thừa khoảng trắng (dấu cách dư) ở đầu, cuối hay giữa câu; KHÔNG bắt lỗi dấu chấm/phẩy cuối câu.
- Trong đáp án tham khảo, dấu "/" biểu thị các phương án tương đương (ví dụ "more than / better than" hoặc "more/better than" nghĩa là học viên chọn một trong các phương án đều đạt điểm tối đa).
- CHẤP NHẬN MỌI CÂU VIẾT LẠI KHÁC VỚI ĐÁP ÁN THAM KHẢO miễn là đúng chính tả, đúng ngữ pháp tiếng Anh, khớp với khung câu yêu cầu (${q => q.prefix}...${q => q.suffix}) và giữ nguyên nghĩa gốc của câu đề bài.
- Chỉ trừ điểm khi sai ngữ pháp, sai chính tả từ vựng hoặc làm sai lệch nghĩa câu gốc.

=== PHẦN 2: VIẾT EMAIL / THƯ NGẮN (TỐI ĐA 20 ĐIỂM) ===
- Đề bài: ${part2Prompt}
- Bài làm của học viên (Đếm được ${wordCount} từ): "${part2Text || '(Bỏ trống)'}"

Quy tắc chấm Phần 2 (Tổng 20 điểm, 5 tiêu chí × 4.0 điểm):
1. Số lượng từ (35-45 từ) - tối đa 4.0đ.
2. Bố cục (Layout/Format) - tối đa 4.0đ.
3. Hoàn thành yêu cầu đề (Task Fulfillment) - tối đa 4.0đ.
4. Từ vựng (Vocabulary) - tối đa 4.0đ.
5. Ngữ pháp (Grammar) - tối đa 4.0đ.

Trả về JSON hợp lệ theo cấu trúc:
{
  "part1Score": 0,
  "part1Details": [
    {
      "questionNumber": 1,
      "score": 0,
      "feedback": "Nhận xét chi tiết và giải thích ngữ pháp",
      "suggestedCorrection": "Câu hoàn chỉnh chuẩn"
    }
  ],
  "part2Score": 0,
  "part2Criteria": {
    "wordCountScore": 0,
    "wordCountComment": "Nhận xét tiêu chí số lượng từ (${wordCount} từ)",
    "layoutScore": 0,
    "layoutComment": "Nhận xét bố cục",
    "taskScore": 0,
    "taskComment": "Nhận xét mức độ hoàn thành yêu cầu đề",
    "vocabScore": 0,
    "vocabComment": "Nhận xét từ vựng & chính tả",
    "grammarScore": 0,
    "grammarComment": "Nhận xét ngữ pháp"
  },
  "improvedSample": "Bài viết mẫu nâng cấp chuẩn B1 (35-45 từ)",
  "totalScore30": 0
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });

    const cleanJson = response.text.replace(/```json|```/g, '').trim();
    result = JSON.parse(cleanJson);
  } catch (error) {
    console.error('Grading error:', error);
    aiErrorMsg = error.message || 'Lỗi kết nối Gemini AI.';
  }

  if (process.env.GOOGLE_SHEET_WEBHOOK_URL) {
    try {
      await fetch(process.env.GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
          studentName,
          sbd,
          testTitle,
          part1Score: result ? result.part1Score : 'Chấm sơ bộ',
          part2Score: result ? result.part2Score : 'Chấm sơ bộ',
          totalScore30: result ? result.totalScore30 : 'Xem bài viết',
          part2Text: `[Part 1: ${part1Answers.join(' | ')}]\n\n[Part 2]:\n${part2Text}`
        })
      });
    } catch (sheetErr) {
      console.warn('Google Sheet sync warning:', sheetErr);
    }
  }

  if (result) {
    return NextResponse.json(result);
  }
  return NextResponse.json({ error: aiErrorMsg }, { status: 500 });
}
