# Website of Dr Haider Hasan Jafri

Academic website for Dr Haider Hasan Jafri, Department of Physics, Aligarh Muslim University.
It is built with **Jekyll**, which **GitHub Pages** runs for free. You never build anything
yourself: you upload the files, and GitHub turns them into the website.

All the content (papers, students, talks, news, CV) lives in plain text files in `_data/`.
To update the site you edit those files. You never need to touch the HTML.

---

## 1. What is in this folder

```
jafri-website/
├── _config.yml            Site settings (website address)
├── _data/                 ← ALL CONTENT IS HERE
│   ├── profile.yml        Name, position, email, short bio, profile links, photo
│   ├── research.yml       The five research areas (text, equation, animation)
│   ├── publications.yml   Every paper (newest first)
│   ├── people.yml         Group: current students and PhD alumni
│   ├── talks.yml          Talks and lectures
│   ├── news.yml           "Latest" items on the home page
│   ├── cv.yml             Short CV on the CV page
│   └── navigation.yml     Menu items
├── index.html             Home page
├── research.html          Research page
├── publications.html      Publications page (with topic filter)
├── group.html             Group page
├── talks.html             Talks page
├── cv.html                CV page
├── 404.html               "Page not found" page
├── _layouts/default.html  The frame shared by every page
├── _includes/             Reusable pieces (menu, banner, footer, scholar card…)
└── assets/
    ├── css/style.css      Colours, fonts, layout, motif positions
    ├── js/motifs.js       The animated backgrounds (sandpile, Kuramoto, chimera…)
    ├── js/filter.js       Publication filter buttons
    ├── img/               Put profile.jpg here
    ├── cv/                Put cv.pdf here
    └── papers/            Put paper PDFs here (optional)
```

---

## 2. First-time upload (do this once)

Do these steps on Dr Jafri's own GitHub account, so that he owns the website.

### Step 1: Create or sign in to a GitHub account

1. Go to <https://github.com> and sign up, or sign in.
2. Note the **username**, because it becomes the website address. For example, the username
   `hhjafri` gives the website `https://hhjafri.github.io`.
   Everywhere below, replace `USERNAME` with this username.

### Step 2: Create the repository

1. Click **+** (top right) → **New repository**.
2. **Repository name:** type exactly `USERNAME.github.io` (with his real username).
3. Choose **Public**. Free GitHub Pages needs a public repository.
4. Do **not** tick "Add a README file". Leave everything else as it is.
5. Click **Create repository**.

### Step 3: Set the website address in `_config.yml`

Open `_config.yml` in any text editor (Notepad, TextEdit or VS Code) and change:

```yaml
url: "https://USERNAME.github.io"
baseurl: ""
```

Keep `baseurl: ""` when the repository is named `USERNAME.github.io`.
If you choose another repository name, for example `website`, the address becomes
`https://USERNAME.github.io/website`. In that case set `baseurl: "/website"`.

### Step 4: Upload the files. Choose ONE of the two ways below.

#### Way A: In the browser (easiest, no software needed)

1. Unzip `jafri-website.zip` on your computer.
2. On the new, empty repository page, click the link **"uploading an existing file"**.
3. Open the unzipped `jafri-website` folder. Select **everything inside it** (`_config.yml`,
   `_data`, `_includes`, `_layouts`, `assets`, `index.html` and the rest) and drag it all into the browser
   window. Drag the *contents* of the folder, not the `jafri-website` folder itself. If you drag
   the folder itself, the site ends up one level too deep and will not work.
4. Wait until every file is listed. Then, under "Commit changes", write a message such as
   `First version of the website`. Click **Commit changes**.

> Use Chrome, Edge or Firefox, which can upload whole folders. If a browser only accepts
> single files, use Way B.

#### Way B: With Git on the command line

1. Install Git from <https://git-scm.com/downloads>. On Windows, keep the default options.
   The default installer includes the Git Credential Manager, which handles sign-in.
2. Open a terminal (on Windows: **Git Bash**) and tell Git who you are. You only do this once
   per computer:
   ```bash
   git config --global user.name  "Haider Hasan Jafri"
   git config --global user.email "haiderjaf@gmail.com"
   ```
3. Go into the unzipped folder and push it:
   ```bash
   cd path/to/jafri-website
   git init
   git add .
   git commit -m "First version of the website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
   git push -u origin main
   ```
4. **Signing in:** on the first `git push`, a browser window usually opens. Sign in to GitHub
   and approve. If the terminal asks for a *password* instead, GitHub no longer accepts the
   account password there. Create a token instead:
   GitHub → profile picture → **Settings** → **Developer settings** → **Personal access tokens**
   → **Fine-grained tokens** → **Generate new token**. Give it access to this repository only,
   with **Contents: Read and write**. Paste the token when the terminal asks for the password.
   Never share the token or save it in the website files.

### Step 5: Switch on GitHub Pages

1. In the repository, open **Settings** → **Pages** (left menu).
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set **Branch** to **main** and the folder to **/ (root)**, then click **Save**.
4. Open the **Actions** tab. A job called **pages build and deployment** runs. Wait for the
   green tick, which takes 1–3 minutes.
5. Visit `https://USERNAME.github.io`. The site is live.

### Step 6: Let Quadir help maintain the site (optional)

Dr Jafri: **Settings** → **Collaborators** → **Add people** → type `QuaAbd` → **Add**.
Quadir then accepts the invitation from his email or GitHub notifications. After that, both of you
can update the site. Dr Jafri stays the owner.

### Step 7: Add the photo and the CV PDF

- **Photo:** upload a square photo to `assets/img/` as `profile.jpg`. Then, in
  `_data/profile.yml`, set `photo: "assets/img/profile.jpg"`.
- **CV:** upload a **public** version of the CV to `assets/cv/` as `cv.pdf`. Leave out the date
  of birth, mobile number and home address.

To upload into a folder in the browser: open the folder in the repository → **Add file** →
**Upload files**.

---

## 3. Updating the site later

Every change you **commit** (save) on GitHub rebuilds the site automatically within a few minutes.
There are two ways to make changes.

### Way A: Edit directly on github.com (good for small changes)

1. Open the file, for example `_data/publications.yml`.
2. Click the **pencil icon** (Edit this file).
3. Make the change. Then click **Commit changes…**, write a short message, and click
   **Commit changes** again.
4. Wait 1–3 minutes, then reload the site. Use Ctrl+F5 (Windows) or Cmd+Shift+R (Mac) to bypass
   the browser cache.

### Way B: Pull and push with Git (good for bigger changes, or editing offline)

**One time on each computer, download a copy of the repository:**

```bash
git clone https://github.com/USERNAME/USERNAME.github.io.git
cd USERNAME.github.io
```

**Every time you want to change something:**

```bash
git pull                              # 1. get the latest version first (always!)
# 2. edit the files in your editor
git status                            # 3. see which files changed
git add .                             # 4. stage all the changes
git commit -m "Add new PRE paper"     # 5. save them with a message
git push                              # 6. upload; the site rebuilds by itself
```

**If `git push` is rejected** ("Updates were rejected because the remote contains work…"),
someone changed the site on GitHub since your last pull. Run:

```bash
git pull
git push
```

**If `git pull` reports a conflict,** you and someone else edited the same lines. Open the file
it names and look for the conflict markers:

```
<<<<<<< HEAD
your version
=======
the version from GitHub
>>>>>>> ...
```

Keep the correct text and delete the three marker lines. Then run:

```bash
git add .
git commit -m "Resolve conflict"
git push
```

**Good habits**

- Always `git pull` before you start editing.
- Commit small, related changes together, with a clear message.
- Don't edit the same file on github.com and on your computer at the same time.

---

## 4. Common tasks

All of these are edits in `_data/`. Copy an existing block, paste it and change the text.
**Indent with spaces, never tabs**, and keep the same indentation as the block you copied.
Put text inside `"double quotes"`, especially when it contains a colon `:`.

**Add a paper** (`_data/publications.yml`, at the top, because the list is newest first):

```yaml
- year: 2027
  title: "Title of the new paper"
  authors: "A. B. Student, H. H. Jafri"
  venue: "Phys. Rev. E 115, 012345"
  area: "es"          # gs | es | chimera | networks | soc
  doi: "10.1103/PhysRevE.115.012345"
  arxiv: "2701.01234"
  pdf: ""
```

The home page, the paper counts, the Research page's "Key papers" and the Publications filter all
update automatically.

**Add a student or graduate** (`_data/people.yml`):

```yaml
  - name: "New Scholar"
    url: "https://their-website.github.io"   # "" if they have no webpage
    thesis: "Thesis title"
    awarded: "Nov 2025"                       # "In progress" for current students
    position: "Postdoc, Some University"
```

When a student graduates, move their block from `current:` to the top of `alumni:` and fill in
`awarded` and `position`. If `url` is filled in, the name becomes a link.

**Add a talk:** `_data/talks.yml`. **Add news:** `_data/news.yml` (the home page shows the newest 4).

**Add a profile link** (Google Scholar, ORCID and so on): `_data/profile.yml` → `links`. A link
with `url: ""` is hidden.

**Change colours:** edit the variables at the top of `assets/css/style.css` (`--teal`,
`--navy` and the others).

**Move or resize a background animation:** see the "Background motifs" block near the end of
`assets/css/style.css`. Each line sets one animation's position and size. To change how strong
an animation looks, edit `opacity="…"` where it is placed in the page file, for example
`index.html`. Animations stop automatically for visitors who have "reduce motion" switched on.

**Change which animation a research area uses:** `_data/research.yml` → `motif:`
(sandpile, kuramoto, chimera, lorenz, hysteresis, powerlaw, star, interdependent, generalized).

**Add a new menu page:** create a file such as `teaching.html` with the same header block
(`--- … ---`) as `talks.html` and `permalink: /teaching/`. Then add it to `_data/navigation.yml`.

---

## 5. If something goes wrong

| Problem | What to do |
|---|---|
| Site shows the old version | Wait 3 minutes, then hard-reload (Ctrl+F5 / Cmd+Shift+R). |
| Red ✗ in the **Actions** tab | Click it and read the error. It is almost always a YAML typo: a missing quote, a tab instead of spaces, or wrong indentation. It names the file and line. |
| A section is suddenly empty | Same cause: a YAML mistake in that `_data` file. Compare it with an older block. |
| 404 at the site address | Check that Settings → Pages is set to `main` / `(root)`, and that `_config.yml` is at the top level of the repository, not inside a subfolder. |
| Styles missing, plain page | `baseurl` is wrong. Use `""` for a `USERNAME.github.io` repository, `"/name"` otherwise. |
| `git push` asks for a password | Use a personal access token (see Step 4, Way B). |

**Check YAML before committing:** paste the file into <https://www.yamllint.com> to see the exact error.

---

## 6. Optional: preview on your own computer

You don't need this, because GitHub builds the site for you. If you want to see changes before
pushing:

1. Install Ruby: on Windows use <https://rubyinstaller.org> ("with Devkit"); on Mac use
   `brew install ruby`.
2. Install Jekyll once: `gem install jekyll`
3. In the website folder, run: `jekyll serve`
4. Open <http://localhost:4000>. The page updates when you save a file (reload the browser).
   Press Ctrl+C to stop.

---

## 7. Optional: custom domain

To use a domain such as `www.haiderjafri.in`: buy it from a registrar. In the repository, go to
**Settings → Pages → Custom domain**, enter it and save. Then add the DNS records that GitHub
shows at your registrar, and tick **Enforce HTTPS** once it becomes available.
