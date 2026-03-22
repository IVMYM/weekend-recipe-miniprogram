# 🍳 周末食谱助手 - 微信小程序

> 你的智能烹饪伙伴，让做饭变得简单有趣！

## ✨ 功能特性

### 核心功能
- 📖 **食谱推荐** - 按分类浏览，支持搜索
- 🧊 **冰箱管理** - 记录已有食材，智能推荐食谱
- 📸 **AI拍照识食材** - 拍照自动识别食材并添加到冰箱
- 👨‍🍳 **分步骤烹饪** - 图文并茂，语音播报每一步
- ❤️ **收藏系统** - 保存喜欢的食谱
- 📜 **浏览历史** - 自动记录看过的食谱

### 技术亮点
- 微信小程序原生开发
- 本地数据存储（收藏、历史、冰箱）
- 模拟AI图像识别
- 自定义CSS变量系统
- 响应式UI设计

## 📁 项目结构

```
weekend-recipe-miniprogram/
├── app.js              # 小程序入口
├── app.json            # 全局配置
├── app.wxss            # 全局样式
├── project.config.json # 项目配置
├── sitemap.json        # 站点地图
├── data/
│   └── recipes.js      # 食谱数据
├── utils/
│   └── helpers.js      # 工具函数
├── pages/
│   ├── index/          # 首页
│   ├── recipe/         # 食谱列表
│   ├── recipe-detail/  # 食谱详情
│   ├── cooking/        # 烹饪模式
│   ├── fridge/         # 冰箱管理
│   ├── camera/         # 拍照识图
│   ├── profile/        # 个人中心
│   ├── favorites/      # 我的收藏
│   └── history/        # 浏览历史
└── images/             # 图片资源
```

## 🚀 快速开始

### 1. 克隆项目
```bash
git clone <repository-url>
cd weekend-recipe-miniprogram
```

### 2. 导入微信开发者工具
1. 打开微信开发者工具
2. 选择「导入项目」
3. 选择项目根目录
4. 填写自己的 AppID（或选择测试号）
5. 点击「导入」

### 3. 运行预览
- 点击「编译」按钮
- 使用微信扫码预览

## 📊 数据说明

当前使用本地 mock 数据（data/recipes.js），包含6道经典菜谱：
- 番茄鸡蛋面
- 宫保鸡丁
- 清蒸鲈鱼
- 蒜蓉西兰花
- 红烧肉
- 蛋炒饭

### 切换真实数据
如需接入真实后端，修改 `data/recipes.js` 中的数据获取逻辑：

```javascript
// 替换为真实API调用
wx.request({
  url: 'https://your-api.com/recipes',
  success: (res) => {
    this.setData({ recipes: res.data })
  }
})
```

## 🔧 配置说明

### app.json 关键配置
```json
{
  "pages": [...],           // 页面路由
  "window": {...},          // 窗口表现
  "tabBar": {...},          // 底部导航
  "permission": {...}       // 权限声明
}
```

### 颜色主题
在 `app.wxss` 中定义了CSS变量：
- `--primary: #FF6B6B` - 主色调（珊瑚红）
- `--secondary: #4ECDC4` - 辅助色（青色）
- `--accent: #FFE66D` - 强调色（黄色）

## 📱 页面说明

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 首页 | /pages/index/index | 食谱推荐、分类浏览、搜索 |
| 食谱详情 | /pages/recipe-detail/recipe-detail | 食材清单、烹饪步骤 |
| 烹饪模式 | /pages/cooking/cooking | 分步指导、计时器 |
| 冰箱管理 | /pages/fridge/fridge | 食材录入、智能推荐 |
| 拍照识图 | /pages/camera/camera | AI识别食材 |
| 个人中心 | /pages/profile/profile | 用户信息、数据统计 |
| 我的收藏 | /pages/favorites/favorites | 收藏的食谱 |
| 浏览历史 | /pages/history/history | 历史记录 |

## 🗄️ 数据存储

使用微信小程序本地存储：

| Key | 说明 |
|-----|------|
| userInfo | 用户信息 |
| favorites | 收藏列表 |
| history | 浏览历史 |
| fridgeItems | 冰箱食材 |

### 数据迁移到云开发
如需使用微信云开发，在 `app.js` 中初始化：

```javascript
wx.cloud.init({
  env: 'your-env-id',
  traceUser: true
})
```

## 🎨 UI设计规范

### 颜色系统
- 主色：`#FF6B6B` (珊瑚红)
- 辅助色：`#4ECDC4` (青色)
- 背景：`#F7F7F7` (浅灰)
- 文字：`#2D3436` (深灰)

### 间距规范
- 容器内边距：30rpx
- 卡片间距：24rpx
- 圆角：16rpx (sm) / 24rpx (md) / 32rpx (lg)

### 字体规范
- 大标题：40rpx / 700
- 标题：32rpx / 700
- 正文：28rpx / 400
- 辅助文字：24rpx / 400

## 🔜 待优化项

- [ ] 接入真实AI图像识别API
- [ ] TTS语音播报功能完善
- [ ] 添加更多食谱数据
- [ ] 用户评论系统
- [ ] 食谱分享海报生成
- [ ] 云开发数据同步

## 📄 License

MIT License

## 🙏 致谢

- 食谱图片来源于 Unsplash
- 图标使用 emoji 简化实现

---

**Enjoy cooking! 🍳**
