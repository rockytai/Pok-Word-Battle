
import { World, Word } from './types';

export const AVATARS = [
  "pikachu", 
  "charmander", 
  "squirtle", 
  "bulbasaur", 
  "eevee",
  "jigglypuff", 
  "meowth",
  "psyduck", 
  "snorlax", 
  "gengar",
  "mewtwo", 
  "lucario", 
  "greninja",
  "charizard",
  "magikarp",
  "dragonite",
  "gyarados",
  "lapras",
  "arcanine",
  "lugia",
  "rayquaza",
  "pokeball"
];

export const TOTAL_LEVELS = 50;

export const WORLDS: World[] = [
  { 
    id: 1, 
    name: "Pallet Town", 
    enemy: "Wild Rattata", 
    hp: 40, 
    img: "rattata", 
    theme: "bg-green-600", 
    bgPattern: "bg-green-500", 
    desc: "Your journey begins!",
    textColor: "text-green-100"
  },
  { 
    id: 2, 
    name: "Viridian Forest", 
    enemy: "Bug Catcher", 
    hp: 80, 
    img: "caterpie", 
    theme: "bg-emerald-800", 
    bgPattern: "bg-emerald-700", 
    desc: "Watch out for bugs!",
    textColor: "text-emerald-100"
  },
  { 
    id: 3, 
    name: "Pewter City", 
    enemy: "Brock", 
    hp: 120, 
    img: "onix", 
    theme: "bg-stone-600", 
    bgPattern: "bg-stone-500", 
    desc: "Rock solid defense.",
    textColor: "text-stone-100"
  },
  { 
    id: 4, 
    name: "Cerulean Gym", 
    enemy: "Misty", 
    hp: 160, 
    img: "starmie", 
    theme: "bg-blue-600", 
    bgPattern: "bg-blue-500", 
    desc: "Deep water challenges.",
    textColor: "text-blue-100"
  },
  { 
    id: 5, 
    name: "Pokémon League", 
    enemy: "Giovanni", 
    hp: 200, 
    img: "giovanni", 
    theme: "bg-purple-900", 
    bgPattern: "bg-purple-800", 
    desc: "The final battle.",
    textColor: "text-purple-100"
  }
];

// Basic Chinese mapping for common English words to create the "Meaning"
const DICTIONARY: Record<string, string> = {
    "the": "这个/那个", "be": "是/存在", "to": "去/向", "of": "的", "and": "和", "a": "一个", "in": "在...里面", "that": "那个", "have": "有", "I": "我",
    "it": "它", "for": "为了", "not": "不", "on": "在...上面", "with": "和...一起", "he": "他", "as": "作为/像", "you": "你", "do": "做", "at": "在",
    "this": "这个", "but": "但是", "his": "他的", "by": "被/由", "from": "来自", "they": "他们", "we": "我们", "say": "说", "her": "她的", "she": "她",
    "or": "或者", "an": "一个", "will": "将", "my": "我的", "one": "一", "all": "全部", "would": "将要", "there": "那里", "their": "他们的", "what": "什么",
    "so": "所以", "up": "上", "out": "出去", "if": "如果", "about": "关于", "who": "谁", "get": "得到", "which": "哪一个", "go": "去", "me": "我",
    "when": "什么时候", "make": "制作", "can": "可以", "like": "喜欢/像", "time": "时间", "no": "不/没有", "just": "只是", "him": "他", "know": "知道", "take": "拿",
    "people": "人", "into": "进入", "year": "年", "your": "你的", "good": "好", "some": "一些", "could": "可以", "them": "他们", "see": "看", "other": "其他",
    "than": "比", "then": "然后", "now": "现在", "look": "看", "only": "只有", "come": "来", "its": "它的", "over": "结束/在上面", "think": "想", "also": "也",
    "back": "后面/回来", "after": "之后", "use": "使用", "two": "二", "how": "怎样", "our": "我们的", "work": "工作", "first": "第一", "well": "好", "way": "路/方法",
    "even": "甚至", "new": "新", "want": "想要", "because": "因为", "any": "任何", "these": "这些", "give": "给", "day": "天", "most": "大多数", "us": "我们",
    "is": "是", "are": "是", "was": "是(过去式)", "were": "是(过去式)", "very": "非常", "find": "找到", "tell": "告诉", "ask": "问", "feel": "感觉", "try": "尝试",
    "leave": "离开", "call": "打电话/叫", "great": "很棒", "same": "相同", "help": "帮忙", "talk": "说话", "turn": "转/轮流", "start": "开始", "show": "展示", "play": "玩",
    "run": "跑", "move": "移动", "live": "居住/生活", "believe": "相信", "bring": "带来", "happen": "发生", "write": "写", "sit": "坐", "stand": "站", "hear": "听见",
    "read": "读", "learn": "学习", "keep": "保持", "let": "让", "begin": "开始", "seem": "似乎", "open": "开", "close": "关", "next": "下一个", "high": "高",
    "small": "小", "big": "大", "old": "老/旧", "young": "年轻", "early": "早", "late": "迟", "long": "长", "short": "短", "right": "右/对", "left": "左",
    "happy": "快乐", "sad": "伤心", "friend": "朋友", "family": "家庭", "school": "学校", "teacher": "老师", "student": "学生", "child": "孩子", "children": "孩子们", "home": "家",
    "house": "房子", "room": "房间", "door": "门", "water": "水", "food": "食物", "eat": "吃", "drink": "喝", "sleep": "睡", "wake": "醒", "walk": "走",
    "jump": "跳", "laugh": "大笑", "cry": "哭", "smile": "微笑", "love": "爱", "need": "需要", "buy": "买", "pay": "付钱", "clean": "干净", "dirty": "脏",
    "hot": "热", "cold": "冷", "fast": "快", "slow": "慢", "easy": "容易", "hard": "难/硬", "fun": "有趣", "game": "游戏", "toy": "玩具", "book": "书",
    "pen": "笔", "bag": "包", "desk": "书桌", "chair": "椅子", "class": "班级", "lesson": "课程", "test": "考试", "morning": "早上", "afternoon": "下午", "night": "晚上",
    "today": "今天", "tomorrow": "明天", "yesterday": "昨天", "week": "周", "month": "月", "sun": "太阳", "moon": "月亮", "rain": "雨", "wind": "风", "sky": "天空",
    "tree": "树", "flower": "花", "animal": "动物", "dog": "狗", "cat": "猫", "bird": "鸟", "fish": "鱼", "farm": "农场", "zoo": "动物园", "park": "公园",
    "road": "路", "car": "车", "bus": "巴士", "bike": "自行车", "train": "火车", "stop": "停", "finish": "完成", "win": "赢", "lose": "输", "share": "分享",
    "wait": "等", "ready": "准备好", "busy": "忙", "tired": "累", "hungry": "饿", "full": "饱/满", "sick": "生病", "better": "更好", "best": "最好", "worse": "更差",
    "worst": "最差", "answer": "答案", "question": "问题", "idea": "主意", "story": "故事", "picture": "图片", "color": "颜色", "red": "红", "blue": "蓝", "green": "绿",
    "yellow": "黄", "black": "黑", "white": "白", "number": "数字", "many": "很多", "much": "很多", "more": "更多", "less": "更少", "enough": "足够", "again": "再一次",
    "always": "总是", "never": "从不", "sometimes": "有时", "often": "经常", "together": "一起", "alone": "独自", "different": "不同", "important": "重要", "sure": "确定", "maybe": "也许",
    "really": "真的", "please": "请", "thank": "谢谢", "sorry": "对不起", "hello": "你好", "goodbye": "再见", "yes": "是", "okay": "好的", "listen": "听", "watch": "看/手表",
    "follow": "跟随", "remember": "记得", "forget": "忘记", "hope": "希望", "thing": "东西", "world": "世界", "life": "生活/生命", "hand": "手", "eye": "眼睛", "head": "头",
    "face": "脸", "body": "身体", "foot": "脚", "leg": "腿", "arm": "手臂", "hair": "头发", "name": "名字", "sound": "声音", "light": "光/轻", "dark": "暗",
    "fire": "火", "air": "空气", "earth": "地球/土", "sea": "海", "river": "河", "mountain": "山", "beach": "海滩", "forest": "森林", "island": "岛", "city": "城市",
    "town": "城镇", "village": "村庄", "country": "国家/乡村", "shop": "商店", "store": "店铺", "market": "市场", "money": "钱", "price": "价格", "cheap": "便宜", "expensive": "贵",
    "job": "工作", "free": "免费/自由", "build": "建造", "break": "打破", "fix": "修理", "carry": "搬运", "hold": "握住", "push": "推", "pull": "拉", "cut": "切",
    "drop": "掉落", "throw": "丢", "catch": "接住", "climb": "爬", "fall": "跌倒", "swim": "游泳", "fly": "飞", "drive": "驾驶", "ride": "骑", "travel": "旅行",
    "visit": "参观", "stay": "停留", "arrive": "到达", "lead": "带领", "choose": "选择", "decide": "决定", "change": "改变", "grow": "成长", "plant": "植物/种植", "cook": "煮",
    "wash": "洗", "dry": "干", "wear": "穿", "take off": "脱下", "put on": "穿上", "bring back": "带回来", "end": "结束", "score": "分数", "team": "队伍", "match": "比赛",
    "rule": "规则", "hurry": "快点", "careful": "小心", "safe": "安全", "danger": "危险", "problem": "问题", "mistake": "错误", "practice": "练习", "improve": "进步", "street": "街道",
    "bridge": "桥", "building": "建筑物", "floor": "地板/楼层", "wall": "墙", "window": "窗", "kitchen": "厨房", "bathroom": "浴室", "bedroom": "卧室", "garden": "花园", "yard": "院子",
    "box": "盒子", "bottle": "瓶子", "cup": "杯子", "plate": "盘子", "spoon": "汤匙", "fork": "叉", "knife": "刀", "meal": "餐", "breakfast": "早餐", "lunch": "午餐",
    "dinner": "晚餐", "snack": "零食", "sugar": "糖", "salt": "盐", "rice": "饭", "bread": "面包", "milk": "牛奶", "juice": "果汁", "fruit": "水果", "apple": "苹果",
    "banana": "香蕉", "orange": "橙", "egg": "鸡蛋", "meat": "肉", "chicken": "鸡", "soup": "汤", "cake": "蛋糕", "candy": "糖果", "ice": "冰",
    "ice cream": "冰淇淋", "sweet": "甜", "fresh": "新鲜", "empty": "空", "heavy": "重", "strong": "强壮", "weak": "弱", "loud": "大声", "quiet": "安静", "clear": "清楚",
    "famous": "著名", "special": "特别", "normal": "普通", "simple": "简单", "difficult": "困难", "correct": "正确", "wrong": "错误", "true": "真", "false": "假", "kind": "善良",
    "polite": "有礼貌", "rude": "粗鲁", "brave": "勇敢", "afraid": "害怕", "angry": "生气", "excited": "兴奋", "bored": "无聊", "surprised": "惊讶", "worried": "担心", "hurt": "受伤",
    "health": "健康", "teach": "教", "study": "学习", "understand": "明白", "explain": "解释", "plan": "计划"
};

const rawWordList = [
"the", "be", "to", "of", "and", "a", "in", "that", "have", "I", 
"it", "for", "not", "on", "with", "he", "as", "you", "do", "at", 
"this", "but", "his", "by", "from", "they", "we", "say", "her", "she", 
"or", "an", "will", "my", "one", "all", "would", "there", "their", "is", 
"are", "was", "were", "can", "up", "out", "if", "about", "who", "get", 
"which", "go", "me", "when", "make", "like", "time", "no", "just", "him", 
"know", "take", "people", "into", "year", "your", "good", "some", "could", "them", 
"see", "other", "than", "then", "now", "look", "only", "come", "its", "over", 
"think", "also", "back", "after", "use", "two", "how", "our", "work", "first", 
"well", "way", "even", "new", "want", "because", "any", "these", "give", "day", 
"most", "us", "very", "find", "tell", "ask", "feel", "try", "leave", "call", 
"great", "same", "help", "talk", "turn", "start", "show", "play", "run", "move", 
"live", "believe", "bring", "happen", "write", "sit", "stand", "hear", "read", "learn", 
"keep", "let", "begin", "seem", "open", "close", "next", "high", "small", "big", 
"old", "young", "early", "late", "long", "short", "right", "left", "happy", "sad", 
"friend", "family", "school", "teacher", "student", "child", "children", "home", "house", "room", 
"door", "water", "food", "eat", "drink", "sleep", "wake", "walk", "jump", "sit", 
"stand", "laugh", "cry", "smile", "love", "like", "want", "need", "buy", "pay", 
"make", "clean", "dirty", "hot", "cold", "fast", "slow", "easy", "hard", "fun", 
"game", "toy", "book", "pen", "bag", "desk", "chair", "class", "lesson", "test", 
"morning", "afternoon", "night", "today", "tomorrow", "yesterday", "week", "month", "year", "sun", 
"moon", "rain", "wind", "sky", "tree", "flower", "animal", "dog", "cat", "bird", 
"fish", "farm", "zoo", "park", "road", "car", "bus", "bike", "train", "stop", 
"start", "finish", "win", "lose", "try", "help", "give", "take", "share", "wait", 
"ready", "busy", "tired", "hungry", "full", "sick", "better", "best", "worse", "worst", 
"answer", "question", "idea", "story", "picture", "color", "red", "blue", "green", "yellow", 
"black", "white", "number", "many", "much", "more", "less", "enough", "again", "always", 
"never", "sometimes", "often", "early", "late", "together", "alone", "different", "same", "important", 
"sure", "maybe", "really", "please", "thank", "sorry", "hello", "goodbye", "yes", "no", 
"okay", "stop", "wait", "listen", "watch", "follow", "remember", "forget", "hope", "smile", 
"place", "thing", "world", "life", "hand", "eye", "head", "face", "body", "foot", 
"leg", "arm", "hair", "name", "sound", "light", "dark", "fire", "air", "earth", 
"sea", "river", "mountain", "beach", "forest", "island", "city", "town", "village", "country", 
"shop", "store", "market", "money", "price", "cheap", "expensive", "job", "work", "busy", 
"free", "open", "close", "build", "break", "fix", "carry", "hold", "push", "pull", 
"cut", "drop", "throw", "catch", "climb", "fall", "swim", "fly", "drive", "ride", 
"travel", "visit", "stay", "arrive", "leave", "follow", "lead", "choose", "decide", "change", 
"grow", "plant", "farm", "cook", "wash", "dry", "wear", "take off", "put on", "bring back", 
"start", "end", "finish", "win", "lose", "score", "team", "match", "rule", "turn", 
"wait", "hurry", "careful", "safe", "danger", "problem", "answer", "mistake", "practice", "improve", 
"street", "bridge", "building", "floor", "wall", "window", "kitchen", "bathroom", "bedroom", "garden", 
"yard", "box", "bottle", "cup", "plate", "spoon", "fork", "knife", "food", "meal", 
"breakfast", "lunch", "dinner", "snack", "sugar", "salt", "rice", "bread", "milk", "juice", 
"fruit", "apple", "banana", "orange", "egg", "meat", "fish", "chicken", "soup", "cake", 
"candy", "ice", "ice cream", "sweet", "fresh", "dirty", "clean", "empty", "full", "heavy", 
"light", "strong", "weak", "loud", "quiet", "clear", "busy", "ready", "early", "late", 
"famous", "special", "normal", "simple", "difficult", "correct", "wrong", "true", "false", "kind", 
"polite", "rude", "brave", "afraid", "angry", "excited", "bored", "surprised", "worried", "tired", 
"hurt", "safe", "danger", "health", "sick", "better", "best", "worse", "worst", "learn", 
"teach", "study", "practice", "remember", "forget", "understand", "explain", "answer", "decide", "plan"
];

const generateWordList = (): Word[] => {
    const list: Word[] = [];
    rawWordList.forEach((word, index) => {
        const level = Math.floor(index / 10) + 1;
        list.push({
            id: index + 1,
            word,
            meaning: DICTIONARY[word] || word.toUpperCase(), // Fallback to uppercase English if no translation
            level
        });
    });
    return list;
};

export const FULL_WORD_LIST = generateWordList();

export const getWordsForLevel = (level: number) => FULL_WORD_LIST.filter(w => w.level === level);

export const getRandomWords = (count: number, rangeStart = 1, rangeEnd = 50) => {
    const pool = FULL_WORD_LIST.filter(w => w.level >= rangeStart && w.level <= rangeEnd);
    return pool.sort(() => 0.5 - Math.random()).slice(0, count);
};

export const generateOptions = (targetWord: Word) => {
    const otherWords = FULL_WORD_LIST.filter(w => w.id !== targetWord.id);
    const distractors = otherWords.sort(() => 0.5 - Math.random()).slice(0, 3);
    return [...distractors, targetWord].sort(() => 0.5 - Math.random());
};
