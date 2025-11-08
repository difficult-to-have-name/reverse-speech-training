
// 词库数据 - 根据不同难度设置不同长度
/*
const wordBanks = {
    number: {
        1: ["123", "456", "789", "101", "202", "303", "404", "505", "606", "707", "808", "909", "112", "131", "141", "151", "161", "171", "181", "194", "212", "223", "232", "242", "252", "262", "272", "282", "292", "313", "323", "334", "343", "353", "363", "373", "383", "393", "414", "424", "434", "445", "454", "464", "474", "484", "494", "515", "525", "535", "545", "556", "565", "575", "585", "595", "616", "626", "636", "646", "656", "667", "676", "686", "696", "717", "727", "737", "747", "757", "767", "778", "787", "797", "818", "828", "838", "848", "858", "868", "878", "889", "898", "919", "929", "939", "949", "959", "969", "979", "989", "991"], // 长度3
        2: ["1234", "5678", "9012", "3456", "7890", "1357", "2468", "9135", "8246", "7359", "1470", "2581", "3692", "4703", "5814", "6925", "1023", "4567", "8901", "2345", "6789", "1243", "5687", "9021", "3465", "7809", "1367", "2478", "9145", "8256", "7369", "1480", "2591", "3702", "4813", "5924", "6035", "1032", "4576", "8910", "2354", "6798", "1253", "5697", "9031", "3475", "7819", "1376", "2489", "9154", "8265", "7389", "1490", "2601", "3712", "4823", "5934", "6045", "1042", "4586", "8920", "2364", "6809", "1263", "5708", "9041", "3485", "7829", "1386", "2490", "9165", "8276", "7390", "1501", "2612", "3723", "4834", "5945", "6056", "1052", "4596", "8930", "2374", "6819", "1273", "5718", "9051", "3495", "7830", "1396", "2501", "9175", "8286", "7401", "1512", "2623", "3734", "4845", "5956", "6067", "1062", "4607", "8940", "2385", "6820"], // 长度4
        3: ["13579", "24680", "12468", "35791", "24579", "13680", "25791", "36802", "47913", "58024", "69135", "10246", "31578", "42689", "53790", "12579", "34680", "25791", "46802", "57913", "68024", "79135", "80246", "91357", "10468", "21579", "32680", "43791", "54802", "65913", "76024", "87135", "98246", "12357", "46890", "23579", "14680", "35791", "26803", "47912", "58023", "69134", "70245", "81356", "92467", "10357", "21468", "32579", "43680", "54791", "65802", "76913", "87024", "98135", "12368", "45790", "23479", "15680", "34591", "26703", "45812", "56923", "67034", "78145", "89256", "90367", "10257", "21368", "32479", "43580", "54691", "65702", "76813", "87924", "98035", "12479", "35680", "24591", "16702", "35814", "46925", "57036", "68147", "79258", "80369", "91470", "10368", "21479", "32580", "43691", "54702", "65813", "76924", "87035", "98146", "12379", "45680", "23591", "14702"], // 长度5
        4: ["123456", "789012", "345678", "901234", "567890", "135792", "468024", "124680", "357912", "246801", "579123", "369257", "147036", "258147", "470369", "581470", "692581", "102345", "678901", "234567", "890123", "345679", "123450", "789013", "234568", "890124", "345670", "123459", "789014", "234569", "890125", "345671", "123458", "789015", "234560", "890126", "345672", "123457", "789016", "234561", "890127", "345673", "123454", "789017", "234562", "890128", "345674", "123453", "789018", "234563", "890129", "345675", "123452", "789019", "234564", "890130", "345676", "123451", "789020", "234565", "890131", "345677", "123449", "789021", "234566", "890132", "345680", "123448", "789022", "234570", "890133", "345681", "123447", "789023", "234571", "890134", "345682", "123446", "789024", "234572", "890135", "345683", "123445", "789025", "234573", "890136", "345684", "123444", "789026", "234574", "890137", "345685", "123443", "789027", "234575", "890138", "345686", "123442", "789028", "234576", "890139", "345687", "123441"] // 长度6
    },
    letter: {
        1: ["XJK", "TRQ", "LNZ", "FDH", "VWY", "MKJ", "PQR", "BZN", "GHF", "CYV"], // 长度3
        2: ["XJKM", "TRQP", "LNZB", "FDHG", "VWYC", "MKJS", "PQRT", "BZNL", "GHDF", "CYWV"], // 长度4
        3: ["XJKMT", "TRQPS", "LNZBV", "FDHGW", "VWYCX", "MKJSR", "PQRTU", "BZNLO", "GHDFI", "CYWVA"], // 长度5
        4: ["XJKMTR", "TRQPSE", "LNZBVU", "FDHGWX", "VWYCXZ", "MKJSRQ", "PQRTUV", "BZNLOP", "GHDFIJ", "CYWVAB"] // 长度6
    },
    character: {
        1: ["蓝天", "白云", "青山", "绿水", "红花", "绿树", "青草", "碧草", "黄莺", "紫燕", "白杨", "垂柳", "青松", "翠竹", "红梅", "白莲", "黑土", "黄土", "白沙", "黑石", "明月", "繁星", "朝阳", "夕阳", "晨雾", "晚霞", "春风", "夏雨", "秋霜", "冬雪", "寒风", "暖风", "凉风", "热风", "细雨", "暴雨", "阵雨", "雷雨", "雪花", "冰雹", "高山", "低谷", "平原", "高原", "盆地", "丘陵", "江河", "湖泊", "海洋", "溪流", "池塘", "瀑布", "山泉", "森林", "草原", "沙漠", "戈壁", "岛屿", "半岛", "海峡", "海湾", "城市", "乡村", "小镇", "村庄", "街道", "胡同", "小巷", "大路", "小路", "公路", "铁路", "桥梁", "隧道", "房屋", "楼阁", "亭台", "轩榭", "门窗", "墙壁", "屋顶", "地板", "桌椅", "板凳", "沙发", "床铺", "衣柜", "书架", "书桌", "餐桌", "椅子", "凳子"], // 长度2
        2: ["计算机", "互联网",  "区块链", "元宇宙", "客户端", "服务器", "二维码", "大数据", "云计算", "物联网", "物联网", "区块链", "计算机", "互联网", "大数据", "朋友圈", "点赞党", "自拍杆", "种草机", "剁手党", "表情包", "潜规则", "高质量", "接地气", "正能量", "获得感", "安全感", "幸福感", "破天荒", "露马脚", "唱高调", "炒鱿鱼", "开夜车", "碰钉子", "挤牙膏", "吹牛皮", "纸老虎"], // 长度3
        3: ["智能手机", "人工智能", "量子力学", "基因编辑", "神经网络", "深度学习", "自动驾驶", "虚拟现实", "增强现实", "自动驾驶", "人脸识别", "语音助手", "数字经济", "共享经济", "知识付费", "消费升级", "产业升级", "风险投资", "宏观经济", "市场经济", "社交媒体", "网红经济", "粉丝文化", "国潮崛起", "文化自信", "精准扶贫", "乡村振兴", "小康社会", "生态文明", "垃圾分类", "公共安全", "素质教育", "终身学习", "心理健康", "多元文化", "身份认同", "社会焦虑", "财富自由"], // 长度4
        4: ["可持续发展", "高质量发展", "新型城镇化", "可再生能源", "生物多样性", "国内大循环", "工业互联网", "大数据分析", "云计算平台", "物联网应用", "区块链技术", "创造性转化", "创新性发展", "防患于未然", "无风不起浪", "功到自然成", "瑞雪兆丰年", "水火不相容", "八九不离十", "无巧不成书", "快刀斩乱麻", "习惯成自然", "一物降一物"] // 长度5
    }
};
*/

let timeIsUp = false; // 添加时间到标志

let wordBanks; // 改为变量声明
// 在初始化部分添加数据加载逻辑
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('./data/wordbanks.json');
        if (!response.ok) throw new Error('网络响应不正常');
        wordBanks = await response.json();

        // 初始化剩余组件
        document.querySelector('.difficulty-btn[data-level="1"]').classList.add('active');
        initAudio();
        updateSelectionDisplay();
    } catch (error) {
        console.error('加载词库失败:', error);
        alert('无法加载词库数据，请检查data/wordbanks.json文件');
    }
});


// 难度等级对应的等待时间k（秒）
const difficultyTimes = {
    1: 2, // 1级难度：显示1秒，等待2秒
    2: 3, // 2级难度：显示1秒，等待3秒
    3: 4, // 3级难度：显示1秒，等待4秒
    4: 4  // 4级难度：显示1秒，等待5秒
};

let currentDifficulty = 1;
let currentWordIndex = 0;
let currentTypeIndex = 0;
let totalTimerInterval;
let totalTimeLeft = 60;
let audioContext = null;
let totalTimeLeft_xianshi;

// 内容类型循环顺序：3次数字 → 2次字母 → 1次汉字
const typeSequence = [
    'number', 'number', 'number', // 3次数字
    'letter', 'letter',           // 2次字母
    'character',                  // 1次汉字
    'mixer'
];
const typeNames = {
    'number': '数字',
    'letter': '字母',
    'character': '汉字',
    'mixer': '混合'
};

// 初始化音频上下文
function initAudio() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        return true;
    } catch (e) {
        console.error('无法初始化音频上下文:', e);
        return false;
    }
}

// 生成提示音
function playBeep(frequency = 440, duration = 200, volume = 0.5) {
    if (!audioContext || !document.getElementById('beepEnabled').checked) return;

    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(volume * document.getElementById('volume').value, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration / 1000);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration / 1000);

        return true;
    } catch (e) {
        console.error('播放提示音失败:', e);
        return false;
    }
}

// 更新当前选择显示
function updateSelectionDisplay() {
    const selectionElement = document.getElementById('currentSelection');
    const startButton = document.getElementById('startBtn');

    if (currentDifficulty) {
        const wordLength = currentDifficulty + 2; // 等级1:3, 等级2:4, 等级3:5, 等级4:6
        selectionElement.textContent = `已选择: 等级 ${currentDifficulty}`;
        startButton.disabled = false;
    } else {
        selectionElement.textContent = '请先选择难度等级';
        startButton.disabled = true;
    }
}

// 为所有难度按钮添加点击事件监听器
document.querySelectorAll('.difficulty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.difficulty-btn').forEach(b => {
            b.classList.remove('active');
        });
        btn.classList.add('active');
        currentDifficulty = parseInt(btn.dataset.level);
        updateSelectionDisplay();
    });
});

// 开始训练
document.getElementById('startBtn').addEventListener('click', startTraining);

function startTraining() {
    if (!currentDifficulty) {
        alert('请先选择难度等级');
        return;
    }

    timeIsUp = false; // 重置时间到标志

    // 隐藏界面元素
    document.getElementById('startBtn').classList.add('hidden');
    document.querySelector('.difficulty-selection').classList.add('hidden');
    document.querySelector('.selection-title').classList.add('hidden');
    document.querySelector('.description').classList.add('hidden');
    document.getElementById('currentSelection').classList.add('hidden');
    document.getElementById('displayArea').classList.remove('hidden');

    const wordDisplay = document.getElementById('wordDisplay');

    // 准备阶段提示
    wordDisplay.textContent = "准备";
    playBeep(262, 500);  // 播放C4音调
    document.getElementById('totalTimer').classList.remove('hidden');

    setTimeout(() => {
        wordDisplay.textContent = "开始";
        playBeep(330, 300);  // 播放E4音调

        setTimeout(() => {
            // 初始化训练状态
            currentWordIndex = 0;
            currentTypeIndex = 0;
            totalTimeLeft = 60;
            document.getElementById('totalTimer').textContent = `${totalTimeLeft}秒`;

            // 开始总计时器
            totalTimerInterval = setInterval(() => {
                totalTimeLeft--;
                totalTimeLeft_xianshi = totalTimeLeft;
                if (totalTimeLeft <= 0) totalTimeLeft_xianshi = 0;
                document.getElementById('totalTimer').textContent = `${totalTimeLeft_xianshi}秒`;
                //if (totalTimeLeft <= 0) endTraining();
                if (totalTimeLeft <= 0) {
                    timeIsUp = true; // 仅标记时间到，不立即结束
                }
            }, 1000);

            showNextWord();
        }, 1000); // "开始"显示1秒后开始训练
    }, 1000); // "准备"显示1秒后显示"开始"
}

function getRandomWord(type) {
    const words = wordBanks[type][currentDifficulty];
    const randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
}

function showNextWord() {
    if (timeIsUp) { // 检查时间是否已到
        endTraining();
        return;
    }

    if (totalTimeLeft <= 0) return;

    const currentType = typeSequence[currentTypeIndex];
    const word = getRandomWord(currentType);
    const wordDisplay = document.getElementById('wordDisplay');

    // 清空并创建字符容器
    wordDisplay.classList.remove('correct');
    wordDisplay.innerHTML = Array.from(word).map(() =>
        `<div class="char-container">
                    <span class="char-placeholder"></span>
                </div>`
    ).join('');

    const charElements = wordDisplay.querySelectorAll('.char-placeholder');
    let currentCharIndex = 0;

    const displayCharacters = () => {
        if (currentCharIndex < word.length) {
            // 显示当前字符
            charElements[currentCharIndex].textContent = word[currentCharIndex];
            charElements[currentCharIndex].classList.add('active');

            setTimeout(() => {
                charElements[currentCharIndex].classList.remove('active');
                currentCharIndex++;
                setTimeout(displayCharacters, 50);
            }, 300);
        } else {
            // 显示完整答案
            setTimeout(() => {
                wordDisplay.innerHTML = `答案：${word.split('').reverse().join('')}`;
                wordDisplay.classList.add('correct');
                playBeep(494, 200);

                setTimeout(() => {
                    currentTypeIndex = (currentTypeIndex + 1) % typeSequence.length;
                    showNextWord();
                }, 1000);
            }, difficultyTimes[currentDifficulty] * 1000);
        }
    };

    displayCharacters();
    playBeep(330, 100);
}

function endTraining() {
    clearInterval(totalTimerInterval);

    const wordDisplay = document.getElementById('wordDisplay');
    wordDisplay.textContent = "训练完成！";
    wordDisplay.classList.add('correct');
    // document.getElementById('currentType').classList.add('hidden');

    // 播放完成提示音
    playBeep(523, 200);
    setTimeout(() => playBeep(659, 200), 200);
    setTimeout(() => playBeep(784, 400), 400);

    setTimeout(() => {
        document.getElementById('startBtn').classList.remove('hidden');
        document.querySelector('.difficulty-selection').classList.remove('hidden');
        document.querySelector('.selection-title').classList.remove('hidden');
        document.querySelector('.description').classList.remove('hidden');
        document.getElementById('currentSelection').classList.remove('hidden');
        document.getElementById('displayArea').classList.add('hidden');
        document.getElementById('totalTimer').classList.add('hidden');
    }, 3000);
}

// 初始化
document.querySelector('.difficulty-btn[data-level="1"]').classList.add('active');
initAudio(); // 初始化音频
updateSelectionDisplay();

// 添加用户交互后初始化音频（确保音频上下文正常工作）
document.addEventListener('click', function initOnClick() {
    if (!audioContext) {
        initAudio();
    }
    document.removeEventListener('click', initOnClick);
});