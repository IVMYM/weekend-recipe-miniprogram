// pages/profile/profile.js
const app = getApp()

Page({
  data: {
    userInfo: null,
    isLoggedIn: false,
    stats: {
      favorites: 0,
      history: 0,
      fridgeItems: 0
    },
    menuItems: [
      { icon: '❤️', title: '我的收藏', path: '/pages/favorites/favorites', badge: 0 },
      { icon: '📜', title: '浏览历史', path: '/pages/history/history', badge: 0 },
      { icon: '🧊', title: '冰箱管理', path: '/pages/fridge/fridge', badge: 0 },
      { icon: '⚙️', title: '设置', action: 'settings' }
    ]
  },

  onLoad() {
    this.loadUserInfo()
    this.loadStats()
  },

  onShow() {
    this.loadUserInfo()
    this.loadStats()
  },

  loadUserInfo() {
    const { userInfo, isLoggedIn } = app.globalData
    this.setData({ userInfo, isLoggedIn })
  },

  loadStats() {
    const { favorites, history, fridgeItems } = app.globalData
    const stats = {
      favorites: favorites.length,
      history: history.length,
      fridgeItems: fridgeItems.length
    }
    
    const menuItems = this.data.menuItems.map(item => {
      if (item.title === '我的收藏') item.badge = stats.favorites
      if (item.title === '浏览历史') item.badge = stats.history
      if (item.title === '冰箱管理') item.badge = stats.fridgeItems
      return item
    })
    
    this.setData({ stats, menuItems })
  },

  // 登录
  onLogin() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        const userInfo = res.userInfo
        app.globalData.userInfo = userInfo
        app.globalData.isLoggedIn = true
        wx.setStorageSync('userInfo', userInfo)
        
        this.setData({ userInfo, isLoggedIn: true })
        
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        })
      }
    })
  },

  // 菜单点击
  onMenuTap(e) {
    const { item } = e.currentTarget.dataset
    
    if (item.action === 'settings') {
      wx.showToast({ title: '功能开发中', icon: 'none' })
      return
    }
    
    wx.navigateTo({ url: item.path })
  },

  // 退出登录
  onLogout() {
    wx.showModal({
      title: '确认退出？',
      content: '退出后将清除本地登录状态',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          app.globalData.userInfo = null
          app.globalData.isLoggedIn = false
          wx.removeStorageSync('userInfo')
          
          this.setData({ 
            userInfo: null, 
            isLoggedIn: false 
          })
          
          wx.showToast({ title: '已退出登录', icon: 'none' })
        }
      }
    })
  },

  // 关于我们
  onAbout() {
    wx.showModal({
      title: '关于周末食谱',
      content: '版本 1.0.0\n\n你的智能烹饪助手，让做饭变得简单有趣！',
      showCancel: false
    })
  }
})
