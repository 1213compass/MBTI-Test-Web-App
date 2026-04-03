const qPool = {
    // E(외향) / I(내향)
    EI: [
        { text: "주말에 약속이 없다면?", options: [{ text: "집에 있는다", type: "" }, { text: "밖에 나가서 사람들을 만난다", type: "E" }] },
        { text: "처음 보는 사람들이 많은 모임에 나갔을 때 나는?", options: [{ text: "주로 조용히 상황과 분위기를 관찰한다", type: "" }, { text: "먼저 다가가서 적극적으로 말을 건넨다", type: "E" }] },
        { text: "스트레스를 받았을 때 주로 푸는 방법은?", options: [{ text: "혼자만의 시간을 가지며 에너지를 충전한다", type: "" }, { text: "친구들을 만나 신나게 수다를 떨며 스트레스를 푼다", type: "E" }] },
        { text: "새로운 환경에 적응해야 할 때 나는?", options: [{ text: "신중하게 사람들의 성향을 파악하며 서서히 스며든다", type: "" }, { text: "빠르게 주변 사람들과 인사를 나누며 친하게 지낸다", type: "E" }] }
    ],
    // S(감각) / N(직관)
    SN: [
        { text: "나무보다 숲을 먼저 본다?", options: [{ text: "숲보다 나무 하나하나를 개별적으로 먼저 본다", type: "S" }, { text: "나무보다는 전체적인 숲의 형태를 먼저 본다", type: "" }] },
        { text: "영화를 보고 났을 때 주로 하는 생각은?", options: [{ text: "배우의 연기력이나 연출력, 사실적인 부분에 집중한다", type: "S" }, { text: "영화가 주는 숨겨진 메시지나 만약 나라면 어땠을지 상상한다", type: "" }] },
        { text: "처음 해보는 요리를 할 때 나는?", options: [{ text: "레시피에 적힌 정량과 순서를 정확하게 따른다", type: "S" }, { text: "본인의 감각에 의존해서 창조적으로 만들어본다", type: "" }] },
        { text: "반짝이는 아이디어를 내놓아야 할 때 나는?", options: [{ text: "현실적으로 당장 실현 가능한지를 먼저 꼼꼼하게 따진다", type: "S" }, { text: "실현되든 말든 일단 기발하고 엉뚱한 상상을 다 던져본다", type: "" }] }
    ],
    // T(사고) / F(감정)
    TF: [
        { text: "친구가 우울하다며 찾아왔을 때 나는?", options: [{ text: "무슨 일이 있었는지 구체적으로 묻고 해결책을 같이 고민한다", type: "T" }, { text: "일단 친구의 이야기에 깊이 공감해주고 위로해준다", type: "" }] },
        { text: "팀 프로젝트 중 팀원이 실수를 했을 때 나는?", options: [{ text: "어떤 부분이 잘못되었는지 정확히 짚고 어떻게 고칠지 이야기한다", type: "T" }, { text: "팀원이 무안하지 않게 먼저 배려하고 돌려 말하며 달래준다", type: "" }] },
        { text: "물건을 살 때 가장 중요하게 생각하는 기준은?", options: [{ text: "이 제품이 가진 가성비와 튼튼한 내구성과 실용성", type: "T" }, { text: "내 마음에 쏙 드는 감각적인 디자인과 색상", type: "" }] },
        { text: "거절을 해야 하는 난감한 상황에서 나는?", options: [{ text: "논리적인 이유를 대며 안 되는 건 안 된다고 단호하게 끊는다", type: "T" }, { text: "상대방이 상처받을까봐 어떻게 거절해야 할지 오랫동안 망설인다", type: "" }] }
    ],
    // J(판단) / P(인식)
    JP: [
        { text: "여행 계획을 세울 때 나는?", options: [{ text: "시간 단위로 빈틈없이 철저하게 상세한 일정을 짠다", type: "J" }, { text: "대략적인 목적지만 정하고 발길 닿는 대로 자유롭게 다닌다", type: "" }] },
        { text: "해야 할 일이 생겼을 때 나는?", options: [{ text: "미리미리 계획하고 순서대로 차근차근 끝내놓아야 마음이 편하다", type: "J" }, { text: "마감 기한이 코앞으로 다가오면 초인적인 집중력과 시너지를 낸다", type: "" }] },
        { text: "내 방의 평소 정리 정돈 상태는?", options: [{ text: "물건마다 각자의 자리가 정해져 있어서 꽤 깔끔하다", type: "J" }, { text: "필요할 때 바로 쓸 수 있게 눈에 띄는 곳에 꺼내둔다", type: "" }] },
        { text: "약속 시간이 다가올 때 나는?", options: [{ text: "항상 10분 전에는 미리 도착해서 기다리는 편이다", type: "J" }, { text: "허겁지겁 준비해서 아슬아슬하게 정시에 딱 맞춰 간다", type: "" }] }
    ]
};

const mbtiData = {
    "ENFP": { nickname: "열정적인 중재자", desc: "새로운 가능성을 찾고 사람들에게 에너지를 주는 사람", humor: "진짜?! 우주선 어디 숨겼어? 나도 태워주라!! (완전 신남)" },
    "INFP": { nickname: "잔다르크형", desc: "따뜻한 감성과 깊은 내면을 지닌 이상주의자", humor: "그래서 그동안 그렇게 남들과 조금 달라 보였구나... (아련하게 납득)" },
    "ENFJ": { nickname: "언변능숙형", desc: "타인의 성장을 돕고 동기를 부여하는 리더", humor: "외계인이라고? 그럼 지구 생활은 어때? 내가 도와줄 건 없고?" },
    "INFJ": { nickname: "예언자형", desc: "사람에 대한 뛰어난 통찰력을 가진 조용한 영감가", humor: "그럴 줄 알았어... (이미 다 알고 있었다는 듯 고개를 끄덕임)" },
    "ESTJ": { nickname: "사업가형", desc: "논리적이고 추진력이 강한 현실적인 관리자", humor: "쓸데없는 소리 하지 말고 밥이나 먹어." },
    "ISTJ": { nickname: "세상의 소금형", desc: "책임감이 강하고 꼼꼼한 철저한 원칙주의자", humor: "... (조용히 정신병원 전화번호를 검색한다)" },
    "ESFJ": { nickname: "친선도모형", desc: "친절하고 동정심이 많아 주변 사람을 잘 챙기는 사람", humor: "헐! 외계인들도 밥은 먹어? 뭐 좋아해? 밥은 먹고 다녀?" },
    "ISFJ": { nickname: "임금 뒷방 권력형", desc: "성실하고 온화하며 협조를 잘하는 헌신적인 사람", humor: "어머, 그동안 힘들었겠다... 다른 애들한테는 내가 비밀로 해줄게." },
    "ENTP": { nickname: "발명가형", desc: "풍부한 상상력과 창의력으로 새로운 것에 도전하는 사람", humor: "오 대박! 해부해봐도 돼? 피부 조직 조금만 떼가면 안 돼?" },
    "INTP": { nickname: "아이디어 뱅크형", desc: "논리적 분석에 뛰어나고 비판적 사고를 하는 사람", humor: "네가 외계인이라는 과학적인 증거를 3가지만 대봐." },
    "ENTJ": { nickname: "지도자형", desc: "거시적 안목과 리더십으로 목표를 쟁취하는 사람", humor: "좋아, 그 외계 기술력을 바탕으로 공동 사업을 하나 시작하자." },
    "INTJ": { nickname: "과학자형", desc: "전체적인 그림을 그리고 비전을 제시하는 전략가", humor: "지구 정복 계획은 뭐야? 내가 짠 계획이랑 한 번 비교해 보자." },
    "ESTP": { nickname: "수완좋은 활동가형", desc: "관대한 마음으로 삶을 즐기는 융통성 있는 사람", humor: "대박! 그럼 초능력 있어? 한 번만 써보자, 지금 당장!!" },
    "ISTP": { nickname: "백과사전형", desc: "상황 적응력이 뛰어나고 효율성을 중시하는 사람", humor: "...그래서 뭐 어쩌라고. (귀찮음)" },
    "ESFP": { nickname: "사교적인 유형", desc: "긍정적이고 분위기를 즐겁게 이끄는 사람", humor: "와!!! 우주 파티하자!!! 야광봉 가져올게!!!" },
    "ISFP": { nickname: "성인군자형", desc: "다정하고 온화하며 타인을 존중하는 겸손한 사람", humor: "그렇구나... 근데 너 오늘 입은 티셔츠 무늬 되게 귀엽다." }
};

let scores = { E: 0, S: 0, T: 0, J: 0 };
let currentQuestionIndex = 0;
let activeQuestions = [];

const startScreen = document.getElementById('startScreen');
const questionScreen = document.getElementById('questionScreen');
const resultScreen = document.getElementById('resultScreen');

const startBtn = document.getElementById('startBtn');
const questionNumber = document.getElementById('questionNumber');
const questionText = document.getElementById('questionText');
const option1Btn = document.getElementById('option1Btn');
const option2Btn = document.getElementById('option2Btn');

const resultMbti = document.getElementById('resultMbti');
const resultImage = document.getElementById('resultImage');
const resultNickname = document.getElementById('resultNickname');
const resultDesc = document.getElementById('resultDesc');
const resultHumor = document.getElementById('resultHumor');
const restartBtn = document.getElementById('restartBtn');

// 배열을 무작위로 섞는 헬퍼 함수 (피셔-예이츠 셔플)
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// 질문 세팅 (16개 중 각 부문별 2개 무작위 선택 후, 순서/선택지도 섞음)
function initializeQuestions() {
    activeQuestions = [];
    const categories = ['EI', 'SN', 'TF', 'JP'];
    categories.forEach(cat => {
        // 해당 카테고리(예: EI)의 4개 질문 중 랜덤으로 2개를 뽑음
        let shuffledCat = shuffleArray(qPool[cat]);
        let selected = shuffledCat.slice(0, 2);
        
        // 각 질문의 선택지 2개도 랜덤하게 섞음
        selected = selected.map(q => {
            return {
                text: q.text,
                options: shuffleArray(q.options)
            };
        });
        activeQuestions.push(...selected);
    });
    // 최종 8개의 질문도 랜덤하게 뒤섞음
    activeQuestions = shuffleArray(activeQuestions);
}

startBtn.addEventListener('click', () => {
    scores = { E: 0, S: 0, T: 0, J: 0 };
    currentQuestionIndex = 0;
    
    // 무작위 질문 풀 생성
    initializeQuestions();
    
    startScreen.style.display = 'none';
    questionScreen.style.display = 'block';
    renderQuestion();
});

function renderQuestion() {
    const currentQuestion = activeQuestions[currentQuestionIndex];
    questionNumber.textContent = `Q${currentQuestionIndex + 1}.`; // 실제 인덱스 기호 반영
    questionText.textContent = currentQuestion.text;
    option1Btn.textContent = currentQuestion.options[0].text;
    option2Btn.textContent = currentQuestion.options[1].text;
}

function selectOption(optionIndex) {
    const currentQuestion = activeQuestions[currentQuestionIndex];
    const selectedOption = currentQuestion.options[optionIndex];
    
    if (selectedOption.type !== "") {
        scores[selectedOption.type] += 1;
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < activeQuestions.length) {
        renderQuestion();
    } else {
        goToResult();
    }
}

option1Btn.addEventListener('click', () => selectOption(0));
option2Btn.addEventListener('click', () => selectOption(1));

function calculateMBTI() {
    let finalMBTI = "";
    finalMBTI += (scores.E >= 1) ? "E" : "I";
    finalMBTI += (scores.S >= 1) ? "S" : "N";
    finalMBTI += (scores.T >= 1) ? "T" : "F";
    finalMBTI += (scores.J >= 1) ? "J" : "P";
    return finalMBTI;
}

function goToResult() {
    const finalMBTI = calculateMBTI();
    const data = mbtiData[finalMBTI];
    
    // UI 업데이트
    resultMbti.textContent = finalMBTI;
    // 파이썬 크롭 스크립트로 분할된 이미지 로딩
    resultImage.src = `images/${finalMBTI}.png`;
    resultNickname.textContent = data.nickname;
    resultDesc.textContent = data.desc;
    resultHumor.textContent = data.humor;
    
    questionScreen.style.display = 'none';
    resultScreen.style.display = 'block';
}

restartBtn.addEventListener('click', () => {
    resultScreen.style.display = 'none';
    startScreen.style.display = 'block';
});
