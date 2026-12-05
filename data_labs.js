window.LAB_MODULES = [
  {
    id: "lab-10",
    badge: "Lab 10 • AL-2002",
    title: "Single & Multi-Layer Perceptron (TensorFlow / Keras)",
    subtitle: "From biological neuron math z = Σ(w·x) + b to full TensorFlow neural networks & evaluation metrics.",
    sourceFile: "AI-Lab 10 Manual (1).docx",
    prerequisites: ["bridge-1", "bridge-4", "bridge-5", "bridge-6"],
    playground: "perceptron",
    concepts: [
      {
        heading: "1. What is a Perceptron? (Plain English + C++ Mental Model)",
        bullets: [
          "Think of a C function taking an array of inputs `x[0..m-1]` and weights `w[0..m-1]`, multiplying pairwise and adding a bias `b`: `z = w[0]*x[0] + w[1]*x[1] + ... + b`.",
          "Then an **Activation Function** decides whether the neuron fires: classical Perceptron uses a Step function (`1` if `z > 0`, else `0` or `-1`).",
          "Limitation: A Single-Layer Perceptron draws ONE straight line (linear decision boundary). So it CAN learn AND, OR, NAND, NOR, NOT — but CANNOT learn **XOR** (not linearly separable)!",
          "To learn XOR or real medical data, we stack hidden layers (**Multilayer Perceptron / ANN**) with non-linear activations like **ReLU** and train with gradient descent (Adam) + **Sigmoid** output."
        ]
      },
      {
        heading: "2. TensorFlow vs PyTorch (Exam Theory Question)",
        bullets: [
          "**TensorFlow (Keras)**: High-level `Sequential` API (`compile` -> `fit` -> `evaluate`), originally static graphs (now eager too), great deployment (TFLite, TF.js).",
          "**PyTorch**: Dynamic computation graphs (built on the fly), Pythonic OOP (`class Net(nn.Module)`), explicit training loop (`zero_grad -> backward -> step`)."
        ]
      },
      {
        heading: "3. Choosing Activation & Loss (MEMORIZE THIS FOR FINAL EXAM!)",
        table: {
          headers: ["Task Type", "Output Neurons", "Output Activation", "Loss Function"],
          rows: [
            ["Binary Classification (0 or 1)", "1", "'sigmoid'", "'binary_crossentropy'"],
            ["Multi-class (integer labels 0,1,2)", "num_classes", "'softmax'", "'sparse_categorical_crossentropy'"],
            ["Multi-class (one-hot labels)", "num_classes", "'softmax'", "'categorical_crossentropy'"],
            ["Regression (predict price/score)", "1", "'linear' (or none)", "'mean_squared_error' (MSE)"]
          ]
        }
      },
      {
        heading: "4. Annotated Reference Code (Single-Layer & Multi-Layer ANN)",
        code: `import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import confusion_matrix, classification_report

# Assume X, y loaded & cleaned via Pandas
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Standardize (fit ONLY on train!)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# Build Model:
# Single-Layer Perceptron:
# model = tf.keras.Sequential([tf.keras.Input(shape=(X_train.shape[1],)), tf.keras.layers.Dense(1, activation='sigmoid')])

# Multi-Layer ANN (Lab 10 Q3 style: 32 -> 16 -> 1):
model = tf.keras.Sequential([
    tf.keras.Input(shape=(X_train.shape[1],)),
    tf.keras.layers.Dense(32, activation='relu'),
    tf.keras.layers.Dense(16, activation='relu'),
    tf.keras.layers.Dense(1, activation='sigmoid')
])

model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])

history = model.fit(X_train, y_train, epochs=50, batch_size=16, validation_split=0.1, verbose=0)

loss, accuracy = model.evaluate(X_test, y_test, verbose=0)
print(f"Test Loss: {loss:.4f}, Test Accuracy: {accuracy:.4f}")

# Convert probabilities -> 0/1 class labels
y_pred_prob = model.predict(X_test)
y_pred = (y_pred_prob > 0.5).astype(int)

print(confusion_matrix(y_test, y_pred))
print(classification_report(y_test, y_pred))`
      },
      {
        heading: "5. Exam Trap: Why Accuracy Alone Fails on Imbalanced Data (Q3)",
        bullets: [
          "If 95% of patients do NOT have a stroke and 5% DO, a dumb model that predicts `0` for everyone gets **95% accuracy** — yet catches **0% of strokes** (Recall = 0)!",
          "Therefore, always inspect **Precision**, **Recall**, **F1-score**, and the **Confusion Matrix**."
        ]
      },
      {
        heading: "6. If TensorFlow Won't Install: Same ANN in PyTorch (Keras → PyTorch Map)",
        table: {
          headers: ["Concept", "TensorFlow / Keras", "PyTorch equivalent"],
          rows: [
            ["Model container", "tf.keras.Sequential([...])", "class Net(nn.Module) + __init__/forward"],
            ["Dense layer", "layers.Dense(32, activation='relu')", "nn.Linear(in, 32) + nn.ReLU()"],
            ["Compile", "model.compile(optimizer, loss, metrics)", "criterion = nn.BCELoss() / nn.CrossEntropyLoss()"],
            ["Train one epoch", "model.fit(X, y, epochs=50)", "for batch: zero_grad -> forward -> loss -> backward -> step"],
            ["Predict", "model.predict(X)", "with torch.no_grad(): model(tensor)"],
            ["Output activation", "'sigmoid' / 'softmax' in layer", "nn.Sigmoid() / raw logits + CrossEntropyLoss"]
          ]
        },
        bullets: [
          "Both frameworks compute the same math. If `pip install tensorflow` fails on Python 3.13, either use Python 3.11/3.12 in a venv, or implement the same ANN in PyTorch — the exam concepts (layers, loss, activation, evaluation) do not change."
        ]
      }
    ],
    quiz: [
      {
        q: "Which logic gate CANNOT be solved by a Single-Layer Perceptron?",
        options: ["AND", "OR", "XOR", "NAND"],
        answer: 2,
        explain: "XOR is not linearly separable — no single straight line can separate (0,0),(1,1) from (0,1),(1,0)."
      },
      {
        q: "For binary classification with labels 0 and 1, what activation and loss do you use on the final Dense(1) layer?",
        options: [
          "relu + mean_squared_error",
          "sigmoid + binary_crossentropy",
          "softmax + categorical_crossentropy",
          "tanh + hinge"
        ],
        answer: 1,
        explain: "Sigmoid squashes output into a probability in (0,1), paired with binary_crossentropy loss."
      },
      {
        q: "Why does the lab convert `model.predict(X_test)` using `(y_pred_prob > 0.5).astype(int)`?",
        options: [
          "Because Dense(1, activation='sigmoid') outputs probabilities like 0.87, while confusion_matrix expects integer 0 or 1",
          "To normalize input features",
          "To compile the model",
          "To perform backpropagation"
        ],
        answer: 0,
        explain: "Sigmoid outputs continuous probabilities between 0 and 1; thresholding at 0.5 converts them to binary labels 0/1."
      },
      {
        q: "In Q3 (Stroke dataset), 95% of rows are 0 (No Stroke). Why is Accuracy alone misleading?",
        options: [
          "Accuracy cannot be computed for binary tasks",
          "Predicting all 0s still gives 95% accuracy while missing every actual stroke case (0% recall)",
          "Accuracy ignores StandardScaler",
          "Adam optimizes accuracy instead of loss"
        ],
        answer: 1,
        explain: "On imbalanced datasets, high accuracy can hide total failure on the minority class. Precision, Recall, F1, and Confusion Matrix reveal this."
      }
    ],
    drill: {
      title: "Build & Evaluate a 2-Layer Binary ANN (Lab 10 Q2 Pattern)",
      prompt: "Fill in the 5 critical lines to build a 30-feature -> 16 ReLU -> 1 Sigmoid ANN, compile, fit, and threshold predictions.",
      template: `model = tf.keras.Sequential([
    tf.keras.Input(shape=(30,)),
    tf.keras.layers.Dense(16, activation=___),
    tf.keras.layers.Dense(1, activation=___)
])
model.compile(optimizer='adam', loss=___, metrics=['accuracy'])
model.fit(X_train, y_train, epochs=50, batch_size=16, validation_split=0.1)
y_pred = (model.___(X_test) > 0.5).astype(int)`,
      blanks: [
        { id: 0, answer: "'relu'", accept: ["'relu'", "\"relu\""], hint: "Standard hidden layer activation" },
        { id: 1, answer: "'sigmoid'", accept: ["'sigmoid'", "\"sigmoid\""], hint: "Binary output probability activation" },
        { id: 2, answer: "'binary_crossentropy'", accept: ["'binary_crossentropy'", "\"binary_crossentropy\""], hint: "Loss for 0/1 binary classification" },
        { id: 3, answer: "predict", accept: ["predict"], hint: "Method to get predicted probabilities on X_test" }
      ]
    },
    exercises: [
      {
        id: "lab10-q1",
        title: "Q1: Diabetes Prediction (Single-Layer Perceptron)",
        prompt: "Load `diabetes.csv` (Target: `Outcome`, 0/1). Display head & info, handle missing/zero values if any, split 80/20, apply StandardScaler, build a Single-Layer Perceptron (1 output neuron, sigmoid), compile with Adam + binary_crossentropy, train 50 epochs (batch_size=16), and print loss, accuracy, precision, recall, F1, and confusion matrix.",
        blueprint: [
          "Import pandas, numpy, tensorflow, train_test_split, StandardScaler, classification_report, confusion_matrix",
          "Load CSV with pd.read_csv(), inspect .head() & .info(), check .isnull().sum()",
          "Separate X = df.drop(columns=['Outcome']) and y = df['Outcome']",
          "Split 80/20 with train_test_split(X, y, test_size=0.2, random_state=42)",
          "Scale with StandardScaler: fit_transform(X_train) and transform(X_test)",
          "Build Sequential([Input(shape=(X_train.shape[1],)), Dense(1, activation='sigmoid')])",
          "Compile with optimizer='adam', loss='binary_crossentropy', metrics=['accuracy']",
          "Fit for epochs=50, batch_size=16; evaluate & print confusion_matrix + classification_report"
        ],
        starter: `import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix

# 1. Load & explore
df = pd.read_csv("diabetes.csv")
print(df.head())
print(df.info())
print(df.isnull().sum())

# Handle missing values if present
df = df.fillna(df.median(numeric_only=True))

# 2. Split features & target
X = df.drop(columns=["Outcome"])
y = df["Outcome"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 3. Standardize
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# 4. Single-Layer Perceptron
model = tf.keras.Sequential([
    tf.keras.Input(shape=(X_train.shape[1],)),
    tf.keras.layers.Dense(1, activation="sigmoid")
])

model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
model.fit(X_train, y_train, epochs=50, batch_size=16, validation_split=0.1, verbose=0)

# 5. Evaluate
loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"Loss: {loss:.4f}, Accuracy: {acc:.4f}")

y_pred = (model.predict(X_test) > 0.5).astype(int)
print("Confusion Matrix:\n", confusion_matrix(y_test, y_pred))
print(classification_report(y_test, y_pred))`,
        checks: [
          { label: "Loads CSV & separates Outcome", pattern: "(read_csv|Outcome)" },
          { label: "80/20 train_test_split", pattern: "train_test_split[\\s\\S]*0\\.2" },
          { label: "Leakage-free StandardScaler", pattern: "fit_transform\\(\\s*X_train[\\s\\S]*\\.transform\\(\\s*X_test" },
          { label: "Single Dense(1, activation='sigmoid')", pattern: "Dense\\(\\s*1\\s*,.*sigmoid" },
          { label: "Compiles with adam & binary_crossentropy", pattern: "binary_crossentropy" },
          { label: "Trains 50 epochs, batch_size=16", pattern: "epochs\\s*=\\s*50" },
          { label: "Thresholds > 0.5 & prints metrics", pattern: "(confusion_matrix|classification_report)" }
        ]
      },
      {
        id: "lab10-q2",
        title: "Q2: Breast Cancer (2-Layer NN: 30 -> 16 ReLU -> 1 Sigmoid)",
        prompt: "Load Breast Cancer dataset (`data.csv`). Drop `id` and `Unnamed: 32`, map `diagnosis` ('M'->1, 'B'->0), split 80/20, standardize, build 2-layer NN (Input 30 -> Dense(16, relu) -> Dense(1, sigmoid)), train 50 epochs (batch 16), print loss, accuracy, precision, recall, F1, confusion matrix.",
        blueprint: [
          "Drop 'id' and any empty 'Unnamed: 32' column",
          "Map df['diagnosis'] = df['diagnosis'].map({'M': 1, 'B': 0})",
          "Split 80/20 and apply StandardScaler (fit_transform train, transform test)",
          "Build Sequential: Input(shape=(30,)), Dense(16, 'relu'), Dense(1, 'sigmoid')",
          "Compile (adam, binary_crossentropy), fit (50 epochs, batch_size=16)",
          "Evaluate & print confusion_matrix + classification_report"
        ],
        starter: `import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix

df = pd.read_csv("data.csv")
print(df.shape)
print(df.columns)
print(df.head())

df = df.drop(columns=["id", "Unnamed: 32"], errors="ignore")
df["diagnosis"] = df["diagnosis"].map({"M": 1, "B": 0})

X = df.drop(columns=["diagnosis"])
y = df["diagnosis"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

model = tf.keras.Sequential([
    tf.keras.Input(shape=(30,)),
    tf.keras.layers.Dense(16, activation="relu"),
    tf.keras.layers.Dense(1, activation="sigmoid")
])

model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
model.fit(X_train, y_train, epochs=50, batch_size=16, validation_split=0.1, verbose=0)

loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"Loss: {loss:.4f}, Accuracy: {acc:.4f}")

y_pred = (model.predict(X_test) > 0.5).astype(int)
print(confusion_matrix(y_test, y_pred))
print(classification_report(y_test, y_pred))`,
        checks: [
          { label: "Drops id / Unnamed columns", pattern: "drop\\(" },
          { label: "Encodes M=1, B=0", pattern: "map\\(" },
          { label: "Hidden layer Dense(16, relu)", pattern: "Dense\\(\\s*16\\s*,.*relu" },
          { label: "Output layer Dense(1, sigmoid)", pattern: "Dense\\(\\s*1\\s*,.*sigmoid" },
          { label: "Evaluates with confusion_matrix & report", pattern: "classification_report" }
        ]
      },
      {
        id: "lab10-q3",
        title: "Q3: Stroke Prediction (3-Layer NN + Imbalance & Encoding)",
        prompt: "Load `healthcare-dataset-stroke-data.csv`. Drop `id`, fill missing `bmi` with median, encode categorical columns (`pd.get_dummies`), split 80/20 with `stratify=y`, standardize, build 3-layer NN (32 ReLU -> 16 ReLU -> 1 Sigmoid), train 50 epochs (batch 16), print metrics & explain accuracy paradox.",
        blueprint: [
          "Drop 'id' column and fillna on 'bmi' using median",
          "One-hot encode categorical columns via pd.get_dummies(df, drop_first=True)",
          "Split 80/20 with stratify=y because stroke is imbalanced",
          "StandardScaler fit_transform(X_train), transform(X_test)",
          "Sequential: Input(shape=(X_train.shape[1],)) -> Dense(32,'relu') -> Dense(16,'relu') -> Dense(1,'sigmoid')",
          "Evaluate with confusion_matrix & classification_report + print imbalance explanation"
        ],
        starter: `import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix

df = pd.read_csv("healthcare-dataset-stroke-data.csv")
print(df.head())
print(df.isnull().sum())

df = df.drop(columns=["id"])
df["bmi"] = df["bmi"].fillna(df["bmi"].median())
df = pd.get_dummies(df, drop_first=True)

X = df.drop(columns=["stroke"])
y = df["stroke"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

model = tf.keras.Sequential([
    tf.keras.Input(shape=(X_train.shape[1],)),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dense(16, activation="relu"),
    tf.keras.layers.Dense(1, activation="sigmoid")
])

model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
model.fit(X_train, y_train, epochs=50, batch_size=16, validation_split=0.1, verbose=0)

loss, acc = model.evaluate(X_test, y_test, verbose=0)
print(f"Loss: {loss:.4f}, Accuracy: {acc:.4f}")

y_pred = (model.predict(X_test) > 0.5).astype(int)
print(confusion_matrix(y_test, y_pred))
print(classification_report(y_test, y_pred))
print("Note: Accuracy alone is misleading on imbalanced data; always check Recall & F1 for minority class.")`,
        checks: [
          { label: "Handles missing BMI", pattern: "bmi.*fillna" },
          { label: "Encodes categorical features", pattern: "get_dummies" },
          { label: "Uses stratify=y in split", pattern: "stratify\\s*=\\s*y" },
          { label: "32 -> 16 -> 1 architecture", pattern: "Dense\\(\\s*32[\\s\\S]*Dense\\(\\s*16[\\s\\S]*Dense\\(\\s*1" },
          { label: "Evaluates precision/recall/F1", pattern: "classification_report" }
        ]
      }
    ]
  },
  {
    id: "lab-11a",
    badge: "Lab 11A • AL-2002",
    title: "Overfitting, Learning Curves, K-Fold CV, Early Stopping & Dropout",
    subtitle: "Diagnose training vs validation curves, evaluate reliably with K-Fold, and stop overfitting cold.",
    sourceFile: "AI-Lab 11 Manual.docx",
    prerequisites: ["bridge-4", "bridge-6", "lab-10"],
    playground: "curves",
    concepts: [
      {
        heading: "1. Diagnosing Learning Curves (Exam Must-Know!)",
        table: {
          headers: ["Diagnosis", "Training Loss / Acc", "Validation Loss / Acc", "Fix"],
          rows: [
            ["Underfitting", "High Loss / Low Acc", "High Loss / Low Acc", "More layers/neurons, train more epochs, better features"],
            ["Good Fit", "Low Loss / High Acc", "Low Loss / High Acc (close to train)", "Ideal — generalizes well!"],
            ["Overfitting", "Very Low Loss / ~100% Acc", "High or Rising Loss / Lower Acc", "EarlyStopping, Dropout, smaller model, more data"]
          ]
        }
      },
      {
        heading: "2. Extracting & Plotting Learning Curves from `history`",
        code: `history = model.fit(X_train, y_train, epochs=50, batch_size=32, validation_split=0.2)

train_loss = history.history['loss']
val_loss   = history.history['val_loss']
train_acc  = history.history['accuracy']
val_acc    = history.history['val_accuracy']

plt.figure(figsize=(12, 5))
plt.subplot(1, 2, 1)
plt.plot(train_loss, label='Training Loss')
plt.plot(val_loss, label='Validation Loss')
plt.title('Loss Curve'); plt.xlabel('Epochs'); plt.ylabel('Loss'); plt.legend()

plt.subplot(1, 2, 2)
plt.plot(train_acc, label='Training Accuracy')
plt.plot(val_acc, label='Validation Accuracy')
plt.title('Accuracy Curve'); plt.xlabel('Epochs'); plt.ylabel('Accuracy'); plt.legend()
plt.tight_layout(); plt.show()`
      },
      {
        heading: "3. K-Fold Cross Validation (Why & How)",
        bullets: [
          "A single 80/20 split can get lucky or unlucky. K-Fold splits data into `K` equal chunks, trains `K` times (using `K-1` folds for train and `1` for test), and averages all `K` scores.",
          "CRITICAL EXAM RULE FOR TENSORFLOW K-FOLD: You MUST build and compile a **brand-new model INSIDE the `for` loop** on every fold! If you create `model` outside the loop, weights from Fold 1 leak into Fold 2!"
        ],
        code: `from sklearn.model_selection import KFold
kf = KFold(n_splits=5, shuffle=True, random_state=42)
scores = []

for train_idx, test_idx in kf.split(X):
    X_tr, X_te = X[train_idx], X[test_idx]
    y_tr, y_te = y[train_idx], y[test_idx]
    # Build FRESH model inside loop!
    model = tf.keras.Sequential([
        tf.keras.Input(shape=(X.shape[1],)),
        tf.keras.layers.Dense(16, activation='relu'),
        tf.keras.layers.Dense(1, activation='sigmoid')
    ])
    model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
    model.fit(X_tr, y_tr, epochs=30, batch_size=16, verbose=0)
    _, acc = model.evaluate(X_te, y_te, verbose=0)
    scores.append(acc)

print("Scores:", scores, "Mean:", np.mean(scores))`
      },
      {
        heading: "4. Early Stopping & Dropout (Two Best Regularizers)",
        code: `# 1. EarlyStopping: stops when val_loss stops improving for 'patience' epochs
early_stop = tf.keras.callbacks.EarlyStopping(
    monitor='val_loss',
    patience=5,
    restore_best_weights=True
)

# 2. Dropout: randomly zeroes out p fraction of neurons during training to prevent co-adaptation
model = tf.keras.Sequential([
    tf.keras.Input(shape=(X_train.shape[1],)),
    tf.keras.layers.Dense(64, activation='relu'),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(32, activation='relu'),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(1, activation='sigmoid')
])

history = model.fit(X_train, y_train, epochs=50, batch_size=32,
                    validation_split=0.2, callbacks=[early_stop])`
      }
    ],
    quiz: [
      {
        q: "Training loss keeps dropping to 0.05, while validation loss drops to 0.30 and then starts rising to 0.65. What is happening?",
        options: ["Underfitting", "Overfitting", "Perfect generalization", "Data leakage in KFold"],
        answer: 1,
        explain: "Diverging curves where train keeps improving while validation gets worse is the textbook signature of Overfitting."
      },
      {
        q: "What does `restore_best_weights=True` do in `EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True)`?",
        options: [
          "Resets all weights to random numbers",
          "Reverts the model back to the weights from the epoch with the lowest val_loss, not the degraded epoch where it stopped",
          "Deletes the validation set",
          "Doubles the learning rate"
        ],
        answer: 1,
        explain: "During the 5 patience epochs, val_loss got worse. restore_best_weights=True rolls back to the best checkpoint."
      },
      {
        q: "When using Pandas DataFrame `X` with `kf.split(X)`, why do we write `X_train, X_test = X[train_idx], X[test_idx]` (or `.iloc`)?",
        options: [
          "kf.split(X) yields arrays of row integer indices for each fold",
          "kf.split(X) returns trained models",
          "kf.split(X) normalizes X",
          "kf.split(X) automatically runs 50 epochs"
        ],
        answer: 0,
        explain: "KFold.split yields `(train_index, test_index)` NumPy integer arrays. On NumPy arrays use `X[idx]`; on DataFrames use `X.iloc[idx]`."
      }
    ],
    drill: {
      title: "Add EarlyStopping & Dropout to Stop Overfitting",
      prompt: "Fill in the 4 blanks for Dropout(0.5), EarlyStopping monitor/restore_best_weights, and callbacks.",
      template: `model = tf.keras.Sequential([
    tf.keras.Input(shape=(12,)),
    tf.keras.layers.Dense(64, activation='relu'),
    tf.keras.layers.___(0.5),
    tf.keras.layers.Dense(1, activation='sigmoid')
])
early_stop = tf.keras.callbacks.EarlyStopping(
    monitor=___,
    patience=5,
    restore_best_weights=___
)
history = model.fit(X_train, y_train, epochs=50, validation_split=0.2, callbacks=[___])`,
      blanks: [
        { id: 0, answer: "Dropout", accept: ["Dropout"], hint: "Regularization layer that randomly disables neurons" },
        { id: 1, answer: "'val_loss'", accept: ["'val_loss'", "\"val_loss\""], hint: "Metric watched for overfitting" },
        { id: 2, answer: "True", accept: ["True"], hint: "Boolean to roll back to best epoch" },
        { id: 3, answer: "early_stop", accept: ["early_stop"], hint: "The callback variable defined above" }
      ]
    },
    exercises: [
      {
        id: "lab11a-q1",
        title: "Q1: Titanic Survival (ANN + Learning Curves Diagnosis)",
        prompt: "Load Titanic `train.csv`. Drop PassengerId/Name/Ticket/Cabin, fill Age/Embarked missing values, encode Sex/Embarked, split 80/20, scale, train a 2-hidden-layer ANN for 50 epochs with validation_split=0.2, and plot BOTH Loss and Accuracy learning curves.",
        blueprint: [
          "Drop high-cardinality text columns: PassengerId, Name, Ticket, Cabin",
          "Fill missing Age (median) and Embarked (mode)",
          "pd.get_dummies for Sex & Embarked, separate Survived",
          "Train/val split 80/20 + StandardScaler",
          "Build ANN with >=2 hidden layers (e.g., 64 -> 32 -> 1)",
          "Fit 50 epochs and extract history.history['loss'], ['val_loss'], ['accuracy'], ['val_accuracy']",
          "Plot two side-by-side subplots and interpret fit"
        ],
        starter: `import pandas as pd
import matplotlib.pyplot as plt
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import matplotlib.pyplot as plt
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("train.csv")
df = df.drop(columns=["PassengerId", "Name", "Ticket", "Cabin"])
df["Age"] = df["Age"].fillna(df["Age"].median())
df["Embarked"] = df["Embarked"].fillna(df["Embarked"].mode()[0])
df = pd.get_dummies(df, drop_first=True)

X = df.drop(columns=["Survived"])
y = df["Survived"]

X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=42)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_val = scaler.transform(X_val)

model = tf.keras.Sequential([
    tf.keras.Input(shape=(X_train.shape[1],)),
    tf.keras.layers.Dense(64, activation="relu"),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dense(1, activation="sigmoid")
])
model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
history = model.fit(X_train, y_train, epochs=50, batch_size=32, validation_data=(X_val, y_val), verbose=0)

plt.figure(figsize=(12, 5))
plt.subplot(1, 2, 1)
plt.plot(history.history["loss"], label="Train Loss")
plt.plot(history.history["val_loss"], label="Val Loss")
plt.title("Loss Curve"); plt.legend()

plt.subplot(1, 2, 2)
plt.plot(history.history["accuracy"], label="Train Acc")
plt.plot(history.history["val_accuracy"], label="Val Acc")
plt.title("Accuracy Curve"); plt.legend()
plt.tight_layout(); plt.show()`,
        checks: [
          { label: "Handles Titanic missing values & encoding", pattern: "(fillna|get_dummies)" },
          { label: "Builds >=2 hidden layers", pattern: "Dense\\([\\s\\S]*Dense\\([\\s\\S]*Dense\\(" },
          { label: "Trains for 50 epochs", pattern: "epochs\\s*=\\s*50" },
          { label: "Plots loss & accuracy learning curves", pattern: "history\\.history" }
        ]
      },
      {
        id: "lab11a-q2",
        title: "Q2: Breast Cancer 5-Fold Cross Validation",
        prompt: "Load Breast Cancer dataset (`data.csv`), drop `id` & empty columns, encode `diagnosis` (M=1, B=0), scale features, run 5-Fold Cross Validation (`KFold(n_splits=5, shuffle=True, random_state=42)`), print all 5 fold scores and the average accuracy.",
        blueprint: [
          "Clean dataset (drop id, map M->1, B->0)",
          "Initialize KFold(n_splits=5, shuffle=True, random_state=42)",
          "Loop for train_idx, test_idx in kf.split(X):",
          "Slice X[train_idx], X[test_idx] and fit StandardScaler INSIDE each fold (best practice)",
          "Create & train model inside fold, append accuracy to scores",
          "Print individual scores and np.mean(scores)"
        ],
        starter: `import numpy as np
import pandas as pd
from sklearn.model_selection import KFold
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# Write full-length exam solution below:
`,
        solution: `import numpy as np
import pandas as pd
from sklearn.model_selection import KFold
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

df = pd.read_csv("data.csv")
df = df.drop(columns=["id", "Unnamed: 32"], errors="ignore")
df["diagnosis"] = df["diagnosis"].map({"M": 1, "B": 0})

X = df.drop(columns=["diagnosis"]).values
y = df["diagnosis"].values

kf = KFold(n_splits=5, shuffle=True, random_state=42)
scores = []

for train_idx, test_idx in kf.split(X):
    X_train, X_test = X[train_idx], X[test_idx]
    y_train, y_test = y[train_idx], y[test_idx]

    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)
    X_test = scaler.transform(X_test)

    model = LogisticRegression(max_iter=1000)
    model.fit(X_train, y_train)
    preds = model.predict(X_test)
    scores.append(accuracy_score(y_test, preds))

print("5-Fold Accuracies:", scores)
print(f"Average Accuracy: {np.mean(scores):.4f}")`,
        checks: [
          { label: "Uses KFold(n_splits=5...)", pattern: "KFold\\(\\s*n_splits\\s*=\\s*5" },
          { label: "Loops over kf.split(X)", pattern: "kf\\.split\\(" },
          { label: "Stores & prints 5 scores + mean", pattern: "(mean\\(scores\\)|sum\\(scores\\))" }
        ]
      },
      {
        id: "lab11a-q3",
        title: "Q3: Heart Failure (Baseline vs EarlyStopping vs EarlyStopping + Dropout)",
        prompt: "Load `heart_failure_clinical_records_dataset.csv` (target `DEATH_EVENT`). Split 80/20, scale, and compare 3 models: (1) Baseline 2-hidden-layer ANN for 50 epochs, (2) ANN + EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True), (3) ANN + Dropout(0.3 & 0.5) + EarlyStopping. Print stopped epoch and plot comparison.",
        blueprint: [
          "Load CSV, separate DEATH_EVENT, split 80/20, StandardScaler",
          "Model 1: Sequential(64->32->1) fit 50 epochs -> h1",
          "Model 2: Same architecture + EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True) -> h2; stopped epoch = len(h2.history['loss'])",
          "Model 3: Dense(64)->Dropout(0.5)->Dense(32)->Dropout(0.3)->Dense(1) + EarlyStopping -> h3",
          "Plot val_loss / val_accuracy comparison for all 3 models"
        ],
        starter: `import pandas as pd
import matplotlib.pyplot as plt
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import matplotlib.pyplot as plt
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("heart_failure_clinical_records_dataset.csv")
X = df.drop(columns=["DEATH_EVENT"])
y = df["DEATH_EVENT"]

X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=42)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_val = scaler.transform(X_val)

def build_base():
    m = tf.keras.Sequential([
        tf.keras.Input(shape=(X_train.shape[1],)),
        tf.keras.layers.Dense(64, activation="relu"),
        tf.keras.layers.Dense(32, activation="relu"),
        tf.keras.layers.Dense(1, activation="sigmoid")
    ])
    m.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
    return m

# 1. Baseline
m1 = build_base()
h1 = m1.fit(X_train, y_train, epochs=50, batch_size=16, validation_data=(X_val, y_val), verbose=0)

# 2. Early Stopping
es = tf.keras.callbacks.EarlyStopping(monitor="val_loss", patience=5, restore_best_weights=True)
m2 = build_base()
h2 = m2.fit(X_train, y_train, epochs=50, batch_size=16, validation_data=(X_val, y_val), callbacks=[es], verbose=0)
print("EarlyStopping stopped at epoch:", len(h2.history["loss"]))

# 3. Early Stopping + Dropout
m3 = tf.keras.Sequential([
    tf.keras.Input(shape=(X_train.shape[1],)),
    tf.keras.layers.Dense(64, activation="relu"),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(1, activation="sigmoid")
])
m3.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
h3 = m3.fit(X_train, y_train, epochs=50, batch_size=16, validation_data=(X_val, y_val), callbacks=[es], verbose=0)

plt.plot(h1.history["val_loss"], label="Baseline Val Loss")
plt.plot(h2.history["val_loss"], label="EarlyStop Val Loss")
plt.plot(h3.history["val_loss"], label="EarlyStop+Dropout Val Loss")
plt.legend(); plt.title("Validation Loss Comparison"); plt.show()`,
        checks: [
          { label: "Defines EarlyStopping(monitor='val_loss', patience=5)", pattern: "EarlyStopping\\(" },
          { label: "Uses Dropout(0.5) and Dropout(0.3)", pattern: "Dropout\\(\\s*0\\.[35]" },
          { label: "Trains all 3 model variants", pattern: "callbacks\\s*=\\s*\\[" },
          { label: "Plots comparison curves", pattern: "plt\\.plot" }
        ]
      }
    ]
  },
  {
    id: "lab-11b",
    badge: "Lab 11B (DS) • AL-2002",
    title: "Explainable AI (XAI): LIME & SHAP",
    subtitle: "Open black-box Random Forests with Local Surrogates (LIME) and Shapley Game-Theory Values (SHAP).",
    sourceFile: "AI-Lab 11 Manual (DS).docx",
    prerequisites: ["bridge-2", "bridge-5", "bridge-6"],
    playground: null,
    concepts: [
      {
        heading: "1. Global vs Local Interpretability & Black-Box Models",
        bullets: [
          "**Inherently Interpretable**: Linear/Logistic Regression, Shallow Decision Trees, Rule-based models.",
          "**Black-Box (need post-hoc XAI)**: Random Forests, Gradient Boosted Trees, Neural Networks, non-linear SVMs.",
          "**Global XAI**: How does the model behave across ALL patients/transactions overall? (e.g., `shap.summary_plot`).",
          "**Local XAI**: Why did the model predict THIS ONE decision for THIS ONE person? (e.g., LIME `explain_instance`, `shap.plots.waterfall`)."
        ]
      },
      {
        heading: "2. How LIME Works (6 Steps — Common Theory Exam Question!)",
        bullets: [
          "1) Pick one single instance `x` to explain.",
          "2) Generate random **perturbed samples** in the neighborhood around `x`.",
          "3) Ask the black-box model for predictions (`predict_proba` or `predict`) on those perturbed samples.",
          "4) **Weight** each perturbed sample by how close it is to `x`.",
          "5) Fit a simple **weighted linear regression** (surrogate model) on those local samples.",
          "6) Read the linear coefficients as feature contributions! (Fast & model-agnostic, but random sampling can vary slightly between runs.)"
        ]
      },
      {
        heading: "3. How SHAP Works (Game Theory + Explainers)",
        bullets: [
          "Treats each feature as a 'player' in a game and computes its average marginal contribution across feature coalitions (**Shapley values**).",
          "Three Mathematical Guarantees: **Efficiency** (contributions sum to `f(x) - E[f(X)]`), **Symmetry**, **Consistency**.",
          "**TreeExplainer**: Fast & EXACT for tree ensembles (RandomForest, XGBoost, LightGBM).",
          "**KernelExplainer**: Model-agnostic (works on any model, slower, LIME-like sampling).",
          "**DeepExplainer / GradientExplainer**: Built for Neural Networks."
        ]
      },
      {
        heading: "4. Exact LIME & SHAP Exam Code (Classification & Regression)",
        code: `import lime.lime_tabular
import shap
from sklearn.ensemble import RandomForestClassifier

# Train Black-Box Random Forest
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# --- LIME (Local Explanation) ---
explainer_lime = lime.lime_tabular.LimeTabularExplainer(
    X_train,
    feature_names=feature_names,
    class_names=class_names,
    mode="classification"   # use "regression" for RandomForestRegressor!
)
exp = explainer_lime.explain_instance(
    X_test[0],
    model.predict_proba,    # use model.predict for regression!
    num_features=5
)
exp.as_pyplot_figure()

# --- SHAP (Global + Local) ---
explainer_shap = shap.TreeExplainer(model)
shap_values = explainer_shap(X_test)

# For binary classification, slice class 1 [..., 1]
sv_class1 = shap.Explanation(
    values=shap_values.values[..., 1],
    base_values=shap_values.base_values[..., 1],
    data=shap_values.data,
    feature_names=feature_names
)
shap.summary_plot(sv_class1, X_test, feature_names=feature_names)  # Global
shap.plots.waterfall(sv_class1[0])                                # Local (1 instance)`
      }
    ],
    quiz: [
      {
        q: "Which SHAP explainer is fast and computes EXACT Shapley values for Random Forest models?",
        options: ["KernelExplainer", "TreeExplainer", "DeepExplainer", "LimeTabularExplainer"],
        answer: 1,
        explain: "TreeExplainer exploits tree structure to compute exact Shapley values very quickly for Random Forest / XGBoost / LightGBM."
      },
      {
        q: "What is a key disadvantage of LIME compared to SHAP?",
        options: [
          "LIME only works on Decision Trees",
          "LIME has no theoretical consistency guarantee and can vary slightly across runs due to random perturbation sampling",
          "LIME cannot explain a single instance",
          "LIME requires 100 GPUs"
        ],
        answer: 1,
        explain: "LIME perturbs samples randomly around the instance, so explanations can fluctuate slightly and lack Shapley consistency guarantees."
      },
      {
        q: "In `LimeTabularExplainer(..., mode='regression')` (like Flood Probability Q1), what prediction function do you pass to `explain_instance`?",
        options: ["model.predict_proba", "model.predict", "model.fit", "model.score"],
        answer: 1,
        explain: "Regressors do not have predict_proba! Use `model.predict` for regression and `model.predict_proba` for classification."
      }
    ],
    drill: {
      title: "Explain a Random Forest with LIME & SHAP",
      prompt: "Fill in the 4 blanks for LIME mode, prediction function, SHAP TreeExplainer, and local waterfall plot.",
      template: `explainer_lime = lime.lime_tabular.LimeTabularExplainer(
    X_train, feature_names=feature_names, class_names=class_names, mode=___
)
exp = explainer_lime.explain_instance(X_test[0], model.___, num_features=5)

explainer_shap = shap.___(model)
shap_values = explainer_shap(X_test)
shap.summary_plot(shap_values, X_test, feature_names=feature_names)
shap.plots.___(shap_values[0])`,
      blanks: [
        { id: 0, answer: "\"classification\"", accept: ["\"classification\"", "'classification'"], hint: "Mode when predicting discrete classes" },
        { id: 1, answer: "predict_proba", accept: ["predict_proba"], hint: "Returns class probabilities for LIME classification" },
        { id: 2, answer: "TreeExplainer", accept: ["TreeExplainer"], hint: "Fast exact explainer for Random Forest" },
        { id: 3, answer: "waterfall", accept: ["waterfall"], hint: "Single-instance breakdown plot from E[f(X)] to f(x)" }
      ]
    },
    exercises: [
      {
        id: "lab11b-q1",
        title: "Q1: Flood Probability Prediction (RF Regressor + LIME + SHAP)",
        prompt: "Load flood `train.csv` (target `FloodProbability`), split 80/20, train `RandomForestRegressor`, predict 1 test record, explain it with LIME (5 features, `mode='regression'`), and generate SHAP `summary_plot` + `waterfall`.",
        blueprint: [
          "Load train.csv, handle missing values, separate FloodProbability",
          "Split 80/20 using train_test_split",
          "Train RandomForestRegressor(n_estimators=100, random_state=42)",
          "Predict X_test[0] and print FloodProbability",
          "LimeTabularExplainer(..., mode='regression') + explain_instance(X_test[0], rf.predict, num_features=5)",
          "shap.TreeExplainer(rf) -> shap.summary_plot + shap.plots.waterfall(sv[0])"
        ],
        starter: `import pandas as pd
import lime.lime_tabular
import shap
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import lime.lime_tabular
import shap
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor

df = pd.read_csv("train.csv").dropna()
X = df.drop(columns=["FloodProbability", "id"], errors="ignore")
y = df["FloodProbability"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

rf = RandomForestRegressor(n_estimators=100, random_state=42)
rf.fit(X_train, y_train)

pred = rf.predict([X_test.iloc[0]])[0]
print(f"Predicted Flood Probability: {pred:.4f}")

# LIME
lime_exp = lime.lime_tabular.LimeTabularExplainer(
    X_train.values, feature_names=X.columns.tolist(), mode="regression"
)
exp = lime_exp.explain_instance(X_test.iloc[0].values, rf.predict, num_features=5)
exp.as_pyplot_figure()

# SHAP
explainer = shap.TreeExplainer(rf)
sv = explainer(X_test)
shap.summary_plot(sv, X_test)
shap.plots.waterfall(sv[0])`,
        checks: [
          { label: "Uses RandomForestRegressor", pattern: "RandomForestRegressor" },
          { label: "LIME with mode='regression' and num_features=5", pattern: "mode\\s*=\\s*[\"']regression[\"']" },
          { label: "Uses shap.TreeExplainer", pattern: "TreeExplainer" },
          { label: "Generates summary_plot & waterfall", pattern: "(summary_plot[\\s\\S]*waterfall|waterfall[\\s\\S]*summary_plot)" }
        ]
      },
      {
        id: "lab11b-q2",
        title: "Q2: IBM HR Employee Attrition (Encoding + RF Classifier + SHAP)",
        prompt: "Load HR attrition CSV, map `Attrition` ('Yes'->1, 'No'->0), encode categorical features (`pd.get_dummies`), split 80/20, train `RandomForestClassifier(n_estimators=100)`, apply `shap.TreeExplainer`, generate summary plot + individual waterfall plot.",
        blueprint: [
          "Load dataset, encode Attrition ('Yes':1, 'No':0), pd.get_dummies on categoricals",
          "Split 80/20",
          "Train RandomForestClassifier(n_estimators=100, random_state=42)",
          "Compute TreeExplainer SHAP values, slice class 1 [..., 1]",
          "Plot shap.summary_plot & shap.plots.waterfall"
        ],
        starter: `import pandas as pd
import shap
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import shap
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

df = pd.read_csv("WA_Fn-UseC_-HR-Employee-Attrition.csv")
df["Attrition"] = df["Attrition"].map({"Yes": 1, "No": 0})
df = pd.get_dummies(df, drop_first=True)

X = df.drop(columns=["Attrition"])
y = df["Attrition"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

rf = RandomForestClassifier(n_estimators=100, random_state=42)
rf.fit(X_train, y_train)
print("Predictions sample:", rf.predict(X_test[:5]))

explainer = shap.TreeExplainer(rf)
shap_values = explainer(X_test)
sv_leave = shap.Explanation(
    values=shap_values.values[..., 1],
    base_values=shap_values.base_values[..., 1],
    data=shap_values.data,
    feature_names=X.columns.tolist()
)
shap.summary_plot(sv_leave, X_test)
shap.plots.waterfall(sv_leave[0])`,
        checks: [
          { label: "Encodes Attrition & categoricals", pattern: "(map\\(|get_dummies)" },
          { label: "RandomForestClassifier(n_estimators=100)", pattern: "RandomForestClassifier\\(.*100" },
          { label: "TreeExplainer + summary_plot + waterfall", pattern: "TreeExplainer[\\s\\S]*waterfall" }
        ]
      },
      {
        id: "lab11b-q3",
        title: "Q3: Credit Card Fraud (Imbalance + RF + LIME vs SHAP)",
        prompt: "Load `creditcard.csv` (target `Class`), split with `stratify=y`, handle class imbalance (`class_weight='balanced'`), train RF (100 trees), explain 1 transaction with LIME (5 features) and SHAP (summary + waterfall), and compare them.",
        blueprint: [
          "Load creditcard.csv, X = drop('Class'), y = df['Class']",
          "Stratified train_test_split",
          "RandomForestClassifier(n_estimators=100, class_weight='balanced', random_state=42)",
          "Explain 1 test sample using LimeTabularExplainer (num_features=5)",
          "Compute SHAP TreeExplainer summary_plot & waterfall"
        ],
        starter: `import pandas as pd
import lime.lime_tabular
import shap
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import lime.lime_tabular
import shap
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

df = pd.read_csv("creditcard.csv")
X = df.drop(columns=["Class"])
y = df["Class"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Handle class imbalance via class_weight='balanced'
rf = RandomForestClassifier(n_estimators=100, class_weight="balanced", random_state=42, n_jobs=-1)
rf.fit(X_train, y_train)

# Pick a transaction to explain
idx = 0
print("Prediction (0=Genuine, 1=Fraud):", rf.predict([X_test.iloc[idx]])[0])

lime_exp = lime.lime_tabular.LimeTabularExplainer(
    X_train.values, feature_names=X.columns.tolist(),
    class_names=["Genuine", "Fraud"], mode="classification"
)
exp = lime_exp.explain_instance(X_test.iloc[idx].values, rf.predict_proba, num_features=5)
exp.as_pyplot_figure()

explainer = shap.TreeExplainer(rf)
sv = explainer(X_test.iloc[:200])
sv_fraud = shap.Explanation(
    values=sv.values[..., 1], base_values=sv.base_values[..., 1],
    data=sv.data, feature_names=X.columns.tolist()
)
shap.summary_plot(sv_fraud, X_test.iloc[:200])
shap.plots.waterfall(sv_fraud[idx])`,
        checks: [
          { label: "Handles class imbalance (stratify / class_weight / SMOTE)", pattern: "(class_weight|SMOTE|RandomUnderSampler|stratify)" },
          { label: "Trains RandomForestClassifier(n_estimators=100)", pattern: "RandomForestClassifier" },
          { label: "Applies both LIME and SHAP", pattern: "(LimeTabularExplainer[\\s\\S]*TreeExplainer|TreeExplainer[\\s\\S]*LimeTabularExplainer)" }
        ]
      }
    ]
  },
  {
    id: "lab-12",
    badge: "Lab 12 (DS) • AL-2002",
    title: "Ensemble Learning: Voting, Blending & Stacking",
    subtitle: "Combine diverse classifiers (LR, DT, KNN, RF, SVM) so their errors cancel out and beat every single model.",
    sourceFile: "AI-Lab 12 Manual (DS).docx",
    prerequisites: ["bridge-2", "bridge-4", "bridge-6"],
    playground: null,
    concepts: [
      {
        heading: "1. Voting vs Blending vs Stacking (Crystal-Clear Comparison)",
        table: {
          headers: ["Technique", "How Base Outputs Combine", "Data Split Used", "Pros / Cons"],
          rows: [
            ["Hard Voting", "Majority vote on predicted class labels", "Full X_train", "Simplest; ignores model confidence"],
            ["Soft Voting", "Average of predicted probabilities (`predict_proba`)", "Full X_train", "Usually beats Hard Voting (needs `probability=True` for SVC!)"],
            ["Blending", "Meta-model trained on ONE holdout split (e.g. 70% base / 30% holdout)", "Split X_train -> base + holdout", "Fast & simple, but wastes 30% of data for base models"],
            ["Stacking", "Meta-model trained on K-Fold Out-of-Fold (OOF) predictions", "Full X_train via K-Fold CV", "No wasted data & no leakage; usually highest accuracy!"]
          ]
        }
      },
      {
        heading: "2. Exam Trap with SVM (`SVC`)!",
        bullets: [
          "By default, `SVC()` does NOT compute probabilities (`predict_proba` throws an error in Soft Voting, Blending, or Stacking)!",
          "Always write `SVC(probability=True, random_state=42)` whenever SVM is inside Soft Voting, Blending, or Stacking!"
        ]
      },
      {
        heading: "3. Reference Code: Voting, Blending, and Stacking Side-by-Side",
        code: `import numpy as np
from sklearn.ensemble import VotingClassifier, StackingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split

# 1) VOTING (Hard & Soft)
estimators = [
    ("lr", LogisticRegression(max_iter=1000, random_state=42)),
    ("dt", DecisionTreeClassifier(max_depth=4, random_state=42)),
    ("knn", KNeighborsClassifier(n_neighbors=5))
]
voting_hard = VotingClassifier(estimators=estimators, voting="hard").fit(X_train, y_train)
voting_soft = VotingClassifier(estimators=estimators, voting="soft").fit(X_train, y_train)

# 2) BLENDING (Manual 70/30 split + np.hstack)
X_base, X_hold, y_base, y_hold = train_test_split(
    X_train, y_train, test_size=0.3, random_state=42, stratify=y_train
)
base_models = [
    LogisticRegression(max_iter=1000, random_state=42),
    DecisionTreeClassifier(max_depth=4, random_state=42),
    KNeighborsClassifier(n_neighbors=5)
]
hold_preds, test_preds = [], []
for m in base_models:
    m.fit(X_base, y_base)
    hold_preds.append(m.predict_proba(X_hold))
    test_preds.append(m.predict_proba(X_test))

meta_X_train = np.hstack(hold_preds)
meta_X_test  = np.hstack(test_preds)
meta = LogisticRegression(max_iter=1000).fit(meta_X_train, y_hold)
print("Blending Acc:", accuracy_score(y_test, meta.predict(meta_X_test)))

# 3) STACKING (Automatic 5-fold OOF)
stack = StackingClassifier(
    estimators=estimators,
    final_estimator=LogisticRegression(max_iter=1000),
    cv=5
).fit(X_train, y_train)
print("Stacking Acc:", accuracy_score(y_test, stack.predict(X_test)))`
      }
    ],
    quiz: [
      {
        q: "What is the main difference between Blending and Stacking?",
        options: [
          "Blending averages predictions; Stacking takes majority vote",
          "Blending uses a single holdout split to train the meta-model, while Stacking uses K-fold out-of-fold predictions across all training data",
          "Stacking only works for images",
          "Blending cannot use Logistic Regression as a meta-model"
        ],
        answer: 1,
        explain: "Blending splits X_train into base + single holdout (wasting holdout data for base models). Stacking uses K-fold OOF predictions so 100% of X_train is used safely."
      },
      {
        q: "If you include `SVC()` inside `VotingClassifier(..., voting='soft')`, what argument MUST you pass to `SVC`?",
        options: ["kernel='linear'", "probability=True", "C=10", "voting='soft'"],
        answer: 1,
        explain: "Soft voting needs predict_proba(), which SVC only enables when probability=True."
      },
      {
        q: "In manual Blending, why do we use `np.hstack(holdout_preds)`?",
        options: [
          "To stack the base models' prediction columns side-by-side into one meta-feature matrix for the meta-model",
          "To sort the labels alphabetically",
          "To normalize images",
          "To drop missing rows"
        ],
        answer: 0,
        explain: "Each base model outputs probability columns for X_holdout; np.hstack joins them horizontally into features for meta_model.fit(meta_X, y_holdout)."
      }
    ],
    drill: {
      title: "Master Blending & Stacking Syntax",
      prompt: "Fill in the 4 blanks to stack holdout probabilities with np.hstack and configure 5-fold StackingClassifier.",
      template: `# Blending meta-features:
blend_train_meta = np.___(holdout_preds)
meta_model.fit(blend_train_meta, ___)

# Stacking:
stack_model = StackingClassifier(
    estimators=estimators,
    final_estimator=DecisionTreeClassifier(),
    cv=___
)
stack_model.___(X_train, y_train)`,
      blanks: [
        { id: 0, answer: "hstack", accept: ["hstack"], hint: "NumPy function to stack arrays horizontally (side-by-side)" },
        { id: 1, answer: "y_holdout", accept: ["y_holdout", "y_hold"], hint: "Target labels of the holdout split" },
        { id: 2, answer: "5", accept: ["5"], hint: "5-fold cross-validation" },
        { id: 3, answer: "fit", accept: ["fit"], hint: "Method to train the stacking ensemble" }
      ]
    },
    exercises: [
      {
        id: "lab12-q1",
        title: "Q1: Mushroom Classification (Hard & Soft Voting + Bar Chart)",
        prompt: "Load `mushrooms.csv`, encode categorical features, split 80/20, train Logistic Regression, Decision Tree, and Random Forest individually + Hard Voting + Soft Voting. Print all 5 accuracies and plot a comparison bar chart.",
        blueprint: [
          "Load mushrooms.csv, drop/fill missing, encode features & target (`class`)",
          "Split 80/20 + StandardScaler",
          "Train LR, DT, RF individually and record accuracies",
          "VotingClassifier(..., voting='hard') & voting='soft'",
          "Plot plt.bar comparing all 5 accuracies"
        ],
        starter: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, VotingClassifier
from sklearn.metrics import accuracy_score

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, VotingClassifier
from sklearn.metrics import accuracy_score

df = pd.read_csv("mushrooms.csv").dropna()
y = df["class"].map({"e": 0, "p": 1})
X = pd.get_dummies(df.drop(columns=["class"]), drop_first=True)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

lr = LogisticRegression(max_iter=1000, random_state=42)
dt = DecisionTreeClassifier(max_depth=5, random_state=42)
rf = RandomForestClassifier(n_estimators=100, random_state=42)
hard_v = VotingClassifier([("lr", lr), ("dt", dt), ("rf", rf)], voting="hard")
soft_v = VotingClassifier([("lr", lr), ("dt", dt), ("rf", rf)], voting="soft")

scores = {}
for name, m in [("LR", lr), ("DT", dt), ("RF", rf), ("Hard Voting", hard_v), ("Soft Voting", soft_v)]:
    m.fit(X_train, y_train)
    scores[name] = accuracy_score(y_test, m.predict(X_test))
    print(f"{name}: {scores[name]:.4f}")

plt.bar(scores.keys(), scores.values())
plt.ylabel("Accuracy"); plt.title("Mushroom Voting Comparison")
plt.xticks(rotation=20); plt.show()`,
        checks: [
          { label: "Trains LR, DT, RF", pattern: "LogisticRegression[\\s\\S]*DecisionTreeClassifier[\\s\\S]*RandomForestClassifier" },
          { label: "Implements Hard & Soft VotingClassifier", pattern: "voting\\s*=\\s*[\"']hard[\"'][\\s\\S]*voting\\s*=\\s*[\"']soft[\"']" },
          { label: "Displays comparison bar chart", pattern: "plt\\.bar" }
        ]
      },
      {
        id: "lab12-q2",
        title: "Q2: Bank Marketing (70/30 Blending: RF, DT, SVM -> LR Meta)",
        prompt: "Load bank marketing CSV, handle unknown/missing, encode categoricals, split 80/20, split train into 70% base / 30% holdout, train RF, DT, and SVC(probability=True) on base, predict probabilities on holdout, train LogisticRegression meta-model, evaluate on test, and bar-chart compare.",
        blueprint: [
          "Preprocess & 80/20 train_test_split + StandardScaler",
          "Further split X_train into X_base (70%) and X_hold (30%)",
          "Base models: RandomForestClassifier, DecisionTreeClassifier, SVC(probability=True)",
          "Fit each on X_base, collect predict_proba(X_hold) and predict_proba(X_test)",
          "np.hstack hold_preds -> fit LogisticRegression meta_model on y_hold",
          "Predict meta_model on np.hstack(test_preds) & plot bar chart"
        ],
        starter: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# Write full-length exam solution below:
`,
        solution: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

df = pd.read_csv("bank.csv").replace("unknown", np.nan).dropna()
target_col = "y" if "y" in df.columns else "deposit"
y = df[target_col].map({"yes": 1, "no": 0})
X = pd.get_dummies(df.drop(columns=[target_col]), drop_first=True)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

X_base, X_hold, y_base, y_hold = train_test_split(
    X_train, y_train, test_size=0.3, random_state=42, stratify=y_train
)

models = {
    "RF": RandomForestClassifier(n_estimators=100, random_state=42),
    "DT": DecisionTreeClassifier(max_depth=6, random_state=42),
    "SVM": SVC(probability=True, random_state=42)
}

hold_preds, test_preds, scores = [], [], {}
for name, m in models.items():
    m.fit(X_base, y_base)
    scores[name] = accuracy_score(y_test, m.predict(X_test))
    hold_preds.append(m.predict_proba(X_hold))
    test_preds.append(m.predict_proba(X_test))

meta = LogisticRegression(max_iter=1000, random_state=42)
meta.fit(np.hstack(hold_preds), y_hold)
scores["Blending"] = accuracy_score(y_test, meta.predict(np.hstack(test_preds)))
print("Accuracies:", scores)

plt.bar(scores.keys(), scores.values())
plt.ylabel("Accuracy"); plt.title("Blending vs Base Models"); plt.show()`,
        checks: [
          { label: "70/30 base/holdout split", pattern: "test_size\\s*=\\s*0\\.3" },
          { label: "Uses SVC(probability=True)", pattern: "SVC\\(.*probability\\s*=\\s*True" },
          { label: "Stacks predictions with np.hstack", pattern: "np\\.hstack" },
          { label: "LogisticRegression meta-model", pattern: "LogisticRegression" }
        ]
      },
      {
        id: "lab12-q3",
        title: "Q3: Telco Customer Churn (5-Fold Stacking: LR, RF, SVM -> DT Meta)",
        prompt: "Load Telco Churn CSV, drop `customerID`, fix `TotalCharges` numeric & missing values, encode categoricals & `Churn` (Yes/No->1/0), split 80/20, scale, build `StackingClassifier` with LR, RF, SVC(probability=True) and `DecisionTreeClassifier` as `final_estimator` with `cv=5`. Print accuracy, precision, recall, F1 & bar chart.",
        blueprint: [
          "Drop customerID; pd.to_numeric(df['TotalCharges'], errors='coerce') & dropna",
          "Map Churn Yes/No -> 1/0, get_dummies on rest",
          "80/20 split + StandardScaler",
          "StackingClassifier(estimators=[lr, rf, svm], final_estimator=DecisionTreeClassifier(), cv=5)",
          "Print accuracy, classification_report, and plot bar chart"
        ],
        starter: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, StackingClassifier
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, classification_report

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, StackingClassifier
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, classification_report

df = pd.read_csv("WA_Fn-UseC_-Telco-Customer-Churn.csv")
df = df.drop(columns=["customerID"], errors="ignore")
df["TotalCharges"] = pd.to_numeric(df["TotalCharges"], errors="coerce")
df = df.dropna()
df["Churn"] = df["Churn"].map({"Yes": 1, "No": 0})
df = pd.get_dummies(df, drop_first=True)

X = df.drop(columns=["Churn"])
y = df["Churn"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

estimators = [
    ("lr", LogisticRegression(max_iter=1000, random_state=42)),
    ("rf", RandomForestClassifier(n_estimators=100, random_state=42)),
    ("svm", SVC(probability=True, random_state=42))
]

scores = {}
for name, m in estimators:
    m.fit(X_train, y_train)
    scores[name.upper()] = accuracy_score(y_test, m.predict(X_test))

stack = StackingClassifier(
    estimators=estimators,
    final_estimator=DecisionTreeClassifier(max_depth=4, random_state=42),
    cv=5
)
stack.fit(X_train, y_train)
y_pred = stack.predict(X_test)
scores["Stacking"] = accuracy_score(y_test, y_pred)

print(classification_report(y_test, y_pred))
plt.bar(scores.keys(), scores.values())
plt.ylabel("Accuracy"); plt.title("Telco Churn: Base vs Stacking"); plt.show()`,
        checks: [
          { label: "Removes customerID", pattern: "customerID" },
          { label: "Uses StackingClassifier with cv=5", pattern: "StackingClassifier\\([\\s\\S]*cv\\s*=\\s*5" },
          { label: "Uses DecisionTreeClassifier as final_estimator", pattern: "final_estimator\\s*=\\s*DecisionTreeClassifier" },
          { label: "Prints classification_report & bar chart", pattern: "classification_report[\\s\\S]*plt\\.bar" }
        ]
      }
    ]
  },
  {
    id: "lab-13",
    badge: "Lab 13 (DS) • AL-2002",
    title: "Convolutional Neural Networks (CNNs) in PyTorch",
    subtitle: "Master Conv2d, MaxPool2d, output dimension math, nn.Module, and the exact 5-line PyTorch training loop.",
    sourceFile: "AI-Lab 13 Manual (DS).docx",
    prerequisites: ["bridge-2", "bridge-3", "bridge-4"],
    playground: "cnn-calc",
    concepts: [
      {
        heading: "1. CNN Layers & PyTorch Tensor Shape `(B, C, H, W)`",
        bullets: [
          "PyTorch images use `(batch_size, channels, height, width)` — grayscale=1 channel, RGB=3 channels.",
          "`nn.Conv2d(in_channels, out_channels, kernel_size)`: slides `out_channels` filters (e.g. 3×3) across the image to detect edges/textures.",
          "`nn.ReLU()`: sets negative feature map values to 0.",
          "`nn.MaxPool2d(kernel_size=2, stride=2)`: cuts height and width in **HALF** (shrinks parameters & prevents overfitting).",
          "`nn.Flatten()`: turns `(B, C, H, W)` 3D feature maps into a 1D vector `(B, C*H*W)` for `nn.Linear`."
        ]
      },
      {
        heading: "2. The #1 Exam Crash Formula: Calculating `nn.Linear(C * H * W, ...)`!",
        bullets: [
          "After `nn.Conv2d(..., kernel_size=K, padding=P, stride=S)`: `out_size = ((in_size - K + 2*P) // S) + 1` (with default P=0, S=1, K=3: simply `in_size - 2`!).",
          "After `nn.MaxPool2d(2, 2)`: `out_size = in_size // 2`.",
          "Example from Lab 13 (MNIST 28×28): `28 -> Conv(3) => 26 -> Pool(2) => 13 -> Conv(3) => 11 -> Pool(2) => 5`. With 64 filters, `nn.Linear(64 * 5 * 5, 64)`!",
          "Example for Exam Q1 (128×128): `128 -> Conv(3) => 126 -> Pool(2) => 63 -> Conv(3) => 61 -> Pool(2) => 30`. With 64 filters, `nn.Linear(64 * 30 * 30, 128)`! (Use our interactive CNN Shape Calculator below to check ANY exam size!)"
        ]
      },
      {
        heading: "3. Exact PyTorch CNN & 5-Line Training Loop (MEMORIZE THIS!)",
        code: `import torch
import torch.nn as nn
import torch.optim as optim

class CNN(nn.Module):
    def __init__(self, num_classes=10):
        super(CNN, self).__init__()
        self.conv_layers = nn.Sequential(
            nn.Conv2d(1, 32, kernel_size=3),  # (1, 28, 28) -> (32, 26, 26)
            nn.ReLU(),
            nn.MaxPool2d(2, 2),               # -> (32, 13, 13)
            nn.Conv2d(32, 64, kernel_size=3), # -> (64, 11, 11)
            nn.ReLU(),
            nn.MaxPool2d(2, 2)                # -> (64, 5, 5)
        )
        self.fc_layers = nn.Sequential(
            nn.Flatten(),
            nn.Linear(64 * 5 * 5, 64),
            nn.ReLU(),
            nn.Linear(64, num_classes)        # NO softmax here! CrossEntropyLoss does it!
        )

    def forward(self, x):
        return self.fc_layers(self.conv_layers(x))

model = CNN(num_classes=10)
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=0.001)

# --- THE 5 GOLDEN LINES OF PYTORCH TRAINING ---
for epoch in range(5):
    model.train()
    for images, labels in train_loader:
        optimizer.zero_grad()          # 1. Clear old gradients!
        outputs = model(images)        # 2. Forward pass
        loss = criterion(outputs, labels) # 3. Compute loss
        loss.backward()                # 4. Backpropagation
        optimizer.step()               # 5. Update weights

# --- EVALUATION ---
model.eval()
correct, total = 0, 0
with torch.no_grad():                  # Disable gradient tracking for speed/memory
    for images, labels in test_loader:
        outputs = model(images)
        _, predicted = torch.max(outputs, 1)
        total += labels.size(0)
        correct += (predicted == labels).sum().item()
print("Test Accuracy:", correct / total)`
      }
    ],
    quiz: [
      {
        q: "In PyTorch, why do we NOT put `nn.Softmax()` at the end of `CNN` when using `nn.CrossEntropyLoss()`?",
        options: [
          "PyTorch does not support softmax",
          "nn.CrossEntropyLoss() applies LogSoftmax internally — adding Softmax twice ruins gradients",
          "CNNs do not output classes",
          "ReLU already sums to 1"
        ],
        answer: 1,
        explain: "CrossEntropyLoss expects raw logits from the final nn.Linear layer and computes Softmax + NLLLoss internally."
      },
      {
        q: "If an RGB image (3 channels) of size 128×128 passes through `Conv2d(3, 32, 3)` (stride=1, pad=0) then `MaxPool2d(2, 2)`, what is its spatial size?",
        options: ["(32, 64, 64)", "(32, 63, 63)", "(32, 126, 126)", "(32, 30, 30)"],
        answer: 1,
        explain: "Conv(kernel=3, pad=0): 128 - 3 + 1 = 126. Then MaxPool(2, 2): 126 // 2 = 63. Output shape is (32, 63, 63)."
      },
      {
        q: "What happens if you forget `optimizer.zero_grad()` inside the PyTorch batch loop?",
        options: [
          "Gradients accumulate across batches and training blows up / becomes wrong",
          "The model runs in eval mode",
          "The images become grayscale",
          "Nothing changes"
        ],
        answer: 0,
        explain: "PyTorch adds gradients into `.grad` by default. You must zero them at the start of every batch before loss.backward()."
      }
    ],
    drill: {
      title: "Complete the PyTorch CNN & 5-Line Training Step",
      prompt: "Fill in the 5 crucial PyTorch tokens (`super`, `Flatten`, `zero_grad`, `backward`, `no_grad`).",
      template: `class CNN(nn.Module):
    def __init__(self):
        ___(CNN, self).__init__()
        self.conv = nn.Sequential(nn.Conv2d(3, 32, 3), nn.ReLU(), nn.MaxPool2d(2, 2))
        self.fc = nn.Sequential(nn.___(), nn.Linear(32 * 63 * 63, 128), nn.ReLU(), nn.Linear(128, 5))
    def forward(self, x):
        return self.fc(self.conv(x))

for images, labels in train_loader:
    optimizer.___()
    loss = criterion(model(images), labels)
    loss.___()
    optimizer.step()

model.eval()
with torch.___():
    pass`,
      blanks: [
        { id: 0, answer: "super", accept: ["super"], hint: "Calls parent nn.Module.__init__()" },
        { id: 1, answer: "Flatten", accept: ["Flatten"], hint: "Layer that converts 4D tensor to 2D (batch, features)" },
        { id: 2, answer: "zero_grad", accept: ["zero_grad"], hint: "Clears previous batch gradients" },
        { id: 3, answer: "backward", accept: ["backward"], hint: "Computes gradients via backpropagation" },
        { id: 4, answer: "no_grad", accept: ["no_grad"], hint: "Context manager disabling gradient computation during test" }
      ]
    },
    exercises: [
      {
        id: "lab13-q1",
        title: "Q1: Plant Disease Classification (128x128 RGB, 2 Conv + 128 FC)",
        prompt: "Load PlantVillage folder via `ImageFolder` with `Resize((128, 128))` and `ToTensor()`, split 80/20 (`random_split`), build a PyTorch CNN with 2 Conv layers (32 & 64 filters, ReLU, MaxPool2d(2,2)), Flatten, Dense(128, ReLU), Output(num_classes). Train with Adam & CrossEntropyLoss, evaluate test accuracy, plot curves, and show 5 test images.",
        blueprint: [
          "Transform: Resize((128, 128)) + ToTensor() (normalizes to [0,1])",
          "datasets.ImageFolder + random_split 80/20 + DataLoader",
          "2 Conv blocks: Conv2d(3,32,3)->ReLU->MaxPool(2,2) [63x63], Conv2d(32,64,3)->ReLU->MaxPool(2,2) [30x30]",
          "Flatten -> Linear(64 * 30 * 30, 128) -> ReLU -> Linear(128, num_classes)",
          "5-line PyTorch train loop + test accuracy + matplotlib curves + 5 test predictions"
        ],
        starter: `import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader, random_split
import matplotlib.pyplot as plt

# Write full-length exam solution below:
`,
        solution: `import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader, random_split
import matplotlib.pyplot as plt

transform = transforms.Compose([
    transforms.Resize((128, 128)),
    transforms.ToTensor()
])

dataset = datasets.ImageFolder("PlantVillage", transform=transform)
num_classes = len(dataset.classes)
train_size = int(0.8 * len(dataset))
test_size = len(dataset) - train_size
train_ds, test_ds = random_split(dataset, [train_size, test_size])

train_loader = DataLoader(train_ds, batch_size=32, shuffle=True)
test_loader = DataLoader(test_ds, batch_size=32, shuffle=False)

class PlantCNN(nn.Module):
    def __init__(self, num_classes):
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv2d(3, 32, 3), nn.ReLU(), nn.MaxPool2d(2, 2),  # 128->126->63
            nn.Conv2d(32, 64, 3), nn.ReLU(), nn.MaxPool2d(2, 2)  # 63->61->30
        )
        self.fc = nn.Sequential(
            nn.Flatten(),
            nn.Linear(64 * 30 * 30, 128),
            nn.ReLU(),
            nn.Linear(128, num_classes)
        )
    def forward(self, x):
        return self.fc(self.conv(x))

model = PlantCNN(num_classes)
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=0.001)

train_losses, train_accs = [], []
for epoch in range(10):
    model.train()
    running_loss, correct, total = 0.0, 0, 0
    for imgs, lbls in train_loader:
        optimizer.zero_grad()
        out = model(imgs)
        loss = criterion(out, lbls)
        loss.backward()
        optimizer.step()
        running_loss += loss.item()
        _, pred = torch.max(out, 1)
        total += lbls.size(0)
        correct += (pred == lbls).sum().item()
    train_losses.append(running_loss / len(train_loader))
    train_accs.append(correct / total)

model.eval()
correct, total = 0, 0
with torch.no_grad():
    for imgs, lbls in test_loader:
        out = model(imgs)
        _, pred = torch.max(out, 1)
        total += lbls.size(0)
        correct += (pred == lbls).sum().item()
print(f"Test Accuracy: {correct / total:.4f}")

plt.plot(train_accs, label="Train Acc"); plt.legend(); plt.show()
plt.plot(train_losses, label="Train Loss"); plt.legend(); plt.show()`,
        checks: [
          { label: "Resizes images to 128x128 & ToTensor", pattern: "Resize\\(\\(?128,\\s*128" },
          { label: "Defines nn.Module subclass with 2 Conv2d", pattern: "Conv2d\\(.*32[\\s\\S]*Conv2d\\(.*64" },
          { label: "Exact Linear(64 * 30 * 30, 128)", pattern: "64\\s*\\*\\s*30\\s*\\*\\s*30" },
          { label: "Uses zero_grad, backward, step", pattern: "zero_grad[\\s\\S]*backward[\\s\\S]*step" }
        ]
      },
      {
        id: "lab13-q2",
        title: "Q2: Brain Tumor MRI (3 Conv Layers + 2 FC + Precision/Recall/F1)",
        prompt: "Load Brain Tumor MRI Training/Testing folders (Resize 128×128), build a PyTorch CNN with 3 Conv layers (ReLU + MaxPool2d), Flatten, 2 Hidden FC layers + Output layer, train >=10 epochs with Adam + CrossEntropyLoss, compute Accuracy, Precision, Recall, F1 (`classification_report`), and plot train/val curves.",
        blueprint: [
          "Load Training & Testing folders with ImageFolder, split val from train",
          "3 Conv blocks: (3->16) [63], (16->32) [30], (32->64) [14]",
          "Flatten -> Linear(64*14*14, 128) -> ReLU -> Linear(128, 64) -> ReLU -> Linear(64, num_classes)",
          "Train >= 10 epochs tracking train & val loss/acc",
          "Collect all y_true and y_pred in torch.no_grad() and pass to classification_report"
        ],
        starter: `import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader
from sklearn.metrics import classification_report

# Write full-length exam solution below:
`,
        solution: `import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader, random_split
from sklearn.metrics import classification_report, accuracy_score

transform = transforms.Compose([transforms.Resize((128, 128)), transforms.ToTensor()])
full_train = datasets.ImageFolder("Training", transform=transform)
test_ds = datasets.ImageFolder("Testing", transform=transform)

tr_len = int(0.85 * len(full_train))
train_ds, val_ds = random_split(full_train, [tr_len, len(full_train) - tr_len])

train_loader = DataLoader(train_ds, batch_size=32, shuffle=True)
val_loader = DataLoader(val_ds, batch_size=32)
test_loader = DataLoader(test_ds, batch_size=32)

class BrainCNN(nn.Module):
    def __init__(self, num_classes):
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv2d(3, 16, 3), nn.ReLU(), nn.MaxPool2d(2, 2),   # 128->126->63
            nn.Conv2d(16, 32, 3), nn.ReLU(), nn.MaxPool2d(2, 2),  # 63->61->30
            nn.Conv2d(32, 64, 3), nn.ReLU(), nn.MaxPool2d(2, 2)   # 30->28->14
        )
        self.fc = nn.Sequential(
            nn.Flatten(),
            nn.Linear(64 * 14 * 14, 128), nn.ReLU(),
            nn.Linear(128, 64), nn.ReLU(),
            nn.Linear(64, num_classes)
        )
    def forward(self, x):
        return self.fc(self.conv(x))

model = BrainCNN(len(full_train.classes))
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=0.001)

for epoch in range(10):
    model.train()
    for imgs, lbls in train_loader:
        optimizer.zero_grad()
        loss = criterion(model(imgs), lbls)
        loss.backward()
        optimizer.step()

model.eval()
y_true, y_pred = [], []
with torch.no_grad():
    for imgs, lbls in test_loader:
        _, pred = torch.max(model(imgs), 1)
        y_true.extend(lbls.tolist())
        y_pred.extend(pred.tolist())

print("Test Accuracy:", accuracy_score(y_true, y_pred))
print(classification_report(y_true, y_pred, target_names=full_train.classes))`,
        checks: [
          { label: "Uses 3 Conv2d layers", pattern: "Conv2d[\\s\\S]*Conv2d[\\s\\S]*Conv2d" },
          { label: "Uses 2 hidden FC + output Linear", pattern: "Linear[\\s\\S]*Linear[\\s\\S]*Linear" },
          { label: "Trains >= 10 epochs", pattern: "range\\(\\s*1[0-9]" },
          { label: "Prints classification_report", pattern: "classification_report" }
        ]
      },
      {
        id: "lab13-q3",
        title: "Q3: Garbage Classification (150x150, 70/15/15 Split, 2 CNNs Compared)",
        prompt: "Load Garbage dataset (Resize 150×150), split 70/15/15 (train/val/test), build & train 2 different CNN architectures using Adam & CrossEntropyLoss, compare Accuracy/Precision/Recall/F1 + learning curves, and display misclassified test images.",
        blueprint: [
          "Resize((150, 150)), split 70/15/15 via random_split",
          "Model A (2 Conv blocks: 150->74->36) vs Model B (3 Conv blocks + Dropout)",
          "Train both, evaluate both with classification_report",
          "Collect samples where predicted != actual and plot with plt.imshow"
        ],
        starter: `import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader, random_split
from sklearn.metrics import classification_report

# Write full-length exam solution below:
`,
        solution: `import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader, random_split
from sklearn.metrics import classification_report

transform = transforms.Compose([transforms.Resize((150, 150)), transforms.ToTensor()])
ds = datasets.ImageFolder("Garbage classification", transform=transform)
n = len(ds)
n_tr, n_val = int(0.7 * n), int(0.15 * n)
train_ds, val_ds, test_ds = random_split(ds, [n_tr, n_val, n - n_tr - n_val])

train_loader = DataLoader(train_ds, batch_size=32, shuffle=True)
test_loader = DataLoader(test_ds, batch_size=32)

class CNN_A(nn.Module):
    def __init__(self, k):
        super().__init__()
        self.net = nn.Sequential(
            nn.Conv2d(3, 16, 3), nn.ReLU(), nn.MaxPool2d(2, 2), # 150->148->74
            nn.Conv2d(16, 32, 3), nn.ReLU(), nn.MaxPool2d(2, 2),# 74->72->36
            nn.Flatten(), nn.Linear(32 * 36 * 36, 64), nn.ReLU(), nn.Linear(64, k)
        )
    def forward(self, x): return self.net(x)

class CNN_B(nn.Module):
    def __init__(self, k):
        super().__init__()
        self.net = nn.Sequential(
            nn.Conv2d(3, 32, 3), nn.ReLU(), nn.MaxPool2d(2, 2),  # 74
            nn.Conv2d(32, 64, 3), nn.ReLU(), nn.MaxPool2d(2, 2), # 36
            nn.Conv2d(64, 128, 3), nn.ReLU(), nn.MaxPool2d(2, 2),# 36->34->17
            nn.Flatten(), nn.Linear(128 * 17 * 17, 128), nn.ReLU(), nn.Dropout(0.3), nn.Linear(128, k)
        )
    def forward(self, x): return self.net(x)

def train_and_eval(model, name):
    crit = nn.CrossEntropyLoss()
    opt = optim.Adam(model.parameters(), lr=0.001)
    for _ in range(5):
        model.train()
        for x, y in train_loader:
            opt.zero_grad(); crit(model(x), y).backward(); opt.step()
    model.eval()
    yt, yp = [], []
    with torch.no_grad():
        for x, y in test_loader:
            _, p = torch.max(model(x), 1)
            yt.extend(y.tolist()); yp.extend(p.tolist())
    print(f"=== {name} ===")
    print(classification_report(yt, yp))

train_and_eval(CNN_A(len(ds.classes)), "CNN_A")
train_and_eval(CNN_B(len(ds.classes)), "CNN_B")`,
        checks: [
          { label: "Resizes to 150x150", pattern: "150,\\s*150" },
          { label: "70/15/15 split", pattern: "0\\.7[\\s\\S]*0\\.15" },
          { label: "Compares two CNN architectures", pattern: "class\\s+\\w+[\\s\\S]*class\\s+\\w+" },
          { label: "Evaluates with classification_report", pattern: "classification_report" }
        ]
      }
    ]
  },
  {
    id: "lab-14",
    badge: "Lab 14 (DS) • AL-2002",
    title: "Unsupervised Learning: K-Means (Sklearn & From Scratch) & Agglomerative Clustering",
    subtitle: "Discover hidden customer/country groups without labels, compute Elbow inertia, write K-Means from scratch, and plot Dendrograms.",
    sourceFile: "AI-Lab 14 Manual (DS).docx",
    prerequisites: ["bridge-4", "bridge-5"],
    playground: "kmeans",
    concepts: [
      {
        heading: "1. K-Means Clustering & The Elbow Method",
        bullets: [
          "Unsupervised = NO `y` target column! We only pass `X`.",
          "K-Means partitions data into `k` groups, each represented by a **centroid** (mean of points in that cluster).",
          "**Inertia** = sum of squared Euclidean distances from each point to its assigned centroid (`kmeans.inertia_`). Lower inertia = tighter clusters.",
          "**Elbow Method**: Run KMeans for `k = 1..10`, plot `k` vs `inertia`, and pick the `k` where the curve bends like an elbow!"
        ],
        code: `from sklearn.cluster import KMeans

# 1. Fit KMeans
kmeans = KMeans(n_clusters=3, random_state=42)
kmeans.fit(X_scaled)
labels = kmeans.labels_
centers = kmeans.cluster_centers_

# 2. Elbow Method
inertia = []
for k in range(1, 11):
    km = KMeans(n_clusters=k, random_state=42)
    km.fit(X_scaled)
    inertia.append(km.inertia_)
plt.plot(range(1, 11), inertia, marker='o')
plt.xlabel("k"); plt.ylabel("Inertia"); plt.title("Elbow Method"); plt.show()`
      },
      {
        heading: "2. K-Means FROM SCRATCH (Final Exam High-Alert! — C++ Array Friendly)",
        bullets: [
          "Step 1: Pick `k` random points from `X` as initial `centroids`.",
          "Step 2 (Assignment): For each data point `x`, compute Euclidean distance `np.sqrt(np.sum((x - c)**2))` to every centroid `c`, pick the nearest cluster (`np.argmin`).",
          "Step 3 (Update): For each cluster `j = 0..k-1`, set `new_centroids[j] = X[labels == j].mean(axis=0)`.",
          "Step 4: Repeat up to `max_iters=100` or break early if `np.allclose(centroids, new_centroids)`!"
        ],
        code: `def kmeans_from_scratch(X, k=3, max_iters=100):
    np.random.seed(42)
    # 1. Pick k random rows as initial centroids
    idx = np.random.choice(len(X), size=k, replace=False)
    centroids = X[idx].copy()

    for _ in range(max_iters):
        # 2. Assign each point to nearest centroid
        labels = []
        for point in X:
            dists = [np.sqrt(np.sum((point - c) ** 2)) for c in centroids]
            labels.append(np.argmin(dists))
        labels = np.array(labels)

        # 3. Recompute centroids as mean of assigned points
        new_centroids = np.array([X[labels == j].mean(axis=0) for j in range(k)])

        # 4. Stop if converged
        if np.allclose(centroids, new_centroids):
            break
        centroids = new_centroids

    return labels, centroids`
      },
      {
        heading: "3. Agglomerative Hierarchical Clustering & Dendrograms",
        bullets: [
          "Bottom-up: every point starts as its own cluster; repeatedly merge the two closest clusters.",
          "**Linkage methods**: `'single'` (closest pair of points), `'complete'` (farthest pair), `'average'` (mean pairwise distance).",
          "Use `scipy.cluster.hierarchy.linkage(X, method='single')` + `dendrogram(Z)` to visualize the merge tree and choose `k`!"
        ],
        code: `from sklearn.cluster import AgglomerativeClustering
from scipy.cluster.hierarchy import dendrogram, linkage

agg = AgglomerativeClustering(n_clusters=3, linkage="single")
labels = agg.fit_predict(X_scaled)

Z = linkage(X_scaled[:500], method="single")
plt.figure(figsize=(10, 5))
dendrogram(Z)
plt.title("Dendrogram"); plt.xlabel("Samples"); plt.ylabel("Distance"); plt.show()`
      }
    ],
    quiz: [
      {
        q: "What does `kmeans.inertia_` measure in the Elbow Method?",
        options: [
          "Classification accuracy",
          "Sum of squared distances between each point and its nearest cluster centroid",
          "Number of features",
          "Number of iterations until convergence"
        ],
        answer: 1,
        explain: "Inertia is the K-Means objective/cost function: total within-cluster sum of squared distances to centroids."
      },
      {
        q: "In K-Means from scratch, why do we take `.mean(axis=0)` over `X[labels == j]`?",
        options: [
          "To get the average of each feature column across all points in cluster j (forming the new centroid)",
          "To sum across columns for a single point",
          "To normalize the dataset",
          "To sort the cluster IDs"
        ],
        answer: 0,
        explain: "axis=0 averages down the rows of cluster j, yielding a 1D centroid vector of the same feature length."
      },
      {
        q: "Which Agglomerative linkage method measures distance between two clusters using their TWO CLOSEST points?",
        options: ["Complete linkage", "Average linkage", "Single linkage", "Ward linkage"],
        answer: 2,
        explain: "Single linkage = minimum distance between any point in cluster A and any point in cluster B."
      }
    ],
    drill: {
      title: "Complete K-Means From Scratch + Elbow Loop",
      prompt: "Fill in the 4 core lines of K-Means from scratch and Elbow inertia collection.",
      template: `for point in X:
    dists = [np.sqrt(np.sum((point - c) ** 2)) for c in centroids]
    labels.append(np.___(dists))
labels = np.array(labels)
new_centroids = np.array([X[labels == j].___(axis=0) for j in range(k)])
if np.___(centroids, new_centroids):
    break

# Elbow Method:
inertia = []
for k in range(1, 11):
    km = KMeans(n_clusters=k, random_state=42).fit(X_scaled)
    inertia.append(km.___)`,
      blanks: [
        { id: 0, answer: "argmin", accept: ["argmin"], hint: "Returns index of the smallest distance" },
        { id: 1, answer: "mean", accept: ["mean"], hint: "New centroid = average of cluster points" },
        { id: 2, answer: "allclose", accept: ["allclose"], hint: "Checks if old and new centroids are practically equal" },
        { id: 3, answer: "inertia_", accept: ["inertia_"], hint: "Sklearn KMeans attribute storing total squared error" }
      ]
    },
    exercises: [
      {
        id: "lab14-q1",
        title: "Q1: Credit Card Customer Segmentation (KMeans + Elbow + GroupBy)",
        prompt: "Load `CC GENERAL.csv`, fill missing values, select `BALANCE`, `PURCHASES`, `CASH_ADVANCE`, `CREDIT_LIMIT`, `PAYMENTS`, apply `StandardScaler`, fit `KMeans(n_clusters=3)`, scatter plot `PURCHASES` vs `BALANCE`, run Elbow (k=1..10), and summarize cluster averages with `groupby('Cluster').mean()`.",
        blueprint: [
          "Load CSV, fillna(median), select the 5 financial columns",
          "StandardScaler().fit_transform(X)",
          "KMeans(n_clusters=3, random_state=42) -> assign df['Cluster']",
          "Scatter plot PURCHASES (x) vs BALANCE (y) colored by Cluster",
          "Elbow loop k=1..10 plotting km.inertia_",
          "Print df.groupby('Cluster')[cols].mean()"
        ],
        starter: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

df = pd.read_csv("CC GENERAL.csv")
cols = ["BALANCE", "PURCHASES", "CASH_ADVANCE", "CREDIT_LIMIT", "PAYMENTS"]
df = df[cols].fillna(df[cols].median())

scaler = StandardScaler()
X_scaled = scaler.fit_transform(df)

km = KMeans(n_clusters=3, random_state=42)
df["Cluster"] = km.fit_predict(X_scaled)
print("Cluster counts:\n", df["Cluster"].value_counts())

plt.scatter(df["PURCHASES"], df["BALANCE"], c=df["Cluster"], cmap="viridis", alpha=0.6)
plt.xlabel("PURCHASES"); plt.ylabel("BALANCE"); plt.title("Customer Clusters (K=3)"); plt.show()

inertia = []
for k in range(1, 11):
    m = KMeans(n_clusters=k, random_state=42).fit(X_scaled)
    inertia.append(m.inertia_)

plt.plot(range(1, 11), inertia, marker="o")
plt.xlabel("k"); plt.ylabel("Inertia"); plt.title("Elbow Method"); plt.show()

print("Cluster Averages:\n", df.groupby("Cluster").mean())`,
        checks: [
          { label: "Selects the 5 financial columns", pattern: "BALANCE[\\s\\S]*PURCHASES[\\s\\S]*PAYMENTS" },
          { label: "Applies StandardScaler", pattern: "StandardScaler" },
          { label: "Fits KMeans & Elbow loop 1..10", pattern: "KMeans[\\s\\S]*inertia_" },
          { label: "Prints groupby cluster averages", pattern: "groupby\\(" }
        ]
      },
      {
        id: "lab14-q2",
        title: "Q2: Country Development Clustering (K-Means FROM SCRATCH!)",
        prompt: "Load `Country-data.csv`, select `gdpp`, `child_mort`, `income`, `inflation`, `life_expec`, normalize with StandardScaler, implement K-Means (K=3, max_iters=100) FROM SCRATCH (random centroids, Euclidean distance, nearest cluster, centroid mean update, convergence check), print final centroids & cluster counts, and scatter plot GDP vs Life Expectancy.",
        blueprint: [
          "Load Country-data.csv, select the 5 columns, StandardScaler",
          "Initialize K=3 random centroids from X_scaled",
          "Loop up to 100 iterations: compute Euclidean distances, assign argmin, recompute means, break if np.allclose",
          "Print final centroids & counts per cluster",
          "Scatter plot gdpp vs life_expec colored by cluster labels"
        ],
        starter: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler

# Write full-length exam solution WITHOUT sklearn KMeans:
`,
        solution: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("Country-data.csv")
print(df.info())
print(df.isnull().sum())

cols = ["gdpp", "child_mort", "income", "inflation", "life_expec"]
X = StandardScaler().fit_transform(df[cols].values)

np.random.seed(42)
K = 3
centroids = X[np.random.choice(len(X), K, replace=False)].copy()

for it in range(100):
    labels = []
    for row in X:
        dists = [np.sqrt(np.sum((row - c) ** 2)) for c in centroids]
        labels.append(np.argmin(dists))
    labels = np.array(labels)

    new_centroids = np.array([
        X[labels == j].mean(axis=0) if np.any(labels == j) else centroids[j]
        for j in range(K)
    ])
    if np.allclose(centroids, new_centroids):
        print(f"Converged at iteration {it+1}")
        break
    centroids = new_centroids

print("Final Centroids (scaled):\n", centroids)
for j in range(K):
    print(f"Cluster {j} count:", np.sum(labels == j))

plt.scatter(df["gdpp"], df["life_expec"], c=labels, cmap="viridis")
plt.xlabel("GDP per capita"); plt.ylabel("Life Expectancy")
plt.title("Country Clusters (K-Means From Scratch)"); plt.show()`,
        checks: [
          { label: "Initializes random centroids with np.random.choice", pattern: "np\\.random\\.choice" },
          { label: "Computes Euclidean distance", pattern: "(np\\.sqrt|linalg\\.norm)" },
          { label: "Updates centroids with mean(axis=0)", pattern: "mean\\(\\s*axis\\s*=\\s*0" },
          { label: "Stops on convergence or 100 iters", pattern: "range\\(\\s*100" }
        ]
      },
      {
        id: "lab14-q3",
        title: "Q3: E-Commerce RFM + Agglomerative Clustering & Dendrogram",
        prompt: "Load e-commerce CSV, drop missing `CustomerID`, remove cancelled (`InvoiceNo` starting with `'C'`) and `Quantity <= 0` / `UnitPrice <= 0`, compute `TotalAmount = Quantity * UnitPrice`, groupby `CustomerID` to compute `Monetary`, `Frequency`, `Recency`, scale, apply `AgglomerativeClustering` (Single, Complete, Average), and plot a Scipy `dendrogram` on 500 sampled customers.",
        blueprint: [
          "dropna(subset=['CustomerID']), filter out InvoiceNo starting with 'C' & Quantity > 0, UnitPrice > 0",
          "TotalAmount = Quantity * UnitPrice; convert InvoiceDate with pd.to_datetime",
          "Group by CustomerID -> Monetary (sum), Frequency (nunique InvoiceNo), Recency (days since max date)",
          "StandardScaler on [Recency, Frequency, Monetary]",
          "Compare AgglomerativeClustering(n_clusters=3, linkage='single' / 'complete' / 'average')",
          "Plot dendrogram(linkage(X_scaled[:500], method='single'))"
        ],
        starter: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import AgglomerativeClustering
from scipy.cluster.hierarchy import dendrogram, linkage

# Write full-length exam solution below:
`,
        solution: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import AgglomerativeClustering
from scipy.cluster.hierarchy import dendrogram, linkage

df = pd.read_csv("data.csv", encoding="ISO-8859-1")
df = df.dropna(subset=["CustomerID"])
df = df[~df["InvoiceNo"].astype(str).str.startswith("C")]
df = df[(df["Quantity"] > 0) & (df["UnitPrice"] > 0)]
df["TotalAmount"] = df["Quantity"] * df["UnitPrice"]
df["InvoiceDate"] = pd.to_datetime(df["InvoiceDate"])

snapshot = df["InvoiceDate"].max() + pd.Timedelta(days=1)
rfm = df.groupby("CustomerID").agg(
    Recency=("InvoiceDate", lambda x: (snapshot - x.max()).days),
    Frequency=("InvoiceNo", "nunique"),
    Monetary=("TotalAmount", "sum")
).reset_index()

X_scaled = StandardScaler().fit_transform(rfm[["Recency", "Frequency", "Monetary"]])

for link in ["single", "complete", "average"]:
    agg = AgglomerativeClustering(n_clusters=3, linkage=link)
    rfm[f"Cluster_{link}"] = agg.fit_predict(X_scaled)
    print(f"--- {link.upper()} linkage averages ---")
    print(rfm.groupby(f"Cluster_{link}")[["Recency", "Frequency", "Monetary"]].mean())

plt.scatter(rfm["Frequency"], rfm["Monetary"], c=rfm["Cluster_single"], cmap="viridis")
plt.xlabel("Frequency"); plt.ylabel("Monetary"); plt.title("RFM Single Linkage"); plt.show()

sample = X_scaled[:500]
Z = linkage(sample, method="single")
plt.figure(figsize=(10, 5))
dendrogram(Z)
plt.title("Dendrogram (500 Customers)"); plt.show()`,
        checks: [
          { label: "Drops missing CustomerID & cancelled invoices", pattern: "dropna\\(.*CustomerID" },
          { label: "Computes Recency, Frequency, Monetary", pattern: "(Recency|Monetary|Frequency)" },
          { label: "Tests single, complete, average linkage", pattern: "AgglomerativeClustering" },
          { label: "Plots scipy dendrogram on 500 samples", pattern: "dendrogram\\(" }
        ]
      }
    ]
  }
];
