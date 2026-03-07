import os
import re

readme_dir = r"c:\Users\arzua\OneDrive\Desktop\web_sitesi_Arzu\astra-portfolio\public\readmes"

title_translations = {
    "traffic-insurance": "Traffic Insurance Quotation & Policy Platform",
    "hr-analytics": "HR Analytics – Employee Attrition Prediction",
    "mer": "Multimodal Emotion Recognition (MER)",
    "article-anonymization": "Article Anonymization System",
    "co-authorship": "Co-Authorship Network Analyzer",
    "game-churn": "Game Churn & Player Behavior Analysis",
    "heart-disease": "Heart Disease Classification",
    "fake-image": "Fake Image Detection",
    "ser": "Speech Emotion Recognition (SER)"
}

for filename in os.listdir(readme_dir):
    if not filename.endswith(".md") or "_" not in filename:
        continue
        
    filepath = os.path.join(readme_dir, filename)
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            lines = f.readlines()
    except Exception as e:
        print(f"Error reading {filename}: {e}")
        continue
    
    modified = False
    
    # fix paths
    for i in range(len(lines)):
        new_line = lines[i]
        # fix doubled paths like /assets/projects/co-authorship//assets/projects/co-authorship/network_full.png
        new_line = re.sub(r"/assets/projects/[^/]+//?assets/projects/", "/assets/projects/", new_line)
        # fix doubled projects like /assets/projects/co-authorship/assets/projects/co-authorship/network_full.png
        new_line = re.sub(r"/assets/projects/[^/]+/assets/projects/", "/assets/projects/", new_line)
        # fix double slashes
        new_line = new_line.replace("//assets/projects/", "/assets/projects/")
        
        if new_line != lines[i]:
            lines[i] = new_line
            modified = True

    # translate title for _en files
    if filename.endswith("_en.md"):
        project_id = filename.replace("_en.md", "")
        if project_id in title_translations:
            # check first line
            if lines and lines[0].startswith("# "):
                first_line = lines[0].strip()
                # If first line contains Turkish words or doesn't match translated title
                tr_words = ["Trafik", "Sigortası", "Analitiği", "Duygu", "Makale", "Anonimleştirme", "Yazarlar", "İşbirliği", "Oyun", "Kalp", "Sahte", "Ses"]
                if any(word in first_line for word in tr_words):
                    lines[0] = f"# {title_translations[project_id]}\n"
                    modified = True

    if modified:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.writelines(lines)
        print(f"Updated {filename}")
