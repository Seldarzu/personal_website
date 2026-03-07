# 🎮 Game Churn & Player Behavior Analysis

A data analysis case study focused on player progression and churn behavior in a mobile puzzle game.

---

## About the Project

This project analyzes player progression data to identify difficult levels and churn patterns in a mobile game.

The main goal is to help improve player retention by detecting problem areas in gameplay.

⚠️ **Note:**  
This is a private case study. The original dataset is confidential and not shared publicly.

---

## ✨ Features

- ✔️ Level-based churn analysis  
- ✔️ Session distribution analysis  
- ✔️ iOS vs Android comparison  
- ✔️ Statistical hypothesis testing  
- ✔️ Data visualization  
- ✔️ Product recommendations  

---

## 🛠️ Technologies

- Python 3  
- Pandas  
- NumPy  
- Matplotlib  
- SciPy  
- Jupyter Notebook  

---

## 📂 Project Structure

```text
game-churn-analysis/
│
├── assets/
│   ├── churn_rate_by_level.png
│   ├── level23_ios_android_completion.png
│   └── session_disturbiton.png
│
├── game_churn_analysis.ipynb
├── case_study.ipynb
└── README.md
```

---

## 📊 Visualizations

#### Churn Rate by Level
![Churn](/assets/projects/game-churn/churn_rate_by_level.png)

#### Level 23: iOS vs Android
![Platform](/assets/projects/game-churn/level23_ios_android_completion.png)

#### Session Distribution
![Session](/assets/projects/game-churn/session_disturbiton.png)

---

## 📈 Key Findings

- Highest churn at levels: 50, 47, 40, 30, 20  
- Average session: ~5 levels  
- iOS users perform better on Level 23  
- Late-game fatigue is observed  

---

## 📑 Statistical Analysis (Task 4)

A two-sample t-test was applied to Level 23.

- p-value < 0.05  
- Significant difference detected  

Device type affects performance.

---

## ✅ Recommendations (Task 5)

#### Priority Levels: 50 & 47

**Level 50**
- Highest churn
- High difficulty

Suggestions:
- Increase move limits  
- Simplify mechanics  
- Add hints  

**Level 47**
- Complex objectives

Suggestions:
- Add tutorials  
- Improve balancing  

---

## 🚀 Running the Project

```bash
git clone https://github.com/your-username/game-churn-analysis.git
jupyter notebook
```

⚠️ Dataset is not included.

---

## 📄 License
For educational and portfolio purposes.

---

## 👩‍💻 Author
**Arzu Selda Avcı**
