window.PORTFOLIO_DATA = {
  "profile": {
    "name": "Gayathri Raju",
    "headline": "Data Engineering & Data Science Portfolio",
    "location": "Sydney, NSW",
    "email": "rgayathri1406@gmail.com",
    "linkedin": "https://www.linkedin.com/in/gayathri-raju",
    "github": "",
    "aboutHeading": "Engineering with a quality-first perspective.",
    "about": "I'm pursuing a Master of Computer Science in AI and Data Science at the University of Sydney. My experience in software QA and a data & QA engineering internship gives me a quality-first approach to data engineering and data science.",
    "focus": "My focus is on batch ETL, SQL data modelling, automated validation, KPI reporting, predictive modelling, cross-validation and explainable machine learning.",
    "contactHeading": "Looking for a quality-first data professional?",
    "contactText": "I'm open to graduate and junior Data Engineer, Data Scientist and Analytics Engineering opportunities in Sydney and interstate. Let's discuss how I can contribute to reliable data pipelines and data-driven decision-making.",
    "education": [
      [
        "Master of Computer Science",
        "University of Sydney \u00b7 AI & Data Science \u00b7 In progress"
      ],
      [
        "B.E. Electronics & Communication Engineering",
        "Sri Venkateswara College of Engineering \u00b7 2023"
      ],
      [
        "Data & QA Engineering Intern",
        "Softlabs \u00b7 Sydney \u00b7 Aug\u2013Oct 2025"
      ],
      [
        "Associate Software QA Engineer",
        "Inatech \u00b7 Jun 2023\u2013May 2024 \u00b7 API, SQL & CI/CD"
      ],
      [
        "Product Trainee",
        "Inatech \u00b7 2023"
      ]
    ]
  },
  "projects": [
    {
      "id": "retail-etl",
      "category": "engineering",
      "portfolio": true,
      "type": "DATA ENGINEERING \u00b7 ANALYTICS",
      "title": "Retail data pipeline & analytics platform",
      "description": "Built a batch ETL pipeline using Python, Airflow and PostgreSQL, with SQL reporting tables and Power BI KPIs.",
      "tags": [
        "Python",
        "SQL",
        "Apache Airflow",
        "PostgreSQL",
        "Power BI",
        "ETL"
      ],
      "art": "retail",
      "headline": "From multi-file retail data to repeatable business analytics",
      "problem": "Retail reporting needs consistent customer, sales and product data despite messy multi-file inputs and inconsistent schemas.",
      "solution": "Ingested retail data, standardised schemas and data types, handled missing values and duplicates, loaded curated PostgreSQL tables, and orchestrated workflow dependencies with Apache Airflow.",
      "proof": [
        "Batch ETL and source-to-target data transformations",
        "SQL dimensional-style reporting tables for customer, sales and product KPIs",
        "Airflow task orchestration, data validation and logging",
        "Power BI reporting and reproducible workflow"
      ],
      "gap": "Portfolio project described in my r\u00e9sum\u00e9. Next extension: automated deployment, dbt lineage and incremental loads.",
      "planned": false,
      "repo_url": ""
    },
    {
      "id": "heart",
      "category": "ml",
      "type": "DATA SCIENCE \u00b7 PREDICTIVE MODELLING",
      "title": "Heart disease data & ML pipeline",
      "description": "Developed a reproducible classification pipeline with XGBoost, stratified splits, 10-fold cross-validation and SHAP explainability.",
      "tags": [
        "Python",
        "scikit-learn",
        "XGBoost",
        "Feature engineering",
        "ROC-AUC",
        "SHAP"
      ],
      "art": "heart",
      "headline": "Reliable classification through model evaluation and explainability",
      "problem": "Structured datasets need careful preprocessing, model comparison and robust evaluation before predictions can be interpreted.",
      "solution": "Built a reproducible preprocessing and modelling pipeline with missing-value handling, feature transformation, stratified splitting and 10-fold cross-validation. Selected XGBoost after comparing classifiers.",
      "proof": [
        "Exploratory data analysis, missing-value handling and feature transformation",
        "Compared machine learning classifiers using a reproducible pipeline",
        "Evaluated accuracy, ROC-AUC, F1 and PR-AUC",
        "SHAP-based model explainability and feature importance"
      ],
      "gap": "Academic modelling exercise, not a clinical product. No performance values are claimed without the underlying evaluation report.",
      "portfolio": false,
      "planned": false,
      "repo_url": ""
    },
    {
      "id": "wristiq",
      "category": "ml",
      "portfolio": true,
      "type": "DATA SCIENCE \u00b7 MODEL SERVING",
      "title": "WristIQ classification API",
      "description": "Built a scikit-learn classification workflow and Flask REST API with input validation, repeatable inference and feature importance.",
      "tags": [
        "Python",
        "scikit-learn",
        "Flask",
        "REST API",
        "Cross-validation"
      ],
      "art": "wrist",
      "headline": "Connect machine learning to a validated inference interface",
      "problem": "A predictive model is only useful when inputs can be validated and predictions can be generated consistently.",
      "solution": "Implemented a classification workflow and a Flask REST API, combining cross-validation, repeatable inference and feature-importance analysis.",
      "proof": [
        "Machine learning classification and cross-validation",
        "Flask REST API for repeatable inference",
        "Input data validation before predictions",
        "Feature importance and visual analysis"
      ],
      "gap": "Portfolio project described in my r\u00e9sum\u00e9. Next extension: packaging, automated API tests and monitoring.",
      "planned": false,
      "repo_url": ""
    },
    {
      "id": "jobagent",
      "category": "engineering",
      "portfolio": true,
      "type": "DATA ENGINEERING \u00b7 AUTOMATION",
      "title": "JobAgent Pro automated data pipeline",
      "description": "Ingested job listings, standardised fields and applied configurable eligibility filters and rule-based match scoring.",
      "tags": [
        "Python",
        "Data ingestion",
        "CSV",
        "Data transformation",
        "Git"
      ],
      "art": "jobagent",
      "headline": "Make semi-structured job information analysis-ready",
      "problem": "Job listings arrive with inconsistent fields, making it challenging to filter and compare relevant opportunities.",
      "solution": "Built a Python application to ingest job listings, standardise their fields, create structured tracking datasets and prioritise job opportunities using configurable filtering and matching rules.",
      "proof": [
        "Automated data ingestion and schema standardisation",
        "Structured tracking datasets for repeatable analysis",
        "Configurable eligibility filters and match scoring",
        "Python workflow with Git version control"
      ],
      "gap": "Portfolio project described in my r\u00e9sum\u00e9. Next extension: incremental ingestion, stronger deduplication and database storage.",
      "planned": false,
      "repo_url": ""
    },
    {
      "id": "ev",
      "category": "engineering",
      "type": "DATA ENGINEERING",
      "title": "NSW EV charger data pipeline",
      "description": "Cleaned and augmented charger records, joined geographic boundaries and examined DC charging coverage.",
      "tags": [
        "Python",
        "pandas",
        "DuckDB",
        "Geospatial"
      ],
      "art": "ev",
      "headline": "From inconsistent source data to geographic insight",
      "problem": "Electric vehicle charging records need consistent identifiers, locations and charger classifications before regional coverage can be analysed.",
      "solution": "University data acquisition and cleaning project using NSW EV charging records. I worked with data cleaning, geographic joins and aggregation to assess charger coverage at the SA4 level.",
      "proof": [
        "Profile and clean incoming charger records",
        "Augment the dataset and join SA4 geographic boundaries",
        "Use SQL and spatial processing to aggregate coverage",
        "Investigate data completeness and validate output consistency"
      ],
      "gap": "Next production-style extension: versioned raw data, scheduled ingestion, automated schema and spatial join tests, and a reproducible pipeline deployment.",
      "portfolio": false,
      "planned": false,
      "repo_url": ""
    },
    {
      "id": "energy",
      "category": "engineering",
      "type": "SYNTHETIC DATA & PIPELINES",
      "title": "Synthetic energy pricing & sessions",
      "description": "Designed synthetic charging sessions around hourly NSW electricity market prices for downstream analysis.",
      "tags": [
        "Python",
        "AEMO",
        "Time series",
        "Data modelling"
      ],
      "art": "energy",
      "headline": "Model realistic time-dependent charging behaviour",
      "problem": "Charging session analysis requires realistic demand and time-varying prices. Synthetic data helps explore scenarios when real session records are unavailable.",
      "solution": "Academic project using AEMO NSW wholesale energy pricing as context for hourly dynamic prices and synthetic EV charging sessions.",
      "proof": [
        "Acquire and process hourly market price data",
        "Design synthetic charging-session attributes",
        "Link session data to time-dependent pricing",
        "Prepare data for analysis and scenario exploration"
      ],
      "gap": "Next production-style extension: incremental loads, timestamp consistency checks, partitioned storage, and scheduled generation with reproducible seeds.",
      "portfolio": false,
      "planned": false,
      "repo_url": ""
    },
    {
      "id": "cifar",
      "category": "ml",
      "type": "MACHINE LEARNING",
      "title": "Image classification experiments",
      "description": "Compared SVM, MLP and CNN approaches with preprocessing and dimensionality-reduction exploration on CIFAR-10.",
      "tags": [
        "Python",
        "scikit-learn",
        "CNN",
        "PCA"
      ],
      "art": "ml",
      "headline": "Evaluate modelling choices systematically",
      "problem": "Image classification models have different trade-offs in feature representation, training and generalisation.",
      "solution": "University machine learning project comparing classical and neural approaches on the CIFAR-10 image dataset, while exploring preprocessing and model evaluation.",
      "proof": [
        "Prepare and preprocess image inputs",
        "Explore PCA and t-SNE representations",
        "Compare SVM, MLP and CNN approaches",
        "Evaluate classification performance with appropriate metrics"
      ],
      "gap": "Next data engineering extension: versioned datasets, automated feature and data checks, reproducible training data pipelines.",
      "portfolio": false,
      "planned": false,
      "repo_url": ""
    },
    {
      "id": "privacy",
      "category": "research",
      "type": "RESEARCH & GOVERNANCE",
      "title": "Privacy notices for AI services",
      "description": "Investigated how AI-enabled services can explain automated processing, third-party use and data collection.",
      "tags": [
        "Privacy",
        "Governance",
        "AI",
        "Research"
      ],
      "art": "research",
      "headline": "Make AI data practices understandable",
      "problem": "Standard privacy notices may not explain AI-specific data processing clearly enough for non-technical users.",
      "solution": "Research project examining additional disclosure requirements, secondary use, automated processing, technical details, and potential standard notice contents.",
      "proof": [
        "Frame research questions around AI-enabled services",
        "Explore notice requirements and user understanding",
        "Consider third-party and secondary data use",
        "Develop recommendations for AI-specific disclosures"
      ],
      "gap": "Data engineering relevance: data lineage, purpose-aware access controls, documentation and governance.",
      "portfolio": false,
      "planned": false,
      "repo_url": ""
    },
    {
      "id": "ev-lakehouse",
      "category": "engineering",
      "planned": true,
      "type": "DATA ENGINEERING \u00b7 QUALITY",
      "title": "Quality-first EV lakehouse",
      "description": "Rebuild the EV charger project as a reproducible bronze, silver and gold pipeline with schema tests, quarantine and lineage.",
      "tags": [
        "Python",
        "DuckDB",
        "Parquet",
        "Docker",
        "pytest"
      ],
      "art": "pipeline",
      "headline": "A production-style upgrade of my existing EV data project",
      "problem": "A notebook may produce correct results once, but an ingestion pipeline must detect changed schemas, duplicate IDs and invalid geospatial records on repeated runs.",
      "solution": "Planned architecture: preserve raw data, validate and quarantine failed records, transform clean data into query-ready Parquet tables, and publish tested regional coverage marts.",
      "proof": [
        "Reproducible Docker-based pipeline and versioned input data",
        "Schema, uniqueness, range and geospatial validation tests",
        "Bronze / silver / gold layers, documented data contracts and automated CI",
        "Run report with rejected records, lineage and reproducibility instructions"
      ],
      "gap": "Planned project \u2014 not yet built. Primary gap: demonstrating end-to-end pipeline reliability and data quality automation.",
      "portfolio": false,
      "repo_url": ""
    },
    {
      "id": "energy-orchestration",
      "category": "engineering",
      "planned": true,
      "type": "WAREHOUSE \u00b7 ORCHESTRATION",
      "title": "Incremental energy price warehouse",
      "description": "Schedule hourly energy-price data ingestion, model charging costs in a warehouse and test incremental transformations.",
      "tags": [
        "Airflow",
        "dbt",
        "SQL",
        "PostgreSQL",
        "AEMO"
      ],
      "art": "warehouse",
      "headline": "A reliable scheduled pipeline for time-series analytics",
      "problem": "Energy pricing changes hourly. Downstream analytics need fresh, deduplicated, time-consistent records and reproducible history.",
      "solution": "Planned build: use scheduled ingestion of eligible public energy-price data, incremental warehouse loads, staging and fact/dimension models, automated dbt tests and a dashboard.",
      "proof": [
        "Airflow DAG with dependencies, retries and backfill demonstration",
        "Idempotent loads and timestamp-aware partitioning",
        "dbt fact/dimension models with grain, freshness and lineage",
        "Warehouse analytical queries and end-to-end operation runbook"
      ],
      "gap": "Planned project \u2014 not yet built. Primary gap: SQL modelling, orchestration and reliable incremental processing.",
      "portfolio": false,
      "repo_url": ""
    },
    {
      "id": "telemetry-stream",
      "category": "engineering",
      "planned": true,
      "type": "STREAMING \u00b7 DISTRIBUTED SYSTEMS",
      "title": "Real-time EV telemetry stream",
      "description": "Simulate station events, process late or duplicate messages and monitor charging activity with a streaming dashboard.",
      "tags": [
        "Kafka",
        "Spark",
        "Python",
        "Docker"
      ],
      "art": "stream",
      "headline": "Handle messy, continuously arriving data",
      "problem": "Event streams can arrive out of order, contain duplicates or temporarily stop. Analytics must be able to recover without silently corrupting results.",
      "solution": "Planned build: generate documented synthetic station events, route them through Kafka, transform them with Spark Structured Streaming, and publish aggregate measures.",
      "proof": [
        "Documented synthetic event generator and message schema",
        "Kafka topic setup and replayable consumer workflow",
        "Windowed aggregations, event-time handling and deduplication",
        "Monitoring of throughput and lag, plus simulated recovery failure test"
      ],
      "gap": "Planned project \u2014 not yet built. Focus on batch foundations first, then streaming and distributed processing.",
      "portfolio": false,
      "repo_url": ""
    },
    {
      "id": "cloud-observability",
      "category": "engineering",
      "planned": true,
      "type": "CLOUD \u00b7 DATA OBSERVABILITY",
      "title": "Cloud data reliability dashboard",
      "description": "Deploy a small pipeline with quality gates, freshness checks, alerting and a clear incident recovery workflow.",
      "tags": [
        "Cloud storage",
        "GitHub Actions",
        "SQL",
        "Monitoring"
      ],
      "art": "monitor",
      "headline": "Make pipeline reliability visible and actionable",
      "problem": "A pipeline that runs successfully can still produce stale or invalid data. Data engineers need to detect silent failures and explain their root cause.",
      "solution": "Planned build: choose one cloud platform, deploy a small scheduled ETL, add CI/CD quality gates, job logs and alerts, and deliberately simulate failures.",
      "proof": [
        "Cloud architecture with least-privilege access and cost estimate",
        "Automated deployment and test gate",
        "Freshness, row count and validation metrics with alert thresholds",
        "Incident scenario, alert evidence and recovery runbook"
      ],
      "gap": "Planned project \u2014 not yet built. Demonstrates the bridge from QA release testing to data operations.",
      "portfolio": false,
      "repo_url": ""
    },
    {
      "id": "ai-data-ops",
      "category": "ml",
      "planned": true,
      "type": "AI \u00b7 DATA ENGINEERING",
      "title": "AI-ready document retrieval pipeline",
      "description": "Ingest permitted public documents, build a versioned searchable knowledge base and evaluate retrieval quality.",
      "tags": [
        "Python",
        "Embeddings",
        "Vector search",
        "Evaluation",
        "Data lineage"
      ],
      "art": "retrieval",
      "headline": "Reliable data foundations for an AI application",
      "problem": "Question-answering systems depend on clean, current and well-traced source documents. Poor data quality can cause irrelevant or unsupported answers.",
      "solution": "Planned build: ingest public privacy and AI documentation, extract and normalize text, chunk and index documents, attach source metadata and test retrieval against a small labelled question set.",
      "proof": [
        "Document ingestion, text processing and versioned metadata",
        "Chunking and embedding pipeline with reproducible configuration",
        "Retrieval quality tests and source attribution checks",
        "Evaluation report that documents limitations, privacy and update strategy"
      ],
      "gap": "Planned project \u2014 not yet built. Primary gap: building a reliable data pipeline for AI retrieval and evaluation.",
      "portfolio": false,
      "repo_url": ""
    }
  ],
  "skills": [
    {
      "title": "SQL & databases",
      "status": "evidence",
      "label": "Demonstrated",
      "body": "SQL transformations, database validation and PostgreSQL analytical tables from QA and portfolio projects.",
      "tags": [
        "SQL",
        "DuckDB",
        "PostgreSQL"
      ]
    },
    {
      "title": "Python & data cleaning",
      "status": "evidence",
      "label": "Demonstrated",
      "body": "Data profiling, schema standardisation, missing-value handling and transformation in professional and project work.",
      "tags": [
        "Python",
        "pandas",
        "NumPy"
      ]
    },
    {
      "title": "Test automation & APIs",
      "status": "evidence",
      "label": "QA foundation",
      "body": "Professional testing experience that transfers to source validation, API ingestion and pipeline checks.",
      "tags": [
        "Postman",
        "Selenium",
        "Testim"
      ]
    },
    {
      "title": "CI/CD & version control",
      "status": "evidence",
      "label": "QA foundation",
      "body": "Experience with automation workflows and a foundation for reproducible data development.",
      "tags": [
        "Jenkins",
        "Git",
        "GitHub"
      ]
    },
    {
      "title": "ETL/ELT & data modelling",
      "status": "evidence",
      "label": "Portfolio evidence",
      "body": "Built batch ETL workflows and dimensional-style SQL reporting tables for customer, sales and product analytics.",
      "tags": [
        "ETL/ELT",
        "SQL transformations",
        "Dimensional modelling",
        "PostgreSQL"
      ]
    },
    {
      "title": "Airflow orchestration",
      "status": "evidence",
      "label": "Portfolio evidence",
      "body": "Orchestrated workflow dependencies, validation and logging in a retail data pipeline.",
      "tags": [
        "Apache Airflow",
        "Batch pipelines",
        "DAGs",
        "Logging"
      ]
    },
    {
      "title": "Cloud & modern data platforms",
      "status": "gap",
      "label": "Developing",
      "body": "AWS EC2 exposure and Azure fundamentals; developing cloud data warehouse, Snowflake, dbt and PySpark skills.",
      "tags": [
        "AWS EC2 exposure",
        "Azure fundamentals",
        "Snowflake",
        "dbt",
        "PySpark"
      ]
    },
    {
      "title": "Data quality & validation",
      "status": "evidence",
      "label": "Professional experience",
      "body": "Validated data flows, source schemas, business rules and API payloads; investigated duplicates, anomalies and root causes.",
      "tags": [
        "Data profiling",
        "Schema validation",
        "Regression testing",
        "Root-cause analysis"
      ]
    },
    {
      "title": "Streaming & distributed processing",
      "status": "gap",
      "label": "Later priority",
      "body": "Add practical streaming or distributed data experience after mastering batch pipelines.",
      "tags": [
        "Spark",
        "Kafka",
        "Streaming"
      ]
    },
    {
      "title": "Machine learning & statistical modelling",
      "status": "evidence",
      "label": "Project evidence",
      "body": "Classification, feature engineering, dimensionality reduction and modelling with classical and neural approaches.",
      "tags": [
        "scikit-learn",
        "XGBoost",
        "TensorFlow",
        "CNN",
        "PCA"
      ]
    },
    {
      "title": "Model evaluation & explainability",
      "status": "evidence",
      "label": "Project evidence",
      "body": "Stratified splitting, 10-fold cross-validation, classification metrics and SHAP explanations in modelling work.",
      "tags": [
        "Cross-validation",
        "ROC-AUC",
        "F1",
        "PR-AUC",
        "SHAP"
      ]
    },
    {
      "title": "Analytics & business intelligence",
      "status": "evidence",
      "label": "Professional & project work",
      "body": "Built KPI dashboards and analytical reporting datasets to communicate operational trends and business insights.",
      "tags": [
        "Power BI",
        "Excel",
        "KPI reporting",
        "Data visualisation"
      ]
    },
    {
      "title": "REST API & inference",
      "status": "evidence",
      "label": "Portfolio evidence",
      "body": "Implemented classification API with validated inputs and repeatable inference in WristIQ.",
      "tags": [
        "Flask",
        "REST API",
        "Input validation",
        "Inference"
      ]
    },
    {
      "title": "AI-ready data & evaluation",
      "status": "gap",
      "label": "Needs evidence",
      "body": "Develop tested document ingestion and retrieval pipelines with versioned metadata, source attribution and measured retrieval quality.",
      "tags": [
        "Embeddings",
        "Vector search",
        "AI evaluation"
      ]
    }
  ],
  "milestones": [
    {
      "title": "Turn the EV assignment into a tested ETL repository",
      "priority": "Start here",
      "desc": "Use Python + SQL + Docker. Make the existing project reproducible rather than creating another isolated notebook.",
      "checks": [
        "Reusable ingestion and cleaning modules",
        "Raw and cleaned data layers with documented schema",
        "Automated tests for missing values, duplicate IDs and valid ranges",
        "README, setup command and pipeline diagram"
      ]
    },
    {
      "title": "Build a dimensional warehouse with dbt",
      "priority": "Core",
      "desc": "Design fact and dimension tables for charging sessions, then implement tested SQL transformations.",
      "checks": [
        "Define grain and keys for each table",
        "Create staging and mart models",
        "Add dbt tests and generate lineage documentation",
        "Show 3 useful analytical queries"
      ]
    },
    {
      "title": "Orchestrate incremental ingestion with Airflow",
      "priority": "Core",
      "desc": "Schedule an energy-price pipeline and demonstrate reliable execution, retries and backfills.",
      "checks": [
        "Develop a DAG with task dependencies",
        "Make runs idempotent and incremental",
        "Log errors, simulate failure and demonstrate recovery",
        "Capture a successful run and include clear operating instructions"
      ]
    },
    {
      "title": "Deploy one complete pipeline on a cloud platform",
      "priority": "Core",
      "desc": "Choose one cloud rather than collecting superficial familiarity with all three.",
      "checks": [
        "Provision object storage and compute with least-privilege access",
        "Load data to a queryable warehouse or database",
        "Document architecture and expected costs",
        "Automate deployment and add a basic freshness alert"
      ]
    },
    {
      "title": "Add a streaming or distributed pipeline",
      "priority": "After batch",
      "desc": "Build a small event-driven pipeline to broaden the portfolio only after the batch foundation is solid.",
      "checks": [
        "Generate realistic synthetic events",
        "Consume and transform events using Kafka or Spark",
        "Handle late or duplicate data",
        "Measure and document performance limits"
      ]
    },
    {
      "title": "Build an AI-ready retrieval pipeline",
      "priority": "AI extension",
      "desc": "Turn public source documents into tested, traceable inputs for retrieval-augmented AI.",
      "checks": [
        "Version document sources and metadata",
        "Implement text extraction, chunking and indexing",
        "Create a labelled retrieval evaluation set and test source attribution",
        "Document failure cases, privacy and quality limits"
      ]
    }
  ],
  "chapters": [
    {
      "eyebrow": "GAYATHRI RAJU \u00b7 SYDNEY, NSW",
      "title": "Data engineering.",
      "description": "I build dependable data workflows and reproducible machine learning models. A Master of Computer Science student at the University of Sydney with experience in data QA, automation and analytics.",
      "tags": [
        "Python & SQL",
        "ETL/ELT & Airflow",
        "Machine learning",
        "Data quality"
      ],
      "cta": "Begin my journey",
      "hint": "Open to graduate and junior Data Engineer & Data Scientist opportunities.",
      "left": [
        "\u25a4",
        "Data pipelines",
        "SQL \u00b7 ETL \u00b7 Airflow"
      ],
      "right": [
        "\u2726",
        "Machine learning",
        "XGBoost \u00b7 evaluation"
      ],
      "caption": "CAREER JOURNEY",
      "position": "INTRO",
      "state": "OPEN TO DATA ROLES",
      "tap": "Tap me to begin",
      "link": [
        "Explore projects",
        "#work"
      ],
      "titleAccent": "Data science.",
      "titleBreak": true
    },
    {
      "eyebrow": "BACHELOR'S DEGREE \u00b7 2023",
      "title": "Where my curiosity ",
      "description": "I studied Electronics and Communication Engineering at Sri Venkateswara College of Engineering, India. Circuits, signals and programming taught me to think in systems and break complex problems down.",
      "tags": [
        "Electronics & communication",
        "Signal processing",
        "Engineering fundamentals"
      ],
      "cta": "Continue to master's",
      "hint": "My foundation: analytical thinking, troubleshooting and system design.",
      "left": [
        "\u2301",
        "Electronics",
        "Circuits & signals"
      ],
      "right": [
        "\u25c7",
        "Engineering",
        "B.E. \u00b7 SVCE"
      ],
      "caption": "THE FOUNDATION",
      "position": "BACHELOR'S",
      "state": "ENGINEERING ROOTS",
      "tap": "Tap for master's",
      "link": [
        "Explore my background",
        "#about"
      ],
      "titleAccent": "became engineering.",
      "titleBreak": false
    },
    {
      "eyebrow": "MASTER OF COMPUTER SCIENCE \u00b7 UNIVERSITY OF SYDNEY",
      "title": "Learning to see ",
      "description": "At the University of Sydney, I am building on my engineering background with computer science, AI and data science studies. My coursework spans data acquisition, machine learning, algorithms, statistics and security.",
      "tags": [
        "Python & SQL",
        "Statistical modelling",
        "Machine learning",
        "Data acquisition"
      ],
      "cta": "Discover my QA foundation",
      "hint": "My academic work bridges theory and practical data problems.",
      "left": [
        "\u2318",
        "Computer science",
        "University of Sydney"
      ],
      "right": [
        "\u25a7",
        "Data & ML",
        "Python \u00b7 SQL"
      ],
      "caption": "THE EXPANSION",
      "position": "MASTER'S",
      "state": "COMPUTER SCIENCE",
      "tap": "Tap for QA",
      "link": [
        "View academic projects",
        "#work"
      ],
      "titleAccent": "the world in data.",
      "titleBreak": false
    },
    {
      "eyebrow": "PROFESSIONAL FOUNDATION \u00b7 SOFTWARE QA",
      "title": "From finding bugs to ",
      "description": "As an Associate Software QA Engineer at Inatech, I validated APIs, database flows and integrations, automated regression checks in Jenkins and investigated data inconsistencies. At Softlabs, I applied those skills to data profiling, cleaning, ERP workflows and KPI dashboards.",
      "tags": [
        "SQL validation",
        "API testing",
        "Data profiling",
        "Jenkins CI/CD"
      ],
      "cta": "Explore my data career",
      "hint": "Quality assurance is not a detour. It is my differentiator.",
      "left": [
        "\u2713",
        "Quality assurance",
        "Test design \u00b7 automation"
      ],
      "right": [
        "\u224b",
        "Reliable systems",
        "API & database tests"
      ],
      "caption": "THE DIFFERENTIATOR",
      "position": "QA ENGINEER",
      "state": "QUALITY-FIRST MINDSET",
      "tap": "Tap for data & ML",
      "link": [
        "Try the quality lab",
        "#lab"
      ],
      "titleAccent": "preventing bad data.",
      "titleBreak": false
    },
    {
      "eyebrow": "CURRENT DIRECTION \u00b7 DATA ENGINEERING & DATA SCIENCE",
      "title": "Building reliable data.",
      "description": "My portfolio combines Airflow-orchestrated ETL and SQL reporting datasets with machine learning, feature engineering, cross-validation, explainability and REST API inference. I bring a QA mindset to every stage from ingestion to model evaluation.",
      "tags": [
        "ETL/ELT \u00b7 Airflow",
        "PostgreSQL \u00b7 SQL",
        "XGBoost \u00b7 scikit-learn",
        "SHAP \u00b7 model evaluation"
      ],
      "cta": "Explore my project portfolio",
      "hint": "Seeking Data Engineer and Data Scientist roles. Ready to contribute and keep learning.",
      "left": [
        "\u25a4",
        "Data engineering",
        "Ingest \u00b7 validate \u00b7 serve"
      ],
      "right": [
        "\u2726",
        "Data science",
        "Train \u00b7 evaluate \u00b7 explain"
      ],
      "caption": "THE NEXT CHAPTER",
      "position": "DATA & ML",
      "state": "BUILDING THE FUTURE",
      "tap": "Tap to replay",
      "link": [
        "Get in touch",
        "#contact"
      ],
      "titleAccent": "Modelling real insights.",
      "titleBreak": true
    }
  ],
  "roles": {
    "engineering": {
      "title": "Data Engineer",
      "summary": "Batch ingestion, reliable transformation, SQL modelling and data quality.",
      "tags": [
        "Python",
        "SQL",
        "Airflow",
        "PostgreSQL",
        "ETL/ELT",
        "Data validation"
      ],
      "ids": [
        "retail-etl",
        "ev",
        "energy"
      ],
      "filter": "engineering",
      "demo": "Try the ETL validation lab",
      "demoLink": "#lab"
    },
    "ml": {
      "title": "Data Scientist",
      "summary": "Reproducible classification, feature engineering, model evaluation and explainability.",
      "tags": [
        "Python",
        "scikit-learn",
        "XGBoost",
        "Cross-validation",
        "SHAP",
        "TensorFlow"
      ],
      "ids": [
        "heart",
        "wristiq",
        "cifar"
      ],
      "filter": "ml",
      "demo": "Try the ML evaluation lab",
      "demoLink": "#ml-lab"
    },
    "analytics": {
      "title": "Data Analyst",
      "summary": "Curated datasets, business reporting, dashboard KPIs and actionable insights.",
      "tags": [
        "SQL",
        "Power BI",
        "Python",
        "Excel",
        "Data visualisation",
        "KPI reporting"
      ],
      "ids": [
        "retail-etl",
        "ev",
        "jobagent"
      ],
      "filter": "engineering",
      "demo": "Explore the validation lab",
      "demoLink": "#lab"
    }
  }
};
