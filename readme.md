
<p align="center">
<a href="https://github.com/ShiraiKuroko003/koishi-plugin-maimai-status">
<img width="130" alt="logo" src="https://github.com/user-attachments/assets/7c757f68-6d71-4d44-b89c-320ef6569ce8" />
<a>

# koishi-plugin-maimai-status

[![npm version](https://img.shields.io/npm/v/koishi-plugin-maimai-status?style=flat-square)](https://www.npmjs.com/package/koishi-plugin-maimai-status) [![npm downloads](https://img.shields.io/npm/dm/koishi-plugin-maimai-status?style=flat-square&color=blue)](https://www.npmjs.com/package/koishi-plugin-maimai-status) [![license](https://img.shields.io/npm/l/koishi-plugin-maimai-status?style=flat-square)](https://www.npmjs.com/package/koishi-plugin-maimai-status)


## 功能
- 查询舞萌DX服务器当前状态
- 上报至群聊/私聊，提前知晓服务器状况，避免白跑机厅一趟

## 安装
1. 在 Koishi 插件市场搜索 `koishi-plugin-maimai-status`，点击安装
2. 或使用 npm 安装：

	 ```bash
	 npm install koishi-plugin-maimai-status
	 ```
## 指令
- `有网吗`：查询一次服务器状态并返回

## 接口
- 状态：`GET https://mai.chongxi.us/api/bot`（[接口文档](https://mai.chongxi.us/docs/api-reference/status)）

## 更新日志

详见 [CHANGELOG.md](./CHANGELOG.md)

## 计划功能
- [x] 提供文字播报功能。
- [x] 适配由[isMaiDown](https://mai.chongxi.us/) by Chongx提供的的监测公开 API
## 已知问题
- 暂无，欢迎提交Issue及时反馈！

## 鸣谢
- [isMaiDown](https://mai.chongxi.us/) 提供当前的状态 API
- [Michaelwucoc](https://github.com/Michaelwucoc) 提供早期版本使用的状态 API

欢迎提交 Issue / PR 讨论改进

