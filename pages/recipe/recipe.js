// pages/recipe/recipe.js
const { recipes, searchRecipes, getRecipesByCategory } = require('../../data/recipes.js')

Page({
  data: {
    keyword: '',
    category: '',
    results: [],
    loading: false,
    hasMore: false
  },

  onLoad(options) {
    const { keyword, category } = options
    
    if (keyword) {
      wx.setNavigationBarTitle({ title: `搜索: ${keyword}` })
      this.setData({ keyword }, () => {
        this.search(keyword)
      })
    } else if (category) {
      wx.setNavigationBarTitle({ title: category })
      this.setData({ category }, () => {
        this.filterByCategory(category)
      })
    } else {
      // 显示全部
      this.setData({ results: recipes })
    }
  },

  // 搜索
  search(keyword) {
    this.setData({ loading: true })
    
    const results = searchRecipes(keyword)
    
    this.setData({
      results,
      loading: false
    })
  },

  // 按分类筛选
  filterByCategory(category) {
    this.setData({ loading: true })
    
    const results = getRecipesByCategory(category)
    
    this.setData({
      results,
      loading: false
    })
  },

  // 食谱详情
  onRecipeTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/recipe-detail/recipe-detail?id=${id}`
    })
  }
})
