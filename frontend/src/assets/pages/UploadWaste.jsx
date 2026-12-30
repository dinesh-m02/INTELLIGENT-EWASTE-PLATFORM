
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Recycle,
  Upload,
  Image as ImageIcon,
  Trash2,
  ArrowLeft,
  ScanSearch,
  FileImage,
  CheckCircle
} from "lucide-react";

function UploadWaste() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!selectedFile) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedFile]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setMessage("");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select an image file.");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Only JPG, JPEG and PNG images are supported.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    setSelectedFile(file);
  };

  const handleRemove = () => {
    setSelectedFile(null);
    setPreview("");
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setMessage("Please upload an e-waste image first.");
      return;
    }

    setMessage(
      "Image selected successfully! AI detection will be connected in the next module."
    );
  };

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <Recycle size={30} />
          <span>EcoRecover</span>
        </div>

        <Link to="/dashboard" style={styles.backButton}>
          <ArrowLeft size={18} />
          Dashboard
        </Link>
      </header>

      {/* MAIN CONTENT */}
      <main style={styles.main}>

        <div style={styles.heading}>
          <span style={styles.tag}>SMART E-WASTE MANAGEMENT</span>
          <h1>Upload Electronic Waste</h1>
          <p>
            Upload an image of your discarded electronic device.
            Our platform will prepare it for intelligent component detection.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={styles.uploadCard}>

          <div style={styles.cardTitle}>
            <Upload size={23} color="#4ade80" />
            <h2>Upload Your Image</h2>
          </div>

          {!preview ? (
            <label style={styles.dropArea}>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />

              <div style={styles.uploadIcon}>
                <ImageIcon size={38} />
              </div>

              <h3>Choose an E-Waste Image</h3>

              <p>
                Click here to browse images from your computer.
              </p>

              <span style={styles.browseButton}>
                <Upload size={17} />
                Browse Files
              </span>

              <small>Supported formats: JPG, JPEG, PNG</small>
              <small>Maximum image size: 5 MB</small>
            </label>
          ) : (
            <div style={styles.previewArea}>
              <img
                src={preview}
                alt="Selected electronic waste"
                style={styles.previewImage}
              />

              <div style={styles.fileDetails}>
                <FileImage size={22} color="#4ade80" />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong>{selectedFile.name}</strong>
                  <small>
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </small>
                </div>

                <CheckCircle size={22} color="#4ade80" />
              </div>

              <button
                type="button"
                onClick={handleRemove}
                style={styles.removeButton}
              >
                <Trash2 size={17} />
                Remove Image
              </button>

              <label style={styles.changeButton}>
                Change Image
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />
              </label>
            </div>
          )}

          {message && (
            <div style={styles.message}>
              {message}
            </div>
          )}

          <button type="submit" style={styles.submitButton}>
            <ScanSearch size={19} />
            Prepare for AI Detection
          </button>

          <p style={styles.note}>
            Note: AI detection and backend image storage will be implemented
            in later development steps.
          </p>

        </form>

        {/* GUIDELINES */}
        <section style={styles.guidelines}>
          <h2>Image Upload Guidelines</h2>

          <div style={styles.guidelineGrid}>
            <div style={styles.guidelineCard}>
              <CheckCircle color="#4ade80" size={25} />
              <h3>Clear Image</h3>
              <p>Upload a sharp image with good lighting.</p>
            </div>

            <div style={styles.guidelineCard}>
              <CheckCircle color="#4ade80" size={25} />
              <h3>Show Components</h3>
              <p>Make electronic parts clearly visible.</p>
            </div>

            <div style={styles.guidelineCard}>
              <CheckCircle color="#4ade80" size={25} />
              <h3>Supported Format</h3>
              <p>Use JPG, JPEG or PNG image formats.</p>
            </div>
          </div>
        </section>

      </main>

      <footer style={styles.footer}>
        © 2026 EcoRecover | Intelligent E-Waste Component Recovery Platform
      </footer>

    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#071b16",
    color: "#f0fdf4",
    fontFamily: "Arial, sans-serif"
  },

  header: {
    background: "#102a21",
    padding: "20px 7%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    borderBottom: "1px solid #234b36"
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#4ade80",
    fontSize: "23px",
    fontWeight: "bold"
  },

  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#4ade80",
    textDecoration: "none"
  },

  main: {
    maxWidth: "1000px",
    width: "90%",
    margin: "auto",
    padding: "45px 0"
  },

  heading: {
    textAlign: "center",
    marginBottom: "35px"
  },

  tag: {
    color: "#4ade80",
    fontSize: "12px",
    letterSpacing: "2px",
    fontWeight: "bold"
  },

  uploadCard: {
    background: "#102a21",
    padding: "30px",
    borderRadius: "16px",
    border: "1px solid #234b36"
  },

  cardTitle: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "25px"
  },

  dropArea: {
    border: "2px dashed #3d7651",
    borderRadius: "13px",
    minHeight: "300px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    background: "#0b241a",
    padding: "25px",
    textAlign: "center"
  },

  uploadIcon: {
    color: "#4ade80",
    background: "#17452d",
    padding: "20px",
    borderRadius: "50%"
  },

  browseButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#22c55e",
    color: "#052e16",
    padding: "12px 20px",
    borderRadius: "8px",
    fontWeight: "bold"
  },

  previewArea: {
    textAlign: "center"
  },

  previewImage: {
    width: "100%",
    maxHeight: "350px",
    objectFit: "contain",
    background: "#071b16",
    borderRadius: "12px"
  },

  fileDetails: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textAlign: "left",
    background: "#173b2b",
    padding: "15px",
    borderRadius: "9px",
    marginTop: "15px"
  },

  removeButton: {
    margin: "15px 8px",
    background: "#7f1d1d",
    color: "white",
    padding: "11px 15px",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },

  changeButton: {
    display: "inline-block",
    background: "#1d4932",
    color: "#4ade80",
    padding: "11px 15px",
    borderRadius: "7px",
    cursor: "pointer"
  },

  message: {
    background: "#173b2b",
    color: "#a7f3d0",
    padding: "14px",
    borderRadius: "8px",
    marginTop: "20px",
    lineHeight: "1.5"
  },

  submitButton: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    background: "#22c55e",
    color: "#052e16",
    padding: "15px",
    border: "none",
    borderRadius: "9px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "25px"
  },

  note: {
    color: "#91a99a",
    fontSize: "12px",
    textAlign: "center",
    marginTop: "15px"
  },

  guidelines: {
    marginTop: "40px"
  },

  guidelineGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
    marginTop: "20px"
  },

  guidelineCard: {
    background: "#102a21",
    padding: "22px",
    borderRadius: "12px",
    border: "1px solid #234b36"
  },

  footer: {
    textAlign: "center",
    color: "#829b8c",
    padding: "25px",
    fontSize: "12px"
  }
};

export default UploadWaste;
