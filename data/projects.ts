// ────────────────────────────────────────────────────────────────────────────
// Central project data — used by both ImageTrail (image URLs) and
// FolderExplorer (folder items / thumbnails).
// Keep in sync with translations.ts project entries.
// ────────────────────────────────────────────────────────────────────────────

export interface ProjectFile {
    name: string;
    url: string;
}

export interface Project {
    id: string;
    titleEn: string;
    titleTr: string;
    images: string[];   // Full /assets/… paths — fed into ImageTrail
    files: ProjectFile[]; // Named entries shown in FolderExplorer
    readmePathEn: string; // English README path
    readmePathTr: string; // Turkish README path (fallback to En if not available)
}

export const PROJECTS: Project[] = [
    {
        id: "cryptoflow",
        titleEn: "CryptoFlow Visual Pipeline",
        titleTr: "KriptoFlow Görsel Pipeline",
        images: [
            "/assets/projects/cryptoflow/encryption_template.png",
            "/assets/projects/cryptoflow/decryption_template.png",
            "/assets/projects/cryptoflow/KAT_tests.png",
        ],
        files: [
            { name: "encryption_template.png", url: "/assets/projects/cryptoflow/encryption_template.png" },
            { name: "decryption_template.png", url: "/assets/projects/cryptoflow/decryption_template.png" },
            { name: "KAT_tests.png", url: "/assets/projects/cryptoflow/KAT_tests.png" },
        ],
        readmePathEn: "/readmes/cryptoflow.en.md",
        readmePathTr: "/readmes/cryptoflow.tr.md",
    },
    {
        id: "arzu-travel-ai",
        titleEn: "Seldarzu Travel AI",
        titleTr: "Seldarzu Travel AI",
        images: [
            "/assets/projects/arzu-travel-ai/deep_search_feature.png",
            "/assets/projects/arzu-travel-ai/deep_search_result.png",
            "/assets/projects/arzu-travel-ai/first_research_page.png",
            "/assets/projects/arzu-travel-ai/place_ranking_details_feature.png",
        ],
        files: [
            { name: "deep_search_feature.png", url: "/assets/projects/arzu-travel-ai/deep_search_feature.png" },
            { name: "deep_search_result.png", url: "/assets/projects/arzu-travel-ai/deep_search_result.png" },
            { name: "first_research_page.png", url: "/assets/projects/arzu-travel-ai/first_research_page.png" },
            { name: "place_ranking_details_feature.png", url: "/assets/projects/arzu-travel-ai/place_ranking_details_feature.png" },
        ],
        readmePathEn: "/readmes/arzu-travel-ai.en.md",
        readmePathTr: "/readmes/arzu-travel-ai.tr.md",
    },
    {
        id: "pinti",
        titleEn: "Pinti Personal Finance",
        titleTr: "Pinti Kişisel Finans",
        images: [
            "/assets/projects/pinti/landing_page_1.png",
            "/assets/projects/pinti/dashboard.png",
            "/assets/projects/pinti/analytics_feature.png",
            "/assets/projects/pinti/budget_management_feature.png",
            "/assets/projects/pinti/goals_feature.png",
            "/assets/projects/pinti/transactions_feature.png",
        ],
        files: [
            { name: "landing_page.png", url: "/assets/projects/pinti/landing_page_1.png" },
            { name: "dashboard.png", url: "/assets/projects/pinti/dashboard.png" },
            { name: "analytics.png", url: "/assets/projects/pinti/analytics_feature.png" },
            { name: "budget.png", url: "/assets/projects/pinti/budget_management_feature.png" },
            { name: "goals.png", url: "/assets/projects/pinti/goals_feature.png" },
            { name: "transactions.png", url: "/assets/projects/pinti/transactions_feature.png" },
        ],
        readmePathEn: "/readmes/pinti.en.md",
        readmePathTr: "/readmes/pinti.tr.md",
    },
    {
        id: "traffic-insurance",
        titleEn: "Traffic Insurance Platform",
        titleTr: "Trafik Sigortası Platformu",
        images: [
            "/assets/projects/traffic-insurance/sigorta_karsilastirma.png",
            "/assets/projects/traffic-insurance/analitik_Dashboard.png",
            "/assets/projects/traffic-insurance/police_yonetimi.png",
            "/assets/projects/traffic-insurance/yeni_teklif_formu.png",
        ],
        files: [
            { name: "sigorta_karsilastirma.png", url: "/assets/projects/traffic-insurance/sigorta_karsilastirma.png" },
            { name: "analitik_Dashboard.png", url: "/assets/projects/traffic-insurance/analitik_Dashboard.png" },
            { name: "police_yonetimi.png", url: "/assets/projects/traffic-insurance/police_yonetimi.png" },
            { name: "yeni_teklif_formu.png", url: "/assets/projects/traffic-insurance/yeni_teklif_formu.png" },
        ],
        readmePathEn: "/readmes/traffic-insurance.en.md",
        readmePathTr: "/readmes/traffic-insurance.tr.md",
    },
    {
        id: "hr-analytics",
        titleEn: "HR Analytics",
        titleTr: "İK Analitiği",
        images: [
            "/assets/projects/hr-analytics/statistics.png",
            "/assets/projects/hr-analytics/dagilim.png",
            "/assets/projects/hr-analytics/sinifdengesizligi.png",
            "/assets/projects/hr-analytics/dataset1.png",
            "/assets/projects/hr-analytics/dataset2.png",
        ],
        files: [
            { name: "statistics.png", url: "/assets/projects/hr-analytics/statistics.png" },
            { name: "dagilim.png", url: "/assets/projects/hr-analytics/dagilim.png" },
            { name: "sinifdengesizligi.png", url: "/assets/projects/hr-analytics/sinifdengesizligi.png" },
            { name: "dataset1.png", url: "/assets/projects/hr-analytics/dataset1.png" },
            { name: "dataset2.png", url: "/assets/projects/hr-analytics/dataset2.png" },
        ],
        readmePathEn: "/readmes/hr-analytics.en.md",
        readmePathTr: "/readmes/hr-analytics.tr.md",
    },
    {
        id: "mer",
        titleEn: "Multimodal Emotion Recognition",
        titleTr: "Çok Modlu Duygu Tanıma",
        images: [
            "/assets/projects/mer/best_wav2vec2_confusion_matrix_speaker_independent_SER.png",
            "/assets/projects/mer/fusion_confusion_matrix.png",
            "/assets/projects/mer/confusion_matrix_SER_random split.png",
            "/assets/projects/mer/random_split_test_comprasion_SER.png",
        ],
        files: [
            { name: "wav2vec2_confusion_matrix.png", url: "/assets/projects/mer/best_wav2vec2_confusion_matrix_speaker_independent_SER.png" },
            { name: "fusion_confusion_matrix.png", url: "/assets/projects/mer/fusion_confusion_matrix.png" },
            { name: "SER_random_split.png", url: "/assets/projects/mer/confusion_matrix_SER_random split.png" },
            { name: "test_comparison_SER.png", url: "/assets/projects/mer/random_split_test_comprasion_SER.png" },
        ],
        readmePathEn: "/readmes/mer.en.md",
        readmePathTr: "/readmes/mer.tr.md",
    },
    {
        id: "article-anonymization",
        titleEn: "Article Anonymization",
        titleTr: "Makale Anonimleştirme",
        images: [
            "/assets/projects/article-anonymization/anonymization_ui.png",
        ],
        files: [
            { name: "anonymization_ui.png", url: "/assets/projects/article-anonymization/anonymization_ui.png" },
        ],
        readmePathEn: "/readmes/article-anonymization.en.md",
        readmePathTr: "/readmes/article-anonymization.tr.md",
    },
    {
        id: "co-authorship",
        titleEn: "Co-Authorship Network",
        titleTr: "Yazarlar Arası Ağ",
        images: [
            "/assets/projects/co-authorship/graph_ui_with_controls.png",
            "/assets/projects/co-authorship/components.png",
            "/assets/projects/co-authorship/network_full.png",
        ],
        files: [
            { name: "graph_ui_with_controls.png", url: "/assets/projects/co-authorship/graph_ui_with_controls.png" },
            { name: "components.png", url: "/assets/projects/co-authorship/components.png" },
            { name: "network_full.png", url: "/assets/projects/co-authorship/network_full.png" },
        ],
        readmePathEn: "/readmes/co-authorship.en.md",
        readmePathTr: "/readmes/co-authorship.tr.md",
    },
    {
        id: "game-churn",
        titleEn: "Game Churn Analysis",
        titleTr: "Oyun Terk Analizi",
        images: [
            "/assets/projects/game-churn/churn_rate_by_level.png",
            "/assets/projects/game-churn/level23_ios_android_completion.png",
            "/assets/projects/game-churn/session_disturbiton.png",
        ],
        files: [
            { name: "churn_rate_by_level.png", url: "/assets/projects/game-churn/churn_rate_by_level.png" },
            { name: "level23_completion.png", url: "/assets/projects/game-churn/level23_ios_android_completion.png" },
            { name: "session_distribtion.png", url: "/assets/projects/game-churn/session_disturbiton.png" },
        ],
        readmePathEn: "/readmes/game-churn.en.md",
        readmePathTr: "/readmes/game-churn.tr.md",
    },
    {
        id: "heart-disease",
        titleEn: "Heart Disease Classification",
        titleTr: "Kalp Hastalığı Sınıflandırma",
        images: [
            "/assets/projects/heart-disease/sinif_dagilimi.png",
            "/assets/projects/heart-disease/confusion_matrix.png",
        ],
        files: [
            { name: "sinif_dagilimi.png", url: "/assets/projects/heart-disease/sinif_dagilimi.png" },
            { name: "confusion_matrix.png", url: "/assets/projects/heart-disease/confusion_matrix.png" },
        ],
        readmePathEn: "/readmes/heart-disease.en.md",
        readmePathTr: "/readmes/heart-disease.tr.md",
    },
    {
        id: "fake-image",
        titleEn: "Fake Image Detection",
        titleTr: "Sahte Görüntü Tespiti",
        images: [
            "/assets/projects/fake-image/fake_real_image.png",
            "/assets/projects/fake-image/sahte_gorsel_dagilimi.png",
        ],
        files: [
            { name: "fake_real_image.png", url: "/assets/projects/fake-image/fake_real_image.png" },
            { name: "sahte_gorsel_dagilimi.png", url: "/assets/projects/fake-image/sahte_gorsel_dagilimi.png" },
        ],
        readmePathEn: "/readmes/fake-image.en.md",
        readmePathTr: "/readmes/fake-image.tr.md",
    },
    {
        id: "ser",
        titleEn: "Speech Emotion Recognition",
        titleTr: "Ses Tabanlı Duygu Tanıma",
        images: [
            "/assets/projects/ser/final_SER_confusion.png",
            "/assets/projects/ser/accuracy_comparison.png",
            "/assets/projects/ser/experiment_score_f1.png",
            "/assets/projects/ser/exp5_confusion_matrix.png",
        ],
        files: [
            { name: "final_SER_confusion.png", url: "/assets/projects/ser/final_SER_confusion.png" },
            { name: "accuracy_comparison.png", url: "/assets/projects/ser/accuracy_comparison.png" },
            { name: "experiment_score_f1.png", url: "/assets/projects/ser/experiment_score_f1.png" },
            { name: "exp5_confusion_matrix.png", url: "/assets/projects/ser/exp5_confusion_matrix.png" },
        ],
        readmePathEn: "/readmes/ser.en.md",
        readmePathTr: "/readmes/ser.tr.md",
    },
];
