// data/recipes.js - 食谱数据
const recipes = [
  {
    id: '1',
    title: '番茄鸡蛋面',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400',
    description: '简单快手的家常面食，酸甜可口，营养丰富',
    difficulty: '简单',
    time: '15分钟',
    calories: 320,
    tags: ['面食', '快手菜', '早餐'],
    ingredients: [
      { name: '番茄', quantity: 2, unit: '个' },
      { name: '鸡蛋', quantity: 2, unit: '个' },
      { name: '面条', quantity: 200, unit: '克' },
      { name: '葱花', quantity: 10, unit: '克' },
      { name: '盐', quantity: 3, unit: '克' },
      { name: '生抽', quantity: 10, unit: 'ml' }
    ],
    steps: [
      { order: 1, text: '番茄洗净切块，鸡蛋打散备用', image: '' },
      { order: 2, text: '热锅凉油，倒入蛋液炒散盛出', image: '' },
      { order: 3, text: '锅中加少许油，放入番茄块翻炒出汁', image: '' },
      { order: 4, text: '加入适量清水，烧开后放入面条', image: '' },
      { order: 5, text: '面条煮软后加入炒好的鸡蛋', image: '' },
      { order: 6, text: '调入盐和生抽，撒上葱花即可', image: '' }
    ],
    tips: '番茄要选熟透的，这样炒出来的汤汁更浓郁',
    category: '面食',
    rating: 4.8,
    reviews: 256
  },
  {
    id: '2',
    title: '宫保鸡丁',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400',
    description: '经典川菜，鸡肉鲜嫩，花生香脆，麻辣鲜香',
    difficulty: '中等',
    time: '30分钟',
    calories: 380,
    tags: ['川菜', '下饭菜', '经典'],
    ingredients: [
      { name: '鸡胸肉', quantity: 300, unit: '克' },
      { name: '花生米', quantity: 50, unit: '克' },
      { name: '干辣椒', quantity: 10, unit: '个' },
      { name: '花椒', quantity: 5, unit: '克' },
      { name: '葱姜蒜', quantity: 20, unit: '克' },
      { name: '生抽', quantity: 15, unit: 'ml' },
      { name: '料酒', quantity: 10, unit: 'ml' }
    ],
    steps: [
      { order: 1, text: '鸡胸肉切丁，用料酒、生抽、淀粉腌制15分钟', image: '' },
      { order: 2, text: '花生米炸至金黄酥脆捞出备用', image: '' },
      { order: 3, text: '锅中加油，放入花椒和干辣椒爆香', image: '' },
      { order: 4, text: '倒入鸡丁快速翻炒至变色', image: '' },
      { order: 5, text: '加入葱姜蒜和调味料继续翻炒', image: '' },
      { order: 6, text: '最后加入花生米，快速翻炒均匀出锅', image: '' }
    ],
    tips: '鸡丁要大火快炒，保持嫩滑口感',
    category: '川菜',
    rating: 4.9,
    reviews: 189
  },
  {
    id: '3',
    title: '清蒸鲈鱼',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400',
    description: '鲜嫩清香，营养丰富，老少皆宜的健康菜品',
    difficulty: '中等',
    time: '20分钟',
    calories: 180,
    tags: ['海鲜', '清淡', '健康'],
    ingredients: [
      { name: '鲈鱼', quantity: 1, unit: '条' },
      { name: '葱姜', quantity: 30, unit: '克' },
      { name: '蒸鱼豉油', quantity: 20, unit: 'ml' },
      { name: '料酒', quantity: 15, unit: 'ml' },
      { name: '食用油', quantity: 20, unit: 'ml' }
    ],
    steps: [
      { order: 1, text: '鲈鱼处理干净，在鱼身两侧划几刀', image: '' },
      { order: 2, text: '鱼身涂抹料酒，放上姜片腌制10分钟', image: '' },
      { order: 3, text: '蒸锅水开后放入鱼，大火蒸8-10分钟', image: '' },
      { order: 4, text: '倒掉蒸出的汤汁，铺上葱丝', image: '' },
      { order: 5, text: '淋上蒸鱼豉油', image: '' },
      { order: 6, text: '另起锅烧热油，浇在葱丝上激香', image: '' }
    ],
    tips: '蒸鱼时间根据鱼的大小调整，不要蒸太久以免鱼肉变老',
    category: '海鲜',
    rating: 4.7,
    reviews: 312
  },
  {
    id: '4',
    title: '蒜蓉西兰花',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400',
    description: '清脆爽口，蒜香浓郁，简单健康的素菜',
    difficulty: '简单',
    time: '10分钟',
    calories: 85,
    tags: ['素菜', '快手菜', '低脂'],
    ingredients: [
      { name: '西兰花', quantity: 300, unit: '克' },
      { name: '大蒜', quantity: 5, unit: '瓣' },
      { name: '盐', quantity: 2, unit: '克' },
      { name: '生抽', quantity: 5, unit: 'ml' },
      { name: '食用油', quantity: 15, unit: 'ml' }
    ],
    steps: [
      { order: 1, text: '西兰花切小朵，用淡盐水浸泡10分钟', image: '' },
      { order: 2, text: '大蒜剁成蒜蓉备用', image: '' },
      { order: 3, text: '烧一锅水，加入少许盐和油，放入西兰花焯水2分钟', image: '' },
      { order: 4, text: '捞出过凉水沥干备用', image: '' },
      { order: 5, text: '锅中加油，爆香蒜蓉', image: '' },
      { order: 6, text: '倒入西兰花快速翻炒，调入生抽和盐即可', image: '' }
    ],
    tips: '焯水时加盐和油可以保持西兰花翠绿的颜色',
    category: '素菜',
    rating: 4.6,
    reviews: 178
  },
  {
    id: '5',
    title: '红烧肉',
    image: 'https://images.unsplash.com/photo-1541544537156-21c5299272b3?w=400',
    description: '肥而不腻，入口即化，色泽红亮的经典家常菜',
    difficulty: '困难',
    time: '90分钟',
    calories: 520,
    tags: ['硬菜', '经典', '下饭菜'],
    ingredients: [
      { name: '五花肉', quantity: 500, unit: '克' },
      { name: '冰糖', quantity: 30, unit: '克' },
      { name: '生抽', quantity: 20, unit: 'ml' },
      { name: '老抽', quantity: 10, unit: 'ml' },
      { name: '料酒', quantity: 20, unit: 'ml' },
      { name: '八角', quantity: 2, unit: '个' },
      { name: '桂皮', quantity: 1, unit: '块' }
    ],
    steps: [
      { order: 1, text: '五花肉切块，冷水下锅焯水去血沫', image: '' },
      { order: 2, text: '锅中放少许油，放入冰糖小火炒糖色', image: '' },
      { order: 3, text: '放入五花肉翻炒上色', image: '' },
      { order: 4, text: '加入生抽、老抽、料酒翻炒均匀', image: '' },
      { order: 5, text: '加入没过肉的开水，放入香料', image: '' },
      { order: 6, text: '小火慢炖60分钟，大火收汁即可', image: '' }
    ],
    tips: '炖肉一定要加开水，加冷水会使肉质变硬',
    category: '荤菜',
    rating: 4.9,
    reviews: 425
  },
  {
    id: '6',
    title: '蛋炒饭',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
    description: '剩饭的完美解决方案，简单又美味',
    difficulty: '简单',
    time: '10分钟',
    calories: 350,
    tags: ['主食', '快手菜', '早餐'],
    ingredients: [
      { name: '米饭', quantity: 300, unit: '克' },
      { name: '鸡蛋', quantity: 2, unit: '个' },
      { name: '葱花', quantity: 15, unit: '克' },
      { name: '盐', quantity: 2, unit: '克' },
      { name: '生抽', quantity: 5, unit: 'ml' }
    ],
    steps: [
      { order: 1, text: '米饭提前用筷子打散', image: '' },
      { order: 2, text: '鸡蛋打散，热锅凉油倒入蛋液', image: '' },
      { order: 3, text: '快速将蛋液炒散成蛋花', image: '' },
      { order: 4, text: '倒入米饭，大火快速翻炒', image: '' },
      { order: 5, text: '调入盐和生抽，继续翻炒均匀', image: '' },
      { order: 6, text: '撒上葱花，翻炒均匀出锅', image: '' }
    ],
    tips: '用隔夜饭炒饭口感最好，新煮的饭要放凉再用',
    category: '主食',
    rating: 4.5,
    reviews: 567
  }
]

// 根据冰箱食材推荐食谱
function getRecipesByIngredients(ingredients) {
  return recipes.filter(recipe => {
    const matchCount = recipe.ingredients.filter(ing => 
      ingredients.some(fridgeItem => 
        fridgeItem.name.includes(ing.name) || ing.name.includes(fridgeItem.name)
      )
    ).length
    return matchCount >= 2 // 至少匹配2种食材
  })
}

// 根据分类获取食谱
function getRecipesByCategory(category) {
  if (category === '全部') return recipes
  return recipes.filter(r => r.category === category || r.tags.includes(category))
}

// 搜索食谱
function searchRecipes(keyword) {
  return recipes.filter(r => 
    r.title.includes(keyword) || 
    r.description.includes(keyword) ||
    r.ingredients.some(i => i.name.includes(keyword))
  )
}

module.exports = {
  recipes,
  getRecipesByIngredients,
  getRecipesByCategory,
  searchRecipes
}
