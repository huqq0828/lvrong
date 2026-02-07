const app = getApp()
const CONFIG = require('../../config.js')
const WXAPI = require('apifm-wxapi')
const AUTH = require('../../utils/auth')
const wxpay = require('../../utils/pay.js')
const DB = wx.cloud.database().collection("list")
let name=""
let price=""
let category=""
let num=""
let details=""
Page({
     data:{
      imgurl:"",
      videourl:"",
      name:name,
      price:price,
      category:category,
      num:num,
      details:details,
      array: ['蔬菜', '水果'],
    objectArray: [
      {
        id: 0,
        name: '蔬菜'
      },
      {
        id: 1,
        name: '水果'
      }
    ],
     },
     upload(){
     let that=this;
     wx.chooseImage({
          count: 1,
          sizeType: ['original', 'compressed'],
          sourceType: ['album', 'camera'],
          success (res) {
            console.log("选择成功",res)
            that.uploadImg(res.tempFilePaths[0]);
          }
        })     
     },
     uploadvideo(){
      wx.chooseVideo({
        sourceType: ['album','camera'],
        maxDuration: 60,
        camera: 'back',
        success(res) {
          console.log(res.tempFilePath)
          wx.cloud.uploadFile({
            cloudPath: '视频.mp4', // 上传至云端的路径
            filePath: res.tempFilePath, // 小程序临时文件路径
            success: res => {
              // 返回文件 ID
              console.log("上传成功",res)
            },
            fail: console.error
          })
  
        }
      })
    },
     uploadImg(fileurl){
          wx.cloud.uploadFile({
               cloudPath: new Date().getTime()+'.png', // 上传至云端的路径
               filePath: fileurl, // 小程序临时文件路径
               success: res => {
                 // 返回文件 ID
                 console.log("上传成功",res)
                 this.setData({
                     imgurl:res.fileID 
                 })
               },
               fail: console.error
             })
     },
     bindPickerChange(event){
          category = event.detail.value
     },
     addname(event){
          name = event.detail.value
     },
     addprice(event){
          price = event.detail.value
     },
     addnum(event){
          num = event.detail.value
     },
     addmore(event) {
          console.log(event.detail.value);
          var that = this;
          details=event.detail.value
        },
     addData(event){
          DB.add({
               data:{
                    name:name,
                    price:price,
                    category:category,
                    num:num,
                    details:details
               },
               success(res){
                    console.log("添加成功",res)
               },
               fail(res){
                    console.log("添加失败",res)
               }
          })
          wx.showModal({
               title: '提示',
               content: '确定要上市该产品吗？',
               success: function (res) {
                 if (res.confirm) {
                  wx.showModal({
                    title: '提示',
                    content: '提交成功，请等待审核',
                  })
                 } else {
                   console.log('用户点击取消')
                 }
               }
             })
     },
     deleteAddress: function (e) {
          const id = e.currentTarget.dataset.id;
          wx.showModal({
            title: '提示',
            content: '确定要上市该产品吗？',
            success: function (res) {
              if (res.confirm) {
                WXAPI.deleteAddress(wx.getStorageSync('token'), id).then(function () {
                  wx.navigateBack({})
                })
              } else {
                console.log('用户点击取消')
              }
            }
          })
     },
})