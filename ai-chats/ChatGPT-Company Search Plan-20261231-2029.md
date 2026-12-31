# Company Search Plan

**User:** Anonymous  
**Created:** 12/31/2026 11:02:23  
**Updated:** 12/31/2026 11:18:24  
**Exported:** 12/31/2026 20:29:47  
**Link:** [https://chatgpt.com/c/6b35e8e7-1c1c-83ec-9f96-78f8e2b6d8b2](https://chatgpt.com/c/6b35e8e7-1c1c-83ec-9f96-78f8e2b6d8b2)  

## Prompt:
31/12/2026, 11:02:29

FileSure
Careers
1
The project
2
Send your work
Send it by
Saturday, 2 January at 11:59 pm India time
2 days left
Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Saturday, 2 January at 11:59 pm India time.

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
Download the company list (CSV)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply? What are the steps I want to do

## Response:
31/12/2026, 11:02:30 · gpt-6

Okay\! This is a **take-home technical project for FileSure**, and it is an opportunity to get shortlisted for the next interview round.

Don't worry. I'll break it down into simple steps. You don't need to be an expert developer to complete it. We can build it using ChatGPT and AI coding tools, but you must understand what you build.

# Your FileSure project - Step-by-step plan

**Your deadline** (2 days left)

# 2 January 2027

11:59 PM IST

---

**Your assignment**
Build a company search website containing 600 fictional Indian companies.

Estimated project time: 3 hours, plus deployment and submission

## Step 1: Understand what you need to build

You need to create a website that looks like a professional company-search platform.

[![Listkit Dashboard :: Behance](https://images.openai.com/static-rsc-4/rNwND6ezmUN4BOsdIodG-td6EwgeIceSNQXVt0BCOutRNCmjaAX9CQ1P_PsFJJBQf1DXY4icmAW8ZVZlhRUmqSXHhxS9EJ8e1mxBTug6ZN3I3OK2DAZhXr0hz8Wi-goM58Vo4L--IFQt7M6gfDtIXeLWvn4R_amonhVUC7o-9buWmwIN4TZ3fNHP53TNOFLl?purpose=fullsize)](https://www.behance.net/gallery/135799181/Listkit-Dashboard)

Your website must have these six features\:

1. **Company search\:** Search by registered company name.
2. **Fuzzy search\:** Find a company even if someone makes spelling mistakes.
3. **Old names\:** Search using a company's previous name.
4. **Company number\:** Search using its CIN/company number.
5. **Filters\:** Filter companies by state and company status.
6. **CSV download\:** Download the company list as an Excel-compatible CSV file.

Also, show useful information such as\:

- Company name
- CIN
- State
- Company status
- Registration date
- Previous company name, if available

## Step 2: Get the company dataset

You need a dataset of 600 fictional companies.

First, check whether FileSure has provided a dataset in the project instructions or application page.

You need data containing fields similar to\:

| Company name | CIN | State | Status |
|--------|--------|--------|--------|
| ABC Technologies Pvt Ltd | U12345TN2020PTC123456 | Tamil Nadu | Active |
| Bright Electronics Ltd | U12345KA2021PLC123456 | Karnataka | Active |

These are illustrative examples, not actual dataset records.

## Step 3: Build the website

I recommend this technology stack\:

| Technology | Purpose |
|--------|--------|
| HTML | Website structure |
| CSS | Design and styling |
| JavaScript | Search and functionality |
| Fuse.js | Spelling-tolerant search |
| GitHub | Store your code |
| Vercel | Host your website |

**Important\:** Fuse.js helps find results even when users type slightly incorrect company names.

Your website should have\:

- Professional FileSure-style branding.
- A large search bar.
- State and status dropdown filters.
- A clean company results table.
- A download CSV button.
- Helpful messages when no results are found.
- Responsive mobile design.

## Step 4: Test your website

This is very important because FileSure specifically mentions automated checks.

Try these test cases\:

| Test | Expected result |
|--------|--------|
| Correct company name | Find company |
| Misspelt company name | Find closest match |
| Old company name | Find current company |
| CIN | Find exact company |
| Wrong search | Show no results |
| State filter | Show selected state |
| Status filter | Show selected status |
| CSV button | Download company data |
| Empty search | Show all companies or a helpful default |

Also test very long search inputs and mobile screens.

## Step 5: Publish your website
[![Migrate to Vercel from Netlify | Vercel Knowledge Base](https://images.openai.com/static-rsc-4/CNKE-rImW89HmZ16EgaK01P63uVvk5UdNzRsn8qvcnAjTYkveLugPfKJ7DewdibNkQwBx1Sntnj7d9ZYQZ2BslzZQb1cP8SH0SZa4zLy_FMMVlLQkgTXR0hdv4bwNRSyYM167pRyJGO_7_bb48I0Vf_7ujT6HSLINYNjhAdqykQPl4OXxGOfqVhD8DsLmkj2?purpose=fullsize)](https://vercel.com/kb/guide/migrate-to-vercel-from-netlify)

1. Create a GitHub account if you don't have one.
2. Create a public repository.
3. Upload your project code.
4. Connect the GitHub repository to Vercel.
5. Deploy your project.
6. Copy the public website URL.
7. Open the URL in an incognito browser to check that anyone can access it.

## Step 6: Save your AI conversations

(Mandatory submission requirement)

FileSure specifically wants to see your actual AI conversations.

You must\:

1. Save your complete ChatGPT conversations using a chat-export browser extension.
2. Export them as Markdown (`.md`\) files.
3. Create a folder named `ai-chats` inside your GitHub repository.
4. Put all relevant AI conversation exports inside that folder.
5. Open the files and verify that your own prompts and AI responses are present.
6. Share the conversation links too.

Do not ask AI to recreate your conversation. They want the original chat history.

## Step 7: Record your project demonstration
[![How to Vet Remote Software Developers from Another Country](https://images.openai.com/static-rsc-4/HkzblsT3tJpfEjbtHKix0GK66tZa3uni68WiosMkJhGyy62HNKd_-muYiuqf7N_o8RNmkmlF-sWeN0hBm1pX56RekGHy9fQLZKgfAGsrNYq6nCY_FWZMzGFHXqMKt7jUHGfcSDMjpSNZMYZw1C0k7GPUfXb2zi3CTSwikYVviJRrUtON2ujLFavDkmgRGix9?purpose=fullsize)](https://www.teilurtalent.com/insights/how-to-vet-remote-software-developers-from-another-country)

Record a video of approximately 5 minutes.

Explain naturally\:

- What you built.
- How the search works.
- How you implemented spelling correction.
- Why you selected your technologies.
- What mistakes AI made.
- How you identified and corrected those mistakes.
- Demonstrate the website live.

Keep your camera on and share your screen. Don't read a prepared script.

## Step 8: Submit everything

Your final submission needs four things\:

**Final submission checklist**

of  completed

## %

---

# How I suggest we work together

I suggest we complete this in the following order\:

| Stage | What we do |
|--------|--------|
| 1 | Understand dataset and requirements |
| 2 | Design the website |
| 3 | Build the complete search functionality |
| 4 | Test and fix errors |
| 5 | Publish using Vercel |
| 6 | Prepare GitHub and AI chat exports |
| 7 | Record your demonstration |

**One important thing\:** They award 35 points for AI steering. That means they want to see how you guide AI, identify incorrect outputs, test the code and improve it. Don't blindly accept everything I generate.

### Let's start with Step 1.

**Do you have the 600-company dataset file from FileSure?**

If yes, upload it here (CSV, Excel or JSON). If not, tell me, and we'll work out how to obtain or create the appropriate dataset before building the website.

## Prompt:
31/12/2026, 11:03:33

[Attachment: companies.csv]

## Response:
31/12/2026, 11:03:34 · gpt-6

> **Inspecting uploaded companies dataset**
>
>
> **Inspecting uploaded companies dataset**
>
> 
>
> Worked for 5s

Perfect\! I've received your `companies.csv` file. 🎉

I inspected it, and **it contains exactly 600 companies** — that's the dataset required for your FileSure project.

## Dataset verification

**companies.csv** (Verified)

# 600

Company records

# 7

Data columns

---

**Available columns**

- Company number
- Company name
- Old name
- State
- Incorporation date
- Company status
- Paid-up capital (INR)
  
  510 companies have no previous name recorded. This is normal for the dataset.

## Our next step

We'll build the website using this exact dataset, without replacing its records with invented companies.

I recommend\:

- HTML, CSS and JavaScript
- Fuse.js for fuzzy searching
- CSV download functionality
- State and status filters
- Responsive professional dashboard design

**One question before we start\:**

Do you have a laptop or desktop available to build and deploy this project?

I recommend using a laptop because you'll need GitHub, a code editor and Vercel.

## Prompt:
31/12/2026, 11:07:45

What tools are I should use

## Response:
31/12/2026, 11:07:46 · gpt-6

For your FileSure project, I recommend using **5 main tools**\. All have free options, and you don't need expensive software.

## Tools you should use

[![Nate Herk | AI Automation - Data Science YouTube Channel | Developer Educators](https://images.openai.com/static-rsc-4/IfjYFGntzpb0DLnagP1j8t3IMDWLIZxKEBQCtgDiEuUo-4AmK3nfi6HJY-797n621HrmlniYlvWN_ei6lNmbC342XXKezbG_lNzez1dTfCfn95eDzO9qPIRXEdUCZlKIAZf3jhSKlwbDmFMkFTeU3qO1h6HHb21MVfQPIei4-BpWdWHBHMPEIU9vR5K3am92?purpose=fullsize)](https://developereducators.com/channel/nateherk/)

**1\. Visual Studio Code \(VS Code)**

(Essential)

- Write and edit your HTML, CSS and JavaScript.
- Run and test your website.
- Use AI coding assistance if needed.
  
  Website: [Download VS Code](https://code.visualstudio.com/?utm_source=chatgpt.com)

---

[![AI Brand Tracking — Monitor Your Brand in AI Search](https://images.openai.com/static-rsc-4/j9p-mQOvDh6QlnYdFPUNyIh73gbCWdssSqwnXLA4delFKmdRUVwk2yed6-McU5WsGXfEF-J5JqsgLsLAmWxKH8ThXNkssHV5CYgpnLCjmFBSwTiJL0eAODYmLi6HtWOKoKsEI77ufdv04SzLQIqXmNy6lXOu2cD6BY28DeSH5glHq53BFHbXHAuW7EPoGB1X?purpose=fullsize)](https://aibrandtracking.com/)

**2\. ChatGPT**

(Essential)

- Generate website code.
- Debug errors.
- Improve search functionality.
- Review your code and test cases.
  
  Website: [Open ChatGPT](https://chatgpt.com/?utm_source=chatgpt.com)

---

[![Microsoft to acquire GitHub - AfterDawn](https://images.openai.com/static-rsc-4/MQxBAceGnrUEa4aVYtruFN9023LDri6zwP0riUdkhozgQlDZr5pSjhV80Bw7bGSRJbX3q8HIL-_DEnJVkQp0R8Uc_BE_R-LJUvdgSIVU0wUUviW6N-SykoKlMvY_cSkwsPRwaeCKImnN-Rn-5r80G6ZcC9MFlmuAI2dkxWTMrpjpoOccSANo_rLDTpqgRwGH?purpose=fullsize)](https://www.afterdawn.com/news/article.cfm/2018/06/04/microsoft-to-acquire-github)

**3\. GitHub**

(Essential)

- Store your source code.
- Create a public repository.
- Upload your `ai-chats` folder.
  
  Website: [Open GitHub](https://github.com/?utm_source=chatgpt.com)

---

[![Image Component with Next.js](https://images.openai.com/static-rsc-4/sttmHO2ArEjoNasmTb4pqQlLLpHO-ujGN8xgKEcTF5hGMw97xtAlCyZTSIONk_zPv0w7qJ5htrPDmLtmQM3rf_nvH1JU7g4kLUMkwmmHj8rTpLps1Vpq1qPMz7vwrnY6DF9E2XBQnH5_EN76umE4gGtt2SXnJjVErcH71saQp2J-MK7nCXZ59Lh9T--MK4LE?purpose=fullsize)](https://image-component.nextjs.gallery/)

**4\. Vercel**

(Essential)

- Deploy your website online.
- Get a public website link.
- Connect directly to GitHub.
  
  Website: [Open Vercel](https://vercel.com/?utm_source=chatgpt.com)

---

[![What is Google Chrome Enhanced Safe Browsing? | Android Central](https://images.openai.com/static-rsc-4/lS6rM7R9bC8Uo6UmrLpcbhPyYQMEYwtTBM6s-7c_6wySE_smkpgZabg6_VRStR99snF0bxcNf-60ynLpqvxyBAQUkFP037z0z98rgo-WHMKh9UgNJZnboCDNCFmRn-ni0lxwKpNkZY6O0rPYCBXp4P19hnKVJMkj8HdI2zn4qvi8S-qm6ekAA5d5-RZ4u_L-?purpose=fullsize)](https://www.androidcentral.com/apps-software/what-is-google-chrome-enhanced-safe-browsing)

**5\. Google Chrome**

- Open and test your website.
- Check mobile responsiveness.
- Inspect errors using Developer Tools.
  
  Website: [Download Chrome](https://www.google.com/chrome/?utm_source=chatgpt.com)

## Additional tools for your project

| Tool | Why we need it |
|--------|--------|
| Fuse.js | Fuzzy company search |
| Git | Version control |
| Chat export extension | Export complete AI chats as Markdown |
| Loom | Record your project demonstration |

## My recommended technology stack

## FileSure Company Search

**Frontend**

HTML + CSS + JavaScript

**Search engine**

Fuse.js

**Dataset**

Your companies.csv (600 records)

**GitHub**

Code repository

**Vercel**

Live deployment

## Let's get started\!

**First, tell me one thing\:**

**1\. Which device will you use?**

Windows laptop

Desktop computer

Only mobile phone

---

**2\. Do you already have VS Code?**

Yes, installed

No, not installed

I'm not sure

[Continue]

We'll build it step by step, and I'll explain what each tool does so you can confidently demonstrate your work in the interview.

## Prompt:
31/12/2026, 11:08:06

Without fee

## Response:
31/12/2026, 11:08:07 · gpt-6

Absolutely\! We can complete your entire FileSure project **without paying anything**\. No paid subscriptions or premium tools required.

## 100% free tools

[![precis0x (@precisox) on X](https://images.openai.com/static-rsc-4/v4R_Aeh6B9RYEUemcLVwepzz0EqemFz60iGii8Oh860PBJ1HOhBM3F-EXlzFzvAdAT_gazT90uQGljXmmmSdFt3hrQCSIJlSVgjwD1PbO9AFUW71qhWEo9KPt85LtpK9ZkrMaLEFUvF6AGSj_cl5YNdgfTZETFOx7Yqwm8DAI1WeIvuLThSs9LHdlcxq5uQE?purpose=fullsize)](https://x.com/precisox/status/2059443021947543569)

**VS Code**

Free code editor

(Free)

[Download](https://code.visualstudio.com/?utm_source=chatgpt.com)

---

[![File:ChatGPT-Logo.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/a3raCzV3K4JVBk61PTansRs_HemZG2KvGdnWpufmoUmfuf2PanvoMb1iepVd_Jvkpa4hB3KzpL2HUEvx0_VVrmzDmeczf7RAeub6ek_nqfT6xCuKWieWXjV_lXki3McAx0GYq8x7Mh59oqMlXjIpTdrm-hK3SFQzSVK2ks9Zh9_6ueK0dIYIRvBpWBndt4f6?purpose=fullsize)](https://commons.wikimedia.org/wiki/File%3AChatGPT-Logo.svg)

**ChatGPT Free**

Generate and debug code

(Free plan)

[Open](https://chatgpt.com/?utm_source=chatgpt.com)

---

[![Microsoft to acquire GitHub - AfterDawn](https://images.openai.com/static-rsc-4/MQxBAceGnrUEa4aVYtruFN9023LDri6zwP0riUdkhozgQlDZr5pSjhV80Bw7bGSRJbX3q8HIL-_DEnJVkQp0R8Uc_BE_R-LJUvdgSIVU0wUUviW6N-SykoKlMvY_cSkwsPRwaeCKImnN-Rn-5r80G6ZcC9MFlmuAI2dkxWTMrpjpoOccSANo_rLDTpqgRwGH?purpose=fullsize)](https://www.afterdawn.com/news/article.cfm/2018/06/04/microsoft-to-acquire-github)

**GitHub**

Public code repository

(Free plan)

[Create account](https://github.com/?utm_source=chatgpt.com)

---

[![Image Component with Next.js](https://images.openai.com/static-rsc-4/sttmHO2ArEjoNasmTb4pqQlLLpHO-ujGN8xgKEcTF5hGMw97xtAlCyZTSIONk_zPv0w7qJ5htrPDmLtmQM3rf_nvH1JU7g4kLUMkwmmHj8rTpLps1Vpq1qPMz7vwrnY6DF9E2XBQnH5_EN76umE4gGtt2SXnJjVErcH71saQp2J-MK7nCXZ59Lh9T--MK4LE?purpose=fullsize)](https://image-component.nextjs.gallery/)

**Vercel**

Deploy your website online

(Hobby plan)

[Deploy](https://vercel.com/?utm_source=chatgpt.com)

---

[![Fuse.js - Landing Page Visual by usrnk1 on Dribbble](https://images.openai.com/static-rsc-4/POYjNmvB44iaacgTopusDcNqHrv_eUUAMcTwwIeXb3dqJgGx_SRlIhAv5pPF6ipFsh_eaofIQwGu8_SDQu833mZFMoDrsGyjLuS7xHnYywW8b6lUVf90A1X20bXRczU3eH44YREv_lgu1pYPzcNruoTsprf2SjwFyV13fGtGAiGJ__8-i_WlmMN_n-aVC6pT?purpose=fullsize)](https://dribbble.com/shots/23209667-Fuse-js-Landing-Page-Visual)

**Fuse.js**

Spelling-tolerant company search

(Free and open source)

[Documentation](https://www.fusejs.io/?utm_source=chatgpt.com)

---

[![Open Broadcaster Software Studio (OBS) - Download - CHIP](https://images.openai.com/static-rsc-4/Ul5Com-zc0P2GsRUebkRvAIfAxMXWVv5cg4X8LQ5E1KMJCXMB7ltP7J-zfckiNVCfkhGhj343TTnWvIprD1WjNP0hTGiSoWhNfKHzpeCSqbEHnyKnFEVohB1mcA38J5cBDS4-UQyPrvCvJpsULX9clC5CqdI6CNYho1N4Ugrmer6rcuJYK81cK65Pcg4T-xD?purpose=fullsize)](https://www.chip.de/downloads/Open-Broadcaster-Software-Studio-OBS_83945427.html)

**OBS Studio**

Record your project demonstration

(Free and open source)

[Download](https://obsproject.com/?utm_source=chatgpt.com)

## Estimated project cost

Total software cost

# ₹0

Assuming you use the free plans and stay within their limits. Internet access is separate.

**My suggestion\:** Don't use paid tools like Cursor Pro or Claude Pro. ChatGPT Free and VS Code are enough to build this project.

Let's start with VS Code installation. Do you have a **Windows laptop**?

## Prompt:
31/12/2026, 11:08:43

Okay first what I want to do

## Response:
31/12/2026, 11:08:44 · gpt-6

Let's start from zero. 😊 We'll complete your FileSure project step by step, using only free tools.

## Step 1 - Set up your laptop

**First, install Visual Studio Code.**

[![Microsoft Visual Studio Code - free Icon PNG, SVG](https://images.openai.com/static-rsc-4/qVhr6n71KgWrkLvm2LMAMvvypTTgmv95fuqJ6NzsbpPAMhBkBs-MWsdPAWQMniVPGfKWuU6KtYEvIv3wH2VjVZ9pDKeyAzm3fFNUsxuuD468Oec6eVIvWMMWu8_DTlBKgucUGTixvIEI3fi2jI2gJ3j9HVO-P_pmq9KTSrq5Aijk_3BK-Uuq2NGhXvx2SwVz?purpose=fullsize)](https://icon-icons.com/icon/microsoft-visual-studio-code-alt-macos-bigsur/189952)

**Visual Studio Code**

(Free)

[Download for Windows](https://code.visualstudio.com/?utm_source=chatgpt.com)

1. Open the download link.
2. Download the Windows version.
3. Install VS Code.
4. Open the application.

## Step 2 - Install Google Chrome

[![Chrome masaüstüne Yan Panel geldi | DonanımHaber](https://images.openai.com/static-rsc-4/jSjBTDvzJu4Asz6zw_Dd30tfAZojI9vN1d15bpi1iFEf0Z02Ag-aluBzvpUls7KH1L7PtXOg8k485Qqx6t48YdJ9Pc51yVxOXrQuCGF8lLP57JLwqkFyoBnAzJe-q5mQi3Vbyu3__-2k97KDwaXdh58-CZ5ICnEc2yKZig21tMG_3667PInSXlAAibRyHl5-?purpose=fullsize)](https://www.donanimhaber.com/chrome-masaustune-yan-panel-geldi--146592)

**Google Chrome**

For testing your website.

[Download Chrome](https://www.google.com/chrome/?utm_source=chatgpt.com)

## Step 3 - Keep your dataset ready

You already uploaded `companies.csv` containing 600 company records.

We'll place this file inside our project folder.

## Our project folder will look like this

```text
FileSure/
│
├── index.html
├── style.css
├── script.js
├── companies.csv
└── ai-chats/
```

## Your first task

Don't do everything at once.

**Have you installed VS Code?**

Yes, installed successfully

Downloading now

Not started yet

I faced an installation problem

[Continue]

I'll guide you through each step. Our goal is not just to finish the website, but to make sure you can explain and modify it confidently in your next interview. 💪

## Prompt:
31/12/2026, 11:18:09

I am going to ask the claude for all needed codes and stuff so give me the prompt to ask

## Response:
31/12/2026, 11:18:10 · gpt-6

Good idea\! We can use Claude as your coding assistant and me as your project reviewer. We'll make sure the final website is professional, functional and meets FileSure's assessment criteria.

Copy this **master prompt** and paste it into Claude. Upload your `companies.csv` file along with it.

## Master prompt for Claude

**standard: **

I have received a technical take-home project from FileSure (filesure.in) as part of their recruitment process. I need you to act as a senior full-stack developer, UI/UX designer and technical mentor.

Your task is to help me build a complete, professional company search website that meets all the requirements below.

IMPORTANT:
- I am an Electronics and Communication Engineering student, not an experienced web developer.
- Explain the implementation in simple English.
- Generate working, complete code, not incomplete snippets.
- Use only free tools and technologies.
- Do not use paid APIs, paid hosting, paid subscriptions or services requiring payment.
- I need to understand the code because I may have to modify it live during my next interview.
- Do not invent company records. Use my uploaded companies.csv as the actual dataset.

## 1. PROJECT REQUIREMENTS

Build a company search website for 600 fictional Indian companies.

The website must support:

1. Search by registered company name.
2. Search by previous/old company name.
3. Search by company number/CIN.
4. Fuzzy search that handles spelling mistakes and approximate company names.
5. Filter companies by state.
6. Filter companies by company status.
7. Display useful information to distinguish companies with similar names.
8. Show a clear and helpful no-results message with suggestions.
9. Support empty searches appropriately.
10. Handle extremely long search inputs without breaking the interface.
11. Provide CSV download functionality.
12. Work properly on mobile phones, tablets and laptops.

## 2. DATASET

I am uploading companies.csv containing 600 company records.

First, inspect the CSV file carefully.

Identify:
- All column names.
- Data types.
- Missing values.
- Duplicate records.
- Available states and statuses.
- Previous company names.

Preserve the original records and values.

Do not silently remove or modify records.

If any data issue is found, explain it and suggest a solution before changing the data.

Use the actual column names from my CSV.

## 3. TECHNOLOGY STACK

Use:

- HTML5
- CSS3
- Vanilla JavaScript
- Fuse.js for fuzzy searching
- CSV file for company data
- Git and GitHub for version control
- Vercel free hosting for deployment

Avoid unnecessary frameworks and complex backend infrastructure.

The application should work without a paid database or API.

## 4. UI/UX DESIGN

Design the website as if it will go live on filesure.in tomorrow.

Target users:
- Chartered Accountants
- Lawyers
- Business owners
- Company researchers

Design requirements:

- Professional corporate appearance.
- Clean white background.
- Navy blue and subtle blue accent colours.
- Modern typography.
- Attractive search section.
- Clear filter controls.
- Well-designed results table.
- Consistent spacing and alignment.
- Subtle hover effects.
- Responsive mobile layout.
- Loading, empty and error states.
- Clear labels and accessible controls.

Avoid excessive animations, unnecessary gradients and clutter.

Create a polished interface that looks like a real business information platform, not a beginner student project.

## 5. SEARCH FUNCTIONALITY

Implement a robust search engine using Fuse.js.

Search should consider:
- Company name.
- Old company name.
- CIN/company number.

Requirements:
- Handle minor spelling mistakes.
- Handle missing spaces and extra spaces.
- Handle uppercase and lowercase.
- Prioritise exact CIN matches.
- Prioritise exact company-name matches.
- Rank approximate matches appropriately.
- Avoid showing irrelevant results too prominently.
- Display the matching company information clearly.

Explain how Fuse.js works and why you selected its search configuration.

## 6. COMPANY RESULTS

For each company, display all useful available information from the dataset, such as:

- Company name.
- CIN.
- Previous name.
- State.
- Incorporation date.
- Company status.
- Paid-up capital.

Make the results easy to scan and compare.

For similar company names, ensure users can distinguish them using CIN, state and status.

## 7. FILTERS AND CSV EXPORT

Implement:
- State dropdown.
- Company status dropdown.
- Reset filters option.
- Download CSV button.

The CSV download should:
- Download the correct filtered or unfiltered records.
- Include the original available dataset columns.
- Properly handle commas, quotation marks and special characters.
- Use a meaningful filename.

## 8. ERROR HANDLING AND EDGE CASES

Test and handle:

- Empty search.
- No matching companies.
- Misspelt names.
- Old company names.
- Invalid CIN.
- Very long search strings.
- Multiple similar company names.
- Missing optional values.
- Combined state and status filters.
- CSV export when filters are active.
- Mobile screen sizes.

Provide helpful messages instead of blank screens or JavaScript errors.

## 9. PROJECT STRUCTURE

Create this structure:

FileSure/
  index.html
  style.css
  script.js
  companies.csv
  README.md
  ai-chats/

Keep the code modular and readable.

Do not put all HTML, CSS and JavaScript into one file.

## 10. TESTING

Create a testing checklist and test cases covering all the requirements.

Include examples for:
- Exact search.
- Misspelt search.
- Old-name search.
- CIN search.
- State filtering.
- Status filtering.
- No results.
- CSV download.
- Mobile responsiveness.

Do not claim a feature works until it has actually been tested.

## 11. DEPLOYMENT

Explain how to:

1. Create a public GitHub repository.
2. Push all project files.
3. Connect GitHub to Vercel.
4. Deploy the website using the free plan.
5. Verify the public link.
6. Update the deployment after making changes.

## 12. AI STEERING AND INTERVIEW PREPARATION

FileSure evaluates how effectively candidates use AI.

Throughout the project:
- Explain important technical decisions.
- Identify potential weaknesses in your first implementation.
- Suggest improvements.
- Point out assumptions.
- Explain what should be manually verified.
- Show me examples of bugs and how to debug them.
- Help me understand the architecture.
- Prepare me to modify the project during a live interview.

Do not fabricate examples of AI mistakes or claim to have tested anything you have not tested.

## 13. HOW TO WORK WITH ME

Do not dump the entire project without checking whether it works.

Follow this sequence:

PHASE 1: Inspect the uploaded CSV and explain its structure.

PHASE 2: Propose the architecture and final UI design.

PHASE 3: Generate complete HTML, CSS and JavaScript files.

PHASE 4: Implement and verify search, fuzzy matching and filters.

PHASE 5: Implement and test CSV export.

PHASE 6: Test edge cases and fix bugs.

PHASE 7: Improve visual design and mobile responsiveness.

PHASE 8: Prepare README and GitHub deployment instructions.

PHASE 9: Prepare an interview demonstration checklist.

For every phase:
- Give me the complete code for the required files.
- Tell me exactly where each file should be saved.
- Explain how to run it.
- Tell me what output I should expect.
- Wait for me to confirm the result before proceeding to the next major phase.

FINAL GOAL:

Deliver a complete, reliable, attractive and professional FileSure company search website that satisfies the recruitment assignment and that I can confidently explain and modify during a technical interview.

## How to use Claude

1. Open [Claude](https://claude.ai/?utm_source=chatgpt.com)\.
2. Start a new conversation.
3. Upload your `companies.csv`\.
4. Paste the entire master prompt.
5. Let Claude inspect the dataset first.
6. Follow its phases instead of accepting all the code blindly.

## One important thing about your assessment

FileSure gives 35 points for AI steering. So keep your original Claude conversations and export them into the `ai-chats` folder. Don't edit or recreate the conversations.

**My advice\:** Once Claude generates the first version, bring the code or screenshots here. I'll review the search logic, identify bugs and help you improve the project before submission.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)