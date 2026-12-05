'use client';
import React, { useState, useEffect } from 'react';
import { STUDENT_ACCOUNTS } from '../data/accounts';
import { PART1_BANK, PART2_BANK } from '../data/writingBank';

export default function WritingExamApp() {
  const [screen, setScreen] = useState('login');
  const [mode, setMode] = useState('random');
  const [selectedP1Idx, setSelectedP1Idx] = useState(0);
  const [selectedP2Idx, setSelectedP2Idx] = useState(0);

  const [activeP1, setActiveP1] = useState(PART1_BANK[0]);
  const [activeP2, setActiveP2] = useState(PART2_BANK[0]);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  const [part, setPart] = useState(1);
  const [timeLeft, setTimeLeft] = useState(1800);
  const [p1Ans, setP1Ans] = useState(['', '', '', '', '']);
  const [p2Text, setP2Text] = useState('');

  const [toastMsg, setToastMsg] = useState('');
  const [confirmModal, setConfirmModal] = useState(false);

  const [isGrading, setIsGrading] = useState(false);
  const [instantReport, setInstantReport] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [showSolutions, setShowSolutions] = useState(false);

  // Chống chụp màn hình & rời tab
  const [isBlurred, setIsBlurred] = useState(false);
  const [violationCount, setViolationCount] = useState(0);

  useEffect(() => {
    if (screen !== 'exam') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [screen]);

  useEffect(() => {
    if (screen !== 'exam') return;

    const triggerSecurityAlert = (reason) => {
      setIsBlurred(true);
      setViolationCount((prev) => prev + 1);
      setToastMsg(`⚠️ CẢNH BÁO BẢO MẬT: ${reason}`);
    };

    const handleContextMenu = (e) => e.preventDefault();
    const handleKeyDown = (e) => {
      if (
        e.key === 'PrintScreen' ||
        (e.ctrlKey && ['c', 'p', 's', 'u'].includes(e.key.toLowerCase())) ||
        (e.metaKey && e.shiftKey && ['3', '4', '5'].includes(e.key)) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
        triggerSecurityAlert('Không được phép chụp màn hình hoặc sao chép đề thi!');
      }
    };
    const handleKeyUp = (e) => {
      if (e.key === 'PrintScreen') {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('').catch(() => {});
        }
        triggerSecurityAlert('Phát hiện thao tác chụp màn hình!');
      }
    };
    const handleVisibilityChange = () => {
      if (document.hidden) triggerSecurityAlert('Bạn vừa rời khỏi màn hình phòng thi!');
    };
    const handleWindowBlur = () => {
      triggerSecurityAlert('Cửa sổ thi mất tiêu điểm!');
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [screen]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m} : ${s}`;
  };

  const normalizeSentence = (str) =>
    (str || '')
      .toLowerCase()
      .replace(/[.,!?;:'"()]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
// Chấm điểm tức thì 0 giây ngay trên trình duyệt (hỗ trợ nhiều đáp án ngăn cách bởi / và từ tùy chọn trong ngoặc)
  const computeInstantEvaluation = () => {
    const totalQ = activeP1.questions.length;
    const ptsPerQ = 10 / totalQ;
    let correctCount = 0;

    // Hàm tách các biến thể đáp án hợp lệ từ chuỗi sampleAnswer (vd: "more than / better than" -> ["more than", "better than"])
    const expandVariants = (raw) => {
      const base = (raw || '').trim();
      // Tách theo dấu /
      const slashParts = base.split('/').map((s) => s.trim()).filter(Boolean);
      const results = new Set();

      slashParts.forEach((part) => {
        // Phương án 1: Giữ nội dung trong ngoặc đơn (bỏ dấu ngoặc)
        const withOptional = normalizeSentence(part.replace(/[()]/g, ''));
        // Phương án 2: Bỏ hẳn cụm trong ngoặc đơn
        const withoutOptional = normalizeSentence(part.replace(/\([^)]*\)/g, ''));
        if (withOptional) results.add(withOptional);
        if (withoutOptional) results.add(withoutOptional);
      });

      return Array.from(results);
    };

    const p1Items = activeP1.questions.map((q, idx) => {
      const userAns = (p1Ans[idx] || '').trim();
      const normUser = normalizeSentence(userAns);
      const normPrefix = normalizeSentence(q.prefix);
      const normSuffix = normalizeSentence(q.suffix);

      const acceptableAnswers = new Set();
      expandVariants(q.sampleAnswer).forEach((variant) => {
        // 1. Chỉ phần điền vào chỗ trống
        acceptableAnswers.add(variant);
        // 2. Học viên gõ cả câu hoàn chỉnh (prefix + variant + suffix)
        acceptableAnswers.add(normalizeSentence(`${normPrefix} ${variant} ${normSuffix}`));
        // 3. Học viên gõ kèm prefix hoặc kèm suffix
        if (normPrefix) acceptableAnswers.add(normalizeSentence(`${normPrefix} ${variant}`));
        if (normSuffix) acceptableAnswers.add(normalizeSentence(`${variant} ${normSuffix}`));
      });

      const isCorrect = normUser.length > 0 && acceptableAnswers.has(normUser);
      if (isCorrect) correctCount += 1;

      return {
        questionNumber: q.id,
        userAnswer: userAns,
        isCorrect,
        score: isCorrect ? Number(ptsPerQ.toFixed(2)) : 0,
        grammarNote: q.grammarNote,
        sampleAnswer: q.sampleAnswer
      };
    });

    const p1Score10 = Number((correctCount * ptsPerQ).toFixed(1));
    const words = p2Text.trim() ? p2Text.trim().split(/\s+/).length : 0;

    let estP2Score20 = 0;
    let p2InstantComment = '';
    if (words === 0) {
      estP2Score20 = 0;
      p2InstantComment = 'Bài viết đạt 0 từ. Cần kiểm soát độ dài nằm gọn trong khoảng 35–45 từ để không bị trừ điểm định dạng.';
    } else if (words < 30) {
      estP2Score20 = 8;
      p2InstantComment = `Bài viết đạt ${words} từ (thiếu so với mốc tối thiểu 35 từ). Cần bổ sung thêm ý để đạt chuẩn 35–45 từ.`;
    } else if (words <= 50) {
      estP2Score20 = 16;
      p2InstantComment = `Bài viết đạt ${words} từ — kiểm soát độ dài rất tốt trong vùng chuẩn 35–45 từ.`;
    } else {
      estP2Score20 = 13;
      p2InstantComment = `Bài viết đạt ${words} từ (vượt quá giới hạn 45 từ). Cần rút gọn câu chữ để tránh bị trừ điểm định dạng.`;
    }

    const total30 = Number((p1Score10 + estP2Score20).toFixed(1));
    const overall10 = Number(((total30 / 30) * 10).toFixed(1));
    const grammarTopics = activeP1.questions
      .map((q) => q.grammarNote.split(':')[0].trim())
      .join(', ');

    return {
      correctCount,
      totalQ,
      p1Score10,
      p1Items,
      words,
      estP2Score20,
      p2InstantComment,
      total30,
      overall10,
      grammarTopics
    };
  };
      const isCorrect =
        normUser.length > 0 &&
        (normUser === normSample ||
          normUser === normFull ||
          normSample.includes(normUser) && normUser.length >= normSample.length * 0.85);

      if (isCorrect) correctCount += 1;

      return {
        questionNumber: q.id,
        userAnswer: userAns,
        isCorrect,
        score: isCorrect ? Number(ptsPerQ.toFixed(2)) : 0,
        grammarNote: q.grammarNote,
        sampleAnswer: q.sampleAnswer
      };
    });

    const p1Score10 = Number((correctCount * ptsPerQ).toFixed(1));
    const words = p2Text.trim() ? p2Text.trim().split(/\s+/).length : 0;

    // Ước lượng điểm sơ bộ Part 2 theo độ dài và bố cục trước khi AI trả kết quả chi tiết
    let estP2Score20 = 0;
    let p2InstantComment = '';
    if (words === 0) {
      estP2Score20 = 0;
      p2InstantComment = 'Bài viết đạt 0 từ. Cần kiểm soát độ dài nằm gọn trong khoảng 35–45 từ để không bị trừ điểm định dạng.';
    } else if (words < 30) {
      estP2Score20 = 8;
      p2InstantComment = `Bài viết đạt ${words} từ (thiếu so với mốc tối thiểu 35 từ). Cần bổ sung thêm ý để đạt chuẩn 35–45 từ.`;
    } else if (words <= 50) {
      estP2Score20 = 16;
      p2InstantComment = `Bài viết đạt ${words} từ — kiểm soát độ dài rất tốt trong vùng chuẩn 35–45 từ.`;
    } else {
      estP2Score20 = 13;
      p2InstantComment = `Bài viết đạt ${words} từ (vượt quá giới hạn 45 từ). Cần rút gọn câu chữ để tránh bị trừ điểm định dạng.`;
    }

    const total30 = Number((p1Score10 + estP2Score20).toFixed(1));
    const overall10 = Number(((total30 / 30) * 10).toFixed(1));
    const grammarTopics = activeP1.questions
      .map((q) => q.grammarNote.split(':')[0].trim())
      .join(', ');

    return {
      correctCount,
      totalQ,
      p1Score10,
      p1Items,
      words,
      estP2Score20,
      p2InstantComment,
      total30,
      overall10,
      grammarTopics
    };
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const found = STUDENT_ACCOUNTS.find(
      (acc) =>
        acc.active &&
        acc.username.toLowerCase() === username.trim().toLowerCase() &&
        acc.password === password.trim()
    );
    if (!found) {
      setLoginError('Tài khoản hoặc mật khẩu không chính xác!');
      return;
    }

    let chosenP1 = PART1_BANK[selectedP1Idx];
    let chosenP2 = PART2_BANK[selectedP2Idx];

    if (mode === 'random') {
      const fullSets = PART1_BANK.filter((s) => s.questions.length === 5);
      chosenP1 = fullSets[Math.floor(Math.random() * fullSets.length)];
      chosenP2 = PART2_BANK[Math.floor(Math.random() * PART2_BANK.length)];
    }

    setActiveP1(chosenP1);
    setActiveP2(chosenP2);
    setP1Ans(new Array(chosenP1.questions.length).fill(''));
    setP2Text('');
    setPart(1);
    setLoginError('');
    setCurrentUser(found);
    setViolationCount(0);
    setIsBlurred(false);
    setTimeLeft(1800);
    setScreen('exam');
  };

  const handleSaveToast = () => {
    setToastMsg('✔ phần thi đã được lưu!');
    setTimeout(() => setToastMsg(''), 2500);
  };

  const handleSubmitExam = async () => {
    setConfirmModal(false);
    setIsBlurred(false);

    // 1. Tính và hiển thị ngay phiếu kết quả tức thì (0 giây)
    const instant = computeInstantEvaluation();
    setInstantReport(instant);
    setAiResult(null);
    setScreen('result');
    setIsGrading(true);

    // 2. Gọi ngầm Gemini AI để bổ sung nhận xét chi tiết và lưu Google Sheets
    try {
      const res = await fetch('/api/grade-writing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: currentUser.fullName,
          sbd: currentUser.sbd,
          testTitle: `${activeP1.setTitle} + ${activeP2.title} (Cảnh báo bảo mật: ${violationCount})`,
          part1Questions: activeP1.questions,
          part1Answers: p1Ans,
          part2Prompt: activeP2.prompt,
          part2Text: p2Text
        })
      });
      if (res.ok) {
        const data = await res.json();
        setAiResult(data);
      }
    } catch (err) {
      console.warn('AI background grading fallback to instant report:', err);
    } finally {
      setIsGrading(false);
    }
  };

  if (screen === 'login') {
    return (
      <div style={{ height: '100vh', background: 'linear-gradient(135deg, #2b6cb0 0%, #553c9a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, sans-serif', color: '#fff' }}>
        <div style={{ width: 900, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 40, gap: 30 }}>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ fontSize: 52, marginBottom: 10 }}>❖</div>
            <h1 style={{ fontSize: 34, margin: 0, fontWeight: 700, letterSpacing: 1 }}>FOBI</h1>
            <p style={{ fontSize: 18, opacity: 0.9, marginTop: 6 }}>Language Testing System — Writing B1</p>

            <div style={{ marginTop: 22, background: 'rgba(255,255,255,0.12)', padding: 16, borderRadius: 8, textAlign: 'left' }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, textAlign: 'center' }}>
                CHỌN ĐỀ LUYỆN TẬP (KHO 22 ĐỀ PART 1 & 42 ĐỀ PART 2)
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 12, fontSize: 13 }}>
                <label style={{ cursor: 'pointer' }}>
                  <input type="radio" checked={mode === 'random'} onChange={() => setMode('random')} /> Bốc đề ngẫu nhiên
                </label>
                <label style={{ cursor: 'pointer' }}>
                  <input type="radio" checked={mode === 'custom'} onChange={() => setMode('custom')} /> Chọn đề chỉ định
                </label>
              </div>

              {mode === 'custom' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <select
                    value={selectedP1Idx}
                    onChange={(e) => setSelectedP1Idx(Number(e.target.value))}
                    style={{ width: '100%', padding: '7px 10px', borderRadius: 5, border: 'none', fontSize: 13, color: '#1a202c' }}
                  >
                    {PART1_BANK.map((s, idx) => (
                      <option key={s.setId} value={idx}>{s.setTitle} ({s.questions.length} câu)</option>
                    ))}
                  </select>
                  <select
                    value={selectedP2Idx}
                    onChange={(e) => setSelectedP2Idx(Number(e.target.value))}
                    style={{ width: '100%', padding: '7px 10px', borderRadius: 5, border: 'none', fontSize: 13, color: '#1a202c' }}
                  >
                    {PART2_BANK.map((em, idx) => (
                      <option key={em.emailId} value={idx}>{em.title}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          <form onSubmit={handleLogin} style={{ flex: 1, background: 'rgba(255,255,255,0.1)', padding: 34, borderRadius: 8 }}>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nhập tài khoản"
              style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.5)', color: '#fff', padding: '10px 4px', marginBottom: 18, fontSize: 15, outline: 'none' }}
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
              style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.5)', color: '#fff', padding: '10px 4px', marginBottom: 22, fontSize: 15, outline: 'none' }}
            />
            {loginError && <div style={{ color: '#feb2b2', fontSize: 13, marginBottom: 14 }}>{loginError}</div>}
            <button
              type="submit"
              style={{ width: '100%', padding: '12px', borderRadius: 24, border: 'none', background: '#1cc88a', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
            >
              ĐĂNG NHẬP
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (screen === 'result' && instantReport) {
    const p1Final10 = aiResult ? aiResult.part1Score : instantReport.p1Score10;
    const p2Final20 = aiResult ? aiResult.part2Score : instantReport.estP2Score20;
    const total30 = aiResult ? aiResult.totalScore30 : instantReport.total30;
    const overall10 = Number(((total30 / 30) * 10).toFixed(1));
    const ptsPerQ = (10 / instantReport.totalQ).toFixed(2).replace(/\.00$/, '');

    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9', padding: '32px 20px', fontFamily: 'Arial, sans-serif', color: '#1e293b' }}>
        <div style={{ maxWidth: 1020, margin: '0 auto' }}>
          {/* Header Card giống mẫu */}
          <div style={{ background: '#fff', borderRadius: 14, padding: '26px 32px', boxShadow: '0 2px 10px rgba(0,0,0,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 22 }}>
            <div>
              <span style={{ display: 'inline-block', background: '#dcfce7', color: '#15803d', fontSize: 12, fontWeight: 700, padding: '5px 12px', borderRadius: 20, marginBottom: 10 }}>
                HOÀN THÀNH BÀI THI WRITING - B1 ({activeP1.setTitle.toUpperCase()})
              </span>
              <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 6px 0', color: '#0f172a' }}>
                Phiếu Kết Quả Luyện Tập &amp; Đánh Giá AI
              </h1>
              <div style={{ fontSize: 14, color: '#475569' }}>
                Thí sinh: <strong style={{ color: '#0f172a' }}>{currentUser.fullName} ({currentUser.sbd})</strong> • Mã đề: <strong style={{ color: '#0f172a' }}>{activeP1.setTitle} &amp; {activeP2.title}</strong>
              </div>
            </div>
            <button
              onClick={() => window.location.reload()}
              style={{ background: '#1e293b', color: '#fff', border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
            >
              Làm đề khác
            </button>
          </div>

          {/* 3 Thẻ điểm chính có viền màu phía trên giống mẫu */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, marginBottom: 22 }}>
            <div style={{ background: '#fff', borderRadius: 14, padding: '22px 24px', borderTop: '4px solid #3b82f6', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', letterSpacing: 0.5 }}>PART 1 • SENTENCE TRANSFORMATION</div>
              <div style={{ fontSize: 34, fontWeight: 800, color: '#2563eb', margin: '8px 0 4px 0' }}>
                {p1Final10.toFixed(1)} <span style={{ fontSize: 16, fontWeight: 500, color: '#94a3b8' }}>/ 10</span>
              </div>
              <div style={{ fontSize: 13, color: '#64748b' }}>
                Đúng {instantReport.correctCount}/{instantReport.totalQ} câu ({ptsPerQ} điểm/câu)
              </div>
            </div>

            <div style={{ background: '#fff', borderRadius: 14, padding: '22px 24px', borderTop: '4px solid #f59e0b', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', letterSpacing: 0.5 }}>PART 2 • SHORT NOTE (35-45 WORDS)</div>
              <div style={{ fontSize: 34, fontWeight: 800, color: '#d97706', margin: '8px 0 4px 0' }}>
                {p2Final20.toFixed(1)} <span style={{ fontSize: 16, fontWeight: 500, color: '#94a3b8' }}>/ 20</span>
              </div>
              <div style={{ fontSize: 13, color: '#64748b' }}>
                Độ dài: {instantReport.words} từ • 5 tiêu chí × 4đ
              </div>
            </div>

            <div style={{ background: '#fff', borderRadius: 14, padding: '22px 24px', borderTop: '4px solid #10b981', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', letterSpacing: 0.5 }}>TỔNG ĐIỂM WRITING (30') • AI</div>
              <div style={{ fontSize: 34, fontWeight: 800, color: '#059669', margin: '8px 0 4px 0' }}>
                {overall10.toFixed(1)} <span style={{ fontSize: 16, fontWeight: 500, color: '#94a3b8' }}>/ 10</span>
              </div>
              <div style={{ fontSize: 13, color: '#64748b' }}>
                Tổng điểm thô: {total30} / 30 điểm
              </div>
            </div>
          </div>

          {/* Khung Nhận xét chi tiết từ Gemini AI - Kỹ năng Writing giống hệt ảnh mẫu */}
          <div style={{ background: '#fff', borderRadius: 14, padding: '26px 30px', boxShadow: '0 2px 10px rgba(0,0,0,0.04)', marginBottom: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#0f172a' }}>
                Nhận xét chi tiết từ Gemini AI - Kỹ năng Writing
              </h2>
              {isGrading && (
                <span style={{ fontSize: 12, color: '#2563eb', fontWeight: 600 }}>
                  ⏳ Đang đồng bộ phân tích sâu từ Gemini AI...
                </span>
              )}
            </div>

            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.85, fontSize: 15, color: '#334155' }}>
              <li style={{ marginBottom: 10 }}>
                <strong>Part 1 (Sentence Transformation):</strong> Hoàn thành đúng <strong>{instantReport.correctCount}/{instantReport.totalQ}</strong> câu biến đổi cấu trúc ({instantReport.grammarTopics}).
              </li>
              <li style={{ marginBottom: 10 }}>
                <strong>Part 2 (Short Note 35-45 words):</strong> {instantReport.p2InstantComment}
              </li>
              {aiResult?.part2Criteria && (
                <>
                  <li style={{ marginBottom: 8 }}>
                    <strong>Đánh giá 5 tiêu chí Part 2 (AI):</strong> Bố cục ({aiResult.part2Criteria.layoutScore}/4đ): {aiResult.part2Criteria.layoutComment} — Hoàn thành yêu cầu ({aiResult.part2Criteria.taskScore}/4đ): {aiResult.part2Criteria.taskComment} — Từ vựng ({aiResult.part2Criteria.vocabScore}/4đ): {aiResult.part2Criteria.vocabComment} — Ngữ pháp ({aiResult.part2Criteria.grammarScore}/4đ): {aiResult.part2Criteria.grammarComment}
                  </li>
                  <li>
                    <strong>Gợi ý nâng cấp từ Gemini AI:</strong> <em>"{aiResult.improvedSample}"</em>
                  </li>
                </>
              )}
            </ul>

            {/* Bảng đối chiếu từng câu Part 1 ngay bên dưới */}
            <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid #e2e8f0' }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, color: '#0f172a' }}>
                Chi tiết bài làm Part 1 của thí sinh:
              </div>
              {instantReport.p1Items.map((item, idx) => {
                const aiItem = aiResult?.part1Details?.[idx];
                return (
                  <div key={item.questionNumber} style={{ padding: '10px 14px', background: item.isCorrect ? '#f0fdf4' : '#fef2f2', borderRadius: 8, marginBottom: 8, fontSize: 14 }}>
                    <div>
                      <strong>Câu {item.questionNumber}:</strong> Bài làm: <em>"{item.userAnswer || 'Bỏ trống'}"</em> —{' '}
                      <strong style={{ color: item.isCorrect ? '#15803d' : '#b91c1c' }}>
                        {item.isCorrect ? `Đạt (${item.score}đ)` : 'Chưa chính xác (0đ)'}
                      </strong>
                    </div>
                    {aiItem?.feedback && <div style={{ color: '#334155', marginTop: 4 }}>Nhận xét AI: {aiItem.feedback}</div>}
                    <div style={{ color: '#1d4ed8', marginTop: 3 }}>
                      Đáp án chuẩn: <strong>{item.sampleAnswer}</strong> <span style={{ color: '#64748b' }}>({item.grammarNote})</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Nút xem đáp án & bài mẫu đầy đủ của Thầy Tuấn */}
          <div style={{ textAlign: 'center' }}>
            <button
              onClick={() => setShowSolutions(!showSolutions)}
              style={{ padding: '12px 24px', borderRadius: 10, border: 'none', background: '#2563eb', color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
            >
              {showSolutions ? 'ẨN ĐÁP ÁN & BÀI MẪU THẦY TUẤN' : 'XEM TOÀN BỘ ĐÁP ÁN CHUẨN & BÀI MẪU THẦY TUẤN'}
            </button>
          </div>

          {showSolutions && (
            <div style={{ marginTop: 20, background: '#fff', borderRadius: 14, padding: 26, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
              <h3 style={{ color: '#b91c1c', marginTop: 0 }}>ĐÁP ÁN CHUẨN &amp; CHỦ ĐIỂM NGỮ PHÁP ({activeP1.setTitle})</h3>
              {activeP1.questions.map((q) => (
                <div key={q.id} style={{ padding: 12, background: '#f8fafc', borderRadius: 8, marginBottom: 10, fontSize: 14 }}>
                  <div><strong>Câu {q.id}:</strong> {q.original}</div>
                  <div style={{ color: '#2563eb' }}><strong>Đáp án chuẩn:</strong> {q.prefix} <u>{q.sampleAnswer}</u> {q.suffix}</div>
                  <div style={{ color: '#6b21a8' }}><strong>Chủ điểm ngữ pháp:</strong> {q.grammarNote}</div>
                </div>
              ))}
              <h3 style={{ color: '#15803d', marginTop: 20 }}>BÀI VIẾT MẪU ĐỀ XUẤT ({activeP2.title})</h3>
              <div style={{ padding: 14, background: '#f0fdf4', borderRadius: 8, fontSize: 14, whiteSpace: 'pre-line', lineHeight: 1.65 }}>
                <div><strong>Bài mẫu chuẩn 35–45 từ:</strong><br />{activeP2.sampleAnswer}</div>
                <div style={{ color: '#1e40af', marginTop: 10 }}>{activeP2.flexiblePhrases}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const totalP1 = activeP1.questions.length;
  const donePart1Count = p1Ans.filter((v) => v.trim().length > 0).length;
  const wordCountPart2 = p2Text.trim() ? p2Text.trim().split(/\s+/).length : 0;

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: 'Arial, sans-serif', background: '#f4f6f9', userSelect: 'none', WebkitUserSelect: 'none', position: 'relative' }}>
      {/* Lớp Watermark chìm định danh học viên */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 10, overflow: 'hidden', display: 'flex', flexWrap: 'wrap', alignContent: 'space-around', justifyContent: 'space-around', opacity: 0.08 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{ transform: 'rotate(-25deg)', fontSize: 18, fontWeight: 800, color: '#1a202c', padding: 30, whiteSpace: 'nowrap' }}>
            {currentUser.fullName} — {currentUser.sbd} — FOBI B1
          </div>
        ))}
      </div>

      {/* Màn chắn đen khi phát hiện chụp màn hình hoặc chuyển tab */}
      {isBlurred && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.97)', backdropFilter: 'blur(16px)', zIndex: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🛡️</div>
          <h2 style={{ color: '#fc8181', margin: '0 0 10px 0' }}>ĐỀ THI ĐÃ TẠM ẨN ĐỂ BẢO MẬT</h2>
          <p style={{ maxWidth: 480, lineHeight: 1.6, fontSize: 15, color: '#e2e8f0' }}>
            Hệ thống phát hiện thao tác <strong>chụp màn hình, mở công cụ ngoài hoặc rời khỏi tab thi</strong>.<br />
            Số lần ghi nhận cảnh báo của tài khoản <strong>{currentUser.fullName} ({currentUser.sbd})</strong>: <span style={{ color: '#fc8181', fontWeight: 700 }}>{violationCount} lần</span>.
          </p>
          <button
            onClick={() => setIsBlurred(false)}
            style={{ marginTop: 18, padding: '10px 26px', borderRadius: 20, border: 'none', background: '#38b2ac', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
          >
            TIẾP TỤC LÀM BÀI
          </button>
        </div>
      )}

      <div style={{ height: 48, background: '#e2e8f0', borderBottom: '1px solid #cbd5e0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', flexShrink: 0, zIndex: 20 }}>
        <div style={{ fontWeight: 700, color: '#2d3748', fontSize: 15 }}>
          {currentUser.fullName} ({currentUser.sbd})
        </div>

        <div style={{ background: '#4299e1', color: '#fff', padding: '6px 36px', borderRadius: '0 0 18px 18px', fontWeight: 800, fontSize: 20, letterSpacing: 1 }}>
          {formatTime(timeLeft)}
        </div>

        <div style={{ minWidth: 220, textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 14 }}>
          {part === 1 && (
            <span style={{ fontWeight: 700, fontSize: 13, color: '#2d3748' }}>
              <span style={{ display: 'inline-block', background: '#e53e3e', color: '#fff', borderRadius: '50%', width: 18, height: 18, textAlign: 'center', lineHeight: '18px', marginRight: 6, fontSize: 11 }}>✕</span>
              ĐÃ ĐIỀN: {donePart1Count}/{totalP1} CÂU
            </span>
          )}
          <button
            onClick={() => setConfirmModal(true)}
            style={{ background: '#e53e3e', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: 16, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
          >
            NỘP BÀI
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 36px', background: '#fff', zIndex: 5 }}>
        {toastMsg && (
          <div style={{ position: 'fixed', top: 64, left: '50%', transform: 'translateX(-50%)', background: toastMsg.includes('CẢNH BÁO') ? '#e53e3e' : '#38a169', color: '#fff', padding: '10px 28px', borderRadius: 6, fontWeight: 700, zIndex: 50, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
            {toastMsg}
          </div>
        )}

        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          {part === 1 ? (
            <div>
              <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 20 }}>
                Part 1: Rewrite the following sentences using the cue words so that the second sentence has the same meaning with the first one.
              </p>
              {activeP1.questions.map((q, idx) => (
                <div key={q.id} style={{ marginBottom: 22, paddingBottom: 16, borderBottom: '1px solid #edf2f7' }}>
                  <div style={{ fontWeight: 600, marginBottom: 10, fontSize: 15 }}>{q.id}. {q.original}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 15 }}>
                    <span>{q.prefix}</span>
                    <input
                      type="text"
                      value={p1Ans[idx] || ''}
                      onChange={(e) => {
                        const next = [...p1Ans];
                        next[idx] = e.target.value;
                        setP1Ans(next);
                      }}
                      spellCheck={false}
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="off"
                      style={{ flex: 1, minWidth: 280, padding: '7px 10px', border: '1px solid #a0aec0', borderRadius: 4, fontSize: 15, outline: 'none' }}
                    />
                    {q.suffix && <span>{q.suffix}</span>}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <div style={{ background: '#f8fafc', border: '1px solid #cbd5e0', padding: 18, borderRadius: 6, marginBottom: 18, whiteSpace: 'pre-line', lineHeight: 1.65, fontSize: 15 }}>
                <strong>Part 2:</strong><br />
                {activeP2.prompt}
              </div>
              <textarea
                rows={10}
                value={p2Text}
                onChange={(e) => setP2Text(e.target.value)}
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                style={{ width: '100%', padding: 14, border: '1px solid #a0aec0', borderRadius: 6, fontSize: 15, lineHeight: 1.65, outline: 'none' }}
              />
              <div style={{ marginTop: 8, fontSize: 13, color: '#4a5568', fontWeight: 600 }}>
                Số từ hiện tại: {wordCountPart2} từ
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ height: 54, background: '#e2e8f0', borderTop: '1px solid #cbd5e0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', flexShrink: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', border: '1px solid #4a5568', background: '#fff' }}>
            <div style={{ background: '#2d3748', color: '#fff', padding: '4px 14px', textAlign: 'center', fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>
              <div>Writing</div>
              <div style={{ fontSize: 11 }}>30'</div>
            </div>
            {[1, 2].map((pNum) => (
              <button
                key={pNum}
                onClick={() => setPart(pNum)}
                style={{
                  padding: '0 16px',
                  border: 'none',
                  borderLeft: '1px solid #cbd5e0',
                  background: part === pNum ? '#e53e3e' : '#fff',
                  color: part === pNum ? '#fff' : '#2d3748',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer'
                }}
              >
                Part {pNum}
              </button>
            ))}
          </div>

          <button
            onClick={() => (part === 1 ? setPart(2) : setConfirmModal(true))}
            title="Chuyển tiếp"
            style={{ width: 34, height: 34, borderRadius: '50%', border: '2px solid #2b6cb0', background: '#38b2ac', color: '#fff', fontWeight: 900, fontSize: 16, cursor: 'pointer' }}
          >
            &gt;
          </button>
        </div>

        <button
          onClick={handleSaveToast}
          style={{ background: '#e53e3e', color: '#fff', border: 'none', padding: '8px 22px', borderRadius: 16, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
        >
          LƯU BÀI
        </button>
      </div>

      {confirmModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: '#fff', padding: 28, borderRadius: 8, maxWidth: 440, textAlign: 'center', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
            <h3 style={{ marginTop: 0 }}>Bạn có chắc chắn muốn nộp bài thi Writing?</h3>
            <p style={{ color: '#e53e3e', fontStyle: 'italic', fontSize: 14 }}>Sau khi nộp bài, hệ thống AI sẽ chấm điểm và bạn không thể chỉnh sửa bài làm nữa.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 20 }}>
              <button onClick={handleSubmitExam} style={{ background: '#e53e3e', color: '#fff', border: 'none', padding: '8px 22px', borderRadius: 18, fontWeight: 700, cursor: 'pointer' }}>Đồng ý nộp</button>
              <button onClick={() => setConfirmModal(false)} style={{ background: '#38b2ac', color: '#fff', border: 'none', padding: '8px 22px', borderRadius: 18, fontWeight: 700, cursor: 'pointer' }}>Ở lại làm tiếp</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
