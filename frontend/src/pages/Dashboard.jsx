import { useEffect, useState, useRef } from "react";
import api from "../services/api";

const formatSize = (bytes) => {
  if (bytes === undefined || bytes === null || bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

function Dashboard({ user, token, onLogout, showToast }) {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [shareLink, setShareLink] = useState("");
  const [shareFileId, setShareFileId] = useState(null);
  const fileInputRef = useRef(null);

  const loadFiles = async () => {
    try {
      const res = await api.get("/api/files");
      setFiles(res.data);
    } catch (err) {
      console.error(err);
      showToast("Failed to load files", "error");
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      showToast("Please select a file first", "error");
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      await api.post("/api/files/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      showToast("File uploaded successfully", "success");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      loadFiles();
    } catch (err) {
      console.error(err);
      showToast("Failed to upload file", "error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = async (id, originalName) => {
    try {
      const res = await api.get(`/api/files/download/${id}`);
      window.open(res.data.downloadUrl, "_blank");
    } catch (err) {
      console.error(err);
      showToast("Failed to download file", "error");
    }
  };

  const handleDelete = async (id, originalName) => {
    if (!window.confirm(`Delete "${originalName}"?`)) return;

    try {
      await api.delete(`/api/files/${id}`);
      showToast("File deleted successfully", "success");
      loadFiles();
    } catch (err) {
      console.error(err);
      showToast("Failed to delete file", "error");
    }
  };

  const handleShare = async (id) => {
    try {
      const res = await api.post(`/api/files/share/${id}`);
      setShareLink(res.data.shareLink);
      setShareFileId(id);
    } catch (err) {
      console.error(err);
      showToast("Failed to generate share link", "error");
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareLink);
    showToast("Link copied to clipboard", "success");
  };

  const avatarSrc = user?.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "User")}&background=3b82f6&color=fff`;

  return (
    <div className="main-wrapper">
      
      {/* Top Header */}
      <header className="header">
        <div className="brand">Cloud Drive</div>
        <div className="user-profile">
          <img src={avatarSrc} alt={user?.name || "Profile"} className="user-photo" />
          <span className="user-displayname">{user?.name || "User"}</span>
          <button className="btn-logout" onClick={onLogout}>Sign Out</button>
        </div>
      </header>

      {/* Upload Box */}
      <section className="upload-section">
        <h2>Upload File</h2>
        <form onSubmit={handleUpload} className="upload-row">
          <div className="file-input-wrapper">
            <input 
              type="file" 
              ref={fileInputRef} 
              className="file-input" 
              onChange={(e) => setSelectedFile(e.target.files[0])}
            />
          </div>
          <button type="submit" className="btn-primary" disabled={isUploading || !selectedFile}>
            {isUploading ? "Uploading..." : "Upload"}
          </button>
        </form>
      </section>

      {/* Files Section */}
      <section className="files-section">
        <h2>My Files</h2>
        {files.length === 0 ? (
          <div className="empty-state">
            No files uploaded yet. Select a file above to get started.
          </div>
        ) : (
          <table className="files-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Size</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file) => (
                <tr key={file._id}>
                  <td className="file-name-cell">{file.originalName}</td>
                  <td>{formatSize(file.size)}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-action" onClick={() => handleDownload(file._id, file.originalName)}>Download</button>
                      <button className="btn-action" onClick={() => handleShare(file._id)}>Share</button>
                      <button className="btn-action btn-delete" onClick={() => handleDelete(file._id, file.originalName)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Simple Share Modal */}
      {shareFileId && (
        <div className="modal-overlay" onClick={() => setShareFileId(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Share File</h3>
              <button className="btn-close" onClick={() => setShareFileId(null)}>&times;</button>
            </div>
            <div className="modal-body">
              <p>Anyone with this link can view and download this file:</p>
              <div className="share-link-wrapper">
                <input 
                  type="text" 
                  className="share-link-input" 
                  value={shareLink} 
                  readOnly 
                  onClick={(e) => e.target.select()}
                />
                <button className="btn-copy" onClick={copyShareLink}>Copy</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;