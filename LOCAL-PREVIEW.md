# Previewing the site on your own computer

This runs a private copy of the website on your Mac, so you can see changes before
uploading them to GitHub. Nobody else can see it, and it never changes the live site.

## One-time setup
1. Install Node.js: go to https://nodejs.org, download the "LTS" version for macOS, and
   open the downloaded file to install it.
2. Install GitHub Desktop: https://desktop.github.com, sign in with your GitHub account,
   then choose File > Clone Repository > gracebenz/lb-website. It is saved in
   Documents/GitHub/lb-website.

## Each time you want to preview
1. In GitHub Desktop, click "Fetch origin" (then "Pull origin" if it appears) to get the latest version.
2. Open the Terminal app and type (or paste), then press Return:
       cd ~/Documents/GitHub/lb-website && npm install && npm run dev
3. When it says "Ready", open http://localhost:3000 in your browser.
4. Leave Terminal open while you look. Changes to files show up in the browser by themselves.
5. To stop it, click the Terminal window and press Control + C.

## Good to know
- The preview uses the backup copy of your content (app/backup-data.json), which updates
  itself every day, so it matches the live site. It never connects to the real database.
- The admin page shows a "Can't reach the database" note in the preview. That is expected:
  editing content still happens on the live site's admin page.
