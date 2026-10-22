export type Kind = "Professional" | "Academic" | "Personal";
export type Category =
  | "RAG and LLM Applications"
  | "Optimization and Intelligent Systems"
  | "Machine Learning and Predictive Modeling"
  | "Computer Vision"
  | "Software Engineering";
export type Visual = "network" | "grid" | "torus" | "scatter" | "faces" | "rings";

export interface CaseStudy {
  problem: string;
  role: string[];
  constraints: string[];
  architecture: { step: string; detail: string }[];
  decisions: { choice: string; why: string }[];
  implementation: string[];
  verified: string[];
  notVerified: string[];
  limitations: string[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: Category;
  kind: Kind;
  status: string;
  featured: boolean;
  summary: string;
  stack: string[];
  repo?: string;
  repoNote?: string;
  visual: Visual;
  study: CaseStudy;
}

const GH = "https://github.com/yagnik2408";

export const PROJECTS: Project[] = [
  {
    slug: "enterprise-ai-assistant",
    title: "Enterprise AI Assistant",
    subtitle: "Agentic RAG assistant inside a live HR-software product",
    category: "RAG and LLM Applications",
    kind: "Professional",
    status: "Live company product · no public repository",
    featured: true,
    summary:
      "An autonomous agent that answers enterprise website questions and generates content and features on demand, built on LangGraph orchestration and vector-based retrieval.",
    stack: ["LangChain", "LangGraph", "Gemini 2.5 Flash", "RAG", "FastAPI", "Redis"],
    repoNote: "Proprietary company code — not publicly inspectable.",
    visual: "network",
    study: {
      problem:
        "A company product needed an assistant that could answer questions about its own website and produce content and feature drafts on request, replacing repetitive manual content work.",
      role: [
        "Architected and deployed the agent system.",
        "Designed the FastAPI service layer with session management and Redis caching.",
        "Ran retrieval-quality benchmarking, embedding-strategy experiments, prompt optimization and knowledge-base maintenance.",
      ],
      constraints: [
        "Concurrent users, so latency and session state matter.",
        "Answers must be grounded in the company’s own knowledge base.",
        "Content generation must run on demand, not as a batch job.",
      ],
      architecture: [
        { step: "Request", detail: "A user message arrives through a FastAPI endpoint with a session identifier." },
        { step: "Session and cache", detail: "Session context and repeat lookups are served through Redis." },
        { step: "Agent graph", detail: "A LangGraph workflow decides whether to answer from the knowledge base or generate content." },
        { step: "Retrieval", detail: "Vector-based RAG fetches relevant knowledge-base passages." },
        { step: "Generation", detail: "Gemini 2.5 Flash writes the grounded answer or draft." },
      ],
      decisions: [],
      implementation: [
        "Python services with LangChain and LangGraph for orchestration.",
        "Vector store retrieval over a maintained knowledge base.",
        "Redis-backed caching and session management behind FastAPI.",
      ],
      verified: [
        "Reported outcome: about 85% less manual content effort (figure from my résumé, measured internally).",
      ],
      notVerified: [
        "No public latency, accuracy, throughput or usage figures.",
        "Routing between knowledge answers and live operational data is not documented publicly.",
      ],
      limitations: [
        "This is proprietary work, so source code and the evaluation method are not published.",
      ],
    },
  },
  {
    slug: "ai-workforce-scheduler",
    title: "AI Workforce Scheduler",
    subtitle: "Constraint-based shift optimizer with a demand-forecasting module",
    category: "Optimization and Intelligent Systems",
    kind: "Academic",
    status: "Final-semester academic prototype · not a deployed product",
    featured: true,
    summary:
      "A hospital-style roster generator that models staffing rules as a CP-SAT problem in Google OR-Tools, with per-department demand forecasting feeding staffing requirements.",
    stack: ["Python", "OR-Tools CP-SAT", "scikit-learn", "pandas", "Streamlit", "Plotly"],
    repo: `${GH}/AI-Workforce-Employee-Scheduler-Autonomous-Workforce-Scheduling-Optimization-Engine`,
    visual: "grid",
    study: {
      problem:
        "Building a monthly roster by hand across departments and three shifts is slow and hard to keep fair. The project explores generating one automatically under staffing and working-time rules.",
      role: [
        "Final-semester project for my M.Sc. in Data Science.",
        "Built the optimization model, forecaster, validators and Streamlit interface in Python.",
      ],
      constraints: [
        "Thirty days, three shifts per day, several departments.",
        "Minimum and maximum staffing per department and shift.",
        "Weekly hour caps and a rest rule after night shifts.",
      ],
      architecture: [
        { step: "Inputs", detail: "Employee and department CSVs with preferences, rates and staffing minimums." },
        { step: "Validation", detail: "Input validators check data before solving." },
        { step: "Demand forecast", detail: "A per-department RandomForest regressor produces dynamic staffing requirements." },
        { step: "CP-SAT optimizer", detail: "Boolean assignment variables over employee, department, day and shift." },
        { step: "Checks", detail: "Output and cost validators, then an explainability layer and the Streamlit UI." },
      ],
      decisions: [
        { choice: "CP-SAT instead of a heuristic", why: "Hard rules such as staffing bounds and rest periods can be stated exactly, and the solver reports feasible or optimal." },
        { choice: "Soft preferences in the objective", why: "Shift and department preference rewards, minus a cost term, keep the model feasible while still steering the result." },
        { choice: "Escalating time limit on retry", why: "The solver time limit grows with each attempt, so a hard instance gets more search time before failing." },
      ],
      implementation: [
        "Hard constraints: one shift per employee per day, staffing bounds per department and shift, weekly hour caps, and no morning shift directly after a night shift.",
        "Objective: maximize shift-preference and department matches while subtracting an hourly-cost term.",
        "Solver set to eight workers with a 60-second-per-attempt limit.",
        "Further modules in the repository: a digital-twin simulation, a reinforcement-learning experiment, an explainability layer, notifications and a shift marketplace.",
      ],
      verified: [
        "A logged run on the project’s sample data reports 100% coverage, zero constraint violations, workload balance 88.08 and overall quality 73.49 (the project’s own scoring).",
      ],
      notVerified: [
        "Forecast accuracy: the forecaster is trained on synthetic history and has no evaluation.",
        "Cost-reduction and time-saving percentages in sample output are not computed from a real baseline.",
      ],
      limitations: [
        "Absence-risk prediction is not implemented. Staff calling in sick appears only in the digital-twin simulation.",
        "Demand forecasts rest on synthetic data, so they show the pipeline, not real-world accuracy.",
        "No automated tests, and the repository has no README yet.",
        "A prototype for study, not an enterprise deployment.",
      ],
    },
  },
  {
    slug: "skin-care-assistant",
    title: "Skin Care Assistant",
    subtitle: "CNN image classifier for 23 skin-condition categories",
    category: "Computer Vision",
    kind: "Personal",
    status: "Personal project · educational, not a diagnostic tool",
    featured: true,
    summary:
      "A convolutional network trained on about 18,700 dermatology images, with predictions mapped to educational condition profiles.",
    stack: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV"],
    repo: `${GH}/Skin-Care-Assistant`,
    visual: "torus",
    study: {
      problem:
        "Explore how well a compact CNN can separate many visually similar skin-condition categories and present results in an educational way.",
      role: ["Built the data pipeline, trained the model and wrote the prediction helper in a Jupyter notebook."],
      constraints: [
        "23 classes with visually similar categories.",
        "Images resized to 128 × 128.",
        "Output is for education, not diagnosis.",
      ],
      architecture: [
        { step: "Data", detail: "15,015 training and 3,743 validation images from class folders, rescaled to 0–1." },
        { step: "Model", detail: "Three convolution and pooling blocks, a 128-unit dense layer with 0.5 dropout, and a softmax output." },
        { step: "Prediction", detail: "A helper loads the saved model and maps the predicted class to a label." },
      ],
      decisions: [
        { choice: "A small CNN from scratch", why: "Keeps training fast and the architecture easy to inspect, at roughly 3.3 million parameters by the notebook’s layer sizes." },
        { choice: "Directory-based generators", why: "Class folders drive labels and an 80/20 split, with no custom loader to maintain." },
      ],
      implementation: [
        "Keras Sequential model trained for 20 epochs with a categorical cross-entropy objective.",
        "Validation accuracy rose steadily from about 82% to 94.5% across the run.",
      ],
      verified: [
        "Peak validation accuracy of 94.52% at epoch 20 on a 20% validation split (3,743 images).",
      ],
      notVerified: [
        "No separate held-out test set, so 94.52% is a validation figure.",
        "Grad-CAM interpretability is in progress and not yet in the public notebook.",
      ],
      limitations: [
        "Validation data also guided training, so real-world accuracy is likely lower.",
        "Not a medical device, and predictions should not be used for diagnosis.",
      ],
    },
  },
  {
    slug: "rag-mcq-generator",
    title: "RAG MCQ & Short-Answer Generator",
    subtitle: "Question generation from academic PDFs",
    category: "RAG and LLM Applications",
    kind: "Personal",
    status: "Personal project · Streamlit prototype",
    featured: false,
    summary:
      "Upload a PDF and get exam-style multiple-choice and short-answer questions generated from retrieved passages.",
    stack: ["LangChain", "FAISS", "Azure OpenAI GPT-4o", "Streamlit"],
    repo: `${GH}/RAG-Based-MCQ-Short-Answer-Generator`,
    visual: "network",
    study: {
      problem: "Writing assessment questions from long documents is repetitive.",
      role: ["Built the full app: ingestion, retrieval, prompts and interface."],
      constraints: ["Questions must stay grounded in the uploaded document."],
      architecture: [
        { step: "Ingest", detail: "PyPDFLoader reads the PDF; chunks of 1,000 characters with 200 overlap." },
        { step: "Embed and index", detail: "Azure text-embedding-3-large vectors stored in FAISS." },
        { step: "Retrieve and generate", detail: "A RetrievalQAWithSources chain feeds GPT-4o prompts for five MCQs or five short answers." },
      ],
      decisions: [{ choice: "FAISS in memory", why: "No server to run, which suits a single-document prototype." }],
      implementation: ["Streamlit upload flow, per-session index built on demand, temperature 0.5 for varied questions."],
      verified: ["The retrieval and generation pipeline above is what the repository implements."],
      notVerified: ["Relevance and effort-reduction percentages are not backed by a published evaluation."],
      limitations: ["Dense retrieval only, with no hybrid search or reranking.", "No automated check of question quality."],
    },
  },
  {
    slug: "ai-image-generation-platform",
    title: "AI Creative Image Platform",
    subtitle: "Text-to-image web app on Azure OpenAI DALL·E 3",
    category: "RAG and LLM Applications",
    kind: "Personal",
    status: "Personal project · notebook prototype",
    featured: false,
    summary: "A Gradio interface that turns prompts into images through a DALL·E 3 deployment.",
    stack: ["Python", "Azure OpenAI", "DALL·E 3", "Gradio", "Pillow"],
    repo: `${GH}/AI-Powered-Creative-Image-Generation-Platform`,
    visual: "rings",
    study: {
      problem: "Give non-technical users a simple way to generate marketing visuals.",
      role: ["Built the generation function and Gradio interface."],
      constraints: ["One prompt in, one image out, with readable errors."],
      architecture: [
        { step: "Prompt", detail: "A Gradio textbox collects the prompt." },
        { step: "Generate", detail: "The Azure OpenAI client calls the DALL·E 3 deployment." },
        { step: "Display", detail: "The image is downloaded and shown, or an error image is drawn with Pillow." },
      ],
      decisions: [{ choice: "Gradio", why: "A usable interface in a few lines." }],
      implementation: ["Single notebook with error handling that renders failures as an image."],
      verified: ["The app generates images when a valid API key is configured."],
      notVerified: ["No published uptime or request-volume figures."],
      limitations: ["Basic error handling only.", "No rate limiting or fallback provider."],
    },
  },
  {
    slug: "facial-recognition-cnn",
    title: "Facial Recognition with a CNN",
    subtitle: "Face classification on the ORL benchmark",
    category: "Computer Vision",
    kind: "Personal",
    status: "Personal learning project",
    featured: false,
    summary: "A CNN that identifies 40 people from the 400-image ORL face dataset.",
    stack: ["Python", "TensorFlow", "Keras", "OpenCV"],
    repo: `${GH}/Facial_Recognition`,
    visual: "faces",
    study: {
      problem: "Learn face classification end to end on a small, controlled dataset.",
      role: ["Built preprocessing, the CNN and the evaluation."],
      constraints: ["400 grayscale images, 40 subjects, 10 per subject."],
      architecture: [
        { step: "Data", detail: "ORL images split into train, validation and test sets." },
        { step: "Model", detail: "A CNN trained from scratch with accuracy and loss tracking." },
      ],
      decisions: [],
      implementation: ["Notebook with training curves and a final test evaluation."],
      verified: ["98.75% test accuracy on the ORL dataset."],
      notVerified: [],
      limitations: ["ORL is small and controlled, so this does not predict real-world performance."],
    },
  },
  {
    slug: "sales-forecasting",
    title: "Restaurant Sales Forecasting",
    subtitle: "Item-level demand models across restaurants",
    category: "Machine Learning and Predictive Modeling",
    kind: "Personal",
    status: "Personal project · notebook",
    featured: false,
    summary: "Exploratory analysis and three regression models on merged sales, item and restaurant data, with a one-year forecast.",
    stack: ["Python", "scikit-learn", "XGBoost", "pandas"],
    repo: `${GH}/Sales-Forecasting`,
    visual: "scatter",
    study: {
      problem: "Predict item sales to support inventory, staffing and marketing decisions.",
      role: ["Did the analysis, modelling and documentation."],
      constraints: ["Three separate CSV sources had to be merged."],
      architecture: [
        { step: "Merge", detail: "Sales, item and restaurant tables joined." },
        { step: "Explore", detail: "Weekday, monthly and quarterly patterns." },
        { step: "Model", detail: "Linear Regression, Random Forest and XGBoost compared." },
      ],
      decisions: [{ choice: "Compare three models", why: "A linear baseline shows how much the tree models add." }],
      implementation: ["Notebook plus a written documentation PDF in the repository."],
      verified: ["RMSE: Linear Regression 246.54, Random Forest 62.16, XGBoost 61.24."],
      notVerified: [],
      limitations: ["Validation scheme is not described in the repository."],
    },
  },
  {
    slug: "atm-cash-demand-forecasting",
    title: "ATM Cash Demand Forecasting",
    subtitle: "Hourly demand features with XGBoost",
    category: "Machine Learning and Predictive Modeling",
    kind: "Personal",
    status: "Personal project · demonstration notebook",
    featured: false,
    summary: "Time-series feature engineering (lags, rolling windows, cyclical encodings, paydays) feeding an XGBoost regressor.",
    stack: ["Python", "XGBoost", "pandas"],
    repo: `${GH}/ATM-Cash-Demand-Forecasting`,
    visual: "scatter",
    study: {
      problem: "Plan cash replenishment by predicting hourly ATM demand.",
      role: ["Built the feature pipeline and model."],
      constraints: ["Hourly data across several machines."],
      architecture: [
        { step: "Features", detail: "Lags, rolling windows, cyclical time encodings and payday flags." },
        { step: "Model", detail: "XGBoost regression." },
      ],
      decisions: [],
      implementation: ["Notebook with engineered features and a training run."],
      verified: [],
      notVerified: ["The notebook builds a demonstration target, so no accuracy figure is claimed here."],
      limitations: ["Results do not reflect real ATM withdrawals."],
    },
  },
  {
    slug: "employee-turnover-analytics",
    title: "Employee Turnover Analytics",
    subtitle: "Predicting attrition from HR data",
    category: "Machine Learning and Predictive Modeling",
    kind: "Personal",
    status: "Personal project · notebook",
    featured: false,
    summary: "Preprocessing, exploratory analysis and classifiers to find what drives employees to leave.",
    stack: ["Python", "scikit-learn", "pandas"],
    repo: `${GH}/Employee-Turnover-Analytics`,
    visual: "scatter",
    study: {
      problem: "Understand attrition drivers to inform retention strategy.",
      role: ["Did the analysis and modelling."],
      constraints: ["A public HR attrition dataset."],
      architecture: [
        { step: "Prepare", detail: "Cleaning and encoding." },
        { step: "Model", detail: "Logistic Regression, Random Forest and Gradient Boosting compared by cross-validated F1." },
      ],
      decisions: [{ choice: "Cross-validated F1", why: "Attrition is imbalanced, so accuracy alone misleads." }],
      implementation: ["Notebook with model comparison and a classification report."],
      verified: ["Cross-validated F1: Logistic Regression 0.787, Random Forest 0.984, Gradient Boosting 0.962; 0.97 accuracy on a 3,000-row evaluation set."],
      notVerified: [],
      limitations: ["Very high scores on a well-known dataset mainly show the pipeline works."],
    },
  },
  {
    slug: "market-segmentation",
    title: "Customer Market Segmentation",
    subtitle: "Clustering 60,000 customers",
    category: "Machine Learning and Predictive Modeling",
    kind: "Personal",
    status: "Personal project · notebook",
    featured: false,
    summary: "K-Means, DBSCAN and hierarchical clustering with PCA to define customer groups and map them to financial recommendations.",
    stack: ["Python", "scikit-learn", "PCA"],
    repo: `${GH}/Market-Segmentation`,
    visual: "scatter",
    study: {
      problem: "Group customers by behaviour to target savings, loan and wealth offers.",
      role: ["Did the analysis, clustering and interpretation."],
      constraints: ["60,000 rows and 17 features."],
      architecture: [
        { step: "Prepare", detail: "Scaling and PCA." },
        { step: "Cluster", detail: "K-Means, DBSCAN, agglomerative and hierarchical clustering." },
        { step: "Evaluate", detail: "Silhouette scores across PCA sizes." },
      ],
      decisions: [{ choice: "Compare several algorithms", why: "Cluster shape is unknown up front." }],
      implementation: ["Notebook and the clustered output dataset."],
      verified: ["Best silhouette score printed: 0.3587 with two PCA components."],
      notVerified: [],
      limitations: ["Moderate silhouette values mean the groups overlap."],
    },
  },
  {
    slug: "home-loan-prediction",
    title: "Home Loan Default Prediction",
    subtitle: "Neural-network classifier with a Streamlit app",
    category: "Machine Learning and Predictive Modeling",
    kind: "Personal",
    status: "Personal project · prototype with CI workflow",
    featured: false,
    summary: "A Keras model for loan default risk, served through a Streamlit form, with a GitHub Actions workflow.",
    stack: ["Python", "TensorFlow", "Keras", "Streamlit", "GitHub Actions"],
    repo: `${GH}/Home_Loan_Prediction`,
    visual: "scatter",
    study: {
      problem: "Estimate default risk from applicant details.",
      role: ["Built the model, the app and the deployment workflow."],
      constraints: ["Tabular applicant data."],
      architecture: [
        { step: "Preprocess", detail: "Saved scaler and label encoder." },
        { step: "Model", detail: "Keras network loaded by the app." },
        { step: "Serve", detail: "Streamlit form and a GitHub Actions workflow." },
      ],
      decisions: [],
      implementation: ["Streamlit app, saved artefacts and CI configuration in the repository."],
      verified: ["Validation accuracy around 70% in the training log."],
      notVerified: [],
      limitations: ["Modest accuracy, so a prototype rather than a lending-grade model."],
    },
  },
  {
    slug: "car-rental-system",
    title: "Car Rental System",
    subtitle: "Object-oriented Python exercise",
    category: "Software Engineering",
    kind: "Personal",
    status: "Personal learning project",
    featured: false,
    summary: "Hourly, daily and weekly rentals with billing and inventory tracking.",
    stack: ["Python", "OOP"],
    repo: `${GH}/Car_Rental_Project`,
    visual: "rings",
    study: {
      problem: "Practise classes, datetime handling and input validation.",
      role: ["Wrote the whole program."],
      constraints: [],
      architecture: [{ step: "Design", detail: "Classes for cars, rentals and billing." }],
      decisions: [],
      implementation: ["A Python module and a notebook demo."],
      verified: [],
      notVerified: [],
      limitations: ["A learning exercise, not a machine-learning project."],
    },
  },
];

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const CATEGORIES: Category[] = Array.from(new Set(PROJECTS.map((p) => p.category)));
