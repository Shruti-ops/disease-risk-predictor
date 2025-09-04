
import React, { useState } from 'react';
import Papa from 'papaparse';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [explanation, setExplanation] = useState(null);
  const [ethicalNote] = useState(
    'This demo is for educational purposes only. All predictions are for demonstration and not for clinical use. Data privacy, fairness, and transparency are core ethical ML considerations.'
  );
  const [dataset, setDataset] = useState([]);
  const [datasetName, setDatasetName] = useState('');
  const [editMode, setEditMode] = useState(false);

  const exampleDatasets = [
    { name: 'Diabetes', file: '/datasets/diabetes_sample.csv' },
    { name: 'Heart Disease', file: '/datasets/heart_sample.csv' }
  ];

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setDataset([]);
    setDatasetName('');
  };

  const handleUpload = async () => {
    if (!file) return;
    // Placeholder: Replace with actual backend call
    setPrediction({
      label: 'High Risk (Example)',
      riskScore: 0.87,
      confidence: 'Very High',
      summary: 'The model predicts a high risk of disease based on the provided data. Key contributing factors include high glucose, BMI, and age.'
    });
    setExplanation({
      shap: 'SHAP: Age and Glucose are most important.',
      lime: 'LIME: BMI and Blood Pressure contributed most.'
    });
  };

  const handleLoadExample = (datasetObj) => {
    fetch(datasetObj.file)
      .then((res) => res.text())
      .then((csv) => {
        Papa.parse(csv, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            setDataset(results.data);
            setDatasetName(datasetObj.name);
            setFile(null);
            setEditMode(false);
          }
        });
      });
  };

  const handleCellChange = (rowIdx, key, value) => {
    setDataset((prev) => {
      const updated = [...prev];
      updated[rowIdx] = { ...updated[rowIdx], [key]: value };
      return updated;
    });
  };

  const handleDownload = () => {
    const csv = Papa.unparse(dataset);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${datasetName || 'dataset'}_edited.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Disease Risk Prediction</h1>
        <p>Upload a CSV file (e.g., diabetes or heart disease dataset):</p>
        <input type="file" accept=".csv" onChange={handleFileChange} />
        <button onClick={handleUpload} disabled={!file}>Predict</button>

        <div style={{ margin: '1.5rem 0' }}>
          <h3>Or use an example dataset:</h3>
          {exampleDatasets.map((ds) => (
            <button key={ds.name} style={{ margin: '0 0.5rem' }} onClick={() => handleLoadExample(ds)}>
              {ds.name}
            </button>
          ))}
        </div>

        {dataset.length > 0 && (
          <div style={{ width: '100%', overflowX: 'auto', marginBottom: '1rem' }}>
            <h3>{datasetName} Dataset</h3>
            <button onClick={() => setEditMode((e) => !e)}>{editMode ? 'View' : 'Edit'} Data</button>
            <button onClick={handleDownload} style={{ marginLeft: 8 }}>Download CSV</button>
            <table style={{ margin: '1rem auto', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
              <thead>
                <tr>
                  {Object.keys(dataset[0]).map((key) => (
                    <th key={key} style={{ border: '1px solid #ccc', padding: 4 }}>{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dataset.map((row, i) => (
                  <tr key={i}>
                    {Object.keys(row).map((key) => (
                      <td key={key} style={{ border: '1px solid #eee', padding: 4 }}>
                        {editMode ? (
                          <input
                            value={row[key]}
                            onChange={(e) => handleCellChange(i, key, e.target.value)}
                            style={{ width: 60 }}
                          />
                        ) : (
                          row[key]
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: '0.9rem', color: '#888' }}>You can edit the data and download the modified CSV to upload for prediction.</p>
          </div>
        )}

        {prediction && (
          <div className="result">
            <h2>Prediction Result</h2>
            <p><strong>Label:</strong> {prediction.label}</p>
            <p><strong>Risk Score:</strong> {(prediction.riskScore * 100).toFixed(1)}%</p>
            <p><strong>Confidence:</strong> {prediction.confidence}</p>
            <p><strong>Summary:</strong> {prediction.summary}</p>
            <h3>Model Interpretability</h3>
            <p><strong>SHAP:</strong> {explanation?.shap}</p>
            <p><strong>LIME:</strong> {explanation?.lime}</p>
          </div>
        )}
        <div className="ethical-note">
          <h4>Ethical ML Note</h4>
          <p>{ethicalNote}</p>
        </div>
      </header>
    </div>
  );
}

export default App;
