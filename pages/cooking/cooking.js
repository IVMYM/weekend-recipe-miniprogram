// pages/cooking/cooking.js
const { recipes } = require('../../data/recipes.js')
const app = getApp()

Page({
  data: {
    recipe: null,
    currentStep: 0,
    isSpeaking: false,
    timerRunning: false,
    timerSeconds: 0,
    showTimerPicker: false,
    presetTimes: [1, 3, 5, 10, 15, 20, 30, 45, 60]
  },

  onLoad(options) {
    const { id } = options
    const recipe = recipes.find(r => r.id === id)
    
    if (recipe) {
      this.setData({ recipe })
      this.speakStep(0)
    }
  },

  onUnload() {
    this.stopTimer()
  },

  // 语音播报当前步骤
  speakStep(index) {
    const { recipe } = this.data
    if (!recipe || !recipe.steps[index]) return
    
    const text = `第${index + 1}步：${recipe.steps[index].text}`
    
    // 使用微信小程序的语音合成
    // 实际项目中可以接入第三方TTS服务
    wx.request({
      url: `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(recipe.steps[index].text)}&type=2`,
      success: () => {
        // 播放音频
      }
    })
    
    // 显示提示
    wx.showToast({
      title: `步骤 ${index + 1}`,
      icon: 'none',
      duration: 2000
    })
  },

  // 上一步
  onPrevStep() {
    const { currentStep } = this.data
    if (currentStep > 0) {
      const newStep = currentStep - 1
      this.setData({ currentStep: newStep })
      this.speakStep(newStep)
    }
  },

  // 下一步
  onNextStep() {
    const { recipe, currentStep } = this.data
    if (currentStep < recipe.steps.length - 1) {
      const newStep = currentStep + 1
      this.setData({ currentStep: newStep })
      this.speakStep(newStep)
    } else {
      // 完成烹饪
      wx.showModal({
        title: '🎉 烹饪完成！',
        content: '恭喜你完成了这道美食，快去享用吧！',
        showCancel: false,
        confirmText: '完成',
        success: () => {
          wx.navigateBack()
        }
      })
    }
  },

  // 重复播放当前步骤
  onRepeat() {
    this.speakStep(this.data.currentStep)
  },

  // 显示计时器选择
  onShowTimer() {
    this.setData({ showTimerPicker: true })
  },

  onHideTimer() {
    this.setData({ showTimerPicker: false })
  },

  // 开始计时
  onStartTimer(e) {
    const minutes = e.currentTarget.dataset.minutes
    this.setData({
      timerSeconds: minutes * 60,
      timerRunning: true,
      showTimerPicker: false
    })
    
    this.startTimer()
  },

  startTimer() {
    this.timer = setInterval(() => {
      const { timerSeconds, timerRunning } = this.data
      
      if (!timerRunning) {
        this.stopTimer()
        return
      }
      
      if (timerSeconds <= 0) {
        this.stopTimer()
        wx.showModal({
          title: '⏰ 时间到！',
          content: '计时结束，请进行下一步操作',
          showCancel: false
        })
        return
      }
      
      this.setData({ timerSeconds: timerSeconds - 1 })
    }, 1000)
  },

  stopTimer() {
    if (this.timer) {
      clearInterval(this.timer)
      this.timer = null
    }
    this.setData({ timerRunning: false })
  },

  // 格式化时间显示
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  },

  // 退出确认
  onExit() {
    wx.showModal({
      title: '确认退出？',
      content: '退出后烹饪进度将丢失',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          wx.navigateBack()
        }
      }
    })
  },

  // 防止冒泡
  stopPropagation() {}
})
