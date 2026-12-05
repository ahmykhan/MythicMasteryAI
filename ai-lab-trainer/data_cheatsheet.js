window.CHEATSHEET_DATA = {
  setupSteps: [
    {
      title: "Core data-science stack (always needed)",
      cmd: "python -m pip install numpy pandas matplotlib scikit-learn scipy"
    },
    {
      title: "TensorFlow / Keras (Labs 10 & 11A) — Python 3.10–3.12 recommended",
      cmd: "python -m pip install tensorflow",
      note: "If this fails on Python 3.13, install Python 3.12 and run: py -3.12 -m pip install tensorflow. The runner pill in the sidebar shows whether TensorFlow is detected."
    },
    {
      title: "PyTorch + torchvision (Lab 13 CNNs)",
      cmd: "python -m pip install torch torchvision"
    },
    {
      title: "Explainable AI (Lab 11B)",
      cmd: "python -m pip install lime shap"
    }
  ],
  pipelineSkeleton: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

# 1. Load & inspect
df = pd.read_csv("file.csv")
print(df.head(), df.isnull().sum())

# 2. Clean & encode
df = df.drop(columns=["id"], errors="ignore")
df = df.fillna(df.median(numeric_only=True))
df = pd.get_dummies(df, drop_first=True)

# 3. Split X, y -> 80/20
X = df.drop(columns=["target"])
y = df["target"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# 4. Scale WITHOUT data leakage
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# 5. Train Model (Swap for TF ANN / RF / Voting / Stacking / PyTorch CNN / KMeans)
# 6. Evaluate & Plot`,

  lossMatrix: [
    ["Binary Classification (0 or 1)", "Dense(1, 'sigmoid')", "'binary_crossentropy'", "y_pred = (model.predict(X_test) > 0.5).astype(int)"],
    ["Multi-Class (Integer labels 0,1,2)", "Dense(K, 'softmax')", "'sparse_categorical_crossentropy'", "y_pred = np.argmax(model.predict(X_test), axis=1)"],
    ["Multi-Class (One-hot labels)", "Dense(K, 'softmax')", "'categorical_crossentropy'", "y_pred = np.argmax(model.predict(X_test), axis=1)"],
    ["Regression (Continuous number)", "Dense(1, 'linear')", "'mean_squared_error'", "y_pred = model.predict(X_test)"],
    ["PyTorch Multi-Class CNN", "nn.Linear(in, K) (NO softmax!)", "nn.CrossEntropyLoss()", "_, pred = torch.max(outputs, 1)"]
  ],

  commonMistakes: [
    {
      title: "Data Leakage with StandardScaler",
      bad: "X_train = scaler.fit_transform(X_train)\nX_test  = scaler.fit_transform(X_test)  # WRONG!",
      good: "X_train = scaler.fit_transform(X_train)\nX_test  = scaler.transform(X_test)      # RIGHT!"
    },
    {
      title: "Forgetting probability=True on SVM inside Soft Voting / Blending / Stacking",
      bad: "VotingClassifier([('svm', SVC())], voting='soft')  # CRASHES!",
      good: "VotingClassifier([('svm', SVC(probability=True))], voting='soft')"
    },
    {
      title: "Reusing the same Keras model across K-Fold iterations",
      bad: "model = Sequential([...])\nfor tr, te in kf.split(X): model.fit(...) # Weights leak!",
      good: "for tr, te in kf.split(X):\n    model = Sequential([...])  # Fresh model per fold!"
    },
    {
      title: "Forgetting optimizer.zero_grad() or wrong Flatten size in PyTorch CNN",
      bad: "loss.backward(); optimizer.step() # Forgot zero_grad()!",
      good: "optimizer.zero_grad(); loss = criterion(model(x), y); loss.backward(); optimizer.step()"
    },
    {
      title: "Using Accuracy alone on Imbalanced Medical/Fraud Datasets",
      bad: "print(accuracy_score(y_test, y_pred))  # 95% accuracy can mean 0% recall!",
      good: "print(confusion_matrix(y_test, y_pred))\nprint(classification_report(y_test, y_pred))"
    }
  ]
};

window.LAB_PARSER_PATTERNS = [
  {
    id: "tensorflow-ann",
    name: "TensorFlow / Keras ANN (Perceptron / MLP)",
    keywords: ["tensorflow", "keras", "perceptron", "sequential", "dense layer", "binary_crossentropy", "mlp", "multilayer perceptron", "ann "],
    bridge: ["bridge-4", "bridge-5", "bridge-6"],
    relatedLab: "lab-10",
    imports: "import pandas as pd\nimport tensorflow as tf\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.metrics import classification_report, confusion_matrix",
    snippet: "model = tf.keras.Sequential([\n    tf.keras.Input(shape=(X_train.shape[1],)),\n    tf.keras.layers.Dense(32, activation='relu'),\n    tf.keras.layers.Dense(16, activation='relu'),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])\nmodel.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])\nhistory = model.fit(X_train, y_train, epochs=50, batch_size=16, validation_split=0.2)"
  },
  {
    id: "regularization-cv",
    name: "Learning Curves / K-Fold CV / Early Stopping / Dropout",
    keywords: ["overfit", "underfit", "learning curve", "k-fold", "kfold", "cross validation", "early stopping", "earlystopping", "dropout", "patience", "val_loss"],
    bridge: ["bridge-4", "bridge-6"],
    relatedLab: "lab-11a",
    imports: "from sklearn.model_selection import KFold\nimport matplotlib.pyplot as plt",
    snippet: "early_stop = tf.keras.callbacks.EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True)\n# Add tf.keras.layers.Dropout(0.3) between Dense layers to stop overfitting"
  },
  {
    id: "xai",
    name: "Explainable AI (LIME & SHAP)",
    keywords: ["lime", "shap", "explainable", "xai", "shapley", "treeexplainer", "waterfall", "summary_plot", "surrogate", "black-box"],
    bridge: ["bridge-2", "bridge-5", "bridge-6"],
    relatedLab: "lab-11b",
    imports: "import lime.lime_tabular\nimport shap\nfrom sklearn.ensemble import RandomForestClassifier",
    snippet: "explainer_lime = lime.lime_tabular.LimeTabularExplainer(X_train, feature_names=feature_names, mode='classification')\nexp = explainer_lime.explain_instance(X_test[0], model.predict_proba, num_features=5)\nexplainer_shap = shap.TreeExplainer(model)\nsv = explainer_shap(X_test)\nshap.summary_plot(sv, X_test)"
  },
  {
    id: "ensemble",
    name: "Ensemble Learning (Voting, Blending, Stacking)",
    keywords: ["voting", "blending", "stacking", "ensemble", "votingclassifier", "stackingclassifier", "meta-model", "holdout", "out-of-fold", "hard voting", "soft voting"],
    bridge: ["bridge-2", "bridge-4", "bridge-6"],
    relatedLab: "lab-12",
    imports: "import numpy as np\nfrom sklearn.ensemble import VotingClassifier, StackingClassifier, RandomForestClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.svm import SVC",
    snippet: "estimators = [('lr', LogisticRegression(max_iter=1000)), ('dt', DecisionTreeClassifier()), ('svm', SVC(probability=True))]\n# Voting: VotingClassifier(estimators=estimators, voting='soft')\n# Stacking: StackingClassifier(estimators=estimators, final_estimator=LogisticRegression(), cv=5)"
  },
  {
    id: "cnn-pytorch",
    name: "Convolutional Neural Network (PyTorch CNN)",
    keywords: ["cnn", "convolutional", "pytorch", "torch", "conv2d", "maxpool", "dataloader", "crossentropyloss", "image", "resize", "mnist", "flatten"],
    bridge: ["bridge-2", "bridge-3", "bridge-4"],
    relatedLab: "lab-13",
    imports: "import torch\nimport torch.nn as nn\nimport torch.optim as optim\nfrom torchvision import datasets, transforms\nfrom torch.utils.data import DataLoader",
    snippet: "class CNN(nn.Module):\n    def __init__(self, num_classes):\n        super().__init__()\n        self.conv = nn.Sequential(nn.Conv2d(3, 32, 3), nn.ReLU(), nn.MaxPool2d(2, 2))\n        self.fc = nn.Sequential(nn.Flatten(), nn.Linear(32 * 63 * 63, 128), nn.ReLU(), nn.Linear(128, num_classes))\n    def forward(self, x):\n        return self.fc(self.conv(x))"
  },
  {
    id: "clustering",
    name: "Unsupervised Clustering (K-Means & Agglomerative)",
    keywords: ["unsupervised", "k-means", "kmeans", "clustering", "centroid", "elbow", "inertia", "agglomerative", "dendrogram", "linkage", "hierarchical", "euclidean", "from scratch", "rfm"],
    bridge: ["bridge-4", "bridge-5"],
    relatedLab: "lab-14",
    imports: "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans, AgglomerativeClustering\nfrom scipy.cluster.hierarchy import dendrogram, linkage",
    snippet: "km = KMeans(n_clusters=3, random_state=42)\nlabels = km.fit_predict(X_scaled)\n# Elbow: loop k in range(1, 11) and store km.inertia_\n# Agglomerative: AgglomerativeClustering(n_clusters=3, linkage='single')"
  },
  {
    id: "search-ai",
    name: "Search / Classical AI (BFS, DFS, A*, Minimax, CSP)",
    keywords: ["bfs", "dfs", "a*", "astar", "heuristic", "minimax", "alpha-beta", "pruning", "graph", "adjacency", "csp", "backtracking", "genetic", "agent"],
    bridge: ["bridge-1", "bridge-2"],
    relatedLab: null,
    imports: "from collections import deque\nimport heapq",
    snippet: "# Tip: In Python, a queue is deque([start]), a priority queue uses heapq.heappush(pq, (cost, node)), and visited is a set() or dict!"
  }
];
