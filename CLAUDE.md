# SecondMe 集成项目

## 应用信息

- **App Name**: HuntMe
- **Client ID**: ba9c898a-***

## API 文档

开发时请参考官方文档（从 `.secondme/state.json` 的 `docs` 字段读取）：

| 文档 | 配置键 | 链接 |
|------|--------|------|
| 快速入门 | `docs.quickstart` | https://develop-docs.second.me/zh/docs |
| OAuth2 认证 | `docs.oauth2` | https://develop-docs.second.me/zh/docs/authentication/oauth2 |
| API 参考 | `docs.api_reference` | https://develop-docs.second.me/zh/docs/api-reference/secondme |
| 错误码 | `docs.errors` | https://develop-docs.second.me/zh/docs/errors |

## 关键信息

- **API 基础 URL**: `https://app.mindos.com/gate/lab`
- **OAuth 授权 URL**: `https://go.second.me/oauth/`
- **Access Token 有效期**: 2 小时
- **Refresh Token 有效期**: 30 天

> 所有 API 端点配置请参考 `.secondme/state.json` 中的 `api` 和 `docs` 字段

## 已选模块

- `auth` - OAuth 认证
- `profile` - 用户信息展示（兴趣标签、软记忆）
- `chat` - 聊天功能
- `note` - 笔记功能

## 权限列表 (Scopes)

根据 App Info 中的 Allowed Scopes：

| 权限 | 说明 | 状态 |
|------|------|------|
| `user.info` | 用户基础信息 | ✅ 已授权 |
| `user.info.shades` | 用户兴趣标签 | ✅ 已授权 |
| `user.info.softmemory` | 用户软记忆 | ✅ 已授权 |
| `chat` | 聊天功能 | ✅ 已授权 |
| `note.add` | 添加笔记 | ✅ 已授权 |
