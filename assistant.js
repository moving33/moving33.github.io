(() => {
  // Resolve relative base path so assistant works identically on root & /cases/* pages
  const isSubPage = /\/cases\/[^/]+$/i.test(window.location.pathname.replace(/\\/g, '/'));
  const base = isSubPage ? '../' : '';

  const KB = [
    {
      id: 'ms',
      title: '항공기 복합위협 M&S · XR 분석 플랫폼',
      keywords: ['항공', '시뮬레이션', 'm&s', 'ms', 'xr', 'vr', 'hmd', 'kafka', '카프카', 'postgresql', '모아소프트', '위협', '현재', '지금', '최근'],
      answer:
        '현재 모아소프트 제품개발본부 선임으로 항공기 복합위협 시뮬레이션 과제를 수행 중입니다.\n\n' +
        '• 인프라·데이터: 시뮬레이터 텔레메트리를 Apache Kafka로 비동기 버퍼링하고, 실행 장비 하드웨어 사양에 맞춰 PostgreSQL 저장·조회 구조를 최적화했습니다.\n' +
        '• 분석·XR 연동: 동일 실행 결과를 여러 각도와 시간축으로 검증하는 다중 시점 분석 도구와 조종사 시야(HMD)용 XR 안내 화면을 구현했습니다.\n' +
        '• 성과: 개발한 분석 도구를 실제 연구 검증에 활용했고, I/ITSEC 2025·2026 및 WSC 2026 국제 논문 4편 공동저자로 이어졌습니다.',
      sources: [
        { label: '항공 M&S 상세 보기 →', href: `${base}cases/simulation.html` },
        { label: '국제 논문 4편 보기', href: `${base}index.html#publications` },
      ],
    },
    {
      id: 'traffic',
      title: '초당 40~50만 건 통신망 트래픽 관제',
      keywords: ['트래픽', 'netflow', '넷플로우', 'hdfs', '하둡', 'impala', '임팔라', '40만', '50만', '16대', '오픈소스', '파서', '파싱', 'c언어', 'c', '대용량', 'ix', '정산', 'flownms'],
      answer:
        '서버 1대당 초당 2~3만 건, 총 16대 수집 노드 기준 초당 40~50만 건의 NetFlow 트래픽이 유입되는 대규모 관제 파이프라인을 구축·튜닝했습니다.\n\n' +
        '• 저수준 C 커스터마이징: NetFlow 기반 C 오픈소스의 파싱 로직을 직접 분석·수정해 필요한 필드를 고속 CSV로 변환했습니다.\n' +
        '• 스토리지 튜닝: 가용 하드웨어 사양에 맞춰 Linux 임시 스토리지와 HDFS 파라미터를 최적화했습니다.\n' +
        '• 확장: 후속 IX 트래픽 정산 시스템의 데이터 흐름도·테이블 명세 설계와 HDFS 구축까지 주도했습니다.',
      sources: [
        { label: '트래픽 파이프라인 상세 →', href: `${base}cases/traffic.html` },
      ],
    },
    {
      id: 'forklift',
      title: '지게차 CAN 프로토콜 역분석 및 관제 (PL)',
      keywords: ['지게차', 'can', '캔', '역분석', '시리얼', '프로토콜', 'spring boot', 'jpa', '배터리', '실차', '하드웨어'],
      answer:
        '문서가 부족한 이기종 지게차 환경에서 개발 책임자(PL)로 프로토콜 역분석부터 관제 화면까지 End-to-End로 구현했습니다.\n\n' +
        '• 실차 역분석: 현장 운전자가 전진·후진·제동하는 동안 시리얼 단말의 CAN 메시지 변화를 대조해 모델별 상태 해석 규칙을 도출했습니다.\n' +
        '• 아키텍처·구현: 프로토콜 분석 모듈, Spring Boot · JPA 기반 차량별 데이터베이스와 장비 조회·배터리 현황 관제 UI/UX를 설계·구현했습니다.\n' +
        '• 검증: 실차 시험에서 가동 시간·주행 속도·배터리 데이터 수집을 확인했습니다.',
      sources: [
        { label: '지게차 CAN 상세 →', href: `${base}cases/forklift.html` },
      ],
    },
    {
      id: 'iptv',
      title: '태국 IPTV 상용 서비스 인프라 관제 (PL)',
      keywords: ['iptv', '태국', '도커', 'docker', 'mariadb', '이중화', 'ha', 'sso', 'snmp', '루프백', '오탐', '증설', 'pl', '리더', '총괄'],
      answer:
        '태국 IPTV 운영팀용 상용 관제 인프라의 개발 총괄(PL)을 맡아 구축부터 후속 증설 설계까지 이끌었습니다.\n\n' +
        '• 인프라·고가용성: Java · Spring Boot 관제 서비스를 Docker 컨테이너로 표준화하고, MariaDB 이중화(HA)로 DB 단일 장애점을 제거했습니다.\n' +
        '• 운영 안정화: 기존 운영 계정 SSO 통합 로그인을 구현하고, 루프백 포트 사용률 오류가 고장 통계에 반복 집계되던 오탐을 제외 조치했습니다.\n' +
        '• 확장: 2022–2023년 후속 서버 증설 아키텍처 설계서 작성을 주도했습니다.',
      sources: [
        { label: '태국 IPTV 상세 →', href: `${base}cases/iptv.html` },
      ],
    },
    {
      id: 'publications',
      title: '국제 M&S 학술 논문 4편',
      keywords: ['논문', '학회', 'iitsec', 'i/itsec', 'wsc', '공동저자', '연구', '공군사관학교', 'paper', 'publication'],
      answer:
        '항공기 복합위협 시뮬레이션 데이터 인프라·텔레메트리 통합·분석 도구 구축 경험이 공군사관학교 연구진과의 공동 연구로 이어져 국제 M&S 학회 논문 4편에 공동저자로 참여했습니다.\n\n' +
        '1. I/ITSEC 2026 (ECIT 5) — DRL 기반 항공기 전술 위협 회피 프레임워크\n' +
        '2. I/ITSEC 2026 (HPAE 2) — 시선·생체 지표와 ACMI 텔레메트리 기반 조종사 인지 부하 정량화\n' +
        '3. I/ITSEC 2025 (SIM 7, Paper 25376) — 복합위협 대응·회피 기동 시뮬레이터 환경 구성\n' +
        '4. WSC 2026 — 체류시간 정규화 기반 전자전 복합 RF 위협 평가 프레임워크',
      sources: [
        { label: '논문·R&D 섹션 이동', href: `${base}index.html#publications` },
        { label: 'I/ITSEC 2025 공식 페이지 ↗', href: 'https://iitsec.xcdacademy.com/index.cfm/item/56561', external: true },
      ],
    },
    {
      id: 'rnd',
      title: '국가 R&D 수행 이력 (IRIS 9건)',
      keywords: ['r&d', 'rnd', '국가', '과제', 'iris', 'alara', 'bim', '3d', '건설', '안전모', 'bems', '공조', '제조', 'mes', '발전소'],
      answer:
        'IRIS 범부처통합연구지원시스템 기준 2018년부터 총 9건의 국가 R&D 과제에 참여연구자로 등재되어 있습니다. 주요 직접 개발 과제는 다음과 같습니다:\n\n' +
        '• 항공기 복합 위협 회피 방안 자동추천 (2024–2026, 모아소프트 주관)\n' +
        '• ALARA 3D-BIM 실감형 피폭선량 예측진단 (2022–2023, 한국전력기술 공동 — 3D/VR·관제 일원화 API)\n' +
        '• 화력발전소 위치기반 작업자 안전 모니터링 (2021–2024 — oneM2M 위치 처리·관제 웹)\n' +
        '• 중대 건설재해 빅데이터·ML 안전관리 (2020–2022 — ML 추론 결과 연동 백엔드 API)\n' +
        '• 스마트 제조공정(MES) 비전 자동화 및 임베디드 리눅스 BEMS 공조 최적화 웹',
      sources: [
        { label: '국가 R&D 9건 보기', href: `${base}index.html#publications` },
        { label: '전체 17건 아카이브 →', href: `${base}archive.html` },
      ],
    },
    {
      id: 'ai',
      title: 'AI 워크플로우 & 로컬 LLM 파인튜닝',
      keywords: ['ai', 'llm', '로컬', 'ollama', '파인튜닝', 'fine-tuning', 'gpt', 'gemini', 'claude', 'mcp', 'pdf', '규칙', '에이전트', '워크플로우'],
      answer:
        'AI를 단순 코드 생성기가 아니라 도메인 검증과 팀 생산성 인프라로 활용합니다.\n\n' +
        '• 도메인 우선 설계: 일반 요구사항만 맡긴 AI 설계의 한계를 인지하고, 도메인을 공부한 뒤 핵심 구조와 알고리즘을 직접 검증합니다.\n' +
        '• 로컬 LLM & 파인튜닝: Ollama 기반 로컬 모델 서빙, 파인튜닝 및 Python API 호출 테스트를 수행합니다.\n' +
        '• 팀 표준화: GPT·Gemini·Claude가 동일한 코딩·테스트 기준을 따르도록 공통 지침을 운영하며, 팀 문서 표준화용 PDF→Markdown 및 MCP 변환 도구를 직접 구축해 적용했습니다.',
      sources: [
        { label: '일하는 방식 & AI 보기', href: `${base}index.html#principles` },
      ],
    },
    {
      id: 'career',
      title: '경력 · 학력 · 기술 스택',
      keywords: ['경력', '학력', '연차', '넥스트코어', '스택', '기술', '언어', '누구', '소개', '프로필'],
      answer:
        '약 8년 차(2026.12 기준) Systems & M&S Engineer 오재식입니다.\n\n' +
        '• 경력: 모아소프트 제품개발본부 선임(2025–현재) / 넥스트코어테크놀로지 팀장(2018–2024)\n' +
        '• 학력: 고려사이버대학교 소프트웨어공학과 재학(2025–현재) — 실전 시스템 경험 위에 SW공학 이론을 병행 중입니다.\n' +
        '• 핵심 스택: Python · C/C++ · Java/Spring Boot · JPA · Kafka · HDFS · Apache Impala · PostgreSQL · MariaDB · Docker · CAN/SNMP/NetFlow · XR · Ollama/MCP',
      sources: [
        { label: '경력 및 학력 이동', href: `${base}index.html#career` },
        { label: '전체 17건 아카이브 →', href: `${base}archive.html` },
      ],
    },
    {
      id: 'differentiator',
      title: '다른 8년 차 개발자와 가장 다른 강점',
      keywords: ['차별', '차별화', '강점', '장점', '비교', '경쟁력', '특별', '다른', '8년 차', '왜 뽑', '매력'],
      answer:
        '단순 애플리케이션 구현을 넘어, 시스템 경계 밖의 문제까지 직접 풀어내는 "실전 깊이 + 연구 검증" 조합이 가장 큰 차별점입니다.\n\n' +
        '• 레이어 경계가 없는 문제 해결: 필요하면 C NetFlow 오픈소스 파서를 직접 뜯어 고치고, Linux/HDFS 튜닝·실차 CAN 역분석·Docker/MariaDB HA까지 직접 처리합니다.\n' +
        '• 상용과 연구를 모두 증명: 초당 40~50만 건 상용 트래픽·해외 IPTV PL 경험에 더해, 항공 M&S·XR 플랫폼 성과를 국제 학회 논문 4편(I/ITSEC·WSC)과 국가 R&D 9건으로 입증했습니다.\n' +
        '• 팀 단위의 AI 실무화: Ollama 로컬 모델 서빙·파인튜닝부터 Multi-LLM 공통 코딩 지침·MCP 문서 변환 도구까지 직접 구축해 팀 생산성으로 연결합니다.',
      sources: [
        { label: '대표 사례 4편 보기', href: `${base}index.html#cases` },
        { label: '국제 논문·R&D 보기', href: `${base}index.html#publications` },
      ],
    },
    {
      id: 'role_fit',
      title: '가장 큰 임팩트를 내는 포지션·역할',
      keywords: ['포지션', '역할', '임팩트', '적합', '잘 맞', '어울리', '어떤 팀', '어떤 환경', '기여', '직무', '희망 직무'],
      answer:
        '정해진 스펙의 단순 CRUD 반복보다는, 기술적 불확실성이 큰 과제에서 아키텍처를 설계하고 끝까지 구현하는 역할에서 가장 큰 임팩트를 냅니다.\n\n' +
        '• 최적 역할: Systems & M&S Engineer, 실시간 데이터·관제 아키텍트, 기술 리더(PL) / 시니어 백엔드·인프라 엔지니어, 도메인 특화 AI 워크플로우 구축\n' +
        '• 잘 맞는 조직: 실시간 텔레메트리·시뮬레이션/XR·대용량 파이프라인·하드웨어/IoT 연동·국방/제조/에너지 등 복합 도메인 시스템을 직접 소유하고 고도화하는 팀',
      sources: [
        { label: '핵심 엔지니어링 역량', href: `${base}index.html#capabilities` },
        { label: '연락처로 이동', href: `${base}index.html#contact` },
      ],
    },
    {
      id: 'leadership',
      title: '팀장·PL로서 협업 스타일과 일하는 방식',
      keywords: ['협업', '스타일', '일하는 방식', '리더십', '팀장', '소통', '커뮤니케이션', '동료', '리뷰', '팀 문화', '문화', '일할 때'],
      answer:
        '이전 회사에서 팀장(2018–2024)과 다수의 상용 프로젝트 PL을 맡았고, 현재도 연구진·운영팀과 밀접하게 협업하고 있습니다.\n\n' +
        '• 기준과 구조로 팀을 돕는 스타일: 개인기에 의존하기보다 Multi-LLM 공통 코딩·테스트 지침, PDF→Markdown/MCP 변환기처럼 팀 전체의 반복 비용을 줄이는 표준을 먼저 만듭니다.\n' +
        '• 현장에서 답을 찾는 소통: 운영팀 오탐 이슈(IPTV 루프백), 현장 운전자 실차 대조(지게차 CAN)처럼 이해관계자 현장에 직접 들어가 요구사항과 원인을 맞추는 편입니다.\n' +
        '• 끝까지 책임지는 오너십: 설계 문서·구현·인프라 배포·증설 설계까지 경계를 가리지 않고 마무리합니다.',
      sources: [
        { label: '일하는 방식 보기', href: `${base}index.html#principles` },
        { label: '태국 IPTV PL 사례 →', href: `${base}cases/iptv.html` },
      ],
    },
    {
      id: 'adaptability',
      title: '낯선 도메인에 빠르게 적응하는 비결',
      keywords: ['낯선', '도메인', '적응', '비결', '빠르게', '전환', '다양한', '새로운', '온보딩', '어떻게 배'],
      answer:
        '통신망, IPTV, 지게차 CAN, 발전소·건설 안전, 항공 M&S·XR까지 도메인은 달랐지만 본질은 같습니다 — "현장 데이터가 생성되어 저장·분석·운영 화면으로 이어지는 시스템 흐름을 구조화하는 일"입니다.\n\n' +
        '• 1단계(현장·원천 데이터 확인): 문서가 부족하면 실차 CAN 패킷을 직접 찍어 역분석하고, 오픈소스 병목이 있으면 C 소스를 직접 열어 구조를 파악합니다.\n' +
        '• 2단계(도메인 선학습 후 검증): AI에게 막연히 설계를 맡기기 전에 도메인 용어와 제약을 먼저 학습해 검증 기준을 세운 뒤 구현 속도를 끌어올립니다.',
      sources: [
        { label: '지게차 CAN 역분석 →', href: `${base}cases/forklift.html` },
        { label: '전체 17건 아카이브 →', href: `${base}archive.html` },
      ],
    },
    {
      id: 'study_motivation',
      title: '실무와 SW공학과 학업을 병행하는 이유',
      keywords: ['학업', '병행', '이유', '왜', '고려사이버', '대학교', '대학', '공부', '재학', 'sw공학', '소프트웨어공학'],
      answer:
        '현장에서 7년 넘게 대규모 시스템과 다양한 언어를 다루며 실전 감각을 쌓았지만, 아키텍처 의사결정 비중이 커질수록 경험에만 의존하지 않고 소프트웨어공학 이론과 정형화된 설계 원칙으로 기반을 단단히 묶어야 한다고 판단했습니다.\n\n' +
        '• 2025년 고려사이버대학교 소프트웨어공학과에 입학해 실무와 학업을 병행 중입니다.\n' +
        '• 단순히 학위 취득이 아니라, 팀 설계 기준 수립·문서화·AI 코드 검증 체계를 더 정교하게 다듬는 실무 시너지로 이어가고 있습니다.',
      sources: [
        { label: '경력 및 학력 보기', href: `${base}index.html#career` },
      ],
    },
    {
      id: 'troubleshooting',
      title: '주요 트러블슈팅 & 운영 안정화',
      keywords: ['트러블슈팅', '장애', '해결', '문제', '어려웠던', '최적화', '성능', '병목', 'timeout', '연결 풀'],
      answer:
        '현장 제약과 운영 이슈를 끝까지 추적해 해결한 대표 사례들입니다.\n\n' +
        '• 초당 40~50만 건 트래픽 병목: C NetFlow 오픈소스 파싱부 직접 수정 + Linux 임시 스토리지·HDFS 파라미터 튜닝\n' +
        '• 문서 없는 이기종 지게차: 현장 운전자와 실차 주행 대조로 CAN 프로토콜 역분석\n' +
        '• 상용 IPTV 오탐: 루프백 포트 사용률 오류가 고장 통계에 반복 집계되는 원인을 찾아 관제 대상 제외 조치\n' +
        '• 실내 공기질 타임아웃: 요청 시간 초과 원인을 추적해 DB 커넥션 풀 설정 조정',
      sources: [
        { label: '트래픽 튜닝 사례 →', href: `${base}cases/traffic.html` },
        { label: 'IPTV 운영 사례 →', href: `${base}cases/iptv.html` },
      ],
    },
    {
      id: 'contact',
      title: '채용·포지션 제안 · 조건 문의',
      keywords: ['연락', '이메일', '메일', '채용', '면접', '인터뷰', '이직', '협업', '연봉', '처우', '입사', '합류', '시기', '스카우트', '제안', '헤드헌터', '리크루터', 'contact', 'email'],
      answer:
        '구체적인 포지션 제안, 처우·합류 가능 시기, 기술 인터뷰 일정 등 공개 페이지에 담기 어려운 내용은 아래 이메일로 편하게 연락 주시면 성실히 검토 후 회신드리겠습니다.\n\n' +
        '• Email: moving5254@gmail.com\n' +
        '• 관심 영역: M&S·실시간 데이터·XR 플랫폼, 대용량 관제 아키텍처, 시니어 시스템·AI 엔지니어',
      sources: [
        { label: '이메일 보내기', href: 'mailto:moving5254@gmail.com' },
        { label: '연락처 섹션 이동', href: `${base}index.html#contact` },
      ],
    },
  ];

  const SUGGESTIONS = [
    '다른 8년 차 개발자와 가장 다른 강점은?',
    '어떤 포지션·역할에서 가장 큰 임팩트를 내나요?',
    '팀장·PL로서 협업 스타일과 일하는 방식은?',
    '낯선 도메인에 빠르게 적응하는 비결은?',
    '실무와 SW공학과 학업을 병행하는 이유는?',
  ];

  const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const matchesKeyword = (q, kw) => {
    // Use strict word boundaries for short ASCII tokens so "c" doesn't match "chicken" or "abc"
    if (/^[a-z0-9+&/.-]+$/i.test(kw) && kw.length <= 3) {
      const re = new RegExp(`(?:^|[\\s,./?!·()\\[\\]-])${escapeRegex(kw)}(?:$|[\\s,./?!·()\\[\\]-])`, 'i');
      return re.test(q);
    }
    return q.includes(kw);
  };

  const queryKB = (raw) => {
    const trimmed = raw.trim();
    const q = trimmed.toLowerCase();
    if (!q) return null;

    // 1. Natural greetings & thanks
    if (/^(안녕|안녕하세요|하이|반가워|반갑습니다|hello|hi|hey)\b/i.test(q) && q.length <= 16) {
      return {
        title: '인사',
        answer:
          '안녕하세요! 오재식(JaeSik Oh)의 포트폴리오 어시스턴트입니다.\n' +
          '경력·아키텍처·국제 논문·국가 R&D·AI 워크플로우 중 궁금한 주제를 편하게 물어보시거나 아래 추천 질문을 눌러보세요.',
        sources: [],
      };
    }

    if (/(고마워|감사합니다|감사해요|thanks|thank you)/i.test(q) && q.length <= 24) {
      return {
        title: '감사',
        answer: '도움이 되셨다니 다행입니다! 더 궁금한 프로젝트나 기술 스택이 있으면 언제든 물어보세요.',
        sources: [],
      };
    }

    // 1.5 Easter egg: age / birth year (88 Seoul Olympics)
    if (/(몇\s*살|나이|몇\s*년생|출생|생년|무슨\s*띠|how\s+old|\bage\b|\bbirth)/i.test(q)) {
      return {
        title: '출생연도 이스터 에그',
        answer:
          '88 서울올림픽 베이비입니다. 🐯🏅\n' +
          '(개발 경력 약 8년 차 · 현역 시스템 엔지니어)',
        sources: [
          { label: '경력 및 학력 보기', href: `${base}index.html#career` },
        ],
      };
    }

    // 2. Score against verified portfolio KB
    let best = null;
    let bestScore = 0;

    KB.forEach((item) => {
      let score = 0;
      item.keywords.forEach((kw) => {
        if (matchesKeyword(q, kw)) {
          score += kw.length >= 3 ? 4 : 3;
        }
      });
      if (q.includes(item.title.toLowerCase())) score += 5;
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    });

    if (best && bestScore >= 3) {
      return best;
    }

    // 3. Honest out-of-scope / nonsense response (zero hallucination!)
    const preview = trimmed.length > 26 ? `${trimmed.slice(0, 26)}…` : trimmed;
    return {
      title: '범위 밖 질문',
      answer:
        `"${preview}" 내용은 제 포트폴리오 지식 범위 밖의 질문입니다.\n` +
        '없는 내용을 지어내지 않도록 오재식 님의 검증된 경력·프로젝트·논문·국가 R&D 근거 안에서만 답변하도록 제한되어 있어요.\n\n' +
        '아래 주제로 물어보시면 바로 정리해 드릴게요:\n' +
        '• 차별화 강점 / 적합 포지션 / 팀장·PL 협업 스타일 / 학업 병행 이유\n' +
        '• 항공 M&S·XR / 40~50만 건 트래픽(C·HDFS) / 지게차 CAN / 태국 IPTV\n' +
        '• 국제 논문 4편 / 국가 R&D 9건 / 로컬 LLM 파인튜닝 / 채용·면접 문의',
      sources: [
        { label: '대표 사례 보기', href: `${base}index.html#cases` },
        { label: '전체 17건 아카이브 →', href: `${base}archive.html` },
      ],
    };
  };

  // Inject UI into body
  const launcher = document.createElement('button');
  launcher.type = 'button';
  launcher.className = 'ai-launcher';
  launcher.setAttribute('aria-expanded', 'false');
  launcher.setAttribute('aria-controls', 'ai-drawer');
  launcher.setAttribute('aria-label', 'Ask JaeSik AI 어시스턴트 열기');
  launcher.innerHTML =
    '<span class="ai-launcher-dot" aria-hidden="true"></span>' +
    '<span class="ai-launcher-label">Ask JaeSik AI</span>' +
    '<span class="ai-launcher-pill">Shell</span>' +
    '<span class="ai-launcher-orb-icon" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>' +
        '<path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>' +
      '</svg>' +
    '</span>';

  const drawer = document.createElement('section');
  drawer.id = 'ai-drawer';
  drawer.className = 'ai-drawer';
  drawer.setAttribute('aria-label', 'JaeSik AI 포트폴리오 어시스턴트');
  drawer.innerHTML = `
    <header class="ai-drawer-head">
      <div class="ai-drawer-title">
        <strong>Ask JaeSik AI</strong>
        <span>Verified Career KB · Zero-Hallucination</span>
      </div>
      <div class="ai-head-controls">
        <div class="ai-mode-tabs" role="tablist" aria-label="어시스턴트 모드">
          <button class="ai-mode-btn is-active" type="button" role="tab" aria-selected="true" data-ai-mode="chat">Chat</button>
          <button class="ai-mode-btn" type="button" role="tab" aria-selected="false" data-ai-mode="shell">&gt;_ Shell</button>
        </div>
        <button class="ai-close-btn" type="button" aria-label="닫기" data-ai-close>&times;</button>
      </div>
    </header>

    <div class="ai-pane" data-pane="chat">
      <div class="ai-messages" data-chat-messages></div>
      <div class="ai-suggestions" data-chat-suggestions></div>
      <form class="ai-input-row" data-chat-form>
        <input class="ai-input" type="text" placeholder="적합 포지션, 협업 스타일, 차별화 강점 등을 물어보세요..." autocomplete="off" data-chat-input>
        <button class="ai-send-btn" type="submit">전송</button>
      </form>
    </div>

    <div class="ai-pane shell-pane" data-pane="shell" hidden>
      <div class="shell-output" data-shell-output></div>
      <div class="shell-quick-cmds" data-shell-quick>
        <button class="shell-cmd-chip shell-cmd-chip--highlight" type="button" data-shell-cmd="local-llm">local-llm</button>
        <button class="shell-cmd-chip" type="button" data-shell-cmd="neofetch">neofetch</button>
        <button class="shell-cmd-chip" type="button" data-shell-cmd="git log">git log</button>
        <button class="shell-cmd-chip" type="button" data-shell-cmd="telemetry">htop</button>
        <button class="shell-cmd-chip" type="button" data-shell-cmd="tree">tree</button>
        <button class="shell-cmd-chip" type="button" data-shell-cmd="help">help</button>
        <button class="shell-cmd-chip" type="button" data-shell-cmd="uptime">uptime</button>
      </div>
      <form class="shell-input-row" data-shell-form>
        <span class="shell-prompt-tag" data-shell-prompt>guest@jaesik:~$</span>
        <input class="shell-input" type="text" placeholder="neofetch, git log, local-llm, ls -la ..." autocomplete="off" spellcheck="false" data-shell-input>
      </form>
    </div>
  `;

  document.body.appendChild(launcher);
  document.body.appendChild(drawer);

  // Elements
  const modeBtns = drawer.querySelectorAll('[data-ai-mode]');
  const panes = drawer.querySelectorAll('[data-pane]');
  const closeBtn = drawer.querySelector('[data-ai-close]');
  const chatMessages = drawer.querySelector('[data-chat-messages]');
  const chatSuggestions = drawer.querySelector('[data-chat-suggestions]');
  const chatForm = drawer.querySelector('[data-chat-form]');
  const chatInput = drawer.querySelector('[data-chat-input]');
  const shellOutput = drawer.querySelector('[data-shell-output]');
  const shellForm = drawer.querySelector('[data-shell-form]');
  const shellInput = drawer.querySelector('[data-shell-input]');
  const shellPrompt = drawer.querySelector('[data-shell-prompt]');
  const shellQuick = drawer.querySelector('[data-shell-quick]');

  let isOpen = false;
  let currentMode = 'chat';
  let llmActive = false;
  const cmdHistory = [];
  let historyIdx = -1;

  const setOpen = (open) => {
    isOpen = open;
    drawer.classList.toggle('is-open', open);
    launcher.setAttribute('aria-expanded', String(open));
    if (open) {
      setTimeout(() => {
        (currentMode === 'chat' ? chatInput : shellInput).focus();
      }, 60);
    }
  };

  const setMode = (mode) => {
    currentMode = mode;
    drawer.classList.toggle('is-shell', mode === 'shell');
    modeBtns.forEach((btn) => {
      const active = btn.dataset.aiMode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    panes.forEach((pane) => {
      pane.hidden = pane.dataset.pane !== mode;
    });
    if (isOpen) {
      setTimeout(() => (mode === 'chat' ? chatInput : shellInput).focus(), 40);
    }
  };

  launcher.addEventListener('click', () => setOpen(!isOpen));
  closeBtn.addEventListener('click', () => setOpen(false));
  modeBtns.forEach((btn) => btn.addEventListener('click', () => setMode(btn.dataset.aiMode)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) setOpen(false);
  });

  // Streaming helper
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const streamText = (el, fullText, onDone) => {
    if (reducedMotion) {
      el.textContent = fullText;
      if (onDone) onDone();
      return;
    }
    let idx = 0;
    const step = Math.max(4, Math.ceil(fullText.length / 26));
    const timer = setInterval(() => {
      idx += step;
      el.textContent = fullText.slice(0, idx);
      if (el.parentElement) el.parentElement.scrollTop = el.parentElement.scrollHeight;
      if (idx >= fullText.length) {
        clearInterval(timer);
        if (onDone) onDone();
      }
    }, 16);
  };

  // ---- Chat Mode ----
  const appendChatMsg = (role, text, sources, animate = false) => {
    const bubble = document.createElement('div');
    bubble.className = `ai-msg ai-msg--${role}`;
    const body = document.createElement('div');
    bubble.appendChild(body);
    chatMessages.appendChild(bubble);

    const attachSources = () => {
      if (sources && sources.length) {
        const box = document.createElement('div');
        box.className = 'ai-msg-sources';
        sources.forEach((s) => {
          const a = document.createElement('a');
          a.className = 'ai-source-link';
          a.href = s.href;
          a.textContent = s.label;
          if (s.external) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          } else if (s.href.includes('#')) {
            a.addEventListener('click', () => {
              if (window.innerWidth < 768) setOpen(false);
            });
          }
          box.appendChild(a);
        });
        bubble.appendChild(box);
      }
      chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    if (animate) {
      streamText(body, text, attachSources);
    } else {
      body.textContent = text;
      attachSources();
    }
  };

  // Init welcome + suggestion chips
  appendChatMsg(
    'bot',
    '안녕하세요! 면접관·헤드헌터분들이 자주 궁금해하시는 적합 포지션, 협업 스타일, 차별화 강점부터 프로젝트 세부 사항까지 검증된 경력 근거로 답해 드립니다.\n(우측 상단 [>_ Shell] 탭에서는 CLI · local-llm 체험도 가능합니다.)'
  );

  SUGGESTIONS.forEach((q) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'ai-chip';
    chip.textContent = q;
    chip.addEventListener('click', () => handleChatSubmit(q));
    chatSuggestions.appendChild(chip);
  });

  const handleChatSubmit = (question) => {
    const text = question.trim();
    if (!text) return;
    appendChatMsg('user', text);
    const res = queryKB(text);
    appendChatMsg('bot', res.answer, res.sources, true);
  };

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = '';
    handleChatSubmit(val);
  });

  // ---- Virtual Web Shell Mode ----
  const addShellLine = (text, cls = '', sources = null, animate = false) => {
    const wrap = document.createElement('div');
    wrap.className = `shell-line ${cls}`.trim();
    shellOutput.appendChild(wrap);

    const finish = () => {
      if (sources && sources.length) {
        const bar = document.createElement('div');
        bar.className = 'shell-source-bar';
        sources.forEach((s) => {
          const a = document.createElement('a');
          a.href = s.href;
          a.textContent = `[source: ${s.label}]`;
          if (s.external) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          }
          bar.appendChild(a);
        });
        wrap.appendChild(bar);
      }
      shellOutput.scrollTop = shellOutput.scrollHeight;
    };

    if (animate) {
      const span = document.createElement('span');
      wrap.appendChild(span);
      streamText(span, text, finish);
    } else {
      wrap.textContent = text;
      finish();
    }
  };

  let activeShellTimer = null;

  const stopShellTimer = () => {
    if (activeShellTimer) {
      clearInterval(activeShellTimer);
      activeShellTimer = null;
    }
  };

  const addShellHTML = (html) => {
    const pre = document.createElement('pre');
    pre.className = 'shell-pre';
    pre.innerHTML = html;
    shellOutput.appendChild(pre);
    shellOutput.scrollTop = shellOutput.scrollHeight;
    return pre;
  };

  const setShellPromptMode = (isLlm) => {
    llmActive = isLlm;
    shellPrompt.textContent = isLlm ? 'local-llm >' : 'guest@jaesik:~$';
    shellPrompt.classList.toggle('shell-prompt-tag--llm', isLlm);
    shellInput.placeholder = isLlm
      ? '에이전트에게 질문 입력... (종료: exit)'
      : 'neofetch, git log, local-llm, ls -la ...';
  };

  const printBootBanner = () => {
    addShellHTML(
      '<span class="t-blue"> ╦┌─┐┌─┐╔═╗┬┬┌  ╔═╗┬ ┬</span>   <span class="t-bold">Systems &amp; M&amp;S Shell</span> <span class="t-muted">v2.5</span>\n' +
      '<span class="t-blue"> ║├─┤├┤ ╚═╗│├┴┐ ║ ║├─┤</span>   <span class="t-muted">static-sandbox · 0ms RAG</span>\n' +
      '<span class="t-blue">╚╝┴ ┴└─┘╚═╝┴┴ ┴ ╚═╝┴ ┴</span>   <span class="t-muted">17 projects · 4 papers · 9 R&amp;D</span>'
    );
    addShellLine("Try 'neofetch', 'git log', 'htop', 'ls -la', or run 'local-llm' to chat.", 'shell-line--muted');
  };

  printBootBanner();

  const renderNeofetch = () => {
    addShellHTML(
      '<span class="t-blue">         ^         </span>  <span class="t-bold">jaesik</span><span class="t-muted">@</span><span class="t-blue">systems-arch</span>\n' +
      '<span class="t-blue">        / \\        </span>  <span class="t-muted">────────────────────────────────────</span>\n' +
      '<span class="t-blue">       /| |\\       </span>  <span class="t-blue">Role</span>     : Systems &amp; M&amp;S Engineer (8y)\n' +
      '<span class="t-blue">     _/ | | \\_     </span>  <span class="t-blue">Host</span>     : MOASOFT · Product R&amp;D\n' +
      '<span class="t-blue">   _/  /| |\\  \\_   </span>  <span class="t-blue">Stack</span>    : Python · C/C++ · Java/Spring\n' +
      '<span class="t-blue">  |___/ | | \\___|  </span>  <span class="t-blue">Traffic</span>  : 400K–500K flows/s (16N HDFS)\n' +
      '<span class="t-blue">      \\_| |_/      </span>  <span class="t-blue">Papers</span>   : <span class="t-green">I/ITSEC (3) · WSC (1)</span>\n' +
      '<span class="t-blue">    _/ /| |\\ \\_    </span>  <span class="t-blue">R&amp;D</span>      : IRIS 9 National Projects\n' +
      '<span class="t-blue">  /__/</span><span class="t-amber">|_| |_|</span><span class="t-blue">\\__\\  </span>  <span class="t-blue">AI/LLM</span>   : Ollama · Fine-tuning · MCP\n' +
      '<span class="t-muted">    [M&amp;S · XR]     </span>  <span class="t-blue">Edu</span>      : Korea Cyber Univ. · SW Engineering'
    );
  };

  const runTelemetryMonitor = () => {
    stopShellTimer();
    const pre = addShellHTML('');
    let ticks = 0;
    const bar = (pct) => {
      const filled = Math.round((pct / 100) * 14);
      return '█'.repeat(filled) + '░'.repeat(14 - filled);
    };
    const update = () => {
      const flows = 445000 + Math.floor(Math.random() * 48000);
      const flowPct = Math.round((flows / 520000) * 100);
      const kafkaMs = (3.4 + Math.random() * 1.6).toFixed(1);
      const kafkaPct = 58 + Math.floor(Math.random() * 14);
      const pgPct = 42 + Math.floor(Math.random() * 12);
      const status = ticks < 12 ? '<span class="t-green">LIVE</span>' : '<span class="t-muted">PAUSED</span>';
      pre.innerHTML =
        `<span class="t-bold">SYSTEM TELEMETRY MONITOR</span>  [${status}]  <span class="t-muted">sample #${ticks + 1}/13</span>\n` +
        `<span class="t-muted">─────────────────────────────────────────────────────────</span>\n` +
        `<span class="t-blue">FLOW-NMS 16-NODE</span>  ${flows.toLocaleString().padStart(7, ' ')}/s  [${bar(flowPct)}] ${flowPct}%\n` +
        `<span class="t-green">KAFKA M&amp;S STREAM</span>  ${kafkaMs.padStart(6, ' ')} ms  [${bar(kafkaPct)}] ${kafkaPct}%\n` +
        `<span class="t-amber">POSTGRESQL TUNED</span>  optimal   [${bar(pgPct)}] ${pgPct}%\n` +
        `<span class="t-purple">CAN · SNMP · XR </span>  active    [████████████░░] 86%`;
      shellOutput.scrollTop = shellOutput.scrollHeight;
      ticks += 1;
      if (ticks >= 13) stopShellTimer();
    };
    update();
    if (!reducedMotion) {
      activeShellTimer = setInterval(update, 300);
    }
  };

  const runHoopEasterEgg = (instant = false) => {
    stopShellTimer();
    const pre = addShellHTML('');
    const poses = [
      { head: ' o ', arm: '/|\\', leg: '/ \\', dust: '·', hoopTop: '╭─╮', hoopBot: '╰─╯' },
      { head: ' o ', arm: ' |\\', leg: ' /\\', dust: '°', hoopTop: '╭·╮', hoopBot: '╰·╯' },
      { head: ' o ', arm: '/|\\', leg: '/ >', dust: '·', hoopTop: '╭─╮', hoopBot: '╰─╯' },
      { head: ' o ', arm: ' |\\', leg: '< \\', dust: ' ', hoopTop: '╭·╮', hoopBot: '╰·╯' },
    ];
    const trackWidth = 38;
    const totalFrames = 22;

    const renderFrame = (frame, done) => {
      const x = Math.min(20, frame);
      const pad = ' '.repeat(x);
      const dustPad = x > 1 ? ' '.repeat(x - 1) : '';
      const pose = poses[frame % poses.length];
      const dustChar = x > 1 ? `<span class="t-muted">${pose.dust}</span>` : '';
      const trail = '·'.repeat(Math.max(0, x));
      const ahead = '─'.repeat(Math.max(0, trackWidth - x - 9));
      const rings =
        '<span class="t-blue">o</span><span class="t-bold">o</span><span class="t-red">o</span>' +
        '  <span class="t-muted">SEOUL \'88 · JAMSIL</span>\n' +
        '<span class="t-amber"> o</span><span class="t-green">o</span>' +
        '   <span class="t-muted">hoop-kid.sh</span>';

      const footer = done
        ? '\n<span class="t-bold">88 서울올림픽 베이비입니다.</span> 🐯🏅\n' +
          '<span class="t-muted">(개발 경력 약 8년 차 · 현역 시스템 엔지니어)</span>'
        : '\n<span class="t-muted">rolling...</span>';

      pre.innerHTML =
        rings + '\n\n' +
        `${pad}<span class="t-bold">${pose.head}</span>\n` +
        `${pad}<span class="t-blue">${pose.arm}</span><span class="t-muted">──</span><span class="t-amber">${pose.hoopTop}</span>\n` +
        `${dustPad}${dustChar}<span class="t-blue">${pose.leg}</span>  <span class="t-amber">${pose.hoopBot}</span>\n` +
        `<span class="t-muted">${trail}═════════${ahead}</span>\n` +
        footer;
      shellOutput.scrollTop = shellOutput.scrollHeight;
    };

    if (instant || reducedMotion) {
      renderFrame(14, true);
      return;
    }

    let step = 0;
    renderFrame(0, false);
    activeShellTimer = setInterval(() => {
      step += 1;
      const done = step >= totalFrames;
      renderFrame(step, done);
      if (done) stopShellTimer();
    }, 95);
  };

  const launchLocalLlm = (instant = false) => {
    stopShellTimer();
    const pre = addShellHTML('');
    const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

    const finish = () => {
      pre.innerHTML =
        '<span class="t-muted">pulling manifest ... done</span>\n' +
        '<span class="t-blue">pulling jaesik-career:8y</span>  [████████████████████] <span class="t-green">100%</span>\n' +
        '<span class="t-muted">verifying verified-rag-index (17 projects · 4 papers · 9 R&amp;D)... OK</span>\n' +
        '<span class="t-green">[ready] local-llm grounded agent started.</span> <span class="t-muted">(종료: exit)</span>\n' +
        '<span class="t-blue">질문을 입력해 보세요. 예: "초당 40만 건 트래픽", "파인튜닝", "M&amp;S 역할"</span>';
      shellOutput.scrollTop = shellOutput.scrollHeight;
      setShellPromptMode(true);
    };

    if (instant || reducedMotion) {
      finish();
      return;
    }

    let step = 0;
    const total = 14;
    activeShellTimer = setInterval(() => {
      step += 1;
      const pct = Math.min(100, Math.round((step / total) * 100));
      const filled = Math.round((pct / 100) * 20);
      const barStr = '█'.repeat(filled) + '░'.repeat(20 - filled);
      const spin = frames[step % frames.length];
      pre.innerHTML =
        `<span class="t-muted">pulling manifest ${spin}</span>\n` +
        `<span class="t-blue">pulling jaesik-career:8y</span>  [${barStr}] ${String(pct).padStart(3, ' ')}%`;
      shellOutput.scrollTop = shellOutput.scrollHeight;
      if (step >= total) {
        stopShellTimer();
        finish();
      }
    }, 55);
  };

  const runShellCommand = (raw, opts = {}) => {
    const cmd = raw.trim();
    if (!cmd) return;
    stopShellTimer();
    cmdHistory.unshift(cmd);
    historyIdx = -1;

    const promptPrefix = llmActive ? 'local-llm > ' : 'guest@jaesik:~$ ';
    addShellLine(promptPrefix + cmd, 'shell-line--cmd');

    const lower = cmd.toLowerCase();

    if (llmActive) {
      if (lower === 'exit' || lower === 'quit' || lower === '/bye') {
        addShellLine('[ollama] session closed. returned to shell.', 'shell-line--muted');
        setShellPromptMode(false);
        return;
      }
      if (lower === 'clear') {
        shellOutput.innerHTML = '';
        addShellLine('[local-llm] grounded RAG session active. (type "exit" to leave)', 'shell-line--success');
        return;
      }
      const res = queryKB(cmd);
      addShellLine(res.answer, '', res.sources, true);
      return;
    }

    if (lower === 'help') {
      addShellHTML(
        '<span class="t-bold">Core Commands</span>\n' +
        '  <span class="t-blue">local-llm</span>          Launch Ollama-style grounded AI agent\n' +
        '  <span class="t-blue">neofetch</span> / <span class="t-blue">whoami</span>   Engineer ASCII card &amp; career specs\n' +
        '  <span class="t-blue">git log</span>            8-year career commit graph\n' +
        '  <span class="t-blue">htop</span> / <span class="t-blue">telemetry</span>   Live ASCII throughput &amp; M&amp;S monitor\n' +
        '  <span class="t-blue">tree</span>               17 projects in 4 domain branches\n' +
        '  <span class="t-blue">cat papers</span>         4 international M&amp;S papers\n' +
        '  <span class="t-blue">cat rnd</span>            9 IRIS National R&amp;D projects\n' +
        '  <span class="t-blue">ls -la</span>             List workspace &amp; hidden files\n' +
        '  <span class="t-blue">uptime</span>             System origin &amp; career uptime\n' +
        '  <span class="t-blue">ping</span> / <span class="t-blue">contact</span>     Copy email &amp; show contact info\n' +
        '  <span class="t-blue">theme dark|light</span>   Switch site color theme · <span class="t-blue">clear</span>'
      );
      return;
    }

    if (lower === 'clear') {
      shellOutput.innerHTML = '';
      printBootBanner();
      return;
    }

    if (lower === 'neofetch' || lower === 'whoami') {
      renderNeofetch();
      return;
    }

    if (lower === 'telemetry' || lower === 'top' || lower === 'htop') {
      runTelemetryMonitor();
      return;
    }

    if (lower === 'git log' || lower === 'git log --oneline' || lower === 'git') {
      addShellHTML(
        '<span class="t-amber">* a26c9f1</span> <span class="t-green">(HEAD -> main, 2026)</span> feat(m&amp;s): I/ITSEC 2026 (2) · WSC 2026 co-author\n' +
        '<span class="t-amber">* 9d42b10</span> <span class="t-muted">(2025)</span> feat(xr): Aircraft threat-avoidance sim, Kafka/PG &amp; XR HMD\n' +
        '<span class="t-amber">* 8c11e3a</span> <span class="t-muted">(2025)</span> chore(edu): Enrolled in Korea Cyber Univ. SW Engineering\n' +
        '<span class="t-amber">* 6f80a22</span> <span class="t-muted">(2022–2023)</span> feat(r&amp;d): ALARA 3D-BIM · Power plant safety · IPTV scale-out\n' +
        '<span class="t-amber">* 5a31d09</span> <span class="t-muted">(2021)</span> feat(pl): Forklift CAN reverse-engineering (Spring Boot/JPA)\n' +
        '<span class="t-amber">* 3e77c41</span> <span class="t-muted">(2020)</span> feat(pl): Thailand IPTV NMS (Docker · MariaDB HA · SSO)\n' +
        '<span class="t-amber">* 1b04f88</span> <span class="t-muted">(2018–2019)</span> perf(net): C NetFlow parser &amp; 400K–500K/s HDFS tuning'
      );
      return;
    }

    if (lower === 'tree') {
      addShellHTML(
        '<span class="t-blue">portfolio/</span> (17 projects · 4 domains)\n' +
        '├── <span class="t-blue">01_ms_simulation/</span> (3)\n' +
        '│   ├── 항공기 복합위협 시뮬레이션 &amp; XR <span class="t-green">[Featured]</span>\n' +
        '│   ├── ALARA 3D-BIM 실감형 피폭선량 진단 <span class="t-muted">[R&amp;D]</span>\n' +
        '│   └── 열차 제어 시험용 계측 (Java · C++ · MySQL)\n' +
        '├── <span class="t-blue">02_network_infra/</span> (4)\n' +
        '│   ├── 통신망 트래픽 관제 40~50만/s <span class="t-green">[Featured]</span>\n' +
        '│   ├── 태국 IPTV 인프라 관제 PL <span class="t-green">[Featured]</span>\n' +
        '│   ├── IX 트래픽 정산 · 국방광대역통합망 BTL 1.5\n' +
        '├── <span class="t-blue">03_field_iot_bems/</span> (6)\n' +
        '│   ├── 지게차 CAN 역분석 관제 PL <span class="t-green">[Featured]</span>\n' +
        '│   └── 발전소 안전 · 철도 신호 · 공기질 · 스마트 제조(YOLOv5) · BEMS\n' +
        '└── <span class="t-blue">04_web_ai_api/</span> (4)\n' +
        '    └── 건설 안전 ML API · 공항 얼굴등록 · 뮤즈(AWS/Node) · 이미지 인식'
      );
      return;
    }

    if (lower === 'ls -la' || lower === 'ls -al' || lower === 'll') {
      addShellHTML(
        '<span class="t-muted">total 42</span>\n' +
        'drwxr-xr-x  jaesik  staff   <span class="t-blue">cases/</span>         <span class="t-muted"># 4 featured architecture deep-dives</span>\n' +
        '-rw-r--r--  jaesik  staff   papers.md      <span class="t-muted"># I/ITSEC 2025·2026 &amp; WSC 2026</span>\n' +
        '-rw-r--r--  jaesik  staff   rnd.json       <span class="t-muted"># 9 IRIS National R&amp;D projects</span>\n' +
        '-rw-r--r--  jaesik  staff   stack.yml      <span class="t-muted"># Python · C/C++ · Java · Kafka · HDFS</span>\n' +
        '-rw-------  jaesik  staff   <span class="t-amber">.philosophy</span>    <span class="t-muted"># try: cat .philosophy</span>'
      );
      return;
    }

    if (lower === 'cat .philosophy' || lower === 'cat readme' || lower === 'cat readme.md') {
      addShellHTML(
        '<span class="t-amber">[.philosophy]</span>\n' +
        '1. 문서가 없으면 현장에 나가 신호를 직접 역분석한다.\n' +
        '2. 오픈소스도 병목이 있으면 C 레벨까지 열어 직접 고친다.\n' +
        '3. AI에게 막연히 맡기지 않는다 — 도메인을 이해하고 구조를 검증하는 눈이 먼저다.'
      );
      return;
    }

    if (lower.startsWith('sudo')) {
      if (lower.includes('rm')) {
        addShellLine('[guard] Permission denied: 16-node HDFS cluster & career history are write-protected.', 'shell-line--accent');
      } else {
        addShellLine('guest is not in the sudoers file. This incident will be reported to moving5254@gmail.com :)', 'shell-line--muted');
      }
      return;
    }

    if (lower.startsWith('ping') || lower === 'contact' || lower === 'email') {
      if (navigator.clipboard) {
        navigator.clipboard.writeText('moving5254@gmail.com').catch(() => {});
      }
      addShellHTML(
        'PING <span class="t-blue">moving5254@gmail.com</span>: 56 data bytes\n' +
        '64 bytes: icmp_seq=0 ttl=64 time=<span class="t-green">0.42 ms</span>  — Open to M&amp;S · Systems · AI roles\n' +
        '<span class="t-green">✓ moving5254@gmail.com copied to clipboard.</span>'
      );
      return;
    }

    if (lower === 'ls projects' || lower === 'ls') {
      addShellLine(
        '[Featured 4 / Total 17 Archive]\n' +
          '  01  simulation.html  항공기 복합위협 M&S · XR 분석 플랫폼 (Python/C++/Kafka/PG)\n' +
          '  02  traffic.html     초당 40~50만 건 통신망 트래픽 파이프라인 (C NetFlow/HDFS)\n' +
          '  03  forklift.html    지게차 CAN 프로토콜 역분석 및 관제 PL (Spring Boot/JPA)\n' +
          '  04  iptv.html        태국 IPTV 인프라 관제 총괄 PL (Docker/MariaDB HA)',
        '',
        [{ label: '전체 17건 아카이브 →', href: `${base}archive.html` }]
      );
      return;
    }

    if (lower === 'cat papers' || lower === 'cat papers.md') {
      addShellLine(
        '[International M&S Publications — 4 Co-Authored]\n' +
          '  • I/ITSEC 2026 (ECIT 5)  DRL Tactical Threat Avoidance System\n' +
          '  • I/ITSEC 2026 (HPAE 2)  Pilot Proficiency & Cognitive Load (Ocular Biomarkers)\n' +
          '  • I/ITSEC 2025 (SIM 7)   Simulator Env Config for Integrated Threat Response (#25376)\n' +
          '  • WSC 2026               Composite RF-Threat Framework (EW Survivability)',
        '',
        [{ label: 'I/ITSEC 2025 공식 링크 ↗', href: 'https://iitsec.xcdacademy.com/index.cfm/item/56561', external: true }]
      );
      return;
    }

    if (lower === 'cat rnd' || lower === 'cat rnd.json') {
      addShellLine(
        '[IRIS National R&D — 9 Registered Projects]\n' +
          '  2024–2026  항공기 복합 위협 회피 방안 자동추천 (모아소프트 주관)\n' +
          '  2022–2023  ALARA 3D-BIM 실감형 피폭선량 예측진단 (한전기술 공동)\n' +
          '  2021–2024  화력발전소 위치기반 작업자 안전 모니터링 (주관)\n' +
          '  2020–2022  중대 건설재해 빅데이터·ML 안전관리 플랫폼 (주관)\n' +
          '  2018–2021  스마트 제조(MES·YOLOv5) · 임베디드 BEMS 외 3건',
        '',
        [{ label: '국가 R&D 전체 보기', href: `${base}index.html#publications` }]
      );
      return;
    }

    if (lower === 'stack' || lower === 'cat stack.yml') {
      addShellLine(
        'M&S / Real-Time : Python, C++, Apache Kafka, PostgreSQL, XR/HMD\n' +
          'Systems / Data  : C (NetFlow Parser), Linux, HDFS, Apache Impala\n' +
          'Backend / Infra : Java, Spring Boot, JPA, Docker, MariaDB HA, CAN, SNMP\n' +
          'AI Workflow     : Local LLM (Ollama · Fine-tuning), Multi-LLM Rules, MCP'
      );
      return;
    }

    if (lower === 'theme dark' || lower === 'theme light') {
      const next = lower.endsWith('dark') ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('portfolio-theme', next); } catch {}
      document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(next === 'dark'));
        const lbl = btn.querySelector('[data-theme-label]');
        if (lbl) lbl.textContent = next === 'dark' ? '라이트' : '다크';
      });
      addShellLine(`[ui] theme switched to "${next}".`, 'shell-line--success');
      return;
    }

    if (lower === 'local-llm' || lower === 'agent' || lower.startsWith('ollama')) {
      launchLocalLlm(Boolean(opts.instant));
      return;
    }

    if (
      lower === 'age' ||
      lower === 'uptime' ||
      lower === '88' ||
      lower === '1988' ||
      lower === 'seoul88' ||
      lower === 'hodori' ||
      lower === 'hoop' ||
      lower === '굴렁쇠' ||
      /(몇\s*살|나이|몇\s*년생|출생|생년|무슨\s*띠|how\s+old|\bbirth)/i.test(lower)
    ) {
      runHoopEasterEgg(Boolean(opts.instant));
      return;
    }

    addShellLine(`command not found: ${cmd} (type 'help', 'neofetch', 'git log', or 'local-llm')`, 'shell-line--muted');
  };

  shellForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = shellInput.value;
    shellInput.value = '';
    runShellCommand(val);
  });

  shellInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && cmdHistory.length) {
      e.preventDefault();
      historyIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      shellInput.value = cmdHistory[historyIdx];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      historyIdx = Math.max(historyIdx - 1, -1);
      shellInput.value = historyIdx === -1 ? '' : cmdHistory[historyIdx];
    }
  });

  shellQuick.querySelectorAll('[data-shell-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (llmActive && btn.dataset.shellCmd !== 'local-llm') {
        setShellPromptMode(false);
      }
      runShellCommand(btn.dataset.shellCmd);
      shellInput.focus();
    });
  });

  // Optional query params for quick demo / deep linking (?assistant=chat or ?assistant=shell&cmd=neofetch)
  try {
    const qs = new URLSearchParams(window.location.search);
    const param = qs.get('assistant');
    if (param === 'chat' || param === 'shell') {
      setOpen(true);
      setMode(param);
      if (param === 'shell') {
        const initCmd = qs.get('cmd') || 'neofetch';
        initCmd.split(';').forEach((c) => {
          if (c.trim()) runShellCommand(c.trim(), { instant: true });
        });
      }
    }
  } catch {}
})();
