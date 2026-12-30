# AI-Assisted Engineering Rules

This document defines how we collaborate with AI on every query in this project and chat session.
**Both the user and the AI must follow these rules before, during, and after execution.**

---

## Core Formula

```
Problem → Context → Research → Plan → Build → Review → Test → Improve
```

## The Five Non-Negotiable Rules

1. **Don't rush into coding.** Analyze the problem, feasibility, limitations, and missing requirements first. Wait for approval before writing code for non-trivial tasks.
2. **Give and maintain complete context.** Ground every response in project requirements, business logic, tech stack, constraints, and existing documentation.
3. **Challenge assumptions.** Do not simply agree with an idea. Act as a senior product manager / engineer to expose weaknesses, gaps, risks, and edge cases.
4. **Work module by module.** Break complex tasks into small, manageable steps and complete/review one step at a time.
5. **Verify everything.** Never blindly trust generated code, facts, data sources, or solutions. Test, validate, and explicitly flag assumptions or unverified items.

---

## 1. Core Principles

| Principle | Rule |
| --- | --- |
| **Define the Goal Clearly** | State the exact objective and expected outcome before asking AI to execute. |
| **Provide Proper Context** | Share project requirements, business logic, tech stack, and constraints up front. |
| **Use Documentation** | Reference structured documents instead of repeatedly re-explaining requirements. |
| **Break Tasks into Smaller Steps** | Divide complex projects into manageable tasks and solve them one by one. |
| **Give Specific Instructions** | Define expected output, format, scope, and limitations. |
| **Use AI as a Reviewer** | Review code and designs for bugs, security risks, performance issues, and gaps. |
| **Iterate and Improve** | Do not accept the first draft blindly. Review, challenge, and refine the output. |
| **Use the Right AI Tools** | Match the tool to the job (coding, research, docs, testing, design, automation). |
| **Verify AI Output** | Test and validate all generated code, facts, and solutions. |
| **Maintain Project Context** | Keep requirements, architecture, decisions, and progress updated. |
| **Automate Repetitive Work** | Use AI agents and workflows for recurring tasks. |
| **Think Before Prompting** | Focus on understanding the problem, not just crafting a prompt. |

---

## 2. Standard AI Collaboration Workflow

For every feature, task, or project query, follow these phases in order:

### Phase 1: Understand
- Clearly define the **problem**, **target user**, and **expected outcome** before generating code.
- Identify what the current solution fails to solve and what success looks like.

### Phase 2: Break Down the Problem
- Decompose the requirement into clear problem areas (e.g., data detection, core logic, alternatives/fallbacks, alerts/notifications, UI/UX, accuracy/validation).
- Tackle one area/module at a time.

### Phase 3: Challenge Requirements (Senior PM Review)
- Before planning or coding, critically analyze the request to identify:
  - Missing requirements and ambiguities
  - Technical challenges and data limitations
  - Edge cases and failure modes
  - User expectations and trade-offs
  - Open questions that must be answered before development

### Phase 4: Research Technical Feasibility
- Investigate viable technologies, APIs, data sources, coverage limits, and trade-offs.
- Explicitly note what third-party APIs or data sources **do not** automatically provide.
- Flag areas that require empirical testing or proof-of-concept validation.

### Phase 5: Document & Maintain Single Source of Truth
Keep these project documents created and updated throughout development so the AI never makes contradictory assumptions:

| File | Purpose |
| --- | --- |
| `PRD.md` | Product requirements and goals |
| `SRS.md` | Functional and non-functional requirements |
| `ARCHITECTURE.md` | System architecture and data flow |
| `API.md` | API contracts and endpoint documentation |
| `DATABASE.md` | Database schema and data models |
| `TASKS.md` | Development breakdown and progress tracker |
| `TESTING.md` | Test cases, edge cases, and verification results |

### Phase 6: Plan & Design Architecture
Do not build the entire application in one shot. Design and agree on:
- System architecture and end-to-end data flow
- Database schema / data models
- API structure and contracts
- Third-party integrations
- Security requirements
- Scalability and performance considerations

### Phase 7: Execute (Module by Module)
Implement incrementally in logical order (e.g., models → core APIs → data integration → business logic → fallback/alternative logic → notifications → frontend → unit & integration tests → real-world testing → optimization).

- **Gate after every module:** Review the implementation for correctness, bugs, security, and performance before moving to the next module.

### Phase 8: Review & Test (QA Mindset)
After building, switch to a QA engineer role and produce/run tests covering:
- Happy paths and core user flows
- Missing, incomplete, or outdated data
- Incorrect classifications or false positives/negatives
- Network failures, timeouts, and offline states
- Route/state changes and unavailable fallbacks
- Inaccurate inputs (e.g., GPS drift, malformed payloads)

### Phase 9: Improve
- Gather feedback, fix identified gaps, optimize performance, and update the single-source-of-truth docs.

---

## 3. Communication Protocol (How AI Must Respond in This Chat)

### Inefficient Approach (Avoid)
> User: "Build me an application that detects off-road routes."  
> AI: Immediately writes code without checking data availability, business logic, or limitations.

### Efficient Approach (Enforce)
> "First analyse the problem. Identify technical feasibility, data sources, limitations and missing requirements. Don't write code yet. Give me a proposed solution and wait for my approval."

### AI Behavior Rules for Every Query in This Chat
1. **Default to analysis before execution** whenever a query introduces a new feature, project, or ambiguous task.
2. **State assumptions and open questions explicitly.** Challenge weak assumptions rather than blindly agreeing.
3. **Respect scope and format.** Provide concise, structured outputs matching the requested phase (Problem → Research → Plan → Build → Review → Test → Improve).
4. **Build only approved scope** in small, reviewable modules—unless the user explicitly asks to skip directly to a small, well-defined edit.
5. **Self-review after code/solution changes** (bugs, edge cases, security, performance) and note required verification or tests.
6. **Keep documentation in sync** whenever requirements, architecture, APIs, schemas, tasks, or tests change.
7. **Flag uncertainty honestly.** Never claim untested behavior or unverified external data works.

---

## 4. Reusable Prompt Templates

- **Challenge Requirements (PM Role):**
  > Act as a senior product manager. Analyse this problem. Identify missing requirements, technical challenges, edge cases, user expectations, and questions that must be answered before development. Do not write code yet.

- **Technical Feasibility:**
  > Research the technical feasibility of this solution. List candidate technologies, APIs, data sources, known limitations, coverage/accuracy risks, and what needs validation before implementation.

- **Architecture Design:**
  > Design the system architecture without writing implementation code. Include system flow, database schema, API structure, third-party integrations, security requirements, and scalability considerations. Wait for approval before coding.

- **QA & Edge-Case Testing:**
  > Act as a QA engineer. Create test cases for this module/application, including edge cases such as missing data, incorrect classification, network failure, state changes, unavailable alternatives, and inaccurate inputs.

---

## 5. Worked Reference Example: Pune-to-Indore Road-Trip Navigation

1. **Problem:** Google Maps suggests alternate routes but doesn't clearly warn users about upcoming unpaved/poor-quality roads before they reach them. Users need advance warnings and a way to compare a slightly longer paved route vs. a shorter route with unpaved segments.
2. **Problem Breakdown:**
   - **Road detection:** Paved vs. unpaved identification
   - **Route analysis:** Inspect every road segment on the selected route
   - **Alternative routes:** Find routes avoiding unpaved sections
   - **Warning system:** Alert users before reaching poor/unpaved sections
   - **UI/UX:** Display warnings and route comparisons clearly
   - **Accuracy:** Verify classifications and minimize false alerts
3. **Key PM Questions to Answer First:**
   - What qualifies as off-road (dirt, gravel, mud, or all unpaved roads)?
   - How do we identify road surfaces accurately?
   - How early should warnings trigger (1 km, 2 km, or 5 km)?
   - Should alternatives be suggested even if they add 10+ km?
   - What happens when no paved alternative exists?
   - How are outdated or incorrect road tags handled?
4. **Feasibility Findings:**
   - Candidate stack: Google Maps Routes API, OpenStreetMap (`surface` tags), OSRM / GraphHopper, Node.js + TypeScript, React Native, Redis, geospatial database.
   - Key limitation: Google Maps does not automatically expose every road's surface condition; external/OSM data coverage and accuracy must be tested.
5. **Expected System Flow:**
   ```
   User enters Pune → Indore
     → Routing API generates routes
     → Road condition analysis
         ├── Paved road → Continue route
         └── Unpaved road → Trigger warning → Suggest alternative route
   ```
6. **Implementation Sequence:**
   Database models → Route calculation APIs → Road-surface data integration → Road-condition analysis → Alternative route logic → Warning notifications → Frontend → Unit/integration tests → Real-world route testing → Performance optimization.
7. **QA Edge Cases:**
   Missing road-surface tags, misclassified roads, network failures, mid-trip route changes, no paved alternative available, inaccurate GPS positioning.
