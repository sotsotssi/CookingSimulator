// ==========================================
// 1. 재료 데이터베이스
// ==========================================
const INGREDIENTS_DB = [
    // 육류/가공육/해산물
    { name: "돼지고기", price: 8000 }, { name: "소고기", price: 15000 }, { name: "닭고기", price: 6000 },
    { name: "스팸", price: 4000 }, { name: "어묵", price: 2000 }, 
    
    // 채소/과일류 (디저트용 과일 추가)
    { name: "김치", price: 0 }, { name: "양파", price: 1000 }, { name: "대파", price: 1000 },
    { name: "마늘", price: 2000 }, { name: "감자", price: 2000 }, { name: "당근", price: 1500 },
    { name: "애호박", price: 1500 }, { name: "버섯", price: 2000 }, { name: "무", price: 1500 },
    { name: "고구마", price: 2000 }, { name: "딸기", price: 3000 }, { name: "사과", price: 2000 }, 
    { name: "수박", price: 5000 }, { name: "양배추", price: 1500 }, { name: "포도", price: 3000 },
    
    // 곡류/면류/떡/빵 (식빵, 김 추가)
    { name: "밥", price: 1000 }, { name: "라면사리", price: 800 }, { name: "떡", price: 2500 },
    { name: "밀가루", price: 1500 }, { name: "두부", price: 1500 }, { name: "식빵", price: 2000 },
    { name: "김", price: 500 }, { name: "당면", price: 1500 }, { name: "빵가루", price: 1500 },
    
    // 유제품/알류 (우유, 버터 추가)
    { name: "계란", price: 500 }, { name: "치즈", price: 3000 }, { name: "우유", price: 1500 },
    { name: "버터", price: 4000 },
    
    // 양념/소스/기타 (커피, 팥, 얼음, 마요네즈 추가)
    { name: "고추장", price: 3000 }, { name: "된장", price: 3000 }, { name: "간장", price: 2500 },
    { name: "설탕", price: 1000 }, { name: "소금", price: 500 }, { name: "고춧가루", price: 3000 },
    { name: "후추", price: 2000 }, { name: "식용유", price: 2000 }, { name: "참기름", price: 4000 },
    { name: "마요네즈", price: 2500 }, { name: "팥", price: 3000 }, { name: "커피", price: 1000 },
    { name: "계피가루", price: 1000 }, { name: "카라멜", price: 2000 }, { name: "견과류", price: 3000 },
    { name: "건포도", price: 1500 }, { name: "계피", price: 1000 },
    
    // 기본
    { name: "물", price: 0 }, { name: "얼음", price: 500 }
];

// ==========================================
// 2. 카테고리 맵
// ==========================================
const CATEGORY_MAP = {
    "채소": ["양파", "대파", "마늘", "감자", "당근", "애호박", "버섯", "무", "김치", "고구마", "양배추"],
    "과일": ["딸기", "사과", "수박", "포도"],
    "고기": ["돼지고기", "소고기", "닭고기", "스팸"],
    "양념": ["고추장", "된장", "간장", "설탕", "소금", "참기름", "고춧가루", "후추", "마요네즈", "버터"],
    "유제품": ["우유", "치즈", "계란"],
    "육수": ["물"], 
    "재료": [] 
};

// ==========================================
// 3. 레시피 데이터베이스 (60종)
// ==========================================
const RECIPES_DB = [
    // --- 찌개/탕류 (1~10) ---
    {
        id: 1, name: "김치찌개",
        essential: ["김치", "돼지고기", "두부", "물"],
        optional: ["대파", "양파", "고춧가루"],
        steps: [
            { action: "썰기", item: "김치" },
            { action: "볶기", item: "돼지고기" },
            { action: "끓이기", item: "물" },
            { action: "간하기", item: "고춧가루" },
            { action: "썰기", item: "두부" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "한국인의 소울푸드"
    },
    {
        id: 2, name: "된장찌개",
        essential: ["된장", "두부", "애호박", "물"],
        optional: ["버섯", "감자", "대파", "무"],
        steps: [
            { action: "끓이기", item: "물" },
            { action: "풀기", item: "된장" },
            { action: "썰기", item: "애호박" },
            { action: "썰기", item: "두부" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "구수한 집밥의 정석"
    },
    {
        id: 3, name: "소고기뭇국",
        essential: ["소고기", "무", "소금", "물"], 
        optional: ["대파", "마늘", "후추"],
        steps: [
            { action: "썰기", item: "무" },
            { action: "볶기", item: "소고기" },
            { action: "끓이기", item: "물" },
            { action: "간하기", item: "소금" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "시원하고 맑은 국물"
    },
    {
        id: 4, name: "부대찌개",
        essential: ["스팸", "김치", "라면사리", "고추장"],
        optional: ["대파", "치즈", "두부", "떡"],
        steps: [
            { action: "썰기", item: "스팸" },
            { action: "썰기", item: "김치" },
            { action: "끓이기", item: "물" },
            { action: "간하기", item: "고추장" },
            { action: "끓이기", item: "라면사리" }
        ],
        desc: "햄과 라면의 완벽한 조화"
    },
    {
        id: 5, name: "어묵탕",
        essential: ["어묵", "무", "간장", "물"],
        optional: ["대파", "마늘", "고추장"],
        steps: [
            { action: "끓이기", item: "물" },
            { action: "썰기", item: "무" },
            { action: "간하기", item: "간장" },
            { action: "썰기", item: "어묵" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "포장마차의 그 맛"
    },
    {
        id: 6, name: "순두부찌개",
        essential: ["두부", "계란", "고춧가루", "물"],
        optional: ["돼지고기", "대파", "참기름"],
        steps: [
            { action: "볶기", item: "고춧가루" },
            { action: "끓이기", item: "물" },
            { action: "썰기", item: "두부" },
            { action: "풀기", item: "계란" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "얼큰하고 부드러운 맛"
    },
    {
        id: 7, name: "감자국",
        essential: ["감자", "계란", "소금", "물"],
        optional: ["대파", "양파"],
        steps: [
            { action: "썰기", item: "감자" },
            { action: "끓이기", item: "물" },
            { action: "간하기", item: "소금" },
            { action: "풀기", item: "계란" }
        ],
        desc: "담백한 아침 국"
    },
    {
        id: 8, name: "계란국",
        essential: ["계란", "대파", "소금", "물"],
        optional: ["양파", "후추"],
        steps: [
            { action: "끓이기", item: "물" },
            { action: "풀기", item: "계란" },
            { action: "썰기", item: "대파" },
            { action: "간하기", item: "소금" }
        ],
        desc: "초간단 국물 요리"
    },
    {
        id: 9, name: "고추장찌개",
        essential: ["돼지고기", "감자", "고추장", "물"],
        optional: ["애호박", "양파", "대파"],
        steps: [
            { action: "볶기", item: "돼지고기" },
            { action: "끓이기", item: "물" },
            { action: "풀기", item: "고추장" },
            { action: "썰기", item: "감자" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "진하고 칼칼한 맛"
    },
    {
        id: 10, name: "만둣국",
        essential: ["밀가루", "돼지고기", "계란", "물"], 
        optional: ["대파", "김치", "소금"],
        steps: [
            { action: "반죽하기", item: "밀가루" },
            { action: "다듬기", item: "돼지고기" },
            { action: "끓이기", item: "물" },
            { action: "풀기", item: "계란" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "손수 빚은 정성"
    },

    // --- 밥/면류 (11~20) ---
    {
        id: 11, name: "비빔밥",
        essential: ["밥", "고추장", "참기름"],
        optional: ["계란", "버섯", "애호박", "당근"],
        steps: [
            { action: "다듬기", item: "채소" },
            { action: "볶기", item: "채소" },
            { action: "굽기", item: "계란" },
            { action: "담기", item: "밥" },
            { action: "무치기", item: "재료" }
        ],
        desc: "섞어 먹는 맛"
    },
    {
        id: 12, name: "김치볶음밥",
        essential: ["김치", "밥", "식용유"],
        optional: ["스팸", "계란", "김", "참기름"],
        steps: [
            { action: "썰기", item: "김치" },
            { action: "썰기", item: "스팸" },
            { action: "볶기", item: "김치" },
            { action: "볶기", item: "밥" },
            { action: "굽기", item: "계란" }
        ],
        desc: "실패 없는 메뉴"
    },
    {
        id: 13, name: "제육덮밥",
        essential: ["돼지고기", "밥", "고추장"],
        optional: ["양파", "당근", "대파"],
        steps: [
            { action: "썰기", item: "돼지고기" },
            { action: "볶기", item: "돼지고기" },
            { action: "간하기", item: "고추장" },
            { action: "담기", item: "밥" },
            { action: "담기", item: "돼지고기" }
        ],
        desc: "든든한 한 끼"
    },
    {
        id: 14, name: "라면",
        essential: ["라면사리", "물", "고춧가루"], 
        optional: ["계란", "대파", "치즈"],
        steps: [
            { action: "끓이기", item: "물" },
            { action: "간하기", item: "고춧가루" },
            { action: "끓이기", item: "라면사리" },
            { action: "썰기", item: "대파" }
        ],
        desc: "야식의 제왕"
    },
    {
        id: 15, name: "치즈라면",
        essential: ["라면사리", "물", "치즈"],
        optional: ["계란", "대파"],
        steps: [
            { action: "끓이기", item: "물" },
            { action: "끓이기", item: "라면사리" },
            { action: "썰기", item: "치즈" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "고소한 국물"
    },
    {
        id: 16, name: "잔치국수",
        essential: ["밀가루", "계란", "애호박", "물"],
        optional: ["김치", "간장", "대파"],
        steps: [
            { action: "삶기", item: "밀가루" }, 
            { action: "끓이기", item: "물" }, 
            { action: "썰기", item: "애호박" },
            { action: "담기", item: "재료" }
        ],
        desc: "따뜻한 국수 한 그릇"
    },
    {
        id: 17, name: "비빔국수",
        essential: ["밀가루", "고추장", "설탕", "참기름"],
        optional: ["김치", "계란", "사과"], // 오이 대신 사과(채) 가능
        steps: [
            { action: "삶기", item: "밀가루" },
            { action: "썰기", item: "김치" },
            { action: "간하기", item: "고추장" },
            { action: "무치기", item: "재료" }
        ],
        desc: "새콤달콤 입맛 돋우기"
    },
    {
        id: 18, name: "스팸마요덮밥",
        essential: ["스팸", "밥", "계란", "마요네즈"], // 마요네즈 추가됨
        optional: ["김", "양파", "간장"],
        steps: [
            { action: "썰기", item: "스팸" },
            { action: "굽기", item: "스팸" },
            { action: "굽기", item: "계란" }, 
            { action: "담기", item: "밥" },
            { action: "간하기", item: "마요네즈" }
        ],
        desc: "초딩입맛 저격"
    },
    {
        id: 19, name: "계란간장밥",
        essential: ["밥", "계란", "간장", "참기름"],
        optional: ["버터"],
        steps: [
            { action: "굽기", item: "계란" }, 
            { action: "담기", item: "밥" },
            { action: "간하기", item: "간장" },
            { action: "간하기", item: "참기름" },
            { action: "무치기", item: "재료" }
        ],
        desc: "바쁠 때 최고"
    },
    {
        id: 20, name: "수제비",
        essential: ["밀가루", "감자", "애호박", "물"],
        optional: ["대파", "김치"],
        steps: [
            { action: "반죽하기", item: "밀가루" },
            { action: "끓이기", item: "물" },
            { action: "썰기", item: "감자" },
            { action: "썰기", item: "반죽" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "비 오는 날 생각나는 맛"
    },

    // --- 반찬/요리류 (21~40) ---
    {
        id: 21, name: "제육볶음",
        essential: ["돼지고기", "고추장", "양파"],
        optional: ["당근", "대파", "마늘"],
        steps: [
            { action: "썰기", item: "돼지고기" },
            { action: "다듬기", item: "채소" },
            { action: "무치기", item: "양념" },
            { action: "볶기", item: "돼지고기" },
            { action: "볶기", item: "채소" }
        ],
        desc: "매콤달콤한 고기 반찬"
    },
    {
        id: 22, name: "계란말이",
        essential: ["계란", "소금", "식용유"],
        optional: ["당근", "대파", "치즈"],
        steps: [
            { action: "반죽하기", item: "계란" },
            { action: "다듬기", item: "채소" },
            { action: "간하기", item: "소금" },
            { action: "굽기", item: "계란" },
            { action: "말기", item: "계란" } // 신규 동작
        ],
        desc: "폭신폭신한 반찬"
    },
    {
        id: 23, name: "떡볶이",
        essential: ["떡", "어묵", "고추장", "물"],
        optional: ["대파", "계란", "라면사리"],
        steps: [
            { action: "끓이기", item: "물" },
            { action: "간하기", item: "고추장" },
            { action: "썰기", item: "어묵" },
            { action: "끓이기", item: "떡" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "국민 간식"
    },
    {
        id: 24, name: "두부김치",
        essential: ["두부", "김치", "참기름"],
        optional: ["돼지고기", "대파", "설탕"],
        steps: [
            { action: "삶기", item: "두부" }, 
            { action: "썰기", item: "김치" },
            { action: "볶기", item: "김치" },
            { action: "간하기", item: "참기름" },
            { action: "담기", item: "재료" }
        ],
        desc: "최고의 술안주"
    },
    {
        id: 25, name: "감자채볶음",
        essential: ["감자", "양파", "소금", "식용유"],
        optional: ["당근", "후추", "스팸"],
        steps: [
            { action: "썰기", item: "감자" },
            { action: "썰기", item: "양파" },
            { action: "볶기", item: "감자" },
            { action: "간하기", item: "소금" },
            { action: "볶기", item: "재료" }
        ],
        desc: "도시락 단골 반찬"
    },
    {
        id: 26, name: "어묵볶음",
        essential: ["어묵", "간장", "설탕", "식용유"],
        optional: ["양파", "대파", "고춧가루"],
        steps: [
            { action: "썰기", item: "어묵" },
            { action: "썰기", item: "양파" },
            { action: "볶기", item: "어묵" },
            { action: "간하기", item: "간장" },
            { action: "볶기", item: "재료" }
        ],
        desc: "달콤짭짤한 밥도둑"
    },
    {
        id: 27, name: "소불고기",
        essential: ["소고기", "간장", "설탕", "양파"],
        optional: ["버섯", "당근", "대파"],
        steps: [
            { action: "썰기", item: "소고기" },
            { action: "간하기", item: "간장" },
            { action: "간하기", item: "설탕" },
            { action: "다듬기", item: "채소" },
            { action: "볶기", item: "재료" }
        ],
        desc: "외국인이 좋아하는 맛"
    },
    {
        // [교체] 애호박전 -> 삼계탕 (김치전과 겹침 방지)
        id: 28, name: "삼계탕",
        essential: ["닭고기", "물", "마늘", "밥"], // 밥=찹쌀 대체
        optional: ["대파", "소금", "후추"],
        steps: [
            { action: "다듬기", item: "닭고기" },
            { action: "끓이기", item: "물" },
            { action: "담기", item: "마늘" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "원기회복 보양식"
    },
    {
        id: 29, name: "김치전",
        essential: ["김치", "밀가루", "물", "식용유"],
        optional: ["돼지고기", "고춧가루", "양파"],
        steps: [
            { action: "썰기", item: "김치" },
            { action: "반죽하기", item: "밀가루" },
            { action: "섞기", item: "김치" },
            { action: "굽기", item: "반죽" }
        ],
        desc: "비 오는 날엔 이거죠"
    },
    {
        id: 30, name: "찜닭",
        essential: ["닭고기", "간장", "당면", "설탕"], // 당면=밀가루
        optional: ["감자", "당근", "대파"],
        steps: [
            { action: "삶기", item: "닭고기" },
            { action: "간하기", item: "간장" },
            { action: "썰기", item: "감자" },
            { action: "끓이기", item: "닭고기" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "푸짐한 한 상"
    },
    {
        id: 31, name: "닭볶음탕",
        essential: ["닭고기", "고추장", "고춧가루", "감자"],
        optional: ["양파", "당근", "대파"],
        steps: [
            { action: "삶기", item: "닭고기" },
            { action: "간하기", item: "고추장" },
            { action: "썰기", item: "감자" },
            { action: "끓이기", item: "물" },
            { action: "끓이기", item: "재료" }
        ],
        desc: "매콤한 국물이 일품"
    },
    {
        // [교체] 라볶이 -> 김밥 (떡볶이와 겹침 방지)
        id: 32, name: "김밥",
        essential: ["김", "밥", "스팸", "계란"],
        optional: ["당근", "참기름", "소금"], // 단무지 대신 짠맛 재료
        steps: [
            { action: "간하기", item: "밥" }, // 소금+참기름
            { action: "굽기", item: "스팸" },
            { action: "굽기", item: "계란" },
            { action: "말기", item: "김" } // 김으로 말기
        ],
        desc: "소풍의 추억"
    },
    {
        id: 33, name: "두부조림",
        essential: ["두부", "간장", "고춧가루", "대파"],
        optional: ["양파", "설탕", "마늘"],
        steps: [
            { action: "썰기", item: "두부" },
            { action: "굽기", item: "두부" },
            { action: "간하기", item: "간장" },
            { action: "끓이기", item: "두부" }
        ],
        desc: "밥 두 공기 뚝딱"
    },
    {
        id: 34, name: "계란찜",
        essential: ["계란", "물", "소금"],
        optional: ["대파", "당근", "참기름"],
        steps: [
            { action: "풀기", item: "계란" },
            { action: "간하기", item: "소금" },
            { action: "섞기", item: "물" },
            { action: "끓이기", item: "계란" }
        ],
        desc: "보들보들한 식감"
    },
    {
        id: 35, name: "감자전",
        essential: ["감자", "소금", "식용유"],
        optional: ["양파", "고춧가루"],
        steps: [
            { action: "갈기", item: "감자" }, // 다듬기->갈기 변경
            { action: "반죽하기", item: "감자" },
            { action: "간하기", item: "소금" },
            { action: "굽기", item: "감자" }
        ],
        desc: "쫀득쫀득한 맛"
    },
    {
        id: 36, name: "스팸구이",
        essential: ["스팸", "식용유"],
        optional: ["계란", "김치"],
        steps: [
            { action: "썰기", item: "스팸" },
            { action: "굽기", item: "스팸" }
        ],
        desc: "자취생 필수 요리"
    },
    {
        id: 37, name: "버섯볶음",
        essential: ["버섯", "양파", "소금", "식용유"],
        optional: ["당근", "후추"],
        steps: [
            { action: "썰기", item: "버섯" },
            { action: "썰기", item: "양파" },
            { action: "볶기", item: "버섯" },
            { action: "간하기", item: "소금" },
            { action: "볶기", item: "재료" }
        ],
        desc: "건강한 반찬"
    },
    {
        id: 38, name: "궁중떡볶이",
        essential: ["떡", "소고기", "간장", "설탕"],
        optional: ["버섯", "양파"],
        steps: [
            { action: "담기", item: "떡" }, // 물에 불리기
            { action: "볶기", item: "소고기" },
            { action: "간하기", item: "간장" },
            { action: "볶기", item: "떡" },
            { action: "볶기", item: "재료" }
        ],
        desc: "맵지 않은 고급 떡볶이"
    },
    {
        id: 39, name: "무생채",
        essential: ["무", "고춧가루", "설탕", "마늘"],
        optional: ["대파", "소금"],
        steps: [
            { action: "썰기", item: "무" },
            { action: "간하기", item: "소금" },
            { action: "간하기", item: "고춧가루" },
            { action: "무치기", item: "재료" }
        ],
        desc: "아삭아삭한 식감"
    },
    {
        id: 40, name: "치즈계란말이",
        essential: ["계란", "치즈", "식용유", "소금"],
        optional: ["대파", "당근"],
        steps: [
            { action: "반죽하기", item: "계란" },
            { action: "간하기", item: "소금" },
            { action: "굽기", item: "계란" },
            { action: "담기", item: "치즈" }, 
            { action: "말기", item: "재료" } // 말기 동작 사용
        ],
        desc: "치즈가 쭉 늘어나요"
    },

    // --- 스페셜/분식 (41~50) ---
    {
        id: 41, name: "감자튀김",
        essential: ["감자", "식용유", "소금"],
        optional: ["후추", "치즈"],
        steps: [
            { action: "썰기", item: "감자" },
            { action: "튀기기", item: "감자" },
            { action: "간하기", item: "소금" },
            { action: "담기", item: "재료" }
        ],
        desc: "패스트푸드점 그 맛"
    },
    {
        id: 42, name: "치즈스틱",
        essential: ["치즈", "밀가루", "계란", "식용유"],
        optional: ["빵가루"],
        steps: [
            { action: "썰기", item: "치즈" },
            { action: "무치기", item: "밀가루" },
            { action: "반죽하기", item: "계란" },
            { action: "튀기기", item: "치즈" }
        ],
        desc: "맥주 안주로 딱"
    },
    {
        id: 43, name: "소고기스테이크",
        essential: ["소고기", "소금", "후추", "식용유"],
        optional: ["버터", "마늘"],
        steps: [
            { action: "간하기", item: "소금" }, 
            { action: "간하기", item: "후추" },
            { action: "굽기", item: "소고기" },
            { action: "식히기", item: "소고기" }
        ],
        desc: "특별한 날의 메인 요리"
    },
    {
        id: 44, name: "삼겹살구이",
        essential: ["돼지고기", "마늘", "된장", "고추장"], // 쌈장 재료
        optional: ["김치", "양파", "버섯"],
        steps: [
            { action: "굽기", item: "돼지고기" },
            { action: "굽기", item: "마늘" },
            { action: "썰기", item: "돼지고기" },
            { action: "담기", item: "재료" }
        ],
        desc: "회식 메뉴 부동의 1위"
    },
    {
        id: 45, name: "양파링",
        essential: ["양파", "밀가루", "계란", "식용유"],
        optional: ["빵가루", "소금"],
        steps: [
            { action: "썰기", item: "양파" },
            { action: "무치기", item: "밀가루" },
            { action: "튀기기", item: "양파" },
            { action: "담기", item: "재료" }
        ],
        desc: "바삭한 양파 튀김"
    },
    {
        id: 46, name: "후라이드치킨",
        essential: ["닭고기", "밀가루", "식용유", "소금"],
        optional: ["후추", "우유", "마늘"],
        steps: [
            { action: "다듬기", item: "닭고기" },
            { action: "간하기", item: "소금" },
            { action: "무치기", item: "밀가루" },
            { action: "튀기기", item: "닭고기" }
        ],
        desc: "겉바속촉 치느님"
    },
    {
        id: 47, name: "양념치킨",
        essential: ["닭고기", "고추장", "설탕", "식용유"],
        optional: ["마늘", "물"],
        steps: [
            { action: "튀기기", item: "닭고기" },
            { action: "볶기", item: "양념" },
            { action: "무치기", item: "재료" },
            { action: "담기", item: "재료" }
        ],
        desc: "매콤달콤한 유혹"
    },
    {
        id: 48, name: "닭갈비",
        essential: ["닭고기", "고추장", "양파", "떡"], 
        optional: ["고구마", "대파", "치즈"],
        steps: [
            { action: "썰기", item: "닭고기" },
            { action: "간하기", item: "고추장" },
            { action: "썰기", item: "채소" },
            { action: "볶기", item: "재료" }
        ],
        desc: "철판 위의 예술"
    },
    {
        id: 49, name: "소떡소떡",
        essential: ["떡", "스팸", "고추장", "설탕"], 
        optional: ["물"],
        steps: [
            { action: "삶기", item: "떡" },
            { action: "썰기", item: "스팸" },
            { action: "굽기", item: "재료" }, 
            { action: "무치기", item: "양념" } 
        ],
        desc: "휴게소 필수 간식"
    },
    {
        id: 50, name: "짜장라면",
        essential: ["라면사리", "물", "된장", "설탕"], // 춘장 대체
        optional: ["계란", "고춧가루"],
        steps: [
            { action: "끓이기", item: "물" },
            { action: "끓이기", item: "라면사리" },
            { action: "무치기", item: "된장" }, 
            { action: "담기", item: "재료" }
        ],
        desc: "일요일엔 내가 요리사"
    },

    // --- [NEW] 후식/디저트 (51~60) ---
    {
        id: 51, name: "팥빙수",
        essential: ["얼음", "팥", "우유", "떡"],
        optional: ["딸기", "수박", "설탕"],
        steps: [
            { action: "갈기", item: "얼음" }, // 얼음 갈기
            { action: "담기", item: "팥" },
            { action: "따르기", item: "우유" }, // 액체는 '따르기' 또는 '담기'
            { action: "담기", item: "재료" }
        ],
        desc: "여름 사냥꾼"
    },
    {
        id: 52, name: "고구마맛탕",
        essential: ["고구마", "설탕", "식용유", "물엿"], // 물엿=설탕 대체
        optional: ["검은깨"],
        steps: [
            { action: "썰기", item: "고구마" },
            { action: "튀기기", item: "고구마" },
            { action: "끓이기", item: "설탕" }, // 시럽 만들기
            { action: "무치기", item: "재료" }
        ],
        desc: "달콤하고 바삭한 간식"
    },
    {
        id: 53, name: "탕후루",
        essential: ["딸기", "설탕", "물"],
        optional: ["사과", "포도"],
        steps: [
            { action: "다듬기", item: "딸기" }, // 꼬치 꽂기 포함
            { action: "끓이기", item: "설탕" },
            { action: "무치기", item: "딸기" }, // 코팅
            { action: "식히기", item: "재료" }
        ],
        desc: "바삭한 과일 사탕"
    },
    {
        id: 54, name: "달고나커피",
        essential: ["커피", "설탕", "물", "우유"],
        optional: ["얼음"],
        steps: [
            { action: "섞기", item: "커피" }, // 400번 젓기
            { action: "따르기", item: "우유" },
            { action: "담기", item: "재료" }
        ],
        desc: "팔이 아파야 먹는 커피"
    },
    {
        id: 55, name: "과일샐러드(사라다)",
        essential: ["사과", "딸기", "마요네즈", "설탕"],
        optional: ["계란", "건포도"],
        steps: [
            { action: "썰기", item: "사과" },
            { action: "썰기", item: "딸기" },
            { action: "무치기", item: "마요네즈" },
            { action: "담기", item: "재료" }
        ],
        desc: "추억의 맛"
    },
    {
        id: 56, name: "길거리토스트",
        essential: ["식빵", "계란", "양배추", "설탕"], // 양배추=양파/채소 대체
        optional: ["버터", "치즈", "햄"],
        steps: [
            { action: "썰기", item: "채소" },
            { action: "반죽하기", item: "계란" },
            { action: "굽기", item: "식빵" },
            { action: "굽기", item: "계란" },
            { action: "간하기", item: "설탕" }
        ],
        desc: "출근길의 구원자"
    },
    {
        id: 57, name: "화채",
        essential: ["수박", "우유", "설탕", "얼음"], // 사이다=설탕물 대체
        optional: ["딸기", "사과"],
        steps: [
            { action: "썰기", item: "수박" },
            { action: "섞기", item: "우유" },
            { action: "담기", item: "얼음" },
            { action: "담기", item: "수박" }
        ],
        desc: "시원한 여름 별미"
    },
    {
        id: 58, name: "호떡",
        essential: ["밀가루", "설탕", "식용유", "물"],
        optional: ["계피", "견과류"],
        steps: [
            { action: "반죽하기", item: "밀가루" },
            { action: "담기", item: "설탕" }, // 소 넣기
            { action: "굽기", item: "반죽" }
        ],
        desc: "뜨거울 때 조심하세요"
    },
    {
        id: 59, name: "허니버터브레드",
        essential: ["식빵", "버터", "설탕", "우유"], // 꿀=설탕, 생크림=우유+설탕
        optional: ["계피가루", "카라멜"],
        steps: [
            { action: "썰기", item: "식빵" },
            { action: "간하기", item: "버터" },
            { action: "굽기", item: "식빵" },
            { action: "섞기", item: "우유" }, // 생크림 만들기
            { action: "담기", item: "재료" }
        ],
        desc: "카페 인기 메뉴"
    },
    {
        id: 60, name: "붕어빵",
        essential: ["밀가루", "팥", "물", "계란"],
        optional: ["우유", "버터"],
        steps: [
            { action: "반죽하기", item: "밀가루" },
            { action: "담기", item: "팥" },
            { action: "굽기", item: "반죽" }
        ],
        desc: "겨울의 상징"
    }
];

const SUCCESS_RATES = { 1: 55, 2: 65, 3: 75, 4: 80, 5: 90 };

// ==========================================
// 4. 행동 스크립트
// ==========================================
const ACTION_SCRIPTS = {
    "썰기": {
        success: [
            "의 칼질이 춤을 춥니다! {item}(을/를) 완벽한 간격으로 손질되었습니다.",
            "의 눈부신 손놀림! {item}(이/가) 순식간에 재료 손질 끝!",
            "(이/가) 리듬을 타며 {item}(을/를) 썰어냅니다. 셰프 같군요!",
            "(이/가) {item}(을/를) 기계처럼 정확하게 썰어냈습니다. 달인 등극!"
        ],
        fail: [
            "(이/가) 칼을 놓쳤습니다! {item}(이/가) 엉망진창으로 으깨졌네요.",
            "(이/가) 칼질하다 손을 베일 뻔했습니다! {item} 모양이 제각각입니다.",
            "(이/가) 딴생각을 하다가 {item}(을/를) 너무 잘게 다져버려 형체를 알아볼 수 없습니다."
        ]
    },
    "다듬기": {
        success: [
            "(이/가) {item}(을/를) 깔끔하게 다듬었습니다. 보기 좋네요!",
            "의 섬세한 손길로 {item}(이/가) 요리 준비를 마쳤습니다.",
            "(이/가) {item}의 흙을 털어내고 깨끗하게 씻어냈습니다."
        ],
        fail: [
            "(이/가) {item}(을/를) 다듬다가 실수로 절반을 버렸습니다. 아까워라...",
            "(이/가) {item} 손질법을 몰라 허둥지둥합니다. 시간이 너무 걸리네요.",
            "(이/가) {item}(을/를) 씻다가 바닥에 떨어뜨렸습니다. 3초 룰 적용 안 됩니다!"
        ]
    },
    "볶기": {
        success: [
            "(이/가) 센 불에 {item}(을/를) 볶아냅니다. 고소한 불향이 주방 가득 퍼집니다!",
            "의 화려한 웍질! {item}(이/가) 공중을 날아다니다 팬으로 안착합니다.",
            "(이/가) 적당한 타이밍에 {item}(을/를) 볶아 풍미를 극대화했습니다.",
            "(이/가) {item}(을/를) 볶는 소리가 빗소리처럼 아름답게 들립니다."
        ],
        fail: [
            "(이/가) 딴청을 피우다 {item}(을/를) 새카맣게 태웠습니다. 탄내가 진동합니다!",
            "(이/가) 불 조절에 실패했습니다. {item}(이/가) 기름을 잔뜩 먹어 눅눅합니다.",
            "(이/가) {item}(을/를) 볶는 건지 삶는 건지 모르겠습니다. 물이 흥건하네요."
        ]
    },
    "끓이기": {
        success: [
            "(이/가) {item}(을/를) 넣고 끓입니다. 보글보글 맛있는 소리가 들려옵니다.",
            "(이/가) 육수를 우려냅니다. {item}의 깊은 맛이 우러납니다.",
            "(이/가) 정확한 시간 동안 {item}(을/를) 끓여냈습니다. 국물 맛이 끝내줍니다!",
            "(이/가) {item}(을/를) 끓이자 주방 유리가 김으로 서립니다. 분위기 좋네요."
        ],
        fail: [
            "(이/가) 불 조절에 실패했습니다! {item} 국물이 냄비 밖으로 넘쳐 가스렌지가 엉망입니다!",
            "(이/가) {item}(을/를) 넣고 깜빡 잠들 뻔했습니다. 국물이 다 졸아들어 짭니다.",
            "(이/가) 너무 센 불로 끓여 {item}(이/가) 흐물흐물해져 식감이 사라졌습니다."
        ]
    },
    "삶기": {
        success: [
            "(이/가) {item}(을/를) 알맞게 삶았습니다. 탱글탱글하네요!",
            "(이/가) 끓는 물에 {item}(을/를) 데쳐냈습니다. 식감이 살아있어요."
        ],
        fail: [
            "(이/가) {item}(을/를) 너무 오래 삶아 죽이 되었습니다.",
            "(이/가) {item}(을/를) 덜 익혔습니다. 이가 나갈 것 같이 딱딱하네요."
        ]
    },
    "간하기": {
        success: [
            "의 손맛이 발휘됩니다. {item}에 양념이 기가 막히게 배어들었습니다.",
            "(이/가) {item}(을/를) 넣고 간을 봅니다. 미슐랭 셰프도 울고 갈 밸런스!",
            "(이/가) 황금 비율로 {item} 양념을 제조했습니다. 이것은 마법인가요?",
            "(이/가) 소량의 {item}만으로 요리의 품격을 높였습니다."
        ],
        fail: [
            "의 손이 미끄러졌나요? {item}(을/를) 쏟아버려 맛이 끔찍하게 짜(달)게 변했습니다.",
            "(이/가) {item}(와/과) 다른 양념을 착각했습니다! 맛이 기묘합니다.",
            "(이/가) 간을 보다가 혀를 데었습니다. 당분간 미각을 상실했습니다."
        ]
    },
    "무치기": {
        success: [
            "(이/가) {item}(을/를) 조물조물 무쳐냅니다. 침이 꼴깍 넘어가네요.",
            "의 손끝에서 {item} 무침이 완성됩니다. 어머니의 손맛이 느껴집니다."
        ],
        fail: [
            "(이/가) 힘 조절에 실패해 {item}(이/가) 떡처럼 뭉개졌습니다.",
            "(이/가) {item}(을/를) 무치다가 옷에 양념이 다 튀었습니다. 앞치마를 했어야죠!"
        ]
    },
    "굽기": {
        success: [
            "(이/가) {item}(을/를) 노릇노릇하게 익혀냅니다. 겉바속촉의 정석!",
            "(이/가) {item} 뒤집기 성공! 완벽한 마이야르 반응입니다.",
            "(이/가) 그릴 자국이 선명하게 {item}(을/를) 구워냈습니다. 스테이크 하우스인가요?"
        ],
        fail: [
            "(이/가) 뒤집는 타이밍을 놓쳤습니다. {item}의 한쪽 면이 숯덩이가 되었습니다.",
            "(이/가) {item}(을/를) 굽다가 팬에 눌어붙었습니다. 긁어내도 떨어지지 않아요!",
            "(이/가) 너무 자주 뒤집어 {item} 육즙이 다 빠져 고무타이어가 되었습니다."
        ]
    },
    "튀기기": {
        success: [
            "(이/가) {item}(을/를) 바삭하게 튀겨냅니다. ASMR 방송을 해도 되겠어요.",
            "(이/가) 황금빛으로 {item}(을/를) 튀겼습니다. 색깔이 예술입니다.",
            "(이/가) 신발을 튀겨도 맛있다는 {item} 튀김을 완벽히 해냈습니다."
        ],
        fail: [
            "(이/가) 기름 온도를 못 맞춰 {item}(이/가) 기름을 잔뜩 먹어 느끼합니다.",
            "(이/가) {item}(을/를) 넣자마자 기름이 폭발했습니다! 주방이 난리 났네요."
        ]
    },
    "반죽하기": {
        success: [
            "(이/가) {item}(을/를) 부드럽게 풀어냅니다. 멍울 없이 완벽합니다.",
            "(이/가) {item} 반죽을 찰지게 치댑니다. 쫄깃함이 기대되는군요."
        ],
        fail: [
            "(이/가) {item}(을/를) 반죽하다 그릇을 엎었습니다. 바닥이 밀가루 범벅입니다!",
            "(이/가) 반죽에 {item} 껍질이 들어갔습니다. 식감이 '바삭'하겠네요(안 좋은 의미로)."
        ]
    },
    "풀기": {
        success: [
            "(이/가) {item}(을/를) 곱게 풀어냅니다. 색이 참 곱습니다.",
        ],
        fail: [
            "(이/가) {item}(을/를) 너무 세게 저어 사방팔방 튀었습니다.",
            "(이/가) {item}(을/를) 덜 풀어서 덩어리가 둥둥 떠다닙니다."
        ]
    },
    "섞기": {
        success: [
            "(이/가) 재료와 {item}(을/를) 골고루 섞습니다. 조화로운 맛이 기대됩니다.",
            "(이/가) {item}(을/를) 휘저으며 요리의 농도를 맞춥니다."
        ],
        fail: [
            "(이/가) {item}(을/를) 섞다가 팔이 아파 포기했습니다. 대충 먹죠.",
            "(이/가) 너무 세게 섞어 {item}(이/가) 밖으로 튀어 나갔습니다."
        ]
    },
    "담기": {
        success: [
            "(이/가) {item}(을/를) 예쁘게 그릇에 담아냅니다. 플레이팅이 예술이네요.",
            "(이/가) {item}(을/를) 정갈하게 담았습니다. 보기 좋은 떡이 먹기도 좋죠.",
            "(이/가) 마지막으로 {item}(을/를) 올려 화룡점정을 찍습니다."
        ],
        fail: [
            "(이/가) {item}(을/를) 담다가 손이 미끄러져 엎질렀습니다. 3초 안에 주워담으세요!",
            "(이/가) 플레이팅에 욕심을 부리다 {item}(이/가) 그릇 밖으로 탈출했습니다. 식탁이 더러워졌네요."
        ]
    },
    "따르기": {
        success: [
            "(이/가) {item}(을/를) 흘리지 않고 컵에 따릅니다. 바리스타 같네요.",
            "(이/가) 적당한 양의 {item}(을/를) 부어 맛의 조화를 이룹니다."
        ],
        fail: [
            "(이/가) {item}(을/를) 따르다 손을 떨어 식탁이 한강이 되었습니다.",
            "(이/가) 컵 조준에 실패해 {item}(을/를) 바닥에 쏟았습니다."
        ]
    },
    "식히기": {
        success: [
            "(이/가) {item}(을/를) 잠시 두어 맛이 안정되길 기다립니다. 인내심이 필요하죠.",
            "(이/가) {item}(을/를) 적당한 온도로 식혀 먹기 좋게 만듭니다."
        ],
        fail: [
            "(이/가) {item}(을/를) 식히는 것을 깜빡하고 바로 먹다 입천장이 다 까졌습니다!",
            "(이/가) {item}(을/를) 너무 오래 방치해 차갑게 식어버렸습니다."
        ]
    },
    "말기": { // 신규 추가 (김밥, 계란말이)
        success: [
            "(이/가) {item}(을/를) 능숙하게 말아냅니다.",
            "(이/가) 터진 곳 없이 완벽하게 {item}(을/를) 말았습니다."
        ],
        fail: [
            "(이/가) 힘을 너무 주어 {item}의 옆구리가 터져버렸습니다!",
            "(이/가) {item}(을/를) 말다가 내용물이 다 튀어나왔습니다. 비빔밥인가요?"
        ]
    },
    "갈기": { // 신규 추가 (빙수, 감자전)
        success: [
            "(이/가) {item}(을/를) 곱게 갈아냅니다.",
            "(이/가) {item}(을/를) 정성껏 갈았습니다."
        ],
        fail: [
            "(이/가) {item}(을/를) 갈다가 손가락을 다칠 뻔했습니다. 조심하세요!",
            "(이/가) {item} 덩어리가 그대로 남아있습니다. 씹는 맛이 있겠네요."
        ]
    }
};
