import React, { useState } from "react";
import { FaUpload } from "react-icons/fa";
import "./UploadEmailList.css";


function UploadEmailList() {
  const [name, setName] = useState("");
  const [file, setFile] = useState(null);

  return (
    <div className="p-4 upload-page">

      {/* Breadcrumb */}
      <div className="d-flex align-items-center gap-2 mb-3 text-muted small">
        <span>Email Lists</span>
        <span>/</span>
        <span className="fw-semibold text-dark">Upload Email List</span>
      </div>

      {/* Page Title */}
      <h3 className="fw-bold">Upload Email List</h3>
      <p className="text-muted">Import contacts from CSV file</p>

      <hr className="my-4" />

      <div className="row">

        {/* LEFT SIDE FORM */}
        <div className="col-md-8">

          {/* List Information Card */}
          <div className="box p-4 mb-4">
            <h5 className="fw-bold mb-3">List Information</h5>

            {/* List Name */}
            <label className="form-label fw-semibold">List Name</label>
            <input
              type="text"
              className="form-control big-input"
              placeholder="Enter list name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            {name.length > 2 && (
              <p className="text-success small mt-1">✓ Looks good</p>
            )}

            {/* Description */}
            <label className="form-label fw-semibold mt-3">
              Description (Optional)
            </label>
            <textarea
              className="form-control"
              placeholder="Describe the purpose of this list..."
              rows={3}
            ></textarea>
          </div>

          {/* Upload CSV File Card */}
          <div className="box p-4 mb-4">
            <h5 className="fw-bold mb-3">Upload CSV File</h5>

            <label className="upload-box w-100">
              <div className="upload-content">
                <FaUpload size={28} className="mb-2" />
                <p className="fw-semibold">Click to upload</p>
                <p className="text-muted small">
                  or drag and drop your CSV file
                </p>
                <p className="text-muted small">
                  🔒 Secure • 📦 Max 10MB • 📄 CSV only
                </p>
              </div>

              <input
                type="file"
                accept=".csv"
                className="d-none"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>
          </div>

          {/* CSV Tips */}
          <div className="alert alert-light border small">
            <strong>CSV Format Tips:</strong> Ensure your CSV has headers in the first row. 
            Common columns: Email, First Name, Last Name, Company, Title, Phone, Address, 
            City, State, Country. Quoted fields and embedded commas are supported.
          </div>

          {/* Continue Button */}
          <button className="btn btn-primary btn-lg w-100 mt-3">
            Continue to Field Mapping →
          </button>
        </div>

        {/* RIGHT SIDE PREVIEW */}
        <div className="col-md-4">
          <div className="box p-4">
            <h5 className="fw-bold mb-3">Preview</h5>
            <p className="text-muted small">Live preview of your data</p>

            {/* Empty Preview Box */}
            <div className="preview-empty text-center mt-4">
              <FaUpload size={40} className="text-muted mb-3 opacity-50" />
              <p className="fw-semibold">No data yet</p>
              <p className="text-muted small">
                Upload a CSV file to see preview
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default UploadEmailList;
