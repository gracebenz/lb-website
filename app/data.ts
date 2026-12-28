// Backup copy of the site's content.
//
// The Written Works and Visual Projects pages normally load from the database.
// If the database can't be reached, they show this backup instead, so visitors never see an empty page.
//
// The backup itself lives in app/backup-data.json. It is refreshed automatically once a day
// from the live site by .github/workflows/update-backup.yml, so anything added or changed
// in the admin page appears here within a day. There's no need to edit it by hand.

import backup from "./backup-data.json";

type BackupItem = {
  title: string;
  subtitle: string | null;
  author: string | null;
  venue: string | null;
  date: string | null;
  description: string | null;
  href: string;
};

export const writtenWorks: BackupItem[] = backup.writtenWorks as BackupItem[];
export const visualProjects: BackupItem[] = backup.visualProjects as BackupItem[];
