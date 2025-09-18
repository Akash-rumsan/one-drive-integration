import { OneDriveItem } from '../../types/onedrive';
import { getGraphClient } from './microsoftGraph';

export class OneDriveService {
  private graphClient;

  constructor(accessToken: string) {
    this.graphClient = getGraphClient(accessToken);
  }

  // Get folder contents (similar to Google Drive folder listing)
  async getFolderContents(folderId = 'root'): Promise<OneDriveItem[]> {
    try {
      const folderItems = await this.graphClient
        .api(`/me/drive/items/${folderId}/children`)
        .select('id,name,size,createdDateTime,lastModifiedDateTime,folder,file,webUrl,@microsoft.graph.downloadUrl')
        .get();

      return folderItems.value.map((item: any) => ({
        id: item.id,
        name: item.name,
        size: item.size,
        createdAt: item.createdDateTime,
        modifiedAt: item.lastModifiedDateTime,
        isFolder: !!item.folder,
        webUrl: item.webUrl,
        downloadUrl: item['@microsoft.graph.downloadUrl'],
        mimeType: item.file?.mimeType
      }));
    } catch (error) {
      console.error('Error fetching folder contents:', error);
      throw error;
    }
  }

  // Search files (similar to Google Drive search)
  async searchFiles(query: string) {
    try {
      const searchResults = await this.graphClient
        .api('/me/drive/root/search(q=\'' + query + '\')')
        .select('id,name,size,createdDateTime,lastModifiedDateTime,folder,file,webUrl,@microsoft.graph.downloadUrl')
        .get();

      return searchResults.value.map((item: any) => ({
        id: item.id,
        name: item.name,
        size: item.size,
        createdAt: item.createdDateTime,
        modifiedAt: item.lastModifiedDateTime,
        isFolder: !!item.folder,
        webUrl: item.webUrl,
        downloadUrl: item['@microsoft.graph.downloadUrl'],
        mimeType: item.file?.mimeType
      }));
    } catch (error) {
      console.error('Error searching files:', error);
      throw error;
    }
  }

  // Get file download URL
  async getFileDownloadUrl(fileId: string) {
    try {
      const file = await this.graphClient
        .api(`/me/drive/items/${fileId}`)
        .select('@microsoft.graph.downloadUrl')
        .get();

      return file['@microsoft.graph.downloadUrl'];
    } catch (error) {
      console.error('Error getting download URL:', error);
      throw error;
    }
  }

  // Get folder by path (similar to Google Drive folder access)
  async getFolderByPath(path: string) {
    try {
      const folder = await this.graphClient
        .api(`/me/drive/root:${path}`)
        .get();

      return {
        id: folder.id,
        name: folder.name,
        path: folder.parentReference?.path + '/' + folder.name
      };
    } catch (error) {
      console.error('Error getting folder by path:', error);
      throw error;
    }
  }
}
