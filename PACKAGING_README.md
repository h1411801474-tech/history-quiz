# 不会说话的历史 v2 · 手机端打包说明（Android APK / iOS PWA）

## 当前环境

2026-12-29 本机检测：

- JDK 17：`C:\Program Files\Eclipse Adoptium\jdk-17.0.21.10002-hotspot`（`java 17.0.21.1`）
- Android SDK：`C:\Users\Administrator\AppData\Local\Android\Sdk`
  - 截至最后一次检测，`platforms` / `build-tools` 仍在由 Android Studio 落盘；
    本机已等待 10 分钟未完成，因此本轮不伪造 APK 路径。
- Node.js v26.14.0，npm 11.21.3
- Capacitor 6.2.4 + JDK 17（Capacitor 7 起需要 JDK 21）
- SQLite 插件 6.0.2、File Picker 插件 6.2.0

SDK 就绪后执行：

```powershell
cd I:\历史\quiz_app\mobile_capacitor
npm install
npm run build
npx cap sync android
cd android
.\gradlew.bat assembleDebug
```

期望产物与复制位置：

```text
mobile_capacitor\android\app\build\outputs\apk\debug\app-debug.apk
→ I:\历史\quiz_app\release\android_apk\不会说话的历史.apk
```

## v2 手机端新增

- 5 大玩法：时空行者、时空侦探、时间线大挑战、街机小游戏、智能复盘。
- 本机离线账号：`local-services.js` 用 localStorage 保存独立 profile store
  （账号、尝试、错题、收藏、笔记、闯关星级、图鉴、成就、每日、史币）。
- 五维能力雷达与弱项诊断、错题艾宾浩斯复习、笔记 Markdown 导出。
- 答题 HUD：局内道具 50/50、锦囊、跳过、续命；A/B/C/D + 1-4 键位；解析抽屉。
- 时空侦探、时间线之前/之后、时代排排看、史海连线、离线 SVG 地图。
- 图鉴藏馆、史币兑换、成就、头像框、称号与 JSON 存档导出/导入。
- 全部离线：不使用外部 CDN 字体/图标/地图/JS；地图与时间线锚点为本地 JSON/SVG。
- PWA 缓存升级到 `buhuihua-v2`，并缓存世界地图与时间线锚点。

## 离线架构

- `@capacitor-community/sqlite` 负责本机离线题库（`history_lit_quiz.db`）。
- `@capawesome/capacitor-file-picker` 负责选择外部 `.db`。
- `ExternalDbImporterPlugin`（Android Java）把选中的 `.db` 复制到应用私有
  `databases/history_lit_quiz.db`。
- `www/native-bridge.js` 在原生环境拦截 `/api/*`：
  - 题库统计、抽题、每日一榜、错题/收藏取题、抽检、搜索、编辑、上下架、纠错；
  - `/api/accounts/*` 走 `src/local-services.js` 的离线 profile store；
  - `/api/modes/*`、`/api/topics`、`/api/quiz/topic` 走本机题库 + 本地 JSON；
  - 本机离线 / 连接电脑端可在管理弹窗切换。
- 手机端 `.db` 导入替换的是应用私有数据库，不上传到网络。

## GitHub 免费云端出 APK

1. 把 `mobile_capacitor` 作为仓库根目录（确保 `.github/workflows/build-apk.yml` 在根目录）。
2. Actions → Build Android APK → Run workflow。
3. 运行结束后下载 `buhuihua-lishi-apk` artifact，解压得到 `不会说话的历史.apk`。

工作流：Node 22 + Temurin JDK 17 + Android SDK → `npm ci` → `npm run sync` →
`./gradlew assembleDebug` → 上传 APK。debug 签名可直接侧载。

## iOS PWA

不打包 IPA：

1. 用 HTTPS（或 localhost）托管 `frontend/`。
2. iPhone Safari 打开 → 分享 → 添加到主屏幕。
3. 独立 App 形态启动；纯局域网 HTTP 可答题，但 Service Worker 安装受限。

## 自定义插件源码

- JS 桥：`src/native-bridge.js`
- 离线账号/玩法服务：`src/local-services.js`
- Android 插件：`android/app/src/main/java/com/qingjian/wenshi/ExternalDbImporterPlugin.java`
- 注册：`android/app/src/main/java/com/qingjian/wenshi/MainActivity.java`

## 目录说明

```text
mobile_capacitor/
├─ src/native-bridge.js              # 原生 SQLite / 文件选择 / 电脑地址切换
├─ src/local-services.js             # v2 离线账号、雷达、笔记、新玩法
├─ www/                              # frontend 副本 + 打包后的原生桥
├─ android/                          # Capacitor Android 工程
├─ .github/workflows/build-apk.yml   # GitHub Actions 出 APK
├─ scripts/build-web.mjs
├─ scripts/build-native-bridge.mjs
├─ test-local-services.mjs           # 离线账号/玩法服务自动化测试
└─ capacitor.config.json
```
