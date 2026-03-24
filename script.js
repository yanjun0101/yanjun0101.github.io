/**
 * 占卜結果資料庫
 * 集中管理所有的運勢結果，方便日後修改
 */
const fortunesData = [
    {
        name: "大吉",
        desc: "如同初升的太陽，運勢銳不可擋！",
        work: "表現亮眼，有升遷加薪或獲取新合作的絕佳機會。",
        study: "思緒清晰，學習事半功倍，考試能順利過關。",
        love: "魅力四射，單身者可能遇見命中注定，有伴者感情升溫。",
        money: "財源廣進，投資大有斬獲，也許會有意外之財。",
        closing: "今天是你的絕對幸運日，大膽放手去做吧！"
    },
    {
        name: "中吉",
        desc: "運勢穩步爬升，漸入佳境的美好時刻。",
        work: "遇到困難會出現貴人相助，計畫能穩健推進。",
        study: "溫故知新，重新複習過往內容會有意想不到的啟發。",
        love: "適合安排約會，氣氛浪漫；單身者多出門走走機率高。",
        money: "穩定增長，適合進行長期且安穩的理財規劃。",
        closing: "踏實前進，美好的事物正在你的生活中發酵。"
    },
    {
        name: "小吉",
        desc: "微小的幸運此刻就藏在生活的細節中。",
        work: "無風無浪，是個適合整理過往成果、準備下個階段的好時機。",
        study: "進度雖然不快，但打下的基礎非常穩固。",
        love: "平淡就是真，享受與喜歡的人之間簡單的相處時光。",
        money: "小有偏財，買杯好喝的飲料或甜點犒賞一下自己吧。",
        closing: "別忽略了身邊微小卻確實的幸福喔！"
    },
    {
        name: "吉",
        desc: "平順祥和，充滿正能量與好運的一天。",
        work: "按部就班即可，手邊的任務都能夠順利完成。",
        study: "理解能力提升，遇到不懂的難題今天或許能迎刃而解。",
        love: "與伴侶充滿默契。單身者可多釋放友善訊號，自有斬獲。",
        money: "收支平衡，可能有朋友請客或是買到划算出清品的小實惠。",
        closing: "保持微笑，好運會像磁鐵一樣被你吸引過來！"
    },
    {
        name: "末吉",
        desc: "好事多磨，最後仍會迎來轉機。",
        work: "開頭可能會稍微遇到阻礙，但堅持溝通與修正就能解決。",
        study: "有不懂的地方要勇敢放下面子發問，會讓你茅塞頓開。",
        love: "如果有小誤會今天將有機會解開，感情反而更勝以往。",
        money: "晚一點再決定大筆的支出，或許會看到更棒的折扣。",
        closing: "再堅持一下下，最美的風景就在不遠的後頭等著你！"
    },
    {
        name: "平",
        desc: "寧靜致遠，沒有波瀾也是一種難得的幸福。",
        work: "以例行公事為主，今天不宜貿然推進沒有把握的新案子。",
        study: "需要給自己多一點耐心，別急於求成，慢慢來比較快。",
        love: "順其自然，不要給對方太大的壓力，給彼此一點空間。",
        money: "守住現有的財富即可，避免因為一時腦熱而衝動消費。",
        closing: "心平氣和，平靜與放鬆就是你今天最大的力量。"
    },
    {
        name: "凶",
        desc: "運勢稍遇亂流，請繫好安全帶準備應對。",
        work: "今天容易粗心犯錯，發送重要信件或訊息前請多檢查兩次。",
        study: "精神不濟效率低，建議轉換環境或是先稍微小憩一下。",
        love: "容易因為小事發生口角，請多深呼吸並體諒對方的心情。",
        money: "有破財風險，出門請看好錢包、鑰匙和手機。",
        closing: "深呼吸再吐氣，過了今天又是好漢一條，別太在意！"
    },
    {
        name: "大凶",
        desc: "烏雲密布，諸事需特別謹慎低調。",
        work: "小人環伺或容易背黑鍋，今天少說話多做事為最高指導原則。",
        study: "遇到大瓶頸，硬碰硬不如先放下書本去呼吸一下新鮮空氣。",
        love: "情緒容易失控，請冷靜處理，避免做出會後悔的毀滅性決定。",
        money: "投資風險極高，現金為王，不要隨便聽信別人的理財建議。",
        closing: "別怕！觸底之後就準備迎來大反彈啦，當作修練吧！"
    },
    {
        name: "貴人運",
        desc: "出門逢貴，左右逢源的奇妙幸運時刻。",
        work: "平常的豬隊友今天突然變神隊友，有大佬帶你飛。",
        study: "會遇到願意傾囊相授的好老師，或是有學霸分享筆記。",
        love: "朋友的聚會或介紹可能是脫單的關鍵，千萬別拒絕邀約。",
        money: "別人不經意的一句建議，可能會幫你省下/賺到一筆錢。",
        closing: "多多對身邊的人說「謝謝」，貴人會更加喜歡幫助你喔！"
    },
    {
        name: "桃花運",
        desc: "春風滿面，你走到哪裡都是全場注目的焦點。",
        work: "靠著良好的人際溝通，本來很困難的工作今天卻推展得神速。",
        study: "小組討論時你的意見大受歡迎，人氣與信心雙雙提升。",
        love: "這就是你的主場！粉紅泡泡滿天飛，請準備好接招！",
        money: "在外的交際應酬可能會有人大方請客，省下了一筆飯錢。",
        closing: "盡情散發你的自信吧，今天的世界將為你著迷！"
    }
];

// DOM 元素選取
const startScreen = document.getElementById('start-screen');
const resultScreen = document.getElementById('result-screen');
const fortuneCard = document.getElementById('fortune-card');

const drawBtn = document.getElementById('draw-btn');
const redrawBtn = document.getElementById('redraw-btn');

const fTitle = document.getElementById('fortune-title');
const fDesc = document.getElementById('fortune-desc');
const fWork = document.getElementById('fortune-work');
const fStudy = document.getElementById('fortune-study');
const fLove = document.getElementById('fortune-love');
const fMoney = document.getElementById('fortune-money');
const fClosing = document.getElementById('fortune-closing');

// 綁定「抽取運勢」按鈕事件
drawBtn.addEventListener('click', () => {
    // 1. 按鈕狀態改變，營造等待感
    const originalText = drawBtn.innerText;
    drawBtn.disabled = true;
    drawBtn.innerText = "🔮 宇宙連線中...";

    // 2. 隨機抽取結果
    setTimeout(() => {
        // 從資料庫隨機取得一筆運勢
        const randomIndex = Math.floor(Math.random() * fortunesData.length);
        const result = fortunesData[randomIndex];

        // 3. 填入內容
        fTitle.innerText = result.name;
        fDesc.innerText = result.desc;
        fWork.innerText = result.work;
        fStudy.innerText = result.study;
        fLove.innerText = result.love;
        fMoney.innerText = result.money;
        fClosing.innerText = result.closing;

        // 4. 切換畫面
        startScreen.classList.add('hidden');
        resultScreen.classList.remove('hidden');

        // 觸發卡片 CSS 動畫 (先移除再重新加入 class 來重置動畫)
        fortuneCard.classList.remove('fade-in');
        void fortuneCard.offsetWidth; // 強制瀏覽器重繪 (Reflow)
        fortuneCard.classList.add('fade-in');

        // 5. 恢復按鈕狀態，以便下次使用
        drawBtn.disabled = false;
        drawBtn.innerText = originalText;

    }, 1200); // 模擬占卜需要 1.2 秒的時間增加神祕感
});

// 綁定「再占卜一次」按鈕事件
redrawBtn.addEventListener('click', () => {
    // 直接隱藏結果，顯示首頁
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});
