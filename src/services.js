const delay = (value, ms = 500) => new Promise((resolve) => setTimeout(() => resolve(value), ms))

export const uploadDataset = (file) => delay({ name: file && file.name ? file.name : 'customer_churn.csv', status: 'Uploaded', rows: 12450, features: 18 })
export const getDatasetProfile = () => delay({ ready: true })
export const getQualityAnalysis = () => delay({ ready: true })
export const getFeatureRecommendations = () => delay({ ready: true })
export const enhanceDataset = () => delay({ rows: 12402, missing: '0%', quality: 94 }, 900)
export const runBenchmark = () => delay({ ready: true }, 1400)
export const generateReport = (format) => delay({ format, status: 'ready' }, 800)