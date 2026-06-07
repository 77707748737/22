// 游戏合集主控制器
class GameCollection {
    constructor() {
        this.currentGame = null
        this.games = {
            'memory-game': {
                title: '记忆配对',
                url: 'games/memory-game.html',
                icon: '🧠'
            },
            'reaction-game': {
                title: '反应速度',
                url: 'games/reaction-game.html',
                icon: '⚡'
            },
            'snake-game': {
                title: '贪吃蛇',
                url: 'games/snake-game.html',
                icon: '🐍'
            },
            '2048-game': {
                title: '2048',
                url: 'games/2048-game.html',
                icon: '🔢'
            }
        }
        
        this.init()
    }
    
    init() {
        // 绑定游戏项点击事件
        const gameItems = document.querySelectorAll('.game-item')
        gameItems.forEach(item => {
            item.addEventListener('click', () => {
                const gameId = item.dataset.game
                if (gameId && !item.classList.contains('coming-soon')) {
                    this.loadGame(gameId)
                    this.setActiveItem(item)
                }
            })
        })
        
        // 绑定返回按钮
        const backBtn = document.getElementById('back-btn')
        backBtn.addEventListener('click', () => {
            this.showWelcome()
        })
        
        // 默认显示欢迎页面
        this.showWelcome()
    }
    
    loadGame(gameId) {
        const game = this.games[gameId]
        if (!game) return
        
        this.currentGame = gameId
        
        // 更新标题
        const titleElement = document.getElementById('current-game-title')
        titleElement.textContent = game.title
        
        // 显示iframe，隐藏欢迎页面
        const welcomeScreen = document.getElementById('welcome-screen')
        const gameIframe = document.getElementById('game-iframe')
        
        welcomeScreen.style.display = 'none'
        gameIframe.style.display = 'block'
        
        // 加载游戏页面
        gameIframe.src = game.url
    }
    
    showWelcome() {
        this.currentGame = null
        
        // 更新标题
        const titleElement = document.getElementById('current-game-title')
        titleElement.textContent = '游戏合集'
        
        // 显示欢迎页面，隐藏iframe
        const welcomeScreen = document.getElementById('welcome-screen')
        const gameIframe = document.getElementById('game-iframe')
        
        welcomeScreen.style.display = 'flex'
        gameIframe.style.display = 'none'
        
        // 清空iframe
        gameIframe.src = ''
        
        // 移除所有active状态
        const gameItems = document.querySelectorAll('.game-item')
        gameItems.forEach(item => {
            item.classList.remove('active')
        })
    }
    
    setActiveItem(activeItem) {
        // 移除所有active状态
        const gameItems = document.querySelectorAll('.game-item')
        gameItems.forEach(item => {
            item.classList.remove('active')
        })
        
        // 设置当前项为active
        activeItem.classList.add('active')
    }
}

// 初始化游戏合集
const gameCollection = new GameCollection()