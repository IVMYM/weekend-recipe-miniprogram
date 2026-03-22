// pages/fridge/fridge.js
const { recipes, getRecipesByIngredients } = require('../../data/recipes.js')
const app = getApp()

Page({
  data: {
    items: [],
    newItemName: '',
    newItemQuantity: 1,
    newItemUnit: '个',
    showAddModal: false,
    recommendedRecipes: [],
    categories: ['全部', '蔬菜', '肉类', '海鲜', '调料', '其他'],
    currentCategory: '全部',
    units: ['个', '克', '千克', '毫升', '升', '根', '颗', '片', '块']
  },

  onLoad() {
    this.loadItems()
  },

  onShow() {
    this.loadItems()
  },

  loadItems() {
    const { fridgeItems } = app.globalData
    this.setData({ items: fridgeItems }, () => {
      this.updateRecommendations()
    })
  },

  // 更新推荐食谱
  updateRecommendations() {
    const { items } = this.data
    if (items.length > 0) {
      const recommended = getRecipesByIngredients(items).slice(0, 6)
      this.setData({ recommendedRecipes: recommended })
    } else {
      this.setData({ recommendedRecipes: [] })
    }
  },

  // 显示添加弹窗
  onShowAddModal() {
    this.setData({ 
      showAddModal: true,
      newItemName: '',
      newItemQuantity: 1,
      newItemUnit: '个'
    })
  },

  onHideAddModal() {
    this.setData({ showAddModal: false })
  },

  // 输入处理
  onItemNameInput(e) {
    this.setData({ newItemName: e.detail.value })
  },

  onQuantityInput(e) {
    this.setData({ newItemQuantity: parseInt(e.detail.value) || 1 })
  },

  onUnitChange(e) {
    const index = parseInt(e.detail.value)
    this.setData({ newItemUnit: this.data.units[index] })
  },

  // 添加食材
  onAddItem() {
    const { newItemName, newItemQuantity, newItemUnit } = this.data
    
    if (!newItemName.trim()) {
      wx.showToast({ title: '请输入食材名称', icon: 'none' })
      return
    }

    app.addToFridge({
      name: newItemName.trim(),
      quantity: newItemQuantity,
      unit: newItemUnit,
      category: this.guessCategory(newItemName)
    })

    this.setData({ showAddModal: false })
    this.loadItems()
    
    wx.showToast({ title: '添加成功', icon: 'success' })
  },

  // 猜测食材分类
  guessCategory(name) {
    const vegetables = ['菜', '瓜', '茄', '椒', '菇', '笋', '藕', '豆', '葱', '姜', '蒜']
    const meat = ['肉', '鸡', '鸭', '猪', '牛', '羊', '蛋']
    const seafood = ['鱼', '虾', '蟹', '贝', '鱿', '参']
    const seasoning = ['盐', '糖', '酱', '醋', '油', '料', '粉', '精']

    if (vegetables.some(v => name.includes(v))) return '蔬菜'
    if (meat.some(v => name.includes(v))) return '肉类'
    if (seafood.some(v => name.includes(v))) return '海鲜'
    if (seasoning.some(v => name.includes(v))) return '调料'
    return '其他'
  },

  // 删除食材
  onDeleteItem(e) {
    const { id } = e.currentTarget.dataset
    
    wx.showModal({
      title: '确认删除？',
      content: '删除后不可恢复',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          app.removeFromFridge(id)
          this.loadItems()
        }
      }
    })
  },

  // 修改数量
  onUpdateQuantity(e) {
    const { id, delta } = e.currentTarget.dataset
    const { items } = this.data
    const item = items.find(i => i.id === id)
    
    if (item) {
      item.quantity = Math.max(0, item.quantity + parseInt(delta))
      if (item.quantity === 0) {
        app.removeFromFridge(id)
      } else {
        wx.setStorageSync('fridgeItems', items)
        app.globalData.fridgeItems = items
      }
      this.loadItems()
    }
  },

  // 切换分类
  onCategoryTap(e) {
    const category = e.currentTarget.dataset.category
    this.setData({ currentCategory: category })
  },

  // 过滤后的食材列表
  getFilteredItems() {
    const { items, currentCategory } = this.data
    if (currentCategory === '全部') return items
    return items.filter(item => item.category === currentCategory)
  },

  // 查看推荐食谱详情
  onRecipeTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/recipe-detail/recipe-detail?id=${id}`
    })
  },

  // 清空冰箱
  onClearAll() {
    wx.showModal({
      title: '确认清空？',
      content: '将删除所有食材',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          app.globalData.fridgeItems = []
          wx.setStorageSync('fridgeItems', [])
          this.loadItems()
        }
      }
    })
  },

  // 防止冒泡
  stopPropagation() {}
})
