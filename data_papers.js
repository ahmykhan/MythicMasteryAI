/* Complete Original Question Papers, Sample Inputs/Outputs, Marks & Step-by-Step Explanations
   for all 20 AL-2002 modules (Labs 1-8.1, Mid Exam, Quizzes 1-3, Labs 10-14). */
window.LAB_PAPERS = {
  "lab-1": {
    title: "Lab Manual 01: Python Basics, List Indexing & Slicing (Part 8.1), Collections & Academic System",
    source: "AL-2002 Lab Manual 01 (Merged PDF pp. 1–30)",
    pdfPage: 14,
    questions: [
      {
        label: "Topic 8.1 – 8.4: Python Lists, Indexing, Slicing, Modification & Comprehensions",
        meta: "Manual Examples (PDF pp. 14–17)",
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
        explanation: `Why this matters:
- Python slicing follows [start : stop], where start is INCLUSIVE and stop is EXCLUSIVE.
- Negative indices count backward from the end (-1 is the last item, -3 is third from the end). So planets[1:-1] skips index 0 and index -1 (first and last), while planets[-3:] grabs the final 3 items.
- Watch out for order of mutations: if you rename planets[3] = 'Malacandra' BEFORE the comprehension [p.upper() + '!' for p in planets if len(p) < 6], 'Mars' is already replaced by 10-character 'Malacandra', so only ['VENUS!', 'EARTH!'] match len(p) < 6!
- True == 1 and False == 0 in Python arithmetic, which is why sum([num < 0 for num in nums]) counts negative entries cleanly.`
      },
      {
        label: "Question 1: Number Analysis and Classification System",
        meta: "Exercise Q1 (PDF p. 24)",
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
        explanation: `Step-by-step walkthrough:
1. Input handling: Wrap input() inside a helper that falls back to a built-in demo sequence on EOFError so the script runs both interactively and in non-interactive automated runners.
2. Deduplication: Convert the input list to set(nums) (or preserve first-seen order via seen = set()) before classifying so each unique number appears once in the category lists and dictionary.
3. Edge cases to catch:
   - 0 is Even (0 % 2 == 0) and Zero — check number == 0 FIRST in classify_number() before positive/negative checks!
   - Primes must be >= 2; negative numbers, 0, and 1 are NEVER prime. Check divisors d from 2 up to int(n ** 0.5) + 1.
4. Tuple return: Writing 'return max(vals), min(vals), sum(vals) / len(vals)' packs a 3-element tuple automatically.`
      },
      {
        label: "Question 2: Text and Word Analysis System",
        meta: "Exercise Q2 (PDF pp. 24–25)",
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
        explanation: `Step-by-step walkthrough:
1. Lowercasing BEFORE .split() guarantees "Python" and "python" merge into a single key.
2. Frequency counting pattern: freq[w] = freq.get(w, 0) + 1 inside a loop — never do freq[w] += 1 without initializing 0 first or you get KeyError.
3. Finding the most frequent word: max(freq, key=freq.get) returns the key with the highest count.
4. Sorting unique long words: sorted({w for w in words if len(w) > 5}) avoids duplicates in the >5-char comprehension output while keeping deterministic alphabetical display.`
      },
      {
        label: "Question 3: Complete Academic Management System (Menu-Driven)",
        meta: "Exercise Q3 (PDF pp. 25–30)",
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
        explanation: `Architecture & design guide:
- Data model:
  - students: dict[student_id -> {id, name, age, dept, semester, email, courses: list, records: dict[course_id -> {percentage, grade, gp, attendance}]}]
  - courses: dict[course_id -> (course_id, name, credits, instructor)]  (Tuple stores fixed immutable course metadata!)
- Weighted score rule: total = 0.10*assign + 0.10*quiz + 0.30*mid + 0.50*final.
- Attendance override rule: EVEN IF total >= 85%, if attendance < 75%, force grade = "F - Attendance Shortage" and grade_point = 0.0! Check attendance BEFORE GPA computation so failed attendance drags GPA down accurately.
- Dense ranking for Top Students: Sort students descending by GPA; increment rank only when GPA < previous GPA so tied students share the same rank.`
      }
    ]
  },

  "lab-2": {
    title: "Lab Manual 02: NumPy, Pandas Data Analysis & Matplotlib Visualization",
    source: "AL-2002 Lab Manual 02 (Merged PDF pp. 31–67)",
    pdfPage: 64,
    questions: [
      {
        label: "Question 1: University Student Performance Analysis (Parts A–H + Report)",
        meta: "Exercise Q1 (PDF pp. 64–66)",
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
        explanation: `Step-by-step walkthrough:
1. Always inspect shape and .isnull().sum() BEFORE and AFTER cleaning so you can prove duplicates/nulls were handled cleanly.
2. Vectorized Pandas arithmetic is 100x cleaner than loops:
   df["Average_Quiz"] = (df["quiz1_marks"] + df["quiz2_marks"] + df["quiz3_marks"]) / 3.0
   df["Lecture_Attendance_Rate"] = (df["lectures_attended"] / df["total_lectures"]) * 100.0
3. For Range, Pandas does not have a single .range() method — compute s.max() - s.min(), and use s.mode().iloc[0] for mode.
4. Always wrap every Matplotlib chart with plt.figure(), plt.title(...), plt.xlabel(...), plt.ylabel(...), plt.grid(True), and plt.show() so charts never overwrite each other.`
      },
      {
        label: "Question 2: Iris Flower Dataset Statistical Analysis & Visualization",
        meta: "Exercise Q2 (PDF p. 67)",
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
        explanation: `Step-by-step walkthrough:
1. Beware of column-name variations: Kaggle's Iris.csv uses SepalLengthCm / PetalWidthCm / Species, whereas clean tables use SepalLength / PetalWidth / Species. Standardize column names right after loading!
2. Use df.groupby("Species")[num_cols].mean() to answer questions 6, 8, and 10 in one vectorized call; use .idxmax() on each column to automatically print the winning species (Iris-virginica / virginica).
3. Scatter plot coloring by species via groupby("Species") loop + plt.legend() makes clusters instantly readable.`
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
        statement: `Given directed graph:
graph = {'A': ['B','D'], 'B': ['C','E'], 'C': ['F'], 'D': ['E'], 'E': ['F','G'], 'F': ['G'], 'G': []}
Write a Python program that:
- Takes starting and goal locations from the user (defaults A -> G if non-interactive).
- Finds a path using Breadth-First Search (BFS with deque).
- Finds a path using Depth-First Search (DFS with stack or recursion).
- Displays both paths AND counts/displays the number of nodes expanded by each algorithm.
- Compares the two results and determines which algorithm finds the shorter path.`,
        explanation: `Key exam concepts:
- BFS uses a FIFO Queue (collections.deque, popleft()). Because it expands nodes level by level (all depth-1 before depth-2), BFS ALWAYS guarantees the shortest path in terms of edge count (for unweighted graphs): A -> B -> E -> G (3 edges).
- DFS uses a LIFO Stack (or recursion), plunging deep along one branch first: A -> B -> C -> F -> G (4 edges, NOT guaranteed shortest!).
- Track visited at push/enqueue time in BFS so the same node isn't pushed twice from multiple parents.`
      },
      {
        label: "Question 2: Cheapest Delivery Using Uniform Cost Search (UCS)",
        meta: "Exercise Q2 (PDF p. 82)",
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
        explanation: `Critical implementation traps:
1. Always implement def __lt__(self, other): return self.cost < other.cost on your Node class! Without __lt__, heapq crashes with TypeError: '<' not supported between instances of 'Node' and 'Node' whenever two paths have the same cost!
2. In UCS, DO NOT return immediately when you first see the goal as a neighbor — only return when the goal is POPPED from the priority queue! For example, Lahore -> Multan (3) -> Karachi (3+6=9) beats Lahore -> Islamabad (5) -> Karachi (5+10=15).`
      },
      {
        label: "Question 3: Puzzle Solver Using Iterative Deepening Search (IDS)",
        meta: "Exercise Q3 (PDF p. 83)",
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
        explanation: `Why IDS combines the best of BFS and DFS:
- Plain DFS has O(bm) memory but can wander down infinite branches and return non-optimal paths.
- BFS guarantees shortest path depth O(b^d) but stores the entire frontier in memory.
- IDS runs DLS(limit=0), DLS(limit=1), DLS(limit=2), ... until found. It finds the shallowest goal at depth 3 (A -> C -> G -> I) using only O(b*d) memory!
- Beware in DLS: count visited per depth pass (not globally across depth limits), and avoid pruning a shallower path to the same node reached earlier at a deeper branch if graph has cycles.`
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
        statement: `Graph edges: A-B, A-C, B-D, B-E, C-E, D-G, E-G (undirected).
Heuristics: heuristic = {'A': 6, 'B': 4, 'C': 5, 'D': 2, 'E': 1, 'G': 0}.
Requirements:
1. Represent graph using an adjacency list.
2. Implement GBFS using a priority queue (heapq) ordering solely by f(n) = h(n), ignoring g(n).
3. Display order of expanded nodes and their h(n) values.
4. Display final path from A to G and total number of expanded nodes.`,
        explanation: `Walkthrough of A -> G under GBFS:
- Start at A (h=6). Neighbors: B (h=4), C (h=5).
- Pop B (h=4). Neighbors: D (h=2), E (h=1).
- Pop E (h=1). Neighbor: G (h=0).
- Pop G (h=0) -> Goal reached!
- Expansion order: [('A', 6), ('B', 4), ('E', 1), ('G', 0)], Final path: A -> B -> E -> G (4 nodes expanded).
- Note: Include the D-G edge in the graph dict so the diagram from PDF p. 89 is complete.`
      },
      {
        label: "Question 2 + Extra Challenge: A* Grid Path Planner vs GBFS",
        meta: "Exercise Q2 (PDF pp. 89–90)",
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
        explanation: `Why A* vs GBFS behaves differently:
- Manhattan distance |r1 - r2| + |c1 - c2| is ADMISSIBLE (never overestimates the true 4-directional grid distance) and CONSISTENT, guaranteeing A* finds the optimal shortest path (cost = 8 steps).
- GBFS ignores actual cost g(n) and greedily chases h(n). On open/semi-open grids GBFS can expand fewer nodes (9 vs 14 here), yet on U-shaped dead-end traps GBFS rushes into walls while A* balances path cost + heuristic cleanly.`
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
        explanation: `How Minimax works on this exact board:
- X already has (0,0) and (1,1). Playing (2,0) creates two threats or blocks cleanly? Wait: trace every empty cell (1,2), (2,0), (2,1):
  - At (2,0), X wins on the anti-diagonal ONLY if (0,2) was X, wait: (0,2)=X, (1,1)=X, (2,0)=X -> IMMEDIATE WIN (+1)!!
- Implementing depth preference (or direct terminal check in is_terminal) verifies (2,0) gives immediate utility +1.`
      },
      {
        label: "Question 2: Alpha-Beta Pruning on Strategy Game Tree",
        meta: "Exercise Q2 (PDF pp. 100–101)",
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
        explanation: `Exact trace left-to-right:
1. Visit Root(MAX) -> Visit A(MIN) -> C(MAX) returns max(3,5) = 5 -> A updates beta = 5.
2. D(MAX): sees 6! Since 6 >= beta(5), alpha=6 >= beta=5 -> PRUNE leaf 9!! D returns 6; A keeps min(5,6) = 5.
3. E(MAX): evaluates 1, 2 -> returns 2 -> A updates beta = 2!
4. Root gets alpha = 2, Best Move = A.
5. Visit B(MIN, alpha=2, beta=+inf): F(MAX) -> 7, 4 -> returns 7 (B beta=7); G(MAX) -> sees 8 >= beta(7), PRUNE leaf 3!! G returns 8; H(MAX) -> 5, 6 -> returns 6 -> B returns min(7, 8, 6) = 6!
6. Root updates alpha = 6, Best First Move = B!
Result: Optimal Utility = 6, Best First Move = B, Total Nodes Visited = 19, Total Nodes Pruned = 2.`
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
        explanation: `Comparing the 3 variants:
- Simple Hill Climbing depends on neighbor order (e.g. Right, Down, Left, Up): moves immediately to the first improving cell without inspecting others -> fewer comparisons per step, can take a suboptimal ridge.
- Steepest-Ascent always checks all 4 valid neighbors and picks max(), taking the steepest climb.
- Stochastic picks randomly among all strictly improving neighbors, which can break deterministic ties differently across runs.`
      },
      {
        label: "Question 2: Emergency Rescue Robot via Random-Restart Hill Climbing",
        meta: "Exercise Q2 (PDF pp. 108–110)",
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
        explanation: `Important nuance on the matrix numbers:
- In this damaged-building grid, cell values decrease toward G (8 -> 7 -> 6 -> ... -> 0 at G), representing distance/remaining elevation! So Hill Climbing here moves DOWNHILL (minimizing value + Manhattan distance toward G) rather than ascending back up to 8.
- Notice column 3 has X obstacles separating the left half from the right half, EXCEPT row 2/3 corridor through (2,1)->(3,2)->(3,3)->(4,3)->(5,3)->(5,4)->(5,5). Random restarts from valid free cells escape dead-ends and reach G cleanly.`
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
        statement: `5 cities (A, B, C, D, E) with symmetric distance matrix:
  A: [0,4,7,3,6], B: [4,0,5,8,2], C: [7,5,0,6,4], D: [3,8,6,0,5], E: [6,2,4,5,0]
Sample Parameters: Locations=5, Pop=10, Generations=20, Mutation Rate=0.1.
Requirements:
- Generate random permutation routes starting/ending at A (visit each city once).
- Fitness favors shorter distance (fitness = 1 / total_distance).
- Apply selection, Order Crossover (OX) so cities never duplicate, swap mutation, and elitism.
- Print best route and minimum distance (true global optimum is 19 via A-B-E-C-D-A or A-D-C-E-B-A).`,
        explanation: `Why Order Crossover (OX) is required for TSP:
- Standard 1-point crossover breaks permutations by duplicating cities (e.g. A-B-C-B-E)!
- Order Crossover copies a contiguous slice [l:r] from Parent 1, then fills the remaining slots in the order cities appear in Parent 2, guaranteeing every route visits each city exactly once.
- Elitism (carrying the best 1–2 chromosomes directly into the next generation) ensures you never lose a best-found route due to random mutation.`
      },
      {
        label: "Question 2: University Course Timetabling (Conflict Minimization)",
        meta: "Exercise Q2 (PDF pp. 121–122)",
        statement: `4 courses [A, B, C, D], 4 slots (1=9:00 AM, 2=10:00 AM, 3=11:00 AM, 4=12:00 PM).
Shared-student conflicts: A<->(B,C), B<->(A,D), C<->(A,D), D<->(B,C).
Sample Parameters: Pop=8, Generations=30.
Requirements:
- Chromosome = list of 4 slot IDs [sA, sB, sC, sD] in {1..4}.
- Fitness = 1 / (1 + conflicts) -> Fitness 1.0 when conflicts == 0!
- Stop early when a 0-conflict timetable is found and display course-to-time mapping, conflicts, and fitness.`,
        explanation: `How GA solves timetabling cleanly:
- Each conflict edge (u, v) checks slot[u] == slot[v]. (Wait: assigning A & D to different or same slots? Notice A conflicts with B & C, NOT D! So e.g. A=9AM, B=10AM, C=11AM, D=12PM gives 0 conflicts and fitness 1/(1+0) = 1.0.)
- Single-point or uniform crossover + random slot mutation quickly eliminates collisions within a few generations.`
      },
      {
        label: "Question 3: 0/1 Knapsack Backpack Optimization (Max Weight 15 kg)",
        meta: "Exercise Q3 (PDF pp. 122–124)",
        statement: `Products (weight, value): P1(5,30), P2(4,25), P3(7,40), P4(3,15), P5(2,20), P6(6,35). Capacity = 15 kg.
Sample Parameters: Pop=10, Generations=20, Mutation Rate=0.1.
Requirements:
- Binary chromosome of length 6 (1 = selected, 0 = skipped).
- Penalize solutions exceeding 15 kg (fitness = 0 when weight > 15).
- Display best chromosome, selected products, total weight (<= 15 kg), and total value.`,
        explanation: `Penalty & optimality notes:
- If total_weight > 15, assign fitness = 0 (hard penalty) so infeasible overweight bundles never win Roulette/Tournament selection.
- Note on global optimum: While manual sample lists P1,P2,P4,P5 (weight 14, value 90), P3+P5+P6 gives 7+2+6 = 15 kg and 40+20+35 = 95! Elitism + bit-flip mutation finds 90–95 consistently.`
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
        statement: `Second edition of Lab 07 adding explicit parent selection algorithms (Part 1.4):
1. Tournament Selection: Pick k random individuals from population (e.g. k=2 or k=3); the highest-fitness contender wins.
2. Linear Rank Selection: Sort population by fitness (worst = rank 1, best = rank N) and assign selection probability proportional to rank / Sum(ranks) — prevents one dominant individual from taking over too fast.
3. Roulette Wheel Selection: Probability = fitness_i / Sum(fitness).

Exercises Q1 (TSP), Q2 (Timetable), Q3 (0/1 Knapsack):
- Same problem data as v1, plus Q3 explicitly requires allowing the user to select Roulette Wheel, Tournament, or Rank Selection!`,
        explanation: `Why Selection Method changes GA behavior:
- Roulette Wheel struggles when fitness values are tiny/close (e.g. 99 vs 100 look almost identical) OR when one super-chromosome dominates (95% wheel slice -> premature convergence).
- Rank Selection solves scaling bias because rank probabilities depend ONLY on order, keeping genetic diversity healthy.
- Tournament Selection is fast O(k), works even with negative/unscaled fitness, and adjusts selection pressure directly via tournament size k.`
      }
    ]
  },

  "lab-8": {
    title: "Lab Manual 08: Data Cleaning, Missing Values, Outliers, Scaling & Encoding",
    source: "AL-2002 Lab Manual 08 (Merged PDF pp. 143–157)",
    pdfPage: 156,
    questions: [
      {
        label: "Question 1: Titanic Data Inspection and Cleaning (Tasks 1–11)",
        meta: "Exercise Q1 (PDF p. 156)",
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
        explanation: `Why blind dropna() destroys Titanic data:
- Cabin is ~77% missing! Calling df.dropna() drops almost 700 of 891 passengers because of ONE sparse column!
- Dropping Cabin first, then imputing numerical columns with median (robust to skewed outliers) and categoricals with mode preserves ~100% of rows cleanly.
- Remember errors='coerce' turns unparseable strings like "abc" or "invalid_date" into NaN/NaT instead of crashing with ValueError.`
      },
      {
        label: "Question 2: Outliers (IQR), Scaling & Skewness (Tasks 1–10)",
        meta: "Exercise Q2 (PDF pp. 156–157)",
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
        explanation: `Key exam concepts:
- High Titanic fares (e.g. $512 first-class suites) are REAL VIP tickets, not sensor errors — deleting them removes signal! Capping (Winsorization via .clip()) tames extreme leverage without losing rows.
- ALWAYS split into X_train, X_test BEFORE fitting MinMaxScaler or StandardScaler (Task 10): fitting on the whole dataset leaks test min/max/mean/std into training!`
      },
      {
        label: "Question 3: Categorical Encoding & Leakage-Free Train/Test Pipeline (Tasks 1–11)",
        meta: "Exercise Q3 (PDF p. 157)",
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
        explanation: `Preventing the #1 ML exam trap (Data Leakage):
- Wrong: impute -> encode -> scale -> split. Here test statistics influenced medians, modes, min/max, and mean/std!
- Right: split FIRST -> learn medians, modes, column order, OrdinalEncoder/OneHotEncoder categories, and scalers ONLY on X_train -> call .transform() (and reindex columns if needed) on X_test!`
      }
    ]
  },

  "lab-8-1": {
    title: "Lab 8.1 Deep-Dive: Scaling, Encoding & Leakage-Free ColumnTransformer",
    source: "AL-2002 Lab Manual 08 Sections 4–5 (Merged PDF pp. 149–157)",
    pdfPage: 150,
    questions: [
      {
        label: "Deep-Dive Exercises: Manual & Sklearn Scaling Comparison + Full ColumnTransformer Pipeline",
        meta: "Lab 8 Sections 4–5 Applied Drills (PDF pp. 149–157)",
        statement: `Task 1: Compare MinMaxScaler (x - min)/(max - min) vs StandardScaler (x - mean)/std on Titanic Age & Fare, verifying the exact formulas manually and checking test-set values after fitting only on train.
Task 2: Build a production scikit-learn ColumnTransformer + Pipeline combining:
- Numerical pipeline: SimpleImputer(strategy='median') + StandardScaler()
- Nominal pipeline: SimpleImputer(strategy='most_frequent') + OneHotEncoder(handle_unknown='ignore')
- Ordinal pipeline: OrdinalEncoder(categories=[[3, 2, 1]]) for Pclass -> 0, 1, 2
Then fit only on X_train and transform X_test cleanly.`,
        explanation: `Why ColumnTransformer + Pipeline is the gold standard:
- A scikit-learn Pipeline automatically guarantees that .fit(X_train, y_train) fits every imputer, encoder, and scaler exclusively on X_train, while .predict(X_test) / .transform(X_test) applies those exact learned training parameters to X_test — zero leakage, zero column mismatch, even if an unseen category shows up at test time (handle_unknown='ignore').`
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
        meta: "Mid Exam Q1 — Marks: 4 + 7 + 6 + 4 + 4 (PDF pp. 164–166)",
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
        explanation: `Why this exam question is subtle:
1. You CANNOT visit blocked node 3! Path 1->2->3->4->5 or 1->3->5 is blocked even though 1->3->5 only had edge latency 2+5=7 (and 3->5 also fails bandwidth 8 < 10!).
2. Valid path is 1 -> 2 -> 4 -> 5:
   - Total latency = 4 + 3 + 1 = 8 (<= 12)
   - Bottleneck bandwidth = min(10, 15, 30) = 10 (>= 10)
   - Total energy = 3 + 2 + 2 = 7
3. Heap key tuple: (f_energy = g_energy + h[node], g_energy, g_latency, -bottleneck_bw, node, path) ensures energy is primary, latency breaks ties, and cycles/worse states are pruned safely via best_state dominance.`
      },
      {
        label: "Mid Exam Q2: Counting Pruned Leaf Nodes in Level-Order Alpha-Beta",
        meta: "Mid Exam Q2 (PDF pp. 166–168)",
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
        explanation: `Key trick to score full marks:
- Precompute leaf_count[idx] once in O(N) bottom-up (if val[idx] != -1: leaf_count = 1; else leaf_count[left] + leaf_count[right]).
- Then during alpha-beta recursion, whenever alpha >= beta after evaluating the left child, you do NOT recurse into the right child — you simply do pruned += leaf_count[right_child] in O(1) time!
- Sample 1 check: Left MIN sees 7, 5 -> returns 5 (Root alpha=5). Right MIN sees 3 -> beta=3 <= alpha(5) -> prunes leaf 8 (+1)! Output: 5 1.`
      },
      {
        label: "AI Quiz 1: Smart Campus Navigation (A* Search + Minimax on 6x6 Cost Matrix)",
        meta: "AI Quiz 1 (PDF pp. 169–170)",
        statement: `Locations: 0=MainGate, 1=BlockA, 2=Cafeteria, 3=Lab, 4=BlockB, 5=Library.
2D Cost Array (999 = no edge):
0->1(4), 0->2(2), 0->3(7); 1->4(3), 1->5(9); 2->1(1), 2->3(5); 3->4(2), 3->5(6); 4->5(3).
Heuristics h = [8, 7, 6, 5, 3, 0].
Tasks:
1. A* Search from 0 to 5: print selected route, total travel cost, and explored node list.
2. Minimax on the 2D cost matrix alternating MAX/MIN decisions down to depth == 0 or Library (node 5), returning backed-up evaluation.`,
        explanation: `Walkthrough:
- Part 1 (A*): Notice direct 0->1 costs 4, whereas 0->2->1 costs 2+1 = 3! So A* discovers 0 -> 2 -> 1 -> 4 -> 5 with total cost 2 + 1 + 3 + 3 = 9 (MainGate -> Cafeteria -> BlockA -> BlockB -> Library).
- Part 2 (Minimax): Remember to maintain a 'visited' path guard or DAG check so recursive exploration over the cost matrix terminates cleanly on depth == 0 or node == 5.`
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
        meta: "Quiz 1 (PDF pp. 64–67)",
        statement: `Complete end-to-end Pandas, NumPy & Matplotlib assessment covering:
- Task 1 (Student Performance Parts A–H): Load student_performance.csv, inspect shapes/types/uniques/nulls, clean duplicates/missing/range bounds, compute 6 summary stats across 6 score columns, engineer 5 derived rates/performance columns, answer Top/Bottom/Attendance<75%/High-GPA-Low-Final queries, group by gender, render 4 fully labeled charts, and print the automated summary report.
- Task 2 (Iris Dataset): Load Iris.csv, inspect metadata & missing/duplicates, compute stats for all 4 features, compute per-species counts/percentages & group means, find winning species automatically, and generate 3 labeled charts.`,
        explanation: `Exam strategy for Quiz 1:
- Write modular, clean helper blocks: (1) load & clean, (2) summary stats function using mean/median/mode/min/max/range, (3) feature engineering, (4) groupby + boolean masks, (5) labeled Matplotlib charts (title, xlabel, ylabel, grid/legend), (6) printed summary report.
- Even if a dataset CSV isn't next to your script during test grading, building an in-script fallback or using the Studio's Synthetic Helper lets you verify every single line executes cleanly!`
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
        meta: "Quiz 2 Q1–Q6 (PDF pp. 161–163)",
        statement: `Dataset: Loan Prediction Problem Dataset (loan_data.csv).
Q1. Data Loading & Exploration: Import libraries; load dataset; display head(10), tail(5), shape, columns, dtypes, nulls, describe(), and numerical vs categorical column lists.
Q2. Data Preprocessing: drop_duplicates(); impute LoanAmount (median), ApplicantIncome (mean), other numericals; impute Gender/Married/Dependents/Self_Employed/Loan_Amount_Term/Credit_History/Property_Area with mode; encode Loan_Status (Y=1, N=0); One-Hot encode categoricals; replace '3+' -> 3 in Dependents -> int; scale numericals with StandardScaler; detect IQR outliers; separate X and y.
Q3. Train-Test Split: 80/20 split with random_state=42 AND ZERO DATA LEAKAGE!
Q4. PyTorch Perceptron: nn.Module class with nn.Linear() + Sigmoid activation, float32 tensors, BCELoss(), train 100 epochs, predict & report accuracy.
Q5. K-Fold Cross Validation: 5-Fold CV (train 4 folds, validate 1, fresh model per fold!), report average accuracy.
Q6. Explainable AI: SHAP summary plot + most influential features, AND LIME Tabular Explainer showing top 5 influential features for one customer.`,
        explanation: `Critical exam watch-outs in Quiz 2:
1. SPLIT BEFORE IMPUTE/SCALE (Q3)! Even though Q2 lists imputation/scaling steps, you MUST call train_test_split(X, y, test_size=0.2, random_state=42, stratify=y) BEFORE computing train median/mean/mode/IQR/StandardScaler — never leak test statistics into train!
2. Notice Dependents has "3+" string values -> replace("3+", "3").astype(int) BEFORE numeric scaling.
3. In PyTorch Q4: remember BCELoss() expects probabilities AFTER Sigmoid (not raw logits — BCEWithLogitsLoss is for raw logits!), and targets y must be float32 reshaped to (-1, 1)!
4. In Q5 (5-Fold CV): ALWAYS instantiate a brand-new Perceptron inside each fold loop AND fit StandardScaler inside each fold.`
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
        meta: "Quiz 3 Q1–Q6 (PDF pp. 158–160)",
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
        explanation: `Key exam rules in Quiz 3:
1. NEVER apply data augmentation (rotation, zoom, flips) to validation or test generators! Only rescale=1./255 on val and test!
2. Output layer is Dense(1, activation='sigmoid') because this is binary classification (NORMAL=0, PNEUMONIA=1) paired with loss='binary_crossentropy'. Threshold predictions at > 0.5 to get 0/1 labels.
3. For single-image prediction (Q6), remember model.predict expects a 4D batch tensor (1, 150, 150, 3), so add np.expand_dims(img_norm, axis=0)!`
      }
    ]
  },

  "lab-10": {
    title: "Lab Manual 10: Single & Multi-Layer Perceptrons (TensorFlow / Keras)",
    source: "AI-Lab 10 Manual (Course Manual)",
    pdfPage: null,
    questions: [
      {
        label: "Q1: Diabetes Prediction (Single-Layer Perceptron) | Q2: Breast Cancer (2-Layer NN) | Q3: Stroke Prediction (3-Layer NN)",
        meta: "Lab 10 Exercises Q1–Q3",
        statement: `Q1 (Diabetes - diabetes.csv, target Outcome): Inspect head/info, impute missing/zero health readings, split 80/20, StandardScaler (fit on train only), build Single-Layer Perceptron Dense(1, sigmoid), compile Adam + binary_crossentropy, train 50 epochs (batch 16), print metrics + confusion matrix.
Q2 (Breast Cancer - data.csv, target diagnosis M=1/B=0): Drop id & Unnamed: 32, split 80/20, scale, build 2-layer NN (Input(30) -> Dense(16, relu) -> Dense(1, sigmoid)), train 50 epochs, evaluate full metrics.
Q3 (Stroke - healthcare-dataset-stroke-data.csv, target stroke): Drop id, fill missing bmi with median, one-hot encode categoricals (pd.get_dummies), split 80/20 with stratify=y, scale, build 3-layer NN (32 ReLU -> 16 ReLU -> 1 Sigmoid), train 50 epochs, and explain the accuracy paradox on imbalanced classes.`,
        explanation: `Why Lab 10 matters on finals:
- Single-layer perceptron (0 hidden layers, 1 sigmoid neuron) is mathematically equivalent to logistic regression — it learns only a linear hyperplane. Adding ReLU hidden layers lets the network bend decision boundaries.
- Accuracy paradox (Q3): Because ~95% of stroke records are 0 ("no stroke"), a dumb model predicting all 0s gets 95% accuracy with 0.00 recall! Always inspect Precision, Recall, F1-score, and Confusion Matrix.`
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
        meta: "Lab 11A Exercises Q1–Q3",
        statement: `Q1 (Titanic): Clean train.csv, split 80/20, scale, train 2-hidden-layer ANN with validation_split=0.2 for 50 epochs, and plot BOTH Loss and Accuracy curves to diagnose underfitting vs overfitting.
Q2 (Breast Cancer 5-Fold CV): Run KFold(n_splits=5, shuffle=True, random_state=42), building and compiling a FRESH model inside each fold + fitting scaler inside each fold; report all 5 accuracies and their mean.
Q3 (Heart Failure): Compare 3 models on DEATH_EVENT: (1) Baseline 2-layer ANN, (2) + EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True), (3) + Dropout(0.3 & 0.5) + EarlyStopping; print stopped epoch and compare plots.`,
        explanation: `Two biggest Lab 11A exam traps:
1. Reading learning curves: When train_loss drops near 0 while val_loss climbs upward (widening gap), your model is OVERFITTING. Fix it with Dropout, EarlyStopping, L2 regularization, or simpler architecture.
2. K-Fold trap: NEVER build model = Sequential(...) OUTSIDE the fold loop! If you reuse the same model across folds, weights trained on Fold 1 bleed into Fold 2 validation — always call build_model() AND fit StandardScaler fresh inside every fold!`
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
        meta: "Lab 11B Exercises Q1–Q3",
        statement: `Q1 (Flood train.csv): Train RandomForestRegressor, explain 1 test record with LimeTabularExplainer(mode='regression', num_features=5) + shap.TreeExplainer summary & waterfall plots.
Q2 (IBM HR Attrition): Encode categoricals, train RandomForestClassifier(n_estimators=100), run TreeExplainer to produce global summary_plot and local waterfall plot.
Q3 (Credit Card Fraud creditcard.csv): Stratified 80/20 split, handle extreme imbalance via class_weight='balanced', explain a fraud transaction with both LIME and SHAP, and contrast local surrogate approximation vs Shapley game-theoretic attributions.`,
        explanation: `LIME vs SHAP cheat notes:
- LIME perturbs one sample into thousands of synthetic neighbors, queries the black-box model, and fits a simple weighted linear surrogate around that single point (local, fast, model-agnostic, stochastic across runs).
- SHAP uses cooperative game theory (Shapley values) so feature contributions add up exactly to f(x) - E[f(X)], providing BOTH global importance (summary_plot) and exact local explanations (waterfall), with TreeExplainer running in exact polynomial time on trees.`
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
        meta: "Lab 12 Exercises Q1–Q3",
        statement: `Q1 (Mushrooms): Train LogisticRegression, DecisionTree, RandomForest + VotingClassifier(voting='hard') + VotingClassifier(voting='soft'); print all 5 accuracies and bar chart.
Q2 (Bank Marketing): Split train 70/30 into base vs holdout; fit RF, DT, SVC(probability=True) on base; stack .predict_proba()[:, 1] columns via np.hstack/np.column_stack on holdout to train a LogisticRegression meta-model; evaluate on test.
Q3 (Telco Churn): Clean TotalCharges via pd.to_numeric(errors='coerce'), encode & scale, build StackingClassifier([('lr', ...), ('rf', ...), ('svc', SVC(probability=True))], final_estimator=DecisionTreeClassifier(), cv=5) and evaluate accuracy, precision, recall, F1.`,
        explanation: `Ensemble comparison:
- Hard Voting takes majority class vote; Soft Voting averages predicted probabilities (usually stronger — remember SVC REQUIRES probability=True for soft voting or predict_proba!).
- Blending trains base models on 70% of train and uses ONE holdout split (30%) to generate meta-features (simpler, uses less training data).
- Stacking uses K-Fold out-of-fold (OOF) predictions so EVERY training row gets an unbiased out-of-fold meta-feature without leakage.`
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
        meta: "Lab 13 Exercises Q1–Q3",
        statement: `Q1 (PlantVillage): ImageFolder + Resize((128,128)) + ToTensor(), 80/20 random_split, 2-Conv PyTorch CNN (3->32->64 with MaxPool2d(2,2)), Flatten(64*32*32 -> 128 -> num_classes), Adam + CrossEntropyLoss, test accuracy & sample predictions.
Q2 (Brain Tumor MRI): 3 Conv + MaxPool2d layers, Flatten(C*16*16), 2 Hidden FC layers, >=10 epochs, compute Accuracy/Precision/Recall/F1 + loss/accuracy curves.
Q3 (Garbage 150x150): 70/15/15 train/val/test split, compare 2 distinct CNN architectures with classification_report, learning curves, and misclassified image inspection.`,
        explanation: `Two critical PyTorch CNN rules:
1. Flatten dimension formula: Each MaxPool2d(2, 2) halves H and W! For 128x128 after 2 pools -> 32x32, so Linear input = out_channels * 32 * 32. After 3 pools -> 16x16!
2. Do NOT put Softmax at the end of forward() when using nn.CrossEntropyLoss()! PyTorch's CrossEntropyLoss already applies LogSoftmax internally; adding Softmax weakens gradients and breaks probabilities. Also never forget the 5-line training loop: optimizer.zero_grad() -> out=model(x) -> loss=crit(out,y) -> loss.backward() -> optimizer.step().`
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
        meta: "Lab 14 Exercises Q1–Q3",
        statement: `Q1 (CC GENERAL.csv): Select BALANCE, PURCHASES, CASH_ADVANCE, CREDIT_LIMIT, PAYMENTS; fillna(median); StandardScaler; KMeans(n_clusters=3); Elbow method k=1..10 plotting inertia_; scatter plot + groupby('Cluster').mean().
Q2 (Country-data.csv): Select gdpp, child_mort, income, inflation, life_expec; StandardScaler; write K-Means (K=3, max_iters=100) FROM SCRATCH (random centroid init, Euclidean distance, nearest-centroid assignment, mean centroid update, np.allclose convergence check); print centroids, cluster counts, and GDP vs Life Expectancy scatter.
Q3 (E-Commerce RFM): Drop null CustomerID, drop cancelled ('C' invoices) & Quantity<=0 / UnitPrice<=0, compute Monetary/Frequency/Recency per CustomerID, scale, compare AgglomerativeClustering (single, complete, average), and plot SciPy dendrogram on 500 sampled customers.`,
        explanation: `Why K-Means requires StandardScaler:
- K-Means uses Euclidean distance! Unscaled Income ($50,000) would completely dominate Child Mortality (0–150), ignoring health features.
- In Q2 from scratch: handle empty-cluster safety (if (labels == j).any() keep old centroid when empty) and check np.allclose(new_centroids, centroids) to stop early upon convergence.`
      }
    ]
  }
};
