import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req) {
  try {
    const { studentName, sbd, testTitle, part1Questions, part1Answers, part2Prompt, part2Text } = await req.json();
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const wordCount = part2Text.trim() ? part2Text.trim().split(/\s+/).length : 0;

    const prompt = `Bạn là giám khảo chấm thi tiếng Anh chuẩn B1 NNKC. Hãy chấm điểm chính xác và giải thích chi tiết bằng tiếng Việt cho bài thi Writing gồm 2 phần sau:

=== PHẦN 1: VIẾT LẠI CÂU (TỐI ĐA 10 ĐIỂM) ===
${part1Questions.map((q, idx) => `Câu ${idx + 1}:
- Câu gốc: ${q.original}
- Khung câu yêu cầu: ${q.prefix} [___] ${q.suffix}
- Đáp án tham khảo: ${q.sampleAnswer}
- Bài làm của học viên: "${part1Answers[idx] || '(Bỏ trống)'}"`).join('\n\n')}

Quy tắc chấm Phần 1:
- Tổng điểm tối đa của Phần 1 là 10.0 điểm (chia đều cho ${part1Questions.length} câu, tức mỗi câu tối đa ${(10 / part1Questions.length).toFixed(2)} điểm; thông thường 5 câu thì mỗi câu đúng đạt 2.0 điểm).
- Chấp nhận mọi biến thể đúng ngữ pháp và giữ nguyên nghĩa câu gốc (ví dụ "not as safe as" và "more dangerous than" đều đạt điểm tối đa). Giải thích rõ lỗi sai (nếu có) và chủ điểm ngữ pháp.

=== PHẦN 2: VIẾT EMAIL / THƯ NGẮN (TỐI ĐA 20 ĐIỂM) ===
- Đề bài: ${part2Prompt}
- Bài làm của học viên (Đếm được ${wordCount} từ): "${part2Text || '(Bỏ trống)'}"

Quy tắc chấm Phần 2 (Tổng 20 điểm, chia đều 5 tiêu chí, mỗi tiêu chí tối đa 4.0 điểm):
1. Số lượng từ (35-45 từ) - tối đa 4.0đ (đạt 35-45 từ cho 4.0đ; lệch nhẹ 1-5 từ trừ 0.5-1đ; quá ngắn/quá dài trừ nặng).
2. Bố cục (Layout/Format) - tối đa 4.0đ (có lời chào mở đầu, nội dung mạch lạc, lời kết ký tên phù hợp thư/email).
3. Hoàn thành yêu cầu đề (Task Fulfillment) - tối đa 4.0đ (trả lời đầy đủ các ý gợi ý trong đề bài).
4. Từ vựng (Vocabulary) - tối đa 4.0đ (dùng từ tự nhiên, đúng chính tả, phù hợp ngữ cảnh B1).
5. Ngữ pháp (Grammar) - tối đa 4.0đ (chia đúng thì, đúng cấu trúc câu).

Trả về JSON hợp lệ (không bọc markdown) theo cấu trúc:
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
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });

    const result = JSON.parse(response.text);

    if (process.env.GOOGLE_SHEET_WEBHOOK_URL) {
      try {
        await fetch(process.env.GOOGLE_SHEET_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            timestamp: new Date().toLocaleString('vi-VN'),
            studentName,
            sbd,
            testTitle,
            part1Score: result.part1Score,
            part2Score: result.part2Score,
            totalScore30: result.totalScore30,
            part2Text
          })
        });
      } catch (sheetErr) {
        console.warn('Google Sheet sync warning:', sheetErr);
      }
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Grading error:', error);
    return NextResponse.json({ error: 'Lỗi hệ thống chấm AI.' }, { status: 500 });
  }
}
