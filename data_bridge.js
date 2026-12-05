window.BRIDGE_LESSONS = [
  {
    id: "bridge-1",
    badge: "Stage 0 • Lesson 1",
    title: "Strings, f-strings & Slicing (No char[] Pointers!)",
    subtitle: "Coming from C++ without std::string — how Python handles text cleanly for labels, column names, and printouts.",
    estimatedMins: 8,
    analogy: {
      known: "In C++, you used char arr[] = \"hello\"; with '\\0' null terminators and loops to print or slice characters.",
      newIdea: "In Python, a string is just an immutable tuple-like sequence of characters. No '\\0', no pointers, and f-strings let you embed variables and format floats directly inside quotes."
    },
    sections: [
      {
        heading: "1. What you need for AI Labs",
        bullets: [
          "Column names and file paths are strings: 'Outcome', 'diagnosis', 'creditcard.csv'.",
          "f-strings print metrics cleanly in exams: print(f\"Epoch {epoch+1}, Accuracy: {acc:.4f}\"). The :.4f means 4 decimal places!",
          "Slicing works on strings AND lists AND NumPy arrays: arr[start:end] (end is excluded, just like for(int i=start; i<end; i++))."
        ]
      },
      {
        heading: "2. Side-by-Side: C++ Arrays vs Python Strings & Slicing",
        code: `# In C++ you wrote:
# for(int i = 0; i < 3; i++) cout << arr[i];

# In Python, slicing replaces that whole loop:
nums = [10, 20, 30, 40, 50]
print(nums[0:3])    # [10, 20, 30] -> index 0, 1, 2
print(nums[:3])     # same! start defaults to 0
print(nums[-1])     # 50 -> last element (used A LOT in ML!)

# f-strings for exam output:
acc = 0.93456
loss = 0.182
print(f"Test Accuracy: {acc:.2f}, Loss: {loss:.4f}")
# Output: Test Accuracy: 0.93, Loss: 0.1820

# Checking/cleaning text values:
label = " M "
clean = label.strip().upper()   # "M"`
      }
    ],
    quiz: [
      {
        q: "If scores = [0.81, 0.85, 0.89, 0.92], what does scores[-1] return?",
        options: ["0.81", "0.92", "Error: negative index", "[0.85, 0.89, 0.92]"],
        answer: 1,
        explain: "Negative indexing counts from the end in Python: -1 is the last item (0.92), -2 is second-to-last."
      },
      {
        q: "What does f\"{0.87654:.2f}\" evaluate to?",
        options: ["\"0.87\"", "\"0.88\"", "\"0.87654\"", "\"87.65%\""],
        answer: 1,
        explain: ":.2f rounds and formats a float to 2 decimal places -> \"0.88\"."
      }
    ],
    drill: {
      title: "Format & Slice Like Lab 10–14",
      prompt: "Fill in the blanks to print the last 2 fold scores and format the average to 4 decimals.",
      template: `fold_scores = [0.88, 0.91, 0.87, 0.93, 0.90]
last_two = fold_scores[___]
avg = sum(fold_scores) / len(fold_scores)
print(f"Average: {avg:___}")`,
      blanks: [
        { id: 0, answer: "-2:", accept: ["-2:", "3:", "3:5"], hint: "Slice starting from 2nd-last element to the end" },
        { id: 1, answer: ".4f", accept: [".4f"], hint: "Format specifier for 4 decimal places" }
      ]
    },
    examChallenge: {
      title: "Mini-Task: Print Formatted Epoch Log",
      prompt: "Given losses = [0.92, 0.71, 0.54, 0.39], loop using range(len(losses)) and print each epoch (1-based) and loss to 2 decimals like: Epoch 1 -> Loss: 0.92",
      starter: `losses = [0.92, 0.71, 0.54, 0.39]
# Write your loop below:
`,
      solution: `losses = [0.92, 0.71, 0.54, 0.39]
for i in range(len(losses)):
    print(f"Epoch {i+1} -> Loss: {losses[i]:.2f}")`,
      checks: [
        { label: "Uses a for loop over losses", pattern: "for\\s+\\w+\\s+in\\s+" },
        { label: "Uses 1-based epoch (i+1 or enumerate(..., 1))", pattern: "(\\+\\s*1|enumerate)" },
        { label: "Uses f-string with :.2f", pattern: "f[\"'].*:\\.2f" }
      ]
    }
  },
  {
    id: "bridge-2",
    badge: "Stage 0 • Lesson 2",
    title: "Tuple Unpacking, List Comprehensions & Keyword Args",
    subtitle: "Why train_test_split returns 4 variables at once, and how Labs 10–14 write short loops inside [].",
    estimatedMins: 10,
    analogy: {
      known: "You already know Python tuples (a, b) and lists [1, 2, 3], and in C++ you wrote functions that take positional parameters or return one value (or use pointer out-parameters like void split(int* a, int* b)).",
      newIdea: "Python lets a function return a tuple and unpack it directly into variables on the left side of =. And keyword arguments like test_size=0.2 let you pass arguments by name in any order."
    },
    sections: [
      {
        heading: "1. Tuple Unpacking (Used in EVERY Lab)",
        bullets: [
          "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)",
          "loss, accuracy = model.evaluate(X_test, y_test)",
          "for images, labels in train_loader:  <-- each batch is a 2-item tuple (images, labels)!",
          "_, predicted = torch.max(outputs, 1) <-- _ means 'I do not need the first returned value (max value), only the index (predicted class)'."
        ]
      },
      {
        heading: "2. List Comprehensions & Tuples Inside Lists",
        code: `# Traditional loop (like C++):
squares = []
for x in [1, 2, 3, 4]:
    squares.append(x * x)

# List comprehension (1 line, same result):
squares = [x * x for x in [1, 2, 3, 4]]

# List of tuples (used in Lab 12 VotingClassifier & StackingClassifier!):
estimators = [
    ("lr", "LogisticRegressionObject"),
    ("dt", "DecisionTreeObject"),
    ("knn", "KNNObject")
]
for name, model_name in estimators:
    print(name, "->", model_name)`
      }
    ],
    quiz: [
      {
        q: "In `_, predicted = torch.max(outputs, 1)`, what is the purpose of `_`?",
        options: [
          "It is a special PyTorch keyword that allocates GPU memory",
          "It is just a throwaway variable name for a tuple value we want to ignore",
          "It deletes outputs after running",
          "It converts outputs to integers"
        ],
        answer: 1,
        explain: "torch.max(outputs, 1) returns a tuple (max_values, indices). We only care about indices (class IDs), so `_` holds the unwanted max_values."
      },
      {
        q: "What does `estimators=[('lr', m1), ('dt', m2)]` represent?",
        options: [
          "A dictionary",
          "A list of 2-element tuples (name, model)",
          "A 2D NumPy matrix",
          "A function call"
        ],
        answer: 1,
        explain: "Square brackets [] make a list, and each item inside () is a tuple of ('nickname', model_instance). Lab 12 uses this exact syntax!"
      }
    ],
    drill: {
      title: "Unpack & Loop Like Lab 12",
      prompt: "Unpack the train/test tuple and loop through the list of (name, score) tuples.",
      template: `def mock_split():
    return ([1, 2], [3], [0, 0], [1])

X_train, X_test, ___, y_test = mock_split()

results = [("LR", 0.91), ("RF", 0.95)]
for name, ___ in results:
    print(f"{name}: {acc}")`,
      blanks: [
        { id: 0, answer: "y_train", accept: ["y_train"], hint: "3rd unpacked variable in standard train/test split" },
        { id: 1, answer: "acc", accept: ["acc"], hint: "Matches {acc} inside the print statement" }
      ]
    },
    examChallenge: {
      title: "Mini-Task: Unpack & Filter",
      prompt: "Given pairs = [('LR', 0.82), ('DT', 0.75), ('RF', 0.91)], use tuple unpacking in a for loop to print only models with accuracy >= 0.80.",
      starter: `pairs = [('LR', 0.82), ('DT', 0.75), ('RF', 0.91)]
# Loop and unpack (name, acc), print if acc >= 0.80
`,
      solution: `pairs = [('LR', 0.82), ('DT', 0.75), ('RF', 0.91)]
for name, acc in pairs:
    if acc >= 0.80:
        print(f"{name}: {acc:.2f}")`,
      checks: [
        { label: "Unpacks name, acc in loop", pattern: "for\\s+\\w+\\s*,\\s*\\w+\\s+in\\s+pairs" },
        { label: "Checks >= 0.8", pattern: ">=\\s*0\\.8" }
      ]
    }
  },
  {
    id: "bridge-3",
    badge: "Stage 0 • Lesson 3",
    title: "Python Classes & `self` (Unlocked for PyTorch CNNs!)",
    subtitle: "Coming from C++ struct + pointer `this->`: understand `class CNN(nn.Module)` in 5 minutes.",
    estimatedMins: 10,
    analogy: {
      known: "In C++ DSA, you wrote `struct Node { int data; Node* next; };` and used `this->data` inside methods.",
      newIdea: "In Python, `self` IS `this` (without the pointer `*` or `->`!). `__init__` is the constructor, and `class CNN(nn.Module):` means CNN inherits all neural-network powers from `nn.Module`."
    },
    sections: [
      {
        heading: "1. Mapping C++ Structs to Lab 13's `class CNN(nn.Module)`",
        code: `# C++ mental equivalent:
# class CNN : public Module {
#   public:
#     CNN() { ... }             // __init__(self)
#     Tensor forward(Tensor x)  // forward(self, x)
# };

# Python (Lab 13 exact structure):
class MyModel:
    def __init__(self, hidden_size):
        # 'self' stores attributes on THIS specific object (like this->hidden_size)
        self.hidden_size = hidden_size

    def forward(self, x):
        return x * self.hidden_size

m = MyModel(10)       # calls __init__(m, 10)
print(m.forward(5))   # 50`
      },
      {
        heading: "2. Why `super().__init__()` is mandatory in PyTorch",
        bullets: [
          "When you write `class CNN(nn.Module):`, PyTorch's parent `nn.Module` tracks all layers and weights automatically.",
          "Calling `super(CNN, self).__init__()` (or `super().__init__()`) runs the parent constructor first so PyTorch registers `self.conv_layers` and `self.fc_layers`.",
          "Later, `model(images)` automatically calls your `forward(self, x)` method!"
        ]
      }
    ],
    quiz: [
      {
        q: "In `def forward(self, x):`, what is `self`?",
        options: [
          "The input image tensor",
          "A reference to the current model object (just like `this` in C++)",
          "A global Python keyword for recursion",
          "The loss function"
        ],
        answer: 1,
        explain: "Python passes the object instance as the first argument (`self`), equivalent to C++'s implicit `this` pointer."
      },
      {
        q: "What happens if you forget `super().__init__()` inside a `nn.Module` subclass?",
        options: [
          "Nothing, it is optional",
          "PyTorch raises an AttributeError because nn.Module internals were never initialized",
          "The model runs twice as fast",
          "The learning rate becomes 0"
        ],
        answer: 1,
        explain: "nn.Module sets up internal parameter dictionaries in its __init__. Without super().__init__(), assigning self.conv_layers fails!"
      }
    ],
    drill: {
      title: "Build a PyTorch-Style Class Skeleton",
      prompt: "Complete the class constructor, parent initialization, and forward pass.",
      template: `class SimpleNet:
    def __init__(self, factor):
        ___.factor = factor

    def ___(self, x):
        return x + self.factor`,
      blanks: [
        { id: 0, answer: "self", accept: ["self"], hint: "Object reference in Python (like `this` in C++)" },
        { id: 1, answer: "forward", accept: ["forward"], hint: "Standard PyTorch method name for passing data through layers" }
      ]
    },
    examChallenge: {
      title: "Mini-Task: Write a Linear Layer Class From Scratch",
      prompt: "Write a class `Perceptron` with `__init__(self, weight, bias)` that stores `self.w = weight` and `self.b = bias`, and a `forward(self, x)` method that returns `self.w * x + self.b`. Test it with w=2, b=1, x=5.",
      starter: `class Perceptron:
    # write __init__ and forward

p = Perceptron(2, 1)
print(p.forward(5))`,
      solution: `class Perceptron:
    def __init__(self, weight, bias):
        self.w = weight
        self.b = bias

    def forward(self, x):
        return self.w * x + self.b

p = Perceptron(2, 1)
print(p.forward(5))`,
      checks: [
        { label: "Defines __init__(self, ...)", pattern: "def\\s+__init__\\s*\\(\\s*self" },
        { label: "Stores self.w and self.b", pattern: "self\\.w\\s*=" },
        { label: "Defines forward(self, x)", pattern: "def\\s+forward\\s*\\(\\s*self" }
      ]
    }
  },
  {
    id: "bridge-4",
    badge: "Stage 0 • Lesson 4",
    title: "NumPy = Supercharged C++ 1D & 2D Arrays",
    subtitle: "Think of NumPy arrays as contiguous C++ arrays that do math on ALL elements at once without `for` loops.",
    estimatedMins: 12,
    analogy: {
      known: "In C++, you allocated `double X[100][5];` and wrote nested `for(i) for(j)` loops to normalize or compute Euclidean distance.",
      newIdea: "In NumPy, `X` has `.shape` `(100, 5)`. Writing `X[:, 0]` grabs column 0 (all rows!). Writing `(X - mean) / std` normalizes all 500 numbers in ONE line without any loop."
    },
    sections: [
      {
        heading: "1. The 5 NumPy Operations You MUST Know for Exams",
        code: `import numpy as np

# 1. Creating a 2D array (3 samples, 2 features)
X = np.array([
    [1.0, 2.0],
    [3.0, 4.0],
    [5.0, 6.0]
])
print("Shape:", X.shape)   # (3, 2) -> 3 rows, 2 columns

# 2. 2D Slicing: X[rows, cols]  (used in Lab 14 scatter plots!)
col0 = X[:, 0]   # ALL rows (:), column 0 -> [1., 3., 5.]
col1 = X[:, 1]   # ALL rows (:), column 1 -> [2., 4., 6.]
row0 = X[0, :]   # row 0, ALL columns    -> [1., 2.]

# 3. axis=0 vs axis=1 (HUGE exam concept!)
print(np.sum(X, axis=0))  # [9., 12.] -> collapses DOWN rows (column sums)
print(np.sum(X, axis=1))  # [3., 7., 11.] -> collapses ACROSS columns (row sums)

# 4. Vectorized boolean mask & .astype(int) (Lab 10 & Lab 11!)
probs = np.array([0.2, 0.8, 0.6, 0.3])
preds = (probs > 0.5).astype(int)   # [0, 1, 1, 0]

# 5. Euclidean distance for K-Means From Scratch (Lab 14!)
p = np.array([1.0, 2.0])
c = np.array([4.0, 6.0])
dist = np.sqrt(np.sum((p - c) ** 2))  # 5.0 (or np.linalg.norm(p - c))`
      },
      {
        heading: "2. Golden Rule for `axis`",
        bullets: [
          "`axis=0` = operate DOWN the rows (gives 1 answer per column, e.g., mean of each feature).",
          "`axis=1` = operate ACROSS the columns (gives 1 answer per row/sample, e.g., sum of a patient's features).",
          "`np.hstack([A, B])` = glue arrays side-by-side horizontally (used in Lab 12 Blending!)."
        ]
      }
    ],
    quiz: [
      {
        q: "If X has shape (300, 5) — 300 countries and 5 features — what does `X[:, 0]` give?",
        options: [
          "The first country (length 5)",
          "The first feature column for all 300 countries (length 300)",
          "A single scalar number",
          "Error"
        ],
        answer: 1,
        explain: "In `X[row_slice, col_slice]`, `:` means all rows, and `0` means column index 0."
      },
      {
        q: "In Lab 10, `y_pred = (y_pred_prob > 0.5).astype(int)`. Why do we use `.astype(int)`?",
        options: [
          "Because `(y_pred_prob > 0.5)` produces True/False booleans, and we need 1/0 integers for confusion_matrix",
          "To round floats up to 100",
          "To convert strings to floats",
          "To sort the array"
        ],
        answer: 0,
        explain: "Comparing probabilities > 0.5 creates a boolean array `[False, True, ...]`. `.astype(int)` converts False->0 and True->1."
      }
    ],
    drill: {
      title: "Slice & Threshold Like Labs 10–14",
      prompt: "Fill in the blanks to extract column 1, compute row sums, and convert probabilities > 0.5 to 0/1.",
      template: `import numpy as np
X = np.array([[1, 10], [2, 20], [3, 30]])
second_col = X[___, ___]
row_sums = np.sum(X, axis=___)
probs = np.array([0.1, 0.9, 0.55])
labels = (probs > 0.5).___(int)`,
      blanks: [
        { id: 0, answer: ":", accept: [":"], hint: "All rows" },
        { id: 1, answer: "1", accept: ["1"], hint: "Second column (0-indexed)" },
        { id: 2, answer: "1", accept: ["1"], hint: "Sum across columns for each row" },
        { id: 3, answer: "astype", accept: ["astype"], hint: "Method to cast booleans to int" }
      ]
    },
    examChallenge: {
      title: "Mini-Task: Euclidean Distance & Nearest Centroid (Lab 14 Preview)",
      prompt: "Given point `p = np.array([2.0, 3.0])` and two centroids `c0 = np.array([0.0, 0.0])`, `c1 = np.array([3.0, 4.0])`, compute both Euclidean distances using NumPy and print which cluster (0 or 1) is closer.",
      starter: `import numpy as np
p = np.array([2.0, 3.0])
c0 = np.array([0.0, 0.0])
c1 = np.array([3.0, 4.0])
# Compute d0 and d1 using np.sqrt(np.sum(...))
`,
      solution: `import numpy as np
p = np.array([2.0, 3.0])
c0 = np.array([0.0, 0.0])
c1 = np.array([3.0, 4.0])
d0 = np.sqrt(np.sum((p - c0) ** 2))
d1 = np.sqrt(np.sum((p - c1) ** 2))
print("d0:", d0, "d1:", d1)
print("Nearest cluster:", 0 if d0 < d1 else 1)`,
      checks: [
        { label: "Imports numpy", pattern: "import\\s+numpy" },
        { label: "Computes squared difference", pattern: "\\*\\*\\s*2" },
        { label: "Uses np.sqrt / np.linalg.norm", pattern: "(np\\.sqrt|linalg\\.norm)" }
      ]
    }
  },
  {
    id: "bridge-5",
    badge: "Stage 0 • Lesson 5",
    title: "Pandas DataFrames = Dictionary of Named Columns",
    subtitle: "Every Kaggle task in Labs 10–14 starts with 6 exact Pandas lines. Memorize these and you own preprocessing!",
    estimatedMins: 12,
    analogy: {
      known: "You know Python `dict` (`row['Age']`) and C++ arrays (`Age[i]`).",
      newIdea: "A Pandas `DataFrame` (`df`) is literally a dictionary where each key is a column name (`'Age'`, `'BMI'`, `'Outcome'`) and each value is a NumPy array of that column."
    },
    sections: [
      {
        heading: "1. The 8 Exam-Essential Pandas Patterns",
        code: `import pandas as pd

# 1. Load CSV & inspect
df = pd.read_csv("dataset.csv")
print(df.head())          # first 5 rows
print(df.shape)           # (rows, cols)
print(df.info())          # column types & non-null counts
print(df.isnull().sum())  # count missing values per column

# 2. Drop useless columns (id, Unnamed: 32, CustomerID)
df = df.drop(columns=["id"], errors="ignore")

# 3. Handle missing values
df["bmi"] = df["bmi"].fillna(df["bmi"].median())  # numeric -> median/mean
# OR drop rows with missing critical IDs (Lab 14 Q3):
df = df.dropna(subset=["CustomerID"])

# 4. Encode target labels (M->1, B->0)
df["diagnosis"] = df["diagnosis"].map({"M": 1, "B": 0})

# 5. Encode categorical feature columns (One-Hot Encoding)
df = pd.get_dummies(df, drop_first=True)

# 6. Separate Features (X) and Target (y)
X = df.drop(columns=["diagnosis"])
y = df["diagnosis"]

# 7. GroupBy summary (Lab 14 Q1 & Q3!)
# df.groupby("Cluster").mean()`
      }
    ],
    quiz: [
      {
        q: "How do you separate `X` (all features) and `y` (only target column `'Outcome'`) from `df`?",
        options: [
          "X = df['Outcome']; y = df",
          "X = df.drop(columns=['Outcome']); y = df['Outcome']",
          "X = df.head(); y = df.tail()",
          "X, y = df.split()"
        ],
        answer: 1,
        explain: "Drop the target column to get X (all remaining feature columns), and select just df['Outcome'] for y."
      },
      {
        q: "What does `pd.get_dummies(df, drop_first=True)` do?",
        options: [
          "Deletes all numeric columns",
          "Converts text categorical columns (like 'Male'/'Female') into 0/1 numeric columns",
          "Normalizes numbers to mean 0",
          "Splits into 80/20 train and test"
        ],
        answer: 1,
        explain: "Neural networks and Sklearn models only accept numbers. pd.get_dummies converts categories into binary indicator columns."
      }
    ],
    drill: {
      title: "Preprocess a Medical Table",
      prompt: "Fill missing BMI with median, map 'M'/'B' to 1/0, and split into X and y.",
      template: `df = df.___(columns=["id"])
df["bmi"] = df["bmi"].___(df["bmi"].median())
df["diagnosis"] = df["diagnosis"].___({"M": 1, "B": 0})
X = df.drop(columns=["diagnosis"])
y = df[___]`,
      blanks: [
        { id: 0, answer: "drop", accept: ["drop"], hint: "Method to remove columns" },
        { id: 1, answer: "fillna", accept: ["fillna"], hint: "Method to replace NaN values" },
        { id: 2, answer: "map", accept: ["map"], hint: "Maps dictionary keys to values" },
        { id: 3, answer: "\"diagnosis\"", accept: ["\"diagnosis\"", "'diagnosis'"], hint: "Target column name in quotes" }
      ]
    },
    examChallenge: {
      title: "Mini-Task: Full Pandas Cleaning Script (Runs Locally!)",
      prompt: "Create a small DataFrame in memory, drop 'id', fill missing 'bmi' with its mean, encode 'smoker' ('yes'/'no' -> 1/0), and separate X and y (target='stroke').",
      starter: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    "id": [1, 2, 3, 4],
    "age": [45, 67, 52, 71],
    "bmi": [24.5, np.nan, 28.0, 31.2],
    "smoker": ["no", "yes", "no", "yes"],
    "stroke": [0, 1, 0, 1]
})
# Write your preprocessing steps and print X.shape, y.tolist()
`,
      solution: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    "id": [1, 2, 3, 4],
    "age": [45, 67, 52, 71],
    "bmi": [24.5, np.nan, 28.0, 31.2],
    "smoker": ["no", "yes", "no", "yes"],
    "stroke": [0, 1, 0, 1]
})
df = df.drop(columns=["id"])
df["bmi"] = df["bmi"].fillna(df["bmi"].mean())
df["smoker"] = df["smoker"].map({"yes": 1, "no": 0})
X = df.drop(columns=["stroke"])
y = df["stroke"]
print("Cleaned X:\n", X)
print("y:", y.tolist())`,
      checks: [
        { label: "Drops id column", pattern: "drop\\(.*id" },
        { label: "Fills missing bmi", pattern: "fillna\\(" },
        { label: "Encodes smoker or uses get_dummies", pattern: "(map\\(|get_dummies)" },
        { label: "Separates X and y", pattern: "X\\s*=.*drop" }
      ]
    }
  },
  {
    id: "bridge-6",
    badge: "Stage 0 • Lesson 6",
    title: "The Universal 6-Step ML Pipeline (Your Exam Blueprint!)",
    subtitle: "80% of every final-exam question is the SAME 6-step skeleton. Master this once and only swap Step 5!",
    estimatedMins: 10,
    analogy: {
      known: "In C++ DSA, once you mastered a linked-list traversal pattern, every problem was just changing what happens inside the node visit.",
      newIdea: "In Labs 10–14, Steps 1–4 (Load → Clean → Split → Scale) and Step 6 (Evaluate → Plot) almost NEVER change. Only Step 5 swaps between TensorFlow, RandomForest/Voting/Stacking, PyTorch CNN, or KMeans!"
    },
    sections: [
      {
        heading: "1. The Golden 6-Step Skeleton",
        code: `# STEP 1: Load & Inspect
df = pd.read_csv("data.csv")
print(df.head(), df.isnull().sum())

# STEP 2: Clean & Encode
df = df.drop(columns=["id"], errors="ignore").dropna()
df = pd.get_dummies(df, drop_first=True)
X = df.drop(columns=["target"])
y = df["target"]

# STEP 3: Train/Test Split (use stratify=y for imbalanced classification!)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# STEP 4: Scale (fit_transform ONLY on train, transform on test!)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# STEP 5: Model (Swap this block per Lab: ANN / RF / Voting / CNN / KMeans!)
model = ...
model.fit(X_train, y_train)

# STEP 6: Evaluate & Plot
y_pred = model.predict(X_test)
print(confusion_matrix(y_test, y_pred))
print(classification_report(y_test, y_pred))`
      },
      {
        heading: "2. The #1 Exam Mistake: Data Leakage in Step 4",
        bullets: [
          "WRONG: `scaler.fit_transform(X_test)` -> That peeks at test set mean/std (data leakage!).",
          "RIGHT: `X_train = scaler.fit_transform(X_train)` and `X_test = scaler.transform(X_test)`."
        ]
      }
    ],
    quiz: [
      {
        q: "Why do we call `scaler.fit_transform(X_train)` and `scaler.transform(X_test)`?",
        options: [
          "To make X_test bigger",
          "To learn mean/std ONLY from training data so test data stays truly unseen",
          "Because StandardScaler crashes on X_test with fit_transform",
          "To convert labels to one-hot vectors"
        ],
        answer: 1,
        explain: "Fitting on test data leaks test statistics into preprocessing. Always fit on X_train only, then transform X_test using those saved parameters."
      },
      {
        q: "When should you pass `stratify=y` to `train_test_split`?",
        options: [
          "Only for clustering",
          "For classification, especially imbalanced datasets (like Stroke or Fraud), to preserve class ratios",
          "Only for regression",
          "Only in PyTorch"
        ],
        answer: 1,
        explain: "stratify=y ensures the 80/20 split has the exact same percentage of positives/negatives in both train and test sets."
      }
    ],
    drill: {
      title: "Write the Leakage-Free Split & Scale",
      prompt: "Complete Steps 3 and 4 of the Universal Pipeline.",
      template: `X_train, X_test, y_train, y_test = ___(
    X, y, test_size=___, random_state=42, stratify=y
)
scaler = StandardScaler()
X_train = scaler.___(X_train)
X_test = scaler.___(X_test)`,
      blanks: [
        { id: 0, answer: "train_test_split", accept: ["train_test_split"], hint: "Sklearn splitting function" },
        { id: 1, answer: "0.2", accept: ["0.2"], hint: "80% train / 20% test" },
        { id: 2, answer: "fit_transform", accept: ["fit_transform"], hint: "Learn stats AND scale training data" },
        { id: 3, answer: "transform", accept: ["transform"], hint: "Scale test data using train stats only" }
      ]
    },
    examChallenge: {
      title: "Mini-Task: Complete 6-Step Sklearn Pipeline on Built-in Breast Cancer Data",
      prompt: "Write a complete runnable script using `load_breast_cancer()` + `LogisticRegression` following Steps 1–6 (split 80/20 with stratify, StandardScaler without leakage, fit, print accuracy & classification_report).",
      starter: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

# Complete Steps 3, 4, 5, 6 below:
`,
      solution: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

data = load_breast_cancer()
X, y = data.data, data.target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

y_pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))
print(classification_report(y_test, y_pred))`,
      checks: [
        { label: "Uses train_test_split", pattern: "train_test_split" },
        { label: "Calls scaler.fit_transform(X_train)", pattern: "fit_transform\\(\\s*X_train" },
        { label: "Calls scaler.transform(X_test)", pattern: "\\.transform\\(\\s*X_test" },
        { label: "Fits model and prints report", pattern: "classification_report" }
      ]
    }
  },
  {
    id: "bridge-7",
    badge: "Stage 0 • Lesson 7",
    title: "Loops, Functions & Dict/List Ops You Need for Full-Length Exam Code",
    subtitle: "range, enumerate, zip, dict.items, functions with return values, while loops, and try/except — the glue that holds every lab script together.",
    estimatedMins: 10,
    analogy: {
      known: "In C++ you wrote `for(int i = 0; i < n; i++)`, functions returning a single value, and `struct`-based records. You never had std::map or std::vector helpers.",
      newIdea: "Python's `for x in collection` iterates VALUES directly (no index needed). Use `range(len(...))` when you need the index, `enumerate` when you need both, and `zip` to walk two lists together. Functions use `def` and `return` (no type declarations)."
    },
    sections: [
      {
        heading: "1. The Loop Toolkit",
        code: `names = ["lr", "dt", "rf"]
scores = [0.82, 0.75, 0.91]

# (a) Value loop (most Pythonic)
for s in scores:
    print(s)

# (b) Index loop (like C++ for i = 0..n-1)
for i in range(len(scores)):
    print(i, scores[i])

# (c) Index + value at once (kills the off-by-one bug!)
for i, s in enumerate(scores):
    print(f"Fold {i+1}: {s:.3f}")

# (d) Walk two lists in parallel
for name, s in zip(names, scores):
    print(name, s)

# (e) Dict loop -> .items() gives (key, value) tuples
model_scores = {"lr": 0.82, "rf": 0.91}
for name, s in model_scores.items():
    print(name, "=>", s)

# (f) while loop (used by K-Means until convergence)
epoch = 0
while epoch < 3:
    epoch += 1`
      },
      {
        heading: "2. Functions: `def`, `return`, default args",
        code: `def build_model(units=32, activation="relu"):
    """Returns a config dict (in real labs this returns a Keras model)."""
    return {"units": units, "activation": activation}

cfg = build_model()            # uses defaults -> 32, relu
cfg2 = build_model(16, "tanh") # positional
cfg3 = build_model(units=64)   # keyword

# Multiple return values come back as a TUPLE (that is why unpacking works)
def split_stats(values):
    return min(values), max(values)

lo, hi = split_stats([3, 1, 9])
print(lo, hi)   # 1 9

# try/except: exam scripts must not crash on a missing file
try:
    with open("missing.csv") as f:
        pass
except FileNotFoundError:
    print("Dataset not found - check the path!")
finally:
    print("done")`
      },
      {
        heading: "3. List/Dict Operations That Show Up in Every Lab",
        bullets: [
          "`scores.append(acc)` adds one item; `scores.extend([a, b])` adds many.",
          "`np.mean(scores)` (NumPy) or `sum(scores)/len(scores)` for the K-Fold average.",
          "`max(d, key=d.get)` returns the dict KEY with the highest value — handy for 'which model won?'.",
          "`sorted(d.items(), key=lambda kv: kv[1], reverse=True)` sorts a dict by value.",
          "`d.get('auc', 0)` returns a default instead of crashing on a missing key."
        ]
      }
    ],
    quiz: [
      {
        q: "You need both the index and the value while looping over `scores`. Which is cleanest?",
        options: [
          "for i in scores:",
          "for i, s in enumerate(scores):",
          "for s in range(scores):",
          "for i in range(scores):"
        ],
        answer: 1,
        explain: "enumerate(iterable) yields (index, value) pairs. Add start=1 for 1-based epoch numbers: enumerate(scores, start=1)."
      },
      {
        q: "What does `max(model_scores, key=model_scores.get)` return for {'lr': 0.82, 'rf': 0.91}?",
        options: ["0.91", "'rf'", "'lr'", "('rf', 0.91)"],
        answer: 1,
        explain: "Iterating a dict yields its keys; key=model_scores.get ranks keys by their values, so the winning KEY 'rf' is returned."
      }
    ],
    drill: {
      title: "Loop + Dict Patterns",
      prompt: "Fill in the blanks for a 1-based epoch log and a dict loop.",
      template: `def print_log(epochs, losses):
    for epoch in ___(1, epochs + 1):
        print(f"Epoch {epoch}: {losses[epoch-1]:.3f}")

scores = {"lr": 0.91, "rf": 0.95}
for name, score in scores.___():
    print(name, score)`,
      blanks: [
        { id: 0, answer: "range", accept: ["range"], hint: "Generates integers from 1 to epochs" },
        { id: 1, answer: "items", accept: ["items"], hint: "Dict method yielding (key, value) pairs" }
      ]
    },
    examChallenge: {
      title: "Mini-Task: Model Comparison Function",
      prompt: "Write `summarize(model_scores)` that prints each model and its score to 3 decimals, then returns a tuple `(best_name, best_score)` using `max(model_scores, key=model_scores.get)`. Call it on {'lr': 0.82, 'dt': 0.75, 'rf': 0.91} and print the result.",
      starter: `model_scores = {"lr": 0.82, "dt": 0.75, "rf": 0.91}

def summarize(scores):
    # 1) loop with .items() and print
    # 2) find best key with max(..., key=...)
    # 3) return (best_name, best_score)
    pass

print(summarize(model_scores))
`,
      solution: `model_scores = {"lr": 0.82, "dt": 0.75, "rf": 0.91}

def summarize(scores):
    for name, score in scores.items():
        print(f"{name}: {score:.3f}")
    best_name = max(scores, key=scores.get)
    return best_name, scores[best_name]

print(summarize(model_scores))`,
      checks: [
        { label: "Defines a function with def", pattern: "def\\s+summarize" },
        { label: "Loops with .items()", pattern: "\\.items\\(\\)" },
        { label: "Uses max(..., key=...)", pattern: "max\\([\\s\\S]*key\\s*=" },
        { label: "Returns a tuple", pattern: "return\\s+\\w+\\s*,\\s*" }
      ]
    }
  }
];
