export const translations = {
    en: {
        nav: {
            about: "About",
            education: "Education",
            experience: "Experience",
            projects: "Projects",
            contact: "Contact"
        },
        hero: {
            title: "Arzu Selda Avcı",
            subtitle: "Data Scientist & AI Researcher",
            cta: "View My Work",
            cv: "Download CV",
            view_cv: "View CV"
        },
        about: {
            title: "About Me",
            content: "I am a Computer Engineering student at Kocaeli University (2022–2026) with a strong passion for Data Science, Artificial Intelligence, and Software Development. I have experience in deep learning, data mining, and full-stack development, having worked on projects ranging from insurance platforms to multimodal emotion recognition. I am dedicated to solving complex problems through innovative technology and data-driven insights."
        },
        education: {
            title: "Education",
            items: [
                {
                    school: "Kocaeli University",
                    degree: "Computer Engineering (Bachelor's Degree)",
                    date: "2022 – 2026",
                    gpa: "GPA: 2.62/4.00"
                },
                {
                    school: "Private Mektebim Science High School",
                    degree: "Valedictorian",
                    date: "2018 – 2022"
                }
            ]
        },
        experience: {
            title: "Professional Experience",
            items: [
                {
                    company: "Menulux",
                    role: "Mobile Application Developer Intern",
                    date: "Nov 2025 – Dec 2025",
                    description: "Developed a movie application using Android (Kotlin) with TMDB API, Firebase Authentication, and performance optimizations."
                },
                {
                    company: "Insurance Information and Monitoring Center",
                    role: "Software Developer Intern",
                    date: "July 2025 – Sept 2025",
                    description: "Built backend APIs using Java Spring Boot for a full-stack insurance platform, focusing on RESTful services and system security."
                },
                {
                    company: "Kocaeli University Computer Networks Lab",
                    role: "Software Developer",
                    date: "March 2025 – July 2025",
                    description: "Developed backend APIs using C# integrated with a Vue.js frontend for network-related web applications."
                }
            ]
        },
        projects: {
            title: "Projects",
            tech: "Technologies Used",
            problem: "Problem Solved",
            github: "View Project",
            items: [
                {
                    title: "CryptoFlow - Visual Pipeline Editor",
                    description: "A node-based web application to visually connect and execute lightweight cryptographic algorithms (Grain-128 AEAD v2 and Xoodyak).",
                    technologies: "React, TypeScript, FastAPI, C++, Python",
                    problem_solved: "Made complex cryptographic algorithms accessible through an intuitive visual interface with real-time execution.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/cryptoflow/encryption_template.png", title: "Encryption Template" },
                        { url: "/assets/projects/cryptoflow/decryption_template.png", title: "Decryption Template" },
                        { url: "/assets/projects/cryptoflow/KAT_tests.png", title: "KAT Verification" }
                    ]
                },
                {
                    title: "Seldarzu Travel AI",
                    description: "An AI-powered, highly interactive travel assistant and map exploration web application with real-time geographic data.",
                    technologies: "React 19, FastAPI, Python, Pandas, MapLibre GL, Google Maps API",
                    problem_solved: "Transformed city exploration by using custom AI scoring to filter tourist traps and highlight authentic local gems.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/arzu-travel-ai/deep_search_feature.png", title: "Deep Search" },
                        { url: "/assets/projects/arzu-travel-ai/deep_search_result.png", title: "Search Results" },
                        { url: "/assets/projects/arzu-travel-ai/first_research_page.png", title: "Explore Map" },
                        { url: "/assets/projects/arzu-travel-ai/place_ranking_details_feature.png", title: "Place Details" }
                    ]
                },
                {
                    title: "Pinti - Personal Finance",
                    description: "A dynamic, gamified wealth-building platform designed to make financial management an engaging, highly visual experience.",
                    technologies: "Next.js, TailwindCSS, Framer Motion, GSAP",
                    problem_solved: "Gamified personal finance to improve user engagement and make wealth tracking visually appealing and motivating.",
                    link: "https://pinti.tresasoft.com/",
                    images: [
                        { url: "/assets/projects/pinti/landing_page_1.png", title: "Landing Page" },
                        { url: "/assets/projects/pinti/dashboard.png", title: "Wealth Orbit Dashboard" },
                        { url: "/assets/projects/pinti/analytics_feature.png", title: "Analytics" },
                        { url: "/assets/projects/pinti/budget_management_feature.png", title: "Budget Management" },
                        { url: "/assets/projects/pinti/goals_feature.png", title: "Goals" },
                        { url: "/assets/projects/pinti/transactions_feature.png", title: "Transactions" }
                    ]
                },
                {
                    title: "Traffic Insurance Quotation & Policy Platform",
                    description: "A modern, scalable platform for insurance agents to compare prices and issue policies with a single click.",
                    technologies: "Java 21, Spring Boot, React, TypeScript, PostgreSQL, Flyway, Swagger",
                    problem_solved: "Digitalized and streamlined the complex insurance quoting and policy issuance process for better efficiency.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/traffic-insurance/sigorta_karsilastirma.png", title: "Insurance Comparison" },
                        { url: "/assets/projects/traffic-insurance/analitik_Dashboard.png", title: "Analytics Dashboard" },
                        { url: "/assets/projects/traffic-insurance/police_yonetimi.png", title: "Policy Management" },
                        { url: "/assets/projects/traffic-insurance/yeni_teklif_formu.png", title: "New Quotation Form" }
                    ]
                },
                {
                    title: "HR Analytics – Employee Attrition Prediction",
                    description: "Machine learning project focused on predicting employee turnover and analyzing performance patterns.",
                    technologies: "Python, Pandas, Scikit-Learn, Random Forest, Logistic Regression",
                    problem_solved: "Identified key factors leading to employee attrition, helping HR departments proactively improve retention.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/hr-analytics/statistics.png", title: "Feature Importance" },
                        { url: "/assets/projects/hr-analytics/dagilim.png", title: "Data Distribution" },
                        { url: "/assets/projects/hr-analytics/sinifdengesizligi.png", title: "Class Imbalance Analysis" },
                        { url: "/assets/projects/hr-analytics/dataset1.png", title: "Dataset Preview" }
                    ]
                },
                {
                    title: "Multimodal Emotion Recognition (MER)",
                    description: "A deep learning pipeline combining audio (SER) and visual (FER) data for accurate emotion detection.",
                    technologies: "Python, PyTorch, Wav2Vec2, CNN, Multimodal Fusion",
                    problem_solved: "Improved emotion recognition accuracy by fusing multiple data modalities, overcoming limitations of single-modality systems.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/mer/best_wav2vec2_confusion_matrix_speaker_independent_SER.png", title: "Model Performance" },
                        { url: "/assets/projects/mer/fusion_confusion_matrix.png", title: "Fusion Matrix" }
                    ]
                },
                {
                    title: "Article Anonymization System",
                    description: "Web-based workflow for double-blind academic reviews, automatically hiding author identity in PDFs.",
                    technologies: "PHP, Python (NLP), Composer, HTML/CSS/JS",
                    problem_solved: "Automated the tedious process of anonymizing academic papers to ensure fair and unbiased review processes.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/article-anonymization/anonymization_ui.png", title: "Anonymization Interface" }
                    ]
                },
                {
                    title: "Co-Authorship Network Analyzer",
                    description: "Visualizes and analyzes academic collaboration networks using graph theory.",
                    technologies: "Python, NetworkX, Matplotlib, Graph Theory",
                    problem_solved: "Provided insights into academic collaborations and identified 'hub' researchers within specific fields.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/co-authorship/graph_ui_with_controls.png", title: "Network UI" },
                        { url: "/assets/projects/co-authorship/components.png", title: "System Components" },
                        { url: "/assets/projects/co-authorship/network_full.png", title: "Full Network Graph" }
                    ]
                },
                {
                    title: "Game Churn & Player Behavior Analysis",
                    description: "Data analysis case study on player progression and retention in mobile puzzle games.",
                    technologies: "Python, Pandas, SciPy, Matplotlib",
                    problem_solved: "Detected 'problem levels' causing high churn, offering data-driven suggestions to improve player retention.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/game-churn/churn_rate_by_level.png", title: "Churn by Level" },
                        { url: "/assets/projects/game-churn/level23_ios_android_completion.png", title: "Platform Comparison" },
                        { url: "/assets/projects/game-churn/session_disturbiton.png", title: "Session Distribution" }
                    ]
                },
                {
                    title: "Heart Disease Classification",
                    description: "Predictive model for identifying heart disease risk based on clinical features.",
                    technologies: "Python, Scikit-Learn, Logistic Regression, Seaborn",
                    problem_solved: "Built an early-warning classification system for cardiovascular risks using statistical modeling.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/heart-disease/sinif_dagilimi.png", title: "Risk Distribution" },
                        { url: "/assets/projects/heart-disease/confusion_matrix.png", title: "Confusion Matrix" }
                    ]
                },
                {
                    title: "Fake Image Detection",
                    description: "Computer vision application to distinguish between real and AI-generated/manipulated images.",
                    technologies: "Python, OpenCV, Machine Learning",
                    problem_solved: "Addressed the growing concern of digital misinformation by providing a tool to detect manipulated visual content.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/fake-image/fake_real_image.png", title: "Detection Results" },
                        { url: "/assets/projects/fake-image/sahte_gorsel_dagilimi.png", title: "Image Distribution" }
                    ]
                },
                {
                    title: "Speech Emotion Recognition (SER)",
                    description: "Audio-only emotion detection experiments using the CREMA-D dataset.",
                    technologies: "Python, MFCC, Librosa, Deep Learning",
                    problem_solved: "Established robust baseline models for identifying human emotions through vocal characteristics.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/mer/random_split_test_comprasion_SER.png", title: "Model Comparison" },
                        { url: "/assets/projects/mer/confusion_matrix_SER_random split.png", title: "Performance Metrics" }
                    ]
                }
            ],
            readme: {
                loading: "Rendering Markdown...",
                error_title: "README Not Found",
                error_desc: "We couldn't load the project documentation. Please check back later."
            }
        },
        contact: {
            title: "Contact Me",
            name: "Name",
            email: "Email",
            message: "Message",
            send: "Send Message",
            loading: "Sending...",
            success: "Thank you! Your message has been sent.",
            error: "Something went wrong. Please try again.",
            social: "Follow Me"
        }
    },
    tr: {
        nav: {
            about: "Hakkımda",
            education: "Eğitim",
            experience: "Deneyim",
            projects: "Projeler",
            contact: "İletişim"
        },
        hero: {
            title: "Arzu Selda Avcı",
            subtitle: "Bilgisayar Mühendisi | Veri Bilimi ve YZ Meraklısı",
            cta: "Projelerimi Gör",
            cv: "CV İndir",
            view_cv: "CV Görüntüle"
        },
        about: {
            title: "Hakkımda",
            content: "Kocaeli Üniversitesi Bilgisayar Mühendisliği öğrencisiyim (2022–2026). Veri Bilimi, Yapay Zeka ve Yazılım Geliştirme konularına büyük bir tutku duyuyorum. Derin öğrenme, veri madenciliği ve full-stack geliştirme alanlarında, sigorta platformlarından çok modlu duygu tanımaya kadar uzanan projelerde deneyim sahibiyim. Yenilikçi teknoloji ve veri odaklı yaklaşımlarla karmaşık sorunları çözmeye odaklanıyorum."
        },
        education: {
            title: "Eğitim",
            items: [
                {
                    school: "Kocaeli Üniversitesi",
                    degree: "Bilgisayar Mühendisliği (Lisans)",
                    date: "2022 – 2026",
                    gpa: "GNO: 2.62/4.00"
                },
                {
                    school: "Özel Mektebim Fen Lisesi",
                    degree: "Okul Birincisi",
                    date: "2018 – 2022"
                }
            ]
        },
        experience: {
            title: "Profesyonel Deneyim",
            items: [
                {
                    company: "Menulux",
                    role: "Mobil Uygulama Geliştirme Stajyeri",
                    date: "Kasım 2025 – Aralık 2025",
                    description: "TMDB API, Firebase Kimlik Doğrulama ve performans optimizasyonları içeren, Android (Kotlin) tabanlı bir film uygulaması geliştirildi."
                },
                {
                    company: "Sigorta Bilgi ve Gözetim Merkezi",
                    role: "Yazılım Geliştirme Stajyeri",
                    date: "Temmuz 2025 – Eylül 2025",
                    description: "Full-stack sigorta platformu için Java Spring Boot kullanılarak backend API'leri geliştirildi; RESTful servisler ve sistem güvenliğine odaklanıldı."
                },
                {
                    company: "Kocaeli Üniversitesi Bilgisayar Ağları Laboratuvarı",
                    role: "Yazılım Geliştirici",
                    date: "Mart 2025 – Temmuz 2025",
                    description: "Ağ odaklı web uygulamaları için Vue.js frontend ile entegre C# backend API'leri geliştirildi."
                }
            ]
        },
        projects: {
            title: "Projeler",
            tech: "Kullanılan Teknolojiler",
            problem: "Çözülen Problem",
            github: "Projeyi İncele",
            items: [
                {
                    title: "CryptoFlow - Görsel Pipeline Editörü",
                    description: "Hafif şifreleme algoritmalarını görsel olarak bağlayıp çalıştırabileceğiniz node-tabanlı web uygulaması.",
                    technologies: "React, TypeScript, FastAPI, C++, Python",
                    problem_solved: "Karmaşık kriptografik algoritmaları, gerçek zamanlı çalışan görsel bir arayüz ile daha erişilebilir hale getirdi.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/cryptoflow/encryption_template.png", title: "Şifreleme Şablonu" },
                        { url: "/assets/projects/cryptoflow/decryption_template.png", title: "Şifre Çözme Şablonu" },
                        { url: "/assets/projects/cryptoflow/KAT_tests.png", title: "KAT Doğrulaması" }
                    ]
                },
                {
                    title: "Seldarzu Travel AI",
                    description: "Gerçek zamanlı coğrafi veriler kullanan, yapay zeka destekli, son derece etkileşimli bir seyahat asistanı ve harita uygulaması.",
                    technologies: "React 19, FastAPI, Python, Pandas, MapLibre GL, Google Haritalar API",
                    problem_solved: "Özel yapay zeka puanlamasıyla turistik tuzakları filtreleyip gerçek yerel mekanları öne çıkararak şehir keşfini dönüştürdü.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/arzu-travel-ai/deep_search_feature.png", title: "Derin Tarama" },
                        { url: "/assets/projects/arzu-travel-ai/deep_search_result.png", title: "Arama Sonuçları" },
                        { url: "/assets/projects/arzu-travel-ai/first_research_page.png", title: "Harita Keşfi" },
                        { url: "/assets/projects/arzu-travel-ai/place_ranking_details_feature.png", title: "Mekan Detayları" }
                    ]
                },
                {
                    title: "Pinti - Oyunlaştırılmış Kişisel Finans",
                    description: "Finansal yönetimi ilgi çekici ve görsel bir deneyim haline getirmek için tasarlanmış dinamik, oyunlaştırılmış varlık yönetimi platformu.",
                    technologies: "Next.js, TailwindCSS, Framer Motion, GSAP",
                    problem_solved: "Kişisel finans takibini oyunlaştırarak kullanıcı etkileşimini artırdı ve varlık takibini motive edici hale getirdi.",
                    link: "https://pinti.tresasoft.com/",
                    images: [
                        { url: "/assets/projects/pinti/landing_page_1.png", title: "Açılış Sayfası" },
                        { url: "/assets/projects/pinti/dashboard.png", title: "Varlık Yörüngesi (Dashboard)" },
                        { url: "/assets/projects/pinti/analytics_feature.png", title: "Analitik" },
                        { url: "/assets/projects/pinti/budget_management_feature.png", title: "Bütçe Yönetimi" },
                        { url: "/assets/projects/pinti/goals_feature.png", title: "Hedefler" },
                        { url: "/assets/projects/pinti/transactions_feature.png", title: "İşlemler" }
                    ]
                },
                {
                    title: "Trafik Sigortası Teklif & Poliçeleştirme Platformu",
                    description: "Sigorta acentelerinin fiyat karşılaştırması yapabileceği ve tek tıkla poliçe oluşturabileceği modern ve ölçeklenebilir bir platform.",
                    technologies: "Java 21, Spring Boot, React, TypeScript, PostgreSQL, Flyway, Swagger",
                    problem_solved: "Karmaşık sigorta teklif ve poliçe süreçlerini dijitalleştirerek verimliliği artırdı.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/traffic-insurance/sigorta_karsilastirma.png", title: "Sigorta Karşılaştırma" },
                        { url: "/assets/projects/traffic-insurance/analitik_Dashboard.png", title: "Analitik Dashboard" },
                        { url: "/assets/projects/traffic-insurance/police_yonetimi.png", title: "Poliçe Yönetimi" },
                        { url: "/assets/projects/traffic-insurance/yeni_teklif_formu.png", title: "Yeni Teklif Formu" }
                    ]
                },
                {
                    title: "İK Analitiği – İşten Ayrılma Tahmini",
                    description: "Çalışan kaybını tahmin etmeye ve performans modellerini analiz etmeye odaklanan makine öğrenmesi projesi.",
                    technologies: "Python, Pandas, Scikit-Learn, Random Forest, Logistic Regression",
                    problem_solved: "İşten ayrılmaya neden olan temel faktörleri belirleyerek İK departmanlarının çalışan bağlılığını artırmasına yardımcı oldu.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/hr-analytics/statistics.png", title: "Öznitelik Önem Sıralaması" },
                        { url: "/assets/projects/hr-analytics/dagilim.png", title: "Veri Dağılımı" },
                        { url: "/assets/projects/hr-analytics/sinifdengesizligi.png", title: "Sınıf Dengesizliği Analizi" },
                        { url: "/assets/projects/hr-analytics/dataset1.png", title: "Veri Seti Önizleme" }
                    ]
                },
                {
                    title: "Çok Modlu Duygu Tanıma (MER)",
                    description: "Doğru duygu tespiti için ses (SER) ve görsel (FER) verilerini birleştiren derin öğrenme pipeline'ı.",
                    technologies: "Python, PyTorch, Wav2Vec2, CNN, Multimodal Fusion",
                    problem_solved: "Birden fazla veri modunu birleştirerek duygu tanıma doğruluğunu artırdı ve tek modlu sistemlerin kısıtlamalarını aştı.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/mer/best_wav2vec2_confusion_matrix_speaker_independent_SER.png", title: "Model Başarımı" },
                        { url: "/assets/projects/mer/fusion_confusion_matrix.png", title: "Füzyon Matrisi" }
                    ]
                },
                {
                    title: "Makale Anonimleştirme Sistemi",
                    description: "Çift kör akademik hakem süreçleri için PDF'lerdeki yazar kimliğini otomatik olarak gizleyen web tabanlı iş akışı.",
                    technologies: "PHP, Python (NLP), Composer, HTML/CSS/JS",
                    problem_solved: "Adil ve tarafsız bir değerlendirme süreci sağlamak için akademik makalelerin anonimleştirilmesini otomatikleştirdi.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/article-anonymization/anonymization_ui.png", title: "Anonimleştirme Arayüzü" }
                    ]
                },
                {
                    title: "Yazarlar Arası İşbirliği Grafiği Analizörü",
                    description: "Graf teorisi kullanarak akademik işbirliği ağlarını görselleştiren ve analiz eden bir system.",
                    technologies: "Python, NetworkX, Matplotlib, Graph Theory",
                    problem_solved: "Akademik işbirlikleri hakkında içgörüler sağladı ve belirli alanlardaki 'merkezi' araştırmacıları belirledi.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/co-authorship/graph_ui_with_controls.png", title: "Ağ Arayüzü" },
                        { url: "/assets/projects/co-authorship/components.png", title: "Sistem Bileşenleri" },
                        { url: "/assets/projects/co-authorship/network_full.png", title: "Tam Ağ Grafiği" }
                    ]
                },
                {
                    title: "Oyun Terk Etme (Churn) & Oyuncu Davranış Analizi",
                    description: "Mobil bulmaca oyunlarında oyuncu ilerlemesi ve bağlılığı üzerine veri analizi vaka çalışması.",
                    technologies: "Python, Pandas, SciPy, Matplotlib",
                    problem_solved: "Yüksek terk oranına neden olan 'sorunlu seviyeleri' tespit ederek oyuncu bağlılığını artırmak için veri odaklı öneriler sundu.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/game-churn/churn_rate_by_level.png", title: "Seviyeye Göre Terk Oranı" },
                        { url: "/assets/projects/game-churn/level23_ios_android_completion.png", title: "Platform Karşılaştırması" },
                        { url: "/assets/projects/game-churn/session_disturbiton.png", title: "Oturum Dağılımı" }
                    ]
                },
                {
                    title: "Kalp Hastalığı Sınıflandırma",
                    description: "Klinik özelliklere dayalı kalp hastalığı riskini belirlemek için öngörücü model.",
                    technologies: "Python, Scikit-Learn, Logistic Regression, Seaborn",
                    problem_solved: "İstatistiksel modelleme kullanarak kardiyovasküler riskler için erken uyarı sağlayan bir sınıflandırma sistemi oluşturdu.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/heart-disease/sinif_dagilimi.png", title: "Risk Dağılımı" },
                        { url: "/assets/projects/heart-disease/confusion_matrix.png", title: "Hata Matrisi" }
                    ]
                },
                {
                    title: "Sahte Görüntü Tespiti",
                    description: "Gerçek ve YZ tarafından oluşturulmuş görüntüler arasındaki farkı tespit eden bilgisayarlı görü uygulaması.",
                    technologies: "Python, OpenCV, Machine Learning",
                    problem_solved: "Manipüle edilmiş görsel içerikleri tespit ederek dijital bilgi kirliliği sorununa çözüm sundu.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/fake-image/fake_real_image.png", title: "Tespit Sonuçları" },
                        { url: "/assets/projects/fake-image/sahte_gorsel_dagilimi.png", title: "Görüntü Dağılımı" }
                    ]
                },
                {
                    title: "Ses Tabanlı Duygu Tanıma (SER)",
                    description: "CREMA-D veri setini kullanarak sadece ses üzerinden duygu analizi deneyleri.",
                    technologies: "Python, MFCC, Librosa, Deep Learning",
                    problem_solved: "Ses özellikleri aracılığıyla insan duygularını tanımlamak için sağlam temel modeller oluşturdu.",
                    link: "https://github.com/Seldarzu",
                    images: [
                        { url: "/assets/projects/mer/random_split_test_comprasion_SER.png", title: "Model Karşılaştırması" },
                        { url: "/assets/projects/mer/confusion_matrix_SER_random split.png", title: "Performans Metrikleri" }
                    ]
                }
            ],
            readme: {
                loading: "Markdown İşleniyor...",
                error_title: "README Bulunamadı",
                error_desc: "Proje dökümantasyonu yüklenemedi. Lütfen daha sonra tekrar deneyin."
            }
        },
        contact: {
            title: "İletişim",
            name: "Adınız",
            email: "E-posta",
            message: "Mesajınız",
            send: "Mesaj Gönder",
            loading: "Gönderiliyor...",
            success: "Teşekkürler! Mesajınız başarıyla gönderildi.",
            error: "Bir hata oluştu. Lütfen tekrar deneyin.",
            social: "Beni Takip Edin"
        }
    }
};
