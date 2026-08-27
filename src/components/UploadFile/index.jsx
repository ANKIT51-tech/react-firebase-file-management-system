import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { database, auth } from "../../API/firebase";

const UploadFile = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const CLOUD_NAME = "ghalpnvv";
  const UPLOAD_PRESET = "my_unsigned_preset";

  const { folderId } = useParams();
  const { currentFolder } = useSelector(
    (state) => state.filefolders || {}
  );

  const handleUpload = async (e) => {
    e.preventDefault();

    console.log("UPLOAD BUTTON CLICKED");

    if (!file) {
      console.log("NO FILE SELECTED");
      toast.error("Please select a file first!");
      return;
    }

    if (!auth || !auth.currentUser) {
      console.error("USER NOT LOGGED IN");
      toast.error("Please login again!");
      return;
    }

    try {
      setUploading(true);

      console.log("Selected file:", file.name);
      console.log("Uploading to Cloudinary...");

      // 1. Upload to Cloudinary
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);

      const cloudinaryResponse = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
        formData
      );

      const uploadedUrl = cloudinaryResponse.data.secure_url;

      console.log("Cloudinary upload successful!");
      console.log("Cloudinary URL:", uploadedUrl);

      // 2. Get current user's ID
      const userId = auth.currentUser.uid;

      // 3. Determine parent folder
      const parent =
        folderId ||
        (currentFolder && currentFolder.id) ||
        "root";

      console.log("Saving file to Firestore...");
      console.log("User ID:", userId);
      console.log("Parent:", parent);

      // 4. Save file information in Firestore
      const firestoreData = {
        name: file.name,
        url: uploadedUrl,
        createdAt: new Date(),
        createdBy: userId,
        parent: parent,
        path: [],
      };

      const docRef = await database.files.add(firestoreData);

      console.log(
        "Firestore save successful! Document ID:",
        docRef.id
      );

      // 5. Success
      toast.success("File uploaded successfully!");

      setFile(null);

      // Refresh dashboard
      setTimeout(() => {
        window.location.reload();
      }, 1000);

    } catch (error) {
      console.error("========== UPLOAD ERROR ==========");
      console.error(error);
      console.error("Message:", error.message);
      console.error("Response:", error.response?.data);
      console.error("=================================");

      toast.error("Upload failed! Check console.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-3">
      <h5>Upload File</h5>

      <form onSubmit={handleUpload}>
        <input
          type="file"
          className="form-control mb-3"
          onChange={(e) => {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            console.log(
              "File selected:",
              selectedFile ? selectedFile.name : "none"
            );
          }}
        />

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload File"}
        </button>
      </form>
    </div>
  );
};

export default UploadFile;