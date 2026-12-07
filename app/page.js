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
  const [accounts, setAccounts] = useState(STUDENT_ACCOUNTS);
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

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem('fobi_b1_accounts_v2');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setAccounts(parsed);
      }
    } catch {
      // Bỏ qua nếu localStorage không khả dụng
    }
  }, []);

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

  if (!currentUser || screen === 'login') {
    return (
      <section className="min-h-screen w-full bg-gradient-to-br from-[#1d64a6] via-[#3a4f9f] to-[#5b3b8c] flex flex-col justify-between p-6 sm:p-10 text-white font-sans">
        <div className="w-full flex justify-end">
          <div className="bg-white/15 border border-white/25 rounded-lg px-3.5 py-2 flex items-center gap-2 text-xs">
            <span className="text-blue-100">Chế độ luyện tập Vercel:</span>
            <select
              value={examNumber}
              onChange={(e) => setExamNumber(e.target.value)}
              className="bg-slate-900/80 text-amber-300 font-bold px-2 py-1 rounded border border-white/20 outline-none cursor-pointer"
            >
              <option value="01">Đề luyện tập số 01 (TEST 1 Chuẩn)</option>
              <option value="02">Đề luyện tập số 02</option>
              <option value="03">Đề luyện tập số 03</option>
            </select>
          </div>
        </div>

        <div className="max-w-4xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 py-8">
          <div className="flex flex-col items-center text-center">
            <svg viewBox="0 0 120 80" className="w-24 h-16 mb-2">
              <polygon points="60,8 78,24 60,40 42,24" fill="#ffffff" />
              <polygon points="39,28 57,44 39,60 21,44" fill="#ffffff" opacity="0.9" />
              <polygon points="81,28 99,44 81,60 63,44" fill="#ffffff" opacity="0.9" />
            </svg>
            <div className="text-3xl font-light tracking-widest text-white">FOBI</div>
            <div className="text-xl font-light text-blue-100 mt-0.5">Language Testing System</div>
          </div>

          <form onSubmit={handleLogin} className="bg-[#2c3e75]/80 p-8 rounded-md border border-white/15 space-y-5 shadow-xl">
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Nhập tài khoản"
              required
              className="w-full bg-transparent border-b border-blue-200/60 focus:border-emerald-400 py-2.5 text-white placeholder-blue-200/75 text-sm outline-none"
            />
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Nhập mật khẩu"
              required
              className="w-full bg-transparent border-b border-blue-200/60 focus:border-emerald-400 py-2.5 text-white placeholder-blue-200/75 text-sm outline-none"
            />
            {loginError && (
              <div className="bg-rose-600/90 text-white text-xs px-3 py-2 rounded">{loginError}</div>
            )}
            <button
              type="submit"
              className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-semibold py-2.5 rounded-full text-sm cursor-pointer transition"
            >
              ĐĂNG NHẬP
            </button>
          </form>
        </div>

        <div className="max-w-5xl w-full mx-auto border-t border-white/25 pt-3 flex justify-between text-xs text-blue-100/80">
          <span>Copyright FOBI, All rights reserved</span>
          <span>© 2014 - 2026 • Luyện thi B1 NNKC</span>
        </div>
      </section>
    );
  }

  if (screen === 'pretest') {
    return (
      <section className="min-h-screen w-full bg-gradient-to-br from-[#1d64a6] via-[#3a4f9f] to-[#5b3b8c] p-6 sm:p-10 text-white font-sans flex items-center">
        <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start space-y-4">
            <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-white/50 bg-slate-800 flex items-center justify-center">
              <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover ${webcamStream ? 'block' : 'hidden'}`} />
              {!webcamStream && <span className="text-lg font-bold text-sky-200">{currentUser.sbd}</span>}
            </div>
            <button
              type="button"
              onClick={handleToggleCamera}
              className="bg-[#10b981] hover:bg-[#059669] text-white text-xs font-semibold px-4 py-1.5 rounded cursor-pointer"
            >
              {webcamStream ? 'TẮT CAMERA' : 'BẬT CAMERA'}
            </button>
            <div className="text-sm space-y-1">
              <div>Họ tên: <strong>{currentUser.fullName}</strong></div>
              <div>Tài khoản: <strong>{currentUser.username}</strong></div>
              <div>SBD: <strong>{currentUser.sbd}</strong></div>
            </div>
            {mediaNote && <div className="text-xs text-amber-200">{mediaNote}</div>}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setCurrentUser(null);
                  setScreen('login');
                }}
                className="border border-amber-400 text-amber-300 text-xs font-semibold px-5 py-2 rounded-full cursor-pointer"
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
                className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white text-xs font-semibold px-6 py-2 rounded-full cursor-pointer"
              >
                BẮT ĐẦU THI
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/10 border border-white/15 rounded-lg p-6 space-y-4 text-xs sm:text-sm">
            <h3 className="font-bold underline text-amber-300">1. CẤU TRÚC BÀI THI (TEST 1)</h3>
            <ul className="space-y-1 list-disc pl-5">
              <li><strong>Listening (25&apos;):</strong> 3 parts - 20 câu (mỗi Part nghe 1 lần)</li>
              <li><strong>Reading (45&apos;):</strong> 3 parts - 20 câu (đánh số 1 - 20)</li>
              <li><strong>Writing (30&apos;):</strong> Part 1 (5 câu) + Part 2 (Note/Email 35 - 45 từ)</li>
              <li><strong>Speaking (15&apos;):</strong> Part 1 (4 câu + 10s chờ) + Part 2 (60s tai nghe &amp; chuẩn bị + nói)</li>
            </ul>
            <h3 className="font-bold underline text-amber-300 pt-2">2. KIỂM TRA MICRO</h3>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMicTesting((m) => !m)}
                className="bg-[#f59e0b] hover:bg-[#d97706] text-white text-xs font-semibold px-4 py-1.5 rounded-full cursor-pointer"
              >
                {micTesting ? 'Dừng kiểm tra' : 'Thu âm thử'}
              </button>
              <span className="text-xs text-blue-100">
                {micTesting ? 'Đang kiểm tra mức tín hiệu micro...' : 'Nhấn nút để kiểm tra micro trước khi vào phòng thi.'}
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (screen === 'result' && resultData) {
    return (
      <section className="min-h-screen w-full bg-slate-100 p-6 sm:p-10 font-sans">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">Kết Quả Bài Thi — Đề số {examNumber}</h1>
              <p className="text-xs text-slate-500 mt-1">Thí sinh: <strong>{currentUser.fullName}</strong> ({currentUser.sbd})</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setAudioPlayedParts({});
                setResultData(null);
                setScreen('login');
              }}
              className="bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
            >
              Làm lại từ đầu
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-5 border-t-4 border-blue-500">
              <div className="text-xs font-bold text-slate-500">LISTENING</div>
              <div className="text-3xl font-extrabold text-blue-700 mt-2">{resultData.listeningScore}/10</div>
              <div className="text-xs text-slate-600 mt-1">Đúng {resultData.lCorrect}/{resultData.lTotal} câu</div>
            </div>
            <div className="bg-white rounded-xl p-5 border-t-4 border-indigo-500">
              <div className="text-xs font-bold text-slate-500">READING</div>
              <div className="text-3xl font-extrabold text-indigo-700 mt-2">{resultData.readingScore}/10</div>
              <div className="text-xs text-slate-600 mt-1">Đúng {resultData.rCorrect}/{resultData.rTotal} câu</div>
            </div>
            <div className="bg-white rounded-xl p-5 border-t-4 border-amber-500">
              <div className="text-xs font-bold text-slate-500">WRITING</div>
              <div className="text-3xl font-extrabold text-amber-700 mt-2">{resultData.writingScore}/10</div>
              <div className="text-xs text-slate-600 mt-1">Part 1: {resultData.w1Correct}/5 • Part 2: {resultData.words} từ</div>
            </div>
            <div className="bg-white rounded-xl p-5 border-t-4 border-emerald-500">
              <div className="text-xs font-bold text-slate-500">SPEAKING</div>
              <div className="text-3xl font-extrabold text-emerald-700 mt-2">{resultData.speakingScore}/10</div>
              <div className="text-xs text-slate-600 mt-1">Đã hoàn thành phần nói</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const skillStats = getSkillStats(currentSkill);
  const w1Stats = getPartStats('writing', 1);

  return (
    <section className="h-screen w-full flex flex-col bg-white overflow-hidden font-sans select-none">
      <header className="h-11 bg-[#e5e7eb] border-b border-slate-300 px-3 sm:px-5 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-bold text-slate-800">{currentUser.fullName}</span>
          <span className="text-[11px] bg-slate-200 text-slate-700 font-semibold px-2 py-0.5 rounded border border-slate-300">
            Đề {examNumber} (TEST 1)
          </span>
        </div>

        <div
          style={{ clipPath: 'polygon(0 0, 100% 0, 96% 100%, 4% 100%)' }}
          className="bg-gradient-to-b from-[#4fa3e3] to-[#2d87cc] text-white px-8 sm:px-14 h-9 flex items-center justify-center"
        >
          <span className="text-base sm:text-lg font-extrabold tracking-wider font-mono">
            {formatMMSS(skillRemainingSec[currentSkill])}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {currentSkill === 'speaking' ? (
            <button
              type="button"
              onClick={computeAndOpenResult}
              className="bg-[#e66775] hover:bg-[#d65261] text-white font-semibold text-xs px-4 py-1.5 rounded-full cursor-pointer"
            >
              KẾT THÚC BÀI THI
            </button>
          ) : currentSkill === 'writing' && currentPart === 2 ? null : currentSkill === 'writing' && currentPart === 1 ? (
            <span className="text-xs sm:text-sm font-bold text-slate-700">
              ĐÃ ĐIỀN: <strong>{w1Stats.answered}/{w1Stats.total}</strong> CÂU
            </span>
          ) : (
            <span className="text-xs sm:text-sm font-bold text-slate-700">
              ĐÃ CHỌN: <strong>{skillStats.answered}/{skillStats.total}</strong> CÂU
            </span>
          )}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto bg-[#f8fafc] p-4 sm:p-6">
        {currentSkill === 'listening' && (() => {
          const partData = EXAM_DATA.listening.parts[currentPart];
          const playedOnce = Boolean(audioPlayedParts[currentPart]);
          return (
            <div className="max-w-5xl mx-auto bg-white border border-slate-200 rounded p-4 sm:p-6">
              <div className="text-xs font-extrabold text-blue-800 uppercase mb-1">{partData.title}</div>
              <p className="text-xs sm:text-sm font-bold text-slate-800 mb-3">{partData.instruction}</p>

              <div className="bg-[#231f20] text-white h-10 px-3 flex items-center justify-between rounded-xs mb-6 text-xs">
                <button
                  type="button"
                  disabled={playedOnce}
                  onClick={() => setAudioPlayedParts((p) => ({ ...p, [currentPart]: true }))}
                  className="bg-sky-500 disabled:bg-slate-600 disabled:opacity-60 text-white font-bold px-3 py-1 rounded cursor-pointer disabled:cursor-not-allowed"
                >
                  {playedOnce ? 'Đã phát (1 lần)' : '▶ Phát Audio'}
                </button>
                <span className="text-amber-300">Audio chỉ phát 1 lần cho mỗi Part</span>
              </div>

              {partData.questions.map((q) => {
                const selected = answers[q.id] || '';
                if (q.options) {
                  return (
                    <div key={q.id} className="mb-6 pb-5 border-b border-slate-200 last:border-none">
                      <div className="font-bold text-slate-900 text-sm mb-3">{q.number}. {q.text}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {q.options.map((opt) => {
                          const active = selected === opt;
                          return (
                            <div
                              key={opt}
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                              className={`border-2 rounded p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition ${
                                active ? 'border-orange-500 bg-orange-50/40' : 'border-slate-300 bg-white hover:border-slate-400'
                              }`}
                            >
                              <div className="w-full h-20 bg-slate-100 border border-slate-200 rounded flex items-center justify-center text-slate-600 font-bold text-sm">
                                Tranh {opt}
                              </div>
                              <label
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center gap-2 text-sm font-bold text-slate-800 cursor-pointer"
                              >
                                <span>{opt}</span>
                                <input
                                  type="radio"
                                  name={q.id}
                                  value={opt}
                                  checked={active}
                                  onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                                  className="w-4 h-4 accent-[#ea580c] cursor-pointer"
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
                  <div key={q.id} className="mb-5 pb-4 border-b border-slate-200 last:border-none">
                    <div className="font-bold text-slate-900 text-sm mb-2">{q.number}. {q.text}</div>
                    <div className="space-y-1.5 pl-3">
                      {q.textOptions.map((opt) => (
                        <label key={opt.key} className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.key}
                            checked={selected === opt.key}
                            onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                            className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                          />
                          <span className="font-bold">{opt.key}.</span>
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
            <div className="max-w-5xl mx-auto bg-white border border-slate-200 rounded p-4 sm:p-6">
              <h2 className="text-base font-bold text-blue-800 mb-1">{partData.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">{partData.instruction}</p>

              {partData.passage && (
                <div className="bg-slate-50 border border-slate-300 rounded p-4 text-sm text-slate-800 leading-relaxed mb-6 space-y-2">
                  {partData.passageTitle && (
                    <div className="text-center font-extrabold text-base text-slate-950">{partData.passageTitle}</div>
                  )}
                  <div className="whitespace-pre-line">{partData.passage}</div>
                </div>
              )}

              {partData.questions.map((q) => {
                const selected = answers[q.id] || '';
                return (
                  <div key={q.id} className="mb-5 pb-4 border-b border-slate-200 last:border-none">
                    {q.noticeBox && (
                      <div className="max-w-md bg-amber-50/70 border-2 border-slate-700 p-3 mb-2.5 font-mono text-xs whitespace-pre-line text-slate-900">
                        {q.noticeBox}
                      </div>
                    )}
                    <div className="font-bold text-slate-900 text-sm mb-2">
                      {q.number}. {q.text}
                    </div>
                    <div className="space-y-1.5 pl-3">
                      {q.textOptions.map((opt) => (
                        <label key={opt.key} className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.key}
                            checked={selected === opt.key}
                            onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                            className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                          />
                          <span className="font-bold">{opt.key}.</span>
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
          <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded p-4 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-blue-800">{EXAM_DATA.writing.parts[1].title}</h2>
            <p className="text-xs sm:text-sm text-slate-600">{EXAM_DATA.writing.parts[1].instruction}</p>
            {EXAM_DATA.writing.parts[1].items.map((item) => (
              <div key={item.id} className="p-4 bg-slate-50 border border-slate-200 rounded space-y-2">
                <div className="text-sm font-semibold text-slate-900">{item.first}</div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-800">
                  <span>→ {item.prefix}</span>
                  <input
                    type="text"
                    value={answers[item.id] || ''}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))}
                    className="border-b-2 border-slate-400 focus:border-orange-600 bg-white px-2.5 py-1 text-sm outline-none flex-1 min-w-[200px] max-w-md select-text"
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
            <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold text-blue-800">{EXAM_DATA.writing.parts[2].title}</h2>
                <span
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-full border ${
                    valid ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-amber-100 text-amber-800 border-amber-300'
                  }`}
                >
                  Số từ: {wc} từ (35 - 45 words)
                </span>
              </div>
              <div className="bg-blue-50/70 border-l-4 border-blue-600 p-4 rounded-r text-sm text-slate-800 space-y-1.5">
                <div className="font-bold text-blue-950">{EXAM_DATA.writing.parts[2].promptTitle}</div>
                <ul className="list-disc pl-5 space-y-1">
                  {EXAM_DATA.writing.parts[2].promptBullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
              <textarea
                rows={8}
                value={text}
                onChange={(e) => setAnswers((prev) => ({ ...prev, W2_NOTE: e.target.value }))}
                className="w-full border border-slate-300 focus:border-blue-600 rounded p-3.5 text-sm text-slate-900 outline-none select-text"
              />
            </div>
          );
        })()}

        {currentSkill === 'speaking' && (
          <div className="max-w-4xl mx-auto h-full flex flex-col justify-center">
            {speakingPhase === 'notice' && (
              <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-slate-200 pb-6 md:pb-0 md:pr-6">
                  <div className="text-5xl mb-3">🎧</div>
                  <div className="font-extrabold text-sm text-slate-800 uppercase">BẠN ĐEO TAI NGHE ĐỂ LÀM BÀI THI NÓI</div>
                  <div className="text-4xl font-extrabold text-red-600 mt-4">{speakingSec}s</div>
                  <button
                    type="button"
                    onClick={advanceSpeaking}
                    className="mt-4 text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold px-3.5 py-1.5 rounded cursor-pointer"
                  >
                    Bỏ qua chờ »
                  </button>
                </div>
                <div className="md:col-span-7 space-y-2.5 text-xs sm:text-sm text-slate-800">
                  <h2 className="text-2xl font-normal text-center text-slate-800 mb-3">LƯU Ý</h2>
                  <p>- BẠN ĐANG TRONG KỸ NĂNG NÓI.</p>
                  <p>- PHẦN THI NÓI BAO GỒM <strong>2 PARTS</strong>:</p>
                  <p className="pl-3">• <strong>Part 1 (2 phút):</strong> Trả lời 4 câu hỏi ngắn (chờ 10s rồi thu âm).</p>
                  <p className="pl-3">• <strong>Part 2 (5 phút):</strong> 1 phút chuẩn bị + 4 phút trình bày chủ đề.</p>
                </div>
              </div>
            )}

            {speakingPhase === 'p1_live' && (
              <div className="bg-white border border-slate-200 rounded overflow-hidden">
                <div className="bg-[#9e0b3a] text-white px-4 py-2 flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span>{p1WaitSec > 0 ? `CHỜ ${p1WaitSec}s TRƯỚC KHI BẮT ĐẦU PART 1` : 'ĐANG THU ÂM PART 1'}</span>
                  <span>Còn lại: {speakingSec}s</span>
                </div>
                <div className="p-6 space-y-2.5 text-sm text-slate-800">
                  {EXAM_DATA.speaking.part1Questions.map((q, idx) => (
                    <div key={idx} className="font-medium">{q}</div>
                  ))}
                  <div className="pt-3 flex gap-3">
                    <button
                      type="button"
                      onClick={advanceSpeaking}
                      className="bg-[#e66775] text-white text-xs font-bold px-4 py-1.5 rounded cursor-pointer"
                    >
                      DỪNG THU / SANG PART 2
                    </button>
                  </div>
                </div>
              </div>
            )}

            {speakingPhase === 'p2_prep' && (
              <div className="bg-white border border-slate-200 rounded overflow-hidden">
                <div className="bg-slate-700 text-white px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span>CHUẨN BỊ PART 2 (1 PHÚT)</span>
                  <span>Còn lại: {speakingSec}s</span>
                </div>
                <div className="p-6 space-y-3 text-sm text-slate-800">
                  <div className="font-bold text-base">Topic: {EXAM_DATA.speaking.part2Topic}</div>
                  <ul className="list-disc pl-5 space-y-1">
                    {EXAM_DATA.speaking.part2Prompts.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={advanceSpeaking}
                    className="bg-[#22b8cf] text-white text-xs font-bold px-4 py-1.5 rounded cursor-pointer"
                  >
                    Bắt đầu nói ngay »
                  </button>
                </div>
              </div>
            )}

            {speakingPhase === 'p2_record' && (
              <div className="bg-white border border-slate-200 rounded overflow-hidden">
                <div className="bg-[#9e0b3a] text-white px-4 py-2 flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span>ĐANG THU ÂM PART 2</span>
                  <span>Còn lại: {speakingSec}s</span>
                </div>
                <div className="p-6 space-y-3 text-sm text-slate-800">
                  <div className="font-bold text-base">Topic: {EXAM_DATA.speaking.part2Topic}</div>
                  <ul className="list-disc pl-5 space-y-1">
                    {EXAM_DATA.speaking.part2Prompts.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={advanceSpeaking}
                    className="bg-[#e66775] text-white text-xs font-bold px-4 py-1.5 rounded cursor-pointer"
                  >
                    DỪNG THU &amp; HOÀN TẤT
                  </button>
                </div>
              </div>
            )}

            {speakingPhase === 'completed' && (
              <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900">BẠN ĐÃ HOÀN THÀNH PHẦN THI NÓI</h2>
                <button
                  type="button"
                  onClick={computeAndOpenResult}
                  className="bg-[#e66775] hover:bg-[#d65261] text-white font-semibold text-xs px-5 py-2 rounded-full cursor-pointer"
                >
                  KẾT THÚC BÀI THI &amp; XEM ĐIỂM
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="h-[54px] bg-[#e5e7eb] border-t border-slate-300 px-2 sm:px-4 flex items-center justify-between gap-2 overflow-x-auto flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 flex-nowrap">
          {SKILL_ORDER.map((sk) => {
            const partsCount = SKILL_PARTS[sk];
            const isLocked = Boolean(lockedSkills[sk]);
            const isCurSkill = currentSkill === sk;
            return (
              <div key={sk} className="inline-flex items-stretch border border-slate-500 bg-white h-9 rounded-xs overflow-hidden flex-shrink-0">
                <div
                  className={`min-w-[68px] px-2 flex flex-col items-center justify-center text-[11px] leading-tight text-white ${
                    isLocked ? 'bg-slate-400 opacity-75' : isCurSkill ? 'bg-[#2f3363]' : 'bg-[#7c7f99]'
                  }`}
                >
                  <span className="font-bold capitalize">{sk}</span>
                </div>
                {Array.from({ length: partsCount }, (_, idx) => idx + 1).map((p) => {
                  const active = isCurSkill && currentPart === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      disabled={isLocked}
                      onClick={() => goToSkillPart(sk, p)}
                      className={`px-2.5 text-xs border-l border-slate-400 cursor-pointer disabled:cursor-not-allowed ${
                        active ? 'bg-[#e65100] text-white font-bold' : 'bg-gray-50 text-gray-700 hover:bg-gray-200'
                      }`}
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
              className="w-8 h-8 rounded-full bg-[#22b8cf] border-2 border-[#1d4ed8] text-white inline-flex items-center justify-center cursor-pointer flex-shrink-0"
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
            className="bg-[#e66775] hover:bg-[#d65261] text-white font-semibold text-xs px-4 py-1.5 rounded-full cursor-pointer flex-shrink-0"
          >
            LƯU BÀI
          </button>
        )}
      </footer>

      {saveToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#43a047] text-white px-5 py-2 rounded shadow text-xs sm:text-sm font-semibold">
          ✔ Phần thi đã được lưu!
        </div>
      )}

      {modalConfig && (
        <div className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 text-center space-y-4">
            <h3 className="text-base font-bold text-[#e66775]">{modalConfig.title}</h3>
            <div className="text-3xl font-extrabold text-[#e66775]">{modalConfig.fraction}</div>
            <p className="text-sm font-bold text-slate-900">{modalConfig.question}</p>
            {modalConfig.lockWarning && (
              <p className="text-xs italic text-red-600">
                Lưu ý: sau khi chuyển sang kỹ năng tiếp theo, bạn sẽ không quay lại kỹ năng trước đó được nữa.
              </p>
            )}
            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={modalConfig.onConfirm}
                className="bg-[#e66775] text-white text-xs font-bold px-6 py-2 rounded-full cursor-pointer"
              >
                Đồng ý
              </button>
              <button
                type="button"
                onClick={() => setModalConfig(null)}
                className="bg-[#22b8cf] text-white text-xs font-bold px-6 py-2 rounded-full cursor-pointer"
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
