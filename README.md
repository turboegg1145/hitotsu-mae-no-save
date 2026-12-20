# ひとつ前のセーブ　上一个存档

**重音テト · 全曲 02 · 3′33″ · 168 BPM · E♭ · 4/4**

街角有个只会指路的女孩。玩家想送她玫瑰，手一滑，选中了下面那格药草。她偷偷在固定台词后面加了五个字。刚说出第一个，玩家读档了。

[听全曲 MP3](https://raw.githubusercontent.com/turboegg1145/hitotsu-mae-no-save/main/audio/Hitotsu.mp3) · [纯伴奏](https://raw.githubusercontent.com/turboegg1145/hitotsu-mae-no-save/main/audio/Instrumental.mp3) · [日中双语歌词](audio/Hitotsu.lrc) · [24 位无损](https://raw.githubusercontent.com/turboegg1145/hitotsu-mae-no-save/main/session/Master.flac) · [下载整个工程 ZIP](https://github.com/turboegg1145/hitotsu-mae-no-save/archive/refs/heads/main.zip)

这首歌由 **turboegg1145 与 OpenAI Codex/GPT-6.3 Astra 协作制作**。人负责选声、听评、指出具体的不适和决定保留哪一版，也提出了「谢谢」时整段渐轻的处理。Codex 参与构思、写词曲、编曲、调声、编写工具和反复渲染修改。歌声由 OpenUtau 调用重音テト UTAU 声库合成，器乐及混音在 REAPER 中完成。

## 打开工程

下载后完整解压，保持目录关系。原版录音与可修改的工程都在里面。

| 想做什么 | 打开哪个文件 |
|---|---|
| 边听边看谱 | [Hitotsu.rpp](session/Hitotsu.rpp) 无需额外插件。第一轨是成品，切到第二轨听工程伴奏时静音第一轨。下方 19 条 MIDI 默认静音，可自行挂音源。 |
| 改歌声 | [Teto.ustx](session/Teto.ustx) 和同目录的 Guide.flac。先安装重音テト OU 日语整合库。 |
| 导入其他宿主 | [Band.mid](session/Band.mid) 保留器乐与标记。歌声音符在 USTX 里。 |
| 看音色、发送和推子 | [Band.rpp](session/Band.rpp) 是无唱声的制作模板，需本地插件与两枚 Surge 预置。按[环境与重建](docs/environment.md)生成完整混音。 |
| 查时间 | [46 个标记](session/cues.tsv) 同时给出发行版与工程秒数。工程从第 2 小节起奏，比试听晚 1.36143 秒。 |

## 从哪一句开始改

- [回听笔记与两组前后对照](docs/listening.md)　为什么 37 秒整段重写，为什么第二次「谢谢」要轻下来。
- [副歌](score/chorus.mjs) 的 `chorusWords()` 管落字，[渐弱](score/下半段/dynamics.mjs) 管各组推子，[结尾](score/结尾/finish.mjs) 管最后的分工。
- 用 Node.js 22 运行 `node scripts/check.mjs`。无需 npm 安装，重新生成的文件写入 `build/`。校验以本次发布为基准，改谱后预期会有差异。

## License

本仓库中发布者有权许可的全部原创内容，包括词曲、翻译、录音、工程、脚本、效果器与文档，统一采用 [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE)。重音テト、第三方工具、音色和采样的权利仍归各自权利人。仓库不附带这些声库、插件安装包或原始采样。具体来源及条款见[环境说明](docs/environment.md)。
