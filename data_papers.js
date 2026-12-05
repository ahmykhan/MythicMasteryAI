/* Complete Original Question Papers, Intuition Guides, Multi-Part Final Breakdowns,
   Worked Visual Traces & Exam Trap Pairs for all 20 AL-2002 modules
   (Labs 1-8.1, Mid Exam, Quizzes 1-3, Labs 10-14). */
window.LAB_PAPERS = {
  "lab-1": {
    title: "Lab Manual 01: Python Basics, List Indexing & Slicing (Part 8.1), Collections & Academic System",
    source: "AL-2002 Lab Manual 01 (Merged PDF pp. 1–30)",
    pdfPage: 14,
    questions: [
      {
        label: "Topic 8.1 – 8.4: Python Lists, Indexing, Slicing, Modification & Comprehensions",
        meta: "Manual Examples (PDF pp. 14–17)",
        intuition: "Think of Python list indices like positions along a train track: positive numbers (0, 1, 2) count forward from the engine, while negative numbers (-1, -2) count backward from the caboose. Slicing [start : stop] cuts between track markers — it includes the start marker and stops right BEFORE the stop marker.",
        parts: [
          "Indexing: access planets[0], planets[1], planets[-1], planets[-2]",
          "Slicing: first 3 ([:3]), from index 3 ([3:]), middle ([1:-1]), last 3 ([-3:])",
          "Mutation & Helpers: rename index 3 to 'Malacandra', len/sorted/append/pop/index/'in'",
          "Comprehensions: squares, uppercase short planets (< 6 chars), negative counter"
        ],
        dryRun: [
          "planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']",
          "planets[1:-1] -> skips index 0 ('Mercury') and index -1 ('Neptune') -> 6 middle planets.",
          "AFTER planets[3] = 'Malacandra': len('Malacandra') == 10, so ONLY ['Venus', 'Earth'] have len < 6 -> ['VENUS!', 'EARTH!'].",
          "sum([num < 0 for num in [-1, 4, -3, 0]]) -> sum([True, False, True, False]) == 2."
        ],
        trapPair: {
          bad: "# Expecting planets[0:3] to include index 3 ('Mars'):\nplanets[0:3]  # misses index 3!",
          good: "# Stop index is EXCLUSIVE; negative slices count from the tail:\nplanets[:3]   # ['Mercury', 'Venus', 'Earth']\nplanets[-3:]  # ['Saturn', 'Uranus', 'Neptune']"
        },
        statement: `Consider the list of planets:
planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']

Tasks from Sections 8.1 to 8.4:
1. Positive & Negative Indexing: access planets[0], planets[1], planets[-1], planets[-2].
2. List Slicing:
   - First three planets: planets[0:3] and planets[:3]
   - From index 3 onward: planets[3:]
   - All planets except the first and last: planets[1:-1]
   - Last 3 planets: planets[-3:]
3. List Modification & Functions (Sections 8.2–8.3):
   - Rename 'Mars' to 'Malacandra' (planets[3] = 'Malacandra').
   - Compute len(planets), sorted(planets), planets.append('Pluto'), planets.pop(), planets.index('Earth'), and check 'Earth' in planets / 'Pluto' in planets.
4. List Comprehensions (Section 8.4):
   - Squares: [n**2 for n in range(10)]
   - Short uppercase shouted planets (< 6 chars): [planet.upper() + '!' for planet in planets if len(planet) < 6]
   - Negative count in one line: sum([num < 0 for num in nums])`,
        explanation: "Notice how mutating planets[3] = 'Malacandra' BEFORE running the comprehension shrinks the result from 3 planets ('Venus', 'Earth', 'Mars') down to 2 ('VENUS!', 'EARTH!') because 'Malacandra' has 10 characters."
      },
      {
        label: "Question 1: Number Analysis and Classification System",
        meta: "Exercise Q1 (PDF p. 24)",
        intuition: "Think of this like a mail-sorting machine at a post office: first strip duplicate envelopes using a set, then pass each unique number down four conveyor belts (Prime, Even, Odd, Negative) while stamping its exact label into a dictionary.",
        parts: [
          "Collect N integers into a list (with EOF-safe fallback for runner testing)",
          "Deduplicate via set / seen tracker",
          "Implement is_prime(n), is_even(n), and classify_number(n)",
          "Build prime/even/odd/negative lists + {num: label} dictionary",
          "Return (max_val, min_val, average) as a 3-tuple"
        ],
        dryRun: [
          "Input: [10, -5, 7, 10, 0, -4] -> unique values preserving order: [10, -5, 7, 0, -4]",
          "0 -> check n == 0 FIRST -> 'Zero' (and 0 % 2 == 0 so it counts as Even, NOT prime).",
          "-5 -> negative, odd -> 'Negative Odd' (is_prime(-5) must return False!).",
          "7 -> 7 >= 2 and no divisor in 2..int(7**0.5) -> Prime & Positive Odd."
        ],
        trapPair: {
          bad: "def is_prime(n):\n    for d in range(2, n):  # bugs on 0, 1, negatives!\n        if n % d == 0: return False\n    return True",
          good: "def is_prime(n):\n    if n < 2: return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0: return False\n    return True"
        },
        statement: `Write a Python program that analyzes multiple numbers entered by the user.
Requirements:
1. Ask the user for the number of values to analyze.
2. Store all values in a list.
3. Remove duplicate values using a set.
4. Create the following functions: is_prime(number), is_even(number), classify_number(number).
5. classify_number() should classify a number as: Positive Even, Positive Odd, Negative Even, Negative Odd, or Zero.
6. Use a loop to process every number.
7. Create separate lists for: Prime numbers, Even numbers, Odd numbers, Negative numbers.
8. Create a dictionary mapping: Number -> Classification (e.g., {10: "Positive Even", -5: "Negative Odd"}).
9. Calculate: Maximum value, Minimum value, Sum, Average.
10. Return maximum, minimum, and average as a tuple.
11. Display all results.`,
        explanation: "Check n == 0 BEFORE checking n > 0 / n < 0 inside classify_number(), and always return max_val, min_val, avg as a packed tuple."
      },
      {
        label: "Question 2: Text and Word Analysis System",
        meta: "Exercise Q2 (PDF pp. 24–25)",
        intuition: "Imagine scanning a book page with a highlighter: lowercase everything first so 'Python' and 'python' match, count each appearance in a tally dictionary, then bucket words by ruler length (Short <= 3, Medium 4–7, Long > 7).",
        parts: [
          "Lowercase sentence and .split() into word list",
          "Build unique word set + frequency dict using .get(w, 0) + 1",
          "Write find_longest_word(words) returning (word, len) tuple",
          "Classify word lengths via if/elif/else + comprehension for len(w) > 5"
        ],
        dryRun: [
          "'Python is easy and Python is powerful' -> lower + split -> 7 total words, 5 unique.",
          "freq = {'python': 2, 'is': 2, 'easy': 1, 'and': 1, 'powerful': 1}",
          "max(freq, key=freq.get) -> 'python' (2); find_longest_word -> ('powerful', 8)."
        ],
        trapPair: {
          bad: "freq = {}\nfor w in words:\n    freq[w] += 1  # KeyError on first appearance!",
          good: "freq = {}\nfor w in words:\n    freq[w] = freq.get(w, 0) + 1"
        },
        statement: `Write a Python program that analyzes a sentence entered by the user.
Requirements:
1. Input a complete sentence (e.g., "Python is easy and Python is powerful for artificial intelligence").
2. Convert the sentence to lowercase.
3. Split the sentence into individual words and store them in a list.
4. Create a set of unique words.
5. Create a dictionary to store word frequencies (e.g., {"python": 2, "is": 2, "easy": 1, ...}).
6. Create a function find_longest_word(words) that returns (longest_word, length) as a tuple.
7. Use a loop to count the frequency of every word.
8. Use if-elif-else to classify words: Length <= 3 -> Short, Length 4-7 -> Medium, Length > 7 -> Long.
9. Use a list comprehension to create a list containing words longer than 5 characters.
10. Display: Total number of words, Number of unique words, Most frequent word, Longest word, Word frequency dictionary.`,
        explanation: "Sorting unique >5-char words with sorted({w for w in words if len(w) > 5}) keeps the output clean and free of repeated tokens."
      },
      {
        label: "Question 3: Complete Academic Management System (Menu-Driven)",
        meta: "Exercise Q3 — Full-Length 13-Option System (PDF pp. 25–30)",
        intuition: "Think of this like building a mini university ERP from scratch using pure Python containers: each student is a dictionary holding personal details + enrolled records, while each course is an immutable tuple (id, name, credits, instructor) stored inside a central catalog dictionary.",
        parts: [
          "Options 1–3: Add Student, Add Course (tuple), Enroll with credit & duplicate checks",
          "Options 4–6: Weighted marks (10% Assign + 10% Quiz + 30% Mid + 50% Final), Attendance < 75% F override, GPA formula",
          "Options 7–9: Course analytics, Search by ID/Name/Dept, Top-5 Dense Rank tie-handling",
          "Options 10–12: Failed list, Scholarship (>= 3.50 GPA & >= 80% att & 0 fails), Unique Sets summary + 10 preloaded students"
        ],
        dryRun: [
          "Weighted % = 0.10*Assign + 0.10*Quiz + 0.30*Mid + 0.50*Final.",
          "Attendance Override: EVEN IF Weighted % == 92 (A), if Attendance == 70 (< 75) -> Grade = 'F - Attendance Shortage', GP = 0.0!",
          "GPA = sum(GP * Credits) / sum(Credits) across recorded courses -> round(gpa, 2).",
          "Dense Rank: [3.9, 3.8, 3.8, 3.5] -> Ranks #1, #2, #2, #3."
        ],
        trapPair: {
          bad: "# Applying attendance penalty AFTER GPA calculation:\ngpa = calc_gpa(records)\nif att < 75: print('Shortage')  # GPA stayed high!",
          good: "# Check attendance BEFORE storing grade point:\nif att < 75:\n    grade, gp = 'F - Attendance Shortage', 0.0"
        },
        statement: `Develop a menu-driven Python program called "Complete Academic Management System" for managing students, courses, marks, attendance, grades, and academic performance.
Menu (1–13):
1. Add New Student (Student ID, Name, Age, Department, Semester, Email — unique ID)
2. Add New Course (Course ID, Course name, Credit hours, Instructor name — unique ID)
3. Enroll Student in Course (check existence, duplicate enrollment, max credit hours)
4. Enter Student Marks and Attendance (Assignments 10%, Quizzes 10%, Midterm 30%, Final Exam 50%, Attendance %)
5. Calculate Student GPA: GPA = Sum(Grade Point * Credit Hours) / Sum(Credit Hours), rounded to 2 decimals
6. Display Student Academic Report
7. Display Course Statistics (enrolled count, high/low/avg %, passed/failed, highest grade, avg attendance)
8. Search Student (by ID, or case-insensitive Name/Department)
9. Display Top Performing Students (top 5 by GPA; tie -> same rank)
10. Display Failed Students (Grade == F OR Attendance < 75% -> "F - Attendance Shortage")
11. Display Scholarship-Eligible Students (GPA >= 3.50 AND all attendance >= 80% AND zero failures)
12. Display Unique Grades and Courses (sets of unique departments, instructors, courses, grades)
13. Exit

Grade scale:
85-100: A (4.0) | 80-84: A- (3.7) | 75-79: B+ (3.3) | 70-74: B (3.0) | 65-69: B- (2.7)
60-64: C+ (2.3) | 55-59: C (2.0) | 50-54: C- (1.7) | 45-49: D (1.0) | <45: F (0.0)
Additional Challenge: Preload >= 10 students and >= 5 courses interconnected across enrollments.`,
        explanation: "Wrap input() safely so preloaded students and automated reports run seamlessly even without live keyboard input, while preserving full interactive 1–13 menu navigation."
      }
    ]
  },

  "lab-2": {
    title: "Lab Manual 02: NumPy, Pandas Data Analysis & Matplotlib Visualization",
    source: "AL-2002 Lab Manual 02 (Merged PDF pp. 31–67)",
    pdfPage: 64,
    questions: [
      {
        label: "Question 1: University Student Performance Analysis (Full Parts A–H + Report)",
        meta: "Full-Length Multi-Part Paper — Parts A–H (PDF pp. 64–66)",
        intuition: "Think of Pandas like a programmable spreadsheet on steroids: instead of writing a Python for-loop over 120 students one row at a time, you transform entire columns simultaneously in one vectorized line — cleaning nulls, computing weighted grades, grouping by gender, and plotting 4 charts in under a second.",
        parts: [
          "Part A–B: Load CSV, inspect shape/dtypes/nunique/nulls & worst-null column",
          "Part C: Drop duplicates, impute missing numeric scores, clip/validate 0–100 marks",
          "Part D: Compute Mean, Median, Mode, Min, Max, Range across 6 columns",
          "Part E: Engineer Average_Quiz, Submission/Attendance rates & Overall_Performance",
          "Part F–G: Filter Top 10, Bottom 10, Attendance < 75%, High-GPA/Low-Final & Gender Groups",
          "Part H + Report: Render 4 labeled Matplotlib figures + formatted executive summary"
        ],
        dryRun: [
          "Part C check: print('Before:', before_shape, 'After:', df.shape) to prove duplicates/invalid rows were inspected.",
          "Part D Range: Pandas lacks a built-in .range() method -> col.max() - col.min(); Mode -> col.mode().iloc[0].",
          "Part E vectorized rates: df['Lecture_Attendance_Rate'] = (df['lectures_attended'] / df['total_lectures']) * 100.",
          "Part F boolean mask: df[(df['previous_gpa'] > df['previous_gpa'].mean()) & (df['final_marks'] < df['final_marks'].mean())]."
        ],
        trapPair: {
          bad: "# Overwriting previous chart and forgetting labels:\ndf.groupby('gender')['final_marks'].mean().plot(kind='bar')\nplt.hist(df['previous_gpa'])  # stacked onto SAME figure!",
          good: "# Fresh figure + explicit title, axis labels & grid per chart:\nplt.figure(figsize=(7, 4))\ndf.groupby('gender')['final_marks'].mean().plot(kind='bar')\nplt.title('Average Final Marks by Gender')\nplt.xlabel('Gender'); plt.ylabel('Marks'); plt.grid(True); plt.show()"
        },
        statement: `Analyze student_performance.csv using NumPy, Pandas, and Matplotlib:
- Part A (Dataset Loading): Load student_performance.csv; display first 10 rows, last 10 rows, shape (rows & columns), column names, and dtypes.
- Part B (Understanding): Identify numerical, categorical, and identifier attributes; show nunique() per column; count missing values per column and find which column has the most missing values.
- Part C (Cleaning): Detect and drop duplicates; fill missing values appropriately; check marks are within valid range (0–100); print shape before and after cleaning.
- Part D (Statistics): Calculate Mean, Median, Mode, Min, Max, and Range (max - min) for Quiz 1, Quiz 2, Quiz 3, Midterm, Final, and Previous GPA.
- Part E (Feature Engineering): Create Average_Quiz = (Q1+Q2+Q3)/3, Assignment_Submission_Rate, Lecture_Attendance_Rate, Lab_Attendance_Rate, and Overall_Performance.
- Part F (Student Insights): Top 10 & Bottom 10 students; students with Lecture_Attendance_Rate < 75%; students with Previous_GPA > mean but Final < mean; highest quiz avg, midterm, final, and GPA.
- Part G (Gender Analysis): Group by gender; compute average Quiz, Midterm, Final, GPA, Attendance; find highest-performing gender.
- Part H (4 Charts): (1) Bar chart: average final marks by gender; (2) Histogram: previous GPA distribution; (3) Scatter plot: lecture attendance vs final marks; (4) Bar chart: top 10 students by overall performance. Every plot needs title, xlabel, ylabel, legend/grid where appropriate.
- Final Report: Print Total Students, Average GPA, Average Quiz/Midterm/Final, Highest GPA & Final, Average Lecture/Lab Attendance, Count < 75% Attendance, Top & Lowest Student.`,
        explanation: "Every single part (A through H) maps cleanly to one short block of vectorized Pandas + Matplotlib — click '+ Mini CSV Data' in the Code Editor to test your full script immediately!"
      },
      {
        label: "Question 2: Iris Flower Dataset Statistical Analysis & Visualization",
        meta: "Exercise Q2 — 10-Step Pipeline (PDF p. 67)",
        intuition: "Iris is the 'Hello World' of data science: 150 flowers from 3 species (Setosa, Versicolor, Virginica) described by 4 petal/sepal lengths. Grouping by Species lets you see immediately why Virginica has the biggest petals while Setosa sits in its own compact cluster.",
        parts: [
          "Load Iris.csv (with sklearn fallback) + normalize column names",
          "Inspect head(10), tail(10), shape, types, nulls, duplicates",
          "Compute Mean, Median, Mode, Min, Max, Range for 4 measurements",
          "Groupby Species counts, percentages & means -> detect winning species via .idxmax()",
          "Plot 3 labeled charts: Histogram, Scatter colored by Species, Species Mean Bar Chart"
        ],
        dryRun: [
          "df.groupby('Species')['PetalLength'].mean().idxmax() -> automatically prints 'Iris-virginica' (or 'virginica').",
          "df['Species'].value_counts(normalize=True) * 100 -> 33.33% each across 150 rows."
        ],
        trapPair: {
          bad: "# Hardcoding Kaggle column names breaks clean CSVs:\ndf['PetalLengthCm']  # KeyError if column is 'PetalLength'!",
          good: "# Strip 'Cm' suffix or normalize column names on load:\ndf.columns = [c.replace('Cm', '') for c in df.columns]"
        },
        statement: `Using Iris.csv (150 samples across 3 species), write a complete NumPy, Pandas & Matplotlib program:
1. Load Iris.csv (or fallback cleanly to sklearn.datasets.load_iris).
2. Display first 10 and last 10 records, shape, column names, and data types.
3. Classify attributes into numerical, categorical, and identifier columns.
4. Check and print missing values and duplicate rows.
5. Compute mean, median, mode, min, max, and range for SepalLength, SepalWidth, PetalLength, PetalWidth.
6. Find which species has the highest average SepalLength, PetalLength, and PetalWidth.
7. Calculate count and percentage of flowers per species (value_counts(normalize=True) * 100).
8. Display mean measurements grouped by species.
9. Generate 3 labeled Matplotlib plots:
   - Histogram of Petal Length
   - Scatter plot of Petal Length vs Petal Width
   - Bar chart comparing average Petal Length of the three species
10. Automatically determine which species has the largest average petal area/size and print a final summary report.`,
        explanation: "Looping over df.groupby('Species') inside plt.scatter() colors the three Iris species clearly and attaches an automatic legend."
      }
    ]
  },

  "lab-3": {
    title: "Lab Manual 03: Blind Search Algorithms (BFS, DFS, UCS & IDS)",
    source: "AL-2002 Lab Manual 03 (Merged PDF pp. 68–83)",
    pdfPage: 82,
    questions: [
      {
        label: "Question 1: Robot Navigation Using BFS and DFS",
        meta: "Exercise Q1 (PDF p. 82)",
        intuition: "BFS is like ripples spreading evenly outward across a pond — it always reaches the shore in the fewest hops. DFS is like picking one tunnel in a maze and walking all the way until you hit a wall (or the exit) before backtracking.",
        parts: [
          "Implement BFS using collections.deque (FIFO queue) + visited tracking",
          "Implement DFS using stack / recursion + visited tracking",
          "Count expanded nodes and print both complete paths",
          "Compare paths to prove BFS finds the shortest hop path (3 edges vs 4)"
        ],
        dryRun: [
          "BFS frontier trace (A -> G): pop A -> push B, D; pop B -> push C, E; pop D (E seen); pop C -> push F; pop E -> G found! Path: A -> B -> E -> G (3 hops).",
          "DFS trace along first child: A -> B -> C -> F -> G (4 hops — found goal, NOT shortest!)."
        ],
        trapPair: {
          bad: "# Using list.pop(0) or marking visited ONLY on pop pushes duplicates:\nq.append(nbr)  # node E gets queued from BOTH B and D!",
          good: "# Mark visited AT ENQUEUE time with collections.deque:\nif nbr not in visited:\n    visited.add(nbr)\n    q.append((nbr, path + [nbr]))"
        },
        statement: `Given directed graph:
graph = {'A': ['B','D'], 'B': ['C','E'], 'C': ['F'], 'D': ['E'], 'E': ['F','G'], 'F': ['G'], 'G': []}
Write a Python program that:
- Takes starting and goal locations from the user (defaults A -> G if non-interactive).
- Finds a path using Breadth-First Search (BFS with deque).
- Finds a path using Depth-First Search (DFS with stack or recursion).
- Displays both paths AND counts/displays the number of nodes expanded by each algorithm.
- Compares the two results and determines which algorithm finds the shorter path.`,
        explanation: "BFS expands nodes strictly by depth level, guaranteeing the minimum-edge path on unweighted graphs, whereas DFS follows one branch deep first."
      },
      {
        label: "Question 2: Cheapest Delivery Using Uniform Cost Search (UCS)",
        meta: "Exercise Q2 (PDF p. 82)",
        intuition: "Imagine shipping a package where roads have different toll fees: BFS counts number of highways (direct Lahore->Islamabad->Karachi = 2 hops, cost 15!), whereas UCS always opens the lowest-total-toll truck next, finding Lahore->Multan->Karachi for cost 9.",
        parts: [
          "Represent weighted edges in an adjacency dict",
          "Create a Node class with __lt__(self, other) comparing g-cost",
          "Run heapq priority queue returning ONLY when goal is popped",
          "Print route, minimum total cost (9), and expansion order"
        ],
        dryRun: [
          "Pop Lahore (cost 0) -> push Multan (3), Islamabad (5).",
          "Pop Multan (cost 3) -> push Karachi (3+6=9), Quetta (3+8=11).",
          "Pop Islamabad (cost 5) -> push Peshawar (9), Karachi (15).",
          "Pop Karachi (cost 9) -> GOAL! Total cost = 9 via Lahore -> Multan -> Karachi."
        ],
        trapPair: {
          bad: "class Node:\n    def __init__(self, cost, name): ...\n# Missing __lt__ -> TypeError when heapq ties!",
          good: "class Node:\n    def __init__(self, cost, name, path):\n        self.cost, self.name, self.path = cost, name, path\n    def __lt__(self, other):\n        return self.cost < other.cost"
        },
        statement: `Weighted city graph:
graph = {
  'Lahore': [('Islamabad', 5), ('Multan', 3)],
  'Islamabad': [('Peshawar', 4), ('Karachi', 10)],
  'Multan': [('Karachi', 6), ('Quetta', 8)],
  'Peshawar': [('Karachi', 7)],
  'Quetta': [('Karachi', 4)],
  'Karachi': []
}
Requirements:
- Implement Uniform Cost Search using heapq priority queue.
- Store each search state using a Node class (must define __lt__ for heapq tie-breaking!).
- Find the minimum-cost route between two cities entered by the user (e.g. Lahore -> Karachi).
- Display complete route, total transportation cost (9), and expansion order.`,
        explanation: "In UCS, NEVER stop when a neighbor equals the goal — a cheaper path may still sit in the heap. Always check goal == node.name AFTER heapq.heappop()!"
      },
      {
        label: "Question 3: Puzzle Solver Using Iterative Deepening Search (IDS)",
        meta: "Exercise Q3 (PDF p. 83)",
        intuition: "IDS gives you the best of both worlds: it uses tiny DFS memory while searching depth 0, then depth 1, then depth 2, then depth 3 — so like BFS, it is guaranteed to discover the shallowest goal first without blowing up RAM!",
        parts: [
          "Read/auto-create graph.txt into adjacency dict + Node class",
          "Implement depth-limited DFS (DLS) for a fixed depth limit",
          "Loop limit = 0, 1, 2, ... until goal I is found at depth 3",
          "Display nodes explored per limit and final path A -> C -> G -> I"
        ],
        dryRun: [
          "Limit 0: [A]",
          "Limit 1: [A, B, C]",
          "Limit 2: [A, B, D, E, C, F, G]",
          "Limit 3: [A, B, D, E, H, C, F, G, I] -> FOUND! Depth = 3, Path = A -> C -> G -> I."
        ],
        trapPair: {
          bad: "# Sharing ONE global visited set across depth limits:\nvisited = set()\nfor limit in range(10): dls('A', limit, visited)  # Depth 1 fails because Depth 0 already visited 'A'!",
          good: "# Fresh visited/path set inside EACH depth-limit pass:\nfor limit in range(max_depth + 1):\n    res = dls('A', limit, set())"
        },
        statement: `Search tree:
       A
     /   \\
    B     C
   / \\   / \\
  D   E F   G
     /       \\
    H         I
Requirements:
- Read the graph from graph.txt (auto-create default file if absent) into an adjacency list.
- Represent each state using a Node class.
- Implement Depth-Limited DFS (DLS) starting at depth limit 0, increasing limit by 1 after each failed search.
- Take start ('A') and goal ('I') from user.
- Display: depth limit where goal was found (3), path from A to goal (A -> C -> G -> I), and nodes explored at each depth limit.`,
        explanation: "Each DLS iteration starts fresh from the root with a clean path tracker so shallower nodes aren't falsely skipped at the next depth limit."
      }
    ]
  },

  "lab-4": {
    title: "Lab Manual 04: Informed Search (Greedy Best-First Search & A* Grid Planner)",
    source: "AL-2002 Lab Manual 04 (Merged PDF pp. 84–91)",
    pdfPage: 89,
    questions: [
      {
        label: "Question 1: Greedy Best-First Search (GBFS) on Graph",
        meta: "Exercise Q1 (PDF p. 89)",
        intuition: "GBFS is like following a compass arrow straight toward the mountain peak while completely ignoring how steep or muddy the road behind you was: f(n) = h(n) only. It is fast, though not guaranteed optimal on misleading detours.",
        parts: [
          "Build undirected adjacency list including D-G edge",
          "Order heapq priority queue solely by h(n)",
          "Print expansion order with h(n) values and final path A -> B -> E -> G"
        ],
        dryRun: [
          "Pop ('A', h=6) -> push B(4), C(5).",
          "Pop ('B', h=4) -> push D(2), E(1).",
          "Pop ('E', h=1) -> push G(0).",
          "Pop ('G', h=0) -> Path = A -> B -> E -> G (4 expanded nodes)."
        ],
        trapPair: {
          bad: "# Adding g(n) turns GBFS into A*:\nheapq.heappush(pq, (g + h[nbr], nbr))",
          good: "# Pure GBFS uses ONLY heuristic h(n):\nheapq.heappush(pq, (h[nbr], nbr, path + [nbr]))"
        },
        statement: `Graph edges: A-B, A-C, B-D, B-E, C-E, D-G, E-G (undirected).
Heuristics: heuristic = {'A': 6, 'B': 4, 'C': 5, 'D': 2, 'E': 1, 'G': 0}.
Requirements:
1. Represent graph using an adjacency list.
2. Implement GBFS using a priority queue (heapq) ordering solely by f(n) = h(n), ignoring g(n).
3. Display order of expanded nodes and their h(n) values.
4. Display final path from A to G and total number of expanded nodes.`,
        explanation: "Because B->E drops heuristic immediately to 1, GBFS skips C and D and arrives straight at G in 4 expansions."
      },
      {
        label: "Question 2 + Extra Challenge: A* Grid Path Planner vs GBFS",
        meta: "Exercise Q2 (PDF pp. 89–90)",
        intuition: "Think of A* as a smart GPS combining TWO numbers: g(n) = miles you have ALREADY driven (reality!) plus h(n) = straight Manhattan blocks still remaining (estimate). Because Manhattan distance never overestimates 4-way grid steps, A* is mathematically guaranteed to return the shortest safe path!",
        parts: [
          "Parse 5x5 grid with S, G, 0 free, 1 wall obstacles",
          "Compute Manhattan heuristic h(n) = |r1 - r2| + |c1 - c2| and f(n) = g(n) + h(n)",
          "Track best g_score[state] + parent pointers; print expanded g/h/f + '*' grid overlay",
          "Extra Challenge: Run both GBFS & A* on the same grid and compare expanded nodes"
        ],
        dryRun: [
          "Start (0,0): g=0, h=|0-4|+|0-4|=8 -> f=8.",
          "Manhattan grid distance from (0,0) to (4,4) cannot be shorter than 8 -> optimal path cost = 8!",
          "GBFS expands 9 nodes here vs A* expanding 14, because GBFS doesn't verify alternative equal-cost branches — though GBFS can fall into U-shaped dead-end traps where A* stays optimal."
        ],
        trapPair: {
          bad: "# Using Euclidean sqrt(dx^2 + dy^2) vs integer steps or failing to check better g:\nif nbr not in visited:  # skips shorter path discovered later!",
          good: "# Re-relax whenever tentative_g < best_g.get(nbr, inf):\nif ng < best_g.get(nbr, float('inf')):\n    best_g[nbr] = ng\n    heapq.heappush(pq, (ng + manhattan(nbr, goal), ng, nbr))"
        },
        statement: `5x5 Grid (S=start, G=goal, 0=free, 1=blocked):
S  0  0  1  0
0  1  0  1  0
0  0  0  0  0
1  1  1  0  0
0  0  0  0  G

Requirements:
1. Take grid input (or default 5x5 grid), find S and G.
2. 4-directional movement (up, down, left, right); block cells with '1'.
3. Use Manhattan heuristic: h(n) = |x1 - x2| + |y1 - y2|, f(n) = g(n) + h(n).
4. Priority queue pops lowest f(n); store parent pointers for path reconstruction.
5. Print g(n), h(n), f(n) for every expanded cell, print final grid with '*' along path, print Total Path Cost (8), or "No path exists." if unreachable.
6. Extra Challenge: Run both GBFS and A* on the same grid and report which expands fewer nodes.`,
        explanation: "Storing g_score dict and updating parents when a cheaper g is found guarantees optimality even on weighted or tricky detour mazes."
      }
    ]
  },

  "lab-5": {
    title: "Lab Manual 05: Game Playing — Minimax & Alpha-Beta Pruning",
    source: "AL-2002 Lab Manual 05 (Merged PDF pp. 92–101)",
    pdfPage: 99,
    questions: [
      {
        label: "Question 1: AI Tic-Tac-Toe Using Minimax",
        meta: "Exercise Q1 (PDF pp. 99–100)",
        intuition: "Minimax plays out every possible future in your head assuming your opponent is a genius: MAX picks the move with the highest worst-case outcome, while MIN always tries to drag the score as low as possible.",
        parts: [
          "Implement display_board(), is_terminal(), get_possible_moves(), make_move()",
          "Implement recursive minimax(board, is_max) with +1 / -1 / 0 utilities",
          "Evaluate all empty squares via find_best_move() and pick (2, 0)"
        ],
        dryRun: [
          "Board has X at (0,0), (0,2), (1,1) and O at (0,1), (1,0), (2,2).",
          "Candidate empty cells: (1,2), (2,0), (2,1).",
          "Placing X at (2,0) completes the anti-diagonal (0,2)-(1,1)-(2,0) -> immediate +1 WIN!"
        ],
        trapPair: {
          bad: "# Forgetting to undo or copy the board between sibling moves:\nboard[r][c] = 'X'\nscore = minimax(board, False)  # leaks X onto sibling branches!",
          good: "# Undo move immediately after recursion (or copy):\nboard[r][c] = 'X'\nscore = minimax(board, False)\nboard[r][c] = ' '"
        },
        statement: `Computer = X (MAX, tries to maximize score), Human = O (MIN, tries to minimize score).
Utilities: X wins = +1, O wins = -1, Draw = 0.
Initial board:
 X | O | X
---+---+---
 O | X |  
---+---+---
   |   | O

Required functions:
display_board(), is_terminal(), get_possible_moves(), make_move(), minimax(), find_best_move().
Task: Evaluate all candidate moves recursively and display the best move for X and its utility.`,
        explanation: "Backtracking the board cell to ' ' after each recursive call ensures sibling candidate moves evaluate cleanly without mutating the parent board."
      },
      {
        label: "Question 2: Alpha-Beta Pruning on Strategy Game Tree",
        meta: "Exercise Q2 (PDF pp. 100–101)",
        intuition: "Alpha-Beta is like shopping with a strict guarantee: if Store A already offered you a laptop for $500 (beta=5), and while checking Store B's branch you already see a price tag starting at $600+ (MAX>=6), you walk straight out without wasting time reading the rest of Store B's catalog!",
        parts: [
          "Track alpha (MAX's guaranteed lower bound, starts -inf) & beta (MIN's upper bound, starts +inf)",
          "Update alpha = max(alpha, val) at MAX, beta = min(beta, val) at MIN",
          "Prune whenever alpha >= beta; report Optimal Utility (6), Best Move (B), Visited (19), Pruned (2)"
        ],
        dryRun: [
          "Root -> A(MIN): C(MAX) reads [3,5] -> 5. A updates beta = 5.",
          "D(MAX) reads 6: 6 >= beta(5) -> PRUNE leaf 9! A picks min(5, 6) = 5.",
          "E(MAX) reads [1,2] -> 2. A returns 2 -> Root updates alpha = 2 (Best = A).",
          "Root -> B(MIN, alpha=2): F(MAX) reads [7,4] -> 7 (B beta=7). G(MAX) reads 8 >= beta(7) -> PRUNE leaf 3! H(MAX) reads [5,6] -> 6. B returns min(7,8,6) = 6 -> Root alpha = 6 (Best = B)!"
        ],
        trapPair: {
          bad: "# Checking pruning with strict > instead of >= misses equal cutoffs:\nif alpha > beta: break",
          good: "# Always prune on alpha >= beta (tie never improves parent):\nif alpha >= beta:\n    pruned += 1\n    break"
        },
        statement: `Game tree:
Root = MAX
├── A (MIN): C (MAX: [3, 5]), D (MAX: [6, 9]), E (MAX: [1, 2])
└── B (MIN): F (MAX: [7, 4]), G (MAX: [8, 3]), H (MAX: [5, 6])

Requirements:
- Maintain alpha (init -inf) and beta (init +inf).
- At MAX nodes: update alpha = max(alpha, val); prune remaining children when alpha >= beta.
- At MIN nodes: update beta = min(beta, val); prune remaining children when alpha >= beta.
- Print visited nodes with Alpha/Beta values, print PRUNED events, and output:
  Optimal Utility = ?
  Best First Move = ?
  Total Nodes Visited = ?
  Total Nodes Pruned = ?`,
        explanation: "Two leaf nodes (9 under D and 3 under G) are pruned immediately, returning Optimal Utility = 6 via Best First Move = B after 19 total node visits."
      }
    ]
  },

  "lab-6": {
    title: "Lab Manual 06: Local Search — Hill Climbing & Random-Restart Search",
    source: "AL-2002 Lab Manual 06 (Merged PDF pp. 102–110)",
    pdfPage: 106,
    questions: [
      {
        label: "Question 1: Three Hill Climbing Strategies on 5x5 Matrix",
        meta: "Exercise Q1 (PDF pp. 106–108)",
        intuition: "Think of hiking in thick fog toward the highest peak: Simple HC steps onto the very first upward tile it sees; Steepest-Ascent checks all 4 compass steps first and picks the tallest; Stochastic flips a coin among all uphill steps.",
        parts: [
          "Implement Simple Hill Climbing (first strictly better neighbor)",
          "Implement Steepest-Ascent Hill Climbing (highest strictly better neighbor)",
          "Implement Stochastic Hill Climbing (random pick among strictly better neighbors)",
          "Stop at local peak, print path, position, value (10 at (3,3)) & moves"
        ],
        dryRun: [
          "From (0,0)=2: neighbors are Right (0,1)=4 and Down (1,0)=3.",
          "Steepest checks both -> picks (0,1)=4 -> (1,1)=6 -> (1,2)=7 -> (2,2)=8 -> (3,2)=9 -> (3,3)=10 (STOP — all neighbors < 10!)."
        ],
        trapPair: {
          bad: "# Allowing >= moves cycles endlessly across equal-height plateaus:\nif grid[nr][nc] >= grid[r][c]:",
          good: "# Require STRICT improvement > so Hill Climbing always terminates:\nif grid[nr][nc] > grid[r][c]:"
        },
        statement: `5x5 Reward Matrix (start S at (0,0) value=2 or 0, find peak):
S  4  5  3  2
3  6  7  4  1
2  5  8  6  3
4  7  9  10 5
1  3  6  8  7
Implement & compare on the same 4-neighbor matrix:
1. Simple Hill Climbing (move to the FIRST neighbor strictly better than current).
2. Steepest-Ascent Hill Climbing (examine ALL neighbors, move to the HIGHEST strictly better neighbor).
3. Stochastic Hill Climbing (randomly choose among strictly better neighbors).
Stop when no neighbor has a higher value; print full path, final position, final value (10 at (3,3)), total moves, and stopping message.`,
        explanation: "All three variants terminate automatically once no 4-connected neighbor holds a strictly higher reward."
      },
      {
        label: "Question 2: Emergency Rescue Robot via Random-Restart Hill Climbing",
        meta: "Exercise Q2 (PDF pp. 108–110)",
        intuition: "If plain Hill Climbing gets stuck in a dead-end corner behind 'X' rubble walls, don't give up — teleport the rescue bot to a different clear room and hike downhill toward G again! Over K=5 random restarts, one run clears the corridor.",
        parts: [
          "Represent 6x6 building grid with X obstacles and decreasing distance values toward G=0",
          "Implement downhill HC avoiding X and already-visited cells",
          "Wrap inside K=5 Random Restarts picking valid free starting cells and return best path"
        ],
        dryRun: [
          "Goal G sits at (5,5)=0; wall X blocks column 3 except row 3 corridor (3,2)->(3,3)->(4,3)->(5,3)->(5,4)->(5,5).",
          "Values decrease toward G (8 -> 7 -> ... -> 0), so progress means MINIMIZING cell cost + Manhattan distance!"
        ],
        trapPair: {
          bad: "# Maximizing grid values climbs BACKWARD to (0,1)=8 away from G=0!\nif val > cur_val:",
          good: "# Move DOWNHILL toward G (score = val + manhattan_to_goal):\nif score < cur_score:"
        },
        statement: `6x6 Building Matrix (Restarts = 5, X = blocked, S = start, G = goal):
S  8  7  X  5  4
7  6  5  X  4  3
X  5  X  X  3  2
4  4  3  2  2  1
3  X  X  1  X  0
2  1  1  1  1  G

Task:
- Run downhill Hill Climbing maximizing progress toward G (minimizing numeric cost / Manhattan distance toward G=0).
- Notice that starting at (0,0) (S) can get trapped around obstacles X!
- Implement Random-Restart Hill Climbing: on failure, pick a new valid free starting cell and repeat for K=5 restarts; track and print the best path found and its length.`,
        explanation: "Because cell numbers encode remaining cost down to G=0, minimizing cost + distance with random restarts finds the corridor cleanly."
      }
    ]
  },

  "lab-7": {
    title: "Lab Manual 07 (v1): Genetic Algorithms — TSP, Timetabling & 0/1 Knapsack",
    source: "AL-2002 Lab Manual 07 v1 (Merged PDF pp. 111–124)",
    pdfPage: 120,
    questions: [
      {
        label: "Question 1: Traveling Salesperson Problem (5 Cities Delivery Route)",
        meta: "Exercise Q1 (PDF pp. 120–121)",
        intuition: "A Genetic Algorithm breeds solutions like living organisms: better routes survive and swap clean path segments (Order Crossover) without duplicating cities, while tiny swap mutations prevent the population from getting stale.",
        parts: [
          "Represent route as permutation starting/ending at A",
          "Compute fitness = 1 / total_distance",
          "Implement Order Crossover (OX) + Swap Mutation + Elitism (Pop=10, Gen=20)"
        ],
        dryRun: [
          "Route ['A','B','E','C','D','A'] costs: A->B(4) + B->E(2) + E->C(4) + C->D(6) + D->A(3) = 19 (global optimum!).",
          "Order Crossover keeps slice p1[l:r] fixed and inserts unused cities from p2 in left-to-right order -> zero duplicate cities!"
        ],
        trapPair: {
          bad: "# 1-point slice crossover breaks permutations:\nchild = p1[:2] + p2[2:]  # e.g. ['A','B','B','D'] visits B twice!",
          good: "# Order Crossover preserves valid permutations:\nslice_ = p1[l:r]\nrest = [c for c in p2 if c not in slice_]"
        },
        statement: `5 cities (A, B, C, D, E) with symmetric distance matrix:
  A: [0,4,7,3,6], B: [4,0,5,8,2], C: [7,5,0,6,4], D: [3,8,6,0,5], E: [6,2,4,5,0]
Sample Parameters: Locations=5, Pop=10, Generations=20, Mutation Rate=0.1.
Requirements:
- Generate random permutation routes starting/ending at A (visit each city once).
- Fitness favors shorter distance (fitness = 1 / total_distance).
- Apply selection, Order Crossover (OX) so cities never duplicate, swap mutation, and elitism.
- Print best route and minimum distance (true global optimum is 19 via A-B-E-C-D-A or A-D-C-E-B-A).`,
        explanation: "Adding Elitism (keeping the best route intact into the next generation) ensures your best-found route distance never degrades across generations."
      },
      {
        label: "Question 2: University Course Timetabling (Conflict Minimization)",
        meta: "Exercise Q2 (PDF pp. 121–122)",
        intuition: "Each chromosome is just 4 numbers [slot_A, slot_B, slot_C, slot_D]. Whenever two conflicted courses share the same slot, we add +1 penalty — and our goal is fitness = 1 / (1 + 0) = 1.0!",
        parts: [
          "Encode 4 courses as slot list [1..4]",
          "Count conflicting course pairs and score fitness = 1 / (1 + conflicts)",
          "Evolve with selection, crossover, mutation & early stop at conflicts == 0"
        ],
        dryRun: [
          "Conflict pairs: (A,B), (A,C), (B,D), (C,D).",
          "Schedule [1, 2, 3, 4] -> 0 shared slots -> conflicts = 0 -> fitness = 1.0 -> stop early!"
        ],
        trapPair: {
          bad: "# Computing fitness = 1 / conflicts divides by ZERO when solved!\nfitness = 1 / conflicts  # ZeroDivisionError at perfection!",
          good: "# Always add +1 in the denominator:\nfitness = 1.0 / (1 + conflicts)"
        },
        statement: `4 courses [A, B, C, D], 4 slots (1=9:00 AM, 2=10:00 AM, 3=11:00 AM, 4=12:00 PM).
Shared-student conflicts: A<->(B,C), B<->(A,D), C<->(A,D), D<->(B,C).
Sample Parameters: Pop=8, Generations=30.
Requirements:
- Chromosome = list of 4 slot IDs [sA, sB, sC, sD] in {1..4}.
- Fitness = 1 / (1 + conflicts) -> Fitness 1.0 when conflicts == 0!
- Stop early when a 0-conflict timetable is found and display course-to-time mapping, conflicts, and fitness.`,
        explanation: "1 / (1 + conflicts) avoids division by zero and cleanly reaches 1.0 the instant zero collisions remain."
      },
      {
        label: "Question 3: 0/1 Knapsack Backpack Optimization (Max Weight 15 kg)",
        meta: "Exercise Q3 (PDF pp. 122–124)",
        intuition: "Packing a backpack is a 6-switch binary board [0/1, ..., 0/1]. Flip switches to maximize dollar value — while immediately setting fitness = 0 if the bag breaks the 15 kg limit!",
        parts: [
          "Encode 6 binary bits representing items P1..P6",
          "Apply hard penalty: fitness = 0 if total_weight > 15",
          "Run crossover, bit-flip mutation & elitism; display best subset, weight & value"
        ],
        dryRun: [
          "P3(7kg, 40) + P5(2kg, 20) + P6(6kg, 35) = chromosome [0,0,1,0,1,1] -> Weight 15 kg, Value = 95!"
        ],
        trapPair: {
          bad: "# Only clipping value instead of zeroing fitness lets overweight items creep in:",
          good: "# Hard feasibility gate kills overweight chromosomes instantly:\nreturn total_value if total_weight <= 15 else 0"
        },
        statement: `Products (weight, value): P1(5,30), P2(4,25), P3(7,40), P4(3,15), P5(2,20), P6(6,35). Capacity = 15 kg.
Sample Parameters: Pop=10, Generations=20, Mutation Rate=0.1.
Requirements:
- Binary chromosome of length 6 (1 = selected, 0 = skipped).
- Penalize solutions exceeding 15 kg (fitness = 0 when weight > 15).
- Display best chromosome, selected products, total weight (<= 15 kg), and total value.`,
        explanation: "Bit-flip mutation (1 - gene) paired with elitism converges reliably to 90–95 value within <= 15 kg."
      }
    ]
  },

  "lab-7b": {
    title: "Lab Manual 07 (v2): GA Selection Algorithms — Roulette, Tournament & Rank",
    source: "AL-2002 Lab Manual 07 v2 (Merged PDF pp. 125–142)",
    pdfPage: 129,
    questions: [
      {
        label: "Selection Methods Comparison + Q1–Q3 with User-Selectable Selection Strategy",
        meta: "Manual Part 1.4 & Exercises Q1–Q3 (PDF pp. 129–142)",
        intuition: "Roulette spins a wheel sized by raw score (one superstar can hog 90% of the wheel!). Tournament picks k random contenders and keeps the best. Rank sorts everyone 1..N first so nobody hogs the wheel.",
        parts: [
          "Implement Roulette Wheel (prob proportional to fitness)",
          "Implement Tournament Selection (best of k=3 random samples)",
          "Implement Rank Selection (sort worst=1..best=N, sample by rank / sum_ranks)",
          "Wire selectable strategy into TSP / Timetabling / 0/1 Knapsack"
        ],
        dryRun: [
          "Suppose 4 chromosomes have fitness [0, 0, 10, 90]: Roulette gives 90% to #4 and 0% to #1/#2 -> instant stagnation!",
          "Rank assigns ranks [1, 2, 3, 4] (probs 10%, 20%, 30%, 40%) -> preserves diversity!"
        ],
        trapPair: {
          bad: "# Roulette crashes on ZeroDivisionError when all chromosomes are overweight (sum(fit) == 0)!",
          good: "# Always guard total_fit == 0 by returning random.choice(pop):\nif total_fit <= 0: return random.choice(pop)"
        },
        statement: `Second edition of Lab 07 adding explicit parent selection algorithms (Part 1.4):
1. Tournament Selection: Pick k random individuals from population (e.g. k=2 or k=3); the highest-fitness contender wins.
2. Linear Rank Selection: Sort population by fitness (worst = rank 1, best = rank N) and assign selection probability proportional to rank / Sum(ranks) — prevents one dominant individual from taking over too fast.
3. Roulette Wheel Selection: Probability = fitness_i / Sum(fitness).

Exercises Q1 (TSP), Q2 (Timetable), Q3 (0/1 Knapsack):
- Same problem data as v1, plus Q3 explicitly requires allowing the user to select Roulette Wheel, Tournament, or Rank Selection!`,
        explanation: "Tournament selection works even with zero/negative fitness and tunes pressure cleanly via k."
      }
    ]
  },

  "lab-8": {
    title: "Lab Manual 08: Data Cleaning, Missing Values, Outliers, Scaling & Encoding",
    source: "AL-2002 Lab Manual 08 (Merged PDF pp. 143–157)",
    pdfPage: 156,
    questions: [
      {
        label: "Question 1: Titanic Data Inspection and Cleaning (Full Tasks 1–11)",
        meta: "Full-Length Multi-Part Spec — 11 Tasks (PDF p. 156)",
        intuition: "Never hit df.dropna() blindly on real data! On Titanic, the Cabin column is missing ~77% of the time — dropping every row with any missing cell wipes out almost the entire ship just because people in 3rd class didn't have numbered cabins.",
        parts: [
          "Tasks 1–3: Load train.csv, display head/shape/info/missing counts",
          "Tasks 4–7: Compare dropna() vs dropping Cabin + imputing Age (median) & Embarked (mode) + drop duplicates",
          "Tasks 8–11: Demonstrate pd.to_numeric/to_datetime(errors='coerce'), astype/convert_dtypes, verify 0 nulls"
        ],
        dryRun: [
          "Raw Titanic: 891 rows -> df.dropna() leaves ~183 rows (~79% data deleted!).",
          "Smart cleaning: drop Cabin -> fill Age median -> fill Embarked mode -> keeps all 891 rows with 0 nulls!"
        ],
        trapPair: {
          bad: "df = df.dropna()  # deletes ~700 passengers because Cabin is sparse!",
          good: "df = df.drop(columns=['Cabin'])\ndf['Age'] = df['Age'].fillna(df['Age'].median())\ndf['Embarked'] = df['Embarked'].fillna(df['Embarked'].mode()[0])"
        },
        statement: `Dataset: Titanic train.csv
Complete all 11 tasks:
1. Load train.csv with Pandas.
2. Display first 5 rows, shape, columns, and df.info().
3. Count missing values per column; list columns with nulls.
4. Compare two missing-value strategies: dropna() vs imputing Age with median and Embarked with mode.
5. Compare row counts and explain why targeted imputation beats blind dropna().
6. Inspect Cabin nulls (~77% missing) and drop Cabin with explanation.
7. Count & drop duplicate rows; report removed count.
8. Convert Age & Fare with pd.to_numeric(errors='coerce') and explain coercion to NaN.
9. Demonstrate pd.to_datetime(errors='coerce') on sample dates including an invalid string.
10. Demonstrate .astype(), .infer_objects(), and .convert_dtypes() with before/after dtypes.
11. Print final shape, dtypes, and missing counts.`,
        explanation: "Use errors='coerce' whenever dirty strings appear in numeric or date fields so unparseable entries safely become NaN/NaT instead of crashing."
      },
      {
        label: "Question 2: Outliers (IQR), Scaling & Skewness (Full Tasks 1–10)",
        meta: "Full-Length Multi-Part Spec — 10 Tasks (PDF pp. 156–157)",
        intuition: "IQR fences draw normal boundaries [Q1 - 1.5*IQR, Q3 + 1.5*IQR] around data. Instead of deleting VIP $512 Titanic tickets (real customers, not broken sensors!), Winsorization caps extreme values down to the upper fence while keeping the row.",
        parts: [
          "Tasks 1–4: Compute Q1, Q3, IQR, outlier bounds on Fare + clip instead of deleting",
          "Tasks 5–8: Apply MinMaxScaler, StandardScaler, Fare histogram & skewness check",
          "Tasks 9–10: Explain Normalization vs Standardization + fit scaler ONLY on train split"
        ],
        dryRun: [
          "IQR = Q3 - Q1; upper_bound = Q3 + 1.5 * IQR.",
          "df['Fare_capped'] = df['Fare'].clip(lower, upper) -> outliers after capping == 0!",
          "train_test_split FIRST -> scaler.fit(X_train) -> scaler.transform(X_test)."
        ],
        trapPair: {
          bad: "# Leakage! Test fares altered min/max/mean/std:\nX_scaled = StandardScaler().fit_transform(X)\nX_tr, X_te = train_test_split(X_scaled)",
          good: "# Split FIRST, fit ONLY on training fold:\nX_tr, X_te = train_test_split(X, test_size=0.2, random_state=42)\nsc = StandardScaler().fit(X_tr)\nX_te_s = sc.transform(X_te)"
        },
        statement: `Use cleaned Titanic data (Age, Fare):
1. Select Age & Fare and print .describe().
2. Compute Q1, Q3, IQR = Q3 - Q1, lower_bound = Q1 - 1.5*IQR, upper_bound = Q3 + 1.5*IQR for Fare.
3. Count outliers before and after capping/clipping at [lower, upper].
4. Explain why legitimate high-fare tickets shouldn't blindly be deleted.
5. Apply MinMaxScaler to Age & Fare; display first 5 rows + min/max.
6. Apply StandardScaler; display first 5 rows, mean (~0), std (~1).
7. Plot a Matplotlib histogram of Fare.
8. Compute Fare skewness (SciPy/Pandas): |skew| <= 0.5 ~ symmetric; |skew| > 1 ~ highly skewed.
9. Explain Normalization vs Standardization and which ML algorithms benefit (KNN, SVM, Gradient Descent, Neural Nets).
10. Split numerical data first (train_test_split), fit scaler ONLY on train, and call .transform() on test.`,
        explanation: "Distance-based and gradient models (KNN, SVM, Logistic Regression, Neural Nets) depend heavily on scaled inputs, whereas tree models are invariant to monotonic scaling."
      },
      {
        label: "Question 3: Categorical Encoding & Leakage-Free Pipeline (Full Tasks 1–11)",
        meta: "Full-Length Multi-Part Spec — 11 Tasks (PDF p. 157)",
        intuition: "LabelEncoder assigns 0, 1, 2 — which tells a linear model 'Southampton (2) is twice Cherbourg (0)!' Use One-Hot columns for unordered names (Sex, Embarked) and reserve Ordinal numbers ONLY when order is real (Pclass: 3rd->0 < 2nd->1 < 1st->2).",
        parts: [
          "Tasks 1–3: Split 80/20 BEFORE fitting ANY imputer, encoder, or scaler",
          "Tasks 4–6: Show LabelEncoder trap vs One-Hot (Sex/Embarked) & explicit Ordinal Pclass [3->0, 2->1, 1->2]",
          "Tasks 7–11: Align train/test columns, apply train-fitted scalers, assert 0 NaNs & matching columns"
        ],
        dryRun: [
          "Split 80/20 -> train medians/modes computed strictly on X_train -> transform X_train and X_test.",
          "One-Hot align: X_test = X_test.reindex(columns=X_train.columns, fill_value=0) -> list(X_train.columns) == list(X_test.columns)!"
        ],
        trapPair: {
          bad: "# Calling get_dummies separately on train & test breaks if test misses a category!",
          good: "# Fit OneHotEncoder(handle_unknown='ignore') on X_train OR align columns via .reindex():\nX_te = pd.get_dummies(X_te).reindex(columns=X_tr.columns, fill_value=0)"
        },
        statement: `Titanic Survival feature preparation:
1. Features: Pclass, Sex, Age, SibSp, Parch, Fare, Embarked; Target: Survived.
2. Impute numericals with median, categoricals with mode (fitted ONLY on train!).
3. Split 80/20 with random_state=42.
4. Show LabelEncoder on a copy of Sex (explain false ordering trap on nominal features).
5. Apply One-Hot Encoding (pd.get_dummies / OneHotEncoder) to Sex and Embarked.
6. Encode Pclass with explicit ordinal order: Third (3)->0, Second (2)->1, First (1)->2 (and explain why explicit ordering matters).
7. Learn imputations/encodings ONLY from X_train and apply to X_test.
8. Apply MinMaxScaler and StandardScaler fitted ONLY on X_train.
9. Print final train/test shapes and assert list(X_train.columns) == list(X_test.columns).
10. Verify zero remaining NaNs in train and test.
11. Explain why fitting preprocessors on test data causes data leakage.`,
        explanation: "Split first, fit preprocessors solely on X_train, align columns explicitly, and verify assert list(X_train.columns) == list(X_test.columns)."
      }
    ]
  },

  "lab-8-1": {
    title: "Lab 8.1 Deep-Dive: Scaling, Encoding & Leakage-Free ColumnTransformer",
    source: "AL-2002 Lab Manual 08 Sections 4–5 (Merged PDF pp. 149–157)",
    pdfPage: 150,
    questions: [
      {
        label: "Deep-Dive Exercises: Manual vs Sklearn Scaling & Production ColumnTransformer Pipeline",
        meta: "Lab 8 Sections 4–5 Applied Drills (PDF pp. 149–157)",
        intuition: "A scikit-learn ColumnTransformer + Pipeline acts like an assembly line with three parallel conveyor belts: numbers get imputed & standardized, unordered text gets one-hot encoded, and ordinal classes get ordered numbers — and calling .fit(X_train) trains all three belts cleanly without touching X_test.",
        parts: [
          "Verify exact MinMax (x-min)/(max-min) and Z-score (x-mean)/std math against sklearn",
          "Assemble 3-branch ColumnTransformer (num, nominal, ordinal)",
          "Fit strictly on X_train and transform X_test cleanly"
        ],
        dryRun: [
          "StandardScaler uses population std (ddof=0): np.std(col, ddof=0) matches sklearn.StandardScaler to 15 decimals!",
          "OrdinalEncoder(categories=[[3, 2, 1]]) maps 3->0, 2->1, 1->2 explicitly."
        ],
        trapPair: {
          bad: "# Using Pandas .std() (ddof=1) differs slightly from sklearn StandardScaler (ddof=0)!",
          good: "# Pass ddof=0 when verifying StandardScaler manually:\n(x - x.mean()) / x.std(ddof=0)"
        },
        statement: `Task 1: Compare MinMaxScaler (x - min)/(max - min) vs StandardScaler (x - mean)/std on Titanic Age & Fare, verifying the exact formulas manually and checking test-set values after fitting only on train.
Task 2: Build a production scikit-learn ColumnTransformer + Pipeline combining:
- Numerical pipeline: SimpleImputer(strategy='median') + StandardScaler()
- Nominal pipeline: SimpleImputer(strategy='most_frequent') + OneHotEncoder(handle_unknown='ignore')
- Ordinal pipeline: OrdinalEncoder(categories=[[3, 2, 1]]) for Pclass -> 0, 1, 2
Then fit only on X_train and transform X_test cleanly.`,
        explanation: "handle_unknown='ignore' prevents unseen test categories from crashing production pipelines at inference time."
      }
    ]
  },

  "mid-exam": {
    title: "Mid AI Exam + AI Quiz 1: QoS A*, Alpha-Beta Leaf Counting & Campus Navigation",
    source: "AL-2002 Mid AI Exam & AI Quiz 1 (Merged PDF pp. 164–170)",
    pdfFile: "papers/AL2002_Manuals_Quizzes_Mid.pdf",
    pdfPage: 164,
    questions: [
      {
        label: "Mid Exam Q1 (25 Marks): QoS Constrained A* Network Routing",
        meta: "Full-Length Multi-Part Exam (Marks: 4+7+6+4+4) (PDF pp. 164–166)",
        intuition: "Imagine routing emergency ambulance traffic across a city where some intersections are flooded (blocked nodes), some streets are closed one-way (blocked edges), low bridges ban heavy trucks (min_bandwidth constraint), you must arrive before max_latency — and among valid routes, minimize fuel energy!",
        parts: [
          "Part (a) [4m]: Build directed adjacency list supporting parallel edges",
          "Part (b) [7m]: Implement A* with heapq maximizing f_energy = g_energy + h[node]",
          "Part (c) [6m]: Enforce blocked nodes, blocked directed edges, lat <= max_lat & bw >= min_bw",
          "Part (d) [4m]: Output Path, Total Latency, Bottleneck Bandwidth & Total Energy (or NO PATH)",
          "Part (e) [4m]: Dominance/cycle pruning so loops cannot cause infinite search"
        ],
        dryRun: [
          "Sample graph: node 3 is BLOCKED -> both 1->3->5 and 1->2->3->4->5 are illegal!",
          "Edge 1->2 (lat 4, bw 10, eng 3) -> Edge 2->4 (lat 3, bw 15, eng 2) -> Edge 4->5 (lat 1, bw 30, eng 2).",
          "Totals: latency = 4+3+1 = 8 (<= 12), bottleneck bw = min(10,15,30) = 10 (>= 10), total energy = 3+2+2 = 7!"
        ],
        trapPair: {
          bad: "# Using a simple visited=set() drops valid states! A cheaper-energy path with MORE latency might exceed max_latency later, while a slightly higher-energy route has lower latency!",
          good: "# Prune only strictly dominated states at each node (higher/equal energy AND higher/equal latency AND lower/equal bottleneck_bw):\ndominated = any(e <= ge and l <= gl and b >= gb for e, l, b in seen[node])"
        },
        statement: `Mid ai exam — Q1:
A computer network contains (N) nodes and (M) directed connections. Each connection has three values: latency, bandwidth, and energy consumption.
Write a Python program using the A* search algorithm to find the optimal path from a source node (S) to a destination node (T).

The path must satisfy the following conditions:
1. The total latency must not exceed the maximum allowed latency.
2. The minimum bandwidth among all connections on the path must be at least the required minimum bandwidth.
3. Among all valid paths, choose the path with the lowest total energy consumption.
4. If two paths have the same total energy, choose the path with the lower total latency.
5. Use the given heuristic values to estimate the remaining energy cost to the destination.
6. Avoid all obstacles, including blocked nodes and blocked connections. Blocked nodes cannot be visited, and blocked connections cannot be used.

Input Format:
- The first line contains two integers, N and M, representing the number of nodes and directed connections.
- The next M lines contain five integers: u v latency bandwidth energy.
- The next line contains four integers: S T max_latency min_bandwidth.
- The next line contains N integers representing the heuristic values for nodes 1 through N.
- The next line contains an integer B, the number of blocked nodes, followed by B node IDs.
- The final line contains an integer K, the number of blocked connections, followed by K pairs of node IDs u v, representing blocked directed connections.
The heuristic must never overestimate the minimum remaining energy cost, and the destination's heuristic must be zero.

Constraints:
- (1 <= N <= 50000), (1 <= M <= 200000), (0 <= B <= N), (0 <= K <= M)
- All edge weights are non-negative integers.
- The graph may contain cycles and multiple connections between the same pair of nodes.
- The source and destination may not be blocked.

Sample Input (PDF p. 165):
5 7
1 2 4 10 3
1 3 2 20 5
2 4 3 15 2
2 3 1 25 1
3 5 5 8 4
4 5 1 30 2
3 4 2 12 3
1 5 12 10
6 4 3 2 0
1 3
1 1 1
(Sample explanation: 5 nodes, 7 connections; S=1, T=5, max_latency=12, min_bandwidth=10; h=[6,4,3,2,0]; 1 blocked node: 3; 1 blocked connection: 1->1 — PDF line prints "1 1".)

Tasks:
(a) Graph Representation (4 marks): Represent the network using an adjacency list that stores the latency, bandwidth, and energy of each connection.
(b) A* Search (7 marks): Implement A* using a priority queue and the provided heuristic values.
(c) QoS Constraints and Obstacles (6 marks): Reject paths that exceed the latency limit, fail the minimum bandwidth requirement, or contain blocked nodes or connections.
(d) Path Reconstruction (4 marks): Print the optimal path and its total latency, bottleneck bandwidth, and total energy.
(e) Edge Cases and Complexity (4 marks): Handle cycles, multiple candidate paths, and cases where no feasible path exists. Analyze the time and space complexity. If no valid path exists, print NO PATH.`,
        explanation: "Heap tuple (g_energy + h[node], g_energy, g_latency, -bottleneck_bw, node, path) enforces energy first and latency tie-breaking automatically."
      },
      {
        label: "Mid Exam Q2: Counting Pruned Leaf Nodes in Level-Order Alpha-Beta",
        meta: "Full-Length Exam Q2 (PDF pp. 166–168)",
        intuition: "Instead of descending into a skipped subtree just to count leaves one by one, precompute how many leaves live under every node ONCE bottom-up — then whenever alpha >= beta triggers a cutoff, add leaf_count[right_child] in O(1) time!",
        parts: [
          "Parse 0-indexed level-order binary tree (left = 2i+1, right = 2i+2; -1 = internal)",
          "Precompute leaf_count[i] bottom-up for every node",
          "Run MAX/MIN alpha-beta recursion adding leaf_count[right] on alpha >= beta cutoff"
        ],
        dryRun: [
          "Sample 1: [-1, -1, -1, 7, 5, 3, 8]",
          "Root(0,MAX) -> Left(1,MIN) reads leaves 7, 5 -> returns 5. Root alpha = 5.",
          "Right(2,MIN) reads leaf 3 -> beta = 3 <= alpha(5) -> PRUNE right child index 6 (leaf_count[6] = 1)!",
          "Output: 5 1."
        ],
        trapPair: {
          bad: "# Descending into the pruned child to count leaves defeats alpha-beta O(1) skipping!",
          good: "# Precompute leaf_count[i] once, then skip entire right subtree in O(1):\nif alpha >= beta:\n    pruned += leaf_count[right]\n    break"
        },
        statement: `Mid ai exam — Q2 (PDF pp. 166–168):
A game development company is designing an intelligent AI opponent for a strategic battle game. During each turn, the AI must predict possible moves of its opponent and choose the move that gives it the best possible outcome.
The game is represented as a binary game tree. The AI plays as MAX, which tries to maximize the score, while the opponent plays as MIN, which tries to minimize the score. The players alternate turns until a terminal game state is reached.
Since the game tree can contain many possible outcomes, exploring every node is expensive. The AI must use Alpha-Beta Pruning to reduce the number of nodes explored without changing the final minimax result.
You are given the game tree in level-order format. Your task is to determine the final minimax score and the number of leaf nodes that the AI does not need to evaluate because of pruning.
The challenge is that the AI must count all skipped leaf nodes correctly, even when an entire subtree is pruned. Children must be explored from left to right.

Input Format:
- The first line contains an integer N, representing the total number of nodes.
- The second line contains N space-separated integers describing the tree in level-order.
- A value of -1 represents an internal node.
- Any non-negative value represents the evaluation score of a leaf node.

Output Format:
Print two space-separated integers:
- The final minimax score.
- The total number of leaf nodes pruned.

Sample Input 1:
7
-1 -1 -1 7 5 3 8
Sample Output 1:
5 1

Sample Input 2:
15
-1 -1 -1 -1 -1 -1 -1 12 8 6 10 4 14 2 9
Sample Output 2 (printed in PDF): 8 4
(Note: Exact MAX-root alternating minimax yields 10 0 — the PDF's printed "8 4" is an exam print typo.)

Your Challenge:
Design an algorithm that:
1. Calculates the correct minimax score using Alpha-Beta Pruning.
2. Counts the leaf nodes skipped during pruning.
3. Avoids visiting every node in a subtree once that subtree has been pruned.`,
        explanation: "Note that the exam PDF's second sample has a print typo ('8 4'): exact left-to-right alternating MAX-MIN-MAX alpha-beta returns 10 0."
      },
      {
        label: "AI Quiz 1: Smart Campus Navigation (A* Search + Minimax on 6x6 Cost Matrix)",
        meta: "AI Quiz 1 (PDF pp. 169–170)",
        intuition: "Sometimes taking a slight detour across campus is actually cheaper overall! Going straight MainGate -> BlockA costs 4, whereas stepping through Cafeteria (MainGate -> Cafeteria -> BlockA) costs 2 + 1 = 3.",
        parts: [
          "Part 1: A* over 6x6 cost matrix from node 0 to node 5 using heuristic list h",
          "Part 2: Alternating MAX/MIN recursive evaluation over matrix up to depth limit or node 5"
        ],
        dryRun: [
          "0 -> 2 (cost 2, f=2+6=8) -> 1 (cost 3, f=3+7=10) -> 4 (cost 6, f=6+3=9) -> 5 (cost 9)!",
          "Optimal path: 0 -> 2 -> 1 -> 4 -> 5 (MainGate -> Cafeteria -> BlockA -> BlockB -> Library), cost = 9."
        ],
        trapPair: {
          bad: "# Returning on first push or forgetting path-cycle guard in matrix Minimax -> RecursionError!",
          good: "# Pass visited bitmask/set into Minimax on cyclic/DAG cost matrices and terminate cleanly at node == 5 or depth == 0."
        },
        statement: `AI QUIZ 1 (PDF pp. 169–170):
A student is using a smart navigation system to travel across a university campus. The system represents different locations as nodes with unique IDs, and the connections between them are stored in a 2D cost array (adjacency matrix). The student wants to reach the Library from the Main Gate while minimizing the total travel cost.

Node Mapping:
- Node 0 -> MainGate
- Node 1 -> BlockA
- Node 2 -> Cafeteria
- Node 3 -> Lab
- Node 4 -> BlockB
- Node 5 -> Library

2D Cost Array (cost[i][j] = travel cost from node i to node j; use 999 for no direct connection):
cost = [
    [0,   4,   2,   7, 999, 999],  # From Node 0 (MainGate)
    [999, 0, 999, 999,   3,   9],  # From Node 1 (BlockA)
    [999, 1,   0,   5, 999, 999],  # From Node 2 (Cafeteria)
    [999, 999, 999, 0,   2,   6],  # From Node 3 (Lab)
    [999, 999, 999, 999, 0,   3],  # From Node 4 (BlockB)
    [999, 999, 999, 999, 999, 0]   # From Node 5 (Library)
]

Heuristic values h(n) (estimated remaining distance to Library - Node 5):
- Node 0: 8
- Node 1: 7
- Node 2: 6
- Node 3: 5
- Node 4: 3
- Node 5: 0

Task: Develop a Python program that implements both of the following techniques using the given 2D cost array:
1. A* Search
   - Find the optimal path from Node 0 (MainGate) to Node 5 (Library).
   - Use the given heuristic values.
   - Display:
     * The selected route (as a sequence of node IDs)
     * The total travel cost
     * The list of nodes explored during the search
2. Minimax Algorithm
   - Implement the Minimax algorithm to evaluate possible decision paths in a turn-based manner.
   - Alternate correctly between maximizing and minimizing players.
   - When depth == 0 or a terminal condition is reached, return the evaluation value.
   - Apply Minimax on the graph structure (using the 2D cost array) to select the best route under alternating max/min decisions.
Your program must clearly demonstrate both the A* pathfinding result and the Minimax evaluation process.`,
        explanation: "Filter matrix edges with cost < 999 to discover valid neighbor transitions cleanly."
      }
    ]
  },

  "quiz-1": {
    title: "Fall 2026 Quiz 1: Student Performance Analysis (Parts A–H) + Iris EDA",
    source: "AL-2002 Quiz 1 / Lab 02 Assessment (Merged PDF pp. 64–67)",
    pdfFile: "papers/AL2002_Manuals_Quizzes_Mid.pdf",
    pdfPage: 64,
    questions: [
      {
        label: "Quiz 1 Task 1: University Student Performance Analysis (Full Parts A–H + Summary Report)",
        meta: "Full-Length Multi-Part Assessment (PDF pp. 64–66)",
        intuition: "Quiz 1 tests whether you can take raw student spreadsheets from scratch and transform them into clean tables, summary statistics, engineered attendance/score ratios, Boolean insight filters, gender comparisons, and 4 labeled charts without slow Python loops.",
        parts: [
          "Part A: Load student_performance.csv, head(10), tail(10), shape, columns, dtypes",
          "Part B: Numerical vs categorical vs ID attributes, nunique(), nulls & worst-null column",
          "Part C: Check & remove duplicates, impute missing values, validate 0–100 marks, before/after shape",
          "Part D: Mean, Median, Mode, Min, Max, Range across Quiz 1–3, Midterm, Final, Previous GPA",
          "Part E: Engineer Average_Quiz, Assignment_Submission_Rate, Lecture/Lab Attendance_Rate, Overall_Performance",
          "Part F–H + Report: Top/Bottom 10, Attendance < 75%, GPA > mean & Final < mean, Gender stats, 4 charts + Summary"
        ],
        dryRun: [
          "Write ONE reusable stats(df, cols) helper computing mean/median/mode/min/max/range instead of copy-pasting 6x6 blocks!",
          "Always create a fresh plt.figure() for every chart so bars/scatters/histograms never collide."
        ],
        trapPair: {
          bad: "# Copy-pasting 36 print lines wastes 15 minutes during the exam!",
          good: "# One clean loop over score_cols:\nfor c in score_cols:\n    print(c, df[c].mean(), df[c].median(), df[c].mode().iloc[0], df[c].max()-df[c].min())"
        },
        statement: `Quiz 1 — Task 1 (PDF pp. 64–66):
Analyze student_performance.csv using NumPy, Pandas, and Matplotlib:
- Part A (Dataset Loading): Load student_performance.csv; display first 10 rows, last 10 rows, total number of rows and columns (shape), column names, and data types.
- Part B (Understanding): Identify numerical, categorical, and identifier attributes; show unique values (nunique()) per column; find missing values per column and which column has the most missing values.
- Part C (Cleaning): Detect and drop duplicate rows; fill missing values appropriately; check marks are within valid range (0–100); print dataset shape before and after cleaning.
- Part D (Statistical Summary): Calculate Mean, Median, Mode, Minimum, Maximum, and Range for Quiz 1 Marks, Quiz 2 Marks, Quiz 3 Marks, Midterm Marks, Final Marks, and Previous GPA.
- Part E (Feature Engineering): Create Average_Quiz = (Quiz1 + Quiz2 + Quiz3) / 3, Assignment_Submission_Rate, Lecture_Attendance_Rate, Lab_Attendance_Rate, and Overall_Performance.
- Part F (Student Insights): Identify top 10 and bottom 10 students; students with Lecture_Attendance_Rate < 75%; students with Previous_GPA > mean but Final_Marks < mean; highest quiz avg, midterm, final, and previous GPA.
- Part G (Gender Analysis): Group by gender; compute average Quiz, Midterm, Final, Previous GPA, Lecture Attendance; identify highest-performing gender.
- Part H (4 Charts): (1) Bar chart comparing average final marks by gender; (2) Histogram of previous GPA distribution; (3) Scatter plot of lecture attendance rate vs final marks; (4) Bar chart showing top 10 students based on overall performance. Include titles, axis labels, legends, and grids.
- Final Summary Report: Print Total Students, Average Previous GPA, Average Quiz/Midterm/Final, Highest GPA & Final, Average Lecture/Lab Attendance, Students with < 75% Attendance, Top & Lowest Performing Student.`,
        explanation: "Modularize stats calculation and plotting into clean helper blocks to finish both datasets comfortably inside exam time."
      },
      {
        label: "Quiz 1 Task 2: Iris Flower Dataset Statistical Analysis & Visualization",
        meta: "Quiz 1 Part 2 (PDF p. 67)",
        intuition: "Iris groups 150 flowers across 3 species so you can practice groupby means, percentage shares, automatic .idxmax() winner detection, and species-colored scatter plots cleanly.",
        parts: [
          "Load Iris.csv (with sklearn fallback) & standardize column names",
          "Compute Mean, Median, Mode, Min, Max, Range for all 4 petal/sepal features",
          "Groupby Species counts, percentages & means -> automatic winner detection + 3 charts"
        ],
        dryRun: [
          "df.groupby('Species')['PetalLength'].mean().idxmax() automatically identifies Virginica.",
          "value_counts(normalize=True) * 100 computes exact species percentages."
        ],
        trapPair: {
          bad: "# Hardcoding SepalLengthCm breaks clean Iris CSV headers!",
          good: "# Normalize 'Cm' suffix on load:\ndf.columns = [c.replace('Cm', '') for c in df.columns]"
        },
        statement: `Quiz 1 — Task 2 (PDF p. 67):
Using Iris.csv (150 records across 3 species), implement:
1. Load Iris.csv using Pandas (or fallback cleanly to sklearn.datasets.load_iris).
2. Display first 10 and last 10 records, shape, column names, and data types.
3. Classify attributes into numerical, categorical, and identifier columns.
4. Check and report missing values and duplicate rows.
5. Calculate mean, median, mode, min, max, and range for SepalLength, SepalWidth, PetalLength, PetalWidth.
6. Find which species has highest average SepalLength, PetalLength, and PetalWidth.
7. Calculate count and percentage of flowers per species.
8. Display mean measurements grouped by species.
9. Generate 3 labeled plots: Histogram of Petal Length, Scatter plot of Petal Length vs Petal Width, Bar chart comparing average Petal Length across species.
10. Automatically determine which species has the largest average petal measurements and print final summary report.`,
        explanation: "Use groupby('Species') inside plt.scatter() to color each species clearly with plt.legend()."
      }
    ]
  },

  "quiz-2": {
    title: "Fall 2026 Quiz 2: Loan Approval Prediction — Prep, PyTorch Perceptron, K-Fold & XAI",
    source: "AL-2002 Quiz 2 (Merged PDF pp. 161–163)",
    pdfFile: "papers/AL2002_Manuals_Quizzes_Mid.pdf",
    pdfPage: 161,
    questions: [
      {
        label: "Questions Q1–Q6: Complete Loan Approval ML + PyTorch + XAI Pipeline",
        meta: "Full-Length 6-Part Final-Style Pipeline (PDF pp. 161–163)",
        intuition: "Quiz 2 is a full end-to-end mini ML system: load loan applications, clean '3+' strings and missing numbers AFTER splitting train/test (zero leakage!), train a PyTorch Perceptron with Sigmoid + BCELoss, validate it honestly across 5 fresh K-Fold models, and explain why an applicant got approved using SHAP + LIME!",
        parts: [
          "Q1–Q2: Inspect nulls/types, replace '3+' -> 3, impute & one-hot encode, IQR check",
          "Q3: 80/20 split BEFORE fitting imputers/scalers (zero data leakage)",
          "Q4: PyTorch nn.Module (nn.Linear + Sigmoid), float32 tensors (-1, 1), BCELoss, 100 epochs",
          "Q5: 5-Fold KFold CV with fresh model & fresh scaler INSIDE every fold",
          "Q6: SHAP summary plot + LIME Tabular top-5 features for one customer"
        ],
        dryRun: [
          "Order of operations trap: Paper lists Q2 (Cleaning/Scaling) before Q3 (Split) — in code, ALWAYS execute train_test_split BEFORE computing median/mean/mode/StandardScaler!",
          "PyTorch shapes: X_tr_t = torch.tensor(X_tr, dtype=torch.float32); y_tr_t = torch.tensor(y_tr, dtype=torch.float32).unsqueeze(1).",
          "BCELoss needs probabilities (after torch.sigmoid), while BCEWithLogitsLoss expects raw logits."
        ],
        trapPair: {
          bad: "# Two classic Quiz 2 bugs:\n# 1. Reusing one model across all 5 K-Folds!\n# 2. Using BCELoss() WITHOUT Sigmoid (or y shape (N,) instead of (N,1))!",
          good: "# Fresh Perceptron + fresh StandardScaler inside each fold, Sigmoid + reshape(-1, 1):\nfor tr, va in kf.split(X):\n    sc = StandardScaler().fit(X[tr])\n    model = LoanPerceptron(X.shape[1])"
        },
        statement: `Quiz 2 (PDF pp. 161–163) — Loan Approval Prediction System:
Dataset: Loan Prediction Problem Dataset (loan_data.csv)

Q1. Data Loading and Exploration:
1. Import Pandas, NumPy, Matplotlib and required libraries.
2. Load the Kaggle dataset.
3. Display the first 10 and last 5 rows.
4. Display dataset shape, columns and data types.
5. Check missing values in each column.
6. Display statistical information using describe().
7. Identify numerical and categorical columns separately.

Q2. Data Preprocessing:
1. Remove duplicate records using drop_duplicates().
2. Handle missing numerical values:
   - Identify numerical columns containing missing values.
   - Replace missing values in LoanAmount using median.
   - Replace missing values in ApplicantIncome using mean.
   - Handle other numerical missing values appropriately.
3. Handle missing categorical values:
   - Replace missing values in Gender, Married, Dependents, Self_Employed, Loan_Amount_Term, Credit_History and Property_Area using mode.
4. Apply Label Encoding to the target column Loan_Status (Y = 1, N = 0).
5. Apply One-Hot Encoding to suitable categorical features.
6. Handle the Dependents column: replace 3+ with 3 and convert the column into integer format.
7. Apply feature scaling using StandardScaler to numerical features.
8. Detect outliers in numerical columns using the IQR method.
9. Display the dataset before and after preprocessing.
10. Separate independent variables (X) and dependent variable (y).

Q3. Train-Test Split:
1. Split the dataset into 80% training and 20% testing.
2. Use random_state=42.
3. Apply preprocessing without data leakage.

Q4. Perceptron Using PyTorch:
1. Create a Perceptron class using nn.Module.
2. Use nn.Linear() and Sigmoid activation.
3. Convert data into PyTorch tensors.
4. Use BCELoss().
5. Train the model for 100 epochs.
6. Predict loan approval and rejection.
7. Calculate model accuracy.

Q5. K-Fold Cross Validation:
1. Apply 5-Fold Cross Validation.
2. Train the model on four folds.
3. Validate on the remaining fold.
4. Repeat five times.
5. Calculate average accuracy.

Q6. Explainable AI:
SHAP:
1. Implement SHAP to explain model predictions.
2. Generate SHAP values.
3. Display a summary plot.
4. Identify the most influential features.
LIME:
1. Implement LIME Tabular Explainer.
2. Explain an individual customer's prediction.
3. Display the top five influential features.`,
        explanation: "Pay close attention to Q3 (no leakage before split), Q4 (float32 y reshaped (-1,1) with Sigmoid + BCELoss), and Q5 (fresh model & scaler per fold)."
      }
    ]
  },

  "quiz-3": {
    title: "Fall 2026 Quiz 3: Chest X-Ray Pneumonia Classification (TensorFlow / Keras CNN)",
    source: "AL-2002 Quiz 3 (Merged PDF pp. 158–160)",
    pdfFile: "papers/AL2002_Manuals_Quizzes_Mid.pdf",
    pdfPage: 158,
    questions: [
      {
        label: "Questions Q1–Q6: Chest X-Ray CNN — Data Prep, Architecture, Training, Evaluation & Prediction",
        meta: "Full-Length 6-Part Final-Style Pipeline (PDF pp. 158–160)",
        intuition: "Think of a CNN like reading a medical X-ray in stages: early Conv layers spot simple edges and rib lines, deeper Conv layers spot cloudy fluid patterns in the lungs, Pooling shrinks the map to keep only the strongest signals, and the final Dense(1, sigmoid) outputs Pneumonia probability 0..1!",
        parts: [
          "Q1–Q2: Load train/val/test folders, resize 150x150 RGB, rescale [0,1], augment TRAIN ONLY",
          "Q3: 3 Conv2D(32,64,128)+MaxPool blocks -> Flatten -> Dense(128,relu) -> Dropout(0.5) -> Dense(1,sigmoid)",
          "Q4: Compile Adam + binary_crossentropy, train 10 epochs (batch 32), save .keras model",
          "Q5–Q6: Confusion matrix + Precision/Recall/F1 + curves + single X-ray inference (1, 150, 150, 3)"
        ],
        dryRun: [
          "Train ImageDataGenerator gets rescale=1./255 + rotation_range/zoom_range/horizontal_flip; Val & Test ONLY get rescale=1./255!",
          "Single image predict: (150, 150, 3) -> np.expand_dims(img / 255.0, axis=0) -> shape (1, 150, 150, 3)."
        ],
        trapPair: {
          bad: "# Augmenting validation/test generators distorts real diagnostic scores!\nval_gen = ImageDataGenerator(rescale=1./255, rotation_range=20, horizontal_flip=True)",
          good: "# Augment ONLY train; normalize val/test cleanly:\ntrain_gen = ImageDataGenerator(rescale=1./255, rotation_range=15, horizontal_flip=True)\ntest_gen  = ImageDataGenerator(rescale=1./255)"
        },
        statement: `Quiz 3 (PDF pp. 158–160) — Chest X-Ray Pneumonia Classification:
A hospital wants to develop an AI-based medical image classification system that can classify chest X-ray images into two categories: NORMAL and PNEUMONIA.
Dataset: Chest X-Ray Images (Pneumonia)

Q1. Dataset Loading and Exploration:
1. Download and extract the Kaggle dataset.
2. Load images from train, test and val folders.
3. Display total number of images in each folder.
4. Display the number of NORMAL and PNEUMONIA images.
5. Display five sample images with their labels.
6. Check image dimensions and color channels.

Q2. Data Preprocessing (In Depth):
1. Resize all images to 150 x 150 pixels.
2. Convert images into RGB format.
3. Convert images into NumPy arrays.
4. Normalize pixel values from 0–255 to 0–1.
5. Encode class labels: NORMAL = 0, PNEUMONIA = 1.
6. Apply data augmentation: Rotation, Zoom, Horizontal flipping, Width and height shifting.
7. Prepare training, validation and testing datasets.
8. Display original and augmented images.

Q3. Build CNN Model (TensorFlow/Keras):
1. Input layer (150 x 150 x 3).
2. First Conv2D layer with 32 filters and ReLU activation -> MaxPooling2D layer.
3. Second Conv2D layer with 64 filters and ReLU activation -> MaxPooling2D layer.
4. Third Conv2D layer with 128 filters and ReLU activation -> MaxPooling2D layer.
5. Flatten layer.
6. Dense layer with 128 neurons and ReLU activation.
7. Dropout layer with 0.5.
8. Output layer with one neuron and Sigmoid activation.

Q4. Model Compilation and Training:
1. Compile the CNN model.
2. Use Adam optimizer.
3. Use Binary Cross Entropy loss.
4. Use accuracy as an evaluation metric.
5. Train the model for 10 epochs with batch size 32.
7. Validate the model using validation data.
8. Save the trained model.

Q5. Model Evaluation:
1. Evaluate the model using testing data.
2. Calculate accuracy, precision, recall and F1-score.
3. Generate a confusion matrix.
4. Display training and validation accuracy graphs.
5. Display training and validation loss graphs.

Q6. Prediction:
1. Upload a new chest X-ray image.
2. Resize and normalize the image.
3. Pass the image to the trained CNN model.
4. Predict whether the image is NORMAL or PNEUMONIA.
5. Display the predicted class and confidence score.`,
        explanation: "Pair Dense(1, activation='sigmoid') with binary_crossentropy and remember np.expand_dims(..., 0) during single-image prediction."
      }
    ]
  },

  "lab-10": {
    title: "Lab Manual 10: Single & Multi-Layer Perceptrons (TensorFlow / Keras)",
    source: "AL-2002 Lab Manual 10 (Labs 10–14 PDF pp. 1–16)",
    pdfFile: "papers/AL2002_Labs_10_to_14_Manuals.pdf",
    pdfPage: 14,
    questions: [
      {
        label: "Q1: Diabetes Prediction Using Single-Layer Perceptron",
        meta: "Lab 10 Exercise Q1 (PDF p. 14)",
        intuition: "A Single-Layer Perceptron (1 neuron with Sigmoid, zero hidden layers) acts just like Logistic Regression: it learns one straight decision boundary across standardized medical readings.",
        parts: [
          "Load Pima Indians Diabetes CSV (Kaggle), display head(5) and info()",
          "Inspect and handle missing values; separate X and target Outcome (0/1)",
          "Split 80/20 + StandardScaler fitted on X_train only",
          "Build 1-neuron Sigmoid Perceptron, compile Adam + binary_crossentropy, train 50 epochs (batch 16)",
          "Evaluate accuracy, loss, precision, recall, F1-score, and confusion matrix"
        ],
        dryRun: [
          "Input shape = (8,) features -> Sequential([Input(shape=(8,)), Dense(1, activation='sigmoid')]).",
          "Convert predicted probabilities > 0.5 to binary 0/1 classes before precision_score / recall_score / confusion_matrix."
        ],
        trapPair: {
          bad: "# Fitting StandardScaler on full X before split leaks test mean/std!",
          good: "# Split FIRST, fit ONLY on X_train:\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)\nsc = StandardScaler()\nX_tr = sc.fit_transform(X_tr); X_te = sc.transform(X_te)"
        },
        statement: `Lab 10 Exercise — Q1: Diabetes Prediction Using Single-Layer Perceptron (PDF p. 14)
A healthcare organization wants to develop an AI-based system that predicts whether a patient has diabetes based on medical information. You are required to develop a Single-Layer Perceptron using TensorFlow and a real-world dataset from Kaggle.
Dataset: https://www.kaggle.com/datasets/kumargh/pimaindiansdiabetescsv
Target Variable: Outcome (0 = No Diabetes, 1 = Diabetes)

Requirements:
1. Download the dataset from Kaggle and load it using Pandas.
2. Display the first five records and dataset information.
3. Check for missing values and handle them appropriately.
4. Separate input features (X) and target variable (y).
5. Split the dataset into 80% training and 20% testing data.
6. Apply StandardScaler to standardize the features.
7. Build a Single-Layer Perceptron using TensorFlow with one output neuron and sigmoid activation.
8. Compile the model using Adam optimizer, binary cross-entropy loss and accuracy metric.
9. Train the model for 50 epochs with a batch size of 16.
10. Evaluate the model using testing data and display accuracy, loss, precision, recall, F1-score and confusion matrix.`,
        explanation: "Threshold model.predict(X_test) > 0.5 to compute precision, recall, F1, and confusion_matrix cleanly."
      },
      {
        label: "Q2: Breast Cancer Classification Using Two-Layer Neural Network",
        meta: "Lab 10 Exercise Q2 (PDF pp. 14–15)",
        intuition: "Adding one hidden ReLU layer (16 neurons) lets the network combine pairs of cell-nucleus features into curved, non-linear cancer detection boundaries.",
        parts: [
          "Load Breast Cancer Wisconsin data.csv; display shape, columns & head(5)",
          "Drop id & empty Unnamed: 32 columns; encode diagnosis M=1, B=0",
          "80/20 split + StandardScaler (fit on train only)",
          "Build Input(30) -> Dense(16, relu) -> Dense(1, sigmoid); train 50 epochs (batch 16); full metrics"
        ],
        dryRun: [
          "Drop ['id', 'Unnamed: 32'] with errors='ignore' so the script never crashes if Unnamed: 32 isn't present.",
          "y = df['diagnosis'].map({'M': 1, 'B': 0})."
        ],
        trapPair: {
          bad: "df = df.drop(['id', 'Unnamed: 32'], axis=1)  # KeyError if Unnamed: 32 is absent!",
          good: "df = df.drop(columns=[c for c in ['id', 'Unnamed: 32'] if c in df.columns])"
        },
        statement: `Lab 10 Exercise — Q2: Breast Cancer Classification Using Two-Layer Neural Network (PDF pp. 14–15)
A hospital wants to develop an intelligent system that identifies whether a breast tumor is benign or malignant based on measurements extracted from cell nuclei. You are required to develop a neural network using TensorFlow with one hidden layer and one output layer.
Dataset: Breast Cancer Wisconsin Dataset
Target Variable: diagnosis (M = Malignant (1), B = Benign (0))

Requirements:
1. Download the dataset from Kaggle and load it using Pandas.
2. Display the dataset shape, column names and first five records.
3. Remove unnecessary columns such as id and empty columns.
4. Convert the target labels into numerical values (M = 1, B = 0).
5. Separate input features (X) and target variable (y).
6. Split the dataset into 80% training and 20% testing data.
7. Standardize the input features using StandardScaler.
8. Build a Two-Layer Neural Network using TensorFlow with the following architecture:
   - Input layer: 30 features.
   - Hidden layer: 16 neurons with ReLU activation.
   - Output layer: 1 neuron with Sigmoid activation.
9. Compile the model using Adam optimizer and binary cross-entropy loss.
10. Train the model for 50 epochs with a batch size of 16.
11. Evaluate the model using testing data.
12. Display accuracy, loss, precision, recall, F1-score and confusion matrix.`,
        explanation: "Use errors='ignore' when dropping id / Unnamed: 32 and verify X.shape[1] == 30."
      },
      {
        label: "Q3: Stroke Prediction Using Three-Layer Neural Network",
        meta: "Lab 10 Exercise Q3 (PDF pp. 15–16)",
        intuition: "Because only ~5% of patients in the stroke dataset had a stroke, a dummy classifier predicting '0 for everyone' hits 95% accuracy while missing 100% of real strokes! That's the Accuracy Paradox — which is why Recall, F1, Confusion Matrix, and stratify=y matter.",
        parts: [
          "Drop id; impute missing bmi with median (on train); One-Hot encode categoricals",
          "Split 80/20 with stratify=y; apply StandardScaler",
          "Build 3-Layer ANN: Hidden 32 ReLU -> Hidden 16 ReLU -> Output 1 Sigmoid; 50 epochs",
          "Report metrics + confusion matrix + explain Accuracy Paradox on imbalanced classes"
        ],
        dryRun: [
          "train_test_split(X, y, test_size=0.2, random_state=42, stratify=y) keeps the exact same ~5% stroke rate in both train and test.",
          "Always inspect confusion_matrix(y_test, preds) so false negatives are visible immediately."
        ],
        trapPair: {
          bad: "# Evaluating imbalanced stroke data solely by accuracy hides 0% recall!",
          good: "# Always stratify split and inspect Precision, Recall, F1 & Confusion Matrix:\nprint(classification_report(y_test, preds, zero_division=0))"
        },
        statement: `Lab 10 Exercise — Q3: Stroke Prediction Using Three-Layer Neural Network (PDF pp. 15–16)
A medical research center wants to develop an AI system that predicts whether a patient is likely to experience a stroke based on medical history, lifestyle and health conditions. The dataset contains both numerical and categorical information, along with missing values.
Dataset: Healthcare Stroke Prediction Dataset
Target Variable: stroke (0 = No Stroke, 1 = Stroke)

Requirements:
1. Download the dataset from Kaggle and load it using Pandas.
2. Display the first five records and identify missing values.
3. Remove the unnecessary id column.
4. Handle missing values in the BMI column.
5. Convert categorical features into numerical values using an appropriate encoding technique.
6. Separate input features (X) and target variable (y).
7. Split the dataset into 80% training and 20% testing data using stratification.
8. Apply StandardScaler to standardize the input features.
9. Build a Three-Layer Neural Network using TensorFlow with the following architecture:
   - Input layer: Features from the preprocessed dataset.
   - Hidden layer 1: 32 neurons with ReLU activation.
   - Hidden layer 2: 16 neurons with ReLU activation.
   - Output layer: 1 neuron with Sigmoid activation.
10. Compile the model using Adam optimizer and binary cross-entropy loss.
11. Train the model for 50 epochs with a batch size of 16.
12. Evaluate the model using testing data.
13. Display accuracy, loss, precision, recall, F1-score and confusion matrix.
14. Explain why accuracy alone may not be sufficient for evaluating a model trained on an imbalanced dataset.`,
        explanation: "Use pd.get_dummies(..., drop_first=True) + align columns after split, and pass stratify=y to preserve rare stroke positives."
      }
    ]
  },

  "lab-11a": {
    title: "Lab Manual 11A: Overfitting, Learning Curves, K-Fold CV, EarlyStopping & Dropout",
    source: "AL-2002 Lab Manual 11A (Labs 10–14 PDF pp. 29–45)",
    pdfFile: "papers/AL2002_Labs_10_to_14_Manuals.pdf",
    pdfPage: 43,
    questions: [
      {
        label: "Question 1: Titanic Survival Prediction — Learning Curves & Capacity Tuning",
        meta: "Lab 11A Question 1 (PDF p. 43)",
        intuition: "Learning curves are like an MRI scan for neural networks: if Training Loss sinks toward 0 while Validation Loss starts climbing upward, your model is memorizing training noise instead of learning general rules!",
        parts: [
          "Load Titanic train.csv, clean nulls & encode categoricals, separate X and Survived",
          "Split 80/20 train/validation, build >= 2 hidden-layer Keras ANN",
          "Train 50 epochs, plot Training vs Validation Loss AND Accuracy curves",
          "Diagnose underfitting/overfitting & compare modified architecture"
        ],
        dryRun: [
          "Overfitting signature: train_acc climbs to ~92% while val_acc stalls at ~78% and val_loss bends UP.",
          "Underfitting signature: BOTH train_loss and val_loss stay high together."
        ],
        trapPair: {
          bad: "# Judging overfitting solely from final training accuracy misses diverging validation loss!",
          good: "# Always plot BOTH loss and val_loss side-by-side from history.history:\nplt.plot(h.history['loss']); plt.plot(h.history['val_loss'])"
        },
        statement: `Lab 11A — Question 1: Titanic Survival Prediction (PDF p. 43)
Dataset: Titanic Machine Learning from Disaster (https://www.kaggle.com/competitions/titanic/data — train.csv and test.csv)
Scenario: A shipping company wants to develop a machine learning system that can predict whether a passenger would survive a ship accident. You are given passenger information, including age, gender, ticket class, and fare. Your task is to develop an Artificial Neural Network (ANN) that predicts passenger survival and investigates whether the model is learning properly or suffering from overfitting or underfitting.

Tasks:
1. Download the Titanic dataset from Kaggle and load it using Pandas.
2. Perform data preprocessing, handle missing values, and convert categorical features into numerical values.
3. Separate the input features and target variable (Survived).
4. Divide the dataset into 80% training and 20% validation data.
5. Build an ANN using TensorFlow/Keras with at least two hidden layers.
6. Train the model for 50 epochs and record training and validation loss and accuracy.
7. Plot two learning curves: Training Loss vs Validation Loss, and Training Accuracy vs Validation Accuracy.
8. Analyze the graphs and identify whether the model is overfitting, underfitting, or performing well.
9. Modify the network architecture (number of neurons or hidden layers) and observe how the learning curves change.
Required Output: Accuracy, loss values, and both learning curve graphs.`,
        explanation: "Always create separate figures for Loss and Accuracy curves and compare a larger vs regularized/smaller hidden-layer variant."
      },
      {
        label: "Question 2: Breast Cancer Classification — 5-Fold Cross Validation",
        meta: "Lab 11A Question 2 (PDF pp. 43–44)",
        intuition: "One lucky 80/20 split can give 99% by chance, while a harder split gives 93%. 5-Fold CV evaluates your model on ALL 5 non-overlapping 20% test chunks — giving an honest average score!",
        parts: [
          "Load Breast Cancer data.csv, drop ID columns, encode diagnosis M=1/B=0",
          "Run KFold(n_splits=5, shuffle=True, random_state=42)",
          "Fit StandardScaler AND build a FRESH model INSIDE every fold iteration",
          "Print all 5 individual fold accuracies and mean CV accuracy"
        ],
        dryRun: [
          "5 folds x (80% train, 20% val): each patient appears in validation EXACTLY once.",
          "Mean score = np.mean(fold_scores) +/- np.std(fold_scores)."
        ],
        trapPair: {
          bad: "# Building the Keras model ONCE outside the K-Fold loop leaks Fold 1 weights into Fold 2!",
          good: "# Always instantiate inside the fold loop:\nfor tr, va in kf.split(X):\n    sc = StandardScaler().fit(X[tr])\n    model = build_model(X.shape[1])"
        },
        statement: `Lab 11A — Question 2: Breast Cancer Classification (PDF pp. 43–44)
Dataset: Breast Cancer Wisconsin (Diagnostic) (https://www.kaggle.com/datasets/uciml/breast-cancer-wisconsin-data — File: data.csv)
Scenario: The research center wants to ensure that the model performs consistently on different portions of the dataset rather than depending on only one train-test split.

Tasks:
1. Download the Breast Cancer Wisconsin dataset from Kaggle.
2. Load the dataset using Pandas and perform necessary preprocessing.
3. Remove unnecessary columns, such as ID, and separate the features from the target variable (diagnosis).
4. Convert the diagnosis labels into numerical values and normalize the features.
5. Apply 5-Fold Cross Validation using KFold from Scikit-learn.
6. Build a Logistic Regression or ANN classification model.
7. Train the model five times, using four folds for training and one fold for testing in each iteration.
8. Calculate the accuracy for each fold separately.
9. Calculate and display the average accuracy across all five folds.
10. Compare the five results and explain why K-Fold Cross Validation provides a more reliable performance evaluation than using only one train-test split.
Required Output: Five individual accuracy scores and the average cross-validation accuracy.`,
        explanation: "Create a build_model() helper and fit StandardScaler inside each fold so zero validation data leaks."
      },
      {
        label: "Question 3: Heart Failure Prediction — Early Stopping & Dropout Comparison",
        meta: "Lab 11A Question 3 (PDF pp. 44–45)",
        intuition: "EarlyStopping stops training the moment validation loss stops improving and rewinds to the best checkpoint; Dropout randomly turns off 30%–50% of neurons each batch so the network learns redundant, generalizable patterns!",
        parts: [
          "Load heart_failure_clinical_records_dataset.csv, split 80/20 & scale (target DEATH_EVENT)",
          "Model 1: Baseline >= 2-hidden-layer ANN (50 epochs, no EarlyStopping/Dropout)",
          "Model 2: Baseline + EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True); print stopped epoch",
          "Model 3: EarlyStopping + Dropout(0.3) and Dropout(0.5); compare all 3 curves & explain generalization"
        ],
        dryRun: [
          "If validation loss hits minimum at epoch 14 and worsens for 5 straight epochs -> stops at epoch 19, restores epoch 14 weights!",
          "Print len(history.history['loss']) to show the exact stopped epoch."
        ],
        trapPair: {
          bad: "# Omitting restore_best_weights=True keeps degraded weights from the final patience epoch!",
          good: "EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True)"
        },
        statement: `Lab 11A — Question 3: Heart Failure Prediction (PDF pp. 44–45)
Dataset: Heart Failure Prediction Dataset (https://www.kaggle.com/datasets/andrewmvd/heart-failure-clinical-data — File: heart_failure_clinical_records_dataset.csv)
Scenario: During initial experiments, the model achieves very high training accuracy but performs poorly on validation data. Your task is to improve the model's generalization using Early Stopping and Dropout.

Tasks:
1. Download the Heart Failure Prediction dataset from Kaggle and load it using Pandas.
2. Perform preprocessing and separate the input features from the target variable (DEATH_EVENT).
3. Divide the dataset into 80% training and 20% validation data.
4. Build an ANN using TensorFlow/Keras with at least two hidden layers.
5. Initially train the model without using Early Stopping or Dropout for 50 epochs.
6. Plot training and validation loss and accuracy to investigate overfitting.
7. Apply Early Stopping: monitor='val_loss', patience=5, restore_best_weights=True.
8. Train the model again and observe at which epoch the training stops.
9. Add Dropout layers with rates of 0.3 and 0.5 to the network and train the model again.
10. Compare performance of: (a) ANN without Early Stopping & Dropout, (b) ANN with Early Stopping, (c) ANN with Early Stopping & Dropout.
11. Plot and compare the learning curves of all three models.
12. Explain which approach provides better generalization and why.
Required Output: Comparison of training and validation accuracy, loss graphs, and the epoch at which Early Stopping terminates training.`,
        explanation: "Use len(h2.history['loss']) and len(h3.history['loss']) to print exact stopped epochs alongside side-by-side comparison curves."
      }
    ]
  },

  "lab-11b": {
    title: "Lab Manual 11B (DS): Explainable AI (XAI) — LIME & SHAP",
    source: "AL-2002 Lab Manual 11B DS (Labs 10–14 PDF pp. 17–28)",
    pdfFile: "papers/AL2002_Labs_10_to_14_Manuals.pdf",
    pdfPage: 27,
    questions: [
      {
        label: "Q1: Flood Probability Prediction — Random Forest Regressor + LIME & SHAP",
        meta: "Lab 11B Exercise Q1 (PDF p. 27)",
        intuition: "LIME acts like poking one region's weather numbers slightly left and right to fit a local linear rule around THAT prediction. SHAP computes exact cooperative Shapley credits showing how every hazard feature pushed the flood probability above or below the dataset average!",
        parts: [
          "Load flood train.csv, split 80/20 (target FloodProbability)",
          "Train RandomForestRegressor & predict one test instance",
          "Run LimeTabularExplainer(mode='regression', num_features=5)",
          "Run shap.TreeExplainer -> global summary_plot + individual waterfall plot"
        ],
        dryRun: [
          "Notice mode='regression' in LIME expects rf.predict (1D float output), NOT predict_proba!",
          "SHAP identity: explainer.expected_value + shap_values[i].sum() == rf.predict(X_test.iloc[[i]])[0]."
        ],
        trapPair: {
          bad: "# Using mode='classification' on a regressor crashes LIME!",
          good: "LimeTabularExplainer(X_train.values, feature_names=X.columns.tolist(), mode='regression')"
        },
        statement: `Lab 11B Exercise — Q1: Flood Probability Prediction (PDF p. 27)
A disaster management organization wants to develop an intelligent system that predicts the probability of flooding in different areas and wants to understand which factors contribute most.
Dataset: https://www.kaggle.com/competitions/predict-the-flood/

Programming Tasks:
1. Download the dataset from Kaggle and load the training CSV file using Pandas.
2. Explore the dataset and identify the input features and target variable (FloodProbability).
3. Handle missing values, if any, and divide the dataset into 80% training and 20% testing sets.
4. Train a Random Forest Regressor to predict flood probability.
5. Select one record from the testing dataset and predict its flood probability.
6. Apply LIME to explain the selected prediction using the five most influential features.
7. Apply SHAP TreeExplainer and generate a SHAP summary plot to identify the most influential features across the dataset.
8. Generate a SHAP waterfall plot to explain the selected prediction.
Expected Output: Predicted flood probability, LIME explanation, SHAP summary plot, and SHAP waterfall plot.`,
        explanation: "Use shap.Explainer(rf) / TreeExplainer(rf)(X_test) so waterfall_plot receives a clean single Explanation object."
      },
      {
        label: "Q2: IBM HR Employee Attrition — SHAP Summary & Waterfall",
        meta: "Lab 11B Exercise Q2 (PDF pp. 27–28)",
        intuition: "HR needs both the macro picture ('Does Overtime drive attrition across all 1,470 staff?') AND the local picture ('Why is Employee #42 flagged to Leave?'). SHAP summary_plot answers the macro view while waterfall answers the local view!",
        parts: [
          "Load IBM HR CSV (1,470 rows, 35 features, target Attrition)",
          "Encode categoricals; 80/20 split; train RandomForestClassifier(n_estimators=100)",
          "Predict Stay vs Leave on test set",
          "Run SHAP TreeExplainer -> global summary_plot + single-employee waterfall plot"
        ],
        dryRun: [
          "For binary RandomForestClassifier in SHAP, select positive class 1 slice: exp[:, :, 1] for waterfall & summary plots.",
          "Encode Attrition ('Yes'->1, 'No'->0) cleanly before training."
        ],
        trapPair: {
          bad: "# Passing a 3D SHAP array (samples, features, 2 classes) directly into waterfall crashes!",
          good: "# Slice class 1 explanation:\nshap_exp = shap.TreeExplainer(rf)(X_test)\nshap.plots.waterfall(shap_exp[0, :, 1])"
        },
        statement: `Lab 11B Exercise — Q2: IBM HR Employee Attrition (PDF pp. 27–28)
A multinational company is facing difficulties retaining its employees. The HR department wants to develop a machine learning system that predicts whether an employee will Stay or Leave and understand why.
Dataset: https://www.kaggle.com/datasets/pavansubhasht/ibm-hr-analytics-attrition-dataset? (1,470 records, 35 features, target: Attrition)

Tasks:
1. Download the dataset from Kaggle and load the CSV file using Pandas.
2. Explore the dataset and select relevant employee features. Use Attrition as the target variable.
3. Convert categorical features into numerical form and divide the dataset into 80% training and 20% testing sets.
4. Train a Random Forest Classifier with 100 estimators.
5. Predict whether employees in the testing dataset will Stay or Leave.
6. Apply SHAP TreeExplainer to calculate the contribution of each feature.
7. Generate a SHAP summary plot to identify the most influential factors affecting employee resignation.
8. Select one employee and generate a SHAP waterfall plot to explain why the model predicts that the employee will Stay or Leave.
Expected Output: Employee attrition prediction, SHAP summary plot, and individual SHAP waterfall plot.`,
        explanation: "Slice [:, :, 1] on binary classification TreeExplainer outputs before plotting summary_plot and waterfall."
      },
      {
        label: "Q3: Credit Card Fraud Detection — Class Imbalance + LIME vs SHAP Comparison",
        meta: "Lab 11B Exercise Q3 (PDF p. 28)",
        intuition: "Out of 284,807 transactions, only 492 (0.17%) are fraud! Using class_weight='balanced' and stratify=y forces Random Forest to care about rare fraud cases, letting LIME and SHAP reveal which V1..V28 / Amount features triggered a fraud alert.",
        parts: [
          "Load creditcard.csv (Time, V1..V28, Amount, target Class 0/1)",
          "Stratified train/test split + handle imbalance (class_weight='balanced' or SMOTE on train)",
          "Train RandomForestClassifier(n_estimators=100), explain 1 transaction via LIME (top 5) & SHAP",
          "Generate SHAP summary + waterfall plots and contrast LIME vs SHAP mathematically"
        ],
        dryRun: [
          "LIME classifier calls rf.predict_proba (never rf.predict!).",
          "LIME is faster & local-linear (varies slightly per random perturbation run), whereas SHAP gives exact additive Shapley credits consistent both globally and locally."
        ],
        trapPair: {
          bad: "# Passing rf.predict instead of rf.predict_proba to LIME classifier!",
          good: "lime_exp.explain_instance(x_row, rf.predict_proba, num_features=5)"
        },
        statement: `Lab 11B Exercise — Q3: Credit Card Fraud Detection (PDF p. 28)
A banking company wants to develop an intelligent fraud detection system that identifies whether a credit card transaction is Genuine or Fraudulent and understand which features influence the fraud prediction.
Dataset: https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud? (284,807 transactions, 492 fraud, features: Time, Amount, V1..V28, target: Class 0=Genuine, 1=Fraudulent)

Programming Tasks:
1. Download the dataset from Kaggle and load creditcard.csv using Pandas.
2. Explore the dataset and identify input features and the target column (Class).
3. Divide the dataset into training and testing sets. Apply appropriate handling for class imbalance.
4. Train a Random Forest Classifier with 100 estimators.
5. Select one transaction from the testing dataset and predict whether it is Genuine or Fraudulent.
6. Apply LIME to explain the selected transaction's prediction using the five most influential features.
7. Apply SHAP TreeExplainer to calculate feature contributions.
8. Generate a SHAP summary plot to identify the most influential features across transactions.
9. Generate a SHAP waterfall plot to explain the selected transaction's prediction.
10. Compare the explanations generated by LIME and SHAP.
Expected Output: Fraud prediction, LIME feature-contribution graph, SHAP summary plot, SHAP waterfall plot, and comparison of both explanation techniques.`,
        explanation: "Use a balanced RF or train-only oversampling + sample 1,000 test rows for fast SHAP summary plotting on large transaction tables."
      }
    ]
  },

  "lab-12": {
    title: "Lab Manual 12 (DS): Ensemble Learning — Voting, Blending & Stacking",
    source: "AL-2002 Lab Manual 12 DS (Labs 10–14 PDF pp. 46–58)",
    pdfFile: "papers/AL2002_Labs_10_to_14_Manuals.pdf",
    pdfPage: 57,
    questions: [
      {
        label: "Q1: Mushroom Classification — Hard Voting vs Soft Voting",
        meta: "Lab 12 Exercise Q1 (PDF p. 57)",
        intuition: "Hard Voting counts raised hands (2 out of 3 models say Poisonous -> Poisonous). Soft Voting averages probability confidence scores — so one super-confident 98% model beats two shaky 51% models!",
        parts: [
          "Load Mushroom CSV, handle missing values & encode categoricals, 80/20 split",
          "Train LogisticRegression, DecisionTreeClassifier, RandomForestClassifier",
          "Combine with VotingClassifier(voting='hard') and VotingClassifier(voting='soft')",
          "Compute all 5 accuracies and plot bar chart comparing all 5 models"
        ],
        dryRun: [
          "All 3 estimators (LR, DT, RF) natively expose .predict_proba() -> Soft Voting works cleanly without extra flags."
        ],
        trapPair: {
          bad: "# Fitting VotingClassifier with already-fitted models vs passing fresh tuples:",
          good: "# Pass clean named estimator tuples to VotingClassifier:\nVotingClassifier([('lr', LogisticRegression(max_iter=1000)), ('dt', DecisionTreeClassifier()), ('rf', RandomForestClassifier())], voting='soft')"
        },
        statement: `Lab 12 Exercise — Q1: Mushroom Classification (PDF p. 57)
A food inspection department wants to classify mushrooms as edible or poisonous based on cap shape, cap color, odor, gill size, gill color and stalk shape.
Dataset: https://www.kaggle.com/competitions/mushroom-classification/overview?

Tasks:
1. Load the dataset and perform exploratory data analysis.
2. Handle missing values and encode categorical features.
3. Separate input features and target labels.
4. Split the dataset into 80% training and 20% testing data.
5. Train three classification models: Logistic Regression, Decision Tree, Random Forest.
6. Implement Hard Voting to combine the class predictions of all three models.
7. Implement Soft Voting to combine their predicted probabilities.
8. Calculate the accuracy of each individual model and both voting techniques.
9. Display a bar chart comparing the performance of all five models.`,
        explanation: "One-hot encode X (and LabelEncode target class e/p -> 0/1) cleanly after train_test_split."
      },
      {
        label: "Q2: Bank Marketing Deposit Prediction — 70/30 Holdout Blending",
        meta: "Lab 12 Exercise Q2 (PDF pp. 57–58)",
        intuition: "Blending splits your training set into 70% practice + 30% holdout quiz: base models (RF, DT, SVM) study the 70%, take the 30% holdout quiz to produce probability columns, and a LogisticRegression coach learns how much to trust each base model!",
        parts: [
          "Load Bank Marketing dataset, clean unknowns/categoricals, split 80% train / 20% test",
          "Split 80% train further into 70% base_train and 30% holdout_val",
          "Fit RF, DT, and SVC(probability=True) on base_train",
          "Stack .predict_proba()[:, 1] columns on holdout_val -> train LogisticRegression meta-model",
          "Pass test base predictions to meta-model; print accuracy & comparison bar chart"
        ],
        dryRun: [
          "Meta feature matrix on holdout: np.column_stack([m.predict_proba(X_hold)[:, 1] for m in base_models]) -> shape (n_hold, 3).",
          "Meta feature matrix on test MUST use the EXACT same 3 base models in the exact same column order!"
        ],
        trapPair: {
          bad: "# Default SVC() has probability=False -> AttributeError on .predict_proba()!",
          good: "# Always enable Platt scaling on SVC:\nSVC(probability=True, random_state=42)"
        },
        statement: `Lab 12 Exercise — Q2: Bank Marketing Deposit Prediction (PDF pp. 57–58)
A commercial bank wants to identify customers who are likely to subscribe to a fixed-term deposit after receiving a marketing call.
Dataset: https://www.kaggle.com/competitions/msc-ds-bank-marketing-competition/overview?

Tasks:
1. Load the dataset and perform exploratory data analysis.
2. Handle missing or unknown values and encode categorical features.
3. Separate input features and target labels.
4. Split the dataset into 80% training and 20% testing data.
5. Further divide the training data into: 70% base training data and 30% holdout validation data.
6. Train three different classification models on the base training data: Random Forest, Decision Tree, Support Vector Machine (SVM).
7. Generate probability predictions from all three models on the holdout validation data.
8. Combine the probability predictions to create a new dataset for training the meta-model.
9. Train Logistic Regression as the meta-model using the holdout predictions and their corresponding labels.
10. Generate predictions for the testing data using the base models and pass these predictions to the trained meta-model.
11. Calculate the accuracy of the Blending model.
12. Compare the individual models' performance with the Blending model using a bar chart.`,
        explanation: "Remember to scale numeric features for SVC (using StandardScaler fitted on X_base only) and pass probability=True!"
      },
      {
        label: "Q3: Telco Customer Churn — 5-Fold Stacking Classifier",
        meta: "Lab 12 Exercise Q3 (PDF p. 58)",
        intuition: "Blending sacrifices 30% of training data for the holdout split; Stacking gets 100% usage via 5-Fold out-of-fold predictions so every training row teaches the DecisionTree meta-model cleanly without leakage!",
        parts: [
          "Load Telco Churn CSV, drop customerID, coerce TotalCharges numeric & impute median, encode & scale",
          "Split 80/20; fit individual LR, RF, SVC(probability=True) baselines",
          "Build StackingClassifier(estimators=[('lr',...), ('rf',...), ('svc', SVC(probability=True))], final_estimator=DecisionTreeClassifier(), cv=5)",
          "Print Accuracy, Precision, Recall, F1 + bar chart comparing base vs Stacking"
        ],
        dryRun: [
          "TotalCharges contains blank strings ' ' in raw Telco Churn CSV -> pd.to_numeric(df['TotalCharges'], errors='coerce') turns blanks into NaN for median imputation!"
        ],
        trapPair: {
          bad: "# Leaving blank strings in TotalCharges keeps the column as object string and fails scaling!",
          good: "df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce')"
        },
        statement: `Lab 12 Exercise — Q3: Telco Customer Churn (PDF p. 58)
A telecommunications company wants to identify customers who are likely to discontinue their services.
Dataset: https://www.kaggle.com/datasets/blastchar/telco-customer-churn

Tasks:
1. Load the dataset and perform exploratory data analysis.
2. Remove unnecessary columns such as Customer ID.
3. Handle missing values and convert categorical features into numerical form.
4. Separate input features and target labels.
5. Split the dataset into 80% training and 20% testing data.
6. Train three base classification models: Logistic Regression, Random Forest, Support Vector Machine (SVM).
7. Implement a Stacking Classifier using the three base models.
8. Use Decision Tree as the final estimator (meta-model).
9. Apply 5-fold cross-validation to generate out-of-fold predictions for training the meta-model.
10. Train the Stacking model and evaluate it on the testing data.
11. Calculate accuracy, precision, recall and F1-score.
12. Compare the performance of individual base models with the Stacking model using a bar chart.`,
        explanation: "Wrap linear/SVC base learners with StandardScaler inside Pipeline or scale numeric features after split so convergence stays fast and clean."
      }
    ]
  },

  "lab-13": {
    title: "Lab Manual 13 (DS): Convolutional Neural Networks (CNNs) in PyTorch",
    source: "AL-2002 Lab Manual 13 DS (Labs 10–14 PDF pp. 74–85)",
    pdfFile: "papers/AL2002_Labs_10_to_14_Manuals.pdf",
    pdfPage: 84,
    questions: [
      {
        label: "Q1: PlantVillage Disease Classification — 2-Conv PyTorch CNN (128x128)",
        meta: "Lab 13 Question 1 (PDF p. 84)",
        intuition: "Each Conv2d(padding=1) keeps H and W intact while doubling visual pattern channels (3 -> 32 -> 64); each MaxPool2d(2, 2) cuts H and W in half (128 -> 64 -> 32)! And PyTorch's CrossEntropyLoss expects raw logits — NO Softmax in forward()!",
        parts: [
          "Load PlantVillage images with torchvision.datasets.ImageFolder + Resize((128,128)) + ToTensor()",
          "80/20 random_split into train/test DataLoaders",
          "Build 2-Conv PyTorch CNN: Conv(3->32)+ReLU+Pool -> Conv(32->64)+ReLU+Pool -> Flatten(64*32*32) -> FC(128) -> Out(num_classes)",
          "Train with Adam + CrossEntropyLoss, evaluate test accuracy, plot curves & display 5 samples"
        ],
        dryRun: [
          "Dimension math: (3, 128, 128) -> Pool1 -> (32, 64, 64) -> Pool2 -> (64, 32, 32) -> Flatten = 64 * 32 * 32 = 65536!",
          "5-step batch loop: optimizer.zero_grad() -> out = model(x) -> loss = criterion(out, y) -> loss.backward() -> optimizer.step()."
        ],
        trapPair: {
          bad: "# Two classic PyTorch CNN bugs:\n# 1. Calling torch.softmax() inside forward() with CrossEntropyLoss!\n# 2. Forgetting optimizer.zero_grad() so gradients accumulate!",
          good: "# Return RAW logits from forward() and zero grads every batch:\noptimizer.zero_grad()\nloss = criterion(model(x), y)\nloss.backward(); optimizer.step()"
        },
        statement: `Lab 13 Exercise — Question 1: Plant Disease Classification (PDF p. 84)
Kaggle Dataset: https://www.kaggle.com/datasets/emmarex/plantdisease?
A university agriculture department wants to develop an AI-based system that identifies plant diseases from leaf images using a CNN.

Programming Tasks:
1. Download the PlantVillage dataset from Kaggle.
2. Load the images and their corresponding class labels.
3. Resize images to 128 x 128 and normalize pixel values.
4. Divide the dataset into training and testing sets (80:20).
5. Implement a CNN architecture containing:
   - Two convolutional layers with 32 and 64 filters.
   - ReLU activation after each convolutional layer.
   - Max pooling layers to reduce image dimensions.
   - A flatten layer.
   - A fully connected layer with 128 neurons.
   - An output layer according to the number of disease classes.
6. Train the CNN using the Adam optimizer and CrossEntropyLoss.
7. Evaluate the model using test accuracy.
8. Plot training accuracy and loss curves.
9. Display five test images with their actual and predicted disease labels.`,
        explanation: "Use padding=1 on 3x3 Conv2d layers so spatial division stays exact powers of 2 (128 -> 64 -> 32)."
      },
      {
        label: "Q2: Brain Tumor MRI Classification — 3-Conv + 2-FC PyTorch CNN",
        meta: "Lab 13 Question 2 (PDF pp. 84–85)",
        intuition: "With 3 MaxPool2d(2, 2) layers on 128x128 MRI scans, dimensions shrink 128 -> 64 -> 32 -> 16, and adding model.eval() + torch.no_grad() guarantees crisp, deterministic test metrics across tumor categories.",
        parts: [
          "Load Brain Tumor MRI images resized 128x128 & normalized via ToTensor()",
          "Build 3-Conv + MaxPool2d(2,2) CNN -> Flatten(C*16*16) -> 2 hidden FC layers -> Out(num_classes)",
          "Train >= 10 epochs with Adam & CrossEntropyLoss",
          "Compute Accuracy, Precision, Recall, F1, curves & 5 sample MRI predictions"
        ],
        dryRun: [
          "3 pools on 128x128: 128 // 2 // 2 // 2 = 16 -> Linear input = 128 * 16 * 16 (if last conv has 128 filters).",
          "Always toggle model.train() for training loop and model.eval() + with torch.no_grad(): for validation/test."
        ],
        trapPair: {
          bad: "# Missing model.eval() / torch.no_grad() wastes memory & keeps Dropout active at evaluation!",
          good: "model.eval()\nwith torch.no_grad():\n    preds = model(imgs).argmax(dim=1)"
        },
        statement: `Lab 13 Exercise — Question 2: Brain Tumor MRI Classification (PDF pp. 84–85)
Kaggle Dataset: https://www.kaggle.com/datasets/masoudnickparvar/brain-tumor-mri-dataset?
A hospital wants to develop an automated system that analyzes MRI brain images and classifies them into available tumor categories.

Programming Tasks:
1. Download the Brain Tumor MRI dataset from Kaggle.
2. Load MRI images and their class labels.
3. Resize images to 128 x 128 and normalize them.
4. Divide the dataset into training and testing sets.
5. Build a CNN model using PyTorch with:
   - Three convolutional layers.
   - ReLU activation functions.
   - Max pooling layers.
   - A flatten layer.
   - Two fully connected layers.
   - An output layer matching the number of tumor categories.
6. Train the model for at least 10 epochs using Adam and CrossEntropyLoss.
7. Calculate test accuracy, precision, recall, and F1-score.
8. Plot training and validation accuracy and loss curves.
9. Display five MRI images with their predicted and actual categories.`,
        explanation: "Use average='weighted' in precision_score / recall_score / f1_score for multi-class tumor evaluation."
      },
      {
        label: "Q3: Smart City Garbage Classification — 70/15/15 Split & 2 CNN Comparison",
        meta: "Lab 13 Question 3 (PDF p. 85)",
        intuition: "Watch the 150x150 math! Odd numbers don't divide evenly forever: 150 -> 75 -> 37 after 2 pools, and 37 -> 18 after a 3rd pool! Inspecting misclassified waste images reveals visually confusing pairs (like clear glass vs clear plastic).",
        parts: [
          "Load Garbage images resized 150x150 & normalized; split 70/15/15 train/val/test",
          "Design & train TWO distinct PyTorch CNN architectures (e.g. 2-Conv vs 3-Conv+Dropout)",
          "Evaluate both with Accuracy, Precision, Recall, F1 + learning curves",
          "Extract and plot misclassified test samples with Actual vs Predicted labels"
        ],
        dryRun: [
          "150 // 2 = 75 -> 75 // 2 = 37 -> 37 // 2 = 18! (Or use nn.AdaptiveAvgPool2d((4, 4)) to make Flatten independent of odd sizes!)"
        ],
        trapPair: {
          bad: "# Guessing 150 / 8 = 18.75 -> 19 breaks nn.Linear shape on 150x150 images!",
          good: "# Integer floor division after 2 pools = 37x37 (3 pools = 18x18), or AdaptiveAvgPool2d((4,4))!"
        },
        statement: `Lab 13 Exercise — Question 3: Garbage Classification (PDF p. 85)
Kaggle Dataset: https://www.kaggle.com/datasets/asdasdasasdas/garbage-classification?
A smart city management department wants to classify waste images (plastic, paper, cardboard, glass, metal, trash).

Programming Tasks:
1. Download the Garbage Classification dataset from Kaggle.
2. Load images and their corresponding labels.
3. Resize all images to 150 x 150 and normalize pixel values.
4. Divide the dataset into training, validation, and testing sets (70:15:15).
5. Design your own CNN architecture using Convolutional layers, ReLU activations, Max pooling, Flatten, Fully connected layers, and Output layer.
6. Train the CNN using Adam optimizer and CrossEntropyLoss.
7. Experiment with at least two different CNN architectures and compare their performance.
8. Evaluate both models using accuracy, precision, recall, and F1-score.
9. Plot training and validation accuracy and loss curves for both models.
10. Display incorrectly classified images and identify their actual and predicted labels.`,
        explanation: "Loop through test_loader collecting indices where pred != true_label to display actual vs predicted misclassified items."
      }
    ]
  },

  "lab-14": {
    title: "Lab Manual 14 (DS): Unsupervised Learning — K-Means (Sklearn & From Scratch) & Agglomerative",
    source: "AL-2002 Lab Manual 14 DS (Labs 10–14 PDF pp. 59–73)",
    pdfFile: "papers/AL2002_Labs_10_to_14_Manuals.pdf",
    pdfPage: 70,
    questions: [
      {
        label: "Question 1: Credit Card Customer Segmentation — K-Means + Elbow Method",
        meta: "Lab 14 Question 1 (PDF p. 70)",
        intuition: "K-Means clusters customers by ruler distance — so if CREDIT_LIMIT ($10,000) isn't standardized against PURCHASES ($500), credit limits completely drown out everything else. Plotting inertia_ for K=1..10 reveals the 'elbow' bend where extra clusters stop helping!",
        parts: [
          "Load CC GENERAL.csv; select BALANCE, PURCHASES, CASH_ADVANCE, CREDIT_LIMIT, PAYMENTS; fill missing median",
          "Apply StandardScaler -> KMeans(n_clusters=3, random_state=42)",
          "Attach Cluster column, print counts & scatter plot PURCHASES (X) vs BALANCE (Y)",
          "Run Elbow Method for K=1..10 (inertia_), re-fit optimal K & interpret groupby('Cluster').mean()"
        ],
        dryRun: [
          "Typical clusters: (1) Big Spenders (high purchases & payments), (2) Cash-Advance Revolvers (high cash advance & balance), (3) Low-Activity Holders."
        ],
        trapPair: {
          bad: "# Running KMeans without StandardScaler lets large-dollar columns dominate Euclidean distance!",
          good: "X_scaled = StandardScaler().fit_transform(X)\nkm = KMeans(n_clusters=3, n_init=10, random_state=42).fit(X_scaled)"
        },
        statement: `Lab 14 Exercise — Question 1: Credit Card Customer Segmentation (PDF p. 70)
A bank wants to divide its credit card customers into different groups based on their financial activities.
Dataset: https://www.kaggle.com/datasets/arjunbhasin2013/ccdata?

Tasks:
1. Load the dataset using Pandas.
2. Display the first five records and dataset information.
3. Handle missing values.
4. Select the following features: BALANCE, PURCHASES, CASH_ADVANCE, CREDIT_LIMIT, PAYMENTS.
5. Apply feature scaling using StandardScaler.
6. Apply K-Means clustering with K=3.
7. Assign cluster labels to each customer.
8. Display the number of customers in each cluster.
9. Visualize the clusters using a scatter plot with PURCHASES on the X-axis and BALANCE on the Y-axis.
10. Apply the Elbow Method for K values from 1 to 10.
11. Identify the suitable number of clusters and perform K-Means again.
12. Calculate the average financial activities of customers in each cluster using groupby().
13. Explain the financial behavior of each identified customer group.`,
        explanation: "Use n_init=10 explicitly on sklearn KMeans and always inspect groupby('Cluster').mean() on ORIGINAL unscaled dollar columns for human interpretation!"
      },
      {
        label: "Question 2: Country Development Clustering — K-Means FROM SCRATCH (Pure NumPy)",
        meta: "Lab 14 Question 2 (PDF p. 71)",
        intuition: "Writing K-Means from scratch is a clean 4-line loop: pick K random country rows as starting centroids -> measure Euclidean distance from every country to all K centroids -> assign nearest cluster -> average each cluster's countries until centroids freeze!",
        parts: [
          "Load Country-data.csv; select gdpp, child_mort, income, inflation, life_expec; scale with StandardScaler",
          "Initialize K=3 random centroids from X_scaled without sklearn.cluster.KMeans",
          "Iterate <= 100 steps: compute Euclidean distances, argmin cluster assignment, update mean centroids",
          "Stop early on np.allclose(new_centroids, centroids); plot GDP vs Life Expectancy & profile clusters"
        ],
        dryRun: [
          "Distance shape trick: np.linalg.norm(X[:, None, :] - centroids[None, :, :], axis=2) computes all (N, K) distances in one vectorized line!",
          "Empty cluster guard: if np.any(labels == j): X[labels == j].mean(axis=0) else: centroids[j]."
        ],
        trapPair: {
          bad: "# Dividing mean of an empty cluster produces NaNs and poisons every future step!",
          good: "# Check cluster occupancy before updating centroid j:\nnew_c = np.array([X[labels == j].mean(axis=0) if np.any(labels == j) else centroids[j] for j in range(K)])"
        },
        statement: `Lab 14 Exercise — Question 2: Country Clustering From Scratch (PDF p. 71)
An international development organization wants to group countries according to their economic and social conditions.
Dataset: https://www.kaggle.com/datasets/rohan0301/unsupervised-learning-on-country-data?

Tasks:
1. Load the dataset using Pandas.
2. Display the dataset information and check for missing values.
3. Select numerical features: GDP per capita (gdpp), Child Mortality (child_mort), Income (income), Inflation (inflation), Life Expectancy (life_expec).
4. Normalize all selected features.
5. Implement K-Means clustering from scratch without using Scikit-learn's KMeans.
6. Initialize K=3 centroids randomly.
7. Calculate the Euclidean distance between every country and each centroid.
8. Assign each country to its nearest centroid.
9. Recalculate centroids by taking the mean of all data points assigned to each cluster.
10. Repeat the assignment and centroid calculation process until the centroids stop changing or 100 iterations are completed.
11. Display the final centroids and the number of countries in each cluster.
12. Visualize the clusters using GDP per capita and Life Expectancy.
13. Analyze the characteristics of the countries belonging to each cluster.
Expected Output: Complete K-Means implementation, final centroids, country clusters, and visualization.`,
        explanation: "Pair np.random.seed(42) with np.random.choice(len(X), K, replace=False) for clean reproducible centroid initialization."
      },
      {
        label: "Question 3: E-Commerce Customer Segmentation — RFM + Hierarchical + Dendrogram",
        meta: "Lab 14 Question 3 (PDF pp. 72–73)",
        intuition: "Before clustering shoppers, build RFM metrics per customer: Recency (days since last purchase — lower is fresher!), Frequency (how often they buy), and Monetary (total spend). Then test Single vs Complete vs Average linkage on scaled RFM and inspect the SciPy dendrogram tree!",
        parts: [
          "Drop null CustomerID, drop cancelled 'C' InvoiceNo & invalid Quantity<=0 / UnitPrice<=0",
          "Compute TotalAmount = Quantity * UnitPrice -> group by CustomerID for Recency, Frequency, Monetary",
          "Apply StandardScaler; run AgglomerativeClustering(n_clusters=3) for single, complete, and average linkage",
          "Plot Frequency vs Monetary scatter, draw SciPy dendrogram on 500 sampled customers & profile RFM clusters"
        ],
        dryRun: [
          "Single linkage suffers from 'chaining' (one giant cluster + 2 tiny outlier clusters); Complete/Average usually yield cleaner balanced customer segments!"
        ],
        trapPair: {
          bad: "# Keeping cancelled ('C') invoices leaves negative TotalAmount totals that corrupt Monetary spend!",
          good: "# Filter out null IDs, cancelled invoices & non-positive rows BEFORE computing RFM:\ndf = df.dropna(subset=['CustomerID'])\ndf = df[(~df['InvoiceNo'].astype(str).str.startswith('C')) & (df['Quantity'] > 0) & (df['UnitPrice'] > 0)]"
        },
        statement: `Lab 14 Exercise — Question 3: E-Commerce Customer Segmentation (PDF pp. 72–73)
An e-commerce company wants to identify different types of customers based on their purchasing behavior.
Dataset: https://www.kaggle.com/datasets/carrie1/ecommerce-data?

Tasks:
1. Load the dataset using Pandas.
2. Display the first five records and dataset information.
3. Remove records with missing CustomerID.
4. Remove cancelled transactions and records with invalid quantities or prices.
5. Create a new column TotalAmount by multiplying Quantity by UnitPrice.
6. Group the data by CustomerID and calculate: Total spending (Monetary), Number of purchases (Frequency), Number of days since the last purchase (Recency).
7. Apply StandardScaler to normalize these three features.
8. Apply Agglomerative Clustering with K=3 using the Single Linkage method.
9. Assign cluster labels to all customers.
10. Visualize the clusters using a scatter plot with Frequency on the X-axis and Monetary on the Y-axis.
11. Repeat clustering using: Single linkage, Complete linkage, Average linkage.
12. Generate a dendrogram using Scipy. Use a sample of 500 customers for dendrogram visualization.
13. Identify an appropriate number of clusters from the dendrogram.
14. Compare the results of all three linkage methods.
15. Calculate the average Recency, Frequency, and Monetary values for each cluster.
16. Explain the purchasing behavior of customers in each cluster.`,
        explanation: "Use scipy.cluster.hierarchy.linkage + dendrogram on up to 500 sampled customers so the tree plot renders quickly and legibly."
      }
    ]
  }
};
