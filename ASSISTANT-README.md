# Morventic7 R4: editable JSON website assistant

## Local run first (Windows PowerShell)

Extract the full R4 zip into D:\Morventic so that its Morventic7 folder updates
your existing Morventic7 project. Keep a separate backup of your current project,
including any local-only changes. The zip excludes .git, .env, node_modules and dist.

```powershell
cd D:\Morventic\morventic7
npm ci
npm run knowledge:check
npm run dev
```

Open http://127.0.0.1:5173/de (English /en; Traditional Chinese /zh).
The branded assistant button opens on the bottom left. WhatsApp and email stay
on the bottom right. The free assistant uses no model, API key or subscription.

## Edit the chatbot information

Edit **public/knowledge/morventic-knowledge.json** in VS Code (UTF-8).
The browser downloads this public file when the assistant opens. All business
answers originate from that file. Close and reopen chat to fetch your changes.
Visitor questions are matched locally and are never sent to an AI provider.
Do not store secrets or private customer information in this public file.

- `topics`: 36 approved FAQ entries. Edit `answer.de`, `answer.en`,
  and `answer.zh` (Traditional Chinese), plus `keywords` for relevant search phrases.
- `pages`: 75 localized website routes, with 1,005 textual page sections.
  Includes service/product/condition/legal/FAQ content. This is a secondary
  search source for questions that don't match the main topics.
- `quantityHintBelow`: numerical threshold used to identify small-lot questions.
- `suggestedTopics`: IDs of topics shown as quick buttons.
- `links`: each language can link to relevant site pages, email or WhatsApp.

To add a topic, insert another object into the `topics` array, unique ID,
localized titles/answers, search keywords and links. Example (illustrative
placeholder, not an actual Morventic policy):

```json
{
  "id": "new-topic",
  "group": "general",
  "title": {
    "de": "Neues Thema",
    "en": "New topic",
    "zh": "新主題"
  },
  "keywords": ["example query", "Beispielfrage", "範例問題"],
  "answer": {
    "de": "Hier die bestätigte Information eintragen.",
    "en": "Enter your confirmed information here.",
    "zh": "請填入已確認的資訊。"
  },
  "links": {
    "de": [{"href": "/de/contact", "label": "Kontakt"}],
    "en": [{"href": "/en/contact", "label": "Contact"}],
    "zh": [{"href": "/zh/contact", "label": "聯絡"}]
  }
}
```

Use `npm run knowledge:check` to validate JSON syntax, structure and links.
`npm run build` validates and copies your edited JSON unchanged to
`dist/knowledge/morventic-knowledge.json`. It does NOT regenerate your edits.
The JSON edits change the assistant only, not the public page copy.
A business fact edited in both places should be kept consistent.

## Generate or refresh from website content

The generator renders every localized route using the existing React source and
Vite SSR, extracts public main headings, paragraphs and list text, and adds
all FAQ answers and structured topic information from the website modules.
It is not a live internet crawler. Decorative, navigational and form-control
text is excluded; the relevant public business details are represented.

```powershell
npm run knowledge:generate
```
This creates the JSON only if it does not already exist, preventing accidental
overwrites. If website content has changed and you want a new complete snapshot:

```powershell
npm run knowledge:refresh
```
This deliberately regenerates the JSON and saves the previous file in
`.knowledge-backups/`. Reapply any custom rows/edits you want to retain using
that backup. The backup folder is gitignored and is not served publicly.
Neither npm install nor npm run build invokes the generator.

## Verification and deployment later

```powershell
npm run knowledge:check
npm run check
npm run build
npm run preview
```

Regression tests cover the currently approved business answers: if you deliberately
change a business policy, review and update its corresponding expected test.
The build validates the structure without enforcing old answer wording.
A static Hostinger upload can later replace just the deployed
`knowledge/morventic-knowledge.json` file without rebuilding React. Keep source
and hosting versions in sync. Vercel uses a new deploy for an updated source
JSON. No deployment of R4 is initiated until local review.

The previous R3 release remains the rollback checkpoint; the R4 source does not
contain Vercel secrets, an AI API key or changes to enquiry delivery. A future
AI mode can use this same approved knowledge as context through a secure
server endpoint. It is not yet implemented. Free matching returns stored answers
and source links, not an unrestricted generative AI.
