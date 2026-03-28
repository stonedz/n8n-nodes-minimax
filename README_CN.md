# n8n-nodes-minimax

[English](README.md)

这是一个 [n8n](https://n8n.io/) 社区节点，让你可以在 n8n 工作流中使用 [MiniMax AI](https://www.minimax.io/)。

MiniMax 提供强大的大语言模型，包括 MiniMax-M2.7、M2.5、M2.1、M2 和 M2-her，适用于对话补全、推理、代码生成和角色扮演等场景。

[n8n](https://n8n.io/) 是一个 [公平代码许可](https://docs.n8n.io/reference/license/) 的工作流自动化平台。

## 安装

参照 n8n 社区节点文档中的 [安装指南](https://docs.n8n.io/integrations/community-nodes/installation/) 进行安装。

**npm 包：** [n8n-nodes-minimax](https://www.npmjs.com/package/n8n-nodes-minimax)

## 包含节点

本包提供 **两个节点**：

| 节点 | 类型 | 说明 |
|------|------|------|
| **MiniMax** | 动作节点 | 独立的对话补全节点，用于工作流中直接调用 API |
| **MiniMax Chat Model** | AI 子节点 | 语言模型节点，可接入 n8n 的 **AI Agent**、**AI Chain** 等 AI 节点 |

## 凭证配置

1. 在 MiniMax 平台创建 API Key：
   - **国际版**：[platform.minimax.io](https://platform.minimax.io/user-center/basic-information/interface-key)
   - **中国版**：[platform.minimaxi.com](https://platform.minimaxi.com/user-center/basic-information/interface-key)
2. 在 n8n 中新建 **MiniMax API** 凭证。
3. 选择 **API 类型**（4 个选项）：

| API 类型 | 端点 | 计费方式 | 适用场景 |
|----------|------|----------|----------|
| **International — Standard** | `api.minimax.io` | 按 Token | 海外用户，按量付费 |
| **International — Coding Plan** | `api.minimax.io/anthropic` | 订阅制 | 海外用户，AI 编程工具 |
| **中国版 — Standard** | `api.minimaxi.com` | 按 Token | 中国大陆用户，按量付费 |
| **中国版 — Coding Plan** | `api.minimaxi.com/anthropic` | 订阅制 | 中国大陆用户，AI 编程工具 |

4. 粘贴你的 API Key。
5. （仅 Standard）如需使用旧版 v1 API，可选填 **Group ID**。

> **重要提示：**
> - 国际版与中国版使用**不同的域名和 API Key**，不可互换。
> - Standard 与 Coding Plan 使用**不同的 API Key**，也不可互换。

## 支持的模型

| 模型 | 说明 |
|------|------|
| MiniMax-M2.7 | 最新旗舰，顶级性能 |
| MiniMax-M2.7 Highspeed | 同等 M2.7 性能，更快输出 |
| MiniMax-M2.5 | 旗舰性能，输出速度约 60 tokens/秒 |
| MiniMax-M2.5 Highspeed | 同等 M2.5 性能，输出速度约 100 tokens/秒 |
| MiniMax-M2.1 | 增强的编程能力 |
| MiniMax-M2.1 Highspeed | 更快版本，输出速度约 100 tokens/秒 |
| MiniMax-M2 | Agent 能力，高级推理 |
| M2-her | 多角色扮演与对话 |

## 使用方法

### MiniMax（动作节点）

在工作流中独立调用 API：

1. 在工作流中添加 **MiniMax** 节点。
2. 选择 **Chat > Complete** 作为资源和操作。
3. 选择模型并添加 Prompt 消息。
4. 可选配置 temperature、top_p、max_tokens 等参数。

### MiniMax Chat Model（AI 子节点）

作为语言模型接入 AI Agent、AI Chain 等 AI 节点：

1. 在工作流中添加 **AI Agent**（或 AI Chain）节点。
2. 点击 **Model** 插槽，选择 **MiniMax Chat Model**。
3. 配置 MiniMax API 凭证并选择模型。
4. 该模型将被 Agent 用于推理、工具调用和生成回复。

> **提示：** MiniMax-M2.5 和 M2 支持函数调用 / 工具使用（Function Calling），能够很好地配合需要调用工具（如 MCP、HTTP、代码执行）的 AI Agent 使用。

### 参数选项（动作节点）

| 选项 | Standard | Coding Plan | 说明 |
|------|:---:|:---:|------|
| Max Tokens | ✅ | ✅ | 限制生成文本的最大长度 |
| Temperature | ✅ | ✅ | 控制随机性（0–2） |
| Top P | ✅ | ✅ | 核采样多样性控制 |
| Frequency Penalty | ✅ | — | 降低 Token 重复率 |
| Presence Penalty | ✅ | — | 鼓励探索新话题 |
| Response Format | ✅ | — | 文本或 JSON 对象输出 |
| Simplify | ✅ | ✅ | 仅返回核心消息内容 |

## 相关资源

- **国际版**
  - [MiniMax API Documentation](https://platform.minimax.io/docs/api-reference/api-overview)
  - [Coding Plan Overview](https://platform.minimax.io/docs/coding-plan/intro)
- **中国版**
  - [MiniMax API 文档](https://platform.minimaxi.com/docs/api-reference/api-overview)
  - [Coding Plan 概要](https://platform.minimaxi.com/docs/coding-plan/intro)
- [n8n 社区节点文档](https://docs.n8n.io/integrations/community-nodes/)

## 许可证

[MIT](LICENSE.md)
