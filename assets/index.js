(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Vu="art",Fh=Vu==="art";function Ir(){const i=new URLSearchParams(location.search),t=new URLSearchParams,e=i.get("quality");return e&&["auto","low","high","light"].includes(e)&&t.set("quality",e),t}const Gu={},Go={...Gu,"点亮冬夜…":"Lighting the night…","拾起星光…":"Gathering starlight…",冬夜序曲:"A Living Painting by L","一场为你而下的雪。":"A snowfall, just for you.",进入冬夜:"Enter the Night",其他体验与声音:"Other ways to enter and sound",自由探索:"Free Exploration",电影漫游:"Cinematic Journey",进入时播放音乐:"Play music on entry","♪ 声音开":"♪ Sound on","♪ 静音":"♪ Muted","♪ 聆听":"♪ Sound","切换画境 B 与光影 A":"Switch between Painterly B and Cinema A","画境 B":"Paint B","光影 A":"Film A",音乐与环境声:"Music & ambience",冬夜指南与操作演示:"Guide and walkthrough",指南:"Guide",设置:"Settings",冬夜设置:"Winter settings",漫游:"Map",点亮:"Light up",熄灯:"Lights off",近看:"Closer",全景:"Wide",摄影:"Photo","拖动环绕　·　WASD 漫步":"Drag to look around · WASD to walk",取消引路:"End trail",归中:"Center",再看雪橇:"Replay sleigh",摇杆快走:"Walk faster with the joystick",快走:"Fast",快走中:"Fast on",按住摇杆漫步:"Hold the joystick to walk",初见冬夜:"First steps",为我引路:"Guide me",保持安静:"Stay quiet",跳过引导:"Skip the guide",跳过:"Skip",退出:"Exit",推荐机位:"Photo spots",存高清:"Save HD",隐藏界面:"Hide UI",返回冬夜:"Return",机位:"Spots",电影:"Film",返回:"Back",打开信箱:"Open mailbox",细看:"Inspect",写祝福:"Write a wish",收起:"Put away",关闭:"Close",旅程:"Journey",跟随引导:"Guided",探索:"Explore",自由行走:"Walk freely",自动观赏:"Sit back","点地点让星屑为你引路，推摇杆或按 WASD 走。摄影可直接抵达机位。":"Pick a place, then follow the stardust with the joystick or WASD. In Photo, choose a spot to go there directly.",树下礼盒:"Gifts",木屋信箱:"Mailbox",玻璃信笺:"Glass card",给我线索:"A hint",回广场:"To the square",极光:"Aurora",落雪:"Snow",减少动态:"Less motion",反向横拖:"Invert horizontal",反向竖拖:"Invert vertical",观察灵敏度:"Look sensitivity","画质 · 自动":"Quality · Auto","画质 · 轻盈":"Quality · Low","画质 · 精细":"Quality · High",轻量欣赏:"Gallery",开启声音:"Enable sound","圣诞树音乐 · 开":"Tree music · On","圣诞树音乐 · 关":"Tree music · Off",写玻璃信笺:"Write a glass card",冬夜漫游指南:"Winter guide","L 的公开信":"A letter from L","打开声音，点亮圣诞树，听一支冬夜的曲子。":"Turn on sound and light the tree to hear a Christmas carol.","轻触星星、挂饰或礼物。H 隐藏界面，Esc 返回。摄影模式可以反复播放漫游。":"Touch a star, ornament or gift. H hides the controls. Esc takes you back. Replay the film in Photo.",授权节选与混音:"Licensed excerpts and mixes","曲目及许可 CC BY 4.0 ↗":"Music credits · CC BY 4.0 ↗",回到序幕:"Title screen","✧　跟着做一遍":"✧  Try the walkthrough",拖动:"Drag","选地点后自己沿星屑走。可随时点「取消引路」或换个去处。":"Choose a place and follow the stardust on foot. Tap End trail or pick a new place at any time.",去哪里看看:"Where to begin","先在广场点亮树灯，再向林间走走。靠近圣诞袜可以收藏，点「圣诞袜」重读或找线索。":"Light the tree in the square, then wander into the woods. Walk up to stockings to collect them. Open Socks to reread a wish or find a clue.","到月光山丘走近望远镜，拖动观星。双指或滚轮调焦，点「归中」回到原位。":"On Moonlight Hill, walk up to the telescope and drag to explore the stars. Pinch or scroll to zoom. Tap Center to reset.",灯光与声音:"Light and sound","「点亮」让灯光爬上枝头。右上角的音符开关声音，设置里还可单独关闭树下的音乐，留下风声和偶尔响起的乐曲。":"Tap Light up to watch the lights climb the tree. The music note toggles all sound. In Settings, turn off tree music to hear the wind and an occasional melody.","收信、寄信和分享":"Letters and sharing",雪中来信:"Letters in the Snow","绿色礼盒里是 L 写给大家的公开信。木屋信箱暂未开放在线寄信。":"The green gift holds a letter from L for everyone. The cabin mailbox is closed for now.","在树上的玻璃信封或设置中写祝福，复制明文链接给朋友。它不会寄到信箱，拿到链接的人都能读。":"Use the glass envelope on the tree or Settings to write a wish. Anyone with the link can read it. It never goes to the mailbox.",摄影与画质:"Photos and quality","「摄影 → 机位」可停在推荐构图，拖动微调。隐藏界面后直接截屏，轻触画面恢复按钮。「存高清」另存 PNG。在设置可调画质，关闭飘雪或减少动态。":"Choose Photo → Spots, then drag to frame the view. Hide UI for a screenshot and tap to bring the controls back. Save HD downloads a PNG. Adjust quality, snow or motion in Settings.",重置进度:"Reset progress",写给:"To",此刻想说的话:"Your wish",你的署名:"From",捧起信笺:"Preview",复制祝福链接:"Copy link",恢复默认:"Reset","链接不寄给 L。编码不加密，持有者可读、改写或转发，发出后无法撤回。请勿填写隐私。":"This link is not sent to L. It is unencrypted. Anyone with it can read, edit or forward the message. You cannot recall it. Leave out private details.",手动复制祝福链接:"Copy the full link manually",冬夜来信:"Winter letters",收起信件:"Close letter",归鸟:"The Returning Bird","候鸟循着星光飞向远方，":"By starlight they fly far from home.","也循着灯火找到归途。":"By lamplight they find their way back.",午夜奇迹:"The Midnight Miracle","✧　来客寄语　·　明文信笺　✧":"✧  A visitor’s wish · Unencrypted  ✧",也为某个人写一封:"Write one for someone",继续写:"Keep writing",手动复制链接:"Copy link manually",再看一次:"Replay",留在星空:"Stay here","01　迈出一步":"01   First steps","推一下左下角的摇杆，松手就停。":"Push the joystick at lower left. Release to stop.","按住 W 向前走，松开就停。":"Hold W to walk. Release to stop.","02　看看四周":"02   Look around","转动太快或太慢？可在右上角「设置」中调整灵敏度":"Turning too fast or too slow? Adjust sensitivity in Settings at the top right.","可点右上角「指南」重新查看操作。":"Open Guide at the top right to revisit the controls.","在空处用一根手指滑动。":"Swipe with one finger on the scene.","按住鼠标，在空处拖动。":"Click and drag on the scene.","03　走近一点":"03   Come closer","选引路，沿星屑走向树下。":"Tap Guide me, then follow the sparks.","03　触碰":"03   Reach out","轻触一件物品，或点下方亮起的按钮。":"Tap an object or the lit button below.","点击附近的物品，或按 E。":"Click a nearby object or press E.","04　选个去处":"04   Pick a place","点「漫游」看看可以去哪里。":"Open Map to see where you can go.","05　留下此刻":"05   Take a photo","点「摄影」，试试推荐机位。":"Open Photo to find a view.","05　选个角度":"05   Frame the view","点「机位」，选一幅喜欢的风景。":"Tap Spots and choose a view.","05　停在这里":"05   Hold still","可隐藏界面直接截屏。点「返回」继续。":"Hide UI for a screenshot. Tap Back to walk.","06　听一听":"06   Listen","点右上角音符开启声音。":"Tap the music note at the top right.",摇杆:"Stick","左下角按住圆点，往想走的方向推。点「快走」加速。":"Push the joystick at lower left to walk. Tap Fast to speed up.","按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。":"W and S move forward and back. A and D move sideways. Hold Shift for a quicker pace.",单指:"Swipe","滑动看四周，双指张开放大。设置里可调方向与速度。":"Swipe to look around. Pinch to zoom. Adjust direction and sensitivity in Settings.","鼠标拖动画面看四周，滚轮推近或拉远。":"Drag to look around. Scroll to zoom.",轻触:"Tap","走近后轻触物品，或点出现的按钮。":"Step closer and tap the object or its button.","靠近后点击物品，也可对准后按 E。":"Walk over and click, or face the object and press E.","推摇杆沿星屑走，滑动看脚下。":"Use the stick to follow the sparks. Swipe to look down.","沿星屑按 W 往前走，拖动看脚下。":"Hold W to follow the sparks. Drag to look down.","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。":"Drag or use the arrow keys to look around. Pinch or scroll to zoom. WASD to walk, Shift to move faster, Home for the square, Enter to interact.",拾起圣诞袜:"Pick up stocking",打开礼盒:"Open gift",触碰树顶星:"Touch the star",透过望远镜:"Look through",轻拨挂饰:"Tap ornament",轻触星光:"Touch starlight",圣诞广场:"Christmas Square",星光小径:"Starlight Path",低语森林:"Whispering Woods",月光山丘:"Moonlight Hill",冬日木屋:"The Little Cabin",雪上的脚印:"Tracks in the Snow",秘密角落:"Secret Corner",广场:"Square",木屋:"Cabin",望远镜:"Telescope",山丘:"Hill",小径:"Path",希望:"Hope","即使还看不见远方，也请相信手中的微光。":"Even when the road ahead is dark, trust the little light you hold.",不灭的微光:"The Unfading Light","第二盏路灯下，有一截红色的毛线。":"A thread of red wool lies beneath the second lamp.",勇气:"Courage","鸟儿不必看见风的尽头，才决定展开翅膀。":"A bird opens its wings without knowing where the wind will take it.",一片羽毛:"A Feather","听一听白桦间，谁在等春天。":"Listen among the birches. Who is waiting for spring?",奇迹:"Wonder","今夜望远镜的另一端，也有人许下同一个愿。":"Somewhere beyond the telescope, someone is making the same wish tonight.",一弯新月:"A Crescent Moon","月光最高的地方，有一只望向远方的眼睛。":"Find the eye that gazes into the distance, high in the moonlight.",回忆:"Memory","有些日子已经走远，却仍在我们心里下雪。":"Some days are long gone, yet their snow still falls inside us.",雪落之心:"A Heart in Snow","那扇亮着的窗，守着去年的信。":"A light in the window keeps watch over last year’s letter.",喜悦:"Joy","愿那些微不足道的快乐，也值得你郑重收藏。":"May you keep a place of honour for the smallest joys.",一朵雪花:"A Snowflake","沿小径向西找一串小脚印，白兔在等你。":"Look for tiny tracks west of the path. A white rabbit is waiting.",亲爱的你:"Dear friend","愿你走过最长的夜，也总有一盏灯为你留着。":"May a light be waiting for you, even at the end of the longest night.",一位冬夜来客:"A winter visitor",漫游冬夜:"A Winter Walk",遗落的圣诞袜:"The Lost Stockings",写一张玻璃信笺:"A Glass Card","愿每一次出发，都有一条闪着星光的小路。":"May a path of stars unfold each time you set out.","愿门前的铃声，常常捎来好消息。":"May the bell at your door bring good news often.","愿寄向远方的心意，都有人轻轻拆开。":"May every letter sent far away be opened with care.",无音频:"No audio",静音:"Mute","声音正在准备…":"Preparing sound…","树下的音乐正在准备…":"Preparing the tree music…","轻触画面恢复声音。":"Touch the scene to resume sound.","音乐未下载完成，轻触音符重试。":"Music didn’t finish downloading. Tap the note to retry.","音乐解码失败，轻触音符重试。":"Music couldn’t be decoded. Tap the note to retry.","声音未能播放，轻触音符重试。":"Sound couldn’t start. Tap the note to retry.","当前浏览器无法播放声音。":"Audio is unavailable in this browser.","声音已关闭，灯光可以独立点亮。":"Sound is off. You can still light the tree.","音量已调至零。":"Volume is at zero.","走进风里，钢琴与弦乐会交替响起。":"Listen for piano and strings in the wind.","灯火依旧。回到雪地后，风声与乐声会自然交替。":"The lights stay on. Out in the snow, music drifts in and out of the wind.","树下的乐声随脚步渐近、渐远。":"The music grows softer as you leave the tree.","无法使用本地存储，本次进度仅保留到关闭页面。":"Storage unavailable. Progress lasts only while this page is open.",请先在设置中关闭减少动态:"Turn off Less motion in Settings first",回到雪地:"Back to the snow","微光正飞往树顶。望远镜旁的山丘也能看见它们。":"The lights are rising to the treetop. You can also see them from the hill.","五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"Five lights rest on the highest branch. Walk to the tree and look up.","点一行读线索。找到挂在雪地里的袜子，轻触它。":"Pick a clue. When you find a stocking, touch it.","确认清空五只袜子？":"Clear all five stockings?","沿着灯光，去林间走走吧。":"Follow the lights into the woods.","现在，点亮树灯，或去林间走走吧。":"Light the tree, or wander into the woods.","点「为我引路」，沿星屑走到树下。":"Choose Guide me and follow the lights to the tree.","轻触绿色礼盒，读 L 写给大家的信。":"Open the green gift for a letter from L.","轻触玻璃信封，写一张可以分享的祝福。":"Tap the glass envelope to write a wish you can share.","木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。":"The mailbox is closed. Read L’s letter in the green gift.","窗边是寄信处，在线寄信暂未开放。":"The mailbox by the window is closed for now.","点「透过望远镜」，拖动看星星，双指调焦。":"Tap Look through, drag to explore and pinch to zoom.","点「透过望远镜」，拖动看星星，滚轮调焦。":"Choose Look through, drag to explore and scroll to zoom.","轻触圣诞袜收藏礼物，在「圣诞袜」里重读。":"Tap a stocking to collect it. Find it again under Socks.",雪地线索:"Clue",树顶星:"Treetop","往空地走两步，再试一次引路。":"Step into the open and try again.","回望广场，看五束微光汇入树顶。":"Look back at the square as five lights meet above the tree.","抬头，轻触树顶的星光。":"Look up and touch the star.","到树下了，低头看看礼物。":"Look down at the gifts beneath the tree.","环顾四周，轻触物品。":"Look around and touch an object.","移到空地，再选一次目的地。":"Step into the open and choose a place again.",回身:"Turn around",向左:"Left",向右:"Right",低头:"Look down","摇杆漫步　·　拖动环顾":"Joystick to walk · Swipe to look","旅程　·　拖动环顾　·　E 触碰":"Journey · Drag to look · E to interact","探索　·　WASD 移动　·　Shift 快走　·　E 触碰":"Explore · WASD to walk · Shift for speed · E to interact","拖动环顾　·　左下摇杆漫步":"Swipe to look · Joystick to walk","拖动环顾　·　WASD 漫步":"Drag to look · WASD to walk","听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。":"They say the first shooting star of winter carries a surprise.","不妨闭上眼睛，许个愿吧。":"Close your eyes and make a wish.","自由观星　·　拖动望远镜，双指或滚轮调焦":"Explore the sky · Drag to look, pinch or scroll to zoom","拖动观星　·　滚轮或双指调焦":"Drag to look · Pinch or scroll to zoom","声音暂未启动，请轻触右上角音符。":"Tap the music note to start sound.","愿你有勇气奔赴远方，":"May you find the courage to fly,","也有一盏灯，值得你归来。":"and a light to guide you home.","玻璃信笺　·　A WINTER WISH":"A WINTER WISH","午夜奇迹　·　THE MIDNIGHT MIRACLE":"THE MIDNIGHT MIRACLE","请检查字数和表情后再复制。":"Check the length and any incomplete emoji.",已复制:"Copied",现有公开站兼容版:"Original site","请发完整链接，含 # 后的文字。":"Include everything after the # when sharing.","长按下方文字，复制整条链接。":"Press and hold below to copy the entire link.","按 H 或轻触画面可恢复界面":"Tap the view or press H to bring controls back.","保存失败，请稍后重试":"Unable to save. Try again in a moment.","已请求下载 Christmas-Nocturne-L.png，请查看浏览器下载列表":"Look for Christmas-Nocturne-L.png in Downloads.",跳过运镜:"Skip intro",望向树顶:"Look up","为我引路 · 树下":"Guide me to the tree",抬头看星光:"Look up at the star","为我引路 · 礼盒":"Find the gifts","为我引路 · 线索":"Follow a clue",放下望远镜:"Step away",查看信箱:"Mailbox",打开绿色礼盒:"Open green gift",读金色回忆:"Read memories",重读留言:"Read again","用左下摇杆走近，或点「漫游」前往。":"Use the joystick to move closer, or open Map.","按 W 走近，或点「漫游」前往。":"Press W to move closer, or open Map.","还有几缕微光，在回来的路上。":"A few lights are still finding their way home.",寄往冬夜:"Winter Post","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。":"The mailbox is closed for now. A letter from L awaits you in the green gift under the tree.",一枚引路星:"The Guiding Star",一只报喜铃:"Bells of Joy",一封冬夜来信:"A Winter Letter","这封来信，写给每一位走进冬夜的人。":"For everyone who steps into this winter night.",阅读公开信:"Read the letter",树顶的星星:"The Treetop Star","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。":"If you have a wish, follow the lights and look for five lost stockings.","写一份可分享的祝福，或读枝头获准公开的回忆。":"Write a wish to share, or read the memories left among the branches.",封存星光:"Starlight in Glass",初雪:"First Snow",平安铃:"A Bell for Safe Travels",金色回忆:"Golden Memories","有人把一颗星星留在了松枝间。":"Someone left a star among the fir branches.","这一片雪，过了冬天也不会融化。":"This flake will outlast the winter.","铃声响起时，愿远行的人平安。":"As the bell rings, may all who travel be safe.","信封旁的金色星光，来自别人留下的祝福。":"The gold around the envelope shines with wishes left by others.","玻璃里有一封很小的信。":"A tiny letter rests inside the glass.",雪松的低音:"The low voice of cedar",铃铛的回声:"An echo of bells",琥珀色和弦:"A chord of amber",玻璃上的月光:"Moonlight on glass","五束微光正飞向树顶。山丘上也看得见。":"Five lights rise to the treetop, visible from the hill.","此浏览器未启用 WebGL 2":"WebGL 2 is unavailable",可用画幅较小:"Limited display resolution",三维画面初始化失败:"The 3D scene could not load","冬夜之灵　·　L":"The Breath of Winter · L","愿每一盏灯，都照亮回家的路。":"May every light show you the way home.",静态画廊:"Gallery",重试三维:"Retry 3D","正在恢复画面…":"Restoring the scene…"},kh="winter.preview.L.language",Fa=/[\u3400-\u9fff]/;function Wu(){try{const i=localStorage.getItem(kh);if(i==="zh"||i==="en")return i}catch{}return/^zh(-|$)/i.test(navigator.language)?"zh":"en"}let yo=Wu();const zs=()=>yo==="en",zh=new Set;function ka(i){zh.add(i)}const Po=new WeakMap,Oh=["aria-label","title","placeholder"];function fo(i){if(!Fa.test(i))return i;const t=i.trim();if(Object.hasOwn(Go,t))return i.replace(t,Go[t]);if(t.startsWith("再读一封　"))return t.replace("再读一封　","Another · ");if(/^删除第 \d+ 份祝福$/.test(t))return"Delete wish "+t.split(" ")[1];if(/^圣诞袜 \d\/5$/.test(t))return t.replace("圣诞袜","Socks");if(/^◇　线索 \d$/.test(t))return t.replace("线索","Clue");if(t.startsWith("✧　")&&t.includes(" · "))return"✧  "+t.split(" · ")[1];if(t.endsWith("，取消引路"))return fo(t.slice(0,-5))+", end trail";if(t.includes("　·　L")&&t.startsWith("冬夜序曲"))return"Christmas Nocturne · L";if(t.includes("　")&&t.split("　").length===2&&Go[t.split("　")[0]])return fo(t.split("　")[1]);for(const e of[`
`,"　·　"," · "])if(t.includes(e))return t.split(e).map(fo).join(e);return i}function Ui(i){return zs()?fo(i):i}function Bh(i,t){Po.set(i,t),i.data=Ui(t)}function gn(i,t){if(i.childNodes.length===1&&i.firstChild instanceof Text&&Po.get(i.firstChild)===t)return;const e=document.createTextNode("");Bh(e,t),i.replaceChildren(e)}function dr(i,t,e){i.setAttribute("data-zh-"+t,e),i.setAttribute(t,Ui(e))}function Xu(i){const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;t.nextNode();){const e=t.currentNode;!Po.has(e)&&Fa.test(e.data)&&!e.parentElement?.closest("script,style,textarea,[data-language]")&&Bh(e,e.data)}for(const e of Oh)for(const n of i.querySelectorAll("["+e+"]")){const s=n.getAttribute(e);Fa.test(s)&&dr(n,e,s)}}function ll(){document.documentElement.lang=zs()?"en":"zh-CN",document.title=zs()?"Christmas Nocturne — A Living Painting by L":"Christmas Nocturne · 冬夜序曲 — L";const i=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;i.nextNode();){const t=i.currentNode,e=Po.get(t);e!==void 0&&(t.data=Ui(e))}for(const t of Oh){const e="data-zh-"+t;for(const n of document.querySelectorAll("["+e+"]"))n.setAttribute(t,Ui(n.getAttribute(e)))}for(const t of document.querySelectorAll("[data-language]"))t.ariaPressed=String(t.dataset.language===yo);zh.forEach(t=>t())}function Hh(){Xu(document.body);for(const i of document.querySelectorAll(".language"))if(!i.childElementCount)for(const[t,e]of[["zh","中文"],["en","EN"]]){const n=document.createElement("button");n.type="button",n.lang=t,n.dataset.language=t,n.textContent=e,n.onclick=()=>{yo=t==="zh"?"zh":"en";try{localStorage.setItem(kh,yo)}catch{}ll()},i.append(n)}ll()}const zc="180",qu=0,hl=1,Yu=2,Vh=1,ju=2,_i=3,Oi=0,xn=1,Oe=2,Fi=0,Ds=1,jn=2,ul=3,fl=4,Zu=5,is=100,Ju=101,Ku=102,$u=103,Qu=104,tf=200,ef=201,nf=202,sf=203,za=204,Oa=205,rf=206,of=207,af=208,cf=209,lf=210,hf=211,uf=212,ff=213,df=214,Ba=0,Ha=1,Va=2,Os=3,Ga=4,Wa=5,Xa=6,qa=7,Lo=0,pf=1,mf=2,ki=0,gf=1,vf=2,xf=3,_f=4,yf=5,Mf=6,wf=7,Gh=300,Bs=301,Hs=302,Ya=303,ja=304,Io=306,Za=1e3,rs=1001,Ja=1002,Bn=1003,Sf=1004,Fr=1005,li=1006,Wo=1007,Ni=1008,ui=1009,Wh=1010,Xh=1011,yr=1012,Oc=1013,Bi=1014,ii=1015,Dr=1016,Bc=1017,Hc=1018,Mr=1020,qh=35902,Yh=35899,jh=1021,Zh=1022,Yn=1023,wr=1026,Sr=1027,Vc=1028,Gc=1029,Jh=1030,Wc=1031,Xc=1033,po=33776,mo=33777,go=33778,vo=33779,Ka=35840,$a=35841,Qa=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,vc=37821,xc=36492,_c=36494,yc=36495,Mc=36283,wc=36284,Sc=36285,bc=36286,bf=3200,Ef=3201,Do=0,Tf=1,Di="",kn="srgb",Vs="srgb-linear",Mo="linear",Re="srgb",ds=7680,dl=519,Af=512,Cf=513,Rf=514,Kh=515,Pf=516,Lf=517,If=518,Df=519,pl=35044,ml="300 es",hi=2e3,wo=2001;class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gl=1234567;const pr=Math.PI/180,br=180/Math.PI;function ls(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function qc(i,t){return(i%t+t)%t}function Uf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nf(i,t,e){return i!==t?(e-i)/(t-i):0}function mr(i,t,e){return(1-e)*i+e*t}function Ff(i,t,e,n){return mr(i,t,1-Math.exp(-e*n))}function kf(i,t=1){return t-Math.abs(qc(i,t*2)-t)}function zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Of(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hf(i,t){return i+Math.random()*(t-i)}function Vf(i){return i*(.5-Math.random())}function Gf(i){i!==void 0&&(gl=i);let t=gl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wf(i){return i*pr}function Xf(i){return i*br}function qf(i){return(i&i-1)===0&&i!==0}function Yf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*f,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*f,a*l);break;case"XZX":i.set(a*f,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*f,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const te={DEG2RAD:pr,RAD2DEG:br,generateUUID:ls,clamp:de,euclideanModulo:qc,mapLinear:Uf,inverseLerp:Nf,lerp:mr,damp:Ff,pingpong:kf,smoothstep:zf,smootherstep:Of,randInt:Bf,randFloat:Hf,randFloatSpread:Vf,seededRandom:Gf,degToRad:Wf,radToDeg:Xf,isPowerOfTwo:qf,ceilPowerOfTwo:Yf,floorPowerOfTwo:jf,setQuaternionFromProperEuler:Zf,normalize:bn,denormalize:Cs};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3];const u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||c!==u||l!==d||f!==p){let g=1-a;const m=c*u+l*d+f*p+h*v,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const T=Math.sqrt(x),M=Math.atan2(T,m*y);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T}const _=a*y;if(c=c*g+u*_,l=l*g+d*_,f=f*g+p*_,h=h*g+v*_,g===1-a){const T=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=T,l*=T,f*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+f*h+c*d-l*u,t[e+1]=c*p+f*u+l*h-a*d,t[e+2]=l*p+f*d+a*u-c*h,t[e+3]=f*p-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),h=a(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"YZX":this._x=u*f*h+l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h-u*d*p;break;case"XZY":this._x=u*f*h-l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=n+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*f,this.y=n+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xo.copy(this).projectOnVector(t),this.sub(Xo)}reflect(t){return this.sub(Xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xo=new D,vl=new vn;class le{constructor(t,e,n,s,r,o,a,c,l){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],x=s[4],_=s[7],T=s[2],M=s[5],A=s[8];return r[0]=o*v+a*y+c*T,r[3]=o*g+a*x+c*M,r[6]=o*m+a*_+c*A,r[1]=l*v+f*y+h*T,r[4]=l*g+f*x+h*M,r[7]=l*m+f*_+h*A,r[2]=u*v+d*y+p*T,r[5]=u*g+d*x+p*M,r[8]=u*m+d*_+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,p=e*h+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*l-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qo.makeScale(t,e)),this}rotate(t){return this.premultiply(qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qo=new le;function $h(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){const i=So("canvas");return i.style.display="block",i}const xl={};function Er(i){i in xl||(xl[i]=!0,console.warn(i))}function Kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const _l=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){const i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Mo,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}const ye=$f();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ps;class Qf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ps===void 0&&(ps=So("canvas")),ps.width=t.width,ps.height=t.height;const s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=So("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let td=0;class Yc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yo(s[o].image)):r.push(Yo(s[o]))}else r=Yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ed=0;const jo=new D;class _n extends Ys{constructor(t=_n.DEFAULT_IMAGE,e=_n.DEFAULT_MAPPING,n=rs,s=rs,r=li,o=Ni,a=Yn,c=ui,l=_n.DEFAULT_ANISOTROPY,f=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ls(),this.name="",this.source=new Yc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Za:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Za:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Gh;_n.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,n=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,T=(m+1)/2,M=(f+u)/4,A=(h+v)/4,C=(p+g)/4;return x>_&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=A/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(u-f)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nd extends Ys{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new _n(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends nd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Qh extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class id extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),zr.subVectors(this.max,Js),ms.subVectors(t.a,Js),gs.subVectors(t.b,Js),vs.subVectors(t.c,Js),Ei.subVectors(gs,ms),Ti.subVectors(vs,gs),Xi.subVectors(ms,vs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return!Zo(e,ms,gs,vs,zr)||(e=[1,0,0,0,1,0,0,0,1],!Zo(e,ms,gs,vs,zr))?!1:(Or.crossVectors(Ei,Ti),e=[Or.x,Or.y,Or.z],Zo(e,ms,gs,vs,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const di=[new D,new D,new D,new D,new D,new D,new D,new D],Jn=new D,kr=new ri,ms=new D,gs=new D,vs=new D,Ei=new D,Ti=new D,Xi=new D,Js=new D,zr=new D,Or=new D,qi=new D;function Zo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);const a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),f=n.dot(qi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const sd=new ri,Ks=new D,Jo=new D;class Gi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);const e=Ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Jo)),this.expandByPoint(Ks.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const pi=new D,Ko=new D,Br=new D,Ai=new D,$o=new D,Hr=new D,Qo=new D;class Uo{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ko.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(Ko);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Br),a=Ai.dot(this.direction),c=-Ai.dot(Br),l=Ai.lengthSq(),f=Math.abs(1-o*o);let h,u,d,p;if(f>0)if(h=o*c-a,u=o*a-c,p=r*f,h>=0)if(u>=-p)if(u<=p){const v=1/f;h*=v,u*=v,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ko).addScaledVector(Br,u),d}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){$o.subVectors(e,t),Hr.subVectors(n,t),Qo.crossVectors($o,Hr);let o=this.direction.dot(Qo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);const c=a*this.direction.dot(Hr.crossVectors(Ai,Hr));if(c<0)return null;const l=a*this.direction.dot($o.cross(Ai));if(l<0||c+l>o)return null;const f=-a*Ai.dot(Qo);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,r,o,a,c,l,f,h,u,d,p,v,g){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,h,u,d,p,v,g)}set(t,e,n,s,r,o,a,c,l,f,h,u,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*f,d=c*h,p=l*f,v=l*h;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*f,d=c*h,p=l*f,v=l*h;e[0]=u-v*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*f,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=c*f,e[4]=p*l-d,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*f,e[4]=v-u*h,e[8]=p*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+p,e[10]=u-v*h}else if(t.order==="XZY"){const u=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+v,e[5]=o*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,od)}lookAt(t,e,n){const s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Ci.crossVectors(n,Dn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Ci.crossVectors(n,Dn)),Ci.normalize(),Vr.crossVectors(Dn,Ci),s[0]=Ci.x,s[4]=Vr.x,s[8]=Dn.x,s[1]=Ci.y,s[5]=Vr.y,s[9]=Dn.y,s[2]=Ci.z,s[6]=Vr.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],x=n[7],_=n[11],T=n[15],M=s[0],A=s[4],C=s[8],S=s[12],b=s[1],P=s[5],F=s[9],W=s[13],B=s[2],U=s[6],X=s[10],G=s[14],V=s[3],nt=s[7],rt=s[11],St=s[15];return r[0]=o*M+a*b+c*B+l*V,r[4]=o*A+a*P+c*U+l*nt,r[8]=o*C+a*F+c*X+l*rt,r[12]=o*S+a*W+c*G+l*St,r[1]=f*M+h*b+u*B+d*V,r[5]=f*A+h*P+u*U+d*nt,r[9]=f*C+h*F+u*X+d*rt,r[13]=f*S+h*W+u*G+d*St,r[2]=p*M+v*b+g*B+m*V,r[6]=p*A+v*P+g*U+m*nt,r[10]=p*C+v*F+g*X+m*rt,r[14]=p*S+v*W+g*G+m*St,r[3]=y*M+x*b+_*B+T*V,r[7]=y*A+x*P+_*U+T*nt,r[11]=y*C+x*F+_*X+T*rt,r[15]=y*S+x*W+_*G+T*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*h-s*l*h-r*a*u+n*l*u+s*a*d-n*c*d)+v*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+g*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*f-n*l*f)+m*(-s*a*f-e*c*h+e*a*u+s*o*h-n*o*u+n*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=h*g*l-v*u*l+v*c*d-a*g*d-h*c*m+a*u*m,x=p*u*l-f*g*l-p*c*d+o*g*d+f*c*m-o*u*m,_=f*v*l-p*h*l+p*a*d-o*v*d-f*a*m+o*h*m,T=p*h*c-f*v*c-p*a*u+o*v*u+f*a*g-o*h*g,M=e*y+n*x+s*_+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/M;return t[0]=y*A,t[1]=(v*u*r-h*g*r-v*s*d+n*g*d+h*s*m-n*u*m)*A,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*m+n*c*m)*A,t[3]=(h*c*r-a*u*r-h*s*l+n*u*l+a*s*d-n*c*d)*A,t[4]=x*A,t[5]=(f*g*r-p*u*r+p*s*d-e*g*d-f*s*m+e*u*m)*A,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*A,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*d+e*c*d)*A,t[8]=_*A,t[9]=(p*h*r-f*v*r-p*n*d+e*v*d+f*n*m-e*h*m)*A,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*m+e*a*m)*A,t[11]=(f*a*r-o*h*r-f*n*l+e*h*l+o*n*d-e*a*d)*A,t[12]=T*A,t[13]=(f*v*s-p*h*s+p*n*u-e*v*u-f*n*g+e*h*g)*A,t[14]=(p*a*s-o*v*s-p*n*c+e*v*c+o*n*g-e*a*g)*A,t[15]=(o*h*s-f*a*s+f*n*c-e*h*c-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,p=r*h,v=o*f,g=o*h,m=a*h,y=c*l,x=c*f,_=c*h,T=n.x,M=n.y,A=n.z;return s[0]=(1-(v+m))*T,s[1]=(d+_)*T,s[2]=(p-x)*T,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(u+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+x)*A,s[9]=(g-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=xs.set(s[0],s[1],s[2]).length();const o=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);const l=1/r,f=1/o,h=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=f,Kn.elements[5]*=f,Kn.elements[6]*=f,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi,c=!1){const l=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===hi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===wo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,c=!1){const l=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===hi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===wo)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xs=new D,Kn=new _e,rd=new D(0,0,0),od=new D(1,1,1),Ci=new D,Vr=new D,Dn=new D,Ml=new _e,wl=new vn;class Tn{constructor(t=0,e=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class jc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ad=0;const Sl=new D,_s=new vn,mi=new _e,Gr=new D,$s=new D,cd=new D,ld=new vn,bl=new D(1,0,0),El=new D(0,1,0),Tl=new D(0,0,1),Al={type:"added"},hd={type:"removed"},ys={type:"childadded",child:null},ta={type:"childremoved",child:null};class je extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new D,e=new Tn,n=new vn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new le}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(bl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(Tl,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(Tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt($s,Gr,this.up):mi.lookAt(Gr,$s,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(mi),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),ta.child=t,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}je.DEFAULT_UP=new D(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new D,gi=new D,ea=new D,vi=new D,Ms=new D,ws=new D,Cl=new D,na=new D,ia=new D,sa=new D,ra=new Pe,oa=new Pe,aa=new Pe;class ei{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),gi.subVectors(n,e),ea.subVectors(t,e);const o=$n.dot($n),a=$n.dot(gi),c=$n.dot(ea),l=gi.dot(gi),f=gi.dot(ea),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(l*c-a*f)*u,p=(o*f-a*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(o,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ra.setScalar(0),oa.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ra,r.x),o.addScaledVector(oa,r.y),o.addScaledVector(aa,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),gi.subVectors(t,e),$n.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),$n.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ms.subVectors(s,n),ws.subVectors(r,n),na.subVectors(t,n);const c=Ms.dot(na),l=ws.dot(na);if(c<=0&&l<=0)return e.copy(n);ia.subVectors(t,s);const f=Ms.dot(ia),h=ws.dot(ia);if(f>=0&&h<=f)return e.copy(s);const u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Ms,o);sa.subVectors(t,r);const d=Ms.dot(sa),p=ws.dot(sa);if(p>=0&&d<=p)return e.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ws,a);const g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return Cl.subVectors(r,s),a=(h-f)/(h-f+(d-p)),e.copy(s).addScaledVector(Cl,a);const m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(Ms,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class re{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=qc(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=kn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){const n=tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return ye.workingToColorSpace(pn.copy(this),t),Math.round(de(pn.r*255,0,255))*65536+Math.round(de(pn.g*255,0,255))*256+Math.round(de(pn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=kn){ye.workingToColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Wr);const n=mr(Ri.h,Wr.h,e),s=mr(Ri.s,Wr.s,e),r=mr(Ri.l,Wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new re;re.NAMES=tu;let ud=0;class Wi extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Ds,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Oa,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class si extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new D,Xr=new dt;let fd=0;class yn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pl&&(t.usage=this.usage),t}}class eu extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nu extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dd=0;const Vn=new _e,la=new je,Ss=new D,Un=new ri,Qs=new ri,tn=new D;class De extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($h(t)?nu:eu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return la.lookAt(t),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Un.min,Qs.min),Un.expandByPoint(tn),tn.addVectors(Un.max,Qs.max),Un.expandByPoint(tn)):(Un.expandByPoint(Qs.min),Un.expandByPoint(Qs.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)tn.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(t,l),tn.add(Ss)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new D,c[C]=new D;const l=new D,f=new D,h=new D,u=new dt,d=new dt,p=new dt,v=new D,g=new D;function m(C,S,b){l.fromBufferAttribute(n,C),f.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),f.sub(l),h.sub(l),d.sub(u),p.sub(u);const P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(P),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(P),a[C].add(v),a[S].add(v),a[b].add(v),c[C].add(g),c[S].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,S=y.length;C<S;++C){const b=y[C],P=b.start,F=b.count;for(let W=P,B=P+F;W<B;W+=3)m(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const x=new D,_=new D,T=new D,M=new D;function A(C){T.fromBufferAttribute(s,C),M.copy(T);const S=a[C];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(M,S);const P=_.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,P)}for(let C=0,S=y.length;C<S;++C){const b=y[C],P=b.start,F=b.count;for(let W=P,B=P+F;W<B;W+=3)A(t.getX(W+0)),A(t.getX(W+1)),A(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,f=new D,h=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*f;for(let m=0;m<f;m++)u[p++]=l[d++]}return new yn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){const u=l[f],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){const d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rl=new _e,Yi=new Uo,qr=new Gi,Pl=new D,Yr=new D,jr=new D,Zr=new D,ha=new D,Jr=new D,Ll=new D,Kr=new D;class ie extends je{constructor(t=new De,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],h=r[c];f!==0&&(ha.fromBufferAttribute(h,t),o?Jr.addScaledVector(ha,f):Jr.addScaledVector(ha.sub(e),f))}e.add(Jr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(qr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(qr,Pl)===null||Yi.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Rl.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,T=x;_<T;_+=3){const M=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);s=$r(this,m,t,n,l,f,h,M,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);s=$r(this,o,t,n,l,f,h,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,T=x;_<T;_+=3){const M=_,A=_+1,C=_+2;s=$r(this,m,t,n,l,f,h,M,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=g,x=g+1,_=g+2;s=$r(this,o,t,n,l,f,h,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function pd(i,t,e,n,s,r,o,a){let c;if(t.side===xn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Oi,a),c===null)return null;Kr.copy(a),Kr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Kr);return l<e.near||l>e.far?null:{distance:l,point:Kr.clone(),object:i}}function $r(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Yr),i.getVertexPosition(c,jr),i.getVertexPosition(l,Zr);const f=pd(i,t,e,n,Yr,jr,Zr,Ll);if(f){const h=new D;ei.getBarycoord(Ll,Yr,jr,Zr,h),s&&(f.uv=ei.getInterpolatedAttribute(s,a,c,l,h,new dt)),r&&(f.uv1=ei.getInterpolatedAttribute(r,a,c,l,h,new dt)),o&&(f.normal=ei.getInterpolatedAttribute(o,a,c,l,h,new D),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new D,materialIndex:0};ei.getNormal(Yr,jr,Zr,u.normal),f.face=u,f.barycoord=h}return f}class Si extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],h=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(h,2));function p(v,g,m,y,x,_,T,M,A,C,S){const b=_/A,P=T/C,F=_/2,W=T/2,B=M/2,U=A+1,X=C+1;let G=0,V=0;const nt=new D;for(let rt=0;rt<X;rt++){const St=rt*P-W;for(let It=0;It<U;It++){const Zt=It*b-F;nt[v]=Zt*y,nt[g]=St*x,nt[m]=B,l.push(nt.x,nt.y,nt.z),nt[v]=0,nt[g]=0,nt[m]=M>0?1:-1,f.push(nt.x,nt.y,nt.z),h.push(It/A),h.push(1-rt/C),G+=1}}for(let rt=0;rt<C;rt++)for(let St=0;St<A;St++){const It=u+St+U*rt,Zt=u+St+U*(rt+1),Wt=u+(St+1)+U*(rt+1),oe=u+(St+1)+U*rt;c.push(It,Zt,oe),c.push(Zt,Wt,oe),V+=6}a.addGroup(d,V,S),d+=V,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function En(i){const t={};for(let e=0;e<i.length;e++){const n=Gs(i[e]);for(const s in n)t[s]=n[s]}return t}function md(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function iu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const gd={clone:Gs,merge:En};var vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Te extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class su extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new D,Il=new dt,Dl=new dt;class Pn extends su{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return br*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Il,Dl),e.subVectors(Dl,Il)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bs=-90,Es=1;class ru extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(bs,Es,t,e);s.layers=this.layers,this.add(s);const r=new Pn(bs,Es,t,e);r.layers=this.layers,this.add(r);const o=new Pn(bs,Es,t,e);o.layers=this.layers,this.add(o);const a=new Pn(bs,Es,t,e);a.layers=this.layers,this.add(a);const c=new Pn(bs,Es,t,e);c.layers=this.layers,this.add(c);const l=new Pn(bs,Es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ou extends _n{constructor(t=[],e=Bs,n,s,r,o,a,c,l,f){super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class au extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ou(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Si(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Fi});r.uniforms.tEquirect.value=e;const o=new ie(s,r),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=li),new ru(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ie extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _d={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Zc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new Zc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ns extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cu extends _n{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Bn,f=Bn,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ws extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ts=new _e,Ul=new _e,Qr=[],Nl=new ri,yd=new _e,tr=new ie,er=new Gi;class No extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),Nl.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Nl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),er.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Ul.multiplyMatrices(n,Ts),tr.matrixWorld=Ul,tr.raycast(t,Qr);for(let o=0,a=Qr.length;o<a;o++){const c=Qr[o];c.instanceId=r,c.object=this,e.push(c)}Qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cu(new Float32Array(s*this.count),s,this.count,Vc,ii));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fa=new D,Md=new D,wd=new le;class es{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=fa.subVectors(n,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new Gi,Sd=new dt(.5,.5),to=new D;class Jc{constructor(t=new es,e=new es,n=new es,s=new es,r=new es,o=new es){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],x=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,d-f,m-p,T-y).normalize(),s[1].setComponents(l+o,d+f,m+p,T+y).normalize(),s[2].setComponents(l+a,d+h,m+v,T+x).normalize(),s[3].setComponents(l-a,d-h,m-v,T-x).normalize(),n)s[4].setComponents(c,u,g,_).normalize(),s[5].setComponents(l-c,d-u,m-g,T-_).normalize();else if(s[4].setComponents(l-c,d-u,m-g,T-_).normalize(),e===hi)s[5].setComponents(l+c,d+u,m+g,T+_).normalize();else if(e===wo)s[5].setComponents(c,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);const e=Sd.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lu extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fl=new _e,Ec=new Uo,eo=new Gi,no=new D;class Tr extends je{constructor(t=new De,e=new lu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;Fl.copy(s).invert(),Ec.copy(t.ray).applyMatrix4(Fl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=u,v=d;p<v;p++){const g=l.getX(p);no.fromBufferAttribute(h,g),kl(no,g,c,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,v=d;p<v;p++)no.fromBufferAttribute(h,p),kl(no,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function kl(i,t,e,n,s,r,o){const a=Ec.distanceSqToPoint(i);if(a<e){const c=new D;Ec.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class bd extends _n{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kc extends _n{constructor(t,e,n=Bi,s,r,o,a=Bn,c=Bn,l,f=wr,h=1){if(f!==wr&&f!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hu extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class On extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],d=[];let p=0;const v=[],g=n/2;let m=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function y(){const _=new D,T=new D;let M=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const S=[],b=C/r,P=b*(e-t)+t;for(let F=0;F<=s;F++){const W=F/s,B=W*c+a,U=Math.sin(B),X=Math.cos(B);T.x=P*U,T.y=-b*n+g,T.z=P*X,h.push(T.x,T.y,T.z),_.set(U,A,X).normalize(),u.push(_.x,_.y,_.z),d.push(W,1-b),S.push(p++)}v.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){const b=v[S][C],P=v[S+1][C],F=v[S+1][C+1],W=v[S][C+1];(t>0||S!==0)&&(f.push(b,P,W),M+=3),(e>0||S!==r-1)&&(f.push(P,F,W),M+=3)}l.addGroup(m,M,0),m+=M}function x(_){const T=p,M=new dt,A=new D;let C=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),p++;const P=p;for(let F=0;F<=s;F++){const B=F/s*c+a,U=Math.cos(B),X=Math.sin(B);A.x=S*X,A.y=g*b,A.z=S*U,h.push(A.x,A.y,A.z),u.push(0,b,0),M.x=U*.5+.5,M.y=X*.5*b+.5,d.push(M.x,M.y),p++}for(let F=0;F<s;F++){const W=T+F,B=P+F;_===!0?f.push(B,B+1,W):f.push(B+1,B,W),C+=3}l.addGroup(m,C,_===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fo extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new D,_=new D,T=new D;for(let M=0;M<e.length;M+=3)d(e[M+0],x),d(e[M+1],_),d(e[M+2],T),c(x,_,T,y)}function c(y,x,_,T){const M=T+1,A=[];for(let C=0;C<=M;C++){A[C]=[];const S=y.clone().lerp(_,C/M),b=x.clone().lerp(_,C/M),P=M-C;for(let F=0;F<=P;F++)F===0&&C===M?A[C][F]=S:A[C][F]=S.clone().lerp(b,F/P)}for(let C=0;C<M;C++)for(let S=0;S<2*(M-C)-1;S++){const b=Math.floor(S/2);S%2===0?(u(A[C][b+1]),u(A[C+1][b]),u(A[C][b])):(u(A[C][b+1]),u(A[C+1][b+1]),u(A[C+1][b]))}}function l(y){const x=new D;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function f(){const y=new D;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=g(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;o.push(_,1-T)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){const x=o[y+0],_=o[y+2],T=o[y+4],M=Math.max(x,_,T),A=Math.min(x,_,T);M>.9&&A<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){const y=new D,x=new D,_=new D,T=new D,M=new dt,A=new dt,C=new dt;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),T.copy(y).add(x).add(_).divideScalar(3);const P=g(T);v(M,b+0,y,P),v(A,b+2,x,P),v(C,b+4,_,P)}}function v(y,x,_,T){T<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.vertices,t.indices,t.radius,t.details)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const f=n[s],u=n[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,c=new _e;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ko extends fi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ed extends ko{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function $c(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const io=new D,da=new $c,pa=new $c,ma=new $c;class oi extends fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(io.subVectors(s[0],s[1]).add(s[0]),l=io);const h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(io.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=io),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),da.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,p,v,g),pa.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,p,v,g),ma.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(da.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),pa.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),ma.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(da.calc(c),pa.calc(c),ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Td(i,t){const e=1-i;return e*e*t}function Ad(i,t){return 2*(1-i)*i*t}function Cd(i,t){return i*i*t}function gr(i,t,e,n){return Td(i,t)+Ad(i,e)+Cd(i,n)}function Rd(i,t){const e=1-i;return e*e*e*t}function Pd(i,t){const e=1-i;return 3*e*e*i*t}function Ld(i,t){return 3*(1-i)*i*i*t}function Id(i,t){return i*i*i*t}function vr(i,t,e,n,s){return Rd(i,t)+Pd(i,e)+Ld(i,n)+Id(i,s)}class uu extends fi{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,s.x,r.x,o.x,a.x),vr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dd extends fi{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,s.x,r.x,o.x,a.x),vr(t,s.y,r.y,o.y,a.y),vr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fu extends fi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ud extends fi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends fi{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(t,s.x,r.x,o.x),gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends fi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(t,s.x,r.x,o.x),gr(t,s.y,r.y,o.y),gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qc extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(zl(a,c.x,l.x,f.x,h.x),zl(a,c.y,l.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var bo=Object.freeze({__proto__:null,ArcCurve:Ed,CatmullRomCurve3:oi,CubicBezierCurve:uu,CubicBezierCurve3:Dd,EllipseCurve:ko,LineCurve:fu,LineCurve3:Ud,QuadraticBezierCurve:du,QuadraticBezierCurve3:pu,SplineCurve:Qc});class Nd extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new bo[s.type]().fromJSON(s))}return this}}class Ol extends Nd{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fu(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new du(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new uu(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Qc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new ko(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tl extends Ol{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ol().fromJSON(s))}return this}}function Fd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=mu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Hd(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let f=-1/0,h=-1/0;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<a&&(a=d),p<c&&(c=p),d>f&&(f=d),p>h&&(h=p)}l=Math.max(f-a,h-c),l=l!==0?32767/l:0}return Ar(r,o,e,a,c,l,0),o}function mu(i,t,e,n,s){let r;if(s===$d(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bl(o/n|0,i[o],i[o+1],r);return r&&Xs(r,r.next)&&(Rr(r),r=r.next),r}function cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xs(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?zd(i,n,s,r):kd(i)){t.push(c.i,i.i,l.i),Rr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Od(cs(i),t),Ar(i,t,e,n,s,r,2)):o===2&&Bd(i,t,e,n,s,r):Ar(cs(i),t,e,n,s,r,1);break}}}function kd(i){const t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,f=Math.min(s,r,o),h=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&or(s,a,r,c,o,l,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function zd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,u=o.y,d=Math.min(a,c,l),p=Math.min(f,h,u),v=Math.max(a,c,l),g=Math.max(f,h,u),m=Tc(d,p,t,e,n),y=Tc(v,g,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=m&&_&&_.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&or(a,f,c,h,l,u,x.x,x.y)&&Ve(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&or(a,f,c,h,l,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&or(a,f,c,h,l,u,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&or(a,f,c,h,l,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Od(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Xs(n,s)&&vu(n,e,e.next,s)&&Cr(n,s)&&Cr(s,n)&&(t.push(n.i,e.i,s.i),Rr(e),Rr(e.next),e=i=s),e=e.next}while(e!==i);return cs(e)}function Bd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zd(o,a)){let c=xu(o,a);o=cs(o,o.next),c=cs(c,c.next),Ar(o,t,e,n,s,r,0),Ar(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=mu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(jd(l))}s.sort(Vd);for(let r=0;r<s.length;r++)e=Gd(s[r],e);return e}function Vd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gd(i,t){const e=Wd(i,t);if(!e)return t;const n=xu(e,i);return cs(n,n.next),cs(e,e.next)}function Wd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Xs(i,e))return e;do{if(Xs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&gu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Cr(e,i)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&Xd(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function Xd(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function qd(i,t,e,n){let s=i;do s.z===0&&(s.z=Tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yd(s)}function Yd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function or(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&gu(i,t,e,n,s,r,o,a)}function Zd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jd(i,t)&&(Cr(i,t)&&Cr(t,i)&&Kd(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Xs(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xs(i,t){return i.x===t.x&&i.y===t.y}function vu(i,t,e,n){const s=ro(Ve(i,t,e)),r=ro(Ve(i,t,n)),o=ro(Ve(e,n,i)),a=ro(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&so(i,e,t)||r===0&&so(i,n,t)||o===0&&so(e,i,n)||a===0&&so(e,t,n))}function so(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ro(i){return i>0?1:i<0?-1:0}function Jd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Cr(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Kd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xu(i,t){const e=Ac(i.i,i.x,i.y),n=Ac(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bl(i,t,e,n){const s=Ac(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $d(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Qd{static triangulate(t,e,n=2){return Fd(t,e,n)}}class Ls{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ls.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Hl(t),Vl(n,t);let o=t.length;e.forEach(Hl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Vl(n,e[c]);const a=Qd.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Hl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class zo extends De{constructor(t=new tl([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:tp;let x,_=!1,T,M,A,C;m&&(x=m.getSpacedPoints(f),_=!0,u=!1,T=m.computeFrenetFrames(f,!1),M=new D,A=new D,C=new D),u||(g=0,d=0,p=0,v=0);const S=a.extractPoints(l);let b=S.shape;const P=S.holes;if(!Ls.isClockWise(b)){b=b.reverse();for(let ht=0,at=P.length;ht<at;ht++){const it=P[ht];Ls.isClockWise(it)&&(P[ht]=it.reverse())}}function W(ht){const it=10000000000000001e-36;let Y=ht[0];for(let xt=1;xt<=ht.length;xt++){const st=xt%ht.length,_t=ht[st],Vt=_t.x-Y.x,Xt=_t.y-Y.y,R=Vt*Vt+Xt*Xt,w=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(Y.x),Math.abs(Y.y)),k=it*w*w;if(R<=k){ht.splice(st,1),xt--;continue}Y=_t}}W(b),P.forEach(W);const B=P.length,U=b;for(let ht=0;ht<B;ht++){const at=P[ht];b=b.concat(at)}function X(ht,at,it){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(at,it)}const G=b.length;function V(ht,at,it){let Y,xt,st;const _t=ht.x-at.x,Vt=ht.y-at.y,Xt=it.x-ht.x,R=it.y-ht.y,w=_t*_t+Vt*Vt,k=_t*R-Vt*Xt;if(Math.abs(k)>Number.EPSILON){const K=Math.sqrt(w),ut=Math.sqrt(Xt*Xt+R*R),Q=at.x-Vt/K,Pt=at.y+_t/K,bt=it.x-R/ut,Nt=it.y+Xt/ut,Et=((bt-Q)*R-(Nt-Pt)*Xt)/(_t*R-Vt*Xt);Y=Q+_t*Et-ht.x,xt=Pt+Vt*Et-ht.y;const pt=Y*Y+xt*xt;if(pt<=2)return new dt(Y,xt);st=Math.sqrt(pt/2)}else{let K=!1;_t>Number.EPSILON?Xt>Number.EPSILON&&(K=!0):_t<-Number.EPSILON?Xt<-Number.EPSILON&&(K=!0):Math.sign(Vt)===Math.sign(R)&&(K=!0),K?(Y=-Vt,xt=_t,st=Math.sqrt(w)):(Y=_t,xt=Vt,st=Math.sqrt(w/2))}return new dt(Y/st,xt/st)}const nt=[];for(let ht=0,at=U.length,it=at-1,Y=ht+1;ht<at;ht++,it++,Y++)it===at&&(it=0),Y===at&&(Y=0),nt[ht]=V(U[ht],U[it],U[Y]);const rt=[];let St,It=nt.concat();for(let ht=0,at=B;ht<at;ht++){const it=P[ht];St=[];for(let Y=0,xt=it.length,st=xt-1,_t=Y+1;Y<xt;Y++,st++,_t++)st===xt&&(st=0),_t===xt&&(_t=0),St[Y]=V(it[Y],it[st],it[_t]);rt.push(St),It=It.concat(St)}let Zt;if(g===0)Zt=Ls.triangulateShape(U,P);else{const ht=[],at=[];for(let it=0;it<g;it++){const Y=it/g,xt=d*Math.cos(Y*Math.PI/2),st=p*Math.sin(Y*Math.PI/2)+v;for(let _t=0,Vt=U.length;_t<Vt;_t++){const Xt=X(U[_t],nt[_t],st);Rt(Xt.x,Xt.y,-xt),Y===0&&ht.push(Xt)}for(let _t=0,Vt=B;_t<Vt;_t++){const Xt=P[_t];St=rt[_t];const R=[];for(let w=0,k=Xt.length;w<k;w++){const K=X(Xt[w],St[w],st);Rt(K.x,K.y,-xt),Y===0&&R.push(K)}Y===0&&at.push(R)}}Zt=Ls.triangulateShape(ht,at)}const Wt=Zt.length,oe=p+v;for(let ht=0;ht<G;ht++){const at=u?X(b[ht],It[ht],oe):b[ht];_?(A.copy(T.normals[0]).multiplyScalar(at.x),M.copy(T.binormals[0]).multiplyScalar(at.y),C.copy(x[0]).add(A).add(M),Rt(C.x,C.y,C.z)):Rt(at.x,at.y,0)}for(let ht=1;ht<=f;ht++)for(let at=0;at<G;at++){const it=u?X(b[at],It[at],oe):b[at];_?(A.copy(T.normals[ht]).multiplyScalar(it.x),M.copy(T.binormals[ht]).multiplyScalar(it.y),C.copy(x[ht]).add(A).add(M),Rt(C.x,C.y,C.z)):Rt(it.x,it.y,h/f*ht)}for(let ht=g-1;ht>=0;ht--){const at=ht/g,it=d*Math.cos(at*Math.PI/2),Y=p*Math.sin(at*Math.PI/2)+v;for(let xt=0,st=U.length;xt<st;xt++){const _t=X(U[xt],nt[xt],Y);Rt(_t.x,_t.y,h+it)}for(let xt=0,st=P.length;xt<st;xt++){const _t=P[xt];St=rt[xt];for(let Vt=0,Xt=_t.length;Vt<Xt;Vt++){const R=X(_t[Vt],St[Vt],Y);_?Rt(R.x,R.y+x[f-1].y,x[f-1].x+it):Rt(R.x,R.y,h+it)}}}$(),tt();function $(){const ht=s.length/3;if(u){let at=0,it=G*at;for(let Y=0;Y<Wt;Y++){const xt=Zt[Y];Lt(xt[2]+it,xt[1]+it,xt[0]+it)}at=f+g*2,it=G*at;for(let Y=0;Y<Wt;Y++){const xt=Zt[Y];Lt(xt[0]+it,xt[1]+it,xt[2]+it)}}else{for(let at=0;at<Wt;at++){const it=Zt[at];Lt(it[2],it[1],it[0])}for(let at=0;at<Wt;at++){const it=Zt[at];Lt(it[0]+G*f,it[1]+G*f,it[2]+G*f)}}n.addGroup(ht,s.length/3-ht,0)}function tt(){const ht=s.length/3;let at=0;gt(U,at),at+=U.length;for(let it=0,Y=P.length;it<Y;it++){const xt=P[it];gt(xt,at),at+=xt.length}n.addGroup(ht,s.length/3-ht,1)}function gt(ht,at){let it=ht.length;for(;--it>=0;){const Y=it;let xt=it-1;xt<0&&(xt=ht.length-1);for(let st=0,_t=f+g*2;st<_t;st++){const Vt=G*st,Xt=G*(st+1),R=at+Y+Vt,w=at+xt+Vt,k=at+xt+Xt,K=at+Y+Xt;zt(R,w,k,K)}}}function Rt(ht,at,it){c.push(ht),c.push(at),c.push(it)}function Lt(ht,at,it){pe(ht),pe(at),pe(it);const Y=s.length/3,xt=y.generateTopUV(n,s,Y-3,Y-2,Y-1);I(xt[0]),I(xt[1]),I(xt[2])}function zt(ht,at,it,Y){pe(ht),pe(at),pe(Y),pe(at),pe(it),pe(Y);const xt=s.length/3,st=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);I(st[0]),I(st[1]),I(st[3]),I(st[1]),I(st[2]),I(st[3])}function pe(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function I(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ep(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bo[s.type]().fromJSON(s)),new zo(n,t.options)}}const tp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],f=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,f)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],h=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-h),new dt(u,1-p),new dt(v,1-m)]:[new dt(a,1-c),new dt(f,1-h),new dt(d,1-p),new dt(g,1-m)]}};function ep(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class qn extends Fo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qn(t.radius,t.detail)}}class js extends De{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/e,h=new D,u=new dt,d=new D,p=new D,v=new D;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){const x=n+y*f*s,_=Math.sin(x),T=Math.cos(x);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*_,h.y=t[M].y,h.z=t[M].x*T,o.push(h.x,h.y,h.z),u.x=y/e,u.y=M/(t.length-1),a.push(u.x,u.y);const A=c[3*M+0]*_,C=c[3*M+1],S=c[3*M+0]*T;l.push(A,C,S)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,T=_,M=_+t.length,A=_+t.length+1,C=_+1;r.push(T,M,C),r.push(A,C,M)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.points,t.segments,t.phiStart,t.phiLength)}}class Ur extends Fo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ur(t.radius,t.detail)}}class Je extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,h=t/a,u=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<f;m++){const y=m*u-o;for(let x=0;x<l;x++){const _=x*h-r;p.push(_,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const x=y+l*m,_=y+l*(m+1),T=y+1+l*(m+1),M=y+1+l*m;d.push(x,_,M),d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.width,t.height,t.widthSegments,t.heightSegments)}}class wi extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],h=new D,u=new D,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const M=T/e;h.x=-t*Math.cos(s+M*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+M*r)*Math.sin(o+x*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(M+_,1-x),y.push(l++)}f.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=f[m][y+1],_=f[m][y],T=f[m+1][y],M=f[m+1][y+1];(m!==0||o>0)&&d.push(x,_,M),(m!==n-1||c<Math.PI)&&d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zn extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],f=new D,h=new D,u=new D;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(v,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class hs extends De{constructor(t=new pu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new dt;let f=new D;const h=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),m()}function g(x){f=t.getPointAt(x/e,f);const _=o.normals[x],T=o.binormals[x];for(let M=0;M<=s;M++){const A=M/s*Math.PI*2,C=Math.sin(A),S=-Math.cos(A);c.x=S*_.x+C*T.x,c.y=S*_.y+C*T.y,c.z=S*_.z+C*T.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const T=(s+1)*(x-1)+(_-1),M=(s+1)*x+(_-1),A=(s+1)*x+_,C=(s+1)*(x-1)+_;p.push(T,M,C),p.push(M,A,C)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)l.x=x/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new hs(new bo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ln extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _u extends Wi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new re(16777215),this.specular=new re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Eo extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class np extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ip extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class el extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yu extends el{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new _e,Gl=new D,Wl=new D;class Mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jc,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gl),Wl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wl),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xl=new _e,nr=new D,va=new D;class sp extends Mu{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),s.makeTranslation(-nr.x,-nr.y,-nr.z),Xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,n.coordinateSystem,n.reversedDepth)}}class ql extends el{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class nl extends su{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rp extends Mu{constructor(){super(new nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class To extends el{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new rp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wu extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class op extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Yl=new _e;class ap{constructor(t,e,n=0,s=1/0){this.ray=new Uo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new jc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yl),this}intersectObject(t,e=!0,n=[]){return Cc(t,this,n,e),n.sort(jl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Cc(t[s],this,n,e);return n.sort(jl),n}}function jl(i,t){return i.distance-t.distance}function Cc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Cc(r[o],t,e,!0)}}function Zl(i,t,e,n){const s=cp(n);switch(e){case jh:return i*t;case Vc:return i*t/s.components*s.byteLength;case Gc:return i*t/s.components*s.byteLength;case Jh:return i*t*2/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case Zh:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Xc:return i*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case go:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case _c:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cp(i){switch(i){case ui:case Wh:return{byteLength:1,components:1};case yr:case Xh:case Dr:return{byteLength:2,components:1};case Bc:case Hc:return{byteLength:2,components:4};case Bi:case Oc:case ii:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);function Su(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lp(i){const t=new WeakMap;function e(a,c){const l=a.array,f=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const f=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){const p=h[u],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Up=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Np=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,n0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,c0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,l0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,j0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Um=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Hm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ue={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:fp,alphamap_pars_fragment:dp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:vp,batching_pars_vertex:xp,batching_vertex:_p,begin_vertex:yp,beginnormal_vertex:Mp,bsdfs:wp,iridescence_fragment:Sp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Cp,color_fragment:Rp,color_pars_fragment:Pp,color_pars_vertex:Lp,color_vertex:Ip,common:Dp,cube_uv_reflection_fragment:Up,defaultnormal_vertex:Np,displacementmap_pars_vertex:Fp,displacementmap_vertex:kp,emissivemap_fragment:zp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:Hp,envmap_fragment:Vp,envmap_common_pars_fragment:Gp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:n0,envmap_vertex:qp,fog_vertex:Yp,fog_pars_vertex:jp,fog_fragment:Zp,fog_pars_fragment:Jp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:$p,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:o0,lights_physical_fragment:a0,lights_physical_pars_fragment:c0,lights_fragment_begin:l0,lights_fragment_maps:h0,lights_fragment_end:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:v0,map_particle_fragment:x0,map_particle_pars_fragment:_0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:M0,morphinstance_vertex:w0,morphcolor_vertex:S0,morphnormal_vertex:b0,morphtarget_pars_vertex:E0,morphtarget_vertex:T0,normal_fragment_begin:A0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:F0,opaque_fragment:k0,packing:z0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:H0,dithering_pars_fragment:V0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:j0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:$0,specularmap_fragment:Q0,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:om,uv_vertex:am,worldpos_vertex:cm,background_vert:lm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:fm,cube_vert:dm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:vm,distanceRGBA_frag:xm,equirect_vert:_m,equirect_frag:ym,linedashed_vert:Mm,linedashed_frag:wm,meshbasic_vert:Sm,meshbasic_frag:bm,meshlambert_vert:Em,meshlambert_frag:Tm,meshmatcap_vert:Am,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Pm,meshphong_vert:Lm,meshphong_frag:Im,meshphysical_vert:Dm,meshphysical_frag:Um,meshtoon_vert:Nm,meshtoon_frag:Fm,points_vert:km,points_frag:zm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:Hm,sprite_frag:Vm},Ut={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ci={basic:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:En([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:En([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:En([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:En([Ut.points,Ut.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:En([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:En([Ut.common,Ut.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:En([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:En([Ut.sprite,Ut.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:En([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:En([Ut.lights,Ut.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};ci.physical={uniforms:En([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const oo={r:0,b:0,g:0},Zi=new Tn,Gm=new _e;function Wm(i,t,e,n,s,r,o){const a=new re(0);let c=r===!0?0:1,l,f,h=null,u=0,d=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const T=p(x);T===null?m(a,c):T&&T.isColor&&(m(T,1),_=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,_){const T=p(_);T&&(T.isCubeTexture||T.mapping===Io)?(f===void 0&&(f=new ie(new Si(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Gs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Zi.copy(_.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(Zi)),f.material.toneMapped=ye.getTransfer(T.colorSpace)!==Re,(h!==T||u!==T.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ie(new Je(2,2),new Te({name:"BackgroundMaterial",uniforms:Gs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ye.getTransfer(T.colorSpace)!==Re,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(oo,iu(i)),n.buffers.color.setClear(oo.r,oo.g,oo.b,_,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:g,dispose:y}}function Xm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(b,P,F,W,B){let U=!1;const X=h(W,F,P);r!==X&&(r=X,l(r.object)),U=d(b,W,F,B),U&&p(b,W,F,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(b,P,F,W),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function h(b,P,F){const W=F.wireframe===!0;let B=n[b.id];B===void 0&&(B={},n[b.id]=B);let U=B[P.id];U===void 0&&(U={},B[P.id]=U);let X=U[W];return X===void 0&&(X=u(c()),U[W]=X),X}function u(b){const P=[],F=[],W=[];for(let B=0;B<e;B++)P[B]=0,F[B]=0,W[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:W,object:b,attributes:{},index:null}}function d(b,P,F,W){const B=r.attributes,U=P.attributes;let X=0;const G=F.getAttributes();for(const V in G)if(G[V].location>=0){const rt=B[V];let St=U[V];if(St===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(St=b.instanceColor)),rt===void 0||rt.attribute!==St||St&&rt.data!==St.data)return!0;X++}return r.attributesNum!==X||r.index!==W}function p(b,P,F,W){const B={},U=P.attributes;let X=0;const G=F.getAttributes();for(const V in G)if(G[V].location>=0){let rt=U[V];rt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));const St={};St.attribute=rt,rt&&rt.data&&(St.data=rt.data),B[V]=St,X++}r.attributes=B,r.attributesNum=X,r.index=W}function v(){const b=r.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function g(b){m(b,0)}function m(b,P){const F=r.newAttributes,W=r.enabledAttributes,B=r.attributeDivisors;F[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),B[b]!==P&&(i.vertexAttribDivisor(b,P),B[b]=P)}function y(){const b=r.newAttributes,P=r.enabledAttributes;for(let F=0,W=P.length;F<W;F++)P[F]!==b[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function x(b,P,F,W,B,U,X){X===!0?i.vertexAttribIPointer(b,P,F,B,U):i.vertexAttribPointer(b,P,F,W,B,U)}function _(b,P,F,W){v();const B=W.attributes,U=F.getAttributes(),X=P.defaultAttributeValues;for(const G in U){const V=U[G];if(V.location>=0){let nt=B[G];if(nt===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),nt!==void 0){const rt=nt.normalized,St=nt.itemSize,It=t.get(nt);if(It===void 0)continue;const Zt=It.buffer,Wt=It.type,oe=It.bytesPerElement,$=Wt===i.INT||Wt===i.UNSIGNED_INT||nt.gpuType===Oc;if(nt.isInterleavedBufferAttribute){const tt=nt.data,gt=tt.stride,Rt=nt.offset;if(tt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<V.locationSize;Lt++)m(V.location+Lt,tt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)g(V.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Lt=0;Lt<V.locationSize;Lt++)x(V.location+Lt,St/V.locationSize,Wt,rt,gt*oe,(Rt+St/V.locationSize*Lt)*oe,$)}else{if(nt.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)m(V.location+tt,nt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let tt=0;tt<V.locationSize;tt++)g(V.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let tt=0;tt<V.locationSize;tt++)x(V.location+tt,St/V.locationSize,Wt,rt,St*oe,St/V.locationSize*tt*oe,$)}}else if(X!==void 0){const rt=X[G];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(V.location,rt);break;case 3:i.vertexAttrib3fv(V.location,rt);break;case 4:i.vertexAttrib4fv(V.location,rt);break;default:i.vertexAttrib1fv(V.location,rt)}}}}y()}function T(){C();for(const b in n){const P=n[b];for(const F in P){const W=P[F];for(const B in W)f(W[B].object),delete W[B];delete P[F]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const F in P){const W=P[F];for(const B in W)f(W[B].object),delete W[B];delete P[F]}delete n[b.id]}function A(b){for(const P in n){const F=n[P];if(F[b.id]===void 0)continue;const W=F[b.id];for(const B in W)f(W[B].object),delete W[B];delete F[b.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function qm(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),e.update(f,n,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];e.update(d,n,1)}function c(l,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=f[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ui&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ii&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:M}}function jm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new es,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):l();else{const y=r?0:n,x=y*4;let _=m.clippingState||null;c.value=_,_=f(p,u,x,d);for(let T=0;T!==x;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Zm(i){let t=new WeakMap;function e(o,a){return a===Ya?o.mapping=Bs:a===ja&&(o.mapping=Hs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ya||a===ja)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new au(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Is=4,Jl=[.125,.215,.35,.446,.526,.582],ss=20,xa=new nl,Kl=new re;let _a=null,ya=0,Ma=0,wa=!1;const ns=(1+Math.sqrt(5))/2,As=1/ns,$l=[new D(-ns,As,0),new D(ns,As,0),new D(-As,0,ns),new D(As,0,ns),new D(0,ns,-As),new D(0,ns,As),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Jm=new D;class Ql{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Jm}=r;_a=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_a,ya,Ma),this._renderer.xr.enabled=wa,t.scissorTest=!1,ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_a=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:li,minFilter:li,generateMipmaps:!1,type:Dr,format:Yn,colorSpace:Vs,depthBuffer:!1},s=th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(r)),this._blurMaterial=$m(r,t,e)}return s}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,n,s,r){const c=new Pn(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Kl),h.toneMapping=ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new si({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new ie(new Si,v);let m=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,m=!0):(v.color.copy(Kl),m=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[x]));const T=this._cubeSize;ao(s,_*T,x>2?T:0,T,T),h.setRenderTarget(s),m&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Bs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ao(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,xa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$l[(s-r-1)%$l.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new ie(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ss-1),v=r/p,g=isFinite(r)?1+Math.floor(f*v):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);const m=[];let y=0;for(let A=0;A<ss;++A){const C=A/v,S=Math.exp(-C*C/2);m.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;const _=this._sizeLods[s],T=3*_*(s>x-Is?s-x+Is:0),M=4*(this._cubeSize-_);ao(e,T,M,3*_,2*_),c.setRenderTarget(e),c.render(h,xa)}}function Km(i){const t=[],e=[],n=[];let s=i;const r=i-Is+1+Jl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Is?c=Jl[o-i+Is-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),x=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let M=0;M<d;M++){const A=M%3*2/3-1,C=M>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(S,v*p*M),x.set(u,g*p*M);const b=[M,M,M,M,M,M];_.set(b,m*p*M)}const T=new De;T.setAttribute("position",new yn(y,v)),T.setAttribute("uv",new yn(x,g)),T.setAttribute("faceIndex",new yn(_,m)),t.push(T),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function th(i,t,e){const n=new Hi(i,t,e);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ao(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $m(i,t,e){const n=new Float32Array(ss),s=new D(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function eh(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function nh(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function il(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ya||c===ja,f=c===Bs||c===Hs;if(l||f){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ql(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Ql(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function tg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function eg(i,t,e,n){const s={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(h){const u=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let x=0,_=y.length;x<_;x+=3){const T=y[x+0],M=y[x+1],A=y[x+2];u.push(T,M,M,A,A,T)}}else if(p!==void 0){const y=p.array;v=p.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const T=x+0,M=x+1,A=x+2;u.push(T,M,M,A,A,T)}}else return;const g=new($h(u)?nu:eu)(u,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function ng(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function f(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function h(u,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function ig(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,t,e){const n=new WeakMap,s=new Pe;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let T=a.attributes.position.count*_,M=1;T>t.maxTextureSize&&(M=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*M*4*h),C=new Qh(A,T,M,h);C.type=ii,C.needsUpdate=!0;const S=_*4;for(let P=0;P<h;P++){const F=m[P],W=y[P],B=x[P],U=T*M*4*P;for(let X=0;X<F.count;X++){const G=X*S;p===!0&&(s.fromBufferAttribute(F,X),A[U+G+0]=s.x,A[U+G+1]=s.y,A[U+G+2]=s.z,A[U+G+3]=0),v===!0&&(s.fromBufferAttribute(W,X),A[U+G+4]=s.x,A[U+G+5]=s.y,A[U+G+6]=s.z,A[U+G+7]=0),g===!0&&(s.fromBufferAttribute(B,X),A[U+G+8]=s.x,A[U+G+9]=s.y,A[U+G+10]=s.z,A[U+G+11]=B.itemSize===4?s.w:1)}}u={count:h,texture:C,size:new dt(T,M)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const bu=new _n,ih=new Kc(1,1),Eu=new Qh,Tu=new id,Au=new ou,sh=[],rh=[],oh=new Float32Array(16),ah=new Float32Array(9),ch=new Float32Array(4);function Zs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oo(i,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function og(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function hg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),$e(e,n)}}function ug(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),$e(e,n)}}function fg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;oh.set(n),i.uniformMatrix4fv(this.addr,!1,oh),$e(e,n)}}function dg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ih.compareFunction=Kh,r=ih):r=bu,e.setTexture2D(t||r,s)}function wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tu,s)}function Sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Au,s)}function bg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eu,s)}function Eg(i){switch(i){case 5126:return og;case 35664:return ag;case 35665:return cg;case 35666:return lg;case 35674:return hg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return dg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return xg;case 36295:return _g;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return bg}}function Tg(i,t){i.uniform1fv(this.addr,t)}function Ag(i,t){const e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function Cg(i,t){const e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function Rg(i,t){const e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function Pg(i,t){const e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lg(i,t){const e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ig(i,t){const e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dg(i,t){i.uniform1iv(this.addr,t)}function Ug(i,t){i.uniform2iv(this.addr,t)}function Ng(i,t){i.uniform3iv(this.addr,t)}function Fg(i,t){i.uniform4iv(this.addr,t)}function kg(i,t){i.uniform1uiv(this.addr,t)}function zg(i,t){i.uniform2uiv(this.addr,t)}function Og(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function Hg(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bu,r[o])}function Vg(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tu,r[o])}function Gg(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Au,r[o])}function Wg(i,t,e){const n=this.cache,s=t.length,r=Oo(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Eu,r[o])}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Lg;case 35676:return Ig;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return kg;case 36294:return zg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}class qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Eg(e.type)}}class Yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xg(e.type)}}class jg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function lh(i,t){i.seq.push(t),i.map[t.id]=t}function Zg(i,t,e){const n=i.name,s=n.length;for(Sa.lastIndex=0;;){const r=Sa.exec(n),o=Sa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lh(e,l===void 0?new qg(a,i,t):new Yg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new jg(a),lh(e,h)),e=h}}}class xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Zg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function hh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jg=37297;let Kg=0;function $g(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const uh=new le;function Qg(i){ye._getMatrix(uh,ye.workingColorSpace,i);const t=`mat3( ${uh.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Mo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$g(i.getShaderSource(t),a)}else return r}function t1(i,t){const e=Qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e1(i,t){let e;switch(t){case gf:e="Linear";break;case vf:e="Reinhard";break;case xf:e="Cineon";break;case _f:e="ACESFilmic";break;case Mf:e="AgX";break;case wf:e="Neutral";break;case yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const co=new D;function n1(){ye.getLuminanceCoefficients(co);const i=co.x.toFixed(4),t=co.y.toFixed(4),e=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function s1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ar(i){return i!==""}function dh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(o1,c1)}const a1=new Map;function c1(i,t){let e=ue[t];if(e===void 0){const n=a1.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}const l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(l1,h1)}function h1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function u1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function f1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case Hs:t="ENVMAP_TYPE_CUBE";break;case Io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hs&&(t="ENVMAP_MODE_REFRACTION"),t}function p1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lo:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case mf:t="ENVMAP_BLENDING_ADD";break}return t}function m1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=u1(e),l=f1(e),f=d1(e),h=p1(e),u=m1(e),d=i1(e),p=s1(r),v=s.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ar).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ar).join(`
`),m.length>0&&(m+=`
`)):(g=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),m=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ue.tonemapping_pars_fragment:"",e.toneMapping!==ki?e1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,t1("linearToOutputTexel",e.outputColorSpace),n1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),o=Rc(o),o=dh(o,e),o=ph(o,e),a=Rc(a),a=dh(a,e),a=ph(a,e),o=mh(o),a=mh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+g+o,_=y+m+a,T=hh(s,s.VERTEX_SHADER,x),M=hh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,M),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v)||"",W=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(M)||"",U=F.trim(),X=W.trim(),G=B.trim();let V=!0,nt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,M);else{const rt=fh(s,T,"vertex"),St=fh(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+rt+`
`+St)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(X===""||G==="")&&(nt=!1);nt&&(P.diagnostics={runnable:V,programLog:U,vertexShader:{log:X,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(T),s.deleteShader(M),C=new xo(s,v),S=r1(s,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Jg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=M,this}let v1=0;class x1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _1(t),e.set(t,n)),n}}class _1{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}}function y1(i,t,e,n,s,r,o){const a=new jc,c=new x1,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,P,F,W){const B=F.fog,U=W.geometry,X=S.isMeshStandardMaterial?F.environment:null,G=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),V=G&&G.mapping===Io?G.image.height:null,nt=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const rt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,St=rt!==void 0?rt.length:0;let It=0;U.morphAttributes.position!==void 0&&(It=1),U.morphAttributes.normal!==void 0&&(It=2),U.morphAttributes.color!==void 0&&(It=3);let Zt,Wt,oe,$;if(nt){const ne=ci[nt];Zt=ne.vertexShader,Wt=ne.fragmentShader}else Zt=S.vertexShader,Wt=S.fragmentShader,c.update(S),oe=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const tt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Rt=W.isInstancedMesh===!0,Lt=W.isBatchedMesh===!0,zt=!!S.map,pe=!!S.matcap,I=!!G,ht=!!S.aoMap,at=!!S.lightMap,it=!!S.bumpMap,Y=!!S.normalMap,xt=!!S.displacementMap,st=!!S.emissiveMap,_t=!!S.metalnessMap,Vt=!!S.roughnessMap,Xt=S.anisotropy>0,R=S.clearcoat>0,w=S.dispersion>0,k=S.iridescence>0,K=S.sheen>0,ut=S.transmission>0,Q=Xt&&!!S.anisotropyMap,Pt=R&&!!S.clearcoatMap,bt=R&&!!S.clearcoatNormalMap,Nt=R&&!!S.clearcoatRoughnessMap,Et=k&&!!S.iridescenceMap,pt=k&&!!S.iridescenceThicknessMap,Tt=K&&!!S.sheenColorMap,kt=K&&!!S.sheenRoughnessMap,yt=!!S.specularMap,Mt=!!S.specularColorMap,Bt=!!S.specularIntensityMap,N=ut&&!!S.transmissionMap,mt=ut&&!!S.thicknessMap,ft=!!S.gradientMap,Dt=!!S.alphaMap,vt=S.alphaTest>0,ct=!!S.alphaHash,Ot=!!S.extensions;let qt=ki;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(qt=i.toneMapping);const xe={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Zt,fragmentShader:Wt,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&W._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&W.instanceColor!==null,instancingMorph:Rt&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Vs,alphaToCoverage:!!S.alphaToCoverage,map:zt,matcap:pe,envMap:I,envMapMode:I&&G.mapping,envMapCubeUVHeight:V,aoMap:ht,lightMap:at,bumpMap:it,normalMap:Y,displacementMap:u&&xt,emissiveMap:st,normalMapObjectSpace:Y&&S.normalMapType===Tf,normalMapTangentSpace:Y&&S.normalMapType===Do,metalnessMap:_t,roughnessMap:Vt,anisotropy:Xt,anisotropyMap:Q,clearcoat:R,clearcoatMap:Pt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Nt,dispersion:w,iridescence:k,iridescenceMap:Et,iridescenceThicknessMap:pt,sheen:K,sheenColorMap:Tt,sheenRoughnessMap:kt,specularMap:yt,specularColorMap:Mt,specularIntensityMap:Bt,transmission:ut,transmissionMap:N,thicknessMap:mt,gradientMap:ft,opaque:S.transparent===!1&&S.blending===Ds&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:vt,alphaHash:ct,combine:S.combine,mapUv:zt&&v(S.map.channel),aoMapUv:ht&&v(S.aoMap.channel),lightMapUv:at&&v(S.lightMap.channel),bumpMapUv:it&&v(S.bumpMap.channel),normalMapUv:Y&&v(S.normalMap.channel),displacementMapUv:xt&&v(S.displacementMap.channel),emissiveMapUv:st&&v(S.emissiveMap.channel),metalnessMapUv:_t&&v(S.metalnessMap.channel),roughnessMapUv:Vt&&v(S.roughnessMap.channel),anisotropyMapUv:Q&&v(S.anisotropyMap.channel),clearcoatMapUv:Pt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:bt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(S.sheenRoughnessMap.channel),specularMapUv:yt&&v(S.specularMap.channel),specularColorMapUv:Mt&&v(S.specularColorMap.channel),specularIntensityMapUv:Bt&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:mt&&v(S.thicknessMap.channel),alphaMapUv:Dt&&v(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Y||Xt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!U.attributes.uv&&(zt||Dt),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:gt,skinning:W.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:It,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:zt&&S.map.isVideoTexture===!0&&ye.getTransfer(S.map.colorSpace)===Re,decodeVideoTextureEmissive:st&&S.emissiveMap.isVideoTexture===!0&&ye.getTransfer(S.emissiveMap.colorSpace)===Re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===xn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(b,S),x(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=p[S.type];let P;if(b){const F=ci[b];P=gd.clone(F.uniforms)}else P=S.uniforms;return P}function T(S,b){let P;for(let F=0,W=f.length;F<W;F++){const B=f[F];if(B.cacheKey===b){P=B,++P.usedTimes;break}}return P===void 0&&(P=new g1(i,b,S,r),f.push(P)),P}function M(S){if(--S.usedTimes===0){const b=f.indexOf(S);f[b]=f[f.length-1],f.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:f,dispose:C}}function M1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,u,d,p,v,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function a(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||w1),n.length>1&&n.sort(u||vh),s.length>1&&s.sort(u||vh)}function f(){for(let h=t,u=i.length;h<u;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function S1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new xh,i.set(n,[o])):s>=r.length?(o=new xh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function b1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new re};break;case"SpotLight":e={position:new D,direction:new D,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function E1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let T1=0;function A1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C1(i){const t=new b1,e=E1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new _e,o=new _e;function a(l){let f=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,x=0,_=0,T=0,M=0,A=0;l.sort(A1);for(let S=0,b=l.length;S<b;S++){const P=l[S],F=P.color,W=P.intensity,B=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=F.r*W,h+=F.g*W,u+=F.b*W;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],W);A++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=X,d++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(F).multiplyScalar(W),X.distance=B,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;const G=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,G.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[v]=G.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=U,_++}v++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(F).multiplyScalar(W),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=X,g++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const G=P.shadow,V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=P.shadow.matrix,x++}n.point[p]=X,p++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(W),X.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[m]=X,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=A,n.version=T1++)}function c(l,f){let h=0,u=0,d=0,p=0,v=0;const g=f.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const x=l[m];if(x.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function _h(i){const t=new C1(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function R1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new _h(i),t.set(s,[a])):r>=o.length?(a=new _h(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function I1(i,t,e){let n=new Jc;const s=new dt,r=new dt,o=new Pe,a=new np({depthPacking:Ef}),c=new ip,l={},f=e.maxTextureSize,h={[Oi]:xn,[xn]:Oi,[Oe]:Oe},u=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:P1,fragmentShader:L1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new De;p.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ie(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let m=this.type;this.render=function(M,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Fi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const W=m!==_i&&this.type===_i,B=m===_i&&this.type!==_i;for(let U=0,X=M.length;U<X;U++){const G=M[U],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const nt=V.getFrameExtents();if(s.multiply(nt),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/nt.x),s.x=r.x*nt.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/nt.y),s.y=r.y*nt.y,V.mapSize.y=r.y)),V.map===null||W===!0||B===!0){const St=this.type!==_i?{minFilter:Bn,magFilter:Bn}:{};V.map!==null&&V.map.dispose(),V.map=new Hi(s.x,s.y,St),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const rt=V.getViewportCount();for(let St=0;St<rt;St++){const It=V.getViewport(St);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),F.viewport(o),V.updateMatrices(G,St),n=V.getFrustum(),_(A,C,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===_i&&y(V,C),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,P)};function y(M,A){const C=t.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Hi(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,C,u,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,C,d,v,null)}function x(M,A,C,S){let b=null;const P=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)b=P;else if(b=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=b.uuid,W=A.uuid;let B=l[F];B===void 0&&(B={},l[F]=B);let U=B[W];U===void 0&&(U=b.clone(),B[W]=U,A.addEventListener("dispose",T)),b=U}if(b.visible=A.visible,b.wireframe=A.wireframe,S===_i?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=i.properties.get(b);F.light=C}return b}function _(M,A,C,S,b){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===_i)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const W=t.update(M),B=M.material;if(Array.isArray(B)){const U=W.groups;for(let X=0,G=U.length;X<G;X++){const V=U[X],nt=B[V.materialIndex];if(nt&&nt.visible){const rt=x(M,nt,S,b);M.onBeforeShadow(i,M,A,C,W,rt,V),i.renderBufferDirect(C,null,W,rt,M,V),M.onAfterShadow(i,M,A,C,W,rt,V)}}}else if(B.visible){const U=x(M,B,S,b);M.onBeforeShadow(i,M,A,C,W,U,null),i.renderBufferDirect(C,null,W,U,M,null),M.onAfterShadow(i,M,A,C,W,U,null)}}const F=M.children;for(let W=0,B=F.length;W<B;W++)_(F[W],A,C,S,b)}function T(M){M.target.removeEventListener("dispose",T);for(const C in l){const S=l[C],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const D1={[Ba]:Ha,[Va]:Xa,[Ga]:qa,[Os]:Wa,[Ha]:Ba,[Xa]:Va,[qa]:Ga,[Wa]:Os};function U1(i,t){function e(){let N=!1;const mt=new Pe;let ft=null;const Dt=new Pe(0,0,0,0);return{setMask:function(vt){ft!==vt&&!N&&(i.colorMask(vt,vt,vt,vt),ft=vt)},setLocked:function(vt){N=vt},setClear:function(vt,ct,Ot,qt,xe){xe===!0&&(vt*=qt,ct*=qt,Ot*=qt),mt.set(vt,ct,Ot,qt),Dt.equals(mt)===!1&&(i.clearColor(vt,ct,Ot,qt),Dt.copy(mt))},reset:function(){N=!1,ft=null,Dt.set(-1,0,0,0)}}}function n(){let N=!1,mt=!1,ft=null,Dt=null,vt=null;return{setReversed:function(ct){if(mt!==ct){const Ot=t.get("EXT_clip_control");ct?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),mt=ct;const qt=vt;vt=null,this.setClear(qt)}},getReversed:function(){return mt},setTest:function(ct){ct?tt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(ct){ft!==ct&&!N&&(i.depthMask(ct),ft=ct)},setFunc:function(ct){if(mt&&(ct=D1[ct]),Dt!==ct){switch(ct){case Ba:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=ct}},setLocked:function(ct){N=ct},setClear:function(ct){vt!==ct&&(mt&&(ct=1-ct),i.clearDepth(ct),vt=ct)},reset:function(){N=!1,ft=null,Dt=null,vt=null,mt=!1}}}function s(){let N=!1,mt=null,ft=null,Dt=null,vt=null,ct=null,Ot=null,qt=null,xe=null;return{setTest:function(ne){N||(ne?tt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(ne){mt!==ne&&!N&&(i.stencilMask(ne),mt=ne)},setFunc:function(ne,me,Qe){(ft!==ne||Dt!==me||vt!==Qe)&&(i.stencilFunc(ne,me,Qe),ft=ne,Dt=me,vt=Qe)},setOp:function(ne,me,Qe){(ct!==ne||Ot!==me||qt!==Qe)&&(i.stencilOp(ne,me,Qe),ct=ne,Ot=me,qt=Qe)},setLocked:function(ne){N=ne},setClear:function(ne){xe!==ne&&(i.clearStencil(ne),xe=ne)},reset:function(){N=!1,mt=null,ft=null,Dt=null,vt=null,ct=null,Ot=null,qt=null,xe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let f={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,x=null,_=null,T=null,M=null,A=new re(0,0,0),C=0,S=!1,b=null,P=null,F=null,W=null,B=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,G=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=G>=2);let nt=null,rt={};const St=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Zt=new Pe().fromArray(St),Wt=new Pe().fromArray(It);function oe(N,mt,ft,Dt){const vt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(N,ct),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<ft;Ot++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(mt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return ct}const $={};$[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Os),it(!1),Y(hl),tt(i.CULL_FACE),ht(Fi);function tt(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function gt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Rt(N,mt){return h[N]!==mt?(i.bindFramebuffer(N,mt),h[N]=mt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=mt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Lt(N,mt){let ft=d,Dt=!1;if(N){ft=u.get(mt),ft===void 0&&(ft=[],u.set(mt,ft));const vt=N.textures;if(ft.length!==vt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Ot=vt.length;ct<Ot;ct++)ft[ct]=i.COLOR_ATTACHMENT0+ct;ft.length=vt.length,Dt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(ft)}function zt(N){return p!==N?(i.useProgram(N),p=N,!0):!1}const pe={[is]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};pe[$u]=i.MIN,pe[Qu]=i.MAX;const I={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[Oa]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(N,mt,ft,Dt,vt,ct,Ot,qt,xe,ne){if(N===Fi){v===!0&&(gt(i.BLEND),v=!1);return}if(v===!1&&(tt(i.BLEND),v=!0),N!==Zu){if(N!==g||ne!==S){if((m!==is||_!==is)&&(i.blendEquation(i.FUNC_ADD),m=is,_=is),ne)switch(N){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ul:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,x=null,T=null,M=null,A.set(0,0,0),C=0,g=N,S=ne}return}vt=vt||mt,ct=ct||ft,Ot=Ot||Dt,(mt!==m||vt!==_)&&(i.blendEquationSeparate(pe[mt],pe[vt]),m=mt,_=vt),(ft!==y||Dt!==x||ct!==T||Ot!==M)&&(i.blendFuncSeparate(I[ft],I[Dt],I[ct],I[Ot]),y=ft,x=Dt,T=ct,M=Ot),(qt.equals(A)===!1||xe!==C)&&(i.blendColor(qt.r,qt.g,qt.b,xe),A.copy(qt),C=xe),g=N,S=!1}function at(N,mt){N.side===Oe?gt(i.CULL_FACE):tt(i.CULL_FACE);let ft=N.side===xn;mt&&(ft=!ft),it(ft),N.blending===Ds&&N.transparent===!1?ht(Fi):ht(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const Dt=N.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),st(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function Y(N){N!==qu?(tt(i.CULL_FACE),N!==P&&(N===hl?i.cullFace(i.BACK):N===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),P=N}function xt(N){N!==F&&(X&&i.lineWidth(N),F=N)}function st(N,mt,ft){N?(tt(i.POLYGON_OFFSET_FILL),(W!==mt||B!==ft)&&(i.polygonOffset(mt,ft),W=mt,B=ft)):gt(i.POLYGON_OFFSET_FILL)}function _t(N){N?tt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Vt(N){N===void 0&&(N=i.TEXTURE0+U-1),nt!==N&&(i.activeTexture(N),nt=N)}function Xt(N,mt,ft){ft===void 0&&(nt===null?ft=i.TEXTURE0+U-1:ft=nt);let Dt=rt[ft];Dt===void 0&&(Dt={type:void 0,texture:void 0},rt[ft]=Dt),(Dt.type!==N||Dt.texture!==mt)&&(nt!==ft&&(i.activeTexture(ft),nt=ft),i.bindTexture(N,mt||$[N]),Dt.type=N,Dt.texture=mt)}function R(){const N=rt[nt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(N){Zt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Zt.copy(N))}function kt(N){Wt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Wt.copy(N))}function yt(N,mt){let ft=l.get(mt);ft===void 0&&(ft=new WeakMap,l.set(mt,ft));let Dt=ft.get(N);Dt===void 0&&(Dt=i.getUniformBlockIndex(mt,N.name),ft.set(N,Dt))}function Mt(N,mt){const Dt=l.get(mt).get(N);c.get(mt)!==Dt&&(i.uniformBlockBinding(mt,Dt,N.__bindingPointIndex),c.set(mt,Dt))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},nt=null,rt={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,x=null,_=null,T=null,M=null,A=new re(0,0,0),C=0,S=!1,b=null,P=null,F=null,W=null,B=null,Zt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:gt,bindFramebuffer:Rt,drawBuffers:Lt,useProgram:zt,setBlending:ht,setMaterial:at,setFlipSided:it,setCullFace:Y,setLineWidth:xt,setPolygonOffset:st,setScissorTest:_t,activeTexture:Vt,bindTexture:Xt,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:k,texImage2D:Et,texImage3D:pt,updateUBOMapping:yt,uniformBlockBinding:Mt,texStorage2D:bt,texStorage3D:Nt,texSubImage2D:K,texSubImage3D:ut,compressedTexSubImage2D:Q,compressedTexSubImage3D:Pt,scissor:Tt,viewport:kt,reset:Bt}}function N1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return d?new OffscreenCanvas(R,w):So("canvas")}function v(R,w,k){let K=1;const ut=Xt(R);if((ut.width>k||ut.height>k)&&(K=k/Math.max(ut.width,ut.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor(K*ut.width),Pt=Math.floor(K*ut.height);h===void 0&&(h=p(Q,Pt));const bt=w?p(Q,Pt):h;return bt.width=Q,bt.height=Pt,bt.getContext("2d").drawImage(R,0,0,Q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Q+"x"+Pt+")."),bt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,w,k,K,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=w;if(w===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),w===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){const Pt=ut?Mo:ye.getTransfer(K);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=Pt===Re?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(R,w){let k;return R?w===null||w===Bi||w===Mr?k=i.DEPTH24_STENCIL8:w===ii?k=i.DEPTH32F_STENCIL8:w===yr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===Mr?k=i.DEPTH_COMPONENT24:w===ii?k=i.DEPTH_COMPONENT32F:w===yr&&(k=i.DEPTH_COMPONENT16),k}function T(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bn&&R.minFilter!==li?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function M(R){const w=R.target;w.removeEventListener("dispose",M),C(w),w.isVideoTexture&&f.delete(w)}function A(R){const w=R.target;w.removeEventListener("dispose",A),b(w)}function C(R){const w=n.get(R);if(w.__webglInit===void 0)return;const k=R.source,K=u.get(k);if(K){const ut=K[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&S(R),Object.keys(K).length===0&&u.delete(k)}n.remove(R)}function S(R){const w=n.get(R);i.deleteTexture(w.__webglTexture);const k=R.source,K=u.get(k);delete K[w.__cacheKey],o.memory.textures--}function b(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let ut=0;ut<w.__webglFramebuffer[K].length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[K][ut]);else i.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)i.deleteFramebuffer(w.__webglFramebuffer[K]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=R.textures;for(let K=0,ut=k.length;K<ut;K++){const Q=n.get(k[K]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(k[K])}n.remove(R)}let P=0;function F(){P=0}function W(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function B(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function U(R,w){const k=n.get(R);if(R.isVideoTexture&&_t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,R,w);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function X(R,w){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){$(k,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function G(R,w){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){$(k,R,w);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function V(R,w){const k=n.get(R);if(R.version>0&&k.__version!==R.version){tt(k,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}const nt={[Za]:i.REPEAT,[rs]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},rt={[Bn]:i.NEAREST,[Sf]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[li]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},St={[Af]:i.NEVER,[Df]:i.ALWAYS,[Cf]:i.LESS,[Kh]:i.LEQUAL,[Rf]:i.EQUAL,[If]:i.GEQUAL,[Pf]:i.GREATER,[Lf]:i.NOTEQUAL};function It(R,w){if(w.type===ii&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===li||w.magFilter===Wo||w.magFilter===Fr||w.magFilter===Ni||w.minFilter===li||w.minFilter===Wo||w.minFilter===Fr||w.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,nt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,nt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,nt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,rt[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,St[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Bn||w.minFilter!==Fr&&w.minFilter!==Ni||w.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Zt(R,w){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",M));const K=w.source;let ut=u.get(K);ut===void 0&&(ut={},u.set(K,ut));const Q=B(w);if(Q!==R.__cacheKey){ut[Q]===void 0&&(ut[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ut[Q].usedTimes++;const Pt=ut[R.__cacheKey];Pt!==void 0&&(ut[R.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(w)),R.__cacheKey=Q,R.__webglTexture=ut[Q].texture}return k}function Wt(R,w,k){return Math.floor(Math.floor(R/k)/w)}function oe(R,w,k,K){const Q=R.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,K,w.data);else{Q.sort((pt,Tt)=>pt.start-Tt.start);let Pt=0;for(let pt=1;pt<Q.length;pt++){const Tt=Q[Pt],kt=Q[pt],yt=Tt.start+Tt.count,Mt=Wt(kt.start,w.width,4),Bt=Wt(Tt.start,w.width,4);kt.start<=yt+1&&Mt===Bt&&Wt(kt.start+kt.count-1,w.width,4)===Mt?Tt.count=Math.max(Tt.count,kt.start+kt.count-Tt.start):(++Pt,Q[Pt]=kt)}Q.length=Pt+1;const bt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let pt=0,Tt=Q.length;pt<Tt;pt++){const kt=Q[pt],yt=Math.floor(kt.start/4),Mt=Math.ceil(kt.count/4),Bt=yt%w.width,N=Math.floor(yt/w.width),mt=Mt,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Bt,N,mt,ft,k,K,w.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,bt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function $(R,w,k){let K=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=i.TEXTURE_3D);const ut=Zt(R,w),Q=w.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+k);const Pt=n.get(Q);if(Q.version!==Pt.__version||ut===!0){e.activeTexture(i.TEXTURE0+k);const bt=ye.getPrimaries(ye.workingColorSpace),Nt=w.colorSpace===Di?null:ye.getPrimaries(w.colorSpace),Et=w.colorSpace===Di||bt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let pt=v(w.image,!1,s.maxTextureSize);pt=Vt(w,pt);const Tt=r.convert(w.format,w.colorSpace),kt=r.convert(w.type);let yt=x(w.internalFormat,Tt,kt,w.colorSpace,w.isVideoTexture);It(K,w);let Mt;const Bt=w.mipmaps,N=w.isVideoTexture!==!0,mt=Pt.__version===void 0||ut===!0,ft=Q.dataReady,Dt=T(w,pt);if(w.isDepthTexture)yt=_(w.format===Sr,w.type),mt&&(N?e.texStorage2D(i.TEXTURE_2D,1,yt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,yt,pt.width,pt.height,0,Tt,kt,null));else if(w.isDataTexture)if(Bt.length>0){N&&mt&&e.texStorage2D(i.TEXTURE_2D,Dt,yt,Bt[0].width,Bt[0].height);for(let vt=0,ct=Bt.length;vt<ct;vt++)Mt=Bt[vt],N?ft&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Mt.width,Mt.height,Tt,kt,Mt.data):e.texImage2D(i.TEXTURE_2D,vt,yt,Mt.width,Mt.height,0,Tt,kt,Mt.data);w.generateMipmaps=!1}else N?(mt&&e.texStorage2D(i.TEXTURE_2D,Dt,yt,pt.width,pt.height),ft&&oe(w,pt,Tt,kt)):e.texImage2D(i.TEXTURE_2D,0,yt,pt.width,pt.height,0,Tt,kt,pt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,yt,Bt[0].width,Bt[0].height,pt.depth);for(let vt=0,ct=Bt.length;vt<ct;vt++)if(Mt=Bt[vt],w.format!==Yn)if(Tt!==null)if(N){if(ft)if(w.layerUpdates.size>0){const Ot=Zl(Mt.width,Mt.height,w.format,w.type);for(const qt of w.layerUpdates){const xe=Mt.data.subarray(qt*Ot/Mt.data.BYTES_PER_ELEMENT,(qt+1)*Ot/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,qt,Mt.width,Mt.height,1,Tt,xe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Mt.width,Mt.height,pt.depth,Tt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,yt,Mt.width,Mt.height,pt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Mt.width,Mt.height,pt.depth,Tt,kt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,yt,Mt.width,Mt.height,pt.depth,0,Tt,kt,Mt.data)}else{N&&mt&&e.texStorage2D(i.TEXTURE_2D,Dt,yt,Bt[0].width,Bt[0].height);for(let vt=0,ct=Bt.length;vt<ct;vt++)Mt=Bt[vt],w.format!==Yn?Tt!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Mt.width,Mt.height,Tt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,yt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ft&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Mt.width,Mt.height,Tt,kt,Mt.data):e.texImage2D(i.TEXTURE_2D,vt,yt,Mt.width,Mt.height,0,Tt,kt,Mt.data)}else if(w.isDataArrayTexture)if(N){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,yt,pt.width,pt.height,pt.depth),ft)if(w.layerUpdates.size>0){const vt=Zl(pt.width,pt.height,w.format,w.type);for(const ct of w.layerUpdates){const Ot=pt.data.subarray(ct*vt/pt.data.BYTES_PER_ELEMENT,(ct+1)*vt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,pt.width,pt.height,1,Tt,kt,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,kt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,pt.width,pt.height,pt.depth,0,Tt,kt,pt.data);else if(w.isData3DTexture)N?(mt&&e.texStorage3D(i.TEXTURE_3D,Dt,yt,pt.width,pt.height,pt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,kt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,yt,pt.width,pt.height,pt.depth,0,Tt,kt,pt.data);else if(w.isFramebufferTexture){if(mt)if(N)e.texStorage2D(i.TEXTURE_2D,Dt,yt,pt.width,pt.height);else{let vt=pt.width,ct=pt.height;for(let Ot=0;Ot<Dt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,yt,vt,ct,0,Tt,kt,null),vt>>=1,ct>>=1}}else if(Bt.length>0){if(N&&mt){const vt=Xt(Bt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,yt,vt.width,vt.height)}for(let vt=0,ct=Bt.length;vt<ct;vt++)Mt=Bt[vt],N?ft&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Tt,kt,Mt):e.texImage2D(i.TEXTURE_2D,vt,yt,Tt,kt,Mt);w.generateMipmaps=!1}else if(N){if(mt){const vt=Xt(pt);e.texStorage2D(i.TEXTURE_2D,Dt,yt,vt.width,vt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,kt,pt)}else e.texImage2D(i.TEXTURE_2D,0,yt,Tt,kt,pt);g(w)&&m(K),Pt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function tt(R,w,k){if(w.image.length!==6)return;const K=Zt(R,w),ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);const Q=n.get(ut);if(ut.version!==Q.__version||K===!0){e.activeTexture(i.TEXTURE0+k);const Pt=ye.getPrimaries(ye.workingColorSpace),bt=w.colorSpace===Di?null:ye.getPrimaries(w.colorSpace),Nt=w.colorSpace===Di||Pt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Et=w.isCompressedTexture||w.image[0].isCompressedTexture,pt=w.image[0]&&w.image[0].isDataTexture,Tt=[];for(let ct=0;ct<6;ct++)!Et&&!pt?Tt[ct]=v(w.image[ct],!0,s.maxCubemapSize):Tt[ct]=pt?w.image[ct].image:w.image[ct],Tt[ct]=Vt(w,Tt[ct]);const kt=Tt[0],yt=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type),Bt=x(w.internalFormat,yt,Mt,w.colorSpace),N=w.isVideoTexture!==!0,mt=Q.__version===void 0||K===!0,ft=ut.dataReady;let Dt=T(w,kt);It(i.TEXTURE_CUBE_MAP,w);let vt;if(Et){N&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Bt,kt.width,kt.height);for(let ct=0;ct<6;ct++){vt=Tt[ct].mipmaps;for(let Ot=0;Ot<vt.length;Ot++){const qt=vt[Ot];w.format!==Yn?yt!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot,0,0,qt.width,qt.height,yt,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot,Bt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot,0,0,qt.width,qt.height,yt,Mt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot,Bt,qt.width,qt.height,0,yt,Mt,qt.data)}}}else{if(vt=w.mipmaps,N&&mt){vt.length>0&&Dt++;const ct=Xt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Bt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(pt){N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Tt[ct].width,Tt[ct].height,yt,Mt,Tt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Bt,Tt[ct].width,Tt[ct].height,0,yt,Mt,Tt[ct].data);for(let Ot=0;Ot<vt.length;Ot++){const xe=vt[Ot].image[ct].image;N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot+1,0,0,xe.width,xe.height,yt,Mt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot+1,Bt,xe.width,xe.height,0,yt,Mt,xe.data)}}else{N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,yt,Mt,Tt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Bt,yt,Mt,Tt[ct]);for(let Ot=0;Ot<vt.length;Ot++){const qt=vt[Ot];N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot+1,0,0,yt,Mt,qt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ot+1,Bt,yt,Mt,qt.image[ct])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),Q.__version=ut.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function gt(R,w,k,K,ut,Q){const Pt=r.convert(k.format,k.colorSpace),bt=r.convert(k.type),Nt=x(k.internalFormat,Pt,bt,k.colorSpace),Et=n.get(w),pt=n.get(k);if(pt.__renderTarget=w,!Et.__hasExternalTextures){const Tt=Math.max(1,w.width>>Q),kt=Math.max(1,w.height>>Q);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Q,Nt,Tt,kt,w.depth,0,Pt,bt,null):e.texImage2D(ut,Q,Nt,Tt,kt,0,Pt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),st(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ut,pt.__webglTexture,0,xt(w)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ut,pt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(R,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){const K=w.depthTexture,ut=K&&K.isDepthTexture?K.type:null,Q=_(w.stencilBuffer,ut),Pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=xt(w);st(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Q,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,R)}else{const K=w.textures;for(let ut=0;ut<K.length;ut++){const Q=K[ut],Pt=r.convert(Q.format,Q.colorSpace),bt=r.convert(Q.type),Nt=x(Q.internalFormat,Pt,bt,Q.colorSpace),Et=xt(w);k&&st(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,Nt,w.width,w.height):st(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,Nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);const ut=K.__webglTexture,Q=xt(w);if(w.depthTexture.format===wr)st(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(w.depthTexture.format===Sr)st(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function zt(R){const w=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",ut)};K.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=K}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=R.texture.mipmaps;K&&K.length>0?Lt(w.__webglFramebuffer[0],R):Lt(w.__webglFramebuffer,R)}else if(k){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=i.createRenderbuffer(),Rt(w.__webglDepthbuffer[K],R,!1);else{const ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Q)}}else{const K=R.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Rt(w.__webglDepthbuffer,R,!1);else{const ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(R,w,k){const K=n.get(R);w!==void 0&&gt(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&zt(R)}function I(R){const w=R.texture,k=n.get(R),K=n.get(w);R.addEventListener("dispose",A);const ut=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Pt=ut.length>1;if(Pt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=w.version,o.memory.textures++),Q){k.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[bt]=[];for(let Nt=0;Nt<w.mipmaps.length;Nt++)k.__webglFramebuffer[bt][Nt]=i.createFramebuffer()}else k.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let bt=0;bt<w.mipmaps.length;bt++)k.__webglFramebuffer[bt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let bt=0,Nt=ut.length;bt<Nt;bt++){const Et=n.get(ut[bt]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&st(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let bt=0;bt<ut.length;bt++){const Nt=ut[bt];k.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[bt]);const Et=r.convert(Nt.format,Nt.colorSpace),pt=r.convert(Nt.type),Tt=x(Nt.internalFormat,Et,pt,Nt.colorSpace,R.isXRRenderTarget===!0),kt=xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,k.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),It(i.TEXTURE_CUBE_MAP,w);for(let bt=0;bt<6;bt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)gt(k.__webglFramebuffer[bt][Nt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Nt);else gt(k.__webglFramebuffer[bt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let bt=0,Nt=ut.length;bt<Nt;bt++){const Et=ut[bt],pt=n.get(Et);let Tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,pt.__webglTexture),It(Tt,Et),gt(k.__webglFramebuffer,R,Et,i.COLOR_ATTACHMENT0+bt,Tt,0),g(Et)&&m(Tt)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(bt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,K.__webglTexture),It(bt,w),w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)gt(k.__webglFramebuffer[Nt],R,w,i.COLOR_ATTACHMENT0,bt,Nt);else gt(k.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,bt,0);g(w)&&m(bt),e.unbindTexture()}R.depthBuffer&&zt(R)}function ht(R){const w=R.textures;for(let k=0,K=w.length;k<K;k++){const ut=w[k];if(g(ut)){const Q=y(R),Pt=n.get(ut).__webglTexture;e.bindTexture(Q,Pt),m(Q),e.unbindTexture()}}}const at=[],it=[];function Y(R){if(R.samples>0){if(st(R)===!1){const w=R.textures,k=R.width,K=R.height;let ut=i.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(R),bt=w.length>1;if(bt)for(let Et=0;Et<w.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Nt=R.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Et=0;Et<w.length;Et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);const pt=n.get(w[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,k,K,0,0,k,K,ut,i.NEAREST),c===!0&&(at.length=0,it.length=0,at.push(i.COLOR_ATTACHMENT0+Et),R.depthBuffer&&R.resolveDepthBuffer===!1&&(at.push(Q),it.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Et=0;Et<w.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);const pt=n.get(w[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function xt(R){return Math.min(s.maxSamples,R.samples)}function st(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(R){const w=o.render.frame;f.get(R)!==w&&(f.set(R,w),R.update())}function Vt(R,w){const k=R.colorSpace,K=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Vs&&k!==Di&&(ye.getTransfer(k)===Re?(K!==Yn||ut!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=X,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=pe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=st}function F1(i,t){function e(n,s=Di){let r;const o=ye.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Dr)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===Yn)return i.RGBA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===Vc)return i.RED;if(n===Gc)return i.RED_INTEGER;if(n===Jh)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===vo)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===$a||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===wc||n===Sc||n===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class O1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new hu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Te({vertexShader:k1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B1 extends Ys{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new O1,m={},y=e.getContextAttributes();let x=null,_=null;const T=[],M=[],A=new dt;let C=null;const S=new Pn;S.viewport=new Pe;const b=new Pn;b.viewport=new Pe;const P=[S,b],F=new op;let W=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=T[$];return tt===void 0&&(tt=new ua,T[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=T[$];return tt===void 0&&(tt=new ua,T[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=T[$];return tt===void 0&&(tt=new ua,T[$]=tt),tt.getHandSpace()};function U($){const tt=M.indexOf($.inputSource);if(tt===-1)return;const gt=T[tt];gt!==void 0&&(gt.update($.inputSource,$.frame,l||o),gt.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",G);for(let $=0;$<T.length;$++){const tt=M[$];tt!==null&&(M[$]=null,T[$].disconnect(tt))}W=null,B=null,g.reset();for(const $ in m)delete m[$];t.setRenderTarget(x),d=null,u=null,h=null,s=null,_=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",X),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Rt=null,Lt=null;y.depth&&(Lt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=y.stencil?Sr:wr,Rt=y.stencil?Mr:Bi);const zt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Hi(u.textureWidth,u.textureHeight,{format:Yn,type:ui,depthTexture:new Kc(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Hi(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G($){for(let tt=0;tt<$.removed.length;tt++){const gt=$.removed[tt],Rt=M.indexOf(gt);Rt>=0&&(M[Rt]=null,T[Rt].disconnect(gt))}for(let tt=0;tt<$.added.length;tt++){const gt=$.added[tt];let Rt=M.indexOf(gt);if(Rt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=M.length){M.push(gt),Rt=zt;break}else if(M[zt]===null){M[zt]=gt,Rt=zt;break}if(Rt===-1)break}const Lt=T[Rt];Lt&&Lt.connect(gt)}}const V=new D,nt=new D;function rt($,tt,gt){V.setFromMatrixPosition(tt.matrixWorld),nt.setFromMatrixPosition(gt.matrixWorld);const Rt=V.distanceTo(nt),Lt=tt.projectionMatrix.elements,zt=gt.projectionMatrix.elements,pe=Lt[14]/(Lt[10]-1),I=Lt[14]/(Lt[10]+1),ht=(Lt[9]+1)/Lt[5],at=(Lt[9]-1)/Lt[5],it=(Lt[8]-1)/Lt[0],Y=(zt[8]+1)/zt[0],xt=pe*it,st=pe*Y,_t=Rt/(-it+Y),Vt=_t*-it;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Vt),$.translateZ(_t),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Lt[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Xt=pe+_t,R=I+_t,w=xt-Vt,k=st+(Rt-Vt),K=ht*I/R*Xt,ut=at*I/R*Xt;$.projectionMatrix.makePerspective(w,k,K,ut,Xt,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function St($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,gt=$.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),F.near=b.near=S.near=tt,F.far=b.far=S.far=gt,(W!==F.near||B!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,B=F.far),F.layers.mask=$.layers.mask|6,S.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const Rt=$.parent,Lt=F.cameras;St(F,Rt);for(let zt=0;zt<Lt.length;zt++)St(Lt[zt],Rt);Lt.length===2?rt(F,S,b):F.projectionMatrix.copy(S.projectionMatrix),It($,F,Rt)};function It($,tt,gt){gt===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(gt.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=br*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function($){return m[$]};let Zt=null;function Wt($,tt){if(f=tt.getViewerPose(l||o),p=tt,f!==null){const gt=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Rt=!1;gt.length!==F.cameras.length&&(F.cameras.length=0,Rt=!0);for(let I=0;I<gt.length;I++){const ht=gt[I];let at=null;if(d!==null)at=d.getViewport(ht);else{const Y=h.getViewSubImage(u,ht);at=Y.viewport,I===0&&(t.setRenderTargetTextures(_,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(_))}let it=P[I];it===void 0&&(it=new Pn,it.layers.enable(I),it.viewport=new Pe,P[I]=it),it.matrix.fromArray(ht.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ht.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(at.x,at.y,at.width,at.height),I===0&&(F.matrix.copy(it.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Rt===!0&&F.cameras.push(it)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const I=h.getDepthInformation(gt[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(Lt&&Lt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let I=0;I<gt.length;I++){const ht=gt[I].camera;if(ht){let at=m[ht];at||(at=new hu,m[ht]=at);const it=h.getCameraImage(ht);at.sourceTexture=it}}}}for(let gt=0;gt<T.length;gt++){const Rt=M[gt],Lt=T[gt];Rt!==null&&Lt!==void 0&&Lt.update(Rt,tt,l||o)}Zt&&Zt($,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}const oe=new Su;oe.setAnimationLoop(Wt),this.setAnimationLoop=function($){Zt=$},this.dispose=function(){}}}const Ji=new Tn,H1=new _e;function V1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,iu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,Ji.copy(_),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(Ji)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=s[y.id];_===void 0&&(p(y),_=f(y),s[y.id]=_,y.addEventListener("dispose",g));const T=x.program;n.updateUBOMapping(y,T);const M=t.render.frame;r[y.id]!==M&&(u(y),r[y.id]=M)}function f(y){const x=h();y.__bindingPointIndex=x;const _=i.createBuffer(),T=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,A=_.length;M<A;M++){const C=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=C.length;S<b;S++){const P=C[S];if(d(P,M,S,T)===!0){const F=P.__offset,W=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let U=0;U<W.length;U++){const X=W[U],G=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,F+B,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,B),B+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,_,T){const M=y.value,A=x+"_"+_;if(T[A]===void 0)return typeof M=="number"||typeof M=="boolean"?T[A]=M:T[A]=M.clone(),!0;{const C=T[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[A]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function p(y){const x=y.uniforms;let _=0;const T=16;for(let A=0,C=x.length;A<C;A++){const S=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,P=S.length;b<P;b++){const F=S[b],W=Array.isArray(F.value)?F.value:[F.value];for(let B=0,U=W.length;B<U;B++){const X=W[B],G=v(X),V=_%T,nt=V%G.boundary,rt=V+nt;_+=nt,rt!==0&&T-rt<G.storage&&(_+=T-rt),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=G.storage}}}const M=_%T;return M>0&&(_+=T-M),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class W1{constructor(t={}){const{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=kn;let M=0,A=0,C=null,S=-1,b=null;const P=new Pe,F=new Pe;let W=null;const B=new re(0);let U=0,X=e.width,G=e.height,V=1,nt=null,rt=null;const St=new Pe(0,0,X,G),It=new Pe(0,0,X,G);let Zt=!1;const Wt=new Jc;let oe=!1,$=!1;const tt=new _e,gt=new D,Rt=new Pe,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function pe(){return C===null?V:1}let I=n;function ht(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zc}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),I===null){const z="webgl2";if(I=ht(z,E),I===null)throw ht(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let at,it,Y,xt,st,_t,Vt,Xt,R,w,k,K,ut,Q,Pt,bt,Nt,Et,pt,Tt,kt,yt,Mt,Bt;function N(){at=new tg(I),at.init(),yt=new F1(I,at),it=new Ym(I,at,t,yt),Y=new U1(I,at),it.reversedDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),xt=new ig(I),st=new M1,_t=new N1(I,at,Y,st,it,yt,xt),Vt=new Zm(_),Xt=new Qm(_),R=new lp(I),Mt=new Xm(I,R),w=new eg(I,R,xt,Mt),k=new rg(I,w,R,xt),pt=new sg(I,it,_t),bt=new jm(st),K=new y1(_,Vt,Xt,at,it,Mt,bt),ut=new V1(_,st),Q=new S1,Pt=new R1(at),Et=new Wm(_,Vt,Xt,Y,k,d,c),Nt=new I1(_,k,it),Bt=new G1(I,xt,it,Y),Tt=new qm(I,at,xt),kt=new ng(I,at,xt),xt.programs=K.programs,_.capabilities=it,_.extensions=at,_.properties=st,_.renderLists=Q,_.shadowMap=Nt,_.state=Y,_.info=xt}N();const mt=new B1(_,I);this.xr=mt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(X,G,!1))},this.getSize=function(E){return E.set(X,G)},this.setSize=function(E,z,J=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,G=z,e.width=Math.floor(E*V),e.height=Math.floor(z*V),J===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(X*V,G*V).floor()},this.setDrawingBufferSize=function(E,z,J){X=E,G=z,V=J,e.width=Math.floor(E*J),e.height=Math.floor(z*J),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,z,J,Z){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,z,J,Z),Y.viewport(P.copy(St).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(It)},this.setScissor=function(E,z,J,Z){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,z,J,Z),Y.scissor(F.copy(It).multiplyScalar(V).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(E){Y.setScissorTest(Zt=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,J=!0){let Z=0;if(E){let O=!1;if(C!==null){const wt=C.texture.format;O=wt===Xc||wt===Wc||wt===Gc}if(O){const wt=C.texture.type,At=wt===ui||wt===Bi||wt===yr||wt===Mr||wt===Bc||wt===Hc,Ft=Et.getClearColor(),Ct=Et.getClearAlpha(),Kt=Ft.r,Qt=Ft.g,Jt=Ft.b;At?(p[0]=Kt,p[1]=Qt,p[2]=Jt,p[3]=Ct,I.clearBufferuiv(I.COLOR,0,p)):(v[0]=Kt,v[1]=Qt,v[2]=Jt,v[3]=Ct,I.clearBufferiv(I.COLOR,0,v))}else Z|=I.COLOR_BUFFER_BIT}z&&(Z|=I.DEPTH_BUFFER_BIT),J&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Et.dispose(),Q.dispose(),Pt.dispose(),st.dispose(),Vt.dispose(),Xt.dispose(),k.dispose(),Mt.dispose(),Bt.dispose(),K.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Qe),mt.removeEventListener("sessionend",hn),we.stop()};function ft(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=xt.autoReset,z=Nt.enabled,J=Nt.autoUpdate,Z=Nt.needsUpdate,O=Nt.type;N(),xt.autoReset=E,Nt.enabled=z,Nt.autoUpdate=J,Nt.needsUpdate=Z,Nt.type=O}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){const z=E.target;z.removeEventListener("dispose",ct),Ot(z)}function Ot(E){qt(E),st.remove(E)}function qt(E){const z=st.get(E).programs;z!==void 0&&(z.forEach(function(J){K.releaseProgram(J)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,J,Z,O,wt){z===null&&(z=Lt);const At=O.isMesh&&O.matrixWorld.determinant()<0,Ft=un(E,z,J,Z,O);Y.setMaterial(Z,At);let Ct=J.index,Kt=1;if(Z.wireframe===!0){if(Ct=w.getWireframeAttribute(J),Ct===void 0)return;Kt=2}const Qt=J.drawRange,Jt=J.attributes.position;let ce=Qt.start*Kt,Ae=(Qt.start+Qt.count)*Kt;wt!==null&&(ce=Math.max(ce,wt.start*Kt),Ae=Math.min(Ae,(wt.start+wt.count)*Kt)),Ct!==null?(ce=Math.max(ce,0),Ae=Math.min(Ae,Ct.count)):Jt!=null&&(ce=Math.max(ce,0),Ae=Math.min(Ae,Jt.count));const ve=Ae-ce;if(ve<0||ve===1/0)return;Mt.setup(O,Z,Ft,J,Ct);let Ce,be=Tt;if(Ct!==null&&(Ce=R.get(Ct),be=kt,be.setIndex(Ce)),O.isMesh)Z.wireframe===!0?(Y.setLineWidth(Z.wireframeLinewidth*pe()),be.setMode(I.LINES)):be.setMode(I.TRIANGLES);else if(O.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),Y.setLineWidth(Yt*pe()),O.isLineSegments?be.setMode(I.LINES):O.isLineLoop?be.setMode(I.LINE_LOOP):be.setMode(I.LINE_STRIP)}else O.isPoints?be.setMode(I.POINTS):O.isSprite&&be.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))be.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Yt=O._multiDrawStarts,Ne=O._multiDrawCounts,ge=O._multiDrawCount,on=Ct?R.get(Ct).bytesPerElement:1,wn=st.get(Z).currentProgram.getUniforms();for(let Fe=0;Fe<ge;Fe++)wn.setValue(I,"_gl_DrawID",Fe),be.render(Yt[Fe]/on,Ne[Fe])}else if(O.isInstancedMesh)be.renderInstances(ce,ve,O.count);else if(J.isInstancedBufferGeometry){const Yt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ne=Math.min(J.instanceCount,Yt);be.renderInstances(ce,ve,Ne)}else be.render(ce,ve)};function xe(E,z,J){E.transparent===!0&&E.side===Oe&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,Se(E,z,J),E.side=Oi,E.needsUpdate=!0,Se(E,z,J),E.side=Oe):Se(E,z,J)}this.compile=function(E,z,J=null){J===null&&(J=E),m=Pt.get(J),m.init(z),x.push(m),J.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),E!==J&&E.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const Z=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const wt=O.material;if(wt)if(Array.isArray(wt))for(let At=0;At<wt.length;At++){const Ft=wt[At];xe(Ft,J,O),Z.add(Ft)}else xe(wt,J,O),Z.add(wt)}),m=x.pop(),Z},this.compileAsync=function(E,z,J=null){const Z=this.compile(E,z,J);return new Promise(O=>{function wt(){if(Z.forEach(function(At){st.get(At).currentProgram.isReady()&&Z.delete(At)}),Z.size===0){O(E);return}setTimeout(wt,10)}at.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ne=null;function me(E){ne&&ne(E)}function Qe(){we.stop()}function hn(){we.start()}const we=new Su;we.setAnimationLoop(me),typeof self<"u"&&we.setContext(self),this.setAnimationLoop=function(E){ne=E,mt.setAnimationLoop(E),E===null?we.stop():we.start()},mt.addEventListener("sessionstart",Qe),mt.addEventListener("sessionend",hn),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(z),z=mt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,z,C),m=Pt.get(E,x.length),m.init(z),x.push(m),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Wt.setFromProjectionMatrix(tt,hi,z.reversedDepth),$=this.localClippingEnabled,oe=bt.init(this.clippingPlanes,$),g=Q.get(E,y.length),g.init(),y.push(g),mt.enabled===!0&&mt.isPresenting===!0){const wt=_.xr.getDepthSensingMesh();wt!==null&&H(wt,z,-1/0,_.sortObjects)}H(E,z,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(nt,rt),zt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,zt&&Et.addToRenderList(g,E),this.info.render.frame++,oe===!0&&bt.beginShadows();const J=m.state.shadowsArray;Nt.render(J,E,z),oe===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,O=g.transmissive;if(m.setupLights(),z.isArrayCamera){const wt=z.cameras;if(O.length>0)for(let At=0,Ft=wt.length;At<Ft;At++){const Ct=wt[At];Ht(Z,O,E,Ct)}zt&&Et.render(E);for(let At=0,Ft=wt.length;At<Ft;At++){const Ct=wt[At];ot(g,E,Ct,Ct.viewport)}}else O.length>0&&Ht(Z,O,E,z),zt&&Et.render(E),ot(g,E,z);C!==null&&A===0&&(_t.updateMultisampleRenderTarget(C),_t.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,z),Mt.resetDefaultState(),S=-1,b=null,x.pop(),x.length>0?(m=x[x.length-1],oe===!0&&bt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function H(E,z,J,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Wt.intersectsSprite(E)){Z&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);const At=k.update(E),Ft=E.material;Ft.visible&&g.push(E,At,Ft,J,Rt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Wt.intersectsObject(E))){const At=k.update(E),Ft=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Rt.copy(At.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(Ft)){const Ct=At.groups;for(let Kt=0,Qt=Ct.length;Kt<Qt;Kt++){const Jt=Ct[Kt],ce=Ft[Jt.materialIndex];ce&&ce.visible&&g.push(E,At,ce,J,Rt.z,Jt)}}else Ft.visible&&g.push(E,At,Ft,J,Rt.z,null)}}const wt=E.children;for(let At=0,Ft=wt.length;At<Ft;At++)H(wt[At],z,J,Z)}function ot(E,z,J,Z){const O=E.opaque,wt=E.transmissive,At=E.transparent;m.setupLightsView(J),oe===!0&&bt.setGlobalState(_.clippingPlanes,J),Z&&Y.viewport(P.copy(Z)),O.length>0&&$t(O,z,J),wt.length>0&&$t(wt,z,J),At.length>0&&$t(At,z,J),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Ht(E,z,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new Hi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Dr:ui,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const wt=m.state.transmissionRenderTarget[Z.id],At=Z.viewport||P;wt.setSize(At.z*_.transmissionResolutionScale,At.w*_.transmissionResolutionScale);const Ft=_.getRenderTarget(),Ct=_.getActiveCubeFace(),Kt=_.getActiveMipmapLevel();_.setRenderTarget(wt),_.getClearColor(B),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),zt&&Et.render(J);const Qt=_.toneMapping;_.toneMapping=ki;const Jt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),oe===!0&&bt.setGlobalState(_.clippingPlanes,Z),$t(E,J,Z),_t.updateMultisampleRenderTarget(wt),_t.updateRenderTargetMipmap(wt),at.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Ae=0,ve=z.length;Ae<ve;Ae++){const Ce=z[Ae],be=Ce.object,Yt=Ce.geometry,Ne=Ce.material,ge=Ce.group;if(Ne.side===Oe&&be.layers.test(Z.layers)){const on=Ne.side;Ne.side=xn,Ne.needsUpdate=!0,ee(be,J,Z,Yt,Ne,ge),Ne.side=on,Ne.needsUpdate=!0,ce=!0}}ce===!0&&(_t.updateMultisampleRenderTarget(wt),_t.updateRenderTargetMipmap(wt))}_.setRenderTarget(Ft,Ct,Kt),_.setClearColor(B,U),Jt!==void 0&&(Z.viewport=Jt),_.toneMapping=Qt}function $t(E,z,J){const Z=z.isScene===!0?z.overrideMaterial:null;for(let O=0,wt=E.length;O<wt;O++){const At=E[O],Ft=At.object,Ct=At.geometry,Kt=At.group;let Qt=At.material;Qt.allowOverride===!0&&Z!==null&&(Qt=Z),Ft.layers.test(J.layers)&&ee(Ft,z,J,Ct,Qt,Kt)}}function ee(E,z,J,Z,O,wt){E.onBeforeRender(_,z,J,Z,O,wt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(_,z,J,Z,E,wt),O.transparent===!0&&O.side===Oe&&O.forceSinglePass===!1?(O.side=xn,O.needsUpdate=!0,_.renderBufferDirect(J,z,Z,O,E,wt),O.side=Oi,O.needsUpdate=!0,_.renderBufferDirect(J,z,Z,O,E,wt),O.side=Oe):_.renderBufferDirect(J,z,Z,O,E,wt),E.onAfterRender(_,z,J,Z,O,wt)}function Se(E,z,J){z.isScene!==!0&&(z=Lt);const Z=st.get(E),O=m.state.lights,wt=m.state.shadowsArray,At=O.state.version,Ft=K.getParameters(E,O.state,wt,z,J),Ct=K.getProgramCacheKey(Ft);let Kt=Z.programs;Z.environment=E.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(E.isMeshStandardMaterial?Xt:Vt).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",ct),Kt=new Map,Z.programs=Kt);let Qt=Kt.get(Ct);if(Qt!==void 0){if(Z.currentProgram===Qt&&Z.lightsStateVersion===At)return Ge(E,Ft),Qt}else Ft.uniforms=K.getUniforms(E),E.onBeforeCompile(Ft,_),Qt=K.acquireProgram(Ft,Ct),Kt.set(Ct,Qt),Z.uniforms=Ft.uniforms;const Jt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=bt.uniform),Ge(E,Ft),Z.needsLights=An(E),Z.lightsStateVersion=At,Z.needsLights&&(Jt.ambientLightColor.value=O.state.ambient,Jt.lightProbe.value=O.state.probe,Jt.directionalLights.value=O.state.directional,Jt.directionalLightShadows.value=O.state.directionalShadow,Jt.spotLights.value=O.state.spot,Jt.spotLightShadows.value=O.state.spotShadow,Jt.rectAreaLights.value=O.state.rectArea,Jt.ltc_1.value=O.state.rectAreaLTC1,Jt.ltc_2.value=O.state.rectAreaLTC2,Jt.pointLights.value=O.state.point,Jt.pointLightShadows.value=O.state.pointShadow,Jt.hemisphereLights.value=O.state.hemi,Jt.directionalShadowMap.value=O.state.directionalShadowMap,Jt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Jt.spotShadowMap.value=O.state.spotShadowMap,Jt.spotLightMatrix.value=O.state.spotLightMatrix,Jt.spotLightMap.value=O.state.spotLightMap,Jt.pointShadowMap.value=O.state.pointShadowMap,Jt.pointShadowMatrix.value=O.state.pointShadowMatrix),Z.currentProgram=Qt,Z.uniformsList=null,Qt}function rn(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=xo.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Ge(E,z){const J=st.get(E);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function un(E,z,J,Z,O){z.isScene!==!0&&(z=Lt),_t.resetTextureUnits();const wt=z.fog,At=Z.isMeshStandardMaterial?z.environment:null,Ft=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vs,Ct=(Z.isMeshStandardMaterial?Xt:Vt).get(Z.envMap||At),Kt=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qt=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Jt=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,Ae=!!J.morphAttributes.color;let ve=ki;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ve=_.toneMapping);const Ce=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,be=Ce!==void 0?Ce.length:0,Yt=st.get(Z),Ne=m.state.lights;if(oe===!0&&($===!0||E!==b)){const q=E===b&&Z.id===S;bt.setState(Z,E,q)}let ge=!1;Z.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ne.state.version||Yt.outputColorSpace!==Ft||O.isBatchedMesh&&Yt.batching===!1||!O.isBatchedMesh&&Yt.batching===!0||O.isBatchedMesh&&Yt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Yt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Yt.instancing===!1||!O.isInstancedMesh&&Yt.instancing===!0||O.isSkinnedMesh&&Yt.skinning===!1||!O.isSkinnedMesh&&Yt.skinning===!0||O.isInstancedMesh&&Yt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Yt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Yt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Yt.instancingMorph===!1&&O.morphTexture!==null||Yt.envMap!==Ct||Z.fog===!0&&Yt.fog!==wt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==bt.numPlanes||Yt.numIntersection!==bt.numIntersection)||Yt.vertexAlphas!==Kt||Yt.vertexTangents!==Qt||Yt.morphTargets!==Jt||Yt.morphNormals!==ce||Yt.morphColors!==Ae||Yt.toneMapping!==ve||Yt.morphTargetsCount!==be)&&(ge=!0):(ge=!0,Yt.__version=Z.version);let on=Yt.currentProgram;ge===!0&&(on=Se(Z,z,O));let wn=!1,Fe=!1,Cn=!1;const ke=on.getUniforms(),fn=Yt.uniforms;if(Y.useProgram(on.program)&&(wn=!0,Fe=!0,Cn=!0),Z.id!==S&&(S=Z.id,Fe=!0),wn||b!==E){Y.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ke.setValue(I,"projectionMatrix",E.projectionMatrix),ke.setValue(I,"viewMatrix",E.matrixWorldInverse);const lt=ke.map.cameraPosition;lt!==void 0&&lt.setValue(I,gt.setFromMatrixPosition(E.matrixWorld)),it.logarithmicDepthBuffer&&ke.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ke.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Fe=!0,Cn=!0)}if(O.isSkinnedMesh){ke.setOptional(I,O,"bindMatrix"),ke.setOptional(I,O,"bindMatrixInverse");const q=O.skeleton;q&&(q.boneTexture===null&&q.computeBoneTexture(),ke.setValue(I,"boneTexture",q.boneTexture,_t))}O.isBatchedMesh&&(ke.setOptional(I,O,"batchingTexture"),ke.setValue(I,"batchingTexture",O._matricesTexture,_t),ke.setOptional(I,O,"batchingIdTexture"),ke.setValue(I,"batchingIdTexture",O._indirectTexture,_t),ke.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ke.setValue(I,"batchingColorTexture",O._colorsTexture,_t));const L=J.morphAttributes;if((L.position!==void 0||L.normal!==void 0||L.color!==void 0)&&pt.update(O,J,on),(Fe||Yt.receiveShadow!==O.receiveShadow)&&(Yt.receiveShadow=O.receiveShadow,ke.setValue(I,"receiveShadow",O.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(fn.envMap.value=Ct,fn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(fn.envMapIntensity.value=z.environmentIntensity),Fe&&(ke.setValue(I,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&Zn(fn,Cn),wt&&Z.fog===!0&&ut.refreshFogUniforms(fn,wt),ut.refreshMaterialUniforms(fn,Z,V,G,m.state.transmissionRenderTarget[E.id]),xo.upload(I,rn(Yt),fn,_t)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(xo.upload(I,rn(Yt),fn,_t),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ke.setValue(I,"center",O.center),ke.setValue(I,"modelViewMatrix",O.modelViewMatrix),ke.setValue(I,"normalMatrix",O.normalMatrix),ke.setValue(I,"modelMatrix",O.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const q=Z.uniformsGroups;for(let lt=0,Gt=q.length;lt<Gt;lt++){const he=q[lt];Bt.update(he,on),Bt.bind(he,on)}}return on}function Zn(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function An(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,z,J){const Z=st.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),st.get(E.texture).__webglTexture=z,st.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:J,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const J=st.get(E);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0};const bi=I.createFramebuffer();this.setRenderTarget=function(E,z=0,J=0){C=E,M=z,A=J;let Z=!0,O=null,wt=!1,At=!1;if(E){const Ct=st.get(E);if(Ct.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Ct.__webglFramebuffer===void 0)_t.setupRenderTarget(E);else if(Ct.__hasExternalTextures)_t.rebindTextures(E,st.get(E.texture).__webglTexture,st.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Jt=E.depthTexture;if(Ct.__boundDepthTexture!==Jt){if(Jt!==null&&st.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(E)}}const Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(At=!0);const Qt=st.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qt[z])?O=Qt[z][J]:O=Qt[z],wt=!0):E.samples>0&&_t.useMultisampledRTT(E)===!1?O=st.get(E).__webglMultisampledFramebuffer:Array.isArray(Qt)?O=Qt[J]:O=Qt,P.copy(E.viewport),F.copy(E.scissor),W=E.scissorTest}else P.copy(St).multiplyScalar(V).floor(),F.copy(It).multiplyScalar(V).floor(),W=Zt;if(J!==0&&(O=bi),Y.bindFramebuffer(I.FRAMEBUFFER,O)&&Z&&Y.drawBuffers(E,O),Y.viewport(P),Y.scissor(F),Y.setScissorTest(W),wt){const Ct=st.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ct.__webglTexture,J)}else if(At){const Ct=z;for(let Kt=0;Kt<E.textures.length;Kt++){const Qt=st.get(E.textures[Kt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Kt,Qt.__webglTexture,J,Ct)}}else if(E!==null&&J!==0){const Ct=st.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ct.__webglTexture,J)}S=-1},this.readRenderTargetPixels=function(E,z,J,Z,O,wt,At,Ft=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Ct=Ct[At]),Ct){Y.bindFramebuffer(I.FRAMEBUFFER,Ct);try{const Kt=E.textures[Ft],Qt=Kt.format,Jt=Kt.type;if(!it.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&J>=0&&J<=E.height-O&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels(z,J,Z,O,yt.convert(Qt),yt.convert(Jt),wt))}finally{const Kt=C!==null?st.get(C).__webglFramebuffer:null;Y.bindFramebuffer(I.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,z,J,Z,O,wt,At,Ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Ct=Ct[At]),Ct)if(z>=0&&z<=E.width-Z&&J>=0&&J<=E.height-O){Y.bindFramebuffer(I.FRAMEBUFFER,Ct);const Kt=E.textures[Ft],Qt=Kt.format,Jt=Kt.type;if(!it.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ce),I.bufferData(I.PIXEL_PACK_BUFFER,wt.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels(z,J,Z,O,yt.convert(Qt),yt.convert(Jt),0);const Ae=C!==null?st.get(C).__webglFramebuffer:null;Y.bindFramebuffer(I.FRAMEBUFFER,Ae);const ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Kf(I,ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ce),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,wt),I.deleteBuffer(ce),I.deleteSync(ve),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,J=0){const Z=Math.pow(2,-J),O=Math.floor(E.image.width*Z),wt=Math.floor(E.image.height*Z),At=z!==null?z.x:0,Ft=z!==null?z.y:0;_t.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,At,Ft,O,wt),Y.unbindTexture()};const Ue=I.createFramebuffer(),Ze=I.createFramebuffer();this.copyTextureToTexture=function(E,z,J=null,Z=null,O=0,wt=null){wt===null&&(O!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=O,O=0):wt=0);let At,Ft,Ct,Kt,Qt,Jt,ce,Ae,ve;const Ce=E.isCompressedTexture?E.mipmaps[wt]:E.image;if(J!==null)At=J.max.x-J.min.x,Ft=J.max.y-J.min.y,Ct=J.isBox3?J.max.z-J.min.z:1,Kt=J.min.x,Qt=J.min.y,Jt=J.isBox3?J.min.z:0;else{const L=Math.pow(2,-O);At=Math.floor(Ce.width*L),Ft=Math.floor(Ce.height*L),E.isDataArrayTexture?Ct=Ce.depth:E.isData3DTexture?Ct=Math.floor(Ce.depth*L):Ct=1,Kt=0,Qt=0,Jt=0}Z!==null?(ce=Z.x,Ae=Z.y,ve=Z.z):(ce=0,Ae=0,ve=0);const be=yt.convert(z.format),Yt=yt.convert(z.type);let Ne;z.isData3DTexture?(_t.setTexture3D(z,0),Ne=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(_t.setTexture2DArray(z,0),Ne=I.TEXTURE_2D_ARRAY):(_t.setTexture2D(z,0),Ne=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const ge=I.getParameter(I.UNPACK_ROW_LENGTH),on=I.getParameter(I.UNPACK_IMAGE_HEIGHT),wn=I.getParameter(I.UNPACK_SKIP_PIXELS),Fe=I.getParameter(I.UNPACK_SKIP_ROWS),Cn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ce.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ce.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Jt);const ke=E.isDataArrayTexture||E.isData3DTexture,fn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const L=st.get(E),q=st.get(z),lt=st.get(L.__renderTarget),Gt=st.get(q.__renderTarget);Y.bindFramebuffer(I.READ_FRAMEBUFFER,lt.__webglFramebuffer),Y.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let he=0;he<Ct;he++)ke&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,st.get(E).__webglTexture,O,Jt+he),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,st.get(z).__webglTexture,wt,ve+he)),I.blitFramebuffer(Kt,Qt,At,Ft,ce,Ae,At,Ft,I.DEPTH_BUFFER_BIT,I.NEAREST);Y.bindFramebuffer(I.READ_FRAMEBUFFER,null),Y.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||st.has(E)){const L=st.get(E),q=st.get(z);Y.bindFramebuffer(I.READ_FRAMEBUFFER,Ue),Y.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ze);for(let lt=0;lt<Ct;lt++)ke?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,L.__webglTexture,O,Jt+lt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,L.__webglTexture,O),fn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,q.__webglTexture,wt,ve+lt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,q.__webglTexture,wt),O!==0?I.blitFramebuffer(Kt,Qt,At,Ft,ce,Ae,At,Ft,I.COLOR_BUFFER_BIT,I.NEAREST):fn?I.copyTexSubImage3D(Ne,wt,ce,Ae,ve+lt,Kt,Qt,At,Ft):I.copyTexSubImage2D(Ne,wt,ce,Ae,Kt,Qt,At,Ft);Y.bindFramebuffer(I.READ_FRAMEBUFFER,null),Y.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else fn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ne,wt,ce,Ae,ve,At,Ft,Ct,be,Yt,Ce.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(Ne,wt,ce,Ae,ve,At,Ft,Ct,be,Ce.data):I.texSubImage3D(Ne,wt,ce,Ae,ve,At,Ft,Ct,be,Yt,Ce):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,wt,ce,Ae,At,Ft,be,Yt,Ce.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,wt,ce,Ae,Ce.width,Ce.height,be,Ce.data):I.texSubImage2D(I.TEXTURE_2D,wt,ce,Ae,At,Ft,be,Yt,Ce);I.pixelStorei(I.UNPACK_ROW_LENGTH,ge),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,on),I.pixelStorei(I.UNPACK_SKIP_PIXELS,wn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Cn),wt===0&&z.generateMipmaps&&I.generateMipmap(Ne),Y.unbindTexture()},this.initRenderTarget=function(E){st.get(E).__webglFramebuffer===void 0&&_t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?_t.setTextureCube(E,0):E.isData3DTexture?_t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?_t.setTexture2DArray(E,0):_t.setTexture2D(E,0),Y.unbindTexture()},this.resetState=function(){M=0,A=0,C=null,Y.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}const Cu="https://christmas-nocturne.github.io/",Pc=Cu,X1=["to","message","from"],q1=[24,96,24];function Ru(i){const t=new URLSearchParams;return X1.forEach((e,n)=>t.set(e,i[n])),t}function Pu(i){return i.length===3&&i.every((t,e)=>t.length<=q1[e]&&!/[\uD800-\uDFFF]/u.test(t))}function Lu(i){if(!Pu(i))throw Error("请检查字数或不完整的表情。");const t=i.join(""),e=new TextEncoder().encode(t),n=e.length>t.length*2,s=new Uint8Array(4+(n?t.length*2:e.length));if(s.set([n?2:1,...i.map(r=>r.length)]),n)for(let r=0;r<t.length;r++){const o=t.charCodeAt(r);s[4+2*r]=o&255,s[5+2*r]=o>>8}else s.set(e,4);return"#g="+btoa(String.fromCharCode(...s)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function Lc(i){const t=new URLSearchParams,e=new URLSearchParams(i.slice(1));if(e.has("winter"))return new URLSearchParams({winter:""});if(!e.has("g"))return e;const n=e.get("g");if(!/^[\w-]{6,390}$/.test(n))return t;try{const s=Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),h=>h.charCodeAt(0)),[r,o,a,c]=s;if(r!==1&&r!==2)return t;const l=new TextDecoder(r===2?"utf-16le":"utf-8",{fatal:!0,ignoreBOM:!0}).decode(s.subarray(4));if(o+a+c!==l.length)return t;const f=[l.slice(0,o),l.slice(o,o+a),l.slice(o+a)];return Pu(f)&&Lu(f)===i?Ru(f):t}catch{return t}}function Y1(i,t=globalThis.location?.origin){const e=Lu(i),n="#"+Ru(i).toString();return t+"/"===Pc?Pc+(e.length<n.length?e:n):Cu+n}function j1(i,t){const e=document.getElementById("menu"),n=document.getElementById("wish"),s=new Ns,r=new nl(-1,1,1,-1,.1,10);r.position.z=4;const o=new dt(1,1),a={value:0},c=new Te({uniforms:{world:{value:i},sky:{value:t},size:{value:o},clock:a},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 st,screen;
   void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);screen=.5+.5*gl_Position.xy;}`,fragmentShader:`varying vec2 st,screen;
   uniform vec2 size;uniform float clock;
   uniform sampler2D world; uniform samplerCube sky;
   float sq(vec2 v){return dot(v,v);}
   float star(vec2 p,float r){
    p=abs(p)/r;
    return exp(-6.*length(p))+.9*exp(-38.*min(p.x,p.y)-1.8*max(p.x,p.y));
   }
   // Six growing branches with paired oblique spurs etched along each edge.
   float ice(vec2 p){
    float a=mod(atan(p.y,p.x)+.524,1.0472)-.524;
    vec2 q=length(p)*vec2(cos(a),abs(sin(a)));
    float stem=max(q.y,q.x-1.);
    float j=clamp(floor((q.x-q.y-.16)/.2+.5),1.,3.);
    float side=max(abs((q.x-.16-.2*j)-q.y)*.72,q.y-.31+.056*j);
    return (1.-smoothstep(.005,.033,min(side,stem)))*(1.-smoothstep(.84,1.,length(p)));
   }
   void main(){
    vec2 q=(st-.5)*size,h=.5*size;
    vec2 corner=abs(q)-h+vec2(20.);
    vec2 outer=max(corner,0.);
    float d=20.-length(outer)-min(0.,max(corner.x,corner.y));
    if(d<0.)discard;
    float bevel=1.-smoothstep(0.,8.,d);
    vec2 n=normalize(outer+.001*(corner.x>corner.y?vec2(1.,0.):vec2(0.,1.)))*sign(q);
    vec2 normal=.72*n*bevel+.075*(st-.5);
    vec2 uv=screen-.027*normal;
    vec4 under=texture2D(world,uv);
    vec3 refl=textureCube(sky,normalize(vec3(normal*2.8+st-.5,1.-bevel))).rgb;
    vec3 pigment=mix(vec3(.014,.047,.128),vec3(.067,.197,.304),st.y*.65);
    float wash=exp(-abs(st.y-.83+.34*st.x)*7.);
    vec3 col=pigment+mix(under.rgb,refl,.42)*(.27+.48*bevel)+vec3(.035,.09,.102)*wash;
    col+=vec3(.21,.38,.45)*bevel*(.55+.38*dot(n,vec2(-.6,.8)));
    col+=vec3(.43,.62,.69)*exp(-1.85*abs(d-1.4))+.33*vec3(.62,.91,1.)*exp(-2.4*abs(d-7.5));
    float light=sin(clock*.68)*.4+.58;
    vec2 k=h-abs(q);
    if(k.x<103.&&k.y<103.&&q.x*q.y<0.){
     vec2 a=k-vec2(17.,22.);
     col+=vec3(.55,.8,1.)*(.72*ice(a/46.)+.42*ice((a-vec2(44.,-8.))/16.)+.51*ice((a-vec2(-4.,43.))/20.));
     col+=vec3(1.,.81,.43)*star(a-vec2(26.,15.),12.)*light;
    }
    float sweep=exp(-abs(st.x+.46*st.y-.67-.6*sin(clock*.35))*28.);
    col+=vec3(.099,.19,.22)*sweep*(.13+bevel);
    col+=vec3(1.,.79,.43)*star(vec2(q.x,k.y-8.),14.)*(1.-.4*light);
    gl_FragColor=vec4(col,.91+.08*bevel);
   }`}),l=new ie(new Je,c);l.frustumCulled=!1,s.add(l);let f,h=!0;const u=new ResizeObserver(()=>{h=!0});return u.observe(e),u.observe(n),window.addEventListener("resize",()=>{h=!0}),(d,p)=>{const v=e.open&&e.classList.contains("crystal")?e:!n.hidden&&!document.body.classList.contains("miracle")?n:void 0;if(!v){f=void 0;return}if(v!==f||h){f=v,h=!1;const g=v.getBoundingClientRect(),m=innerWidth,y=innerHeight;o.set(g.width,g.height),l.scale.set(2*g.width/m,2*g.height/y,1),l.position.set((g.left+g.right)/m-1,1-(g.top+g.bottom)/y,0)}a.value=p,d.autoClear=!1,d.render(s,r),d.autoClear=!0}}const j=D,fe=re,Me=Math.PI*2,Le=(i,t,e)=>new j(Math.sin(i)*t,e,Math.cos(i)*t),Ee=i=>Math.min(1,Math.max(0,i));class us{positions=[];colors=[];indices=[];point(t,e){return this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.positions.length/3-1}triangle(t,e,n,s){this.indices.push(this.point(t,s),this.point(e,s),this.point(n,s))}geometry(){const t=new De;return t.setAttribute("position",new se(this.positions,3)),t.setAttribute("color",new se(this.colors,3)),t.setIndex(this.indices),t.computeVertexNormals(),t}}class Xn{items=[];colors=[];put(t,e,n,s=new vn){this.items.push(new _e().compose(t,s,e)),this.colors.push(n)}rod(t,e,n,s){const r=e.clone().sub(t);this.put(t.clone().lerp(e,.5),new j(n,r.length(),n),s,new vn().setFromUnitVectors(new j(0,1,0),r.normalize()))}mesh(t,e){const n=new No(t,e,this.items.length);return this.items.forEach((s,r)=>{n.setMatrixAt(r,s),n.setColorAt(r,this.colors[r])}),n}}class Z1{room=new Ns;camera=new Pn(32,1,.01,20);turntable=new Ie;wash={value:0};pointer;yaw=0;tilt=0;size=0;near=!1;radius=1;amount=0;portrait=!1;anchors=new dt;bounds=new ri;note=document.getElementById("note");item;copies=new Map;get active(){return!!this.item}get info(){return this.active?{x:this.anchors.x,y:this.anchors.y,r:this.size,turn:this.yaw}:null}constructor(t){const e=new To(16769970,2.1),n=new To(10014463,2.7);e.position.set(-2,4,3),n.position.set(2,1,-1),this.room.add(e,n,new yu(16773855,9537452,1.44),this.turntable);const s=new ie(new Je(2,2),new Te({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{amount:this.wash},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}",fragmentShader:`varying vec2 p;uniform float amount;
    void main(){
     float edge=smoothstep(.04,1.31,length(p));
     gl_FragColor=vec4(mix(vec3(.061,.118,.227),vec3(.017,.039,.101),edge),amount*(.68+.135*edge));
    }`}));s.frustumCulled=!1,s.renderOrder=-100,this.background.add(s);const r=o=>{!this.active||this.pointer||(t.setPointerCapture(o.pointerId),this.pointer={id:o.pointerId,x:o.clientX,y:o.clientY})};t.addEventListener("pointerdown",r),t.addEventListener("pointermove",o=>{!this.active||this.pointer?.id!==o.pointerId||(this.rotate((o.clientX-this.pointer.x)*.009,(o.clientY-this.pointer.y)*.008),this.pointer.x=o.clientX,this.pointer.y=o.clientY)}),t.addEventListener("lostpointercapture",()=>this.pointer=void 0),window.addEventListener("keydown",o=>{!this.active||!o.key.startsWith("Arrow")||(this.rotate(o.key==="ArrowLeft"?-.08:o.key==="ArrowRight"?.08:0,o.key==="ArrowDown"?.065:o.key==="ArrowUp"?-.065:0),o.preventDefault())})}background=new Ns;rotate(t,e){this.yaw=te.clamp(this.yaw+t,-1.1,1.1),this.tilt=te.clamp(this.tilt+e,-.59,.59)}open(t){this.item=t;const e=this.copies.get(t)??t.clone();this.copies.set(t,e),e.visible=!0,e.position.set(0,0,0),e.rotation.set(0,0,t.rotation.z),e.scale.setScalar(1),this.bounds.setFromObject(e,!0);const n=this.bounds.getCenter(new j);let s=0;const r=new j;e.traverse(o=>{if(!(o instanceof ie))return;const a=o.geometry.attributes.position;for(let c=0;c<a.count;c++)s=Math.max(s,r.fromBufferAttribute(a,c).applyMatrix4(o.matrixWorld).distanceToSquared(n))}),this.radius=Math.sqrt(s),e.position.sub(n),this.turntable.add(e),this.near=!1,this.yaw=-.105,this.tilt=.05,document.body.classList.add("showpiece")}close(){this.item&&(this.turntable.clear(),this.item=void 0,this.pointer=void 0,document.body.classList.remove("showpiece"))}detail(){return this.near=!this.near,this.near}animate(t){this.amount=Ee(t)}draw(t,e){if(!this.active||this.amount<=0)return;const n=e.clientWidth,s=e.clientHeight,r=this.note.getBoundingClientRect();this.portrait=n<=740&&s>n;const o=this.portrait?n:r.left,a=this.portrait?r.top:s,c=Math.min(o,a);this.size=c*(this.near?.402:this.portrait?.314:.263);const l=o*.5,f=a*.49;this.anchors.set(l,f);const h=this.camera;h.position.z=3.5,h.setViewOffset(n,s,n/2-l,s/2-f,n,s);const u=h.position.z,d=this.size*2*Math.tan(h.fov*Math.PI/360)/s,p=u*d/Math.sqrt(1+d*d);this.turntable.rotation.set(this.tilt,this.yaw,0,"YXZ"),this.turntable.scale.setScalar(p/this.radius*(.62+.38*this.amount)),this.turntable.position.y=-.42*(1-this.amount),this.wash.value=this.amount,t.autoClear=!1,t.clearDepth(),t.render(this.background,h),t.render(this.room,h),t.autoClear=!0}}const Fn=i=>document.getElementById(i),ai=(i,t)=>gn(Fn(i),t);function J1(i,t,e){const n={move:["01　迈出一步",i?"推一下左下角的摇杆，松手就停。":"按住 W 向前走，松开就停。",i?"pad":"",i?"◎":"W"],look:["02　看看四周",i?"在空处用一根手指滑动。":"按住鼠标，在空处拖动。","","↔"],approach:["03　走近一点","选引路，沿星屑走向树下。","nearby","✧"],touch:["03　触碰",i?"轻触一件物品，或点下方亮起的按钮。":"点击附近的物品，或按 E。","interact","✧"],map:["04　选个去处","点「漫游」看看可以去哪里。","map","◇"],photo:["05　留下此刻","点「摄影」，试试推荐机位。","photo","▣"],spots:["05　选个角度","点「机位」，选一幅喜欢的风景。","spots","▣"],leave:["05　停在这里","可隐藏界面直接截屏。点「返回」继续。","leave","▣"],sound:["06　听一听","点右上角音符开启声音。","sound","♪"]};ai("moveMark",i?"摇杆":"WASD"),ai("moveLine",i?"左下角按住圆点，往想走的方向推。点「快走」加速。":"按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。"),ai("lookMark",i?"单指":"拖动"),ai("lookLine",i?"滑动看四周，双指张开放大。设置里可调方向与速度。":"鼠标拖动画面看四周，滚轮推近或拉远。"),ai("pickMark",i?"轻触":"E"),ai("pickLine",i?"走近后轻触物品，或点出现的按钮。":"靠近后点击物品，也可对准后按 E。");let s,r=0,o=0,a=0,c="";const l=Fn("coach");let f;function h(){c&&(document.body.classList.remove("coaching"),l.hidden=!0,f?.classList.remove("beckon"),c="")}function u(p=!1){if(s){s=void 0,h();try{localStorage.setItem("winter.preview.L.encounter",p?"done":"skipped")}catch{}p&&e()}}function d(){h(),s="move",r=o=a=0}return Fn("nearby").onclick=t,Fn("quiet").onclick=()=>u(!0),Fn("finishGuide").onclick=()=>u(),{start:d,stop:u,get active(){return!!s},look(p){s==="look"&&!l.hidden&&p>=.023&&a++},pick(){(s==="touch"||s==="approach")&&(s="map")},map(){s==="map"&&(s="photo")},camera(p){p&&s==="photo"?s="spots":!p&&(s==="leave"||s==="spots")&&(s="sound")},framed(){s==="spots"&&(s="leave")},update(p,v,g,m,y){if(!s)return;if(!g||m!==(s==="spots"||s==="leave")){h();return}if(s==="move"&&(r+=p*v)>.17&&(s="look"),s==="look"&&!l.hidden&&l.dataset.step==="look"&&(o+=p)>=5&&a>=2&&(s="approach"),(s==="approach"||s==="touch")&&(s=Fn("interact").hidden?"approach":"touch"),s==="sound"&&(y||Fn("sound").disabled)){u(!0);return}const[x,_,T,M]=n[s],A=s==="spots"&&!Fn("postcards").hidden?"postcards":T,C=s==="approach"&&!Fn("way").hidden,S=s+A+C;c!==S&&(h(),c=S,ai("cueTitle",x),ai("cueLine",C?i?"推摇杆沿星屑走，滑动看脚下。":"沿星屑按 W 往前走，拖动看脚下。":_),ai("cueMark",M),Fn("cueHint").hidden=s!=="look",s==="look"&&ai("cueHint","转动太快或太慢？可在右上角「设置」中调整灵敏度"),document.body.classList.add("coaching"),l.dataset.step=s,l.hidden=!1,Fn("nearby").hidden=s!=="approach"||C,Fn("quiet").hidden=s!=="sound",f=A?Fn(A):void 0,f?.classList.add("beckon"))}}}const K1="canvas,#tools,#title button,#film button,#camera button,#coach button,#postcards button,#lingerTools button";function ba(i,t){return i instanceof Element&&!!i.closest(t)}function $1(i){for(const t of["selectstart","contextmenu","dragstart"])document.addEventListener(t,e=>{ba(e.target,K1)&&(e.preventDefault(),t==="contextmenu"&&ba(e.target,"canvas,#pad")&&i())},!0);document.addEventListener("touchcancel",t=>{ba(t.target,"canvas,#pad")&&i()},{capture:!0,passive:!0})}function Iu(i,t){try{return i.setPointerCapture(t),i.hasPointerCapture(t)}catch{return!1}}function Ic(i,t){try{i.hasPointerCapture(t)&&i.releasePointerCapture(t)}catch{}}const cr=[{place:1,seconds:5.8,from:[-.9,2.64,23.85],to:[.39,2.1,19.14],focus:[1.46,2.07,14],end:[.58,3.96,0],lens:[45,59],bow:.22},{place:2,seconds:5.1,from:[-7.48,2.31,11.33],to:[-10.73,1.76,9.94],focus:[-9.88,1.55,6.1],end:[-10.03,1.79,5.98],lens:[37,58],bow:-.21},{place:4,seconds:6.1,from:[8.58,3.18,15.62],to:[11.21,2.3,12.44],focus:[10.89,2.72,4.32],end:[10.67,2.19,5.93],lens:[40,73],bow:.17},{place:3,seconds:5.1,from:[9.43,3.89,21.62],to:[7.69,3.86,21.25],focus:[8.08,3.8,17.65],end:[7.99,4.31,17.5],lens:[36,56],bow:.12},{place:3,seconds:6.3,from:[5.17,4.13,15.94],to:[5.73,4.54,15.35],focus:[.29,4.84,0],end:[-2,13.92,0],lens:[49,63],bow:.09},{place:0,seconds:5.3,from:[-1.8,1.38,3.91],to:[.84,2.65,3.65],focus:[-.43,1.31,1],end:[.21,3,1],lens:[33,47],bow:.23},{place:0,seconds:7.2,from:[2.9,2.19,9.86],to:[-.53,2.08,11.52],focus:[.05,3.28,0],end:[0,3.07,0],lens:[45,61],bow:.36}],Q1=[["广场",6,.75],["木屋",2,.31],["望远镜",3,.52],["山丘",4,.38]];function yh(i,t,e){const{from:n,to:s,focus:r,end:o,lens:a,bow:c,place:l}=cr[i],f=t*t*(3-2*t),h=Math.sin(f*Math.PI),u=new D(...n).lerp(new D(...s),f);u.z+=h*c,u.y+=h*.09;const d=new D(...r).lerp(new D(...o),.5-.5*Math.cos(Math.PI*t)),p=Math.atan2(u.x-d.x,u.z-d.z),v=Math.atan2(d.y-u.y,Math.hypot(u.x-d.x,u.z-d.z))-(i===4?.106*te.smoothstep(e,.55,1.1):0),g=te.lerp(a[0],a[1],1-te.smoothstep(e,.5,1.1));return{p:u,yaw:p,pitch:v,place:l,fov:g+te.clamp((.46-e)*98,0,13)}}function Xe(i,t){const e=Math.hypot(i,t),n=Ee((e-1.86)/3.9),s=.18*Math.sin(.86*i+.66*t)+.2*Math.cos(1.2*t-.42*i)+.17*Math.cos(1.56*i+.28*t),r=2.28*Math.exp(-((i-8.7)**2/22+(t-18.4)**2/24)),o=Ee((Math.max(Math.abs(i-10.8),Math.abs(t-4.1))-2.5)*.72),a=Ee((Math.hypot((i+8)*.84,t-17.6)-1.76)*.75);return r+.38*(1-o*a)+o*a*(n*(s*(.69+.31*Ee((2-t)*.3))+.038*Math.sin(i*3.33+t*3.12)+.046*Math.sin(t*4.2)+.021*e)+.012*Math.sin(i*4-t*2)*Math.sin(t*5+i))}const Bo=Array.from({length:5},(i,t)=>[[-2.45,1.63,-1.82,2.08,-2.36][t],13.7+t*2.28]),Ea=[["圣诞广场","Christmas Square"],["星光小径","Starlight Path"],["低语森林","Whispering Woods"],["月光山丘","Moonlight Hill"],["冬日木屋","The Little Cabin"],["雪上的脚印","Secret Corner"]],lo=[["希望","Hope","即使还看不见远方，也请相信手中的微光。","不灭的微光","第二盏路灯下，有一截红色的毛线。"],["勇气","Courage","鸟儿不必看见风的尽头，才决定展开翅膀。","一片羽毛","听一听白桦间，谁在等春天。"],["奇迹","Wonder","今夜望远镜的另一端，也有人许下同一个愿。","一弯新月","月光最高的地方，有一只望向远方的眼睛。"],["回忆","Memory","有些日子已经走远，却仍在我们心里下雪。","雪落之心","那扇亮着的窗，守着去年的信。"],["喜悦","Joy","愿那些微不足道的快乐，也值得你郑重收藏。","一朵雪花","沿小径向西找一串小脚印，白兔在等你。"]],[Mh,wh]=Bo[1],fs=[new j(Mh-.29,Xe(Mh,wh)+1.46,wh+.16),new j(-9.39,Xe(-9.95,6)+1.47,6.21),new j(7.46,Xe(8,17.65)+1.38,17.81),new j(9.74,1.96,6.19),new j(-7.29,1.73,17.99)],sl=[[-13.6,3.6,8.2],[-12.9,7.8,5],[-14.5,10.3,8],[-11.9,16.4,7.6],[-10,15.1,5.8],[-7.4,14,6.6],[-5.5,15.4,4.7],[-4.9,17.2,4.2],[-13.8,20.8,6.2],[-8,24.2,7],[-5.7,21.4,5.7],[-3.8,24.8,8.1],[4.6,23.8,7],[12.8,19.3,6.8],[14,12.2,8.5],[13.8,6.9,6.4],[13.2,1.6,7.4],[6.3,13.1,3.7],[3.85,17.4,4.8]],rl=[[-11.75,5.42,7],[-8.28,4.76,6.62],[-10.32,3.19,5.3],[-11.27,3.85,6.5],[-8.94,2.53,7.8],[-12.15,14.36,6.7],[-4.63,15.13,4.94],[-11.52,18.23,6.13]],ol=[...sl.map(([i,t,e])=>[i,t,.21*e+.24]),...rl.map(([i,t])=>[i,t,.5]),...Bo.map(([i,t])=>[i,t,.59]),[-9.95,6,1.01],[8,17.65,1.09],[12.13,6.71,.53],[-8,17.6,1.28],[-7.94,.38,2.42],[7.94,.38,2.42],[0,0,3.04]];function Sh(i,t){return i<-12.34-1e-4||i>12.5+1e-4||t>24.62+1e-4||t<1.05+1.93*te.smoothstep(Math.abs(i),3.5,6)-1e-4||i>7.91+1e-4&&t<6.99-1e-4?!1:!ol.some(([n,s,r])=>(i-n)**2+(t-s)**2<(r-1e-4)**2)}function ni(i,t,e){for(let n=0;n<8;n++){const s=i.x,r=i.z;i.x=te.clamp(i.x,-12.34,12.5),i.z=te.clamp(i.z,1.05+1.93*te.smoothstep(Math.abs(i.x),3.5,6),24.62),i.x>7.91&&i.z<6.99&&(i.x-7.91<6.99-i.z?i.x=7.91:i.z=6.99);for(const[o,a,c]of ol){const l=i.x-o,f=i.z-a,h=l*l+f*f;if(h<c*c){const u=Math.sqrt(h);i.x=o+(u?l/u:0)*c,i.z=a+(u?f/u:1)*c}}if((i.x-s)**2+(i.z-r)**2<1e-12)break}return t!==void 0&&e!==void 0&&!Sh(i.x,i.z)&&Sh(t,e)&&(i.x=t,i.z=e),i}function Pr(i,t){if(Math.min(i.z,t.z)<2.981){const a=Math.ceil(Math.hypot(i.x-t.x,i.z-t.z)*10);for(let c=1;c<a;c++){const l=te.lerp(i.x,t.x,c/a);if(te.lerp(i.z,t.z,c/a)<1.05+1.93*te.smoothstep(Math.abs(l),3.5,6))return!1}}const e=t.x-i.x,n=t.z-i.z,s=e*e+n*n;if(s<1e-5)return!0;const r=7.911,o=6.989;if(Math.max(i.x,t.x)>r&&Math.min(i.z,t.z)<o&&(i.x>r&&i.z<o||t.x>r&&t.z<o||e!==0&&i.z+(r-i.x)*n/e<o))return!1;for(const a of ol){const c=a[0]-i.x,l=a[1]-i.z,f=te.clamp((e*c+n*l)/s,0,1);if((c-e*f)**2+(l-n*f)**2<(a[2]-5e-4)**2)return!1}return!0}const Ho=[];for(let i=4;i<=24;i+=2)for(let t=-12;t<=12;t+=2){const e=ni(new j(t,0,i));e.x===t&&e.z===i&&Ho.push(e)}function tv(i,t){if(i.z<12.1||i.x<-4&&i.z<13.1)return os(i,t);const e=new j(-1.03,0,10.86),n=new j(-4.4,0,9.78);return i.x<-9.45&&i.z<19.4?os(i,new j(-9.1,0,12.1)).slice(0,-1).concat([new j(-9.1,0,12.1),t]):[...os(i,e),n,...os(n,t).slice(1)]}const Ta=new Int8Array(Ho.length**2);function ev(i,t,e,n){if(i<2||t<2)return Pr(e,n);const s=(Math.min(i,t)-2)*Ho.length+Math.max(i,t)-2;return Ta[s]||(Ta[s]=Pr(e,n)?1:-1),Ta[s]>0}function os(i,t,e=!1){if(Pr(i,t))return[i,t];const n=[i,t,...Ho],s=n.map(()=>1/0),r=n.map(()=>-1),o=new Set([0]);for(s[0]=0;o.size;){const c=[...o].reduce((l,f)=>s[l]+n[l].distanceTo(t)<s[f]+n[f].distanceTo(t)?l:f);if(c===1)break;o.delete(c),n.forEach((l,f)=>{const h=n[c].distanceTo(l),u=s[c]+h;h>5.7&&f!==1&&c!==0||u>=s[f]||!ev(c,f,n[c],l)||(o.add(f),r[f]=c,s[f]=u)})}if(e&&r[1]<0)return[];const a=[t];for(let c=r[1];c>0;c=r[c])a.unshift(n[c]);return[i,...a]}function Be(i=93271){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const Rs=53;class nv{age=-1;origin=0;waiting=!1;get pending(){return this.waiting}get ready(){return this.age>=Rs}get flying(){return this.waiting||this.age>=0&&!this.ready}restore(t){this.waiting=!1,this.age=t?Rs:-1}invite(t){this.origin=t,this.age=-1,this.waiting=!0}advance(t,e,n){return n?this.waiting?(this.waiting=!1,this.age=e?Rs:0,!0):(this.flying&&(this.age=e?Rs:Math.min(Rs,this.age+t)),!1):!1}}function iv(i){const t=Be(692),e=new Je(2,2),n=new wu;n.setIndex(e.index),n.setAttribute("position",e.attributes.position);const s=[],r=[],o=[],a=[[1,.82,.5],[.46,.94,.81],[.76,.69,1],[1,.66,.58],[.57,.82,1]];for(let p=-2;p<86;p++)for(let v=0;v<(p===-2?1:5);v++){const g=fs[v];s.push(v,p,t(),t()),r.push(g.x+.045,g.y+.06,g.z+.192),o.push(...a[v])}for(const[p,v,g]of[["grain",s,4],["sourcePoint",r,3],["tint",o,3]])n.setAttribute(p,new Ws(new Float32Array(v),g));const c={value:0},l={value:0},f={value:0},h={value:1},u=new Te({uniforms:{age:c,first:l,breath:f,focal:h,sceneDepth:{value:i}},transparent:!0,depthTest:!1,depthWrite:!1,blending:jn,vertexShader:`
  attribute vec3 sourcePoint,tint;
  attribute vec4 grain;
  uniform float age,first,breath,focal;
  varying vec2 q;
  varying vec4 light;
  varying float flare;
  void main(){
   q=position.xy;
   float i=grain.x,j=grain.y,k=grain.z,seed=grain.w;
   float delay=.72*mod(i-first+5.,5.);
   float t=age-delay;
   vec3 star=vec3(0.,6.37,0.),p=sourcePoint;
   float radius,front=0.;
   vec3 tangent=vec3(0.);
   float lengthwise=1.;
   flare=0.;
   light=vec4(tint,0.);
   if(j < -1.5){
    // An amber aureole with a fine diffraction cross. Keep the points
    // of the original gold star visible through its centre.
    float gain=smoothstep(25.5,38.7,age);
    float bloom=sin(3.14159*smoothstep(30.,40.,age));
    radius=1.18+.19*breath+.16*bloom;
    light=vec4(1.,.755+.055*breath,.39,gain*(.59+.2*breath+.19*bloom));
    front=.17;flare=1.;p=star;
   }else if(j < -.5){
    radius=.68;
    front=.105;
    light.a=(.62+.09*cos(t*1.44))*smoothstep(0.,1.28,t)*(1.-smoothstep(3.,12.8,t));
   }else{
    // Stagger both ends. The tail is still rising as the leaders turn
    // above the eaves. Every density level samples the whole ribbon.
    float lag=fract(j*.618034+.032*k);
    float leave=.18+delay+lag*(14.8-delay)+.55*seed;
    float land=26.+.75*delay+(13.55-.75*delay)*lag+.32*seed;
    float s=clamp((age-leave)/(land-leave),0.,1.);
    float u=s+.027*sin(6.283*s)*sin(i*1.93+age*.16);
    float v=1.-u;
    float phi=i*2.4;
    // Lift clear of the stocking and the eaves, then bank over the fir.
    vec3 a=sourcePoint+vec3(sin(phi)*1.7,4.8+cos(phi),2.31);
    vec3 b=vec3(sourcePoint.x*.38+3.1*cos(phi),8.6+1.2*sin(phi),3.+1.75*sin(phi));
    p=v*v*v*p+3.*v*v*u*a+3.*v*u*u*b+u*u*u*star;
    tangent=v*v*(a-sourcePoint)+2.*v*u*(b-a)+u*u*(star-b);
    float ribbon=sin(3.14159*u),angle=phi+u*10.+age*.14+step(.63,k)*3.14;
    float spread=(.096+.19*seed+.19*k*k)*ribbon+.028*v;
    p+=spread*vec3(cos(angle+seed),.78*sin(angle),sin(angle+u*4.));
    p+=ribbon*.18*k*k*vec3(sin(32.*seed),cos(17.*k),0.);
    float glint=.78+.22*sin((.91+.38*seed)*t+seed*33.);
    radius=(.083+.085*seed)*glint;
    light.a=(.53+.31*seed)*glint*smoothstep(0.,.052,s)*(1.-smoothstep(.901,1.,s));
    light.rgb=mix(tint,vec3(1.,.86,.59),smoothstep(.76,1.,u));
    flare=seed>.94?.49:0.;
    lengthwise+=ribbon*(1.-smoothstep(.46,.91,seed))*(1.7+1.45*k);
   }
   vec4 eye=modelViewMatrix*vec4(p,1.);
   eye.z+=front;
   vec2 plane=position.xy;
   if(j>=0.){
    // Elongate the fine dabs along the perspective-projected Bézier.
    vec3 d=mat3(modelViewMatrix)*tangent;
    vec2 vel=d.xy*(-eye.z)+eye.xy*d.z;
    vec2 axis=length(vel)>.0001?normalize(vel):vec2(1.,0.);
    float farView=smoothstep(6.,22.,-eye.z);
    radius=max(radius,(3.8+farView*1.6)*(-eye.z)/focal);
    lengthwise*=1.+.34*farView;
    light.a*=1.09+.26*farView;
    plane=mat2(axis,vec2(-axis.y,axis.x))*(position.xy*vec2(lengthwise,1.));
    light.a*=smoothstep(.36,1.13,-eye.z);
   }
   eye.xy+=plane*radius;
   gl_Position=projectionMatrix*eye;
  }`,fragmentShader:`
  uniform sampler2D sceneDepth;
  varying vec2 q;
  varying vec4 light;
  varying float flare;
  void main(){
   if(light.a<.003||gl_FragCoord.z>texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).r+.000002)discard;
   float d=dot(q,q);
   float halo=.31*exp(-5.8*d)+.51*exp(-38.*d);
   float rays=exp(-94.*min(abs(q.x),abs(q.y)))*(1.-smoothstep(.01,.67,d));
   float highlight=flare>.9?.16:.81;
   float energy=halo+highlight*exp(-104.*d)+.74*flare*rays;
   gl_FragColor=vec4(light.rgb,light.a*energy);
  }`}),d=new ie(n,u);return d.frustumCulled=!1,d.renderOrder=10,d.visible=!1,{mesh:d,update(p,v,g,m,y,x,_){c.value=p.age*40/Rs,l.value=p.origin,f.value=x?0:.75*Math.sin(v*1.07)+.18*Math.sin(v*2.23)+.07*Math.cos(v*4.67),h.value=g.projectionMatrix.elements[5]*m*.5,d.visible=!_&&c.value>=0,n.instanceCount=p.ready?1:6+5*(y?28:g.aspect<.82?48:86)}}}const Vo=new j(.76,.55,-.34).normalize(),Hn=`
float salt(vec2 st){
 vec3 p=fract(st.xyx*vec3(.11369,.13787,.10991));
 p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);
}
float pigmentRow(vec2 uv,float travel){
 float pixel=max(fwidth(uv.y),fwidth(uv.x)*.56);
 // Compute the pixel footprint before row-specific travel. Adjacent rows
 // retain their own speed without an ever-growing shear in the mip filter.
 float row=salt(vec2(floor(uv.y),82.6));
 uv.x+=row*6.-travel*(.76+.46*row);
 vec2 cell=floor(uv);
 float seed=salt(cell);
 vec2 t=fract(uv)*2.-1.;
 t.y+=(t.x*t.x-.5)*(seed-.5)*.68;
 float k=abs(t.y)+.41*t.x*t.x*t.x*t.x;
 float streak=.12*sin(t.y*12.+seed*9.)*(1.-smoothstep(.06,.55,pixel));
 float ridge=.36*exp(-22.*abs(t.y+.48))-.14*exp(-14.*abs(t.y-.55));
 float tip=1.-smoothstep(.69,1.12,k+.075*sin(8.*t.y+seed*9.));
 return (seed-.48+streak+ridge)*tip*(1.-smoothstep(.36,1.35,pixel));
}
float filbert(vec2 uv){return pigmentRow(uv,0.);}
`,bh=`
attribute vec3 anchor, along, across;
attribute vec4 pigment;
attribute vec3 relief;
uniform float phase;
#ifdef BREEZE
 attribute vec4 course;
 uniform sampler2D channel;
 uniform float span,pace;
 // Two rows store the centreline and its local tangent on the unit dome.
 // Use explicit interpolation so float linear filtering is not required.
 vec3 station(float x,int row){
  int n=textureSize(channel,0).x-1;
  float i=clamp(x/span,0.,1.)*float(n);
  int a=min(int(i),n-1);
  return mix(texelFetch(channel,ivec2(a,row),0).xyz,
             texelFetch(channel,ivec2(a+1,row),0).xyz,i-float(a));
 }
#endif
varying vec2 st;
varying vec4 paint;
varying float seed;
void main(){
 st=position.xy;
 paint=pigment;
 seed=relief.z;
 float barrel=1.-st.x*st.x;
 float width=.54+.46*barrel+.1*sin(seed*28.+st.x*4.);
 vec3 raised=normalize(cross(along,across))*relief.y;
 vec3 v=anchor+along*st.x+across*(width*st.y+barrel*relief.x)+raised*barrel*(1.-st.y*st.y);
 #ifdef BREEZE
  float lane=course.z;
  float wave=phase*.124+course.x*6.7-lane*.8;
  float travel=phase*pace*(1.-.29*lane*lane+.21*seed)+.029*(sin(wave)-sin(wave-phase*.124));
  // Each stroke follows a short stretch of its own spiral. Its change of
  // segment happens while fully transparent. The cloud never rotates as one.
  float u=fract(seed+travel);
  float life=smoothstep(.0,.095,u)*(1.-smoothstep(.882,1.,u));
  float s=course.x+.131*course.w*(u-seed);
  vec3 radial=normalize(station(s,0));
  vec3 x=normalize(station(s,1));
  vec3 y=normalize(cross(x,radial));
  float curl=sin(9.*s-phase*.143+1.1*lane);
  float offset=course.y*(1.+.105*curl)+.0041*course.w*sin(7.3*s-phase*.106+lane*.36);
  vec3 centre=normalize(radial+offset*y);
  v=centre*(length(anchor)+.39*curl)+x*(length(along)*st.x)+
    y*length(across)*(width*st.y+barrel*relief.x)-centre*relief.y*barrel;
  paint.a*=life*1.09;
  paint.rgb*=1.+.088*cos(s*18.-phase*.173+lane)+.043*curl;
 #endif
 #ifdef HALO
  float gleam=phase*(.158+.046*seed)+seed*15.+anchor.y*.11;
  v+=along*.41*sin(gleam);
  paint.a*=.924+.076*cos(gleam);
  paint.rgb*=1.+.083*sin(gleam+.7);
 #endif
 gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`,Eh=`
varying vec2 st;
varying vec4 paint;
varying float seed;
uniform float amount;
uniform float lamplight;
uniform float polarLight;
void main(){
 float tooth=st.y*18.+seed*69.+st.x*(1.8+seed);
 float face=abs(st.x)+.068*sin(tooth)+.055*cos(tooth*1.64);
 float edge=1.-smoothstep(.74,1.04,face);
 float groove=.083*sin(tooth)+.064*sin(tooth*1.88);
 float relief=.14*exp(-18.*abs(st.y+.58))-.105*st.y;
 float blend=paint.a*amount*edge*(1.-smoothstep(.8,1.04,abs(st.y)));
 vec3 c=paint.rgb*(1.+(relief+groove)*(1.-smoothstep(.3,1.6,fwidth(st.y))))+.019*(1.-st.x*st.x);
 #ifdef GROUND
  c+=vec3(.46,.236,.054)*lamplight*exp(-.42*pow(abs(length(vGround)-1.74),2.));
  c+=vec3(.006,.046,.039)*polarLight;
 #endif
 #ifdef SOLID
  if(blend<.32)discard;
  blend=1.;
 #endif
 gl_FragColor=sRGBTransferEOTF(vec4(c,blend));
 #include <colorspace_fragment>
}`;class Vi{centers=[];u=[];v=[];colors=[];shape=[];course=[];bounds=new ri;padding=0;rnd;constructor(t=941){this.rnd=Be(t)}get count(){return this.shape.length/3}stroke(t,e,n,s,r,o,a={}){const c=new j().crossVectors(n,e);if(c.lengthSq()<1e-12)return;c.setLength(r*.5);const l=new j().crossVectors(c,n).setLength(s*.5),f=o.clone().convertLinearToSRGB();this.centers.push(t.x,t.y,t.z),this.u.push(l.x,l.y,l.z),this.v.push(c.x,c.y,c.z),this.colors.push(f.r,f.g,f.b,a.alpha??1),a.course&&this.course.push(...a.course),this.shape.push(a.bend??0,a.height??r*.06,this.rnd()),this.bounds.expandByPoint(t),this.padding=Math.max(this.padding,s+r)}tiles(t,e,n){const s=new Map;for(let o=0;o<this.count;o++){const a=3*o,c=4*o,l=new j().fromArray(this.centers,a),f=[l.x,l.y,l.z].map(u=>Math.floor((u+t*.5)/t)).join("/");let h=s.get(f);h||(h=new Vi,s.set(f,h)),h.centers.push(l.x,l.y,l.z),h.bounds.expandByPoint(l),h.u.push(this.u[a],this.u[a+1],this.u[a+2]),h.v.push(this.v[a],this.v[a+1],this.v[a+2]),h.colors.push(this.colors[c],this.colors[c+1],this.colors[c+2],this.colors[c+3]),h.shape.push(this.shape[a],this.shape[a+1],this.shape[a+2]),e.flow&&h.course.push(this.course[c],this.course[c+1],this.course[c+2],this.course[c+3]),h.padding=this.padding}const r=new Ie;for(const o of s.values()){const a=o.batch(e);a.renderOrder=n,r.add(a)}return r}batch(t={}){const e=new wu,n=[],s=[],r=t.segments??3,o=t.solid?3:2;for(let c=0;c<=r;c++)for(let l=0;l<o;l++){n.push(2*c/r-1,2*l/(o-1)-1,0);const f=c*o+l;c<r&&l<o-1&&s.push(f,f+o,f+1,f+1,f+o,f+o+1)}e.setIndex(s),e.instanceCount=this.count,e.setAttribute("position",new se(n,3));for(const[c,l,f]of[["anchor",this.centers,3],["along",this.u,3],["across",this.v,3],["pigment",this.colors,4],["relief",this.shape,3]])e.setAttribute(c,new Ws(new Float32Array(l),f));t.flow&&e.setAttribute("course",new Ws(new Float32Array(this.course),4)),e.boundingSphere=this.bounds.getBoundingSphere(new Gi),e.boundingSphere.radius+=this.padding+(t.flow?18:0);const a=new Te({transparent:!t.solid,side:Oe,depthTest:t.depth??!0,depthWrite:!!t.solid,defines:{BREEZE:!!t.flow,HALO:!!t.halo,GROUND:!!t.ground,SOLID:!!t.solid},uniforms:{...t.flow?{channel:{value:t.flow.channel},span:{value:t.flow.span},pace:{value:t.flow.pace}}:{},phase:t.time??{value:0},amount:t.amount??{value:1},lamplight:t.light??{value:0},polarLight:t.aurora??{value:0}},vertexShader:t.ground?`varying vec2 vGround;
`+bh.replace("st=position.xy;","st=position.xy;vGround=anchor.xz;"):bh,fragmentShader:t.ground?`varying vec2 vGround;
`+Eh:Eh});return a.forceSinglePass=!0,new ie(e,a)}}function sv(i,t,e,n,s,r){const o=t(n,s),a=(t(n+.04,s)-o)*25,c=(t(n,s+.04)-o)*25,l=new j(-a,1,-c).normalize(),f=new j(.46+c*.65,0,-a*.6+.095*Math.sin(n*1.1+s*.7)+.09*(e()-.5)),h=new re([6716357,9210059,5666980,10738671,14277355,8169929][Math.floor(e()*6)]);h.multiplyScalar(.38+Math.max(l.dot(Vo),0)*.8),i.stroke(new j(n,o+.008,s),f,l,r,r*(.09+.17*e()),h,{alpha:.22+e()*.5,bend:(e()-.5)*1.3,height:.004})}function rv(i,t,e={value:1},n=16,s=27){const r=Be(i),o=new us,a=[],c=new Vi(i+3);for(let d=0;d<n;d++){const p=.125+.857*d/n,v=7+Math.floor(3*r()),g=.235*(1-p)**.79;for(let m=0;m<v;m++){let y=function(B,U){return Le(x+U*(.37+.19*B),.006+_*B,p+M-B*T-.033*B*Math.abs(U)-_*.1*Math.sin(B*4))};const x=Me*(m+.34*r())/v+d*2.39,_=g*(.58+.62*r()),T=_*(.2+.32*r())-.018,M=r()*.038,A=new fe([1056834,1188674,1914190,1454148,1654610][Math.floor(5*r())]),C=r()>.33,S=Le(x,.74,.65).normalize(),b=.32+.63*Math.max(S.dot(Vo),0)+.19*r(),P=new fe(C?7903427:2839138).multiplyScalar(b*.68),F=o.positions.length/3;for(let B=0;B<=3;B++){const U=B/3;for(let X=0;X<=4;X++){const G=X*.5-1,V=y(U+(B===3?r()*.14:0),G),nt=A.clone().lerp(P,Math.min(1,U*(1.18-.76*Math.abs(G))*(.63+.57*r())));if(o.point(V,nt),a.push(U,G),X&&B){const rt=F+B*5+X;o.indices.push(rt-6,rt-1,rt,rt-6,rt,rt-5)}}}if(s<16){const B=Be(i*7+d*83+m*1147);for(let U=0;U<5;U++){const X=U*.46-.93,G=y(.71,X),V=y(.95,X+.15),nt=y(1.06+B()*.21,X+(B()-.5)*.4);nt.y-=B()*.041,o.triangle(G,V,nt,A.clone().lerp(P,B()*.88)),a.push(.71,X,.95,X+.15,1.17,X)}}const W=Be(i+d*83+m*1181);for(let B=0;B<s;B++){const U=W,X=s<16?.46+U()*.62:.23+U()*.81,G=U()*2-1,V=y(X,G);V.y+=.003+U()*.008;const nt=y(X+.14,G+(G>0?1:-1)*(.04+U()*.31)).sub(V),St=Le(x+Math.PI*.5,1,0).cross(nt).normalize();St.y<0&&St.negate();const It=C&&Math.abs(G)<.66&&U()<.77,Zt=new fe(It?U()<.32?11258084:7248072:U()>.5?2708849:2310236).multiplyScalar(b*(.58+.68*U())),Wt=.012+_*(.12+.26*U());c.stroke(V,nt,St,Wt,.005+.014*U(),Zt,{height:.002,bend:U()-.5})}}}const l=o.geometry();l.setAttribute("uv",new se(a,2));const f=new Te({uniforms:{amount:e},defines:{STROKES:t!=="geometry"},side:Oe,vertexColors:!0,vertexShader:`varying vec3 c;varying vec2 v;varying float depth;
  void main(){vec4 p=modelViewMatrix*vec4(position,1.);depth=-p.z;c=color;v=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 c;varying vec2 v;varying float depth;uniform float amount;
  ${Hn}
  void main(){
   vec3 tint=c;
   #ifdef STROKES
    vec2 u=vec2(v.x,v.y*(1.+.77*v.x));
    float mark=filbert(u*vec2(4.,9.))+.62*filbert(u*vec2(9.,24.)+8.);
    tint*=1.+amount*mark*1.14;
   #endif
   gl_FragColor=vec4(mix(tint,vec3(.126,.192,.342),.62*smoothstep(11.,32.,depth)),1.);
   #include <colorspace_fragment>
  }`}),h=new Ie;h.add(new ie(l,f));const u=new ie(new On(.003,.014,.97,7),new si({color:1516089}));return u.position.y=.482,h.add(u),c.count&&h.add(c.batch({solid:!0,segments:2})),h}function Th(i,t,e){const s=new us,r=[],o=e?66:46,a=e?8.91:6.75,c=7;for(let f=0;f<=500;f++){const h=Me*f/500,u=h+(e?.78:0),d=Math.sin(u*5+Math.sin(u*9))*.45+Math.sin(u*13)*.33+Math.sin(u*23)*.17+.07*Math.sin(u*71)+.07*Math.cos(u*119),p=a*(1+d*.58),v=Ee(.42+.26*Math.cos(u*24)+.16*Math.sin(u*61)+.24*Math.sin(u*14)+.13*Math.sin(u*123));for(let g=0;g<=c;g++){const m=g/c,y=h+.041*m*Math.sin(u*12)+.013*Math.sin(u*38+m*5)*m,x=o+4*Math.sin(u*7)-m*12+Math.sin(u*49+m),_=Le(Math.PI-y,x,p*(1-m)-m*1.9),T=Ee((.5-m+.2*Math.sin(u*31)+.16*Math.sin(u*107+m*4))*3),M=new fe(e?4808593:2571882).lerp(new fe(e?8032697:5534886),v*(.31+T*.69));M.lerp(new fe(11256287),T*Ee(v-.42)*.46);const A=s.point(_,M);r.push(f*.43+m*3.6,m*12),g&&f&&s.indices.push(A-c-2,A-c-1,A,A-c-2,A,A-1)}}const l=s.geometry();l.setAttribute("uv",new se(r,2)),i.add(new ie(l,new Te({side:Oe,vertexColors:!0,uniforms:t,vertexShader:`varying vec2 st;varying vec3 tint;
   void main(){st=uv;tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;varying vec3 tint;uniform float paint,aurora;uniform vec3 hue;
   ${Hn}
   void main(){
    float k=filbert(st.yx*vec2(1.4,4.8))+.74*filbert(st.yx*vec2(3.,8.)+.45);
    vec3 c=tint*(1.+k*(.13+paint*.27));
    c+=aurora*hue*.055;
    gl_FragColor=vec4(mix(c,vec3(.124,.183,.33),smoothstep(2.,17.,st.y)*.79),1.);
    #include <colorspace_fragment>
   }`})))}function ov(i,t){const e=Be(i),n=new us,s=t>7?7:5;for(let r=0;r<t;r++){const o=.143+r*.855/t,a=(1-o)*.125,c=.221*(1-o)**.79+.011,l=r*2.02;for(let f=0;f<s;f++){const h=Me*(f+.16*e())/s+l,u=c*(.83+.51*e()),d=new j(0,Math.min(1,o+.148+e()*.052),0),p=o+.032*e()-a*.48,v=Le(h-.73,u*.61,p+.042),g=Le(h,u*(.91+.31*e()),p-.009),m=Le(h+.8,u*.55,p+.016),y=Le(h,u*.89,p-.039-e()*.068),x=new fe(e()>.43?5469336:2904184).multiplyScalar(.46+.26*e()+.39*Math.max(0,Le(h,.87,.49).dot(Vo))),_=new fe(1320774).multiplyScalar(.63+.66*e());if(n.triangle(d,v,g,_),n.triangle(d,g,m,x.clone().multiplyScalar(.57)),n.triangle(v,y,m,_),t>5){const T=Le(h-.37,u*1.13,p-.056);n.triangle(v,g,T,x.clone().multiplyScalar(.71))}t>7&&(n.triangle(v,g,d.clone().lerp(m,.41),x),n.triangle(g,y,m,_))}}return n.geometry()}function av(i,t){const e=Be(4811);Th(i,t,!0),Th(i,t,!1);const n=[],s=new si({side:Oe,vertexColors:!0});s.onBeforeCompile=c=>{c.uniforms.painter=t.paint,c.vertexShader=`varying vec3 twig;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
twig=position;`),c.fragmentShader=`varying vec3 twig; uniform float painter;
`+Hn+c.fragmentShader.replace("#include <opaque_fragment>",`
    vec2 uvTree=vec2(twig.y+.52*length(twig.xz),twig.x+.43*twig.z);
    outgoingLight*=1.+(.58+painter*.9)*filbert(uvTree*vec2(18.,104.));
    #include <opaque_fragment>`)};for(const[c,l,f,h]of[[5,163,28,4.72],[7,119,19,4.61],[9,54,12,3.75]]){const u=Array.from({length:6},()=>new Xn);for(let d=0;d<l;d++){const p=((d+e()*.87)/l-.5)*5.4,v=f+e()*4+.74*Math.cos(p*11);if(Math.abs(p)>1.59&&v<20&&v*Math.sin(Math.PI-Math.abs(p)-1.06)<4)continue;const g=(.49+e()*.7)*h*(.92+.19*Math.cos(p*14)),m=Le(Math.PI-p,v,0);if(m.z>1.6&&m.z<27&&Math.abs(m.x)<14.5)continue;m.y=Xe(m.x,m.z)-g*.088,n.push([m.x,m.z,g]);const y=g*(.53+.47*e());u[Math.floor(d*6/l)].put(m,new j(y,g,y),new fe().setScalar(.52+e()*.54),new vn().setFromEuler(new Tn(.05*(e()-.5),e()*Me,(e()-.5)*.19)))}if(c===5){const d=Be(761);for(let p=0;p<51;p++){const v=2.8+d()*4.42,g=p*.83-20.74,m=28.5+3.12*d(),y=new j(g,Xe(g,m)-v*.106,m);u[p<25?0:5].put(y,new j(v*.84,v,v*.91),new fe(.45,.56,.74)),n.push([g,m,v])}}u.forEach((d,p)=>i.add(d.mesh(ov(c*53+p,c),s)))}const r=[[-1.58,8.68,8.78],[-1.31,7.9,7.3],[-1.08,9.2,5.36],[-.96,11.3,4.16],[-.85,7.25,5.99],[-.647,10.2,4.83],[-.447,8.8,3.59],[-.27,10.5,2.58],[.35,10.1,2.42],[.53,9.3,5.26],[.712,8.6,4.51],[.914,9.4,4.29],[1.166,9.5,5.82],[1.421,8.25,6.43],[1.62,7.91,9.15]],o=sl;for(const[c,l,f]of o)r.push([Math.atan2(c,-l),Math.hypot(c,l),f]);const a=[];return r.forEach(([c,l,f],h)=>{const u=rv(9348+h*11,"hybrid",t.paint,h<15?14:10,h<15?9:6),d=Le(Math.PI-c,l,0);d.y=Xe(d.x,d.z)-f*.066,u.position.copy(d);const p=f*(.84+e()*.26);u.rotation.y=e()*Me,u.rotation.z=(e()-.5)*.12,u.scale.set(p,f,p),i.add(u),a.push(u),n.push([d.x,d.z,f])}),{roots:n,near:a}}const al=[[-1.28,2.47,.72,.5,.28,9709110],[-.28,2.39,.49,.38,-.2,14727034],[1.12,2.15,.65,.67,-.32,1462864]];function cv(i,t){const n=new Je(2,2,148,148).rotateX(-Math.PI/2),s=n.attributes.position,r=[],o=a=>a*(10+36*a*a);for(let a=0;a<s.count;a++){const c=o(s.getX(a)),l=o(s.getZ(a));s.setXYZ(a,c,Xe(c,l),l);let f=1;for(const[h,u,d]of i){const p=c-h,v=l-u;if(Math.abs(p)>d||Math.abs(v)>d)continue;const g=Math.hypot(p,v)/d,m=Math.abs(p*.72+v*.695)/d;f=Math.min(f,.47+.53*Ee(g*3.1),.58+.42*Ee(m*6+g*.76+(p-v>0?.5:0)))}r.push(f)}return n.computeVertexNormals(),n.setAttribute("shade",new se(r,1)),new ie(n,new Te({uniforms:t,vertexShader:`attribute float shade;varying vec3 n,p;varying float occlusion;
   void main(){occlusion=shade;p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 n,p;varying float occlusion;uniform float light,paint,aurora; uniform vec3 hue;
   ${Hn}
   void main(){
    float r=length(p.xz),d=distance(cameraPosition,p);
    vec3 N=normalize(n);
    vec2 u=p.xz+vec2(.14*cos(1.4*p.z),p.y*.53+.101*sin(p.x*1.45+p.z));
    vec2 v=mat2(.77,-.638,.638,.77)*u;
    float broken=filbert(v*vec2(6.8,13.)+.32);
    float brush=filbert(u*vec2(4.6,14.))*(.72+.35*broken)+.55*filbert(v*vec2(9.,25.)+.47)+.34*broken;
    float g=salt(floor(p.xz*162.));
    float micro=1.-smoothstep(.005,.024,length(fwidth(p.xz)));
    float m=sin(p.z*1.3+p.x*1.7+.8*sin(p.x*1.9))+sin(p.x*3.-p.z*2.+p.y*2.);
    float stripe=p.x*.79+p.z*.66+.18*m;
    float trail=smoothstep(-.35,.58,sin(stripe*3.+sin(p.z)*.8)+.22*m);
    float diffuse=clamp(dot(N,normalize(vec3(.84,.62,-.41)))+.22*p.y-.055*m,0.,1.);
    float shade=occlusion*(1.-.53*smoothstep(2.8,7.,r+m*.53))*(1.-.13*trail*smoothstep(2.,5.,r));
    vec3 color=mix(vec3(.128,.172,.373),vec3(.649,.819,.942),diffuse);
    color+=hue*.139*aurora*(.69+.31*sin(p.x*.6));
    color+=paint*vec3(.033,.009,.035)*m;
    color*=shade;
    float ao=(.52+.48*smoothstep(.9,2.39,r))*(1.-.67*exp(-r*r*.7));
    for(int i=0;i<3;i++){
     vec3 gift=i==0?vec3(-1.28,2.47,.72):i==1?vec3(-.28,2.39,.49):vec3(1.12,2.15,.65);
     vec2 delta=(p.xz-gift.xy)/gift.z;
     ao*=1.-.83*(1.-smoothstep(.36,.86,length(delta*vec2(.94,1.12))));
    }
    float pool=exp(-pow(abs(r-1.65),2.)*.42)*(.825+.14*sin(3.5*p.x+p.z*1.44)+.05*m);
    color+=light*pool*vec3(.694,.374,.075);
    color+=brush*(.031+paint*.174)*mix(vec3(.86,.94,1.),vec3(1.,.72,.27),light*pool);
    color*=ao;
    float fringe=smoothstep(5.6,11.,r);
    color+=fringe*vec3(.053,.086,.157)*(.63+.49*diffuse);
    float road=1.-smoothstep(.67,1.66,abs(p.x-.39*sin(.76*p.z)-.18*m));
    color+=vec3(.19,.174,.165)*road*smoothstep(9.,15.,p.z);
    float wick=0.;
    for(int j=0;j<5;j++){
     vec2 foot=vec2(j==0?-2.45:j==1?1.63:j==2?-1.82:j==3?2.08:-2.36,13.7+float(j)*2.28);
     vec2 s=p.xz-foot;
     wick+=exp(-dot(s,s)*.71);
    }
    vec2 door=p.xz-vec2(10.8,6.44);
    vec2 den=p.xz-vec2(-9.8,6.2);
    vec2 grotto=p.xz-vec2(-8.,17.6);
    color+=vec3(.64,.31,.058)*(wick+.75*exp(-dot(door,door)*.37)+.64*exp(-dot(den,den)*.54)+.39*exp(-dot(grotto,grotto)*.45));
    vec2 hare=(grotto-vec2(-.25,.36))*vec2(1.7,2.52);
    color*=1.-.64*exp(-dot(hare,hare))-.34*exp(-dot(den,den)*2.3);
    color*=.63+.37*smoothstep(-.13,.51,max(abs(door.x)-2.14,door.y+.43));
    color=mix(color,vec3(.349,.442,.662),smoothstep(11.,32.,d));
    color+=((g-.5)*.038+step(.998,g)*.27*shade)*micro*(1.-smoothstep(8.,14.,d));
    gl_FragColor=sRGBTransferEOTF(vec4(color,1.));
    #include <colorspace_fragment>
   }`}))}function lv(i,t){const{roots:e,near:n}=av(i,t);i.add(cv(e,t));const s=Be(3017),r=new Vi(981);for(let f=0;f<6700;f++){const h=s()*Me,u=2.28+7.6*s();sv(r,Xe,s,Math.cos(h)*u,Math.sin(h)*u,.144+.42*s())}const o={value:t.paint.value*.51},a=r.batch({segments:2,ground:!0,...t,amount:o});a.onBeforeRender=()=>{o.value=t.paint.value*.51},a.renderOrder=2,i.add(a);const c=new Vi(601),l=new Xn;for(let f=0;f<116;f++){const h=Me*s(),u=3.68+s()*5.76,d=Math.sin(h)*u,p=Math.cos(h)*u,v=(.135+s()**2*.27)*Ee(Math.abs(d)/2.87+.25);for(let g=0;g<22;g++){const m=d+s()*.51,y=p+s()*.34,x=new j(m,Xe(m,y)-.04,y),_=new j((s()-.5)*.51,v*(.54+s()*.62),.27*(s()-.5)),T=new fe([3429243,3362924,6852275,3492720,2047579][g%5]);c.stroke(x.clone().addScaledVector(_,.5),_,new j(s()-.5,0,s()-.5),_.length(),.009+s()*.024,T,{bend:s()*2.65,height:.002}),f%6===0&&g%4===0&&l.put(x.clone().add(_),new j(.017,.021,.016),new fe(10305616))}}return i.add(c.batch({solid:!0,segments:2}),l.mesh(new qn(1,0),new Eo)),n}function Ps(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new De;let l=0;for(let f=0;f<i.length;++f){const h=i[f];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0;const h=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+f);f+=i[u].attributes.position.count}c.setIndex(h)}for(const f in r){const h=Ah(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<h;++u){const d=[];for(let v=0;v<o[f].length;++v)d.push(o[f][v][u]);const p=Ah(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}return c}function Ah(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const f=i[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new yn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const h=c/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){const v=f.getComponent(u,p);a.setComponent(u+h,p,v)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}const ir=new D;function Gn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ir.copy(t),ir[n]=0,ir.normalize();const l=.5*o/(o+a),f=1-ir.angleTo(i)/c;return Math.sign(ir[e])===1?f*l:a/(o+a)+l+l*(1-f)}class Nr extends Si{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new D,l=new D,f=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new D,g=.5/o;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=f.x*Math.sign(c.x)+l.x*r,h[m+1]=f.y*Math.sign(c.y)+l.y*r,h[m+2]=f.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[y+0]=Gn(v,l,"z","y",r,n),d[y+1]=1-Gn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-Gn(v,l,"z","y",r,n),d[y+1]=1-Gn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-Gn(v,l,"x","z",r,t),d[y+1]=Gn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Gn(v,l,"x","z",r,t),d[y+1]=1-Gn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Gn(v,l,"x","y",r,t),d[y+1]=1-Gn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=Gn(v,l,"x","y",r,t),d[y+1]=1-Gn(v,l,"y","x",r,e);break}}static fromJSON(t){return new Nr(t.width,t.height,t.depth,t.segments,t.radius)}}const sn=16104532,cn=16773055,Ao=11135743,Du=new Ln({vertexColors:!0,metalness:.41,roughness:.31,side:Oe});Du.onBeforeCompile=i=>{i.vertexShader=`varying vec3 grain;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
grain=position;`),i.fragmentShader=`varying vec3 grain;
`+Hn+i.fragmentShader.replace("#include <opaque_fragment>",`
  float fleck=filbert(grain.xy*vec2(76.,260.)+grain.z*21.);
  outgoingLight=outgoingLight*(.85+.32*fleck)+diffuseColor.rgb*.38;
  #include <opaque_fragment>`)};class Mn{parts=[];put(t,e,n=0,s=0,r=0,o=0){const a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),a.rotateZ(o),a.translate(n,s,r);const c=new Float32Array(a.attributes.position.count*3),l=new re(e);for(let f=0;f<c.length;f+=3)l.toArray(c,f);a.setAttribute("color",new yn(c,3)),this.parts.push(a)}oval(t,e,n,s,r,o=r,a=r,c=0){this.put(new wi(1,14,9).scale(r,o,a),t,e,n,s,c)}stroke(t,e,n,s){const r=new oi(e.map(([o,a])=>new j(o,a,s)));this.put(new hs(r,Math.max(3,e.length*3),n,6),t)}enamel(t,e,n,s=.018,r=.004){const o=new tl(e.map(a=>new dt(...a)));this.put(new zo(o,{depth:s,bevelThickness:r,bevelSize:r,bevelSegments:3}),t,0,0,n-s/2)}star(t,e,n,s,r,o=5){this.enamel(t,Array.from({length:o*2},(a,c)=>{const l=c*Math.PI/o,f=c%2?r*.44:r;return[e+Math.sin(l)*f,n+Math.cos(l)*f]}),s,r*.14,r*.046)}mesh(t=Du){return new ie(Ps(this.parts),t)}}function hv(i,t){const e=[],n=[];function o(l,f){const h=Math.cos(l*1.989),u=Math.cos(1.989),d=Math.max(1e-4,(h-u)/(1-u));return new j(.013-.21*h+.075*d*(1-Math.cos(f)),.212*Math.sin(l*1.989),.065*Math.sin(f)*d**.74)}for(let l=0;l<=92;l++)for(let f=0;f<32;f++){const h=l*32+f,u=l*32+(f+1)%32;e.push(...o(l/92*2-1,f*Me/32).toArray()),l&&n.push(h-32,u-32,h,u-32,u,h)}const a=new De;a.setAttribute("position",new se(e,3)),a.setIndex(n),a.computeVertexNormals();const c=new Ln({roughness:.27,transparent:!0,opacity:.87,side:Oe,depthWrite:!1});c.onBeforeCompile=l=>{l.vertexShader=`varying vec3 moon;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
moon=position;`),l.fragmentShader=`varying vec3 moon;
`+Hn+l.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 arc=vec2(atan(moon.y,.07-moon.x),length(vec2(moon.x-.048,moon.y)));
   float pigment=filbert(arc*vec2(7.,128.))+.45*filbert(arc*vec2(19.,305.));
   float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.4);
   vec3 pearl=mix(vec3(.27,.52,.84),vec3(1.,.78,.32),smoothstep(.141,.249,arc.y+.021*sin(3.*arc.x)));
   outgoingLight=pearl*(.53+.41*pigment+.18*outgoingLight)+edge*vec3(.69,.58,.25)+vec3(.06,.05,.033);
   diffuseColor.a=.77+.18*edge;
   #include <opaque_fragment>`)},i.add(new ie(a,c));for(const l of[0,Math.PI,.52]){const f=Array.from({length:42},(h,u)=>o(u/21-.975,l));t.put(new hs(new oi(f),64,l===.52?.0016:.0034,7),l===Math.PI?cn:sn)}t.star(cn,.069,.04,.006,.052,4),t.star(sn,.145,-.064,.011,.021,4);for(let l=0;l<11;l++){const f=o(-.69+l*.134,1.14);t.oval(l%2?cn:sn,f.x,f.y,f.z,.0038+.0022*Math.cos(l*1.8))}for(let l=0;l<8;l++)t.oval(l%2?Ao:cn,.12+.047*Math.sin(l*2.1),.154-l*.036,.032,.002+l%3*.0016)}function Co(i){const t=new Ie,e=new Mn;if(i===0){e.star(sn,0,0,0,.197),e.star(11225891,0,0,.023,.142),e.star(cn,0,0,.038,.111),e.oval(16025397,0,0,.055,.039,.039,.027);for(let n=0;n<5;n++)e.oval(cn,.155*Math.sin(n*Me/5),.155*Math.cos(n*Me/5),.02,.009)}else if(i===1){for(const n of[-1,1])for(let s=0;s<13;s++){const r=s/13,o=-.131+.3*r,a=.035*Math.sin(o*7),c=n*(.031+.068*Math.sin(2.9*r))*(n<0?.82:1)*(s===4?.73:1);e.enamel([6799054,12116690,16768923,15267291][(s+(n+1))%4],[[a,o],[a+c,o+.07-r*.019],[a+.48*c,o+.059],[a,o+.037]],.006*Math.sin(s),.009,.0017)}e.stroke(sn,[[-.026,-.219],[-.031,-.124],[.005,.023],[.04,.221]],.006,.017),t.rotation.z=-.23}else if(i===2)hv(t,e);else if(i===3){const n=new tl;n.moveTo(0,-.167),n.bezierCurveTo(-.24,.009,-.143,.216,0,.094),n.bezierCurveTo(.143,.216,.24,.009,0,-.167);for(const[s,r,o]of[[1,0,sn],[.88,.023,11805251],[.8,.035,14564683]])e.put(new zo(n,{depth:.03,bevelSize:.009,bevelThickness:.01,bevelSegments:4,curveSegments:24}).scale(s,s,1),o,0,0,r-.03);e.star(cn,0,0,.051,.05,4),e.stroke(16751485,[[-.1,.042],[-.079,.085],[-.05,.083]],.005,.047)}else if(i===4){for(let n=0;n<6;n++){const s=n*Me/6,r=(o,a=0)=>[Math.sin(s)*o+Math.cos(s)*a,Math.cos(s)*o-Math.sin(s)*a];e.stroke(Ao,[[0,0],r(.187)],.009,0);for(const o of[.078,.117])e.stroke(o>.1?cn:Ao,[r(o+.036,-.039),r(o),r(o+.036,.039)],.006,.006);e.oval(cn,...r(.18),0,.013)}e.star(sn,0,0,.014,.073,6),e.oval(12253951,0,0,.027,.033)}else if(i===5){e.put(new Nr(.345,.229,.026,2,.011),13871224);for(const n of[-1,1])e.enamel(n>0?15849124:15519899,[[n*.167,-.107],[n*.167,.106],[n*.014,-.008]],.015,.004,.0023);e.enamel(16770233,[[-.165,-.107],[.165,-.107],[0,.016]],.022,.005,.002),e.enamel(12289369,[[-.165,.099],[.165,.099],[0,-.042]],.026,.006,.002),e.enamel(16772041,[[-.167,.109],[.167,.109],[.015,-.025],[-.015,-.025]],.031,.006,.0024),e.stroke(13015378,[[-.15,.104],[-.078,.045],[0,-.019],[.078,.045],[.15,.104]],.0014,.036),e.oval(8460327,0,-.018,.04,.043,.041,.012),e.put(new zn(.034,.0039,6,26),12336186,0,-.018,.049),e.star(sn,0,-.018,.052,.021,6)}else{const n=[[0,.135],[.027,.134],[.045,.128],[.063,.115],[.075,.102],[.083,.085],[.087,.058],[.092,.028],[.109,-.055],[.146,-.097],[.146,-.116],[.125,-.114],[.084,-.047],[.068,.05],[0,.097]];e.put(new js(n.map(([s,r])=>new dt(s,r)),48),14258242);for(const[s,r]of[[.138,-.084],[.145,-.11],[.093,.02]])e.put(new zn(s,.006,8,36).rotateX(1.57),cn,0,r);e.oval(12411177,0,-.128,0,.037,.041,.037),e.put(new zn(.039,.006,8,30),sn,0,.157),e.star(cn,0,-.014,.103,.032,4);for(let s=0;s<24;s++){const r=Me*s/24;e.put(new Ur(.006).scale(1,1.46,1),s%2?10505759:cn,.114*Math.sin(r),-.062,.114*Math.cos(r))}}return t.add(e.mesh()),t}const Uu=new Ln({vertexColors:!0,roughness:.86});Uu.onBeforeCompile=i=>{i.vertexShader=`varying vec3 paper;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
paper=position;`),i.fragmentShader=`varying vec3 paper;
`+Hn+i.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  vec2 fiber=paper.xy+paper.z*vec2(.62,.31);
  diffuseColor.rgb*=.96+.17*filbert(fiber*vec2(42.,189.))+.10*filbert(fiber*vec2(125.,498.));
 `)};const uv=new Ln({vertexColors:!0,roughness:.43,metalness:.13});function Nu(){const i=new Ie,t=new Mn,e=new Mn;t.put(new Nr(.345,.229,.028,2,.011),14991246);for(const o of[-1,1])t.enamel(o>0?16047021:15980969,[[o*.167,-.107],[o*.167,.106],[o*.014,-.008]],.015,.004,.0023);t.enamel(16770749,[[-.164,-.106],[.164,-.106],[0,.018]],.022,.005,.002),t.enamel(12095844,[[-.165,.099],[.165,.099],[.017,-.037],[-.018,-.036]],.026,.006,.002),t.enamel(16772556,[[-.167,.109],[.167,.109],[.017,-.026],[-.019,-.025]],.031,.006,.0024),t.stroke(13345139,[[-.15,.103],[-.082,.045],[-.008,-.021],[.019,-.023],[.081,.044],[.152,.103]],.0012,.036);const n=(o,a)=>Array.from({length:48},(c,l)=>{const f=l*Me/48,h=o*(1+a*(.67*Math.sin(f*5+.8)+.39*Math.cos(f*9)));return[h*Math.cos(f),-.018+.94*h*Math.sin(f)]});e.enamel(4985123,n(.05,.14),.042,.013,.003),e.enamel(8201781,n(.044,.09),.049,.008,.002),e.enamel(5838631,n(.034,.03),.054,.004,.0018);const s=[[-.018,.025],[.003,.025],[.003,.022],[-.004,.0205],[-.004,-.019],[.009,-.019],[.016,-.014],[.02,-.004],[.023,-.005],[.021,-.024],[-.018,-.024],[-.018,-.021],[-.012,-.019],[-.012,.02],[-.018,.022]];e.enamel(12879718,s.map(([o,a])=>[o,a-.018]),.057,.003,8e-4);const r=Array.from({length:10},(o,a)=>{const c=1.48+a*.189;return[.039*Math.cos(c),-.018+.037*Math.sin(c)]});return e.stroke(11227465,r,.0014,.056),i.add(t.mesh(Uu),e.mesh(uv)),i}const Fs={value:0};function fv(){Fs.value=0}function dv(i,t,e){if(!i.name||e)return!1;const n=Math.floor(Fs.value*16);return Fs.value+=t,n!==Math.floor(Fs.value*16)}function zi(i,t,e="",n=!1){const s=new _u({vertexColors:n,transparent:!0,depthWrite:!1,side:Oe,shininess:67});return s.customProgramCacheKey=()=>t+e,s.onBeforeCompile=r=>{r.uniforms.minute=Fs;const o=`uniform float minute; varying vec3 cellPos;
`;r.vertexShader=o+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cellPos=position;
`+e),r.fragmentShader=o+Hn+r.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 q=cellPos;
   vec3 ray=normalize(vViewPosition);
   float edge=pow(max(0.,1.-abs(dot(normal,ray))),1.7);
   vec3 env=reflect(-ray,normal);
   float windowLight=pow(max(0.,dot(env,normalize(vec3(-.52,.54,.66)))),28.);
   float rimLight=pow(max(0.,dot(env,normalize(vec3(.88,.26,-.47)))),19.);
   ${t}
   #include <opaque_fragment>`)},new ie(i,s)}const lr=(i,t=44)=>new js(i.map(e=>new dt(...e)),t);function Ro(i,t){return new hs(new oi(i),i.length*3,t,7)}function pv(i,t,e){const n=new De,s=[],r=[];for(let o=0;o<=i;o++)for(let a=0;a<=t;a++){s.push(...e(o/i,a/t).toArray());const c=o*(t+1)+a;o&&a&&r.push(c-t-2,c-t-1,c,c-t-2,c,c-1)}return n.setAttribute("position",new se(s,3)),n.setIndex(r),n.computeVertexNormals(),n}function mv(){const i=new Ie,t=new Mn,e=Be(1125);i.name="A Heart in Snow";const n=(f,h)=>{const u=Math.sin(h),d=Math.cos(h)*(1+.37*u)*(1-.58*Math.min(0,u)**2),p=.145*d*Math.sin(f),v=Math.exp(-((p/.045)**2))*te.smoothstep(u,.38,1),g=.006+.185*u-.061*v+.081*p*(.4+u);return new j(p-.012*u+.008*Math.sin(2*h),g,.083*d*Math.cos(f)*(1-.32*v))},s=(f,h)=>{const u=pv(112,f,(p,v)=>h(Me*(p-.5),v)),d=u.attributes.normal;for(let p=0;p<=f;p++){const v=p+112*(f+1),g=new j().fromBufferAttribute(d,p).add(new j().fromBufferAttribute(d,v)).normalize();d.setXYZ(p,...g.toArray()),d.setXYZ(v,...g.toArray())}return u},r=zi(s(58,(f,h)=>n(f,(h-.5)*Math.PI)),`
  float band=q.y-.48*q.x+.027*cos(q.x*29.+q.y*18.);
  float strokes=filbert(vec2(q.x*32.,band*175.))+.6*filbert(vec2(q.x*68.,band*436.));
  float depth=smoothstep(.003,.092,abs(q.z));
  float ember=exp(-length((q.xy-vec2(-.021,-.055))*vec2(24.,17.)));
  float gleam=.5+.5*sin(band*100.+sin(54.*q.x)+1.3*strokes);
  vec3 wine=mix(vec3(.024,.002,.012),vec3(.235,.012,.033),.85*depth+.145*strokes+.065*gleam);
  outgoingLight=wine*(.59+.14*outgoingLight)+vec3(.26,.066,.012)*ember*(.58+.10*sin(.88*minute)+.47*strokes);
  float sky=smoothstep(.53,.99,env.y);
  float vein=exp(-abs(edge-.245)*35.)*(.63+.37*sin(41.*q.y));
  float thin=exp(-abs(env.x+.78)*31.)*smoothstep(.1,.66,env.z)*smoothstep(.0,.26,env.y);
  float facet=pow(max(0.,dot(env,normalize(vec3(.66,.31,.73)))),125.);
  outgoingLight+=vec3(.28,.026,.042)*vein+vec3(.19,.39,.69)*(.10*sky+.2*rimLight+.95*edge*edge+.63*thin)
   +vec3(.98,.69,.44)*(.27*facet+.067*windowLight);
  diffuseColor.a=.49+.38*depth+.52*edge;`);r.renderOrder=1,i.add(r);const o=f=>1.083+.085*Math.sin(f*3+.7)+.053*Math.sin(f*8)+.033*Math.cos(f*21)+.018*Math.sin(f*41),a=s(16,(f,h)=>{const u=Math.max(0,(h-.13)/.87),d=o(f)+(Math.PI*.5-o(f))*u,p=n(f,d),v=te.smoothstep(h,0,.21),g=.0024+.0024*Math.sin(f*4+.55)*Math.sin(Math.PI*u)+.0011*Math.cos(f*20+3*u)*(1-u);return p.y+=v*g-.002*(1-v),p.x+=.002*v*(1-u)*Math.sin(f),p.z+=.002*v*(1-u)*Math.cos(f),p}),c=new Ln({color:15593203,emissive:4738147,roughness:.96,side:Oe});i.add(new ie(a,c));for(let f=0;f<170;f++){const h=Me*e(),u=n(h,o(h)-.26*e()**4+.02),d=6e-4+.0029*e()**2;t.put(new qn(d),f%4?15398143:Ao,u.x+.001*Math.sin(h),u.y+.001,u.z+.0016*Math.cos(h))}for(let f=0;f<9;f++){const h=f*.34-1.37,u=n(h,o(h)-.18*e()),d=.003+.005*e();for(let p=0;p<3;p++){const v=d*Math.cos(p*1.047),g=d*Math.sin(p*1.047);t.stroke(14678783,[[u.x-v,u.y-g],[u.x+v,u.y+g]],51e-5,u.z+.0026)}}const l=zi(lr([[0,-.049],[.006,-.047],[.011,-.042],[.012,-.036],[.011,-.03],[.006,-.02],[.002,-.009],[.0015,.001],[0,.003]]),`
  float t=mod(minute,7.8);
  outgoingLight=vec3(.085,.185,.34)+vec3(.6,.82,1.)*(edge+1.4*windowLight+.86*rimLight+1.3*(1.-smoothstep(-.049,-.041,q.y)));
  diffuseColor.a=(.38+.62*edge+.59*windowLight)*(1.-smoothstep(5.99,6.39,t));`,`
  float t=mod(minute,7.8),grow=smoothstep(.1,5.98,t);
  float detach=smoothstep(5.84,6.09,t);
  float fall=clamp(t-5.9,0.,.5);
  transformed.xz*=sqrt(grow)*(1.-.92*smoothstep(-.027,-.004,position.y)*smoothstep(5.5,5.99,t));
  transformed.y=grow*mix(position.y,-.033+.56*position.y,detach)-.4*fall*fall;`);return l.position.set(.012,-.178,0),i.add(l,t.mesh()),i}function gv(){const i=new Ie,t=new Mn;i.name="The Unfading Light";const e=9986616,n=15117666,s=5059376,r=6832172,o=(v,g,m,y)=>t.put(new zn(v,m,7,44).rotateX(Math.PI/2),y,0,g);t.put(lr([[0,-.161],[.076,-.161],[.083,-.157],[.083,-.15],[.077,-.146],[.073,-.125],[.069,-.119],[.05,-.113],[.04,-.109],[0,-.109]]),e),t.put(lr([[0,-.111],[.043,-.111],[.042,-.102],[.026,-.09],[.026,-.083],[.015,-.08],[0,-.08]]),r);for(const[v,g,m,y]of[[.083,-.151,.003,n],[.076,-.141,.002,s],[.071,-.12,.0023,n],[.066,-.104,.004,r],[.029,-.085,.002,n],[.074,.078,.003,n],[.046,.086,.003,s],[.051,.119,.002,n]])o(v,g,m,y);t.put(new On(.005,.007,.016,10),3416613,0,-.074),t.put(lr([[0,.072],[.075,.072],[.074,.078],[.047,.089],[.042,.091],[.04,.114],[.052,.117],[.051,.122],[.028,.132],[0,.133]]),r);for(let v=0;v<14;v++){const g=Me*v/14;t.put(new Si(.009,.013,.002).rotateY(g),2694433,...Le(g,.041,.103).toArray())}for(const v of[-1,1]){const g=(m,y)=>new j(v*m,y,0);t.put(Ro([g(.068,-.133),g(.095,-.106),g(.098,-.035),g(.09,.047),g(.079,.081),g(.045,.098)],.0068),e),t.oval(s,v*.088,.064,0,.011,.012,.01),t.oval(n,v*.088,.064,.009,.006)}const a=Array.from({length:21},(v,g)=>{const m=g*Math.PI/20;return new j(.095*Math.cos(m),.064+.142*Math.sin(m)**.72,-.026*Math.sin(m))});t.put(Ro(a,.0036),e),t.put(new On(.009,.009,.024,14).rotateZ(Math.PI/2),n,.081,-.098,0),t.put(new On(.012,.012,.006,16).rotateZ(Math.PI/2),n,.095,-.098,0);const c=t.mesh(new Ln({vertexColors:!0,metalness:.52,roughness:.38,side:Oe})),l="float fire=.91+.076*sin(4.7*minute+.77*cos(minute*3.1))+.05*cos(7.9*minute)+.073*sin(2.87*minute);";c.material.onBeforeCompile=v=>{v.uniforms.minute=Fs,v.vertexShader=`varying vec3 localP;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localP=position;`),v.fragmentShader=`varying vec3 localP; uniform float minute;
`+Hn+v.fragmentShader.replace("#include <opaque_fragment>",l+`
   float grain=filbert(localP.xy*vec2(82.,480.)+localP.z*50.);
   float coat=.45+.19*sin(localP.x*120.+sin(localP.y*58.))+.3*grain;
   outgoingLight=outgoingLight*(.61+coat*.54)+diffuseColor.rgb*(.18+grain*.24);
   outgoingLight+=vec3(.65,.215,.029)*fire*exp(-112.*dot(localP,localP))*max(.0,1.-abs(normal.z));
   #include <opaque_fragment>`)};const f=[[.052,-.104],[.068,-.09],[.075,-.06],[.073,-.023],[.065,.029],[.061,.074]],h=new Qc(f.map(v=>new dt(...v))),u=zi(new js(h.getPoints(32),52),l+`
  float drift=.007*sin(2.13*minute);
  float pool=exp(-dot(q.xy-vec2(drift,-.018),q.xy-vec2(drift,-.018))*270.)*fire;
  float pane=exp(-abs(env.x+.76)*22.)*smoothstep(.2,.68,env.z)*(.76+.14*sin(67.*q.y));
  float grain=filbert(q.yx*vec2(53.,415.));
  outgoingLight=vec3(.06,.12,.23)+vec3(1.,.32,.042)*pool*(.88+.15*grain)
   +edge*vec3(.31,.39,.52)+.47*windowLight+.28*rimLight+pane*.64;
  diffuseColor.a=.042+.24*edge+.26*pool+.32*windowLight+.32*pane;`);u.renderOrder=3;const d=zi(lr([[0,-.071],[.009,-.067],[.016,-.058],[.021,-.046],[.022,-.037],[.019,-.023],[.011,.001],[.007,.018],[.003,.032],[0,.045]],36),l+`
  float heart=(1.-edge)*(1.-smoothstep(-.041,.018,q.y));
  float wick=exp(-abs(q.x+.002)*145.-abs(q.y+.042)*38.);
  float blue=1.-smoothstep(-.07,-.055,q.y);
  outgoingLight=mix(vec3(1.31,.135,.006),vec3(3.12,1.45,.24),heart*heart)*fire;
  outgoingLight+=vec3(1.35,1.72,1.45)*wick*fire;
  outgoingLight=mix(outgoingLight,vec3(.26,.27,.66),blue);
  diffuseColor.a=.96-.52*smoothstep(.0,.045,q.y); `,`
   float f=smoothstep(-.06,.05,position.y);
   transformed.x+=f*(.013*sin(minute*3.14+f*3.)+.009*cos(minute*1.73-f));
   transformed.z+=f*.006*cos(minute*3.53+f*2.);
   transformed.y+=f*(.009*cos(minute*4.7)+.005*sin(6.3*minute));`),p=zi(new wi(1,24,20).scale(.053,.079,.053),l+`
  outgoingLight=vec3(1.,.34,.05);diffuseColor.a=.17*pow(1.-edge,4.)*fire;`);return p.position.y=-.022,p.renderOrder=2,i.add(c,u,d,p),i}function vv(){if(Ir().get("rays")==="8")return xv();const i=new Ie,t=new us;i.name="The Guiding Star";const e=(a,c,l)=>new j(Math.sin(a)*c,Math.cos(a)*c,l),n=[.191,.162,.164,.202,.16,.166],s=(a,c,l,f,h)=>{h===1?t.triangle(a,c,l,new re(f)):t.triangle(c,a,l,new re(f))};for(let a=0;a<6;a++){const c=Math.PI*a/3,l=n[a],f=.021*Math.sin(a*3.84+.6),h=e(c,l,f);for(const u of[1,-1]){const d=new j(0,0,.077*u),p=e(c+.034,.058,.059*u),v=e(c-.017,l*.63,.024*u+f*.56),g=e(c,l-.009,.007*u+f);for(const m of[-1,1]){const y=e(c+m*Math.PI/6,.067,0),x=e(c+m*Math.PI/6,.041,.046*u),_=e(c+m*.237,.099,f*.26),T=e(c+m*.063,l-.018,f*.82),M=_.clone().lerp(v,.47);M.z+=.007*u;const A=(C,S,b,P)=>s(C,S,b,P,m*u);A(d,x,p,16772541),A(x,y,p,m>0?14459760:16768151),A(y,_,M,16772550),A(y,M,p,m>0?16768157:16759909),A(p,M,v,m<0?16773074:16164435),A(M,_,T,m>0?16108177:12879961),A(M,T,v,m>0?16773083:16760932),A(v,T,g,16770220),A(g,T,h,16775391)}}}const r=zi(t.geometry(),`
  float r=length(q.xy);
  float a=atan(q.x,q.y);
  float feather=filbert(vec2(r*54.,a*21.));
  float lane=pow(.5+.5*cos(a*6.),3.);
  float rhythm=minute*1.62+.59*sin(minute*.73)+2.21*sin(a*2.+minute*.38)+cos(a);
  float glint=pow(max(0.,cos(rhythm)),7.)*exp(-abs(r-.123-.051*sin(minute*1.92+a))*39.);
  float sun=exp(-r*39.)*(1.32+.13*cos(minute*2.26));
  float shaft=exp(-r*14.)*lane*(.56+.16*sin(minute*1.45+2.*a));
  vec3 goldLight=vec3(1.52,.76,.18)*(sun+shaft)+vec3(1.,.95,.67)*exp(-r*62.);
  outgoingLight=diffuseColor.rgb*(.36+.18*outgoingLight+.25*feather)+goldLight+
   vec3(.91,.96,1.)*(.32*edge+.28*windowLight+.17*rimLight)+vec3(1.2,.93,.51)*glint;
  diffuseColor.a=clamp(.46+.19*edge+.54*shaft+.44*sun+.18*glint,.45,.97);`,`
   float r=length(position.xy);
   float a=atan(position.x,position.y+.000001);
   transformed.xy*=1.+smoothstep(.04,.16,r)*(.031*sin(1.53*minute+2.*a)+.023*cos(2.02*minute-a));`,!0),o=zi(new qn(.036,2),`
  outgoingLight=vec3(2.1,1.42,.52)*(.98+.056*sin(minute*2.26));
  diffuseColor.a=.85-.49*edge;`);return r.renderOrder=1,i.add(o,r),i}function xv(){const i=new Ie,t=new us,e=new Mn;i.name="The Guiding Star";const n=(a,c,l=0)=>new j(Math.sin(a*Math.PI/8)*c,Math.cos(a*Math.PI/8)*c,l),s=a=>n(a,a%4?.146:a%8?.214:.263),r=a=>new re(a);for(let a=0;a<8;a++){const c=a*2,l=s(c),f=n(c-1,.071),h=n(c+1,.071);for(const u of[-1,1]){const d=new j(0,0,.08*u),p=n(c,.083,.042*u),v=l.clone().lerp(p,.43);v.z+=.012*u;const g=f.clone().lerp(l,.27);t.triangle(f,g,v,r(a%2?14847544:15705434)),t.triangle(g,l,v,r(16772013)),t.triangle(f,v,p,r(16774366)),t.triangle(h,p,v,r(12216613)),t.triangle(h,v,l,r(a%2?5780562:7750180)),t.triangle(f,p,d,r(16774607)),t.triangle(d,p,h,r(15314772))}e.put(Ro([f,l],.00135),sn),e.put(Ro([l,h],.00135),sn);for(let u=0;u<3;u++){const d=n(c+.18*u+.24,.095+u*.042+.013*Math.cos(a),.026*Math.sin(a+u));e.oval(u===1?sn:cn,...d.toArray(),.002+u*9e-4)}}const o=zi(t.geometry(),`
  float rayDist=length(q.xy);
  float etch=filbert(vec2(rayDist*42.,atan(q.x,q.y)*18.));
  float arm=floor(atan(q.x,q.y)*1.27324+.5);
  float shimmer=pow(max(0.,sin(minute*(1.41+.17*sin(arm))+.57*sin(minute*.83+arm*1.7)+arm*4.28)),9.);
  float heartGlow=exp(-rayDist*rayDist*1360.)*(1.39+.14*cos(minute*2.1));
  float flash=shimmer*exp(-pow(abs(rayDist-.112-.05*sin(minute*.89+arm))*34.,2.));
  outgoingLight=diffuseColor.rgb*(.31+.23*outgoingLight+.3*etch)+vec3(1.,.71,.34)*heartGlow+edge*.22+windowLight*.48+vec3(1.,.92,.71)*flash;
  diffuseColor.a=.74+.22*edge+.27*heartGlow+.18*flash;`,"",!0);return i.add(o,e.mesh()),i}const sr=i=>te.smoothstep(i,0,1),Ch=new WeakMap;function _v(i){const t=Ch.get(i);if(t)return t;i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert(),n=new ri,s=new j;i.traverse(o=>{if(!(o instanceof ie))return;const a=o.geometry.attributes.position,c=e.clone().multiply(o.matrixWorld);for(let l=0;l<a.count;l++)n.expandByPoint(s.fromBufferAttribute(a,l).applyMatrix4(c))});const r=n.getBoundingSphere(new Gi);return Ch.set(i,r),r}class yv{constructor(t,e){this.camera=t,this.sparks.visible=!1,this.sparks.frustumCulled=!1,e.add(this.sparks)}camera;sparks=new No(new Ur(1),new si({color:16767880}),17);dot=new je;shot;note=document.getElementById("note");t=0;closing=-1;spin=0;snowfall=0;settled=!1;w=0;h=0;clearWidth=0;clearHeight=0;size=0;projected=new j;point=new j;pivot=new j;get active(){return!!this.shot}get leaving(){return this.closing>=0}get item(){return this.shot?.item}get info(){return this.active?{x:this.projected.x,y:this.projected.y,r:this.size,world:this.point.toArray(),leaving:this.leaving}:null}compose(t,e,n){const s=this.camera,r=s.position.clone(),o=s.quaternion.clone(),a=s.zoom,c=_v(t),[l,f,,h]=al[n?e:0],u=n?new j(l,h-.14,f):fs[e].clone(),d=r.clone().sub(u);d.y=0;const p=d.length();p<.01&&d.set(0,0,1),d.normalize();const v=ni(u.clone().addScaledVector(d,Math.max(1.66,p-.28*Ee(p-1.74))));v.y=r.y+(n?-.12:.025);const g=v.clone().sub(u);g.y=0,g.normalize();const m=new j(-g.z,0,g.x),y=u.clone().addScaledVector(g,n?.4:.62);y.y+=n?e===0?1.13:.99:e===2?.515:.47,y.addScaledVector(m,n?[.248,-.38,-.14][e]:e===2?.344:e===0?.39:.109);const x=new vn().setFromRotationMatrix(new _e().lookAt(v,y,s.up)),_=v.distanceTo(y),T=Math.min(n?.274:.307,_*.184),M=t.parent;M.updateWorldMatrix(!0,!1);const A=M.matrixWorld.clone().invert(),C=M.getWorldQuaternion(new vn).invert().multiply(x);return{item:t,box:n,index:e,p:r,q:o,zoom:a,shell:c,origin:u,goal:y,eye:v,orientation:x,localQ:C,inverse:A,depth:_,radius:T,towards:g}}begin(t,e,n){this.shot=this.compose(t,e,n),this.snowfall=0,fv();const s=!n&&e===3;this.sparks.material.color.setHex(s?14282239:16767880),this.sparks.count=s?13:17,this.spin=0,this.closing=-1,this.t=0,this.settled=!1,document.body.classList.add("unwrapping")}close(){if(!this.shot)return;const{p:t,q:e,zoom:n,item:s}=this.shot,r=this.camera;r.position.copy(t),r.quaternion.copy(e),r.zoom=n,r.clearViewOffset(),r.updateMatrixWorld(),this.sparks.visible=s.visible=!1,this.shot=void 0,this.closing=-1,document.body.classList.remove("unwrapping")}collect(){this.leaving||(this.closing=0)}tick(t,e,n){if(!this.shot)return!1;const s=dv(this.shot.item,t,e);if(n)return!1;const{item:r,box:o,index:a,p:c,q:l,zoom:f,shell:h,origin:u,goal:d,eye:p,orientation:v,localQ:g,inverse:m,depth:y,radius:x,towards:_}=this.shot,T=this.camera,M=innerWidth,A=innerHeight;if(o&&a===0&&!e&&(this.spin+=t*.42),!s&&this.settled&&!this.leaving&&M===this.w&&A===this.h)return!1;this.w=M,this.h=A,this.leaving?this.closing=e?1:Ee(this.closing+t/.82):this.t=e?6:Math.min(6,this.t+t),this.settled=this.t>=6;const C=this.t,S=sr(this.closing),b=sr(C/(o?1.62:1.34))*(1-S),P=sr((C-(o?.68:0))/(o?.94:1.21)),F=sr((6-C)/2)*P,W=M<=740&&A>M;if(!this.leaving){const rt=this.note.getBoundingClientRect();this.clearWidth=W?M:Math.max(.49*M,rt.left),this.clearHeight=W?Math.max(.46*A,rt.top):A}const B=this.clearWidth||M,U=this.clearHeight||A,G=Math.min(B*(W?.196:.18),U*(o?.134:.159),A*.168)*Math.sqrt(y*y-x*x)/x;T.position.lerpVectors(c,p,b),ni(T.position),T.quaternion.copy(l).slerp(v,b),T.zoom=te.lerp(f,te.clamp(2*G*Math.tan(T.fov*Math.PI/360)/A,.52,4.45),b),T.setViewOffset(M,A,(M*.5-B*.52)*b,(A*.5-U*(o?.332:.405))*b,M,A),T.updateMatrixWorld(),this.point.lerpVectors(u,d,P),o&&this.point.addScaledVector(_,-.23*Math.sin(P*Math.PI)),o||this.point.addScaledVector(_,.23*(1-P)),this.point.y+=.027*Math.sin(C*2.96)*F+.123*S,r.quaternion.copy(g),r.rotateY(.33*Math.sin(this.spin)-.14-.96*(1-P)+.34*Math.sin(C*1.68)*F+S*.84),r.rotateZ(.074*Math.sin(this.spin*.83)),r.rotateZ(!o&&a===1?-.27:-.055+.049*Math.sin(C*2.7)*F);const V=x/h.radius*(.13+.87*P)*(1-sr(this.closing*1.49));if(r.visible=V>.002&&(!o||C>.68),r.scale.setScalar(V),r.position.copy(this.point).applyMatrix4(m).sub(this.pivot.copy(h.center).multiplyScalar(V).applyQuaternion(r.quaternion)),this.projected.copy(this.point).project(T),this.projected.set((this.projected.x+1)*M/2,(1-this.projected.y)*A/2,0),this.size=V*h.radius*T.projectionMatrix.elements[5]*A/(2*Math.max(.1,T.position.distanceTo(this.point))),!o&&a===3){if(this.sparks.visible=!e&&P>.01,e)return!0;this.snowfall+=t;for(let rt=0;rt<this.sparks.count;rt++){const St=(rt*.618+this.snowfall*(.14+.012*(rt%5)))%1,It=rt*2.4,Zt=this.dot;Zt.position.set(Math.sin(It)*.91+.089*Math.sin(5*St+It),.84-1.83*St,.55*Math.cos(It)),Zt.position.multiplyScalar(x).applyQuaternion(v).add(this.point),Zt.scale.setScalar((.002+.003*(.5+.5*Math.sin(37*rt)))*Math.sin(Math.PI*St)*P*(1-S)),Zt.updateMatrix(),this.sparks.setMatrixAt(rt,Zt.matrix)}return this.sparks.instanceMatrix.needsUpdate=!0,!0}const nt=this.leaving?this.closing:Ee((C-(o?.78:.32))/3.3);if(this.sparks.visible=!e&&nt>0&&nt<1,this.sparks.visible){for(let rt=0;rt<this.sparks.count;rt++){const St=Ee(nt*1.39-rt%5*.094),It=Me*rt*.382+St*1.16,Zt=x*(this.leaving?.21+St*1.24:.72+.45*St),Wt=this.dot;Wt.position.set(Math.sin(It)*Zt,Math.cos(It)*Zt*.72+x*(St-.62),Math.sin(It*4)*Zt*.39),Wt.position.applyQuaternion(v).add(this.point),Wt.scale.set(.005,.011,.004).multiplyScalar((1+.34*Math.cos(rt*9))*Math.sin(St*Math.PI)),Wt.updateMatrix(),this.sparks.setMatrixAt(rt,Wt.matrix)}this.sparks.instanceMatrix.needsUpdate=!0}return!0}get finished(){return this.closing===1}}const xr=new j(8,Xe(8,17.65)+1.773,17.65),qs={yaw:.89,pitch:.604},Dc=1.014,Mv=te.degToRad,Ki=i=>te.smoothstep(i,0,1);function wv(){const i=new Ie,t=new Mn,e=1518918,n=11893305,s=16764535;i.position.copy(xr);function r(c,...l){t.put(new js(l.map(([f,h])=>new dt(h,f)),48).rotateX(-Math.PI/2),c)}r(e,[-.83,.103],[-.76,.146],[.36,.15],[.46,.178],[.87,.178]),r(791333,[.99,.165],[.85,.15],[.31,.129],[-.77,.128],[-.824,.073],[-.99,.059]),r(n,[.28,.149],[.33,.184],[.79,.191],[.82,.197],[.855,.193]),r(e,[.82,.192],[.839,.209],[.983,.209],[1,.201],[1,.17],[.86,.17]),r(n,[-.959,.085],[-.95,.099],[-.844,.102],[-.827,.121],[-.78,.125],[-.755,.151]),r(1316644,[-.928,.095],[-.988,.11],[-1.009,.097],[-Dc,.082],[-Dc,.064],[-1,.058],[-.962,.06]);for(const[c,l,f]of[[.995,.19,.014],[.863,.209,.006],[.814,.196,.006],[.69,.19,.004],[.657,.19,.002],[.364,.186,.009],[.306,.171,.007],[.068,.151,.011],[-.068,.151,.011],[-.589,.15,.006],[-.627,.15,.004],[-.754,.149,.009],[-.879,.103,.009],[-.977,.11,.004],[-1.012,.076,.005]])t.put(new zn(l,f,7,48),s,0,0,-c);for(let c=0;c<40;c++){const l=c*Math.PI/20;t.put(new Si(.005,.004,c%5?.021:.048),s,.192*Math.sin(-l),.192*Math.cos(l),-.736,l)}for(const c of[-1,1])t.put(new On(.065,.065,.09,28).rotateZ(Math.PI/2),n,c*.169,0),t.oval(s,c*.222,0,0,.017,.045,.045);const o=new Ln({vertexColors:!0,metalness:.46,roughness:.34,side:Oe});i.add(t.mesh(o));const a=new _u({color:2049633,emissive:795451,specular:9824511,shininess:74,transparent:!0,opacity:.77});for(const[c,l,f]of[[-.944,.165,-1],[.981,.058,1]]){const h=new ie(new wi(l,40,14).scale(1,1,.16),a);h.position.z=c,i.add(h);const u=new ko(0,0,.79*l,.78*l,.66,2.27),d=new ie(new hs(new oi(u.getPoints(20).map(p=>new j(p.x,p.y,c+f*l*.104))),22,.016*l,5),new si({color:11131620}));i.add(d)}return i.rotation.set(qs.pitch,qs.yaw,0,"YXZ"),i}class Sv{tube=wv();progress=0;back=!1;home;wide=!1;get angles(){return[this.offset.x,this.offset.y]}aim=new dt;offset=new dt;power=1;focus=1;rim={value:0};blink={value:0};aspect={value:1};aperture=new ie(new Je(2,2),new Te({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{aspect:this.aspect,rim:this.rim,blink:this.blink},vertexShader:"varying vec2 xy;void main(){xy=position.xy;gl_Position=vec4(xy,0.,1.);}",fragmentShader:`varying vec2 xy;uniform float aspect,rim,blink;
   void main(){
    vec2 p=xy*vec2(aspect,1.)/min(1.,aspect);
    float r=length(p),h=atan(p.y,p.x);
    float edge=smoothstep(.914,.93,r);
    float light=.35+.19*cos(h-1.1)+.1*cos(h*3.);
    float brass=light*(1.-smoothstep(.001,.005,abs(r-.944)))+.18*(1.-smoothstep(.001,.003,abs(r-.955)));
    float a=max(edge,.69*smoothstep(.58,.965,r));
    vec3 ink=mix(vec3(.011,.018,.046),vec3(.044,.068,.119),exp(-8.*abs(r-.95)));
    gl_FragColor=vec4(ink+brass*vec3(1.,.76,.39),max(blink,a*rim));
   }`}));constructor(){this.aperture.renderOrder=100,this.aperture.frustumCulled=!1,this.aperture.visible=!1}get active(){return!!this.home}get viewing(){return this.progress===1&&!this.back}get through(){return this.progress>=.8}get magnification(){return this.focus}begin(t){this.wide=!1,this.reset(),this.progress=0,this.back=!1;const e=new j(0,0,1.82).applyQuaternion(this.tube.quaternion).add(xr);e.y=xr.y-.27,this.home={p:t.position.clone(),q:t.quaternion.clone(),fov:t.fov,zoom:t.zoom,path:new oi(os(t.position.clone(),e))},this.aperture.visible=!0}reset(){this.aim.set(0,0),this.power=1}leave(){this.back=!0}turn(t,e,n=!1){if(!this.viewing)return;const s=this.wide?1.42:.168,r=this.wide?-.405:-.105,o=this.wide?.81:.105,a=n?this.wide?.78:.65:this.wide?.81:.38;this.aim.x=te.clamp(this.aim.x+t*a/this.focus,-s,s),this.aim.y=te.clamp(this.aim.y+e*(a+.04)/this.focus,r,o)}zoom(t){this.power=te.clamp(this.power+t,.81,1.46)}update(t,e,n){const s=this.home,r=this.progress=n?this.back?0:1:Ee(this.progress+e/(this.back?-1.36:2.15)),o=Ki(r/.54),a=Ki((r-.42)/.34),c=Ki((r-.77)/.21),l=n?1:1-Math.exp(-e*19);this.offset.lerp(this.aim,l),this.offset.distanceToSquared(this.aim)<1e-9&&this.offset.copy(this.aim),this.focus=te.lerp(this.focus,this.power,l),Math.abs(this.focus-this.power)<1e-5&&(this.focus=this.power),this.tube.rotation.set(qs.pitch+this.offset.y*c,qs.yaw+this.offset.x*c,0,"YXZ");const f=new j(0,0,Dc+.099).applyQuaternion(this.tube.quaternion).add(xr);t.position.copy(s.path.getPointAt(o)).lerp(f,a),t.quaternion.copy(s.q).slerp(this.tube.quaternion,Ki(r/.71));const h=2*Math.atan(Math.tan(Mv(10.6))/Math.min(1,t.aspect)/this.focus);t.fov=te.lerp(s.fov,te.radToDeg(h),c),t.zoom=te.lerp(s.zoom,1,o),t.updateProjectionMatrix(),t.updateMatrixWorld(),this.rim.value=Ki((r-.62)/.15),this.aspect.value=t.aspect,this.blink.value=Ki((r-.702)/.08)*(1-Ki((r-.823)/.17)),this.tube.visible=!this.through,!r&&this.back&&(this.home=void 0,this.aperture.visible=!1,this.offset.set(0,0),this.focus=1)}}const bv=new j(12.13,1.62,6.71),Ev=xr,Tv=new ri(new j(8.58,0,2.07),new j(13,3.64,6.05)),Av=[...sl.map(([i,t,e])=>[i,t,.124*e,e*.87]),...rl.map(([i,t,e])=>[i,t,.136,e]),...Bo.map(([i,t])=>[i,t,.099,1.8]),[-9.95,6,.13,1.45],[-8.01,17.66,.26,1.02],[-8.68,0,.98,7],[7.91,.4,1.03,7]].map(([i,t,e,n])=>({x:i,z:t,r:e,top:Xe(i,t)+n}));function Cv(i,t){const e=[...fs.map((h,u)=>({p:h.clone().add(new j(0,-.329,0)),i:u,kind:"sock",r:.41,limit:3.65,label:"拾起圣诞袜"})),...al.map(([h,u,d,p],v)=>({p:new j(h,p*.56,u),i:v,kind:"gift",r:d*.594,limit:4.35,label:"打开礼盒"})),{p:new j(0,6.37,0),i:-2,kind:"star",r:.419,limit:7.7,label:"触碰树顶星"},{p:bv,i:0,kind:"post",r:.369,limit:3.6,label:"打开信箱"},{p:Ev,i:0,kind:"lens",r:.46,limit:3.6,label:"透过望远镜"},...t.map((h,u)=>({p:h,i:u,kind:"ball",r:.147,limit:u>=t.length-4?4.67:4.45,label:"轻拨挂饰"}))],n=new ap,s=new dt,r=new j,o=new Uo,a=new j;let c=!1;function l(h){const u=i.position,d=h.p,p=u.distanceTo(d);if(p>h.limit)return!1;if(h.kind==="star")return Math.hypot(u.x,u.z)<(c?6.35:5.71)&&(c||i.rotation.x>.367);if(h.kind==="ball"&&d.x*u.x+d.z*u.z<.095)return!1;o.set(u,r.subVectors(d,u).normalize());const v=o.intersectBox(Tv,a);if(v&&v.distanceTo(u)<p-.14)return!1;const g=d.x-u.x,m=d.z-u.z,y=Math.max(.01,g*g+m*m);for(const x of Av){const _=((x.x-u.x)*g+(x.z-u.z)*m)/y;if(!(_<0||_>1||u.y+(d.y-u.y)*_>x.top)&&(u.x+g*_-x.x)**2+(u.z+m*_-x.z)**2<x.r**2)return!1}for(let x=1;x<10;x++){const _=a.lerpVectors(u,d,x*.1);if(Xe(_.x,_.z)>_.y||_.x*_.x+_.z*_.z<(.86*Math.max(0,1-_.y/6))**2)return!1}return!0}function f(h,u,d=!1,p){n.setFromCamera(s.set(h/innerWidth*2-1,1-u/innerHeight*2),i);let v,g=1/0,m=!1;const y=(innerWidth<700?24:15)*2*Math.tan(i.fov*Math.PI/360)/(i.zoom*innerHeight);for(const x of e){if(p&&!p(x))continue;const _=x.p.distanceTo(i.position);if(d&&_>x.limit)continue;const T=a.copy(x.p).project(i);if(Math.abs(T.x)>.996||Math.abs(T.y)>.992||Math.abs(T.z)>1)continue;if(c&&x.kind==="star"){const C=T.x*innerWidth*.5+innerWidth*.5-h,S=-T.y*innerHeight*.5+innerHeight*.5-u,b=innerWidth<740?38:29;if(l(x)&&(d?Math.abs(T.x)<.59&&Math.abs(T.y)<.67:C*C+S*S<b*b))return{hit:x,far:!1}}const M=d?Math.hypot(T.x,T.y)*.68+(x.kind==="sock"?-.3:0):n.ray.distanceToPoint(x.p)/Math.max(x.r,_*y),A=x.kind==="ball"&&x.i>=t.length-4?.12:0;if(!(M>=1||M+_*.014-A>=g)){if(!l(x)){m=!0;continue}g=M+_*.014-A,v=x}}return{hit:v,far:m}}return{find:f,targets:e,sight:l,get shining(){return c},set shining(h){c=h;const u=e.find(d=>d.kind==="star");u.limit=h?8.2:7.7,u.label=h?"轻触星光":"触碰树顶星"}}}function Rv(i,t){const e={value:0},n=new ie(new Je(1.9,1.04),new Te({transparent:!0,depthTest:!1,depthWrite:!1,blending:jn,uniforms:{clock:t,wind:e},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float clock,wind; varying vec2 p;
  void main(){
   float x=p.x,t=wind*.114;
   float open=smoothstep(9.,17.59,clock);
   float spread=mix(.04,.69,open);
   float rise=.04*sin(7.*x+t)+.024*sin(21.*x-.5*t)+.017*cos(33.*x+t);
   float y=p.y+.17-.122*open-rise-.125*x;
   float strand=x-.205*y+.011*sin(63.*x+t)+.009*sin(17.*x-t)-.008*t;
   float veil=exp(-abs(y)*(y>0.?9.:38.));
   float light=.73+.14*cos(strand*210.)+.095*sin(strand*446.+t);
   float fold=exp(-abs(y-.067-.03*sin(x*14.+t))*15.);
   float alpha=(veil*light+.4*fold)*open*(1.-smoothstep(spread*.4,spread,abs(x+.04)));
   alpha*=1.-.51*smoothstep(17.59,29.,clock);
   vec3 col=mix(vec3(.125,.75,.68),vec3(.51,.39,.88),smoothstep(-.2,.45,x+.083*sin(t)+y));
   gl_FragColor=vec4(col,alpha*.46*(1.-smoothstep(.37,.51,abs(p.y))));
  }`}));n.position.z=-1.02,n.renderOrder=-.5,i.add(n);const s=new De,r=[],o=Be(1925);for(let c=0;c<62;c++)r.push(o(),o(),o());s.setAttribute("position",new se(r,3));const a=new Tr(s,new Te({transparent:!0,depthTest:!1,depthWrite:!1,blending:jn,uniforms:{clock:t,wind:e},vertexShader:`
  uniform float clock,wind;varying float a;
  void main(){
   float u=fract(position.y+wind*(.039+position.z*.028));
   float x=(position.x-.5)*1.26+.03*sin(wind*.47+position.z*65.);
   float y=.118-u*.81+position.z*.051;
   vec3 p=vec3(x,y,-1.);
   a=smoothstep(17.7,22.8,clock)*smoothstep(0.,.22,u)*(1.-smoothstep(.71,1.,u));
   a*=.58+.28*sin(wind*1.52+position.x*423.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=3.5+6.5*position.z;
  }`,fragmentShader:`varying float a;void main(){
   vec2 k=gl_PointCoord-.5;
   gl_FragColor=vec4(1.,.716,.32,a*(exp(-94.*dot(k,k))+.3*exp(-16.*dot(k,k))));
  }`}));return a.frustumCulled=!1,a.renderOrder=3,i.add(a),(c,l,f,h)=>{e.value+=l?0:c,n.visible=h&&t.value>9,a.visible=!l&&t.value>17.7,s.setDrawRange(0,f?25:62)}}const _o=.44,Fu=1.03,Pv={stars:[[-.268,.083],[-.114,.062],[.005,-.012],[.167,.109],[.145,.011],[-.135,-.107],[-.172,-.046],[.083,.094],[.011,-.055]],brush:[[[-.268,.083],[-.178,.081],[-.114,.062],[-.053,.032],[.005,-.012]],[[-.268,.083],[-.151,.033],[-.082,-.017],[-.038,-.035]],[[-.23,.061],[-.156,.048],[-.083,.017],[-.038,-.026]],[[.005,-.012],[.035,.034],[.083,.094],[.167,.109]],[[.167,.109],[.119,.076],[.091,.035],[.077,.005]],[[.14,.094],[.096,.076],[.061,.024]],[[.005,-.012],[.076,.004],[.12,.022],[.145,.011],[.181,.004]],[[.181,.004],[.14,-.006],[.075,-.038],[.011,-.055],[-.05,-.064],[-.135,-.107]],[[-.038,-.035],[-.078,-.049],[-.172,-.046],[-.093,-.073],[-.135,-.107]]]},Lv={stars:[[-.274,.081],[-.123,.064],[0,-.029],[.126,.068],[.275,.103],[-.083,-.011],[.086,-.006],[0,-.083]],brush:[[[-.274,.081],[-.206,.085],[-.123,.064],[-.053,.021],[0,-.029]],[[-.274,.081],[-.181,.053],[-.083,-.011],[-.024,-.042]],[[-.217,.068],[-.12,.032],[-.058,-.005]],[[0,-.029],[.058,.031],[.126,.068],[.208,.097],[.275,.103]],[[.275,.103],[.211,.075],[.086,-.006],[.024,-.042]],[[.215,.081],[.131,.032],[.063,.001]],[[-.024,-.042],[0,-.083],[.024,-.042]],[[-.037,-.025],[0,-.048],[.037,-.023]]]};function Iv(i,t){const e=[],n=[],s=[],r=[],o=Be(32446),a=48;i.brush.forEach((f,h)=>{const u=new oi(f.map(([d,p])=>new j(d,p,0)));for(let d=0;d<4;d++){const p=d===0?0:(o()-.5)*.0095,v=d===0?1:.58,g=11.64+.52*h+.082*d;for(let m=0;m<=a;m++){const y=m/a,x=u.getPointAt(y),_=u.getTangentAt(y),T=Math.sin(Math.PI*y)**.52*(.00186+59e-5*o())*(d===0?1:.44),M=p*Math.sin(Math.PI*y)+44e-5*Math.sin(y*27+d*1.71),A=e.length/3;for(const C of[-1,1])e.push(x.x-_.y*(M+T*C),x.y+_.x*(M+T*C),-1),n.push(y,C),r.push(g,v);m&&s.push(A-2,A-1,A,A-1,A+1,A)}}});const c=new De;for(const[f,h]of Object.entries({position:e,uv:n,ink:r}))c.setAttribute(f,new se(h,f==="position"?3:2));c.setIndex(s);const l=new ie(c,new Te({side:Oe,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0,uniforms:{clock:t},vertexShader:`attribute vec2 ink;varying vec4 mark;void main(){
   mark=vec4(uv,ink);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`uniform float clock;varying vec4 mark;
   void main(){
    float f=(clock-mark.z)*.65-mark.x;
    float edge=1.-smoothstep(.36,1.,abs(mark.y));
    float gap=.79+.16*sin(127.*mark.x+mark.z)+.09*cos(43.*mark.x-mark.z);
    float lead=1.-smoothstep(.0,.23,abs(f));
    gl_FragColor=vec4(mix(vec3(1.,.762,.374),vec3(1.,.97,.741),lead+.27*edge),
       clamp((.46+.51*edge)*mark.w*gap*smoothstep(-.08,.025,f)+lead*.27,0.,1.));
   }`}));return l.renderOrder=1,l}function Dv(i,t){const e=t==="B"?Lv:Pv,n=new Ie,s={value:-1};n.rotation.set(Fu,_o,0,"YXZ"),n.scale.setScalar(97),i.add(n);const r=Iv(e,s),o=new No(new Je,new Te({uniforms:{clock:s},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`uniform float clock;varying vec2 v;varying float power,primary;
   void main(){
    float j=float(gl_InstanceID);
    primary=1.-step(4.5,j);
    float start=j<5.?9.+j*.74:13.42+(j-5.)*.67;
    power=smoothstep(start,start+1.48,clock);
    v=position.xy*2.;vec4 p=instanceMatrix*vec4(0.,0.,0.,1.);
    p.xy+=v*mix(.013,.043,power)*mix(.53,1.,primary);
    gl_Position=projectionMatrix*modelViewMatrix*p;
   }`,fragmentShader:`varying vec2 v;varying float power,primary;
   void main(){
    float d=length(v);
    float core=1.-smoothstep(.055,.14,d);
    float star=exp(-abs(v.x*v.y)*133.)*(1.-smoothstep(.05,.71,d));
    float grain=.91+.08*cos(atan(v.y,v.x)*15.+d*12.);
    float halo=exp(-4.2*d)*grain*(1.-smoothstep(.74,1.,d));
    vec3 c=mix(vec3(1.,.651,.19),vec3(1.,.968,.811),core+.29*star);
    gl_FragColor=vec4(c,clamp((core+star*.72+halo*.93)*mix(.72*primary,1.,power),0.,1.));
   }`}),e.stars.length);e.stars.forEach(([u,d],p)=>o.setMatrixAt(p,new _e().makeTranslation(u,d,-1))),o.frustumCulled=!1,o.renderOrder=2,n.add(r,o);const a=new ie(new Je(2,2),new Te({uniforms:{clock:s},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float clock;void main(){
   float a=smoothstep(7.,15.,clock)*(.41+.23*(1.-v.y));
   gl_FragColor=vec4(.02,.052,.148,a);
  }`}));a.frustumCulled=!1,a.renderOrder=-1,n.add(a);const c=new Je(1,1,24,1),l=[];for(let u=0;u<c.attributes.position.count;u++){const d=c.attributes.uv.getX(u);l.push(.86*d*d,.78*d*d,.63*d)}c.setAttribute("color",new se(l,3));const f=[0,1].map(()=>{const u=new ie(c,new si({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,blending:jn}));return u.rotation.z=Math.PI+.51,u.renderOrder=0,n.add(u),u}),h=Rv(n,s);return(u,d,p,v,g)=>{s.value=u,h(d,p,v,g),r.visible=u>11,a.visible=u>=7,f.forEach((m,y)=>{const x=(u-[13.4,17.62][y])/1.8;m.visible=x>0&&x<1,m.visible&&(m.position.set(.458-.882*x,.289-.21*y-.49*x,-.961),m.scale.set(.144,.00145,1),m.material.opacity=.83*Math.sin(x*Math.PI))})}}const hr={angle:0,zoom:0,tilt:0,slide:0},Uv=Object.keys(hr),ze=te.clamp,Rh=i=>i*i*(3-2*i),$i=(i,t)=>1.64+(Xe(i-.57,t)+Xe(i+.57,t)+Xe(i,t-.57)+Xe(i,t+.57))*.25,Ph=i=>i===6?6:i<6?i:i===14?4:i===15?0:i>=9?i-8:0;class Nv{constructor(t){this.canvas=t,$1(()=>this.stop()),t.tabIndex=0,dr(t,"aria-label","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。"),t.onpointerdown=n=>{if(this.locked||n.button!==0||this.fingers.size>=2||!Iu(t,n.pointerId))return;this.touching=n.pointerType==="touch",this.fingers.set(n.pointerId,new dt(n.clientX,n.clientY)),this.singleDrag=this.fingers.size===1,this.lookDrag.set(0,0),this.tap=this.fingers.size===1&&!this.stick.lengthSq()?new dt(n.clientX,n.clientY):null,this.touchSlop=this.touching?5:2.5,this.fling.set(0,0),this.lastMove=n.timeStamp;const[s,r]=this.fingers.values();this.gap=r?s.distanceTo(r):0},t.onpointermove=n=>{const s=this.fingers.get(n.pointerId);if(!s||this.locked)return;const r=n.clientX-s.x,o=n.clientY-s.y;if(!(this.tap&&Math.hypot(r,o)<this.touchSlop)){if(this.tap=null,this.interrupt(),s.set(n.clientX,n.clientY),this.fingers.size>1){const[a,c]=this.fingers.values(),l=a.distanceTo(c);this.gap>12&&l>12&&this.zoom(ze(Math.log(l/this.gap),-.5,.5)*(this.optics.active?.67:this.photograph?.8:1.08)),this.gap=l,this.fling.set(0,0)}else{const a=this.sensitivity/this.camera.zoom,c=this.optics.active?84e-5:this.photograph?.00114:this.walking?.00183:.00158,l=ze(400/Math.min(t.clientWidth,t.clientHeight),.66,1.08),f=r*(this.reverseX?-1:1)*a*(this.touching?c*l:-ze((this.walking?1.86:1.48)/t.clientWidth,54e-5,.0031)),h=o*(this.reverseY?-1:1)*a*(this.touching?c*l*.79:ze(1.03/t.clientHeight,63e-5,.0027));this.turn(f,h),this.singleDrag&&(this.lookDrag.x+=f,this.lookDrag.y+=h);const u=ze((n.timeStamp-this.lastMove)*.001,.008,.12);this.fling.lerp(new dt(f/u,h/u).clampLength(0,1.5),1-Math.exp(-u*22))}this.lastMove=n.timeStamp}},t.onpointerup=n=>{if(!this.fingers.has(n.pointerId))return;const s=!this.locked&&!this.stick.lengthSq()&&this.tap&&this.tap.distanceTo(new dt(n.clientX,n.clientY))<this.touchSlop;(this.touching||n.timeStamp-this.lastMove>55||this.fingers.size!==1)&&this.fling.set(0,0),this.fingers.delete(n.pointerId),this.singleDrag&&!this.locked&&this.onLookGesture(this.lookDrag.length()),this.singleDrag=!1,this.lookDrag.set(0,0),this.tap=null,this.gap=0,s&&this.onPick(n.clientX,n.clientY)},t.onpointercancel=()=>this.stop(),t.onlostpointercapture=n=>{this.fingers.has(n.pointerId)&&this.stop()},t.addEventListener("touchstart",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("touchmove",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("wheel",n=>{n.ctrlKey||n.metaKey||this.locked||(n.preventDefault(),this.interrupt(),this.zoom(-ze(n.deltaY*(n.deltaMode===1?16:1),-136,136)*94e-5))},{passive:!1}),window.addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey||this.locked||n.target instanceof HTMLInputElement||n.target instanceof HTMLTextAreaElement)return;const s=n.key.toLowerCase();if(!((this.optics.active||this.skyHold)&&!s.startsWith("arrow"))){if(s==="shift"){this.held.add(s);return}if(["w","a","s","d"].includes(s)){if(n.repeat)return;this.walk(),this.held.add(s),n.shiftKey&&this.held.add("shift")}else if(s==="home")this.onHome();else if(s==="enter"&&n.target===t)this.onPick(innerWidth*.5,innerHeight*.5);else if(s.startsWith("arrow")){if(n.repeat)return;this.interrupt(),this.held.add(s);const r=this.walking?-.048:.048;this.turn(s==="arrowleft"?-r:s==="arrowright"?r:0,s==="arrowup"?.052:s==="arrowdown"?-.052:0)}else return;n.preventDefault()}}),window.addEventListener("keyup",n=>this.held.delete(n.key.toLowerCase()));const e=()=>this.stop();window.addEventListener("blur",e),window.addEventListener("pagehide",e),window.addEventListener("pageshow",n=>{n.persisted&&e()}),document.addEventListener("visibilitychange",e)}canvas;optics=new Sv;camera=new Pn(43,1,.06,230);current={...hr};goal={...hr};fingers=new Map;gap=0;tap=null;held=new Set;quick=!1;get pace(){return this.speed.length()*2.73}speed=new dt;fling=new dt;lastMove=0;touchSlop=0;lookDrag=new dt;singleDrag=!1;panKeys=new dt;yaw=0;pitch=0;focus=1;mount;frame(t){this.transition=void 0,this.walking=!0,this.place=t.place,this.yaw=t.yaw,this.pitch=t.pitch,this.focus=1,this.apply(t);const e=this.camera;(e.fov!==t.fov||e.zoom!==1)&&(e.fov=t.fov,e.zoom=1,e.updateProjectionMatrix())}tripod(t){this.mount=t,t&&(this.stop(),this.frame(t(this.camera.aspect)))}transition;place=0;walking=!1;locked=!1;still=!1;stick=new dt;sensitivity=1;reverseX=!1;reverseY=!1;photograph=!1;touching=!1;cancelTap(){this.tap=null,this.fling.set(0,0)}onHome=()=>{};skyHold=!1;onLookGesture=t=>{};onPick=(t,e)=>{};onArrive=()=>{};onControl=()=>{};onStop=()=>{};get traveling(){return!!this.transition}stopStick(){this.stick.set(0,0),this.speed.set(0,0)}stop(){this.held.clear(),this.stopStick(),this.fling.set(0,0),this.panKeys.set(0,0);const t=[...this.fingers.keys()];this.fingers.clear(),this.tap=null,this.gap=0,this.singleDrag=!1,this.lookDrag.set(0,0);for(const e of t)Ic(this.canvas,e);this.onStop()}settle(){this.stop(),this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=this.camera.zoom,Object.assign(this.goal,this.current)}interrupt(){this.transition&&(this.transition=void 0,this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x),this.onControl()}walk(){this.mount=void 0,this.interrupt(),this.walking||(this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=1)}turn(t,e){if(this.optics.active)return this.optics.turn(t,e,this.touching);if(this.skyHold){this.yaw=ze(this.yaw+t,_o-.28,_o+.38),this.pitch=ze(this.pitch+e,.42,1.28);return}this.walking?(this.yaw+=t,this.pitch=ze(this.pitch+e,-1.07,1.51)):this.set({angle:this.goal.angle+t,tilt:this.goal.tilt+e})}zoom(t){if(this.optics.active)return this.optics.zoom(t);this.skyHold?this.focus=ze(this.focus+t*.65,.84,1.65):this.walking?this.focus=ze(this.focus+t*.87,1,2.2):this.set({zoom:this.goal.zoom+t})}close(){this.walking?this.focus=this.focus>1.3?1:1.79:this.set({zoom:this.goal.zoom>.72?0:1,tilt:0,slide:0})}get closeUp(){return this.walking?this.focus>1.3:this.goal.zoom>.72}set(t,e=!1){const n=this.goal;Object.assign(n,t),n.angle=ze(n.angle,-1.07,1.07),n.zoom=ze(n.zoom,0,1.18),n.tilt=ze(n.tilt,-.22,1.21),n.slide=ze(n.slide,-1.08,1.08),e&&Object.assign(this.current,n)}squareFov(){const t=this.camera.aspect;return t<.82?ze(te.radToDeg(2*Math.atan(.266/t)),57.5,70):innerHeight<=540?47.5:44.5}resize(t){const e=this.camera,n=e.aspect<.82,s=this.mount?.(t);if(this.mount&&s){const r=s.pitch-this.mount(e.aspect).pitch;this.pitch=ze(this.pitch+r,-1.07,1.51),e.rotation.x=ze(e.rotation.x+r,-1.07,1.51),e.updateMatrixWorld()}if(e.aspect=t,e.fov=s?.fov??(this.walking?t<.82?this.phoneFov():48:this.squareFov()),this.transition&&this.place===0&&(this.transition.to=this.station(0)),n!==t<.82&&this.place===7&&this.walking&&!this.optics.active&&Math.abs(e.position.x)<.04&&Math.abs(e.position.z-(n?6.055:5.12))<.04){const r=this.station(7);this.pitch=r.pitch,this.apply(r)}e.updateProjectionMatrix()}orbit({angle:t,zoom:e,tilt:n,slide:s}){const r=this.camera,o=r.aspect<.82,a=o?Math.max(11.14,2.51/(Math.tan(this.squareFov()*Math.PI/360)*r.aspect)):11.47,c=Ee(e),l=Math.min(a,21.5,8.96/Math.max(.01,Math.abs(Math.sin(t)))),f=1/((1-c)/l+c/3.69)-Math.max(0,e-1)*3.46,h=s*(1-.58*c)-.194*c*c,u=Math.sin(t),d=Math.cos(t),p=1.94+.55*c+.42*Ee(1.54-1.7*r.aspect)*(1-c),v=new j(f*u+d*h,p,f*d-u*h);return(Math.abs(v.x)>4||v.z>12)&&ni(v),{p:v,yaw:t,pitch:Math.atan2(3.05+(o?.03:0)*(1-c)-.64*c-p,f)+n}}station(t){if(!t)return this.orbit(hr);if(t===7||t===8){const a=t===7&&this.camera.aspect<.82?6.055:5.12;return{p:new j(0,$i(0,a),a),yaw:0,pitch:t===7?this.camera.aspect<.82?.131:-.256:.733}}if(t===15){const a=Ir().get("exhibit")==="one",c=a?.65:0,l=a?3.28:5.18;return{p:new j(c,$i(c,l),l),yaw:a?.026:.019,pitch:a?-.205:.142}}if(t>=9){const a=t===14?new j(12.13,1.56,6.71):fs[t-9].clone().add(new j(0,-.24,0)),c=ni(new j(a.x+[.12,-.21,.45,.015,-.14,-.39][t-9],0,a.z+(this.camera.aspect<.8?3.03:2.77)));c.y=$i(c.x,c.z);const l=Math.atan2(a.y-c.y,c.z-a.z);return{p:c,yaw:Math.atan2(c.x-a.x,c.z-a.z),pitch:l+.064}}const e=this.camera.aspect<.82,[n,s,r,o]=[[],[.23,20.36,e?-.211:-.154,-.014],[-9.15,10.83,.145,-.018],[8.69,21.92,.192,.073],e?[10.28,14.19,-.027,.012]:[8.97,13.58,-.194,.038],[-7.47,22.37,e?.042:.111,-.138],[0,24.24,0,.07]][t];return{p:new j(n,$i(n,s),s),yaw:r,pitch:o}}go(t,e){this.mount=void 0,this.stop();const n=this.camera,s={p:n.position.clone(),yaw:n.rotation.y,pitch:n.rotation.x},r=this.station(t);this.place=t,this.focus=1;const o=new oi(e===0||this.still?[s.p,r.p]:(t===2||t===10?tv:os)(s.p,r.p));this.transition={path:o,from:s,to:r,elapsed:0,span:e??ze(1.08+o.getLength()*.165,1.25,5.3)},(e===0||this.still)&&this.finish()}stand(t,e,n){const s=ni(this.camera.position.set(t,0,e));s.y=$i(s.x,s.z),this.look(Math.atan2(s.x-n.x,s.z-n.z),Math.atan2(n.y-s.y,Math.hypot(n.x-s.x,n.z-s.z)),!0)}phoneFov(){return this.place===15?ze(te.radToDeg(2*Math.atan(.325/this.camera.aspect)),56,91):this.place===7?ze(te.radToDeg(2*Math.atan(.591/this.camera.aspect)),94,113):56}framePrize(t){if(!this.walking||this.transition)return;const e=this.camera.position,n=Math.atan2(e.x-t.x,e.z-t.z)-this.yaw;this.yaw+=Math.atan2(Math.sin(n),Math.cos(n)),this.pitch=ze(Math.atan2(t.y-e.y,Math.hypot(t.x-e.x,t.z-e.z)),-1.07,1.51);const s=this.camera.aspect<.82;this.pitch-=s?.065:0,this.focus=this.focus>1.56?1:s?1.69:2.12}look(t,e,n=!1){this.walk(),this.yaw=this.camera.rotation.y+Math.atan2(Math.sin(t-this.camera.rotation.y),Math.cos(t-this.camera.rotation.y)),this.pitch=ze(e,-1.07,1.51),n&&this.apply({p:this.camera.position,yaw:this.yaw,pitch:this.pitch})}apply(t){this.camera.position.copy(t.p),this.camera.rotation.set(t.pitch,t.yaw,0,"YXZ"),this.camera.updateMatrixWorld()}finish(){const t=this.transition;t&&(this.transition=void 0,this.walking=this.place!==0,this.set(hr,!0),this.yaw=t.to.yaw,this.pitch=t.to.pitch,this.apply(t.to),this.walking?this.camera.fov=this.camera.aspect<.82?this.phoneFov():48:this.resize(this.camera.aspect),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.onArrive())}ending(t){const e=Rh(Ee((t-2.26)/9.54)),n=this.camera,s=this.station(0),r=Math.max(43,Math.min(88,te.radToDeg(2*Math.atan(.357/n.aspect)))),o=te.lerp(this.squareFov(),r,e);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix()),s.p.y+=3.74*e,s.p.z-=1.6*e,s.pitch=te.lerp(s.pitch,Fu-Math.atan(.417*Math.tan(r*Math.PI/360)),e),s.yaw=(_o+.061)*e,this.apply(s)}update(t,e){const n=this.camera,s=this.transition;this.still=e;const r=(c,l,f=9.5)=>e||Math.abs(c-l)<21e-5?l:te.lerp(c,l,1-Math.exp(-t*f));if(!this.locked&&!s){const c=h=>+this.held.has("arrow"+h),l=c("right")-c("left"),f=c("up")-c("down");if(this.panKeys.set(r(this.panKeys.x,l,10),r(this.panKeys.y,f,10)),this.panKeys.lengthSq()&&this.turn(this.panKeys.x*(this.walking?-1:1)*t*.93,this.panKeys.y*t*.72),!this.fingers.size&&this.fling.lengthSq()>4e-4&&!e){const h=Math.exp(-t*15);this.turn(this.fling.x*(1-h)/15,this.fling.y*(1-h)/15),this.fling.multiplyScalar(h)}}if(this.optics.active)return this.optics.update(n,t,e);if(this.skyHold){n.rotation.set(r(n.rotation.x,this.pitch,14),r(n.rotation.y,this.yaw,14),0,"YXZ"),n.zoom=r(n.zoom,this.focus,12),n.fov=ze(te.radToDeg(2*Math.atan(.357/n.aspect)),43,88),n.updateMatrixWorld(),n.updateProjectionMatrix();return}const o=this.mount?n.fov:r(n.fov,(s?this.place!==0:this.walking)?n.aspect<.82?this.phoneFov():48:this.squareFov(),4.8);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix());const a=r(n.zoom,this.focus,this.touching?16:5.4);if(n.zoom!==a&&(n.zoom=a,n.updateProjectionMatrix()),s){const{from:c,to:l,path:f,span:h}=s;if(s.elapsed+=t,e||s.elapsed>=h){this.finish();return}const u=Rh(s.elapsed/h),d=ni(f.getPointAt(u),n.position.x,n.position.z),p=l.yaw-c.yaw,v=Math.sin(u*Math.PI)*Ee(f.getLength()/3);d.y=te.lerp(c.p.y,l.p.y,u)*(1-v)+($i(d.x,d.z)+.37)*v,this.apply({p:d,yaw:c.yaw+Math.atan2(Math.sin(p),Math.cos(p))*u,pitch:te.lerp(c.pitch,l.pitch,u)+v*.028})}else if(this.walking){const c=y=>+(!this.locked&&this.held.has(y)),l=new dt(c("d")-c("a"),c("w")-c("s")).add(this.stick).clampLength(0,1);(c("shift")||this.quick&&this.stick.lengthSq())&&l.multiplyScalar(1.7);const f=this.stick.lengthSq()||l.lengthSq()===0?16:7.2;this.speed.set(r(this.speed.x,l.x,f),r(this.speed.y,l.y,f));const h=this.yaw-n.rotation.y,u=this.touching?this.fingers.size?17:24:9.5,d=r(n.rotation.y,n.rotation.y+Math.atan2(Math.sin(h),Math.cos(h)),u),p=r(n.rotation.x,this.pitch,u),v=Math.cos(d),g=Math.sin(d),m=n.position;if(this.speed.lengthSq()>0){const y=m.x,x=m.z;m.x+=(this.speed.x*v-this.speed.y*g)*t*2.73,m.z-=(this.speed.x*g+this.speed.y*v)*t*2.73;const _=m.x,T=m.z;ni(m,y,x),m.x===y&&m.z===x&&this.speed.set(0,0);const M=m.x-_,A=m.z-T;this.speed.lengthSq()&&M*M+A*A>1e-10&&t>0&&(this.speed.x+=(M*v-A*g)/(t*2.73),this.speed.y+=(-M*g-A*v)/(t*2.73),this.speed.clampLength(0,1.7))}this.mount||(m.y=r(m.y,$i(m.x,m.z),4.3)),this.apply({p:m,yaw:d,pitch:p})}else{for(const c of Uv)this.current[c]=r(this.current[c],this.goal[c],this.touching?18:c==="zoom"?5.6:7.8);this.apply(this.orbit(this.current))}}}const Fv="致每一位途经冬夜的人",kv=`见字如晤。

我想送你一场雪，一片星空，还有一棵永远为来客亮着灯的圣诞树。

于是，便有了这个小小的世界。

也许这一年，你有过许多值得珍藏的瞬间，也有一些没能如愿的故事。

有人相逢，有人告别；有些愿望实现了，有些仍在等待春天。

但至少在今夜，不必急着赶路。

你可以去森林里听风，去山丘上看星星，也可以在圣诞树下，为自己许一个小小的愿望。

或者什么也不做，只是安静地看一场我为你下的雪。

愿我们在漫长的岁月里，依然保有对世界的好奇、对美好的期待，以及重新出发的勇气。

愿远方有星光，归途有灯火。

谢谢你来过我的冬夜。`,zv="L",Aa={title:Fv,text:kv,sender:zv},Ov={title:"To everyone passing through this winter night",text:`Reading these words, imagine us sitting face to face.

I wanted to give you a snowfall, a sky full of stars, and a Christmas tree that always keeps a light on for visitors.

And so this little world came to be.

Perhaps this year gave you moments you’ll treasure, and stories that didn’t quite turn out as you’d hoped.

Some people met. Others said goodbye. Some wishes came true, and some are still waiting for spring.

Tonight, at least, there’s no need to hurry.

Listen to the wind in the woods. Watch the stars from the hill. Or stand beneath the Christmas tree and make a little wish of your own.

You could also do nothing at all, and simply watch the snow I made fall for you.

May the years leave us curious about the world, hopeful for the good that lies ahead, and brave enough to begin again.

May there be stars in the distance and lights on the road home.

Thank you for spending a little of your night in mine.`};let Uc;ka(()=>{Uc&&ku(Uc)});function ku(i,t="",e=!1){const n=!e&&i.title===Aa.title&&i.text===Aa.text&&i.sender===Aa.sender;Uc=n?i:void 0;const s=n&&zs()?{...i,...Ov}:i,r=c=>document.getElementById(c),o=[];for(const[c,l]of s.text.split(/\n{2,}/).entries()){c&&o.push(document.createTextNode(`

`));const f=document.createElement("span");f.textContent=l,o.push(f)}const a=r("dear");if(a.textContent=s.title||(zs()?"Dear visitor,":"致来访的你，"),s.title==="致每一位途经冬夜的人"){const c=document.createElement("span");c.textContent=s.title.slice(4),a.replaceChildren(s.title.slice(0,4),c)}r("bodyText").replaceChildren(...o),r("valediction").textContent=s.closing||"",r("byline").textContent=s.sender,r("seal").textContent=t}var Bv={text:`见字如晤。

我想送你一场雪，一片星空，还有一棵永远为来客亮着灯的圣诞树。

于是，便有了这个小小的世界。

也许这一年，你有过许多值得珍藏的瞬间，也有一些没能如愿的故事。

有人相逢，有人告别；有些愿望实现了，有些仍在等待春天。

但至少在今夜，不必急着赶路。

你可以去森林里听风，去山丘上看星星，也可以在圣诞树下，为自己许一个小小的愿望。

或者什么也不做，只是安静地看一场我为你下的雪。

愿我们在漫长的岁月里，依然保有对世界的好奇、对美好的期待，以及重新出发的勇气。

愿远方有星光，归途有灯火。

谢谢你来过我的冬夜。`,sender:"L",title:"致每一位途经冬夜的人",closing:`Merry Christmas.

December, 2026`};function cl(i){return location.pathname+"?quality="+i+(new URLSearchParams(location.hash.slice(1)).has("winter")?"":location.hash)}function zu(i,t,e){const n=document.querySelector("#mail");ku(Bv),document.getElementById("personalView").hidden=!1,n.onclose=e,document.getElementById("fold").onclick=()=>{n.close(),e()};const s=async()=>{n.open||n.showModal(),n.scrollTop=0,e()};return{local:!0,show:s,receive:s,hasLink:()=>!1,hasLetter:()=>!1,hasPublic:()=>!1}}const Hv="/p8c1-preview/assets/noel.mp3",Vv="/p8c1-preview/assets/carol.mp3",Gv="/p8c1-preview/assets/sleigh.mp3",Wv="/p8c1-preview/assets/time.mp3",Xv="/p8c1-preview/assets/home.mp3",Ou={noel:Hv,carol:Vv,sleigh:Gv,time:Wv,home:Xv},Nc=Ir().get("encore"),xi=Nc==="time"||Nc==="home",as=Nc==="home"?"home":"time",ln={first:9,ink:11.64,crest:as==="home"?20.52:19.98,get name(){return this.crest+.95},get wish(){return this.name+4.2},end:39};function qv(i){if(i<ln.ink)return i;const t=17.59;return i>=ln.crest?t+i-ln.crest:ln.ink+(i-ln.ink)*(t-ln.ink)/(ln.crest-ln.ink)}const ur=.26;function Yv(i){const t=Math.round(i.sampleRate*ur);for(let e=0;e<i.numberOfChannels;e++){const n=i.getChannelData(e);for(let s=0;s<t;s++){const r=s*Math.PI/(2*(t-1)),o=n.length-t+s;n[o]=n[o]*Math.cos(r)+n[s]*Math.sin(r)}}}function jv(i){let t;try{t=new BroadcastChannel("winter.preview.L.playback"),t.onmessage=e=>{e.data==="listen"&&i()}}catch{}return()=>t?.postMessage("listen")}class Lr extends Error{constructor(t){super(t),this.reason=t}reason}async function Lh(i,t){const e=new AbortController,n=window.setTimeout(()=>e.abort(),8500);try{const s=await fetch(Ou[i],{signal:e.signal,cache:t?"reload":"default"});if(!s.ok)throw Error("HTTP");const r=await s.arrayBuffer();if(!r.byteLength)throw Error("empty response");return r}catch{throw new Lr("network")}finally{clearTimeout(n)}}async function Zv(i,t){let e=0;try{return await Promise.race([i.decodeAudioData(t),new Promise((n,s)=>{e=window.setTimeout(()=>s(new Lr("decode")),4500)})])}catch{throw new Lr("decode")}finally{clearTimeout(e)}}class Jv{constructor(t){this.changed=t}changed;buffers=new Map;pending=new Set;failed=new Map;prepared;prepare(t){this.prepared?.clip===t||this.buffers.has(t)||this.pending.has(t)||this.failed.has(t)||(this.prepared={clip:t,bytes:Lh(t,!1).catch(()=>null)})}async load(t,e,n=!1){if(this.buffers.has(e)||this.failed.has(e)||this.pending.has(e))return;const s=this.prepared?.clip===e?this.prepared:void 0;s&&(this.prepared=void 0),this.pending.add(e),this.changed();for(let r=0;r<2;r++)try{let o;if(!r&&!n&&s){const c=await s.bytes;if(!c)throw new Lr("network");o=c}else o=await Lh(e,n||r>0);const a=await Zv(t,o);e==="carol"&&Yv(a),this.buffers.set(e,a),this.failed.delete(e);break}catch(o){if(r===1||t.state==="closed"){this.failed.set(e,o instanceof Lr?o.reason:"decode");break}await new Promise(a=>window.setTimeout(a,330))}this.pending.delete(e),this.changed()}}class Kv{constructor(t,e,n){this.ctx=t,this.changed=n;const s=this.media;s.preload="none",this.gain=t.createGain(),this.gain.gain.value=0,t.createMediaElementSource(s).connect(this.gain).connect(e),s.addEventListener("loadedmetadata",()=>{this.seek(),this.note("metadata")}),s.addEventListener("progress",()=>{const r=this.session;if(!r||!s.buffered.length)return;const o=s.buffered.end(s.buffered.length-1);o>r.buffered+.02&&(r.buffered=o,r.touched=performance.now())}),s.addEventListener("timeupdate",()=>{const r=this.session;r&&s.currentTime!==r.lastTime&&(r.lastTime=s.currentTime,r.touched=performance.now())}),s.addEventListener("waiting",()=>{this.session&&!this.dormant&&this.status("waiting")}),s.addEventListener("playing",()=>{const r=this.session;if(!r||this.dormant){s.pause();return}!r.started&&s.duration&&Math.abs(s.currentTime-this.target(r))>.35&&this.align(),r.started=!0,r.touched=performance.now(),this.status("playing")}),s.addEventListener("error",()=>{const r=s.error?.code;r&&this.session&&!this.dormant&&this.fail(r===3?"decode":r===2?"network":"output","media "+r)}),s.addEventListener("ended",()=>this.end())}ctx;changed;media=new Audio;gain;session;seeking=!1;ticket=0;timer=0;retryTimer=0;dormant=!1;stage="idle";trace=[];failure;loading=!1;onEnd=t=>{};note(t){const e=this.session?.cue.url.split("/").at(-1)??"—";this.trace.push(Math.round(performance.now())+" "+e+" "+t),this.trace.length>14&&this.trace.shift()}status(t,e){t===this.stage&&e===this.failure||(this.stage=t,this.failure=e,this.loading=["request","waiting","retry"].includes(t),this.note(t+(e?" "+e:"")),this.changed())}get cue(){return this.session?.cue}get position(){return this.media.currentTime}get playing(){return this.stage==="playing"}align(){this.seeking=!0,this.seek()}get diagnostic(){const t=this.media;return[this.stage+" · context "+this.ctx.state+" · media "+t.readyState+"/"+t.networkState,t.error?"MediaError "+t.error.code:"",...this.trace].filter(Boolean).join(`
`)}target(t){const e=t.cue.inPoint+Math.max(0,t.clock());return t.cue.loop&&Number.isFinite(this.media.duration)?e%this.media.duration:e}seek(){if(!(!this.seeking||!this.session||!Number.isFinite(this.media.duration))){this.seeking=!1;try{this.media.currentTime=Math.min(this.target(this.session),Math.max(0,this.media.duration-.03))}catch{}}}play(){const t=this.media,e=++this.ticket,n=this.session;if(n){n.touched=performance.now(),this.status("request"),clearInterval(this.timer),this.timer=window.setInterval(()=>{this.session!==n||this.dormant||!this.loading||performance.now()-n.touched>1e4&&this.fail("network","no transfer or playback progress")},1e3);try{t.play().catch(s=>{e!==this.ticket||this.dormant||this.fail(s?.name==="NotAllowedError"?"gesture":s?.name==="NotSupportedError"?"output":"network",String(s?.name??"play"))})}catch{this.fail("output","play threw")}}}start(t,e){this.cue!==t&&(this.clear(),this.session={cue:t,clock:e,attempt:0,touched:performance.now(),started:!1,buffered:0,lastTime:-1},this.load())}load(){const t=this.session;if(!t||this.dormant)return;t.touched=performance.now(),t.buffered=0,t.lastTime=-1,t.started=!1,this.seeking=!0,this.media.loop=!!t.cue.loop;const e=new URL(t.cue.url,document.baseURI);t.attempt&&e.searchParams.set("retry","1"),this.media.src=e.href,this.play()}fail(t,e){const n=this.session;if(!n||this.stage==="retry"||this.stage==="failed")return;if(this.note(e),++this.ticket,this.media.pause(),t==="gesture"||n.attempt>=1){clearInterval(this.timer),this.status("failed",t);return}n.attempt++;const s=this.media.currentTime;n.started&&(!Number.isFinite(n.cue.length)||n.cue.loop)&&(n.clock=()=>Math.max(0,s-n.cue.inPoint)),this.status("retry"),this.retryTimer=window.setTimeout(()=>{this.session===n&&this.load()},420)}retry(){const t=this.session;if(t){if(this.failure==="gesture"){this.play();return}this.failure&&(t.attempt=0,this.load())}}level(t){this.gain.gain.setTargetAtTime(t,this.ctx.currentTime,.14)}suspend(){this.dormant=!0,++this.ticket,clearTimeout(this.retryTimer),clearInterval(this.timer),this.media.pause()}resume(){if(!(!this.dormant||(this.dormant=!1,!this.session||this.failure))){if(this.stage==="retry"){this.load();return}this.play()}}end(){const t=this.cue;t&&(this.clear(),this.onEnd(t))}clear(){++this.ticket,clearTimeout(this.retryTimer),clearInterval(this.timer),this.session=void 0,this.media.pause(),this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load());const t=this.gain.gain;t.cancelScheduledValues(this.ctx.currentTime),t.value=0,this.status("idle")}}const $v="/p8c1-preview/assets/winter-walk.mp3",ti={forest:{clip:"noel",at:0,inPoint:.97,length:10.6,level:2.48,fade:1.6,tail:2.3},lighting:{clip:"carol",at:0,inPoint:13.14,length:1/0,level:2.52,fade:5.2,tail:0},watch:{clip:"sleigh",at:3.12,inPoint:.24,length:15.75,level:1.02,fade:2.1,tail:2.54},ending:{clip:as,at:ln.first,inPoint:.04,length:29.35,level:as==="home"?.52:.56,fade:5.7,tail:8.24}},Li=[{...ti.forest,inPoint:.08,length:25.65,fade:1.85,tail:5.8},{clip:"home",at:0,inPoint:.14,length:29.15,level:.34,fade:5.8,tail:6.4}],Qv=5.8,Qi=[{url:$v,inPoint:0,length:1/0,fade:1.85,tail:0,level:1}],Ca=i=>{const t=ti[i];return{...t,url:Ou[t.clip],loop:i==="lighting"}},Ih={lighting:Ca("lighting"),watch:Ca("watch"),ending:Ca("ending")},Ii=i=>Math.max(0,Math.min(1,i));function ts(i,t,e){const n=i.gain,s=i.context.currentTime;if(n.cancelAndHoldAtTime)n.cancelAndHoldAtTime(s);else{const r=n.value;n.cancelScheduledValues(s),n.setValueAtTime(r,s)}n.linearRampToValueAtTime(t,s+e)}class tx{ctx;master;wind;bed;duck;fx;attenuation=1;voice;outgoing=new Set;cursor=ti.lighting.inPoint;soloIn=10+Math.random()*5;arriving=!1;phrase=0;playedPhrase=!1;forestDone=!1;nearTree=!0;airZone=-1;records=new Jv(()=>this.onStatus());clock=0;last=-1;scene="air";rest=0;paused=!1;waiting=0;resumePending=!1;resumeAttempt=0;resumeTimer=0;stream;track=0;forestPosition=0;scoreFade=0;transition=0;changeTrack=!1;atPickup=!1;effect;onStatus=()=>{};tree=!0;enabled=!1;level=.42;get state(){return this.ctx?.state??"off"}get needsGesture(){return this.enabled&&!this.paused&&(this.stream?.failure==="gesture"||this.state!=="running"&&!this.resumePending)}get loading(){return this.enabled&&!this.paused&&(this.resumePending||(this.stream?this.stream.loading:!!this.currentClip&&this.records.pending.has(this.currentClip)))}get failure(){if(!(!this.enabled||this.paused)){if(this.stream)return this.stream.failure==="gesture"?void 0:this.stream.failure;if(this.currentClip)return this.records.failed.get(this.currentClip)}}get diagnostic(){return this.stream?.diagnostic??String(this.state)}get unavailable(){return!!this.failure}get currentClip(){if(!(this.scene==="watch"&&this.clock>=ti.watch.at+ti.watch.length)&&!(this.scene==="ending"&&this.clock>=ti.ending.at+ti.ending.length))return this.scene==="forest"||this.scene==="air"?Li[this.phrase].clip:this.scene==="hush"?as:ti[this.scene].clip}get info(){const t=this.voice,e=this.stream;return{scene:this.scene,playing:e?.playing??!!t,media:e?.cue?.url.split("/").at(-1),mediaPosition:e?.position,tail:[...this.outgoing][0]?.clip??null,tails:this.outgoing.size,soloIn:this.soloIn,offset:t?.offset,clock:this.clock,failed:[...this.records.failed],ready:[...this.records.buffers.keys()],theme:as,tree:this.tree,enabled:this.enabled,attenuation:this.attenuation,clip:t?.clip??null,wind:this.wind?.gain.value,head:t?t.source.context.currentTime-t.start:null,gain:t?.gain.gain.value,loop:t?.source.loop||!1}}constructor(){document.addEventListener("visibilitychange",()=>this.visibility(document.hidden)),window.addEventListener("pagehide",e=>{e.persisted?this.visibility(!0):this.ctx?.close().catch(()=>{})}),window.addEventListener("pageshow",()=>this.visibility(document.hidden));const t=e=>{e.target instanceof Element&&e.target.closest("#sound,#music")||this.needsGesture&&(this.resume(),this.stream?.failure==="gesture"&&this.stream.retry())};window.addEventListener("pointerup",t,!0),window.addEventListener("touchend",t,{capture:!0,passive:!0}),window.addEventListener("keydown",t,!0)}visibility(t){this.paused=t;const e=this.ctx;t?(this.stream?.suspend(),++this.resumeAttempt,clearTimeout(this.resumeTimer),this.resumePending=!1,e?.state==="running"&&e.suspend().then(()=>{!this.paused&&this.enabled&&this.resume()},()=>{})):this.enabled&&(this.resume(),this.stream?.resume()),this.onStatus()}resume(){const t=this.ctx;if(!t||this.paused||!this.enabled||this.resumePending||t.state==="running")return;const e=++this.resumeAttempt;this.resumePending=!0;const n=()=>{e===this.resumeAttempt&&(clearTimeout(this.resumeTimer),this.resumePending=!1,this.onStatus())};this.resumeTimer=window.setTimeout(n,1400);try{t.resume().then(n,n)}catch{n()}this.onStatus()}prepare(t){}prepareWatch(){this.stream||!this.enabled||!this.ctx||(this.records.failed.delete("sleigh")?this.records.load(this.ctx,"sleigh",!0):this.warm("sleigh"))}retry(){if(this.resume(),this.stream){this.stream.retry();return}const t=this.currentClip;t&&this.records.failed.delete(t)&&this.ctx&&this.records.load(this.ctx,t,!0)}masterBus(){const t=this.ctx=new AudioContext;t.addEventListener("statechange",()=>{t.state==="running"&&(clearTimeout(this.resumeTimer),this.resumePending=!1),this.onStatus()});const e=(a,c=1)=>{const l=t.createGain();return l.gain.value=c,l.connect(a),l};this.master=e(t.destination,0),this.wind=e(this.master,.045),this.duck=e(this.master),this.bed=e(this.duck),this.stream=new Kv(t,this.duck,()=>this.onStatus()),this.stream.onEnd=a=>{a===Qi[this.track]&&(this.forestPosition=0,Qi.length>1&&(this.track=(this.track+1+Math.floor(Math.random()*(Qi.length-1)))%Qi.length),this.soloIn=20+Math.random()*25)};const n=t.createBuffer(1,t.sampleRate*5,t.sampleRate),s=n.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;const r=t.createBufferSource(),o=t.createBiquadFilter();r.buffer=n,r.loop=!0,o.type="lowpass",o.frequency.value=417,r.connect(o),o.connect(this.wind),r.start()}enter(t){if(this.stream){this.soloIn=0,this.scene=t&&this.tree?"lighting":"forest",this.scoreFade=0;const e=this.scene==="lighting"?Ih.lighting:Qi[this.track];this.stream.start(e,()=>this.scene==="forest"?this.forestPosition:0);return}if(t&&this.tree){this.warm("carol");return}this.voice||this.scene==="forest"||(this.arriving=!0,this.soloIn=0,this.warm(Li[this.phrase].clip))}async warm(t){!this.ctx||this.records.buffers.has(t)||this.records.pending.has(t)||this.records.failed.has(t)||(await this.records.load(this.ctx,t),t==="noel"&&this.enabled&&this.tree&&this.records.buffers.has(t)&&this.prepare(!0))}relight(){if(this.stream){this.chime(2);return}this.tree&&this.nearTree&&this.release(this.scene==="forest"?1.65:.16),this.cursor=ti.lighting.inPoint,this.enabled&&this.tree&&(!this.records.buffers.has("carol")&&this.ctx?.state==="running"&&this.chime(2),this.warm("carol"))}carolPosition(t,e,n){const s=t+e;return s<n?s:ur+(s-ur)%(n-ur)}fadeVoice(t,e){const n=t.source.context.currentTime,s=Math.max(0,Math.min(e,t.stopAt-n));s!==0&&(ts(t.gain,0,s),t.stopAt=Math.min(t.stopAt,n+s+.025),t.source.stop(t.stopAt))}release(t=.32,e=!1){if(e)for(const n of this.outgoing)this.fadeVoice(n,t);if(this.voice){const n=this.voice,{source:s,clip:r,start:o,offset:a}=n;this.outgoing.add(n),r==="carol"&&(this.cursor=this.carolPosition(a,s.context.currentTime-o+t,s.buffer.duration)),this.fadeVoice(n,t),this.voice=void 0}this.fx&&(ts(this.fx,0,Math.min(.48,t)),this.fx=void 0)}play(t,e,n=!1){const s=this.ctx,r=this.records.buffers.get(t.clip),o=t.clip==="carol",a=o?1/0:Math.min(t.length,(r?.duration??0)-t.inPoint);if(!r||this.records.failed.has(t.clip)||e<0||e>a-.16||this.voice||!n&&this.outgoing.size)return!1;const c=s.createBufferSource(),l=s.createGain(),f=s.currentTime,{fade:h,tail:u,level:d}=t;c.buffer=r,c.connect(l);const p=this.scene==="watch"?s.createBiquadFilter():void 0;if(p?(p.type="lowpass",p.frequency.value=3680,p.Q.value=.36,l.connect(p),p.connect(this.duck)):l.connect(o?this.bed:this.duck),l.gain.setValueAtTime(0,f),o)c.loop=!0,c.loopStart=ur,c.loopEnd=r.duration,l.gain.linearRampToValueAtTime(d*.61,f+.49),l.gain.linearRampToValueAtTime(d,f+h);else{const y=x=>d*Math.min(Ii(x/h),Ii((a-x)/u));for(const x of[e+.09,h,a-u,a])x>=e+.09&&l.gain.linearRampToValueAtTime(y(x),f+x-e)}const v=o?this.cursor:t.inPoint+e,g=o?1/0:f+a-e,m={source:c,gain:l,clip:t.clip,offset:v,start:f-(o?0:e),stopAt:g};c.onended=()=>{c.disconnect(),l.disconnect(),p?.disconnect(),this.voice===m&&(this.voice=void 0),this.outgoing.delete(m)};try{c.start(f,v),o||c.stop(g)}catch{return c.disconnect(),l.disconnect(),p?.disconnect(),this.records.failed.set(t.clip,"output"),this.onStatus(),!1}return this.voice=m,!0}forest(){Li[this.phrase];const t=Li[this.phrase+1];if(this.voice){const n=this.ctx.currentTime,s=this.voice.stopAt-n;this.clock=n-this.voice.start,t&&s<15&&this.warm(t.clip),t&&s<=Qv&&s>.17&&this.records.buffers.has(t.clip)&&(this.release(s),this.phrase++,this.clock=0,this.playedPhrase=this.play({...t,fade:s},0,!0));return}if(this.playedPhrase){if(!t){this.forestDone=!0;return}this.phrase++,this.playedPhrase=!1,this.clock=0}const e=Li[this.phrase];this.records.failed.has(e.clip)&&this.phrase===0&&(this.phrase=1,this.onStatus()),this.warm(Li[this.phrase].clip),this.playedPhrase=this.play(Li[this.phrase],0)}ping(t,e,n,s=0){const r=this.ctx,o=r.currentTime+s;this.fx||(this.fx=r.createGain(),this.fx.connect(this.master));const a=this.fx;for(const c of[1,2.016,3.87]){const l=r.createOscillator(),f=r.createGain();l.frequency.value=t*c,f.gain.setValueAtTime(1e-5,o),f.gain.exponentialRampToValueAtTime(e/c**2.3,o+.021),f.gain.exponentialRampToValueAtTime(1e-5,o+n/Math.sqrt(c)),l.connect(f),f.connect(a),l.start(o),l.stop(o+n+.05),l.onended=()=>{l.disconnect(),f.disconnect()}}}gather(){!this.enabled||this.ctx?.state!=="running"||this.paused||(this.rest=this.ctx.currentTime+1.9,this.ping(587.33,.016,3.6),this.ping(880,.011,3.25,.31),this.ping(1174.66,.007,3.9,.89),this.ping(1760,.0034,2.84,1.48))}chime(t,e=!1){if(this.stream&&this.enabled&&!this.paused&&this.ctx?.state!=="running"){this.effect={id:t,gift:e,until:performance.now()+1100},this.resume();return}if(!this.enabled||this.ctx?.state!=="running"||this.scene==="ending"||this.scene==="hush"||this.scene==="watch"||this.ctx.currentTime<this.rest)return;const n=this.ctx,s=n.currentTime;this.rest=s+.21,this.fx&&(ts(this.fx,0,.05),this.fx=void 0),ts(this.duck,.45,.09),this.duck.gain.linearRampToValueAtTime(1,s+1.62);const r=[392,440,523.25,587.33,659.26,784,329.63][t%7];this.ping(r,e?.037:.032,1.72),e&&this.ping(r*1.5,.025,2.12,.56)}tick(t,e,n,s,r,o,a,c,l){if(this.paused)return;if(this.stream){this.tickProgressive(this.stream,t,e,n,s,r,o,a,c,l);return}const f=this.enabled&&this.ctx?.state==="running";this.nearTree=o<(this.nearTree?19:15);const h=r&&this.tree&&this.nearTree,u=!t&&!h&&f&&this.level>0;u&&a&&this.scene!=="forest"&&(this.soloIn=Math.max(0,this.soloIn-n)),(t||h||!this.enabled)&&(this.arriving=!1);const d=u&&(this.scene==="forest"?!this.forestDone:(a||this.arriving)&&this.soloIn===0),p=t??(h?"lighting":d?"forest":"air"),v=this.currentClip,g=p!==this.scene||!!t&&e<this.clock-.1;if(g&&(this.scene==="forest"&&(this.soloIn=26+Math.random()*12),p==="forest"&&(this.phrase=0,this.playedPhrase=!1,this.forestDone=!1),p==="air"&&["ending","hush","watch"].includes(this.scene)&&(this.soloIn=Math.max(14,this.soloIn)),this.release(p==="hush"||p==="ending"?4.65:p==="watch"?2.1:p==="lighting"?1.65:1.2,!0),this.scene=p,this.last=-1,this.clock=0,this.onStatus(),this.ctx&&ts(this.duck,1,.35)),p==="forest"?this.arriving=!1:this.clock=e,!g&&v!==this.currentClip&&this.onStatus(),!f||!this.ctx)return;const m=this.clock,y=p==="ending"||p==="hush",x=c<5?0:o>17?2:1,T=(y?.021:p==="watch"?.014:[.029,.045,.054][x])*(l>.5&&a?1.06:1);if((g||this.last===-1||this.airZone!==T)&&(ts(this.wind,T,y?5.6:1.5),this.airZone=T),p==="air"||p==="hush"){p==="hush"?this.warm(as):u&&a&&this.soloIn<3&&this.warm(Li[0].clip),this.last=m;return}if(p==="lighting"){const A=Ii((o-5)/14),C=1-.94*A*A*(3-2*A);(g||this.last===-1||Math.abs(this.attenuation-C)>.012)&&(this.attenuation=C,this.bed.gain.setTargetAtTime(C,this.ctx.currentTime,.23))}if(p==="forest"){this.forest(),this.last=this.clock;return}const M=ti[p];if(s&&(p==="watch"||p==="ending")||m>=M.at+M.length){this.voice&&this.release(.78),this.last=m;return}if(this.warm(M.clip),p==="watch"){const A=Math.floor((m-2.64)/.63);if(A>=0&&A<25&&this.last<2.64+A*.63&&m-(2.64+A*.63)<.13){const C=.005*Math.sin(Math.PI*(A+1)/26);this.ping(A%2?2215:1976,C,.42),this.ping(2877,C*.36,.27,.046)}}this.play(M,m-M.at),this.last=m}tickProgressive(t,e,n,s,r,o,a,c,l,f){if(!this.enabled)return;const h=this.ctx,u=h.currentTime;this.nearTree=a<(this.nearTree?19:15);const d=o&&this.tree&&this.nearTree;!e&&!d&&c&&(this.soloIn=Math.max(0,this.soloIn-s));const p=e??(d?"lighting":this.soloIn===0?"forest":"air");if((p!==this.scene||e&&this.last>n+.1)&&(this.scene==="forest"&&t.cue===Qi[this.track]&&(this.forestPosition=t.position),this.scene=p,this.changeTrack=!0,this.atPickup=!1,this.transition=u+(t.cue&&t.playing?p==="ending"||p==="hush"?2.8:p==="watch"?1.1:.82:0),this.scoreFade=0,this.last=-1),h.state==="running"&&this.effect){const C=this.effect;this.effect=void 0,C.until>performance.now()&&this.chime(C.id,C.gift)}const g=l<5?0:a>17?2:1,m=(p==="watch"?.014:p==="ending"||p==="hush"?.021:[.029,.045,.054][g])*(f>.5&&c?1.06:1);if(this.airZone!==m&&(this.wind.gain.setTargetAtTime(m,u,.55),this.airZone=m),p==="watch"&&!r&&h.state==="running"){const C=Math.floor((n-2.64)/.63);if(C>=0&&C<25&&this.last<2.64+C*.63&&n-(2.64+C*.63)<.13){const S=.007*Math.sin(Math.PI*(C+1)/26);this.ping(C%2?2215:1976,S,.47),this.ping(2877,S*.36,.31,.046)}}if(this.last=n,u<this.transition){t.level(0);return}this.changeTrack&&(t.clear(),this.changeTrack=!1);const y=p==="forest"?Qi[this.track]:p==="hush"||p==="air"?void 0:Ih[p];if(!y)return;const x=p==="watch"||p==="ending",_=x?ti[p].at:0;if(x&&(r||n>=_+y.length)){t.cue&&t.clear();return}t.cue||t.start(y,()=>p==="forest"?this.forestPosition:x?Math.max(0,this.last-_):0),t.playing&&(this.scoreFade+=s);const T=x?n-_:this.scoreFade;x&&T>=0&&!this.atPickup&&(t.align(),this.atPickup=!0);const M=Ii((a-5)/14);this.attenuation=p==="lighting"?1-.94*M*M*(3-2*M):1;const A=x?Math.min(Ii(T/y.fade),Ii((y.length-T)/y.tail)):Ii(T/(p==="forest"?1.7:y.fade));t.level(y.level*this.attenuation*A)}volume(t){this.level=Ii(t),this.ctx&&ts(this.master,this.enabled?this.level:0,.145)}toggle(){this.ctx||this.masterBus();const t=this.ctx;clearTimeout(this.waiting),this.enabled=!this.enabled,this.enabled?(this.last=-1,this.records.failed.clear(),this.resume(),this.stream?.resume()):(++this.resumeAttempt,clearTimeout(this.resumeTimer),this.resumePending=!1,this.stream?.suspend(),this.release(.115,!0),this.waiting=window.setTimeout(()=>{this.enabled||t.suspend().then(()=>{this.enabled&&!this.paused&&this.resume()},()=>{})},220)),this.volume(this.level)}}const et=i=>document.getElementById(i),en=i=>document.getElementById(i),jt=(i,t)=>et(i).hidden=!t,ae=(i,t)=>gn(et(i),t),qe=(i,t)=>document.body.classList.toggle(i,t),Ra=i=>Ee(i)**2*(3-2*Ee(i)),Dh="winter.preview.L.stockings.v1",Pa=["亲爱的你","愿你走过最长的夜，也总有一盏灯为你留着。","一位冬夜来客"],rr=["to","message","from"],La={handbook:["冬夜漫游指南","A Winter Companion"],travel:["漫游冬夜","The Winter Walk"],options:["冬夜设置","Christmas Nocturne"],collection:["遗落的圣诞袜","The Lost Stockings"],compose:["写一张玻璃信笺","A Winter Wish"]},ex=["愿每一次出发，都有一条闪着星光的小路。","愿门前的铃声，常常捎来好消息。","愿寄向远方的心意，都有人轻轻拆开。"],mn=Ir();function nx(i,t,e,n,s,r,o,a,c){const l=mn.has("review")&&mn.has("gather")&&!xi,f=mn.has("review")&&mn.has("sky"),h=new nv,u=new tx,d=document.querySelector("dialog"),p=e.camera,g=new URLSearchParams(location.search).get("soundcheck")==="1"?document.createElement("pre"):void 0;if(g){g.setAttribute("aria-label","Audio diagnostics"),g.style.cssText="position:fixed;z-index:20;top:3.5rem;right:.7rem;max-width:92vw;padding:.75rem;background:#10192e;color:#f0dbb1;font:11px/1.45 monospace;pointer-events:none;white-space:pre-wrap",document.body.append(g);const L=()=>{g.textContent=u.diagnostic};window.setInterval(L,650),L()}const m=new yv(p,i),y=matchMedia("(prefers-reduced-motion: reduce)");let x=y.matches,_=!1,T=!1,M="free",A=0,C=0,S=-1,b=-1,P=-1,F=0,W=0,B="",U=-1;const X=!mn.has("review")&&!mn.has("lit")&&!xi;function G(L){try{return localStorage.getItem("winter.preview.L."+L)}catch{return null}}function V(L,q){try{localStorage.setItem("winter.preview.L."+L,String(q))}catch{}}let nt=-1,rt=100,St=!1,It=mn.has("lit")||X&&G("lamps")==="true";u.tree=G("carol")!=="false";const Zt=Number(G("volume")??42);Number.isFinite(Zt)&&u.volume(Zt/100),en("volume").value=String(Math.round(u.level*100));let Wt=G("sound")!=="false";const oe=jv(()=>{u.enabled&&Ue(!1)});function $(){et("withSound").ariaPressed=String(Wt),ae("withSound",Wt?"♪ 声音开":"♪ 静音")}$();function tt(){et("light").ariaPressed=String(It),ae("light",It?"熄灯":"点亮"),et("carol").ariaPressed=String(u.tree),ae("carol","圣诞树音乐 · "+(u.tree?"开":"关"));const L=typeof AudioContext>"u",q=u.needsGesture?"轻触画面恢复声音。":u.loading?It&&u.tree?"树下的音乐正在准备…":"声音正在准备…":u.failure==="network"?"音乐未下载完成，轻触音符重试。":u.failure==="decode"?"音乐解码失败，轻触音符重试。":u.failure==="output"?"声音未能播放，轻触音符重试。":"";jt("soundNotice",!!q&&M!=="opening"&&u.level>0),ae("soundNotice",q),et("sound").ariaPressed=String(u.enabled),ae("sound",L?"无音频":u.enabled?"♪ 聆听":"♪ 静音"),ae("music",L?"无音频":u.enabled?"静音":"开启声音"),ae("soundStatus",q||(L?"当前浏览器无法播放声音。":u.enabled?u.level===0?"音量已调至零。":It?u.tree?"树下的乐声随脚步渐近、渐远。":"灯火依旧。回到雪地后，风声与乐声会自然交替。":"走进风里，钢琴与弦乐会交替响起。":"声音已关闭，灯光可以独立点亮。"))}u.onStatus=tt,tt(),Wt&&typeof AudioContext<"u"&&!l&&!xi&&u.level>0&&u.prepare(It),et("light").onclick=()=>{M==="free"&&(It=!It,X&&V("lamps",It),rt=It?0:100,It&&u.relight(),Et(),tt(),o())};const gt=e.optics;let Rt=!0,Lt=0,zt="",pe=-1;const I=Cv(p,n.beacons),ht=[0,1,4,3,2],at=()=>ht.find(L=>!Y.includes(L))??-1;let it=!1,Y=[],xt=0;try{const L=JSON.parse(localStorage.getItem(Dh)??"[]");Array.isArray(L)&&(Y=lo.map((q,lt)=>lt).filter(q=>L.includes(q)).sort((q,lt)=>L.indexOf(q)-L.indexOf(lt)))}catch{}l&&(Y=[0,1,2,3,4]),h.restore(!l&&Y.length===5),!l&&Y.length===5&&G("reunion")==="true"&&h.invite(Y[4]);const st=(L,q=2.9)=>{ae("toast",L),jt("toast",!0),xt=q};function _t(){if(!(l||xi||f))try{localStorage.setItem(Dh,JSON.stringify(Y))}catch{st("无法使用本地存储，本次进度仅保留到关闭页面。")}}function Vt(){ae("album","圣诞袜 "+Y.length+"/5"),r(S,W,Y),a(Y),o()}Vt();const Xt=()=>{e.locked=m.active||t.active||M!=="free"&&M!=="arrival"&&M!=="tour"&&!e.skyHold||d.open||et("mail").open||!et("wish").hidden,e.locked&&e.stop()};if(typeof AudioContext>"u"){for(const L of["music","sound"])et(L).disabled=!0,ae(L,"无音频");en("volume").disabled=!0,et("carol").disabled=!0}let R=0;jt("arrivals",!l&&!xi),jt("withSound",typeof AudioContext<"u");function w(L){qe("quietMail",L),e.still=x=L,et("reduce").ariaPressed=String(L),et("tour").disabled=L,dr(et("tour"),"title",L?"请先在设置中关闭减少动态":""),et("cinema").disabled=L,et("byFilm").disabled=L||et("enter").disabled,dr(et("byFilm"),"title",L?"请先在设置中关闭减少动态":""),L&&M==="tour"&&Yt(),L&&M==="ending"&&(U=ln.end)}w(x),y.onchange=()=>w(y.matches),et("reduce").onclick=()=>w(!x);function k(){const L=m.active;t.close(),m.close(),L&&e.settle(),Xt(),ae("detail","细看"),jt("note",!1),jt("mailAction",!1),S=b=-1,r(-1,0,Y),s(-1,0),W=0,o()}function K(){if(!m.active||x)return k();t.close(),m.collect(),jt("note",!1)}et("dismiss").onclick=K,et("detail").onclick=()=>{if(m.item){t.active?(t.close(),m.item.visible=!0,ae("detail","细看")):(t.open(m.item),t.animate(1),m.item.visible=!1,ae("detail","回到雪地")),o();return}const L=I.targets.find(q=>q.kind+q.i===B);L&&e.framePrize(L.p.clone().add(S>=0?new j(S===2?-.089:0,.713,.74):b>=0?new j(0,.232,.08):new j))};let ut="";function Q(){const L=ut.split("　·　");et("note").querySelector("em").textContent=zs()?["Hope","Memory"].includes(L[0])?"The Lost Stockings · "+L[0]:["The Guiding Star","Bells of Joy","Letters in the Snow"].includes(ut)?"A Christmas Gift":ut:ut}ka(Q);function Pt(L,q,lt,Gt=!1){const he=et("note");ut=L,Q(),gn(he.querySelector("h2"),q),gn(he.querySelector("p"),lt),jt("detail",m.active||e.walking&&P>=0),jt("note",!0),jt("reply",Gt)}function bt(){et("list").replaceChildren(),ht.forEach((L,q)=>{const[lt,Gt,,he,We]=lo[L],In=document.createElement("button");gn(In,Y.includes(L)?"✧　"+lt+" · "+Gt:"◇　线索 "+(q+1));const Sn=document.createElement("span");gn(Sn,Y.includes(L)?he:"…"),In.append(Sn),In.onclick=()=>{pe=Y.includes(L)?-1:L,ae("clue",Y.includes(L)?lo[L][2]:We)},et("list").append(In)}),jt("help",at()>=0||h.flying),pe=-1,it=!1,ae("reset","重置进度"),ae("clue",h.flying?"微光正飞往树顶。望远镜旁的山丘也能看见它们。":Y.length===5?"五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"点一行读线索。找到挂在雪地里的袜子，轻触它。")}function Nt(L){L==="travel"&&kt.map(),L==="collection"&&bt(),Et();for(const q of Object.keys(La))jt(q,L===q);d.classList.toggle("crystal",L==="compose"),ae("heading",La[L][0]),ae("sub",La[L][1]),d.open||d.showModal(),d.scrollTop=0,Xt()}et("back").onclick=()=>d.close(),d.onclose=Xt,d.onclick=L=>{if(L.target===d){const q=d.getBoundingClientRect();(L.clientX<q.left||L.clientX>q.right||L.clientY<q.top||L.clientY>q.bottom)&&d.close()}},et("more").onclick=et("helpReturn").onclick=()=>Nt("options"),et("helpBook").onclick=et("book").onclick=()=>Nt("handbook"),et("album").onclick=()=>Nt("collection"),et("map").onclick=()=>Nt("travel"),et("reset").onclick=()=>{if(!it){it=!0,ae("reset","确认清空五只袜子？");return}c.cancel(),V("reunion",!1),Y=[],h.restore(!1),k(),_t(),Vt(),bt(),B=""};function Et(){jt("lesson",!1),Lt=0}const pt=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Tt=new Set,kt=J1(pt,()=>{me(!0),qt(7)},()=>{st("可点右上角「指南」重新查看操作。",4.5)});e.onLookGesture=L=>kt.look(L),et("practice").onclick=()=>{d.close(),k(),Et(),me(!0),kt.start(),hn()};let yt="",Mt=0;function Bt(L,q){!L||Tt.has(L)||Lt||xt||!et("note").hidden||(Tt.add(L),ae("lesson",q),jt("lesson",!0),Lt=4.9)}function N(){(G("encounter")||R===0)&&Tt.add("fir"),R===0&&!G("encounter")&&kt.start()}function mt(L){if(kt.active||h.flying||c.id>=0||!wn()||Lt||xt||!et("note").hidden||e.stick.lengthSq())return;const q=on(),lt=e.place,Gt=q?.kind==="post"?"post":lt===7||q?.kind==="gift"?"gift":lt===15?"glass":q?.kind==="lens"||lt===11?"lens":q?.kind==="sock"?"sock":lt===4?"cabin":lt===0?"fir":"";if(Gt!==yt){yt=Gt,Mt=0;return}if(!Gt||Tt.has(Gt)||(Mt+=L)<1.13)return;const he={fir:"点「为我引路」，沿星屑走到树下。",gift:"轻触绿色礼盒，读 L 写给大家的信。",glass:"轻触玻璃信封，写一张可以分享的祝福。",post:"木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。",cabin:"窗边是寄信处，在线寄信暂未开放。",lens:"点「透过望远镜」，拖动看星星，"+(pt?"双指调焦。":"滚轮调焦。"),sock:"轻触圣诞袜收藏礼物，在「圣诞袜」里重读。"};Bt(Gt,he[Gt])}function ft(L){L=Ph(L),ae("where",(L===5?"秘密角落":Ea[L]?.[0]??"冬夜序曲")+"　·　L")}const Dt=et("way");let vt;const ct=Dt.querySelector("span"),Ot=L=>L===15?"玻璃信笺":L===14?"木屋信箱":L>=9?"雪地线索":L===8?"树顶星":L===7?"树下礼盒":Ea[L][0];function qt(L){M!=="free"||gt.active||_||(d.close(),k(),Et(),hn(),xt=0,jt("toast",!1),e.walk(),c.start(L,p.position,e.station(L).p)||st("往空地走两步，再试一次引路。"))}function xe(L){const q=c.id>=0&&wn()&&et("note").hidden;if(Dt.hidden===q&&jt("way",q),!q)return;const lt=c.tick(L,p.position,p.rotation.y);if(lt>=0){jt("way",!1),e.place=lt,ft(e.place),qe("gifts",lt===7),kt.active||st(lt===3&&h.flying?"回望广场，看五束微光汇入树顶。":lt===8?"抬头，轻触树顶的星光。":lt===7?"到树下了，低头看看礼物。":Ot(lt)+" · 环顾四周，轻触物品。");return}if(c.id<0){st("移到空地，再选一次目的地。");return}const Gt=c.facing,We=(Math.abs(Gt)>1.96?"回身 · ":Gt>.62?"向左 · ":Gt<-.62?"向右 · ":p.rotation.x>.38?"低头 · ":"")+Ot(c.id);vt!==We&&(vt=We,gn(ct,We),dr(Dt,"aria-label",We+"，取消引路"))}Dt.onclick=()=>{c.cancel(),jt("way",!1)},e.onHome=()=>qt(0);function ne(L,q){c.cancel(),xt=0,jt("toast",!1),Et(),d.close(),k(),P=-1,n.sway(-1,0),e.go(L,q),ft(L)}Ea.forEach(([L,q],lt)=>{const Gt=document.createElement("button"),he=document.createElement("span");Gt.id="go"+lt,gn(Gt,L),he.textContent=lt===5?"✧":q,Gt.append(he),Gt.onclick=()=>qt(lt),et("places").append(Gt)}),et("home").onclick=()=>qt(0);for(const[L,q]of[["atFir",7],["atPost",14],["atGlass",15]])et(L).onclick=()=>qt(q);function me(L){Rt=L,et("walk").ariaPressed=String(!L&&M!=="tour"),et("journey").ariaPressed=String(L&&M!=="tour"),et("cinema").ariaPressed=String(M==="tour"),ae("hint",pt?"摇杆漫步　·　拖动环顾":L?"旅程　·　拖动环顾　·　E 触碰":"探索　·　WASD 移动　·　Shift 快走　·　E 触碰")}me(!0);for(const L of["reverseX","reverseY"]){const q=lt=>{e[L]=lt,et(L).ariaPressed=String(lt)};q(G(L)==="true"),et(L).onclick=()=>{q(!e[L]),V(L,e[L])}}en("sensitivity").value=G("sensitivity")??(matchMedia("(pointer:coarse)").matches?"74":"100"),e.sensitivity=+en("sensitivity").value/100,en("sensitivity").oninput=()=>{e.sensitivity=+en("sensitivity").value/100,V("sensitivity",+en("sensitivity").value)},et("journey").onclick=()=>{me(!0),qt(h.flying?3:Y.length===5?8:Y.length?at()+9:7)},et("walk").onclick=()=>{kt.stop(),c.cancel(),me(!1),d.close(),e.walk(),st(pt?"拖动环顾　·　左下摇杆漫步":"拖动环顾　·　WASD 漫步")},et("guide").onclick=()=>Nt("collection"),et("help").onclick=()=>{const L=pe>=0?pe:at();L>=0?qt(L+9):h.flying&&qt(3)},et("cinema").onclick=()=>{d.close(),et("tour").click()};let Qe=0;function hn(){Qe=0,document.body.classList.contains("atRest")&&qe("atRest",!1)}for(const L of["pointerdown","pointermove","keydown","focusin","pageshow","resize"])window.addEventListener(L,hn,{passive:!0});et("quick").onclick=()=>{e.quick=!e.quick,et("quick").ariaPressed=String(e.quick),ae("quick",e.quick?"快走中":"快走")};const we=et("pad");let H=0,ot=0,Ht=29;function $t(L){e.stick.set((L.clientX-H)/Ht,(ot-L.clientY)/Ht).clampLength(0,1);const q=e.stick.length();if(q>.105){const lt=(q-.105)/.895;e.stick.setLength(lt*(.65+.35*lt))}else e.stick.set(0,0);we.firstElementChild.setAttribute("style","transform:translate("+e.stick.x*21+"px,"+-e.stick.y*21+"px)")}let ee,Se;function rn(){const L=ee;ee=Se=void 0,e.stopStick(),we.firstElementChild.removeAttribute("style"),L!==void 0&&Ic(we,L)}e.onStop=rn,we.onpointerdown=L=>{if(e.locked||e.optics.active||ee!==void 0||L.button!==0)return;const q=we.getBoundingClientRect();if(H=q.left+q.width/2,ot=q.top+q.height/2,Ht=L.pointerType==="touch"?Math.min(q.width,q.height)*.382:29,L.pointerType==="touch"&&Math.hypot(H-L.clientX,ot-L.clientY)<11&&(H=L.clientX,ot=L.clientY),!!Iu(we,L.pointerId)){if(e.walk(),e.cancelTap(),e.locked||!we.hasPointerCapture(L.pointerId)){Ic(we,L.pointerId);return}ee=L.pointerId,$t(L)}},we.onpointermove=L=>{L.pointerId===ee&&(e.locked||!we.hasPointerCapture(L.pointerId)||L.pointerType==="mouse"&&!(L.buttons&1)?rn():$t(L))};const Ge=L=>{L.pointerId===ee&&rn()};for(const L of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(L,Ge,!0);we.addEventListener("touchstart",L=>{L.cancelable&&L.preventDefault(),ee!==void 0&&Se===void 0&&(Se=L.changedTouches[0]?.identifier)},{passive:!1}),we.addEventListener("touchmove",L=>{L.cancelable&&L.preventDefault()},{passive:!1});const un=L=>{ee!==void 0&&Array.from(L.changedTouches).some(q=>q.identifier===Se)&&rn()};window.addEventListener("touchend",un,{capture:!0,passive:!0}),window.addEventListener("touchcancel",un,{capture:!0,passive:!0}),window.addEventListener("resize",()=>{ee!==void 0&&rn()});const Zn=et("stargaze");function An(){gt.leave(),nt=-1,Cn=!1,jt("again",!1),jt("stargaze",!1),zt="—"}et("again").onclick=()=>{gt.viewing&&(nt=0,gt.wide=!1,gt.reset(),u.prepareWatch())},et("align").onclick=()=>gt.reset();function bi(){const q=nt>=2.24&&nt<6.58?`听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。
不妨闭上眼睛，许个愿吧。`:gt.wide?"自由观星　·　拖动望远镜，双指或滚轮调焦":nt<1.91?"拖动观星　·　滚轮或双指调焦":"";Zn.textContent!==Ui(q)&&ae("stargaze",q),Zn.hidden===!!q&&jt("stargaze",!!q)}et("carol").onclick=()=>{u.tree=!u.tree,V("carol",u.tree),tt()};async function Ue(L=!0){try{u.enabled||oe(),u.toggle(),tt(),L&&(Wt=u.enabled,V("sound",Wt),$())}catch{st("声音暂未启动，请轻触右上角音符。")}finally{tt()}}et("music").onclick=()=>{Ue()},et("sound").onclick=()=>{u.needsGesture||u.unavailable?u.retry():Ue()},en("volume").oninput=()=>{u.volume(+en("volume").value/100),tt()},en("volume").onchange=()=>V("volume",+en("volume").value);const Ze=Lc(location.hash);if(window.addEventListener("hashchange",()=>{const L=Lc(location.hash);(L.has("message")||L.has("winter"))&&location.reload()}),Ze.has("winter")){for(const L of rr)Ze.delete(L);history.replaceState(null,"",location.pathname+location.search)}let E=Ze.has("message"),z=!1;function J(L=!1){rr.forEach((q,lt)=>{const Gt=en(q),he=L?Ze.get(q):null;Gt.dataset.defaulted=String(he===null),Gt.value=(he??Ui(Pa[lt])).slice(0,Gt.maxLength)}),jt("address",!1),ae("copied","")}J(E),ka(()=>rr.forEach((L,q)=>{const lt=en(L);lt.dataset.defaulted==="true"&&(lt.value=Ui(Pa[q]))}));const Z=zu(L=>{n.personalise(L),o()},L=>{n.shine(L),o()},Xt),O=(L,q=-1)=>{d.close(),k(),Et(),L==="receive"?Z.receive():Z.show()};et("broadcastLink").onclick=()=>O("receive"),et("mailAction").onclick=()=>O(b===2?"receive":B==="post0"?"sendNote":"publicTree",n.memorySlot(P));const wt=()=>rr.map((L,q)=>en(L).value.trim()?en(L).value:Ui(Pa[q]));function At(){const[L,q,lt]=wt();qe("miracle",M==="ending"),qe("instant",x||U>=ln.wish+2),M==="ending"&&(ae("poem",`愿你有勇气奔赴远方，
也有一盏灯，值得你归来。`),ae("translation",`May you find the courage to fly,
and a light to guide you home.`)),et("recipient").textContent=L,et("words").textContent=q,et("signed").textContent="— "+lt,ae("wishTitle",M==="ending"?"午夜奇迹　·　THE MIDNIGHT MIRACLE":"玻璃信笺　·　A WINTER WISH");const Gt=M==="ending";jt("replay",Gt),jt("linger",Gt),jt("relay",!Gt&&E),jt("editWish",!Gt&&!E),jt("sendGlass",!Gt&&!E),ae("receipt",""),jt("backupURL",!1),jt("wish",!0),jt("film",!1),qe("silent",!0),Xt()}function Ft(){E&&(E=!1,J()),k(),jt("wish",!1),qe("silent",!1),Nt("compose")}et("relay").onclick=et("letter").onclick=et("editWish").onclick=et("reply").onclick=Ft,ae("reply","写玻璃信笺");for(const L of rr)en(L).oninput=()=>{en(L).dataset.defaulted="false",jt("address",!1),ae("copied","")};et("default").onclick=()=>J(),et("read").onclick=()=>{d.close(),At()},et("sendGlass").onclick=et("copy").onclick=async()=>{const L=!et("wish").hidden,q=en(L?"backupURL":"address"),lt=L?"receipt":"copied";let Gt;try{Gt=Y1(wt())}catch{ae(lt,"请检查字数和表情后再复制。");return}try{await navigator.clipboard.writeText(Gt),ae(lt,(location.origin+"/"===Pc?"已复制":"已复制 · 现有公开站兼容版")+" · 请发完整链接，含 # 后的文字。"),q.hidden=!0}catch{q.value=Gt,q.hidden=!1,q.select(),ae(lt,"长按下方文字，复制整条链接。")}};function Ct(L){qe("clear",L),L&&jt("toast",!1)}function Kt(L){jt("postcards",L),et("spots").setAttribute("aria-expanded",String(L))}et("spots").onclick=()=>{jt("toast",!1),Kt(et("postcards").hidden)};let Qt=0;for(const[L,q,lt]of Q1){const Gt=document.createElement("button");Gt.id="photo"+q,gn(Gt,L),Gt.onclick=()=>{Kt(!1),jt("toast",!1);const he=()=>{c.cancel(),kt.framed(),e.tripod(Sn=>yh(q,lt,Sn)),ft(e.place),qe("gifts",!1),o()};if(x||!et("splice").animate||!et("splice").getAnimations){he();return}const We=et("splice");clearTimeout(Qt),We.getAnimations().forEach(Sn=>Sn.cancel()),We.hidden=!1,We.style.opacity="0";const In=We.animate([{opacity:0},{opacity:1,offset:.42},{opacity:1,offset:.58},{opacity:0}],550);Qt=window.setTimeout(()=>{_&&M==="free"&&he()},270),In.onfinish=()=>{We.hidden=!0}},et("postcards").append(Gt)}function Jt(){clearTimeout(Qt),et("splice").getAnimations?.().forEach(L=>L.cancel()),jt("splice",!1),Kt(!1),e.tripod()}function ce(L){kt.camera(L),Jt(),Et(),e.photograph=_=L,k(),Ct(!1),qe("taking",L),jt("camera",L)}et("photo").onclick=()=>{ce(!0),kt.active||st("按 H 或轻触画面可恢复界面")},et("leave").onclick=()=>ce(!1),et("hide").onclick=()=>Ct(!0),et("still").onclick=()=>{T=!0};function Ae(){T=!1,document.querySelector("canvas").toBlob(L=>{if(!L){st("保存失败，请稍后重试");return}const q=document.createElement("a");q.href=URL.createObjectURL(L),q.download="Christmas-Nocturne-L.png",q.click(),st("已请求下载 "+q.download+"，请查看浏览器下载列表"),setTimeout(()=>URL.revokeObjectURL(q.href),1e4)})}function ve(L){L!=="free"&&Et(),ae("skip",L==="arrival"?"跳过运镜":"跳过"),M=L,jt("title",L==="opening"),qe("opening",L==="opening");const q=!["opening","free"].includes(M);qe("playing",q),jt("film",q),jt("camera",!q&&_),tt(),Xt()}function Ce(){c.cancel(),kt.stop(),d.close(),ce(!1),P=-1,n.sway(-1,0),ve("opening"),e.go(6,0),o()}et("returnTitle").onclick=Ce,l?(ae("enter","聆听微光　→"),ae("openingLine","五份礼物　·　星光汇聚　·　L")):xi&&(ae("enter","有声试听　·　归鸟　→"),ae("openingLine",(as==="home"?"Hiraeth":"There Was A Time")+"　·　Scott Buckley")),et("withSound").onclick=()=>{Wt=!Wt,V("sound",Wt),$(),!Wt&&u.enabled?Ue(!1):Wt&&u.level>0&&u.prepare(It)},et("enter").onclick=()=>be(0),et("byFoot").onclick=()=>be(1),et("byFilm").onclick=()=>be(2);function be(L){if(M==="opening"){if(R=L,l){!u.enabled&&!et("sound").disabled&&Ue(),ve("free"),ne(1,0),e.stand(0,23.7,new j(0,4.97,0)),me(!0),Y.length===5&&!h.ready&&h.invite(0);return}if(xi){!u.enabled&&!et("sound").disabled&&Ue(),ge();return}if(Wt&&!et("sound").disabled&&!u.enabled&&(Ue(!1),u.enter(It)),R===2&&!x){z=E,et("tour").click();return}R===1&&!G("encounter")&&V("encounter",!0),me(R===0),ve("arrival"),ne(0,R===1?0:5.9)}}function Yt(){const L=M;e.skyHold&&(e.skyHold=!1,e.photograph=!1,jt("lingerTools",!1),e.stop(),p.zoom=1,p.updateProjectionMatrix()),qe("miracle",!1),ve("free"),Ct(!1),jt("wish",!1),qe("silent",!1),L==="tour"&&(Jt(),ft(e.place),me(Rt),z&&E&&At(),z=!1),L==="arrival"&&(N(),E&&At()),L==="arrival"&&Z.local&&Z.hasLink()&&queueMicrotask(()=>{M==="free"&&!et("mail").hasAttribute("open")&&Z.show()}),(L==="ending"||L==="return")&&(U=-1,n.wave.value=-10,e.go(0,0),o()),Xt()}et("resume").onclick=et("exit").onclick=()=>{if(M==="arrival"||M==="tour")return e.walk();Yt()};function Ne(L){C+=L;const q=et("splice");if(C<0){q.style.opacity=String(Ra(1+C/.32));return}if(C>=cr[A].seconds&&(C-=cr[A++].seconds,A===cr.length)){Yt(),ne(0,0);return}const lt=cr[A].seconds;q.style.opacity=String(1-Ra(Math.min(C,lt-C)/.44)),e.frame(yh(A,C/lt,p.aspect))}et("tour").onclick=()=>{x||(c.cancel(),kt.stop(),Jt(),e.stop(),Ct(!1),k(),jt("toast",!1),qe("gifts",!1),A=0,C=-.32,ve("tour"),me(Rt),jt("splice",!0),Ne(0))};function ge(){!xi&&!h.ready||M==="return"||M==="ending"&&et("wish").hidden||(c.cancel(),kt.stop(),rt=100,U=-1,d.close(),jt("wish",!1),qe("silent",!1),ce(!1),ve("return"),p.position.distanceTo(e.station(0).p)<.02||x?ne(0,0):ne(0,3.73))}et("linger").onclick=()=>{M!=="ending"||et("wish").hidden||(e.settle(),e.skyHold=e.photograph=!0,jt("wish",!1),jt("lingerTools",!0),Xt())},et("saveSky").onclick=()=>{T=!0},et("veilSky").onclick=()=>Ct(!0),et("backSky").onclick=Yt,et("replay").onclick=()=>{M==="ending"&&!et("wish").hidden&&ge()},et("skip").onclick=()=>{M==="return"||M==="ending"?(e.finish(),U=ln.end):M==="tour"?(Yt(),ne(0,0)):e.finish()},e.onArrive=()=>{ft(e.place),qe("gifts",e.place===7),M==="arrival"?(Yt(),R===1&&e.walk()):M==="return"&&(ve("ending"),U=x?ln.end:0)},e.onControl=()=>{Lt&&Et(),(M==="arrival"||M==="tour")&&Yt(),et("note").hidden||k()},window.addEventListener("keydown",L=>{if(!(et("mail").hasAttribute("open")||d.open||L.ctrlKey||L.metaKey||L.altKey)){if(e.skyHold&&L.key.toLowerCase()==="h"){Ct(!document.body.classList.contains("clear"));return}if(gt.active){(L.key==="Escape"||L.key.toLowerCase()==="e"&&!L.repeat)&&An();return}L.key.toLowerCase()==="e"&&!L.repeat&&M==="free"&&!e.locked&&!_&&(et("interact").hidden?et("next").hidden||et("next").click():et("interact").click()),L.key==="Escape"&&(document.body.classList.contains("clear")?Ct(!1):M!=="opening"&&(M!=="free"||!et("wish").hidden)?et("exit").click():_?ce(!1):kt.active?kt.stop():e.traveling?e.walk():K()),!m.active&&!t.active&&L.key.toLowerCase()==="h"&&M==="free"&&et("wish").hidden&&Ct(!document.body.classList.contains("clear"))}});const on=()=>{const L=innerWidth/2,q=innerHeight/2;if(e.place===15){const lt=I.find(L,q,!0,Gt=>Gt.kind==="ball"&&Gt.i===n.first+3).hit;if(lt)return lt}if((e.place===7||c.id===7)&&Z.local){const lt=I.find(L,q,!0,Gt=>Gt.kind==="gift"&&Gt.i===2).hit;if(lt)return lt}return I.find(L,q,!0).hit},wn=()=>!gt.active&&!_&&M==="free"&&!e.traveling&&!e.locked;let Fe=7,Cn=!1;function ke(){const L=wn()&&et("note").hidden&&xt<=0,q=L?on():void 0;let lt="";const Gt=Ph(e.place),he=at();L&&c.id<0&&h.flying?(Fe=-3,lt="望向树顶"):L&&c.id<0&&(Rt||h.ready)&&!h.flying&&(h.ready?Math.hypot(p.position.x,p.position.z)>5.9?(Fe=8,lt="为我引路 · 树下"):q?.kind!=="star"&&(lt="抬头看星光",Fe=-4):!q&&he>=0?(Fe=Gt>0&&Gt<=5&&e.place<7&&!Y.includes(Gt-1)?8+Gt:!Y.length&&Gt===0&&e.place!==7?7:9+he,lt=Fe===7?"为我引路 · 礼盒":"为我引路 · 线索"):q&&q.kind!=="sock"&&he>=0&&(Fe=9+he,lt="为我引路 · 线索")),gt.active&&(lt="放下望远镜");const We=q?.kind==="ball"&&q.i===n.first+3?"写玻璃信笺":q?.kind==="post"&&Fh?"查看信箱":q?.kind==="gift"&&q.i===2&&Z.local?"打开绿色礼盒":q?.kind==="ball"&&n.memorySlot(q.i)>=0?"读金色回忆":q?.kind==="star"&&h.flying?"":q?.kind==="sock"&&Y.includes(q.i)?"重读留言":q?.label??"",In=I.targets.find(Sn=>Sn.kind==="lens");L&&q?.kind==="sock"&&q.i===2&&I.sight(In)&&!h.flying&&(lt="透过望远镜",Fe=-2),We+lt!==zt&&(zt=We+lt,ae("interact",We),jt("interact",!!We),ae("next",lt),jt("next",!!lt))}et("next").onclick=()=>{if(gt.active)return An();if(wn()){if(Fe===-2){const L=I.targets.find(q=>q.kind==="lens");I.sight(L)&&fn(L);return}if(Fe===-3&&h.flying){rn(),e.walk(),e.stop(),e.look(Math.atan2(p.position.x,p.position.z),Math.atan2(5.6-p.position.y,Math.hypot(p.position.x,p.position.z))),e.zoom(-3);return}if(Fe===-4){e.look(Math.atan2(p.position.x,p.position.z),.74);return}Fe>=0&&qt(Fe)}},et("interact").onclick=()=>{const L=on();L&&wn()&&fn(L)},e.onPick=(L,q)=>{if(document.body.classList.contains("clear")){Ct(!1);return}if(!wn())return;Et();const{hit:lt,far:Gt}=I.find(L,q);lt?fn(lt):(k(),Gt&&st(pt?"用左下摇杆走近，或点「漫游」前往。":"按 W 走近，或点「漫游」前往。"))};function fn(L){k(),Et(),kt.pick();const{kind:q,i:lt}=L;if((q==="gift"&&c.id===7||q==="ball"&&c.id===15||q==="post"&&c.id===14)&&c.cancel(),B=q+lt,F=0,q==="star"&&h.ready){ge();return}if(q==="star"&&h.flying){st("还有几缕微光，在回来的路上。");return}(q==="sock"||q==="gift"||q==="lens")&&(rn(),e.settle());const Gt=q==="sock"&&Y.length===4&&!Y.includes(lt);if(q!=="lens"&&!Gt&&u.chime(lt+2,q==="sock"||q==="gift"),n.sway(-1,0),P=-1,q==="post"){Pt("Letters to the Winter","寄往冬夜","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。");return}else if(q==="lens")e.stop(),gt.begin(p),Cn=!0,nt=St?19:0,St||u.prepareWatch(),qe("telescope",!0),jt("align",!0);else if(q==="sock"){S=lt,m.begin(r.prizes[lt],lt,!1),Xt(),Y.includes(lt)||(Y.push(lt),(c.id===lt+9||Gt)&&c.cancel(),Gt&&(h.invite(lt),V("reunion",!0)),_t(),Vt());const[he,We,In,Sn]=lo[lt];Pt(lt===0?"Hope　·　The Unfading Light":lt===3?"Memory　·　A Heart in Snow":"The Lost Stockings　·　"+We,he+"　"+Sn,In)}else if(q==="gift"){b=lt,m.begin(s.prizes[lt],lt,!0),Xt();const he=lt===2;Pt(["The Guiding Star","Bells of Joy","Letters in the Snow"][lt],["一枚引路星","一只报喜铃","一封冬夜来信"][lt],he&&Z.local?"这封来信，写给每一位走进冬夜的人。":ex[lt],!he||!1),jt("mailAction",he),ae("mailAction","阅读公开信")}else if(P=lt,q==="star")Pt("North Star","树顶的星星","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。",!0);else if(lt>=n.first){if(lt===n.first&&Z.hasLetter(),lt===n.first+3){if(n.memorySlot(lt)>=0){Pt("A Winter Wish","玻璃信笺","写一份可分享的祝福，或读枝头获准公开的回忆。",!0),jt("mailAction",!0),ae("mailAction","读金色回忆");return}Ft();return}if(n.memorySlot(lt)>=0){O("publicTree",n.memorySlot(lt));return}Pt("Treasures of the Fir",["封存星光","初雪","平安铃","金色回忆"][lt-n.first],["有人把一颗星星留在了松枝间。","这一片雪，过了冬天也不会融化。","铃声响起时，愿远行的人平安。","玻璃里有一封很小的信。"][lt-n.first])}else st(["雪松的低音","铃铛的回声","琥珀色和弦","玻璃上的月光"][lt%4]);o()}if(l||xi)Ce();else if(f)ve("free"),e.go(0,0),e.set({tilt:.385},!0);else if(mn.has("review")&&mn.has("exhibit"))ve("free"),e.go(15,0);else if(mn.has("review")&&mn.has("hill"))ve("free"),e.go(11,0);else if(mn.has("square")||mn.has("clean")){const L=mn.has("review")&&document.querySelector('meta[name="winter-demo"]')?mn.get("keepsake"):null;ve("free"),e.go(L==="star"?7:L==="heart"?12:L==="lamp"?9:0,0)}else Ce();return{gathering:h,preview(L){!mn.has("review")||Y.length!==5||(ve("ending"),U=L,jt("wish",!1),e.finish(),o())},get cleanView(){return _||M!=="free"||!et("wish").hidden},get visitor(){return Cn&&gt.viewing?nt:-1},get lit(){return It},get lighting(){return rt},get filming(){return M==="ending"||M==="return"},get reduced(){return x},get snapshot(){return T},save:Ae,say:st,get data(){return{phase:M,destination:c.id,waypoints:c.path.map(L=>[L.x,L.z]),pending:h.pending,skyHold:e.skyHold,take:M==="tour"?A:-1,shotTime:C,lit:It,gather:h.age,crown:h.ready,visitor:Cn?nt:-1,optical:gt.viewing,focus:gt.magnification,audio:u.info,display:t.info,reveal:m.info,cameraZoom:p.zoom,speed:e.pace,quick:e.quick,wide:gt.wide,angles:gt.angles,opening:W,mode:M==="tour"?"Cinema":Rt?"Journey":"Explore",place:e.place,traveling:e.traveling||gt.active&&!gt.viewing,walking:e.walking,found:Y.length,lastHit:B,memories:n.memoryCount,finalTime:U,reduced:x,music:u.state,volume:u.level}},tick(L,q){xt>0&&(xt-=L)<=0&&(xt=0,jt("toast",!1)),Lt>0&&(Lt-=L)<=0&&Et(),M==="tour"?Ne(L):(M!=="ending"||e.skyHold)&&!m.active&&e.update(L,x),!gt.active&&document.body.classList.contains("telescope")&&(qe("telescope",!1),jt("align",!1)),Cn&&gt.viewing&&(x||(nt+=q),nt>=16.5&&(St=!0),gt.wide=nt>=16.5||x,bi());const lt=Cn&&!x&&nt>17.5;et("again").hidden===lt&&jt("again",lt),h.advance(q,x,M==="free"&&!e.locked&&!gt.active&&et("note").hidden)&&(l||V("reunion",!1),u.gather(),x||st("五束微光正飞向树顶。山丘上也看得见。")),I.shining!==h.ready&&(I.shining=h.ready),xe(L),ke(),kt.update(L,e.pace,M==="free"&&!e.traveling&&!e.locked&&!gt.active&&et("note").hidden&&!document.body.classList.contains("clear"),_,u.enabled),mt(L),!kt.active&&c.id<0&&wn()&&!h.flying&&et("note").hidden&&!Lt&&!xt&&!e.stick.lengthSq()?(Qe+=L,Qe>=5.8&&!document.body.classList.contains("atRest")&&qe("atRest",!0)):hn(),document.body.classList.contains("walking")!==(e.walking&&!e.traveling)&&qe("walking",e.walking&&!e.traveling),m.active&&(W!==1&&!m.leaving&&!t.active&&(F+=L,W=x?1:Ra(F/(b>=0?1.54:1.19)),r(S,W,Y),s(b,W)),m.tick(L,x,t.active)&&o(),m.finished&&k());let Gt=0;if(P!==-1){F+=L;const Sn=x?1:Ee(F/1.68);n.sway(P,Sn),Gt=Math.sin(Math.PI*Sn),Sn>=1&&(n.sway(-1,0),P=-1),o()}const he=M==="ending";he&&(U=Math.min(ln.end,U+q),n.wave.value=(U-.35)*1.72,e.skyHold||e.ending(U),!e.skyHold&&U>=ln.wish&&et("wish").hidden&&At());const We=he&&U>=ln.name&&U<ln.wish;et("birdName").hidden===We&&jt("birdName",We),rt+=q;const In=he?"ending":M==="return"?"hush":Cn?"watch":null;return u.tick(In,he?U:Cn?nt:In?0:rt,q,x,It,Math.hypot(p.position.x,p.position.z),(wn()||_||M==="tour")&&!h.flying&&et("note").hidden,Math.hypot(p.position.x-10.8,p.position.z-4.1),e.pace),{pulse:Gt,t:qv(U)}}}}const nn=1185834,ix=2367800,Ia=6496042,fr=11768169,yi=14329184,sx=new si({vertexColors:!0,transparent:!0,depthWrite:!1,side:Oe,forceSinglePass:!0});function ks(i){const t=i.mesh(sx);return t.renderOrder=-2,t}function rx(){const i=new Mn;for(const t of[-.77,.52])i.stroke(nn,[[t,.17],[t+.09,-.07],[t+.26,-.17]],.036,-.06);return i.stroke(nn,[[-1.24,.03],[-.98,-.145],[.92,-.154],[1.4,.06],[1.46,.28],[1.29,.24]],.049,.025),i.stroke(yi,[[-1.21,.005],[-.96,-.181],[.95,-.183],[1.4,.02],[1.49,.25]],.012,.078),i.oval(4793911,-.81,.68,-.18,.409,.574,.24,.2),i.enamel(nn,[[-.89,1.19],[-1.15,1.4],[-.948,1.38],[-.754,1.46],[-.76,1.24]],-.17),i.stroke(yi,[[-1.05,1.2],[-.82,1.18]],.023,.05),i.oval(Ia,-.165,.813,0,.433,.551,.264,-.27),i.oval(3942704,.082,1.39,.046,.246,.238,.19),i.oval(6175538,.322,1.374,.074,.067),i.enamel(Ia,[[-.2,1.48],[-.36,1.737],[-.668,1.567],[-.432,1.913],[-.21,1.983],[.035,1.93],[.29,1.516]],.008),i.oval(fr,-.66,1.56,.028,.114),i.oval(fr,.02,1.526,.106,.324,.088,.135,-.056),i.oval(nn,.218,1.423,.185,.022),i.enamel(fr,[[-.103,1.345],[.136,1.258],[.342,1.32],[.324,1.05],[.18,.884],[.15,.95],[-.082,.877],[-.14,1.182]],.213),i.stroke(Ia,[[-.23,.981],[.093,.773],[.408,.83]],.129,.288),i.oval(fr,.395,.837,.284,.066,.149,.111,.22),i.oval(nn,.522,.88,.248,.116,.101,.114),i.enamel(3611435,[[-1.385,1.003],[-.978,.83],[-.492,.464],[.76,.442],[1.22,.747],[1.009,.187],[.73,.03],[-.962,.04]],.348),i.stroke(yi,[[-1.382,1.027],[-1,.858],[-.51,.507],[.647,.479],[1.24,.75]],.038,.398),i.stroke(yi,[[-.953,.124],[.685,.103],[.99,.236]],.018,.4),i.star(yi,-.145,.289,.388,.144,6),i.stroke(nn,[[.994,.497],[1.072,1.02],[1.252,.964]],.031,.117),i.oval(cn,1.236,.845,.14,.073,.119,.064),ks(i)}function ox(i){const t=new Mn,e=new Ie;t.oval(nn,0,.32,0,.668,.283,.207,.046),t.oval(nn,.491,.517,0,.182,.462,.163,-.47),t.oval(nn,.786,.943,0,.241,.177,.152,-.254),t.oval(nn,.992,.887,.039,.198,.103,.12,-.219),t.oval(i===2?16166242:nn,1.161,.852,.029,.049),t.oval(yi,.866,.99,.147,.023),t.oval(nn,.595,1.051,.03,.145,.056,.068,-.59),t.oval(nn,-.661,.409,0,.164,.068,.068,-.66),t.stroke(13145956,[[-.565,.473],[-.32,.56],[.058,.605],[.346,.587]],.011,.14),t.stroke(14921061,[[.711,1.059],[.872,1.092],[1.017,1.007]],.009,.113),t.oval(fr,-.681,.362,.026,.102,.036,.052,-.64);for(const s of[-1,1]){const r=s>0?.493:.18,o=.075*s;t.stroke(nn,[[.769,1.055],[.665,1.299],[r,1.502],[r-.081,1.75]],.029,o),t.stroke(nn,[[r,1.485],[r-.223,1.551],[r-.33,1.681]],.022,o),t.stroke(11434323,[[.663,1.326],[r-.018,1.512],[r-.094,1.744]],.009,o+.023),t.stroke(nn,[[r+.138,1.408],[r+.112,1.63]],.024,o)}t.stroke(yi,[[.376,.75],[.621,.608],[.727,.593]],.035,.162),t.oval(yi,.718,.494,.165,.064),e.add(ks(t));const n=[];for(const s of[-1,1])for(const r of[-1,1]){const o=r>0?nn:ix,a=new Mn,c=new Mn;a.oval(o,0,-.155,0,.087,.259,.071),a.stroke(o,[[0,-.232],[.036,-.433]],.045,0),c.stroke(o,[[.036,.042],[.025,-.22],[.081,-.39]],.037,0),c.oval(o,.113,-.416,0,.08,.049,.051,.37);const l=ks(a),f=ks(c);l.position.set(s*.413,.325,r*.104),f.position.y=-.434,e.add(l),l.add(f),n.push({front:s,side:r,thigh:l,shin:f})}return{root:e,run(s){const r=s*Me*1.04-i*1.06;e.position.y=.45+i*.155+.128*Math.sin(r*2-.19),e.rotation.z=.056+.073*Math.sin(r*2+.61);for(const{front:o,side:a,thigh:c,shin:l}of n){const f=r+(a<0?Math.PI:0)+o*1.12;c.rotation.z=o*.48+.766*Math.sin(f),l.rotation.z=-o*(.22+.71*Math.max(0,Math.cos(f)))}}}}function ax(i){const t=new Ie,e=new Ie;t.rotation.set(qs.pitch,qs.yaw,0,"YXZ"),t.scale.setScalar(64),i.add(t),t.add(e),t.visible=!1;const n=rx(),s=new Mn,r=[0,1,2].map(ox);n.scale.set(.94,.87,.94),n.position.x=-3.12,e.add(n),r.forEach(({root:h},u)=>{h.position.x=-.68+1.94*u,e.add(h)});for(const h of[.011,.083])s.stroke(nn,[[-2.604,.913+h],[-1.68,.677+h],[-.17,.986+h],[.784,.882+h],[1.78,1.136+h],[2.724,1.04+h],[3.744,1.31+h]],.013,-.25);e.add(ks(s));const o=Be(831),a=new Mn;for(let h=0;h<39;h++){const u=o();a.oval(h%3?yi:cn,-4.21-2.96*u,-.02-.54*u+(o()-.5)*(.3+.58*u),-.05,.009+o()*.031*(1-u))}const c=ks(a);e.add(c);const l=[0,1].map(()=>{const h=new Je(.063,61e-5,24,1),u=[];for(let p=0;p<h.attributes.uv.count;p++){const v=h.attributes.uv.getX(p)**3;u.push(v,.86*v,.64*v)}h.setAttribute("color",new se(u,3));const d=new ie(h,new si({vertexColors:!0,transparent:!0,blending:jn,depthWrite:!1}));return d.renderOrder=-2,d.rotation.z=-.47,t.add(d),d});function f(h,u){if(t.visible=h>=0,!t.visible)return;const d=u?.5:Ee((h-5.95)/10.55),p=d*.598-.299;e.visible=u||d>0&&d<1,e.scale.setScalar(.0079+.00265*Math.sin(Math.PI*d)),e.position.set(p,-.036+.048*d+.019*Math.sin(d*5.65),-1-.65*p*p),e.rotation.y=-.28*p,e.rotation.z=.064+.146*Math.cos(d*5.65),n.rotation.z=.048*Math.sin(h*2.76),c.position.y=.052*Math.sin(h*3.11),r.forEach(v=>v.run(h)),l.forEach((v,g)=>{const m=(h+19-(g?16.21:1.14))%19/1.48;v.visible=!u&&m<1,v.visible&&(v.position.copy(new j(-.152+g*.054+.296*m,.113-.153*m,-1.05)),v.material.opacity=.83*Math.sin(m*Math.PI))})}return f}const an=11848682,Uh=1656135,Nn=6830642,Rn=2104625,Wn=14261065,ho=12594483,cx=new Si,lx=new qn(1,1),hx=new qn(1,0),ux=new On(1,1,1,9),fx=new On(.07,1,1,8),dx=new j(0,1,0);class Fc{pos=[];tints=[];norm=[];indices=[];glow=[];origin=new j;add(t,e,n,s,r=new vn,o=0){const a=this.pos.length/3,c=new j,l=new j,f=new fe(e),{position:h,normal:u}=t.attributes;for(let p=0;p<h.count;p++)c.fromBufferAttribute(h,p).multiply(s).applyQuaternion(r).add(n).add(this.origin),l.fromBufferAttribute(u,p).divide(s).applyQuaternion(r).normalize(),this.pos.push(c.x,c.y,c.z),this.norm.push(l.x,l.y,l.z),this.tints.push(f.r,f.g,f.b),this.glow.push(o);const d=t.index;for(let p=0;p<(d?.count??h.count);p++)this.indices.push(a+(d?d.getX(p):p))}block(t,e,n,s,r,o,a,c=0,l=0,f=0){this.add(cx,t,new j(e,n,s),new j(r,o,a),new vn().setFromEuler(new Tn(0,f,c,"YXZ")),l)}oval(t,e,n,s,r,o=r,a=r,c=0,l=0){this.add(r<.066?hx:lx,t,new j(e,n,s),new j(r,o,a),new vn().setFromAxisAngle(new j(0,0,1),c),l)}line(t,e,n,s,r=!1,o=0){const a=n.clone().sub(e);this.add(r?fx:ux,t,e.clone().lerp(n,.5),new j(s,a.length(),s),new vn().setFromUnitVectors(dx,a.normalize()),o)}geometry(){const t=new De;for(const[e,n]of Object.entries({position:this.pos,color:this.tints,normal:this.norm,ember:this.glow}))t.setAttribute(e,new se(n,e==="ember"?1:3));return t.setIndex(this.indices),t}}function px(i){const t=new Eo({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`attribute float ember;varying float flame;varying vec3 local;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
local=position;flame=ember;`),e.fragmentShader=`varying vec3 local;varying float flame;uniform float paint,aurora;uniform vec3 hue;
`+Hn+e.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 u=local.xy+local.z*vec2(.57,.24);
   u.y+=.023*sin(7.*u.x+u.y);
   float wash=filbert(u*vec2(5.7,34.))+.54*filbert(u*vec2(16.,72.));
   outgoingLight*=vec3(.85,.86,.94)+.67*wash*paint+aurora*hue*.21;
   outgoingLight+=diffuseColor.rgb*flame;
   #include <opaque_fragment>`)},t}function mx(i,t){const e=Be(104),n=px(t),s=new Xn;let r=new Fc;function o(){i.add(new ie(r.geometry(),n)),r=new Fc}function a(h,u,d,p=1){r.block(Rn,h,u-.22*p,d,.38*p,.064*p,.38*p),r.block(16033603,h,u,d,.259*p,.395*p,.259*p,0,1.42),r.block(Wn,h,u-.17*p,d,.329*p,.026*p,.329*p);for(const v of[-1,1])r.block(Wn,h+v*.066*p,u,d+.134*p,.012*p,.285*p,.012*p,v*.48,.39);for(const v of[-1,1])for(const g of[-1,1])r.block(Wn,h+.14*v*p,u,d+.14*g*p,.032*p,.42*p,.032*p);r.line(Rn,new j(h,u+.185*p,d),new j(h,u+.4*p,d),.33*p,!0),r.oval(an,h,u+.315*p,d,.2*p,.069*p,.2*p),r.oval(Wn,h,u+.4*p,d,.054*p),s.put(new j(h,u,d).add(r.origin),new j(1.85*p,1.85*p,1),new fe)}function c(h,u,d,p){for(let v=0;v<34;v++){const g=v*Me/34,m=u+Math.cos(g)*p,y=h+Math.sin(g)*p;r.oval(v%2?Uh:2253139,y,m,d,p*.234,p*.38,p*.21,g+.54),v%3===0&&r.oval(v%2?ho:Wn,y,m,d+p*.18,p*.105)}for(const v of[-1,1])r.oval(ho,h+v*p*.24,u-p,d+p*.28,p*.32,p*.174,p*.1,v*.4),r.block(ho,h+v*p*.21,u-p*1.33,d+p*.26,p*.16,p*.68,p*.037,v*.31)}r.origin.set(10.8,.38,4.1);for(let h=0;h<23;h++){const u=.098+h*.188,d=4.22-Math.max(0,u-2.47)*2.18;if(r.block([7223088,7618616,8208688,6172202][h%4],0,u,0,d,.179,3.65),h<13)for(const p of[-1,1])r.line(Nn,new j(p*2,u,-1.96),new j(p*2,u,1.97),.117),r.oval(10971202,p*2,u,1.967,.095,.095,.021)}r.block(Rn,0,-.035,0,4.42,.41,3.92),r.block(Nn,0,.09,2.034,1.59,.185,.66),r.block(Rn,0,1.09,1.844,1.076,2,.112);for(let h=-3;h<4;h++)r.block(h%2?1130564:1855569,h*.128,1.09,1.91,.122,1.826,.066);r.oval(Wn,.311,.99,1.997,.074),c(0,1.453,1.99,.226);for(const h of[-1,1]){const u=-h*.738;r.block(Rn,1.213*h,3.235,0,3.43,.235,4.658,u),r.block(an,1.314*h,3.381,0,3.55,.21,4.77,u),r.block(Nn,1.22*h,3.231,2.356,3.45,.175,.125,u);for(let d=0;d<=23;d++){const p=d*.111,v=4.592-.906*p;r.oval(d%4?an:10665952,h*p,v,2.338,.128+e()*.091,.084+e()*.108,.172,u),d%3===0&&r.line(10077919,new j(p*h,v-.042,2.444),new j(p*h,v-.19-e()*.274,2.444),.035,!0),r.oval(16758840,h*p,v-.31,2.436,.029,.036,.029,0,1.74)}for(let d=0;d<32;d++)r.oval(an,h*2.53,2.288,-2.27+d*.145,.161,.126+e()*.085,.217)}r.block(6763054,1.44,3.975,-.92,.52,1.798,.61),r.block(Rn,1.44,4.84,-.92,.682,.16,.728),r.oval(an,1.4,4.951,-.969,.436,.127,.43);function l(h,u,d){r.block(Rn,h,u,1.866,1.06*d,1.255*d,.142),r.block(16756290,h,u,1.94,.934*d,1.096*d,.053,0,1.09);for(const p of[-1,0,1])r.block(Nn,h+p*.452*d,u,1.987,.054*d,1.155*d,.062),r.block(Nn,h,u+p*.54*d,1.988,.956*d,.066*d,.064);r.block(Nn,h,u-.61*d,1.988,1.244*d,.112,.292);for(let p=-4;p<=4;p++)r.oval(an,h+p*.124*d,u-.553*d,2.063,.151*d,.068+e()*.045,.108);s.put(new j(h,u,2.17).add(r.origin),new j(2.49*d,2.49*d,1),new fe)}l(1.26,1.255,1),l(-1.26,1.255,1),l(0,3.138,.63),a(.682,1.84,2.05,.79);for(let h=0;h<27;h++){const u=-2.13+h*.162;Math.abs(u)>.87&&r.oval(an,u,.084,1.915,.286,.11+e()*.168,.238)}o();for(const[h,[u,d]]of Bo.entries()){const p=Xe(u,d),v=h===1?1.93:1.13+.28*e();r.origin.set(u,p,d),r.block(Rn,0,v*.5-.24,0,.133,v+.41,.133);for(const g of[.21,v-.36])r.block(Wn,0,g,0,.175,.062,.174);h===1&&(r.block(Nn,-.169,1.5,.114,.733,.105,.11),r.oval(an,-.22,1.563,.114,.362,.053,.085),c(.015,1.292,.12,.146)),a(0,v,0),r.oval(an,0,.022,0,.38,.161,.39)}r.origin.set(12.13,.38,6.71),r.block(Nn,0,.48,0,.116,1.13,.142),r.block(9314870,0,1.189,0,.531,.498,.301,0,.235),r.block(Rn,0,1.271,.157,.366,.048,.021),r.block(Wn,0,1.325,.158,.396,.022,.047),r.block(16768147,0,1.103,.16,.179,.108,.019);for(const h of[-1,1])r.line(Nn,new j(h*.091,1.157,.173),new j(0,1.087,.173),.008),r.block(5580856,h*.16,1.487,0,.358,.06,.443,-h*.327),r.oval(an,h*.141,1.532,0,.217,.063,.239,-h*.273);r.oval(an,0,.055,0,.266,.139,.24);for(let h=0;h<29;h++){const u=-1.4-h*.196,d=20.38+.39*Math.sin(u*1.9)+.08*(h%2);r.origin.set(u,Xe(u,d),d),r.oval(4610178,0,.01,0,.085,.044,.05)}o();for(const[h,u,d]of rl){r.origin.set(h,Xe(h,u),u);let p=new j(0,-.21,0);for(let v=1;v<=12;v++){const g=new j(p.x+(e()-.52)*.191,d*v/12,p.z+(e()-.52)*.137),m=.135-.0077*v;r.line(9939910,p,g,m);for(let y=0;y<4;y++){const x=p.clone().lerp(g,e());r.oval(3027534,x.x+(e()-.5)*m,x.y,x.z+m*.91,m*.72,.012+e()*.015,m*.22)}if(v>=4){const y=v%2?1:-1,x=g.clone().add(new j(y*(.58+e()*.84),.51+e()*.44,e()-.53));r.line(6186881,g,x,.051,!0);for(let _=0;_<6;_++){const T=g.clone().lerp(x,_/6);r.line(6518939,T,T.clone().add(new j(y*e()*.51,e()*.51,.16)),.021,!0),r.oval(an,T.x,T.y+.038,T.z,.196,.046,.087,y*.494)}}p=g}}o(),r.origin.set(-9.95,Xe(-9.95,6),6),r.block(Nn,0,.773,0,.131,1.96,.136),r.block(Nn,0,1.467,0,1.83,.138,.58),r.block(9515826,0,1.806,0,.78,.68,.55),r.oval(Rn,0,1.87,.285,.131,.131,.034);for(const h of[-1,1])r.block(Rn,h*.26,2.157,0,.68,.092,.75,-h*.49),r.block(an,h*.289,2.233,0,.68,.089,.78,-h*.49);r.oval(ho,-.397,1.664,.278,.207,.145,.111,0,.43),r.oval(13578292,-.277,1.793,.297,.101,.101,.101,0,.42),r.oval(Rn,-.253,1.814,.392,.023),r.oval(16774082,-.247,1.822,.41,.008,.008,.008,0,.87);for(let h=0;h<5;h++)r.oval(h%2?9251124:12599859,-.44+h*.021,1.604+h*.018,.374,.113,.026,.021,.24,.23);r.line(Wn,new j(-.206,1.783,.335),new j(-.099,1.784,.335),.045,!0),r.oval(Rn,-.582,1.655,.32,.184,.065,.052,.352),a(-.684,1.766,.03,.628),r.oval(an,0,0,0,.524,.181,.42),o(),r.origin.set(8,Xe(8,17.65),17.65);for(const h of[-1,0,1])r.line(Nn,new j(h*.67,-.45,h?.36:-.7),new j(0,1.49,0),.068);r.line(Wn,new j(-.761,1.376,.116),new j(.264,1.376,.116),.043);for(const h of[-1,1])r.line(Wn,new j(.1*h,1.51,0),new j(.139*h,1.754,-.171*h),.041);r.oval(Wn,0,1.53,0,.167),a(.68,.526,.45,.91),o(),r.origin.set(-8,.38,17.6);for(let h=0;h<50;h++){const u=(h/49-.5)*4.64,d=1.149*Math.sin(u),p=.775+1.149*Math.cos(u);r.oval(h%3?Uh:2716779,d,p,0,.186,.28,.161,-u+.94),h%2===0&&r.oval(16759646,d,p,.175,.041,.041,.04,0,1.46),h%3===0&&r.oval(an,d,p+.11,.07,.244,.083,.144)}r.line(Nn,new j(.703,1.654,0),new j(.703,1.35,.386),.041),r.oval(11322588,-.271,.31,.291,.347,.404,.381),r.oval(14804205,-.242,.724,.4,.296,.28,.248);for(const h of[-1,1])r.oval(an,-.24+h*.147,1.106,.387,.087,.312,.089,-h*.291),r.oval(15638186,-.24+h*.147,1.118,.433,.05,.266,.045,-h*.291),r.oval(Rn,-.24+h*.111,.764,.626,.035),r.oval(16773580,-.248+h*.111,.778,.654,.011,.011,.011,0,1.3),r.oval(11962264,-.24+h*.152,.699,.621,.043,.02,.013),r.oval(an,-.24+h*.189,.117,.552,.139,.127,.177);r.oval(11150648,-.24,.536,.347,.361,.09,.317,0,.361),r.block(11150648,-.026,.415,.572,.106,.343,.048,.264,.22);for(let h=0;h<4;h++)r.block(15846279,.004+h*.005,.273+h*.019,.602,.108,.008,.015,.264);r.oval(15306872,-.24,.694,.65,.035),a(-.926,.384,.495,.746),o();const f=new Te({transparent:!0,depthWrite:!1,blending:jn,vertexShader:`varying vec2 v;void main(){
   v=position.xy;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   p.xy+=position.xy*instanceMatrix[0][0];p.z+=.21;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(1.,.514,.106,.56*pow(max(0.,1.-2.*length(v)),3.));}"});return i.add(s.mesh(new Je,f)),n}const gx=[[12786984,16115400,13013829],[1142880,15189633,13580077],[5457316,13165307,14460485],[9249852,15970137,16177593],[16764007,12070207,2125920]];function vx(i,t){const[e,n,s]=gx[i],r=new Fc,o=i%2?-1:1,a=[1.14,1,.98,1.13,.92][i],c=new oi([[0,-.125],[.014,-.306],[.003,-.446],[.046,-.545],[.17,-.563],[.262,-.536]].map(([u,d])=>new j(o*u,d*a,0)));r.add(new hs(c,24,.125+i%3*.008,18,!1),e,new j,new j(1,1,.77),void 0,.39);const l=c.getPoint(1);r.oval(s,l.x,l.y,0,.144,.13,.109,o*.27,.24),r.oval(s,-.036*o,-.502*a,0,.136,.139,.103,0,.32),r.line(n,new j(0,-.166,0),new j(0,-.03,0),.181,!1,.27);for(let u=0;u<19;u++){const d=u/19*Me;r.oval(n,.152*Math.sin(d),-.105+.012*Math.sin(d*3),.152*Math.cos(d),.047,.083,.042,d*.04,.33)}for(let u=-2;u<=2;u++){const d=Math.sqrt(.019600000000000003-(u*.048)**2)*.8;r.block(n,u*.048,-.283+Math.abs(u)*.016,d,.031,.031,.016,.785,.67)}r.line(n,new j(-.092,-.119,.124),new j(-.162,-.263,.125),.01),r.oval(n,-.162,-.263,.125,.048),r.add(new zn(.083,.012,6,18),s,new j(0,-.015,0),new j(.66,1,1));const f=t.clone();f.customProgramCacheKey=()=>"knit"+i,f.onBeforeCompile=u=>{u.vertexShader=`varying vec3 weave;attribute float ember;varying float warm;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
weave=position;warm=ember;`),u.fragmentShader=`varying vec3 weave;varying float warm;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
    float v=weave.y+.008*sin(weave.x*167.);
    float ribs=cos(weave.x*273.)*cos(v*302.)*(1.-smoothstep(.002,.01,fwidth(v)));
    float stripe=1.-smoothstep(.011,.02,abs(weave.y+.368+.014*sin(weave.x*${(26+i*19).toFixed(1)})));
    outgoingLight=(outgoingLight+warm*diffuseColor.rgb)*(1.+.169*ribs)+vec3(.66,.49,.27)*stripe;
    #include <opaque_fragment>`)};const h=new ie(r.geometry(),f);return h.position.copy(fs[i]),h}function xx(i,t){const e=fs.map((s,r)=>{const o=vx(r,t),a=r===0?gv():r===3?mv():Co(r);return i.add(o,a),{sock:o,gift:a,p:s}});function n(s,r,o){e.forEach(({sock:a,gift:c,p:l},f)=>{const h=f===s?r:0;a.rotation.z=(f%2?1:-1)*(.121+.24*Math.sin(h*Me)),a.scale.set(1+.165*h,1-.106*h,1+.1*h),a.position.z=l.z+.065*h,c.visible=f!==s&&o.includes(f),c.position.copy(l).add(new j(.045-(f===2?.144*h:0),.06+.365*h,.192+.626*h)),c.scale.setScalar(.34+.92*h),c.rotation.y=h*Me+.18*Math.sin(h*Math.PI)})}return Object.assign(n,{prizes:e.map(s=>s.gift)})}const _r=(i,t)=>new j(Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)),_x=`varying vec3 direction;void main(){
 direction=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,yx=`varying vec3 direction;
 uniform float time,drift;
 varying vec2 current;
 void main(){
 direction=position;
 vec3 n=normalize(position);
 float a=dot(n,vec3(6.1,8.4,-3.7));
 float b=dot(n,vec3(-4.3,5.2,7.6));
 float u=.041*time;
 vec2 w=vec2(sin(a+u)-sin(a),cos(b-.73*u)-cos(b));
 current=drift*(w+ .37*vec2(sin(b+1.21*u)-sin(b),sin(a-.54*u)-sin(a)));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Mx=`
varying vec3 direction;
uniform float time;
uniform float strength;
varying vec2 current;
${Hn}
vec2 turn(vec2 p,vec2 center,float scale,float k){
 vec2 q=(p-center)*vec2(1.,1.14);
 // Use the same signed spiral and support as the underlying painting.
 // Only the interior opens and closes. Neither the horizon nor stars drift.
 float r2=dot(q,q)/(scale*scale);
 float angle=center.x*6.1+center.y*3.4;
 float twist=.39*sin(time*(.054+.024*scale)+angle)+.12*sin(time*.093+angle*2.);
 float f=(k+sign(k)*twist)*exp(-r2);
 return center+mat2(cos(f),-sin(f),sin(f),cos(f))*q*vec2(1.,.87719);
}
void main(){
 vec3 n=normalize(direction);
 vec2 uv=vec2(atan(n.x,-n.z),asin(n.y));
 float h=uv.y,t=time*.057;
 vec2 p=uv;
 p.y+=.005*sin(9.*uv.x+t+uv.y*5.);
 p=turn(p,vec2(-.331,.258),.177,4.75);
 p=turn(p,vec2(.237,.193),.127,-3.84);
 p=turn(p,vec2(.056,.793),.292,-5.);
 p=turn(p,vec2(-.994,.402),.226,-3.91);
 p=turn(p,vec2(.968,.328),.251,4.28);
 p.y+=.043*sin(p.x*7.+p.y*4.)+.019*cos(17.*p.x-p.y*4.)+.011*sin(p.x*21.+9.*p.y);
 // Slide pigment mostly along each ribbon, leaving the broad masses intact.
 p+=current*vec2(.009,.00088);
 vec2 q=p+vec2(.017*sin(p.y*32.),.0016*sin(p.x*61.+p.y*32.));
 float lane=.5+.5*cos(59.*q.y+1.2*sin(9.*q.x+7.*q.y));
 float bank=pow(lane,4.)*(.42+.58*pow(abs(cos(q.x*5.-q.y*4.)),2.));
 vec3 c=mix(vec3(.046,.094,.219),vec3(.097,.183,.365),.52+.39*cos(q.y*23.-q.x*2.));
 c+=vec3(.045,.105,.157)*lane*.67+vec3(.105,.153,.212)*bank;
 #ifndef BARE
 // The filberts travel along the unrolled stream, not screen X.
 // Keep dry bristle ridges behind the moving pigment for a sense of depth.
 float dry=pigmentRow(q*vec2(39.,170.),time*.125)+.68*pigmentRow(q*vec2(82.,375.)+5.25,time*.168);
 c+=vec3(.012,.022,.03)*sin(16.*q.x+q.y*7.-.185*time)*(bank+.47*lane);
 c+=strength*dry*vec3(.164,.198,.284)*(.63+lane*.47);
 float gaps=pigmentRow(q*vec2(11.,79.)+.73,time*.026);
 c+=strength*(.104+.09*lane)*gaps*vec3(.74,.87,1.);
 c+=.023*sin(1082.*p.y+2.*sin(75.*p.x))*(1.-smoothstep(.001,.004,fwidth(p.y)));
 #endif
 c=mix(c,vec3(.018,.032,.097),.43*smoothstep(.45,1.33,h));
 c=mix(vec3(.40,.482,.672),c,smoothstep(-.021,.24,h));
 // A second chart overlaps both flanks. The meridian cut is outside its support.
 float rear=smoothstep(1.24,1.92,abs(uv.x));
 if(rear>0.){
  vec2 z=vec2(atan(-n.x,n.z),h);
  z=turn(z,vec2(-.341,.397),.27,-4.51);
  z=turn(z,vec2(.56,.658),.312,3.74);
  z=turn(z,vec2(1.13,.254),.178,-4.11);
  z.y+=.09*sin(5.2*z.x+2.6*z.y)+.028*cos(11.*z.x-5.*z.y)+.006*sin(23.*z.x+t);
  z+=current*vec2(.007,.001);
  float eddy=.5+.5*cos(39.*z.y+.97*cos(z.x*7.7));
  float dry2=pigmentRow(z*vec2(24.,126.),time*.071)+.69*pigmentRow(z*vec2(59.,226.)+.67,time*.117);
  vec3 blue=mix(vec3(.059,.112,.237),vec3(.174,.315,.52),eddy*(.57+.38*sin(z.y*11.-z.x*2.)));
  blue+=vec3(.165,.214,.273)*dry2*strength;
  blue+=vec3(.03,.068,.095)*cos(19.*z.y-3.*z.x);
  c=mix(c,mix(vec3(.389,.471,.65),blue,smoothstep(-.02,.19,h)),rear);
 }
 vec2 pole=turn(n.xz,vec2(.063,.043),.29,-4.23);
 pole+=current*vec2(.004,.0008);
 float cap=.5+.5*cos(45.*pole.y+sin(15.*pole.x));
 vec3 zenith=vec3(.048,.082,.187)+vec3(.083,.108,.15)*(cap+1.4*pigmentRow(pole*vec2(37.,184.),time*.107));
 gl_FragColor=vec4(mix(c,zenith,smoothstep(1.16,1.49,h)),1.);
}`,wx=`
varying vec3 direction;
uniform float time;
uniform float glow;uniform vec3 hue;
void main(){
 vec3 p=normalize(direction);
 float h=asin(p.y),a=atan(p.x,-p.z),t=time*.095;
 float crest=.29+.078*sin(a*7.+t)+.031*sin(a*14.-t*1.4)+.021*cos(27.*a+.87*t);
 float d=h-crest;
 float fiber=a+.24*d+.02*sin(a*14.+t)+.01*sin(a*35.-t);
 float silk=.75+.17*cos(fiber*120.+t)+.085*cos(fiber*398.-t*.79);
 float fringe=exp(-abs(d)*(d<0.?54.:12.));
 float farBand=exp(-abs(h-.58-.09*sin(a*6.-t)) * 16.);
 vec3 col=mix(hue,hue.zyx,.09+.085*sin(a*7.+t+4.*d));
 float fade=glow*(.614+.21*sin(a*9.+t))*(fringe*silk+.4*farBand);
 gl_FragColor=vec4(col,fade*.85);
}`;function Sx(i,t,e){const n=Be(714);function s(r,o,a,c,l,f,h){const u=[];for(let M=0;M<=96;M++){const A=M/96,C=c*(Math.PI*.5+(1-A)*Me*1.21);u.push(new j(r+a*A*Math.cos(C),o+a*.83*A*Math.sin(C),0))}for(const[M,A]of l)u.push(new j(M,A,0));const d=new oi(u);d.arcLengthDivisions=600;const p=d.getLength(),v=768,g=new Float32Array(8*v),m=d.getSpacedPoints(v-1).map(M=>_r(M.x,M.y)),y=new j;for(let M=0;M<v;M++)m[M].toArray(g,M*4),y.subVectors(m[Math.min(v-1,M+1)],m[Math.max(0,M-1)]).normalize().toArray(g,(M+v)*4);const x=new cu(g,v,2,Yn,ii);x.needsUpdate=!0;const _={channel:x,span:p,pace:.035+.009*Math.cos(r*4.1+o*9)},T=new Vi(982);for(let M=0;M<f;M++){const A=(M+.5)/f-.5,C=A*2;let S=n()*.022;const b=.52+.47*n(),P=Math.exp(-C*C*10);for(;S<p;){const F=S/p,W=d.getPointAt(F),B=d.getTangentAt(F),U=Ee(S/.16)*Ee((p-S)/.36),G=(.28+.72*U)*(.035+.021*Math.sin(6*S+1)+.012*Math.sin(15*S))*(C+.064*Math.sin(M*3.3+S*29)+(n()-.5)*.155)+.006*Math.sin(16*S+C*4),V=W.x-B.y*G,nt=W.y+B.x*G,rt=_r(V,nt),St=109+1.8*Math.sin(5*S+C),It=_r(V+B.x*.001,nt+B.y*.001).sub(rt),Zt=.007+n()**1.5*.022,Wt=.63+.26*Math.cos(S*29+C*3.2)+.19*Math.cos(S*11.4+C*4.7),oe=.5+.5*Math.cos(S*12+C*5),$=Ee((.24+.62*P+.23*oe)*b*(.68+.66*n())*h),tt=new fe(2248848).lerp(new fe(7780822),Math.min(1,$*1.24));tt.lerp(new fe(16775379),Ee(($-.61)*2.25)),T.stroke(rt.clone().multiplyScalar(St),It,rt.clone().negate(),Zt*St,(.0016+n()*.0044)*St,tt,{course:[S,G,C,U],bend:(n()-.5)*.87,alpha:(.36+.59*n())*(1-C*C*.9)*U*Ee(Wt+.27)}),S+=Zt*(.59+n()**1.74*1.38)+(Wt<.27?.019*n():0)}}e.add(T.tiles(65,{segments:2,time:i,flow:_,amount:t,depth:!1},-6))}s(-.331,.258,.121,1,[[-.245,.348],[-.113,.31],[.06,.201],[.164,.176],[.323,.23],[.584,.195],[.882,.42]],28,1),s(.237,.193,.077,-1,[[.33,.135],[.49,.248],[.65,.281],[.78,.367]],16,.74),s(-.994,.402,.215,-1,[[-.82,.25],[-.68,.239],[-.51,.33],[-.36,.49],[.11,.55]],26,.85),s(.968,.328,.188,1,[[1.16,.526],[1.53,.34],[1.65,.25],[1.98,.38]],28,.96),s(.056,.793,.244,-1,[[.24,.635],[.51,.831],[.8,.765],[1.37,.88]],27,1.04),s(-1.63,.665,.185,1,[[-1.37,.829],[-.97,.7],[-.61,.868],[-.31,.72],[.03,.67]],27,.93),s(.68,1.06,.208,1,[[.95,1.26],[1.23,1.16],[1.72,.87]],22,.94),s(2.801,.397,.194,-1,[[3.014,.261],[3.26,.307],[3.45,.424],[3.68,.366],[4.24,.264]],23,1.04),s(-2.582,.658,.211,1,[[-2.33,.744],[-2.03,.501],[-1.76,.447],[-1.46,.288]],22,.91),s(-2.015,.254,.129,-1,[[-1.88,.171],[-1.72,.206],[-1.42,.34]],16,.8),s(1.764,.643,.185,1,[[1.94,.694],[2.26,.48],[2.58,.511],[2.86,.687]],21,.95),s(3.19,1.006,.218,-1,[[3.44,.92],[3.81,1.071],[4.14,1.173]],21,.77)}function bx(i,t,e){const n=Be(560),s=[[-.499,.245,.0075],[-.261,.157,.006],[-.151,.376,.011],[-.114,.206,.005],[.105,.315,.009],[.352,.335,.0225],[.51,.16,.006],[.58,.255,.006],[-.63,.159,.008],[-.78,.352,.009],[-1.128,.222,.02],[-1.46,.29,.01],[.816,.246,.013],[1.117,.332,.009],[1.47,.29,.018],[.269,.603,.017],[-.289,.626,.008],[-.51,.881,.02],[.584,.942,.011],[.1,1.11,.012],[-.163,.964,.006],[-.741,.65,.007],[.926,.613,.008]];for(let u=0;u<100;u++)s.push([(n()-.5)*5.6,.13+n()*1.29,.0016+n()**3*.006]);s.push([1.626,.452,.017],[1.95,.252,.009],[2.23,.71,.014],[2.38,.327,.021],[2.936,.589,.01],[3.066,.197,.015],[-3.03,.46,.022],[-2.74,.312,.009],[-2.286,.518,.018],[-1.86,.38,.011],[-1.62,.859,.015],[-2.954,.94,.011],[2.523,1.22,.017],[-.865,1.279,.011],[1.06,1.394,.011],[-2.4,1.475,.008],[2.47,.913,.007]);const r=new No(new Je(2,2),new Te({depthWrite:!1,depthTest:!1,transparent:!0,defines:{BRUSH:i!=="geometry"},uniforms:{time:e},vertexShader:`uniform float time;varying vec2 beat;varying vec2 st;
  void main(){float key=float(gl_InstanceID)*1.618;
   beat=vec2(.5+.5*sin(key*13.),.919+.081*sin(time*(.23+.14*sin(key))+key*5.));
   st=position.xy*(3.6+.147*sin(.215*time+key*7.)); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`uniform float time;varying vec2 beat;varying vec2 st;
  ${Hn}
  void main(){
   float a=atan(st.y,st.x);
   float d=length(st)+.025*cos(a*11.)+.019*sin(a*7.);
   float k=smoothstep(.64,2.55,d);
   vec3 c=mix(vec3(1.,.899,.529),vec3(.434,.676,.792),k);
   float alpha=1.-smoothstep(.64,3.28,d);
   #ifdef BRUSH
    float mark=pigmentRow(vec2(a*4.7,d*8.3+.23*sin(a*5.)),time*(.19+.048*beat.x));
    c+=.18*mark;
    alpha+=.55*mark*smoothstep(.66,1.24,d)*(1.-smoothstep(2.,3.3,d));
   #endif
   c=mix(c,c*vec3(.78,1.,1.64),beat.x*beat.x*.67);gl_FragColor=vec4(c*beat.y,clamp(alpha*beat.y,0.,1.));
  }`}),s.length),o=new Vi,a=new je;s.forEach(([u,d,p],v)=>{const g=_r(u,d),m=new j(Math.cos(u),0,Math.sin(u)),y=new j().crossVectors(m,g);if(a.position.copy(g).multiplyScalar(154),a.lookAt(0,0,0),a.scale.setScalar(p*154*3.6),a.updateMatrix(),r.setMatrixAt(v,a.matrix),i==="shader")return;const x=p>.015?720:p>.005?210:25;for(let _=0;_<x;_++){const T=n()*Me,M=n()*2.73,A=p*153,C=Math.cos(T),S=Math.sin(T),b=g.clone().multiplyScalar(153).addScaledVector(m,A*M*C).addScaledVector(y,A*M*S),P=M<.88?n()<.5?16776145:16766567:M<1.36?n()<.6?16772506:16101192:n()<.6?13821901:7913169,F=m.clone().multiplyScalar(-S).addScaledVector(y,C);o.stroke(b,F,g.clone().negate(),(.2+n()*.61)*A,(.058+n()*.127)*A,new fe(P),{bend:.26+n()*.48,alpha:(.55+n()*.42)*(1-Math.pow(M/2.73,1.3))})}}),r.renderOrder=-9,t.add(r),o.count&&t.add(o.tiles(91,{segments:2,time:e,halo:!0,depth:!1},-8));const c=[],l=Be(874);for(let u=0;u<2700;u++)c.push(..._r((l()-.5)*Me,l()*1.38).multiplyScalar(159).toArray());const f=new De;f.setAttribute("position",new se(c,3));const h=new Tr(f,new lu({size:.19,transparent:!0,opacity:.65,color:16772538,depthWrite:!1}));h.renderOrder=-10,t.add(h)}function Ex(i="hybrid"){const t={value:0},e={value:0},n={value:1},s={value:1},r={value:new j},o={value:0},a={value:0},c=new Ie,l=new Ie,f=new Ie,h=new Ie,u=new ie(new wi(182,96,42),new Te({uniforms:{time:o,strength:s,drift:a},side:xn,depthWrite:!1,defines:{BARE:i==="geometry"},vertexShader:yx,fragmentShader:Mx}));l.add(u),bx(i,l,o),i!=="shader"&&Sx(o,n,f);const d=new ie(new wi(73,96,32),new Te({side:xn,transparent:!0,blending:jn,depthWrite:!1,uniforms:{time:t,hue:r,glow:e},vertexShader:_x,fragmentShader:wx}));d.renderOrder=-3,h.add(d),c.add(l,f,h);const p=[[.133,.245,.613],[.055,.584,.543],[.139,.673,.392],[.492,.307,.714],[.557,.65,.764]].map(g=>new j(...g));function v(g){const m=g%160/32,y=Math.floor(m),x=m-y;return r.value.lerpVectors(p[y],p[(y+1)%5],x*x*(3-2*x))}return v(0),{mesh:c,far:l,hue:r,colour:v,time:t,ink:o,drift:a,aurora:e,amount:n,strength:s,update(g){l.position.copy(g),f.position.copy(g).multiplyScalar(.84),h.position.copy(g).multiplyScalar(.67),d.visible=e.value>.001}}}function Da(i){const t=Be(746),e=new us;for(let r=0;r<i;r++){const o=r/i,a=r*2.39996+t()*.7,c=(.14+t()*.22)*(1-o*.53),l=new j(0,o*.88,0),f=Le(a,c,.13+t()*.19).add(l),h=Le(a+1.57,(.016+t()*.026)*Math.sqrt(82/i),0),u=new fe().setScalar(.35+t()*.78+o*.41);e.point(l.clone().sub(h),u.clone().multiplyScalar(.45)),e.point(l.clone().add(h),u);const d=e.point(f,u.clone().multiplyScalar(1.6));e.indices.push(d-2,d-1,d)}for(let r=0;r<4;r++)e.triangle(Le(r*1.57,.125,.05),Le((r+1)*1.57,.125,.05),new j(0,1,0),new fe(.31,.35,.28));const n=e.geometry(),s=[];for(let r=0;r<i+4;r++)s.push(-1,0,1,0,0,1);return n.setAttribute("uv",new se(s,2)),n}function Tx(i,t,e){const{light:n,paint:s}=t,r=new Vi,o=Be(6294),a=Be(),c=new Xn,l=new Xn,f=new Xn,h=new Xn,u=new Xn,d=new Xn,p=new Xn,v=new Xn,g=[],m=[],y=[],x=new j(0,1,0),_=[2183494,1525820,2381129,3630412,2640188,2841427],T=()=>new fe(_[Math.floor(a()*_.length)]),M=H=>2.08*Math.max(0,1-H/6.12)**.81+.075;function A(H,ot,Ht,$t){const ee=ot.clone().sub(H),Se=ee.length(),Ge=Math.hypot(H.x,H.z)>M(H.y)*.69;if(!Ge&&o()<.38||(c.put(H,new j(Se*Ht,Se,Se*Ht),$t,new vn().setFromUnitVectors(x,ee.clone().normalize())),!Ge||o()<.63))return;const un=new j(H.x,.35,H.z).normalize(),Zn=new fe([4555897,7645359,3434616,7709578,2979178][Math.floor(o()*5)]);Zn.multiplyScalar(.44+.6*Math.max(0,un.dot(Vo))+.24*o());const An=H.clone().lerp(ot,.79).addScaledVector(un,.029);r.stroke(An,ee,un,Se*.7,.012+Se*.055,Zn,{height:.004,bend:(o()-.5)*1.6})}function C(H,ot,Ht){const $t=new vn().setFromEuler(new Tn(a()*.32-.16,ot,a()*.32-.16,"YXZ"));f.put(H,new j(Ht*(.63+a()*.46),Ht*(.22+a()*.27),Ht*1.14),new fe(10337233).multiplyScalar(.69+a()*.49),$t)}l.rod(new j,new j(0,6.04,0),.134,new fe(5322795));for(let H=0;H<20;H++){const ot=1.01+H*.255,Ht=Math.round(13-H*.35);for(let $t=0;$t<Ht;$t++){let ee=function(Ue){return Le(Se,Ge*Ue,un+Ge*(.145*Ue**5-rn*.61*Ue)+.23*Ue*ot/6)};const Se=($t+a()*.36)*Me/Ht+H*2.4,rn=.18+a()*.42,Ge=M(ot-.23)*(.83+a()*.26),un=ot+(a()-.5)*.19,Zn=a()>.56,An=Math.round(5+Ge*5);for(let Ue=0;Ue<An;Ue++){const Ze=(Ue+a()*.45)/An,E=ee(Ze),z=Math.min(.38,.12+Ge*.28)*(.75+.46*a());Ue%3===0&&l.rod(ee(Ue/An),ee(Math.min(1,(Ue+3)/An)),.008+.024*(1-Ze),new fe(4469031)),A(E,E.clone().add(Le(Se,z*.65,z*(.3+a()*.6))),1,T());for(const J of[-1,1]){const Z=Se+J*(.67+a()*.71),O=z*(1.38-.77*Ze),wt=(a()-.39)*O*.79,At=E.clone().add(Le(Z,O,wt));A(E,At,.94,T().multiplyScalar(.55+Ze*.42));for(let Ft=0;Ft<3;Ft++){const Ct=E.clone().lerp(At,.27+Ft*.22),Kt=Ct.clone().add(Le(Z+(Ft%2?-.72:.65)*J,O*(.36+a()*.42),O*(a()*.65-.18)));A(Ct,Kt,1.03,T())}if(Zn&&Ze>.36&&a()<.48)for(let Ft=0;Ft<4;Ft++){const Ct=E.clone().lerp(At,.16+Ft*.23);Ct.y+=O*(.36+a()*.1),C(Ct,Z,O*(.54-Ft*.06))}}}const bi=ee(1);if(m.push(bi),A(ee(.83),bi.clone().add(Le(Se,.09,.09)),1.1,T()),H<18&&($t+H*2)%3===0){const Ue=(.077+a()*.056)*(1-H*.014),Ze=bi.clone().add(Le(Se,.071,-Ue-.058));H===0&&Ze.x<0&&Ze.z>0&&(Ze.y+=.117);const E=new fe([12790313,16166466,11867682,15587236,11413302][Math.floor(a()*5)]);h.put(Ze,new j(Ue,Ue*(1+a()**4*.45),Ue),E);const z=h.items.at(-1).elements[5];u.put(Ze.clone().add(new j(0,z+.01,0)),new j(.031,.049,.031),new fe(16238201));const J=Ze.clone().add(new j(0,z+.049,0));g.push(J),d.rod(bi,J,.004,new fe(14003031))}}}for(const[H,ot,Ht]of[[-.18,2.35,12129577],[.055,3.298,15112504],[-.55,2.95,14005352],[.294,1.34,11084836]]){const $t=Le(H,M(ot)+.39,ot);h.put($t,new j(.112,.123,.112),new fe(Ht)),u.put($t.clone().add(new j(0,.138,0)),new j(.03,.045,.03),new fe(16107385));const ee=$t.clone().add(new j(0,.179,0)),Se=$t.clone().add(Le(H,-.14,.26)),rn=Ht===14005352?m.filter(Ge=>Ge.y>ee.y+.045&&Math.hypot(Ge.x,Ge.z)<Math.hypot($t.x,$t.z)).reduce((Ge,un)=>!Ge||un.distanceToSquared(Se)<Ge.distanceToSquared(Se)?un:Ge,void 0):void 0;g.push(ee),d.rod(ee,rn??Se,.004,new fe(14724446))}let S;for(let H=0;H<=920;H++){const ot=H/920,Ht=ot*Me*7.25-1.7,$t=.81+ot*4.97+.125*Math.sin(4*Ht+ot*7),ee=Le(Ht,M($t)*1.04+.053*Math.sin(Ht*7),$t);S&&d.rod(S,ee,.007,new fe(9925186)),H%2===0&&p.put(ee,new j(.016,.016,.016),new fe(16760153)),H%4===0&&y.push(ee),S=ee}for(let H=0;H<235;H++){const ot=.77+a()*5.12;y.push(Le(a()*Me,M(ot)*(.66+a()*.42),ot))}for(const H of y){const ot=.015+a()*.016;v.put(H,new j(ot,ot*1.22,ot),new fe(16767875))}const b=new Map,P=H=>Math.floor(H.x*2)+Math.floor(H.y*2)*32+Math.floor(H.z*2)*1024;for(const H of y){const ot=P(H);b.has(ot)||b.set(ot,[]),b.get(ot).push(H)}const F=[];for(let H=-1;H<=1;H++)for(let ot=-1;ot<=1;ot++)for(let Ht=-1;Ht<=1;Ht++)F.push(H*1024+ot*32+Ht);function W(H){const ot=new Float32Array(H.items.length),Ht=new j;return H.items.forEach(($t,ee)=>{Ht.set(0,.42,0).applyMatrix4($t);let Se=0;const rn=P(Ht);for(const Ge of F){const un=b.get(rn+Ge);if(un)for(const Zn of un){const An=Ht.distanceToSquared(Zn);An<.22&&(Se+=.021/(An+.009)-.09)}}ot[ee]=Math.min(1.6,Se)*(.82-.53*Ee((Ht.y-2.35)/3.2))}),new Ws(ot,1)}const B=W(c),U=[Da(9),Da(15),Da(46)];for(const H of U)H.setAttribute("warmth",B);const X=c.mesh(U[1],new Te({side:Oe,uniforms:t,vertexColors:!0,vertexShader:`attribute float warmth;uniform float light,paint,aurora;uniform vec3 hue;
   varying vec3 c;varying vec2 st;
   void main(){
    st=uv;
    vec4 local=instanceMatrix*vec4(position,1.);
    vec3 n=normalize(mat3(instanceMatrix)*normal);
    float facing=max(0.,dot(n,vec3(.71,.64,-.29)));
    float rim=abs(dot(n,vec3(-.551,.32,.44)));
    float growth=.45+uv.y*.68;
    vec3 needle=instanceColor*color*(vec3(.67,.87,1.02)+vec3(.51,.79,1.34)*facing+rim*.5);
    vec3 pine=mix(vec3(.008,.019,.057),vec3(.058,.218,.24),clamp(.48*color.g+.21*rim+.25*facing,0.,1.));
    float deep=smoothstep(.16,1.,length(local.xz)/max(.18,2.19-local.y*.33));
    c=mix(needle,pine*.61,paint*.57)*growth*(.44+.56*deep);
    c+=hue*.036*aurora*growth;
    c+=light*warmth*vec3(.361,.135,.021)*(.193+needle.g*2.18);
    gl_Position=projectionMatrix*modelViewMatrix*local;
   }`,fragmentShader:`varying vec3 c;varying vec2 st;uniform float paint;
   void main(){
    float raised=1.-abs(st.x);
    float strand=.76+.26*raised+.09*sin(st.x*13.+st.y);
    gl_FragColor=vec4(c*mix(1.,strand,paint),1.);
    #include <colorspace_fragment>
   }`})),G={value:0},V=r.batch({amount:G,segments:2});V.renderOrder=3,i.add(X,V);const nt=new qn(1,0),rt=new qn(1,1),St=rt.attributes.position;for(let H=0;H<St.count;H++){const ot=new j().fromBufferAttribute(St,H);ot.multiplyScalar(1+.12*Math.sin(9*ot.x+3*ot.y)*Math.sin(7*ot.z)),St.setXYZ(H,ot.x,ot.y,ot.z)}const It=W(f);rt.setAttribute("warmth",It),nt.setAttribute("warmth",It);const Zt=new Eo;Zt.onBeforeCompile=H=>{Object.assign(H.uniforms,t),H.vertexShader=`attribute float warmth;varying float heat;varying vec3 offset;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
heat=warmth;offset=position;`),H.fragmentShader=`varying float heat;varying vec3 offset;uniform float light,paint,aurora;uniform vec3 hue;
`+H.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=vec3(.84,.88,1.)+hue*.23*aurora+.067*paint*sin(22.*offset.z+6.*offset.x+offset.y*4.);
   outgoingLight+=heat*light*vec3(.623,.262,.067);
   #include <opaque_fragment>`)};const Wt=f.mesh(nt,Zt);i.add(Wt);const oe=new Ln({metalness:.58,roughness:.29}),$=new Ln({metalness:.62,roughness:.21});$.onBeforeCompile=H=>{H.uniforms.lit=n,H.uniforms.scenery={value:e},H.uniforms.polarWash=t.aurora,H.uniforms.hue=t.hue,H.fragmentShader=`uniform float lit,polarWash;uniform vec3 hue;uniform samplerCube scenery;
`+H.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 v=normalize(vViewPosition);
  vec3 dir=reflect(-v,normal);
  float fres=pow(1.-max(0.,dot(v,normal)),3.);
  vec3 ray=inverseTransformDirection(dir,viewMatrix);
  vec3 land=textureCube(scenery,ray).rgb;
  vec3 reflected=land*mix(vec3(.77),hue*1.44+.32,polarWash*.58);
  outgoingLight+=diffuseColor.rgb*(.062+.72*reflected)+(.092+fres*.59)*reflected;
  outgoingLight+=vec3(.59,.72,1.)*.69*smoothstep(.936,.999,dot(ray,normalize(vec3(.42,.79,.36))));
  float glint=pow(max(0.,cos(dir.x*14.)),16.)*exp(-abs(dir.y-.3*sin(dir.x*3.))*22.);
  outgoingLight+=lit*vec3(1.,.59,.15)*(glint*1.5+.012);
  #include <opaque_fragment>`)};const tt=h.mesh(new wi(1,26,18),$),gt=h.items.map(H=>new j().setFromMatrixPosition(H)),Rt=gt.length-4;tt.count=Rt;const Lt=new Mn;Lt.put(new On(.82,1,1,16),sn),Lt.put(new zn(.91,.086,5,16).rotateX(Math.PI/2),cn,0,.31),Lt.put(new zn(.545,.091,6,16).scale(1,.72,1),sn,0,.864);const zt=u.mesh(Lt.mesh().geometry,new Ln({vertexColors:!0,roughness:.27,metalness:.54}));zt.count=Rt;const pe=new Te({uniforms:{scenery:{value:e},lit:n,hue:t.hue},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 N,P;void main(){
   N=normalize(normalMatrix*normal);vec4 eye=modelViewMatrix*vec4(position,1.);
   P=eye.xyz;gl_Position=projectionMatrix*eye;}`,fragmentShader:`uniform samplerCube scenery;uniform float lit;uniform vec3 hue;varying vec3 N,P;
   void main(){
    vec3 n=normalize(N),v=normalize(-P),r=reflect(-v,n);
    vec3 sky=textureCube(scenery,r*mat3(viewMatrix)).rgb;
    float dotV=clamp(dot(v,n),0.,1.),rim=pow(1.-dotV,2.6);
    float ling=pow(max(0.,dot(r,normalize(vec3(-.48,.69,.53)))),68.);
    float glint=pow(max(0.,dot(r,normalize(vec3(-.5,.77,.36)))),360.);
    float arc=exp(-pow(abs(dotV-.39)*32.,2.))*smoothstep(.3,.74,n.y-.45*n.x);
    float edge=exp(-pow(abs(dotV-.24)*65.,2.));
    float pool=smoothstep(.4,.9,-n.y);
    vec3 silver=mix(vec3(.48,.61,.86),vec3(.97,.69,.31),pool*.82);
    vec3 light=sky*(1.13+.43*lit)+hue*.086+silver*(.095+rim)+
     vec3(.96,.96,1.)*(.41*ling+glint+.67*arc+.51*edge)+vec3(.52,.25,.038)*pool*lit;
    float a=.11+.2*max(sky.r,sky.b)+.84*rim+.29*edge+.34*arc+.38*ling+.53*glint+.087*pool;
    gl_FragColor=vec4(light,clamp(a,0.,1.));
    #include <colorspace_fragment>
   }`}),I=new wi(.12,44,28),ht=new Mn;ht.put(new zn(.089,.0017,6,42).rotateX(Math.PI/2),sn,0,-.081),ht.oval(15267327,0,-.085,0,.082,.021,.082),ht.put(new On(.026,.032,.027,24),11428649,0,.128);for(const H of[.116,.14])ht.put(new zn(H>.13?.026:.032,.0021,6,28).rotateX(1.57),sn,0,H);for(let H=0;H<16;H++){const ot=H*Me/16;ht.put(new Ur(.004).scale(1,3.6,1),H%2?sn:cn,.029*Math.cos(ot),.125,.029*Math.sin(ot))}ht.put(new zn(.016,.0025,7,28),sn,0,.159);const at=ht.mesh(),it=gt.slice(Rt).map((H,ot)=>{const Ht=new Ie,$t=new ie(I,pe);Ht.position.copy(H),$t.renderOrder=2;const ee=ot===3&&Fh?Nu():Co([0,4,6,5][ot]);return ee.scale.setScalar(.386),ee.position.y=.009,ot===3&&ee.rotation.set(-.09,-.27,.09),Ht.add($t,at.clone(),ee),i.add(Ht),{anchor:Ht,inset:ee}}),Y=[3,1,2],xt=Y.map((H,ot)=>{const{anchor:Ht}=it[H],$t=ot===0?it[3].inset:it[3].inset.clone();return ot&&($t.visible=!1,$t.rotation.z=ot===1?.098:-.108,Ht.add($t)),$t});let st=0;function _t(H){st=H;for(let ot=1;ot<Y.length;ot++)xt[ot].visible=H>ot,it[Y[ot]].inset.visible=H<=ot}function Vt(H){const ot=Y.indexOf(H-Rt);return ot<st?ot:-1}const Xt=Y.map(H=>gt[Rt+H]),R=new _e,w=new _e,k=new fe,K=new fe(16763760);function ut(H,ot){const{x:Ht,y:$t}=g[H],ee=Math.cos(ot),Se=Math.sin(ot);return R.makeRotationZ(ot).setPosition(Ht-ee*Ht+Se*$t,$t-Se*Ht-ee*$t,0)}function Q(H,ot){const{anchor:Ht}=it[H-Rt];Ht.position.copy(gt[H]).applyMatrix4(ut(H,ot)),Ht.rotation.z=ot}function Pt(H,ot){const Ht=ot.position.length();for(let $t=0;$t<4;$t++){if(Rt+$t===me)continue;const ee=(1-te.smoothstep(Ht,4,8))*.031*Math.sin(H*1.18+$t*1.71);Q(Rt+$t,ee)}}function bt(H){const{inset:ot}=it[0];ot.userData.decor!==H&&(ot.userData.decor=H,ot.traverse(Ht=>{Ht instanceof ie&&Ht.geometry.dispose()}),ot.clear(),ot.add(Co(H)))}i.add(l.mesh(new On(.36,1,1,5,1,!0),new Ln({roughness:.96})),d.mesh(new On(1,1,1,3,1,!0),new Eo),tt,zt,p.mesh(new qn(1,0),oe));const Nt=new Ln({emissive:16759890,roughness:.42}),Et=new qn(1,0),pt=new qn(1,1),Tt=v.mesh(Et,Nt);i.add(Tt);const kt=new us,yt=new j(0,6.37,0);function Mt(H){const ot=H*Me/10,Ht=H%2?.137:.32;return yt.clone().add(new j(Ht*Math.sin(ot),Ht*Math.cos(ot),0))}for(let H=0;H<10;H++)for(const ot of[-.098,.098])kt.triangle(Mt(H),Mt(H+1),yt.clone().add(new j(0,0,ot)),new fe(H%2?16624693:16774839));const Bt=new Ln({vertexColors:!0,emissive:16757044,metalness:.46,side:Oe}),N=new ie(kt.geometry().translate(0,-6.37,0),Bt);N.position.copy(yt),i.add(N);const mt={value:-10},ft={value:8};Nt.onBeforeCompile=H=>{H.uniforms.wave=mt,H.uniforms.rise=ft,H.vertexShader=`varying float cord;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cord=instanceMatrix[3].y;`),H.fragmentShader=`uniform float wave,rise;varying float cord;
`+H.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=smoothstep(cord-.41,cord+.24,rise)*(1.+3.*exp(-abs(wave-cord)*2.)+.64*exp(-abs(rise-cord)*3.));diffuseColor.rgb*=.16+.84*smoothstep(cord-.41,cord+.24,rise);`)};const Dt=document.createElement("canvas");Dt.width=Dt.height=96;const vt=Dt.getContext("2d"),ct=vt.createRadialGradient(48,48,0,48,48,48);["#ffe4a7ed","#ffac3f8a","#ff881835","#ff720f0c","#ff730000"].forEach((H,ot)=>ct.addColorStop([0,.12,.31,.65,1][ot],H)),vt.fillStyle=ct,vt.fillRect(0,0,96,96);const Ot=new si({map:new bd(Dt),transparent:!0,blending:jn,depthWrite:!1}),qt=new Xn;for(const H of y){const ot=.27+a()*.18;qt.put(H.clone().add(new j(0,0,.026)),new j(ot,ot,1),new fe)}qt.put(yt.clone().add(new j(0,0,.11)),new j(1.48,1.48,1),new fe),Ot.onBeforeCompile=H=>{H.uniforms.rise=ft,H.vertexShader=`uniform float rise;
`+H.vertexShader.replace("#include <project_vertex>",`
   vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   float h=instanceMatrix[3].y;
   mvPosition.xy+=position.xy*instanceMatrix[0][0]*smoothstep(h-.32,h+.29,rise);
   mvPosition.z+=.02;
   gl_Position=projectionMatrix*mvPosition;`)},i.add(qt.mesh(new Je,Ot));const xe=new Mn;for(let H=0;H<6;H++){const ot=H*2.4,Ht=.37+.041*H;xe.star(16770721,Ht*Math.cos(ot),Ht*Math.sin(ot),0,.018+.012*(H%3),4)}const ne=xe.mesh(new si({vertexColors:!0,transparent:!0,depthWrite:!1}));i.add(ne);let me=-1;function Qe(H,ot){if(ot=Number.isFinite(ot)?Ee(ot):1,(ot>=1||H>=g.length)&&(H=-1),me>=0&&me!==H){if(me>=Rt){const $t=it[me-Rt].anchor;$t.position.copy(gt[me]),$t.rotation.z=0}else tt.setMatrixAt(me,h.items[me]),tt.setColorAt(me,h.colors[me]),tt.instanceMatrix.needsUpdate=!0,tt.instanceColor.needsUpdate=!0;me<Rt&&(zt.setMatrixAt(me,u.items[me]),zt.instanceMatrix.needsUpdate=!0)}if(me=H,N.rotation.y=H===-2?Me*ot:0,N.scale.setScalar(H===-2?1+.24*Math.sin(ot*Math.PI):1),H<0)return;const Ht=.194*Math.sin(ot*Me*2.05)*Math.sin(Math.PI*ot)**.57*(1-.61*ot);if(H>=Rt){Q(H,Ht);return}ut(H,Ht),zt.setMatrixAt(H,w.multiplyMatrices(R,u.items[H])),zt.instanceMatrix.needsUpdate=!0,tt.setMatrixAt(H,w.multiplyMatrices(R,h.items[H])),tt.setColorAt(H,k.copy(h.colors[H]).lerp(K,.63*Math.sin(ot*Math.PI))),tt.instanceMatrix.needsUpdate=!0,tt.instanceColor.needsUpdate=!0}function hn(H){const ot=g[H],Ht=gt[H],$t=ot.clone();if(H>=Rt){const ee=it[H-Rt].anchor;$t.sub(Ht).applyEuler(ee.rotation).add(ee.position)}else $t.applyMatrix4(h.items[H].clone().invert()),tt.getMatrixAt(H,w),$t.applyMatrix4(w);return $t.distanceTo(ot)}function we(H){X.geometry=U[H],V.visible=s.value>.01,Tt.geometry=H===2?pt:Et,Wt.geometry=H===2?rt:nt,G.value=s.value*(H===2?.58:.92),Ot.opacity=n.value*.88,Nt.emissiveIntensity=n.value*3.9;const ot=te.smoothstep(ft.value,6.07,6.72);if(Bt.emissiveIntensity=.012+n.value*ot*.63,Bt.color.setScalar(.31+.69*ot),ne.visible=ft.value>6.13&&ft.value<7.96,ne.visible){const Ht=(ft.value-6.13)/1.83;ne.position.set(0,6.37+Ht*.33,.086),ne.scale.setScalar(.91+.59*Ht),ne.material.opacity=.84*Math.sin(Math.PI*Ht)}$.emissive.setRGB(.016,.001,6e-4).multiplyScalar(n.value)}return{beacons:gt,sway:Qe,ornamentError:hn,wave:mt,rise:ft,update:we,personalise:bt,first:Rt,shine:_t,drift:Pt,memorySlot:Vt,memoryCenters:Xt,get memoryCount(){return st}}}const Nh=new URLSearchParams(location.search);function Bu(i){const t=Math.min(i.getParameter(i.MAX_TEXTURE_SIZE),i.getParameter(i.MAX_RENDERBUFFER_SIZE)),e=i.getParameter(i.MAX_SAMPLES),n=navigator.hardwareConcurrency||4,s=n<=3||t<4096||e<2;let r=Nh.get("quality")==="low"?"low":Nh.get("quality")==="high"?"high":"auto";return{get tier(){return r},get budget(){return r==="low"||r==="auto"&&s},ceiling:t,samples:e,threads:n,change(){r=r==="auto"?"low":r==="low"?"high":"auto"}}}function Ua(i){document.getElementById("broadcastLink");const t=document.getElementById("mail"),e=document.getElementById("broadcastLink");document.body.className="fallback",document.body.innerHTML='<main><div class="language" role="group" aria-label="中文 / English"></div><h1>Christmas <i>Nocturne</i></h1><p></p><div>冬夜之灵　·　L</div><p id="fallbackText"></p><div id="pictures"></div></main>',Hh();const n=Lc(location.hash);if(n.has("message")?document.querySelector("main p").textContent=[n.get("to")?.slice(0,24),n.get("message")?.slice(0,96)||"愿每一盏灯，都照亮回家的路。",n.get("from")?.slice(0,24)].filter(Boolean).join("　"):gn(document.querySelector("main p"),"愿每一盏灯，都照亮回家的路。"),gn(document.getElementById("fallbackText"),i+" · 静态画廊"),t&&e&&document.querySelector('meta[name="winter-mail"]')){document.body.append(t),document.querySelector("main").append(e);const r=zu(()=>{},()=>{},()=>{});e.onclick=()=>{r.receive()}}const s=[["广场","winter"],["小径","path"],["木屋","cabin"]];try{const r=JSON.parse(localStorage.getItem("winter.preview.L.stockings.v1")??"[]");Array.isArray(r)&&[0,1,2,3,4].every(o=>r.includes(o))&&s.push(["归鸟","wing"])}catch{}for(const[r,o]of[...s,["重试三维",""]]){const a=document.createElement("button");gn(a,r),a.onclick=()=>{if(!o){location.replace(cl("low"));return}document.body.style.backgroundImage="url(/p8c1-preview/"+o+".jpg)"},document.getElementById("pictures").append(a)}}function Ax(i,t){let e=0;const n=document.getElementById("loading");t.addEventListener("webglcontextlost",s=>{s.preventDefault(),n.hidden=!1,gn(n,"正在恢复画面…"),e=window.setTimeout(()=>{i.isContextLost()&&location.replace(cl("light"))},6500)}),t.addEventListener("webglcontextrestored",()=>{clearTimeout(e),n.hidden=!0})}function Cx(i,t){const e=ni(new D(i.x,0,i.z)),n=ni(new D(t.x,0,t.z));return os(e,n,!0)}function Rx(i,t,e){const n=Be(1723+t),s=new D,r=i.reduce((c,l,f)=>c+(f?l.distanceTo(i[f-1]):0),0);let o=0,a=.12;for(let c=1;c<i.length;c++){const l=i[c-1],f=i[c],h=l.distanceTo(f);for(;a<o+h;a+=.33+n()*.32){const u=(a-o)/h;for(let d=0;d<3;d++){const p=l.x+(f.x-l.x)*u,v=l.z+(f.z-l.z)*u,g=d?(n()-.5)*.4:0,m=d?(n()-.5)*.4:0;if(ni(s.set(p+g,0,v+m)),(s.x-p-g)**2+(s.z-v-m)**2>1e-9)continue;const y=.14+n()**3*.27+.14*Math.sin(a*1.8)**2+.28*Math.max(0,1-(r-a)/1.5);e(s.x,Xe(s.x,s.z)+y,s.z,d===0?.85+n()*.15:n()*.66,a)}}o+=h}}class Px{constructor(t){this.paint=t}paint;id=-1;path=[];origin=new D;elapsed=0;walked=0;facing=0;vertex=1;distance=0;checked=new D;sample=0;replans=0;maxPlanMs=0;start(t,e,n){const s=performance.now(),r=Cx(e,n);return!r.length&&t===this.id?(this.elapsed=0,!1):(t===this.id&&this.replans++,this.path=r,this.sample=this.elapsed=this.walked=this.distance=0,this.origin.set(e.x,0,e.z),this.checked.copy(this.origin),this.vertex=1,this.id=this.path.length?t:-1,this.paint(this.path,this.id),this.maxPlanMs=Math.max(this.maxPlanMs,performance.now()-s),this.id>=0)}cancel(){this.id!==-1&&(this.id=-1,this.path=[],this.paint([],this.id))}tick(t,e,n){if(this.id<0)return-1;const s=this.path[this.path.length-1],r=this.id;if(Math.hypot(e.x-s.x,e.z-s.z)<(r===16?1.3:r===7||r===15?.57:.71))return this.cancel(),r;this.elapsed+=t,this.origin.set(e.x,0,e.z);let a=this.path[this.vertex-1],c=this.path[this.vertex];c!==s&&this.origin.distanceTo(c)<.8&&Pr(this.origin,this.path[this.vertex+1])&&(this.distance+=a.distanceTo(c),a=c,c=this.path[++this.vertex]);const l=c.x-a.x,f=c.z-a.z,h=Math.hypot(l,f),u=Math.min(1,Math.max(0,((e.x-a.x)*l+(e.z-a.z)*f)/(h*h||1)));this.walked=this.distance+h*u;const d=Math.atan2(e.x-c.x,e.z-c.z)-n;return this.facing=Math.atan2(Math.sin(d),Math.cos(d)),this.sample+=t,this.sample>=.2&&this.elapsed>.82&&this.origin.distanceToSquared(this.checked)>.04&&(this.sample=0,this.checked.copy(this.origin),(Math.hypot(e.x-a.x-u*l,e.z-a.z-u*f)>1.65||!Pr(this.origin,c))&&this.start(r,e,s)),-1}}const kc=`
 uniform sampler2D sceneDepth;
 bool hidden(){
  float d=texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).r;
  return gl_FragCoord.z>d+.000002;
 }`;function Lx(i,t){const n=[],s=[],r=Be(427);for(const f of t)for(let h=0;h<16;h++)n.push(...f.toArray()),s.push(h*2.4,r(),r());const o=new De;o.setAttribute("position",new se(n,3)),o.setAttribute("grain",new se(s,3));const a={value:0},c={value:0},l=new Tr(o,new Te({transparent:!0,blending:jn,depthWrite:!1,depthTest:!1,uniforms:{time:a,size:c,sceneDepth:{value:i}},vertexShader:`attribute vec3 grain;uniform float time,size;varying float opacity;
  void main(){
   float a=grain.x+.16*time+grain.z*.14*sin(time*.74+grain.x);
   float r=.15+.054*grain.z;
   vec3 p=position+vec3(r*cos(a),(.26*grain.y-.13)+.054*sin(1.8*a+grain.y*6.+time*.23),r*sin(a)*.61);
   vec4 q=modelViewMatrix*vec4(p,1.);
   float d=length(q.xyz);
   float near=1.-smoothstep(1.5,5.8,d);
   float sw=.54+.45*sin(grain.x+time*(1.13+.42*grain.z));
   opacity=(.46+.54*near)*(.42+.57*sw)*(1.-smoothstep(7.,15.,d));
   gl_PointSize=clamp((.031+.047*grain.y)*size/max(.3,-q.z),3.,44.);
   gl_Position=projectionMatrix*q;
  }`,fragmentShader:kc+`varying float opacity;
   void main(){
    if(opacity<.01||hidden())discard;
    vec2 p=gl_PointCoord-.5;
    float d=dot(p,p);
    float light=.29*exp(-19.*d)+1.5*exp(-177.*d);
    gl_FragColor=vec4(1.,.707,.284,light*opacity);
   }`}));return l.renderOrder=10,l.visible=!1,l.frustumCulled=!1,{mesh:l,update(f,h,u,d){l.visible=d>0&&f.position.length()<16,l.visible&&(o.setDrawRange(0,Math.min(3,d)*16),c.value=h*f.zoom/(2*Math.tan(f.fov*Math.PI/360)),a.value=u)}}}function Ix(i,t){const e={value:0},n={value:1},s={value:i},r=Be(679),o=new De,a=[],c=[],l=12400;for(let P=0;P<l;P++)P%3===0?a.push((r()-.5)*30,r()*16,r()*36-6):a.push((r()-.5)*55,r()*16,r()*61-18),c.push(r(),r(),r());o.setAttribute("position",new se(a,3)),o.setAttribute("grain",new se(c,3));const f=new Te({uniforms:{time:e,size:n,sceneDepth:s},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`attribute vec3 grain;uniform float time,size;varying float alpha;
  void main(){
   vec3 p=position;
   float k=grain.x*.68+grain.y*.32;
   float speed=.22+k*.55;
   float phase=grain.y*19.+grain.z*3.;
   float h=mod(p.y-speed*time,16.);
   p.y=h-.9;
   p.x+=.165*(16.-h)+.48*sin(phase+.53*time)+.57*cos(p.z*.22+time*.23);
   p.z+=.59*cos(phase+.37*time)+.29*sin(p.x*.54+time*.17);
   vec4 eye=modelViewMatrix*vec4(p,1.);
   float d=max(.01,-eye.z);
   float nearMix=1.-smoothstep(.62,3.7,d);
   float farMix=smoothstep(7.,19.,d);
   float drift=.69+.27*sin(phase*.83+p.x*.19+time*.09);
   alpha=(.49+.47*k)*drift*smoothstep(.29,1.13,d)*(1.-smoothstep(17.,26.,d))
       *smoothstep(0.,.9,h)*(1.-smoothstep(14.5,16.,h))*(1.-.53*farMix);
   gl_Position=projectionMatrix*eye;
   float px=(.006+.022*grain.z*grain.z)*size/d;
   gl_PointSize=clamp(px+farMix*.81,1.22,6.+6.*nearMix);
   alpha*=smoothstep(.15,1.5,px+farMix);
  }`,fragmentShader:kc+`
   varying float alpha;
   void main(){
    if(alpha<.01||hidden())discard;
    vec2 q=gl_PointCoord-.5;
    gl_FragColor=vec4(.892,.927,1.,alpha*(1.-smoothstep(.025,.25,dot(q,q))));
   }`}),h=new Tr(o,f);h.frustumCulled=!1,h.renderOrder=12;const u=new De,d=new Float32Array(768*3),p=new Float32Array(768),v=new Float32Array(768),g={value:0},m={value:0},y={value:1},x={value:0};u.setAttribute("offsetM",new yn(v,1)),u.setAttribute("position",new yn(d,3)),u.setAttribute("seed",new yn(p,1));const _=new Tr(u,new Te({uniforms:{sceneDepth:s,time:e,hue:t,size:n,alpha:g,walked:m,mixPath:y,oldWalk:x},transparent:!0,depthTest:!1,depthWrite:!1,blending:jn,vertexShader:`attribute float seed,offsetM;uniform float time,size,alpha,walked,mixPath,oldWalk;varying float a;
  void main(){
   vec3 p=position;
   bool prior=offsetM<=-2.;
   float along=prior?-offsetM-2.:offsetM;
   float gust=sin(time*.63+seed*96.);
   float tide=pow(.5+.5*cos(1.34*along-time*1.75),3.);
   p.y+=.028*gust+.054*tide;
   vec4 v=modelViewMatrix*vec4(p,1.);
   float d=length(v.xyz);
   a=(.59+seed*.41+.115*gust)*(1.-smoothstep(7.,13.,d))*smoothstep(.62,1.74,d);
   gl_Position=projectionMatrix*v;
   float stepM=prior?oldWalk:walked;
   if(along>=0.)a*=alpha*(.69+.72*tide)*(prior?1.-mixPath:mixPath)*smoothstep(stepM-1.,stepM+.6,along);
   gl_PointSize=clamp((.078+seed*.116)*size/max(.1,-v.z),3.,36.);
  }`,fragmentShader:kc+`
   uniform vec3 hue;varying float a;
   void main(){
    if(a<.01||hidden())discard;
    float d=length(gl_PointCoord-.5);
    vec3 gold=mix(vec3(1.,.648,.2),hue,.18);
    gl_FragColor=vec4(gold,a*(1.16*exp(-150.*d*d)+.43*exp(-15.*d*d)));
   }`}));_.renderOrder=11,_.frustumCulled=!1,_.visible=!1;let T=0,M=0,A=[];const C=(P,F,W=!1)=>{const B=W&&g.value>.02?M-T:0;if(B>0){d.copyWithin(384*3,T*3,M*3),p.copyWithin(384,T,M);for(let G=0;G<B;G++)v[384+G]=-2-v[T+G];x.value=m.value}y.value=B>0?0:1;let U=0;const X=Be(813);A.length&&fs.forEach((G,V)=>{if(!A.includes(V))for(let nt=0;nt<8;nt++){const rt=nt*2.4+V;d.set([G.x+Math.sin(rt)*.286,G.y-.42+nt*.081,G.z+.12+.13*Math.cos(rt)],3*U),v[U]=-1,p[U++]=.55+.41*X()}}),T=U,Rx(P,F,(G,V,nt,rt,St)=>{U>=384||(d.set([G,V,nt],3*U),v[U]=St,p[U++]=rt)}),M=U,B>0&&(d.copyWithin(U*3,384*3,(384+B)*3),v.copyWithin(U,384,384+B),p.copyWithin(U,384,384+B)),u.setDrawRange(0,U+B);for(const G of Object.values(u.attributes))G.needsUpdate=!0;_.visible=U+B>0},S=new Px((P,F)=>{F>=0&&C(P,F,!0)});function b(P){A=P,C(S.path,S.id)}return{mesh:h,trail:_,guide:b,way:S,time:e,configure(P,F,W,B,U){m.value=S.walked,y.value<1&&(y.value=U?1:Math.min(1,y.value+B/.54),y.value===1&&u.setDrawRange(0,M));const X=S.id>=0?1:0;g.value=U?X:te.damp(g.value,X,3.5,B),X===0&&g.value<.01&&(u.setDrawRange(0,T),_.visible=T>0),n.value=P*F.zoom/(2*Math.tan(F.fov*Math.PI/360)),o.setDrawRange(0,W?4900:l)}}}function Na(i,t,e){const n=new Ln({color:i,roughness:t?.34:.79,metalness:t?.38:.06,side:Oe});return n.customProgramCacheKey=()=>t?"woven":"paper",n.onBeforeCompile=s=>{s.uniforms.art=e,s.vertexShader=`varying vec3 paper;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
paper=position;`),s.fragmentShader=`varying vec3 paper;uniform float art;
`+Hn+s.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 plane=paper.xy+paper.z*vec2(.79,.62);
   float tooth=filbert(plane*vec2(23.,81.));
   float weave=cos(plane.y*680.)*cos(plane.x*390.)*(1.-smoothstep(.002,.012,fwidth(plane.x)));
   diffuseColor.rgb*=1.+.103*weave+.49*tooth*art;
   ${t?"diffuseColor.rgb*=.93+.13*sin(plane.x*164.);":`
    vec2 st=plane*9.;
    st.x+=.5*mod(floor(st.y),2.);
    vec2 cell=abs(fract(st)-.5);
    float foil=1.-smoothstep(.042,.095,pow(sqrt(cell.x)+sqrt(cell.y),2.)*.44);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.91,.56,.22),.46*foil);`}
  `)},n}function Dx(i,t){const e=[];for(const[s,r,o,a,c,l]of al){let f=function(S,b,P,F,W,B,U){S.push(new Nr(b,P,F,1,.004).translate(W,B,U))};const h=new Ie;h.position.set(s,-.021,r),h.rotation.y=c,i.add(h);const u=Na(l,!1,t),d=Na(s===-.28?9971505:16761698,!0,t),p=[],v=[],g=[],m=[],y=[],x=o*.82,_=.027,T=a*.934;f(g,o,.044,x,0,.022,0),f(y,o-_*2,.016,x-_*2,0,.052,0),f(p,o+.054,.033,x+.054,0,a+.014,0);for(const S of[-1,1])f(g,o,T,_,0,T/2,S*(x-_)/2),f(g,_,T,x-2*_,S*(o-_)/2,T/2,0),f(y,o-2*_,T-.07,.004,0,T/2+.03,S*(x/2-_)),f(y,.004,T-.07,x-_*2,S*(o/2-_),T/2+.03,0),f(m,o*.135,T,.009,0,T/2,S*(x/2+.002)),f(m,.009,T,o*.135,S*(o/2+.002),T/2,0),f(p,o+.054,a*.17,.018,0,a*.917,S*(x/2+.018)),f(p,.018,a*.17,x+.018,S*(o/2+.018),a*.917,0),f(v,o*.135,a*.17,.009,0,a*.917,S*(x/2+.029)),f(v,.009,a*.17,o*.135,S*(o/2+.029),a*.917,0);f(v,o+.059,.009,o*.135,0,a+.033,0),f(v,o*.135,.009,x+.059,0,a+.034,0);for(const S of[-1,1])for(const b of[!0,!1]){const P=new oi((b?[[0,0,0],[.18,.16,-.03],[.282,.137,.025],[.235,.041,.084],[0,0,0]]:[[0,.01,0],[.112,.049,.16],[.18,.008,.32],[.209,0,.417],[.234,-.162,.479]]).map(([B,U,X])=>new j(B*S*o,a+.044+U*o,X*o))),F=new Je(1,1,4,24),W=F.attributes.position;for(let B=0;B<W.count;B++){const U=Math.floor(B/5)/24,X=B%5/4-.5,G=P.getPoint(U),V=b?new j(.024,.43*Math.sin(U*5),1):new j(1,.032,.06);G.addScaledVector(V,o*X*.11),G.y+=.009*Math.sin(X*Math.PI*2),!b&&U===1&&(G.y+=(.5-Math.abs(X))*.06),W.setXYZ(B,G.x,G.y,G.z)}F.computeVertexNormals(),v.push(F.toNonIndexed())}f(v,.105,.078,.096,0,a+.064,0),h.add(new ie(Ps(g),u),new ie(Ps(m),d),new ie(Ps(y),Na(12554088,!1,t)));const M=new Ie,A=new Ie;A.add(new ie(Ps(p),u),new ie(Ps(v),d)),A.position.set(0,-a,x/2),M.add(A);const C=e.length===0?vv():e.length===1?Co(6):Nu();h.add(M,C),e.push({lid:M,prize:C,h:a,w:o})}return Object.assign((s,r)=>e.forEach(({lid:o,prize:a,h:c,w:l},f)=>{const h=s===f?r:0,u=te.smoothstep(h,.4,1);o.position.set(0,c+Math.min(1,h*6)*.085,-l*.41),o.rotation.x=-2.37*te.smoothstep(h,.08,.97),a.visible=h>0&&u<.44,a.position.set(0,.13+u*(c+.096),.048*u),a.scale.setScalar(.52+u*l*.84),a.rotation.set(-.53,.32*Math.sin(u*6.28),-.11)}),{prizes:e.map(s=>s.prize)})}Hh();const Qn=Ir(),He=document.createElement("canvas"),Hu=Qn.get("quality")==="light",uo=Hu?null:He.getContext("webgl2",{antialias:!1,alpha:!1});if(!uo)Ua(Hu?"轻量欣赏":"此浏览器未启用 WebGL 2");else if(Bu(uo).ceiling<1536)Ua("可用画幅较小");else{Ax(uo,He);try{Ux(uo)}catch(i){console.error(i),Ua("三维画面初始化失败")}}function Ux(i){const t=Bu(i),e=new W1({canvas:He,context:i}),n=matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0,s=()=>n&&t.tier==="auto",r=()=>t.budget?0:Math.min(s()?2:4,t.samples);e.info.autoReset=!1,e.setClearAlpha(0),document.body.append(He);const o=new Nv(He),a=o.camera,c=yt=>document.getElementById(yt),l={value:0},f={value:Qn.get("style")==="A"?0:1},h=Ex(),u={light:l,paint:f,aurora:h.aurora,hue:h.hue},d=new Ns,p=new Ns;d.fog=new Zc(6979762,.025);const v=new To(12247039,2.08);v.position.set(6,9,-4);const g=new To(9026298,1.14);g.position.set(-6,4,3);const m=new ql(16757069,6,5),y=new ql(16760933,4,6);m.position.set(.1,1.1,2.85),y.position.set(-1.6,3.8,2.4),d.add(v,g,m,y,new yu(13098239,4342122,1.16));let x=+(Qn.get("aurora")!=="0"),_=0,T=0;h.aurora.value=x;const M=Qn.has("review"),A=Dv(h.far,M&&Qn.get("bird")==="B"?"B":"A");document.body.classList.toggle("alternate",M&&Qn.get("type")==="B");const C=ax(h.far);d.add(o.optics.tube),p.add(o.optics.aperture);const S=new Ie;S.add(h.mesh),p.add(S);const b=new Kc(1,1,Bi),P=Ix(b,h.hue),F=iv(b);p.add(F.mesh);const W=Qn.get("sky"),B=W==="still"?0:W==="expressive"?1.68:1;M&&Qn.has("sky")&&(P.mesh.visible=!1,c("snow").ariaPressed="false");const U=new Hi(1,1,{samples:r(),depthTexture:b});U.texture.colorSpace=kn;const X=new ie(new Je(2,2),new Te({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{picture:{value:U.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D picture;varying vec2 st;
  void main(){vec4 c=texture2D(picture,st);gl_FragColor=sRGBTransferOETF(vec4(c.rgb/max(.001,c.a),c.a));}`}));X.renderOrder=5,X.frustumCulled=!1,p.add(X,P.mesh,P.trail);const G=new au(128,{generateMipmaps:!0,minFilter:Ni}),V=j1(U.texture,G.texture),nt=new ru(.1,230,G);nt.position.set(0,2.74,0);const rt=new Ns,St=lv(d,u),It=Dx(rt,f),Zt=xx(d,mx(d,u));Zt(-1,0,[]);const Wt=Tx(rt,u,G.texture),oe=Lx(b,Wt.memoryCenters);p.add(oe.mesh),It(-1,0),d.add(rt);let $=!0,tt=!1,gt=0,Rt=0;const Lt=new Z1(He),zt=nx(d,Lt,o,Wt,It,Zt,()=>{$=!0},P.guide,P.way);l.value=Number(zt.lit);const pe=new _e;let I=0,ht=0,at=-2,it=-1,Y=0;function xt(yt=!1){rt.visible=!1;const Mt=P.trail.visible;if(P.trail.visible=!1,F.mesh.visible=!1,h.update(nt.position),X.visible=P.mesh.visible=!1,oe.mesh.visible=!1,yt){nt.coordinateSystem!==e.coordinateSystem&&(nt.coordinateSystem=e.coordinateSystem,nt.updateCoordinateSystem()),nt.updateMatrixWorld();const Bt=nt.children[Y];G.texture.generateMipmaps=!1,e.setRenderTarget(G,Y),e.render(p,Bt),e.autoClear=!1,G.texture.generateMipmaps=Y===5,e.render(d,Bt),e.setRenderTarget(null),++Y===6&&(G.texture.needsPMREMUpdate=!0)}else nt.update(e,p),e.autoClear=!1,nt.update(e,d);e.autoClear=!0,X.visible=rt.visible=!0,P.mesh.visible=c("snow").ariaPressed==="true",P.trail.visible=Mt,tt=!yt||Y===6,tt&&($=!0)}let st=1,_t=16,Vt=0,Xt=0,R=Qn.has("redraw"),w=0,k=0,K=!0;const ut=[1,.91,.82,.73],Q=Qn.has("fixed");function Pt(){const yt=He.clientWidth,Mt=He.clientHeight;if(!yt||!Mt)return;a.aspect!==yt/Mt&&o.resize(yt/Mt);const Bt=Math.min(devicePixelRatio,t.budget?1:a.aspect<1?1.6:1.25,Math.min(t.ceiling,t.budget?1280:2560)/Math.max(yt,Mt));He.width===Math.floor(yt*Bt*st)&&He.height===Math.floor(Mt*Bt*st)&&U.width===He.width&&U.height===He.height||(e.setDrawingBufferSize(yt,Mt,Bt*st),U.setSize(He.width,He.height),$=!0)}function bt(yt,Mt,Bt){if(!(Q||t.tier==="high")){if(s()&&!t.budget){if(K||Bt||!tt){K=!1;return}if(!Mt){Vt=0,w=0;return}k+=yt,_t=_t*.9+yt*100,Vt=_t>18.5?Vt+1:Math.max(0,Vt-1),w=_t<14?w+yt:0;const N=ut.indexOf(st),mt=Vt>=10&&k>.65?Math.min(3,N+1):w>4&&k>4?Math.max(0,N-1):N;mt!==N&&(st=ut[mt],Vt=w=k=0,_t=16,Pt(),K=!0);return}if(Bt&&(!Mt||st<1)){Xt=0,Vt=0;return}if(!Mt){Xt+=yt,Vt=0,Xt>.61&&st!==1&&(st=1,Pt());return}Xt=0,_t=_t*.89+yt*110,Vt=_t>20?Vt+1:Math.max(0,Vt-1),Vt>=10&&st>.74&&(st=st===1?.81:.72,Pt(),Vt=0,_t=16)}}function Nt(){gn(c("quality"),"画质 · "+{auto:"自动",low:"轻盈",high:"精细"}[t.tier]),st=1,_t=16,Vt=w=k=0,K=!0;const yt=r();yt!==U.samples&&(U.dispose(),U.samples=yt),Pt()}c("quality").onclick=()=>{t.change(),Nt()},c("lite").onclick=()=>location.assign(cl("light")),Nt(),window.addEventListener("resize",Pt),window.visualViewport?.addEventListener("resize",Pt),window.addEventListener("pageshow",Pt);function Et(yt,Mt,Bt){const N=c(yt),mt=String(Mt);N.ariaPressed!==mt&&(N.ariaPressed=mt),Bt&&gn(N,Bt)}function pt(yt){f.value=yt,h.amount.value=yt?1:.77,h.strength.value=yt?1:.68,Et("style",!!yt,yt?"画境 B":"光影 A"),$=!0}pt(f.value),c("style").onclick=()=>pt(1-f.value),c("sky").onclick=()=>{x=1-x,Et("sky",!!x)},c("snow").onclick=()=>Et("snow",P.mesh.visible=!P.mesh.visible),c("zoom").onclick=()=>o.close(),Et("sky",!!x),document.body.classList.toggle("clear",Qn.has("clean"));function Tt(yt){if(document.hidden||i.isContextLost())return;const Mt=Math.max(0,Math.min((yt-T)*.001,1)),Bt=Math.min(Mt,o.walking&&!o.traveling?.05:.1);T=yt,zt.reduced||(_+=Bt),P.time.value=h.time.value=_;const N=zt.reduced||t.budget?0:B;h.ink.value+=Bt*N,h.drift.value=1;const{pulse:mt,t:ft}=zt.tick(Bt,Mt);Et("zoom",o.closeUp,o.closeUp?"全景":"近看");const Dt=(hn,we,H)=>zt.reduced||Math.abs(hn-we)<.002?we:te.lerp(hn,we,1-Math.exp(-Bt*H)),vt=zt.lit,ct=ft>=0||zt.reduced?8:vt?Math.min(8,zt.lighting*1.26):0;Wt.rise.value!==ct&&(Wt.rise.value=ct,$=!0);const Ot=ft<0?Number(vt)*(.21+.79*te.smoothstep(ct,0,6.7)+.29*mt):1+.43*Math.sin(Math.min(1,ft/7)*Math.PI)+.085*Math.sin(Math.min(ft,8)*2.356),qt=ft<0?x:x*(1+.54*te.smoothstep(ft,4,15));(l.value!==Ot||ft<12&&(h.aurora.value!==qt||it!==ft)||it<12&&ft>=12)&&($=!0),it=ft,l.value=Dt(l.value,Ot,6),h.aurora.value=Dt(h.aurora.value,qt,3),m.intensity=l.value*7.4,y.intensity=l.value*3.3;const xe=!a.matrixWorld.equals(pe)||I!==a.zoom||ht!==a.fov;if(I=a.zoom,ht=a.fov,bt(Bt,xe||mt>0,zt.filming),zt.snapshot){const hn=t.budget?1600:a.aspect<1?2160:2560,we=t.budget?155e4:a.aspect<1?254e4:41e5,H=He.clientWidth,ot=He.clientHeight;e.setPixelRatio(Math.min(t.ceiling/Math.max(H,ot),hn/Math.max(H,ot),Math.sqrt(we/(H*ot)))),U.setSize(He.width,He.height),$=!0}x&&_-at>1.6&&(at=_,$=!0),h.colour(_),ft>=0&&h.hue.value.lerp(new D(.221,.691,.618),te.smoothstep(ft,4,14)*.82),A(ft,Bt,zt.reduced,t.budget,!!x),C(zt.visitor,zt.reduced),P.configure(He.height,a,t.budget,Bt,zt.reduced),oe.update(a,He.height,_,o.optics.through||zt.filming?0:Wt.memoryCount),F.update(zt.gathering,_,a,He.height,t.budget||st<1,zt.reduced,o.optics.through||zt.filming),h.update(a.position),e.info.reset();const ne=!o.optics.through&&($||xe||R);if(X.visible=!o.optics.through,ne){const hn=t.budget||a.position.length()>12.45||st<1?0:o.current.zoom>.71?2:1;Wt.drift(zt.reduced?0:_,a),Wt.update(hn);for(const we of St)we.children[2].visible=we.position.distanceToSquared(a.position)<(st<1?163:488);e.setRenderTarget(U),e.render(d,a),e.info.render.calls,e.info.render.triangles,e.setRenderTarget(null),pe.copy(a.matrixWorld),$=!1}const me=P.mesh.visible;o.optics.through&&(P.mesh.visible=!1);const Qe=P.trail.visible;(o.optics.through||zt.filming||zt.cleanView)&&(P.trail.visible=!1),e.render(p,a),P.trail.visible=Qe,P.mesh.visible=me,Lt.draw(e,He),V(e,_),zt.snapshot&&(zt.save(),Pt()),gt&&n&&!tt&&xt(!0),gt||(gt=performance.now(),gn(c("loading"),"拾起星光…"),n||requestAnimationFrame(()=>requestAnimationFrame(()=>xt()))),(tt||n)&&!Rt&&(Rt=performance.now(),c("enter").disabled=c("byFoot").disabled=!1,c("byFilm").disabled=zt.reduced,c("withSound").disabled=typeof AudioContext>"u",c("loading").hidden=!0)}He.addEventListener("webglcontextrestored",()=>{$=!0,Y=0,tt=!1,n||xt()});const kt=()=>{T=performance.now(),K=!0,_t=16,Vt=w=0,document.hidden||($=!0,Pt())};document.addEventListener("visibilitychange",kt),window.addEventListener("pageshow",kt),e.setAnimationLoop(Tt)}
