# 码小课

安卓离线编程学习应用，包含 C、C++、C# 和 Python 课程、代码编辑器、输出判题、学习计划与本地笔记。

Android 工程在 work/android/app。课程、界面、静态资源生成脚本及测试位于 work 和 work/v2。APK 所用的离线运行库随工程保存在 app/src/main/assets/engine。

## 构建

在 Windows 安装 Node.js 和 Python 3.11 或更高版本。在 work 目录运行 npm ci，再运行 node android/front.cjs 更新界面。Android SDK 35、Build Tools 35 和 JDK 17 的目录布局见 work/android/tools_setup.py 和 package.py。准备对应工具后运行 work/android/sign.ps1。首次签名会生成本地密钥。已有版本的覆盖更新需要原签名密钥。
