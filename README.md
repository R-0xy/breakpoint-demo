# BreakPoint · 促销规则攻防指挥台

[打开免登录交互 Demo](https://r-0xy.github.io/breakpoint-demo/) · [项目源代码与部署说明](https://github.com/qing-2114/HuaWei-ICT-BreakPoint) · [AgentArts 联调记录](https://r-0xy.github.io/breakpoint-demo/evidence.html)

选择「凑单部分退货未重算」，点击「启动攻防」，再点「应用补丁并复测」。将成本率由 60% 改为 64%，重新计算并比较结果。也可以修改订单量、条款或切换到分批退货案例。

本仓库托管网页演示版。浏览器通过 Web Worker 和 WebAssembly 运行 [v1.5.2 本地规则引擎](https://github.com/qing-2114/HuaWei-ICT-BreakPoint/tree/611c4127ab6a337eb0f1df7fe84e3d881f6b3b8e)，使用合成订单，不向服务端提交输入，不调用云端大模型。规则解析采用项目内置的确定性策略，支持范围见原项目。另附五组华为云 AgentArts 历史联调记录，方便与本地计算核对。金额和敞口均为参数化模拟，条款建议需人工审核。

浏览器适配的 Python 源码位于 `runtime/engine.zip`。运行时使用 [Pyodide 0.27.7](https://github.com/pyodide/pyodide/tree/0.27.7) 和 [CPython 3.12](https://github.com/python/cpython/tree/3.12)，许可证见 [Pyodide](runtime/LICENSE-Pyodide.txt) 与 [Python](runtime/LICENSE-Python.txt)。模块在同源目录加载，首次访问约需下载 13 MB。
