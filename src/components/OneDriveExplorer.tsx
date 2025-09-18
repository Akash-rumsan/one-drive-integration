import { useState, useEffect } from 'react';
import { useSession, signIn } from 'next-auth/react';

export default function OneDriveExplorer() {
  const { data: session, status } = useSession();
  type FileItem = {
    id: string;
    name: string;
    isFolder: boolean;
    mimeType?: string;
    size?: number;
    downloadUrl?: string;
  };

  const [files, setFiles] = useState<FileItem[]>([]);
  const [currentFolder, setCurrentFolder] = useState('root');
  const [loading, setLoading] = useState(false);

  const fetchFolderContents = async (folderId = 'root') => {
    setLoading(true);
    try {
      const response = await fetch(`/api/onedrive/folder/${folderId}`);
      const data = await response.json();
      setFiles(data);
      setCurrentFolder(folderId);
    } catch (error) {
      console.error('Error fetching folder contents:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session) {
      fetchFolderContents();
    }
  }, [session]);

  if (status === 'loading') return <p>Loading...</p>;
  if (!session) {
    return (
      <div>
        <p>Sign in to access OneDrive</p>
        <button onClick={() => signIn('azure-ad')} className='cursor-pointer border-2 rounded-md p-2'>Sign in with Microsoft</button>
      </div>
    );
  }

  return (
    <div className="onedrive-explorer">
      <h2>OneDrive Files</h2>
      
      {loading && <p>Loading...</p>}
      
      <div className="file-list">
        {files && files?.map(file => (
          <div key={file.id} className="file-item">
            <div className="file-info">
              <strong>{file.name}</strong>
              {file.isFolder ? (
                <button onClick={() => fetchFolderContents(file.id)}>
                  📁 Open Folder
                </button>
              ) : (
                <span>
                  📄 {file.mimeType} {file.size !== undefined ? `(${(file.size / 1024).toFixed(2)} KB)` : ''}
                </span>
              )}
            </div>
            {!file.isFolder && file.downloadUrl && (
              <a href={file.downloadUrl} target="_blank" rel="noopener noreferrer">
                Download
              </a>
            )}
          </div>
        ))}
      </div>

      {currentFolder !== 'root' && (
        <button onClick={() => fetchFolderContents('root')}>
          Back to Root
        </button>
      )}
    </div>
  );
}