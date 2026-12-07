'use client';

import React, { useState, useEffect, useRef } from 'react';

const TEACHER_ACCOUNT = {
  username: 'admin',
  password: 'admin',
  fullName: 'Giáo viên FOBI',
  sbd: 'ADMIN',
};

const STUDENT_ACCOUNTS = [
  {
    username: 'HN0509190001',
    password: '592247',
    fullName: 'Đồng Trung Chính',
    sbd: 'HY20001',
    group: 'Chính thức',
  },
];

const EXAM_DATA = {
  listening: {
    durationSec: 25 * 60,
    parts: {
      1: {
        title: 'LISTENING PART 1 (Questions 1 - 7)',
        instruction:
          'There are seven questions in this part. For each question, there are three pictures and a short recording. Choose the correct picture A, B or C.',
        questions: [
          { id: 'L1_Q1', number: 1, text: 'What does the girl like about her town?', answer: 'B', options: ['A', 'B', 'C'] },
          { id: 'L1_Q2', number: 2, text: 'What would the girl like to buy?', answer: 'C', options: ['A', 'B', 'C'] },
          { id: 'L1_Q3', number: 3, text: 'What will the weather be like at the weekend?', answer: 'B', options: ['A', 'B', 'C'] },
          { id: 'L1_Q4', number: 4, text: 'What did the boy dislike about the hotel room?', answer: 'B', options: ['A', 'B', 'C'] },
          { id: 'L1_Q5', number: 5, text: "Who came to talk to the girl's class at school?", answer: 'C', options: ['A', 'B', 'C'] },
          { id: 'L1_Q6', number: 6, text: 'Which drink did the boy and girl have?', answer: 'A', options: ['A', 'B', 'C'] },
          { id: 'L1_Q7', number: 7, text: 'Which birthday present will the girl buy?', answer: 'C', options: ['A', 'B', 'C'] },
        ],
      },
      2: {
        title: 'LISTENING PART 2 (Questions 8 - 13)',
        instruction:
          'You will listen to a news report about two environmental projects. For each question, choose the correct answer.',
        questions: [
          {
            id: 'L2_Q8',
            number: 8,
            text: "What percentage of the Earth's land is desert?",
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Nearly 33%.' },
              { key: 'B', text: 'Nearly 13%.' },
              { key: 'C', text: 'Nearly 30%.' },
            ],
          },
          {
            id: 'L2_Q9',
            number: 9,
            text: 'Why did the Chinese start planning The Green Wall?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'To stop soil erosion in the cities' },
              { key: 'B', text: 'To prevent floods in the cities' },
              { key: 'C', text: 'To stop the desert growing towards the cities' },
            ],
          },
          {
            id: 'L2_Q10',
            number: 10,
            text: 'How many trees are there in the wall now?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: '45 billion.' },
              { key: 'B', text: '66 billion.' },
              { key: 'C', text: '56 billion.' },
            ],
          },
          {
            id: 'L2_Q11',
            number: 11,
            text: 'How many countries are working together on the wall in Africa?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: '12' },
              { key: 'B', text: '22' },
              { key: 'C', text: '20' },
            ],
          },
          {
            id: 'L2_Q12',
            number: 12,
            text: 'What will the new forest stop the desert?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Degrading land' },
              { key: 'B', text: 'Destroying homes and farms' },
              { key: 'C', text: 'From spreading' },
            ],
          },
          {
            id: 'L2_Q13',
            number: 13,
            text: 'How big will the forest across the Sahara be?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'About 15km wide and 7775 km long' },
              { key: 'B', text: 'About 15km wide and 7715 km long' },
              { key: 'C', text: 'About 50km wide and 7715 km long' },
            ],
          },
        ],
      },
      3: {
        title: 'LISTENING PART 3 (Questions 14 - 20)',
        instruction:
          'You will hear a part of a training session for new sales assistants. Choose the correct answer.',
        questions: [
          {
            id: 'L3_Q14',
            number: 14,
            text: 'The training manager is called Mandy ...',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Heckets' },
              { key: 'B', text: 'Hickets' },
              { key: 'C', text: 'Hickers' },
            ],
          },
          {
            id: 'L3_Q15',
            number: 15,
            text: 'New assistants will work on the ... floor.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'First' },
              { key: 'B', text: 'Ground' },
              { key: 'C', text: 'Top' },
            ],
          },
          {
            id: 'L3_Q16',
            number: 16,
            text: 'Part-time workers have a rest day on ... every week.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Tuesday' },
              { key: 'B', text: 'Thursday' },
              { key: 'C', text: 'Friday' },
            ],
          },
          {
            id: 'L3_Q17',
            number: 17,
            text: "Workers who live in the town can use the store's ... service for free.",
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Train' },
              { key: 'B', text: 'Bus' },
              { key: 'C', text: 'Car park' },
            ],
          },
          {
            id: 'L3_Q18',
            number: 18,
            text: 'They have to pay a ... fee for car parking.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Daily' },
              { key: 'B', text: 'Monthly' },
              { key: 'C', text: 'Weekly' },
            ],
          },
          {
            id: 'L3_Q19',
            number: 19,
            text: 'Each staff member gets a ...% discount.',
            answer: 'C',
            textOptions: [
              { key: 'A', text: '25%' },
              { key: 'B', text: '30%' },
              { key: 'C', text: '20%' },
            ],
          },
          {
            id: 'L3_Q20',
            number: 20,
            text: 'The discount cannot be used to ...',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Buy food' },
              { key: 'B', text: 'Have hair cut' },
              { key: 'C', text: 'Buy things on sale' },
            ],
          },
        ],
      },
    },
  },
  reading: {
    durationSec: 45 * 60,
    parts: {
      1: {
        title: 'READING PART 1 (Questions 1 - 5)',
        instruction: 'Look at the text in each question. What does it say? Choose A, B or C.',
        questions: [
          {
            id: 'R1_Q1',
            number: 1,
            noticeBox: 'CUSTOMER NOTICE\nThis lift is to be used for emergency purposes only',
            text: 'What does this notice say?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Customers are never allowed to use this lift.' },
              { key: 'B', text: 'Only staff can use this lift for emergency reasons.' },
              { key: 'C', text: 'You may use this lift if there is an emergency.' },
            ],
          },
          {
            id: 'R1_Q2',
            number: 2,
            noticeBox:
              "To Sarah\nI saw that English book you wanted in the library, so I borrowed it for you.\nI'm not going to be in our lesson this afternoon, so I've given it to John.\nLily",
            text: "What does Lily's message mean?",
            answer: 'B',
            textOptions: [
              { key: 'A', text: "This afternoon English lesson's cancelled." },
              { key: 'B', text: 'John is going to give Sarah a book today.' },
              { key: 'C', text: 'Lily needs the English book this afternoon.' },
            ],
          },
          {
            id: 'R1_Q3',
            number: 3,
            noticeBox:
              "Sorry, I can't make it to band practice until 7. Go ahead and start without me.\nSam",
            text: 'What is Sam telling the band?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Band practice is going to start later than planned.' },
              { key: 'B', text: 'Sam wants to change the time of band practice.' },
              { key: 'C', text: 'Sam is going to be late for band practice.' },
            ],
          },
          {
            id: 'R1_Q4',
            number: 4,
            noticeBox: 'ATTENTION CYCLISTS\nPlease step off your bikes\nUse the pedestrian crossing',
            text: 'What must cyclists do?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Pedestrians should be careful of bicycles.' },
              { key: 'B', text: 'Cyclists must cross the road on foot.' },
              { key: 'C', text: 'Cyclists should put their bikes at the pedestrian crossing.' },
            ],
          },
          {
            id: 'R1_Q5',
            number: 5,
            noticeBox: 'Bag containing wallet and photos found in shop\nCall the manager on: 0321 0110',
            text: 'What does this notice tell you?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'The manager wants to know who found the bag in the shop.' },
              { key: 'B', text: 'Someone has left a bag with a wallet and some photos in a shop.' },
              { key: 'C', text: 'The owner of a lost bag has left their contact number in a shop.' },
            ],
          },
        ],
      },
      2: {
        title: 'READING PART 2 (Questions 6 - 10)',
        instruction: 'Read the text below and choose A, B, C or D.',
        passage: `Most people think that nature is good for us; it is good for our bodies and good for our brains. However, humans are spending more time inside and less time outside. For example, the number of visitors to Canada's national parks is getting lower every year, and in the USA only 10% of teenagers spend time outside every day.

Doctors studying nature and health find that spending time with nature helps people relax and improves well-being. In Toronto, researchers studied about 31,000 people living in cities and found healthier people lived near parks.

Many cities now bring nature into daily life, such as Dubai planning a shopping mall with a large garden, Switzerland running "forest schools", and South Korea creating new forests near cities.`,
        questions: [
          {
            id: 'R2_Q6',
            number: 6,
            text: 'What is the best title for the article?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Making nature part of city life.' },
              { key: 'B', text: 'Nature is good for you.' },
              { key: 'C', text: 'How much time we spend outdoors.' },
              { key: 'D', text: 'Studies by doctors.' },
            ],
          },
          {
            id: 'R2_Q7',
            number: 7,
            text: 'What is the main change in how people spend their time?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'People are going to more national parks now.' },
              { key: 'B', text: 'People are spending less time outdoors.' },
              { key: 'C', text: 'People are spending less time with their family.' },
              { key: 'D', text: 'People are spending more time using social media.' },
            ],
          },
          {
            id: 'R2_Q8',
            number: 8,
            text: 'What do doctors say about the connection between health and nature?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Nature makes people more relaxed and healthier.' },
              { key: 'B', text: "Nature is bad for people's health." },
              { key: 'C', text: "Nature makes people's heart rate faster." },
              { key: 'D', text: 'Nature helps people more concentrated.' },
            ],
          },
          {
            id: 'R2_Q9',
            number: 9,
            text: 'In Toronto, where did healthier people live?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Near parks.' },
              { key: 'B', text: 'Near gardens.' },
              { key: 'C', text: 'In communities with many trees.' },
              { key: 'D', text: 'In cities.' },
            ],
          },
          {
            id: 'R2_Q10',
            number: 10,
            text: 'What are they going to build in Dubai?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'New forests for people to relax in.' },
              { key: 'B', text: 'A new shopping centre with lots of trees and plants outside.' },
              { key: 'C', text: 'A forest school for children.' },
              { key: 'D', text: 'A new shopping centre with an outdoor gym.' },
            ],
          },
        ],
      },
      3: {
        title: 'READING PART 3 (Questions 11 - 20)',
        instruction: 'Choose the correct word A, B, C or D for each numbered gap (11 - 20).',
        passageTitle: 'SAVED BY DOLPHIN',
        passage: `I live near the beach in California, (11)......... I try to get out on the waves every day. Two months ago, a great white shark (12)......... suddenly while I was surfing. It tore a chunk out of my board, (13)...... I wasn't hurt that time. Then it pulled me (14)..... my surfboard. Bottlenose dolphins swam around me; (15)........ formed a circle to keep the shark away. I never believed such stories (16)..... it happened to me. They stayed close until I (17)..... to get back on my board and reach shore, where I was (18)...... to hospital. Six weeks (19)......... I was back surfing. I'll always be grateful to the dolphins because they saved (20)......... life.`,
        questions: [
          { id: 'R3_Q11', number: 11, text: 'Gap 11', answer: 'D', textOptions: [{ key: 'A', text: 'though' }, { key: 'B', text: 'even' }, { key: 'C', text: 'because' }, { key: 'D', text: 'so' }] },
          { id: 'R3_Q12', number: 12, text: 'Gap 12', answer: 'B', textOptions: [{ key: 'A', text: 'was appearing' }, { key: 'B', text: 'appeared' }, { key: 'C', text: 'happened' }, { key: 'D', text: 'was happening' }] },
          { id: 'R3_Q13', number: 13, text: 'Gap 13', answer: 'D', textOptions: [{ key: 'A', text: 'as' }, { key: 'B', text: 'however' }, { key: 'C', text: 'for' }, { key: 'D', text: 'but' }] },
          { id: 'R3_Q14', number: 14, text: 'Gap 14', answer: 'B', textOptions: [{ key: 'A', text: 'over' }, { key: 'B', text: 'off' }, { key: 'C', text: 'along' }, { key: 'D', text: 'down' }] },
          { id: 'R3_Q15', number: 15, text: 'Gap 15', answer: 'A', textOptions: [{ key: 'A', text: 'They' }, { key: 'B', text: 'It' }, { key: 'C', text: 'We' }, { key: 'D', text: 'Them' }] },
          { id: 'R3_Q16', number: 16, text: 'Gap 16', answer: 'A', textOptions: [{ key: 'A', text: 'until' }, { key: 'B', text: 'since' }, { key: 'C', text: 'when' }, { key: 'D', text: 'for' }] },
          { id: 'R3_Q17', number: 17, text: 'Gap 17', answer: 'D', textOptions: [{ key: 'A', text: 'succeeded' }, { key: 'B', text: 'could' }, { key: 'C', text: 'went' }, { key: 'D', text: 'managed' }] },
          { id: 'R3_Q18', number: 18, text: 'Gap 18', answer: 'D', textOptions: [{ key: 'A', text: 'took' }, { key: 'B', text: 'drove' }, { key: 'C', text: 'drive' }, { key: 'D', text: 'taken' }] },
          { id: 'R3_Q19', number: 19, text: 'Gap 19', answer: 'A', textOptions: [{ key: 'A', text: 'later' }, { key: 'B', text: 'before' }, { key: 'C', text: 'then' }, { key: 'D', text: 'after' }] },
          { id: 'R3_Q20', number: 20, text: 'Gap 20', answer: 'C', textOptions: [{ key: 'A', text: 'them' }, { key: 'B', text: 'him' }, { key: 'C', text: 'my' }, { key: 'D', text: 'it' }] },
        ],
      },
    },
  },
  writing: {
    durationSec: 30 * 60,
    parts: {
      1: {
        title: 'WRITING PART 1 (Questions 1 - 5)',
        instruction: 'Rewrite the sentences so the second sentence has the same meaning.',
        items: [
          { id: 'W1_Q1', number: 1, first: '1. Travelling by cars is safer than travelling by motorbike', prefix: 'Travelling by motorbike is', suffix: 'travelling by cars', sample: 'not as safe as' },
          { id: 'W1_Q2', number: 2, first: '2. I started learning English when I was in Grade 3', prefix: 'I have', suffix: 'Grade 3', sample: 'learnt English since I was in' },
          { id: 'W1_Q3', number: 3, first: '3. They have a daughter. She is a doctor', prefix: 'They have', suffix: 'doctor', sample: 'a daughter who is a' },
          { id: 'W1_Q4', number: 4, first: '4. People use public transport a lot in my country', prefix: 'Public transport', suffix: 'in my country', sample: 'is used a lot' },
          { id: 'W1_Q5', number: 5, first: "5. Don't sit outside in the sun for a long time, or you will get sunburnt.", prefix: 'If you', suffix: 'you will get sunburnt.', sample: 'sit outside in the sun for a long time,' },
        ],
      },
      2: {
        title: 'WRITING PART 2 (Short Note / Email: 35 - 45 words)',
        instruction: 'Write 35-45 words on your answer sheet.',
        promptTitle: 'You could not meet your friend yesterday for a picnic. In your note/email, include:',
        promptBullets: [
          'Apologise for not meeting your friend.',
          'Explain why you could not meet.',
          'Suggest when to meet next.',
        ],
      },
    },
  },
  speaking: {
    part1Questions: [
      '1. Where do you live?',
      '2. How long have you lived there?',
      '3. What do you often do in your free time?',
      '4. Have you got any plans for next weekend?',
    ],
    part2Topic: 'Describe a memorable trip or holiday you have taken recently.',
    part2Prompts: [
      'Where you went and who you travelled with',
      'What activities you did during the trip',
      'Why this trip was memorable to you',
    ],
  },
};

const SKILL_ORDER = ['listening', 'reading', 'writing', 'speaking'];
const SKILL_PARTS = { listening: 3, reading: 3, writing: 2, speaking: 1 };

function countWords(text) {
  const cleaned = (text || '').trim();
  return cleaned ? cleaned.split(/\s+/).length : 0;
}

function formatMMSS(sec) {
  const safe = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
  return `${String(Math.floor(safe / 60)).padStart(2, '0')} : ${String(safe % 60).padStart(2, '0')}`;
}

export default function FobiB1ExamPage() {
  const [accounts] = useState(STUDENT_ACCOUNTS);
  const [currentUser, setCurrentUser] = useState(null);
  const [examNumber, setExamNumber] = useState('01');
  const [usernameInput, setUsernameInput] = useState('HN0509190001');
  const [passwordInput, setPasswordInput] = useState('592247');
  const [loginError, setLoginError] = useState('');

  const [screen, setScreen] = useState('login');
  const [currentSkill, setCurrentSkill] = useState('listening');
  const [currentPart, setCurrentPart] = useState(1);
  const [lockedSkills, setLockedSkills] = useState({});
  const [skillRemainingSec, setSkillRemainingSec] = useState({
    listening: 25 * 60,
    reading: 45 * 60,
    writing: 30 * 60,
    speaking: 15 * 60,
  });

  const [answers, setAnswers] = useState({});
  const [audioPlayedParts, setAudioPlayedParts] = useState({});
  const [speakingPhase, setSpeakingPhase] = useState('notice');
  const [speakingSec, setSpeakingSec] = useState(60);
  const [p1WaitSec, setP1WaitSec] = useState(10);
  const [saveToast, setSaveToast] = useState(false);
  const [modalConfig, setModalConfig] = useState(null);
  const [resultData, setResultData] = useState(null);

  const videoRef = useRef(null);
  const [webcamStream, setWebcamStream] = useState(null);
  const [mediaNote, setMediaNote] = useState('');
  const [micTesting, setMicTesting] = useState(false);

  const stopCamera = () => {
    if (webcamStream) {
      webcamStream.getTracks().forEach((tr) => tr.stop());
      setWebcamStream(null);
    }
  };

  const computeAndOpenResult = () => {
    stopCamera();
    let lCorrect = 0;
    let lTotal = 0;
    Object.values(EXAM_DATA.listening.parts).forEach((p) => {
      p.questions.forEach((q) => {
        lTotal += 1;
        if (answers[q.id] === q.answer) lCorrect += 1;
      });
    });

    let rCorrect = 0;
    let rTotal = 0;
    Object.values(EXAM_DATA.reading.parts).forEach((p) => {
      p.questions.forEach((q) => {
        rTotal += 1;
        if (answers[q.id] === q.answer) rCorrect += 1;
      });
    });

    let w1Correct = 0;
    EXAM_DATA.writing.parts[1].items.forEach((item) => {
      const val = (answers[item.id] || '').trim().toLowerCase();
      if (val && val === item.sample.toLowerCase()) w1Correct += 1;
    });

    const words = countWords(answers['W2_NOTE'] || '');
    const w2Score = words >= 35 && words <= 45 ? 8.5 : words > 0 ? 6.0 : 0;

    setResultData({
      listeningScore: ((lCorrect / lTotal) * 10).toFixed(1),
      lCorrect,
      lTotal,
      readingScore: ((rCorrect / rTotal) * 10).toFixed(1),
      rCorrect,
      rTotal,
      writingScore: ((w1Correct / 5) * 4 + w2Score * 0.6).toFixed(1),
      w1Correct,
      words,
      speakingScore: '7.0',
    });
    setScreen('result');
  };

  useEffect(() => {
    if (screen !== 'exam') return;
    const id = window.setInterval(() => {
      setSkillRemainingSec((prev) => {
        const cur = prev[currentSkill] ?? 0;
        if (cur > 1) return { ...prev, [currentSkill]: cur - 1 };
        return { ...prev, [currentSkill]: 0 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [screen, currentSkill]);

  useEffect(() => {
    if (screen !== 'exam') return;
    if ((skillRemainingSec[currentSkill] ?? 0) > 0) return;
    setLockedSkills((lk) => ({ ...lk, [currentSkill]: true }));
    const idx = SKILL_ORDER.indexOf(currentSkill);
    if (idx >= 0 && idx < SKILL_ORDER.length - 1) {
      const next = SKILL_ORDER[idx + 1];
      setCurrentSkill(next);
      setCurrentPart(1);
      if (next === 'speaking') {
        setSpeakingPhase('notice');
        setSpeakingSec(60);
        setP1WaitSec(10);
      }
    } else {
      computeAndOpenResult();
    }
  }, [screen, currentSkill, skillRemainingSec]);

  useEffect(() => {
    if (screen !== 'exam' || currentSkill !== 'speaking' || speakingPhase !== 'p1_live') return;
    if (p1WaitSec <= 0) return;
    const t = window.setInterval(() => {
      setP1WaitSec((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [screen, currentSkill, speakingPhase, p1WaitSec]);

  useEffect(() => {
    if (screen !== 'exam' || currentSkill !== 'speaking' || speakingPhase === 'completed') return;
    const t = window.setInterval(() => {
      setSpeakingSec((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [screen, currentSkill, speakingPhase]);

  useEffect(() => {
    if (screen !== 'exam' || currentSkill !== 'speaking' || speakingPhase === 'completed') return;
    if (speakingSec > 0) return;
    if (speakingPhase === 'notice') {
      setSpeakingPhase('p1_live');
      setSpeakingSec(120);
      setP1WaitSec(10);
    } else if (speakingPhase === 'p1_live') {
      setSpeakingPhase('p2_prep');
      setSpeakingSec(60);
    } else if (speakingPhase === 'p2_prep') {
      setSpeakingPhase('p2_record');
      setSpeakingSec(240);
    } else if (speakingPhase === 'p2_record') {
      setSpeakingPhase('completed');
    }
  }, [screen, currentSkill, speakingPhase, speakingSec]);

  const handleToggleCamera = async () => {
    if (webcamStream) {
      stopCamera();
      setMediaNote('Đã tắt camera.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      setWebcamStream(stream);
      if (videoRef.current) videoRef.current.srcObject = stream;
      setMediaNote('Camera đã bật.');
    } catch {
      setMediaNote('Chưa cấp quyền camera trên trình duyệt (vẫn có thể bắt đầu thi).');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const u = usernameInput.trim();
    const p = passwordInput.trim();
    if (u === TEACHER_ACCOUNT.username && p === TEACHER_ACCOUNT.password) {
      setCurrentUser(TEACHER_ACCOUNT);
      setLoginError('');
      setScreen('pretest');
      return;
    }
    const found = accounts.find((a) => a.username === u && a.password === p);
    if (found) {
      setCurrentUser(found);
      setLoginError('');
      setScreen('pretest');
    } else {
      setLoginError('Sai tài khoản hoặc mật khẩu. Dùng HN0509190001 / 592247.');
    }
  };

  const getPartStats = (skill, part) => {
    if (skill === 'listening' || skill === 'reading') {
      const qs = EXAM_DATA[skill].parts[part].questions;
      return { answered: qs.filter((q) => Boolean(answers[q.id])).length, total: qs.length };
    }
    if (skill === 'writing') {
      if (part === 1) {
        const items = EXAM_DATA.writing.parts[1].items;
        return { answered: items.filter((i) => (answers[i.id] || '').trim().length > 0).length, total: items.length };
      }
      return { answered: (answers['W2_NOTE'] || '').trim().length > 0 ? 1 : 0, total: 1 };
    }
    return { answered: 0, total: 0 };
  };

  const getSkillStats = (skill) => {
    if (skill === 'listening' || skill === 'reading') {
      let total = 0;
      let answered = 0;
      Object.values(EXAM_DATA[skill].parts).forEach((p) => {
        total += p.questions.length;
        answered += p.questions.filter((q) => Boolean(answers[q.id])).length;
      });
      return { answered, total };
    }
    if (skill === 'writing') {
      const p1 = getPartStats('writing', 1);
      const p2 = getPartStats('writing', 2);
      return { answered: p1.answered + p2.answered, total: p1.total + p2.total };
    }
    return { answered: 0, total: 0 };
  };

  const goToSkillPart = (targetSkill, targetPart) => {
    if (lockedSkills[targetSkill]) return;
    const curIdx = SKILL_ORDER.indexOf(currentSkill);
    const tgtIdx = SKILL_ORDER.indexOf(targetSkill);
    if (tgtIdx < curIdx) return;

    if (targetSkill === currentSkill) {
      setCurrentPart(targetPart);
      return;
    }

    const st = getSkillStats(currentSkill);
    setModalConfig({
      title: st.answered < st.total ? 'Bạn chưa trả lời hết câu hỏi của phần thi này' : 'Xác nhận chuyển kỹ năng',
      fraction: `${st.answered}/${st.total}`,
      question: `Chuyển sang kỹ năng ${targetSkill.toUpperCase()}?`,
      lockWarning: true,
      onConfirm: () => {
        const nextLocked = { ...lockedSkills };
        for (let i = 0; i < tgtIdx; i += 1) nextLocked[SKILL_ORDER[i]] = true;
        setLockedSkills(nextLocked);
        setCurrentSkill(targetSkill);
        setCurrentPart(targetPart);
        if (targetSkill === 'speaking') {
          setSpeakingPhase('notice');
          setSpeakingSec(60);
          setP1WaitSec(10);
        }
        setModalConfig(null);
      },
    });
  };

  const handleNextStep = () => {
    if (currentSkill === 'speaking') return;
    const maxParts = SKILL_PARTS[currentSkill];
    if (currentPart < maxParts) {
      const st = getPartStats(currentSkill, currentPart);
      if (st.answered < st.total) {
        setModalConfig({
          title: `Bạn chưa trả lời hết câu hỏi của Part ${currentPart}`,
          fraction: `${st.answered}/${st.total}`,
          question: `Bạn có muốn chuyển sang Part ${currentPart + 1}?`,
          lockWarning: false,
          onConfirm: () => {
            setCurrentPart(currentPart + 1);
            setModalConfig(null);
          },
        });
      } else {
        setCurrentPart(currentPart + 1);
      }
      return;
    }

    const nextIdx = SKILL_ORDER.indexOf(currentSkill) + 1;
    if (nextIdx < SKILL_ORDER.length) {
      const nextSkill = SKILL_ORDER[nextIdx];
      const st = getSkillStats(currentSkill);
      setModalConfig({
        title: st.answered < st.total ? 'Bạn chưa trả lời hết câu hỏi của phần thi này' : 'Hoàn thành kỹ năng',
        fraction: `${st.answered}/${st.total}`,
        question: `Chuyển sang kỹ năng ${nextSkill.toUpperCase()}?`,
        lockWarning: true,
        onConfirm: () => {
          setLockedSkills((prev) => ({ ...prev, [currentSkill]: true }));
          setCurrentSkill(nextSkill);
          setCurrentPart(1);
          if (nextSkill === 'speaking') {
            setSpeakingPhase('notice');
            setSpeakingSec(60);
            setP1WaitSec(10);
          }
          setModalConfig(null);
        },
      });
    }
  };

  const advanceSpeaking = () => {
    if (speakingPhase === 'notice') {
      setSpeakingPhase('p1_live');
      setSpeakingSec(120);
      setP1WaitSec(10);
    } else if (speakingPhase === 'p1_live') {
      setSpeakingPhase('p2_prep');
      setSpeakingSec(60);
    } else if (speakingPhase === 'p2_prep') {
      setSpeakingPhase('p2_record');
      setSpeakingSec(240);
    } else if (speakingPhase === 'p2_record') {
      setSpeakingPhase('completed');
      setSpeakingSec(0);
    }
  };

  const bgGradient = 'linear-gradient(135deg, #1d64a6 0%, #3a4f9f 50%, #5b3b8c 100%)';

  if (!currentUser || screen === 'login') {
    return (
      <section
        style={{
          minHeight: '100vh',
          width: '100%',
          background: bgGradient,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '28px 36px',
          boxSizing: 'border-box',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
          <div
            style={{
              backgroundColor: 'rgba(255,255,255,0.16)',
              border: '1px solid rgba(255,255,255,0.28)',
              borderRadius: '8px',
              padding: '8px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
            }}
          >
            <span style={{ color: '#dbeafe' }}>Chế độ luyện tập Vercel:</span>
            <select
              value={examNumber}
              onChange={(e) => setExamNumber(e.target.value)}
              style={{
                backgroundColor: '#0f172a',
                color: '#fcd34d',
                fontWeight: 700,
                padding: '4px 8px',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.25)',
                cursor: 'pointer',
              }}
            >
              <option value="01">Đề luyện tập số 01 (TEST 1 Chuẩn)</option>
              <option value="02">Đề luyện tập số 02</option>
              <option value="03">Đề luyện tập số 03</option>
            </select>
          </div>
        </div>

        <div
          style={{
            maxWidth: '900px',
            width: '100%',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '48px',
            padding: '24px 0',
          }}
        >
          <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <svg viewBox="0 0 120 80" style={{ width: '96px', height: '64px', marginBottom: '8px' }}>
              <polygon points="60,8 78,24 60,40 42,24" fill="#ffffff" />
              <polygon points="39,28 57,44 39,60 21,44" fill="#ffffff" opacity="0.9" />
              <polygon points="81,28 99,44 81,60 63,44" fill="#ffffff" opacity="0.9" />
            </svg>
            <div style={{ fontSize: '32px', fontWeight: 300, letterSpacing: '6px', color: '#ffffff' }}>FOBI</div>
            <div style={{ fontSize: '20px', fontWeight: 300, color: '#dbeafe', marginTop: '4px' }}>
              Language Testing System
            </div>
          </div>

          <form
            onSubmit={handleLogin}
            style={{
              flex: '1 1 320px',
              maxWidth: '400px',
              backgroundColor: 'rgba(44, 62, 117, 0.85)',
              padding: '32px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.2)',
              boxShadow: '0 20px 35px rgba(0,0,0,0.25)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Nhập tài khoản"
              required
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(191,219,254,0.7)',
                padding: '10px 4px',
                color: '#ffffff',
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Nhập mật khẩu"
              required
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(191,219,254,0.7)',
                padding: '10px 4px',
                color: '#ffffff',
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
            {loginError && (
              <div style={{ backgroundColor: '#e11d48', color: '#ffffff', fontSize: '12px', padding: '8px 12px', borderRadius: '4px' }}>
                {loginError}
              </div>
            )}
            <button
              type="submit"
              style={{
                width: '100%',
                backgroundColor: '#10b981',
                color: '#ffffff',
                fontWeight: 700,
                padding: '12px',
                border: 'none',
                borderRadius: '999px',
                fontSize: '14px',
                cursor: 'pointer',
                letterSpacing: '0.5px',
              }}
            >
              ĐĂNG NHẬP
            </button>
          </form>
        </div>

        <div
          style={{
            maxWidth: '960px',
            width: '100%',
            margin: '0 auto',
            borderTop: '1px solid rgba(255,255,255,0.25)',
            paddingTop: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '12px',
            color: 'rgba(219,234,254,0.85)',
          }}
        >
          <span>Copyright FOBI, All rights reserved</span>
          <span>© 2014 - 2026 • Luyện thi B1 NNKC</span>
        </div>
      </section>
    );
  }

  if (screen === 'pretest') {
    return (
      <section
        style={{
          minHeight: '100vh',
          width: '100%',
          background: bgGradient,
          padding: '32px',
          boxSizing: 'border-box',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            maxWidth: '960px',
            width: '100%',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                width: '112px',
                height: '112px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(255,255,255,0.6)',
                backgroundColor: '#1e293b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', display: webcamStream ? 'block' : 'none' }} />
              {!webcamStream && <span style={{ fontSize: '18px', fontWeight: 700, color: '#bae6fd' }}>{currentUser.sbd}</span>}
            </div>
            <div>
              <button
                type="button"
                onClick={handleToggleCamera}
                style={{
                  backgroundColor: '#10b981',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: 700,
                  padding: '7px 14px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                {webcamStream ? 'TẮT CAMERA' : 'BẬT CAMERA'}
              </button>
            </div>
            <div style={{ fontSize: '14px', lineHeight: 1.7 }}>
              <div>Họ tên: <strong>{currentUser.fullName}</strong></div>
              <div>Tài khoản: <strong>{currentUser.username}</strong></div>
              <div>SBD: <strong>{currentUser.sbd}</strong></div>
            </div>
            {mediaNote && <div style={{ fontSize: '12px', color: '#fde68a' }}>{mediaNote}</div>}
            <div style={{ display: 'flex', gap: '12px', paddingTop: '8px' }}>
              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setCurrentUser(null);
                  setScreen('login');
                }}
                style={{
                  background: 'transparent',
                  border: '1px solid #fbbf24',
                  color: '#fcd34d',
                  fontSize: '12px',
                  fontWeight: 700,
                  padding: '9px 20px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                }}
              >
                ĐĂNG XUẤT
              </button>
              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setLockedSkills({});
                  setCurrentSkill('listening');
                  setCurrentPart(1);
                  setScreen('exam');
                }}
                style={{
                  backgroundColor: '#0ea5e9',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 700,
                  padding: '9px 24px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                }}
              >
                BẮT ĐẦU THI
              </button>
            </div>
          </div>

          <div
            style={{
              flex: '1 1 420px',
              backgroundColor: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              padding: '24px',
              fontSize: '13px',
              lineHeight: 1.7,
            }}
          >
            <h3 style={{ margin: '0 0 8px 0', color: '#fcd34d', textDecoration: 'underline' }}>1. CẤU TRÚC BÀI THI (TEST 1)</h3>
            <ul style={{ margin: '0 0 16px 0', paddingLeft: '20px' }}>
              <li><strong>Listening (25&apos;):</strong> 3 parts - 20 câu (mỗi Part nghe 1 lần)</li>
              <li><strong>Reading (45&apos;):</strong> 3 parts - 20 câu (đánh số 1 - 20)</li>
              <li><strong>Writing (30&apos;):</strong> Part 1 (5 câu) + Part 2 (Note/Email 35 - 45 từ)</li>
              <li><strong>Speaking (15&apos;):</strong> Part 1 (4 câu + 10s chờ) + Part 2 (60s tai nghe &amp; chuẩn bị + nói)</li>
            </ul>
            <h3 style={{ margin: '0 0 8px 0', color: '#fcd34d', textDecoration: 'underline' }}>2. KIỂM TRA MICRO</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                type="button"
                onClick={() => setMicTesting((m) => !m)}
                style={{
                  backgroundColor: '#f59e0b',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 700,
                  padding: '7px 16px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                }}
              >
                {micTesting ? 'Dừng kiểm tra' : 'Thu âm thử'}
              </button>
              <span style={{ fontSize: '12px', color: '#dbeafe' }}>
                {micTesting ? 'Đang kiểm tra mức tín hiệu micro...' : 'Nhấn nút để kiểm tra micro trước khi vào phòng thi.'}
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (screen === 'result' && resultData) {
    const cards = [
      { label: 'LISTENING', score: resultData.listeningScore, sub: `Đúng ${resultData.lCorrect}/${resultData.lTotal} câu`, color: '#2563eb' },
      { label: 'READING', score: resultData.readingScore, sub: `Đúng ${resultData.rCorrect}/${resultData.rTotal} câu`, color: '#4f46e5' },
      { label: 'WRITING', score: resultData.writingScore, sub: `Part 1: ${resultData.w1Correct}/5 • Part 2: ${resultData.words} từ`, color: '#d97706' },
      { label: 'SPEAKING', score: resultData.speakingScore, sub: 'Đã hoàn thành phần nói', color: '#059669' },
    ];
    return (
      <section style={{ minHeight: '100vh', width: '100%', backgroundColor: '#f1f5f9', padding: '32px', boxSizing: 'border-box', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '20px', color: '#0f172a' }}>Kết Quả Bài Thi — Đề số {examNumber}</h1>
              <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#64748b' }}>Thí sinh: <strong>{currentUser.fullName}</strong> ({currentUser.sbd})</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setAudioPlayedParts({});
                setResultData(null);
                setScreen('login');
              }}
              style={{ backgroundColor: '#1e293b', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '10px 16px', borderRadius: '6px', cursor: 'pointer' }}
            >
              Làm lại từ đầu
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            {cards.map((c) => (
              <div key={c.label} style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '20px', borderTop: `4px solid ${c.color}`, boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b' }}>{c.label}</div>
                <div style={{ fontSize: '28px', fontWeight: 800, color: c.color, margin: '8px 0 4px 0' }}>{c.score}/10</div>
                <div style={{ fontSize: '12px', color: '#475569' }}>{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const skillStats = getSkillStats(currentSkill);
  const w1Stats = getPartStats('writing', 1);

  return (
    <section style={{ height: '100vh', width: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff', overflow: 'hidden', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <header style={{ height: '46px', backgroundColor: '#e5e7eb', borderBottom: '1px solid #cbd5e1', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>{currentUser.fullName}</span>
          <span style={{ fontSize: '11px', backgroundColor: '#e2e8f0', color: '#334155', fontWeight: 600, padding: '2px 8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}>
            Đề {examNumber} (TEST 1)
          </span>
        </div>

        <div
          style={{
            clipPath: 'polygon(0 0, 100% 0, 96% 100%, 4% 100%)',
            background: 'linear-gradient(180deg, #4fa3e3 0%, #2d87cc 100%)',
            color: '#ffffff',
            padding: '0 36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: '17px', fontWeight: 800, letterSpacing: '1px', fontFamily: 'monospace' }}>
            {formatMMSS(skillRemainingSec[currentSkill])}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {currentSkill === 'speaking' ? (
            <button
              type="button"
              onClick={computeAndOpenResult}
              style={{ backgroundColor: '#e66775', color: '#ffffff', border: 'none', fontWeight: 700, fontSize: '12px', padding: '6px 16px', borderRadius: '999px', cursor: 'pointer' }}
            >
              KẾT THÚC BÀI THI
            </button>
          ) : currentSkill === 'writing' && currentPart === 2 ? null : currentSkill === 'writing' && currentPart === 1 ? (
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#334155' }}>
              ĐÃ ĐIỀN: <strong>{w1Stats.answered}/{w1Stats.total}</strong> CÂU
            </span>
          ) : (
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#334155' }}>
              ĐÃ CHỌN: <strong>{skillStats.answered}/{skillStats.total}</strong> CÂU
            </span>
          )}
        </div>
      </header>

      <main style={{ flex: 1, overflowY: 'auto', backgroundColor: '#f8fafc', padding: '20px' }}>
        {currentSkill === 'listening' && (() => {
          const partData = EXAM_DATA.listening.parts[currentPart];
          const playedOnce = Boolean(audioPlayedParts[currentPart]);
          return (
            <div style={{ maxWidth: '920px', margin: '0 auto', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#1e40af', textTransform: 'uppercase', marginBottom: '4px' }}>{partData.title}</div>
              <p style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b', margin: '0 0 12px 0' }}>{partData.instruction}</p>

              <div style={{ backgroundColor: '#231f20', color: '#ffffff', height: '40px', padding: '0 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '4px', marginBottom: '20px', fontSize: '12px' }}>
                <button
                  type="button"
                  disabled={playedOnce}
                  onClick={() => setAudioPlayedParts((p) => ({ ...p, [currentPart]: true }))}
                  style={{
                    backgroundColor: playedOnce ? '#475569' : '#0ea5e9',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 700,
                    padding: '5px 12px',
                    borderRadius: '4px',
                    cursor: playedOnce ? 'not-allowed' : 'pointer',
                  }}
                >
                  {playedOnce ? 'Đã phát (1 lần)' : '▶ Phát Audio'}
                </button>
                <span style={{ color: '#fcd34d' }}>Audio chỉ phát 1 lần cho mỗi Part</span>
              </div>

              {partData.questions.map((q) => {
                const selected = answers[q.id] || '';
                if (q.options) {
                  return (
                    <div key={q.id} style={{ marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px', marginBottom: '10px' }}>{q.number}. {q.text}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                        {q.options.map((opt) => {
                          const active = selected === opt;
                          return (
                            <div
                              key={opt}
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                              style={{
                                border: active ? '2px solid #f97316' : '2px solid #cbd5e1',
                                backgroundColor: active ? '#fff7ed' : '#ffffff',
                                borderRadius: '6px',
                                padding: '12px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '8px',
                                cursor: 'pointer',
                              }}
                            >
                              <div style={{ width: '100%', height: '72px', backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', fontWeight: 700, fontSize: '13px' }}>
                                Tranh {opt}
                              </div>
                              <label onClick={(e) => e.stopPropagation()} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                                <span>{opt}</span>
                                <input
                                  type="radio"
                                  name={q.id}
                                  value={opt}
                                  checked={active}
                                  onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                                />
                              </label>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={q.id} style={{ marginBottom: '16px', paddingBottom: '14px', borderBottom: '1px solid #e2e8f0' }}>
                    <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px', marginBottom: '8px' }}>{q.number}. {q.text}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '12px' }}>
                      {q.textOptions.map((opt) => (
                        <label key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#334155', cursor: 'pointer' }}>
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.key}
                            checked={selected === opt.key}
                            onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                          />
                          <strong>{opt.key}.</strong>
                          <span>{opt.text}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}

        {currentSkill === 'reading' && (() => {
          const partData = EXAM_DATA.reading.parts[currentPart];
          return (
            <div style={{ maxWidth: '920px', margin: '0 auto', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '20px' }}>
              <h2 style={{ margin: '0 0 4px 0', fontSize: '16px', color: '#1e40af' }}>{partData.title}</h2>
              <p style={{ margin: '0 0 16px 0', fontSize: '13px', color: '#475569' }}>{partData.instruction}</p>

              {partData.passage && (
                <div style={{ backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '16px', fontSize: '14px', color: '#1e293b', lineHeight: 1.65, marginBottom: '20px' }}>
                  {partData.passageTitle && (
                    <div style={{ textAlign: 'center', fontWeight: 800, fontSize: '16px', color: '#020617', marginBottom: '8px' }}>{partData.passageTitle}</div>
                  )}
                  <div style={{ whiteSpace: 'pre-line' }}>{partData.passage}</div>
                </div>
              )}

              {partData.questions.map((q) => {
                const selected = answers[q.id] || '';
                return (
                  <div key={q.id} style={{ marginBottom: '16px', paddingBottom: '14px', borderBottom: '1px solid #e2e8f0' }}>
                    {q.noticeBox && (
                      <div style={{ maxWidth: '420px', backgroundColor: '#fffbeb', border: '2px solid #334155', padding: '12px', marginBottom: '10px', fontFamily: 'monospace', fontSize: '12px', whiteSpace: 'pre-line', color: '#0f172a' }}>
                        {q.noticeBox}
                      </div>
                    )}
                    <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px', marginBottom: '8px' }}>
                      {q.number}. {q.text}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '12px' }}>
                      {q.textOptions.map((opt) => (
                        <label key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#334155', cursor: 'pointer' }}>
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.key}
                            checked={selected === opt.key}
                            onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                          />
                          <strong>{opt.key}.</strong>
                          <span>{opt.text}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}

        {currentSkill === 'writing' && currentPart === 1 && (
          <div style={{ maxWidth: '840px', margin: '0 auto', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h2 style={{ margin: 0, fontSize: '16px', color: '#1e40af' }}>{EXAM_DATA.writing.parts[1].title}</h2>
            <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>{EXAM_DATA.writing.parts[1].instruction}</p>
            {EXAM_DATA.writing.parts[1].items.map((item) => (
              <div key={item.id} style={{ padding: '14px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a' }}>{item.first}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#1e293b' }}>
                  <span>→ {item.prefix}</span>
                  <input
                    type="text"
                    value={answers[item.id] || ''}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))}
                    style={{ border: 'none', borderBottom: '2px solid #94a3b8', backgroundColor: '#ffffff', padding: '4px 10px', fontSize: '14px', outline: 'none', flex: '1 1 200px', maxWidth: '340px' }}
                  />
                  <span>{item.suffix}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {currentSkill === 'writing' && currentPart === 2 && (() => {
          const text = answers['W2_NOTE'] || '';
          const wc = countWords(text);
          const valid = wc >= 35 && wc <= 45;
          return (
            <div style={{ maxWidth: '840px', margin: '0 auto', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                <h2 style={{ margin: 0, fontSize: '16px', color: '#1e40af' }}>{EXAM_DATA.writing.parts[2].title}</h2>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    padding: '5px 12px',
                    borderRadius: '999px',
                    backgroundColor: valid ? '#d1fae5' : '#fef3c7',
                    color: valid ? '#065f46' : '#92400e',
                    border: valid ? '1px solid #6ee7b7' : '1px solid #fcd34d',
                  }}
                >
                  Số từ: {wc} từ (35 - 45 words)
                </span>
              </div>
              <div style={{ backgroundColor: '#eff6ff', borderLeft: '4px solid #2563eb', padding: '14px', borderRadius: '0 6px 6px 0', fontSize: '14px', color: '#1e293b' }}>
                <div style={{ fontWeight: 700, color: '#172554', marginBottom: '6px' }}>{EXAM_DATA.writing.parts[2].promptTitle}</div>
                <ul style={{ margin: 0, paddingLeft: '20px' }}>
                  {EXAM_DATA.writing.parts[2].promptBullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
              <textarea
                rows={8}
                value={text}
                onChange={(e) => setAnswers((prev) => ({ ...prev, W2_NOTE: e.target.value }))}
                style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '12px', fontSize: '14px', color: '#0f172a', outline: 'none' }}
              />
            </div>
          );
        })()}

        {currentSkill === 'speaking' && (
          <div style={{ maxWidth: '840px', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {speakingPhase === 'notice' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '32px', display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center' }}>
                <div style={{ flex: '1 1 240px', textAlign: 'center', borderRight: '1px solid #e2e8f0', paddingRight: '20px' }}>
                  <div style={{ fontSize: '44px', marginBottom: '10px' }}>🎧</div>
                  <div style={{ fontWeight: 800, fontSize: '13px', color: '#1e293b' }}>BẠN ĐEO TAI NGHE ĐỂ LÀM BÀI THI NÓI</div>
                  <div style={{ fontSize: '34px', fontWeight: 800, color: '#dc2626', marginTop: '12px' }}>{speakingSec}s</div>
                  <button
                    type="button"
                    onClick={advanceSpeaking}
                    style={{ marginTop: '12px', fontSize: '12px', backgroundColor: '#e2e8f0', border: 'none', color: '#1e293b', fontWeight: 700, padding: '6px 14px', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Bỏ qua chờ »
                  </button>
                </div>
                <div style={{ flex: '1 1 320px', fontSize: '14px', color: '#1e293b', lineHeight: 1.6 }}>
                  <h2 style={{ margin: '0 0 10px 0', fontSize: '20px', fontWeight: 600 }}>LƯU Ý</h2>
                  <p style={{ margin: '4px 0' }}>- BẠN ĐANG TRONG KỸ NĂNG NÓI.</p>
                  <p style={{ margin: '4px 0' }}>- PHẦN THI NÓI BAO GỒM <strong>2 PARTS</strong>:</p>
                  <p style={{ margin: '4px 0 4px 12px' }}>• <strong>Part 1 (2 phút):</strong> Trả lời 4 câu hỏi ngắn (chờ 10s rồi thu âm).</p>
                  <p style={{ margin: '4px 0 4px 12px' }}>• <strong>Part 2 (5 phút):</strong> 1 phút chuẩn bị + 4 phút trình bày chủ đề.</p>
                </div>
              </div>
            )}

            {speakingPhase === 'p1_live' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ backgroundColor: '#9e0b3a', color: '#ffffff', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 700 }}>
                  <span>{p1WaitSec > 0 ? `CHỜ ${p1WaitSec}s TRƯỚC KHI BẮT ĐẦU PART 1` : 'ĐANG THU ÂM PART 1'}</span>
                  <span>Còn lại: {speakingSec}s</span>
                </div>
                <div style={{ padding: '20px', fontSize: '14px', color: '#1e293b', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {EXAM_DATA.speaking.part1Questions.map((q, idx) => (
                    <div key={idx} style={{ fontWeight: 600 }}>{q}</div>
                  ))}
                  <div style={{ paddingTop: '10px' }}>
                    <button
                      type="button"
                      onClick={advanceSpeaking}
                      style={{ backgroundColor: '#e66775', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      DỪNG THU / SANG PART 2
                    </button>
                  </div>
                </div>
              </div>
            )}

            {speakingPhase === 'p2_prep' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ backgroundColor: '#334155', color: '#ffffff', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 700 }}>
                  <span>CHUẨN BỊ PART 2 (1 PHÚT)</span>
                  <span>Còn lại: {speakingSec}s</span>
                </div>
                <div style={{ padding: '20px', fontSize: '14px', color: '#1e293b', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ fontWeight: 700, fontSize: '16px' }}>Topic: {EXAM_DATA.speaking.part2Topic}</div>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    {EXAM_DATA.speaking.part2Prompts.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                  <div>
                    <button
                      type="button"
                      onClick={advanceSpeaking}
                      style={{ backgroundColor: '#22b8cf', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Bắt đầu nói ngay »
                    </button>
                  </div>
                </div>
              </div>
            )}

            {speakingPhase === 'p2_record' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ backgroundColor: '#9e0b3a', color: '#ffffff', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 700 }}>
                  <span>ĐANG THU ÂM PART 2</span>
                  <span>Còn lại: {speakingSec}s</span>
                </div>
                <div style={{ padding: '20px', fontSize: '14px', color: '#1e293b', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ fontWeight: 700, fontSize: '16px' }}>Topic: {EXAM_DATA.speaking.part2Topic}</div>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    {EXAM_DATA.speaking.part2Prompts.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                  <div>
                    <button
                      type="button"
                      onClick={advanceSpeaking}
                      style={{ backgroundColor: '#e66775', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      DỪNG THU &amp; HOÀN TẤT
                    </button>
                  </div>
                </div>
              </div>
            )}

            {speakingPhase === 'completed' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '32px', textAlign: 'center' }}>
                <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', color: '#0f172a' }}>BẠN ĐÃ HOÀN THÀNH PHẦN THI NÓI</h2>
                <button
                  type="button"
                  onClick={computeAndOpenResult}
                  style={{ backgroundColor: '#e66775', color: '#ffffff', border: 'none', fontWeight: 700, fontSize: '13px', padding: '10px 24px', borderRadius: '999px', cursor: 'pointer' }}
                >
                  KẾT THÚC BÀI THI &amp; XEM ĐIỂM
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer style={{ height: '54px', backgroundColor: '#e5e7eb', borderTop: '1px solid #cbd5e1', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', overflowX: 'auto', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'nowrap' }}>
          {SKILL_ORDER.map((sk) => {
            const partsCount = SKILL_PARTS[sk];
            const isLocked = Boolean(lockedSkills[sk]);
            const isCurSkill = currentSkill === sk;
            return (
              <div key={sk} style={{ display: 'inline-flex', alignItems: 'stretch', border: '1px solid #64748b', backgroundColor: '#ffffff', height: '36px', borderRadius: '3px', overflow: 'hidden', flexShrink: 0 }}>
                <div
                  style={{
                    minWidth: '68px',
                    padding: '0 8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'capitalize',
                    color: '#ffffff',
                    backgroundColor: isLocked ? '#94a3b8' : isCurSkill ? '#2f3363' : '#7c7f99',
                  }}
                >
                  {sk}
                </div>
                {Array.from({ length: partsCount }, (_, idx) => idx + 1).map((p) => {
                  const active = isCurSkill && currentPart === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      disabled={isLocked}
                      onClick={() => goToSkillPart(sk, p)}
                      style={{
                        padding: '0 10px',
                        fontSize: '12px',
                        border: 'none',
                        borderLeft: '1px solid #94a3b8',
                        cursor: isLocked ? 'not-allowed' : 'pointer',
                        backgroundColor: active ? '#e65100' : '#f9fafb',
                        color: active ? '#ffffff' : '#374151',
                        fontWeight: active ? 700 : 400,
                      }}
                    >
                      {sk === 'speaking' ? 'Speaking' : `Part ${p}`}
                    </button>
                  );
                })}
              </div>
            );
          })}

          {currentSkill !== 'speaking' && (
            <button
              type="button"
              onClick={handleNextStep}
              style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#22b8cf', border: '2px solid #1d4ed8', color: '#ffffff', fontWeight: 700, fontSize: '16px', cursor: 'pointer', flexShrink: 0 }}
            >
              ›
            </button>
          )}
        </div>

        {currentSkill !== 'speaking' && (
          <button
            type="button"
            onClick={() => {
              setSaveToast(true);
              window.setTimeout(() => setSaveToast(false), 1800);
            }}
            style={{ backgroundColor: '#e66775', color: '#ffffff', border: 'none', fontWeight: 700, fontSize: '12px', padding: '7px 16px', borderRadius: '999px', cursor: 'pointer', flexShrink: 0 }}
          >
            LƯU BÀI
          </button>
        )}
      </footer>

      {saveToast && (
        <div style={{ position: 'fixed', top: '64px', left: '50%', transform: 'translateX(-50%)', zIndex: 50, backgroundColor: '#43a047', color: '#ffffff', padding: '8px 20px', borderRadius: '4px', fontSize: '13px', fontWeight: 700 }}>
          ✔ Phần thi đã được lưu!
        </div>
      )}

      {modalConfig && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', maxWidth: '420px', width: '100%', padding: '24px', textAlign: 'center', boxShadow: '0 20px 30px rgba(0,0,0,0.2)' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', color: '#e66775' }}>{modalConfig.title}</h3>
            <div style={{ fontSize: '28px', fontWeight: 800, color: '#e66775', marginBottom: '12px' }}>{modalConfig.fraction}</div>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{modalConfig.question}</p>
            {modalConfig.lockWarning && (
              <p style={{ margin: '0 0 16px 0', fontSize: '12px', fontStyle: 'italic', color: '#dc2626' }}>
                Lưu ý: sau khi chuyển sang kỹ năng tiếp theo, bạn sẽ không quay lại kỹ năng trước đó được nữa.
              </p>
            )}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <button
                type="button"
                onClick={modalConfig.onConfirm}
                style={{ backgroundColor: '#e66775', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '8px 24px', borderRadius: '999px', cursor: 'pointer' }}
              >
                Đồng ý
              </button>
              <button
                type="button"
                onClick={() => setModalConfig(null)}
                style={{ backgroundColor: '#22b8cf', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '8px 24px', borderRadius: '999px', cursor: 'pointer' }}
              >
                Ở lại
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
