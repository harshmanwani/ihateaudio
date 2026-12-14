# ihateaudio

The ihateaudio MCP server gives you 48 audio tools (every ihateaudio tool except the voice recorder): trim, convert, normalize, remove vocals, split stems, transcribe, and more.

- Every tool takes its input as a public HTTPS `download_url`. A path on this computer does not work. If the user has only a local file, tell them to upload it somewhere that gives a public HTTPS link, or to use the same tool at https://ihateaudio.com, where files stay in the browser.
- Joiners and other multi-file tools take two or more files, in order.
- Each result comes back as a download link. Give the user that link.
- Each call opens the tool page in a headless browser on Cloudflare, so a call can take up to a minute. Run calls one at a time.
