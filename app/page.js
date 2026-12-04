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
  const [gradeResult, setGradeResult] = useState(null);
  const [showSolutions, setShowSolutions] = useState(false);

  // Trạng thái chống chụp màn hình & chống gian lận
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

  // Kích hoạt 4 lớp bảo vệ khi đang trong phòng thi
  useEffect(() => {
    if (screen !== 'exam') return;

    const triggerSecurityAlert = (reason) => {
      setIsBlurred(true);
      setViolationCount((prev) => prev + 1);
      setToastMsg(`⚠️ CẢNH BÁO BẢO MẬT: ${reason}`);
    };

    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    const handleKeyDown = (e) => {
      // Chặn PrintScreen, Ctrl+C, Ctrl+P, Ctrl+S, Ctrl+U, F12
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
      if (document.hidden) {
        triggerSecurityAlert('Bạn vừa rời khỏi màn hình phòng thi!');
      }
    };

    const handleWindowBlur = () => {
      triggerSecurityAlert('Cửa sổ thi mất tiêu điểm (chuyển ứng dụng / công cụ chụp ảnh)!');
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

  const handleLogin = (e) => {
    e.preventDefault();
    const found = STUDENT_ACCOUNTS.find(
      (acc) => acc.active && acc.username.toLowerCase() === username.trim().toLowerCase() && acc.password === password.trim()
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
    setScreen('result');
    setIsGrading(true);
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
        setGradeResult(await res.json());
      }
    } catch (err) {
      console.error(err);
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

  if (screen === 'result') {
    const qTotal = activeP1.questions.length;
    const ptsPerQ = (10 / qTotal).toFixed(2).replace(/\.00$/, '');

    return (
      <div style={{ minHeight: '100vh', background: '#f7fafc', padding: '28px 20px', fontFamily: 'Arial, sans-serif', color: '#1a202c' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', background: '#fff', borderRadius: 10, padding: 32, boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}>
          <h2 style={{ textAlign: 'center', color: '#2b6cb0', marginTop: 0, marginBottom: 4 }}>
            KẾT QUẢ BÀI THI WRITING B1 — {currentUser.fullName.toUpperCase()} ({currentUser.sbd})
          </h2>
          <div style={{ textAlign: 'center', fontSize: 13, color: '#4a5568', marginBottom: 20 }}>
            Mã đề thi: <strong>{activeP1.setTitle}</strong> &amp; <strong>{activeP2.title}</strong> | Số lần cảnh báo rời màn hình/chụp ảnh: <strong style={{ color: violationCount > 0 ? '#e53e3e' : '#2f855a' }}>{violationCount}</strong>
          </div>

          {isGrading ? (
            <div style={{ textAlign: 'center', padding: 40, fontSize: 16, fontWeight: 600, color: '#2b6cb0' }}>
              Hệ thống AI đang chấm điểm chi tiết Phần 1 và Phần 2 (5 tiêu chí)... Vui lòng chờ vài giây.
            </div>
          ) : gradeResult ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
                <div style={{ background: '#ebf8ff', padding: 18, borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, color: '#2b6cb0' }}>PART 1 (VIẾT LẠI CÂU)</div>
                  <div style={{ fontSize: 28, fontWeight: 800, margin: '6px 0' }}>{gradeResult.part1Score} / 10</div>
                  <div style={{ fontSize: 13 }}>{qTotal} câu × {ptsPerQ} điểm</div>
                </div>
                <div style={{ background: '#f0fff4', padding: 18, borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, color: '#2f855a' }}>PART 2 (EMAIL / THƯ NGẮN)</div>
                  <div style={{ fontSize: 28, fontWeight: 800, margin: '6px 0' }}>{gradeResult.part2Score} / 20</div>
                  <div style={{ fontSize: 13 }}>5 tiêu chí × 4 điểm</div>
                </div>
                <div style={{ background: '#faf5ff', padding: 18, borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, color: '#6b46c1' }}>TỔNG ĐIỂM WRITING</div>
                  <div style={{ fontSize: 28, fontWeight: 800, margin: '6px 0' }}>{gradeResult.totalScore30} / 30</div>
                  <div style={{ fontSize: 13 }}>Quy đổi thang 10: {((gradeResult.totalScore30 / 30) * 10).toFixed(1)}</div>
                </div>
              </div>

              <div style={{ marginBottom: 24, padding: 20, border: '1px solid #bee3f8', borderRadius: 8, background: '#ebf8ff' }}>
                <h3 style={{ marginTop: 0, color: '#2c5282' }}>1. Chi tiết chấm điểm Part 1 (Tối đa 10 điểm)</h3>
                {gradeResult.part1Details?.map((item) => (
                  <div key={item.questionNumber} style={{ marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid #cbd5e0', fontSize: 14 }}>
                    <div><strong>Câu {item.questionNumber} ({item.score}/{ptsPerQ} điểm):</strong> Bài làm: <em>"{p1Ans[item.questionNumber - 1] || 'Bỏ trống'}"</em></div>
                    <div>Nhận xét: {item.feedback}</div>
                    <div style={{ color: '#2f855a' }}>Đáp án chuẩn: <strong>{item.suggestedCorrection}</strong></div>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 24, padding: 20, border: '1px solid #c6f6d5', borderRadius: 8, background: '#f0fff4' }}>
                <h3 style={{ marginTop: 0, color: '#276749' }}>2. Chi tiết chấm điểm Part 2 theo 5 tiêu chí (Tối đa 20 điểm)</h3>
                <ul style={{ lineHeight: 1.8, fontSize: 14 }}>
                  <li><strong>Tiêu chí 1 — Số lượng từ (35-45 từ) [{gradeResult.part2Criteria?.wordCountScore}/4đ]:</strong> {gradeResult.part2Criteria?.wordCountComment}</li>
                  <li><strong>Tiêu chí 2 — Bố cục [{gradeResult.part2Criteria?.layoutScore}/4đ]:</strong> {gradeResult.part2Criteria?.layoutComment}</li>
                  <li><strong>Tiêu chí 3 — Hoàn thành yêu cầu đề [{gradeResult.part2Criteria?.taskScore}/4đ]:</strong> {gradeResult.part2Criteria?.taskComment}</li>
                  <li><strong>Tiêu chí 4 — Từ vựng [{gradeResult.part2Criteria?.vocabScore}/4đ]:</strong> {gradeResult.part2Criteria?.vocabComment}</li>
                  <li><strong>Tiêu chí 5 — Ngữ pháp [{gradeResult.part2Criteria?.grammarScore}/4đ]:</strong> {gradeResult.part2Criteria?.grammarComment}</li>
                </ul>
                <div style={{ marginTop: 12, padding: 12, background: '#fff', borderRadius: 6, fontSize: 14 }}>
                  <strong>Bài viết mẫu AI gợi ý (35-45 từ):</strong><br />
                  <em>{gradeResult.improvedSample}</em>
                </div>
              </div>
            </>
          ) : null}

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            <button
              onClick={() => setShowSolutions(!showSolutions)}
              style={{ padding: '10px 20px', borderRadius: 6, border: 'none', background: '#2b6cb0', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
            >
              {showSolutions ? 'ẨN ĐÁP ÁN & BÀI MẪU THẦY TUẤN' : 'XEM ĐÁP ÁN CHUẨN, CHỦ ĐIỂM NGỮ PHÁP & BÀI MẪU THẦY TUẤN'}
            </button>
            <button
              onClick={() => window.location.reload()}
              style={{ padding: '10px 20px', borderRadius: 6, border: '1px solid #cbd5e0', background: '#fff', fontWeight: 700, cursor: 'pointer' }}
            >
              ĐĂNG XUẤT / THI ĐỀ KHÁC
            </button>
          </div>

          {showSolutions && (
            <div style={{ marginTop: 24, borderTop: '2px solid #e2e8f0', paddingTop: 20 }}>
              <h3 style={{ color: '#c53030' }}>ĐÁP ÁN CHUẨN &amp; CHỦ ĐIỂM NGỮ PHÁP ({activeP1.setTitle})</h3>
              {activeP1.questions.map((q) => (
                <div key={q.id} style={{ padding: 12, background: '#f7fafc', borderRadius: 6, marginBottom: 10, fontSize: 14 }}>
                  <div><strong>Câu {q.id}:</strong> {q.original}</div>
                  <div style={{ color: '#2b6cb0' }}><strong>Đáp án chuẩn:</strong> {q.prefix} <u>{q.sampleAnswer}</u> {q.suffix}</div>
                  <div style={{ color: '#6b46c1' }}><strong>Chủ điểm ngữ pháp:</strong> {q.grammarNote}</div>
                </div>
              ))}
              <h3 style={{ color: '#2f855a', marginTop: 20 }}>BÀI VIẾT MẪU ĐỀ XUẤT ({activeP2.title})</h3>
              <div style={{ padding: 14, background: '#f0fff4', borderRadius: 6, fontSize: 14, whiteSpace: 'pre-line', lineHeight: 1.65 }}>
                <div><strong>Bài mẫu chuẩn 35–45 từ:</strong><br />{activeP2.sampleAnswer}</div>
                <div style={{ color: '#2c5282', marginTop: 10 }}>{activeP2.flexiblePhrases}</div>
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
            Số lần ghi nhận cảnh báo của tài khoản <strong>{currentUser.fullName} ({currentUser.sbd})</strong>: <span style={{ color: '#fc8181', fontWeight: 700 }}>{violationCount} lần</span> (dữ liệu này sẽ gửi kèm báo cáo điểm).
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
