import { useEffect, useState } from "react";
import { getMLEvaluation } from "../api";

function MLEvaluation() {
  const [evaluation, setEvaluation] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMLEvaluation()
      .then(setEvaluation)
      .catch(() => setError("Failed to load ML evaluation data."));
  }, []);

  if (error) return <p>{error}</p>;

  if (!evaluation) return <p>Loading ML evaluation...</p>;

  return (
    <div className="page-content">
      <h2>ML Model Evaluation</h2>

      <p>Performance evaluation using synthetic transaction test data.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Accuracy</h3>
          <h2>{evaluation.accuracy}%</h2>
        </div>

        <div className="stat-card">
          <h3>Precision</h3>
          <h2>{evaluation.precision}%</h2>
        </div>

        <div className="stat-card">
          <h3>Recall</h3>
          <h2>{evaluation.recall}%</h2>
        </div>

        <div className="stat-card">
          <h3>F1 Score</h3>
          <h2>{evaluation.f1_score}%</h2>
        </div>
      </div>

      <div className="stat-card">
        <h3>Test Dataset</h3>
        <p>Total samples: {evaluation.total_samples}</p>
        <p>Normal: {evaluation.normal_samples}</p>
        <p>Suspicious: {evaluation.suspicious_samples}</p>
      </div>

      <div className="stat-card">
        <h3>Confusion Matrix</h3>

        <table>
          <thead>
            <tr>
              <th></th>
              <th>Predicted Normal</th>
              <th>Predicted Suspicious</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <th>Actual Normal</th>
              <td>{evaluation.confusion_matrix[0][0]}</td>
              <td>{evaluation.confusion_matrix[0][1]}</td>
            </tr>

            <tr>
              <th>Actual Suspicious</th>
              <td>{evaluation.confusion_matrix[1][0]}</td>
              <td>{evaluation.confusion_matrix[1][1]}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="stat-card">
        <h3>Pattern-wise Detection</h3>

        <table>
          <thead>
            <tr>
              <th>Pattern</th>
              <th>Detected</th>
              <th>Total</th>
              <th>Detection Rate</th>
            </tr>
          </thead>

          <tbody>
            {evaluation.pattern_results.map((item: any) => (
              <tr key={item.pattern}>
                <td>{item.pattern}</td>
                <td>{item.detected}</td>
                <td>{item.total}</td>
                <td>{item.detection_rate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Note: These results are based on synthetic test data and do not
        represent real-world UPI fraud detection performance.
      </p>
    </div>
  );
}

export default MLEvaluation;
