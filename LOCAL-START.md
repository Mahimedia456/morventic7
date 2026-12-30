# Morventic7 local start

Extract the ZIP to a new folder. Open PowerShell in the Morventic7 folder containing package.json.

    npm ci
    npm run check
    npm run build
    npm run dev

Open http://127.0.0.1:5173/en or /de or /zh.

The MR globe symbol is already part of the source. No patch script is required.
SMTP credentials are not included. Configure the server environment using .env.example and the deployment provider's environment settings for live email delivery.
The ZIP does not contain Git history. To push, use an existing Git clone and copy the updated source and public/brand assets into it, then review git diff before committing.
