import { getUnusedFiles, type StoredFile } from "@/lib/storage";
import StorageAdmin from "./StorageAdmin";

export const dynamic = "force-dynamic";

export default async function StorageAdminPage() {
  let files: StoredFile[] = [];
  let dbError: string | null = null;
  try {
    files = await getUnusedFiles();
  } catch (err) {
    dbError = err instanceof Error ? err.message : "Unknown error";
  }
  return <StorageAdmin initialFiles={files} dbError={dbError} />;
}
