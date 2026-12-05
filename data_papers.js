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
        statement: `A network has N nodes and M directed connections (u, v, latency, bandwidth, energy).
Find optimal path from S to T using A*:
Conditions:
1. Total latency <= max_latency.
2. Bottleneck (minimum) bandwidth along path >= min_bandwidth.
3. Minimize total energy; tie-break equal total energy by LOWER total latency.
4. Use given admissible energy heuristics h(1..N) (h(T) == 0).
5. Avoid all B blocked nodes and K blocked directed connections.
6. Graph may contain cycles and parallel edges; print "NO PATH" if infeasible.

Sample Input (PDF p. 165 — note: exam sheet last line writes '1 1' for 1 blocked edge (1->1), i.e. 1 1 1):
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

Tasks: (a) Adjacency list (4), (b) A* with heapq (7), (c) QoS & obstacle filtering (6), (d) Path + total latency, bottleneck bw, total energy (4), (e) Cycle/edge-case handling & complexity (4).`,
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
        statement: `You are given a binary game tree in level-order format of N nodes:
- -1 represents an internal node.
- Any integer >= 0 represents a leaf score.
- Root is MAX, alternating MIN/MAX down the tree; children explored left to right.
Output two space-separated integers: (final minimax score, total leaf nodes skipped by alpha-beta pruning).
When an entire subtree is pruned, you must count ALL leaves inside that skipped subtree without descending node by node!

Sample Input 1:
7
-1 -1 -1 7 5 3 8
Sample Output 1:
5 1

Sample Input 2:
15
-1 -1 -1 -1 -1 -1 -1 12 8 6 10 4 14 2 9
(Note: Exact MAX-root alternating minimax yields score=10, pruned=0; the exam sheet's printed "8 4" is a print typo.)`,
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
        statement: `Locations: 0=MainGate, 1=BlockA, 2=Cafeteria, 3=Lab, 4=BlockB, 5=Library.
2D Cost Array (999 = no edge):
0->1(4), 0->2(2), 0->3(7); 1->4(3), 1->5(9); 2->1(1), 2->3(5); 3->4(2), 3->5(6); 4->5(3).
Heuristics h = [8, 7, 6, 5, 3, 0].
Tasks:
1. A* Search from 0 to 5: print selected route, total travel cost, and explored node list.
2. Minimax on the 2D cost matrix alternating MAX/MIN decisions down to depth == 0 or Library (node 5), returning backed-up evaluation.`,
        explanation: "Filter matrix edges with cost < 999 to discover valid neighbor transitions cleanly."
      }
    ]
  },

  "quiz-1": {
    title: "Fall 2026 Quiz 1: Student Performance Analysis (Parts A–H) + Iris EDA",
    source: "AL-2002 Quiz 1 (Merged PDF pp. 64–67)",
    pdfPage: 64,
    questions: [
      {
        label: "Quiz 1 Complete Paper: Student Performance Pipeline & Iris Exploration",
        meta: "Full-Length Multi-Part Assessment (PDF pp. 64–67)",
        intuition: "Quiz 1 tests whether you can take two messy raw CSV spreadsheets from scratch and turn them into clean summary tables, engineered metrics, filtered insight lists, and 7 fully labeled charts without ever writing slow row-by-row loops.",
        parts: [
          "Task 1 (Parts A–D): Load student_performance.csv, clean nulls/duplicates/range, 6 stats x 6 columns",
          "Task 1 (Parts E–H): Engineer 5 derived columns, slice top/bottom/low-attendance, gender groups, 4 charts + report",
          "Task 2 (Iris 1–10): Inspect & normalize Iris.csv, per-species %, means, winner auto-detection & 3 charts"
        ],
        dryRun: [
          "Write ONE reusable stats(df, cols) helper computing mean/median/mode/min/max/range instead of copy-pasting 6x6 blocks!",
          "Always create a fresh plt.figure() for every chart so bars/scatters/histograms never collide."
        ],
        trapPair: {
          bad: "# Copy-pasting 36 print lines wastes 15 minutes during the exam!",
          good: "# One clean loop over score_cols:\nfor c in score_cols:\n    print(c, df[c].mean(), df[c].median(), df[c].mode().iloc[0], df[c].max()-df[c].min())"
        },
        statement: `Complete end-to-end Pandas, NumPy & Matplotlib assessment covering:
- Task 1 (Student Performance Parts A–H): Load student_performance.csv, inspect shapes/types/uniques/nulls, clean duplicates/missing/range bounds, compute 6 summary stats across 6 score columns, engineer 5 derived rates/performance columns, answer Top/Bottom/Attendance<75%/High-GPA-Low-Final queries, group by gender, render 4 fully labeled charts, and print the automated summary report.
- Task 2 (Iris Dataset): Load Iris.csv, inspect metadata & missing/duplicates, compute stats for all 4 features, compute per-species counts/percentages & group means, find winning species automatically, and generate 3 labeled charts.`,
        explanation: "Modularize stats calculation and plotting into clean helper blocks to finish both datasets comfortably inside exam time."
      }
    ]
  },

  "quiz-2": {
    title: "Fall 2026 Quiz 2: Loan Approval Prediction — Prep, PyTorch Perceptron, K-Fold & XAI",
    source: "AL-2002 Quiz 2 (Merged PDF pp. 161–163)",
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
        statement: `Dataset: Loan Prediction Problem Dataset (loan_data.csv).
Q1. Data Loading & Exploration: Import libraries; load dataset; display head(10), tail(5), shape, columns, dtypes, nulls, describe(), and numerical vs categorical column lists.
Q2. Data Preprocessing: drop_duplicates(); impute LoanAmount (median), ApplicantIncome (mean), other numericals; impute Gender/Married/Dependents/Self_Employed/Loan_Amount_Term/Credit_History/Property_Area with mode; encode Loan_Status (Y=1, N=0); One-Hot encode categoricals; replace '3+' -> 3 in Dependents -> int; scale numericals with StandardScaler; detect IQR outliers; separate X and y.
Q3. Train-Test Split: 80/20 split with random_state=42 AND ZERO DATA LEAKAGE!
Q4. PyTorch Perceptron: nn.Module class with nn.Linear() + Sigmoid activation, float32 tensors, BCELoss(), train 100 epochs, predict & report accuracy.
Q5. K-Fold Cross Validation: 5-Fold CV (train 4 folds, validate 1, fresh model per fold!), report average accuracy.
Q6. Explainable AI: SHAP summary plot + most influential features, AND LIME Tabular Explainer showing top 5 influential features for one customer.`,
        explanation: "Pay close attention to Q3 (no leakage before split), Q4 (float32 y reshaped (-1,1) with Sigmoid + BCELoss), and Q5 (fresh model & scaler per fold)."
      }
    ]
  },

  "quiz-3": {
    title: "Fall 2026 Quiz 3: Chest X-Ray Pneumonia Classification (TensorFlow / Keras CNN)",
    source: "AL-2002 Quiz 3 (Merged PDF pp. 158–160)",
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
        statement: `Dataset: Chest X-Ray Images (chest_xray/train, val, test with NORMAL & PNEUMONIA subfolders).
Q1. Exploration: Load from train/test/val; print total images per split and NORMAL/PNEUMONIA counts; display 5 samples with labels; inspect dimensions & channels.
Q2. Preprocessing: Resize to 150x150 RGB; convert to NumPy arrays; normalize pixel values to [0, 1] (rescale=1./255); encode NORMAL=0, PNEUMONIA=1; apply augmentation (rotation, zoom, horizontal flip, width & height shift) ONLY to training data; plot original vs augmented images.
Q3. Build Keras CNN:
- Input(150, 150, 3)
- Conv2D(32, relu) -> MaxPooling2D
- Conv2D(64, relu) -> MaxPooling2D
- Conv2D(128, relu) -> MaxPooling2D
- Flatten -> Dense(128, relu) -> Dropout(0.5) -> Dense(1, sigmoid)
Q4. Compile & Train: Adam optimizer, binary_crossentropy loss, accuracy metric, epochs=10, batch_size=32, validate on val data, save trained model (.keras / .h5).
Q5. Evaluate: Compute test accuracy, precision, recall, F1-score, confusion matrix, and plot train/val accuracy & loss curves.
Q6. Single-Image Prediction: Load/resize/normalize a new chest X-ray, pass to model.predict(), print NORMAL or PNEUMONIA + confidence score.`,
        explanation: "Pair Dense(1, activation='sigmoid') with binary_crossentropy and remember np.expand_dims(..., 0) during single-image prediction."
      }
    ]
  },

  "lab-10": {
    title: "Lab Manual 10: Single & Multi-Layer Perceptrons (TensorFlow / Keras)",
    source: "AI-Lab 10 Manual (Course Manual)",
    pdfPage: null,
    questions: [
      {
        label: "Q1: Diabetes Prediction (Single-Layer) | Q2: Breast Cancer (2-Layer) | Q3: Stroke (3-Layer + Imbalance)",
        meta: "Full-Length Multi-Question Final Lab (Q1–Q3)",
        intuition: "A Single-Layer Perceptron can only draw ONE straight line through data (like Logistic Regression). Adding hidden ReLU layers lets the network fold space and carve curved decision boundaries — and on skewed medical data (95% healthy vs 5% stroke), accuracy lies unless you inspect Recall and F1!",
        parts: [
          "Q1 (Diabetes): Clean impossible 0-glucose/BMI values, split/scale, Dense(1, sigmoid), confusion matrix",
          "Q2 (Breast Cancer): Drop id/Unnamed: 32, map M=1/B=0, Input(30)->Dense(16, relu)->Dense(1, sigmoid)",
          "Q3 (Stroke): Impute bmi median, get_dummies, stratify=y split, 32->16->1 ANN & Accuracy Paradox analysis"
        ],
        dryRun: [
          "Accuracy Paradox: if 95 of 100 patients are class 0, predicting 0 for EVERYONE scores 95% accuracy with Recall = 0.00!",
          "Always use train_test_split(..., stratify=y) on imbalanced targets so train & test keep the same positive ratio."
        ],
        trapPair: {
          bad: "# Using accuracy alone on imbalanced Stroke data hides 0% stroke detection!",
          good: "# Always print classification_report + confusion_matrix + use stratify=y:\nprint(classification_report(y_test, preds, zero_division=0))"
        },
        statement: `Q1 (Diabetes - diabetes.csv, target Outcome): Inspect head/info, impute missing/zero health readings, split 80/20, StandardScaler (fit on train only), build Single-Layer Perceptron Dense(1, sigmoid), compile Adam + binary_crossentropy, train 50 epochs (batch 16), print metrics + confusion matrix.
Q2 (Breast Cancer - data.csv, target diagnosis M=1/B=0): Drop id & Unnamed: 32, split 80/20, scale, build 2-layer NN (Input(30) -> Dense(16, relu) -> Dense(1, sigmoid)), train 50 epochs, evaluate full metrics.
Q3 (Stroke - healthcare-dataset-stroke-data.csv, target stroke): Drop id, fill missing bmi with median, one-hot encode categoricals (pd.get_dummies), split 80/20 with stratify=y, scale, build 3-layer NN (32 ReLU -> 16 ReLU -> 1 Sigmoid), train 50 epochs, and explain the accuracy paradox on imbalanced classes.`,
        explanation: "Every problem follows the same 6-step pipeline: load & clean -> split -> scale fit on train -> Keras Sequential -> fit -> metrics + confusion matrix."
      }
    ]
  },

  "lab-11a": {
    title: "Lab Manual 11A: Overfitting, Learning Curves, K-Fold CV, EarlyStopping & Dropout",
    source: "AI-Lab 11 Manual (Course Manual)",
    pdfPage: null,
    questions: [
      {
        label: "Q1: Titanic Learning Curves | Q2: Breast Cancer 5-Fold CV | Q3: Heart Failure Regularization",
        meta: "Full-Length Multi-Question Final Lab (Q1–Q3)",
        intuition: "Overfitting is memorizing the textbook without learning the rules: your practice score hits 99% while the unseen validation exam gets worse every epoch! EarlyStopping stops training right when validation loss bottoms out, and Dropout randomly turns off neurons so no single path memorizes noise.",
        parts: [
          "Q1 (Titanic): Train 2-hidden-layer ANN with validation_split=0.2 & plot Loss/Accuracy curves",
          "Q2 (Breast Cancer 5-Fold): Fresh build_model() + StandardScaler INSIDE every KFold loop iteration",
          "Q3 (Heart Failure): Compare Baseline vs EarlyStopping(patience=5, restore_best_weights=True) vs +Dropout(0.3, 0.5)"
        ],
        dryRun: [
          "Diagnosis rule: train_loss goes down while val_loss bends UP -> Overfitting!",
          "restore_best_weights=True rolls weights back to the lowest-val_loss epoch instead of keeping the degraded last epoch."
        ],
        trapPair: {
          bad: "# Building the Keras model ONCE outside the K-Fold loop leaks Fold 1 weights into Fold 2!",
          good: "# Always instantiate inside the loop:\nfor tr, va in kf.split(X):\n    model = build_model(X.shape[1])"
        },
        statement: `Q1 (Titanic): Clean train.csv, split 80/20, scale, train 2-hidden-layer ANN with validation_split=0.2 for 50 epochs, and plot BOTH Loss and Accuracy curves to diagnose underfitting vs overfitting.
Q2 (Breast Cancer 5-Fold CV): Run KFold(n_splits=5, shuffle=True, random_state=42), building and compiling a FRESH model inside each fold + fitting scaler inside each fold; report all 5 accuracies and their mean.
Q3 (Heart Failure): Compare 3 models on DEATH_EVENT: (1) Baseline 2-layer ANN, (2) + EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True), (3) + Dropout(0.3 & 0.5) + EarlyStopping; print stopped epoch and compare plots.`,
        explanation: "Never reuse a compiled neural network across folds and always pair EarlyStopping with restore_best_weights=True."
      }
    ]
  },

  "lab-11b": {
    title: "Lab Manual 11B (DS): Explainable AI (XAI) — LIME & SHAP",
    source: "AI-Lab 11 Manual DS (Course Manual)",
    pdfPage: null,
    questions: [
      {
        label: "Q1: Flood Probability (LIME + SHAP) | Q2: HR Attrition (SHAP TreeExplainer) | Q3: Fraud (Balanced RF + LIME vs SHAP)",
        meta: "Full-Length Multi-Question Final Lab (Q1–Q3)",
        intuition: "LIME acts like poking one patient's numbers slightly left and right to fit a quick local ruler around JUST that person. SHAP works like splitting a team bonus fairly using Shapley math — every feature gets an exact dollar credit adding up from the average baseline to this exact prediction!",
        parts: [
          "Q1 (Flood): RandomForestRegressor + LimeTabularExplainer(mode='regression') + SHAP TreeExplainer",
          "Q2 (HR Attrition): RandomForestClassifier + global SHAP summary_plot + local waterfall plot",
          "Q3 (Fraud): Stratified split + class_weight='balanced' + compare local surrogate vs Shapley explanations"
        ],
        dryRun: [
          "SHAP identity: base_value E[f(X)] + sum(shap_values_i) == exact model prediction f(x)!",
          "For classification RF in LIME, always pass rf.predict_proba (probabilities), NOT rf.predict (hard 0/1 classes)!"
        ],
        trapPair: {
          bad: "# Passing predict() to LIME classifier crashes with shape/probability errors!\nlime_exp.explain_instance(x_row, rf.predict)",
          good: "# Classifier -> predict_proba; Regressor -> predict:\nlime_exp.explain_instance(x_row, rf.predict_proba, num_features=5)"
        },
        statement: `Q1 (Flood train.csv): Train RandomForestRegressor, explain 1 test record with LimeTabularExplainer(mode='regression', num_features=5) + shap.TreeExplainer summary & waterfall plots.
Q2 (IBM HR Attrition): Encode categoricals, train RandomForestClassifier(n_estimators=100), run TreeExplainer to produce global summary_plot and local waterfall plot.
Q3 (Credit Card Fraud creditcard.csv): Stratified 80/20 split, handle extreme imbalance via class_weight='balanced', explain a fraud transaction with both LIME and SHAP, and contrast local surrogate approximation vs Shapley game-theoretic attributions.`,
        explanation: "Notice TreeExplainer gives fast exact Shapley attributions for tree ensembles, while LIME fits a stochastic local linear surrogate around perturbed samples."
      }
    ]
  },

  "lab-12": {
    title: "Lab Manual 12 (DS): Ensemble Learning — Voting, Blending & Stacking",
    source: "AI-Lab 12 Manual DS (Course Manual)",
    pdfPage: null,
    questions: [
      {
        label: "Q1: Mushroom Voting | Q2: Bank Marketing 70/30 Blending | Q3: Telco Churn 5-Fold Stacking",
        meta: "Full-Length Multi-Question Final Lab (Q1–Q3)",
        intuition: "Instead of trusting one single doctor, ask three specialists! Hard Voting counts raised hands (majority class); Soft Voting averages confidence scores (probabilities); Blending teaches a head coach using a 30% holdout quiz; Stacking trains that head coach cleanly across 5-Fold out-of-fold predictions.",
        parts: [
          "Q1 (Mushroom): Train LR, DT, RF + VotingClassifier('hard') & VotingClassifier('soft')",
          "Q2 (Bank Marketing): Split train 70/30 -> fit base models on 70% -> predict_proba on 30% holdout -> meta LogisticRegression",
          "Q3 (Telco Churn): Coerce TotalCharges numeric, StackingClassifier with SVC(probability=True) & cv=5"
        ],
        dryRun: [
          "Soft Voting & Meta Stacking REQUIRE probability outputs -> SVC MUST set probability=True!",
          "Blending meta-matrix shape = (n_holdout, 3) created via np.column_stack([m1.predict_proba(X_hold)[:, 1], ...])."
        ],
        trapPair: {
          bad: "# Default SVC raises AttributeError on soft Voting / predict_proba!\nSVC(kernel='rbf')",
          good: "# Enable Platt probability scaling on SVC:\nSVC(kernel='rbf', probability=True, random_state=42)"
        },
        statement: `Q1 (Mushrooms): Train LogisticRegression, DecisionTree, RandomForest + VotingClassifier(voting='hard') + VotingClassifier(voting='soft'); print all 5 accuracies and bar chart.
Q2 (Bank Marketing): Split train 70/30 into base vs holdout; fit RF, DT, SVC(probability=True) on base; stack .predict_proba()[:, 1] columns via np.hstack/np.column_stack on holdout to train a LogisticRegression meta-model; evaluate on test.
Q3 (Telco Churn): Clean TotalCharges via pd.to_numeric(errors='coerce'), encode & scale, build StackingClassifier([('lr', ...), ('rf', ...), ('svc', SVC(probability=True))], final_estimator=DecisionTreeClassifier(), cv=5) and evaluate accuracy, precision, recall, F1.`,
        explanation: "Stacking uses K-Fold out-of-fold predictions so every training row informs the meta-model safely without overfitting."
      }
    ]
  },

  "lab-13": {
    title: "Lab Manual 13 (DS): Convolutional Neural Networks (CNNs) in PyTorch",
    source: "AI-Lab 13 Manual DS (Course Manual)",
    pdfPage: null,
    questions: [
      {
        label: "Q1: Plant Disease CNN (128x128) | Q2: Brain Tumor MRI (3 Conv + 2 FC) | Q3: Garbage Classification (2 CNNs)",
        meta: "Full-Length Multi-Question Final Lab (Q1–Q3)",
        intuition: "Every Conv2d + MaxPool2d(2, 2) pair acts like zooming out on a photo: channel count deepens (3 -> 32 -> 64) to recognize richer textures while height and width cut in half every pool (128 -> 64 -> 32)! And in PyTorch, CrossEntropyLoss expects raw logits — NO Softmax inside forward()!",
        parts: [
          "Q1 (Plant): ImageFolder + Resize(128,128) + ToTensor, 2 Conv/Pool layers -> Flatten(64*32*32)",
          "Q2 (MRI): 3 Conv/Pool blocks -> Flatten(C*16*16) -> 2 hidden FC layers -> Accuracy/Precision/Recall/F1",
          "Q3 (Garbage 150x150): 70/15/15 train/val/test split comparing 2 CNNs + classification_report + error inspection"
        ],
        dryRun: [
          "128x128 with 2 MaxPool2d(2,2): 128 -> 64 -> 32 => Linear input = 64 * 32 * 32 = 65536.",
          "128x128 with 3 MaxPool2d(2,2): 128 -> 64 -> 32 -> 16 => Linear input = out_channels * 16 * 16.",
          "5-step loop: zero_grad() -> forward -> loss -> backward() -> step()."
        ],
        trapPair: {
          bad: "# Putting Softmax before CrossEntropyLoss AND forgetting zero_grad()!\nreturn torch.softmax(self.fc(x), dim=1)",
          good: "# Return RAW LOGITS from forward() + always call optimizer.zero_grad():\nreturn self.fc(x)  # CrossEntropyLoss applies LogSoftmax internally!"
        },
        statement: `Q1 (PlantVillage): ImageFolder + Resize((128,128)) + ToTensor(), 80/20 random_split, 2-Conv PyTorch CNN (3->32->64 with MaxPool2d(2,2)), Flatten(64*32*32 -> 128 -> num_classes), Adam + CrossEntropyLoss, test accuracy & sample predictions.
Q2 (Brain Tumor MRI): 3 Conv + MaxPool2d layers, Flatten(C*16*16), 2 Hidden FC layers, >=10 epochs, compute Accuracy/Precision/Recall/F1 + loss/accuracy curves.
Q3 (Garbage 150x150): 70/15/15 train/val/test split, compare 2 distinct CNN architectures with classification_report, learning curves, and misclassified image inspection.`,
        explanation: "Track H_out = H_in // 2 for every MaxPool2d(2,2) so your nn.Linear flatten dimension never throws a mat1/mat2 RuntimeError."
      }
    ]
  },

  "lab-14": {
    title: "Lab Manual 14 (DS): Unsupervised Learning — K-Means (Sklearn & From Scratch) & Agglomerative",
    source: "AI-Lab 14 Manual DS (Course Manual)",
    pdfPage: null,
    questions: [
      {
        label: "Q1: Credit Card K-Means + Elbow | Q2: Country K-Means FROM SCRATCH | Q3: E-Commerce RFM + Dendrogram",
        meta: "Full-Length Multi-Question Final Lab (Q1–Q3)",
        intuition: "K-Means plays a two-step dance until nobody switches teams: (1) assign every point to the nearest centroid dot, (2) move each centroid dot to the average center of its assigned points. Because it measures ruler distance, failing to StandardScale lets Income ($50,000) completely bully Child Mortality (0–150)!",
        parts: [
          "Q1 (Credit Cards): Impute median -> StandardScaler -> KMeans(k=3) + Elbow k=1..10 -> cluster profiles",
          "Q2 (Countries): Write pure NumPy K-Means FROM SCRATCH (init, distance, assign, mean update, np.allclose)",
          "Q3 (RFM Customers): Drop null IDs & cancelled 'C' invoices -> compute Recency/Frequency/Monetary -> Agglomerative + Dendrogram"
        ],
        dryRun: [
          "Broadcast Euclidean distance in NumPy: np.linalg.norm(X[:, None, :] - centroids[None, :, :], axis=2) -> shape (n_samples, K)!",
          "Empty cluster guard: if np.any(labels == j): X[labels == j].mean(axis=0) else: centroids[j]."
        ],
        trapPair: {
          bad: "# Clustering unscaled dollars + mortality rates:\nkm = KMeans(n_clusters=3).fit(df)  # Income dominates 1000:1!",
          good: "# Always StandardScaler BEFORE distance-based clustering:\nX_scaled = StandardScaler().fit_transform(X)"
        },
        statement: `Q1 (CC GENERAL.csv): Select BALANCE, PURCHASES, CASH_ADVANCE, CREDIT_LIMIT, PAYMENTS; fillna(median); StandardScaler; KMeans(n_clusters=3); Elbow method k=1..10 plotting inertia_; scatter plot + groupby('Cluster').mean().
Q2 (Country-data.csv): Select gdpp, child_mort, income, inflation, life_expec; StandardScaler; write K-Means (K=3, max_iters=100) FROM SCRATCH (random centroid init, Euclidean distance, nearest-centroid assignment, mean centroid update, np.allclose convergence check); print centroids, cluster counts, and GDP vs Life Expectancy scatter.
Q3 (E-Commerce RFM): Drop null CustomerID, drop cancelled ('C' invoices) & Quantity<=0 / UnitPrice<=0, compute Monetary/Frequency/Recency per CustomerID, scale, compare AgglomerativeClustering (single, complete, average), and plot SciPy dendrogram on 500 sampled customers.`,
        explanation: "Use StandardScaler before ANY Euclidean clustering (K-Means or Agglomerative) and guard against empty clusters when coding K-Means from scratch."
      }
    ]
  }
};
