// pages/history/history.js
const app = getApp()

Page({
  data: {
    history: [],
    groupedHistory: []
  },

  onLoad() {
    this.loadHistory()
  },

  onShow() {
    this.loadHistory()
  },

  loadHistory() {
    const { history } = app.globalData
    const grouped = this.groupByDate(history)
    this.setData({ 
      history,
      groupedHistory: grouped
    })
  },

  // 按日期分组
  groupByDate(list) {
    const groups = {}
    
    list.forEach(item => {
      const date = item.viewedAt.substring(0, 10)
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(item)
    })

    return Object.keys(groups).map(date => ({
      date,
      items: groups[date]
    })).sort((a, b) => b.date.localeCompare(a.date))
  },

  // 格式化日期
  formatDate(dateStr) {
    const today = new Date().toISOString().substring(0, 10)
    const yesterday = new Date(Date.now() - 86400000).toISOString().substring(0, 10)
    
    if (dateStr === today) return '今天'
    if (dateStr === yesterday) return '昨天'
    return `${parseInt(dateStr.substring(5, 7))}月${parseInt(dateStr.substring(8, 10))}日`
  },

  // 食谱详情
  onRecipeTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/recipe-detail/recipe-detail?id=${id}`
    })
  },

  // 清空历史
  onClearAll() {
    if (this.data.history.length === 0) {
      wx.showToast({ title: '暂无浏览记录', icon: 'none' })
      return
    }

    wx.showModal({
      title: '确认清空？',
      content: '将删除所有浏览记录',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          app.globalData.history = []
          wx.setStorageSync('history', [])
          this.loadHistory()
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
