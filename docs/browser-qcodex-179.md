# Convert audio in WebOS Files with browser QCodex 0.179

## Verified signed audio conversion

On 21 December 2026, [ksu.codes](https://ksu.codes/) ran browser QCodex 0.179.0 on viewer `daa756588e8b`. Qwen4 on R730 used `mcp__files__convert_audio` once for WAV to FLAC and once for FLAC to a new WAV. It reported the duration and sample rate correctly both times. The two turns and chat title used five requests and settled at 5,238 CC for this example.

The input was a generated 2.5-second, 16-bit stereo signal at 48 kHz. A fresh browser reopened both copies. Independent decoding matched all 120,000 stereo frames in each file. The final WAV and untouched input were identical byte for byte. Play and Pause worked on both outputs. The browser was muted, so this check measured playback progress without evaluating speaker quality.

A separate manual test cancelled a preview in each direction, checked that no file had appeared, then repeated the conversion and saved a new copy. Neither manual conversion nor the separate reopen used a model request.

## Convert a recording by hand

1. In Files, select one short `.wav` or `.flac` file. Choose **Convert**, or use **Convert audio** in its context menu. FFmpeg runs in the browser as a background worker with no launcher of its own.
2. Set **New filename** in the same folder with the opposite extension. Choose **Convert**. Files checks the converted samples and shows the channels, sample rate and size. At this point the copy is still in memory.
3. Choose **Save new copy**, then **Open copy** to check playback. Refresh Files if the copy is missing from the listing. Download any temporary guest files before closing the tab.

Use 16-bit PCM WAV or 16-bit FLAC with one or two channels and a supported sample rate such as 44.1 or 48 kHz. FLAC needs a sample checksum. Files limits input and output to 16 MiB each and decoded audio to 15 MiB. It preserves the sample rate and omits metadata. The command covers only these two audio formats.

## Ask QCodex to convert a copy

With a disposable recording in the Audio folder, ask signed-in QCodex for a new copy.

> Convert /workspace/Audio/Clip.wav to Clip.flac. Keep the original and report the saved duration.

The fully qualified name is `mcp__files__convert_audio`. Its `file` argument is the exact path on the virtual Files drive. Its `output` is a new filename without a directory. Resolve sync conflicts first. If the destination exists, choose a different name. After an uncertain save, inspect Files before trying again.

To check the reverse direction, convert the new FLAC to `Restored.wav`. Compare duration, sample rate, channels and decoded samples with the original. Metadata removal can change file bytes.

## Ownership and dependencies

The [engine](../index.mjs) creates a [worker](../workers/engine.mjs) on demand using `@ffmpeg/core` 0.12.10. Each instance serializes requests and returns bytes to the caller. [Files](https://github.com/CC-David-CC/files/blob/949fccf1db467be8519aab0851c623207bee9e4d/src/convert-audio.mjs) owns the MCP descriptor, [format checks](https://github.com/CC-David-CC/files/blob/949fccf1db467be8519aab0851c623207bee9e4d/src/audio-conversion.mjs) and [verified write](https://github.com/CC-David-CC/files/blob/949fccf1db467be8519aab0851c623207bee9e4d/src/checked-copy.mjs). [Desktop](https://github.com/CC-David-CC/desktop/blob/8de3a881728b2470f38803798b0c800f23a34d0e/active-system/desktop-apps.js) supplies the current account and worker. [QCodex](https://github.com/CC-David-CC/webos-qcodex/blob/de18716d6ec49d66dcc00c91184d7ac40e89d58c1914970efd3f06015f979597/files-mcp.mjs) registers this operation only when the host supports conversion.

[WebOS assembly](https://github.com/CC-David-CC/WebOS/blob/12f69a08059add02c2d55c896c86af15d8858b2f/scripts/build_viewer.mjs) pins this component at `engines/ffmpeg` revision `f076ef7e`. The `--motion-studio signed-in` build checks the matching Motion Studio dependency lock and can register the shared engine with its JavaScript, WebAssembly, license and notice. The [audio review](https://github.com/CC-David-CC/WebOS/blob/12f69a08059add02c2d55c896c86af15d8858b2f/docs/browser-qcodex-179-review.md#audio-conversion-through-files) changed Files, Desktop, QCodex and WebOS while retaining this engine.

## What passed

Eight isolated Chromium sessions covered manual and scripted controls, desktop and touch emulation, Intel hardware and SwiftShader software rendering. A stereo 48 kHz clip lasted 1.375 seconds. WAV to FLAC and back preserved all 132,000 sample values and the original file. Browser playback passed. These renderer checks describe the browser environment. The worker converts audio in WebAssembly.

These checks cover short lossless audio files. Physical phones and general video conversion remain untested here.
