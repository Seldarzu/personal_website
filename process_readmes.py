import os
import re

source_dir = r"c:\Users\arzua\OneDrive\Desktop\web_sitesi_Arzu\Readme_dosyalari"
dest_dir = r"c:\Users\arzua\OneDrive\Desktop\web_sitesi_Arzu\astra-portfolio\public\readmes"

mapping = {
    "README (1).md": "traffic-insurance",
    "README (2).md": "hr-analytics",
    "README (3).md": "fake-image",
    "README (4).md": "ser",
    "README (5).md": "mer",
    "README (6).md": "article-anonymization",
    "README (7).md": "co-authorship",
    "README (8).md": "game-churn",
    "README (9).md": "heart-disease"
}

bilingual = ["traffic-insurance", "co-authorship", "game-churn"]

def fix_paths(content, project_id):
    # Fix relative paths like ./assets/ or assets/ to absolute /assets/projects/project_id/
    # Handle cases like ![alt](./assets/img.png) or ![alt](assets/img.png)
    content = re.sub(r'\((\./)?assets/', f'(/assets/projects/{project_id}/', content)
    return content

for src_file, project_id in mapping.items():
    src_path = os.path.join(source_dir, src_file)
    with open(src_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    content = fix_paths(content, project_id)
    
    if project_id in bilingual:
        # These need splitting logic
        if project_id == "traffic-insurance":
            # Split by ## 🇹🇷 Türkçe and ## 🇬🇧 English
            parts = re.split(r'##\s*(?:🇹🇷\s*Türkçe|🇬🇧\s*English)', content)
            # parts[0] is header
            # parts[1] is TR (based on file content seen earlier)
            # parts[2] is EN
            if len(parts) >= 3:
                tr_content = parts[1].strip()
                en_content = parts[2].strip()
                with open(os.path.join(dest_dir, f"{project_id}.tr.md"), 'w', encoding='utf-8') as f:
                    f.write(f"# {project_id.replace('-', ' ').title()}\n\n{tr_content}")
                with open(os.path.join(dest_dir, f"{project_id}.en.md"), 'w', encoding='utf-8') as f:
                    f.write(f"# {project_id.replace('-', ' ').title()}\n\n{en_content}")
        elif project_id == "co-authorship":
            # Split by ## Proje Ozeti (Turkce) and ## Project Summary (English)
            parts = re.split(r'##\s*(?:Proje Ozeti \(Turkce\)|Project Summary \(English\))', content)
            if len(parts) >= 3:
                tr_content = parts[1].strip()
                en_content = parts[2].strip()
                with open(os.path.join(dest_dir, f"{project_id}.tr.md"), 'w', encoding='utf-8') as f:
                    f.write(f"# {project_id.replace('-', ' ').title()}\n\n{tr_content}")
                with open(os.path.join(dest_dir, f"{project_id}.en.md"), 'w', encoding='utf-8') as f:
                    f.write(f"# {project_id.replace('-', ' ').title()}\n\n{en_content}")
        elif project_id == "game-churn":
            # Split by ## English and ## Türkçe (names checked in README (8))
            # Wait, let me check README (8) again for exact markers.
            parts = re.split(r'##\s*(?:English|Türkçe)', content)
            if len(parts) >= 3:
                en_content = parts[1].strip()
                tr_content = parts[2].strip()
                with open(os.path.join(dest_dir, f"{project_id}.en.md"), 'w', encoding='utf-8') as f:
                    f.write(f"# {project_id.replace('-', ' ').title()}\n\n{en_content}")
                with open(os.path.join(dest_dir, f"{project_id}.tr.md"), 'w', encoding='utf-8') as f:
                    f.write(f"# {project_id.replace('-', ' ').title()}\n\n{tr_content}")
    else:
        # English only, save as .en.md
        with open(os.path.join(dest_dir, f"{project_id}.en.md"), 'w', encoding='utf-8') as f:
            f.write(content)

print("Done processing sources.")
