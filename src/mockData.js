export const navGroups = [{
        label: 'Workspace',
        items: [
            ['dashboard', 'Dashboard'],
            ['upload', 'Dataset Upload'],
            ['profile', 'Data Profile'],
            ['quality', 'Quality Intelligence'],
            ['features', 'Feature Recommendations'],
            ['enhancement', 'Data Enhancement'],
            ['comparison', 'Dataset Comparison'],
        ]
    },
    { label: 'Intelligence', items: [
            ['benchmark', 'Model Benchmarking'],
            ['recommendation', 'Model Recommendation'],
            ['sustainability', 'Sustainability'],
            ['reports', 'Reports']
        ] },
]

export const dataset = {
    name: 'customer_churn.csv',
    status: 'Analysis complete',
    rows: 12450,
    features: 18,
    missing: '3.2%',
    duplicates: 124,
    quality: 86,
    fileSize: '2.4 MB',
    format: 'CSV',
    memory: '8.7 MB',
    target: 'Churn',
    numerical: 11,
    categorical: 7,
}

export const quality = {
    score: 86,
    categories: [
        { label: 'Completeness', value: 92, tone: 'mint' }, { label: 'Uniqueness', value: 96, tone: 'blue' }, { label: 'Consistency', value: 88, tone: 'amber' }, { label: 'Outlier health', value: 76, tone: 'coral' }, { label: 'Class balance', value: 82, tone: 'violet' },
    ],
    issues: [{ label: 'Missing values', value: '124', meta: 'Across 4 columns', tone: 'coral' }, { label: 'Duplicate rows', value: '48', meta: '0.38% of records', tone: 'amber' }, { label: 'Outliers', value: '217', meta: 'Mostly MonthlyCharges', tone: 'violet' }, { label: 'Potential label errors', value: '31', meta: 'Needs review', tone: 'blue' }],
}

export const columns = [
    ['CustomerID', 'String', '0%', '100%', 'cus_0001', '0', 'Good'],
    ['Age', 'Integer', '2.1%', '62%', '35.4', '12', 'Review'],
    ['Gender', 'Category', '0.4%', '2', 'Female', '0', 'Good'],
    ['Tenure', 'Integer', '0%', '73%', '32.8', '4', 'Good'],
    ['MonthlyCharges', 'Float', '0.8%', '88%', '64.8', '31', 'Review'],
    ['Contract', 'Category', '0%', '3', 'Month-to-month', '0', 'Good'],
    ['TotalCharges', 'Float', '1.2%', '96%', '2,280.1', '18', 'Review'],
    ['Churn', 'Category', '0%', '2', 'No', '0', 'Good'],
]

export const features = [
    ['MonthlyCharges', 92, 'Keep', 'Strong predictive contribution', true],
    ['Tenure', 86, 'Keep', 'Captures relationship duration', true],
    ['Contract', 81, 'Keep', 'High signal for retention', true],
    ['CustomerAge', 74, 'Keep', 'Useful demographic signal', true],
    ['TotalCharges', 68, 'Keep', 'Helpful revenue context', true],
    ['CustomerID', 3, 'Remove', 'Identifier with no signal', false],
]

export const models = [
    ['XGBoost', 94.8, 93.9, 94.2, 2.1, 0.18, 128, 0.42, 0.18],
    ['LightGBM', 94.4, 93.5, 93.8, 1.4, 0.12, 96, 0.31, 0.13],
    ['CatBoost', 94.1, 93.1, 93.5, 3.2, 0.22, 182, 0.51, 0.22],
    ['Random Forest', 92.8, 91.6, 92.1, 4.8, 0.32, 256, 0.68, 0.29],
    ['Extra Trees', 92.5, 91.2, 91.8, 3.7, 0.28, 212, 0.57, 0.24],
    ['Gradient Boosting', 92.1, 90.9, 91.4, 6.3, 0.24, 144, 0.72, 0.31],
    ['RBF SVM', 91.8, 90.4, 91.1, 12.4, 0.81, 84, 1.08, 0.46],
    ['Linear SVM', 90.6, 89.2, 89.9, 0.9, 0.12, 72, 0.22, 0.09],
    ['MLP', 90.4, 89.8, 89.6, 8.6, 0.18, 118, 0.84, 0.36],
    ['Logistic Regression', 89.7, 88.6, 88.9, 0.8, 0.09, 64, 0.16, 0.07],
    ['AdaBoost', 89.4, 88.1, 88.7, 3.1, 0.21, 92, 0.38, 0.16],
    ['Decision Tree', 87.9, 86.8, 86.5, 0.5, 0.05, 48, 0.09, 0.04],
    ['KNN', 86.4, 85.7, 84.2, 0.7, 0.36, 156, 0.19, 0.08],
    ['Naive Bayes', 84.8, 83.9, 83.6, 0.4, 0.04, 42, 0.07, 0.03],
]

export const activity = [
    ['Customer churn analysis', 'Quality analysis completed', '12 min ago', 'mint'],
    ['Benchmark suite', '24 models evaluated', '28 min ago', 'blue'],
    ['Feature selection', '5 features recommended', '1 hr ago', 'violet']
]