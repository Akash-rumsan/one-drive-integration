export interface OneDriveItem {
  id: string;
  name: string;
  size: number;
  createdAt: string;
  modifiedAt: string;
  isFolder: boolean;
  webUrl: string;
  downloadUrl?: string;
  mimeType?: string;
}
