/**
 * Hello World Pro - 核心邏輯
 */

// 1. 多語系資料庫 (i18n Data)
const i18n = {
    'zh-TW': { greeting: "你好，世界", sub: "願你有個美好的一天" },
    'en': { greeting: "Hello World", sub: "Have a wonderful day" },
    'jp': { greeting: "こんにちは、世界", sub: "素敵な一日を" },
    'fr': { greeting: "Bonjour le monde", sub: "Passez une bonne journée" },
    'es': { greeting: "Hola Mundo", sub: "Que tengas un buen día" }
};

// 2. 打字機特效類別 (Typewriter Class)
class Typewriter {
    constructor(element, speed = 100) {
        this.element = element;
        this.speed = speed;
        this.timer = null;
    }

    type(text) {
        // 清除舊的動畫
        if (this.timer) clearInterval(this.timer);
        
        this.element.innerHTML = ''; // 清空內容
        let i = 0;
        
        // 建立游標元素
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        cursor.innerHTML = '&nbsp;';
        this.element.appendChild(cursor);

        // 開始打字邏輯
        this.timer = setInterval(() => {
            if (i < text.length) {
                // 在游標前插入文字
                cursor.before(text.charAt(i));
                i++;
            } else {
                clearInterval(this.timer);
            }
        }, this.speed);
    }
}

// 3. 應用程式控制器
document.addEventListener('DOMContentLoaded', () => {
    // DOM 元素選取
    const langSelect = document.getElementById('lang-select');
    const greetingEl = document.getElementById('greeting-text');
    const subTextEl = document.getElementById('sub-text');
    const clockEl = document.getElementById('clock');

    // 初始化打字機
    const writer = new Typewriter(greetingEl, 100);

    // 更新畫面內容函式
    function updateContent(langCode) {
        const data = i18n[langCode];
        
        // 執行打字特效
        writer.type(data.greeting);
        
        // 副標題淡入效果
        subTextEl.style.opacity = 0;
        subTextEl.textContent = data.sub;
        setTimeout(() => {
            subTextEl.style.transition = 'opacity 1s ease';
            subTextEl.style.opacity = 1;
        }, 500);
    }

    // 時鐘功能
    function startClock() {
        const updateTime = () => {
            const now = new Date();
            clockEl.textContent = now.toLocaleTimeString();
        };
        updateTime();
        setInterval(updateTime, 1000);
    }

    // 事件監聽
    langSelect.addEventListener('change', (e) => {
        updateContent(e.target.value);
    });

    // 初始啟動
    startClock();
    updateContent('zh-TW'); // 預設中文
});