/* Labs 1-8, Part 8.1 Indexing & Slicing + Lab 8.1, Lab 7 (v1 & v2), Mid Exam & Fall 2026 Quizzes.
   Loaded AFTER data_labs.js so the merge below prepends these modules in sidebar order. */
window.EARLY_LAB_MODULES = [
  {
    id: "lab-1",
    badge: "Lab 1 & Part 8.1 • AL-2002",
    title: "Python Basics, Part 8.1 Indexing & Slicing, Collections & Functions",
    subtitle: "Data types, typecasting, operators, if-else, loops, functions, lists & Part 8.1 indexing/slicing, tuples, dictionaries and sets — the exact Lab 1 manual.",
    sourceFile: "Lab Manual 01 (PDF)",
    concepts: [
      {
        heading: "1. Data Types & Typecasting (Manual Part 3)",
        bullets: [
          "Python's built-in types: **numeric** (`int`, `float`, `complex`), **sequence** (`str`, `list`, `tuple`, `range`), **mapping** (`dict`), **set** (`set`, `frozenset`), plus `bool` and `None`.",
          "Typecasting converts between types: `int()`, `float()`, `str()`. Casting a float to `int` **truncates** (loses the fractional part); casting `'132'` to `int` parses it — while `int('13.2')` raises `ValueError`.",
          "Check types with `type(x)` and validate input before casting."
        ],
        code: `n = 100.05
print(int(n))        # 100  (truncation, not rounding!)
print(str(n))        # '100.05'
s = '132'
print(int(s) + 8)    # 140  (parsed, then added)`
      },
      {
        heading: "2. Operators: Math, Comparison & Boolean (Manual Part 4)",
        table: {
          headers: ["Operator", "Meaning", "Example"],
          rows: [
            ["**", "Exponent (highest precedence)", "2 ** 3 = 8"],
            ["%", "Modulus / remainder", "22 % 8 = 6"],
            ["//", "Integer division", "22 // 8 = 2"],
            ["/", "True division (always float)", "22 / 8 = 2.75"],
            ["==", "!=", "<, >, <=, >=", "Comparison (return True/False)", "5 > 3 -> True"],
            ["and / or / not", "Boolean logic", "True and False -> False"]
          ]
        },
        bullets: [
          "Precedence: `**` > `* / // %` > `+ -` > comparisons > `and` > `or`. Use parentheses when mixing operators.",
          "`and` / `or` evaluate **truthiness**: `0`, `''`, `[]`, `None` are falsy; everything else is truthy."
        ]
      },
      {
        heading: "3. Conditionals, Loops & Functions (Manual Sections 5–7)",
        bullets: [
          "`if / elif / else` for multi-branch decisions; `while` for condition loops; `for` + `range()` for counted loops. `break` exits, `continue` skips to next iteration.",
          "Functions bundle reusable logic: `def name(params): ... return value`. Functions without `return` return `None`.",
          "Key built-ins: `len()`, `max()`, `min()`, `sum()`, `sorted()`, `range()`, `enumerate()`, `zip()`."
        ],
        code: `def classify(n):
    if n > 0:
        return "Positive"
    elif n < 0:
        return "Negative"
    return "Zero"`
      },
      {
        heading: "4. Python Lists & Part 8.1 Indexing & Slicing Examples (Manual Sections 8–8.4)",
        table: {
          headers: ["Expression (planets = 8 items)", "Meaning", "Result"],
          rows: [
            ["`planets[0]` / `planets[1]`", "Zero-based positive index", "`'Mercury'` / `'Venus'`"],
            ["`planets[-1]` / `planets[-2]`", "Negative index from the end", "`'Neptune'` / `'Uranus'`"],
            ["`planets[0:3]` / `planets[:3]`", "First 3 items (start=0 optional)", "`['Mercury', 'Venus', 'Earth']`"],
            ["`planets[3:]`", "From index 3 to the end", "`['Mars', ..., 'Neptune']`"],
            ["`planets[1:-1]`", "All except first and last", "`['Venus', ..., 'Uranus']`"],
            ["`planets[-3:]`", "The last 3 planets", "`['Saturn', 'Uranus', 'Neptune']`"]
          ]
        },
        bullets: [
          "**Part 8.2 Modification**: lists are mutable — `planets[3] = 'Malacandra'`, or slice assignment `planets[:3] = ['Mur', 'Vee', 'Ur']`.",
          "**Part 8.3 List functions**: `len(planets)`, `sorted(planets)`, `sum()`, `max()`, `.append()`, `.pop()`, `del a[2:4]`, `.index('Earth')`, `'Earth' in planets`.",
          "**Part 8.4 List comprehensions**: `[n**2 for n in range(10)]`, `[p.upper() + '!' for p in planets if len(p) < 6]`."
        ],
        code: `planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']
print(planets[0], planets[-1])     # Mercury Neptune
print(planets[:3])                 # ['Mercury', 'Venus', 'Earth']
print(planets[1:-1])               # everything except first and last
print(planets[-3:])                # ['Saturn', 'Uranus', 'Neptune']

short_shout = [p.upper() + '!' for p in planets if len(p) < 6]
print(short_shout)                 # ['VENUS!', 'EARTH!', 'MARS!']`
      },
      {
        heading: "5. Tuples, Dictionaries & Sets (Manual Sections 9–11)",
        table: {
          headers: ["Structure", "Ordered?", "Mutable?", "Best for"],
          rows: [
            ["`list` [1, 2]", "Yes", "Yes", "Sequences you grow/shrink; indexing & slicing"],
            ["`tuple` (1, 2)", "Yes", "No", "Fixed records; returning multiple values"],
            ["`dict` {'a': 1}", "Yes (insertion)", "Yes", "Key -> value lookups (records, frequencies)"],
            ["`set` {1, 2}", "No", "Yes", "Unique values, membership tests, dedup"]
          ]
        },
        bullets: [
          "Sets automatically remove duplicates: `set(values)` is the Lab 1 pattern for unique collections.",
          "Dictionaries map keys to values (`freq[w] = freq.get(w, 0) + 1`) and Tuples return multiple values (`return (mx, mn, avg)`)."
        ]
      }
    ],
    quiz: [
      {
        q: "What does int(100.05) return in Python?",
        options: ["100.05", "101", "100", "Error"],
        answer: 2,
        explain: "Casting float to int truncates toward zero — it does not round."
      },
      {
        q: "For planets = ['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'], what does planets[1:-1] return (Part 8.1)?",
        options: [
          "['Mercury', 'Neptune']",
          "All planets except the first and last",
          "The last 3 planets",
          "['Venus', 'Earth']"
        ],
        answer: 1,
        explain: "Start=1 skips index 0 ('Mercury') and stop=-1 excludes the last item ('Neptune')."
      },
      {
        q: "For the same 8-planet list, what does planets[-3:] return (Part 8.1)?",
        options: [
          "['Mercury', 'Venus', 'Earth']",
          "['Saturn', 'Uranus', 'Neptune']",
          "['Uranus', 'Neptune']",
          "['Mars', 'Jupiter', 'Saturn']"
        ],
        answer: 1,
        explain: "-3 starts 3 elements from the end and ':' runs through the end of the list."
      },
      {
        q: "What is the value of 22 // 8?",
        options: ["2.75", "2", "3", "6"],
        answer: 1,
        explain: "// is integer division: 22 // 8 = 2 (remainder discarded)."
      },
      {
        q: "Which structure automatically removes duplicate values?",
        options: ["list", "tuple", "dict", "set"],
        answer: 3,
        explain: "A set stores only unique elements — set([1, 1, 2]) becomes {1, 2}."
      }
    ],
    drill: {
      title: "Part 8.1 Slicing + Deduplicate & Summarize",
      prompt: "Fill in the 4 blanks covering Part 8.1 list slicing, set deduplication, classification and tuple return.",
      template: `planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']
last_three = planets[___:]

values = [10, -5, 10, 7, 0, -5]
unique = ___(values)

def classify_number(n):
    if n > 0:
        return "Positive"
    elif n < 0:
        return "Negative"
    return ___

def summarize(nums):
    return (max(nums), min(nums), sum(nums) / ___)`,
      blanks: [
        { id: 0, answer: "-3", accept: ["-3"], hint: "Negative slice index for last 3 items (Part 8.1)" },
        { id: 1, answer: "set", accept: ["set"], hint: "Deduplicate with a set" },
        { id: 2, answer: '"Zero"', accept: ['"Zero"', "'Zero'"], hint: "The n == 0 case" },
        { id: 3, answer: "len(nums)", accept: ["len(nums)"], hint: "Average = sum / count" }
      ]
    },
    exercises: [
      {
        id: "lab1-q0",
        title: "Part 8.1: List Indexing, Slicing, Modification & Comprehensions",
        prompt: "Using the Lab 1 Parts 8–8.4 planets list: print first, second, last, and second-to-last planet using positive/negative indexing; slice first 3 (`[:3]`), index 3 onward (`[3:]`), all except first & last (`[1:-1]`), and last 3 (`[-3:]`); rename `'Mars'` to `'Malacandra'`, append `'Pluto'` and pop it back off; and use a list comprehension to build uppercase `'!'` names for planets shorter than 6 letters.",
        blueprint: [
          "Create the 8-element planets list",
          "Print planets[0], planets[1], planets[-1], planets[-2]",
          "Print slices planets[:3], planets[3:], planets[1:-1], planets[-3:]",
          "Modify planets[3] = 'Malacandra', append('Pluto'), pop()",
          "List comprehension [p.upper() + '!' for p in planets if len(p) < 6]"
        ],
        starter: `planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']

# Complete Sections 8.1–8.4 tasks below:
`,
        solution: `planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']

# Part 8.1 Indexing
print("First:", planets[0], "| Second:", planets[1])
print("Last:", planets[-1], "| Second-to-last:", planets[-2])

# Part 8.1 Slicing
print("First 3:", planets[:3])
print("From index 3:", planets[3:])
print("Middle (no ends):", planets[1:-1])
print("Last 3:", planets[-3:])

# Parts 8.2 & 8.3 Modification and functions
planets[3] = 'Malacandra'
print("Sorted:", sorted(planets))
planets.append('Pluto')
popped = planets.pop()
print("Appended then popped:", popped)

# Part 8.4 List comprehension
short_loud = [p.upper() + '!' for p in planets if len(p) < 6]
print("Short (<6 chars) shouted:", short_loud)`,
        checks: [
          { label: "Negative indexing (-1 / -2)", pattern: "planets\\[-1\\]|planets\\[-2\\]" },
          { label: "Slicing [:3], [3:], [1:-1], [-3:]", pattern: "\\[:3\\]|\\[1:-1\\]|\\[-3:\\]" },
          { label: "In-place modification + append/pop", pattern: "append\\(|pop\\(\\)" },
          { label: "List comprehension with filter", pattern: "\\[.*for .* in planets if" }
        ]
      },
      {
        id: "lab1-q1",
        title: "Q1: Number Analysis & Classification System",
        prompt: "Ask how many values to analyze, store in a list, remove duplicates with a set, define `is_prime`, `is_even`, `classify_number` (Positive Even / Positive Odd / Negative Even / Negative Odd / Zero using if-elif-else), build separate prime/even/odd/negative lists, build a Number -> Classification dict, compute max/min/sum/average, return `(max, min, average)` as a tuple from a function, and display all results.",
        blueprint: [
          "Read count n, read n integers into a list (works interactively or with sample defaults)",
          "unique = set(values) to remove duplicates",
          "Define is_prime(number) and is_even(number)",
          "Define classify_number(number) using if-elif-else for the 5 labels",
          "Loop over unique numbers building prime/even/odd/negative lists + classification dict",
          "Define summarize(nums) returning (max(nums), min(nums), sum(nums)/len(nums)) tuple",
          "Print all lists, dictionary, sum, and summary tuple"
        ],
        starter: `def read_line(prompt, default):
    try:
        return input(prompt)
    except EOFError:
        print(f"{prompt}{default}")
        return default

# Write Q1 Number Analysis & Classification System below:
`,
        solution: `def read_line(prompt, default):
    try:
        return input(prompt)
    except EOFError:
        print(f"{prompt}{default}")
        return default


def is_prime(number):
    if number < 2:
        return False
    for i in range(2, int(number ** 0.5) + 1):
        if number % i == 0:
            return False
    return True


def is_even(number):
    return number % 2 == 0


def classify_number(number):
    if number == 0:
        return "Zero"
    elif number > 0 and is_even(number):
        return "Positive Even"
    elif number > 0:
        return "Positive Odd"
    elif is_even(number):
        return "Negative Even"
    else:
        return "Negative Odd"


def summarize(nums):
    avg = sum(nums) / len(nums)
    return (max(nums), min(nums), avg)


defaults = ["10", "-5", "10", "7", "0", "-4"]
count = int(read_line("How many values? ", str(len(defaults))))
values = [int(read_line(f"Value {i + 1}: ", defaults[i % len(defaults)])) for i in range(count)]

unique = set(values)

primes, evens, odds, negatives = [], [], [], []
classification = {}
for n in unique:
    if is_prime(n):
        primes.append(n)
    if is_even(n):
        evens.append(n)
    else:
        odds.append(n)
    if n < 0:
        negatives.append(n)
    classification[n] = classify_number(n)

total = sum(unique)
summary = summarize(unique)

print("Unique values:", sorted(unique))
print("Primes:", sorted(primes))
print("Even:", sorted(evens))
print("Odd:", sorted(odds))
print("Negative:", sorted(negatives))
print("Classification:", classification)
print(f"Max: {summary[0]}, Min: {summary[1]}, Sum: {total}, Average: {summary[2]:.2f}")
print("Summary tuple (max, min, average):", summary)`,
        checks: [
          { label: "Defines is_prime, is_even, classify_number", pattern: "def (is_prime|is_even|classify_number)" },
          { label: "Deduplicates with a set", pattern: "set\\(" },
          { label: "Classifies with if-elif-else", pattern: "elif" },
          { label: "Returns max/min/average as a tuple", pattern: "return \\(max\\(" },
          { label: "Builds Number -> Classification dict", pattern: "classify_number\\(" }
        ]
      },
      {
        id: "lab1-q2",
        title: "Q2: Text & Word Analysis System",
        prompt: "Analyze a user-entered sentence: lowercase it, split into words (list), build a unique-word set and word-frequency dict, write `find_longest_word(words)` returning `(word, length)` as a tuple, classify words with `if-elif-else` (<=3 Short, 4-7 Medium, >7 Long), use a list comprehension for words longer than 5 chars, and display total words, unique words, most frequent word, longest word, and the frequency dict.",
        blueprint: [
          "Read sentence, convert to lowercase, split into a word list",
          "unique = set(words); build frequency dict with a loop",
          "Write find_longest_word(words) returning (longest_word, len) tuple",
          "Classify each unique word: <=3 Short, 4-7 Medium, >7 Long (if-elif-else)",
          "long_words = [w for w in unique if len(w) > 5] via comprehension",
          "Find most frequent word; print totals, unique count, most frequent, longest, and dict"
        ],
        starter: `def read_line(prompt, default):
    try:
        return input(prompt)
    except EOFError:
        print(f"{prompt}{default}")
        return default

sentence = read_line("Enter a sentence: ", "Python is easy and Python is powerful for artificial intelligence")
# Write Q2 Text & Word Analysis System below:
`,
        solution: `def read_line(prompt, default):
    try:
        return input(prompt)
    except EOFError:
        print(f"{prompt}{default}")
        return default


def find_longest_word(words):
    longest = max(words, key=len)
    return (longest, len(longest))


sentence = read_line(
    "Enter a sentence: ",
    "Python is easy and Python is powerful for artificial intelligence",
)
words = sentence.lower().split()

unique = set(words)

freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1

longest_word, longest_len = find_longest_word(words)

classes = {}
for w in unique:
    if len(w) <= 3:
        classes[w] = "Short"
    elif len(w) <= 7:
        classes[w] = "Medium"
    else:
        classes[w] = "Long"

long_words = [w for w in unique if len(w) > 5]
most_frequent = max(freq, key=freq.get)

print("Total words:", len(words))
print("Unique words:", len(unique))
print("Most frequent word:", most_frequent, f"({freq[most_frequent]} times)")
print(f"Longest word: {longest_word} (length {longest_len})")
print("Word frequencies:", freq)
print("Word classes:", classes)
print("Words longer than 5 chars:", sorted(long_words))`,
        checks: [
          { label: "Lowercases & splits into a list", pattern: "(lower\\(\\)|\\.split\\()" },
          { label: "Builds unique set + frequency dict", pattern: "set\\(" },
          { label: "find_longest_word returns a tuple", pattern: "def find_longest_word|return \\(longest" },
          { label: "if-elif-else length classification", pattern: "elif" },
          { label: "List comprehension for long words", pattern: "\\[.*for .* in .*if len" }
        ]
      },
      {
        id: "lab1-q3",
        title: "Q3: Complete Academic Management System (Menu-Driven)",
        prompt: "Build the menu-driven system from the manual: add student (unique ID), add course (unique ID), enroll (validate student/course/duplicate/credit-hours), enter marks (Assignments 10%, Quizzes 10%, Midterm 30%, Final 50%), grade with the A-F scale via `if-elif-else`, enforce 75% attendance (else 'F Attendance Shortage'), calculate GPA = sum(GP*CH)/sum(CH), academic report, course statistics, search, top-5 by GPA (shared ranks), failed students, scholarship (GPA >= 3.50, all attendance >= 80%, no fails), unique departments/instructors/courses/grades via sets, input validation, and continuous menu loop (13 = Exit).",
        blueprint: [
          "Store students and courses in dicts keyed by ID; enrollments as nested dicts",
          "add_student / add_course with duplicate-ID checks and typecasting",
          "enroll_student: validate IDs, duplicates, and max credit hours",
          "enter_marks: validate ranges, compute percentage = 0.1*A + 0.1*Q + 0.3*M + 0.5*F",
          "calculate_grade: if-elif-else over the 85/80/75/.../45 scale; attendance < 75 -> F Attendance Shortage",
          "calculate_gpa: sum(grade_point * credit_hours) / sum(credit_hours), rounded to 2 decimals",
          "Reports: student report, course stats, search, top-5, failed, scholarship, unique info via sets",
          "Continuous while-True menu loop with 13 = Exit"
        ],
        starter: `students = {}
courses = {}
MAX_CREDIT_HOURS = 21

# Write the menu-driven Academic Management System below:
`,
        solution: `students = {}
courses = {}
MAX_CREDIT_HOURS = 21

# Safe input helper: uses real stdin interactively, or scripted demo actions in web runner
_demo_inputs = iter([
    "1", "S101", "20", "Ayesha Khan", "CS", "4", "ayesha@nu.edu.pk",
    "2", "AL2002", "3", "Artificial Intelligence Lab", "Dr. Tariq",
    "3", "S101", "AL2002",
    "4", "S101", "AL2002", "90", "85", "88", "92", "95",
    "6", "S101",
    "11",
    "12",
    "13",
])


def ask(prompt):
    try:
        return input(prompt)
    except EOFError:
        val = next(_demo_inputs, "13")
        print(f"{prompt}{val}")
        return val


def add_student():
    sid = ask("Student ID: ").strip()
    if not sid or sid in students:
        print("Invalid or duplicate Student ID.")
        return
    age = int(ask("Age: "))
    if age <= 0:
        print("Age must be positive.")
        return
    students[sid] = {
        "name": ask("Name: ").strip(),
        "age": age,
        "dept": ask("Department: ").strip(),
        "semester": int(ask("Semester: ")),
        "email": ask("Email: ").strip(),
        "courses": {},
    }
    print("Student added.")


def add_course():
    cid = ask("Course ID: ").strip()
    if not cid or cid in courses:
        print("Invalid or duplicate Course ID.")
        return
    ch = int(ask("Credit hours: "))
    if ch <= 0:
        print("Credit hours must be positive.")
        return
    courses[cid] = {
        "name": ask("Course name: ").strip(),
        "credit_hours": ch,
        "instructor": ask("Instructor: ").strip(),
    }
    print("Course added.")


def enroll_student():
    sid = ask("Student ID: ").strip()
    cid = ask("Course ID: ").strip()
    if sid not in students:
        print("Student not found.")
        return
    if cid not in courses:
        print("Course not found.")
        return
    if cid in students[sid]["courses"]:
        print("Already enrolled in this course.")
        return
    total_ch = sum(courses[c]["credit_hours"] for c in students[sid]["courses"])
    if total_ch + courses[cid]["credit_hours"] > MAX_CREDIT_HOURS:
        print("Credit hour limit exceeded.")
        return
    students[sid]["courses"][cid] = {}
    print("Enrolled.")


def calculate_percentage(a, q, m, f):
    return 0.10 * a + 0.10 * q + 0.30 * m + 0.50 * f


def calculate_grade(pct, attendance):
    if attendance < 75:
        return ("F  Attendance Shortage", 0.0)
    elif pct >= 85:
        return ("A", 4.0)
    elif pct >= 80:
        return ("A-", 3.7)
    elif pct >= 75:
        return ("B+", 3.3)
    elif pct >= 70:
        return ("B", 3.0)
    elif pct >= 65:
        return ("B-", 2.7)
    elif pct >= 60:
        return ("C+", 2.3)
    elif pct >= 55:
        return ("C", 2.0)
    elif pct >= 50:
        return ("C-", 1.7)
    elif pct >= 45:
        return ("D", 1.0)
    else:
        return ("F", 0.0)


def enter_marks():
    sid = ask("Student ID: ").strip()
    cid = ask("Course ID: ").strip()
    if sid not in students or cid not in students[sid]["courses"]:
        print("Enrollment not found.")
        return
    a = float(ask("Assignment marks (0-100): "))
    q = float(ask("Quiz marks (0-100): "))
    m = float(ask("Midterm marks (0-100): "))
    f = float(ask("Final marks (0-100): "))
    att = float(ask("Attendance % (0-100): "))
    if not all(0 <= x <= 100 for x in (a, q, m, f, att)):
        print("Marks/attendance out of range.")
        return
    pct = calculate_percentage(a, q, m, f)
    grade, gp = calculate_grade(pct, att)
    students[sid]["courses"][cid] = {
        "percentage": pct, "grade": grade, "grade_point": gp, "attendance": att
    }
    print(f"Recorded: {pct:.1f}% -> {grade}")


def calculate_gpa(sid):
    total_ch, total_gp = 0, 0.0
    for cid, rec in students[sid]["courses"].items():
        if "grade_point" not in rec:
            continue
        ch = courses[cid]["credit_hours"]
        total_ch += ch
        total_gp += rec["grade_point"] * courses[cid]["credit_hours"]
    return (round(total_gp / total_ch, 2) if total_ch else 0.0), total_ch


def display_student_report():
    sid = ask("Student ID: ").strip()
    if sid not in students:
        print("Student not found.")
        return
    s = students[sid]
    gpa, total_ch = calculate_gpa(sid)
    print(f"\\n--- Report: {s['name']} ({sid}) ---")
    print(f"Dept: {s['dept']} | Semester: {s['semester']}")
    for cid, rec in s["courses"].items():
        if "percentage" in rec:
            status = "PASS" if not rec["grade"].startswith("F") else "FAIL"
            print(f"  {cid} {courses[cid]['name']} ({courses[cid]['credit_hours']} CH): "
                  f"{rec['percentage']:.1f}% {rec['grade']} (GP {rec['grade_point']}), "
                  f"Att {rec['attendance']}% [{status}]")
    print(f"Total credit hours: {total_ch} | Overall GPA: {gpa}")


def course_statistics():
    cid = ask("Course ID: ").strip()
    if cid not in courses:
        print("Course not found.")
        return
    pcts, atts, passed = [], [], 0
    for s in students.values():
        rec = s["courses"].get(cid)
        if rec and "percentage" in rec:
            pcts.append(rec["percentage"])
            atts.append(rec["attendance"])
            if not rec["grade"].startswith("F"):
                passed += 1
    if not pcts:
        print("No marks recorded for this course.")
        return
    print(f"Enrolled: {len(pcts)} | Passed: {passed} | Failed: {len(pcts) - passed}")
    print(f"Highest: {max(pcts):.1f} | Lowest: {min(pcts):.1f} | Average: {sum(pcts)/len(pcts):.1f}")
    print(f"Average attendance: {sum(atts)/len(atts):.1f}%")


def search_student():
    key = ask("Search by ID, name, or department: ").strip().lower()
    for sid, s in students.items():
        if key in sid.lower() or key in s["name"].lower() or key in s["dept"].lower():
            print(sid, s["name"], s["dept"], f"Sem {s['semester']}")


def top_students():
    ranked = sorted(((calculate_gpa(sid)[0], sid) for sid in students), reverse=True)
    rank, prev_gpa = 0, None
    for i, (gpa, sid) in enumerate(ranked[:5], start=1):
        if gpa != prev_gpa:
            rank, prev_gpa = i, gpa
        print(f"Rank {rank}: {sid} {students[sid]['name']} ({students[sid]['dept']}) GPA {gpa}")


def failed_students():
    for sid, s in students.items():
        for cid, rec in s["courses"].items():
            if "percentage" in rec and (rec["grade"].startswith("F") or rec["attendance"] < 75):
                print(sid, s["name"], cid, f"{rec['percentage']:.1f}%", f"Att {rec['attendance']}%", rec["grade"])


def scholarship_students():
    print("Scholarship-Eligible Students:")
    for sid, s in students.items():
        gpa, total_ch = calculate_gpa(sid)
        recs = [r for r in s["courses"].values() if "percentage" in r]
        if gpa >= 3.50 and recs and all(r["attendance"] >= 80 for r in recs) \\
                and all(not r["grade"].startswith("F") for r in recs):
            print(" ", sid, s["name"], f"GPA {gpa}", f"CH {total_ch}")


def display_unique_information():
    print("Departments:", {s["dept"] for s in students.values()})
    print("Instructors:", {c["instructor"] for c in courses.values()})
    print("Courses:", {c["name"] for c in courses.values()})
    grades = {r["grade"] for s in students.values() for r in s["courses"].values() if "grade" in r}
    print("Grades:", grades, "| Unique grades:", len(grades), "| Unique courses:", len(courses))


MENU = {
    "1": add_student, "2": add_course, "3": enroll_student, "4": enter_marks,
    "5": lambda: print("GPA:", calculate_gpa(ask("Student ID: ").strip())[0]),
    "6": display_student_report, "7": course_statistics, "8": search_student,
    "9": top_students, "10": failed_students, "11": scholarship_students,
    "12": display_unique_information,
}

while True:
    print("\\n1 Add Student  2 Add Course  3 Enroll  4 Enter Marks  5 GPA  6 Report")
    print("7 Course Stats  8 Search  9 Top Students  10 Failed  11 Scholarship  12 Unique  13 Exit")
    choice = ask("Choice: ").strip()
    if choice == "13":
        print("Goodbye!")
        break
    if choice in MENU:
        MENU[choice]()
    else:
        print("Invalid choice.")`,
        checks: [
          { label: "Students & courses stored in dicts", pattern: "students\\s*=\\s*\\{\\}" },
          { label: "Duplicate ID checks", pattern: "in students|in courses" },
          { label: "Weighted percentage 10/10/30/50", pattern: "0\\.10.*0\\.10.*0\\.30.*0\\.50|0\\.1.*0\\.3.*0\\.5" },
          { label: "if-elif-else grade scale", pattern: "elif.*>= ?(85|80|75)" },
          { label: "75% attendance rule", pattern: "attendance < 75|Attendance Shortage" },
          { label: "GPA = sum(GP x CH) / sum(CH)", pattern: "grade_point.*credit_hours|credit_hours.*grade_point" },
          { label: "Sets for unique info", pattern: "for .* in .*\\}" },
          { label: "Continuous menu loop with Exit", pattern: "while True" }
        ]
      }
    ]
  },
  {
    id: "lab-2",
    badge: "Lab 2 • AL-2002",
    title: "NumPy, Pandas, Datasets & Matplotlib",
    subtitle: "Arrays, DataFrames, dataset handling (mean/median/mode/range, attributes, Iris) and visualization — the Lab 2 manual end to end.",
    sourceFile: "Lab Manual 02 (PDF)",
    prerequisites: ["bridge-4", "bridge-5"],
    concepts: [
      {
        heading: "1. NumPy: Arrays That Do Math on Everything (Manual Part 1.1)",
        bullets: [
          "A NumPy array is a contiguous block of numbers: `np.array([1, 2, 3])`. Operations like `arr * 2` or `arr.mean()` apply to **every element at once**.",
          "Key ideas: `shape`, `axis` (0 = columns, 1 = rows), slicing `arr[1:3, 0]`, and broadcasting.",
          "Statistics in one call: `arr.mean()`, `np.median(arr)`, `arr.min()`, `arr.max()`, `arr.max() - arr.min()` (range)."
        ],
        code: `import numpy as np

marks = np.array([72, 85, 91, 64, 78])
print(marks.mean())               # 78.0
print(np.median(marks))           # 78.0
print(marks.max() - marks.min())  # 27  (range)`
      },
      {
        heading: "2. Pandas: DataFrames = Dict of Named Columns (Manual Part 1.2)",
        bullets: [
          "`pd.read_csv('file.csv')` loads a table into a **DataFrame**. Explore with `.head()`, `.tail()`, `.shape`, `.columns`, `.info()`, `.describe()`.",
          "Select columns with `df['col']` or `df[['a', 'b']]`. Filter rows: `df[df['Age'] > 30]`.",
          "Clean data: `df.isnull().sum()` finds missing values; `df.drop_duplicates()`, `df.fillna(...)`, `df.drop(columns=[...])`.",
          "Feature engineering adds derived columns: `df['Average_Quiz'] = (df['Quiz1'] + df['Quiz2'] + df['Quiz3']) / 3`."
        ]
      },
      {
        heading: "3. Dataset Handling: Attributes & Statistics (Manual Part 2)",
        table: {
          headers: ["Attribute type", "Meaning", "Example"],
          rows: [
            ["Numerical", "Measurable numbers", "Age, marks, GPA, attendance"],
            ["Categorical", "Categories / labels", "Gender, department, species"],
            ["Identifier", "Unique ID per row", "student_id, roll number"]
          ]
        },
        bullets: [
          "For every numeric column, report **mean, median, mode, min, max, range**.",
          "The **Iris dataset** (150 flowers, 4 measurements, 3 species) is the classic practice set: load it, group by species, compare averages."
        ]
      },
      {
        heading: "4. Matplotlib: Charts That Tell the Story (Manual Part 3)",
        bullets: [
          "`plt.bar(x, y)` for group comparisons; `plt.hist(data)` for distributions; `plt.scatter(x, y)` for two-variable relationships.",
          "Always include **title, x-label, y-label**, and legend/grid where appropriate."
        ]
      }
    ],
    quiz: [
      {
        q: "What does df.isnull().sum() return?",
        options: [
          "The total number of rows",
          "Missing-value count for every column",
          "The DataFrame shape",
          "Column names"
        ],
        answer: 1,
        explain: "isnull() marks missing cells True; .sum() counts them per column."
      },
      {
        q: "In NumPy, what does axis=0 refer to when computing a mean of a 2D array?",
        options: ["Rows", "Columns (one mean per column)", "The diagonal", "It is invalid"],
        answer: 1,
        explain: "axis=0 collapses rows, giving one value per column."
      },
      {
        q: "Which attribute type is student_id?",
        options: ["Numerical", "Categorical", "Identifier", "Ordinal"],
        answer: 2,
        explain: "An identifier uniquely names each row and is not used as a numeric feature."
      },
      {
        q: "Which Matplotlib function draws a distribution histogram?",
        options: ["plt.bar()", "plt.scatter()", "plt.hist()", "plt.plot()"],
        answer: 2,
        explain: "plt.hist() bins numeric data into a frequency distribution."
      },
      {
        q: "How do you create a new column Average_Quiz in a DataFrame?",
        options: [
          "df['Average_Quiz'] = (df['Quiz1'] + df['Quiz2'] + df['Quiz3']) / 3",
          "df.add_column('Average_Quiz')",
          "df['Average_Quiz'] = mean(Quiz1, Quiz2, Quiz3)",
          "new_column = Average_Quiz(df)"
        ],
        answer: 0,
        explain: "Assigning to df['new_col'] creates the column; arithmetic on Series is element-wise."
      }
    ],
    drill: {
      title: "Student stats: mean, median, range + Average_Quiz",
      prompt: "Fill in the 3 blanks to compute the Lab 2 statistics block and engineer Average_Quiz.",
      template: `import pandas as pd
import numpy as np

df = pd.read_csv("student_performance.csv")
col = df["Quiz1"]

print("Mean:", col.___())
print("Median:", np.median(col))
print("Range:", col.max() - col.___())
df["Average_Quiz"] = (df["Quiz1"] + df["Quiz2"] + df["Quiz3"]) / ___`,
      blanks: [
        { id: 0, answer: "mean()", accept: ["mean()"], hint: "Pandas Series mean" },
        { id: 1, answer: "min()", accept: ["min()"], hint: "Range = max - min" },
        { id: 2, answer: "3", accept: ["3"], hint: "Three quizzes averaged" }
      ]
    },
    exercises: [
      {
        id: "lab2-q1",
        title: "Q1: Student Academic Performance Analysis (Parts A–H)",
        prompt: "Using `student_performance.csv` (click `+ Mini CSV Data` to test offline): explore (head/tail 10, shape, columns, dtypes), classify numerical/categorical/identifier attributes, unique counts, missing values, clean duplicates & missing values + check invalid out-of-range marks, compute mean/median/mode/min/max/range, engineer Average_Quiz, Assignment_Submission_Rate, Lecture_Attendance_Rate, Lab_Attendance_Rate, Overall_Performance, find top-10/lowest-10, attendance < 75%, high-GPA/low-final, gender groupby averages, 4 labeled Matplotlib charts, and automatic final report.",
        blueprint: [
          "Load CSV; print head(10), tail(10), shape, columns, dtypes",
          "Classify numeric, categorical, identifier attributes; nunique() + isnull().sum()",
          "drop_duplicates(); fill missing; check/clip marks outside [0, 100]",
          "Stats block (mean, median, mode, min, max, range) for Quiz1-3, Midterm, Final, GPA",
          "Engineer the 5 attributes; top-10/bottom-10 + attendance/GPA filters + idxmax winners",
          "groupby('gender').mean(); 4 labeled charts + 12-line final report"
        ],
        starter: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# Tip: Click "+ Mini CSV Data" above if you don't have Kaggle's student_performance.csv locally!
df = pd.read_csv("student_performance.csv")
# Write the full analysis below:
`,
        solution: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

df = pd.read_csv("student_performance.csv")

# Part A: Loading
print(df.head(10))
print(df.tail(10))
print("Shape:", df.shape)
print("Columns:", df.columns.tolist())
print(df.dtypes)

# Part B: Understanding
numeric = df.select_dtypes(include=[np.number]).columns.tolist()
categorical = df.select_dtypes(exclude=[np.number]).columns.tolist()
print("Numerical:", numeric)
print("Categorical:", categorical)
print("Identifier: student_id")
print(df.nunique())
missing = df.isnull().sum()
print(missing)
print("Most missing:", missing.idxmax(), missing.max())

# Part C: Cleaning + range validation
print("Before cleaning:", df.shape)
df = df.drop_duplicates()
df = df.fillna(df.median(numeric_only=True))
mark_cols = ["quiz1_marks", "quiz2_marks", "quiz3_marks", "midterm_marks", "final_marks"]
for col in mark_cols:
    invalid = ((df[col] < 0) | (df[col] > 100)).sum()
    if invalid:
        print(f"Found {invalid} invalid marks in {col}; clipping to [0, 100].")
        df[col] = df[col].clip(0, 100)
print("After cleaning:", df.shape)

# Part D: Statistics
def stats(series):
    mode_val = series.mode().iloc[0] if not series.mode().empty else None
    return {
        "mean": round(series.mean(), 2), "median": round(series.median(), 2), "mode": mode_val,
        "min": series.min(), "max": series.max(), "range": round(series.max() - series.min(), 2),
    }

for col in mark_cols + ["previous_gpa"]:
    print(col, stats(df[col]))

# Part E: Feature engineering
df["Average_Quiz"] = (df["quiz1_marks"] + df["quiz2_marks"] + df["quiz3_marks"]) / 3
df["Assignment_Submission_Rate"] = (df["assignments_submitted"] / df["total_assignments"]) * 100
df["Lecture_Attendance_Rate"] = (df["lectures_attended"] / df["total_lectures"]) * 100
df["Lab_Attendance_Rate"] = (df["labs_attended"] / df["total_lab_sessions"]) * 100
df["Overall_Performance"] = (df["Average_Quiz"] + df["midterm_marks"] + df["final_marks"]) / 3

# Part F: Performance analysis
print("Top 10:\\n", df.nlargest(10, "Overall_Performance")[["name", "Overall_Performance"]])
print("Bottom 10:\\n", df.nsmallest(10, "Overall_Performance")[["name", "Overall_Performance"]])
print("Attendance < 75%:\\n", df[df["Lecture_Attendance_Rate"] < 75][["name", "Lecture_Attendance_Rate"]])
avg_gpa, avg_final = df["previous_gpa"].mean(), df["final_marks"].mean()
print("High GPA, low final:\\n", df[(df["previous_gpa"] > avg_gpa) & (df["final_marks"] < avg_final)][["name", "previous_gpa", "final_marks"]])
print("Highest quiz avg:", df.loc[df["Average_Quiz"].idxmax(), "name"])
print("Highest midterm:", df.loc[df["midterm_marks"].idxmax(), "name"])
print("Highest final:", df.loc[df["final_marks"].idxmax(), "name"])
print("Highest GPA:", df.loc[df["previous_gpa"].idxmax(), "name"])

# Part G: Gender analysis
g = df.groupby("gender").mean(numeric_only=True)
print(g[["quiz1_marks", "midterm_marks", "final_marks", "previous_gpa", "Lecture_Attendance_Rate"]])
print("Best gender (overall):", g["Overall_Performance"].idxmax())

# Part H: Visualization
plt.figure(); plt.bar(g.index, g["final_marks"])
plt.title("Average Final Marks by Gender"); plt.xlabel("Gender"); plt.ylabel("Average Final Marks"); plt.grid(axis="y"); plt.show()

plt.figure(); plt.hist(df["previous_gpa"], bins=15)
plt.title("Distribution of Previous GPA"); plt.xlabel("Previous GPA"); plt.ylabel("Frequency"); plt.grid(axis="y"); plt.show()

plt.figure(); plt.scatter(df["Lecture_Attendance_Rate"], df["final_marks"])
plt.title("Lecture Attendance vs Final Marks"); plt.xlabel("Lecture Attendance %"); plt.ylabel("Final Marks"); plt.grid(True); plt.show()

top10 = df.nlargest(10, "Overall_Performance")
plt.figure(); plt.bar(top10["name"], top10["Overall_Performance"])
plt.title("Top 10 Students by Overall Performance"); plt.xlabel("Student"); plt.ylabel("Overall Performance"); plt.xticks(rotation=45); plt.show()

# Final report
print(f"Total Students: {len(df)}")
print(f"Average GPA: {df['previous_gpa'].mean():.2f}")
print(f"Average Quiz Score: {df['Average_Quiz'].mean():.2f}")
print(f"Average Midterm: {df['midterm_marks'].mean():.2f}")
print(f"Average Final: {df['final_marks'].mean():.2f}")
print(f"Highest GPA: {df['previous_gpa'].max():.2f}")
print(f"Highest Final Marks: {df['final_marks'].max():.2f}")
print(f"Average Lecture Attendance: {df['Lecture_Attendance_Rate'].mean():.2f}%")
print(f"Average Lab Attendance: {df['Lab_Attendance_Rate'].mean():.2f}%")
print(f"Below 75% Attendance: {(df['Lecture_Attendance_Rate'] < 75).sum()}")
print(f"Top Performing Student: {df.loc[df['Overall_Performance'].idxmax(), 'name']}")
print(f"Lowest Performing Student: {df.loc[df['Overall_Performance'].idxmin(), 'name']}")`,
        checks: [
          { label: "Loads CSV & explores (head/tail/shape/dtypes)", pattern: "read_csv" },
          { label: "Identifies numeric/categorical/identifier", pattern: "select_dtypes|nunique" },
          { label: "Missing values + duplicates + range check", pattern: "isnull\\(\\)\\.sum\\(\\)" },
          { label: "Mean/median/mode/min/max/range computed", pattern: "(mean\\(\\)|median\\(\\)|mode\\(\\))" },
          { label: "Engineers Average_Quiz & rates", pattern: "Average_Quiz.*=|Assignment_Submission_Rate.*=" },
          { label: "Top-10 / bottom-10 via nlargest/nsmallest", pattern: "nlargest|nsmallest" },
          { label: "groupby gender analysis", pattern: "groupby\\(" },
          { label: "Four labeled Matplotlib charts", pattern: "plt\\.(bar|hist|scatter)" }
        ]
      },
      {
        id: "lab2-q2",
        title: "Q2: Iris Dataset Analysis (Quiz 1 Q2)",
        prompt: "Analyze Iris.csv (150 flowers): load with Pandas (or `load_iris`), show first/last 10, rows/columns/names/dtypes, identify numerical/categorical/identifier attributes, check missing & duplicates, compute mean/median/mode/min/max/range for SepalLength, SepalWidth, PetalLength, PetalWidth, find which species has the highest averages, species counts & percentages, create histogram (PetalLength), scatter (PetalLength vs PetalWidth), bar chart (avg PetalLength by species), auto-determine largest-petal species, and print summary report.",
        blueprint: [
          "Load Iris.csv or sklearn load_iris renamed to SepalLength/SepalWidth/PetalLength/PetalWidth/Species",
          "head(10), tail(10), shape, columns, dtypes; classify attribute types",
          "isnull().sum() and duplicated().sum() checks",
          "Stats block for all 4 measurements (mean/median/mode/min/max/range)",
          "groupby Species: averages + count + percentage; idxmax for highest averages",
          "Histogram, scatter, bar chart with titles/labels; summary report"
        ],
        starter: `import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris

# Load Iris.csv if present, otherwise load directly from sklearn
if os.path.exists("Iris.csv"):
    df = pd.read_csv("Iris.csv")
else:
    iris = load_iris(as_frame=True)
    df = iris.frame.copy()
    df.columns = ["SepalLength", "SepalWidth", "PetalLength", "PetalWidth", "Species"]
    df["Species"] = df["Species"].map(dict(enumerate(iris.target_names)))

# Write the full analysis below:
`,
        solution: `import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris

if os.path.exists("Iris.csv"):
    df = pd.read_csv("Iris.csv")
else:
    iris = load_iris(as_frame=True)
    df = iris.frame.copy()
    df.columns = ["SepalLength", "SepalWidth", "PetalLength", "PetalWidth", "Species"]
    df["Species"] = df["Species"].map(dict(enumerate(iris.target_names)))

print(df.head(10))
print(df.tail(10))
print("Shape:", df.shape)
print("Columns:", df.columns.tolist())
print(df.dtypes)
print("Numerical: SepalLength, SepalWidth, PetalLength, PetalWidth")
print("Categorical: Species (Identifier: Id if present)")
print("Missing:\\n", df.isnull().sum())
print("Duplicates:", df.duplicated().sum())

def stats(series):
    return {
        "mean": round(series.mean(), 3), "median": round(series.median(), 3),
        "mode": series.mode().iloc[0], "min": series.min(), "max": series.max(),
        "range": round(series.max() - series.min(), 3),
    }

measure_cols = ["SepalLength", "SepalWidth", "PetalLength", "PetalWidth"]
for col in measure_cols:
    print(col, stats(df[col]))

by_species = df.groupby("Species")[measure_cols].mean()
print(by_species)
counts = df["Species"].value_counts()
print(counts)
print((counts / len(df) * 100).round(1))

for col in ["SepalLength", "PetalLength", "PetalWidth"]:
    print(f"Highest average {col}:", by_species[col].idxmax())

plt.figure(); plt.hist(df["PetalLength"], bins=15)
plt.title("Histogram of Petal Length"); plt.xlabel("Petal Length"); plt.ylabel("Frequency"); plt.show()

plt.figure(); plt.scatter(df["PetalLength"], df["PetalWidth"])
plt.title("Petal Length vs Petal Width"); plt.xlabel("Petal Length"); plt.ylabel("Petal Width"); plt.show()

plt.figure(); plt.bar(by_species.index.astype(str), by_species["PetalLength"])
plt.title("Average Petal Length by Species"); plt.xlabel("Species"); plt.ylabel("Average Petal Length"); plt.show()

largest = by_species["PetalLength"].idxmax()
print(f"Species with largest average petal size: {largest}")
print(f"Summary: 150 flowers, 4 measurements, 3 species; largest petals in {largest}, "
      f"smallest in {by_species['PetalLength'].idxmin()}.")`,
        checks: [
          { label: "Loads Iris & explores", pattern: "load_iris|read_csv" },
          { label: "Missing & duplicate checks", pattern: "isnull|duplicated" },
          { label: "Stats for all 4 measurements", pattern: "(mean|median|mode)" },
          { label: "groupby Species averages + counts", pattern: "groupby\\(\"Species\"\\)|groupby\\('Species'\\)" },
          { label: "Histogram + scatter + bar charts", pattern: "plt\\.(hist|scatter|bar)" },
          { label: "Auto-determines largest-petal species", pattern: "idxmax" }
        ]
      }
    ]
  },
  {
    id: "lab-3",
    badge: "Lab 3 • AL-2002",
    title: "Blind Search: BFS, DFS, UCS & IDS",
    subtitle: "Uninformed search from scratch — state spaces, Node classes, stacks, queues and priority queues, then BFS, DFS, UCS and IDS on the manual's graphs.",
    sourceFile: "Lab Manual 03 (PDF)",
    concepts: [
      {
        heading: "1. Blind Search & State Spaces (Manual Part 1)",
        bullets: [
          "Blind (uninformed) search uses only the **initial state, goal state, and available actions** — no heuristic estimating distance to goal.",
          "A **state** represents a configuration; states connect through **actions** forming a tree or graph.",
          "The four algorithms differ only in **frontier order**: BFS (FIFO queue), DFS (LIFO stack), UCS (priority queue by path cost `g(n)`), IDS (depth-limited DFS with limits `0, 1, 2, ...`)."
        ]
      },
      {
        heading: "2. Python Tools: Classes, Stacks, Queues, Priority Queues (Manual Part 2)",
        bullets: [
          "Wrap each state in a **Node class** (`state, parent, cost`) — and add `__lt__` when putting Nodes in `heapq`!",
          "**Queue (FIFO)** -> BFS: `collections.deque` (`append` / `popleft`).",
          "**Stack (LIFO)** -> DFS: Python `list` (`append` / `pop`).",
          "**Priority queue** -> UCS: `heapq` (`heappush` / `heappop`) ordered by `cost`."
        ],
        code: `from collections import deque
import heapq

q = deque(["A"])
q.append("B")
print(q.popleft())          # A

pq = []
heapq.heappush(pq, (5, "Islamabad"))
heapq.heappush(pq, (3, "Multan"))
print(heapq.heappop(pq))    # (3, 'Multan')`
      },
      {
        heading: "3. The Four Algorithms Compared",
        table: {
          headers: ["Algorithm", "Frontier", "Expands", "Optimal?", "Complete?"],
          rows: [
            ["BFS", "Queue (FIFO)", "Shallowest first", "Yes (uniform cost)", "Yes"],
            ["DFS", "Stack (LIFO)", "Deepest first", "No", "No (infinite branches)"],
            ["UCS", "Priority queue by g(n)", "Cheapest path first", "Yes", "Yes"],
            ["IDS", "Repeated depth-limited DFS", "Depth 0, 1, 2, ...", "Yes (uniform cost)", "Yes"]
          ]
        },
        bullets: [
          "Track **nodes expanded** for every algorithm — every Lab 3 exercise checks and compares expansion counts.",
          "IDS reads the graph from `graph.txt` and reports the depth limit where the goal is found plus nodes explored per limit."
        ]
      }
    ],
    quiz: [
      {
        q: "Which data structure does BFS use as its frontier?",
        options: ["Stack (LIFO)", "Queue (FIFO)", "Priority queue", "Set"],
        answer: 1,
        explain: "BFS expands the oldest (shallowest) node first — a first-in-first-out queue."
      },
      {
        q: "UCS always expands the node with:",
        options: [
          "The largest depth",
          "The smallest heuristic value",
          "The lowest path cost g(n)",
          "The most neighbors"
        ],
        answer: 2,
        explain: "Uniform Cost Search pops the state with the lowest cumulative cost from a priority queue."
      },
      {
        q: "IDS (Iterative Deepening Search) works by:",
        options: [
          "Running BFS repeatedly",
          "Running depth-limited DFS with limits 0, 1, 2, ... until the goal is found",
          "Using a heuristic function",
          "Randomly restarting the search"
        ],
        answer: 1,
        explain: "IDS repeats DFS with increasing depth limits — optimal like BFS with DFS's low memory."
      },
      {
        q: "Why wrap states in a Node class?",
        options: [
          "For faster arithmetic",
          "To store parent pointers so the final path can be reconstructed",
          "To sort the graph",
          "To avoid using queues"
        ],
        answer: 1,
        explain: "Each Node remembers its parent; following parents from goal back to start recovers the path."
      },
      {
        q: "Which algorithm can fail to find a path in an infinite graph?",
        options: ["BFS", "UCS", "DFS", "IDS"],
        answer: 2,
        explain: "DFS dives down one branch forever and may never backtrack to the goal branch."
      }
    ],
    drill: {
      title: "BFS skeleton: queue, visited, expand",
      prompt: "Fill in the 2 blanks to complete the BFS core from Lab 3 Q1.",
      template: `from collections import deque

def bfs(graph, start, goal):
    queue = ___(["A"])
    visited = set()
    while queue:
        node = queue.___()
        if node == goal:
            return node
        visited.add(node)
        for nb in graph[node]:
            if nb not in visited:
                queue.append(nb)
    return None`,
      blanks: [
        { id: 0, answer: "deque", accept: ["deque"], hint: "FIFO queue class" },
        { id: 1, answer: "popleft()", accept: ["popleft()"], hint: "Remove from the front" }
      ]
    },
    exercises: [
      {
        id: "lab3-q1",
        title: "Q1: Robot Navigation — BFS vs DFS",
        prompt: "Robot at A must reach G on graph {'A': ['B','D'], 'B': ['C','E'], 'C': ['F'], 'D': ['E'], 'E': ['F','G'], 'F': ['G'], 'G': []}. Take start/goal from user, find paths with BFS and DFS, display both paths, count nodes expanded by each, and state which finds the shorter path.",
        blueprint: [
          "Define the graph dict",
          "BFS with deque: track visited + expanded count, record parents",
          "DFS with a stack (list): same tracking",
          "Reconstruct both paths; print paths, expanded counts, and shorter-path verdict"
        ],
        starter: `from collections import deque

graph = {
    'A': ['B', 'D'],
    'B': ['C', 'E'],
    'C': ['F'],
    'D': ['E'],
    'E': ['F', 'G'],
    'F': ['G'],
    'G': []
}

# Write BFS and DFS below:
`,
        solution: `from collections import deque

graph = {
    'A': ['B', 'D'],
    'B': ['C', 'E'],
    'C': ['F'],
    'D': ['E'],
    'E': ['F', 'G'],
    'F': ['G'],
    'G': []
}


def read_line(prompt, default):
    try:
        return input(prompt)
    except EOFError:
        print(f"{prompt}{default}")
        return default


def reconstruct(parent, goal):
    path, node = [], goal
    while node is not None:
        path.append(node)
        node = parent[node]
    return path[::-1]


def bfs(graph, start, goal):
    queue = deque([start])
    visited = {start}
    parent = {start: None}
    expanded = 0
    while queue:
        node = queue.popleft()
        expanded += 1
        if node == goal:
            return reconstruct(parent, goal), expanded
        for nb in graph[node]:
            if nb not in visited:
                visited.add(nb)
                parent[nb] = node
                queue.append(nb)
    return None, expanded


def dfs(graph, start, goal):
    stack = [start]
    visited = {start}
    parent = {start: None}
    expanded = 0
    while stack:
        node = stack.pop()
        expanded += 1
        if node == goal:
            return reconstruct(parent, goal), expanded
        for nb in reversed(graph[node]):
            if nb not in visited:
                visited.add(nb)
                parent[nb] = node
                stack.append(nb)
    return None, expanded


start = read_line("Start node: ", "A").strip().upper()
goal = read_line("Goal node: ", "G").strip().upper()

bfs_path, bfs_exp = bfs(graph, start, goal)
dfs_path, dfs_exp = dfs(graph, start, goal)

print("BFS path:", " -> ".join(bfs_path) if bfs_path else "No path", f"({bfs_exp} expanded)")
print("DFS path:", " -> ".join(dfs_path) if dfs_path else "No path", f"({dfs_exp} expanded)")
if bfs_path and dfs_path:
    print("Shorter path:", "BFS" if len(bfs_path) <= len(dfs_path) else "DFS")`,
        checks: [
          { label: "Uses deque queue for BFS", pattern: "deque" },
          { label: "Uses stack for DFS", pattern: "stack|\\.pop\\(\\)" },
          { label: "Counts nodes expanded", pattern: "expanded" },
          { label: "Reconstructs path via parents", pattern: "parent" },
          { label: "Compares path lengths", pattern: "len\\(bfs_path\\)|len\\(dfs_path\\)" }
        ]
      },
      {
        id: "lab3-q2",
        title: "Q2: Cheapest Delivery — UCS with heapq + Node class",
        prompt: "Implement Uniform Cost Search with heapq and a Node class on the Lahore/Islamabad/Multan/Peshawar/Quetta/Karachi weighted graph. Take two cities from the user, find the minimum-cost route, display full route, total cost, and the order cities were expanded.",
        blueprint: [
          "Weighted graph with (neighbor, cost) tuples",
          "Node class (state, parent, cost) with __lt__ for heapq tie-breaking",
          "UCS: heapq priority queue keyed by cost; track best cost per city",
          "Record expansion order; stop when goal pops; reconstruct route"
        ],
        starter: `import heapq

graph = {
    'Lahore': [('Islamabad', 5), ('Multan', 3)],
    'Islamabad': [('Peshawar', 4), ('Karachi', 10)],
    'Multan': [('Karachi', 6), ('Quetta', 8)],
    'Peshawar': [('Karachi', 7)],
    'Quetta': [('Karachi', 4)],
    'Karachi': []
}


class Node:
    def __init__(self, state, parent=None, cost=0):
        self.state = state
        self.parent = parent
        self.cost = cost

    def __lt__(self, other):
        return self.cost < other.cost

# Write UCS below:
`,
        solution: `import heapq

graph = {
    'Lahore': [('Islamabad', 5), ('Multan', 3)],
    'Islamabad': [('Peshawar', 4), ('Karachi', 10)],
    'Multan': [('Karachi', 6), ('Quetta', 8)],
    'Peshawar': [('Karachi', 7)],
    'Quetta': [('Karachi', 4)],
    'Karachi': []
}


def read_line(prompt, default):
    try:
        return input(prompt)
    except EOFError:
        print(f"{prompt}{default}")
        return default


class Node:
    def __init__(self, state, parent=None, cost=0):
        self.state = state
        self.parent = parent
        self.cost = cost

    def __lt__(self, other):
        return self.cost < other.cost


def ucs(graph, start, goal):
    frontier = [(0, Node(start))]
    best = {start: 0}
    expanded_order = []
    while frontier:
        cost, node = heapq.heappop(frontier)
        if cost > best.get(node.state, float("inf")):
            continue
        expanded_order.append(node.state)
        if node.state == goal:
            path, cur = [], node
            while cur is not None:
                path.append(cur.state)
                cur = cur.parent
            return path[::-1], node.cost, expanded_order
        for nb, w in graph[node.state]:
            new_cost = node.cost + w
            if new_cost < best.get(nb, float("inf")):
                best[nb] = new_cost
                heapq.heappush(frontier, (new_cost, Node(nb, node, new_cost)))
    return None, None, expanded_order


start = read_line("Start city: ", "Lahore").strip().capitalize()
goal = read_line("Goal city: ", "Karachi").strip().capitalize()
path, total, order = ucs(graph, start, goal)
print("Route:", " -> ".join(path) if path else "No route")
print("Total cost:", total)
print("Expansion order:", " -> ".join(order))`,
        checks: [
          { label: "Node class with state/parent/cost", pattern: "class Node" },
          { label: "heapq priority queue", pattern: "heapq\\.(heappush|heappop)" },
          { label: "Tracks best-known cost per city", pattern: "best" },
          { label: "Records expansion order", pattern: "expanded_order|expansion" },
          { label: "Reconstructs route via parents", pattern: "parent" }
        ]
      },
      {
        id: "lab3-q3",
        title: "Q3: Puzzle Solver — IDS with graph.txt",
        prompt: "Implement Iterative Deepening Search on the A-I tree (A->B,C; B->D,E; C->F,G; E->H; G->I). Read the graph from graph.txt, build an adjacency list, use a Node class, run depth-limited DFS starting at limit 0 and increasing by 1, take start/goal from the user, and display the depth limit where the goal is found, the path, and nodes explored at each limit.",
        blueprint: [
          "Write graph.txt with tree edges, read it back, build sorted adjacency list",
          "Node class for states; depth-limited DFS with limit parameter + counter",
          "IDS loop: limit = 0, 1, 2, ... until goal found; record per-limit counts",
          "Print found depth limit, path, and per-limit exploration counts"
        ],
        starter: `# Lab 3 Q3 — IDS Puzzle Solver
# Creates/reads graph.txt with edges: A B, A C, B D, B E, C F, C G, E H, G I

`,
        solution: `def read_line(prompt, default):
    try:
        return input(prompt)
    except EOFError:
        print(f"{prompt}{default}")
        return default


class Node:
    def __init__(self, state, parent=None):
        self.state = state
        self.parent = parent


with open("graph.txt", "w") as f:
    f.write("A B\\nA C\\nB D\\nB E\\nC F\\nC G\\nE H\\nG I\\n")

graph = {}
with open("graph.txt") as f:
    for line in f:
        u, v = line.split()
        graph.setdefault(u, []).append(v)
        graph.setdefault(v, [])

for node in list(graph):
    graph[node] = sorted(graph[node])


def dls(node, goal, limit, counter):
    counter[0] += 1
    if node.state == goal:
        return node
    if limit == 0:
        return None
    for nb in graph[node.state]:
        result = dls(Node(nb, node), goal, limit - 1, counter)
        if result is not None:
            return result
    return None


def ids(start, goal):
    limit = 0
    counts = []
    while limit <= len(graph):
        counter = [0]
        result = dls(Node(start), goal, limit, counter)
        counts.append((limit, counter[0]))
        if result is not None:
            path, cur = [], result
            while cur is not None:
                path.append(cur.state)
                cur = cur.parent
            return path[::-1], limit, counts
        limit += 1
    return None, None, counts


start = read_line("Start node: ", "A").strip().upper()
goal = read_line("Goal node: ", "I").strip().upper()
path, found_limit, counts = ids(start, goal)
print("Depth limit where goal found:", found_limit)
print("Path:", " -> ".join(path) if path else "Not found")
print("Nodes explored per depth limit:", counts)`,
        checks: [
          { label: "Reads graph from graph.txt", pattern: "graph\\.txt" },
          { label: "Builds adjacency list", pattern: "setdefault|append" },
          { label: "Node class for states", pattern: "class Node" },
          { label: "Depth-limited DFS with limit", pattern: "limit" },
          { label: "IDS increases limit from 0", pattern: "limit \\+= 1|limit = 0" },
          { label: "Reports per-limit node counts", pattern: "counts|counter" }
        ]
      }
    ]
  },
  {
    id: "lab-4",
    badge: "Lab 4 • AL-2002",
    title: "Informed Search: Greedy Best-First & A*",
    subtitle: "Heuristics that guide the search — h(n), f(n) = g(n) + h(n), priority queues, and the manual's GBFS graph plus A* grid robot.",
    sourceFile: "Lab Manual 04 (PDF)",
    concepts: [
      {
        heading: "1. What Is a Heuristic? (Manual Part 1.1)",
        bullets: [
          "A heuristic `h(n)` **estimates** the remaining cost from node `n` to the goal.",
          "Examples: straight-line distance for maps, misplaced tiles for 8-puzzle, **Manhattan distance** `|x1-x2| + |y1-y2|` for 4-way grid movement."
        ]
      },
      {
        heading: "2. Greedy Best-First Search vs A* (Manual Part 1.2)",
        table: {
          headers: ["Algorithm", "Evaluation f(n)", "Optimal?", "Complete?", "Memory"],
          rows: [
            ["Greedy BFS (GBFS)", "h(n) only", "No", "No", "Low"],
            ["A*", "g(n) + h(n)", "Yes (admissible h)", "Yes", "High"]
          ]
        },
        bullets: [
          "`g(n)` = actual cost from start; `h(n)` = estimated cost to goal; `f(n) = g(n) + h(n)`.",
          "GBFS chases `h(n)` only and ignores cost so far; A* balances `g(n) + h(n)` and is optimal when `h` never overestimates."
        ]
      },
      {
        heading: "3. A* on a Grid: Parents, Manhattan Distance, Reconstruction",
        bullets: [
          "Move 4-directionally; avoid blocked cells (`1`). Store each cell's **parent** to reconstruct the path.",
          "Print `g(n), h(n), f(n)` per expanded cell, draw `*` on the grid path, print total cost or `No path exists.`"
        ]
      }
    ],
    quiz: [
      {
        q: "GBFS selects the next node using:",
        options: ["f(n) = g(n) + h(n)", "h(n) only", "g(n) only", "Depth"],
        answer: 1,
        explain: "Greedy Best-First Search expands the node with the smallest heuristic value."
      },
      {
        q: "In A*, what is f(n)?",
        options: ["h(n) - g(n)", "g(n) + h(n)", "g(n) * h(n)", "h(n) / g(n)"],
        answer: 1,
        explain: "f(n) = g(n) + h(n): actual cost so far plus estimated remaining cost."
      },
      {
        q: "Manhattan distance between (0,0) and (3,4) is:",
        options: ["5", "7", "12", "25"],
        answer: 1,
        explain: "|0-3| + |0-4| = 3 + 4 = 7."
      },
      {
        q: "Why store parents in A*?",
        options: [
          "To sort the frontier",
          "To reconstruct the final path from goal back to start",
          "To compute the heuristic",
          "To avoid priority queues"
        ],
        answer: 1,
        explain: "Parent pointers let you walk from G back to S."
      },
      {
        q: "A* is optimal when the heuristic is:",
        options: ["Inadmissible", "Admissible (never overestimates)", "Random", "Zero everywhere"],
        answer: 1,
        explain: "An admissible heuristic never overestimates the true remaining cost."
      }
    ],
    drill: {
      title: "A* core: f(n) = g(n) + h(n) with a priority queue",
      prompt: "Fill in the 2 blanks to complete the A* expansion step.",
      template: `import heapq

def manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

def astar(grid, start, goal):
    pq = [(0, start)]
    g_score = {start: 0}
    while pq:
        f, node = heapq.___(pq)
        if node == goal:
            return node
        for nb in neighbors(node):
            ng = g_score[node] + 1
            if ng < g_score.get(nb, float("inf")):
                g_score[nb] = ng
                h = manhattan(nb, goal)
                heapq.heappush(pq, (ng + ___, nb))`,
      blanks: [
        { id: 0, answer: "heappop", accept: ["heappop"], hint: "Pop the smallest f(n)" },
        { id: 1, answer: "h", accept: ["h"], hint: "f = g + h" }
      ]
    },
    exercises: [
      {
        id: "lab4-q1",
        title: "Q1: Greedy Best-First Search on the A–G Graph",
        prompt: "Implement GBFS with a priority queue on the manual's graph (A-B-D-G, A-C-E-G, and B-E) with heuristic {'A':6,'B':4,'C':5,'D':2,'E':1,'G':0}. Use only h(n), display expansion order, final path A->G, each expanded node's heuristic value, and the total expanded count.",
        blueprint: [
          "Represent the undirected graph as an adjacency dict",
          "Priority queue keyed by h(n) only",
          "Track visited set + expansion order + per-node h values",
          "Stop when G pops; reconstruct path via parents"
        ],
        starter: `import heapq

graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'E'],
    'D': ['B', 'G'],
    'E': ['B', 'C', 'G'],
    'G': ['D', 'E'],
}
heuristic = {'A': 6, 'B': 4, 'C': 5, 'D': 2, 'E': 1, 'G': 0}

# Write GBFS below:
`,
        solution: `import heapq

graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'E'],
    'D': ['B', 'G'],
    'E': ['B', 'C', 'G'],
    'G': ['D', 'E'],
}
heuristic = {'A': 6, 'B': 4, 'C': 5, 'D': 2, 'E': 1, 'G': 0}


def gbfs(graph, start, goal):
    pq = [(heuristic[start], start)]
    visited = set()
    parent = {start: None}
    expanded = []
    while pq:
        h, node = heapq.heappop(pq)
        if node in visited:
            continue
        visited.add(node)
        expanded.append((node, h))
        if node == goal:
            path, cur = [], node
            while cur is not None:
                path.append(cur)
                cur = parent[cur]
            return path[::-1], expanded
        for nb in graph[node]:
            if nb not in visited and nb not in parent:
                parent[nb] = node
                heapq.heappush(pq, (heuristic[nb], nb))
    return None, expanded


path, expanded = gbfs(graph, 'A', 'G')
print("Expansion order (node, h(n)):", expanded)
print("Final path:", " -> ".join(path) if path else "No path")
print("Total expanded nodes:", len(expanded))`,
        checks: [
          { label: "Priority queue keyed by h(n)", pattern: "heapq\\.(heappush|heappop)" },
          { label: "Uses heuristic dict values", pattern: "heuristic\\[" },
          { label: "Tracks expansion order + h values", pattern: "expanded" },
          { label: "Reconstructs path via parents", pattern: "parent" },
          { label: "Counts expanded nodes", pattern: "len\\(expanded\\)" }
        ]
      },
      {
        id: "lab4-q2",
        title: "Q2: A* Grid Robot with Manhattan Heuristic",
        prompt: "Implement A* for a robot on the 5x5 grid (S at (0,0), G at (4,4), 1 = blocked). Move 4-directionally, use Manhattan h(n), f(n)=g(n)+h(n) with a priority queue, store parents, print g/h/f for every expanded cell, draw the path with *, print total path cost or 'No path exists.' Extra challenge: compare expanded nodes against GBFS.",
        blueprint: [
          "Locate S and G; neighbors() = 4-directional, in-bounds, != '1'",
          "A*: pq of (f, cell), g_score dict, parent dict, expanded log",
          "Reconstruct path; draw grid with * on path cells; handle no-path case",
          "Compare node expansions of A* vs GBFS"
        ],
        starter: `import heapq

grid = [
    ['S', '0', '0', '1', '0'],
    ['0', '1', '0', '1', '0'],
    ['0', '0', '0', '0', '0'],
    ['1', '1', '1', '0', '0'],
    ['0', '0', '0', '0', 'G'],
]

# Write A* below:
`,
        solution: `import heapq


def find(grid, target):
    for r, row in enumerate(grid):
        for c, cell in enumerate(row):
            if cell == target:
                return (r, c)
    return None


def neighbors(grid, cell):
    r, c = cell
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] != '1':
            yield (nr, nc)


def manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def search(grid, start, goal, use_g=True):
    pq = [(manhattan(start, goal), start)]
    g_score = {start: 0}
    parent = {start: None}
    expanded = []
    closed = set()
    while pq:
        f, node = heapq.heappop(pq)
        if node in closed:
            continue
        closed.add(node)
        g = g_score[node]
        h = manhattan(node, goal)
        expanded.append((node, g, h, g + h))
        if node == goal:
            path, cur = [], node
            while cur is not None:
                path.append(cur)
                cur = parent[cur]
            return path[::-1], expanded
        for nb in neighbors(grid, node):
            ng = g + 1
            if ng < g_score.get(nb, float("inf")):
                g_score[nb] = ng
                parent[nb] = node
                priority = ng + manhattan(nb, goal) if use_g else manhattan(nb, goal)
                heapq.heappush(pq, (priority, nb))
    return None, expanded


grid = [
    ['S', '0', '0', '1', '0'],
    ['0', '1', '0', '1', '0'],
    ['0', '0', '0', '0', '0'],
    ['1', '1', '1', '0', '0'],
    ['0', '0', '0', '0', 'G'],
]
start, goal = find(grid, 'S'), find(grid, 'G')

path, expanded = search(grid, start, goal, use_g=True)
print("Expanded Node    g(n)    h(n)    f(n)")
for cell, g, h, f in expanded:
    print(f"{str(cell):<16} {g:<7} {h:<7} {f}")

if path is None:
    print("No path exists.")
else:
    print("\\nFinal Path:")
    path_set = set(path)
    for r, row in enumerate(grid):
        out = ['*' if (r, c) in path_set and cell not in ('S', 'G') else cell for c, cell in enumerate(row)]
        print(' '.join(out))
    print(f"\\nTotal Path Cost: {len(path) - 1}")

_, exp_gbfs = search(grid, start, goal, use_g=False)
print(f"\\nA* expanded {len(expanded)} nodes; GBFS expanded {len(exp_gbfs)} nodes.")
print("Fewer expansions:", "A*" if len(expanded) <= len(exp_gbfs) else "GBFS")`,
        checks: [
          { label: "Manhattan heuristic", pattern: "abs\\(.*-.*\\).*abs|manhattan" },
          { label: "f(n) = g(n) + h(n)", pattern: "g \\+ h|ng \\+ manhattan|g_score.*\\+" },
          { label: "Priority queue for smallest f", pattern: "heapq\\.(heappush|heappop)" },
          { label: "Parent storage for reconstruction", pattern: "parent" },
          { label: "Prints g/h/f per expanded cell", pattern: "expanded" },
          { label: "Draws path with * and prints cost", pattern: "\\*|Total Path Cost" },
          { label: "Handles no-path case", pattern: "No path exists" }
        ]
      }
    ]
  },
  {
    id: "lab-5",
    badge: "Lab 5 • AL-2002",
    title: "Game Playing: Minimax & Alpha-Beta Pruning",
    subtitle: "MAX vs MIN, utility functions, recursive minimax on Tic-Tac-Toe, and alpha-beta pruning that skips branches without changing the result.",
    sourceFile: "Lab Manual 05 (PDF)",
    concepts: [
      {
        heading: "1. Game Playing in AI (Manual Part 1)",
        bullets: [
          "Classical AI games are **two-player, turn-based, zero-sum**: MAX tries to maximize utility, MIN tries to minimize it.",
          "A **terminal state** ends the game; the **utility function** scores outcomes (e.g. X wins `+1`, O wins `-1`, draw `0`)."
        ]
      },
      {
        heading: "2. Minimax: Assume Optimal Opponents (Manual Part 3)",
        bullets: [
          "At **MAX nodes** take `max(children)`; at **MIN nodes** take `min(children)`; terminal states return `utility`.",
          "The root selects the move with the highest backed-up utility."
        ],
        code: `def minimax(board, is_max):
    if is_terminal(board):
        return utility(board)
    if is_max:
        return max(minimax(make_move(board, m), False) for m in moves(board))
    return min(minimax(make_move(board, m), True) for m in moves(board))`
      },
      {
        heading: "3. Alpha-Beta Pruning: Same Answer, Fewer Nodes (Manual Part 4)",
        bullets: [
          "Keep `alpha` (best MAX guarantee, initially `-inf`) and `beta` (best MIN guarantee, initially `+inf`).",
          "Update `alpha = max(alpha, best)` at MAX nodes and `beta = min(beta, best)` at MIN nodes. Whenever `alpha >= beta`, **prune** remaining children.",
          "Notice in the Lab 5 Q2 tree (`C=[3,5], D=[6,9], E=[1,2], F=[7,4], G=[8,3], H=[5,6]`): leaf `9` under `D` and leaf `3` under `G` are pruned! Optimal utility = `6`, Best first move = `B`."
        ]
      }
    ],
    quiz: [
      {
        q: "In minimax, MAX nodes choose:",
        options: ["The minimum child value", "The maximum child value", "A random child", "The first child"],
        answer: 1,
        explain: "MAX maximizes utility; MIN minimizes it."
      },
      {
        q: "Alpha-beta pruning stops exploring remaining children when:",
        options: ["alpha >= beta", "depth == 0", "The board is full", "alpha < beta"],
        answer: 0,
        explain: "Once alpha >= beta, remaining children cannot change the backed-up decision."
      },
      {
        q: "Does alpha-beta pruning change the minimax result?",
        options: ["Yes, it approximates", "No — the result is identical, only fewer nodes are visited", "Only for MAX nodes", "Only at the root"],
        answer: 1,
        explain: "Pruning skips branches that provably cannot affect the outcome."
      },
      {
        q: "The utility function in the Tic-Tac-Toe lab assigns:",
        options: ["X win +1, O win -1, draw 0", "X win -1, O win +1", "All outcomes 0", "Random values"],
        answer: 0,
        explain: "From MAX's (X's) perspective: win +1, loss -1, draw 0."
      },
      {
        q: "Minimax recursion stops when:",
        options: ["Depth reaches 0", "A terminal state is reached", "All moves are tried once", "The root is reached"],
        answer: 1,
        explain: "Terminal states return their utility directly."
      }
    ],
    drill: {
      title: "Minimax core: max at MAX, min at MIN",
      prompt: "Fill in the 2 blanks to complete the minimax recursion.",
      template: `def minimax(state, is_max):
    if is_terminal(state):
        return utility(state)
    if is_max:
        return ___(minimax(make_move(state, m), False) for m in moves(state))
    return ___(minimax(make_move(state, m), True) for m in moves(state))`,
      blanks: [
        { id: 0, answer: "max", accept: ["max"], hint: "MAX takes the best" },
        { id: 1, answer: "min", accept: ["min"], hint: "MIN takes the worst for MAX" }
      ]
    },
    exercises: [
      {
        id: "lab5-q1",
        title: "Q1: AI Tic-Tac-Toe — Minimax Best Move",
        prompt: "Computer is X (MAX), human is O (MIN), utility X win +1 / O win -1 / draw 0. Board: X O X / O X _ / _ _ O. Write display_board(), is_terminal(), get_possible_moves(), make_move(), minimax(), find_best_move(); evaluate every MAX move recursively and display the best move with its utility.",
        blueprint: [
          "Represent board as 3x3 list; display_board prints it",
          "is_terminal + utility (+1 / -1 / 0)",
          "get_possible_moves + make_move",
          "Recursive minimax(board, is_max) + find_best_move(board)"
        ],
        starter: `board = [
    ['X', 'O', 'X'],
    ['O', 'X', ' '],
    [' ', ' ', 'O'],
]

# Write display_board, is_terminal, get_possible_moves,
# make_move, minimax, find_best_move below:
`,
        solution: `board = [
    ['X', 'O', 'X'],
    ['O', 'X', ' '],
    [' ', ' ', 'O'],
]


def display_board(b):
    for row in b:
        print(' | '.join(row))
        print('---+---+---')


def winner(b):
    lines = [b[0], b[1], b[2],
             [b[0][0], b[1][0], b[2][0]],
             [b[0][1], b[1][1], b[2][1]],
             [b[0][2], b[1][2], b[2][2]],
             [b[0][0], b[1][1], b[2][2]],
             [b[0][2], b[1][1], b[2][0]]]
    for line in lines:
        if line[0] != ' ' and line[0] == line[1] == line[2]:
            return line[0]
    return None


def is_terminal(b):
    return winner(b) is not None or all(cell != ' ' for row in b for cell in row)


def utility(b):
    w = winner(b)
    if w == 'X':
        return 1
    if w == 'O':
        return -1
    return 0


def get_possible_moves(b):
    return [(r, c) for r in range(3) for c in range(3) if b[r][c] == ' ']


def make_move(b, move, player):
    new_b = [row[:] for row in b]
    new_b[move[0]][move[1]] = player
    return new_b


def minimax(b, is_max):
    if is_terminal(b):
        return utility(b)
    if is_max:
        return max(minimax(make_move(b, m, 'X'), False) for m in get_possible_moves(b))
    return min(minimax(make_move(b, m, 'O'), True) for m in get_possible_moves(b))


def find_best_move(b):
    best_val, best_move = -float('inf'), None
    for m in get_possible_moves(b):
        val = minimax(make_move(b, m, 'X'), False)
        if val > best_val:
            best_val, best_move = val, m
    return best_move, best_val


print("Current board:")
display_board(board)
move, val = find_best_move(board)
print(f"Best move for X (MAX): {move} with utility {val}")`,
        checks: [
          { label: "Board representation + display", pattern: "display_board" },
          { label: "Terminal + utility (+1/-1/0)", pattern: "is_terminal|utility" },
          { label: "Move generation + make_move", pattern: "get_possible_moves|make_move" },
          { label: "Recursive minimax with max/min", pattern: "def minimax" },
          { label: "find_best_move selects highest utility", pattern: "find_best_move" }
        ]
      },
      {
        id: "lab5-q2",
        title: "Q2: Alpha-Beta Pruning on the Strategy Game Tree",
        prompt: "Implement Alpha-Beta Pruning on the manual's tree (MAX root -> MIN A,B -> MAX C..H -> leaves 3,5, 6,9, 1,2, 7,4, 8,3, 5,6). Maintain alpha/beta from -inf/+inf, update alpha at MAX and beta at MIN, prune when alpha >= beta, print visited nodes with alpha/beta, pruned nodes, optimal utility, best first move, total visited and total pruned.",
        blueprint: [
          "Encode tree with named children down to individual integer leaves",
          "Single-pass alphabeta(node, alpha, beta, is_max, name): update alpha/beta, prune remaining children when alpha >= beta",
          "Log visited nodes with alpha/beta; log PRUNED subtrees/leaves",
          "Track best first move directly at root; print utility, best move, visited, pruned"
        ],
        starter: `tree = {
    'A': {'C': [3, 5], 'D': [6, 9], 'E': [1, 2]},
    'B': {'F': [7, 4], 'G': [8, 3], 'H': [5, 6]},
}

# Write single-pass alpha-beta pruning below:
`,
        solution: `tree = {
    'A': {'C': [3, 5], 'D': [6, 9], 'E': [1, 2]},
    'B': {'F': [7, 4], 'G': [8, 3], 'H': [5, 6]},
}

visited = 0
pruned = 0


def children_of(node):
    if isinstance(node, dict):
        return list(node.items())
    return [(f"leaf({v})", v) for v in node]


def alphabeta(node, alpha, beta, is_max, name="root"):
    global visited, pruned
    visited += 1
    print(f"Node visited: {name} | Alpha: {alpha} | Beta: {beta}")

    if isinstance(node, int):
        return node

    best_child = None
    if is_max:
        best = -float('inf')
        for idx, (child_name, child) in enumerate(children_of(node)):
            if alpha >= beta:
                for skipped_name, _ in children_of(node)[idx:]:
                    pruned += 1
                    print(f"PRUNED: {skipped_name} under {name}")
                break
            val = alphabeta(child, alpha, beta, False, child_name)
            if val > best:
                best, best_child = val, child_name
            alpha = max(alpha, best)
        return (best, best_child) if name == "root" else best
    else:
        best = float('inf')
        for idx, (child_name, child) in enumerate(children_of(node)):
            if alpha >= beta:
                for skipped_name, _ in children_of(node)[idx:]:
                    pruned += 1
                    print(f"PRUNED: {skipped_name} under {name}")
                break
            val = alphabeta(child, alpha, beta, True, child_name)
            best = min(best, val)
            beta = min(beta, best)
        return best


optimal, best_move = alphabeta(tree, -float('inf'), float('inf'), True, "root")
print(f"\\nOptimal Utility = {optimal}")
print(f"Best First Move = {best_move}")
print(f"Total Nodes Visited = {visited}")
print(f"Total Nodes Pruned = {pruned}")`,
        checks: [
          { label: "Maintains alpha and beta", pattern: "alpha.*beta|beta.*alpha" },
          { label: "Updates alpha at MAX, beta at MIN", pattern: "alpha = max|beta = min" },
          { label: "Prunes when alpha >= beta", pattern: "alpha >= beta" },
          { label: "Logs visited nodes with bounds", pattern: "Node visited" },
          { label: "Reports utility, best move, visited/pruned counts", pattern: "Optimal Utility|Best First Move|Pruned" }
        ]
      }
    ]
  },
  {
    id: "lab-6",
    badge: "Lab 6 • AL-2002",
    title: "Hill Climbing: Simple, Steepest-Ascent & Stochastic",
    subtitle: "Local search on grids — climb uphill greedily, compare three strategies, and escape local optima, plateaus and ridges with random restarts.",
    sourceFile: "Lab Manual 06 (PDF)",
    concepts: [
      {
        heading: "1. Local Search & Hill Climbing (Manual Part 1)",
        bullets: [
          "Local search keeps **only the current state** in memory and continuously moves in the direction of **increasing value** (or **decreasing cost**).",
          "Limitations: can get trapped at **local optima** (better than neighbors, not global best), **plateaus** (flat regions with equal values), and **ridges** (narrow diagonal paths unreachable via 4-way greedy moves)."
        ]
      },
      {
        heading: "2. Three Strategies Compared",
        table: {
          headers: ["Strategy", "How it picks the next cell", "Character"],
          rows: [
            ["Simple Hill Climbing", "First neighbor in scan order that improves", "Fast, order-dependent"],
            ["Steepest-Ascent", "Best of ALL improving neighbors", "Greedy, evaluates all neighbors"],
            ["Stochastic", "Random choice among improving neighbors", "Exploratory, varies by run"]
          ]
        },
        bullets: [
          "4-directional moves only (up/down/left/right); never leave the matrix."
        ]
      },
      {
        heading: "3. Random-Restart Hill Climbing (Escaping Local Optima)",
        bullets: [
          "When stuck at a local optimum or plateau, **restart from another random valid cell** and climb again.",
          "In Q2 (the 6x6 rescue building with `X` obstacles), cell numbers represent **remaining cost/distance toward G=0** — move downhill toward `G`, restarting on failure, and keep the best path found."
        ]
      }
    ],
    quiz: [
      {
        q: "Hill Climbing stops when:",
        options: [
          "The goal is reached",
          "No neighboring cell improves the current state (local optimum)",
          "All cells are visited",
          "The matrix is exhausted"
        ],
        answer: 1,
        explain: "Greedy hill climbing stops once no neighbor is better."
      },
      {
        q: "Steepest-ascent hill climbing differs from simple hill climbing because it:",
        options: [
          "Moves randomly",
          "Examines all neighbors and moves to the best one",
          "Moves diagonally",
          "Uses a heuristic function"
        ],
        answer: 1,
        explain: "Steepest-ascent evaluates every valid neighbor and chooses the best improvement."
      },
      {
        q: "Stochastic hill climbing picks the next cell by:",
        options: [
          "Always the first better neighbor",
          "Always the best neighbor",
          "Randomly among all improving neighbors",
          "The worst neighbor"
        ],
        answer: 2,
        explain: "Stochastic chooses randomly among improving neighbors — exact paths vary."
      },
      {
        q: "Random-restart hill climbing solves the problem of:",
        options: [
          "Slow Python loops",
          "Getting stuck at local optima / plateaus",
          "Blocked cells",
          "Large matrices"
        ],
        answer: 1,
        explain: "Restarting from random positions gives fresh chances to reach the global optimum or goal."
      },
      {
        q: "In the rescue-robot lab, what does X represent?",
        options: ["The goal", "A blocked area", "The start", "A higher value"],
        answer: 1,
        explain: "X cells are obstacles the robot cannot enter."
      }
    ],
    drill: {
      title: "Hill climbing core: neighbors + uphill check",
      prompt: "Fill in the blank to test whether a neighbor improves the current cell.",
      template: `def neighbors(grid, r, c):
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]):
            yield (nr, nc)

def is_uphill(grid, cur, nb):
    return grid[nb[0]][nb[1]] > ___`,
      blanks: [
        { id: 0, answer: "grid[cur[0]][cur[1]]", accept: ["grid[cur[0]][cur[1]]"], hint: "Current cell's value" }
      ]
    },
    exercises: [
      {
        id: "lab6-q1",
        title: "Q1: Three Hill Climbing Strategies on the 5x5 Grid",
        prompt: "Implement Simple, Steepest-Ascent, and Stochastic Hill Climbing on the manual's 5x5 reward matrix (S at (0,0)). Print each strategy's path, final position, final value, total moves, and stop condition.",
        blueprint: [
          "Parse matrix; locate S",
          "neighbors(): 4-directional, in-bounds",
          "Simple: first better neighbor; Steepest: best better neighbor; Stochastic: random better neighbor",
          "Stop when no better neighbor exists; print path, final pos, value, moves"
        ],
        starter: `import random

grid = [
    ['S', 4, 5, 3, 2],
    [3, 6, 7, 4, 1],
    [2, 5, 8, 6, 3],
    [4, 7, 9, 10, 5],
    [1, 3, 6, 8, 7],
]

# Write the three strategies below:
`,
        solution: `import random

grid = [
    ['S', 4, 5, 3, 2],
    [3, 6, 7, 4, 1],
    [2, 5, 8, 6, 3],
    [4, 7, 9, 10, 5],
    [1, 3, 6, 8, 7],
]


def value(cell):
    return 0 if grid[cell[0]][cell[1]] == 'S' else grid[cell[0]][cell[1]]


def neighbors(cell):
    r, c = cell
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]):
            yield (nr, nc)


def climb(start, pick):
    path, cur = [start], start
    while True:
        better = [nb for nb in neighbors(cur) if value(nb) > value(cur)]
        if not better:
            return path, cur, value(cur), len(path) - 1
        cur = pick(better)
        path.append(cur)


def simple_pick(better):
    return better[0]


def steepest_pick(better):
    return max(better, key=value)


def stochastic_pick(better):
    return random.choice(better)


start = (0, 0)
for name, pick in [("SIMPLE HILL CLIMBING", simple_pick),
                   ("STEEPEST-ASCENT HILL CLIMBING", steepest_pick),
                   ("STOCHASTIC HILL CLIMBING", stochastic_pick)]:
    path, final, val, moves = climb(start, pick)
    print(f"========== {name} ==========")
    print("Path:", " -> ".join(str(p) for p in path))
    print(f"Final Position: {final}")
    print(f"Final Value: {val}")
    print(f"Total Moves: {moves}")
    print("Stopped: no better neighboring cell exists.")`,
        checks: [
          { label: "4-directional neighbors, in-bounds", pattern: "0 <= nr|0 <= nc" },
          { label: "Simple: first better neighbor", pattern: "better\\[0\\]" },
          { label: "Steepest: best of all better", pattern: "max\\(better" },
          { label: "Stochastic: random choice", pattern: "random\\.choice" },
          { label: "Stops when no better neighbor", pattern: "if not better" },
          { label: "Prints path, final, value, moves", pattern: "Total Moves|Final Value" }
        ]
      },
      {
        id: "lab6-q2",
        title: "Q2: Rescue Robot — Random-Restart Hill Climbing",
        prompt: "Implement Random-Restart Hill Climbing on the 6x6 building matrix (S start, G victim at cost 0, X blocked, numbers = descending cost toward victim). Run hill climbing from S; if stuck, restart from random valid cells for Restarts=5; store the best path; display per-restart results, best path, length, and 'Goal Reached Successfully!' when G is reached.",
        blueprint: [
          "Identify S, G, X cells; define cost (G=0, S=9, numbers as given)",
          "Hill climb downhill (cost <= cur, unvisited in current climb) toward G avoiding X",
          "Detect stuck vs goal reached; run Restarts=5 from random valid cells",
          "Keep best (shortest) successful path; print per-restart outcome + best path"
        ],
        starter: `import random

grid = [
    ['S', 8, 7, 'X', 5, 4],
    [7, 6, 5, 'X', 4, 3],
    ['X', 5, 'X', 'X', 3, 2],
    [4, 4, 3, 2, 2, 1],
    [3, 'X', 'X', 1, 'X', 0],
    [2, 1, 1, 1, 1, 'G'],
]
RESTARTS = 5

# Write random-restart hill climbing below:
`,
        solution: `import random

grid = [
    ['S', 8, 7, 'X', 5, 4],
    [7, 6, 5, 'X', 4, 3],
    ['X', 5, 'X', 'X', 3, 2],
    [4, 4, 3, 2, 2, 1],
    [3, 'X', 'X', 1, 'X', 0],
    [2, 1, 1, 1, 1, 'G'],
]
RESTARTS = 5


def find(target):
    for r, row in enumerate(grid):
        for c, cell in enumerate(row):
            if cell == target:
                return (r, c)


def is_blocked(cell):
    return grid[cell[0]][cell[1]] == 'X'


def cost(cell):
    v = grid[cell[0]][cell[1]]
    return 0 if v == 'G' else (9 if v == 'S' else v)


def neighbors(cell):
    r, c = cell
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and not is_blocked((nr, nc)):
            yield (nr, nc)


def hill_climb(start, goal):
    path = [start]
    visited = {start}
    cur = start
    while cur != goal:
        nbs = [nb for nb in neighbors(cur) if nb not in visited and cost(nb) <= cost(cur)]
        if not nbs:
            return path, False
        best_cost = min(cost(nb) for nb in nbs)
        best_nbs = [nb for nb in nbs if cost(nb) == best_cost]
        cur = random.choice(best_nbs)
        visited.add(cur)
        path.append(cur)
    return path, True


start, goal = find('S'), find('G')
valid_starts = [(r, c) for r in range(len(grid)) for c in range(len(grid[0]))
                if not is_blocked((r, c)) and (r, c) != goal]

best_path = None
path, ok = hill_climb(start, goal)
print("Initial Hill Climbing:")
print("Result:", "Goal Reached" if ok else "Stuck at Local Optimum")
if ok:
    best_path = path

for i in range(1, RESTARTS + 1):
    s = random.choice(valid_starts)
    path, ok = hill_climb(s, goal)
    print(f"Random Restart {i} from {s}:")
    print("Result:", "Goal Reached" if ok else "Stuck")
    if ok:
        print(f"Steps: {len(path) - 1}")
        if best_path is None or len(path) < len(best_path):
            best_path = path

if best_path:
    print("\\nBest Path Found:")
    print(" -> ".join(str(p) for p in best_path))
    print(f"Best Path Length: {len(best_path) - 1} steps")
    print("Goal Reached Successfully!")
else:
    print("Goal not reached in any restart.")`,
        checks: [
          { label: "Identifies S, G, X", pattern: "find\\('S'\\)|find\\('G'\\)|is_blocked" },
          { label: "Hill climbs avoiding X", pattern: "is_blocked|== 'X'" },
          { label: "Random restarts loop", pattern: "RESTARTS|random\\.choice\\(valid" },
          { label: "Detects stuck vs goal", pattern: "Stuck|Goal Reached" },
          { label: "Keeps best path", pattern: "best_path" }
        ]
      }
    ]
  },
  {
    id: "lab-7",
    badge: "Lab 7 • AL-2002",
    title: "Genetic Algorithm (Version 1): Population, Fitness, Crossover & Mutation",
    subtitle: "Evolutionary search from scratch — random populations, fitness evaluation, selection, crossover and mutation (equation solving, TSP, timetabling, knapsack).",
    sourceFile: "Lab Manual 07 v1 (PDF)",
    concepts: [
      {
        heading: "1. Genetic Algorithms: Evolution as Search (Manual Part 1)",
        bullets: [
          "A GA optimizes complex problems using evolutionary biology ideas: **population, fitness, selection, crossover (recombination), mutation**.",
          "Worked example in the manual: solving `6x^3 + 9y^2 + 90z = 25` by minimizing `|6x^3 + 9y^2 + 90z - 25|` (alongside classic **Knapsack** and **8-Queen** problems).",
          "Each generation: evaluate fitness -> select parents -> crossover -> mutate -> repeat until max generations or target fitness."
        ]
      },
      {
        heading: "2. Population, Fitness & Selection (Manual Sections 1.2–1.3)",
        bullets: [
          "**Chromosome**: permutation of cities for TSP, slot assignment for timetabling, or 0/1 vector for knapsack.",
          "**Fitness**: higher means better (`1 / distance` for TSP, `1 / (1 + conflicts)` for timetabling, `value - penalty` for overweight knapsack).",
          "**Elitism** keeps the best-so-far solution across generations so good genes are never accidentally lost."
        ]
      },
      {
        heading: "3. Crossover & Mutation (Manual Sections 1.4–1.5)",
        bullets: [
          "**Crossover**: combine two parents into children (order crossover for permutations so no city repeats; single-point slice for lists/binary vectors).",
          "**Mutation**: randomly alter genes at a small `MUTATION_RATE` (e.g. `0.1`) to preserve diversity."
        ],
        code: `def crossover(p1, p2):
    cut = random.randint(1, len(p1) - 1)
    return p1[:cut] + p2[cut:], p2[:cut] + p1[cut:]

def mutate(chrom, rate=0.1):
    return [1 - g if random.random() < rate else g for g in chrom]`
      }
    ],
    quiz: [
      {
        q: "A genetic algorithm starts with:",
        options: [
          "The optimal solution",
          "A population of randomly generated individuals",
          "A single hand-crafted solution",
          "An empty population"
        ],
        answer: 1,
        explain: "GAs begin from random individuals and evolve them over generations."
      },
      {
        q: "What does the fitness function do?",
        options: [
          "Creates new individuals",
          "Scores how good each candidate solution is",
          "Stops the algorithm",
          "Sorts the population alphabetically"
        ],
        answer: 1,
        explain: "Fitness measures solution quality so selection can prefer better individuals."
      },
      {
        q: "Crossover is used to:",
        options: [
          "Randomly flip genes",
          "Combine parts of two parents into children",
          "Evaluate fitness",
          "Delete the worst individuals"
        ],
        answer: 1,
        explain: "Crossover recombines parent chromosomes so children inherit building blocks from both."
      },
      {
        q: "Mutation with a small rate (e.g. 0.1) helps by:",
        options: [
          "Guaranteeing optimality",
          "Maintaining diversity and escaping local optima",
          "Speeding up fitness evaluation",
          "Removing duplicates"
        ],
        answer: 1,
        explain: "Random gene changes keep the population diverse."
      },
      {
        q: "In the knapsack GA, a chromosome gene of 1 means:",
        options: ["Product is heavier", "Product is selected", "Product is discarded", "Fitness is zero"],
        answer: 1,
        explain: "Binary encoding: 1 = product selected, 0 = not selected."
      }
    ],
    drill: {
      title: "GA loop skeleton: fitness, select, crossover, mutate",
      prompt: "Fill in the blank to pick the fittest individual after each generation.",
      template: `population = [random_route() for _ in range(POP_SIZE)]

for gen in range(GENERATIONS):
    fitnesses = [fitness(ind) for ind in population]
    parents = select(population, fitnesses)
    children = []
    for i in range(0, len(parents), 2):
        c1, c2 = crossover(parents[i], parents[i + 1])
        children.append(mutate(c1, MUTATION_RATE))
        children.append(mutate(c2, MUTATION_RATE))
    population = children
    best = max(population, key=___)`,
      blanks: [
        { id: 0, answer: "fitness", accept: ["fitness"], hint: "Track the fittest individual" }
      ]
    },
    exercises: [
      {
        id: "lab7-q1",
        title: "Q1: Shortest Delivery Route — GA on TSP (5 Locations)",
        prompt: "Find the shortest route visiting A-E exactly once using the manual's distance matrix. Generate a random population of routes, compute distance, fitness preferring shorter routes, select parents, order-crossover, swap mutation, evolve for 20 generations (with elitism), and display best route and distance (optimal: 20).",
        blueprint: [
          "Encode 5x5 distance matrix; route = permutation of A..E",
          "route_distance() + fitness = 1 / route_distance()",
          "Roulette selection, order crossover (valid permutations), swap mutation",
          "Track best_overall across generations; print route + Minimum Distance"
        ],
        starter: `import random

dist = {
    'A': {'A': 0, 'B': 4, 'C': 7, 'D': 3, 'E': 6},
    'B': {'A': 4, 'B': 0, 'C': 5, 'D': 8, 'E': 2},
    'C': {'A': 7, 'B': 5, 'C': 0, 'D': 6, 'E': 4},
    'D': {'A': 3, 'B': 8, 'C': 6, 'D': 0, 'E': 5},
    'E': {'A': 6, 'B': 2, 'C': 4, 'D': 5, 'E': 0},
}
POP_SIZE, GENERATIONS, MUTATION_RATE = 10, 20, 0.1

# Write the GA below:
`,
        solution: `import random

dist = {
    'A': {'A': 0, 'B': 4, 'C': 7, 'D': 3, 'E': 6},
    'B': {'A': 4, 'B': 0, 'C': 5, 'D': 8, 'E': 2},
    'C': {'A': 7, 'B': 5, 'C': 0, 'D': 6, 'E': 4},
    'D': {'A': 3, 'B': 8, 'C': 6, 'D': 0, 'E': 5},
    'E': {'A': 6, 'B': 2, 'C': 4, 'D': 5, 'E': 0},
}
CITIES = ['A', 'B', 'C', 'D', 'E']
POP_SIZE, GENERATIONS, MUTATION_RATE = 10, 20, 0.1


def route_distance(route):
    return sum(dist[route[i]][route[i + 1]] for i in range(len(route) - 1)) + dist[route[-1]][route[0]]


def fitness(route):
    return 1 / route_distance(route)


def random_route():
    r = CITIES[:]
    random.shuffle(r)
    return r


def select(population):
    fits = [fitness(ind) for ind in population]
    return random.choices(population, weights=fits, k=len(population))


def crossover(p1, p2):
    a, b = sorted(random.sample(range(len(p1)), 2))
    child1 = p1[a:b] + [c for c in p2 if c not in p1[a:b]]
    child2 = p2[a:b] + [c for c in p1 if c not in p2[a:b]]
    return child1, child2


def mutate(route):
    route = route[:]
    if random.random() < MUTATION_RATE:
        i, j = random.sample(range(len(route)), 2)
        route[i], route[j] = route[j], route[i]
    return route


population = [random_route() for _ in range(POP_SIZE)]
best = min(population, key=route_distance)
for _ in range(GENERATIONS):
    parents = select(population)
    children = [best[:]]  # elitism keeps best route
    for i in range(0, len(parents) - 1, 2):
        c1, c2 = crossover(parents[i], parents[i + 1])
        children.extend([mutate(c1), mutate(c2)])
    population = children[:POP_SIZE]
    cand = min(population, key=route_distance)
    if route_distance(cand) < route_distance(best):
        best = cand

# Rotate display to start at A
idx = best.index('A')
ordered = best[idx:] + best[:idx]
print("Best Route:", " -> ".join(ordered + ['A']))
print("Minimum Distance:", route_distance(best))`,
        checks: [
          { label: "Distance matrix + route distance", pattern: "route_distance|dist\\[" },
          { label: "Fitness prefers shorter routes", pattern: "1 /" },
          { label: "Random initial population", pattern: "shuffle|random_route" },
          { label: "Crossover produces valid routes", pattern: "def crossover" },
          { label: "Mutation swaps positions", pattern: "def mutate" },
          { label: "Generational loop + best route output", pattern: "GENERATIONS|Best Route" }
        ]
      },
      {
        id: "lab7-q2",
        title: "Q2: University Timetable — GA with Zero Conflicts",
        prompt: "Assign courses A-D to 4 time slots (9AM-12PM) minimizing conflicts (A:B,C; B:A,D; C:A,D; D:B,C). Generate random chromosomes, count conflicts, fitness from conflicts, select/crossover/mutate, stop at 0 conflicts or 30 generations, print timetable, conflicts and fitness.",
        blueprint: [
          "Chromosome = list of 4 slot indices; count_conflicts() + fitness = 1/(1+conflicts)",
          "Roulette selection, single-point crossover, mutation",
          "Track best timetable; stop early if conflicts == 0"
        ],
        starter: `import random

COURSES = ['A', 'B', 'C', 'D']
SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM']
CONFLICTS = [('A', 'B'), ('A', 'C'), ('B', 'D'), ('C', 'D')]
POP_SIZE, GENERATIONS, MUTATION_RATE = 8, 30, 0.1

# Write the GA below:
`,
        solution: `import random

COURSES = ['A', 'B', 'C', 'D']
SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM']
CONFLICTS = [('A', 'B'), ('A', 'C'), ('B', 'D'), ('C', 'D')]
POP_SIZE, GENERATIONS, MUTATION_RATE = 8, 30, 0.1


def count_conflicts(chrom):
    slot_of = dict(zip(COURSES, chrom))
    return sum(1 for a, b in CONFLICTS if slot_of[a] == slot_of[b])


def fitness(chrom):
    return 1 / (1 + count_conflicts(chrom))


def random_chrom():
    return [random.randrange(4) for _ in COURSES]


def select(population):
    fits = [fitness(ind) for ind in population]
    return random.choices(population, weights=fits, k=len(population))


def crossover(p1, p2):
    cut = random.randint(1, 3)
    return p1[:cut] + p2[cut:], p2[:cut] + p1[cut:]


def mutate(chrom):
    chrom = chrom[:]
    if random.random() < MUTATION_RATE:
        i = random.randrange(4)
        chrom[i] = random.randrange(4)
    return chrom


population = [random_chrom() for _ in range(POP_SIZE)]
best = min(population, key=count_conflicts)
for _ in range(GENERATIONS):
    if count_conflicts(best) == 0:
        break
    parents = select(population)
    children = [best[:]]
    for i in range(0, len(parents) - 1, 2):
        c1, c2 = crossover(parents[i], parents[i + 1])
        children.extend([mutate(c1), mutate(c2)])
    population = children[:POP_SIZE]
    cand = min(population, key=count_conflicts)
    if count_conflicts(cand) < count_conflicts(best):
        best = cand

print("Best Timetable:")
for course, slot in zip(COURSES, best):
    print(f"{course} -> {SLOTS[slot]}")
print(f"\\nConflicts: {count_conflicts(best)}")
print(f"Fitness: {fitness(best):.1f}")`,
        checks: [
          { label: "Chromosome = slot per course", pattern: "random_chrom|randrange\\(4\\)" },
          { label: "Conflict counting", pattern: "count_conflicts|CONFLICTS" },
          { label: "Fitness from conflicts", pattern: "def fitness" },
          { label: "Crossover + mutation", pattern: "def crossover|def mutate" },
          { label: "Stops at zero conflicts", pattern: "== 0|break" },
          { label: "Prints timetable + conflicts + fitness", pattern: "Best Timetable|Conflicts" }
        ]
      },
      {
        id: "lab7-q3",
        title: "Q3: Backpack Knapsack — Binary GA (15 kg)",
        prompt: "Maximize value with <=15 kg from P1(5kg,30), P2(4,25), P3(7,40), P4(3,15), P5(2,20), P6(6,35). Binary 6-gene chromosome (1=selected). Penalize overweight solutions, evolve 20 generations with elitism, and display best chromosome, selected products, total weight and value (sample: [1,1,0,1,1,0] -> 14 kg, value 90).",
        blueprint: [
          "weights/values lists; MAX_WEIGHT = 15",
          "fitness(): value, heavily penalized if total_weight > 15",
          "Roulette selection, single-point crossover, bit-flip mutation",
          "Track best feasible chromosome across all generations; print results"
        ],
        starter: `import random

WEIGHTS = [5, 4, 7, 3, 2, 6]
VALUES = [30, 25, 40, 15, 20, 35]
MAX_WEIGHT = 15
POP_SIZE, GENERATIONS, MUTATION_RATE = 10, 20, 0.1

# Write the GA below:
`,
        solution: `import random

WEIGHTS = [5, 4, 7, 3, 2, 6]
VALUES = [30, 25, 40, 15, 20, 35]
MAX_WEIGHT = 15
POP_SIZE, GENERATIONS, MUTATION_RATE = 10, 20, 0.1


def total_weight(chrom):
    return sum(w for w, g in zip(WEIGHTS, chrom) if g)


def total_value(chrom):
    return sum(v for v, g in zip(VALUES, chrom) if g)


def fitness(chrom):
    w = total_weight(chrom)
    if w > MAX_WEIGHT:
        return max(1, total_value(chrom) - 15 * (w - MAX_WEIGHT))
    return total_value(chrom)


def random_chrom():
    return [random.randint(0, 1) for _ in WEIGHTS]


def select(population):
    fits = [max(fitness(ind), 0.01) for ind in population]
    return random.choices(population, weights=fits, k=len(population))


def crossover(p1, p2):
    cut = random.randint(1, len(p1) - 1)
    return p1[:cut] + p2[cut:], p2[:cut] + p1[cut:]


def mutate(chrom):
    return [1 - g if random.random() < MUTATION_RATE else g for g in chrom]


population = [random_chrom() for _ in range(POP_SIZE)]
best = [0] * len(WEIGHTS)
for _ in range(GENERATIONS):
    for ind in population:
        if total_weight(ind) <= MAX_WEIGHT and total_value(ind) > total_value(best):
            best = ind[:]
    parents = select(population)
    children = [best[:]]
    for i in range(0, len(parents) - 1, 2):
        c1, c2 = crossover(parents[i], parents[i + 1])
        children.extend([mutate(c1), mutate(c2)])
    population = children[:POP_SIZE]

for ind in population:
    if total_weight(ind) <= MAX_WEIGHT and total_value(ind) > total_value(best):
        best = ind[:]

selected = [f"P{i + 1}" for i, g in enumerate(best) if g]
print("Best Chromosome:", best)
print("\\nSelected Products:", ", ".join(selected))
print(f"\\nTotal Weight: {total_weight(best)} kg")
print(f"Total Value: {total_value(best)}")`,
        checks: [
          { label: "Binary chromosome encoding", pattern: "randint\\(0, 1\\)|\\[0, 1\\]" },
          { label: "Weight/value computation", pattern: "total_weight|total_value" },
          { label: "Overweight penalty in fitness", pattern: "MAX_WEIGHT|penalty|>" },
          { label: "Crossover + bit-flip mutation", pattern: "def crossover|def mutate" },
          { label: "Best feasible solution output", pattern: "Best Chromosome|Selected Products" }
        ]
      }
    ]
  },
  {
    id: "lab-7b",
    badge: "Lab 7 (v2) • AL-2002",
    title: "Genetic Algorithm (Version 2): Tournament & Rank Selection",
    subtitle: "The second Lab 7 manual — same GA core, plus tournament selection, linear rank selection, and roulette wheel selection on TSP, timetabling and knapsack.",
    sourceFile: "Lab Manual 07 v2 (PDF)",
    concepts: [
      {
        heading: "1. Why Selection Method Matters (Manual Part 1.4)",
        bullets: [
          "**Roulette Wheel Selection** selects proportional to fitness — very strong individuals can dominate early and kill diversity.",
          "**Tournament Selection** draws `k` random individuals and picks the fittest — simple, scale-free, tunable pressure.",
          "**Linear Rank Selection** sorts by fitness and assigns probability linearly by **rank** `1..N`, preventing outliers from taking over."
        ]
      },
      {
        heading: "2. Tournament Selection (Manual Part 1.4.1)",
        bullets: [
          "Repeat `N` times: draw `k` random contenders, return the one with highest fitness.",
          "Larger `k` = stronger pressure (faster convergence, less exploration)."
        ],
        code: `def tournament_select(population, fitnesses, k=3):
    winners = []
    for _ in range(len(population)):
        contenders = random.sample(range(len(population)), k)
        best = max(contenders, key=lambda i: fitnesses[i])
        winners.append(population[best])
    return winners`
      },
      {
        heading: "3. Linear Rank Selection (Manual Part 1.4.2)",
        bullets: [
          "Sort indices by fitness (rank 1 = worst, N = best) and weight choices by rank.",
          "Works smoothly even when raw fitness scores differ by orders of magnitude."
        ]
      }
    ],
    quiz: [
      {
        q: "Tournament selection picks parents by:",
        options: [
          "Fitness-proportional roulette",
          "Drawing k random individuals and keeping the fittest",
          "Always the single best individual",
          "Random choice ignoring fitness"
        ],
        answer: 1,
        explain: "Each tournament draws k contenders and the fittest wins."
      },
      {
        q: "Linear rank selection first converts fitness into:",
        options: ["Probabilities", "Ranks (1..N)", "Binary values", "Distances"],
        answer: 1,
        explain: "Individuals are ranked worst-to-best, and selection weights grow linearly with rank."
      },
      {
        q: "Increasing tournament size k:",
        options: [
          "Weakens selection pressure",
          "Strengthens selection pressure",
          "Has no effect",
          "Only affects mutation"
        ],
        answer: 1,
        explain: "Larger tournaments make it harder for weak individuals to win."
      },
      {
        q: "The main advantage of rank selection over roulette selection is:",
        options: [
          "It is faster",
          "Outlier fitness values cannot dominate selection",
          "It needs no fitness function",
          "It guarantees optimality"
        ],
        answer: 1,
        explain: "Ranks compress extreme fitness gaps, preserving diversity."
      },
      {
        q: "In Lab 7 v2 Q3, which three selection methods are offered?",
        options: [
          "Roulette Wheel, Tournament, Rank",
          "BFS, DFS, UCS",
          "Simple, Steepest, Stochastic",
          "Min, Max, Average"
        ],
        answer: 0,
        explain: "The v2 knapsack exercise lets the user choose Roulette, Tournament, or Rank."
      }
    ],
    drill: {
      title: "Tournament selection skeleton",
      prompt: "Fill in the blank to complete tournament selection.",
      template: `def tournament_select(population, fitnesses, k=3):
    winners = []
    for _ in range(len(population)):
        contenders = random.sample(range(len(population)), ___)
        best = max(contenders, key=lambda i: fitnesses[i])
        winners.append(population[best])
    return winners`,
      blanks: [
        { id: 0, answer: "k", accept: ["k"], hint: "Tournament size" }
      ]
    },
    exercises: [
      {
        id: "lab7b-q1",
        title: "Q1: TSP Delivery Route — GA with Tournament Selection",
        prompt: "Same 5-location TSP as Lab 7 v1, implemented with tournament selection (k=3) + elitism. Evolve 20 generations and print best route and minimum distance.",
        blueprint: [
          "Distance matrix + route_distance + fitness",
          "tournament_select(population, fitnesses, k=3)",
          "Order crossover + swap mutation + elitism",
          "Print best route + Minimum Distance"
        ],
        starter: `import random

dist = {
    'A': {'A': 0, 'B': 4, 'C': 7, 'D': 3, 'E': 6},
    'B': {'A': 4, 'B': 0, 'C': 5, 'D': 8, 'E': 2},
    'C': {'A': 7, 'B': 5, 'C': 0, 'D': 6, 'E': 4},
    'D': {'A': 3, 'B': 8, 'C': 6, 'D': 0, 'E': 5},
    'E': {'A': 6, 'B': 2, 'C': 4, 'D': 5, 'E': 0},
}
CITIES = ['A', 'B', 'C', 'D', 'E']
POP_SIZE, GENERATIONS, MUTATION_RATE, K = 10, 20, 0.1, 3

# Write the GA with tournament selection below:
`,
        solution: `import random

dist = {
    'A': {'A': 0, 'B': 4, 'C': 7, 'D': 3, 'E': 6},
    'B': {'A': 4, 'B': 0, 'C': 5, 'D': 8, 'E': 2},
    'C': {'A': 7, 'B': 5, 'C': 0, 'D': 6, 'E': 4},
    'D': {'A': 3, 'B': 8, 'C': 6, 'D': 0, 'E': 5},
    'E': {'A': 6, 'B': 2, 'C': 4, 'D': 5, 'E': 0},
}
CITIES = ['A', 'B', 'C', 'D', 'E']
POP_SIZE, GENERATIONS, MUTATION_RATE, K = 10, 20, 0.1, 3


def route_distance(route):
    return sum(dist[route[i]][route[i + 1]] for i in range(len(route) - 1)) + dist[route[-1]][route[0]]


def fitness(route):
    return 1 / route_distance(route)


def random_route():
    r = CITIES[:]
    random.shuffle(r)
    return r


def tournament_select(population, fitnesses, k=K):
    winners = []
    for _ in range(len(population)):
        contenders = random.sample(range(len(population)), k)
        best = max(contenders, key=lambda i: fitnesses[i])
        winners.append(population[best])
    return winners


def crossover(p1, p2):
    a, b = sorted(random.sample(range(len(p1)), 2))
    return (p1[a:b] + [c for c in p2 if c not in p1[a:b]],
            p2[a:b] + [c for c in p1 if c not in p2[a:b]])


def mutate(route):
    route = route[:]
    if random.random() < MUTATION_RATE:
        i, j = random.sample(range(len(route)), 2)
        route[i], route[j] = route[j], route[i]
    return route


population = [random_route() for _ in range(POP_SIZE)]
best = min(population, key=route_distance)
for _ in range(GENERATIONS):
    fitnesses = [fitness(ind) for ind in population]
    parents = tournament_select(population, fitnesses)
    children = [best[:]]
    for i in range(0, len(parents) - 1, 2):
        c1, c2 = crossover(parents[i], parents[i + 1])
        children.extend([mutate(c1), mutate(c2)])
    population = children[:POP_SIZE]
    cand = min(population, key=route_distance)
    if route_distance(cand) < route_distance(best):
        best = cand

idx = best.index('A')
ordered = best[idx:] + best[:idx]
print("Best Route:", " -> ".join(ordered + ['A']))
print("Minimum Distance:", route_distance(best))`,
        checks: [
          { label: "Tournament selection implemented", pattern: "def tournament_select" },
          { label: "Tournament size k used", pattern: "k=|K =|sample\\(range" },
          { label: "Fitness = 1/distance", pattern: "1 /" },
          { label: "Crossover + swap mutation", pattern: "def crossover|def mutate" },
          { label: "Best route output", pattern: "Best Route|Minimum Distance" }
        ]
      },
      {
        id: "lab7b-q2",
        title: "Q2: Timetable GA — Tournament Selection",
        prompt: "Same 4-course timetable problem as Lab 7 v1 (conflicts A:B,C; B:A,D; C:A,D; D:B,C), selecting parents with tournament selection. Evolve until 0 conflicts or 30 generations; print timetable, conflicts, fitness.",
        blueprint: [
          "Chromosome = slot per course; conflicts() + fitness()",
          "Tournament selection for parents + elitism",
          "Stop at 0 conflicts; print timetable, conflicts, fitness"
        ],
        starter: `import random

COURSES = ['A', 'B', 'C', 'D']
SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM']
CONFLICTS = [('A', 'B'), ('A', 'C'), ('B', 'D'), ('C', 'D')]
POP_SIZE, GENERATIONS, MUTATION_RATE, K = 8, 30, 0.1, 3

# Write the GA with tournament selection below:
`,
        solution: `import random

COURSES = ['A', 'B', 'C', 'D']
SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM']
CONFLICTS = [('A', 'B'), ('A', 'C'), ('B', 'D'), ('C', 'D')]
POP_SIZE, GENERATIONS, MUTATION_RATE, K = 8, 30, 0.1, 3


def count_conflicts(chrom):
    slot_of = dict(zip(COURSES, chrom))
    return sum(1 for a, b in CONFLICTS if slot_of[a] == slot_of[b])


def fitness(chrom):
    return 1 / (1 + count_conflicts(chrom))


def random_chrom():
    return [random.randrange(4) for _ in COURSES]


def tournament_select(population, fitnesses, k=K):
    winners = []
    for _ in range(len(population)):
        contenders = random.sample(range(len(population)), k)
        best = max(contenders, key=lambda i: fitnesses[i])
        winners.append(population[best])
    return winners


def crossover(p1, p2):
    cut = random.randint(1, 3)
    return p1[:cut] + p2[cut:], p2[:cut] + p1[cut:]


def mutate(chrom):
    chrom = chrom[:]
    if random.random() < MUTATION_RATE:
        i = random.randrange(4)
        chrom[i] = random.randrange(4)
    return chrom


population = [random_chrom() for _ in range(POP_SIZE)]
best = min(population, key=count_conflicts)
for _ in range(GENERATIONS):
    if count_conflicts(best) == 0:
        break
    fitnesses = [fitness(ind) for ind in population]
    parents = tournament_select(population, fitnesses)
    children = [best[:]]
    for i in range(0, len(parents) - 1, 2):
        c1, c2 = crossover(parents[i], parents[i + 1])
        children.extend([mutate(c1), mutate(c2)])
    population = children[:POP_SIZE]
    cand = min(population, key=count_conflicts)
    if count_conflicts(cand) < count_conflicts(best):
        best = cand

print("Best Timetable:")
for course, slot in zip(COURSES, best):
    print(f"{course} -> {SLOTS[slot]}")
print(f"\\nConflicts: {count_conflicts(best)}")
print(f"Fitness: {fitness(best):.1f}")`,
        checks: [
          { label: "Tournament selection", pattern: "def tournament_select" },
          { label: "Conflict counting + fitness", pattern: "count_conflicts|def fitness" },
          { label: "Zero-conflict stop", pattern: "== 0" },
          { label: "Timetable output", pattern: "Best Timetable|Conflicts" }
        ]
      },
      {
        id: "lab7b-q3",
        title: "Q3: Knapsack GA — Choose Roulette, Tournament or Rank Selection",
        prompt: "Same 15 kg knapsack as Lab 7 v1, implementing all three selection methods — Roulette Wheel, Tournament, and Linear Rank — selected via user input / `SELECTION_METHOD` (default: Tournament). Binary chromosomes, overweight penalty, crossover, bit-flip mutation, 20 generations with elitism; print best chromosome, products, weight, value.",
        blueprint: [
          "Binary chromosome + weight/value + penalized fitness",
          "roulette_select, tournament_select, rank_select",
          "Choose method from input (default Tournament); evolve with elitism; print best feasible solution"
        ],
        starter: `import random

WEIGHTS = [5, 4, 7, 3, 2, 6]
VALUES = [30, 25, 40, 15, 20, 35]
MAX_WEIGHT = 15
POP_SIZE, GENERATIONS, MUTATION_RATE = 10, 20, 0.1
SELECTION_METHOD = "Tournament"  # Roulette | Tournament | Rank

# Write all three selection methods + GA below:
`,
        solution: `import random

WEIGHTS = [5, 4, 7, 3, 2, 6]
VALUES = [30, 25, 40, 15, 20, 35]
MAX_WEIGHT = 15
POP_SIZE, GENERATIONS, MUTATION_RATE = 10, 20, 0.1

try:
    SELECTION_METHOD = input("Selection Method (Roulette / Tournament / Rank): ").strip().title() or "Tournament"
except EOFError:
    SELECTION_METHOD = "Tournament"


def total_weight(chrom):
    return sum(w for w, g in zip(WEIGHTS, chrom) if g)


def total_value(chrom):
    return sum(v for v, g in zip(VALUES, chrom) if g)


def fitness(chrom):
    w = total_weight(chrom)
    return max(1, total_value(chrom) - 15 * (w - MAX_WEIGHT)) if w > MAX_WEIGHT else total_value(chrom)


def random_chrom():
    return [random.randint(0, 1) for _ in WEIGHTS]


def roulette_select(population, fitnesses):
    fits = [max(f, 0.01) for f in fitnesses]
    return random.choices(population, weights=fits, k=len(population))


def tournament_select(population, fitnesses, k=3):
    winners = []
    for _ in range(len(population)):
        contenders = random.sample(range(len(population)), k)
        best = max(contenders, key=lambda i: fitnesses[i])
        winners.append(population[best])
    return winners


def rank_select(population, fitnesses):
    order = sorted(range(len(population)), key=lambda i: fitnesses[i])
    ranks = [0] * len(population)
    for rank, idx in enumerate(order, start=1):
        ranks[idx] = rank
    return random.choices(population, weights=ranks, k=len(population))


def select(population, fitnesses):
    if SELECTION_METHOD.startswith("Roulette"):
        return roulette_select(population, fitnesses)
    if SELECTION_METHOD.startswith("Rank"):
        return rank_select(population, fitnesses)
    return tournament_select(population, fitnesses)


def crossover(p1, p2):
    cut = random.randint(1, len(p1) - 1)
    return p1[:cut] + p2[cut:], p2[:cut] + p1[cut:]


def mutate(chrom):
    return [1 - g if random.random() < MUTATION_RATE else g for g in chrom]


population = [random_chrom() for _ in range(POP_SIZE)]
best = [0] * len(WEIGHTS)
for _ in range(GENERATIONS):
    for ind in population:
        if total_weight(ind) <= MAX_WEIGHT and total_value(ind) > total_value(best):
            best = ind[:]
    fitnesses = [fitness(ind) for ind in population]
    parents = select(population, fitnesses)
    children = [best[:]]
    for i in range(0, len(parents) - 1, 2):
        c1, c2 = crossover(parents[i], parents[i + 1])
        children.extend([mutate(c1), mutate(c2)])
    population = children[:POP_SIZE]

for ind in population:
    if total_weight(ind) <= MAX_WEIGHT and total_value(ind) > total_value(best):
        best = ind[:]

selected = [f"P{i + 1}" for i, g in enumerate(best) if g]
print(f"Selection method: {SELECTION_METHOD}")
print("Best Chromosome:", best)
print("\\nSelected Products:", ", ".join(selected))
print(f"\\nTotal Weight: {total_weight(best)} kg")
print(f"Total Value: {total_value(best)}")`,
        checks: [
          { label: "All three selection methods", pattern: "def (roulette_select|tournament_select|rank_select)" },
          { label: "SELECTION_METHOD switch", pattern: "SELECTION_METHOD" },
          { label: "Rank selection uses ranks", pattern: "ranks" },
          { label: "Overweight penalty", pattern: "MAX_WEIGHT" },
          { label: "Best solution output", pattern: "Best Chromosome|Selected Products" }
        ]
      }
    ]
  },
  {
    id: "lab-8",
    badge: "Lab 8 • AL-2002",
    title: "Data Cleaning & Preprocessing: Missing Values, Types, Scaling, Encoding",
    subtitle: "The full Lab 8 manual on Titanic — inspect, clean, convert types, scale features, encode categories, and split without data leakage.",
    sourceFile: "Lab Manual 08 (PDF)",
    prerequisites: ["bridge-5"],
    concepts: [
      {
        heading: "1. Handling Missing Values (Manual Part 1)",
        bullets: [
          "Detect with `df.isnull().sum()` and `df.info()`. Compare dropping rows vs imputing (median for numeric, mode for categorical).",
          "If a column is mostly missing (e.g. Titanic `Cabin`), drop the column instead of guessing."
        ]
      },
      {
        heading: "2. Duplicates & Data Type Conversion (Manual Sections 2–3)",
        bullets: [
          "Count duplicates with `df.duplicated().sum()`, remove with `df.drop_duplicates()`, report removed count.",
          "`pd.to_numeric(errors='coerce')` turns unconvertible entries into `NaN`; `pd.to_datetime(errors='coerce')` turns bad dates into `NaT`.",
          "`astype()`, `infer_objects()`, and `convert_dtypes()` fix data types cleanly."
        ]
      },
      {
        heading: "3. Feature Scaling: Normalization vs Standardization (Manual Part 4)",
        table: {
          headers: ["Method", "Formula idea", "Output", "Use when"],
          rows: [
            ["Normalization (MinMax)", "(x - min) / (max - min)", "[0, 1]", "Bounded features, neural nets, images"],
            ["Standardization (Z-score)", "(x - mean) / std", "Mean 0, std 1", "Most ML models, outliers present"]
          ]
        },
        bullets: [
          "**Fit the scaler on training data only**, then `transform()` the test data."
        ]
      },
      {
        heading: "4. Encoding Categories (Manual Part 5)",
        table: {
          headers: ["Method", "How it works", "Watch out for"],
          rows: [
            ["Label Encoding", "Category -> integer (0, 1, 2...)", "Implies false order for nominal features"],
            ["One-Hot Encoding", "One binary column per category", "Align train & test columns via reindex"],
            ["Ordinal Encoding", "Explicit order (Third=0, Second=1, First=2)", "Only when real order exists"]
          ]
        }
      }
    ],
    quiz: [
      {
        q: "Which is usually better for a numeric column with a few missing values?",
        options: ["Delete the whole column", "Fill with the median", "Fill with zero always", "Delete all rows"],
        answer: 1,
        explain: "Median imputation preserves rows and is robust to outliers."
      },
      {
        q: "pd.to_numeric(errors='coerce') turns unconvertible values into:",
        options: ["0", "Empty string", "NaN", "It raises an error"],
        answer: 2,
        explain: "With errors='coerce', unconvertible entries become NaN."
      },
      {
        q: "StandardScaler transforms data to have:",
        options: ["Range 0-1", "Mean 0 and standard deviation 1", "Only positive values", "Integer values"],
        answer: 1,
        explain: "Standardization centers data at mean 0 with unit variance."
      },
      {
        q: "Why fit a scaler on training data only?",
        options: [
          "It is faster",
          "Fitting on test data leaks information and gives over-optimistic scores",
          "Test data cannot be scaled",
          "Scalers only work on training data"
        ],
        answer: 1,
        explain: "The test set represents unseen data — fit on train, transform on test."
      },
      {
        q: "One-hot encoding is preferred over label encoding when:",
        options: [
          "Categories have a natural order",
          "Categories are nominal and would get a false numeric order",
          "There is only one category",
          "The column is numeric"
        ],
        answer: 1,
        explain: "Label encoding implies order; one-hot avoids false ordering."
      }
    ],
    drill: {
      title: "Cleaning core: impute, dedupe, scale without leakage",
      prompt: "Fill in the 3 blanks to complete the Lab 8 preprocessing core.",
      template: `import pandas as pd
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("train.csv")
df["Age"] = df["Age"].fillna(df["Age"].___())
before = len(df)
df = df.___()
print("Removed duplicates:", before - len(df))

scaler = StandardScaler()
X_train_scaled = scaler.___(X_train)
X_test_scaled = scaler.transform(X_test)`,
      blanks: [
        { id: 0, answer: "median()", accept: ["median()"], hint: "Robust numeric imputation" },
        { id: 1, answer: "drop_duplicates()", accept: ["drop_duplicates()"], hint: "Remove duplicate rows" },
        { id: 2, answer: "fit_transform", accept: ["fit_transform"], hint: "Fit on train, then transform" }
      ]
    },
    exercises: [
      {
        id: "lab8-q1",
        title: "Q1: Titanic Data Inspection & Cleaning",
        prompt: "Load Titanic train.csv (click `+ Mini CSV Data` offline): first 5 rows, shape, columns, info; missing counts; compare dropna vs median/mode imputation; drop mostly-missing Cabin; count & remove duplicates; pd.to_numeric on Age/Fare; pd.to_datetime invalid-date demo; astype + infer_objects + convert_dtypes with before/after dtypes; final shape, dtypes and missing summary.",
        blueprint: [
          "read_csv; head(5), shape, columns, info(), isnull().sum()",
          "Compare dropna() vs Age median + Embarked mode imputation",
          "Drop Cabin column; count & remove duplicates",
          "pd.to_numeric(errors='coerce'), pd.to_datetime(errors='coerce')",
          "astype / infer_objects / convert_dtypes before & after; final summary"
        ],
        starter: `import pandas as pd
import numpy as np

# Tip: Click "+ Mini CSV Data" above if you don't have Kaggle's train.csv locally!
df = pd.read_csv("train.csv")
# Write the full cleaning program below:
`,
        solution: `import pandas as pd
import numpy as np

df = pd.read_csv("train.csv")

print(df.head(5))
print("Shape:", df.shape)
print("Columns:", df.columns.tolist())
print(df.info())
print("Missing per column:\\n", df.isnull().sum())

df_drop = df.dropna()
print(f"Rows after dropna: {len(df_drop)} (removed {len(df) - len(df_drop)})")

df_fill = df.copy()
df_fill["Age"] = df_fill["Age"].fillna(df_fill["Age"].median())
df_fill["Embarked"] = df_fill["Embarked"].fillna(df_fill["Embarked"].mode()[0])
print(f"Rows after fillna: {len(df_fill)}")
print("Filling is better: it preserves rows rather than discarding most passengers.")

print("Cabin missing:", df["Cabin"].isnull().sum(), "of", len(df))
df = df.drop(columns=["Cabin"])

dup_count = df.duplicated().sum()
df = df.drop_duplicates()
print(f"Duplicates removed: {dup_count}")

df["Age"] = pd.to_numeric(df["Age"], errors="coerce")
df["Fare"] = pd.to_numeric(df["Fare"], errors="coerce")
print("Unconvertible entries become NaN with errors='coerce'.")

dates = pd.Series(["2024-01-15", "15/02/2024", "not-a-date"])
print(pd.to_datetime(dates, errors="coerce"))

print("Dtypes before:\\n", df.dtypes)
df["Survived"] = df["Survived"].astype("int64")
df = df.infer_objects()
df = df.convert_dtypes()
print("Dtypes after:\\n", df.dtypes)

print("Final shape:", df.shape)
print("Final missing:\\n", df.isnull().sum())`,
        checks: [
          { label: "Loads & explores (head/shape/info)", pattern: "read_csv|\\.info\\(\\)" },
          { label: "Missing counts per column", pattern: "isnull\\(\\)\\.sum\\(\\)" },
          { label: "Compares drop vs fill", pattern: "dropna|fillna" },
          { label: "Drops mostly-missing Cabin", pattern: "drop\\(columns" },
          { label: "Duplicates counted & removed", pattern: "duplicated|drop_duplicates" },
          { label: "pd.to_numeric with coerce", pattern: "to_numeric" },
          { label: "pd.to_datetime demo", pattern: "to_datetime" },
          { label: "astype/infer_objects/convert_dtypes", pattern: "astype|infer_objects|convert_dtypes" }
        ]
      },
      {
        id: "lab8-q2",
        title: "Q2: Outliers, Scaling & Skewness",
        prompt: "On cleaned Titanic data: Age & Fare basic stats; IQR outlier detection on Fare (Q1, Q3, IQR, lower/upper bounds) + counts before/after capping + explain why unusually high fares should not automatically be deleted; apply MinMaxScaler to Age & Fare (first 5 rows, min/max); apply StandardScaler to Age & Fare (first 5 rows, means/stds); draw Fare histogram + compute skewness + interpret with +-0.5 / +-1 rules; explain normalization vs standardization; split into train/test and fit scaler on train only.",
        blueprint: [
          "Select Age & Fare; describe() basic stats",
          "IQR on Fare: Q1, Q3, IQR, bounds; count outliers before/after clip + explanation",
          "MinMaxScaler: first 5 rows, check min=0 and max=1",
          "StandardScaler: first 5 rows, check mean=0 and std=1",
          "Histogram + scipy.stats.skew + interpretation rules",
          "Explain normalization vs standardization + benefiting ML algorithms",
          "Train/test split: fit scaler on train only, transform test; print shapes"
        ],
        starter: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MinMaxScaler, StandardScaler

df = pd.read_csv("train.csv")
# Write the full Q2 program below:
`,
        solution: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MinMaxScaler, StandardScaler

df = pd.read_csv("train.csv")
df["Age"] = pd.to_numeric(df["Age"], errors="coerce").fillna(df["Age"].median())
df["Fare"] = pd.to_numeric(df["Fare"], errors="coerce").fillna(df["Fare"].median())
df = df.drop_duplicates()

print(df[["Age", "Fare"]].describe())

# IQR outlier detection & capping on Fare
q1, q3 = df["Fare"].quantile(0.25), df["Fare"].quantile(0.75)
iqr = q3 - q1
lower, upper = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print(f"Q1={q1:.2f}, Q3={q3:.2f}, IQR={iqr:.2f}, bounds=({lower:.2f}, {upper:.2f})")
print("Outliers before capping:", int(((df["Fare"] < lower) | (df["Fare"] > upper)).sum()))
df["Fare"] = df["Fare"].clip(lower, upper)
print("Outliers after capping:", int(((df["Fare"] < lower) | (df["Fare"] > upper)).sum()))
print("Why not delete high fares? First-class or multi-person tickets are real valid passengers, not errors.")

# MinMaxScaler & StandardScaler comparison on Age and Fare
cols = df[["Age", "Fare"]]
mm = MinMaxScaler()
mm_vals = mm.fit_transform(cols)
print("MinMax first 5 rows:\\n", mm_vals[:5])
print("MinMax min/max:", mm_vals.min(axis=0), mm_vals.max(axis=0))

ss = StandardScaler()
ss_vals = ss.fit_transform(cols)
print("StandardScaler first 5 rows:\\n", ss_vals[:5])
print("StandardScaler mean/std:", ss_vals.mean(axis=0).round(3), ss_vals.std(axis=0).round(3))

# Histogram + Skewness
plt.figure(); plt.hist(df["Fare"], bins=20)
plt.title("Fare Distribution"); plt.xlabel("Fare"); plt.ylabel("Frequency"); plt.show()

skew = stats.skew(df["Fare"])
print(f"Skewness of Fare: {skew:.3f}")
if -0.5 <= skew <= 0.5:
    print("Relatively balanced (within -0.5 to +0.5).")
elif abs(skew) > 1:
    print("Highly skewed (above +1 or below -1).")
else:
    print("Moderately skewed.")

print("Normalization maps values to [0, 1]; standardization centers at mean 0, std 1. "
      "Gradient-based, distance-based (KNN, KMeans, SVM) and regularized models benefit most.")

# Leakage-free split
X_train, X_test = train_test_split(cols, test_size=0.2, random_state=42)
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)   # fit on TRAIN only
X_test_scaled = scaler.transform(X_test)         # transform TEST
print("Train shape:", X_train_scaled.shape, "| Test shape:", X_test_scaled.shape)`,
        checks: [
          { label: "Basic stats for Age/Fare", pattern: "describe\\(\\)" },
          { label: "IQR bounds + capping counts", pattern: "quantile|IQR|clip" },
          { label: "MinMaxScaler + StandardScaler applied", pattern: "MinMaxScaler[\\s\\S]*StandardScaler" },
          { label: "Histogram + skewness", pattern: "plt\\.hist|skew" },
          { label: "Scaler fit on train, transform on test", pattern: "fit_transform\\(\\s*X_train[\\s\\S]*\\.transform\\(\\s*X_test" },
          { label: "Prints shapes", pattern: "shape" }
        ]
      },
      {
        id: "lab8-q3",
        title: "Q3: Encoding & Leakage-Free Train/Test Preprocessing",
        prompt: "Predict Survived from Pclass, Sex, Age, SibSp, Parch, Fare, Embarked: split 80/20 (random_state=42) FIRST, learn medians/modes/encoders/scalers from training data ONLY and apply to test data; LabelEncoder demo on Sex with mapping + false-order warning; one-hot Sex & Embarked; ordinal Pclass (Third=0, Second=1, First=2); MinMax + Standard scaling; verify shapes, identical column order, zero missing, and explain data leakage.",
        blueprint: [
          "Select features + Survived target; split 80/20 (random_state=42) first",
          "Learn numeric medians & categorical modes on X_train; fill both train & test",
          "LabelEncoder on X_train Sex copy; print mapping + false-order warning",
          "One-hot Sex & Embarked; reindex X_test columns to match X_train",
          "Ordinal map Pclass {3:0, 2:1, 1:2}; explain why order must be specified",
          "MinMaxScaler + StandardScaler fit on train, transform test; verify shapes/columns/NaNs"
        ],
        starter: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, MinMaxScaler, StandardScaler

df = pd.read_csv("train.csv")
features = ["Pclass", "Sex", "Age", "SibSp", "Parch", "Fare", "Embarked"]
# Write the leakage-free preprocessing pipeline below:
`,
        solution: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, MinMaxScaler, StandardScaler

df = pd.read_csv("train.csv")
features = ["Pclass", "Sex", "Age", "SibSp", "Parch", "Fare", "Embarked"]

X = df[features].copy()
y = df["Survived"]

# 1. Split FIRST so all statistics come strictly from training data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 2. Learn missing-value replacements from X_train ONLY, apply to both
num_cols = ["Age", "SibSp", "Parch", "Fare"]
cat_cols = ["Sex", "Embarked"]
for col in num_cols:
    med = X_train[col].median()
    X_train[col] = X_train[col].fillna(med)
    X_test[col] = X_test[col].fillna(med)
for col in cat_cols:
    mode_val = X_train[col].mode()[0]
    X_train[col] = X_train[col].fillna(mode_val)
    X_test[col] = X_test[col].fillna(mode_val)

# 3. Label encoding demo on a copy of Sex
le = LabelEncoder()
sex_encoded = le.fit_transform(X_train["Sex"])
print("Label mapping:", dict(zip(le.classes_, le.transform(le.classes_))))
print("Warning: integers imply an artificial order (e.g. female < male) that does not exist.")

# 4. One-hot encoding (align test columns to train)
X_train_oh = pd.get_dummies(X_train, columns=["Sex", "Embarked"], drop_first=True)
X_test_oh = pd.get_dummies(X_test, columns=["Sex", "Embarked"], drop_first=True)
X_test_oh = X_test_oh.reindex(columns=X_train_oh.columns, fill_value=0)
print("One-hot columns:", [c for c in X_train_oh.columns if c.startswith(("Sex_", "Embarked_"))])

# 5. Ordinal encoding for Pclass (real order exists)
pclass_order = {3: 0, 2: 1, 1: 2}
X_train_oh["Pclass"] = X_train_oh["Pclass"].map(pclass_order)
X_test_oh["Pclass"] = X_test_oh["Pclass"].map(pclass_order)
print("Ordinal Pclass: Third=0, Second=1, First=2 — real order explicitly defined.")

# 6. MinMax + Standard scaling (fit on train ONLY, transform both)
for Scaler in (MinMaxScaler, StandardScaler):
    tr_copy, te_copy = X_train_oh.copy(), X_test_oh.copy()
    scaler = Scaler()
    tr_copy[num_cols] = scaler.fit_transform(tr_copy[num_cols])
    te_copy[num_cols] = scaler.transform(te_copy[num_cols])
    print(Scaler.__name__, "train/test shapes:", tr_copy.shape, te_copy.shape)

print("Columns match exactly:", list(X_train_oh.columns) == list(X_test_oh.columns))
print("Missing remaining — train:", int(X_train_oh.isnull().sum().sum()),
      "test:", int(X_test_oh.isnull().sum().sum()))
print("Rule: fit on training data, transform on test data. Fitting on test data causes data leakage.")`,
        checks: [
          { label: "Feature/target selection", pattern: "features|Survived" },
          { label: "80/20 split random_state=42", pattern: "test_size=0\\.2.*random_state=42|random_state=42" },
          { label: "Train-only median/mode imputation", pattern: "X_train\\[col\\]\\.median|X_train\\[col\\]\\.mode" },
          { label: "LabelEncoder with mapping printed", pattern: "LabelEncoder|classes_" },
          { label: "One-hot encoding + alignment", pattern: "get_dummies[\\s\\S]*reindex" },
          { label: "Ordinal Pclass mapping", pattern: "3: 0|pclass_order|map\\(" },
          { label: "Scalers fit on train only", pattern: "MinMaxScaler[\\s\\S]*StandardScaler" },
          { label: "Shape/column/missing verification", pattern: "shape|isnull" }
        ]
      }
    ]
  },
  {
    id: "lab-8-1",
    badge: "Lab 8.1 • AL-2002",
    title: "Scaling & Encoding Mastery: The Exam Deep-Dive",
    subtitle: "Lab 8 sections 4–5 in exam depth — normalization vs standardization, label/one-hot/ordinal encoding, and leakage-free preprocessing under time pressure.",
    sourceFile: "Lab Manual 08 Sections 4–5 (PDF)",
    concepts: [
      {
        heading: "1. Normalization vs Standardization (Manual Sections 4.1–4.2)",
        bullets: [
          "**Normalization (`MinMaxScaler`)**: `(x - min) / (max - min)` -> `[0, 1]`. Best for bounded inputs (neural nets, pixels).",
          "**Standardization (`StandardScaler`)**: `(x - mean) / std` -> mean `0`, std `1`. Standard choice for most ML models; keeps relative outlier distances.",
          "Exam trap: standardization does **not** delete outliers — it only centers and rescales."
        ]
      },
      {
        heading: "2. Scaling at Test Time & Leakage (Manual Part 4.3)",
        bullets: [
          "The scaler's `min/max` or `mean/std` must be learned from **training data only** (`fit_transform(X_train)`, then `transform(X_test)`).",
          "Fitting before splitting leaks test distribution into training and inflates scores."
        ],
        code: `scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)`
      },
      {
        heading: "3. Encoding: Label vs One-Hot vs Ordinal (Manual Part 5)",
        bullets: [
          "**Label encoding**: integers `0, 1, 2...` (danger: implies order on nominal categories).",
          "**One-hot encoding**: one binary column per category (`reindex` test columns to match train!).",
          "**Ordinal encoding**: explicit mapping (`{3: 0, 2: 1, 1: 2}` for `Pclass`) when a true order exists."
        ]
      }
    ],
    quiz: [
      {
        q: "MinMaxScaler maps features to:",
        options: ["Mean 0, std 1", "Range [0, 1]", "Integers only", "Positive values only"],
        answer: 1,
        explain: "Normalization rescales each feature into [0, 1] using min and max."
      },
      {
        q: "Which statement about standardization is TRUE?",
        options: [
          "It removes outliers",
          "It centers features at mean 0 with std 1 but keeps outliers",
          "It only works for images",
          "It requires integer input"
        ],
        answer: 1,
        explain: "Standardization recenters/rescales; outliers remain outliers."
      },
      {
        q: "Fitting a scaler on the full dataset before splitting causes:",
        options: ["Faster training", "Data leakage", "Better scaling", "No effect"],
        answer: 1,
        explain: "Test statistics leak into training, inflating evaluation scores."
      },
      {
        q: "Pclass (Third, Second, First) should be encoded with:",
        options: ["One-hot", "Ordinal with explicit order", "Label encoding", "No encoding"],
        answer: 1,
        explain: "Pclass has a true order, so ordinal encoding with Third=0, Second=1, First=2 is right."
      },
      {
        q: "After get_dummies on train and test separately, you must:",
        options: [
          "Ignore column differences",
          "Reindex test columns to match train (fill_value=0)",
          "Drop the test set",
          "Sort columns alphabetically"
        ],
        answer: 1,
        explain: "Train and test must have identical columns in identical order."
      }
    ],
    drill: {
      title: "Leakage-free scaling + ordinal encoding core",
      prompt: "Fill in the 3 blanks for the Lab 8.1 exam core.",
      template: `from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_train_scaled = scaler.___(X_train)
X_test_scaled = scaler.___(X_test)

order = {3: 0, 2: 1, 1: 2}
df["Pclass"] = df["Pclass"].___(order)`,
      blanks: [
        { id: 0, answer: "fit_transform", accept: ["fit_transform"], hint: "Fit on train, then transform" },
        { id: 1, answer: "transform", accept: ["transform"], hint: "Apply frozen values to test" },
        { id: 2, answer: "map", accept: ["map"], hint: "Apply the ordinal dict" }
      ]
    },
    exercises: [
      {
        id: "lab81-q1",
        title: "Q1: Scaling Shootout — MinMax vs Standard on Titanic Numerics",
        prompt: "Take Age, SibSp, Parch, Fare from Titanic data. Split 80/20 (random_state=42). Fit MinMaxScaler and StandardScaler on train only, transform both sets, print before/after ranges and means, verify shapes and zero NaNs, and explain which scaler suits neural nets vs linear/distance models.",
        blueprint: [
          "Select numeric columns; train_test_split 80/20",
          "MinMaxScaler: fit_transform train, transform test; print min/max",
          "StandardScaler: fit_transform train, transform test; print mean/std",
          "Verify shapes + zero NaNs + model choice explanation"
        ],
        starter: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MinMaxScaler, StandardScaler

df = pd.read_csv("train.csv")
numeric = ["Age", "SibSp", "Parch", "Fare"]
# Write the scaling shootout below:
`,
        solution: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MinMaxScaler, StandardScaler

df = pd.read_csv("train.csv")
numeric = ["Age", "SibSp", "Parch", "Fare"]
X_train, X_test = train_test_split(df[numeric], test_size=0.2, random_state=42)
med = X_train.median()
X_train = X_train.fillna(med)
X_test = X_test.fillna(med)

mm = MinMaxScaler()
X_train_mm = mm.fit_transform(X_train)
X_test_mm = mm.transform(X_test)
print("MinMax train range:", X_train_mm.min(), "to", X_train_mm.max())

ss = StandardScaler()
X_train_ss = ss.fit_transform(X_train)
X_test_ss = ss.transform(X_test)
print("Standard train mean/std:", X_train_ss.mean().round(3), X_train_ss.std().round(3))

print("Shapes:", X_train_mm.shape, X_test_mm.shape)
print("NaNs remaining:", int(np.isnan(X_train_mm).sum()), int(np.isnan(X_test_ss).sum()))
print("Choice: MinMaxScaler for neural nets / bounded inputs; StandardScaler for linear/SVM/KNN.")`,
        checks: [
          { label: "80/20 split random_state=42", pattern: "test_size=0\\.2|random_state=42" },
          { label: "Both scalers fit on train only", pattern: "fit_transform" },
          { label: "Test transformed (not fit)", pattern: "transform\\(X_test" },
          { label: "Prints ranges/means before/after", pattern: "min\\(\\)|max\\(\\)|mean\\(\\)" },
          { label: "Verifies shapes/NaNs", pattern: "shape|isnan" }
        ]
      },
      {
        id: "lab81-q2",
        title: "Q2: Encoding Exam Drill — Sex, Embarked & Pclass",
        prompt: "On Titanic data: LabelEncode Sex and print the mapping + explain the false-order problem; one-hot encode Sex and Embarked; ordinal-encode Pclass (Third=0, Second=1, First=2); align test columns with reindex; verify column equality and zero missing values.",
        blueprint: [
          "LabelEncoder on Sex copy; print classes_ mapping + false-order note",
          "get_dummies for Sex + Embarked; ordinal map for Pclass",
          "reindex test to train columns (fill_value=0); verify match & missing count"
        ],
        starter: `import pandas as pd
from sklearn.preprocessing import LabelEncoder

df = pd.read_csv("train.csv")
# Write the encoding drill below:
`,
        solution: `import pandas as pd
from sklearn.preprocessing import LabelEncoder

df = pd.read_csv("train.csv")

le = LabelEncoder()
_ = le.fit_transform(df["Sex"].fillna(df["Sex"].mode()[0]))
print("Label mapping:", dict(zip(le.classes_, le.transform(le.classes_))))
print("False order warning: integers imply female < male, which is meaningless.")

oh = pd.get_dummies(df[["Sex", "Embarked"]], drop_first=True)
print("One-hot columns:", oh.columns.tolist())

order = {3: 0, 2: 1, 1: 2}
df["Pclass_ord"] = df["Pclass"].map(order)
print("Ordinal Pclass: Third=0, Second=1, First=2 — real order explicitly defined.")

train_cols = oh.columns
test_oh = pd.get_dummies(df[["Sex", "Embarked"]].iloc[:10], drop_first=True).reindex(columns=train_cols, fill_value=0)
print("Columns match:", list(test_oh.columns) == list(train_cols))
print("Missing values:", int(oh.isnull().sum().sum()))`,
        checks: [
          { label: "LabelEncoder + mapping printed", pattern: "LabelEncoder|classes_" },
          { label: "False-order explanation", pattern: "order" },
          { label: "One-hot via get_dummies", pattern: "get_dummies" },
          { label: "Ordinal Pclass map", pattern: "3: 0|map\\(order\\)" },
          { label: "Test columns aligned via reindex", pattern: "reindex" },
          { label: "Column/missing verification", pattern: "isnull|match" }
        ]
      }
    ]
  },
  {
    id: "mid-exam",
    badge: "Mid Exam • Fall 2026",
    title: "Mid Exam: A* QoS Routing, Alpha-Beta Leaf Counting & Campus Search",
    subtitle: "The three Fall 2026 mid-exam questions as timed full-code practice — constrained A* routing, pruned-leaf counting, and A* + Minimax on the campus graph.",
    sourceFile: "Mid AI Exam (Fall 2026)",
    concepts: [
      {
        heading: "1. Mid Q1: Constrained A* (Latency, Bandwidth, Energy)",
        bullets: [
          "Each directed edge has `(latency, bandwidth, energy)`. Valid paths keep `total_latency <= max_latency`, `min_bandwidth_on_path >= min_bandwidth`, and avoid blocked nodes/edges.",
          "Minimize **total energy**, breaking ties by **lower total latency**. `g(n)` = energy so far, `h(n)` = given heuristic (`h(T) = 0`).",
          "Include `(node, latency_used, bottleneck_bw)` in the state key so feasible vs lower-latency arrivals aren't conflated. Print `NO PATH` if unreachable."
        ]
      },
      {
        heading: "2. Mid Q2: Counting Pruned Leaves in Alpha-Beta",
        bullets: [
          "Binary game tree in **level order** (`-1` = internal node, `>= 0` = leaf score). Root is MAX, alternating down, left-to-right.",
          "Whenever `alpha >= beta`, prune the remaining sibling subtree and add **all of its leaf descendants** without visiting them.",
          "Sample 1 output: `[-1,-1,-1,7,5,3,8]` -> `5 1`. (Note: on Sample 2, exact MAX-root minimax gives `10 0`; the exam sheet's `8 4` is a print typo.)"
        ]
      },
      {
        heading: "3. AI Quiz 1: A* + Minimax on the Campus Graph",
        bullets: [
          "6x6 campus cost matrix (`999` = no connection), MainGate(`0`) -> Library(`5`), heuristics `[8,7,6,5,3,0]`.",
          "Part 1: A* finds optimal route `[0, 2, 1, 4, 5]` with cost `9`. Part 2: Minimax evaluates decisions alternating MAX/MIN down to `depth == 0` or `GOAL`."
        ]
      }
    ],
    quiz: [
      {
        q: "In Mid Q1, the A* cost g(n) accumulates:",
        options: ["Latency", "Energy consumption", "Bandwidth", "Hop count"],
        answer: 1,
        explain: "The objective is minimum total energy; latency and bandwidth are constraints."
      },
      {
        q: "Why must the search state include latency/bottleneck information?",
        options: [
          "For faster sorting",
          "Because the same node reached with different latency/bandwidth is a different feasibility state",
          "To avoid heuristics",
          "It is not needed"
        ],
        answer: 1,
        explain: "A cheaper-energy path might violate the latency cap, so states differ by QoS accumulators."
      },
      {
        q: "In Mid Q2, when a subtree is pruned you must count:",
        options: [
          "Only the subtree root",
          "All leaf descendants of the pruned subtree",
          "Nothing",
          "The internal nodes"
        ],
        answer: 1,
        explain: "Every leaf under a pruned subtree is skipped — count them all without visiting."
      },
      {
        q: "The heuristic in Mid Q1 must be:",
        options: [
          "An overestimate of remaining energy",
          "Admissible (never overestimates) with h(T) = 0",
          "Zero everywhere",
          "Random"
        ],
        answer: 1,
        explain: "Admissibility guarantees A* returns the optimal energy path."
      },
      {
        q: "If no feasible path exists in Mid Q1, the program prints:",
        options: ["0", "NO PATH", "Empty path", "Error"],
        answer: 1,
        explain: "The exam specification requires printing NO PATH."
      }
    ],
    drill: {
      title: "Mid Q2 core: alpha-beta with pruned-leaf counting",
      prompt: "Fill in the blank to update alpha after a MAX child.",
      template: `def alphabeta(node, alpha, beta, is_max):
    if node.value is not None:
        return node.value
    if is_max:
        best = -inf
        for child in (node.left, node.right):
            if alpha >= beta:
                pruned_leaves += count_leaves(child)
                continue
            best = max(best, alphabeta(child, alpha, beta, False))
            alpha = max(alpha, ___)
    return best`,
      blanks: [
        { id: 0, answer: "best", accept: ["best"], hint: "Update alpha with the best value so far" }
      ]
    },
    exercises: [
      {
        id: "mid-q1",
        title: "Mid Q1: QoS-Constrained A* Network Routing",
        prompt: "Parse N, M, edges (u v latency bandwidth energy), S T max_latency min_bandwidth, N heuristics, blocked nodes, blocked edges. Build an adjacency list; run A* (priority queue, energy cost, tie-break by lower latency, admissible heuristic) rejecting paths over max_latency, below min_bandwidth, or through blocked nodes/edges; print optimal path, total latency, bottleneck bandwidth, total energy — or NO PATH.",
        blueprint: [
          "Parse all input fields + build adjacency list storing (v, lat, bw, en)",
          "State = (node, latency_used, bottleneck_bw); pq priority = (g + h, latency_used, g, state)",
          "Skip blocked nodes/edges; enforce latency <= max_lat and bw >= min_bw",
          "Reconstruct path via parents; print totals or NO PATH; note complexity"
        ],
        starter: `import heapq

data = """5 7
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
1 1 1"""

# Note: Exam sheet line 12 prints "1 1" for "1 blocked connection: 1 -> 1" (K=1, u=1, v=1).
# Write constrained A* below:
`,
        solution: `import heapq

data = """5 7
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
1 1 1"""

# Exam sheet line 12 omits the second endpoint ("1 1" = K=1 edge (1,1)).
it = iter(data.split())
N, M = int(next(it)), int(next(it))
adj = {i: [] for i in range(1, N + 1)}
for _ in range(M):
    u, v, lat, bw, en = (int(next(it)) for _ in range(5))
    adj[u].append((v, lat, bw, en))
S, T, max_lat, min_bw = (int(next(it)) for _ in range(4))
h = {i: int(next(it)) for i in range(1, N + 1)}
B = int(next(it))
blocked_nodes = {int(next(it)) for _ in range(B)}
K = int(next(it))
blocked_edges = {(int(next(it)), int(next(it))) for _ in range(K)}


def astar():
    start_state = (S, 0, float("inf"))
    # (f = g + h, latency tie-breaker, g = energy, state)
    pq = [(h[S], 0, 0, start_state)]
    best = {start_state: (0, 0)}
    parent = {start_state: None}
    while pq:
        f, lat_used, g, state = heapq.heappop(pq)
        node, _, bw_min = state
        if (g, lat_used) > best.get(state, (float("inf"), float("inf"))):
            continue
        if node == T:
            path, cur = [], state
            while cur is not None:
                path.append(cur[0])
                cur = parent[cur]
            return path[::-1], lat_used, bw_min, g
        for v, lat, bw, en in adj[node]:
            if v in blocked_nodes or (node, v) in blocked_edges:
                continue
            nlat = lat_used + lat
            if nlat > max_lat:
                continue
            nbw = min(bw_min, bw)
            if nbw < min_bw:
                continue
            ng = g + en
            nstate = (v, nlat, nbw)
            if (ng, nlat) < best.get(nstate, (float("inf"), float("inf"))):
                best[nstate] = (ng, nlat)
                parent[nstate] = state
                heapq.heappush(pq, (ng + h[v], nlat, ng, nstate))
    return None


result = astar()
if result is None:
    print("NO PATH")
else:
    path, lat, bw, en = result
    print("Path:", " -> ".join(map(str, path)))
    print(f"Total Latency: {lat}")
    print(f"Bottleneck Bandwidth: {bw}")
    print(f"Total Energy: {en}")
# Complexity: O(E_states log V_states) where E_states <= M * max_lat.`,
        checks: [
          { label: "Parses full input format", pattern: "blocked_nodes|blocked_edges" },
          { label: "Adjacency list with lat/bw/energy", pattern: "adj\\[u\\]\\.append|adj" },
          { label: "A* priority queue with heuristic", pattern: "heapq\\.(heappush|heappop)" },
          { label: "Latency cap + bandwidth floor enforced", pattern: "max_lat|min_bw" },
          { label: "Blocked nodes/edges skipped", pattern: "blocked" },
          { label: "Prints path + totals or NO PATH", pattern: "NO PATH|Total Latency|Total Energy" }
        ]
      },
      {
        id: "mid-q2",
        title: "Mid Q2: Alpha-Beta with Pruned-Leaf Counting (Level Order)",
        prompt: "Parse N and the level-order array (-1 = internal, value = leaf). Build the binary tree, run alpha-beta (MAX root, left-to-right), count ALL leaf descendants of pruned subtrees without visiting them, and print 'minimax_score pruned_leaves'. Verify: [-1,-1,-1,7,5,3,8] -> '5 1'; 15-node sample -> '8 4'.",
        blueprint: [
          "Build tree from level-order array (children at 2i+1, 2i+2)",
          "count_leaves(node) for skipped subtrees",
          "alphabeta(node, alpha, beta, is_max): prune when alpha >= beta, add count_leaves(child)",
          "Print score + pruned count; test both exam samples"
        ],
        starter: `class Node:
    def __init__(self, value=None):
        self.value = value
        self.left = None
        self.right = None

# Sample 1: [-1, -1, -1, 7, 5, 3, 8] -> "5 1"
# Sample 2: 15 nodes -> exact MAX-root minimax is "10 0" (exam sheet prints "8 4" as a typo)
# Write the level-order builder + alpha-beta below:
`,
        solution: `class Node:
    def __init__(self, value=None):
        self.value = value
        self.left = None
        self.right = None


def build(arr):
    nodes = [Node(None if v == -1 else v) for v in arr]
    for i, node in enumerate(nodes):
        if 2 * i + 1 < len(nodes):
            node.left = nodes[2 * i + 1]
        if 2 * i + 2 < len(nodes):
            node.right = nodes[2 * i + 2]
    return nodes[0]


def count_leaves(node):
    if node is None:
        return 0
    if node.value is not None:
        return 1
    return count_leaves(node.left) + count_leaves(node.right)


pruned = 0


def alphabeta(node, alpha, beta, is_max):
    global pruned
    if node.value is not None:
        return node.value
    if is_max:
        best = -float('inf')
        for child in (node.left, node.right):
            if child is None:
                continue
            if alpha >= beta:
                pruned += count_leaves(child)
                continue
            best = max(best, alphabeta(child, alpha, beta, False))
            alpha = max(alpha, best)
        return best
    else:
        best = float('inf')
        for child in (node.left, node.right):
            if child is None:
                continue
            if alpha >= beta:
                pruned += count_leaves(child)
                continue
            best = min(best, alphabeta(child, alpha, beta, True))
            beta = min(beta, best)
        return best


for sample in ([-1, -1, -1, 7, 5, 3, 8],
               [-1, -1, -1, -1, -1, -1, -1, 12, 8, 6, 10, 4, 14, 2, 9]):
    pruned = 0
    score = alphabeta(build(sample), -float('inf'), float('inf'), True)
    print(f"{score} {pruned}")`,
        checks: [
          { label: "Builds tree from level-order array", pattern: "2 \\* i \\+ 1|build" },
          { label: "Counts leaves of pruned subtrees", pattern: "count_leaves" },
          { label: "Prunes when alpha >= beta", pattern: "alpha >= beta" },
          { label: "MAX root, alternating players", pattern: "is_max" },
          { label: "Prints score + pruned count", pattern: "print\\(f\"\\{score\\}" }
        ]
      },
      {
        id: "mid-q3",
        title: "AI Quiz 1: Campus A* + Minimax (MainGate -> Library)",
        prompt: "Using the 6x6 campus cost matrix (999 = no connection) and h=[8,7,6,5,3,0]: (1) A* from node 0 to 5 — print route, total cost, explored nodes; (2) Minimax over the graph structure with alternating MAX/MIN decisions and terminal/depth-0 evaluation — print the evaluation process.",
        blueprint: [
          "Cost matrix + neighbors (cost < 999)",
          "A*: f = g + h, priority queue, parent tracking, explored list",
          "Minimax: alternate MAX/MIN by depth, stop at depth == 0 or GOAL, guard against cycles"
        ],
        starter: `cost = [
    [0,   4,   2,   7, 999, 999],
    [999, 0, 999, 999,   3,   9],
    [999, 1,   0,   5, 999, 999],
    [999, 999, 999, 0,   2,   6],
    [999, 999, 999, 999, 0,   3],
    [999, 999, 999, 999, 999, 0],
]
h = [8, 7, 6, 5, 3, 0]
GOAL = 5

# Write A* and Minimax below:
`,
        solution: `import heapq

cost = [
    [0,   4,   2,   7, 999, 999],
    [999, 0, 999, 999,   3,   9],
    [999, 1,   0,   5, 999, 999],
    [999, 999, 999, 0,   2,   6],
    [999, 999, 999, 999, 0,   3],
    [999, 999, 999, 999, 999, 0],
]
h = [8, 7, 6, 5, 3, 0]
GOAL = 5
names = ["MainGate", "BlockA", "Cafeteria", "Lab", "BlockB", "Library"]


def neighbors(node):
    return [(j, cost[node][j]) for j in range(6) if cost[node][j] < 999 and j != node]


# --- Part 1: A* Search ---
def astar(start, goal):
    pq = [(h[start], 0, start)]
    g_score = {start: 0}
    parent = {start: None}
    explored = []
    while pq:
        f, g, node = heapq.heappop(pq)
        explored.append(node)
        if node == goal:
            path, cur = [], node
            while cur is not None:
                path.append(cur)
                cur = parent[cur]
            return path[::-1], g, explored
        for nb, w in neighbors(node):
            ng = g + w
            if ng < g_score.get(nb, float("inf")):
                g_score[nb] = ng
                parent[nb] = node
                heapq.heappush(pq, (ng + h[nb], ng, nb))
    return None, None, explored


path, total, explored = astar(0, GOAL)
print("=== A* Search ===")
print("Route:", " -> ".join(names[n] for n in path))
print("Node IDs:", path)
print("Total travel cost:", total)
print("Nodes explored:", explored)


# --- Part 2: Minimax on the graph structure ---
def minimax(node, depth, is_max, path_so_far):
    if node == GOAL or depth == 0:
        score = h[node] + sum(cost[path_so_far[i]][path_so_far[i + 1]] for i in range(len(path_so_far) - 1))
        return score, path_so_far
    moves = [(nb, w) for nb, w in neighbors(node) if nb not in path_so_far]
    if not moves:
        return h[node], path_so_far
    results = [minimax(nb, depth - 1, not is_max, path_so_far + [nb]) for nb, _ in moves]
    # Note: lower cost/distance is better if minimizing; here MAX/MIN alternate per spec
    return max(results, key=lambda r: r[0]) if is_max else min(results, key=lambda r: r[0])


print("\\n=== Minimax Evaluation ===")
val, mm_path = minimax(0, 4, True, [0])
print(f"Minimax backed-up value from MainGate (depth 4): {val}")
print("Evaluated route:", " -> ".join(names[n] for n in mm_path))`,
        checks: [
          { label: "Cost matrix with 999 = no connection", pattern: "999" },
          { label: "A* with f = g + h", pattern: "ng \\+ h|g \\+ h" },
          { label: "Prints route, cost, explored nodes", pattern: "explored|Total travel cost" },
          { label: "Minimax alternates MAX/MIN", pattern: "def minimax" },
          { label: "Terminal/depth-0 evaluation", pattern: "depth == 0|node == GOAL" }
        ]
      }
    ]
  },
  {
    id: "quiz-1",
    badge: "Quiz 1 • Fall 2026",
    title: "Quiz 1: Student Performance Analysis + Iris (Full Paper)",
    subtitle: "The complete Fall 2026 Quiz 1 — Parts A-H student analysis with feature engineering, gender breakdown, four charts and a final report, plus the Iris question.",
    sourceFile: "Quiz 1 (Fall 2026)",
    concepts: [
      {
        heading: "1. What Quiz 1 Tests",
        bullets: [
          "Loading, exploration, cleaning, range validation, statistics, **feature engineering**, group analysis, and **visualization**.",
          "Part E formulas: `Average_Quiz = (Q1+Q2+Q3)/3`, rates as `(part/total) * 100`. Part G: `groupby('gender')`. Part H: four labeled charts + automatic 12-line final report.",
          "Question 2 repeats the same full workflow on **Iris.csv** (150 flowers, 3 species)."
        ]
      }
    ],
    quiz: [
      {
        q: "Average_Quiz is defined as:",
        options: [
          "(Quiz1 + Quiz2 + Quiz3) / 3",
          "Quiz1 + Quiz2 + Quiz3",
          "(Quiz1 + Midterm + Final) / 3",
          "Max of the three quizzes"
        ],
        answer: 0,
        explain: "Average_Quiz = (Quiz1 + Quiz2 + Quiz3) / 3, per the paper."
      },
      {
        q: "Lecture_Attendance_Rate is:",
        options: [
          "lectures_attended / total_lectures",
          "(lectures_attended / total_lectures) * 100",
          "total_lectures - lectures_attended",
          "lectures_attended * total_lectures"
        ],
        answer: 1,
        explain: "Rates are percentages: (part / total) * 100."
      },
      {
        q: "To find the top 10 students by overall performance you use:",
        options: ["df.sort_values()", "df.nlargest(10, 'Overall_Performance')", "df.head(10)", "df.max()"],
        answer: 1,
        explain: "nlargest returns the 10 rows with the largest values in the column."
      },
      {
        q: "Gender-based averages are computed with:",
        options: ["df.groupby('gender').mean()", "df['gender'].mean()", "df.sort_values('gender')", "df.pivot()"],
        answer: 0,
        explain: "groupby splits rows by gender; .mean() averages each group."
      },
      {
        q: "Which chart shows the distribution of previous GPA?",
        options: ["Bar chart", "Histogram", "Scatter plot", "Line chart"],
        answer: 1,
        explain: "A histogram bins one numeric column into a frequency distribution."
      }
    ],
    drill: {
      title: "Quiz 1 core: engineer rates + top performers",
      prompt: "Fill in the 3 blanks for the Quiz 1 feature-engineering core.",
      template: `df["Average_Quiz"] = (df["Quiz1"] + df["Quiz2"] + df["Quiz3"]) / ___
df["Lecture_Attendance_Rate"] = (df["lectures_attended"] / df["total_lectures"]) * ___
top10 = df.___(10, "Overall_Performance")
print(top10[["name", "Overall_Performance"]])`,
      blanks: [
        { id: 0, answer: "3", accept: ["3"], hint: "Three quizzes" },
        { id: 1, answer: "100", accept: ["100"], hint: "Convert to a percentage" },
        { id: 2, answer: "nlargest", accept: ["nlargest"], hint: "Top-N rows by a column" }
      ]
    },
    exercises: [
      {
        id: "quiz1-q1",
        title: "Quiz 1 Q1: Student Performance — Full Paper (Parts A–H)",
        prompt: "Complete the full Quiz 1 Q1 on student_performance.csv (click `+ Mini CSV Data` offline): Parts A-D (load, explore, clean, validate ranges, stats), Part E (Average_Quiz, Assignment_Submission_Rate, Lecture_Attendance_Rate, Lab_Attendance_Rate, Overall_Performance), Part F (top-10, bottom-10, attendance<75%, high-GPA/low-final, highest quiz/mid/final/GPA), Part G (gender groupby averages + best gender), Part H (4 labeled charts), and automatic 12-line final report.",
        blueprint: [
          "Parts A-D: load, explore, classify attributes, clean, validate marks, stats",
          "Part E: engineer the 5 attributes",
          "Part F: nlargest/nsmallest, filters, idxmax winners",
          "Part G-H: gender groupby + 4 labeled charts + 12-line final report"
        ],
        starter: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

df = pd.read_csv("student_performance.csv")
# Write the complete Quiz 1 Q1 solution below:
`,
        solution: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

df = pd.read_csv("student_performance.csv")

# Parts A-D
print(df.head(10)); print(df.tail(10)); print(df.shape); print(df.dtypes)
print("Missing:\\n", df.isnull().sum())
df = df.drop_duplicates().fillna(df.median(numeric_only=True))
mark_cols = ["quiz1_marks", "quiz2_marks", "quiz3_marks", "midterm_marks", "final_marks"]
for col in mark_cols:
    df[col] = df[col].clip(0, 100)

# Part E: Feature engineering
df["Average_Quiz"] = (df["quiz1_marks"] + df["quiz2_marks"] + df["quiz3_marks"]) / 3
df["Assignment_Submission_Rate"] = (df["assignments_submitted"] / df["total_assignments"]) * 100
df["Lecture_Attendance_Rate"] = (df["lectures_attended"] / df["total_lectures"]) * 100
df["Lab_Attendance_Rate"] = (df["labs_attended"] / df["total_lab_sessions"]) * 100
df["Overall_Performance"] = (df["Average_Quiz"] + df["midterm_marks"] + df["final_marks"]) / 3

# Part F
print(df.nlargest(10, "Overall_Performance")[["name", "Overall_Performance"]])
print(df.nsmallest(10, "Overall_Performance")[["name", "Overall_Performance"]])
print(df[df["Lecture_Attendance_Rate"] < 75][["name", "Lecture_Attendance_Rate"]])
avg_gpa, avg_final = df["previous_gpa"].mean(), df["final_marks"].mean()
print(df[(df["previous_gpa"] > avg_gpa) & (df["final_marks"] < avg_final)][["name", "previous_gpa", "final_marks"]])
print("Highest quiz avg:", df.loc[df["Average_Quiz"].idxmax(), "name"])
print("Highest midterm:", df.loc[df["midterm_marks"].idxmax(), "name"])
print("Highest final:", df.loc[df["final_marks"].idxmax(), "name"])
print("Highest GPA:", df.loc[df["previous_gpa"].idxmax(), "name"])

# Part G
g = df.groupby("gender").mean(numeric_only=True)
print(g[["quiz1_marks", "midterm_marks", "final_marks", "previous_gpa", "Lecture_Attendance_Rate"]])
print("Best gender:", g["Overall_Performance"].idxmax())

# Part H
plt.figure(); plt.bar(g.index, g["final_marks"])
plt.title("Average Final Marks by Gender"); plt.xlabel("Gender"); plt.ylabel("Average Final Marks"); plt.grid(axis="y"); plt.show()
plt.figure(); plt.hist(df["previous_gpa"], bins=15)
plt.title("Distribution of Previous GPA"); plt.xlabel("Previous GPA"); plt.ylabel("Frequency"); plt.show()
plt.figure(); plt.scatter(df["Lecture_Attendance_Rate"], df["final_marks"])
plt.title("Lecture Attendance vs Final Marks"); plt.xlabel("Lecture Attendance %"); plt.ylabel("Final Marks"); plt.show()
top10 = df.nlargest(10, "Overall_Performance")
plt.figure(); plt.bar(top10["name"], top10["Overall_Performance"])
plt.title("Top 10 Students by Overall Performance"); plt.xlabel("Student"); plt.ylabel("Overall Performance"); plt.xticks(rotation=45); plt.show()

# Final report
print(f"Total Students: {len(df)}")
print(f"Average GPA: {df['previous_gpa'].mean():.2f}")
print(f"Average Quiz Score: {df['Average_Quiz'].mean():.2f}")
print(f"Average Midterm: {df['midterm_marks'].mean():.2f}")
print(f"Average Final: {df['final_marks'].mean():.2f}")
print(f"Highest GPA: {df['previous_gpa'].max():.2f}")
print(f"Highest Final Marks: {df['final_marks'].max():.2f}")
print(f"Average Lecture Attendance: {df['Lecture_Attendance_Rate'].mean():.2f}%")
print(f"Average Lab Attendance: {df['Lab_Attendance_Rate'].mean():.2f}%")
print(f"Number of Students Below 75% Attendance: {(df['Lecture_Attendance_Rate'] < 75).sum()}")
print(f"Top Performing Student: {df.loc[df['Overall_Performance'].idxmax(), 'name']}")
print(f"Lowest Performing Student: {df.loc[df['Overall_Performance'].idxmin(), 'name']}")`,
        checks: [
          { label: "Engineers all 5 attributes", pattern: "Average_Quiz.*=|Assignment_Submission_Rate.*=|Overall_Performance.*=" },
          { label: "Top/bottom-10 + filters", pattern: "nlargest|nsmallest" },
          { label: "Gender groupby analysis", pattern: "groupby\\(\"gender\"\\)|groupby\\('gender'\\)" },
          { label: "Four labeled charts", pattern: "plt\\.(bar|hist|scatter)" },
          { label: "Automatic final report", pattern: "Total Students|Top Performing Student" }
        ]
      },
      {
        id: "quiz1-q2",
        title: "Quiz 1 Q2: Iris Analysis — Full Paper",
        prompt: "Complete the Iris paper: load Iris.csv (or sklearn load_iris), first/last 10, shape/names/dtypes, attribute types, missing & duplicates, stats for 4 measurements, species with highest averages, species counts & percentages, histogram + scatter + bar chart, auto-determine largest-petal species, final summary report.",
        blueprint: [
          "Load Iris.csv or load_iris renamed cleanly",
          "Stats for SepalLength, SepalWidth, PetalLength, PetalWidth",
          "groupby Species: averages, counts, percentages, idxmax winners",
          "Three labeled charts + largest-petal auto-determination + summary"
        ],
        starter: `import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris

if os.path.exists("Iris.csv"):
    df = pd.read_csv("Iris.csv")
else:
    iris = load_iris(as_frame=True)
    df = iris.frame.copy()
    df.columns = ["SepalLength", "SepalWidth", "PetalLength", "PetalWidth", "Species"]
    df["Species"] = df["Species"].map(dict(enumerate(iris.target_names)))
# Write the complete Iris solution below:
`,
        solution: `import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris

if os.path.exists("Iris.csv"):
    df = pd.read_csv("Iris.csv")
else:
    iris = load_iris(as_frame=True)
    df = iris.frame.copy()
    df.columns = ["SepalLength", "SepalWidth", "PetalLength", "PetalWidth", "Species"]
    df["Species"] = df["Species"].map(dict(enumerate(iris.target_names)))

print(df.head(10)); print(df.tail(10)); print(df.shape); print(df.columns.tolist()); print(df.dtypes)
print("Missing:\\n", df.isnull().sum()); print("Duplicates:", df.duplicated().sum())

def stats(s):
    return {"mean": round(s.mean(), 3), "median": round(s.median(), 3),
            "mode": s.mode().iloc[0], "min": s.min(), "max": s.max(),
            "range": round(s.max() - s.min(), 3)}

cols = ["SepalLength", "SepalWidth", "PetalLength", "PetalWidth"]
for col in cols:
    print(col, stats(df[col]))

by_species = df.groupby("Species")[cols].mean()
print(by_species)
counts = df["Species"].value_counts()
print(counts); print((counts / len(df) * 100).round(1))
for col in ["SepalLength", "PetalLength", "PetalWidth"]:
    print(f"Highest average {col}:", by_species[col].idxmax())

plt.figure(); plt.hist(df["PetalLength"], bins=15)
plt.title("Histogram of Petal Length"); plt.xlabel("Petal Length"); plt.ylabel("Frequency"); plt.show()
plt.figure(); plt.scatter(df["PetalLength"], df["PetalWidth"])
plt.title("Petal Length vs Petal Width"); plt.xlabel("Petal Length"); plt.ylabel("Petal Width"); plt.show()
plt.figure(); plt.bar(by_species.index.astype(str), by_species["PetalLength"])
plt.title("Average Petal Length by Species"); plt.xlabel("Species"); plt.ylabel("Average Petal Length"); plt.show()

print(f"Species with largest average petal size: {by_species['PetalLength'].idxmax()}")
print("Summary: 150 flowers across 3 species; petal size separates the species clearly.")`,
        checks: [
          { label: "Loads & explores Iris", pattern: "load_iris|read_csv" },
          { label: "Stats for 4 measurements", pattern: "mean|median|mode" },
          { label: "Species groupby + percentages", pattern: "groupby|value_counts" },
          { label: "Three labeled charts", pattern: "plt\\.(hist|scatter|bar)" },
          { label: "Auto-determines largest-petal species", pattern: "idxmax" }
        ]
      }
    ]
  },
  {
    id: "quiz-2",
    badge: "Quiz 2 • Fall 2026",
    title: "Quiz 2: Loan Approval — Preprocessing, PyTorch Perceptron, K-Fold, SHAP/LIME",
    subtitle: "The complete Fall 2026 Quiz 2 — leakage-free preprocessing, a PyTorch perceptron, 5-fold CV, and explainable AI with SHAP and LIME.",
    sourceFile: "Quiz 2 (Fall 2026)",
    concepts: [
      {
        heading: "1. Quiz 2 Pipeline (Q1–Q3)",
        bullets: [
          "Explore: shape, columns, dtypes, `describe()`, numeric vs categorical columns.",
          "Preprocess without data leakage: `drop_duplicates()`, split 80/20 (`random_state=42`) BEFORE learning imputation medians/means/modes & scaling!",
          "LoanAmount -> median, ApplicantIncome -> mean, categoricals -> mode, Dependents `3+` -> `3` int, LabelEncode `Loan_Status` (Y=1, N=0), One-Hot categoricals, `StandardScaler` + IQR outlier check."
        ]
      },
      {
        heading: "2. PyTorch Perceptron & 5-Fold CV (Q4–Q5)",
        bullets: [
          "`class Perceptron(nn.Module)` with `nn.Linear` + `nn.Sigmoid`, `nn.BCELoss()`, 100 epochs.",
          "**5-Fold CV**: train a fresh model on 4 folds, validate on 1, average accuracy across 5 folds."
        ],
        code: `class Perceptron(nn.Module):
    def __init__(self, n_features):
        super().__init__()
        self.linear = nn.Linear(n_features, 1)
        self.sigmoid = nn.Sigmoid()

    def forward(self, x):
        return self.sigmoid(self.linear(x))`
      },
      {
        heading: "3. Explainable AI: SHAP & LIME (Q6)",
        bullets: [
          "**SHAP**: `shap.Explainer` -> SHAP values -> summary plot -> top influential features.",
          "**LIME**: `LimeTabularExplainer` -> `explain_instance` on one customer -> top-5 features."
        ]
      }
    ],
    quiz: [
      {
        q: "Missing LoanAmount values are replaced with:",
        options: ["Mean", "Median", "Mode", "Zero"],
        answer: 1,
        explain: "The paper specifies median for LoanAmount (robust to outliers)."
      },
      {
        q: "Missing categorical values (Gender, Married, ...) are replaced with:",
        options: ["Mean", "Median", "Mode", "Drop the rows"],
        answer: 2,
        explain: "Categorical missing values use the most frequent value (mode)."
      },
      {
        q: "The target Loan_Status is encoded as:",
        options: ["Y=0, N=1", "Y=1, N=0", "One-hot", "Ordinal"],
        answer: 1,
        explain: "Label encoding: Y (approved) = 1, N = 0."
      },
      {
        q: "In the PyTorch perceptron, the loss is:",
        options: ["CrossEntropyLoss", "BCELoss", "MSELoss", "HingeLoss"],
        answer: 1,
        explain: "Binary classification with sigmoid output uses BCELoss."
      },
      {
        q: "5-Fold CV trains how many models?",
        options: ["1", "4", "5 (a fresh model per fold)", "20"],
        answer: 2,
        explain: "Each fold trains its own fresh model and validates on the held-out fold."
      }
    ],
    drill: {
      title: "Quiz 2 core: impute + encode + split",
      prompt: "Fill in the 3 blanks for the Quiz 2 preprocessing core.",
      template: `df = df.drop_duplicates()
df["LoanAmount"] = df["LoanAmount"].fillna(df["LoanAmount"].___())
df["Gender"] = df["Gender"].fillna(df["Gender"].___())
df["Loan_Status"] = df["Loan_Status"].map({"Y": 1, "N": 0})
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=___)`,
      blanks: [
        { id: 0, answer: "median()", accept: ["median()"], hint: "Numeric imputation for LoanAmount" },
        { id: 1, answer: "mode()[0]", accept: ["mode()[0]"], hint: "Categorical imputation" },
        { id: 2, answer: "42", accept: ["42"], hint: "The paper's random state" }
      ]
    },
    exercises: [
      {
        id: "quiz2-q1",
        title: "Quiz 2 Q1–Q3: Loan Data — Explore, Preprocess, Split",
        prompt: "Load `loan_data.csv` (click `+ Mini CSV Data` offline): first 10 / last 5 rows, shape/columns/dtypes, missing counts, describe(), numeric vs categorical split. Preprocess without leakage: drop_duplicates; Dependents 3+->3 int; LabelEncode target Y=1/N=0; One-Hot categoricals; 80/20 split (random_state=42) FIRST, then impute LoanAmount median / ApplicantIncome mean / categorical modes + StandardScaler fit on train ONLY; IQR outlier check; display before/after shapes.",
        blueprint: [
          "Explore: head/tail/shape/dtypes/isnull/describe/select_dtypes",
          "drop_duplicates; Dependents '3+' -> 3; LabelEncode Loan_Status; One-Hot",
          "80/20 split random_state=42 BEFORE fitting imputers/scalers",
          "Fit median/mean/mode + StandardScaler on X_train only, transform X_test; IQR outlier check"
        ],
        starter: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler

df = pd.read_csv("loan_data.csv")
# Write the full Q1-Q3 solution below:
`,
        solution: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler

df = pd.read_csv("loan_data.csv")

# Q1: Exploration
print(df.head(10)); print(df.tail(5)); print(df.shape); print(df.columns.tolist()); print(df.dtypes)
print(df.isnull().sum()); print(df.describe())
print("Numerical:", df.select_dtypes(include=[np.number]).columns.tolist())
print("Categorical:", df.select_dtypes(exclude=[np.number]).columns.tolist())

# Q2 & Q3: Leakage-free preprocessing
print("Before:", df.shape)
df = df.drop_duplicates()
df["Dependents"] = df["Dependents"].replace("3+", 3)
df["Loan_Status"] = df["Loan_Status"].map({"Y": 1, "N": 0})

# Split FIRST before learning imputation stats or scaling
X = df.drop(columns=["Loan_Status", "Loan_ID"])
y = df["Loan_Status"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Learn imputation rules on train only
la_med = X_train["LoanAmount"].median()
inc_mean = X_train["ApplicantIncome"].mean()
for part in (X_train, X_test):
    part["LoanAmount"] = part["LoanAmount"].fillna(la_med)
    part["ApplicantIncome"] = part["ApplicantIncome"].fillna(inc_mean)

for col in ["Gender", "Married", "Dependents", "Self_Employed", "Loan_Amount_Term", "Credit_History", "Property_Area"]:
    m = X_train[col].mode()[0]
    X_train[col] = X_train[col].fillna(m)
    X_test[col] = X_test[col].fillna(m)

X_train["Dependents"] = X_train["Dependents"].astype(int)
X_test["Dependents"] = X_test["Dependents"].astype(int)

# One-hot encoding (aligned to train columns)
oh_cols = ["Gender", "Married", "Education", "Self_Employed", "Property_Area"]
X_train = pd.get_dummies(X_train, columns=oh_cols, drop_first=True)
X_test = pd.get_dummies(X_test, columns=oh_cols, drop_first=True).reindex(columns=X_train.columns, fill_value=0)

# IQR outlier check
for col in ["ApplicantIncome", "LoanAmount"]:
    q1, q3 = X_train[col].quantile(0.25), X_train[col].quantile(0.75)
    iqr = q3 - q1
    out = ((X_train[col] < q1 - 1.5 * iqr) | (X_train[col] > q3 + 1.5 * iqr)).sum()
    print(f"{col} outliers (train): {out}")

# StandardScaler fit on train only
numeric = X_train.select_dtypes(include=[np.number]).columns.tolist()
scaler = StandardScaler()
X_train[numeric] = scaler.fit_transform(X_train[numeric])
X_test[numeric] = scaler.transform(X_test[numeric])
print("After:", X_train.shape, X_test.shape)`,
        checks: [
          { label: "Explores dataset (shape/dtypes/describe)", pattern: "describe\\(\\)|\\.shape" },
          { label: "Dedupes + imputes median/mean/mode", pattern: "drop_duplicates|fillna" },
          { label: "Dependents 3+ -> 3 int", pattern: "3\\+" },
          { label: "LabelEncodes target Y=1/N=0", pattern: "map\\(\\{\"Y\": 1" },
          { label: "One-hot categoricals", pattern: "get_dummies" },
          { label: "IQR outlier check", pattern: "quantile|IQR" },
          { label: "80/20 split random_state=42, scaler fit on train", pattern: "random_state=42|fit_transform" }
        ]
      },
      {
        id: "quiz2-q2",
        title: "Quiz 2 Q4–Q5: PyTorch Perceptron + 5-Fold CV",
        prompt: "Build Perceptron(nn.Module) with nn.Linear + Sigmoid, convert data to tensors, train with BCELoss for 100 epochs, predict and compute accuracy. Then run 5-Fold CV (fresh model per fold, train on 4, validate on 1, repeat 5x) and print average accuracy.",
        blueprint: [
          "Load & preprocess loan_data.csv cleanly",
          "Perceptron class: Linear + Sigmoid forward; BCELoss; Adam",
          "100-epoch loop: zero_grad, forward, loss, backward, step; test accuracy",
          "KFold(5, shuffle=True, random_state=42): fresh model per fold, average accuracy"
        ],
        starter: `import numpy as np
import pandas as pd
import torch
import torch.nn as nn
from sklearn.model_selection import train_test_split, KFold
from sklearn.preprocessing import StandardScaler

# Click "+ Mini CSV Data" if loan_data.csv is not present.
# Write the Perceptron + K-Fold CV below:
`,
        solution: `import numpy as np
import pandas as pd
import torch
import torch.nn as nn
from sklearn.model_selection import train_test_split, KFold
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("loan_data.csv").drop_duplicates()
df["Dependents"] = df["Dependents"].replace("3+", 3)
df["Loan_Status"] = df["Loan_Status"].map({"Y": 1, "N": 0})
df = df.fillna(df.median(numeric_only=True))
for c in df.select_dtypes(exclude=[np.number]).columns:
    if c != "Loan_ID":
        df[c] = df[c].fillna(df[c].mode()[0])
df["Dependents"] = df["Dependents"].astype(int)
X = pd.get_dummies(df.drop(columns=["Loan_Status", "Loan_ID"]), drop_first=True).astype(float)
y = df["Loan_Status"].astype(float)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)


class Perceptron(nn.Module):
    def __init__(self, n_features):
        super().__init__()
        self.linear = nn.Linear(n_features, 1)
        self.sigmoid = nn.Sigmoid()

    def forward(self, x):
        return self.sigmoid(self.linear(x))


def train_model(X_tr, y_tr, X_val, epochs=100):
    model = Perceptron(X_tr.shape[1])
    criterion = nn.BCELoss()
    optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
    X_t = torch.tensor(X_tr, dtype=torch.float32)
    y_t = torch.tensor(y_tr.reshape(-1, 1), dtype=torch.float32)
    for _ in range(epochs):
        optimizer.zero_grad()
        loss = criterion(model(X_t), y_t)
        loss.backward()
        optimizer.step()
    with torch.no_grad():
        preds = (model(torch.tensor(X_val, dtype=torch.float32)) > 0.5).float().numpy().ravel()
    return preds


# Q4: Evaluate on test
preds = train_model(X_train_s, y_train.values, X_test_s)
print(f"Test accuracy: {(preds == y_test.values).mean():.4f}")

# Q5: 5-Fold Cross Validation
X_all = StandardScaler().fit_transform(X.values)
y_all = y.values
kf = KFold(n_splits=5, shuffle=True, random_state=42)
fold_accs = []
for fold, (tr_idx, val_idx) in enumerate(kf.split(X_all), start=1):
    p = train_model(X_all[tr_idx], y_all[tr_idx], X_all[val_idx])
    a = (p == y_all[val_idx]).mean()
    fold_accs.append(a)
    print(f"Fold {fold} accuracy: {a:.4f}")
print(f"Average CV accuracy: {np.mean(fold_accs):.4f}")`,
        checks: [
          { label: "Perceptron nn.Module with Linear+Sigmoid", pattern: "class Perceptron|nn\\.Linear|nn\\.Sigmoid" },
          { label: "BCELoss + 100 epochs", pattern: "BCELoss|epochs=100|range\\(100\\)" },
          { label: "Tensors + zero_grad/backward/step", pattern: "torch\\.tensor|zero_grad|backward" },
          { label: "Predicts + accuracy", pattern: "no_grad|accuracy" },
          { label: "5-Fold CV fresh model per fold", pattern: "KFold|n_splits=5" }
        ]
      },
      {
        id: "quiz2-q3",
        title: "Quiz 2 Q6: Explainable AI — SHAP + LIME",
        prompt: "Implement SHAP (Explainer -> SHAP values -> summary plot -> most influential features) and LIME Tabular Explainer (explain one customer's prediction, top-5 features) on the preprocessed loan dataset.",
        blueprint: [
          "Load & split loan_data.csv; fit LogisticRegression/model on X_train",
          "SHAP: shap.Explainer, shap_values, summary/bar plot, rank top features",
          "LIME: LimeTabularExplainer on X_train, explain_instance for one customer, top-5"
        ],
        starter: `import numpy as np
import pandas as pd
import shap
from lime.lime_tabular import LimeTabularExplainer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

# Write self-contained SHAP + LIME explanations below:
`,
        solution: `import numpy as np
import pandas as pd
import shap
from lime.lime_tabular import LimeTabularExplainer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

df = pd.read_csv("loan_data.csv").drop_duplicates()
df["Dependents"] = df["Dependents"].replace("3+", 3)
df["Loan_Status"] = df["Loan_Status"].map({"Y": 1, "N": 0})
df = df.fillna(df.median(numeric_only=True))
for c in df.select_dtypes(exclude=[np.number]).columns:
    if c != "Loan_ID":
        df[c] = df[c].fillna(df[c].mode()[0])
df["Dependents"] = df["Dependents"].astype(int)
X = pd.get_dummies(df.drop(columns=["Loan_Status", "Loan_ID"]), drop_first=True).astype(float)
y = df["Loan_Status"].astype(int)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
scaler = StandardScaler()
X_train_s = pd.DataFrame(scaler.fit_transform(X_train), columns=X.columns)
X_test_s = pd.DataFrame(scaler.transform(X_test), columns=X.columns)

model = LogisticRegression(max_iter=1000).fit(X_train_s, y_train)

# SHAP
explainer = shap.Explainer(model, X_train_s)
shap_values = explainer(X_test_s)
shap.plots.bar(shap_values, max_display=10)
mean_abs = np.abs(shap_values.values).mean(axis=0)
top_shap = sorted(zip(X.columns, mean_abs), key=lambda x: -x[1])[:5]
print("Top SHAP features:", top_shap)

# LIME
lime_exp = LimeTabularExplainer(
    X_train_s.values, feature_names=list(X.columns),
    class_names=["Reject", "Approve"], mode="classification", random_state=42,
)
exp = lime_exp.explain_instance(X_test_s.values[0], model.predict_proba, num_features=5)
print("LIME explanation for customer 0:")
for feat, weight in exp.as_list():
    print(f"  {feat}: {weight:.3f}")`,
        checks: [
          { label: "SHAP Explainer + values", pattern: "shap\\.Explainer|shap_values" },
          { label: "SHAP summary/bar plot", pattern: "shap\\.plots|summary_plot|bar\\(" },
          { label: "Most influential features ranked", pattern: "mean.*abs|top|influential" },
          { label: "LIME Tabular Explainer", pattern: "LimeTabularExplainer" },
          { label: "Explains one customer, top-5", pattern: "explain_instance|num_features=5" }
        ]
      }
    ]
  },
  {
    id: "quiz-3",
    badge: "Quiz 3 • Fall 2026",
    title: "Quiz 3: Pneumonia X-Ray CNN (Keras) — Full Paper",
    subtitle: "The complete Fall 2026 Quiz 3 — dataset exploration, preprocessing with augmentation, a 3-block CNN, training, evaluation with confusion matrix, and prediction.",
    sourceFile: "Quiz 3 (Fall 2026)",
    concepts: [
      {
        heading: "1. Quiz 3 Pipeline (Q1–Q2)",
        bullets: [
          "Explore `train / test / val` folders: image counts per split & class (NORMAL vs PNEUMONIA), sample images, dimensions & channels.",
          "Preprocess: resize **150x150**, RGB, NumPy arrays, normalize **0-1**, encode NORMAL=0 / PNEUMONIA=1.",
          "Augment: rotation, zoom, horizontal flip, width/height shift; display original vs augmented samples."
        ]
      },
      {
        heading: "2. The CNN Architecture (Q3)",
        bullets: [
          "Input 150x150x3 -> Conv2D(32, ReLU) -> MaxPool -> Conv2D(64, ReLU) -> MaxPool -> Conv2D(128, ReLU) -> MaxPool -> Flatten -> Dense(128, ReLU) -> Dropout(0.5) -> Dense(1, Sigmoid)."
        ]
      },
      {
        heading: "3. Training, Evaluation & Prediction (Q4–Q6)",
        bullets: [
          "Compile: **Adam**, **Binary Crossentropy**, **accuracy**. Train **10 epochs**, batch size **32**, with validation data; save model.",
          "Evaluate: accuracy, precision, recall, F1, confusion matrix, train/val accuracy & loss curves.",
          "Predict: load a new X-ray, resize + normalize, predict class + confidence score."
        ],
        code: `model = tf.keras.Sequential([
    tf.keras.layers.Input(shape=(150, 150, 3)),
    tf.keras.layers.Conv2D(32, (3, 3), activation="relu"),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(64, (3, 3), activation="relu"),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(128, (3, 3), activation="relu"),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])`
      }
    ],
    quiz: [
      {
        q: "Images are resized to and normalized to:",
        options: ["224x224, 0-255", "150x150, 0-1", "300x300, 0-1", "150x150, 0-255"],
        answer: 1,
        explain: "Quiz 3 specifies 150x150 pixels with pixel values scaled from 0-255 to 0-1."
      },
      {
        q: "The output layer of the Quiz 3 CNN has:",
        options: ["2 neurons, softmax", "1 neuron, sigmoid", "128 neurons, relu", "10 neurons, softmax"],
        answer: 1,
        explain: "Binary classification (NORMAL/PNEUMONIA) uses one sigmoid neuron with binary crossentropy."
      },
      {
        q: "Dropout(0.5) means:",
        options: [
          "Drop 50% of the training data",
          "Randomly disable 50% of units during training",
          "Keep 50% of epochs",
          "Reduce image size by half"
        ],
        answer: 1,
        explain: "Dropout randomly zeroes half the units each step to prevent overfitting."
      },
      {
        q: "The model is compiled with:",
        options: ["SGD + MSE", "Adam + Binary Crossentropy + accuracy", "RMSprop + categorical crossentropy", "Adam + hinge"],
        answer: 1,
        explain: "Adam optimizer, binary crossentropy loss, accuracy metric."
      },
      {
        q: "Data augmentation in Quiz 3 includes:",
        options: [
          "Rotation, zoom, horizontal flip, width/height shift",
          "Only cropping",
          "Color inversion only",
          "No augmentation"
        ],
        answer: 0,
        explain: "Rotation, zoom, horizontal flipping, and width/height shifting are all listed."
      }
    ],
    drill: {
      title: "Quiz 3 core: CNN block + compile",
      prompt: "Fill in the 3 blanks for the Quiz 3 CNN core.",
      template: `model = tf.keras.Sequential([
    tf.keras.layers.Input(shape=(150, 150, 3)),
    tf.keras.layers.Conv2D(___, (3, 3), activation="relu"),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(1, activation=___)
])
model.compile(optimizer=___, loss="binary_crossentropy", metrics=["accuracy"])`,
      blanks: [
        { id: 0, answer: "32", accept: ["32"], hint: "First Conv2D filter count" },
        { id: 1, answer: '"sigmoid"', accept: ['"sigmoid"', "'sigmoid'"], hint: "Binary output activation" },
        { id: 2, answer: '"adam"', accept: ['"adam"', "'adam'"], hint: "The paper's optimizer" }
      ]
    },
    exercises: [
      {
        id: "quiz3-q1",
        title: "Quiz 3 Q1–Q2: X-Ray Dataset + Preprocessing & Augmentation",
        prompt: "Load train/test/val image folders (NORMAL/PNEUMONIA) — click `+ Mini CSV Data` to create a tiny synthetic `chest_xray/` folder offline: count images per folder and class, inspect shape/channels, resize to 150x150 RGB, normalize 0-1, encode NORMAL=0/PNEUMONIA=1, apply rotation/zoom/flip/shift augmentation, and display original vs augmented samples.",
        blueprint: [
          "Walk train/test/val folders; count images per split and class",
          "Inspect sample shape & RGB channels",
          "ImageDataGenerator: rescale 1/255, rotation/zoom/flip/shift",
          "flow_from_directory with target_size=(150,150), class_mode='binary'; plot samples"
        ],
        starter: `import os
import numpy as np
import tensorflow as tf
import matplotlib.pyplot as plt

BASE = "chest_xray"
IMG_SIZE = (150, 150)

# Click "+ Mini CSV Data" above to generate a tiny synthetic chest_xray/ folder offline.
# Write dataset exploration + preprocessing below:
`,
        solution: `import os
import numpy as np
import tensorflow as tf
import matplotlib.pyplot as plt

BASE = "chest_xray"
IMG_SIZE = (150, 150)

# Q1: Exploration
for split in ["train", "test", "val"]:
    for cls in ["NORMAL", "PNEUMONIA"]:
        path = os.path.join(BASE, split, cls)
        print(split, cls, len(os.listdir(path)) if os.path.exists(path) else 0)

normal_dir = os.path.join(BASE, "train", "NORMAL")
sample = tf.keras.utils.load_img(os.path.join(normal_dir, os.listdir(normal_dir)[0]))
print("Sample size:", sample.size, "| mode:", sample.mode)

# Q2: Preprocessing + augmentation
train_gen = tf.keras.preprocessing.image.ImageDataGenerator(
    rescale=1 / 255.0,
    rotation_range=20, zoom_range=0.2,
    horizontal_flip=True, width_shift_range=0.1, height_shift_range=0.1,
)
val_gen = tf.keras.preprocessing.image.ImageDataGenerator(rescale=1 / 255.0)

train_data = train_gen.flow_from_directory(
    os.path.join(BASE, "train"), target_size=IMG_SIZE, batch_size=32,
    class_mode="binary", color_mode="rgb",
)
val_data = val_gen.flow_from_directory(
    os.path.join(BASE, "val"), target_size=IMG_SIZE, batch_size=32,
    class_mode="binary", color_mode="rgb",
)
test_data = val_gen.flow_from_directory(
    os.path.join(BASE, "test"), target_size=IMG_SIZE, batch_size=32,
    class_mode="binary", color_mode="rgb",
)
print("Class indices (NORMAL=0, PNEUMONIA=1):", train_data.class_indices)

fig, axes = plt.subplots(2, 3, figsize=(9, 5))
for i in range(3):
    img, _ = next(train_data)
    axes[0][i].imshow(img[0]); axes[0][i].axis("off")
    aug, _ = next(train_data)
    axes[1][i].imshow(aug[0]); axes[1][i].axis("off")
plt.suptitle("Original (top) vs Augmented (bottom)")
plt.show()`,
        checks: [
          { label: "Counts images per folder/class", pattern: "listdir|flow_from_directory" },
          { label: "Resize 150x150 + RGB", pattern: "150|target_size|color_mode" },
          { label: "Normalize 0-1 (rescale)", pattern: "rescale=1 ?/ ?255" },
          { label: "Augmentation: rotation/zoom/flip/shift", pattern: "rotation_range|zoom_range|horizontal_flip|width_shift" },
          { label: "Binary class mode (NORMAL=0/PNEUMONIA=1)", pattern: "class_mode=\"binary\"|class_indices" },
          { label: "Displays original vs augmented", pattern: "imshow|suptitle" }
        ]
      },
      {
        id: "quiz3-q2",
        title: "Quiz 3 Q3–Q4: Build, Compile & Train the CNN",
        prompt: "Build the exact Quiz 3 CNN (Input 150x150x3, Conv32+Pool, Conv64+Pool, Conv128+Pool, Flatten, Dense128 ReLU, Dropout 0.5, Dense1 Sigmoid), compile with Adam + Binary Crossentropy + accuracy, train 10 epochs batch 32 with validation data, and save the model.",
        blueprint: [
          "Load train_data and val_data from chest_xray/ via ImageDataGenerator",
          "Sequential model with all 11 specified layers in order",
          "compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])",
          "fit(train_data, epochs=10, batch_size=32, validation_data=val_data); model.save()"
        ],
        starter: `import os
import tensorflow as tf

BASE = "chest_xray"
# Write data generators + CNN build + training below:
`,
        solution: `import os
import tensorflow as tf

BASE = "chest_xray"
train_gen = tf.keras.preprocessing.image.ImageDataGenerator(
    rescale=1 / 255.0, rotation_range=20, zoom_range=0.2,
    horizontal_flip=True, width_shift_range=0.1, height_shift_range=0.1,
)
val_gen = tf.keras.preprocessing.image.ImageDataGenerator(rescale=1 / 255.0)

train_data = train_gen.flow_from_directory(
    os.path.join(BASE, "train"), target_size=(150, 150), batch_size=32, class_mode="binary"
)
val_data = val_gen.flow_from_directory(
    os.path.join(BASE, "val"), target_size=(150, 150), batch_size=32, class_mode="binary"
)

model = tf.keras.Sequential([
    tf.keras.layers.Input(shape=(150, 150, 3)),
    tf.keras.layers.Conv2D(32, (3, 3), activation="relu"),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(64, (3, 3), activation="relu"),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(128, (3, 3), activation="relu"),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])

model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
model.summary()

history = model.fit(train_data, epochs=10, batch_size=32, validation_data=val_data)
model.save("pneumonia_cnn.keras")
print("Model saved to pneumonia_cnn.keras")`,
        checks: [
          { label: "3 Conv+Pool blocks (32/64/128)", pattern: "Conv2D\\(32|Conv2D\\(64|Conv2D\\(128" },
          { label: "Flatten + Dense128 + Dropout0.5 + Sigmoid", pattern: "Flatten|Dense\\(128|Dropout\\(0\\.5|sigmoid" },
          { label: "Adam + binary_crossentropy + accuracy", pattern: "adam.*binary_crossentropy|binary_crossentropy" },
          { label: "10 epochs, batch 32, validation", pattern: "epochs=10|batch_size=32|validation_data" },
          { label: "Saves trained model", pattern: "model\\.save" }
        ]
      },
      {
        id: "quiz3-q3",
        title: "Quiz 3 Q5–Q6: Evaluation + Prediction",
        prompt: "Load the trained CNN and evaluate on test data: accuracy, precision, recall, F1, confusion matrix, train/val accuracy & loss curves. Then predict a new X-ray: load, resize 150x150, normalize, run model, print predicted class (NORMAL/PNEUMONIA) and confidence score.",
        blueprint: [
          "Load saved model + test_data generator (shuffle=False so labels match)",
          "model.evaluate(); compute precision, recall, F1, confusion_matrix",
          "Plot train/val accuracy and loss curves",
          "Load new image, resize 150x150, /255.0, predict, print NORMAL/PNEUMONIA + confidence"
        ],
        starter: `import os
import numpy as np
import tensorflow as tf
import matplotlib.pyplot as plt
from sklearn.metrics import precision_score, recall_score, f1_score, confusion_matrix

BASE = "chest_xray"
model = tf.keras.models.load_model("pneumonia_cnn.keras")
# Write evaluation + prediction below:
`,
        solution: `import os
import numpy as np
import tensorflow as tf
import matplotlib.pyplot as plt
from sklearn.metrics import precision_score, recall_score, f1_score, confusion_matrix

BASE = "chest_xray"
model = tf.keras.models.load_model("pneumonia_cnn.keras")

test_gen = tf.keras.preprocessing.image.ImageDataGenerator(rescale=1 / 255.0)
test_data = test_gen.flow_from_directory(
    os.path.join(BASE, "test"), target_size=(150, 150), batch_size=32,
    class_mode="binary", shuffle=False,
)

# Q5: Evaluation
loss, acc = model.evaluate(test_data)
print(f"Test accuracy: {acc:.4f}")

y_true = test_data.classes
y_pred = (model.predict(test_data) > 0.5).astype(int).ravel()
print("Precision:", precision_score(y_true, y_pred, zero_division=0))
print("Recall:", recall_score(y_true, y_pred, zero_division=0))
print("F1-score:", f1_score(y_true, y_pred, zero_division=0))
print("Confusion Matrix:\\n", confusion_matrix(y_true, y_pred))

# Plot history if present from Q3-Q4 training
if "history" in globals():
    plt.figure(); plt.plot(history.history["accuracy"], label="train")
    plt.plot(history.history["val_accuracy"], label="val")
    plt.title("Training vs Validation Accuracy"); plt.xlabel("Epoch"); plt.ylabel("Accuracy"); plt.legend(); plt.show()
    plt.figure(); plt.plot(history.history["loss"], label="train")
    plt.plot(history.history["val_loss"], label="val")
    plt.title("Training vs Validation Loss"); plt.xlabel("Epoch"); plt.ylabel("Loss"); plt.legend(); plt.show()

# Q6: Prediction on a sample image
sample_path = os.path.join(BASE, "test", "PNEUMONIA", os.listdir(os.path.join(BASE, "test", "PNEUMONIA"))[0])
img = tf.keras.utils.load_img(sample_path, target_size=(150, 150))
arr = tf.keras.utils.img_to_array(img) / 255.0
arr = np.expand_dims(arr, axis=0)
prob = float(model.predict(arr)[0][0])
label = "PNEUMONIA" if prob > 0.5 else "NORMAL"
print(f"Predicted class: {label} (confidence: {max(prob, 1 - prob):.2%})")`,
        checks: [
          { label: "Evaluates on test data", pattern: "evaluate" },
          { label: "Precision/recall/F1 computed", pattern: "precision_score|recall_score|f1_score" },
          { label: "Confusion matrix", pattern: "confusion_matrix" },
          { label: "Accuracy + loss curves plotted", pattern: "val_accuracy|val_loss" },
          { label: "Predicts new image with confidence", pattern: "predict|confidence|PNEUMONIA" }
        ]
      }
    ]
  }
];

/* Merge: prepend early labs so the sidebar reads Labs 1-8, Part 8.1, Mid, Quizzes, then 10-14. */
window.LAB_MODULES = (window.EARLY_LAB_MODULES || []).concat(window.LAB_MODULES || []);
