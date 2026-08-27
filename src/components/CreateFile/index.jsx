import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useSelector, shallowEqual, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { addFileUser } from "../../redux/actionCreators/filefoldersActionCreators";

const UploadFile = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const CLOUD_NAME = "ghalpnvv"; 
  const UPLOAD_PRESET = "my_unsigned_preset"; 

  const { folderId } = useParams();
  
  const { userId, currentFolder } = useSelector(
    (state) => ({
      userId: state.auth.userId,
      currentFolder: state.filefolders.currentFolder,
    }),
    shallowEqual
  );

  const dispatch = useDispatch();

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      return toast.dark("Please select a file first!");
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      setUploading(true);

      // 1. Upload file to Cloudinary
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
        formData
      );

      const uploadedUrl = response.data.secure_url;
      const targetFolder = folderId || (currentFolder && currentFolder.docId) || "root";
      const targetPath = currentFolder && currentFolder.data ? [...currentFolder.data.path, { id: currentFolder.docId, name: currentFolder.data.name }] : [];

      // 2. Dispatch action using fileModel structure
      dispatch(
        addFileUser({
          uid: userId,
          parent: targetFolder,
          data: "",
          name: file.name,
          url: uploadedUrl,
          path: targetPath,
        })
      );

      setFile(null);
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      console.error("Upload error:", error);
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
          onChange={(e) => setFile(e.target.files[0])}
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