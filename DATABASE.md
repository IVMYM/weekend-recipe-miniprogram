# 🗄️ 数据库设计

## 方案一：本地存储（当前实现）

使用微信小程序 `wx.setStorageSync` 本地存储：

```javascript
// 存储结构
{
  "userInfo": {           // 用户信息
    "nickName": "用户名",
    "avatarUrl": "头像URL",
    "city": "城市"
  },
  "favorites": [          // 收藏列表
    {
      "id": "recipe_id",
      "savedAt": "2024-01-15T08:30:00Z"
    }
  ],
  "history": [            // 浏览历史
    {
      "id": "recipe_id",
      "viewedAt": "2024-01-15T10:20:00Z"
    }
  ],
  "fridgeItems": [        // 冰箱食材
    {
      "id": "item_id",
      "name": "食材名",
      "quantity": 2,
      "unit": "个",
      "category": "蔬菜",
      "addedAt": "2024-01-15T08:00:00Z"
    }
  ]
}
```

## 方案二：微信云开发（推荐）

### 数据库集合设计

#### 1. recipes - 食谱表
```javascript
{
  _id: "recipe_id",
  title: "番茄鸡蛋面",
  description: "简单快手的家常面食",
  image: "cloud://path/to/image.jpg",
  difficulty: "简单",        // 简单/中等/困难
  time: "15分钟",
  calories: 320,
  tags: ["面食", "快手菜"],
  category: "面食",
  ingredients: [
    { name: "番茄", quantity: 2, unit: "个" }
  ],
  steps: [
    { order: 1, text: "步骤描述", image: "cloud://..." }
  ],
  tips: "小贴士",
  rating: 4.8,
  reviews: 256,
  createTime: Date,
  updateTime: Date
}
```

#### 2. users - 用户表
```javascript
{
  _id: "user_openid",
  nickName: "昵称",
  avatarUrl: "头像URL",
  city: "城市",
  favorites: ["recipe_id_1", "recipe_id_2"],
  history: [
    { recipeId: "recipe_id", viewedAt: Date }
  ],
  fridgeItems: [
    {
      name: "番茄",
      quantity: 2,
      unit: "个",
      category: "蔬菜",
      addedAt: Date
    }
  ],
  createTime: Date,
  updateTime: Date
}
```

#### 3. reviews - 评论表
```javascript
{
  _id: "review_id",
  recipeId: "recipe_id",
  userId: "user_openid",
  rating: 5,
  content: "评论内容",
  images: ["cloud://..."],
  createTime: Date
}
```

### 索引设计
```javascript
// recipes 索引
db.collection('recipes').createIndex({
  category: 1,
  rating: -1
})

// users 索引
db.collection('users').createIndex({
  _openid: 1
})

// reviews 索引
db.collection('reviews').createIndex({
  recipeId: 1,
  createTime: -1
})
```

## 方案三：自建后端（Node.js + MongoDB）

### API 设计

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/recipes | 获取食谱列表 |
| GET | /api/recipes/:id | 获取食谱详情 |
| GET | /api/recipes/search | 搜索食谱 |
| GET | /api/recipes/recommend | 智能推荐 |
| POST | /api/users/login | 用户登录 |
| GET | /api/users/favorites | 获取收藏 |
| POST | /api/users/favorites | 添加收藏 |
| DELETE | /api/users/favorites/:id | 取消收藏 |
| GET | /api/users/history | 获取历史 |
| POST | /api/users/history | 添加历史 |
| GET | /api/users/fridge | 获取冰箱 |
| POST | /api/users/fridge | 添加食材 |
| DELETE | /api/users/fridge/:id | 删除食材 |
| POST | /api/ai/recognize | AI识别食材 |

### MongoDB Schema

```javascript
// Recipe Schema
const recipeSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  image: String,
  difficulty: { type: String, enum: ['简单', '中等', '困难'] },
  time: String,
  calories: Number,
  tags: [String],
  category: String,
  ingredients: [{
    name: String,
    quantity: Number,
    unit: String
  }],
  steps: [{
    order: Number,
    text: String,
    image: String
  }],
  tips: String,
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 }
}, { timestamps: true })

// User Schema
const userSchema = new Schema({
  openid: { type: String, unique: true },
  nickName: String,
  avatarUrl: String,
  favorites: [{ type: Schema.Types.ObjectId, ref: 'Recipe' }],
  history: [{
    recipe: { type: Schema.Types.ObjectId, ref: 'Recipe' },
    viewedAt: Date
  }],
  fridgeItems: [{
    name: String,
    quantity: Number,
    unit: String,
    category: String,
    addedAt: Date
  }]
}, { timestamps: true })
```

## 数据迁移建议

1. **开发阶段**：使用本地存储，快速迭代
2. **测试阶段**：接入云开发，验证数据流
3. **生产阶段**：根据用户量选择云开发或自建后端

## 推荐方案

- **MVP阶段**：本地存储 + Mock数据（已完成）✅
- **上线阶段**：微信云开发（成本低，适合小程序）
- **规模阶段**：自建后端（需要更多自定义功能时）
