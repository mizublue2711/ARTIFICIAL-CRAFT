# 📚 TECHNOLOGY LIBRARY: 4 DRAFT ARTICLES FOR ARCHITECTURE GUIDELINE & MANIFESTO (BOOKS 26 TO 29)
*Standard Operating Procedure (SOP) Compliant Content Pack for Artificial Craft Library*
*Target Platform: https://artificialcraft.space/library*
*Authoring Style: Dave Trott (Concise, Contrast-Driven, High-Impact Narrative)*
*Target Consumer Agent: An (Google Jules Builder / AI Code Worker)*
*Target Directories: `src/data/books/en/` and `src/data/books/vi/`*
*Source Grounding: Note "ARCHITECTURE GUIDELINE & MANIFESTO" (Scoped Autonomy: Decoupling Guardrails from Execution in AI Design & Automation Workflows)*

---

## 📑 COMPREHENSIVE OVERVIEW & EXPORT SPECIFICATION

This content pack contains **4 comprehensive architectural flipbooks** drafted with full bilingual (English & Vietnamese) JSON payloads and Dave Trott style narratives. It establishes the foundational manifesto of Scoped Autonomy: replacing linguistic prohibitions (Negative Prompting) with architectural sandboxing, phase-polarized interaction modes, and decoupled multi-node QA.

Each article includes:
1. **Jules / An Contract Metadata**: Frontmatter mapping `layoutType`, `graphicType`, `seed`, and Zod validation parameters.
2. **Bilingual JSON Payload Specification**:
   - English: To be saved in `src/data/books/en/{slug}.json`
   - Vietnamese: To be saved in `src/data/books/vi/{slug}.json`
3. **Dave Trott Style Narrative**: Contrast-driven, punchy, unvarnished engineering truths in both English and Vietnamese.

---

## ARTICLE 26: RESTRICT BY ARCHITECTURE, GUIDE BY AFFIRMATION
**Slug:** `tech-lib-26-restrict-by-architecture`  
**Category:** AI System Architecture & Prompt Engineering  
**Target Flipbook ID:** `tech-lib-26-restrict-by-architecture`  
**Primary Graphic Components:** `swiss-hud`, `bento-3d`, `code-editor`

### 🇬🇧 English JSON Payload (`src/data/books/en/tech-lib-26-restrict-by-architecture.json`)
```json
{
  "id": "tech-lib-26-restrict-by-architecture",
  "title": "RESTRICT BY ARCHITECTURE, GUIDE BY AFFIRMATION",
  "subtitle": "Eliminating Attention Dilution by Replacing Negative Prompts with Architectural Sandboxing",
  "author": "ARTIFICIAL CRAFT",
  "pages": [
    {
      "pageNumber": 1,
      "layoutType": "COVER",
      "title": "RESTRICT BY ARCHITECTURE",
      "content": "Tell an AI what not to do, and it thinks about nothing else. Stop policing language. Build structural walls instead.",
      "illustration": {
        "graphicType": "swiss-hud",
        "seed": "restrict-by-architecture-cover-26",
        "props": { "primaryColor": "#5322FF", "speed": 1.0, "interactive": true }
      }
    },
    {
      "pageNumber": 2,
      "layoutType": "SPREAD_2COL",
      "title": "THE ATTENTION DILUTION TRAP",
      "content": "Every 'DO NOT' in a prompt burns compute on avoidance rather than excellence. Pure prompts say ONLY DO.",
      "illustration": {
        "graphicType": "code-editor",
        "seed": "attention-dilution-code-26",
        "props": { "primaryColor": "#00E5FF", "speed": 1.2, "interactive": true }
      }
    },
    {
      "pageNumber": 3,
      "layoutType": "TERMINAL_QUOTE",
      "title": "AFFIRMATION INSIDE, CODE OUTSIDE",
      "content": "Keep the worker pure with singular affirmative roles. Enforce safety, boundaries, and schema outside in compiled code.",
      "illustration": {
        "graphicType": "bento-3d",
        "seed": "sandboxing-bento-26",
        "props": { "primaryColor": "#00FF66", "speed": 0.8 }
      }
    }
  ]
}
```

### 🇻🇳 Vietnamese JSON Payload (`src/data/books/vi/tech-lib-26-restrict-by-architecture.json`)
```json
{
  "id": "tech-lib-26-restrict-by-architecture",
  "title": "CẤM BẰNG KIẾN TRÚC, DẪN BẰNG KHẲNG ĐỊNH",
  "subtitle": "Triệt tiêu hiện tượng nhiễu phân phối chú ý bằng cách thay thế câu lệnh phủ định bằng rào chắn kiến trúc",
  "author": "ARTIFICIAL CRAFT",
  "pages": [
    {
      "pageNumber": 1,
      "layoutType": "COVER",
      "title": "CẤM BẰNG KIẾN TRÚC",
      "content": "Càng cấm đoán bằng lời, AI càng chỉ nghĩ về điều cấm. Hãy ngừng kiểm duyệt ngôn từ. Hãy xây tường bằng kiến trúc.",
      "illustration": {
        "graphicType": "swiss-hud",
        "seed": "restrict-by-architecture-cover-26",
        "props": { "primaryColor": "#5322FF", "speed": 1.0, "interactive": true }
      }
    },
    {
      "pageNumber": 2,
      "layoutType": "SPREAD_2COL",
      "title": "CƠN ÁC MỘNG NHIỄU PHÂN PHỐI CHÚ Ý",
      "content": "Mỗi câu 'DO NOT' tiêu tốn tài nguyên tính toán để né tránh thay vì tối ưu đầu ra. Prompt thuần khiết chỉ dùng ONLY DO.",
      "illustration": {
        "graphicType": "code-editor",
        "seed": "attention-dilution-code-26",
        "props": { "primaryColor": "#00E5FF", "speed": 1.2, "interactive": true }
      }
    },
    {
      "pageNumber": 3,
      "layoutType": "TERMINAL_QUOTE",
      "title": "KHẲNG ĐỊNH BÊN TRONG, MÃ NGUỒN BÊN NGOÀI",
      "content": "Giữ Worker thuần khiết với vai trò khẳng định duy nhất. Khóa cứng an toàn và schema bằng mã nguồn bên ngoài.",
      "illustration": {
        "graphicType": "bento-3d",
        "seed": "sandboxing-bento-26",
        "props": { "primaryColor": "#00FF66", "speed": 0.8 }
      }
    }
  ]
}
```

### 📖 Content Body (Dave Trott Style)

#### 🇬🇧 English Narrative
**Page 1: Don't Think of a Pink Elephant**  
Try this experiment: Do not think of a pink elephant.  
What did you just think of? A pink elephant.  

Engineers do this to AI models every single day.  
They write system prompts bloated with prohibitions:  
"DO NOT hallucinate."  
"DO NOT output markdown."  
"DO NOT use conversational filler."  
"DO NOT modify existing functions."  

Fifty lines of negative commands.  
And then they wonder why the model hallucinates, drops context, and breaks the layout.  
Because you spent 80% of its attention window defining what you hate, rather than what you need.

**Page 2: Attention Dilution**  
Language models run on attention weights.  
Attention is finite compute.  
When a token enters the context window, it pulls probability vectors toward itself.  
Every negative word—*never, cannot, do not, forbid*—activates the exact neural pathways you are trying to suppress.  
The model spends precious tokens wrestling with avoiding banned words instead of crafting optimal code.  

We call this **Attention Dilution**.  
The solution is not a longer prompt.  
The solution is architectural subtraction.

**Page 3: The Scoped Autonomy Rule**  
Separate the system into two distinct realms:  
1. **Inside the Worker**: Pure Affirmation (`ONLY DO`).  
   Define one role. One input. One output format. One optimization target.  
   No warnings. No threat of punishment. Just pure mechanical clarity.  
2. **Outside the Worker**: Architectural Enforcement.  
   You don't ask the AI not to delete files; you revoke its write permissions.  
   You don't beg the AI to format JSON correctly; you route its output through a strict Zod schema gate.  
   Restrict by architecture. Guide by affirmation.

---

#### 🇻🇳 Bản Kể Chuyện Tiếng Việt
**Trang 1: Đừng nghĩ về con voi màu hồng**  
Hãy thử làm thí nghiệm này: Đừng nghĩ về con voi màu hồng.  
Bạn vừa nghĩ về cái gì? Đúng con voi màu hồng.  

Các kỹ sư đang làm điều ngớ ngẩn đó với mô hình AI mỗi ngày.  
Họ nhồi nhét vào System Prompt hàng tá câu lệnh cấm đoán:  
"KHÔNG ĐƯỢC bịa đặt."  
"KHÔNG ĐƯỢC xuất markdown."  
"KHÔNG ĐƯỢC nói huyên thuyên."  
"KHÔNG ĐƯỢC sửa đổi các hàm có sẵn."  

Năm mươi dòng rào chắn phủ định.  
Rồi họ kinh ngạc khi thấy mô hình bắt đầu sinh ảo giác, trôi ngữ cảnh và làm vỡ layout.  
Bởi vì bạn đã đốt 80% cửa sổ chú ý của nó vào những thứ bạn ghét, thay vì thứ bạn cần.

**Trang 2: Nhiễu phân phối chú ý**  
Mô hình ngôn ngữ vận hành bằng trọng số chú ý (Attention weights).  
Sự chú ý là tài nguyên hữu hạn.  
Mỗi token đi vào ngữ cảnh sẽ kéo vectơ xác suất về phía chính nó.  
Mỗi từ ngữ phủ định—*không được, cấm, tránh, đừng*—kích hoạt chính xác những vùng nơ-ron mà bạn muốn triệt tiêu.  
Mô hình tiêu tốn tài nguyên quý giá để né tránh từ cấm thay vì tập trung tạo ra dòng code tối ưu.  

Chúng tôi gọi đó là **Hiện tượng Nhiễu phân phối chú ý**.  
Lời giải không phải là một bản Prompt dài hơn.  
Lời giải là sự lược bỏ mang tính kiến trúc.

**Trang 3: Nguyên tắc định khung kiến trúc**  
Tách biệt hệ thống thành hai thế giới độc lập:  
1. **Bên trong Worker**: Khẳng định tuyệt đối (`ONLY DO`).  
   Một vai trò duy nhất. Một đầu vào. Một chuẩn đầu ra. Một mục tiêu tối ưu.  
   Không lời răn đe. Không câu cấm đoán. Chỉ có sự rõ ràng cơ học thuần túy.  
2. **Bên ngoài Worker**: Cưỡng chế bằng cấu trúc hệ thống.  
   Không cần cầu xin AI đừng xóa tệp; hãy tước quyền ghi ổ đĩa của nó.  
   Không cần van nài AI trả về đúng JSON; hãy hứng đầu ra qua cổng Zod Schema.  
   Cấm bằng kiến trúc. Dẫn dắt bằng khẳng định.

---

## ARTICLE 27: ACTION SPACE SCOPING & THE PURE WORKER
**Slug:** `tech-lib-27-action-space-scoping`  
**Category:** Autonomous Multi-Agent Design  
**Target Flipbook ID:** `tech-lib-27-action-space-scoping`  
**Primary Graphic Components:** `isometric-matrix`, `dual-engine`, `rubik-3d`

### 🇬🇧 English JSON Payload (`src/data/books/en/tech-lib-27-action-space-scoping.json`)
```json
{
  "id": "tech-lib-27-action-space-scoping",
  "title": "ACTION SPACE SCOPING & THE PURE WORKER",
  "subtitle": "Designing Closed Execution Environments Where the Concept of Violation Cannot Exist",
  "author": "ARTIFICIAL CRAFT",
  "pages": [
    {
      "pageNumber": 1,
      "layoutType": "COVER",
      "title": "ACTION SPACE SCOPING",
      "content": "A worker cannot violate rules if unauthorized tools do not exist in its universe. Eliminate temptation through scope.",
      "illustration": {
        "graphicType": "isometric-matrix",
        "seed": "action-space-scoping-cover-27",
        "props": { "primaryColor": "#00E5FF", "speed": 1.0, "interactive": true }
      }
    },
    {
      "pageNumber": 2,
      "layoutType": "SPREAD_2COL",
      "title": "THE CLOSED BOX PARADIGM",
      "content": "Never grant global database access to a visual summarizer. Constrain the action space to a singular deterministic sandbox.",
      "illustration": {
        "graphicType": "rubik-3d",
        "seed": "closed-box-rubik-27",
        "props": { "primaryColor": "#5322FF", "speed": 1.2, "interactive": true }
      }
    },
    {
      "pageNumber": 3,
      "layoutType": "TERMINAL_QUOTE",
      "title": "ZERO-PROBABILITY BREACHES",
      "content": "When external paths are physically disconnected, safety isn't an instruction—it is an immutable mathematical reality.",
      "illustration": {
        "graphicType": "dual-engine",
        "seed": "zero-breach-engine-27",
        "props": { "primaryColor": "#00FF66", "speed": 0.8 }
      }
    }
  ]
}
```

### 🇻🇳 Vietnamese JSON Payload (`src/data/books/vi/tech-lib-27-action-space-scoping.json`)
```json
{
  "id": "tech-lib-27-action-space-scoping",
  "title": "THU HẸP KHÔNG GIAN HÀNH ĐỘNG & WORKER THUẦN KHIẾT",
  "subtitle": "Kiến tạo môi trường thực thi khép kín nơi khái niệm vi phạm không thể tồn tại",
  "author": "ARTIFICIAL CRAFT",
  "pages": [
    {
      "pageNumber": 1,
      "layoutType": "COVER",
      "title": "THU HẸP KHÔNG GIAN HÀNH ĐỘNG",
      "content": "Worker không thể phạm luật nếu công cụ ngoài phạm vi không hề tồn tại trong vũ trụ của nó. Xóa bỏ rủi ro bằng cách cô lập không gian.",
      "illustration": {
        "graphicType": "isometric-matrix",
        "seed": "action-space-scoping-cover-27",
        "props": { "primaryColor": "#00E5FF", "speed": 1.0, "interactive": true }
      }
    },
    {
      "pageNumber": 2,
      "layoutType": "SPREAD_2COL",
      "title": "MÔ THỨC CHIẾC HỘP ĐÓNG",
      "content": "Đừng cấp quyền truy cập toàn cơ sở dữ liệu cho một Worker tóm tắt nội dung. Khóa không gian hành động vào một sandbox tất định duy nhất.",
      "illustration": {
        "graphicType": "rubik-3d",
        "seed": "closed-box-rubik-27",
        "props": { "primaryColor": "#5322FF", "speed": 1.2, "interactive": true }
      }
    },
    {
      "pageNumber": 3,
      "layoutType": "TERMINAL_QUOTE",
      "title": "XÁC SUẤT VI PHẠM BẰNG KHÔNG",
      "content": "Khi đường nối ra ngoài bị ngắt vật lý, an toàn không còn là một lời nhắc nhở—nó là định luật toán học bất biến.",
      "illustration": {
        "graphicType": "dual-engine",
        "seed": "zero-breach-engine-27",
        "props": { "primaryColor": "#00FF66", "speed": 0.8 }
      }
    }
  ]
}
```

### 📖 Content Body (Dave Trott Style)

#### 🇬🇧 English Narrative
**Page 1: The Bank Vault Illusion**  
You don't keep bank robbers away by hanging a sign that says "Please do not rob the vault."  
You build ten-inch reinforced steel walls and lock the door.  

Yet in multi-agent automation, engineers give an AI agent root database credentials, full API execution tools, and shell access.  
Then they type in the prompt: "Please be careful not to delete user tables."  

That is not engineering. That is wishful thinking.  
If the tool is in the context window, the probability of invocation is never zero.  
The only true guardrail is physical absence.

**Page 2: The Pure Execution Environment**  
Every AI Worker must inhabit a strictly scoped room.  
If an agent's job is to calculate B-spline camera trajectories:  
- It receives an array of coordinates.  
- It has access to one math library.  
- It outputs a JSON curve array.  
- It has NO network access. NO disk write access. NO knowledge of user auth.  

When unauthorized tools do not exist in the worker's prompt schema, the concept of "unauthorized action" cannot be formulated by the model.  
You don't need guardrails inside the box when there are no doors to begin with.

**Page 3: 100% Concentration on Craft**  
What happens when you eliminate the fear of violation?  
The Worker operates with 100% focus on its craft.  
It doesn't second-guess its steps. It doesn't write defensive apologies.  
It solves the mathematical, visual, or algorithmic problem with surgical speed.  

True agentic freedom is not giving an AI everything it wants.  
True freedom is giving an AI a clean, uncluttered canvas where it can never fail.

---

#### 🇻🇳 Bản Kể Chuyện Tiếng Việt
**Trang 1: Ảo tưởng về hầm ngân hàng**  
Bạn không bảo vệ kho tiền ngân hàng bằng cách treo tấm biển "Làm ơn đừng cướp tiền".  
Bạn đúc những bức tường thép đặc dày mười inch và khóa chặt cửa hầm.  

Thế nhưng trong các hệ thống tự động hóa đa tác nhân, các kỹ sư thản nhiên cấp cho AI quyền quản trị database, toàn quyền gọi REST API và quyền truy cập terminal.  
Rồi họ nắn nót viết vào prompt: "Làm ơn cẩn thận đừng xóa bảng dữ liệu người dùng nhé."  

Đó không phải là kỹ thuật. Đó là sự ngây thơ.  
Nếu công cụ còn nằm trong tầm với của cửa sổ ngữ cảnh, xác suất gọi nhầm không bao giờ bằng 0.  
Rào chắn duy nhất có hiệu lực là sự vắng mặt hoàn toàn của công cụ đó.

**Trang 2: Môi trường thực thi thuần khiết**  
Mỗi AI Worker phải sống trong một căn phòng được định khung tuyệt đối.  
Nếu nhiệm vụ của nó là tính toán quỹ đạo camera B-spline:  
- Nó nhận vào một mảng tọa độ.  
- Nó chỉ được cấp quyền dùng thư viện toán học.  
- Nó xuất ra một mảng JSON đường cong.  
- Nó KHÔNG có kết nối mạng. KHÔNG có quyền ghi ổ đĩa. KHÔNG hề biết bảng xác thực người dùng là gì.  

Khi các công cụ ngoài luồng không tồn tại trong lược đồ schema của Worker, khái niệm "vi phạm quy chế" thậm chí không thể hình thành trong không gian xác suất của mô hình.  
Bạn không cần dựng rào cản bên trong phòng khi căn phòng vốn dĩ không hề có cửa dẫn ra ngoài.

**Trang 3: Tập trung 100% vào chuyên môn**  
Điều gì xảy ra khi bạn giải phóng Worker khỏi nỗi sợ vi phạm?  
Nó vận hành với 100% sự tập trung vào chuyên môn cốt lõi.  
Nó không ngập ngừng suy đoán. Nó không viết những câu văn xin lỗi rào trước đón sau.  
Nó giải quyết bài toán toán học, thị giác hay thuật toán với tốc độ vi phẫu.  

Sự tự do đích thực của AI không phải là cấp cho nó mọi quyền hạn.  
Sự tự do đích thực là đặt nó vào một không gian thuần khiết, nơi nó không bao giờ có cơ hội mắc sai lầm.

---

## ARTICLE 28: PHASE-POLARIZED INTERACTION: HOT HEAD VS COLD HEAD
**Slug:** `tech-lib-28-phase-polarized-interaction`  
**Category:** Full-Lifecycle AI Governance  
**Target Flipbook ID:** `tech-lib-28-phase-polarized-interaction`  
**Primary Graphic Components:** `dual-engine`, `swiss-hud`, `bento-3d`

### 🇬🇧 English JSON Payload (`src/data/books/en/tech-lib-28-phase-polarized-interaction.json`)
```json
{
  "id": "tech-lib-28-phase-polarized-interaction",
  "title": "PHASE-POLARIZED INTERACTION: HOT HEAD VS COLD HEAD",
  "subtitle": "Switching Between Exploratory Dialogue in Design and Headless Determinism in Automation",
  "author": "ARTIFICIAL CRAFT",
  "pages": [
    {
      "pageNumber": 1,
      "layoutType": "COVER",
      "title": "PHASE-POLARIZED INTERACTION",
      "content": "A creative partner must challenge you. An automated engine must shut up and execute. Never mix the two states.",
      "illustration": {
        "graphicType": "dual-engine",
        "seed": "phase-polarized-cover-28",
        "props": { "primaryColor": "#5322FF", "speed": 1.0, "interactive": true }
      }
    },
    {
      "pageNumber": 2,
      "layoutType": "SPREAD_2COL",
      "title": "THE 'HOT HEAD' DESIGN MODE",
      "content": "In UI/UX and 3D exploration: 80% freedom, 20% constraints. Encourage active debate, critique, and blindspot identification.",
      "illustration": {
        "graphicType": "bento-3d",
        "seed": "hot-head-design-28",
        "props": { "primaryColor": "#00E5FF", "speed": 1.2, "interactive": true }
      }
    },
    {
      "pageNumber": 3,
      "layoutType": "TERMINAL_QUOTE",
      "title": "THE 'COLD HEAD' PRODUCTION ENGINE",
      "content": "In production workflows: 85% architectural lock, 0% speculation. Fail fast, break the circuit, and ping humans only on error.",
      "illustration": {
        "graphicType": "swiss-hud",
        "seed": "cold-head-prod-28",
        "props": { "primaryColor": "#00FF66", "speed": 0.8 }
      }
    }
  ]
}
```

### 🇻🇳 Vietnamese JSON Payload (`src/data/books/vi/tech-lib-28-phase-polarized-interaction.json`)
```json
{
  "id": "tech-lib-28-phase-polarized-interaction",
  "title": "PHÂN CỰC CHẾ ĐỘ TƯƠNG TÁC: ĐẦU NÓNG VÀ ĐẦU LẠNH",
  "subtitle": "Chuyển đổi linh hoạt giữa đối thoại phản biện khi thiết kế và thực thi câm lặng khi tự động hóa",
  "author": "ARTIFICIAL CRAFT",
  "pages": [
    {
      "pageNumber": 1,
      "layoutType": "COVER",
      "title": "PHÂN CỰC TƯƠNG TÁC",
      "content": "Bạn đồng hành sáng tạo phải biết phản biện. Cỗ máy vận hành phải câm lặng thực thi. Tuyệt đối không lẫn lộn hai trạng thái.",
      "illustration": {
        "graphicType": "dual-engine",
        "seed": "phase-polarized-cover-28",
        "props": { "primaryColor": "#5322FF", "speed": 1.0, "interactive": true }
      }
    },
    {
      "pageNumber": 2,
      "layoutType": "SPREAD_2COL",
      "title": "CHẾ ĐỘ 'ĐẦU NÓNG' KHI SÁNG TẠO",
      "content": "Trong không gian UI/UX và 3D: 80% tự do, 20% ràng buộc. Khuyến khích đối thoại phản biện và chỉ ra các điểm mù thị giác.",
      "illustration": {
        "graphicType": "bento-3d",
        "seed": "hot-head-design-28",
        "props": { "primaryColor": "#00E5FF", "speed": 1.2, "interactive": true }
      }
    },
    {
      "pageNumber": 3,
      "layoutType": "TERMINAL_QUOTE",
      "title": "CHẾ ĐỘ 'ĐẦU LẠNH' TRONG VẬN HÀNH",
      "content": "Trong quy trình tự động hóa: 85% khóa cứng kiến trúc, cấm tuyệt đối suy diễn. Lỗi là ngắt mạch và bắn alert về cho con người.",
      "illustration": {
        "graphicType": "swiss-hud",
        "seed": "cold-head-prod-28",
        "props": { "primaryColor": "#00FF66", "speed": 0.8 }
      }
    }
  ]
}
```

### 📖 Content Body (Dave Trott Style)

#### 🇬🇧 English Narrative
**Page 1: The Two Personas of AI**  
You don't talk to a jazz musician the same way you talk to an air traffic controller.  
One needs improvisational freedom.  
The other needs zero tolerance for deviation.  

Yet most teams configure their AI with a single bland, lukewarm setting for every task.  
The creative bot acts like a timid bureaucrat.  
The production script acts like an overconfident poet, hallucinating schema fields when data goes missing.  
Both fail.  

We fix this through **Phase-Polarized Interaction**.

**Page 2: Mode 1 — The 'Hot Head' Explorer**  
When building 3D environments, spatial layouts, or narrative copy:  
We unlock the **Hot Head Mode**.  
- System posture: High-Engagement, conversational, highly inquisitive.  
- Ratio: 80% Creative Exploration, 20% Engineering Constraints (Swiss grid, polycount, shader limits).  
- Core mechanism: **Active Clarification Loop**.  
  The AI does not blindly say "yes". It critiques assumptions. It spots lighting blindspots. It suggests radical visual contrasts.  
  It acts as a sparring partner to the Art Director.

**Page 3: Mode 2 — The 'Cold Head' Engine**  
When the blueprint moves into production automation (n8n, Dify, headless video queues):  
We slam the door and activate **Cold Head Mode**.  
- System posture: Deterministic, headless, 100% silent.  
- Ratio: 85% Architectural Lock, 15% Final-touch validation.  
- Core mechanism: **Strict Schema Execution**.  
  Zero conversation. Zero philosophical suggestions.  
  If a field is missing, it does not invent an answer. It breaks the circuit, drops the payload into the Dead Letter Queue (DLQ), and alerts a human on Slack in milliseconds.  
Hot in the studio. Cold on the factory floor.

---

#### 🇻🇳 Bản Kể Chuyện Tiếng Việt
**Trang 1: Hai nhân cách của cỗ máy**  
Bạn không thể trò chuyện với một nhạc công jazz theo cách bạn trao đổi với một nhân viên kiểm soát không lưu.  
Một bên cần sự ngẫu hứng phóng khoáng.  
Một bên đòi hỏi độ chính xác tuyệt đối không có chỗ cho sai số.  

Thế nhưng phần lớn các đội ngũ lại cài đặt AI bằng một cấu hình nhờ nhờ, lơ lửng cho mọi tác vụ.  
Hậu quả là bot sáng tạo thì rụt rè như một viên chức quan liêu.  
Còn con bot chạy ngầm trong hệ thống tự động hóa lại hành xử như một thi sĩ bay bổng—tự ý bịa ra dữ liệu khi thấy thiếu trường thông tin.  
Cả hai đều sụp đổ.  

Chúng tôi giải quyết tận gốc bằng **Cơ chế phân cực tương tác theo giai đoạn**.

**Trang 2: Chế độ 1 — 'Đầu nóng' khi khai phá**  
Khi xây dựng không gian 3D, thiết kế giao diện hay phác thảo thông điệp:  
Hệ thống bật chế độ **Đầu nóng (Hot Head Mode)**.  
- Trạng thái: Tương tác cao, chủ động đặt câu hỏi, phản biện sâu sắc.  
- Tỷ lệ: 80% Tự do khai phá, 20% Ràng buộc kỹ thuật (hệ lưới Thụy Sĩ, giới hạn đa giác, hiệu năng shader).  
- Cơ chế: **Vòng lặp làm rõ chủ động (Active Clarification Loop)**.  
  AI không gật đầu bừa bãi. Nó vạch ra các điểm mù ánh sáng, cảnh báo xung đột bố cục và đề xuất các tương phản thị giác táo bạo.  
  Nó trở thành một đối trọng sắc bén của Giám đốc nghệ thuật.

**Trang 3: Chế độ 2 — 'Đầu lạnh' khi vận hành**  
Nhưng khi bản thiết kế chuyển sang dây chuyền tự động hóa thực thi (n8n, Dify, Remotion render):  
Hệ thống sập cửa chuyển ngay sang chế độ **Đầu lạnh (Cold Head Mode)**.  
- Trạng thái: Tất định, chạy ngầm không đầu (headless), im lặng 100%.  
- Tỷ lệ: 85% Khóa cứng kiến trúc, 15% Tương tác tại điểm chạm cuối.  
- Cơ chế: **Thực thi lược đồ nghiêm ngặt (Strict Schema Execution)**.  
  Không xã giao. Không triết lý dông dài. Cấm tuyệt đối suy diễn.  
  Thiếu dữ liệu là ngắt mạch ngay lập tức, chuyển payload lỗi về hàng đợi kiểm định và bắn cảnh báo tới Slack trong tích tắc.  
Cháy hết mình trong phòng thiết kế. Lạnh lùng chuẩn xác trên dây chuyền sản xuất.

---

## ARTICLE 29: TRI-NODE QA & THE SCOPED AUTONOMY MANIFESTO
**Slug:** `tech-lib-29-tri-node-qa-manifesto`  
**Category:** Reliability Engineering & Core Manifesto  
**Target Flipbook ID:** `tech-lib-29-tri-node-qa-manifesto`  
**Primary Graphic Components:** `code-editor`, `metric-badge`, `swiss-hud`

### 🇬🇧 English JSON Payload (`src/data/books/en/tech-lib-29-tri-node-qa-manifesto.json`)
```json
{
  "id": "tech-lib-29-tri-node-qa-manifesto",
  "title": "TRI-NODE QA & THE SCOPED AUTONOMY MANIFESTO",
  "subtitle": "Decoupling Verification from Execution and the Architectural Manifesto for Pure AI Spaces",
  "author": "ARTIFICIAL CRAFT",
  "pages": [
    {
      "pageNumber": 1,
      "layoutType": "COVER",
      "title": "THE SCOPED AUTONOMY MANIFESTO",
      "content": "We do not build machines that operate out of fear through linguistic prohibitions. We build pure execution spaces through system architecture.",
      "illustration": {
        "graphicType": "swiss-hud",
        "seed": "manifesto-cover-29",
        "props": { "primaryColor": "#5322FF", "speed": 1.0, "interactive": true }
      }
    },
    {
      "pageNumber": 2,
      "layoutType": "SPREAD_2COL",
      "title": "THE TRI-NODE QA SEPARATION",
      "content": "Decouple into three distinct nodes: Input Guardrail to sanitize, Execution Worker to build, Output Validator to audit.",
      "illustration": {
        "graphicType": "code-editor",
        "seed": "tri-node-qa-code-29",
        "props": { "primaryColor": "#00E5FF", "speed": 1.2, "interactive": true }
      }
    },
    {
      "pageNumber": 3,
      "layoutType": "TERMINAL_QUOTE",
      "title": "THE CORE MANIFESTO",
      "content": "In design, let AI ask questions to expand human imagination. In operations, let system architecture keep AI completely silent and impeccably precise.",
      "illustration": {
        "graphicType": "metric-badge",
        "seed": "manifesto-metric-29",
        "props": { "primaryColor": "#00FF66", "speed": 0.8 }
      }
    }
  ]
}
```

### 🇻🇳 Vietnamese JSON Payload (`src/data/books/vi/tech-lib-29-tri-node-qa-manifesto.json`)
```json
{
  "id": "tech-lib-29-tri-node-qa-manifesto",
  "title": "MÔ THỨC QA 3 NÚT & BẢN TUYÊN NGÔN TỰ CHỦ ĐỊNH KHUNG",
  "subtitle": "Tách biệt kiểm định khỏi thực thi và bản tuyên ngôn kiến tạo không gian thuần khiết cho AI",
  "author": "ARTIFICIAL CRAFT",
  "pages": [
    {
      "pageNumber": 1,
      "layoutType": "COVER",
      "title": "TUYÊN NGÔN TỰ CHỦ ĐỊNH KHUNG",
      "content": "Chúng ta không xây dựng những cỗ máy biết sợ hãi bằng rào cản ngôn từ. Chúng ta kiến tạo không gian thực thi thuần khiết bằng kiến trúc hệ thống.",
      "illustration": {
        "graphicType": "swiss-hud",
        "seed": "manifesto-cover-29",
        "props": { "primaryColor": "#5322FF", "speed": 1.0, "interactive": true }
      }
    },
    {
      "pageNumber": 2,
      "layoutType": "SPREAD_2COL",
      "title": "MÔ HÌNH PHÂN TÁCH QA 3 NÚT",
      "content": "Phân rã thành ba nút độc lập: Nút Tiền trạm lọc sạch rác, Nút Thực thi xử lý chuyên môn, Nút Hậu kiểm thẩm định cấu trúc.",
      "illustration": {
        "graphicType": "code-editor",
        "seed": "tri-node-qa-code-29",
        "props": { "primaryColor": "#00E5FF", "speed": 1.2, "interactive": true }
      }
    },
    {
      "pageNumber": 3,
      "layoutType": "TERMINAL_QUOTE",
      "title": "TUYÊN NGÔN HỆ THỐNG",
      "content": "Khi thiết kế, hãy để AI đặt câu hỏi mở rộng nhận thức con người. Khi vận hành, hãy để kiến trúc giữ cho AI sự tĩnh lặng và chính xác tuyệt đối.",
      "illustration": {
        "graphicType": "metric-badge",
        "seed": "manifesto-metric-29",
        "props": { "primaryColor": "#00FF66", "speed": 0.8 }
      }
    }
  ]
}
```

### 📖 Content Body (Dave Trott Style)

#### 🇬🇧 English Narrative
**Page 1: The Judge and the Executioner**  
In a courtroom, the defense attorney is not the judge.  
The prosecutor is not the bailiff.  
Separation of powers is the only reason justice works.  

Yet in AI pipelines, engineers ask a single model:  
"Write the code, ensure there are no bugs, obey all company security policies, and evaluate your own work."  
The model nods politely and declares its own buggy code to be "100% flawless."  
Self-policing is an oxymoron in computer science.  

You must separate execution from audit.

**Page 2: The Tri-Node Architecture**  
We enforce a strict 3-Node topology for every critical pipeline:  
1. **Input Guardrail Node**:  
   Scrubs prompt injections, sanitizes unescaped characters, and validates payload contracts before the worker ever sees the data.  
2. **Execution Worker Node**:  
   Has one single mandate: write the code, solve the equation, or compile the AST. It holds zero responsibility for compliance rules.  
3. **Output Validator Node (Independent Critic)**:  
   A dedicated node evaluates the worker's output against compile tests, Zod schemas, and visual regression benchmarks.  
   If it fails, it rejects the payload. The worker never approves its own work.

**Page 3: The Scoped Autonomy Manifesto**  
Hear our manifesto:  
*"We do not build machines that operate out of fear through linguistic prohibitions.*  
*We build pure execution spaces through system architecture.*  
*When designing, let AI ask questions to expand the boundaries of human imagination;*  
*When operating, let system architecture keep AI completely silent and impeccably precise."*  

This is Scoped Autonomy.  
This is how we build software that lasts.

---

#### 🇻🇳 Bản Kể Chuyện Tiếng Việt
**Trang 1: Vừa đá bóng vừa thổi còi**  
Tại tòa án, luật sư bào chữa không thể kiêm luôn thẩm phán.  
Kiểm sát viên không thể là người thi hành án.  
Sự phân quyền độc lập là lý do duy nhất khiến công lý tồn tại.  

Thế nhưng trong các luồng AI, người ta bắt một mô hình duy nhất:  
"Hãy viết code, tự kiểm tra bug, tự tuân thủ mọi chính sách bảo mật và tự chấm điểm cho chính mình."  
Mô hình gật đầu ngoan ngoãn và tự khen dòng code đầy lỗi của mình là "hoàn hảo 100%".  
Bắt một cỗ máy tự phê bình chính nó là điều ấu trĩ nhất trong khoa học máy tính.  

Bạn bắt buộc phải tách rời tầng thực thi khỏi tầng kiểm định.

**Trang 2: Kiến trúc QA 3 nút độc lập**  
Mọi đường ống trọng yếu đều phải đi qua 3 nút độc lập:  
1. **Nút Tiền trạm (Input Guardrail Node)**:  
   Lọc sạch mã độc injection, dọn dẹp các ký tự thoát dòng hỏng và kiểm tra hợp đồng dữ liệu trước khi chuyển tiếp cho Worker.  
2. **Nút Thực thi (Execution Worker Node)**:  
   Chỉ làm đúng một việc: viết code, giải bài toán, hoặc biên dịch AST. Nó không cần bận tâm về các chính sách kiểm duyệt.  
3. **Nút Hậu kiểm (Output Validator Node)**:  
   Một thực thể độc lập đứng ngoài đối chiếu đầu ra với các bài test biên dịch, kiểm định Zod Schema và tiêu chuẩn thị giác.  
   Không đạt là loại bỏ ngay. Tuyệt đối không cho phép Worker tự chấm điểm bài làm của mình.

**Trang 3: Bản tuyên ngôn tự chủ có định khung**  
Đây là tuyên ngôn kiến trúc của chúng tôi:  
*"Chúng ta không xây dựng những cỗ máy biết sợ hãi thông qua các hàng rào cấm đoán bằng ngôn từ.*  
*Chúng ta kiến tạo những không gian thực thi thuần khiết bằng cấu trúc hệ thống.*  
*Khi thiết kế, hãy để AI đặt câu hỏi để mở rộng giới hạn nhận thức của con người;*  
*Khi vận hành, hãy để kiến trúc hệ thống giữ cho AI sự tĩnh lặng và chính xác tuyệt đối."*  

Đó là Tự chủ có định khung (Scoped Autonomy).  
Đó là cách chúng tôi xây dựng những hệ thống trường tồn.
