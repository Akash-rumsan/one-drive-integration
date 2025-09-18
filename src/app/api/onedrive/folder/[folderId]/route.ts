import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { OneDriveService } from "@/lib/onedriveService";
import { authOptions } from "../../../auth/[...nextauth]/route";

export async function GET(req: NextRequest, context: { params: Promise<{ folderId: string }> }) {
  const session = await getServerSession(authOptions);

  if (!session || !(session as any).accessToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  const { folderId } = await context.params; // ✅ await params
  const id = folderId || "root";

//   const folderId =  params.folderId || "root";
  const oneDriveService = new OneDriveService((session as any).accessToken);

  try {
    const folderContents = await oneDriveService.getFolderContents(id);
    return NextResponse.json(folderContents);
  } catch (error) {
    console.error("OneDrive API error:", error);
    return NextResponse.json({ error: "Failed to fetch folder contents" }, { status: 500 });
  }
}
