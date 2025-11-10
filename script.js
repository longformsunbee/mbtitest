// MBTI 질문 데이터 (20문항)
const questions = [
    // E/I 질문 (1-5)
    { text: "모르는 사람들과 어울리는 것이 즐겁다", type: "EI", direction: "E" },
    { text: "혼자 있는 시간이 필요하고 소중하다", type: "EI", direction: "I" },
    { text: "새로운 사람들을 만나는 것이 에너지를 준다", type: "EI", direction: "E" },
    { text: "파티나 모임보다 소수의 친한 친구와 시간 보내는 것을 선호한다", type: "EI", direction: "I" },
    { text: "생각을 말로 표현하며 정리하는 편이다", type: "EI", direction: "E" },
    
    // S/N 질문 (6-10)
    { text: "현실적이고 실용적인 것을 중요하게 생각한다", type: "SN", direction: "S" },
    { text: "상상력이 풍부하고 미래 가능성에 대해 생각하는 것을 좋아한다", type: "SN", direction: "N" },
    { text: "구체적인 사실과 세부사항에 집중하는 편이다", type: "SN", direction: "S" },
    { text: "추상적이고 이론적인 개념에 관심이 많다", type: "SN", direction: "N" },
    { text: "경험과 전통을 중시하는 편이다", type: "SN", direction: "S" },
    
    // T/F 질문 (11-15)
    { text: "의사결정을 할 때 논리와 객관성을 우선시한다", type: "TF", direction: "T" },
    { text: "다른 사람의 감정을 배려하여 결정하는 편이다", type: "TF", direction: "F" },
    { text: "비판적 분석을 통해 문제를 해결하는 것을 선호한다", type: "TF", direction: "T" },
    { text: "조화와 관계 유지가 중요하다고 생각한다", type: "TF", direction: "F" },
    { text: "진실을 말하는 것이 상대방의 기분을 배려하는 것보다 중요하다", type: "TF", direction: "T" },
    
    // J/P 질문 (16-20)
    { text: "계획을 세우고 그대로 실행하는 것을 선호한다", type: "JP", direction: "J" },
    { text: "상황에 따라 유연하게 대처하는 것을 좋아한다", type: "JP", direction: "P" },
    { text: "일을 미리미리 끝내는 편이다", type: "JP", direction: "J" },
    { text: "마감 직전에 집중력이 최고조에 달한다", type: "JP", direction: "P" },
    { text: "정리정돈이 잘 되어 있고 체계적인 환경을 선호한다", type: "JP", direction: "J" }
];

// MBTI 유형별 데이터
const mbtiData = {
    "ISTJ": {
        title: "세상의 소금형",
        description: "ISTJ는 신중하고 책임감이 강한 성격입니다. 전통과 질서를 중시하며, 현실적이고 체계적인 방식으로 일을 처리합니다. 성실하고 믿음직스러우며, 주어진 일을 끝까지 완수하는 능력이 뛰어납니다. 논리적이고 분석적인 사고를 바탕으로 합리적인 결정을 내립니다.",
        famous: ["조지 워싱턴", "엘리자베스 2세", "워렌 버핏", "안젤라 메르켈"],
        male: ["매우 책임감이 강하고 신뢰할 수 있음", "감정 표현이 서툴 수 있음", "전통적인 가치관을 중시", "체계적이고 계획적"],
        female: ["실용적이고 현실적인 사고", "가정을 잘 돌보는 성향", "감정보다 논리를 우선시", "안정적이고 믿음직스러움"]
    },
    "ISFJ": {
        title: "임금 뒤편의 권력형",
        description: "ISFJ는 따뜻하고 헌신적인 성격입니다. 다른 사람을 돕는 것에서 기쁨을 느끼며, 조용하지만 친절하고 성실합니다. 책임감이 강하고 세심하며, 타인의 필요를 잘 파악합니다. 전통을 존중하고 안정적인 환경을 선호합니다.",
        famous: ["마더 테레사", "비욘세", "케이트 미들턴", "로사 파크스"],
        male: ["배려심이 깊고 온화함", "헌신적이고 보호본능이 강함", "변화보다 안정을 선호", "감정 표현이 조심스러움"],
        female: ["타인을 돌보는 것에 보람을 느낌", "세심하고 관찰력이 뛰어남", "조화로운 관계를 중시", "실용적이면서도 따뜻함"]
    },
    "INFJ": {
        title: "예언자형",
        description: "INFJ는 통찰력이 뛰어나고 이상주의적인 성격입니다. 깊은 내면세계를 가지고 있으며, 의미와 목적을 추구합니다. 타인의 감정을 잘 이해하고 공감 능력이 뛰어납니다. 창의적이고 독립적이며, 자신의 신념을 위해 헌신합니다.",
        famous: ["마틴 루터 킹", "넬슨 만델라", "니콜 키드먼", "레이디 가가"],
        male: ["깊은 사고와 통찰력", "이상주의적이고 원칙적", "감정이 풍부하지만 표현은 절제", "독립적이고 신비로운 매력"],
        female: ["공감 능력이 매우 뛰어남", "이상적인 관계를 추구", "직관적이고 예민함", "타인을 돕고자 하는 강한 의지"]
    },
    "INTJ": {
        title: "과학자형",
        description: "INTJ는 독립적이고 전략적인 사고를 가진 성격입니다. 논리적이고 분석적이며, 복잡한 문제를 해결하는 능력이 뛰어납니다. 높은 기준을 가지고 있으며, 효율성과 개선을 추구합니다. 자신감 있고 결단력이 있습니다.",
        famous: ["일론 머스크", "마크 저커버그", "아이작 뉴턴", "미셸 오바마"],
        male: ["전략적 사고와 계획성", "독립적이고 자기주도적", "감정 표현이 적음", "높은 목표 지향성"],
        female: ["지적이고 분석적", "독립성이 강함", "전통적 성 역할에 구애받지 않음", "효율성과 능력을 중시"]
    },
    "ISTP": {
        title: "백과사전형",
        description: "ISTP는 실용적이고 논리적인 문제 해결사입니다. 손재주가 뛰어나며, 기계나 도구를 다루는 것을 좋아합니다. 독립적이고 모험을 즐기며, 현재 순간을 즐깁니다. 유연하고 적응력이 뛰어나며, 효율적인 방법을 찾아냅니다.",
        famous: ["클린트 이스트우드", "톰 크루즈", "브루스 리", "스티브 잡스"],
        male: ["실용적이고 문제해결 능력 뛰어남", "모험심이 강하고 대담함", "감정 표현보다 행동으로 보여줌", "자유로움을 중시"],
        female: ["독립적이고 자유분방함", "논리적이고 실용적", "전통적 여성상과 다를 수 있음", "취미나 기술에 열정적"]
    },
    "ISFP": {
        title: "성인군자형",
        description: "ISFP는 온화하고 친절하며 예술적 감각이 뛰어난 성격입니다. 현재를 즐기며 조화로운 환경을 선호합니다. 자유로운 영혼을 가지고 있으며, 타인의 감정에 민감합니다. 겸손하고 적응력이 뛰어나며, 자신만의 가치관을 중시합니다.",
        famous: ["마이클 잭슨", "밥 딜런", "브리트니 스피어스", "프린스"],
        male: ["온화하고 평화로움을 추구", "예술적 감각과 감수성", "경쟁보다 조화를 선호", "관계에서 배려심이 깊음"],
        female: ["따뜻하고 부드러운 성격", "심미적 감각이 뛰어남", "타인에게 공감을 잘함", "자유롭고 자연스러운 삶을 추구"]
    },
    "INFP": {
        title: "잔다르크형",
        description: "INFP는 이상주의적이고 창의적인 성격입니다. 깊은 가치관을 가지고 있으며, 진정성과 의미를 추구합니다. 상상력이 풍부하고 공감 능력이 뛰어나며, 타인을 이해하고 돕고자 합니다. 독립적이고 개방적인 사고를 가지고 있습니다.",
        famous: ["윌리엄 셰익스피어", "존 레논", "J.R.R. 톨킨", "조니 뎁"],
        male: ["이상주의적이고 낭만적", "감수성이 풍부함", "깊은 감정과 가치관", "창의적이고 예술적"],
        female: ["따뜻하고 이해심이 깊음", "이상적인 사랑을 꿈꿈", "타인의 감정에 민감", "창의적이고 상상력이 풍부"]
    },
    "INTP": {
        title: "아이디어 뱅크형",
        description: "INTP는 논리적이고 분석적인 사고의 소유자입니다. 지적 호기심이 강하며, 이론과 아이디어를 탐구하는 것을 즐깁니다. 독립적이고 객관적이며, 복잡한 문제를 해결하는 능력이 뛰어납니다. 창의적이고 혁신적인 해결책을 제시합니다.",
        famous: ["알버트 아인슈타인", "빌 게이츠", "찰스 다윈", "아브라함 링컨"],
        male: ["논리적이고 분석적 사고", "지적 대화를 즐김", "감정 표현이 서툴 수 있음", "독립성과 자유를 중시"],
        female: ["분석적이고 객관적", "지적 호기심이 강함", "독립적이고 비관습적", "논리적 토론을 좋아함"]
    },
    "ESTP": {
        title: "수완좋은 활동가형",
        description: "ESTP는 활동적이고 현실적인 성격입니다. 모험을 즐기며, 즉각적인 행동을 선호합니다. 사교적이고 에너지가 넘치며, 실용적인 문제해결 능력이 뛰어납니다. 융통성 있고 적응력이 뛰어나며, 현재를 즐깁니다.",
        famous: ["어니스트 헤밍웨이", "마돈나", "도날드 트럼프", "브루스 윌리스"],
        male: ["활동적이고 외향적", "모험과 도전을 즐김", "실용적이고 현실적", "즉흥적이고 융통성 있음"],
        female: ["사교적이고 활발함", "대담하고 자신감 넘침", "즉흥적이고 재미를 추구", "경쟁심이 강할 수 있음"]
    },
    "ESFP": {
        title: "사교적인 유형",
        description: "ESFP는 사교적이고 활기찬 성격입니다. 사람들과 어울리는 것을 즐기며, 긍정적이고 낙천적입니다. 현재를 즐기고 즉흥적이며, 주변을 즐겁게 만드는 능력이 있습니다. 실용적이고 현실적이며, 감각적인 경험을 중시합니다.",
        famous: ["엘튼 존", "마릴린 먼로", "제이미 올리버", "윌 스미스"],
        male: ["사교적이고 인기가 많음", "즐거움과 재미를 추구", "자발적이고 활동적", "감정 표현이 자유로움"],
        female: ["활발하고 친근함", "사람들과 어울리기를 좋아함", "패션과 스타일에 관심", "긍정적이고 낙천적"]
    },
    "ENFP": {
        title: "스파크형",
        description: "ENFP는 열정적이고 창의적인 성격입니다. 상상력이 풍부하고 새로운 가능성을 탐구하는 것을 즐깁니다. 사교적이고 따뜻하며, 타인에게 영감을 줍니다. 자유로운 영혼을 가지고 있으며, 의미있는 관계를 추구합니다.",
        famous: ["로빈 윌리엄스", "월트 디즈니", "엘렌 드제너러스", "산드라 블록"],
        male: ["열정적이고 카리스마 있음", "창의적이고 아이디어가 풍부", "사교적이고 친근함", "자유로움을 중시"],
        female: ["따뜻하고 친근함", "열정적이고 활발함", "창의적이고 상상력이 풍부", "진정한 관계를 추구"]
    },
    "ENTP": {
        title: "발명가형",
        description: "ENTP는 독창적이고 창의적인 사고를 가진 성격입니다. 도전을 즐기며, 새로운 아이디어와 가능성을 탐구합니다. 논쟁을 즐기고, 지적 자극을 추구합니다. 재치있고 적응력이 뛰어나며, 변화를 두려워하지 않습니다.",
        famous: ["레오나르도 다빈치", "토마스 에디슨", "세라 실버만", "리처드 파인만"],
        male: ["논쟁과 토론을 즐김", "창의적이고 혁신적", "자신감 있고 카리스마 있음", "자유롭고 독립적"],
        female: ["지적이고 재치있음", "독립적이고 비관습적", "도전적이고 대담함", "논리적이고 분석적"]
    },
    "ESTJ": {
        title: "사업가형",
        description: "ESTJ는 실용적이고 체계적인 성격입니다. 효율성과 질서를 중시하며, 리더십이 뛰어납니다. 책임감이 강하고 결단력이 있으며, 전통과 규칙을 존중합니다. 논리적이고 객관적으로 일을 처리하며, 목표 달성 능력이 뛰어납니다.",
        famous: ["헨리 포드", "미셸 오바마", "프랭크 시나트라", "존 록펠러"],
        male: ["리더십이 강하고 결단력 있음", "체계적이고 조직적", "책임감이 강함", "전통적 가치관을 중시"],
        female: ["효율적이고 실용적", "리더십이 뛰어남", "독립적이고 자신감 있음", "조직을 잘 관리함"]
    },
    "ESFJ": {
        title: "친선도모형",
        description: "ESFJ는 사교적이고 책임감이 강한 성격입니다. 타인을 돕는 것을 좋아하며, 조화로운 환경을 만들기 위해 노력합니다. 따뜻하고 친절하며, 협력을 중시합니다. 전통을 존중하고, 실용적이며 체계적입니다.",
        famous: ["테일러 스위프트", "빌 클린턴", "제니퍼 가너", "휘트니 휴스턴"],
        male: ["사교적이고 친근함", "타인을 돌보는 성향", "책임감이 강함", "관계를 중시함"],
        female: ["따뜻하고 배려심 깊음", "사교적이고 인기가 많음", "타인의 필요에 민감", "조화로운 환경을 추구"]
    },
    "ENFJ": {
        title: "언변능숙형",
        description: "ENFJ는 카리스마 있고 영감을 주는 리더입니다. 타인의 잠재력을 발견하고 이끌어내는 능력이 뛰어나며, 공감 능력이 뛰어납니다. 이상주의적이고 헌신적이며, 조화로운 관계를 추구합니다. 창의적이고 열정적입니다.",
        famous: ["오프라 윈프리", "버락 오바마", "벤 애플렉", "말랄라 유사프자이"],
        male: ["카리스마 있고 영향력 있음", "타인에게 영감을 줌", "감정 표현이 자유로움", "이상주의적이고 헌신적"],
        female: ["따뜻하고 카리스마 있음", "타인을 이끄는 능력", "공감 능력이 뛰어남", "이상적인 관계를 추구"]
    },
    "ENTJ": {
        title: "지도자형",
        description: "ENTJ는 타고난 리더이자 전략가입니다. 목표 지향적이고 결단력이 있으며, 효율성을 추구합니다. 논리적이고 객관적이며, 장기적인 비전을 가지고 있습니다. 자신감 있고 카리스마가 있으며, 도전을 즐깁니다.",
        famous: ["스티브 잡스", "마거릿 대처", "나폴레옹", "고든 램지"],
        male: ["강한 리더십과 결단력", "목표 지향적이고 야심찬", "논리적이고 전략적", "자신감 있고 카리스마 있음"],
        female: ["리더십이 강하고 독립적", "야심차고 목표 지향적", "효율성과 능력을 중시", "자신감 있고 결단력 있음"]
    }
};

// MBTI 궁합 데이터
const compatibilityData = {
    "ISTJ": { best: ["ESTP", "ESFP"], good: ["ISFJ", "ESTJ"] },
    "ISFJ": { best: ["ESFP", "ESTP"], good: ["ISTJ", "ESFJ"] },
    "INFJ": { best: ["ENFP", "ENTP"], good: ["INFP", "INTJ"] },
    "INTJ": { best: ["ENFP", "ENTP"], good: ["INFJ", "ENTJ"] },
    "ISTP": { best: ["ESFJ", "ESTJ"], good: ["ISFP", "ESTP"] },
    "ISFP": { best: ["ESFJ", "ESTJ"], good: ["ISTP", "ESFP"] },
    "INFP": { best: ["ENFJ", "ENTJ"], good: ["INFJ", "ENFP"] },
    "INTP": { best: ["ENTJ", "ESTJ"], good: ["INTJ", "ENTP"] },
    "ESTP": { best: ["ISTJ", "ISFJ"], good: ["ISTP", "ESFP"] },
    "ESFP": { best: ["ISTJ", "ISFJ"], good: ["ISFP", "ESTP"] },
    "ENFP": { best: ["INTJ", "INFJ"], good: ["INFP", "ENFJ"] },
    "ENTP": { best: ["INFJ", "INTJ"], good: ["INTP", "ENTJ"] },
    "ESTJ": { best: ["ISTP", "ISFP"], good: ["ISTJ", "ENTJ"] },
    "ESFJ": { best: ["ISFP", "ISTP"], good: ["ISFJ", "ESFP"] },
    "ENFJ": { best: ["INFP", "ISFP"], good: ["ENFP", "INFJ"] },
    "ENTJ": { best: ["INTP", "INFP"], good: ["INTJ", "ESTJ"] }
};

// 전역 변수
let currentQuestion = 0;
let answers = [];
let mbtiScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

// DOM 요소
const heroSection = document.getElementById('hero-section');
const questionSection = document.getElementById('question-section');
const resultReadySection = document.getElementById('result-ready-section');
const resultSection = document.getElementById('result-section');

const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const currentQuestionNum = document.getElementById('current-question');
const progressBar = document.getElementById('progress');
const answerButtons = document.querySelectorAll('.answer-btn');
const showResultBtn = document.getElementById('show-result-btn');
const restartBtn = document.getElementById('restart-btn');

const giftBox = document.getElementById('gift-box');
const confettiContainer = document.getElementById('confetti-container');

// 선물상자 클릭 이벤트
giftBox.addEventListener('click', () => {
    if (!giftBox.classList.contains('opened')) {
        giftBox.classList.add('opening');
        
        setTimeout(() => {
            giftBox.classList.remove('opening');
            giftBox.classList.add('opened');
            createConfetti();
        }, 500);
    }
});

// 폭죽 효과 생성
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffa07a', '#98d8c8', '#f7b731', '#5f27cd', '#00d2d3', '#ff9ff3', '#feca57'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        const tx = (Math.random() - 0.5) * 300;
        const ty = -150 - Math.random() * 100;
        const rotate = Math.random() * 720;
        
        confetti.style.background = color;
        confetti.style.setProperty('--tx', tx + 'px');
        confetti.style.setProperty('--ty', ty + 'px');
        confetti.style.setProperty('--rotate', rotate + 'deg');
        confetti.style.animationDelay = Math.random() * 0.2 + 's';
        
        // 랜덤 모양
        const shapes = ['circle', 'square', 'triangle'];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        
        if (shape === 'circle') {
            confetti.style.borderRadius = '50%';
        } else if (shape === 'triangle') {
            confetti.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
        }
        
        confettiContainer.appendChild(confetti);
        
        // 애니메이션 후 제거
        setTimeout(() => {
            confetti.remove();
        }, 1500);
    }
}

const resultMbti = document.getElementById('result-mbti');
const resultTitle = document.getElementById('result-title');
const resultDescription = document.getElementById('result-description');
const famousList = document.getElementById('famous-list');

const maleTraitsBtn = document.getElementById('male-traits-btn');
const femaleTraitsBtn = document.getElementById('female-traits-btn');
const genderTraits = document.getElementById('gender-traits');

const maleMbtiSelect = document.getElementById('male-mbti');
const femaleMbtiSelect = document.getElementById('female-mbti');
const checkCompatibilityBtn = document.getElementById('check-compatibility-btn');
const compatibilityResult = document.getElementById('compatibility-result');

// 섹션 전환 함수
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    section.classList.add('active');
}

// 테스트 시작
startBtn.addEventListener('click', () => {
    showSection(questionSection);
    loadQuestion();
});

// 질문 로드
function loadQuestion() {
    if (currentQuestion < questions.length) {
        questionText.textContent = questions[currentQuestion].text;
        currentQuestionNum.textContent = currentQuestion + 1;
        progressBar.style.width = ((currentQuestion + 1) / questions.length * 100) + '%';
    }
}

// 답변 처리
answerButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const value = parseInt(e.target.dataset.value);
        const question = questions[currentQuestion];
        
        // 점수 저장
        answers.push({ question: currentQuestion, value: value });
        
        // MBTI 점수 계산
        if (question.direction === 'E' || question.direction === 'I') {
            if (question.direction === 'E') {
                mbtiScores.E += value;
            } else {
                mbtiScores.I += value;
            }
        } else if (question.direction === 'S' || question.direction === 'N') {
            if (question.direction === 'S') {
                mbtiScores.S += value;
            } else {
                mbtiScores.N += value;
            }
        } else if (question.direction === 'T' || question.direction === 'F') {
            if (question.direction === 'T') {
                mbtiScores.T += value;
            } else {
                mbtiScores.F += value;
            }
        } else if (question.direction === 'J' || question.direction === 'P') {
            if (question.direction === 'J') {
                mbtiScores.J += value;
            } else {
                mbtiScores.P += value;
            }
        }
        
        currentQuestion++;
        
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showSection(resultReadySection);
        }
    });
});

// 결과 계산
function calculateMBTI() {
    let result = '';
    result += mbtiScores.E >= mbtiScores.I ? 'E' : 'I';
    result += mbtiScores.S >= mbtiScores.N ? 'S' : 'N';
    result += mbtiScores.T >= mbtiScores.F ? 'T' : 'F';
    result += mbtiScores.J >= mbtiScores.P ? 'J' : 'P';
    return result;
}

// 결과 표시
showResultBtn.addEventListener('click', () => {
    const mbti = calculateMBTI();
    const data = mbtiData[mbti];
    
    resultMbti.textContent = mbti;
    resultTitle.textContent = data.title;
    resultDescription.textContent = data.description;
    
    // 유명인 목록
    famousList.innerHTML = '';
    data.famous.forEach(person => {
        const li = document.createElement('li');
        li.textContent = person;
        famousList.appendChild(li);
    });
    
    // MBTI 선택 옵션 채우기
    const mbtiTypes = Object.keys(mbtiData);
    maleMbtiSelect.innerHTML = '';
    femaleMbtiSelect.innerHTML = '';
    
    mbtiTypes.forEach(type => {
        const option1 = document.createElement('option');
        option1.value = type;
        option1.textContent = type;
        maleMbtiSelect.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = type;
        option2.textContent = type;
        femaleMbtiSelect.appendChild(option2);
    });
    
    // 성별 특징 초기화
    genderTraits.classList.remove('active');
    genderTraits.innerHTML = '';
    compatibilityResult.classList.remove('active');
    compatibilityResult.innerHTML = '';
    
    showSection(resultSection);
});

// 남자 특징 보기
maleTraitsBtn.addEventListener('click', () => {
    const mbti = resultMbti.textContent;
    const data = mbtiData[mbti];
    
    genderTraits.innerHTML = `
        <h4>${mbti} 남자의 특징</h4>
        <ul>
            ${data.male.map(trait => `<li>${trait}</li>`).join('')}
        </ul>
    `;
    genderTraits.classList.add('active');
});

// 여자 특징 보기
femaleTraitsBtn.addEventListener('click', () => {
    const mbti = resultMbti.textContent;
    const data = mbtiData[mbti];
    
    genderTraits.innerHTML = `
        <h4>${mbti} 여자의 특징</h4>
        <ul>
            ${data.female.map(trait => `<li>${trait}</li>`).join('')}
        </ul>
    `;
    genderTraits.classList.add('active');
});

// 궁합 확인
checkCompatibilityBtn.addEventListener('click', () => {
    const maleMbti = maleMbtiSelect.value;
    const femaleMbti = femaleMbtiSelect.value;
    
    const maleCompatibility = compatibilityData[maleMbti];
    
    let score = 50; // 기본 점수
    let level = '보통';
    let description = '평범한 궁합입니다. 서로의 차이를 이해하고 노력한다면 좋은 관계를 만들 수 있습니다.';
    
    if (maleCompatibility.best.includes(femaleMbti)) {
        score = 95;
        level = '환상의 궁합';
        description = '최고의 궁합입니다! 서로를 보완하고 이해하는 완벽한 조합입니다. 함께 있을 때 시너지가 극대화되며, 서로의 부족한 부분을 자연스럽게 채워줍니다.';
    } else if (maleCompatibility.good.includes(femaleMbti)) {
        score = 80;
        level = '좋은 궁합';
        description = '매우 좋은 궁합입니다. 서로의 성향이 잘 맞아 편안하고 안정적인 관계를 유지할 수 있습니다. 비슷한 점이 많아 이해가 빠릅니다.';
    } else if (maleMbti === femaleMbti) {
        score = 70;
        level = '같은 유형';
        description = '같은 MBTI를 가진 두 사람입니다. 서로를 잘 이해하지만, 때로는 같은 약점을 공유할 수 있습니다. 균형을 맞추기 위한 노력이 필요합니다.';
    } else {
        // 각 차원별로 비교
        let commonalities = 0;
        for (let i = 0; i < 4; i++) {
            if (maleMbti[i] === femaleMbti[i]) {
                commonalities++;
            }
        }
        
        if (commonalities === 3) {
            score = 65;
            level = '괜찮은 궁합';
            description = '한 가지 차이만 있어 대부분의 성향이 비슷합니다. 그 차이를 이해하고 존중한다면 좋은 관계를 만들 수 있습니다.';
        } else if (commonalities === 2) {
            score = 55;
            level = '적당한 궁합';
            description = '두 가지 차이가 있어 때때로 관점 차이를 느낄 수 있습니다. 서로의 차이를 존중하고 배우려는 자세가 중요합니다.';
        } else if (commonalities <= 1) {
            score = 45;
            level = '도전적인 궁합';
            description = '많은 차이가 있어 서로를 이해하는 데 노력이 필요합니다. 하지만 그 차이가 오히려 서로에게 새로운 관점을 제공하고 성장의 기회가 될 수 있습니다.';
        }
    }
    
    compatibilityResult.innerHTML = `
        <h4>${maleMbti} ♡ ${femaleMbti}</h4>
        <div class="compatibility-score">${score}점</div>
        <h4>${level}</h4>
        <p>${description}</p>
        <p style="margin-top: 15px; font-size: 0.9rem; color: #999;">
            * MBTI 궁합은 참고용이며, 실제 관계는 두 사람의 노력과 이해가 가장 중요합니다.
        </p>
    `;
    compatibilityResult.classList.add('active');
});

// 다시 테스트하기
restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    answers = [];
    mbtiScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    progressBar.style.width = '0%';
    showSection(heroSection);
});

