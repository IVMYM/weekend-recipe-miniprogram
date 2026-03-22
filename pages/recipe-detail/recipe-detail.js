// pages/recipe-detail/recipe-detail.js
const { recipes } = require('../../data/recipes.js')
const app = getApp()

Page({
  data: {
    recipe: null,
    isFavorited: false,
    currentStep: 0,
    showStepDetail: false
  },

  onLoad(options) {
    const { id } = options
    const recipe = recipes.find(r => r.id === id)
    
    if (recipe) {
      // 检查是否已收藏
      const isFavorited = app.globalData.favorites.some(f => f.id === id)
      
      this.setData({ 
        recipe,
        isFavorited
      })
      
      // 添加到历史记录
      app.addToHistory(recipe)
    } else {
      wx.showToast({
        title: '食谱不存在',
        icon: 'error'
      })
      setTimeout(() => wx.navigateBack(), 1500)
    }
  },

  // 收藏/取消收藏
  onToggleFavorite() {
    const { recipe, isFavorited } = this.data
    
    if (isFavorited) {
      app.removeFromFavorites(recipe.id)
      this.setData({ isFavorited: false })
      wx.showToast({ title: '已取消收藏', icon: 'none' })
    } else {
      app.addToFavorites(recipe)
      this.setData({ isFavorited: true })
      wx.showToast({ title: '已收藏', icon: 'success' })
    }
  },

  // 开始烹饪
  onStartCooking() {
    const { recipe } = this.data
    wx.navigateTo({
      url: `/pages/cooking/cooking?id=${recipe.id}`
    })
  },

  // 查看步骤详情
  onStepTap(e) {
    const { index } = e.currentTarget.dataset
    this.setData({ 
      currentStep: index,
      showStepDetail: true
    })
  },

  onCloseStepModal() {
    this.setData({ showStepDetail: false })
  },

  // 上一/下一步
  onPrevStep() {
    const { currentStep } = this.data
    if (currentStep > 0) {
      this.setData({ currentStep: currentStep - 1 })
    }
  },

  onNextStep() {
    const { recipe, currentStep } = this.data
    if (currentStep < recipe.steps.length - 1) {
      this.setData({ currentStep: currentStep + 1 })
    }
  },

  // 分享
  onShareAppMessage() {
    const { recipe } = this.data
    return {
      title: `【${recipe.title}】周末食谱推荐`,
      path: `/pages/recipe-detail/recipe-detail?id=${recipe.id}`,
      imageUrl: recipe.image
    }
  },

  // 预览图片
  onPreviewImage() {
    const { recipe } = this.data
    wx.previewImage({
      urls: [recipe.image]
    })
  }
})
