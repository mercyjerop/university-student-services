import { useState } from "react";

function DocumentRequest() {
  const [formData, setFormData] = useState({
    regNumber: "",
    documentType: "",
    copies: "1",
    collectionMethod: "",
  });

  const [request, setRequest] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const totalCost = Number(formData.copies) * 200;

  const handleSubmit = (e) => {
    e.preventDefault();

    setRequest({
      ...formData,
      totalCost,
    });
  };

  const resetForm = () => {
    setFormData({
      regNumber: "",
      documentType: "",
      copies: "1",
      collectionMethod: "",
    });
    setRequest(null);
  };

  return (
    <div className="form-container">
      <div className="form-heading">
        <span className="form-icon">📄</span>
        <div>
          <h2>Academic Document Request</h2>
          <p>Request your academic documents online.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <label>Registration Number</label>
        <input name="regNumber" value={formData.regNumber}
          onChange={handleChange} placeholder="Enter registration number" required />

        <label>Document Type</label>

        <div className="radio-group">
          {["Academic Transcript", "Recommendation Letter", "Student Status Letter"].map(type => (
            <label className="radio-option" key={type}>
              <input type="radio" name="documentType" value={type}
                checked={formData.documentType === type}
                onChange={handleChange} required />
              {type}
            </label>
          ))}
        </div>

        <label>Number of Copies</label>
        <input type="number" name="copies" min="1" max="20"
          value={formData.copies} onChange={handleChange} required />

        <label>Collection Method</label>
        <select name="collectionMethod" value={formData.collectionMethod}
          onChange={handleChange} required>
          <option value="">Select collection method</option>
          <option value="Physical Collection">Physical Collection</option>
          <option value="Email">Email</option>
        </select>

        <div className="cost-display">
          <span>Cost per copy: KSh 200</span>
          <strong>Total: KSh {totalCost.toLocaleString()}</strong>
        </div>

        <button className="primary-btn" type="submit">
          Request Document
        </button>
      </form>

      {request && (
        <div className="result-box">
          <h3>Document Request Submitted!</h3>
          <p><strong>Registration:</strong> {request.regNumber}</p>
          <p><strong>Document:</strong> {request.documentType}</p>
          <p><strong>Copies:</strong> {request.copies}</p>
          <p><strong>Collection:</strong> {request.collectionMethod}</p>
          <p><strong>Total Cost:</strong> KSh {request.totalCost.toLocaleString()}</p>
          <button className="secondary-btn" onClick={resetForm}>
            Make Another Request
          </button>
        </div>
      )}
    </div>
  );
}

export default DocumentRequest;