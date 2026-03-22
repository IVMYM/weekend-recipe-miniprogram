// pages/camera/camera.js
const app = getApp()

Page({
  data: {
    tempImagePath: '',
    recognizedItems: [],
    isRecognizing: false,
    showResult: false,
    cameraReady: false
  },

  onLoad() {
    this.checkCameraAuth()
  },

  // 检查相机权限
  checkCameraAuth() {
    wx.getSetting({
      success: (res) => {
        if (res.authSetting['scope.camera']) {
          this.setData({ cameraReady: true })
        } else {
          wx.authorize({
            scope: 'scope.camera',
            success: () => {
              this.setData({ cameraReady: true })
            },
            fail: () => {
              wx.showModal({
                title: '需要相机权限',
                content: '请在设置中开启相机权限',
                success: (res) => {
                  if (res.confirm) {
                    wx.openSetting()
                  }
                }
              })
            }
          })
        }
      }
    })
  },

  // 拍照
  onTakePhoto() {
    const cameraContext = wx.createCameraContext()
    
    cameraContext.takePhoto({
      quality: 'high',
      success: (res) => {
        this.setData({ 
          tempImagePath: res.tempImagePath,
          isRecognizing: true,
          showResult: false
        })
        
        // 模拟AI识别
        this.mockRecognize()
      }
    })
  },

  // 从相册选择
  onChooseFromAlbum() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album'],
      success: (res) => {
        this.setData({ 
          tempImagePath: res.tempFiles[0].tempFilePath,
          isRecognizing: true,
          showResult: false
        })
        
        // 模拟AI识别
        this.mockRecognize()
      }
    })
  },

  // 模拟AI识别食材（实际项目接入图像识别API）
  mockRecognize() {
    // 模拟识别延迟
    setTimeout(() => {
      const mockResults = [
        { name: '番茄', confidence: 0.95, quantity: 3, unit: '个', category: '蔬菜' },
        { name: '鸡蛋', confidence: 0.92, quantity: 4, unit: '个', category: '肉类' },
        { name: '青椒', confidence: 0.88, quantity: 2, unit: '个', category: '蔬菜' }
      ]
      
      this.setData({
        recognizedItems: mockResults,
        isRecognizing: false,
        showResult: true
      })
      
      wx.showToast({
        title: `识别出${mockResults.length}种食材`,
        icon: 'success'
      })
    }, 2000)
  },

  // 调整数量
  onAdjustQuantity(e) {
    const { index, delta } = e.currentTarget.dataset
    const { recognizedItems } = this.data
    const item = recognizedItems[index]
    
    item.quantity = Math.max(0, item.quantity + parseInt(delta))
    this.setData({ recognizedItems })
  },

  // 删除识别项
  onRemoveItem(e) {
    const { index } = e.currentTarget.dataset
    const { recognizedItems } = this.data
    
    recognizedItems.splice(index, 1)
    this.setData({ recognizedItems })
  },

  // 手动添加食材
  onAddItemManually() {
    wx.showModal({
      title: '添加食材',
      editable: true,
      placeholderText: '输入食材名称',
      success: (res) => {
        if (res.confirm && res.content) {
          const { recognizedItems } = this.data
          recognizedItems.push({
            name: res.content,
            confidence: 1.0,
            quantity: 1,
            unit: '个',
            category: '其他'
          })
          this.setData({ recognizedItems })
        }
      }
    })
  },

  // 确认添加到冰箱
  onConfirmAdd() {
    const { recognizedItems } = this.data
    
    if (recognizedItems.length === 0) {
      wx.showToast({ title: '没有可添加的食材', icon: 'none' })
      return
    }

    recognizedItems.forEach(item => {
      if (item.quantity > 0) {
        app.addToFridge({
          name: item.name,
          quantity: item.quantity,
          unit: item.unit,
          category: item.category
        })
      }
    })

    wx.showToast({
      title: `已添加${recognizedItems.length}种食材`,
      icon: 'success',
      duration: 2000
    })

    // 延迟跳转到冰箱页面
    setTimeout(() => {
      wx.switchTab({
        url: '/pages/fridge/fridge'
      })
    }, 1500)
  },

  // 重新拍照
  onRetake() {
    this.setData({
      tempImagePath: '',
      recognizedItems: [],
      showResult: false
    })
  },

  // 拍照错误
  onCameraError(e) {
    console.error('相机错误:', e.detail)
    wx.showToast({
      title: '相机出错，请重试',
      icon: 'none'
    })
  }
})
