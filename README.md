# BreakPoint · 促销规则攻防指挥台

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-5e52ba)](https://r-0xy.github.io/breakpoint-demo/) [![Latest Release](https://img.shields.io/badge/Latest-Release-236b50)](https://github.com/R-0xy/breakpoint-demo/releases/latest) ![JavaScript + Python](https://img.shields.io/badge/Language-JavaScript%20%2B%20Python-28629a)

**[Try BreakPoint · 免登录在线体验](https://r-0xy.github.io/breakpoint-demo/)** · [AgentArts records · 历史联调记录](https://r-0xy.github.io/breakpoint-demo/evidence.html)

What happens to a discount when a shopper returns part of an order? Run a synthetic order through the original rule, apply a patch and compare the two outcomes in your browser.

凑单后只退一部分商品，优惠还应该保留吗？用合成订单复现退货过程，对比修补前后的金额和敞口。演示界面为中文，计算在浏览器内完成。

## Try one case · 复测一笔订单

1. Select **凑单部分退货未重算** and press **启动攻防**. 选择该案例，先观察原规则的计算结果。
2. Choose **应用补丁并复测** to compare results. 应用补丁并复测，检查差额是否消失。
3. Change the cost rate from 60% to 64%, or try **分批退货**. 调高成本率或改为分批退货，检查哪些情况仍需人工审核。

## Local preview · 本地预览

Serve the repository root with Python 3, then open `http://127.0.0.1:8000/`. The worker fetches its runtime over HTTP.<br>
在仓库根目录执行以下命令，再用浏览器打开上述地址。请通过 HTTP 加载运行时，勿直接双击 HTML。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Engine and scope · 引擎与边界

A Web Worker runs the Python rules in `runtime/engine.zip` through Pyodide and WebAssembly. The AgentArts records are historical examples. The live demo uses synthetic data and deterministic rules; review proposed terms manually.

[原项目与部署说明](https://github.com/qing-2114/HuaWei-ICT-BreakPoint) · 本仓库托管网页演示版。浏览器通过 Web Worker 和 WebAssembly 运行 [v1.5.2 本地规则引擎](https://github.com/qing-2114/HuaWei-ICT-BreakPoint/tree/611c4127ab6a337eb0f1df7fe84e3d881f6b3b8e)，使用合成订单，不向服务端提交输入，不调用云端大模型。规则解析采用项目内置的确定性策略，支持范围见原项目。另附五组华为云 AgentArts 历史联调记录，方便与本地计算核对。金额和敞口均为参数化模拟，条款建议需人工审核。

浏览器适配的 Python 源码位于 `runtime/engine.zip`。运行时使用 [Pyodide 0.27.7](https://github.com/pyodide/pyodide/tree/0.27.7) 和 [CPython 3.12](https://github.com/python/cpython/tree/3.12)，许可证见 [Pyodide](runtime/LICENSE-Pyodide.txt) 与 [Python](runtime/LICENSE-Python.txt)。模块在同源目录加载，首次访问约需下载 13 MB。
