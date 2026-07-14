# Visible Signal 网站发布说明

这是与论文主线一致的临床研究展示网站，用于说明便秘相关如厕/控便控尿困难何时可以作为启动综合老年评估（CGA）的临床可见信号。

## 网站不是什么

- 不是便秘导致认知损伤的因果计算器；
- 不自行计算经过临床验证的个体风险；
- 不诊断认知障碍、痴呆或衰弱；
- 不提供泻药、饮水量或其他治疗建议；
- 不替代临床判断和正式 CGA。

液体量拖动功能只用于显示管理情境，不改变风险阈值。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个空仓库。
2. 将本文件夹内的全部内容上传到仓库根目录，必须保留 `.github` 文件夹。
3. 提交并推送到 `main` 分支。
4. 进入仓库的 `Settings > Pages`，将发布来源设为 `GitHub Actions`。
5. 进入 `Actions` 页面，等待 `Deploy website to GitHub Pages` 运行完成。

发布地址通常为：

```text
https://你的GitHub用户名.github.io/仓库名/
```

## 本地预览

需要 Node.js 20 或更高版本以及 pnpm：

```bash
pnpm install
pnpm dev
```

正式构建检查：

```bash
pnpm build
pnpm preview
```

## 论文中何时加入网站

只有在 GitHub Pages 公开地址稳定、版本冻结，并通过 Zenodo 等平台获得永久 DOI 后，才建议在 Data sharing statement 或 Supplementary Methods 中加入网址。不要在标题、摘要和主要结果中把它描述为已经验证的临床计算器。

具体文字见 `WEBSITE_MANUSCRIPT_INTEGRATION.md`。
