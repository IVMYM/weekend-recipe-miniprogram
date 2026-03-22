# 图片资源说明

本项目使用在线图片（Unsplash）作为示例，实际开发请替换为自己的图片资源。

## 需要的图标资源

将以下图标放入此目录，用于 tabBar 和页面：

### TabBar 图标（64x64px，PNG格式）
- home.png / home-active.png - 首页
- fridge.png / fridge-active.png - 冰箱
- camera.png / camera-active.png - 拍照
- profile.png / profile-active.png - 我的

### 占位图标（可选）
可以使用 emoji 替代，无需图片资源：
- 🏠 首页
- 🧊 冰箱
- 📷 拍照
- 👤 我的

## 食谱图片

当前使用 Unsplash 在线图片，格式：
```
https://images.unsplash.com/photo-{ID}?w=400
```

### 建议的本地替换方案

1. 下载高质量美食图片
2. 放入 `images/recipes/` 目录
3. 修改 `data/recipes.js` 中的图片路径：

```javascript
{
  image: '/images/recipes/tomato-egg-noodle.jpg'
}
```

## 图标设计规范

- 尺寸：64x64px（tabBar），其他按需
- 格式：PNG（透明背景）
- 风格：线性图标，2px描边
- 颜色：
  - 默认：#999999
  - 激活：#FF6B6B

## 推荐图标库

- [Iconfont](https://www.iconfont.cn/) - 阿里巴巴矢量图标
- [Flaticon](https://www.flaticon.com/) - 免费矢量图标
- [Heroicons](https://heroicons.com/) - SVG图标
