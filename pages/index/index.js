// pages/index/index.js
const { recipes, getRecipesByCategory } = require('../../data/recipes.js')
const { getDifficultyColor, formatNumber } = require('../../utils/helpers.js')
const app = getApp()

Page({
  data: {
    userInfo: null,
    isLoggedIn: false,
    categories: ['全部', '面食', '川菜', '海鲜', '素菜', '荤菜', '主食'],
    currentCategory: '全部',
    recipes: [],
    recommendedRecipes: [],
    showLoginModal: false,
    greeting: '',
    searchKeyword: ''
  },

  onLoad() {
    this.updateGreeting()
    this.loadRecipes()
    this.loadRecommended()
  },

  onShow() {
    const { userInfo, isLoggedIn } = app.globalData
    this.setData({ userInfo, isLoggedIn })
  },

  // 更新问候语
  updateGreeting() {
    const hour = new Date().getHours()
    let greeting = ''
    if (hour < 6) greeting = '夜深了🌙'
    else if (hour < 9) greeting = '早上好☀️'
    else if (hour < 12) greeting = '上午好💪'
    else if (hour < 14) greeting = '中午好🍚'
    else if (hour < 18) greeting = '下午好☕'
    else greeting = '晚上好🌆'
    
    this.setData({ greeting })
  },

  // 加载食谱
  loadRecipes() {
    const list = getRecipesByCategory(this.data.currentCategory)
    this.setData({ 
      recipes: list.map(r => ({
        ...r,
        difficultyColor: getDifficultyColor(r.difficulty)
      }))
    })
  },

  // 加载推荐（根据冰箱食材）
  loadRecommended() {
    const { fridgeItems } = app.globalData
    if (fridgeItems.length > 0) {
      const { getRecipesByIngredients } = require('../../data/recipes.js')
      const recommended = getRecipesByIngredients(fridgeItems).slice(0, 3)
      this.setData({ recommendedRecipes: recommended })
    } else {
      // 随机推荐3个
      const shuffled = [...recipes].sort(() => 0.5 - Math.random())
      this.setData({ recommendedRecipes: shuffled.slice(0, 3) })
    }
  },

  // 切换分类
  onCategoryTap(e) {
    const category = e.currentTarget.dataset.category
    this.setData({ currentCategory: category }, () => {
      this.loadRecipes()
    })
  },

  // 搜索
  onSearchInput(e) {
    this.setData({ searchKeyword: e.detail.value })
  },

  onSearch() {
    const { searchKeyword } = this.data
    if (!searchKeyword.trim()) return
    
    const { searchRecipes } = require('../../data/recipes.js')
    const results = searchRecipes(searchKeyword)
    
    wx.navigateTo({
      url: `/pages/recipe/recipe?keyword=${encodeURIComponent(searchKeyword)}`
    })
  },

  // 食谱详情
  onRecipeTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/recipe-detail/recipe-detail?id=${id}`
    })
  },

  // 查看全部推荐
  onViewAllRecommended() {
    wx.switchTab({
      url: '/pages/fridge/fridge'
    })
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
        
        this.setData({ 
          userInfo, 
          isLoggedIn: true,
          showLoginModal: false 
        })
        
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        })
      }
    })
  },

  onCloseLoginModal() {
    this.setData({ showLoginModal: false })
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadRecipes()
    this.loadRecommended()
    wx.stopPullDownRefresh()
  },

  // 分享
  onShareAppMessage() {
    return {
      title: '周末食谱 - 你的智能烹饪助手',
      path: '/pages/index/index'
    }
  }
})
