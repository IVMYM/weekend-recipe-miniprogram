// app.js
App({
  globalData: {
    userInfo: null,
    isLoggedIn: false,
    favorites: [],
    history: [],
    fridgeItems: [],
    systemInfo: null
  },

  onLaunch() {
    console.log('App Launch')
    this.checkLoginStatus()
    this.loadLocalData()
    this.getSystemInfo()
  },

  onShow() {
    console.log('App Show')
  },

  onHide() {
    console.log('App Hide')
  },

  // 检查登录状态
  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
      this.globalData.isLoggedIn = true
    }
  },

  // 加载本地数据
  loadLocalData() {
    const favorites = wx.getStorageSync('favorites') || []
    const history = wx.getStorageSync('history') || []
    const fridgeItems = wx.getStorageSync('fridgeItems') || []
    
    this.globalData.favorites = favorites
    this.globalData.history = history
    this.globalData.fridgeItems = fridgeItems
  },

  // 获取系统信息
  getSystemInfo() {
    wx.getSystemInfo({
      success: (res) => {
        this.globalData.systemInfo = res
      }
    })
  },

  // 保存到收藏
  addToFavorites(recipe) {
    const favorites = this.globalData.favorites
    const exists = favorites.find(item => item.id === recipe.id)
    
    if (!exists) {
      favorites.unshift({
        ...recipe,
        savedAt: new Date().toISOString()
      })
      this.globalData.favorites = favorites
      wx.setStorageSync('favorites', favorites)
      return true
    }
    return false
  },

  // 从收藏移除
  removeFromFavorites(recipeId) {
    const favorites = this.globalData.favorites.filter(item => item.id !== recipeId)
    this.globalData.favorites = favorites
    wx.setStorageSync('favorites', favorites)
  },

  // 添加到历史记录
  addToHistory(recipe) {
    const history = this.globalData.history
    const exists = history.find(item => item.id === recipe.id)
    
    if (exists) {
      // 更新访问时间
      exists.viewedAt = new Date().toISOString()
    } else {
      history.unshift({
        ...recipe,
        viewedAt: new Date().toISOString()
      })
    }
    
    // 只保留最近50条
    if (history.length > 50) {
      history.pop()
    }
    
    this.globalData.history = history
    wx.setStorageSync('history', history)
  },

  // 添加到冰箱
  addToFridge(ingredient) {
    const items = this.globalData.fridgeItems
    const exists = items.find(item => item.name === ingredient.name)
    
    if (exists) {
      exists.quantity += ingredient.quantity || 1
    } else {
      items.push({
        id: Date.now().toString(),
        name: ingredient.name,
        quantity: ingredient.quantity || 1,
        unit: ingredient.unit || '个',
        addedAt: new Date().toISOString(),
        category: ingredient.category || '其他'
      })
    }
    
    this.globalData.fridgeItems = items
    wx.setStorageSync('fridgeItems', items)
  },

  // 从冰箱移除
  removeFromFridge(itemId) {
    const items = this.globalData.fridgeItems.filter(item => item.id !== itemId)
    this.globalData.fridgeItems = items
    wx.setStorageSync('fridgeItems', items)
  },

  // 文本转语音
  speak(text) {
    const innerAudioContext = wx.createInnerAudioContext()
    // 这里应该调用 TTS 服务
    // 暂时使用系统朗读
    wx.request({
      url: 'https://dict.youdao.com/dictvoice?audio=' + encodeURIComponent(text),
      success: () => {
        // 播放音频逻辑
      }
    })
  }
})
