/* ============================================================
 * data.js — 静态数据（角色、类别、彩蛋）
 * 修改角色/彩蛋只需动这个文件
 * ============================================================ */

const CATS = {
  beats:    { name: '节拍 BEATS',    color: '#ff9d3a', icon: '🥁' },
  effects:  { name: '音效 EFFECTS',  color: '#9aa2b8', icon: '✨' },
  melodies: { name: '旋律 MELODIES', color: '#b46bff', icon: '🎵' },
  vocals:   { name: '人声 VOCALS',   color: '#4fd1ff', icon: '🎤' }
};

// kind 决定合成音色，freq 决定音高，steps 是 16 步循环里发声的位置
const ROLES = [
  // 节拍 Beats
  { id:'oren',    name:'Oren',    cn:'奥伦',      cat:'beats',    img:'01_Oren.gif',        kind:'kick',   steps:[0,4,8,12] },
  { id:'raddy',   name:'Raddy',   cn:'瑞迪',      cat:'beats',    img:'02_Raddy.gif',       kind:'snare',  steps:[4,12] },
  { id:'clukr',   name:'Clukr',   cn:'克拉克',    cat:'beats',    img:'03_Clukr.gif',       kind:'hat',    steps:[0,2,4,6,8,10,12,14] },
  { id:'funbot',  name:'Fun Bot', cn:'快乐机器人',cat:'beats',    img:'04_FunBot.gif',      kind:'kick',   steps:[0,3,6,8,11,14] },
  { id:'vineria', name:'Vineria', cn:'维内利娅',  cat:'beats',    img:'05_Vineria.gif',     kind:'shaker', steps:[2,6,10,14] },
  // 音效 Effects
  { id:'gray',    name:'Gray',    cn:'格雷',      cat:'effects',  img:'06_Gray.gif',        kind:'bass',   freq:110, steps:[0,3,6,8,11,14] },
  { id:'brud',    name:'brud',    cn:'布鲁德',    cat:'effects',  img:'07_Brud.gif',        kind:'boop',   freq:150, steps:[0,6,12] },
  { id:'garnold', name:'Garnold', cn:'格诺德',    cat:'effects',  img:'08_Garnold.gif',     kind:'metal',  steps:[0,8] },
  { id:'owakcx',  name:'OWAKCX',  cn:'奥瓦克斯',  cat:'effects',  img:'09_OWAKCX.gif',      kind:'noise',  steps:[2,5,10,13] },
  { id:'sky',     name:'Sky',     cn:'小天',      cat:'effects',  img:'10_Sky.gif',         kind:'bell',   freq:880, steps:[0,7,12] },
  // 旋律 Melodies
  { id:'sun',     name:'Mr. Sun', cn:'太阳先生',  cat:'melodies', img:'11_MrSun.gif',       kind:'tone',   freq:523, steps:[0,4,8,12] },
  { id:'durple',  name:'Durple',  cn:'德普勒',    cat:'melodies', img:'12_Durple.gif',      kind:'tone',   freq:392, steps:[2,6,10,14] },
  { id:'tree',    name:'Mr. Tree',cn:'树先生',    cat:'melodies', img:'13_MrTree.gif',      kind:'tone',   freq:262, steps:[0,8] },
  { id:'simon',   name:'Simon',   cn:'西蒙',      cat:'melodies', img:'14_Simon.gif',       kind:'tone',   freq:587, steps:[0,3,6,10,12] },
  { id:'tunner',  name:'Tunner',  cn:'特纳',      cat:'melodies', img:'15_Tunner.gif',      kind:'bell',   freq:659, steps:[0,6,12] },
  // 人声 Vocals
  { id:'computer',name:'Mr. Fun Computer', cn:'电脑先生', cat:'vocals', img:'16_MrFunComputer.gif', kind:'voice', freq:330, steps:[0,8] },
  { id:'wenda',   name:'Wenda',   cn:'温达',      cat:'vocals',   img:'17_Wenda.gif',       kind:'voice',  freq:494, steps:[0,4,8,12] },
  { id:'pinki',   name:'Pinki',   cn:'萍琪',      cat:'vocals',   img:'18_Pinki.gif',       kind:'voice',  freq:659, steps:[0,3,6,9,12] },
  { id:'jevin',   name:'Jevin',   cn:'杰文',      cat:'vocals',   img:'19_Jevin.gif',       kind:'voice',  freq:220, steps:[0,8] },
  { id:'black',   name:'Black',   cn:'布莱克',    cat:'vocals',   img:'20_Black.gif',       kind:'bass',   freq:82,  steps:[0,6,12] }
];

const roleById = id => ROLES.find(r => r.id === id);

/* ---------------- 彩蛋数据 ----------------
 * scenes: 每幕 {actors:[{id,cls,bubble}], text, bubbleOn, hearts, dur}
 * combo: 触发所需的角色 id 数组（全部在场才触发）
 */
const EGGS = [
  {
    id:'pw', title:'甜蜜动画', badge:'官方 CP · Pinki & Oren', badgeCls:'official', icon:'💗',
    combo:['pinki','oren'], comboTxt:'Pinki + Oren',
    scenes:[
      { actors:[{id:'pinki',cls:'bounce'},{id:'oren',cls:''}], text:'Pinki 蹦跳着凑到 Oren 身边…', dur:2400 },
      { actors:[{id:'pinki',cls:''},{id:'oren',cls:''}], text:'Oren 摘下一边耳机，递给了她', bubbleOn:1, bubble:'🎧 要听吗？', dur:2400 },
      { actors:[{id:'pinki',cls:'bounce'},{id:'oren',cls:'lean'}], text:'两人共享一副耳机，随节奏轻轻摇晃', hearts:true, dur:2600 },
      { actors:[{id:'pinki',cls:'bounce'},{id:'oren',cls:'shy'}], text:'Pinki 拉着 Oren 的手晃来晃去——Oren 面无表情，触角却在抖', dur:2800 },
      { actors:[{id:'pinki',cls:'bounce'},{id:'oren',cls:'hero'}], text:'结尾：Pinki 亲了下 Oren 的脸 ♥', hearts:true, dur:2600 }
    ]
  },
  {
    id:'gw', title:'微妙靠近', badge:'同人 CP · Gray & Wenda', badgeCls:'fanon', icon:'🖤',
    combo:['gray','wenda'], comboTxt:'Gray + Wenda',
    scenes:[
      { actors:[{id:'gray',cls:''},{id:'wenda',cls:''}], text:'两人各自演奏，谁也不看谁，气氛有点尴尬…', dur:2600 },
      { actors:[{id:'gray',cls:''},{id:'wenda',cls:'shy'}], text:'Wenda 悄悄往 Gray 那边挪了一点', bubbleOn:1, bubble:'……喂。', dur:2600 },
      { actors:[{id:'gray',cls:''},{id:'wenda',cls:'lean'}], text:'她收起刀，随手递给他一样东西', bubbleOn:0, bubble:'…给。', dur:2600 },
      { actors:[{id:'gray',cls:'hero'},{id:'wenda',cls:''}], text:'Gray 难得地、极轻微地笑了一下——', dur:2600 },
      { actors:[{id:'gray',cls:''},{id:'wenda',cls:'shy'}], text:'Wenda 愣住，别过脸去。谁也没说话，但站得更近了。', hearts:true, dur:3000 }
    ]
  },
  {
    id:'bgw', title:'Black 撮合', badge:'重点剧情 · 老父亲式撮合', badgeCls:'', icon:'🎩',
    combo:['black','gray','wenda'], comboTxt:'Black + Gray + Wenda',
    scenes:[
      { actors:[{id:'gray',cls:''},{id:'black',cls:'hero'},{id:'wenda',cls:''}], text:'Black 缓步走到两人中间，礼帽微抬，露出温和的笑', dur:2600 },
      { actors:[{id:'gray',cls:''},{id:'black',cls:''},{id:'wenda',cls:''}], text:'Black：我只是觉得，你们的声音很搭。', bubbleOn:1, bubble:'二位，请。', dur:2800 },
      { actors:[{id:'gray',cls:'lean'},{id:'black',cls:''},{id:'wenda',cls:'lean'}], text:'一个"请"的手势，把两人往一起引——', dur:2600 },
      { actors:[{id:'gray',cls:'shy'},{id:'wenda',cls:'shy'}], text:'Gray 和 Wenda 被推到一起，僵住、对视、各自别开脸', bubbleOn:0, bubble:'……', dur:2800 },
      { actors:[{id:'gray',cls:''},{id:'black',cls:'hero'},{id:'wenda',cls:''}], text:'Black 满意地点头，悄悄退到背景里，深藏功与名。两人谁也没走开。', hearts:true, dur:3200 }
    ]
  },
  { id:'cg', title:'造物日常', badge:'朋友组合', badgeCls:'', icon:'⚙️', combo:['clukr','garnold'], comboTxt:'Clukr + Garnold',
    scenes:[
      { actors:[{id:'clukr',cls:'bounce'},{id:'garnold',cls:''}], text:'Clukr 和 Garnold 叮叮当当地造起了新机器', dur:2800 },
      { actors:[{id:'clukr',cls:'bounce'},{id:'garnold',cls:'bounce'},{id:'funbot',cls:'hero'}], text:'Fun Bot 冒出一缕烟，冲他们比了个大拇指', hearts:true, dur:3000 }
    ]},
  { id:'sdo', title:'朋友三人组', badge:'朋友组合', badgeCls:'', icon:'🎺', combo:['simon','durple','oren'], comboTxt:'Simon + Durple + Oren',
    scenes:[
      { actors:[{id:'simon',cls:'bounce'},{id:'durple',cls:''},{id:'oren',cls:''}], text:'Simon、Durple 和 Oren 凑在一起合奏', dur:2800 },
      { actors:[{id:'simon',cls:'shy'},{id:'durple',cls:'hero'},{id:'oren',cls:''}], text:'Durple 吹起小号，Simon 吹跑调了——Oren 默默戴上耳机', bubbleOn:0, bubble:'♪♫♪?', dur:3000 }
    ]},
  { id:'fc', title:'机器人家庭', badge:'家庭组合', badgeCls:'', icon:'🤖', combo:['funbot','computer'], comboTxt:'Fun Bot + 电脑先生',
    scenes:[
      { actors:[{id:'funbot',cls:'bounce'},{id:'computer',cls:''}], text:'Fun Bot 和电脑先生围在一起，"滴滴"地聊着天', dur:2800 },
      { actors:[{id:'funbot',cls:'hero'},{id:'computer',cls:'hero'}], text:'屏幕上闪出一张笑脸 :)', hearts:true, dur:2800 }
    ]},
  { id:'stj', title:'照看者', badge:'温馨日常', badgeCls:'', icon:'🧸', combo:['sky','tunner'], comboTxt:'Sky + Tunner',
    scenes:[
      { actors:[{id:'tunner',cls:''},{id:'sky',cls:'shy'}], text:'Tunner 递给 Sky 一只泰迪熊', bubbleOn:0, bubble:'给你的。', dur:2800 },
      { actors:[{id:'tunner',cls:'hero'},{id:'sky',cls:'bounce'}], text:'Sky 罕见地笑了一下，紧紧抱住小熊', hearts:true, dur:3000 }
    ]},
  { id:'bs', title:'学口哨', badge:'搞笑日常', badgeCls:'', icon:'🎵', combo:['brud','simon'], comboTxt:'brud + Simon',
    scenes:[
      { actors:[{id:'simon',cls:'hero'},{id:'brud',cls:'shy'}], text:'Simon 吹起口哨，brud 憨憨地跟着学', bubbleOn:1, bubble:'咕…噜？', dur:2800 },
      { actors:[{id:'simon',cls:'shy'},{id:'brud',cls:'bounce'}], text:'Simon 无奈地笑了，brud 把口哨吹成了呼噜声', dur:3000 }
    ]},
  { id:'finale', title:'全员大合奏', badge:'终章 · 和平年', badgeCls:'', icon:'🌈', combo:[], comboTxt:'点击「全员合奏」按钮',
    scenes:[
      { actors:[{id:'black',cls:'hero'}], text:'Black 站到中央，抬起手——', bubbleOn:0, bubble:'合奏，开始。', dur:2600 },
      { actors:[{id:'pinki',cls:'bounce'},{id:'oren',cls:''},{id:'gray',cls:''},{id:'wenda',cls:'shy'},{id:'sun',cls:'hero'}], text:'Pinki & Oren 的甜、Gray & Wenda 的暖，汇进同一段旋律', hearts:true, dur:3200 },
      { actors:[{id:'black',cls:'hero'}], text:'20 位角色的合奏响彻小镇。年年和平，岁岁相伴。 🌈', dur:3400 }
    ]}
];

const eggById = id => EGGS.find(e => e.id === id);

/* ---------- 通用：图片加载（失败自动重试，弱网更稳） ---------- */
function loadImg(src, alt, onFail) {
  const img = document.createElement('img');
  img.alt = alt || '';
  let tries = 0;
  const tryLoad = () => { img.src = `${src}${tries ? `?r=${tries}` : ''}`; };
  img.onerror = () => {
    if (tries < 3) { tries++; setTimeout(tryLoad, 400 * tries); }
    else if (onFail) onFail(img);
  };
  tryLoad();
  return img;
}
