# Nguồn ảnh: giải phẫu AI agent

Dùng nội bộ cho keynote, không công bố.

| File | Cấp | Chú thích | Nguồn | Tác giả |
|---|---|---|---|---|
| llm-jalammar-gpt3-overview.gif | llm | Mô hình ngôn ngữ: chữ vào, chữ ra (ảnh động) | https://jalammar.github.io/how-gpt3-works-visualizations-animations/ | Jay Alammar |
| llm-jalammar-generate-tokens.gif | llm | Máy sinh từng token một, nối dần thành câu trả lời (ảnh động) | https://jalammar.github.io/how-gpt3-works-visualizations-animations/ | Jay Alammar |
| llm-jalammar-context-window.gif | llm | Mỗi token mới được đưa lại vào cửa sổ ngữ cảnh (ảnh động) | https://jalammar.github.io/how-gpt3-works-visualizations-animations/ | Jay Alammar |
| llm-jalammar-autoregression.gif | llm | Tự hồi quy: đoán từ kế tiếp rồi lặp lại (ảnh động) | https://jalammar.github.io/illustrated-gpt2/ | Jay Alammar |
| llm-hf-next-token.gif | llm | Đoán token kế tiếp cho tới khi gặp token kết thúc (ảnh động) | https://huggingface.co/learn/agents-course/unit1/introduction | Hugging Face Agents Course |
| llm-bytebytego-how-chatgpt-works.jpeg | llm | ChatGPT hoạt động thế nào: huấn luyện và trả lời | https://bytebytego.com/guides/how-does-chatgpt-work | ByteByteGo |
| augmented-anthropic-augmented-llm.png | augmented | LLM tăng cường: LLM nối với tìm kiếm, công cụ, bộ nhớ | https://www.anthropic.com/research/building-effective-agents | Anthropic |
| augmented-hf-system-prompt-tools.png | augmented | Lời dặn hệ thống có kèm danh sách công cụ cho LLM | https://huggingface.co/learn/agents-course/unit1/introduction | Hugging Face Agents Course |
| augmented-microsoft-what-are-agents.png | augmented | Agent là gì: LLM, công cụ, bộ nhớ, môi trường | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| augmented-microsoft-agent-components.png | augmented | Các thành phần của một agent trong framework | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| loop-hf-agent-cycle.gif | loop | Vòng lặp agent: nghĩ, làm, quan sát (ảnh động) | https://huggingface.co/learn/agents-course/unit1/introduction | Hugging Face Agents Course |
| loop-hf-thought-action-observation.gif | loop | Chu trình Thought-Action-Observation (ảnh động) | https://huggingface.co/learn/agents-course/unit1/introduction | Hugging Face Agents Course |
| loop-hf-react.png | loop | ReAct: xen kẽ suy luận và hành động | https://huggingface.co/learn/agents-course/unit1/introduction | Hugging Face Agents Course |
| loop-lilianweng-react-trajectories.png | loop | Ví dụ quỹ đạo ReAct so với chỉ suy luận/chỉ hành động | https://lilianweng.github.io/posts/2023-06-23-agent/ | Lilian Weng |
| loop-anthropic-autonomous-agent.png | loop | Agent tự chủ: người giao việc, LLM lặp hành động với môi trường | https://www.anthropic.com/research/building-effective-agents | Anthropic |
| loop-anthropic-coding-agent-flow.png | loop | Luồng việc của một agent lập trình | https://www.anthropic.com/research/building-effective-agents | Anthropic |
| loop-hf-code-vs-json-actions.png | loop | Hành động dạng code so với dạng JSON | https://huggingface.co/learn/agents-course/unit1/introduction | Hugging Face Agents Course |
| anatomy-lilianweng-overview.png | anatomy | Giải phẫu agent: lập kế hoạch, bộ nhớ, công cụ, hành động | https://lilianweng.github.io/posts/2023-06-23-agent/ | Lilian Weng |
| anatomy-lilianweng-memory-types.png | anatomy | Các loại bộ nhớ: ngắn hạn, dài hạn, giác quan | https://lilianweng.github.io/posts/2023-06-23-agent/ | Lilian Weng |
| anatomy-lilianweng-reflexion.png | anatomy | Reflexion: agent tự rút kinh nghiệm sau mỗi lần thử | https://lilianweng.github.io/posts/2023-06-23-agent/ | Lilian Weng |
| anatomy-lilianweng-generative-agents.png | anatomy | Generative Agents: ghi nhớ, phản tư, lên kế hoạch | https://lilianweng.github.io/posts/2023-06-23-agent/ | Lilian Weng |
| anatomy-bytebytego-what-is-ai-agent.png | anatomy | AI agent là gì: nhận thức, suy nghĩ, hành động, học | https://bytebytego.com/guides/what-is-an-ai-agent | ByteByteGo |
| anatomy-survey-agent-framework.png | anatomy | Khung kiến trúc agent: hồ sơ, bộ nhớ, lập kế hoạch, hành động | https://github.com/Paitesanshi/LLM-Agent-Survey | Wang et al., "A Survey on LLM-based Autonomous Agents" |
| context-langchain-write-select-compress-isolate.png | context | Bốn cách quản ngữ cảnh: ghi, chọn, nén, tách | https://blog.langchain.com/context-engineering-for-agents/ | LangChain (Lance Martin) |
| context-langchain-context-types.png | context | Các loại ngữ cảnh đổ vào cửa sổ của LLM | https://blog.langchain.com/context-engineering-for-agents/ | LangChain (Lance Martin) |
| context-langchain-figure5.png | context | Minh hoạ kỹ thuật ngữ cảnh trong agent | https://blog.langchain.com/context-engineering-for-agents/ | LangChain (Lance Martin) |
| context-anthropic-prompt-vs-context.png | context | Kỹ thuật prompt so với kỹ thuật ngữ cảnh | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | Anthropic |
| context-anthropic-system-prompt-calibration.png | context | Viết lời dặn hệ thống vừa đủ: không quá cứng, không quá mơ hồ | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | Anthropic |
| context-microsoft-context-types.png | context | Các loại ngữ cảnh cần quản lý | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| context-microsoft-agentic-rag-loop.png | context | Agentic RAG: tìm, đánh giá, tìm lại cho tới khi đủ | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| patterns-anthropic-prompt-chaining.png | patterns | Chuỗi prompt: bước này nối bước kia, có cổng kiểm | https://www.anthropic.com/research/building-effective-agents | Anthropic |
| patterns-anthropic-routing.png | patterns | Định tuyến: phân loại rồi chuyển đúng nơi xử lý | https://www.anthropic.com/research/building-effective-agents | Anthropic |
| patterns-anthropic-parallelization.png | patterns | Song song: chia việc chạy cùng lúc rồi gộp | https://www.anthropic.com/research/building-effective-agents | Anthropic |
| patterns-anthropic-orchestrator-workers.png | patterns | Điều phối - thợ: một LLM chia việc cho nhiều LLM | https://www.anthropic.com/research/building-effective-agents | Anthropic |
| patterns-anthropic-evaluator-optimizer.png | patterns | Chấm - sửa: một LLM làm, một LLM chấm, lặp lại | https://www.anthropic.com/research/building-effective-agents | Anthropic |
| patterns-microsoft-self-correction.png | patterns | Tự sửa lỗi: agent kiểm lại kết quả và làm lại | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| multi-anthropic-research-architecture.png | multi | Hệ nghiên cứu nhiều agent: agent chính và các agent con | https://www.anthropic.com/engineering/multi-agent-research-system | Anthropic |
| multi-anthropic-research-process.png | multi | Quy trình chi tiết: lập kế hoạch, giao việc, tổng hợp, trích dẫn | https://www.anthropic.com/engineering/multi-agent-research-system | Anthropic |
| multi-langgraph-supervisor.png | multi | Kiến trúc giám sát: một agent sếp điều các agent chuyên môn | https://github.com/langchain-ai/langgraph-supervisor-py | LangChain |
| multi-langgraph-swarm.png | multi | Kiến trúc bầy: các agent tự chuyển việc cho nhau | https://github.com/langchain-ai/langgraph-swarm-py | LangChain |
| multi-microsoft-group-chat.png | multi | Nhóm agent trò chuyện chung để giải việc | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| multi-microsoft-hand-off.png | multi | Chuyển giao việc giữa các agent | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| multi-lilianweng-hugginggpt.png | multi | HuggingGPT: LLM điều phối nhiều mô hình chuyên biệt | https://lilianweng.github.io/posts/2023-06-23-agent/ | Lilian Weng |
| protocols-mcp-simple-diagram.png | protocols | MCP: ứng dụng AI nối với nhiều nguồn dữ liệu và công cụ | https://modelcontextprotocol.io | Model Context Protocol (Anthropic) |
| protocols-mcp-connects.gif | protocols | MCP nối mọi thứ lại với nhau (ảnh động) | https://blog.modelcontextprotocol.io | Model Context Protocol |
| protocols-microsoft-mcp.png | protocols | Sơ đồ MCP: host, client, server | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| protocols-microsoft-a2a.png | protocols | Sơ đồ A2A: agent nói chuyện với agent | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| protocols-a2a-actors.png | protocols | Các vai trong A2A: người dùng, agent gọi, agent nhận | https://a2a-protocol.org | A2A Project (Google) |
| protocols-a2a-and-mcp.png | protocols | A2A giữa các agent, MCP giữa agent và công cụ | https://a2a-protocol.org | A2A Project (Google) |
| protocols-a2a-agentic-stack.png | protocols | Tầng lớp của hệ agent: mô hình, framework, MCP, A2A | https://a2a-protocol.org | A2A Project (Google) |
| production-hf-observability-evaluation.png | production | Quan sát và chấm điểm agent khi chạy thật | https://huggingface.co/learn/agents-course/bonus-unit2/introduction | Hugging Face Agents Course |
| production-smolagents-tracing.gif | production | Xem vết từng bước agent chạy (ảnh động) | https://huggingface.co/docs/smolagents/tutorials/inspect_runs | Hugging Face smolagents |
| production-microsoft-human-in-the-loop.png | production | Người duyệt trong vòng lặp trước khi agent hành động | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| production-microsoft-threats.png | production | Các mối đe doạ an toàn với agent | https://github.com/microsoft/ai-agents-for-beginners | Microsoft |
| production-smolagents-sandbox.png | production | Chạy code của agent trong hộp cát an toàn | https://huggingface.co/docs/smolagents/tutorials/secure_code_execution | Hugging Face smolagents |
| production-survey-applications-evaluation.png | production | Ứng dụng và cách đánh giá agent | https://github.com/Paitesanshi/LLM-Agent-Survey | Wang et al., survey |
