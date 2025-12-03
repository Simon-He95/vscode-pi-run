import { createExtension, createTerminal, registerTerminalLinkProvider } from '@vscode-use/utils'
import * as vscode from 'vscode'

export = createExtension(() => {
  registerTerminalLinkProvider((context) => {
    // 返回终端中可点击的链接
    // 匹配 shortcut command: pnpm install, 给 commands 后面的部分添加链接
    const line = context.line
    const regex = /(shortcut command:\s*)(.*)/
    if (regex.test(line)) {
      const match = line.match(regex)!
      return [
        { startIndex: match.index! + match[1].length, length: match[2].length, tooltip: 'Run Command', script: match[2] },
      ]
    }
    return []
  }, (link) => {
    // 处理链接点击事件
    const activeTerminal = vscode.window.activeTerminal as any
    if (activeTerminal) {
      if (activeTerminal.shellIntegration) {
        // 当前终端可以直接使用
        activeTerminal.sendText((link as any).script)
        lastSentCommand = (link as any).script
      }
      else {
        // 新开终端
        const pi = createTerminal('pi-command')
        pi.sendText((link as any).script)
        lastSentCommand = (link as any).script
      }
    }
  })
})
