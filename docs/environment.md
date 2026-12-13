# 从打开工程到重新渲染

原始环境为 Ubuntu 24.04.5 / WSL2 x86-64，Node.js 22.23.3、FFmpeg 6.1.1、.NET SDK 8.0.134、Bash 和支持 C++17 的 g++。下方命令在仓库根目录运行。只听成品无需安装这些工具。

## 三种打开方式

1. 安装 [REAPER 7.86](https://www.reaper.fm/download-old.php?ver=7x)，按官方许可使用。打开 `session/Hitotsu.rpp`，保持相邻两个 FLAC 不动。成品已裁头，练习伴奏保留第一小节。用无损参考轨消除 MP3 在不同起播位置可能带来的时间偏差。
2. 安装 [OpenUtau 0.1.576](https://github.com/openutau/OpenUtau/releases/tag/0.1.576)。从[重音テト官网](https://kasaneteto.jp/utau/)取得 `TETO-OUset240323.zip`，在工具菜单安装歌手。选择「重音テト OU用日本語統合ライブラリー」、JA VCV & CVVC、WORLDLINE-R1.1，安装该渲染器使用的 `hnsep_240512` 依赖。打开 `session/Teto.ustx`。主唱、和声、呼吸共 29 段，第四轨引用 Guide.flac。
3. 只需 Node.js 22 即可运行 `node scripts/check.mjs`。校验器会重新生成 MIDI、双语歌词、两份 RPP 和标记表，与发布文件逐字节比较，并核对干声谱与试听谱。`build/Teto.ustx` 是生成器的 JSON 写法，`session/Teto.ustx` 是 OpenUtau 保存的 YAML，比较时以音符与发音为准。

## 在 Linux 还原制作环境

按下面的相对路径解压或链接本地安装。大写和空格要一致。第三方资源由使用者自行取得。

| 资源 | 本机目录或文件 |
|---|---|
| [REAPER Linux x86-64](https://www.reaper.fm/download.php) | `Tools/reaper_linux_x86_64/REAPER/reaper` |
| [OpenUtau Linux x64](https://github.com/openutau/OpenUtau/releases/tag/0.1.576) | `Tools/OpenUtau/OpenUtau` |
| [Surge XT 1.3.4](https://github.com/surge-synthesizer/releases-xt/releases/tag/1.3.4) | 用 `dpkg-deb -x surge-xt-linux-x64-1.3.4.deb Tools`，需要 `usr/lib/clap/Surge XT.clap` 和 `usr/share/surge-xt/patches_factory` |
| [CLAP 头文件](https://github.com/free-audio/clap)，制作时 1.2.11 | `Tools/clap/include/clap/clap.h` |
| [sfizz 1.2.3](https://github.com/sfztools/sfizz/releases/tag/1.2.3) | `Tools/usr/include/sfizz.h` 和 `Tools/usr/lib/libsfizz.so` 及其版本链接 |
| [Glen MacArthur / AVL Black Pearl](https://www.bandshed.net/sounds/AVLDrumkits_SFZ/) | `Tools/Instruments/BLACK_PEARL_2023_repack/Black_Pearl_2023_repack.sfz` 及其样本 |
| [Brian Wood / Karoryfer Black And Green Guitars 1.000](https://github.com/sfzinstruments/karoryfer.black-and-green-guitars/releases/tag/v1.000) | 把解压后含 Programs 和 Samples 的目录放到 `Tools/Instruments/BlackAndGreen/` |
| [Karoryfer Growlybass](https://github.com/sfzinstruments/karoryfer.growlybass) | `Tools/Instruments/karoryfer.growlybass-master/growlybass_clean.sfz` 及其样本 |

已有安装可把 `TOOLS_DIR` 设为 Tools 的绝对路径。还支持 `CLAP_INCLUDE`、`SAMPLE_ROOT`、`REAPER_BIN`、`OPENUTAU_DIR`、`SURGE_CLAP` 和 `SURGE_DATA_HOME`。如果从带依赖的 sfizz 源码编译，可这样安装到项目内。

```bash
cmake -S Tools/sfizz-1.2.3 -B .runtime/sfizz-build -DCMAKE_BUILD_TYPE=Release \
  -DCMAKE_INSTALL_PREFIX="$PWD/Tools/usr" -DCMAKE_INSTALL_LIBDIR=lib \
  -DSFIZZ_SHARED=ON -DSFIZZ_JACK=OFF -DSFIZZ_RENDER=OFF
cmake --build .runtime/sfizz-build -j2
cmake --install .runtime/sfizz-build
```

## 跑完整工程

```bash
export TOOLS_DIR="${TOOLS_DIR:-$PWD/Tools}"
export SURGE_DATA_HOME="${SURGE_DATA_HOME:-$TOOLS_DIR/usr/share/surge-xt}"
export OPENUTAU_DATA="${XDG_DATA_HOME:-$HOME/.local/share}/OpenUtau"
node scripts/check.mjs
bash studio/prepare.sh
bash studio/voice.sh session/Teto.ustx build/reopen - --check
bash studio/sing.sh
node scripts/check.mjs --voices
node scripts/build.mjs --mix
bash studio/reaper.sh -newinst "$PWD/build/Mix.rpp"
```

- `OPENUTAU_DATA` 指向已有 Singers 和 Dependencies 的目录。`voice.sh` 用 .NET SDK 对本机 OpenUtau 程序集编译 `Voice.cs`，仅为这次进程加载启动钩子。它调用真实歌手、音素器和渲染器，依赖上述版本。安装位置特殊时自行设定路径。
- `prepare.sh` 在 `.runtime` 里编译六个 sfizz 音色的 CLAP 封装、生成吉他映射并放置 JSFX。使用 `studio/reaper.sh` 启动以加载隔离配置。两枚 Surge 预置为 10 Cloud 的 Pads / MKS-70 Warm Pad 和 14 Room 的 Keys / Soft Suitcase。`session/Band.rpp` 仅标记名字，`build/Instrumental.rpp` 从本机读入状态。换过源码后再运行 `node scripts/build.mjs --band`。
- `sing.sh` 逐组渲染 `build/parts` 内的干声。中断可续，歌手或引擎变化后用 `FORCE=1 bash studio/sing.sh`。`--voices` 把 26 组发音放回原时间轴，与重新打开的谱逐一对照。发布版 849 个发音全部通过。`--mix` 核对输入和人声文件摘要后写入 32 处剪辑。
- **改谱前先另存。** 修改源码后依次运行 `node scripts/build.mjs`、`bash studio/sing.sh` 和 `node scripts/build.mjs --mix`。重新构建会覆盖生成谱。直接在 OpenUtau 修改的试听谱不会反写代码。手动替换人声时以 `build/Dry.ustx` 为起点，避免把试听版「谢谢」和最后一句的 DYN 与 DAW 推子叠加。改曲式需要同步调整 `scripts/takes.mjs` 的片段对应表。

## 渲染与差异

REAPER 需要图形会话，Linux 无显示器时可使用 Xvfb。按工程中的自定义时间范围渲染，48 kHz、24 位立体声。用完整混音导出时，开头还有 290 毫秒保护段。下面为本次时长的单次重渲染处理。

```bash
(cd build && bash ../studio/reaper.sh -newinst -nosplash -renderproject "$PWD/Mix.rpp")
ffmpeg -n -i build/Mix.wav -af "atrim=start_sample=13920,asetpts=PTS-STARTPTS,afade=t=out:st=212.925708:d=0.46:curve=hsin" -c:a pcm_s24le build/Print.wav
```

发行版保留了前一次已确认的录音，在 177.08 到 177.17 秒间交叉淡入新版录音，最后 0.46 秒收尾。重新跑插件还有演奏、相位及渲染差异。已用上述工具链从谱重渲染整首，裁头后为 10,242,514 个立体声采样帧。需要原版时直接取 [Master.flac](../session/Master.flac)。其解码后的交错双声道 s24le 数据 SHA-256 为 `3c6a1e705667d2d3aaf53157301e9d00e07baa35ea6c036e20a034af81183293`。

## 第三方资源

原创部分统一按 [MIT](../LICENSE) 发布。第三方程序与音源需单独获取，适用各自许可。重音テト歌声与声库的使用参见[官方音源条款](https://kasaneteto.jp/guideline/voice.html)和[常见问题](https://kasaneteto.jp/guideline/faq.html)，请勿将声库本体或其片段随工程分发。AVL 作者对鼓组本身和用它创作的音乐有[分别说明](https://www.bandshed.net/avldrumkits/)。本项目仅提供原创乐曲、成品及工程重建所需的自写代码。
