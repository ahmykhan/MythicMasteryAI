# MythicMastery AI — Lab Studio (AL-2002)

A trainer that takes you from **basic Python (int/float/list/tuple/dict) + C++ arrays/pointers** all the way to writing **full-length lab &amp; exam code** for AL-2002 (Labs 1–8.1, Mid Exam, Fall 2026 Quizzes 1–3, and Labs 10–14). It runs locally with live Python, or as a **static website** with the AI tutor working for every visitor.

The site has two pages, both in the same dark "ember → flare → myth" design system (Inter + Instrument Serif accents + JetBrains Mono):

| Page | File | What it is |
| --- | --- | --- |
| **Landing page** | `index.html` + `landing.css` + `landing.js` | Marketing &amp; curriculum hub: hero studio preview, inventory overview, interactive Labs &amp; Quizzes tabs, workspace preview, AL-2002 roadmap, open-source contribution section, Forever Free ($0) mission card, FAQ, footer. |
| **Lab studio (app)** | `app.html` + `styles.css` + `app.js` | The full trainer: Home &amp; Daily Plan, 7 Bridge lessons, 20 Lab/Quiz/Exam modules (Labs 1–8.1, Mid Exam, Quizzes 1–3, Labs 10–14) with original Question Papers &amp; Walkthroughs, AI Tutor, Exam Simulator, Cheat Sheet. |
| **Manuals & Exam PDFs** | `papers/AL2002_Manuals_Quizzes_Mid.pdf` &amp; `papers/AL2002_Labs_10_to_14_Manuals.pdf` | Official AL-2002 Lab 1–14 Manuals, Fall 2026 Quizzes 1–3, and Mid Exam papers linked by exact page inside every module's Question Paper tab. |

## Open it

- **Recommended (live Python + plots):** double-click `start-app.bat`, then keep the terminal open.
  It serves <http://127.0.0.1:8765/> (landing page) and <http://127.0.0.1:8765/app.html> (lab studio), and runs your code with the local Python interpreter.
- **Static mode:** open `index.html` (landing) or `app.html` (studio) directly. All lessons, quizzes, drills, rubric grading, and the AI tutor work; the "Run Python" button needs the local server.
- **Public hosting:** upload the files to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, or plain shared hosting). No build step, no server, and no API key are required.

### Deploying publicly

1. Upload `index.html`, `landing.css`, `landing.js`, `app.html`, `app.js`, `llm.js`, `styles.css`, and the `data_*.js` files to the host. Keep the same folder layout.
2. Open the site. The AI tutor uses the **Free AI · no key** preset by default through the visitor's browser.
3. Optional: visitors can open **AI ⚙** and add their own OpenRouter/Groq/OpenAI key for unlimited, longer answers.

On public hosting the Python runner and `.docx` upload show a friendly "static mode" notice. Everything else — lessons, quizzes, drills, rubric grading, XP, daily challenges, AI tutoring, AI code review, and AI course generation — works without a backend. You only need to upload the static files; `server.py`, `start-app.bat`, and this README can stay off the host.

## Make it a daily habit

The app opens on a **Home & Daily Plan** dashboard, so you never have to decide what to study next.

- **One clear next step:** a big Continue button points at the exact next action (read → quiz → drill → full code) for the next unfinished module. A **Resume** button appears if you jumped away mid-module.
- **XP & levels:** quiz **+25**, drill **+25**, full code **+50**, perfect quiz **+15**, daily goal **+30**, daily challenge **+50**, each achievement **+20**.
  Ranks: Rookie → Apprentice → Builder → Model Trainer → Lab Veteran → Exam Slayer → AI Architect.
- **Daily streak:** finishing at least one step a day keeps the 🔥 flame alive. Your best streak is tracked.
- **Daily goal:** choose **3 / 5 / 7** steps per day; a bonus lands when you hit it, and a **Daily Challenge** (+50 XP) is picked from the 55 lab &amp; exam exercises each day.
- **12 achievements** span first steps, quiz/drill/code volume, bridge completion, CNN, streaks, levels, readiness, AI use, and course generation.
- **First-run guide:** pick *Start from zero*, *I know Python*, or *Exam is close* — the app routes you straight there. Replay it from **? Help**.
- **Confetti and toasts** celebrate progress; motion is automatically disabled if your OS asks for reduced motion.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| `Ctrl` / `Cmd` + `K` | Search and jump to any lesson, lab, or tool |
| `1` `2` `3` `4` `5` | Switch Learn / Question Paper / Quiz / Drill / Code tabs |
| `Ctrl` / `Cmd` + `Enter` | Run the code editor, or send a tutor message |
| `H` | Home dashboard |
| `T` | AI Tutor |
| `E` | Exam simulator |
| `?` | Shortcuts & help |
| `Esc` | Close any dialog |

## AI tutor (optional, open-ended)

The built-in curriculum is fixed, but an AI layer makes it open-ended. It works in two modes automatically:

- **Local server:** calls go through `/api/llm`, so keys and provider calls stay behind the local Python server.
- **Public/static site:** calls go **straight from the visitor's browser** to the chosen provider. No backend is needed.

A **Free AI · no key** preset is selected by default, so the tutor works immediately on a public site. It is shared and rate-limited (about one request per minute and shorter answers) — fine for normal tutoring and compact course generation. For unlimited use, visitors can add their own free OpenRouter/Groq key or any OpenAI-compatible provider.

Every tutor message is preceded by a **hidden teaching system prompt** (never shown in the chat UI). It tells the model to explain logic before code, point out broken lines instead of silently fixing them, use real-world analogies, stay concise with bold key terms, and finish with a **Pop Quiz** question.

### Model routing

When the provider supports it, requests are routed by task:

| Task | Preferred model | Used by |
| --- | --- | --- |
| Code, review, course generation | **Best free coding model** (DeepSeek-class) | Full code requests, AI Review, Generate Course |
| Explanations, analogies, quizzes | **Best free explainer** (Llama 3.3 70B-class) | Concept questions and tutoring |

- **OpenRouter (recommended for routing):** add a free key and keep **Auto-route** checked. The free catalog rotates, so the app tries a candidate list. Current code candidates are `particle-ai/particle-1:free`, `baidu/ernie-5.5-flash-preview:free`, and `recursive/flint-v1.1:free`; current explanation candidates are `nvidia/nemotron-3-ultra-550b-a55b:free` and `google/gemma-4-31b-it:free`.
- **Groq:** code goes to `deepseek-r1-distill-llama-70b` (DeepSeek R1 Distill) and explanations to `llama-3.3-70b-versatile` (Llama 3.3 70B) on the free tier.
- **DeepSeek / Together:** direct DeepSeek routes are built in when you supply that provider's key.
- **Free no-key preset:** Pollinations exposes one shared model, so it handles both code and explanations.
- If a routed model is unavailable or no longer free, the app tries the next candidate and finally the **Model** field, so the tutor keeps working.
- Turn routing off with the **Auto-route tasks** checkbox in AI Settings.

1. Click **AI ⚙** in the top-left (or **AI Settings** on the AI Tutor page).
2. Pick a preset:
   - **Free AI · no key:** already selected; just click **Save**.
   - **Ollama (local):** install <https://ollama.com>, run `ollama pull llama3.2`; no key.
   - **LM Studio (local):** start the local server on port 1234; no key.
   - **OpenRouter / Groq:** free tiers; paste your key and pick a model.
   - **OpenAI / DeepSeek / Together / custom:** enter the base URL, key, and model.
3. Optional: click **Test Connection**, then **Save**.

What the AI adds:

- **AI Tutor (Open-Ended):** ask anything about any lab, get analogies, runnable code, exam traps, and one-question-at-a-time quizzes. Context from the lesson/exercise you were viewing is attached automatically.
- **Ask AI about this:** every lesson header has this button; it opens the tutor pre-loaded with the current module.
- **Generate Full Course with AI:** in **Paste Any Lab**, paste a manual or type a topic; the model writes concepts, a quiz, a drill, and exam-style coding exercises, then saves it under **Custom Labs**. On the free tier it produces a compact course that fits the shared limit.
- **AI Review My Code:** open-ended grading of your full script with a score, missing steps, bugs, and feedback (plus an improved version when using your own key).
- **Explain this error with AI:** appears after a failed Python run and sends the traceback plus your code to the tutor.

The API key (if a visitor adds one) is stored only in their browser's `localStorage` and is sent only to the provider they choose. The app never ships with a hardcoded key. Some hosted providers block direct browser (CORS) requests; if that happens, the app tells the visitor to use the free preset or a CORS-friendly provider.

## What is inside

| Section | What it teaches |
| --- | --- |
| **Home & Daily Plan** | Recommended next step, exam-readiness ring, XP/level, streak, daily goal, daily challenge, achievements, quick actions |
| **Stage 0 • Bridge (7 lessons)** | f-strings & slicing, tuple unpacking, classes & `self`, NumPy `axis`/slicing, Pandas cleaning, the Universal 6-Step pipeline, loops/functions/dict patterns |
| **Lab 1 – Lab 2** | Python types, Part 8.1 `planets` slicing, loops/dicts/menu app, NumPy/Pandas EDA & Matplotlib charts (`student_performance.csv`, Iris) |
| **Lab 3 – Lab 5** | Blind Search (BFS/DFS/UCS/IDS), Informed Search (GBFS/A* & graph search), Game Playing (Minimax Tic-Tac-Toe & Alpha-Beta pruning) |
| **Lab 6 – Lab 7 (v1 & v2)** | Local Search (Simple/Steepest/Stochastic/Random-Restart Hill Climbing), Genetic Algorithms (TSP, Timetable, Knapsack — Roulette, Tournament, Rank + elitism) |
| **Lab 8 & Lab 8.1** | Data Cleaning, Missingness, Outliers/Skewness/IQR, MinMax/Standard Scaling, Label/One-Hot/Ordinal Encoding, leakage-free `Pipeline` |
| **Mid Exam & Quizzes 1–3** | Past Mid Exam Q1–Q2 (QoS A* & Alpha-Beta pruned-leaf count), AI Quiz 1 (Campus A* + Minimax), Fall 2026 Quizzes 1–3 (EDA, Loan Prep, X-Ray CNN) |
| **Lab 10** | Perceptron math, TensorFlow/Keras ANN, activation/loss matrix, imbalance, Keras→PyTorch map |
| **Lab 11A** | Learning curves, K-Fold (fresh model per fold!), EarlyStopping, Dropout |
| **Lab 11B (DS)** | XAI: LIME surrogate steps, SHAP TreeExplainer/waterfall, LIME vs SHAP |
| **Lab 12 (DS)** | Hard/soft Voting, Blending (70/30 + `np.hstack`), Stacking (5-fold OOF), `SVC(probability=True)` trap |
| **Lab 13 (DS)** | CNN layers, `(B,C,H,W)` shapes, Flatten-size math, 5-line PyTorch loop |
| **Lab 14 (DS)** | K-Means (sklearn + **from scratch**), Elbow/inertia, Agglomerative + dendrogram, RFM |
| **Paste Any Lab / EL10** | Paste text or upload `.docx` → detects topic, maps prerequisites, extracts tasks, builds a starter script |
| **Final Exam Simulator** | 55 official lab &amp; exam questions with filter tabs, 25-minute timer, blueprint hide/show, rubric grading, run code |
| **Cheat Sheet** | Labs 1–8.1 quick reference, 6-step skeleton, loss/activation matrix, top-5 mistakes with fixes, package setup |

Every module has 5 tabs: **Learn → Question Paper &amp; Guide → Quiz → Fill-in-the-Blank Drill → Write Full Code**. Progress is saved in `localStorage` (the sidebar shows `x/3` completed practice parts per module and an overall readiness %).

## Practice loop that works

1. Read the **Learn** tab, play with the interactive playground (Perceptron boundary, learning curves, CNN shape calculator, K-Means stepper).
2. Pass the **Quiz** (theory traps that appear in exams).
3. Finish the **Drill** (syntax muscle memory).
4. In **Write Full Code**, hide the blueprint, write the whole script, click **Check Exam Rubric**, then **Run Python Locally** to see real output and matplotlib plots (local server only — the rubric and AI review still work on a static site).
5. Finish with the **Final Exam Simulator** under the 25-minute timer.

## Installing the heavy libraries

```bat
python -m pip install numpy pandas matplotlib scikit-learn scipy
python -m pip install tensorflow
python -m pip install torch torchvision
python -m pip install lime shap
```

TensorFlow currently supports Python 3.10–3.12 best. If `pip install tensorflow` fails on Python 3.13, install Python 3.12 and use `py -3.12 -m pip install tensorflow`, or implement the ANN in PyTorch (Lab 10 includes a Keras→PyTorch mapping table). The sidebar pill and the Cheat Sheet setup card show which packages the runner can import.

## Files

- `index.html`, `landing.css`, `landing.js` — landing page
- `app.html`, `styles.css`, `app.js` — lab studio shell, views, quiz/drill/rubric logic, playgrounds, runner calls, paste analyzer, AI tutor/review/generator
- `llm.js` — provider-agnostic LLM client; uses the local proxy when available, otherwise calls OpenAI-compatible providers directly from the browser (includes the no-key free preset)
- `data_bridge.js` — Stage 0 lessons (7 modules)
- `data_labs.js` — Labs 10–14 (6 modules, 18 exercises)
- `data_early_labs.js` — Labs 1–8.1, Lab 7 v1 &amp; v2, Mid Exam, and Fall 2026 Quizzes 1–3 (14 modules, 37 exercises)
- `data_papers.js` — Original Question Papers, sample I/O, marks, and step-by-step explanations for all 20 modules
- `papers/AL2002_Manuals_Quizzes_Mid.pdf` — Original Labs 1–8.1 manuals, Quizzes 1–3, and Mid Exam + AI Quiz 1 PDF
- `papers/AL2002_Labs_10_to_14_Manuals.pdf` — Original Labs 10–14 manuals (Perceptrons, Overfitting, XAI, Ensembles, CNNs, Clustering) PDF
- `data_cheatsheet.js` — exam skeleton, classical AI/search/preprocessing quick reference, matrices, mistakes, setup, paste-topic patterns
- `netlify.toml` — static Netlify deploy configuration (`publish = "."`, PDF range/cache headers, `/studio` route)
- `server.py` — static server + `/api/run` (Python execution, matplotlib capture) + `/api/extract-docx` + `/api/llm` + `/api/llm/models`
- `start-app.bat` — one-click launcher

## Deploy Publicly on Netlify

The repository includes `netlify.toml` (`publish = "."`, zero build step, PDF range & cache headers):

- **One-click deploy:** [Deploy to Netlify](https://app.netlify.com/start/deploy?repository=https://github.com/ahmykhan/MythicMasteryAI)
- Or in Netlify Dashboard: **Add new site → Import an existing project → GitHub → `ahmykhan/MythicMasteryAI`** (`main` branch, leave build command blank, publish directory `.`).
