// pages/favorites/favorites.js
const app = getApp()

Page({
  data: {
    favorites: [],
    isEditMode: false
  },

  onLoad() {
    this.loadFavorites()
  },

  onShow() {
    this.loadFavorites()
  },

  loadFavorites() {
    const { favorites } = app.globalData
    this.setData({ favorites })
  },

  // 食谱详情
  onRecipeTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/recipe-detail/recipe-detail?id=${id}`
    })
  },

  // 切换编辑模式
  onToggleEdit() {
    this.setData({ isEditMode: !this.data.isEditMode })
  },

  // 删除收藏
  onDelete(e) {
    const { id } = e.currentTarget.dataset
    
    wx.showModal({
      title: '确认删除？',
      content: '将移除此食谱收藏',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          app.removeFromFavorites(id)
          this.loadFavorites()
        }
      }
    })
  },

  // 清空所有
  onClearAll() {
    if (this.data.favorites.length === 0) {
      wx.showToast({ title: '暂无收藏', icon: 'none' })
      return
    }

    wx.showModal({
      title: '确认清空？',
      content: '将删除所有收藏的食谱',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          app.globalData.favorites = []
          wx.setStorageSync('favorites', [])
          this.loadFavorites()
          wx.showToast({ title: '已清空', icon: 'success' })
        }
      }
    })
  },

  // 去逛逛
  onBrowse() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
