import React, { useEffect, useState } from "react";
import { database, auth } from "../../../API/firebase";
import UploadFile from "../../UploadFile";

const HomeComponent = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFiles = async () => {
    try {
      setLoading(true);

      if (!auth.currentUser) {
        setFiles([]);
        return;
      }

      const snapshot = await database.files.get();

      const userFiles = [];

      snapshot.forEach((doc) => {
        const data = doc.data();

        // Support both field names used in your project
        const owner = data.createdBy || data.createBy;

        if (owner === auth.currentUser.uid) {
          userFiles.push({
            id: doc.id,
            ...data,
          });
        }
      });

      setFiles(userFiles);
    } catch (error) {
      console.error("Error loading files:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      
      {/* Upload section */}
      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto 50px auto",
        }}
      >
        <UploadFile />
      </div>

      {/* Uploaded files */}
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{ marginBottom: "25px" }}>
          My Uploaded Files
        </h2>

        {loading ? (
          <p>Loading files...</p>
        ) : files.length === 0 ? (
          <p>No files uploaded yet.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "20px",
            }}
          >
            {files.map((file) => (
              <div
                key={file.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "20px",
                  background: "#fff",
                  boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
                }}
              >
                <h5
                  style={{
                    wordBreak: "break-word",
                    marginBottom: "15px",
                  }}
                >
                  {file.name}
                </h5>

                <p
                  style={{
                    fontSize: "13px",
                    color: "#777",
                    wordBreak: "break-word",
                  }}
                >
                  {file.url}
                </p>

                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{
                    width: "100%",
                    marginTop: "10px",
                  }}
                >
                  Open File
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeComponent;