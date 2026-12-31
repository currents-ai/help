

-------
# Writing docs

Read [STYLE.md](STYLE.md) first. `docs-release.json` names the last ACME.BOT release these pages describe.

-------
# Docs sections and themes

| To change | Edit |
|---|---|
| Which sections exist, their menu names, home page cards and themes | `sections.ts` |
| A theme's colours, fonts, text size, corners and line thickness | `src/css/themes/<name>.css` |
| How articles look in every theme | `src/css/article.css` |
| Top menu, side menu, page contents and footer styles | `src/css/layout.css` |
| Cards, buttons and walkthrough steps | `src/css/components.css` |
| Home page | `src/pages/index.tsx` and `src/css/home.css` |

**Add a section:** make a folder with an `index.md` (`slug: /`), then add an entry to `sections.ts`. The menu, footer and home page card follow.

**Add a theme:** copy a file in `src/css/themes/`, change the name in its selectors, import it in `src/css/custom.css`, and add the name to `Theme` in `sections.ts`.

**In any `.md` page:** `### 1. Title` becomes a numbered step. A list of `- **Time:** ...` items right after the first paragraph becomes a summary box. `<SectionCards />` lists the section's pages.

**Search** is built into the site, and new pages are added to it at each build. It finds nothing under `npm start`; to try it, run `npm run build` and `npm run serve`.

If a new file in `src/theme/` has no effect, run `npm run clear` and restart.

-------
# Video to Documentation Workflow

Quick workflow to generate documentation from screen recordings using AI and ffmpeg.

## Prerequisites

```bash
# Install ffmpeg (one-time setup)
sudo apt-get install ffmpeg  # Linux
brew install ffmpeg          # macOS
```

## Complete Workflow (5 minutes)

### 1. Record Screen (2 min)
- Record your feature demo in MP4 format (1080p recommended)
- Go slowly, pause on important screens
- Save as `feature-name.mp4`

### 2. Generate Documentation with AI (2 min)

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Upload your video
3. Use this prompt (replace CATEGORY and FEATURE):

```
Analyze this screen recording and create step-by-step documentation in proper Markdown format.

Requirements:
- Title (# heading)
- Overview section (2-3 sentences)
- Steps section with:
  - Each step as ### heading
  - 2-3 sentences explaining the step
  - Image placeholder: ![Step description](/img/help/CATEGORY/FEATURE/step-X.png)
- At the end, add "## FFmpeg Commands" section with commands to extract each image

Add this snippet for docusaurus (can be used to customize title,slug, etc)
---
sidebar_position: 1
slug: /wordpress-application-password
title: Wordpress Apllication Password
---



IMPORTANT FOR TIMESTAMP SELECTION:
- Analyze the video carefully and identify the BEST representative frame for each step
- Choose timestamps where:
  - The UI is stable (not mid-transition or animation)
  - The important elements are clearly visible
  - Modal dialogs, dropdowns, or pop-ups are fully rendered
  - Mouse cursor highlights the relevant action area
  - Text/content is fully loaded (no loading spinners)
- Avoid frames during:
  - Page transitions or navigation
  - Loading states or animations
  - Blurry motion or rapid cursor movement
  - Partially rendered UI elements

Details:
CATEGORY: [connectors]
FEATURE: [wordpress-application-password]

Example: /img/help/connectors/wordpress-application-password/step-1.png (this will be the url in markdown ffpegoutput should be screenshots/step-x.png)

FFmpeg Command Format (use this exact format):
# 1. Create the output directory (if it doesn't exist)
mkdir -p screenshots

# 2. Define the input file variable
INPUT_FILE="input.mp4"

# 3. Extract screenshots sequentially (best visual frames selected)

# Step 1: [Step Description] (MM:SS)
ffmpeg -i "$INPUT_FILE" -ss MM:SS.000 -vframes 1 ./screenshots/step-1.png

# Step 2: [Step Description] (MM:SS)
ffmpeg -i "$INPUT_FILE" -ss MM:SS.000 -vframes 1 ./screenshots/step-2.png

we should be able copy the command and paste it in a file and execute the file to get all the images
```

4. Copy the generated markdown

### 3. Save Documentation (30 sec)

```bash
# Save the doc in appropriate folder
vim help/[CATEGORY]/[FEATURE].md
# Paste AI-generated content, save and quit
```

### 4. Extract Images (2 min)

```bash
# Create image directory
mkdir -p static/img/help/[CATEGORY]/[FEATURE]
cd static/img/help/[CATEGORY]/[FEATURE]

# Copy video here
cp ~/Videos/feature-name.mp4 ./input.mp4

# Run ffmpeg commands (AI generated these at the end of the doc)
# The AI will have selected the best frames, use the exact format below:

# 1. Create the output directory
mkdir -p screenshots

# 2. Define the input file variable
INPUT_FILE="input.mp4"

# 3. Extract screenshots (copy commands from AI-generated section)
# Example format:

# Step 1: Switch Task View to Table (00:11)
ffmpeg -i "$INPUT_FILE" -ss 00:11.000 -vframes 1 ./screenshots/step-1.png

# Step 2: Open the Completed Document (00:18)
ffmpeg -i "$INPUT_FILE" -ss 00:18.000 -vframes 1 ./screenshots/step-2.png

# Step 3: Enter the Diagram Editor (00:38)
ffmpeg -i "$INPUT_FILE" -ss 00:38.000 -vframes 1 ./screenshots/step-3.png

# ... continue for all steps, then move files to correct location
mv screenshots/*.png ./
rmdir screenshots
```

### 5. Test & Commit (30 sec)

```bash
# Test locally
npm start

# Commit
git add help/[CATEGORY]/[FEATURE].md
git add static/img/help/[CATEGORY]/[FEATURE]/
git commit -m "docs: add [feature name] guide"
git push
```

## Project Structure

```
help/
├── account/           → static/img/help/account/
├── reports/           → static/img/help/reports/
├── data-sources/      → static/img/help/data-sources/
├── guides/            → static/img/help/guides/
└── platform/          → static/img/help/platform/
```

**Markdown path:** `/img/help/category/feature/step-X.png`
**File location:** `static/img/help/category/feature/step-X.png`

## Helper Script (Optional)

For batch extraction, create `timestamps.txt`:
```
00:15 step-1.png
00:28 step-2.png
00:45 step-3.png
```

Then run:
```bash
bash .docs-workflow/extract-images.sh video.mp4 static/img/help/CATEGORY/FEATURE timestamps.txt
```

## Quick Tips

**Recording:**
- Use 1080p resolution
- Close unnecessary tabs
- Use professional demo data
- Keep video 5-10 minutes

**AI Prompt:**
- Always specify CATEGORY and FEATURE
- Mention if there are specific UI elements to focus on
- Ask for troubleshooting section if needed

**Images:**
- Extract at stable UI moments (not mid-animation)
- Re-extract with `-y` flag if timestamp is wrong: `ffmpeg -ss 00:00:17 -i input.mp4 -frames:v 1 -q:v 2 step-1.png -y`
- Optimize: `optipng -o2 *.png`

## FFmpeg Parameters

**Recommended command format:**
```bash
ffmpeg -i "$INPUT_FILE" -ss MM:SS.000 -vframes 1 ./screenshots/step-X.png
```

**Parameter explanation:**
- `-i "$INPUT_FILE"` - Input video file (using variable)
- `-ss MM:SS.000` - Timestamp to extract (seconds with milliseconds)
- `-vframes 1` - Extract exactly one video frame
- `./screenshots/step-X.png` - Output file path

**Optional parameters:**
- `-y` - Overwrite without asking (add at end of command)
- `-q:v 2` - Quality level (2=highest, 8=lowest, default is good)

## Troubleshooting

**Images not showing?**
- Path must start with `/img/` not `/static/img/`
- Check file exists: `ls static/img/help/category/feature/step-X.png`

**Wrong frame captured?**
- Adjust timestamp ±1-2 seconds and re-run with `-y`

**Large file sizes?**
- Use `optipng -o2 *.png` or lower quality: `-q:v 5`
