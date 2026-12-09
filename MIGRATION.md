# TrackPro Marketing Agent pilot

Private source repository. The site serves dist/index.html and dist/help.js and uses the browser's local storage; existing data does not carry over to the new hostname automatically.

The Workers.dev hostname must have an exact owner-only Cloudflare Access policy before deployment. Version previews are explicitly disabled in wrangler.jsonc. Do not attach a production domain until a separate cutover has been approved.

Run npm install and npm run check before deploying. Cloudflare Workers Builds can use npm run deploy with repository root as the working directory.
