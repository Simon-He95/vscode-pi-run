<p align="center">
<img height="200" src="./assets/kv.png" alt="vscode-starter">
</p>
<p align="center"> <a href="./README.md">English</a> | 简体中文</p>

vscode-starter 是一个用于快速创建 vscode 插件项目的模板,它可以帮助你快速创建一个 vscode 插件项目,让你专注于插件的开发.

这个扩展专门为 Raspberry Pi（以及类似的轻量/嵌入式环境）设计，这些环境中 shell 的命令历史经常无法像桌面系统那样可靠地写入历史文件。 在这些设备上，执行完命令后有时无法通过按向上箭头来回忆上一个命令。该扩展提供了一个快捷命令/快捷键，可以将上一次通过扩展发送到集成终端的文本再次发送到活动终端，让您无需重新输入就能再次运行命令。

## 关于此扩展 — 适用于 Pi 的快速重发

- 问题：在许多 Raspberry Pi 设置（以及其他受限系统）中，shell 不一定会将刚刚执行的命令写入历史文件。这意味着按上箭头键无法可靠地找回上一个命令。
- 解决方案：该扩展会记录扩展发送到集成终端的最后一段文本，并提供一个命令 / 快捷键将该文本再次发送到当前活动的终端 — 这在 Pi 设备上非常方便，可以节省重复输入长命令的时间。

### 功能

- 将最后一次通过扩展发送到终端的命令再次发送到活动终端。
- 通过命令面板触发，或绑定自定义键盘快捷键以便快速访问。
- 针对无法可靠写入历史的系统（如 Raspberry Pi）进行了优化。

### 使用方法

1. 像平常一样在集成终端中运行命令。
2. 打开命令面板并运行 “Pi: Re-run Last Command” 命令（或扩展实现的具体命令名）。
3. （可选）在 VS Code 中为该命令绑定键盘快捷键以便更快访问。

示例快捷键绑定（可选）：

打开 设置 → 键盘快捷方式，添加为扩展提供的命令（例如 `extension.piRunLastCommand`）的绑定。

### 为什么要使用这个扩展

在资源受限的系统（例如 Raspberry Pi）上，shell 的历史持久化行为可能与桌面系统不同 — 通常最后执行的命令不会及时写入历史以便通过上键检索。该扩展提供了一种实用的解决方法：快速、可靠地将上次发送的命令重发到终端，而无需手动重输。

### 安装

- 从 VS Code Marketplace 安装，或在开发时本地加载扩展。
- 安装后，你可以在命令面板中找到这个命令并给它绑定一个键盘快捷键。

## Installation

- [@vscode-use/utils](https://github.com/vscode-use/utils)

## :coffee:

[请我喝一杯咖啡](https://github.com/Simon-He95/sponsor)

## License

[MIT](./license)

## Sponsors

<p align="center">
  <a href="https://cdn.jsdelivr.net/gh/Simon-He95/sponsor/sponsors.svg">
    <img src="https://cdn.jsdelivr.net/gh/Simon-He95/sponsor/sponsors.png"/>
  </a>
</p>
