import os
import re

readme_dir = r"c:\Users\arzua\OneDrive\Desktop\web_sitesi_Arzu\astra-portfolio\public\readmes"

# Mapping of search patterns to absolute paths
replacements = {
    "traffic-insurance": {
        r"\./assets/Analitik\.png": "/assets/projects/traffic-insurance/analitik_Dashboard.png",
        r"Analitik\.png": "/assets/projects/traffic-insurance/analitik_Dashboard.png",
        r"\./assets/Poliçe\.png": "/assets/projects/traffic-insurance/police_yonetimi.png",
        r"Poliçe\.png": "/assets/projects/traffic-insurance/police_yonetimi.png",
        r"\./assets/sigorta_karşılaştırma\.png": "/assets/projects/traffic-insurance/sigorta_karsilastirma.png",
        r"sigorta_karşılaştırma\.png": "/assets/projects/traffic-insurance/sigorta_karsilastirma.png",
        r"\./assets/Yeni_sigorta_teklifi\.png": "/assets/projects/traffic-insurance/yeni_teklif_formu.png",
        r"Yeni_sigorta_teklifi\.png": "/assets/projects/traffic-insurance/yeni_teklif_formu.png",
    },
    "co-authorship": {
        r"assets/network_full\.png": "/assets/projects/co-authorship/network_full.png",
        r"network_full\.png": "/assets/projects/co-authorship/network_full.png",
        r"assets/components\.png": "/assets/projects/co-authorship/components.png",
        r"components\.png": "/assets/projects/co-authorship/components.png",
        r"assets/graph_ui_with_controls\.png": "/assets/projects/co-authorship/graph_ui_with_controls.png",
        r"graph_ui_with_controls\.png": "/assets/projects/co-authorship/graph_ui_with_controls.png",
    },
    "game-churn": {
        r"churn_rate_by_level\.png": "/assets/projects/game-churn/churn_rate_by_level.png",
        r"level23_ios_android_completion\.png": "/assets/projects/game-churn/level23_ios_android_completion.png",
        r"session_disturbiton\.png": "/assets/projects/game-churn/session_disturbiton.png",
    },
    "article-anonymization": {
        r"assets/anonymization_ui\.png": "/assets/projects/article-anonymization/anonymization_ui.png",
        r"anonymization_ui\.png": "/assets/projects/article-anonymization/anonymization_ui.png",
    },
    "hr-analytics": {
        r"statistics\.png": "/assets/projects/hr-analytics/statistics.png",
        r"dagilim\.png": "/assets/projects/hr-analytics/dagilim.png",
        r"sinifdengesizligi\.png": "/assets/projects/hr-analytics/sinifdengesizligi.png",
        r"dataset1\.png": "/assets/projects/hr-analytics/dataset1.png",
    },
    "fake-image": {
        r"fake_real_image\.png": "/assets/projects/fake-image/fake_real_image.png",
        r"sahte_gorsel_dagilimi\.png": "/assets/projects/fake-image/sahte_gorsel_dagilimi.png",
    },
    "mer": {
        r"best_wav2vec2_confusion_matrix_speaker_independent_SER\.png": "/assets/projects/mer/best_wav2vec2_confusion_matrix_speaker_independent_SER.png",
        r"fusion_confusion_matrix\.png": "/assets/projects/mer/fusion_confusion_matrix.png",
        r"random_split_test_comprasion_SER\.png": "/assets/projects/mer/random_split_test_comprasion_SER.png",
    }
}

for filename in os.listdir(readme_dir):
    if not filename.endswith(".md"):
        continue
        
    filepath = os.path.join(readme_dir, filename)
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    modified = False
    # Determine which project this readme belongs to
    project_id = None
    for pid in replacements.keys():
        if pid in filename:
            project_id = pid
            break
            
    if project_id:
        for pattern, replacement in replacements[project_id].items():
            if re.search(pattern, content):
                content = re.sub(pattern, replacement, content)
                modified = True
    
    if modified:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filename}")
