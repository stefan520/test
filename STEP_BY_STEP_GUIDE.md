# 🌟 Step-by-Step GitHub Guide for Beginners (Website Edition)

> **Welcome!** This guide will take you from zero to having your own website live on the internet!

---

## 📋 Table of Contents

1. [Before You Start](#1-before-you-start)
2. [Setting Up GitHub](#2-setting-up-github)
3. [Creating Your Website](#3-creating-your-website)
4. [Going Live on the Internet!](#4-going-live-on-the-internet)
5. [Making Changes](#5-making-changes)
6. [Understanding What Happened](#6-understanding-what-happened)

---

## 1. Before You Start

### What You'll Need

1. **A GitHub account** - [Sign up here](https://github.com/signup) (it's free!)

2. **Git installed** - [Download here](https://git-scm.com/downloads)
   - Check if it's installed: open terminal/command prompt and type: `git --version`
   - You should see something like: `git version 2.40.0`

3. **A code editor** - [VS Code](https://code.visualstudio.com/) (recommended for beginners)

### What You'll Learn

By the end of this guide, you'll have:
- ✅ Your own website on the internet
- ✅ A GitHub repository with your code
- ✅ Understanding of how websites work
- ✅ Skills to update your site anytime

---

## 2. Setting Up GitHub

### Step 2.1: Create a New Repository

1. Go to [github.com](https://github.com) and log in
2. Click the **+** button (top right) → **New repository**
3. Fill in:
   - **Repository name**: `my-website` (or any name)
   - **Description**: "My first website using GitHub Pages"
   - Select **Public** (free!)
   - ✅ Check **Add a README file**
   - Click **Create repository**

🎉 **You created your first repository!**

### Step 2.2: Clone Your Repository

**"Clone" means download a copy to your computer.**

1. On your repo page, click the green **<> Code** button
2. Copy the URL (looks like: `https://github.com/YOUR_USERNAME/my-website.git`)

3. Open terminal/command prompt:
   - Windows: `Win + R` → type `cmd` → Enter
   - Mac: `Cmd + Space` → type `terminal` → Enter

4. Navigate to where you want to save your project:
```bash
# Windows
cd C:\Users\YourName\Documents

# Mac
cd ~/Documents
```

5. Clone it:
```bash
git clone https://github.com/YOUR_USERNAME/my-website.git
```

6. Enter the folder:
```bash
cd my-website
```

✅ **You now have your repository on your computer!**

---

## 3. Creating Your Website

### Step 3.1: Create Your First Webpage

1. Open VS Code
2. Click **File** → **Open Folder**
3. Select your `my-website` folder
4. Create a new file: **New File** → name it `index.html`

5. Copy this simple HTML into `index.html`:

```html
<!DOCTYPE html>
<html>
<head>
    <title>My First Website</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first website hosted on GitHub Pages!</p>
</body>
</html>
```

6. Save the file (`Ctrl + S` or `Cmd + S`)

### Step 3.2: See It Locally (Optional)

To see your website before putting it online:

1. Find your `index.html` file in your computer's file explorer
2. Double-click it
3. It should open in your browser!

---

## 4. Going Live on the Internet!

### Step 4.1: Commit Your Changes

```bash
# Check what changed
git status

# Add your new file
git add index.html

# Save (commit) the changes
git commit -m "Add my first webpage"

# Upload to GitHub
git push origin main
```

### Step 4.2: Enable GitHub Pages

This is the magic step that puts your site on the internet!

1. Go to your repository on GitHub
2. Click **Settings** (tab at the top)
3. Click **Pages** (in the left sidebar)
4. Under "Source", select **Deploy from a branch**
5. Select branch: `main`, folder: `/ (root)`
6. Click **Save**

### Step 4.3: Wait and Celebrate! 🎉

- GitHub will build your site (takes 1-5 minutes)
- Refresh the Pages settings page
- You'll see a green banner with your website URL!
- It looks like: `https://YOUR_USERNAME.github.io/my-website`

**Click the link - YOUR WEBSITE IS LIVE ON THE INTERNET!** 🚀

---

## 5. Making Changes

### The Workflow (You'll Do This Forever!)

Every time you want to update your site:

```bash
# 1. Make changes to your files in VS Code

# 2. Check what changed
git status

# 3. Add the changes
git add .

# 4. Commit (save) with a message
git commit -m "Description of what I changed"

# 5. Push to GitHub
git push origin main

# 6. Wait 1-2 minutes for GitHub Pages to update
# 7. Refresh your website to see changes!
```

### Exercise: Add Some Style

1. Create a new file: `css/style.css`
2. Add this:
```css
body {
    font-family: Arial, sans-serif;
    background-color: lightblue;
    text-align: center;
    padding: 50px;
}

h1 {
    color: darkblue;
}
```
3. Link it in your HTML by adding this line inside `<head>`:
```html
<link rel="stylesheet" href="css/style.css">
```

4. Save, commit, and push:
```bash
git add .
git commit -m "Add styling to website"
git push origin main
```

5. Wait a minute and refresh your live site!

---

## 6. Understanding What Happened

### What is GitHub Pages?

GitHub Pages is a **free hosting service** from GitHub. It takes your HTML/CSS/JS files and puts them on the internet for everyone to see!

### How It All Works

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  Your        │────▶│   GitHub     │────▶│   GitHub     │
│  Computer    │ git │ Repository   │     │   Pages      │
│              │push │              │auto │   (LIVE!)    │
│  index.html  │────▶│  index.html  │────▶│  index.html  │
│  style.css   │     │  style.css   │     │  style.css   │
└──────────────┘     └──────────────┘     └──────────────┘
                                                    │
                                                    ▼
                                           https://you.github.io
```

### The Files You Have

| File/Folder | Purpose |
|-------------|---------|
| `index.html` | The main webpage (required!) |
| `css/` | Folder for styling files |
| `js/` | Folder for JavaScript (interactivity) |
| `images/` | Folder for pictures (create if needed) |

---

## 🎯 Next Steps

Now that your site is live:

1. **Customize it!** Change colors, text, add your name
2. **Add more pages** like `about.html`, `contact.html`
3. **Add images** to make it personal
4. **Learn more HTML/CSS** at [W3Schools](https://www.w3schools.com/)
5. **Check out this training project** for more features!

---

## 🆘 Troubleshooting

### "Page not found" error
- Make sure your main file is named exactly `index.html`
- Check that GitHub Pages is enabled in Settings
- Wait 2-3 minutes after pushing changes

### Changes not showing up
- Clear your browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Make sure you pushed to the right branch (main)
- Check GitHub Actions tab for any errors

### "git is not recognized"
- Git isn't installed or not in PATH
- Reinstall Git and check "Add to PATH" option

---

**You did it! Your website is now live for the world to see!** 🌟
