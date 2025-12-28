# How to Save and Backup Your Project

## ✅ Your Files Are Already Saved!

**Good news!** Your project files are already saved on your computer at:
```
C:\Users\igorz\IP Project 5761\IP-Project\
```

When you edit files in VS Code and save them (Ctrl+S), they are automatically saved to your hard drive. The files won't disappear unless you manually delete them.

## 🔒 How to Backup Your Project

While your files are safe on your computer, it's a good idea to create backups. Here are your options:

### Option 1: Copy the Entire Folder (Easiest)

1. **Find your project folder:**
   - Go to: `C:\Users\igorz\IP Project 5761\IP-Project`
   
2. **Copy the entire folder:**
   - Right-click on the `IP-Project` folder
   - Select "Copy"
   - Paste it somewhere safe (like Desktop, Documents, or an external drive)
   - Or paste it to cloud storage like OneDrive, Google Drive, or Dropbox

### Option 2: Use Git (Recommended for Developers)

Git helps you:
- Track changes to your code
- Back up to GitHub/GitLab
- Share your project
- Keep a history of all changes

#### Setup Git Repository:

1. **Initialize Git (if not already done):**
   ```powershell
   git init
   ```

2. **Add all your files:**
   ```powershell
   git add .
   ```

3. **Create your first commit:**
   ```powershell
   git commit -m "Initial commit - Fitness Progress Tracker"
   ```

#### Backup to GitHub (Free):

1. Create a free account at https://github.com
2. Create a new repository on GitHub
3. Push your code:
   ```powershell
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### Option 3: ZIP Archive

1. Right-click on your `IP-Project` folder
2. Select "Send to" → "Compressed (zipped) folder"
3. Save the ZIP file somewhere safe
4. You can extract it later to restore your project

## 📁 What Files to Backup

You should backup:
- ✅ All `.ts`, `.html`, `.css` files (your code)
- ✅ `package.json`, `tsconfig.json`, `angular.json` (configuration)
- ✅ `db.json` (your data)
- ✅ `README.md`, `.gitignore` (documentation)

You DON'T need to backup:
- ❌ `node_modules/` folder (can be recreated with `npm install`)
- ❌ `.angular/` folder (temporary build files)

## 🚀 Quick Backup Checklist

Every time you finish working:

- [ ] Make sure all files are saved in VS Code (Ctrl+S)
- [ ] Copy the project folder to a safe location OR
- [ ] Make a Git commit: `git add .` then `git commit -m "Your changes"`
- [ ] If using GitHub, push your changes: `git push`

## 💡 Best Practice

**Recommended approach:**
1. Use Git for version control
2. Push to GitHub for cloud backup
3. Also keep a local copy on your computer

This way you have:
- ✅ Files on your computer
- ✅ Version history in Git
- ✅ Cloud backup on GitHub

## Your Project Location

Your project is currently at:
```
C:\Users\igorz\IP Project 5761\IP-Project
```

All your code files are already saved there and won't disappear!

