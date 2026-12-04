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
  const [gradeError, setGradeError] = useState('');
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
    setGradeError('');
    setGradeResult(null);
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
      const data = await res.json();
      if (res.ok) {
        setGradeResult(data);
      } else {
        setGradeError(data.error || 'Không thể chấm điểm từ hệ thống AI.');
      }
    } catch (err) {
      console.error(err);
      setGradeError('Lỗi kết nối mạng khi gửi bài chấm điểm.');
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
                      <option key={em
