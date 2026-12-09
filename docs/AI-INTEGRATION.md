# Ask Takhleeq — free on-device AI

Ask Takhleeq uses a compact open model in the browser through Transformers.js. It does not call OpenAI, ChatGPT, Supabase AI, or any paid inference API. There is no API key, account, subscription or billing requirement.

## First use
1. Open the app while connected to the internet.
2. Open Ask Takhleeq and select Start free AI.
3. Keep the tab open while the model downloads. This is a one-time download for that browser profile; the browser may cache model files, but clearing browser data can require another download.
4. Ask a question. The model runs locally on the device after loading.

## Device compatibility
- The app tries WebGPU acceleration when available.
- If WebGPU cannot initialize, it falls back to the WebAssembly compatibility path.
- CPU/WASM can be slow, especially on older or low-memory devices. The small model may give shorter or less capable answers than a hosted large model.
- The first model download requires internet. Do not assume the AI will work offline until it has loaded successfully and the browser retains the model cache.

## Privacy and limits
- Chat prompts are processed in the browser and are not sent to this project's server by Ask Takhleeq.
- Do not enter passwords, financial details, private records or other sensitive information.
- Chat history is held in page memory and is cleared when the page is refreshed or the Clear chat button is used.
- Idea Lab can use the same local model to draft project plans.
- Notes Visualizer remains free and works locally without the AI model.

## Not a commercial hosted AI service
This is a free local assistant feature, not a ChatGPT replacement or a commercial hosted AI service. Response quality, speed and availability depend on the user's device and browser. No paid AI service has been configured.
