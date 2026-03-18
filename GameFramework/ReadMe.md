# 框架概述



## 框架简介：

本框架是一个为2D休闲游戏设计的高性能、模块化前端解决方案，旨在降低开发复杂度，提升开发效率。高内聚低耦合.









## 核心特性：


​	**模块化设计**：各系统（如资源、场景、事件、实体组件）解耦，可插拔.
​	**高效的事件驱动通信**：降低模块间的依赖，使用事件管理器进行通信.
​	**统一的资源管理**：通过资源管理器加载和缓存图片、声音等资源.
​	**统一的本地数据存储管理:** 通过本地存储管理器储存和读取字符串信息，可启动自动加密和解密增强保密.
​	**统一的音频管理:** 不用添加额外控件，只需要调用对应代码就能播放背景音乐和音效，方便开发和统一控制.
​	**文件管理器:** 方便读取本地文件和将数据打包成文件下载到本地
​	**……等各种方便的模块管理器**









## 核心流程:



```mermaid
graph TD
    Start(开始GameLaunch.ts = 游戏背景大小控制 + 各种控制器加载 + Button重写 + 初始化本地读取游戏数据 + 根据配置开始链接正式服或测试服) -->|NetMgr.Instance.begin_connect| NetMgr{NetMgr.ts判断是否成功链接服务器};
    EventMgr{EventMgr.ts事件管理器分发事件};
    
    NetMgr -->|链接成功| NetMgrAction0[支付初始化 + 发送事件net_connect] --> EventMgr;
    NetMgr -->|连接失败| NetMgrAction1[发送事件net_disconnect_enter_game] --> EventMgr;
    
    EventMgr -->|net_connect| net_connectClient_api[Client_api.ts 启动心跳动画 + Ser15开始对服务器推送数据 -> Ser32开始数据同步 -> 发送事件net_connect_enter_game] --> EventMgr;
    EventMgr -->|net_connect_enter_game| net_connect_enter_game[GameLaunch.ts 在线进入游戏 函数net_connect_enter_game -> 解绑游戏进入事件 + 游戏启动,开始加载主游戏资源! + 开始发送所有老的未发生的Post请求];
    EventMgr -->|net_disconnect_enter_game| net_disconnect_enter_game[GameLaunch.ts 离线进入游戏 函数net_disconnect_enter_game -> 解绑游戏进入事件 + 游戏启动,开始加载主游戏资源!];
    
    GameAppEnterMainGameScene[GameApp.ts EnterMainGameScene 发送EventMgr.Instance.Game_UI_Event.setLoadActive事件打开Loading界面 + 预加载主界面资源  -> 初始化单词数 + 预加载剩余非优先加载资源];
    net_connect_enter_game -->|GameApp.Instance.EnterGame| GameAppEnterMainGameScene;
    net_disconnect_enter_game -->|GameApp.Instance.EnterGame| GameAppEnterMainGameScene;
    GameAppEnterMainGameScene --> EventMgr;
    
    ResLoadingUI_Ctrl[显示Loading界面 加载完成发送事件EventMgr.Instance.Game_UI_Event.loadActiveOver];
    EventMgr -->|EventMgr.Instance.Game_UI_Event.setLoadActive| ResLoadingUI_Ctrl;
    ResLoadingUI_Ctrl --> EventMgr;
    
    EnterGameScene{判断是新用户还是老用户};
    MainGameUI[进入主界面];
    EnterGameSceneGameLvUI[初始进入游戏第一关界面];
    EventMgr -->|EventMgr.Instance.Game_UI_Event.loadActiveOver| EnterGameScene;
    EnterGameScene -->|新用户| EnterGameSceneGameLvUI;
    EnterGameScene -->|老用户| MainGameUI;
    
    GameLvUI[正常游戏关卡];
    ResultUI_Ctrl[结算界面];
    
    EnterGameSceneGameLvUI -->|新手引导完成| ResultUI_Ctrl;
    ResultUI_Ctrl -->|点击返回| MainGameUI;
    ResultUI_Ctrl -->|下一关| GameLvUI;
    GameLvUI -->|关卡完成| ResultUI_Ctrl;
    
    MainGameUI -->|点击关卡按钮| GameLvUI;
  
```

















## 项目文件结构:


assets/
├── AssetsPackage/       # Bundle包根目录,这个目录下的文件夹都会标注成Bundle包，可以通过cocos的Bundle加载对应资源
│   │
│   ├── DragonBones/           # 龙骨动画文件Bundle包
│   ├── Effects/		      # 材质球文件Bundle包
│   ├── Fnts/                          # fnt字体文件Bundle包
│   ├── GUI/                           # 游戏界面预制体文件等资源Bundle包
│   │   ├── UI_Fnts/                          # 游戏界面预制体使用的字体资源文件夹
│   │   ├── UI_Materal/                     # 游戏界面预制体使用的材质资源文件夹
│   │   ├── UI_Prefabs/                    # 游戏界面预制体
│   │   │   ├── ......./                                    # 其他对应界面的次级界面或者弹框预制体的文件夹
│   │   │   ├── GameLvUI/                          # GameLvUI界面次级或者弹框预制体文件夹
│   │   │   │   ├── addFreePigPro.prefab              # 增加银猪时移动的银猪预制体
│   │   │   │   ├── addPigPro.prefab                      # 增加金猪时移动的金猪预制体
│   │   │   │   ├── addSunPro.prefab                     # 增加太阳时移动的太阳预制体
│   │   │   │   ├── beesFly.prefab                           # 蜜蜂道具使用展示预制体
│   │   │   │   └── lockingPro.prefab                       # 锁定道具使用展示预制体
│   │   │   ├── PassUI/                                # PassUI界面次级或者弹框预制体文件夹
│   │   │   │   └── ......同GameLvUI类似
│   │   │   ├── Shoping/                              # ShopingUI界面次级或者弹框预制体文件夹
│   │   │   │   └── ......同GameLvUI类似
│   │   │   ├── PublicUI/                              # 公共界面，在很多界面都使用到的界面预制体文件夹
│   │   │   │   ├── CoinPigActiveUI_View.prefab       # 金猪活动弹框预制体
│   │   │   │   ├── showLabel_View.prefab                # 显示文字提示弹框预制体
│   │   │   │   ├── VideoGetCoinWheel_View.prefab # 看视频获得金币转盘弹框预制体
│   │   │   │   └── ......prefab
│   │   │   │
│   │   │   ├── MainGameUI.prefab      # 游戏主界面预制体
│   │   │   ├── GameLvUI.prefab          # 游戏关卡界面预制体
│   │   │   ├── PassUI.prefab                # pass活动界面预制体
│   │   │   ├── ShopingUI.prefab           # shoping界面预制体
│   │   │   └── ......prefab                       # 其他界面或者活动的预制体
│   │   │
│   │   └── UI_Textures/        # UI_Prefabs文件夹下的预制体界面对应的图片文件
│   │       ├── GameLvUI/                    # 放置一些UI_Prefabs文件夹下对应 GameLvUI   界面的资源
│   │       ├── PassUI/                          # 放置一些UI_Prefabs文件夹下对应 PassUI     界面的资源
│   │       ├── Shoping/                        # 放置一些UI_Prefabs文件夹下对应 Shoping    界面的资源
│   │       ├── PublicUI/                        # 放置一些UI_Prefabs文件夹下对应 PublicUI   界面的资源
│   │       ├── MainGameUI/                # 放置一些UI_Prefabs文件夹下对应 MainGameUI 界面的资源
│   │       └── ……/                              # 其他
│   │
│   │
│   ├── JsonFile/           # 用于一些配置的json文件Bundle包
│   ├── N_Fnts/             # 新fnt和ttf字体文件Bundle包
│   ├── Sounds/            # 音频文件Bundle包
│   ├── SpriteAtlas/       # 图集文件Bundle包
│   └── Textures/           # 普通图片Bundle包
│
│
│
│
├── resources/      # 动态加载文件资源目录，在这个目录下的文件在游戏一启动就会加载
│   ├── i18n/                   # 多语言功能对应语言设置文件路径
│   ├── Load/                  # 游戏最开始Game场景的资源+loading预制体资源
│   ├── Res/                    # 各种奖励获取弹框的资源+需要通过代码动态加载图片资源+初始场景的一些资源
│   ├── Scene/                # 游戏场景文件的文件夹
│   │   └── Game.fire                # 游戏场景文件，也是我们游戏逻辑的开头，启动软件时会先启动这个界面
│   │
│   └── Scripts/               # 游戏脚本文件夹
│       ├── 3rd/                           # 不重要 第三方实现功能脚本，当前项目未使用
│       ├── Managers/                # 各种功能模块管理器的文件夹
│       │   ├── API/		               # 放和安卓或者服务器连接协议的地方
│       │   ├── JsonSave/                     # 本地存储管理 + Base64加密相关
│       │   ├── Log/                               # 《Log管理器》打印管理 + 飘字功能 + 其他文字功能
│       │   ├── Net/                               # 网络管理
│       │   │      ├── HttpUtil.ts                         # http链接功能模块  GET + POST + 获取用户IP
│       │   │      ├── NetMgr_Config.ts             # 网络连接参数配置，服务器路径，接口名字，埋点地址等…
│       │   │      ├── NetMgr_New.ts                # 之前准备优化服务器连接模块，未完成优化暂时未使用
│       │   │      └── NetMgr.ts                         # 服务器连接模块，控制和服务器连接以及断线重连等功能
│       │   │
│       │   ├── word/                             # 动态生成关卡的辅助代码
│       │   │      ├── WordInclusionCounter.ts  # 主要使用这个里的 MapArray 和 MapValue 类型定义 ，其他是在单词编辑器里使用的
│       │   │      └── WordPuzzleGenerator.ts  # 交叉关卡生成器，将符合条件的单词数组交叉显示
│       │   │
│       │   ├── ActivityMgr.ts                 # **活动管理器** 用于读取服务器过来的活动数据数组控制活动开关等功能
│       │   ├── ChaYeShowMgr.ts         # **插页广告显示控制器** 插页广告的显示逻辑控制
│       │   ├── EventMgr.ts                   # **事件管理器** 实现事件的发送和监听绑定 + 保存所有游戏内事件配置
│       │   ├── FileMgr.ts                       # 文件操作管理器 本地文件的读取和保存数据到本地文件
│       │   ├── GameInfoMgr.ts             # **游戏基础信息管理** 界面尺寸 + 版本号读取 + 当前所处平台判断等
│       │   ├── HintMgr.ts                      # **系统提示管理器** 添加红点 + 提示弹框(自带一个按钮) + 提示弹框2(自带两个按钮) 
│       │   ├── ImgMgr.ts                       # 未使用
│       │   ├── LevelEditorMgr.ts           # **关卡编辑管理器** 自动生成关卡文件相关代码
│       │   ├── NewUserActivityMgr.ts   # ？？？ 陈辉加的
│       │   ├── NoviceGuidanceMgr.ts   # **新手引导管理器** 用于控制新手引导的具体显示效果
│       │   ├── ResMgr.ts                       # **资源管理器** 预加载Bundle + 预加载资源 + 获取已加载资源 + 直接加载未预加载资源
│       │   ├── RewardGetMgr.ts                       # 奖励获取动画控制器 用于新手引导时直接赠送玩家道具的动画控制
│       │   ├── SceneSkakeMgr.ts         # 未使用
│       │   ├── SimpleFestivalMgr.ts      # **简洁版节日皮肤控制器** 获取当前节日id + (开始 结束 更改)时的事件发送 + 配置
│       │   ├── SoundMgr.ts                   # **声音管理器** 音效的播放停止 + 背景音乐的播放停止 + 设置音量
│       │   ├── StartLabelMgr.ts             # 用于测试时显示在左下角的Label打印
│       │   ├── TimeCountdownMgr.ts   # **时间倒计时管理器** 用于实现倒计时更新和结束通知
│       │   ├── TimeMgr.ts                     # ？？？ 陈辉加的
│       │   ├── UIMgr.ts                         # **界面管理器** + 界面控制器 界面的显示，移除等控制
│       │   ├── UserAccumulateActivityMgr.ts  # 用户累计活动管理器 陈辉加的
│       │   └── UserInfo_Mgr.ts             # **用户信息管理器** 用于存放用户的各种信息，并且将信息储存到手机本地
│       │
│       ├── Utils/                # 各种经常使用工具脚本所在文件夹
│       │   ├── DetectionCode/           # 检测代码，测试耗时和储存大小
│       │   ├── DictionaryTree/          # json树，用于快速查询单词
│       │   ├── nodePool/                # 节点池，用于大量重复创建和删除到的节点的复用
│       │   ├── UI/                      # 各种界面显示效果相关的脚本以及各种虚拟列表控件
│       │   ├── Video/                   # 不重要，未使用
│       │   │
│       │   ├── CCHELP_Framing.ts        # 分帧执行代码，将分帧执行逻辑代码进行了封装方便使用
│       │   ├── CCHELP_Math.ts           # 各种实用数学代码，角度，向量，弧度转换+(数组+字符串+数字)操作或查询
│       │   ├── CCHELP.ts                # 常用时间转换+坐标转换+随机数获得+根据权重随机等
│       │   └── ......                   # 其他
│       │
│       ├── Game/                 # 主要游戏逻辑脚本文件夹
│       │   ├── Excels/	             # 存放单词树的二级封装（实现单例初始化全局唯一的单词树）
│       │   ├── GUI/	                 # 存放各个界面的控制脚本 + 弹框脚本
│       │   │      ├── GameLvUI/                     # 游戏关卡界面其他二级弹框或者道具代码
│       │   │      │       ├── BeesFly.ts                        # 蜜蜂的控制代码
│       │   │      │       ├── GridProCom.ts                 # 关卡内格子的控制代码
│       │   │      │       ├── LockingProCom.ts            # 锁定道具的控制代码
│       │   │      │       └── ......                   # 其他
│       │   │      │
│       │   │      ├── GameLvUI_Ctrl.ts          # 游戏关卡控制器 控制游戏关卡内各种东西的显示隐藏等功能+游戏逻辑
│       │   │      ├── ResultUI_Ctrl.ts              # 结算界面控制器
│       │   │      ├── MainGameUI_Ctrl.ts      # 主界面控制器 控制主界面内各种东西的显示隐藏等功能+各种功能入口
│       │   │      └── ……#其他
│       │   │
│       │   ├── Public/	              # 未使用
│       │   ├── GameApp.ts	       # **游戏入口** 新老玩家数据区分 + 预加载游戏资源 + 开启游戏
│       │   ├── GameResPkg.ts	 # 用于预加载的资源配置，确定哪些资源在哪一步预加载
│       │   ├── GameRunModel.ts     # 游戏运行时的资源储存，大多数都是运行时多个界面使用的临时数据，或者转换函数
│       │   ├── LoginTip.ts	         # 游戏奖励弹框控制器，游戏内获得奖励时，使用事件通知的就是这个.
│       │   └── ResLoadingUI_Ctrl.ts # 资源加载界面控制器，控制loading界面进度条以及进度条满了之后通知加载完成
│       │
│       ├── GameLaunch.ts         # 整个游戏逻辑最开始的地方，初始化框架+重写按钮方法+绑定一些公共事件+启动链接服务器
│       └── MainSceneCtrl.ts      # 对安卓应用初始黑屏阶段替换默认背景进行隐藏
│
│



# 各模块介绍



## API 对外接口

放和安卓或者服务器连接协议的地方



### APIMgr.ts

总API控制器，

#### Api_android 继承 Api_base

Api_base:公共默认都有的一些函数类，子类继承时可以覆写实现对应功能，主要用于工厂模式的基类

Api_android:安卓平台的对应功能实现，通过[Java反射](https://docs.cocos.com/creator/2.4/manual/zh/advanced-topics/java-reflection.html)进行通信

#### JavaCall

Java代码回调到cocos中的代码，当然还有部分直接调到了Api_android内，具体参考[Java反射](https://docs.cocos.com/creator/2.4/manual/zh/advanced-topics/java-reflection.html)



#### 1.通过工厂模式实例对应平台的接口实例

```ts
    private InitAPI() {//待修改

        if (GameInfoMgr.PingTaiIsWX()) {
            this.ApiObj = new Api_wx();
            this.ApiObj.Init();
            this.OnShow();
            this.OnHide();

            cc.log("微信平台API初始化");
        } else if (GameInfoMgr.PhoneIsNATIVE()) {
            this.ApiObj = new Api_android();
            this.ApiObj.Init();
            this.OnShow();
            this.OnHide();



            cc.log("安卓平台API初始化");
        } else if (GameInfoMgr.PhoneIsWindows()) {
            this.ApiObj = new Api_windows();
            this.ApiObj.Init();
            this.OnShow();
            this.OnHide();

            cc.log("Windows平台API初始化");
        } else {
            cc.warn("未知平台，未初始化API");
        }

        this.bindAdsUpdate();// 初始设置ads状态和绑定倒计时
    }
```

#### 2.调用对应平台实例

this.ApiObj就是之前实例的对应平台对象

```ts
    //#region Video

    /**加载视频广告 */
    public VideoLoad() {
        if (!!!this.ApiObj) return;
        this.ApiObj.VideoLoad();
    }

    /**
     * 显示视频激励广告
     */
    public VideoShow(videoType: VideoShowType, callFun: Function, offCallFun?: Function) {
        // GameRunModel.addOneVideoGetActiveCount();
        // callFun();
        APIMgr.Instance.sendAfEvent("af_clickads", JSON.stringify({ af_revenue: 1 }));
        if (!!!this.ApiObj) {
            if (offCallFun) offCallFun();
            return;
        }
        this.ApiObj.VideoShow(videoType, callFun, offCallFun);
    }

    /**
     * 移除视频广告
     */
    public VideoDestroy() {
        if (!!!this.ApiObj) return;
        this.ApiObj.VideoDestroy();
    }

    /**
     * 获得视频是否加载完成
     * @returns 加载完成的状态
     */
    public GetVideoIsLoadOver(): boolean {
        if (!!!this.ApiObj) return false;
        return this.ApiObj.GetVideoIsLoadOver();
    }

    //#endregion
```







### Client_api.ts

#### 发送消息到服务器

```ts
    /**保存成就数据 */
    public static pushDay7Info() {
        let userInfo = UserInfo_Mgr.Instance._userInfo;
        let param = {

            uniqueId: userInfo.uniqueId,
            deviceId: userInfo.deviceId,
            nickName: userInfo.nickName,
            afId: userInfo.afId,
            channelId: userInfo.channelId,
            levelType: userInfo.levelType,

            // 资产
            coinCount: userInfo.coinCount,
            lockingCount: userInfo.lockingCount,
            rocketCount: userInfo.rocketCount,
            beesCount: userInfo.beesCount,
            hintCount: userInfo.hintCount,
            vday7RewardStart: userInfo.day7RewardStart,          //7日奖励状态
            day7Reward: JSON.stringify(userInfo.day7Reward),    //7日奖励数据
            achievementStr: userInfo.achievementStr,
        };
        NetMgr.Instance.send_data(param, NetMgr_Config.Ser16);
    }
```

![image-20260120063156015](./img/image-20260120063156015.png)

#### 从服务器接收数据

![image-20260120063020812](./img/image-20260120063020812.png)

```ts
EventMgr.Instance.add_event_listenner(NetMgr_Config.receiveData, this, this.receiveData);



/**接收数据 */
private receiveData(eventName, event) {
    if (typeof (event) == "string") {
        event = JSON.parse(event);
    }
    // cc.log("长链接信息接收数据解析：", CCHELP.CloneByJson(event))
    let res = (event.data && !event.code) ? JSON.parse(event.data) : event;
    // cc.log("接收数据进行数据解析:", JSON.stringify(event));
    // cc.log("数据体：", JSON.stringify(res));
    // cc.log("协议名：", JSON.stringify(res.action));
    // cc.log("返回code码：", JSON.stringify(res.code));
    if (res.action != NetMgr_Config.Ser11) {
        cc.log(res.action, NetMgr_Config.getLogByAction(res.action), res);
    }
    if (res.action != NetMgr_Config.Ser8
        && res.action != NetMgr_Config.Ser15
        && res.action != NetMgr_Config.Ser32
        && res.action != NetMgr_Config.Ser28
        && res.action != NetMgr_Config.Ser11) {

        // SoundMgr.Instance.play_effect("chat_message_received");
    }

    if (res.code == 500) {
        cc.warn("【websocket】error", event.data);
    } else if (res.action != null) {
        switch (res.action) {
            case NetMgr_Config.Ser2:
                this.ser2Return(res);
                break
            case NetMgr_Config.Ser4:
                this.ser4Return(res);
                break
            case NetMgr_Config.Ser5:
                this.ser5Return(res);
                break
            case NetMgr_Config.Ser6:
                this.ser6Return();
                break
            case NetMgr_Config.Ser7:
                this.ser7Return();
                break
            case NetMgr_Config.Ser10:
                this.ser10Return(res);
                break
            case NetMgr_Config.Ser11:
                this.ser11Return();
                break
            case NetMgr_Config.Ser12:
                this.ser12Return(res);
                break;
            case NetMgr_Config.Ser13:
                this.ser13Return(res);
                break;
            case NetMgr_Config.Ser15:
                this.ser15Return(res);
                break;
            case NetMgr_Config.Ser15_:
                this.ser15Return_(res);
                break;
            case NetMgr_Config.Ser17:
                break;
            case NetMgr_Config.Ser18:
                break;
            case NetMgr_Config.Ser22:
                this.ser22Return(res);
                break;
            case NetMgr_Config.Ser24:
                this.ser24Return(res);
                break;
            case NetMgr_Config.Ser27:
                this.ser27Return(res);
                break;
            case NetMgr_Config.Ser30:
                this.ser30Return(res); // facebook
                break;
            case NetMgr_Config.Ser31:
                this.ser31Return(res);
                break;
            case NetMgr_Config.Ser32:
                this.ser32Return(res);  // 游客登录
                break;
            case NetMgr_Config.Ser33:
                this.ser33Return(res);
                break;
            case NetMgr_Config.Ser33_:
                this.ser33Return_(res);
                break;
            case NetMgr_Config.Ser34:
                this.ser34Return(res);
                break;
            case NetMgr_Config.Ser35:
                this.ser35Return(res);
                break;
            case NetMgr_Config.Ser36:
                this.Ser36Return(res);
                break;
            case NetMgr_Config.Ser39:
                this.ser39Return(res);
                break;
            case NetMgr_Config.Ser40:
                this.ser40Return(res);
                break;
            case NetMgr_Config.Ser41:
                this.ser41Return(res);
                break;
            case NetMgr_Config.Ser41_:
                this.ser41_Return(res);
                break;
            case NetMgr_Config.Ser42:
                this.ser42Return(res);
                break;
            case NetMgr_Config.Ser43:
                this.ser43Return(res);
                break;
            default:
                break;
        }


    }
    // cc.log("发送本地事件:", NetMgr_Config.net_message + res.action, "事件数据:", res);
    EventMgr.Instance.dispatch_event(NetMgr_Config.net_message + res.action, res.data ? res.data : null);

    // 初始信息加载完毕事件
    EventMgr.Instance.dispatch_event(NetMgr_Config.net_message, typeof (res) == "string" ? res : JSON.stringify(res));
}

```





## JsonSave 数据保存

### Base64.ts

base64位加密和解密





### LocalStorageManager.ts

本地存储管理





#### 加解密

```ts
/**
     * JS字符串加密和解密
     * @param    {[string]} [str] [需要加密/解密的字符串（包括中文）]
     * @param    {[string]} [type] [类型：E = 加密 、D = 解密]
     * @return   {[string]} 
     */
private static secret_Key(str: string, type: string): string {

    if (!this.isJiaMi) {
        return str;
    }
    let outStr: string = "";
    if (type == 'E') {  //加密
        outStr = Base64.Instance.encode(str);
        let target = Math.floor(outStr.length / 3);
        outStr = outStr.slice(target) + outStr.slice(0, target);
        outStr = outStr.slice(1) + outStr.slice(0, 1);
        outStr = outStr.slice(2) + outStr.slice(0, 2);
        return outStr;
    } else {   //解密
        let target = Math.floor(str.length / 3);
        str = str.slice(-2) + str.slice(0, -2);
        str = str.slice(-1) + str.slice(0, -1);
        str = str.slice(-target) + str.slice(0, -target);
        outStr = Base64.Instance.decode(str);
        return outStr;
    }
}

```



#### 保存字符串到本地

```ts
/**
     * 保存字符串信息到本地
     * @param keyString 
     * @param value_string 
     */
public static ItemSave_String(keyString: string, value_string: string) {


    keyString = GameInfoMgr.gameName + keyString + (this.isTest ? "_test" : "");
    let value: string = this.secret_Key(value_string, "E");
    let maxLong: number = 5000;
    let count = Math.ceil(value.length / maxLong);

    for (let index = 0; index < count; index++) {
        let beginIdex: number = index * maxLong;
        let endIndex: number = beginIdex + maxLong < value.length ? beginIdex + maxLong : value.length;
        let saveString: string = value.substring(beginIdex, endIndex);
        cc.sys.localStorage.setItem(keyString + "_" + index, saveString);
    }

    for (let index = count; index < 200; index++) {
        let _keyString: string = keyString + "_" + index;
        let addString: string = cc.sys.localStorage.getItem(_keyString);
        if (addString == null) {
            break;
        } else {
            cc.sys.localStorage.removeItem(_keyString);
        }
    }

}
```



#### 从本地读取字符串

```ts
/**读取本地字符串 */
public static ItemRead_String(keyString: string): string {
    keyString = GameInfoMgr.gameName + keyString + (this.isTest ? "_test" : "");
    let readString: string = "";

    for (let index = 0; index < 200; index++) {
        let _keyString: string = keyString + "_" + index;
        let addString: string = cc.sys.localStorage.getItem(_keyString);
        if (addString == null) {
            break;
        }
        readString += addString;
    }
    if (readString == "") return null;
    return this.secret_Key(readString, "D");
}
```



#### 清除本地数据

```ts
/**清除此条本地储存 */
public static ItemRemove_String(keyString: string) {
    keyString = GameInfoMgr.gameName + keyString + (this.isTest ? "_test" : "");
    for (let index = 0; index < 200; index++) {
        let _keyString: string = keyString + "_" + index;
        let addString: string = cc.sys.localStorage.getItem(_keyString);
        if (addString == null) {
            break;
        } else {
            cc.sys.localStorage.removeItem(_keyString);
        };
    }
}

/**清除所有本地储存 */
public static ItemClear() {
    cc.sys.localStorage.clear();
}
```





## Log 控制台打印和展示飘字

### LogMgr.ts

《Log管理器》



#### 开关log

```ts
public OpenAllLog() {
    cc.log = console.log;
    cc.warn = console.warn;
    cc.error = console.error;

    cc.log("[LogMgr.ts]        打开log提示！");
}

public OffAllLog() {
    cc.log = () => { };
    cc.warn = () => { };
    cc.error = () => { };

    cc.log("[LogMgr.ts]        关闭log提示！");
}
```



#### 其他文字显示

```ts

/**
     * 设置飘字提示的默认根节点
     * @param showLabelRoot 默认根节点
     */
public setShowLabelRoot(showLabelRoot: cc.Node) {
    this._showLabelRoot = showLabelRoot;
}

/**
     * 创建显示文字到目标位置
     * @param pos       文字坐标
     * @param showStr   文字内容
     * @param fntName   字体名
     * @param parent    父节点
     */
public showLabel(pos: cc.Vec3, showStr: string, fntName?: string, parent?: cc.Node) {

    let labelNode: cc.Node = this._labelNodePool.GetNode();
    labelNode.active = true;
    if (parent) {
        labelNode.parent = parent;
    }
    else {
        if (this._showLabelRoot) {
            labelNode.parent = this._showLabelRoot;
        } else {
            cc.error("未设置提示label的默认显示根节点");
        }
    }

    labelNode.getComponent(cc.Label).string = "";
    if (fntName) {
        labelNode.getComponent(cc.Label).useSystemFont = false;
        let fntAss: cc.Font = ResMgr.Instance.GetAsset("Fnts", fntName);
        labelNode.getComponent(cc.Label).font = fntAss;
    } else {
        labelNode.getComponent(cc.Label).useSystemFont = true;
    }

    labelNode.getComponent(cc.Label).string = showStr;
    labelNode.position = pos;


    let random: number = CCHELP_Math.MathRandom(30, 110);

    let targetPos: cc.Vec2 = cc.v2(pos.x + random * this._fangXiang, pos.y - 100);
    this._fangXiang = this._fangXiang == 1 ? -1 : 1;
    cc.tween(labelNode)
        .set({ opacity: 255, scale: 3 })
        .to(0.2, { scale: 1 })
        .call(() => {
        CCHELP_Tween.TweenBezierMoveNodeToPos(labelNode, targetPos, 1, () => {
            if (labelNode && this.node) {
                this._labelNodePool.RemoveNode(labelNode);
            }
        }).start();
    }).start();
}


/**
     * 显示文字提示
     * @param pos       文字坐标
     * @param showStr   文字内容
     * @param fntName   字体名
     * @param parent    父节点
     */
public showLog(pos: cc.Vec3, showStr: string, fntName?: string, parent?: cc.Node) {

    let labelNode: cc.Node = this._labelNodePool.GetNode();
    labelNode.active = true;
    if (parent) {
        labelNode.parent = parent;
    }
    else {
        if (this._showLabelRoot) {
            labelNode.parent = this._showLabelRoot;
        } else {
            cc.error("未设置提示label的默认显示根节点");
        }
    }

    labelNode.getComponent(cc.Label).string = "";
    if (fntName) {
        labelNode.getComponent(cc.Label).useSystemFont = false;
        let fntAss: cc.Font = ResMgr.Instance.GetAsset("Fnts", fntName);
        labelNode.getComponent(cc.Label).font = fntAss;
    } else {
        labelNode.getComponent(cc.Label).useSystemFont = true;
    }

    labelNode.getComponent(cc.Label).string = showStr;
    labelNode.position = pos;

    cc.tween(labelNode)
        .set({ opacity: 255, scale: 1 })
        .set({ position: pos.add(cc.v3(0, 100)) })
        .to(0.5, { position: pos })
        .delay(2)
        .call(() => {
        this._labelNodePool.RemoveNode(labelNode);
    })
        .start();
}

/**
     * 显示获得掉落物提示(拾取金币)
     * @param pos       文字坐标
     * @param showStr   文字内容
     * @param fntName   字体名
     * @param parent    父节点
     */
public showGetEquipDropLog(pos: cc.Vec3, showStr: string, fntName?: string, parent?: cc.Node) {

    let labelNode: cc.Node = this._labelNodePool.GetNode();
    labelNode.active = true;
    if (parent) {
        labelNode.parent = parent;
    }
    else {
        if (this._showLabelRoot) {
            labelNode.parent = this._showLabelRoot;
        } else {
            cc.error("未设置提示label的默认显示根节点");
        }
    }

    labelNode.getComponent(cc.Label).string = "";
    if (fntName) {
        labelNode.getComponent(cc.Label).useSystemFont = false;
        let fntAss: cc.Font = ResMgr.Instance.GetAsset("Fnts", fntName);
        labelNode.getComponent(cc.Label).font = fntAss;
    } else {
        labelNode.getComponent(cc.Label).useSystemFont = true;
    }


    labelNode.getComponent(cc.Label).string = showStr;
    labelNode.position = pos;

    cc.tween(labelNode)
        .set({ position: pos, opacity: 255, scale: 1 })
        .to(1, { position: pos.add(cc.v3(0, 100)), opacity: 50 })
        .call(() => {
        this._labelNodePool.RemoveNode(labelNode);
    })
        .start();
}
```







## Net 网络相关



### HttpUtil.ts



#### 发送post请求

```ts
/**
     * POST请求
     *
     * @static
     * @param {*} url
     * @param {object} [param={}]
     * @param {*} callback
     * @memberof HttpUtil
     */
public static POST(url, param: object = {}, callback?) {
    if (APIMgr.Instance.getNetwork()) {
        url = NetMgr_Config.httpUrl + url;
        var xhr = cc.loader.getXMLHttpRequest();

        let dataStr = '';
        if (param != null) {
            Object.keys(param).forEach(key => {
                dataStr += key + '=' + encodeURIComponent(param[key]) + '&';
            })
            if (dataStr !== '') {
                dataStr = dataStr.substr(0, dataStr.lastIndexOf('&'));
            }
        }
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.onreadystatechange = function () {
            EventMgr.Instance.dispatch_event(EventMgr.Instance.PublicItem.netWaitBg, false);
            if (xhr.readyState === 4) {
                let response = xhr.responseText;
                if (xhr.status >= 200 && xhr.status < 300) {
                    if (!!callback) {
                        try {
                            callback(true, response == "" ? {} : JSON.parse(response));
                        } catch (error) {
                            cc.error("JSON 解析失败:", error);
                            // 可以选择执行回调并告知失败，或者传递一个空对象
                        }
                    }
                } else {
                    if (!!callback) {
                        callback(false, response);
                    }
                }
            }
        };
        xhr.send(dataStr);
    }

}
```



#### 发送get请求

```ts
/**
     * GET请求
     *
     * @static
     * @param {*} url
     * @param {object} [params={}]
     * @param {*} callback
     * @memberof HttpUtil
     */
public static GET(url, params: object = {}, callback) {
    if (APIMgr.Instance.getNetwork()) {
        if (params != null) {
            let dataStr = '';
            Object.keys(params).forEach(key => {
                dataStr += key + '=' + encodeURIComponent(params[key]) + '&';
            })
            if (dataStr !== '') {
                dataStr = dataStr.substr(0, dataStr.lastIndexOf('&'));
                url = url + '?' + dataStr;
            }
        }
        url = NetMgr_Config.httpUrl + url;
        let xhr = cc.loader.getXMLHttpRequest();
        xhr.open("GET", url, true);
        xhr.setRequestHeader("Content-Type", "text/plain;charset=UTF-8");
        xhr.onreadystatechange = function () {
            EventMgr.Instance.dispatch_event(EventMgr.Instance.PublicItem.netWaitBg, false);
            if (xhr.readyState === 4) {
                let response = xhr.responseText;
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        callback(true, response == "" ? {} : JSON.parse(response));
                    } catch (error) {
                        cc.error("JSON 解析失败:", error);
                        // 可以选择执行回调并告知失败，或者传递一个空对象
                    }
                } else {
                    callback(false, response);
                }
            }
        };
        xhr.timeout = this.TimeOut;
        xhr.send();
    }
}
```



#### 发送参数为json的post请求

```ts
/**
     * POST请求
     *
     * @static
     * @param {*} url
     * @param {object} [param={}]
     * @param {*} callback
     * @memberof HttpUtil
     */
public static POSTJSON(url, param: object = {}, callback?: Function) {
    // 参数验证逻辑保持不变
    if (APIMgr.Instance.getNetwork()) {
        // 定义最大重试次数和初始重试计数器
        const maxRetries = 3;
        let retryCount = 0;

        // 将实际的请求操作封装成一个可重试的函数
        const executeRequest = () => {
            url = NetMgr_Config.httpUrl + url;
            var xhr = cc.loader.getXMLHttpRequest();
            xhr.open("POST", url, true);
            xhr.setRequestHeader("Content-Type", "application/json;charset=utf-8");
            xhr.onreadystatechange = function () {
                EventMgr.Instance.dispatch_event(EventMgr.Instance.PublicItem.netWaitBg, false);
                if (xhr.readyState === 4) {
                    let response = xhr.responseText;
                    if (xhr.status >= 200 && xhr.status < 300) { // 请求成功
                        if (!!callback) {
                            try {
                                callback(true, response == "" ? {} : JSON.parse(response));
                                cc.log("POST:", param);
                            } catch (error) {
                                cc.error("JSON 解析失败:", error);
                                callback(false, response);
                                // 可以根据需要决定解析失败是否要重试，通常不重试
                                // callback(false, { error: 'Parse failed', originalResponse: response });
                            }
                        }
                    } else { // 请求失败（HTTP状态码非2xx）
                        retryCount++;
                        if (retryCount <= maxRetries) {
                            if (APIMgr.Instance.getNetwork()) {
                                cc.log(`请求失败，正在进行第 ${retryCount} 次重试...`);
                                setTimeout(executeRequest, 1000); // 延迟1秒后重试
                            } else {
                                cc.error("无网络放弃请求");
                            }

                        } else {
                            cc.error(`请求失败，已达最大重试次数（${maxRetries}）次`);
                            if (!!callback) {
                                callback(false, response);
                            }
                        }
                    }
                }
            };
            xhr.send(JSON.stringify(param));
        };

        // 发起第一次请求
        executeRequest();
    } else {
        cc.error("无网络放弃请求");
    }
}
```





#### 获取用户IP地址

```ts
    /**
     * 获取用户IP地址（完整修正版）
     */
    public static GetIPByHttp(callFun: Function) {
        // 使用可靠的IP查询服务
        const ipApiServices = [
            {
                name: 'seeip',
                url: 'https://api.seeip.org/jsonip',
                type: 'ajax',
                parser: (data: any) => data.ip
            },
            {
                name: 'ipify-json',
                url: 'https://api.ipify.org?format=json',
                type: 'ajax',
                parser: (data: any) => data.ip
            },
            {
                name: 'ipinfo',
                url: 'https://ipinfo.io/json',
                type: 'ajax',
                parser: (data: any) => data.ip
            },
            {
                name: 'httpbin',
                url: 'https://httpbin.org/ip',
                type: 'ajax',
                parser: (data: any) => data.origin
            }
        ];

        let currentIndex = 0;
        const maxRetryCount = ipApiServices.length;
        let callbackCalled = false; // 防止重复回调

        // 安全回调函数
        const safeCallFun = (success: boolean, ip?: string) => {
            if (!callbackCalled) {
                callbackCalled = true;
                // 添加详细的日志帮助调试
                cc.log(`回调被触发: success=${success}, ip=${ip}, 当前索引=${currentIndex}`);
                callFun(success, ip);
            } else {
                cc.warn(`检测到重复回调，已忽略: success=${success}`);
            }
        };

        const tryNextAPI = (nextIndex: number) => {
            if (nextIndex >= maxRetryCount) {
                cc.error('所有IP API服务均不可用');
                safeCallFun(false);
                return;
            }

            currentIndex = nextIndex;
            const api = ipApiServices[currentIndex];
            cc.log(`尝试第${currentIndex + 1}个API: ${api.name}`);

            this.makeAJAXRequest(api.url, safeCallFun, api.parser, () => {
                // 失败回调
                tryNextAPI(nextIndex + 1);
            });
        };

        // 开始尝试
        tryNextAPI(0);
    }
```



### NetMgr_Config.ts

网络相关配置

```ts
/***
 *
 *   █████▒█    ██  ▄████▄   ██ ▄█▀       ██████╗ ██╗   ██╗ ██████╗
 * ▓██   ▒ ██  ▓██▒▒██▀ ▀█   ██▄█▒        ██╔══██╗██║   ██║██╔════╝
 * ▒████ ░▓██  ▒██░▒▓█    ▄ ▓███▄░        ██████╔╝██║   ██║██║  ███╗
 * ░▓█▒  ░▓▓█  ░██░▒▓▓▄ ▄██▒▓██ █▄        ██╔══██╗██║   ██║██║   █
 * ░▒█░   ▒▒█████▓ ▒ ▓███▀ ░▒██▒ █▄       ██████╔╝╚██████╔╝╚██████╔╝
 *  ▒ ░   ░▒▓▒ ▒ ▒ ░ ░▒ ▒  ░▒ ▒▒ ▓▒       ╚═════╝  ╚═════╝  ╚═════╝
 *  ░     ░░▒░ ░ ░   ░  ▒   ░ ░▒ ▒░
 *  ░ ░    ░░░ ░ ░ ░        ░ ░░ ░
 *           ░     ░ ░      ░  ░
 *
 *
 *	
 *	
 */

const { ccclass, property } = cc._decorator;

@ccclass
export class NetMgr_Config {


    //#region 官网路径管理

    /**官网根路径 */
    // private static urlRoot: string = "https://www.wordjourney.info/";
    private static urlRoot: string = "https://www.wordsrevel.com/";
    // private static urlRoot: string = "http://49.235.96.69:8501/wordjourney/";

    /**游戏服务 */
    public static seting_game_service: string = NetMgr_Config.urlRoot + "game_service.html";
    /**隐私政策 */
    public static seting_privacy_policy: string = NetMgr_Config.urlRoot + "privacy_policy.html";
    /**数据管理 */
    public static seting_delete_user: string = NetMgr_Config.urlRoot + "delete_user.html";

    //#endregion

    //#region 服务器路径管理

    public static url: string = "";
    public static urlOnLien: string = "wss://gamesevrice.wordsrevel.com/imserver";//直连服务器
    public static urlLocal: string = "ws://47.101.54.177:8084/imserver";//本地连接网页

    //#endregion

    /**S3热更新路径 */
    public static imgUrl: string = null;
    // public static imgUrl: string = "https://d215sjrqdxh5lg.cloudfront.net/bg/";// 新路径
    //s3://wordjourney/hotUpdate/
    // https://wordjourney.s3.us-west-1.amazonaws.com/



    /**当前埋点路径 */
    public static httpUrl: string = "";
    public static httpUrlOnLien: string = "https://gamesevrice.wordsrevel.com/httpAPI/burial_point";
    public static httpUrlLocal: string = "http://47.101.54.177:8084/httpAPI/burial_point";

    /**接收web数据事件名 */
    public static receiveData: string = "receiveData";

    /**返回信息基础事件名 */
    public static net_message: string = "net_message";
    /**
     * 0普通，1发起助力，2加入，3帮助助力，4审批，
     * 5离开公会，6收集道具, 7剔除用户,8获取在线用户,9取消申请,
     * 10创建公会,11心跳,12支付成功校验,13消费成功校验,
     * 14查询消费成功未推送的订单
     */
    public static Ser0: string = "Ser0";
    public static Ser1: string = "Ser1";
    public static Ser2: string = "Ser2";
    public static Ser3: string = "Ser3";
    public static Ser4: string = "Ser4";
    public static Ser5: string = "Ser5";
    public static Ser6: string = "Ser6";
    public static Ser7: string = "Ser7";
    public static Ser8: string = "Ser8";
    public static Ser9: string = "Ser9";
    public static Ser10: string = "Ser10";
    public static Ser11: string = "Ser11";


    /**12支付成功校验 */
    public static Ser12: string = "Ser12";
    /**13消费成功校验 */
    public static Ser13: string = "Ser13";
    /**查询消费成功未推送的订单 */
    public static Ser14: string = "Ser14";

    /**开关配置*/
    public static Ser15: string = "Ser15";
    /**通知更新开关配置*/
    public static Ser15_: string = "Ser15_";
    /**推送数据*/
    public static Ser16: string = "Ser16";
    /**活动资产推送*/
    public static Ser17: string = "Ser17";
    /**获取竞赛排名数据*/
    public static Ser18: string = "Ser18";
    /**获取公会成员数据*/
    public static Ser19: string = "Ser19";
    /**获取竞赛公会参与人数*/
    public static Ser20: string = "Ser20";
    /**获取公会列表*/
    public static Ser21: string = "Ser21";
    /**获取单个公会*/
    public static Ser22: string = "Ser22";
    /**获取公会成员列表*/
    public static Ser23: string = "Ser23";
    /**聊天信息*/
    public static Ser24: string = "Ser24";
    /**修改公会*/
    public static Ser25: string = "Ser25";
    /**删除聊天信息*/
    public static Ser26: string = "Ser26";
    /**获取上次助力时长*/
    public static Ser27: string = "Ser27";
    /**创建用户*/
    public static Ser28: string = "Ser28";
    /**修改用户信息*/
    public static Ser29: string = "Ser29";
    /**登录*/
    public static Ser30: string = "Ser30";
    /**登录其他账号*/
    public static Ser31: string = "Ser31";
    /**同步数据*/
    public static Ser32: string = "Ser32";
    /**获取排行信息*/
    public static Ser33: string = "Ser33";
    /**在线获取排行奖励通知*/
    public static Ser33_: string = "Ser33_";
    /**商城配置*/
    public static Ser34: string = "Ser34";
    /**创建订单*/
    public static Ser35: string = "Ser35";//创建订单（暂不可用）
    /**获得单词翻译信息 */
    public static Ser36: string = "Ser36";
    /**推送错误日志 */
    public static Ser37: string = "Ser37";
    /**拉取目标id对应的奖励信息 */
    public static Ser38: string = "Ser38";
    /**拉取排行榜奖励列表 */
    public static Ser39: string = "Ser39";

    /** 获取已获得的公会任务奖励，服务器通知前端领取奖励 */
    public static Ser40: string = "Ser40";

    /** 获取工会排行奖励 */
    public static Ser41: string = "Ser41";
    /** 服务器通知前端拉取工会排行奖励 */
    public static Ser41_: string = "Ser41_";
    /** 获取工会排行列表 */
    public static Ser42: string = "Ser42";

    /** 获取Pass奖励信息 */
    public static Ser43: string = "Ser43";

    /** 重置免费金猪数量 */
    public static Ser44: string = "Ser44";
    /** 保存生成袜子的数量 */
    public static Ser45: string = "Ser45";
    /*============登录返回码============*/
    public static DataLose: number = 301;
    public static DataNo: number = 302;
    public static DataSync: number = 303;
    public static DataBind: number = 304;
    public static LoginSuccess: number = 200;
    /*============登录返回码============*/

    private static actionToLog = {
        Ser0: "普通信息发送/接收",
        Ser1: "发起助力",
        Ser2: "加入工会",
        Ser3: "帮助助力",
        Ser4: "加入工会审核通过",

        Ser5: "离开公会",
        Ser6: "收集道具",
        Ser7: "剔除用户",
        Ser8: "获取在线用户",
        Ser9: "取消申请",

        Ser10: "创建公会",
        Ser11: "心跳",
        Ser12: "支付成功校验",
        Ser13: "消费成功校验",
        Ser14: "查询消费成功未推送的订单",

        Ser15: "开关配置",
        Ser15_: "通知更新开关配置",
        Ser16: "推送数据",
        Ser17: "活动资产推送",
        Ser18: "获取竞赛排名数据",
        Ser19: "获取公会成员数据",

        Ser20: "获取竞赛公会参与人数",
        Ser21: "获取公会列表",
        Ser22: "获取单个公会",
        Ser23: "获取公会成员列表",
        Ser24: "聊天信息",

        Ser25: "修改公会",
        Ser26: "删除聊天信息",
        Ser27: "获取上次助力时长",
        Ser28: "创建用户",
        Ser29: "修改用户信息",

        Ser30: "登录",
        Ser31: "登录其他账号",
        Ser32: "同步数据",
        Ser33: "获取排行信息",
        Ser33_: "在线获取排行奖励通知",
        Ser34: "商城配置获取",

        Ser35: "创建订单（暂不可用）",
        Ser36: "获得单词翻译信息",
        Ser37: "推送错误日志",
        Ser38: "拉取目标id对应的奖励信息",

        Ser39: "拉取排行榜奖励列表",

        Ser40: "获取已获得的公会任务奖励，服务器通知前端领取奖励",

        Ser41: "服务器发放工会排行奖励",
        Ser41_: "服务器通知前端拉取工会排行奖励",
        Ser42: "获取工会排行列表",

        Ser43: "获取Pass奖励信息",
    }

    public static getLogByAction(action: string) {
        return this.actionToLog[action]
    }
}

```





### NetMgr.ts

WebSocket链接控制器



#### 获取当前连接状态

```ts
    /**获得网络连接状态 */
    public getSocketStart() {
        if (this._setNetworkClose) {
            return false;
        }
        return this.state == webState.Connected;
    }
```



#### 调用开始链接网络

```ts
//绑定开始链接网络的事件监听，可以通过EventMgr.Instance.PublicItem.begin_connect这个事件调用开始链接网络
EventMgr.Instance.add_event_listenner(EventMgr.Instance.PublicItem.begin_connect, this, this.begin_connect);


    /**调用开始链接网络 */
    public begin_connect() {
        cc.log("[[调用开始链接网络]] URL:", NetMgr_Config.url);
        EventMgr.Instance.dispatch_event(EventMgr.Instance.Login_Data_Event.updateLoginStart, "begin connect server!");

        // 重置超时标记和计时器[5](@ref)
        this._hasTriggeredTimeout = false;
        this._connectAwaitTime = 0;
        this._isBeginConnect = true;
    }

    public update(dt: number) {
        if (!this._isBeginConnect) return;//未开启链接前跳过

        if (this.state === webState.Disconnected) {//断开连接时调用
            if (APIMgr.Instance.getNetwork()) {
                this._automConnectAwaitTime -= dt;
                if (this._automConnectAwaitTime <= 0) {
                    this.connect_to_server(dt);// 开始链接到服务器
                }
            }
            else if (this._connectAwaitTime >= 0 && !this._hasTriggeredTimeout) {
                cc.log("无网络链接离线版登录");
                this._connectAwaitTime = -1;
                this._hasTriggeredTimeout = true;
                EventMgr.Instance.dispatch_event("net_disconnect_enter_game", null);
            }
        }
        // 正在连接中且未跳过
        else if (this.state === webState.Connecting) {
            this._connectAwaitTime += dt;

            // 超时检测：移除_timeoutCheckActive条件，确保超时总能触发[4](@ref)
            if (this._connectAwaitTime > this._connectAwaitMaxTime && !this._hasTriggeredTimeout) {
                cc.log("进入游戏初次链接服务器超时", NetMgr_Config.url);
                this.net_disconnect_enter_game();
            }
            return;
        }
    }

    // 发起连接;
    connect_to_server(dt: number) {
        this._automConnectAwaitTime = 2;
        if (this.state !== webState.Disconnected) {
            return;
        }

        // 重置超时参数[5](@ref)
        this._connectAwaitTime = 0;
        this._hasTriggeredTimeout = false;

        EventMgr.Instance.dispatch_event("net_connecting", null);
        this.state = webState.Connecting;

        if (cc.sys.isNative) {
            // 使用android链接服务器
            cc.log("使用android链接服务器");
            if (APIMgr.Instance.connectToServer(NetMgr_Config.url) == false) {
                this.close_socket("android链接服务器失败");
                // Native平台连接失败也触发超时处理
                if (!this._hasTriggeredTimeout) {
                    this.net_disconnect_enter_game();
                }
            }
        } else {
            cc.log("其他平台发起websocket链接");
            this.sock = new WebSocket(NetMgr_Config.url);

            this.sock.binaryType = "arraybuffer";
            this.sock.onopen = this._on_opened.bind(this);
            this.sock.onmessage = this._on_recv_data.bind(this);
            this.sock.onclose = this._on_socket_close.bind(this);
            this.sock.onerror = this._on_socket_err.bind(this);
        }
    }
```





#### 关闭连接

```ts
    /**关闭链接 */
    public close_socket(str: string = "无") {
        if (cc.sys.isNative) {
            cc.log("调用android关闭链接:" + str)
            APIMgr.Instance.closeSocket();
        }
        else if (this.state === webState.Connected) {
            if (this.sock !== null) {
                cc.log("主动关闭链接:" + str)
                this.sock.close();
                this.sock = null;
            }
        }
        this.state = webState.Disconnected;
    }
```





#### 发送数据

```ts
/**
     * 发送数据
     * @param data_arraybuf 
     * @param action 
     * @param enterCallFun 成功回调
     * @param errorCallFun 失败回调
     */
send_data(data_arraybuf: any, action: string, enterCallFun?: Function, errorCallFun?: Function, isShowLoading: boolean = true) {
    cc.log("发送数据" + action);

    if (!GameInfoMgr.isLogin && (action != NetMgr_Config.Ser11 && action != NetMgr_Config.Ser15 && action != NetMgr_Config.Ser32)) {
        cc.error("发送数据，服务器未登录！阻止发送消息");
        if (errorCallFun) errorCallFun();
        return;
    }
    if (cc.sys.isNative && this.state !== webState.Connected) {
        cc.error("发送数据，服务器未连接！阻止发送消息");
        if (errorCallFun) errorCallFun();
        return;
    } else if (this.state !== webState.Connected || (this.sock != null && this.sock.readyState !== WebSocket.OPEN)) {
        cc.error("发送数据，服务器未连接！阻止发送消息");
        if (errorCallFun) errorCallFun();
        return;
    }
    if (enterCallFun || errorCallFun) {
        let bigOverCallFun: Function = (eventName, data) => {
            EventMgr.Instance.dispatch_event(EventMgr.Instance.PublicItem.netWaitBg, false);
            if (data != null) {
                if (enterCallFun) enterCallFun(data);
            } else {
                if (errorCallFun) errorCallFun();
            }
            enterCallFun = () => { };
            errorCallFun = () => { };
            EventMgr.Instance.remove_event_listenner(NetMgr_Config.net_message + action, this, bigOverCallFun);
        }
        EventMgr.Instance.add_event_listenner(NetMgr_Config.net_message + action, this, bigOverCallFun)
        if (isShowLoading) EventMgr.Instance.dispatch_event(EventMgr.Instance.PublicItem.netWaitBg, true);
        setTimeout(() => {
            if (isShowLoading) EventMgr.Instance.dispatch_event(EventMgr.Instance.PublicItem.netWaitBg, false);
            bigOverCallFun(null, null);
        }, 3000);
    }

    let userInfo = UserInfo_Mgr.Instance._userInfo;
    let unionId = 0;//代表无工会
    if (userInfo.unionId != null && userInfo.unionId !== 0) {
        unionId = userInfo.unionId;
    }
    let pushData = {};
    pushData["unionId"] = unionId;
    pushData["userName"] = userInfo.uniqueId;
    pushData["action"] = action;
    pushData["data"] = JSON.stringify(data_arraybuf);

    if (cc.sys.isNative && this.state === webState.Connected) {
        if (!APIMgr.Instance.sendInfo(JSON.stringify(pushData))) {
            cc.error("发送数据，调用安卓发送api请求失败");
            EventMgr.Instance.dispatch_event(NetMgr_Config.net_message + action, null);
        }
    } else if (this.state === webState.Connected && this.sock && this.sock.readyState === WebSocket.OPEN) {
        this.sock.send(JSON.stringify(pushData));
    }
}
```





#### 接收数据

```ts
/**接收数据 */
private receiveData(event) {
    EventMgr.Instance.dispatch_event(NetMgr_Config.receiveData, event);
}
```







## word 动态生成关卡相关

### WordInclusionCounter.ts

生成单词包含地图

wordMap的值是如下格式的对象

```json
{
    "ace": {
        "count": 1,
        "arr": [
            "ACE"
        ]
    },
    "act": {
        "count": 2,
        "arr": [
            "AT",
            "ACT"
        ]
    },
    "ads": {
        "count": 3,
        "arr": [
            "AS",
            "ADS",
            "SAD"
        ]
    },
    "ago": {
        "count": 2,
        "arr": [
            "GO",
            "AGO"
        ]
    },
    "aim": {
        "count": 3,
        "arr": [
            "AM",
            "MA",
            "AIM"
        ]
    },
    "all": {
        "count": 1,
        "arr": [
            "ALL"
        ]
    },
    "adn": {
        "count": 2,
        "arr": [
            "AN",
            "AND"
        ]
    },
    "any": {
        "count": 3,
        "arr": [
            "AN",
            "ANY",
            "NAY"
        ]
    },
    "apt": {
        "count": 4,
        "arr": [
            "AT",
            "APT",
            "TAP",
            "PAT"
        ]
    }
}
```



### WordPuzzleGenerator.ts

对关卡单词进行交叉组合 + 填入地图测试

#### 进行关卡生成

```ts
/**
     * 
     * @param wordList 目标关卡单词列表
     * @param mapSize 目标关卡最大尺寸
     */
public init(wordList: string[], mapSize: cc.Size) {
    this._allWords = JSON.parse(JSON.stringify(wordList));
    this._maoSize = mapSize;

    this._inputMap = new Map();
    this._removeMap = new Map();
    this._levelInputMapInfos = [];

    this._min_x = 20;
    this._min_y = 20;
    this._max_x = 0;
    this._max_y = 0;

    // 创建空的显示地图
    this.createInitMap();

    // 排序单词由长到短
    this._allWords.sort((a: string, b: string) => b.length - a.length);

    // 开始生成关卡
    cc.log("开始生成关卡");
    this.addWordsToMap();

    cc.log("开始打印地图");
    this.printMap();
}
```





#### 获得关卡地图信息

```ts
/**
     * 获得游戏关卡信息地图
     * @returns 
     */
public getLevelInfoMap(): WordInfo[] {
    let subMapSize: cc.Size = cc.size(0, 0);
    let addPos: cc.Vec2 = cc.v2(0, 0);
    if (this._min_x > 0) {
        subMapSize.width -= this._min_x;
        addPos.x -= this._min_x;
    }
    if (this._max_x < this._maoSize.width - 1) {
        subMapSize.width -= (this._maoSize.width - 1 - this._max_x);
    }

    if (this._min_y > 0) {
        subMapSize.height -= this._min_y;
        addPos.y -= this._min_y;
    }
    if (this._max_y < this._maoSize.height - 1) {
        subMapSize.height -= (this._maoSize.height - 1 - this._max_y);
    }

    for (let index = 0; index < this._levelInputMapInfos.length; index++) {
        this._levelInputMapInfos[index].beginPos.x += addPos.x;
        this._levelInputMapInfos[index].beginPos.y += addPos.y;
        this._levelInputMapInfos[index].str = this._levelInputMapInfos[index].str.toLocaleLowerCase();
    }

    this._maoSize.width += subMapSize.width;
    this._maoSize.height += subMapSize.height;

    return this._levelInputMapInfos;
}
```



#### 获得最终地图尺寸

地图生成后上下左右可能有空白，会自动去除空白区域，从而更改地图尺寸

```ts
public getMapSize() {
    return this._maoSize;
}
```





## ActivityMgr.ts 活动管理器

用于读取服务器过来的活动数据数组控制活动开关等功能



### 设置活动数据

```ts
    // 加载活动配置
    public loadConfig(configs: ActivityConfig[]): void {
        if (!configs || !Array.isArray(configs)) {
            cc.error('无效的配置数据');
            return;
        }

        // 验证每个配置项
        const validConfigs = configs.filter(config =>
            config &&
            typeof config.activity_id === 'number' &&
            typeof config.begin_time === 'number' &&
            typeof config.end_time === 'number' &&
            config.begin_time < config.end_time // 时间有效性检查
        );

        if (validConfigs.length !== configs.length) {
            cc.warn(`过滤掉 ${configs.length - validConfigs.length} 个无效配置`);
        }

        this.activities.clear();

        cc.log("加载活动配置:", JSON.stringify(configs));

        for (const config of configs) {
            // 实时计算实例唯一标识
            const instanceId = this.generateInstanceId(config);

            const activity: Activity = {
                ...config,
                instance_id: instanceId,
                status: ActivityStatus.PENDING,
                lastCheckTime: 0
            };

            this.activities.set(instanceId, activity);
        }

        // 初始更新一次状态
        this.checkAndUpdate();
    }
```





### 根据活动ID获得当前进行中的对应活动信息

```ts
    /**
     * 根据活动ID获取当前运行中的活动信息
     * @param activityId 活动ID
     * @returns 当前运行中的活动实例数组
     */
    public getRunningActivitiesByActivityId(activityId: number): Activity[] {
        // 先获取指定活动ID的所有实例
        const activities = this.getActivitiesByActivityId(activityId);

        // 过滤出状态为RUNNING的活动
        const runningActivities = activities.filter(activity =>
            activity.status === ActivityStatus.RUNNING
        );

        cc.log(`获取活动ID=${activityId}的运行中实例: 找到${runningActivities.length}个`);

        return runningActivities;
    }
```



### 生成实例唯一ID（基于活动ID和时间信息）

```ts
    // 生成实例唯一ID（基于活动ID和时间信息）
    public generateInstanceId(config: ActivityConfig): string {
        // 使用活动ID、开始时间、结束时间组合生成唯一ID
        return `activity_${config.activity_id}_${config.begin_time}_${config.end_time}`;
    }
```





### 根据唯一ID进行的其他方法

```ts
/**
     * 获取指定活动ID的所有实例
     * @param activityId 活动ID
     */
getActivitiesByActivityId(activityId: number): Activity[];
/**
     * 获取指定实例的活动
     * @param instanceId 实例ID
     */
getActivityByInstanceId(instanceId: string): Activity | undefined;
/**
     * 强制开始活动
     * @param instanceId 实例ID
     */
forceStartActivity(instanceId: string): boolean;
/**
     * 强制结束活动
     * @param instanceId 实例ID
     */
forceEndActivity(instanceId: string): boolean;    
/**
     * 获取活动剩余时间（秒）
     * @param instanceId 实例ID
     */
getRemainingTime(instanceId: string): number | null;
/**
     * 检查活动是否有效
     * @param instanceId 实例ID
     */
isValidActivity(instanceId: string): boolean;
```







### 活动开始和结束事件通知

只要监听对应事件就可以在活动状态改变时收到通知，事件会将活动id作为参数传过去

EventMgr.Instance.ActivityEvent.beginActivity

EventMgr.Instance.ActivityEvent.endActivity



```ts
    // 活动开始处理
    private onActivityStarted(activity: Activity): void {

        // 这里可以添加活动开始时的业务逻辑
        // 例如：发送通知、初始化活动数据等

        EventMgr.Instance.dispatch_event(EventMgr.Instance.ActivityEvent.beginActivity, activity.activity_id);
    }

    // 活动结束处理
    private onActivityEnded(activity: Activity): void {

        // 这里可以添加活动结束时的业务逻辑
        // 例如：清理资源、结算奖励等
        
        EventMgr.Instance.dispatch_event(EventMgr.Instance.ActivityEvent.endActivity, activity.activity_id);
    }    
```



### 获取活动剩余时间（秒）

#### 使用流程：

先获得活动信息–>然后拿到活动信息里的唯一ID–>最后通过唯一ID获得活动剩余时间(秒)



#### 活动信息格式

```ts
// 实时计算实例唯一标识
const instanceId = this.generateInstanceId(config);

const activity: Activity = {
    ...config,// 其他信息
    instance_id: instanceId, // 唯一ID
    status: ActivityStatus.PENDING, // 活动状态 PENDING为未开始
    lastCheckTime: 0 // 上次检查活动状态时的时间戳（秒级时间戳）
};
```



#### 获取活动剩余时间函数

```ts
    // 获取活动剩余时间（秒）
    public getRemainingTime(instanceId: string): number | null {
        const activity = this.activities.get(instanceId);
        if (!activity || activity.status !== ActivityStatus.RUNNING) {
            return null;
        }

        const currentTime = this.getCurrentTime();
        return Math.max(0, activity.end_time - currentTime);
    }
```





## ChaYeShowMgr.ts 插页广告管理器

插页广告的显示逻辑控制

### 需求：

客户端触发插屏的逻辑：
单个弹框当天打开4次，在第四次关闭界面的时候触发插屏广告。单个界面每天只能触发3次. 需要记录用户每个界面内近5次的入口点击以及完播插屏广告的次数，并且有：当用户完播率小于70%时，触发条件中界面打开次数+1（上限为6），当用户完播率等于100%时，触发条件中界面打开次数-1（下限为3）

----完播率=完成播放次数/点击广告的次数*100%

备注：
*原本的插屏前置条件不变，比如：付费去除广告的用户不符合弹插屏条件，则不走以上逻辑。
*之前所有的插屏弹出次数限制和触发入口全部暂时停掉



### 监听界面关闭事件

```ts
protected onEnable(): void {
    EventMgr.Instance.add_event_listenner(EventMgr.Instance.Game_UI_Event.closeUICall, this, this.closeUICall);
}

protected onDisable(): void {
    EventMgr.Instance.remove_event_listenner(EventMgr.Instance.Game_UI_Event.closeUICall, this, this.closeUICall);
}

private closeUICall(eventName: string, uiName: string) {
    this.addUICount(uiName);
}
```



### 主要信息：

```ts
private _chaYeShowInfo: ChaYeShowInfo = null; //{"MainGameUI_Ctrl":显示次数,"GameLvUI_Ctrl":显示次数}

  private _chaYePlayInfo: ChaYePlayInfo = null; // 插页完播率信息 {"MainGameUI_Ctrl":[1,1,1,0,0],"GameLvUI_Ctrl":[0,1,1,1,1]}  1：成功播放，0:调用播放但未完成

  private _chaYeEveryDayPlayMaxInfo: ChaYeEveryDayPlayMaxInfo = null; // 插屏每日最大播放信息{"MainGameUI_Ctrl":3,"GameLvUI_Ctrl":3}
```





## EventMgr.ts 事件管理器



主要实现了各个界面进行通讯时解耦的作用



### 绑定监听



```ts
    //EventMgr.Instance.add_event_listenner(事件名, this, 要绑定的回调函数);

	/**
     * 添加一个事件的监听
     * @param event_name    事件名
     * @param caller        订阅对象 this 
     * @param func          回调函数
     */
    public add_event_listenner(event_name: string, caller: any, func: Function) {
        if (!!!this.events_map[event_name]) {
            this.events_map[event_name] = [];
        }

        let event_queue = this.events_map[event_name];
        event_queue.push({
            caller: caller,
            func: func
        });
    }
```



### 移除监听

```ts
    //EventMgr.Instance.remove_event_listenner(事件名, this, 要绑定的回调函数);
	/**
     * 移除一个事件的监听
     * @param event_name    事件名
     * @param caller        订阅对象 this 
     * @param func          回调函数
     */
    public remove_event_listenner(event_name: string, caller, func: Function) {
        if (!!!this.events_map[event_name]) {
            return;
        }

        let event_queue = this.events_map[event_name];
        for (let i = 0; i < event_queue.length; i++) {
            let obj = event_queue[i];
            if (obj.caller == caller && obj.func == func) {
                event_queue.splice(i, 1);
                break;
            }
        }

        if (event_queue.length <= 0) {
            this.events_map[event_name] = null;
        }
    }
```



### 发送事件

```ts
    // EventMgr.Instance.dispatch_event(事件名, 传参);
	/**
     * 发送事件
     * @param event_name    事件名
     * @param udata         传输的数据对象
     */
    public dispatch_event(event_name: string, udata: any) {

        if (!this.events_map[event_name]) {
            return;
        }

        let event_queue = this.events_map[event_name];
        for (let i = 0; i < event_queue.length; i++) {
            /**
             * 
             obj = {
                caller: caller,
                func: func
            }
             */
            let obj = event_queue[i];
            obj.func.call(obj.caller, event_name, udata);
        }
    }
```



### 异步发送事件

```ts
    // EventMgr.Instance.dispatch_async_event(事件名, 传参);
	/**
     * 发送异步执行事件
     * @param event_name    事件名
     * @param udata         传输的数据对象
     */
    public dispatch_async_event(event_name: string, udata: any) {
        if (!this.events_map[event_name]) {
            return;
        }

        let event_queue = this.events_map[event_name];

        for (let i = 0; i < event_queue.length; i++) {
            let obj = event_queue[i];
            // 使用 Promise 让回调异步执行
            Promise.resolve().then(() => {
                obj.func.call(obj.caller, event_name, udata);
            });
        }
    }
```













































# 添加新埋点记录





![image-20260122071308585](./img/image-20260122071308585.png)





```ts
    /** 游戏包名 */
    public static packageName = "funscape.wordcross.wordsgame";
    /** 渠道名 */
    public static channel_name:string = "Googleplay";
```



```ts

    //#region 新的埋点需求，另一个服务器

    /** 国家ID映射 */
    private static _cityStrToId: string[] = ["", "MY", "TH", "KH", "MM", "CN", "VN", "ID", "SG", "BN", "AUS", "LA", "PH", "BGD", "KR", "NZ", "HK", "US", "UK", "FR", "BR", "IT", "CA", "DE", "AU", "ZA", "MX", "RU", "AR", "JP", "PL", "TW", "NL", "ES", "IN", "AT", "RO", "UY", "PA", "GR", "PE", "CO", "CL", "UA", "SE", "APR", "TR", "CS", "BE", "KSV", "PT", "PTR", "AFR", "BG"];
    public static getCityId(cityName: string) {
        let cityId: number = GameRunModel._cityStrToId.indexOf(cityName);
        if (cityId == -1) {
            return 0;
        }
        return cityId;
    }

    public static sendAdvInfo() {
        let userInfo = UserInfo_Mgr.Instance._userInfo;
        let sendData = {
            "packageName": GameInfoMgr.packageName,
            "userId": userInfo.uniqueId,
            "logTime": new Date().getTime(),// 日志记录时间
            "createTime": "", // 用户注册时间 服务器
            "platform": GameInfoMgr.channel_name, // 渠道
            "country": 3, // 国家(地区) 服务器
            "advType": 3, // 广告类型 激励(1)，插屏(2)，原生(3)，banner广告(4)，开屏广告(5)
            "advEntrance": 2, // 广告入口(入口1，2，3...)
            "positiveAdsType": 2, // 激励入口类型，1为常在悬浮入口，2为功能型入口，3为双倍奖励入口，4为累计广告入口
            "payPriceCount": 2, // 付费总金额 服务器
            "advGroup": 1, // 广告-分组1,分组2...
            "isNew": true, // 是否为新增
            "advProfit": 0.12, // 广告收入
            "ecpm": 3.2,// ecpm值
            "advActive": 1// 广告行为advActive为 1表示覆盖，2表示触达，3表示点击，4表示播放，5表示播放完成，6表示奖励
        }
    }

    //#endregion


```





# END
