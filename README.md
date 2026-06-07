# 🎮 游戏合集网站

一个包含多个经典小游戏的网站合集，左侧游戏列表导航，点击即可进入对应游戏。

## ✨ 特点

- 🎯 **左侧导航栏**：清晰的图标列表，点击即可切换游戏
- 🎮 **多款游戏**：记忆配对、反应速度、贪吃蛇、2048等
- 📱 **响应式设计**：适配手机和电脑屏幕
- 🎨 **现代UI设计**：渐变背景、卡片式布局
- 🚀 **纯静态网站**：无需服务器，直接打开即可运行

## 🎮 游戏列表

| 游戏 | 描述 | 操作方式 |
|------|------|----------|
| 🧠 记忆配对 | 考验记忆力的卡片配对游戏 | 点击卡片 |
| ⚡ 反应速度 | 测试你的反应速度 | 点击按钮 |
| 🐍 贪吃蛇 | 经典贪吃蛇游戏 | 方向键控制 |
| 🔢 2048 | 数字合成益智游戏 | 方向键控制 |

## 📂 项目结构

```
game-collection/
├── index.html          # 主页（游戏列表导航）
├── styles.css          # 主页样式
├── script.js           # 主页逻辑（游戏切换）
├── games/              # 游戏文件夹
│   ├── memory-game.html    # 记忆配对游戏
│   ├── reaction-game.html  # 反应速度测试
│   ├── snake-game.html     # 贪吃蛇游戏
│   └── 2048-game.html      # 2048游戏
├── README.md           # 项目说明
└── .gitignore          # Git忽略配置
```

## 🚀 快速开始

### 方法1：直接打开

1. 双击打开 `index.html` 文件
2. 在浏览器中查看游戏合集
3. 点击左侧图标开始游戏

### 方法2：本地服务器

```bash
# 使用Python启动本地服务器
python -m http.server 8000

# 或使用Node.js
npx serve
```

然后访问 `http://localhost:8000`

## 🌐 GitHub Pages部署

### 步骤1：创建GitHub仓库

1. 登录GitHub，创建新仓库
2. 仓库名：`game-collection`
3. 选择Public，点击Create

### 步骤2：上传文件

1. 点击「Add file」→「Upload files」
2. 上传所有项目文件
3. 提交信息：`Initial commit - 游戏合集`
4. 点击「Commit changes」

### 步骤3：启用GitHub Pages

1. 进入仓库Settings
2. 找到Pages选项
3. Source选择：`main`分支 + `/root`目录
4. 点击Save
5. 访问：`https://你的用户名.github.io/game-collection`

## 🎯 游戏玩法

### 记忆配对 🧠
- 点击「开始游戏」
- 点击卡片翻转查看图案
- 找到所有匹配的卡片对
- 用时越短、步数越少，得分越高

### 反应速度 ⚡
- 点击「开始测试」
- 等待按钮变色
- 尽快点击按钮
- 查看你的反应时间

### 贪吃蛇 🐍
- 使用方向键控制蛇移动
- 吃到食物增长身体
- 避免撞墙或撞到自己
- 得分越高越好

### 2048 🔢
- 使用方向键移动方块
- 相同数字合并成更大的数字
- 目标是达到2048
- 得分越高越好

## 🔧 自定义扩展

### 添加新游戏

1. 在 `games/` 文件夹创建新游戏HTML文件
2. 在 `index.html` 的游戏列表中添加新项：

```html
<div class="game-item" data-game="new-game">
    <div class="game-icon">🎯</div>
    <div class="game-info">
        <div class="game-title">新游戏</div>
        <div class="game-desc">游戏描述</div>
    </div>
</div>
```

3. 在 `script.js` 的 `games` 对象中添加配置：

```javascript
this.games = {
    'new-game': {
        title: '新游戏',
        url: 'games/new-game.html',
        icon: '🎯'
    }
}
```

### 修改样式

- 主页样式：修改 `styles.css`
- 游戏样式：修改对应游戏HTML文件中的 `<style>` 部分

## 📱 响应式设计

- **桌面端**：左侧280px导航栏 + 右侧游戏区域
- **手机端**：左侧200px导航栏 + 自适应游戏区域
- 所有游戏都支持手机触屏操作

## 🎨 技术栈

- **前端**：HTML5 + CSS3 + JavaScript (ES6+)
- **布局**：Flexbox + Grid
- **样式**：渐变背景、卡片式设计、动画效果
- **游戏**：Canvas绑定、DOM操作、事件监听

## 📝 更新日志

### v1.0.0 (2026-06-07)
- ✅ 创建游戏合集主页
- ✅ 实现左侧导航栏
- ✅ 集成记忆配对游戏
- ✅ 集成反应速度测试
- ✅ 集成贪吃蛇游戏
- ✅ 集成2048游戏
- ✅ 完成响应式设计
- ✅ GitHub Pages部署支持

## 🤝 贡献

欢迎贡献新游戏或改进现有游戏！

1. Fork本仓库
2. 创建新分支 (`git checkout -b feature/new-game`)
3. 提交更改 (`git commit -m 'Add new game'`)
4. 推送到分支 (`git push origin feature/new-game`)
5. 创建Pull Request

## 📄 License

MIT License - 可自由使用、修改和分发

## 🙏 致谢

感谢所有经典游戏的灵感来源！

---

**🎮 享受游戏！欢迎Star和Fork！**