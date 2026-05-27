# 教师身体磨损年检 H5

这是一个可直接部署到 GitHub Pages 的静态 H5 页面，包含：

- 18题教师身体磨损测试
- 进度条、弹幕、中场彩蛋、最后3题悬念
- 自动计分与6档结果页
- 付费解锁演示与分享解锁演示
- 移动端自适应

## 本地预览

直接双击 `index.html` 可以预览。也可以启动一个静态服务器：

```powershell
python -m http.server 8080
```

然后打开：

```text
http://localhost:8080
```

## 部署到 GitHub Pages

1. 新建一个 GitHub 仓库。
2. 上传 `index.html`、`styles.css`、`app.js`、`README.md`。
3. 进入仓库 `Settings` → `Pages`。
4. Source 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`。
6. 保存后等待 GitHub 生成访问链接。

## 接入真实支付或分享

当前 `app.js` 中的 `payBtn` 是演示解锁：

```js
$("payBtn").addEventListener("click", () => unlockVip("pay"));
```

上线时可以替换为你的支付接口或小程序支付跳转。分享按钮已经支持浏览器原生分享，桌面端会复制分享文案并用计数模拟3次分享。
