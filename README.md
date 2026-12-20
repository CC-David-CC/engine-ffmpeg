# FFmpeg background tool

[Convert a recording in Files with browser QCodex 0.179](docs/browser-qcodex-179.md) covers the browser controls, tested formats and signed release status.

This is an on-demand browser tool for other desktop apps, not a window or a
server process. Applications obtain it through `await host.tools.createFFmpeg()`;
opening an app or menu does not download FFmpeg's WebAssembly engine. Each caller
owns a separate worker. The host disposes the tool when its app window closes;
call `tool.dispose()` earlier when finished.

`await tool.run({input, inputName, outputName, args, timeout})` returns a
`Uint8Array`. Input is optional and, when supplied, is a `Uint8Array`. Filenames
are simple basenames; `args` are ordinary FFmpeg command arguments including
input/output names. Runs on a single instance are serialized. Input and output
are temporary worker memory, never saved automatically. A caller can explicitly
save results using the account-scoped file mirror. The engine is single-threaded
and can use significant device memory; loading its WASM takes about 31 MiB.

The pinned `@ffmpeg/core` is GPL-2.0-or-later and includes FFmpeg and third-party
code; its license notice is packaged with the bundle. The project's source and
build configuration are available at https://github.com/ffmpegwasm/ffmpeg.wasm
and FFmpeg source is available at https://ffmpeg.org/download.html. Review the
corresponding-source and third-party obligations before public distribution.
Install with `npm ci --ignore-scripts` from this repository’s root before
building. Generated binaries and installed dependencies stay out of Git.
