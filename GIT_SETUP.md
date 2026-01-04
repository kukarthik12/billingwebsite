# Git Repository Setup Instructions

## Step 1: Install Git (if not already installed)

1. Download Git for Windows from: https://git-scm.com/download/win
2. Run the installer and follow the setup wizard
3. Restart your terminal/command prompt after installation

## Step 2: Initialize Git Repository

Open PowerShell or Command Prompt in your project folder and run:

```bash
cd "C:\Users\kukar\Desktop\Billing website"
git init
```

## Step 3: Configure Git (First time only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 4: Add Files to Git

```bash
git add .
```

## Step 5: Make Initial Commit

```bash
git commit -m "Initial commit: Restaurant Billing System"
```

## Step 6: (Optional) Add Remote Repository

If you have a GitHub/GitLab/Bitbucket account:

### For GitHub:
1. Create a new repository on GitHub (don't initialize with README)
2. Copy the repository URL
3. Run:
```bash
git remote add origin https://github.com/yourusername/your-repo-name.git
git branch -M main
git push -u origin main
```

### For GitLab:
```bash
git remote add origin https://gitlab.com/yourusername/your-repo-name.git
git branch -M main
git push -u origin main
```

## Quick Commands Reference

```bash
# Check status
git status

# Add specific file
git add filename.html

# Commit changes
git commit -m "Description of changes"

# View commit history
git log

# Push to remote
git push

# Pull from remote
git pull
```

## Current Project Files

Your project includes:
- `index.html` - Main billing interface
- `menu-management.html` - Menu management page
- `sales-report.html` - Sales report page
- `script.js` - Main JavaScript file
- `menu-management.js` - Menu management JavaScript
- `sales-report.js` - Sales report JavaScript
- `styles.css` - Stylesheet
- `README.md` - Project documentation
- `images/` - Images folder

All files are ready to be committed to git!

