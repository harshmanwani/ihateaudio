# Directories and listings tracker

Where ihateaudio is listed, where it is pending, and what each site wants in return.
Research done 13 Oct 2026, updated 10 Dec 2026 (live pages checked; "nv" = not verified). Copy for every form
is in `LAUNCH-KIT.md`. Identity on forms: Harsh Manwani, support@ihateaudio.com.

When a listing goes live and needs a badge: add it to `src/data/badges.ts`, add the
image host to `img-src` in `public/_headers`, run `npm run deploy`. The strip renders
on the homepage only, grey and dim (the SuperMailOS method).

Status: `todo` → `submitted` → `live` | `rejected` | `blocked (reason)` | `skip`

## Launch sites and directories (free)

| Site | Submit | Badge needed | Link | Status | Notes |
|---|---|---|---|---|---|
| Product Hunt | producthunt.com/posts/new | no | ugc | **live 16 Oct** | producthunt.com/products/ihateaudio · 4 points, day rank 66. The product record has no MCP server and no categories: add `https://ihateaudio.com/mcp` |
| AlternativeTo | alternativeto.net → Suggest new application | no | dofollow | submitted 9 Aug, still pending 10 Dec | alternativeto.net/software/ihateaudio/ is a 404 to the public. 9 alternatives linked |
| Uneed | uneed.best/submit-a-tool | no | dofollow at score ≥20 | blocked (account) | Needs sign-up before it saves. Owner signs in, then I submit |
| SaaSHub | saashub.com/services/submit | no | nofollow | blocked (account) | "You need to register to submit". Name competitors when submitting |
| Startup Fame | startupfa.me → Dashboard → Add startup | homepage, bot-checked | dofollow | submitted 10 Dec, badge added, **verify after deploy** | Draft at startupfa.me/dashboard/ihateaudio, category Music & Audio. After the badge is live: Promote → tick the conditions box → Verify now. Review takes about 7 days |
| Twelve Tools | twelve.tools/submit-your-tool | homepage link | dofollow | **live 13 Oct** | https://twelve.tools/ihateaudio · badge verified · category Audio |
| ScrollLaunch | scrolllaunch.com/dashboard/products/new | badge, re-checked weekly | dofollow while the badge stays | scheduled 10 Dec for the week of 3 May 2027, **verify after deploy** | Product id 6b1ab1d5089b7c435eabf727. First free week with a slot was 2027-W18. Edit page → Verify Now once the badge is live. The product page is a 404 until then |
| LaunchPact | launchpact.io/startups/submit | homepage badge → launchpact.io/startups | dofollow | badge added 10 Dec, **submit after deploy** | No account needed. Paste the URL, Scan, set the name to "ihateaudio" (the scan writes "I Hate Audio"), pick a category and audience, choose Free, then Verify now |
| Bharat Hunt | bharathunt.org/submit | no | followed | skip (site down 10 Dec) | HTTP 402, deployment disabled |
| Peerlist Launchpad | peerlist.io/launchpad | no | ugc | blocked (account) | Weekly; opens Monday 00:00 UTC. Owner's profile: @harshmanwani |
| LaunchBuff | launchbuff.com/submit | badge, checked daily | nofollow | submitted 10 Dec (free pass), **verify after deploy** | launchbuff.com/products/ihateaudio-c4x8db, "Pending Verification". The account in the browser pane is the usetora one. Dashboard → "Activate for free" → Verify badge. Logo URLs on ihateaudio.com fail their loader (no CORS header); the raw GitHub URL of `public/icon-512.png` works |
| What's New Today | whatisnew.today/submit | link to /p/ihateaudio, checked daily | dofollow while the badge stays | draft saved 10 Dec, badge added, **owner step** | Publishing needs 3 upvotes and 1 comment on that week's launches from the owner's account, then "Check my site now", then Publish. Category Audio, platform Web, pricing Free. Superframes gets about 17 clicks a month from here |
| launched.tools | launched.tools/submit | badge | nv | blocked (sign-in popup) | Google sign-in opens a popup that only the owner's own click can open; the email path has a Cloudflare check. Wants "a genuine AI / SaaS tool": lead with the AI studio |
| PostYourStartup | postyourstartup.com/dashboard/startups/new | badge | nofollow unless top 3 | blocked (owner step) | Signed in. The form opens only after 5 rounds of their "Startup Battle" and 1 public comment on another launch |
| SaaSGrow | saasgrow.ai/submit | badge | dofollow | skip | Accepts only software that helps SaaS companies grow |
| Turbo0 | turbo0.com/submit | backlink required | 3 dofollow | todo | |
| Findly.tools | findly.tools/submit | badge, removed if it fails | dofollow | todo | Selective |
| Fazier | fazier.com/submit | homepage or footer link | nv | blocked (account) | Listed within 30 days |
| TinyLaunch | tinylaunch.com → Submit | top 3 only | dofollow top 3 | todo | ~4 week queue; "Music & Audio" category |
| OpenLaunch | openlaunch.ai/projects/submit | nv | dofollow top 3 | todo | 5 free slots a day |
| Indie Hackers | indiehackers.com/products | no | nofollow | todo | |
| Dang.ai | dang.ai/submit | backlink to dang.ai | nv | todo | AI tools only → list the AI studio |
| StartupBase | startupbase.io/launch | badge | nv | todo | ~4–5 week queue |
| Launching Next | launchingnext.com/submit/ | no | nv | filled, owner to submit | Form filled 13 Oct; the "What is 2+3?" bot check and Submit are for a human |
| Bedroom Producers Blog | bedroomproducersblog.com/contact/ | no | nv | todo | A pitch, not a form listing: needs the owner's approval to send |
| KVR Audio | kvraudio.com/submissions.php | no | nv | todo | Cloudflare check; do by hand |
| Crunchbase | crunchbase.com | no | nv | todo | Needs a social-auth account |

Skipped on purpose: Microlaunch (no free path),
Tiny Startups (nofollow), SideProjectors (marketplace), DevHunt (dev tools only),
BetaList, There's An AI For That, Futurepedia, Toolify (all paid), awesome-privacy
(needs open source).

## MCP and AI listings

| Place | Method | Status | Notes |
|---|---|---|---|
| Official MCP Registry | `mcp-publisher publish` (HTTP domain auth) | **live 13 Oct** | `com.ihateaudio/ihateaudio` v0.3.0 (latest). Key: `~/Desktop/certs/ihateaudio-mcp-registry-ed25519.pem`. The login token expires; run `mcp-publisher login http` again before each publish |
| Glama connectors | auto-copied from the registry; claim with `/.well-known/glama.json` | todo | Claim needs a Glama login |
| awesome-remote-mcp-servers | GitHub PR | todo | Needs the Glama badge first |
| Smithery | smithery.ai/new | todo | |
| Docker MCP Catalog | PR to docker/mcp-registry (`type: remote`) | todo | |
| mcpservers.org | web form | todo | Free tier is nofollow |
| Claude Connectors Directory | claude.ai/directory/manage | ready, needs login | Copy in `MCP-LISTINGS.md`. Needs a paid Claude plan |
| OpenAI plugin directory | platform.openai.com/plugins | ready, needs login | Copy and test cases in `MCP-LISTINGS.md`. Needs org verification and a ChatGPT demo recording |
| PulseMCP | closed to submissions | skip | Picks up registry entries when it reopens |

### MCP server fixes (done 13 Oct, server 0.3.0)

1. `file_id` is optional; any public HTTPS `download_url` works. Links without a
   Content-Length are read in with the 250 MB cap.
2. Every result has a text block with each download link and its expiry, as well as
   the resource links.
3. The three "send audio" tools say they only prepare files and send nothing.
4. `voice_recorder` is gone from the MCP server (website only).
5. Every description says where the file goes, how long links last, and frames the AI
   tools as separation and recognition. /privacy, /terms and /support now cover every
   MCP client, the 1-hour links and the request logs.
6. Added: a retry when Cloudflare refuses a new browser (429), and a User-Agent on the
   download request (Wikimedia refuses requests without one).

Verified live: `loudness_meter` and `audio_trimmer` with a plain Wikimedia link and no
`file_id`; the trimmed MP3 is 2.53 s as asked.
