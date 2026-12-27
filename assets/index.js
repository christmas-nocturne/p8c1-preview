(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Lu="art",Iu=Lu==="art";function Ar(){const i=new URLSearchParams(location.search),t=new URLSearchParams,e=i.get("quality");return e&&["auto","low","high","light"].includes(e)&&t.set("quality",e),t}const Du={},ko={...Du,"点亮冬夜…":"Lighting the night…","拾起星光…":"Gathering starlight…",冬夜序曲:"A Living Painting by L","一场为你而下的雪。":"A snowfall, just for you.",进入冬夜:"Enter the Night",其他体验与声音:"Other ways to enter and sound",自由探索:"Free Exploration",电影漫游:"Cinematic Journey",进入时播放音乐:"Play music on entry","♪ 声音开":"♪ Sound on","♪ 静音":"♪ Muted","♪ 聆听":"♪ Sound","切换画境 B 与光影 A":"Switch between Painterly B and Cinema A","画境 B":"Paint B","光影 A":"Film A",音乐与环境声:"Music & ambience",冬夜指南与操作演示:"Guide and walkthrough",指南:"Guide",设置:"Settings",冬夜设置:"Winter settings",漫游:"Map",点亮:"Light up",熄灯:"Lights off",近看:"Closer",全景:"Wide",摄影:"Photo","拖动环绕　·　WASD 漫步":"Drag to look around · WASD to walk",取消引路:"End trail",归中:"Center",再看雪橇:"Replay sleigh",摇杆快走:"Walk faster with the joystick",快走:"Fast",快走中:"Fast on",按住摇杆漫步:"Hold the joystick to walk",初见冬夜:"First steps",为我引路:"Guide me",保持安静:"Stay quiet",跳过引导:"Skip the guide",跳过:"Skip",退出:"Exit",推荐机位:"Photo spots",存高清:"Save HD",隐藏界面:"Hide UI",返回冬夜:"Return",机位:"Spots",电影:"Film",返回:"Back",打开信箱:"Open mailbox",细看:"Inspect",写祝福:"Write a wish",收起:"Put away",关闭:"Close",旅程:"Journey",跟随引导:"Guided",探索:"Explore",自由行走:"Walk freely",自动观赏:"Sit back","点地点让星屑为你引路，推摇杆或按 WASD 走。摄影可直接抵达机位。":"Pick a place, then follow the stardust with the joystick or WASD. In Photo, choose a spot to go there directly.",树下礼盒:"Gifts",木屋信箱:"Mailbox",玻璃信笺:"Glass card",给我线索:"A hint",回广场:"To the square",极光:"Aurora",落雪:"Snow",减少动态:"Less motion",反向横拖:"Invert horizontal",反向竖拖:"Invert vertical",观察灵敏度:"Look sensitivity","画质 · 自动":"Quality · Auto","画质 · 轻盈":"Quality · Low","画质 · 精细":"Quality · High",轻量欣赏:"Gallery",开启声音:"Enable sound","圣诞树音乐 · 开":"Tree music · On","圣诞树音乐 · 关":"Tree music · Off",写玻璃信笺:"Write a glass card",冬夜漫游指南:"Winter guide","L 的公开信":"A letter from L","打开声音，点亮圣诞树，听一支冬夜的曲子。":"Turn on sound and light the tree to hear a Christmas carol.","轻触星星、挂饰或礼物。H 隐藏界面，Esc 返回。摄影模式可以反复播放漫游。":"Touch a star, ornament or gift. H hides the controls. Esc takes you back. Replay the film in Photo.",授权节选与混音:"Licensed excerpts and mixes","曲目及许可 CC BY 4.0 ↗":"Music credits · CC BY 4.0 ↗",回到序幕:"Title screen","✧　跟着做一遍":"✧  Try the walkthrough",拖动:"Drag","选地点后自己沿星屑走。可随时点「取消引路」或换个去处。":"Choose a place and follow the stardust on foot. Tap End trail or pick a new place at any time.",去哪里看看:"Where to begin","先在广场点亮树灯，再向林间走走。靠近圣诞袜可以收藏，点「圣诞袜」重读或找线索。":"Light the tree in the square, then wander into the woods. Walk up to stockings to collect them. Open Socks to reread a wish or find a clue.","到月光山丘走近望远镜，拖动观星。双指或滚轮调焦，点「归中」回到原位。":"On Moonlight Hill, walk up to the telescope and drag to explore the stars. Pinch or scroll to zoom. Tap Center to reset.",灯光与声音:"Light and sound","「点亮」让灯光爬上枝头。右上角的音符开关声音，设置里还可单独关闭树下的音乐，留下风声和偶尔响起的乐曲。":"Tap Light up to watch the lights climb the tree. The music note toggles all sound. In Settings, turn off tree music to hear the wind and an occasional melody.","收信、寄信和分享":"Letters and sharing",雪中来信:"Letters in the Snow","绿色礼盒里是 L 写给大家的公开信。木屋信箱暂未开放在线寄信。":"The green gift holds a letter from L for everyone. The cabin mailbox is closed for now.","在树上的玻璃信封或设置中写祝福，复制明文链接给朋友。它不会寄到信箱，拿到链接的人都能读。":"Use the glass envelope on the tree or Settings to write a wish. Anyone with the link can read it. It never goes to the mailbox.",摄影与画质:"Photos and quality","「摄影 → 机位」可停在推荐构图，拖动微调。隐藏界面后直接截屏，轻触画面恢复按钮。「存高清」另存 PNG。在设置可调画质，关闭飘雪或减少动态。":"Choose Photo → Spots, then drag to frame the view. Hide UI for a screenshot and tap to bring the controls back. Save HD downloads a PNG. Adjust quality, snow or motion in Settings.",重置进度:"Reset progress",写给:"To",此刻想说的话:"Your wish",你的署名:"From",捧起信笺:"Preview",复制祝福链接:"Copy link",恢复默认:"Reset","链接不寄给 L。编码不加密，持有者可读、改写或转发，发出后无法撤回。请勿填写隐私。":"This link is not sent to L. It is unencrypted. Anyone with it can read, edit or forward the message. You cannot recall it. Leave out private details.",手动复制祝福链接:"Copy the full link manually",冬夜来信:"Winter letters",收起信件:"Close letter",归鸟:"The Returning Bird","候鸟循着星光飞向远方，":"By starlight they fly far from home.","也循着灯火找到归途。":"By lamplight they find their way back.",午夜奇迹:"The Midnight Miracle","✧　来客寄语　·　明文信笺　✧":"✧  A visitor’s wish · Unencrypted  ✧",也为某个人写一封:"Write one for someone",继续写:"Keep writing",手动复制链接:"Copy link manually",再看一次:"Replay",留在星空:"Stay here","01　迈出一步":"01   First steps","推一下左下角的摇杆，松手就停。":"Push the joystick at lower left. Release to stop.","按住 W 向前走，松开就停。":"Hold W to walk. Release to stop.","02　看看四周":"02   Look around","转动太快或太慢？可在右上角「设置」中调整灵敏度":"Turning too fast or too slow? Adjust sensitivity in Settings at the top right.","可点右上角「指南」重新查看操作。":"Open Guide at the top right to revisit the controls.","在空处用一根手指滑动。":"Swipe with one finger on the scene.","按住鼠标，在空处拖动。":"Click and drag on the scene.","03　走近一点":"03   Come closer","选引路，沿星屑走向树下。":"Tap Guide me, then follow the sparks.","03　触碰":"03   Reach out","轻触一件物品，或点下方亮起的按钮。":"Tap an object or the lit button below.","点击附近的物品，或按 E。":"Click a nearby object or press E.","04　选个去处":"04   Pick a place","点「漫游」看看可以去哪里。":"Open Map to see where you can go.","05　留下此刻":"05   Take a photo","点「摄影」，试试推荐机位。":"Open Photo to find a view.","05　选个角度":"05   Frame the view","点「机位」，选一幅喜欢的风景。":"Tap Spots and choose a view.","05　停在这里":"05   Hold still","可隐藏界面直接截屏。点「返回」继续。":"Hide UI for a screenshot. Tap Back to walk.","06　听一听":"06   Listen","点右上角音符开启声音。":"Tap the music note at the top right.",摇杆:"Stick","左下角按住圆点，往想走的方向推。点「快走」加速。":"Push the joystick at lower left to walk. Tap Fast to speed up.","按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。":"W and S move forward and back. A and D move sideways. Hold Shift for a quicker pace.",单指:"Swipe","滑动看四周，双指张开放大。设置里可调方向与速度。":"Swipe to look around. Pinch to zoom. Adjust direction and sensitivity in Settings.","鼠标拖动画面看四周，滚轮推近或拉远。":"Drag to look around. Scroll to zoom.",轻触:"Tap","走近后轻触物品，或点出现的按钮。":"Step closer and tap the object or its button.","靠近后点击物品，也可对准后按 E。":"Walk over and click, or face the object and press E.","推摇杆沿星屑走，滑动看脚下。":"Use the stick to follow the sparks. Swipe to look down.","沿星屑按 W 往前走，拖动看脚下。":"Hold W to follow the sparks. Drag to look down.","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。":"Drag or use the arrow keys to look around. Pinch or scroll to zoom. WASD to walk, Shift to move faster, Home for the square, Enter to interact.",拾起圣诞袜:"Pick up stocking",打开礼盒:"Open gift",触碰树顶星:"Touch the star",透过望远镜:"Look through",轻拨挂饰:"Tap ornament",轻触星光:"Touch starlight",圣诞广场:"Christmas Square",星光小径:"Starlight Path",低语森林:"Whispering Woods",月光山丘:"Moonlight Hill",冬日木屋:"The Little Cabin",雪上的脚印:"Tracks in the Snow",秘密角落:"Secret Corner",广场:"Square",木屋:"Cabin",望远镜:"Telescope",山丘:"Hill",小径:"Path",希望:"Hope","即使还看不见远方，也请相信手中的微光。":"Even when the road ahead is dark, trust the little light you hold.",不灭的微光:"The Unfading Light","第二盏路灯下，有一截红色的毛线。":"A thread of red wool lies beneath the second lamp.",勇气:"Courage","鸟儿不必看见风的尽头，才决定展开翅膀。":"A bird opens its wings without knowing where the wind will take it.",一片羽毛:"A Feather","听一听白桦间，谁在等春天。":"Listen among the birches. Who is waiting for spring?",奇迹:"Wonder","今夜望远镜的另一端，也有人许下同一个愿。":"Somewhere beyond the telescope, someone is making the same wish tonight.",一弯新月:"A Crescent Moon","月光最高的地方，有一只望向远方的眼睛。":"Find the eye that gazes into the distance, high in the moonlight.",回忆:"Memory","有些日子已经走远，却仍在我们心里下雪。":"Some days are long gone, yet their snow still falls inside us.",雪落之心:"A Heart in Snow","那扇亮着的窗，守着去年的信。":"A light in the window keeps watch over last year’s letter.",喜悦:"Joy","愿那些微不足道的快乐，也值得你郑重收藏。":"May you keep a place of honour for the smallest joys.",一朵雪花:"A Snowflake","沿小径向西找一串小脚印，白兔在等你。":"Look for tiny tracks west of the path. A white rabbit is waiting.",亲爱的你:"Dear friend","愿你走过最长的夜，也总有一盏灯为你留着。":"May a light be waiting for you, even at the end of the longest night.",一位冬夜来客:"A winter visitor",漫游冬夜:"A Winter Walk",遗落的圣诞袜:"The Lost Stockings",写一张玻璃信笺:"A Glass Card","愿每一次出发，都有一条闪着星光的小路。":"May a path of stars unfold each time you set out.","愿门前的铃声，常常捎来好消息。":"May the bell at your door bring good news often.","愿寄向远方的心意，都有人轻轻拆开。":"May every letter sent far away be opened with care.",无音频:"No audio",静音:"Mute","声音正在准备…":"Preparing sound…","树下的音乐正在准备…":"Preparing the tree music…","轻触画面恢复声音。":"Touch the scene to resume sound.","音乐暂不可用，轻触音符重试。":"Music is unavailable. Tap the note to retry.","当前浏览器无法播放声音。":"Audio is unavailable in this browser.","声音已关闭，灯光可以独立点亮。":"Sound is off. You can still light the tree.","音量已调至零。":"Volume is at zero.","走进风里，钢琴与弦乐会交替响起。":"Listen for piano and strings in the wind.","灯火依旧。回到雪地后，风声与乐声会自然交替。":"The lights stay on. Out in the snow, music drifts in and out of the wind.","树下的乐声随脚步渐近、渐远。":"The music grows softer as you leave the tree.","无法使用本地存储，本次进度仅保留到关闭页面。":"Storage unavailable. Progress lasts only while this page is open.",请先在设置中关闭减少动态:"Turn off Less motion in Settings first",回到雪地:"Back to the snow","微光正飞往树顶。望远镜旁的山丘也能看见它们。":"The lights are rising to the treetop. You can also see them from the hill.","五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"Five lights rest on the highest branch. Walk to the tree and look up.","点一行读线索。找到挂在雪地里的袜子，轻触它。":"Pick a clue. When you find a stocking, touch it.","确认清空五只袜子？":"Clear all five stockings?","沿着灯光，去林间走走吧。":"Follow the lights into the woods.","现在，点亮树灯，或去林间走走吧。":"Light the tree, or wander into the woods.","点「为我引路」，沿星屑走到树下。":"Choose Guide me and follow the lights to the tree.","轻触绿色礼盒，读 L 写给大家的信。":"Open the green gift for a letter from L.","轻触玻璃信封，写一张可以分享的祝福。":"Tap the glass envelope to write a wish you can share.","木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。":"The mailbox is closed. Read L’s letter in the green gift.","窗边是寄信处，在线寄信暂未开放。":"The mailbox by the window is closed for now.","点「透过望远镜」，拖动看星星，双指调焦。":"Tap Look through, drag to explore and pinch to zoom.","点「透过望远镜」，拖动看星星，滚轮调焦。":"Choose Look through, drag to explore and scroll to zoom.","轻触圣诞袜收藏礼物，在「圣诞袜」里重读。":"Tap a stocking to collect it. Find it again under Socks.",雪地线索:"Clue",树顶星:"Treetop","往空地走两步，再试一次引路。":"Step into the open and try again.","回望广场，看五束微光汇入树顶。":"Look back at the square as five lights meet above the tree.","抬头，轻触树顶的星光。":"Look up and touch the star.","到树下了，低头看看礼物。":"Look down at the gifts beneath the tree.","环顾四周，轻触物品。":"Look around and touch an object.","移到空地，再选一次目的地。":"Step into the open and choose a place again.",回身:"Turn around",向左:"Left",向右:"Right",低头:"Look down","摇杆漫步　·　拖动环顾":"Joystick to walk · Swipe to look","旅程　·　拖动环顾　·　E 触碰":"Journey · Drag to look · E to interact","探索　·　WASD 移动　·　Shift 快走　·　E 触碰":"Explore · WASD to walk · Shift for speed · E to interact","拖动环顾　·　左下摇杆漫步":"Swipe to look · Joystick to walk","拖动环顾　·　WASD 漫步":"Drag to look · WASD to walk","听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。":"They say the first shooting star of winter carries a surprise.","不妨闭上眼睛，许个愿吧。":"Close your eyes and make a wish.","自由观星　·　拖动望远镜，双指或滚轮调焦":"Explore the sky · Drag to look, pinch or scroll to zoom","拖动观星　·　滚轮或双指调焦":"Drag to look · Pinch or scroll to zoom","声音暂未启动，请轻触右上角音符。":"Tap the music note to start sound.","愿你有勇气奔赴远方，":"May you find the courage to fly,","也有一盏灯，值得你归来。":"and a light to guide you home.","玻璃信笺　·　A WINTER WISH":"A WINTER WISH","午夜奇迹　·　THE MIDNIGHT MIRACLE":"THE MIDNIGHT MIRACLE","请检查字数和表情后再复制。":"Check the length and any incomplete emoji.",已复制:"Copied",现有公开站兼容版:"Original site","请发完整链接，含 # 后的文字。":"Include everything after the # when sharing.","长按下方文字，复制整条链接。":"Press and hold below to copy the entire link.","按 H 或轻触画面可恢复界面":"Tap the view or press H to bring controls back.","保存失败，请稍后重试":"Unable to save. Try again in a moment.","已请求下载 Christmas-Nocturne-L.png，请查看浏览器下载列表":"Look for Christmas-Nocturne-L.png in Downloads.",跳过运镜:"Skip intro",望向树顶:"Look up","为我引路 · 树下":"Guide me to the tree",抬头看星光:"Look up at the star","为我引路 · 礼盒":"Find the gifts","为我引路 · 线索":"Follow a clue",放下望远镜:"Step away",查看信箱:"Mailbox",打开绿色礼盒:"Open green gift",读金色回忆:"Read memories",重读留言:"Read again","用左下摇杆走近，或点「漫游」前往。":"Use the joystick to move closer, or open Map.","按 W 走近，或点「漫游」前往。":"Press W to move closer, or open Map.","还有几缕微光，在回来的路上。":"A few lights are still finding their way home.",寄往冬夜:"Winter Post","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。":"The mailbox is closed for now. A letter from L awaits you in the green gift under the tree.",一枚引路星:"The Guiding Star",一只报喜铃:"Bells of Joy",一封冬夜来信:"A Winter Letter","这封来信，写给每一位走进冬夜的人。":"For everyone who steps into this winter night.",阅读公开信:"Read the letter",树顶的星星:"The Treetop Star","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。":"If you have a wish, follow the lights and look for five lost stockings.","写一份可分享的祝福，或读枝头获准公开的回忆。":"Write a wish to share, or read the memories left among the branches.",封存星光:"Starlight in Glass",初雪:"First Snow",平安铃:"A Bell for Safe Travels",金色回忆:"Golden Memories","有人把一颗星星留在了松枝间。":"Someone left a star among the fir branches.","这一片雪，过了冬天也不会融化。":"This flake will outlast the winter.","铃声响起时，愿远行的人平安。":"As the bell rings, may all who travel be safe.","信封旁的金色星光，来自别人留下的祝福。":"The gold around the envelope shines with wishes left by others.","玻璃里有一封很小的信。":"A tiny letter rests inside the glass.",雪松的低音:"The low voice of cedar",铃铛的回声:"An echo of bells",琥珀色和弦:"A chord of amber",玻璃上的月光:"Moonlight on glass","五束微光正飞向树顶。山丘上也看得见。":"Five lights rise to the treetop, visible from the hill.","此浏览器未启用 WebGL 2":"WebGL 2 is unavailable",可用画幅较小:"Limited display resolution",三维画面初始化失败:"The 3D scene could not load","冬夜之灵　·　L":"The Breath of Winter · L","愿每一盏灯，都照亮回家的路。":"May every light show you the way home.",静态画廊:"Gallery",重试三维:"Retry 3D","正在恢复画面…":"Restoring the scene…"},Rh="winter.preview.L.language",La=/[\u3400-\u9fff]/;function Uu(){try{const i=localStorage.getItem(Rh);if(i==="zh"||i==="en")return i}catch{}return/^zh(-|$)/i.test(navigator.language)?"zh":"en"}let mo=Uu();const Us=()=>mo==="en",Ph=new Set;function Ia(i){Ph.add(i)}const Eo=new WeakMap,Lh=["aria-label","title","placeholder"];function ao(i){if(!La.test(i))return i;const t=i.trim();if(Object.hasOwn(ko,t))return i.replace(t,ko[t]);if(t.startsWith("再读一封　"))return t.replace("再读一封　","Another · ");if(/^删除第 \d+ 份祝福$/.test(t))return"Delete wish "+t.split(" ")[1];if(/^圣诞袜 \d\/5$/.test(t))return t.replace("圣诞袜","Socks");if(/^◇　线索 \d$/.test(t))return t.replace("线索","Clue");if(t.startsWith("✧　")&&t.includes(" · "))return"✧  "+t.split(" · ")[1];if(t.endsWith("，取消引路"))return ao(t.slice(0,-5))+", end trail";if(t.includes("　·　L")&&t.startsWith("冬夜序曲"))return"Christmas Nocturne · L";if(t.includes("　")&&t.split("　").length===2&&ko[t.split("　")[0]])return ao(t.split("　")[1]);for(const e of[`
`,"　·　"," · "])if(t.includes(e))return t.split(e).map(ao).join(e);return i}function Li(i){return Us()?ao(i):i}function Ih(i,t){Eo.set(i,t),i.data=Li(t)}function hn(i,t){if(i.childNodes.length===1&&i.firstChild instanceof Text&&Eo.get(i.firstChild)===t)return;const e=document.createTextNode("");Ih(e,t),i.replaceChildren(e)}function cr(i,t,e){i.setAttribute("data-zh-"+t,e),i.setAttribute(t,Li(e))}function Nu(i){const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;t.nextNode();){const e=t.currentNode;!Eo.has(e)&&La.test(e.data)&&!e.parentElement?.closest("script,style,textarea,[data-language]")&&Ih(e,e.data)}for(const e of Lh)for(const n of i.querySelectorAll("["+e+"]")){const s=n.getAttribute(e);La.test(s)&&cr(n,e,s)}}function sc(){document.documentElement.lang=Us()?"en":"zh-CN",document.title=Us()?"Christmas Nocturne — A Living Painting by L":"Christmas Nocturne · 冬夜序曲 — L";const i=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;i.nextNode();){const t=i.currentNode,e=Eo.get(t);e!==void 0&&(t.data=Li(e))}for(const t of Lh){const e="data-zh-"+t;for(const n of document.querySelectorAll("["+e+"]"))n.setAttribute(t,Li(n.getAttribute(e)))}for(const t of document.querySelectorAll("[data-language]"))t.ariaPressed=String(t.dataset.language===mo);Ph.forEach(t=>t())}function Dh(){Nu(document.body);for(const i of document.querySelectorAll(".language"))if(!i.childElementCount)for(const[t,e]of[["zh","中文"],["en","EN"]]){const n=document.createElement("button");n.type="button",n.lang=t,n.dataset.language=t,n.textContent=e,n.onclick=()=>{mo=t==="zh"?"zh":"en";try{localStorage.setItem(Rh,mo)}catch{}sc()},i.append(n)}sc()}const Dl="180",Fu=0,rc=1,Ou=2,Uh=1,zu=2,vi=3,Fi=0,fn=1,ze=2,Di=0,Rs=1,Wn=2,oc=3,ac=4,ku=5,$i=100,Bu=101,Hu=102,Vu=103,Gu=104,Wu=200,Xu=201,qu=202,Yu=203,Da=204,Ua=205,ju=206,Zu=207,Ju=208,Ku=209,$u=210,Qu=211,tf=212,ef=213,nf=214,Na=0,Fa=1,Oa=2,Ns=3,za=4,ka=5,Ba=6,Ha=7,To=0,sf=1,rf=2,Ui=0,of=1,af=2,lf=3,cf=4,hf=5,uf=6,ff=7,Nh=300,Fs=301,Os=302,Va=303,Ga=304,Ao=306,Wa=1e3,ts=1001,Xa=1002,Nn=1003,df=1004,Pr=1005,oi=1006,Bo=1007,Ii=1008,li=1009,Fh=1010,Oh=1011,gr=1012,Ul=1013,Oi=1014,ti=1015,Cr=1016,Nl=1017,Fl=1018,vr=1020,zh=35902,kh=35899,Bh=1021,Hh=1022,Gn=1023,xr=1026,_r=1027,Ol=1028,zl=1029,Vh=1030,kl=1031,Bl=1033,lo=33776,co=33777,ho=33778,uo=33779,qa=35840,Ya=35841,ja=35842,Za=35843,Ja=36196,Ka=37492,$a=37496,Qa=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,vl=36284,xl=36285,_l=36286,pf=3200,mf=3201,Co=0,gf=1,Pi="",In="srgb",zs="srgb-linear",go="linear",Te="srgb",ls=7680,lc=519,vf=512,xf=513,_f=514,Gh=515,yf=516,Mf=517,wf=518,Sf=519,cc=35044,hc="300 es",ai=2e3,vo=2001;class Gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uc=1234567;const hr=Math.PI/180,yr=180/Math.PI;function ss(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Hl(i,t){return(i%t+t)%t}function bf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ef(i,t,e){return i!==t?(e-i)/(t-i):0}function ur(i,t,e){return(1-e)*i+e*t}function Tf(i,t,e,n){return ur(i,t,1-Math.exp(-e*n))}function Af(i,t=1){return t-Math.abs(Hl(i,t*2)-t)}function Cf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Rf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lf(i,t){return i+Math.random()*(t-i)}function If(i){return i*(.5-Math.random())}function Df(i){i!==void 0&&(uc=i);let t=uc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uf(i){return i*hr}function Nf(i){return i*yr}function Ff(i){return(i&i-1)===0&&i!==0}function Of(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),f=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*f,l*h,l*u,a*c);break;case"YZY":i.set(l*u,a*f,l*h,a*c);break;case"ZXZ":i.set(l*h,l*u,a*f,a*c);break;case"XZX":i.set(a*f,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*f,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ie={DEG2RAD:hr,RAD2DEG:yr,generateUUID:ss,clamp:me,euclideanModulo:Hl,mapLinear:bf,inverseLerp:Ef,lerp:ur,damp:Tf,pingpong:Af,smoothstep:Cf,smootherstep:Rf,randInt:Pf,randFloat:Lf,randFloatSpread:If,seededRandom:Df,degToRad:Uf,radToDeg:Nf,isPowerOfTwo:Ff,ceilPowerOfTwo:Of,floorPowerOfTwo:zf,setQuaternionFromProperEuler:kf,normalize:_n,denormalize:Ss};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class un{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3];const u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||l!==u||c!==d||f!==p){let g=1-a;const m=l*u+c*d+f*p+h*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const T=Math.sqrt(_),S=Math.atan2(T,m*y);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}const x=a*y;if(l=l*g+u*x,c=c*g+d*x,f=f*g+p*x,h=h*g+v*x,g===1-a){const T=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=T,c*=T,f*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+f*h+l*d-c*u,t[e+1]=l*p+f*u+c*h-a*d,t[e+2]=c*p+f*d+a*u-l*h,t[e+3]=f*p-a*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),h=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ho.copy(this).projectOnVector(t),this.sub(Ho)}reflect(t){return this.sub(Ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ho=new D,fc=new un;class fe{constructor(t,e,n,s,r,o,a,l,c){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],_=s[4],x=s[7],T=s[2],S=s[5],A=s[8];return r[0]=o*v+a*y+l*T,r[3]=o*g+a*_+l*S,r[6]=o*m+a*x+l*A,r[1]=c*v+f*y+h*T,r[4]=c*g+f*_+h*S,r[7]=c*m+f*x+h*A,r[2]=u*v+d*y+p*T,r[5]=u*g+d*_+p*S,r[8]=u*m+d*x+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,p=e*h+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*c-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vo=new fe;function Wh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){const i=xo("canvas");return i.style.display="block",i}const dc={};function Mr(i){i in dc||(dc[i]=!0,console.warn(i))}function Hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const pc=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){const i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:t,whitePoint:n,transfer:go,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}const ye=Vf();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let cs;class Gf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cs===void 0&&(cs=xo("canvas")),cs.width=t.width,cs.height=t.height;const s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wf=0;class Vl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Go(s[o].image)):r.push(Go(s[o]))}else r=Go(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xf=0;const Wo=new D;class dn extends Gs{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=ts,s=ts,r=oi,o=Ii,a=Gn,l=li,c=dn.DEFAULT_ANISOTROPY,f=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ss(),this.name="",this.source=new Vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wa:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wa:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Nh;dn.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,T=(m+1)/2,S=(f+u)/4,A=(h+v)/4,L=(p+g)/4;return _>x&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=A/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=L/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(u-f)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qf extends Gs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new dn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends qf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xh extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yf extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ni{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Ir.subVectors(this.max,qs),hs.subVectors(t.a,qs),us.subVectors(t.b,qs),fs.subVectors(t.c,qs),wi.subVectors(us,hs),Si.subVectors(fs,us),Vi.subVectors(hs,fs);let e=[0,-wi.z,wi.y,0,-Si.z,Si.y,0,-Vi.z,Vi.y,wi.z,0,-wi.x,Si.z,0,-Si.x,Vi.z,0,-Vi.x,-wi.y,wi.x,0,-Si.y,Si.x,0,-Vi.y,Vi.x,0];return!Xo(e,hs,us,fs,Ir)||(e=[1,0,0,0,1,0,0,0,1],!Xo(e,hs,us,fs,Ir))?!1:(Dr.crossVectors(wi,Si),e=[Dr.x,Dr.y,Dr.z],Xo(e,hs,us,fs,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ui=[new D,new D,new D,new D,new D,new D,new D,new D],jn=new D,Lr=new ni,hs=new D,us=new D,fs=new D,wi=new D,Si=new D,Vi=new D,qs=new D,Ir=new D,Dr=new D,Gi=new D;function Xo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);const a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),f=n.dot(Gi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const jf=new ni,Ys=new D,qo=new D;class Bi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);const e=Ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(qo)),this.expandByPoint(Ys.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const fi=new D,Yo=new D,Ur=new D,bi=new D,jo=new D,Nr=new D,Zo=new D;class Ro{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yo.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(Yo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ur),a=bi.dot(this.direction),l=-bi.dot(Ur),c=bi.lengthSq(),f=Math.abs(1-o*o);let h,u,d,p;if(f>0)if(h=o*l-a,u=o*a-l,p=r*f,h>=0)if(u>=-p)if(u<=p){const v=1/f;h*=v,u*=v,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yo).addScaledVector(Ur,u),d}intersectSphere(t,e){fi.subVectors(t.center,this.origin);const n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){jo.subVectors(e,t),Nr.subVectors(n,t),Zo.crossVectors(jo,Nr);let o=this.direction.dot(Zo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);const l=a*this.direction.dot(Nr.crossVectors(bi,Nr));if(l<0)return null;const c=a*this.direction.dot(jo.cross(bi));if(c<0||l+c>o)return null;const f=-a*bi.dot(Zo);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,s,r,o,a,l,c,f,h,u,d,p,v,g){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,h,u,d,p,v,g)}set(t,e,n,s,r,o,a,l,c,f,h,u,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u-v*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*f,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=l*f,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*f,e[4]=v-u*h,e[8]=p*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*h+p,e[10]=u-v*h}else if(t.order==="XZY"){const u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=o*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,Jf)}lookAt(t,e,n){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ei.crossVectors(n,Cn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ei.crossVectors(n,Cn)),Ei.normalize(),Fr.crossVectors(Cn,Ei),s[0]=Ei.x,s[4]=Fr.x,s[8]=Cn.x,s[1]=Ei.y,s[5]=Fr.y,s[9]=Cn.y,s[2]=Ei.z,s[6]=Fr.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],_=n[7],x=n[11],T=n[15],S=s[0],A=s[4],L=s[8],M=s[12],b=s[1],P=s[5],F=s[9],V=s[13],k=s[2],U=s[6],G=s[10],W=s[14],q=s[3],at=s[7],nt=s[11],bt=s[15];return r[0]=o*S+a*b+l*k+c*q,r[4]=o*A+a*P+l*U+c*at,r[8]=o*L+a*F+l*G+c*nt,r[12]=o*M+a*V+l*W+c*bt,r[1]=f*S+h*b+u*k+d*q,r[5]=f*A+h*P+u*U+d*at,r[9]=f*L+h*F+u*G+d*nt,r[13]=f*M+h*V+u*W+d*bt,r[2]=p*S+v*b+g*k+m*q,r[6]=p*A+v*P+g*U+m*at,r[10]=p*L+v*F+g*G+m*nt,r[14]=p*M+v*V+g*W+m*bt,r[3]=y*S+_*b+x*k+T*q,r[7]=y*A+_*P+x*U+T*at,r[11]=y*L+_*F+x*G+T*nt,r[15]=y*M+_*V+x*W+T*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*h-s*c*h-r*a*u+n*c*u+s*a*d-n*l*d)+v*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*f-r*l*f)+g*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*f-n*c*f)+m*(-s*a*f-e*l*h+e*a*u+s*o*h-n*o*u+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=h*g*c-v*u*c+v*l*d-a*g*d-h*l*m+a*u*m,_=p*u*c-f*g*c-p*l*d+o*g*d+f*l*m-o*u*m,x=f*v*c-p*h*c+p*a*d-o*v*d-f*a*m+o*h*m,T=p*h*l-f*v*l-p*a*u+o*v*u+f*a*g-o*h*g,S=e*y+n*_+s*x+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=y*A,t[1]=(v*u*r-h*g*r-v*s*d+n*g*d+h*s*m-n*u*m)*A,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*A,t[3]=(h*l*r-a*u*r-h*s*c+n*u*c+a*s*d-n*l*d)*A,t[4]=_*A,t[5]=(f*g*r-p*u*r+p*s*d-e*g*d-f*s*m+e*u*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*u*r-f*l*r+f*s*c-e*u*c-o*s*d+e*l*d)*A,t[8]=x*A,t[9]=(p*h*r-f*v*r-p*n*d+e*v*d+f*n*m-e*h*m)*A,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*A,t[11]=(f*a*r-o*h*r-f*n*c+e*h*c+o*n*d-e*a*d)*A,t[12]=T*A,t[13]=(f*v*s-p*h*s+p*n*u-e*v*u-f*n*g+e*h*g)*A,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*A,t[15]=(o*h*s-f*a*s+f*n*l-e*h*l-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,p=r*h,v=o*f,g=o*h,m=a*h,y=l*c,_=l*f,x=l*h,T=n.x,S=n.y,A=n.z;return s[0]=(1-(v+m))*T,s[1]=(d+x)*T,s[2]=(p-_)*T,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(u+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(p+_)*A,s[9]=(g-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ds.set(s[0],s[1],s[2]).length();const o=ds.set(s[4],s[5],s[6]).length(),a=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);const c=1/r,f=1/o,h=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=f,Zn.elements[5]*=f,Zn.elements[6]*=f,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ai,l=!1){const c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===vo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai,l=!1){const c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===ai)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===vo)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ds=new D,Zn=new ve,Zf=new D(0,0,0),Jf=new D(1,1,1),Ei=new D,Fr=new D,Cn=new D,gc=new ve,vc=new un;class Mn{constructor(t=0,e=0,n=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Gl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kf=0;const xc=new D,ps=new un,di=new ve,Or=new D,js=new D,$f=new D,Qf=new un,_c=new D(1,0,0),yc=new D(0,1,0),Mc=new D(0,0,1),wc={type:"added"},td={type:"removed"},ms={type:"childadded",child:null},Jo={type:"childremoved",child:null};class Ye extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new D,e=new Mn,n=new un,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new fe}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(Mc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(Mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Or.copy(t):Or.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(js,Or,this.up):di.lookAt(Or,js,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(di),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(td),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,$f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new D(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new D,pi=new D,Ko=new D,mi=new D,gs=new D,vs=new D,Sc=new D,$o=new D,Qo=new D,ta=new D,ea=new Ae,na=new Ae,ia=new Ae;class $n{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),pi.subVectors(n,e),Ko.subVectors(t,e);const o=Jn.dot(Jn),a=Jn.dot(pi),l=Jn.dot(Ko),c=pi.dot(pi),f=pi.dot(Ko),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(c*l-a*f)*u,p=(o*f-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(t,e),na.fromBufferAttribute(t,n),ia.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ea,r.x),o.addScaledVector(na,r.y),o.addScaledVector(ia,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),pi.subVectors(t,e),Jn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Jn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return $n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return $n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;gs.subVectors(s,n),vs.subVectors(r,n),$o.subVectors(t,n);const l=gs.dot($o),c=vs.dot($o);if(l<=0&&c<=0)return e.copy(n);Qo.subVectors(t,s);const f=gs.dot(Qo),h=vs.dot(Qo);if(f>=0&&h<=f)return e.copy(s);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(gs,o);ta.subVectors(t,r);const d=gs.dot(ta),p=vs.dot(ta);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(vs,a);const g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return Sc.subVectors(r,s),a=(h-f)/(h-f+(d-p)),e.copy(s).addScaledVector(Sc,a);const m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(gs,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},zr={h:0,s:0,l:0};function sa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class le{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Hl(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sa(o,r,t+1/3),this.g=sa(o,r,t),this.b=sa(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){const n=qh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return ye.workingToColorSpace(ln.copy(this),t),Math.round(me(ln.r*255,0,255))*65536+Math.round(me(ln.g*255,0,255))*256+Math.round(me(ln.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=In){ye.workingToColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(zr);const n=ur(Ti.h,zr.h,e),s=ur(Ti.s,zr.s,e),r=ur(Ti.l,zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new le;le.NAMES=qh;let ed=0;class Hi extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Rs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ua,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ei extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new D,kr=new gt;let nd=0;class pn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}}class Yh extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jh extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let id=0;const On=new ve,ra=new Ye,xs=new D,Rn=new ni,Zs=new ni,$e=new D;class Le extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wh(t)?jh:Yh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return ra.lookAt(t),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Rn.min,Zs.min),Rn.expandByPoint($e),$e.addVectors(Rn.max,Zs.max),Rn.expandByPoint($e)):(Rn.expandByPoint(Zs.min),Rn.expandByPoint(Zs.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)$e.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(t,c),$e.add(xs)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new D,l[L]=new D;const c=new D,f=new D,h=new D,u=new gt,d=new gt,p=new gt,v=new D,g=new D;function m(L,M,b){c.fromBufferAttribute(n,L),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),f.sub(c),h.sub(c),d.sub(u),p.sub(u);const P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(P),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(P),a[L].add(v),a[M].add(v),a[b].add(v),l[L].add(g),l[M].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,M=y.length;L<M;++L){const b=y[L],P=b.start,F=b.count;for(let V=P,k=P+F;V<k;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const _=new D,x=new D,T=new D,S=new D;function A(L){T.fromBufferAttribute(s,L),S.copy(T);const M=a[L];_.copy(M),_.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(S,M);const P=x.dot(l[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,P)}for(let L=0,M=y.length;L<M;++L){const b=y[L],P=b.start,F=b.count;for(let V=P,k=P+F;V<k;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,f=new D,h=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*f;for(let m=0;m<f;m++)u[p++]=c[d++]}return new pn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const r=t.morphAttributes;for(const c in r){const f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new ve,Wi=new Ro,Br=new Bi,Ec=new D,Hr=new D,Vr=new D,Gr=new D,oa=new D,Wr=new D,Tc=new D,Xr=new D;class oe extends Ye{constructor(t=new Le,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],h=r[l];f!==0&&(oa.fromBufferAttribute(h,t),o?Wr.addScaledVector(oa,f):Wr.addScaledVector(oa.sub(e),f))}e.add(Wr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Br.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Br,Ec)===null||Wi.origin.distanceToSquared(Ec)>(t.far-t.near)**2))&&(bc.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(bc),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,T=_;x<T;x+=3){const S=a.getX(x),A=a.getX(x+1),L=a.getX(x+2);s=qr(this,m,t,n,c,f,h,S,A,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=qr(this,o,t,n,c,f,h,y,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,T=_;x<T;x+=3){const S=x,A=x+1,L=x+2;s=qr(this,m,t,n,c,f,h,S,A,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=g,_=g+1,x=g+2;s=qr(this,o,t,n,c,f,h,y,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function sd(i,t,e,n,s,r,o,a){let l;if(t.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;Xr.copy(a),Xr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Xr);return c<e.near||c>e.far?null:{distance:c,point:Xr.clone(),object:i}}function qr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Hr),i.getVertexPosition(l,Vr),i.getVertexPosition(c,Gr);const f=sd(i,t,e,n,Hr,Vr,Gr,Tc);if(f){const h=new D;$n.getBarycoord(Tc,Hr,Vr,Gr,h),s&&(f.uv=$n.getInterpolatedAttribute(s,a,l,c,h,new gt)),r&&(f.uv1=$n.getInterpolatedAttribute(r,a,l,c,h,new gt)),o&&(f.normal=$n.getInterpolatedAttribute(o,a,l,c,h,new D),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new D,materialIndex:0};$n.getNormal(Hr,Vr,Gr,u.normal),f.face=u,f.barycoord=h}return f}class Mi extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(h,2));function p(v,g,m,y,_,x,T,S,A,L,M){const b=x/A,P=T/L,F=x/2,V=T/2,k=S/2,U=A+1,G=L+1;let W=0,q=0;const at=new D;for(let nt=0;nt<G;nt++){const bt=nt*P-V;for(let Dt=0;Dt<U;Dt++){const qt=Dt*b-F;at[v]=qt*y,at[g]=bt*_,at[m]=k,c.push(at.x,at.y,at.z),at[v]=0,at[g]=0,at[m]=S>0?1:-1,f.push(at.x,at.y,at.z),h.push(Dt/A),h.push(1-nt/L),W+=1}}for(let nt=0;nt<L;nt++)for(let bt=0;bt<A;bt++){const Dt=u+bt+U*nt,qt=u+bt+U*(nt+1),Kt=u+(bt+1)+U*(nt+1),te=u+(bt+1)+U*nt;l.push(Dt,qt,te),l.push(qt,Kt,te),q+=6}a.addGroup(d,q,M),d+=q,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){const t={};for(let e=0;e<i.length;e++){const n=ks(i[e]);for(const s in n)t[s]=n[s]}return t}function rd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const od={clone:ks,merge:yn};var ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Se extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jh extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new D,Ac=new gt,Cc=new gt;class En extends Jh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Cc),e.subVectors(Cc,Ac)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,ys=1;class Kh extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(_s,ys,t,e);s.layers=this.layers,this.add(s);const r=new En(_s,ys,t,e);r.layers=this.layers,this.add(r);const o=new En(_s,ys,t,e);o.layers=this.layers,this.add(o);const a=new En(_s,ys,t,e);a.layers=this.layers,this.add(a);const l=new En(_s,ys,t,e);l.layers=this.layers,this.add(l);const c=new En(_s,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class $h extends dn{constructor(t=[],e=Fs,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qh extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $h(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new Se({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Di});r.uniforms.tEquirect.value=e;const o=new oe(s,r),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=oi),new Kh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ne extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cd={type:"move"};class aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Wl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new le(t),this.density=e}clone(){return new Wl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ls extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tu extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Nn,f=Nn,h,u){super(null,o,a,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bs extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ms=new ve,Rc=new ve,Yr=[],Pc=new ni,hd=new ve,Js=new oe,Ks=new Bi;class Po extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),Pc.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),Ks.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Rc.multiplyMatrices(n,Ms),Js.matrixWorld=Rc,Js.raycast(t,Yr);for(let o=0,a=Yr.length;o<a;o++){const l=Yr[o];l.instanceId=r,l.object=this,e.push(l)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tu(new Float32Array(s*this.count),s,this.count,Ol,ti));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const la=new D,ud=new D,fd=new fe;class Ji{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=la.subVectors(n,e).cross(ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(la),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fd.getNormalMatrix(t),s=this.coplanarPoint(la).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new Bi,dd=new gt(.5,.5),jr=new D;class Xl{constructor(t=new Ji,e=new Ji,n=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],_=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,d-f,m-p,T-y).normalize(),s[1].setComponents(c+o,d+f,m+p,T+y).normalize(),s[2].setComponents(c+a,d+h,m+v,T+_).normalize(),s[3].setComponents(c-a,d-h,m-v,T-_).normalize(),n)s[4].setComponents(l,u,g,x).normalize(),s[5].setComponents(c-l,d-u,m-g,T-x).normalize();else if(s[4].setComponents(c-l,d-u,m-g,T-x).normalize(),e===ai)s[5].setComponents(c+l,d+u,m+g,T+x).normalize();else if(e===vo)s[5].setComponents(l,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=dd.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class eu extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lc=new ve,yl=new Ro,Zr=new Bi,Jr=new D;class wr extends Ye{constructor(t=new Le,e=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;Lc.copy(s).invert(),yl.copy(t.ray).applyMatrix4(Lc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,v=d;p<v;p++){const g=c.getX(p);Jr.fromBufferAttribute(h,g),Ic(Jr,g,l,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,v=d;p<v;p++)Jr.fromBufferAttribute(h,p),Ic(Jr,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ic(i,t,e,n,s,r,o){const a=yl.distanceSqToPoint(i);if(a<e){const l=new D;yl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class pd extends dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ql extends dn{constructor(t,e,n=Oi,s,r,o,a=Nn,l=Nn,c,f=xr,h=1){if(f!==xr&&f!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class nu extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Un extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],d=[];let p=0;const v=[],g=n/2;let m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new ae(h,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function y(){const x=new D,T=new D;let S=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const M=[],b=L/r,P=b*(e-t)+t;for(let F=0;F<=s;F++){const V=F/s,k=V*l+a,U=Math.sin(k),G=Math.cos(k);T.x=P*U,T.y=-b*n+g,T.z=P*G,h.push(T.x,T.y,T.z),x.set(U,A,G).normalize(),u.push(x.x,x.y,x.z),d.push(V,1-b),M.push(p++)}v.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){const b=v[M][L],P=v[M+1][L],F=v[M+1][L+1],V=v[M][L+1];(t>0||M!==0)&&(f.push(b,P,V),S+=3),(e>0||M!==r-1)&&(f.push(P,F,V),S+=3)}c.addGroup(m,S,0),m+=S}function _(x){const T=p,S=new gt,A=new D;let L=0;const M=x===!0?t:e,b=x===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),p++;const P=p;for(let F=0;F<=s;F++){const k=F/s*l+a,U=Math.cos(k),G=Math.sin(k);A.x=M*G,A.y=g*b,A.z=M*U,h.push(A.x,A.y,A.z),u.push(0,b,0),S.x=U*.5+.5,S.y=G*.5*b+.5,d.push(S.x,S.y),p++}for(let F=0;F<s;F++){const V=T+F,k=P+F;x===!0?f.push(k,k+1,V):f.push(k+1,k,V),L+=3}c.addGroup(m,L,x===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lo extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new D,x=new D,T=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],x),d(e[S+2],T),l(_,x,T,y)}function l(y,_,x,T){const S=T+1,A=[];for(let L=0;L<=S;L++){A[L]=[];const M=y.clone().lerp(x,L/S),b=_.clone().lerp(x,L/S),P=S-L;for(let F=0;F<=P;F++)F===0&&L===S?A[L][F]=M:A[L][F]=M.clone().lerp(b,F/P)}for(let L=0;L<S;L++)for(let M=0;M<2*(S-L)-1;M++){const b=Math.floor(M/2);M%2===0?(u(A[L][b+1]),u(A[L+1][b]),u(A[L][b])):(u(A[L][b+1]),u(A[L+1][b+1]),u(A[L+1][b]))}}function c(y){const _=new D;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function f(){const y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=g(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;o.push(x,1-T)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],T=o[y+4],S=Math.max(_,x,T),A=Math.min(_,x,T);S>.9&&A<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function p(){const y=new D,_=new D,x=new D,T=new D,S=new gt,A=new gt,L=new gt;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),S.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),T.copy(y).add(_).add(x).divideScalar(3);const P=g(T);v(S,b+0,y,P),v(A,b+2,_,P),v(L,b+4,x,P)}}function v(y,_,x,T){T<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lo(t.vertices,t.indices,t.radius,t.details)}}class ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const f=n[s],u=n[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,l=new ve;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Io extends ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class md extends Io{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Yl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Kr=new D,ca=new Yl,ha=new Yl,ua=new Yl;class ii extends ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Kr.subVectors(s[0],s[1]).add(s[0]),c=Kr);const h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),ca.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,v,g),ha.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,v,g),ua.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),ha.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),ua.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return n.set(ca.calc(l),ha.calc(l),ua.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function gd(i,t){const e=1-i;return e*e*t}function vd(i,t){return 2*(1-i)*i*t}function xd(i,t){return i*i*t}function fr(i,t,e,n){return gd(i,t)+vd(i,e)+xd(i,n)}function _d(i,t){const e=1-i;return e*e*e*t}function yd(i,t){const e=1-i;return 3*e*e*i*t}function Md(i,t){return 3*(1-i)*i*i*t}function wd(i,t){return i*i*i*t}function dr(i,t,e,n,s){return _d(i,t)+yd(i,e)+Md(i,n)+wd(i,s)}class iu extends ci{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sd extends ci{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y),dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class su extends ci{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bd extends ci{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends ci{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ou extends ci{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jl extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Dc(a,l.x,c.x,f.x,h.x),Dc(a,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var _o=Object.freeze({__proto__:null,ArcCurve:md,CatmullRomCurve3:ii,CubicBezierCurve:iu,CubicBezierCurve3:Sd,EllipseCurve:Io,LineCurve:su,LineCurve3:bd,QuadraticBezierCurve:ru,QuadraticBezierCurve3:ou,SplineCurve:jl});class Ed extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new _o[s.type]().fromJSON(s))}return this}}class Uc extends Ed{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new su(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ru(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new iu(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new jl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Io(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zl extends Uc{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Uc().fromJSON(s))}return this}}function Td(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=au(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ld(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let f=-1/0,h=-1/0;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>f&&(f=d),p>h&&(h=p)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return Sr(r,o,e,a,l,c,0),o}function au(i,t,e,n,s){let r;if(s===Vd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Nc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Nc(o/n|0,i[o],i[o+1],r);return r&&Hs(r,r.next)&&(Er(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hs(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Fd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Cd(i,n,s,r):Ad(i)){t.push(l.i,i.i,c.i),Er(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Rd(is(i),t),Sr(i,t,e,n,s,r,2)):o===2&&Pd(i,t,e,n,s,r):Sr(is(i),t,e,n,s,r,1);break}}}function Ad(i){const t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),h=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&nr(s,a,r,l,o,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(f,h,u),v=Math.max(a,l,c),g=Math.max(f,h,u),m=Ml(d,p,t,e,n),y=Ml(v,g,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&nr(a,f,l,h,c,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&nr(a,f,l,h,c,u,x.x,x.y)&&Ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&nr(a,f,l,h,c,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&nr(a,f,l,h,c,u,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Rd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Hs(n,s)&&cu(n,e,e.next,s)&&br(n,s)&&br(s,n)&&(t.push(n.i,e.i,s.i),Er(e),Er(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function Pd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kd(o,a)){let l=hu(o,a);o=is(o,o.next),l=is(l,l.next),Sr(o,t,e,n,s,r,0),Sr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ld(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=au(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(zd(c))}s.sort(Id);for(let r=0;r<s.length;r++)e=Dd(s[r],e);return e}function Id(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dd(i,t){const e=Ud(i,t);if(!e)return t;const n=hu(e,i);return is(n,n.next),is(e,e.next)}function Ud(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Hs(i,e))return e;do{if(Hs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);br(e,i)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&Nd(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function Nd(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function Fd(i,t,e,n){let s=i;do s.z===0&&(s.z=Ml(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Od(s)}function Od(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ml(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function nr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&lu(i,t,e,n,s,r,o,a)}function kd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bd(i,t)&&(br(i,t)&&br(t,i)&&Hd(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Hs(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hs(i,t){return i.x===t.x&&i.y===t.y}function cu(i,t,e,n){const s=Qr(Ve(i,t,e)),r=Qr(Ve(i,t,n)),o=Qr(Ve(e,n,i)),a=Qr(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&$r(i,e,t)||r===0&&$r(i,n,t)||o===0&&$r(e,i,n)||a===0&&$r(e,t,n))}function $r(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qr(i){return i>0?1:i<0?-1:0}function Bd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function br(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Hd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hu(i,t){const e=wl(i.i,i.x,i.y),n=wl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nc(i,t,e,n){const s=wl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Gd{static triangulate(t,e,n=2){return Td(t,e,n)}}class Ts{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ts.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Fc(t),Oc(n,t);let o=t.length;e.forEach(Fc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Oc(n,e[l]);const a=Gd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Fc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Oc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Do extends Le{constructor(t=new Zl([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Wd;let _,x=!1,T,S,A,L;m&&(_=m.getSpacedPoints(f),x=!0,u=!1,T=m.computeFrenetFrames(f,!1),S=new D,A=new D,L=new D),u||(g=0,d=0,p=0,v=0);const M=a.extractPoints(c);let b=M.shape;const P=M.holes;if(!Ts.isClockWise(b)){b=b.reverse();for(let dt=0,Z=P.length;dt<Z;dt++){const tt=P[dt];Ts.isClockWise(tt)&&(P[dt]=tt.reverse())}}function V(dt){const tt=10000000000000001e-36;let Q=dt[0];for(let Et=1;Et<=dt.length;Et++){const ht=Et%dt.length,pt=dt[ht],zt=pt.x-Q.x,Xt=pt.y-Q.y,C=zt*zt+Xt*Xt,w=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(Q.x),Math.abs(Q.y)),B=tt*w*w;if(C<=B){dt.splice(ht,1),Et--;continue}Q=pt}}V(b),P.forEach(V);const k=P.length,U=b;for(let dt=0;dt<k;dt++){const Z=P[dt];b=b.concat(Z)}function G(dt,Z,tt){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(Z,tt)}const W=b.length;function q(dt,Z,tt){let Q,Et,ht;const pt=dt.x-Z.x,zt=dt.y-Z.y,Xt=tt.x-dt.x,C=tt.y-dt.y,w=pt*pt+zt*zt,B=pt*C-zt*Xt;if(Math.abs(B)>Number.EPSILON){const $=Math.sqrt(w),ut=Math.sqrt(Xt*Xt+C*C),et=Z.x-zt/$,At=Z.y+pt/$,mt=tt.x-C/ut,Ut=tt.y+Xt/ut,It=((mt-et)*C-(Ut-At)*Xt)/(pt*C-zt*Xt);Q=et+pt*It-dt.x,Et=At+zt*It-dt.y;const lt=Q*Q+Et*Et;if(lt<=2)return new gt(Q,Et);ht=Math.sqrt(lt/2)}else{let $=!1;pt>Number.EPSILON?Xt>Number.EPSILON&&($=!0):pt<-Number.EPSILON?Xt<-Number.EPSILON&&($=!0):Math.sign(zt)===Math.sign(C)&&($=!0),$?(Q=-zt,Et=pt,ht=Math.sqrt(w)):(Q=pt,Et=zt,ht=Math.sqrt(w/2))}return new gt(Q/ht,Et/ht)}const at=[];for(let dt=0,Z=U.length,tt=Z-1,Q=dt+1;dt<Z;dt++,tt++,Q++)tt===Z&&(tt=0),Q===Z&&(Q=0),at[dt]=q(U[dt],U[tt],U[Q]);const nt=[];let bt,Dt=at.concat();for(let dt=0,Z=k;dt<Z;dt++){const tt=P[dt];bt=[];for(let Q=0,Et=tt.length,ht=Et-1,pt=Q+1;Q<Et;Q++,ht++,pt++)ht===Et&&(ht=0),pt===Et&&(pt=0),bt[Q]=q(tt[Q],tt[ht],tt[pt]);nt.push(bt),Dt=Dt.concat(bt)}let qt;if(g===0)qt=Ts.triangulateShape(U,P);else{const dt=[],Z=[];for(let tt=0;tt<g;tt++){const Q=tt/g,Et=d*Math.cos(Q*Math.PI/2),ht=p*Math.sin(Q*Math.PI/2)+v;for(let pt=0,zt=U.length;pt<zt;pt++){const Xt=G(U[pt],at[pt],ht);Vt(Xt.x,Xt.y,-Et),Q===0&&dt.push(Xt)}for(let pt=0,zt=k;pt<zt;pt++){const Xt=P[pt];bt=nt[pt];const C=[];for(let w=0,B=Xt.length;w<B;w++){const $=G(Xt[w],bt[w],ht);Vt($.x,$.y,-Et),Q===0&&C.push($)}Q===0&&Z.push(C)}}qt=Ts.triangulateShape(dt,Z)}const Kt=qt.length,te=p+v;for(let dt=0;dt<W;dt++){const Z=u?G(b[dt],Dt[dt],te):b[dt];x?(A.copy(T.normals[0]).multiplyScalar(Z.x),S.copy(T.binormals[0]).multiplyScalar(Z.y),L.copy(_[0]).add(A).add(S),Vt(L.x,L.y,L.z)):Vt(Z.x,Z.y,0)}for(let dt=1;dt<=f;dt++)for(let Z=0;Z<W;Z++){const tt=u?G(b[Z],Dt[Z],te):b[Z];x?(A.copy(T.normals[dt]).multiplyScalar(tt.x),S.copy(T.binormals[dt]).multiplyScalar(tt.y),L.copy(_[dt]).add(A).add(S),Vt(L.x,L.y,L.z)):Vt(tt.x,tt.y,h/f*dt)}for(let dt=g-1;dt>=0;dt--){const Z=dt/g,tt=d*Math.cos(Z*Math.PI/2),Q=p*Math.sin(Z*Math.PI/2)+v;for(let Et=0,ht=U.length;Et<ht;Et++){const pt=G(U[Et],at[Et],Q);Vt(pt.x,pt.y,h+tt)}for(let Et=0,ht=P.length;Et<ht;Et++){const pt=P[Et];bt=nt[Et];for(let zt=0,Xt=pt.length;zt<Xt;zt++){const C=G(pt[zt],bt[zt],Q);x?Vt(C.x,C.y+_[f-1].y,_[f-1].x+tt):Vt(C.x,C.y,h+tt)}}}X(),rt();function X(){const dt=s.length/3;if(u){let Z=0,tt=W*Z;for(let Q=0;Q<Kt;Q++){const Et=qt[Q];Rt(Et[2]+tt,Et[1]+tt,Et[0]+tt)}Z=f+g*2,tt=W*Z;for(let Q=0;Q<Kt;Q++){const Et=qt[Q];Rt(Et[0]+tt,Et[1]+tt,Et[2]+tt)}}else{for(let Z=0;Z<Kt;Z++){const tt=qt[Z];Rt(tt[2],tt[1],tt[0])}for(let Z=0;Z<Kt;Z++){const tt=qt[Z];Rt(tt[0]+W*f,tt[1]+W*f,tt[2]+W*f)}}n.addGroup(dt,s.length/3-dt,0)}function rt(){const dt=s.length/3;let Z=0;wt(U,Z),Z+=U.length;for(let tt=0,Q=P.length;tt<Q;tt++){const Et=P[tt];wt(Et,Z),Z+=Et.length}n.addGroup(dt,s.length/3-dt,1)}function wt(dt,Z){let tt=dt.length;for(;--tt>=0;){const Q=tt;let Et=tt-1;Et<0&&(Et=dt.length-1);for(let ht=0,pt=f+g*2;ht<pt;ht++){const zt=W*ht,Xt=W*(ht+1),C=Z+Q+zt,w=Z+Et+zt,B=Z+Et+Xt,$=Z+Q+Xt;Pt(C,w,B,$)}}}function Vt(dt,Z,tt){l.push(dt),l.push(Z),l.push(tt)}function Rt(dt,Z,tt){ge(dt),ge(Z),ge(tt);const Q=s.length/3,Et=y.generateTopUV(n,s,Q-3,Q-2,Q-1);I(Et[0]),I(Et[1]),I(Et[2])}function Pt(dt,Z,tt,Q){ge(dt),ge(Z),ge(Q),ge(Z),ge(tt),ge(Q);const Et=s.length/3,ht=y.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);I(ht[0]),I(ht[1]),I(ht[3]),I(ht[1]),I(ht[2]),I(ht[3])}function ge(dt){s.push(l[dt*3+0]),s.push(l[dt*3+1]),s.push(l[dt*3+2])}function I(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _o[s.type]().fromJSON(s)),new Do(n,t.options)}}const Wd={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],h=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-h),new gt(u,1-p),new gt(v,1-m)]:[new gt(a,1-l),new gt(f,1-h),new gt(d,1-p),new gt(g,1-m)]}};function Xd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Vn extends Lo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vn(t.radius,t.detail)}}class Ws extends Le{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],f=1/e,h=new D,u=new gt,d=new D,p=new D,v=new D;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){const _=n+y*f*s,x=Math.sin(_),T=Math.cos(_);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*x,h.y=t[S].y,h.z=t[S].x*T,o.push(h.x,h.y,h.z),u.x=y/e,u.y=S/(t.length-1),a.push(u.x,u.y);const A=l[3*S+0]*x,L=l[3*S+1],M=l[3*S+0]*T;c.push(A,L,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,T=x,S=x+t.length,A=x+t.length+1,L=x+1;r.push(T,S,L),r.push(A,L,S)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.points,t.segments,t.phiStart,t.phiLength)}}class Rr extends Lo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rr(t.radius,t.detail)}}class je extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,h=t/a,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<f;m++){const y=m*u-o;for(let _=0;_<c;_++){const x=_*h-r;p.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const _=y+c*m,x=y+c*(m+1),T=y+1+c*(m+1),S=y+1+c*m;d.push(_,x,S),d.push(x,T,S)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.widthSegments,t.heightSegments)}}class yi extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new D,u=new D,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],_=m/n;let x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const S=T/e;h.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(S+x,1-_),y.push(c++)}f.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const _=f[m][y+1],x=f[m][y],T=f[m+1][y],S=f[m+1][y+1];(m!==0||o>0)&&d.push(_,x,S),(m!==n-1||l<Math.PI)&&d.push(x,T,S)}this.setIndex(d),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dn extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],f=new D,h=new D,u=new D;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(v,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class rs extends Le{constructor(t=new ou(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new gt;let f=new D;const h=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ae(h,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){f=t.getPointAt(_/e,f);const x=o.normals[_],T=o.binormals[_];for(let S=0;S<=s;S++){const A=S/s*Math.PI*2,L=Math.sin(A),M=-Math.cos(A);l.x=M*x.x+L*T.x,l.y=M*x.y+L*T.y,l.z=M*x.z+L*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){const T=(s+1)*(_-1)+(x-1),S=(s+1)*_+(x-1),A=(s+1)*_+x,L=(s+1)*(_-1)+x;p.push(T,S,L),p.push(S,A,L)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new rs(new _o[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Hn extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uu extends Hi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new le(16777215),this.specular=new le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yo extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qd extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yd extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Jl extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class fu extends Jl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const fa=new ve,zc=new D,kc=new D;class du{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(zc),kc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kc),e.updateMatrixWorld(),fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Bc=new ve,$s=new D,da=new D;class jd extends du{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),da.copy(n.position),da.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(da),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),Bc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc,n.coordinateSystem,n.reversedDepth)}}class Hc extends Jl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Kl extends Jh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zd extends du{constructor(){super(new Kl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mo extends Jl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Zd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pu extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Jd extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Vc=new ve;class Kd{constructor(t,e,n=0,s=1/0){this.ray=new Ro(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(t,e=!0,n=[]){return Sl(t,this,n,e),n.sort(Gc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sl(t[s],this,n,e);return n.sort(Gc),n}}function Gc(i,t){return i.distance-t.distance}function Sl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Sl(r[o],t,e,!0)}}function Wc(i,t,e,n){const s=$d(n);switch(e){case Bh:return i*t;case Ol:return i*t/s.components*s.byteLength;case zl:return i*t/s.components*s.byteLength;case Vh:return i*t*2/s.components*s.byteLength;case kl:return i*t*2/s.components*s.byteLength;case Hh:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case Bl:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Za:return Math.max(i,16)*Math.max(t,8)/4;case qa:case ja:return Math.max(i,8)*Math.max(t,8)/2;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $d(i){switch(i){case li:case Fh:return{byteLength:1,components:1};case gr:case Oh:case Cr:return{byteLength:2,components:1};case Nl:case Fl:return{byteLength:2,components:4};case Oi:case Ul:case ti:return{byteLength:4,components:1};case zh:case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);function mu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qd(i){const t=new WeakMap;function e(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const f=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){const p=h[u],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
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
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ep=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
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
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,Qp=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,am=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,vm=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,Em=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Am=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Lm=`uniform float rotation;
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
}`,Im=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:tp,alphahash_pars_fragment:ep,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:op,aomap_pars_fragment:ap,batching_pars_vertex:lp,batching_vertex:cp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:fp,iridescence_fragment:dp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:vp,clipping_planes_vertex:xp,color_fragment:_p,color_pars_fragment:yp,color_pars_vertex:Mp,color_vertex:wp,common:Sp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ap,emissivemap_fragment:Cp,emissivemap_pars_fragment:Rp,colorspace_fragment:Pp,colorspace_pars_fragment:Lp,envmap_fragment:Ip,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Up,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:Fp,fog_vertex:Op,fog_pars_vertex:zp,fog_fragment:kp,fog_pars_fragment:Bp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:jp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Jp,lights_physical_fragment:Kp,lights_physical_pars_fragment:$p,lights_fragment_begin:Qp,lights_fragment_maps:t0,lights_fragment_end:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:o0,map_pars_fragment:a0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:f0,morphcolor_vertex:d0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:v0,normal_fragment_maps:x0,normal_pars_fragment:_0,normal_pars_vertex:y0,normal_vertex:M0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:C0,premultiplied_alpha_fragment:R0,project_vertex:P0,dithering_fragment:L0,dithering_pars_fragment:I0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:F0,shadowmap_vertex:O0,shadowmask_pars_fragment:z0,skinbase_vertex:k0,skinning_pars_vertex:B0,skinning_vertex:H0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:W0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:Y0,transmission_pars_fragment:j0,uv_pars_fragment:Z0,uv_pars_vertex:J0,uv_vertex:K0,worldpos_vertex:$0,background_vert:Q0,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:om,distanceRGBA_vert:am,distanceRGBA_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:dm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:vm,meshmatcap_frag:xm,meshnormal_vert:_m,meshnormal_frag:ym,meshphong_vert:Mm,meshphong_frag:wm,meshphysical_vert:Sm,meshphysical_frag:bm,meshtoon_vert:Em,meshtoon_frag:Tm,points_vert:Am,points_frag:Cm,shadow_vert:Rm,shadow_frag:Pm,sprite_vert:Lm,sprite_frag:Im},Lt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ri={basic:{uniforms:yn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:yn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:yn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:yn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:yn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:yn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:yn([Lt.points,Lt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:yn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:yn([Lt.common,Lt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:yn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:yn([Lt.sprite,Lt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:yn([Lt.common,Lt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:yn([Lt.lights,Lt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};ri.physical={uniforms:yn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const to={r:0,b:0,g:0},qi=new Mn,Dm=new ve;function Um(i,t,e,n,s,r,o){const a=new le(0);let l=r===!0?0:1,c,f,h=null,u=0,d=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const T=p(_);T===null?m(a,l):T&&T.isColor&&(m(T,1),x=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){const T=p(x);T&&(T.isCubeTexture||T.mapping===Ao)?(f===void 0&&(f=new oe(new Mi(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:ks(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),qi.copy(x.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(qi)),f.material.toneMapped=ye.getTransfer(T.colorSpace)!==Te,(h!==T||u!==T.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new oe(new je(2,2),new Se({name:"BackgroundMaterial",uniforms:ks(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ye.getTransfer(T.colorSpace)!==Te,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(to,Zh(i)),n.buffers.color.setClear(to.r,to.g,to.b,x,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:g,dispose:y}}function Nm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(b,P,F,V,k){let U=!1;const G=h(V,F,P);r!==G&&(r=G,c(r.object)),U=d(b,V,F,k),U&&p(b,V,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(b,P,F,V),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function h(b,P,F){const V=F.wireframe===!0;let k=n[b.id];k===void 0&&(k={},n[b.id]=k);let U=k[P.id];U===void 0&&(U={},k[P.id]=U);let G=U[V];return G===void 0&&(G=u(l()),U[V]=G),G}function u(b){const P=[],F=[],V=[];for(let k=0;k<e;k++)P[k]=0,F[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,P,F,V){const k=r.attributes,U=P.attributes;let G=0;const W=F.getAttributes();for(const q in W)if(W[q].location>=0){const nt=k[q];let bt=U[q];if(bt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor)),nt===void 0||nt.attribute!==bt||bt&&nt.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==V}function p(b,P,F,V){const k={},U=P.attributes;let G=0;const W=F.getAttributes();for(const q in W)if(W[q].location>=0){let nt=U[q];nt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor));const bt={};bt.attribute=nt,nt&&nt.data&&(bt.data=nt.data),k[q]=bt,G++}r.attributes=k,r.attributesNum=G,r.index=V}function v(){const b=r.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function g(b){m(b,0)}function m(b,P){const F=r.newAttributes,V=r.enabledAttributes,k=r.attributeDivisors;F[b]=1,V[b]===0&&(i.enableVertexAttribArray(b),V[b]=1),k[b]!==P&&(i.vertexAttribDivisor(b,P),k[b]=P)}function y(){const b=r.newAttributes,P=r.enabledAttributes;for(let F=0,V=P.length;F<V;F++)P[F]!==b[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function _(b,P,F,V,k,U,G){G===!0?i.vertexAttribIPointer(b,P,F,k,U):i.vertexAttribPointer(b,P,F,V,k,U)}function x(b,P,F,V){v();const k=V.attributes,U=F.getAttributes(),G=P.defaultAttributeValues;for(const W in U){const q=U[W];if(q.location>=0){let at=k[W];if(at===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),at!==void 0){const nt=at.normalized,bt=at.itemSize,Dt=t.get(at);if(Dt===void 0)continue;const qt=Dt.buffer,Kt=Dt.type,te=Dt.bytesPerElement,X=Kt===i.INT||Kt===i.UNSIGNED_INT||at.gpuType===Ul;if(at.isInterleavedBufferAttribute){const rt=at.data,wt=rt.stride,Vt=at.offset;if(rt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<q.locationSize;Rt++)m(q.location+Rt,rt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<q.locationSize;Rt++)g(q.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Rt=0;Rt<q.locationSize;Rt++)_(q.location+Rt,bt/q.locationSize,Kt,nt,wt*te,(Vt+bt/q.locationSize*Rt)*te,X)}else{if(at.isInstancedBufferAttribute){for(let rt=0;rt<q.locationSize;rt++)m(q.location+rt,at.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let rt=0;rt<q.locationSize;rt++)g(q.location+rt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let rt=0;rt<q.locationSize;rt++)_(q.location+rt,bt/q.locationSize,Kt,nt,bt*te,bt/q.locationSize*rt*te,X)}}else if(G!==void 0){const nt=G[W];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(q.location,nt);break;case 3:i.vertexAttrib3fv(q.location,nt);break;case 4:i.vertexAttrib4fv(q.location,nt);break;default:i.vertexAttrib1fv(q.location,nt)}}}}y()}function T(){L();for(const b in n){const P=n[b];for(const F in P){const V=P[F];for(const k in V)f(V[k].object),delete V[k];delete P[F]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const F in P){const V=P[F];for(const k in V)f(V[k].object),delete V[k];delete P[F]}delete n[b.id]}function A(b){for(const P in n){const F=n[P];if(F[b.id]===void 0)continue;const V=F[b.id];for(const k in V)f(V[k].object),delete V[k];delete F[b.id]}}function L(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Fm(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,h){h!==0&&(i.drawArraysInstanced(n,c,f,h),e.update(f,n,h))}function a(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];e.update(d,n,1)}function l(c,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=f[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Om(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==li&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ti&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:S}}function zm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ji,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{const y=r?0:n,_=y*4;let x=m.clippingState||null;l.value=x,x=f(p,u,_,d);for(let T=0;T!==_;++T)x[T]=e[T];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function km(i){let t=new WeakMap;function e(o,a){return a===Va?o.mapping=Fs:a===Ga&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Va||a===Ga)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Qh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const As=4,Xc=[.125,.215,.35,.446,.526,.582],Qi=20,pa=new Kl,qc=new le;let ma=null,ga=0,va=0,xa=!1;const Ki=(1+Math.sqrt(5))/2,ws=1/Ki,Yc=[new D(-Ki,ws,0),new D(Ki,ws,0),new D(-ws,0,Ki),new D(ws,0,Ki),new D(0,Ki,-ws),new D(0,Ki,ws),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Bm=new D;class jc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Bm}=r;ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ma,ga,va),this._renderer.xr.enabled=xa,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Cr,format:Gn,colorSpace:zs,depthBuffer:!1},s=Zc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Vm(r,t,e)}return s}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,pa)}_sceneToCubeUV(t,e,n,s,r){const l=new En(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(qc),h.toneMapping=Ui,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new ei({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new oe(new Mi,v);let m=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,m=!0):(v.color.copy(qc),m=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[_]));const T=this._cubeSize;eo(s,x*T,_>2?T:0,T,T),h.setRenderTarget(s),m&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Fs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;eo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,pa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yc[(s-r-1)%Yc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new oe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Qi-1),v=r/p,g=isFinite(r)?1+Math.floor(f*v):Qi;g>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qi}`);const m=[];let y=0;for(let A=0;A<Qi;++A){const L=A/v,M=Math.exp(-L*L/2);m.push(M),A===0?y+=M:A<g&&(y+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;const x=this._sizeLods[s],T=3*x*(s>_-As?s-_+As:0),S=4*(this._cubeSize-x);eo(e,T,S,3*x,2*x),l.setRenderTarget(e),l.render(h,pa)}}function Hm(i){const t=[],e=[],n=[];let s=i;const r=i-As+1+Xc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-As?l=Xc[o-i+As-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),_=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let S=0;S<d;S++){const A=S%3*2/3-1,L=S>2?0:-1,M=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(M,v*p*S),_.set(u,g*p*S);const b=[S,S,S,S,S,S];x.set(b,m*p*S)}const T=new Le;T.setAttribute("position",new pn(y,v)),T.setAttribute("uv",new pn(_,g)),T.setAttribute("faceIndex",new pn(x,m)),t.push(T),s>As&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zc(i,t,e){const n=new zi(i,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vm(i,t,e){const n=new Float32Array(Qi),s=new D(0,1,0);return new Se({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Jc(){return new Se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Kc(){return new Se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function $l(){return`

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
	`}function Gm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Va||l===Ga,f=l===Fs||l===Os;if(c||f){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new jc(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new jc(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xm(i,t,e,n){const s={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(h){const u=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const T=y[_+0],S=y[_+1],A=y[_+2];u.push(T,S,S,A,A,T)}}else if(p!==void 0){const y=p.array;v=p.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const T=_+0,S=_+1,A=_+2;u.push(T,S,S,A,A,T)}}else return;const g=new(Wh(u)?jh:Yh)(u,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function qm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function f(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function h(u,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jm(i,t,e){const n=new WeakMap,s=new Ae;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let b=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let T=a.attributes.position.count*x,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*S*4*h),L=new Xh(A,T,S,h);L.type=ti,L.needsUpdate=!0;const M=x*4;for(let P=0;P<h;P++){const F=m[P],V=y[P],k=_[P],U=T*S*4*P;for(let G=0;G<F.count;G++){const W=G*M;p===!0&&(s.fromBufferAttribute(F,G),A[U+W+0]=s.x,A[U+W+1]=s.y,A[U+W+2]=s.z,A[U+W+3]=0),v===!0&&(s.fromBufferAttribute(V,G),A[U+W+4]=s.x,A[U+W+5]=s.y,A[U+W+6]=s.z,A[U+W+7]=0),g===!0&&(s.fromBufferAttribute(k,G),A[U+W+8]=s.x,A[U+W+9]=s.y,A[U+W+10]=s.z,A[U+W+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:L,size:new gt(T,S)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Zm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const gu=new dn,$c=new ql(1,1),vu=new Xh,xu=new Yf,_u=new $h,Qc=[],th=[],eh=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function Xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uo(i,t){let e=th[t];e===void 0&&(e=new Int32Array(t),th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function tg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),Je(e,n)}}function eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),Je(e,n)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),Je(e,n)}}function ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($c.compareFunction=Gh,r=$c):r=gu,e.setTexture2D(t||r,s)}function fg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xu,s)}function dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_u,s)}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vu,s)}function mg(i){switch(i){case 5126:return Jm;case 35664:return Km;case 35665:return $m;case 35666:return Qm;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return ag;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,t){i.uniform1fv(this.addr,t)}function vg(i,t){const e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function xg(i,t){const e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function _g(i,t){const e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function yg(i,t){const e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mg(i,t){const e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wg(i,t){const e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sg(i,t){i.uniform1iv(this.addr,t)}function bg(i,t){i.uniform2iv(this.addr,t)}function Eg(i,t){i.uniform3iv(this.addr,t)}function Tg(i,t){i.uniform4iv(this.addr,t)}function Ag(i,t){i.uniform1uiv(this.addr,t)}function Cg(i,t){i.uniform2uiv(this.addr,t)}function Rg(i,t){i.uniform3uiv(this.addr,t)}function Pg(i,t){i.uniform4uiv(this.addr,t)}function Lg(i,t,e){const n=this.cache,s=t.length,r=Uo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gu,r[o])}function Ig(i,t,e){const n=this.cache,s=t.length,r=Uo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xu,r[o])}function Dg(i,t,e){const n=this.cache,s=t.length,r=Uo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_u,r[o])}function Ug(i,t,e){const n=this.cache,s=t.length,r=Uo(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vu,r[o])}function Ng(i){switch(i){case 5126:return gg;case 35664:return vg;case 35665:return xg;case 35666:return _g;case 35674:return yg;case 35675:return Mg;case 35676:return wg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return Eg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Cg;case 36295:return Rg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ug}}class Fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}}class Og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ng(e.type)}}class zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const _a=/(\w+)(\])?(\[|\.)?/g;function sh(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){const n=i.name,s=n.length;for(_a.lastIndex=0;;){const r=_a.exec(n),o=_a.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sh(e,c===void 0?new Fg(a,i,t):new Og(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new zg(a),sh(e,h)),e=h}}}class fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function rh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Bg=37297;let Hg=0;function Vg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const oh=new fe;function Gg(i){ye._getMatrix(oh,ye.workingColorSpace,i);const t=`mat3( ${oh.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ah(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vg(i.getShaderSource(t),a)}else return r}function Wg(i,t){const e=Gg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xg(i,t){let e;switch(t){case of:e="Linear";break;case af:e="Reinhard";break;case lf:e="Cineon";break;case cf:e="ACESFilmic";break;case uf:e="AgX";break;case ff:e="Neutral";break;case hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const no=new D;function qg(){ye.getLuminanceCoefficients(no);const i=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function jg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ir(i){return i!==""}function lh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(Jg,$g)}const Kg=new Map;function $g(i,t){let e=de[t];if(e===void 0){const n=Kg.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bl(e)}const Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(Qg,t1)}function t1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function e1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function n1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function s1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case To:t="ENVMAP_BLENDING_MULTIPLY";break;case sf:t="ENVMAP_BLENDING_MIX";break;case rf:t="ENVMAP_BLENDING_ADD";break}return t}function r1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function o1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=e1(e),c=n1(e),f=i1(e),h=s1(e),u=r1(e),d=Yg(e),p=jg(r),v=s.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ir).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ir).join(`
`),m.length>0&&(m+=`
`)):(g=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),m=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?de.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),o=bl(o),o=lh(o,e),o=ch(o,e),a=bl(a),a=lh(a,e),a=ch(a,e),o=hh(o),a=hh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=y+g+o,x=y+m+a,T=rh(s,s.VERTEX_SHADER,_),S=rh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(S)||"",U=F.trim(),G=V.trim(),W=k.trim();let q=!0,at=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,S);else{const nt=ah(s,T,"vertex"),bt=ah(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+nt+`
`+bt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(G===""||W==="")&&(at=!1);at&&(P.diagnostics={runnable:q,programLog:U,vertexShader:{log:G,prefix:g},fragmentShader:{log:W,prefix:m}})}s.deleteShader(T),s.deleteShader(S),L=new fo(s,v),M=Zg(s,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Bg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}let a1=0;class l1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new c1(t),e.set(t,n)),n}}class c1{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}}function h1(i,t,e,n,s,r,o){const a=new Gl,l=new l1,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,P,F,V){const k=F.fog,U=V.geometry,G=M.isMeshStandardMaterial?F.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),q=W&&W.mapping===Ao?W.image.height:null,at=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const nt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,bt=nt!==void 0?nt.length:0;let Dt=0;U.morphAttributes.position!==void 0&&(Dt=1),U.morphAttributes.normal!==void 0&&(Dt=2),U.morphAttributes.color!==void 0&&(Dt=3);let qt,Kt,te,X;if(at){const ee=ri[at];qt=ee.vertexShader,Kt=ee.fragmentShader}else qt=M.vertexShader,Kt=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);const rt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Vt=V.isInstancedMesh===!0,Rt=V.isBatchedMesh===!0,Pt=!!M.map,ge=!!M.matcap,I=!!W,dt=!!M.aoMap,Z=!!M.lightMap,tt=!!M.bumpMap,Q=!!M.normalMap,Et=!!M.displacementMap,ht=!!M.emissiveMap,pt=!!M.metalnessMap,zt=!!M.roughnessMap,Xt=M.anisotropy>0,C=M.clearcoat>0,w=M.dispersion>0,B=M.iridescence>0,$=M.sheen>0,ut=M.transmission>0,et=Xt&&!!M.anisotropyMap,At=C&&!!M.clearcoatMap,mt=C&&!!M.clearcoatNormalMap,Ut=C&&!!M.clearcoatRoughnessMap,It=B&&!!M.iridescenceMap,lt=B&&!!M.iridescenceThicknessMap,Tt=$&&!!M.sheenColorMap,Gt=$&&!!M.sheenRoughnessMap,Mt=!!M.specularMap,_t=!!M.specularColorMap,kt=!!M.specularIntensityMap,N=ut&&!!M.transmissionMap,ft=ut&&!!M.thicknessMap,vt=!!M.gradientMap,Nt=!!M.alphaMap,xt=M.alphaTest>0,st=!!M.alphaHash,Bt=!!M.extensions;let jt=Ui;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(jt=i.toneMapping);const re={shaderID:at,shaderType:M.type,shaderName:M.name,vertexShader:qt,fragmentShader:Kt,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&V._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&V.instanceColor!==null,instancingMorph:Vt&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:zs,alphaToCoverage:!!M.alphaToCoverage,map:Pt,matcap:ge,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:q,aoMap:dt,lightMap:Z,bumpMap:tt,normalMap:Q,displacementMap:u&&Et,emissiveMap:ht,normalMapObjectSpace:Q&&M.normalMapType===gf,normalMapTangentSpace:Q&&M.normalMapType===Co,metalnessMap:pt,roughnessMap:zt,anisotropy:Xt,anisotropyMap:et,clearcoat:C,clearcoatMap:At,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ut,dispersion:w,iridescence:B,iridescenceMap:It,iridescenceThicknessMap:lt,sheen:$,sheenColorMap:Tt,sheenRoughnessMap:Gt,specularMap:Mt,specularColorMap:_t,specularIntensityMap:kt,transmission:ut,transmissionMap:N,thicknessMap:ft,gradientMap:vt,opaque:M.transparent===!1&&M.blending===Rs&&M.alphaToCoverage===!1,alphaMap:Nt,alphaTest:xt,alphaHash:st,combine:M.combine,mapUv:Pt&&v(M.map.channel),aoMapUv:dt&&v(M.aoMap.channel),lightMapUv:Z&&v(M.lightMap.channel),bumpMapUv:tt&&v(M.bumpMap.channel),normalMapUv:Q&&v(M.normalMap.channel),displacementMapUv:Et&&v(M.displacementMap.channel),emissiveMapUv:ht&&v(M.emissiveMap.channel),metalnessMapUv:pt&&v(M.metalnessMap.channel),roughnessMapUv:zt&&v(M.roughnessMap.channel),anisotropyMapUv:et&&v(M.anisotropyMap.channel),clearcoatMapUv:At&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&v(M.sheenRoughnessMap.channel),specularMapUv:Mt&&v(M.specularMap.channel),specularColorMapUv:_t&&v(M.specularColorMap.channel),specularIntensityMapUv:kt&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:ft&&v(M.thicknessMap.channel),alphaMapUv:Nt&&v(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Q||Xt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!U.attributes.uv&&(Pt||Nt),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:wt,skinning:V.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:Pt&&M.map.isVideoTexture===!0&&ye.getTransfer(M.map.colorSpace)===Te,decodeVideoTextureEmissive:ht&&M.emissiveMap.isVideoTexture===!0&&ye.getTransfer(M.emissiveMap.colorSpace)===Te,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ze,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function m(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const b=p[M.type];let P;if(b){const F=ri[b];P=od.clone(F.uniforms)}else P=M.uniforms;return P}function T(M,b){let P;for(let F=0,V=f.length;F<V;F++){const k=f[F];if(k.cacheKey===b){P=k,++P.usedTimes;break}}return P===void 0&&(P=new o1(i,b,M,r),f.push(P)),P}function S(M){if(--M.usedTimes===0){const b=f.indexOf(M);f[b]=f[f.length-1],f.pop(),M.destroy()}}function A(M){l.remove(M)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:f,dispose:L}}function u1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,u,d,p,v,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function a(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,u){e.length>1&&e.sort(h||f1),n.length>1&&n.sort(u||fh),s.length>1&&s.sort(u||fh)}function f(){for(let h=t,u=i.length;h<u;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function d1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new dh,i.set(n,[o])):s>=r.length?(o=new dh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new le};break;case"SpotLight":e={position:new D,direction:new D,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function m1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let g1=0;function v1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x1(i){const t=new p1,e=m1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new ve,o=new ve;function a(c){let f=0,h=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,_=0,x=0,T=0,S=0,A=0;c.sort(v1);for(let M=0,b=c.length;M<b;M++){const P=c[M],F=P.color,V=P.intensity,k=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=F.r*V,h+=F.g*V,u+=F.b*V;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],V);A++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,q=e.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=G,d++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(F).multiplyScalar(V),G.distance=k,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;const W=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,W.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[v]=W.matrix,P.castShadow){const q=e.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=U,x++}v++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(F).multiplyScalar(V),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=G,g++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const W=P.shadow,q=e.get(P);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=P.shadow.matrix,_++}n.point[p]=G,p++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(V),G.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==d||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==y||L.numPointShadows!==_||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,L.directionalLength=d,L.pointLength=p,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=y,L.numPointShadows=_,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=A,n.version=g1++)}function l(c,f){let h=0,u=0,d=0,p=0,v=0;const g=f.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const _=c[m];if(_.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function ph(i){const t=new x1(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ph(i),t.set(s,[a])):r>=o.length?(a=new ph(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`;function w1(i,t,e){let n=new Xl;const s=new gt,r=new gt,o=new Ae,a=new qd({depthPacking:mf}),l=new Yd,c={},f=e.maxTextureSize,h={[Fi]:fn,[fn]:Fi,[ze]:ze},u=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:y1,fragmentShader:M1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Le;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new oe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let m=this.type;this.render=function(S,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Di),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=m!==vi&&this.type===vi,k=m===vi&&this.type!==vi;for(let U=0,G=S.length;U<G;U++){const W=S[U],q=W.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const at=q.getFrameExtents();if(s.multiply(at),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/at.x),s.x=r.x*at.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/at.y),s.y=r.y*at.y,q.mapSize.y=r.y)),q.map===null||V===!0||k===!0){const bt=this.type!==vi?{minFilter:Nn,magFilter:Nn}:{};q.map!==null&&q.map.dispose(),q.map=new zi(s.x,s.y,bt),q.map.texture.name=W.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const nt=q.getViewportCount();for(let bt=0;bt<nt;bt++){const Dt=q.getViewport(bt);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),F.viewport(o),q.updateMatrices(W,bt),n=q.getFrustum(),x(A,L,q.camera,W,this.type)}q.isPointLightShadow!==!0&&this.type===vi&&y(q,L),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,P)};function y(S,A){const L=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new zi(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,L,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,L,d,v,null)}function _(S,A,L,M){let b=null;const P=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)b=P;else if(b=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=b.uuid,V=A.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let U=k[V];U===void 0&&(U=b.clone(),k[V]=U,A.addEventListener("dispose",T)),b=U}if(b.visible=A.visible,b.wireframe=A.wireframe,M===vi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=i.properties.get(b);F.light=L}return b}function x(S,A,L,M,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===vi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);const V=t.update(S),k=S.material;if(Array.isArray(k)){const U=V.groups;for(let G=0,W=U.length;G<W;G++){const q=U[G],at=k[q.materialIndex];if(at&&at.visible){const nt=_(S,at,M,b);S.onBeforeShadow(i,S,A,L,V,nt,q),i.renderBufferDirect(L,null,V,nt,S,q),S.onAfterShadow(i,S,A,L,V,nt,q)}}}else if(k.visible){const U=_(S,k,M,b);S.onBeforeShadow(i,S,A,L,V,U,null),i.renderBufferDirect(L,null,V,U,S,null),S.onAfterShadow(i,S,A,L,V,U,null)}}const F=S.children;for(let V=0,k=F.length;V<k;V++)x(F[V],A,L,M,b)}function T(S){S.target.removeEventListener("dispose",T);for(const L in c){const M=c[L],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const S1={[Na]:Fa,[Oa]:Ba,[za]:Ha,[Ns]:ka,[Fa]:Na,[Ba]:Oa,[Ha]:za,[ka]:Ns};function b1(i,t){function e(){let N=!1;const ft=new Ae;let vt=null;const Nt=new Ae(0,0,0,0);return{setMask:function(xt){vt!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),vt=xt)},setLocked:function(xt){N=xt},setClear:function(xt,st,Bt,jt,re){re===!0&&(xt*=jt,st*=jt,Bt*=jt),ft.set(xt,st,Bt,jt),Nt.equals(ft)===!1&&(i.clearColor(xt,st,Bt,jt),Nt.copy(ft))},reset:function(){N=!1,vt=null,Nt.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,vt=null,Nt=null,xt=null;return{setReversed:function(st){if(ft!==st){const Bt=t.get("EXT_clip_control");st?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ft=st;const jt=xt;xt=null,this.setClear(jt)}},getReversed:function(){return ft},setTest:function(st){st?rt(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(st){vt!==st&&!N&&(i.depthMask(st),vt=st)},setFunc:function(st){if(ft&&(st=S1[st]),Nt!==st){switch(st){case Na:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=st}},setLocked:function(st){N=st},setClear:function(st){xt!==st&&(ft&&(st=1-st),i.clearDepth(st),xt=st)},reset:function(){N=!1,vt=null,Nt=null,xt=null,ft=!1}}}function s(){let N=!1,ft=null,vt=null,Nt=null,xt=null,st=null,Bt=null,jt=null,re=null;return{setTest:function(ee){N||(ee?rt(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ee){ft!==ee&&!N&&(i.stencilMask(ee),ft=ee)},setFunc:function(ee,Ke,Ce){(vt!==ee||Nt!==Ke||xt!==Ce)&&(i.stencilFunc(ee,Ke,Ce),vt=ee,Nt=Ke,xt=Ce)},setOp:function(ee,Ke,Ce){(st!==ee||Bt!==Ke||jt!==Ce)&&(i.stencilOp(ee,Ke,Ce),st=ee,Bt=Ke,jt=Ce)},setLocked:function(ee){N=ee},setClear:function(ee){re!==ee&&(i.clearStencil(ee),re=ee)},reset:function(){N=!1,ft=null,vt=null,Nt=null,xt=null,st=null,Bt=null,jt=null,re=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,T=null,S=null,A=new le(0,0,0),L=0,M=!1,b=null,P=null,F=null,V=null,k=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,W=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=W>=2);let at=null,nt={};const bt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),qt=new Ae().fromArray(bt),Kt=new Ae().fromArray(Dt);function te(N,ft,vt,Nt){const xt=new Uint8Array(4),st=i.createTexture();i.bindTexture(N,st),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<vt;Bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(ft+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return st}const X={};X[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Ns),tt(!1),Q(rc),rt(i.CULL_FACE),dt(Di);function rt(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function wt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Vt(N,ft){return h[N]!==ft?(i.bindFramebuffer(N,ft),h[N]=ft,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Rt(N,ft){let vt=d,Nt=!1;if(N){vt=u.get(ft),vt===void 0&&(vt=[],u.set(ft,vt));const xt=N.textures;if(vt.length!==xt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Bt=xt.length;st<Bt;st++)vt[st]=i.COLOR_ATTACHMENT0+st;vt.length=xt.length,Nt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(vt)}function Pt(N){return p!==N?(i.useProgram(N),p=N,!0):!1}const ge={[$i]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};ge[Vu]=i.MIN,ge[Gu]=i.MAX;const I={[Wu]:i.ZERO,[Xu]:i.ONE,[qu]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[ef]:i.CONSTANT_ALPHA,[nf]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(N,ft,vt,Nt,xt,st,Bt,jt,re,ee){if(N===Di){v===!0&&(wt(i.BLEND),v=!1);return}if(v===!1&&(rt(i.BLEND),v=!0),N!==ku){if(N!==g||ee!==M){if((m!==$i||x!==$i)&&(i.blendEquation(i.FUNC_ADD),m=$i,x=$i),ee)switch(N){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wn:i.blendFunc(i.ONE,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,T=null,S=null,A.set(0,0,0),L=0,g=N,M=ee}return}xt=xt||ft,st=st||vt,Bt=Bt||Nt,(ft!==m||xt!==x)&&(i.blendEquationSeparate(ge[ft],ge[xt]),m=ft,x=xt),(vt!==y||Nt!==_||st!==T||Bt!==S)&&(i.blendFuncSeparate(I[vt],I[Nt],I[st],I[Bt]),y=vt,_=Nt,T=st,S=Bt),(jt.equals(A)===!1||re!==L)&&(i.blendColor(jt.r,jt.g,jt.b,re),A.copy(jt),L=re),g=N,M=!1}function Z(N,ft){N.side===ze?wt(i.CULL_FACE):rt(i.CULL_FACE);let vt=N.side===fn;ft&&(vt=!vt),tt(vt),N.blending===Rs&&N.transparent===!1?dt(Di):dt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const Nt=N.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ht(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function Q(N){N!==Fu?(rt(i.CULL_FACE),N!==P&&(N===rc?i.cullFace(i.BACK):N===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),P=N}function Et(N){N!==F&&(G&&i.lineWidth(N),F=N)}function ht(N,ft,vt){N?(rt(i.POLYGON_OFFSET_FILL),(V!==ft||k!==vt)&&(i.polygonOffset(ft,vt),V=ft,k=vt)):wt(i.POLYGON_OFFSET_FILL)}function pt(N){N?rt(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function zt(N){N===void 0&&(N=i.TEXTURE0+U-1),at!==N&&(i.activeTexture(N),at=N)}function Xt(N,ft,vt){vt===void 0&&(at===null?vt=i.TEXTURE0+U-1:vt=at);let Nt=nt[vt];Nt===void 0&&(Nt={type:void 0,texture:void 0},nt[vt]=Nt),(Nt.type!==N||Nt.texture!==ft)&&(at!==vt&&(i.activeTexture(vt),at=vt),i.bindTexture(N,ft||X[N]),Nt.type=N,Nt.texture=ft)}function C(){const N=nt[at];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(N){qt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),qt.copy(N))}function Gt(N){Kt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Kt.copy(N))}function Mt(N,ft){let vt=c.get(ft);vt===void 0&&(vt=new WeakMap,c.set(ft,vt));let Nt=vt.get(N);Nt===void 0&&(Nt=i.getUniformBlockIndex(ft,N.name),vt.set(N,Nt))}function _t(N,ft){const Nt=c.get(ft).get(N);l.get(ft)!==Nt&&(i.uniformBlockBinding(ft,Nt,N.__bindingPointIndex),l.set(ft,Nt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},at=null,nt={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,T=null,S=null,A=new le(0,0,0),L=0,M=!1,b=null,P=null,F=null,V=null,k=null,qt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:wt,bindFramebuffer:Vt,drawBuffers:Rt,useProgram:Pt,setBlending:dt,setMaterial:Z,setFlipSided:tt,setCullFace:Q,setLineWidth:Et,setPolygonOffset:ht,setScissorTest:pt,activeTexture:zt,bindTexture:Xt,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:It,texImage3D:lt,updateUBOMapping:Mt,uniformBlockBinding:_t,texStorage2D:mt,texStorage3D:Ut,texSubImage2D:$,texSubImage3D:ut,compressedTexSubImage2D:et,compressedTexSubImage3D:At,scissor:Tt,viewport:Gt,reset:kt}}function E1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return d?new OffscreenCanvas(C,w):xo("canvas")}function v(C,w,B){let $=1;const ut=Xt(C);if((ut.width>B||ut.height>B)&&($=B/Math.max(ut.width,ut.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const et=Math.floor($*ut.width),At=Math.floor($*ut.height);h===void 0&&(h=p(et,At));const mt=w?p(et,At):h;return mt.width=et,mt.height=At,mt.getContext("2d").drawImage(C,0,0,et,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+et+"x"+At+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,w,B,$,ut=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=w;if(w===i.RED&&(B===i.FLOAT&&(et=i.R32F),B===i.HALF_FLOAT&&(et=i.R16F),B===i.UNSIGNED_BYTE&&(et=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(et=i.R8UI),B===i.UNSIGNED_SHORT&&(et=i.R16UI),B===i.UNSIGNED_INT&&(et=i.R32UI),B===i.BYTE&&(et=i.R8I),B===i.SHORT&&(et=i.R16I),B===i.INT&&(et=i.R32I)),w===i.RG&&(B===i.FLOAT&&(et=i.RG32F),B===i.HALF_FLOAT&&(et=i.RG16F),B===i.UNSIGNED_BYTE&&(et=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(et=i.RG8UI),B===i.UNSIGNED_SHORT&&(et=i.RG16UI),B===i.UNSIGNED_INT&&(et=i.RG32UI),B===i.BYTE&&(et=i.RG8I),B===i.SHORT&&(et=i.RG16I),B===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(et=i.RGB8UI),B===i.UNSIGNED_SHORT&&(et=i.RGB16UI),B===i.UNSIGNED_INT&&(et=i.RGB32UI),B===i.BYTE&&(et=i.RGB8I),B===i.SHORT&&(et=i.RGB16I),B===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),B===i.UNSIGNED_INT&&(et=i.RGBA32UI),B===i.BYTE&&(et=i.RGBA8I),B===i.SHORT&&(et=i.RGBA16I),B===i.INT&&(et=i.RGBA32I)),w===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){const At=ut?go:ye.getTransfer($);B===i.FLOAT&&(et=i.RGBA32F),B===i.HALF_FLOAT&&(et=i.RGBA16F),B===i.UNSIGNED_BYTE&&(et=At===Te?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(C,w){let B;return C?w===null||w===Oi||w===vr?B=i.DEPTH24_STENCIL8:w===ti?B=i.DEPTH32F_STENCIL8:w===gr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Oi||w===vr?B=i.DEPTH_COMPONENT24:w===ti?B=i.DEPTH_COMPONENT32F:w===gr&&(B=i.DEPTH_COMPONENT16),B}function T(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nn&&C.minFilter!==oi?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function S(C){const w=C.target;w.removeEventListener("dispose",S),L(w),w.isVideoTexture&&f.delete(w)}function A(C){const w=C.target;w.removeEventListener("dispose",A),b(w)}function L(C){const w=n.get(C);if(w.__webglInit===void 0)return;const B=C.source,$=u.get(B);if($){const ut=$[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&M(C),Object.keys($).length===0&&u.delete(B)}n.remove(C)}function M(C){const w=n.get(C);i.deleteTexture(w.__webglTexture);const B=C.source,$=u.get(B);delete $[w.__cacheKey],o.memory.textures--}function b(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let ut=0;ut<w.__webglFramebuffer[$].length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[$][ut]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const B=C.textures;for(let $=0,ut=B.length;$<ut;$++){const et=n.get(B[$]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(B[$])}n.remove(C)}let P=0;function F(){P=0}function V(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function k(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function U(C,w){const B=n.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,C,w);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function G(C,w){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){X(B,C,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function W(C,w){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){X(B,C,w);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function q(C,w){const B=n.get(C);if(C.version>0&&B.__version!==C.version){rt(B,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}const at={[Wa]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},nt={[Nn]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},bt={[vf]:i.NEVER,[Sf]:i.ALWAYS,[xf]:i.LESS,[Gh]:i.LEQUAL,[_f]:i.EQUAL,[wf]:i.GEQUAL,[yf]:i.GREATER,[Mf]:i.NOTEQUAL};function Dt(C,w){if(w.type===ti&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===oi||w.magFilter===Bo||w.magFilter===Pr||w.magFilter===Ii||w.minFilter===oi||w.minFilter===Bo||w.minFilter===Pr||w.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,at[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,at[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,at[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,nt[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==Pr&&w.minFilter!==Ii||w.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function qt(C,w){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",S));const $=w.source;let ut=u.get($);ut===void 0&&(ut={},u.set($,ut));const et=k(w);if(et!==C.__cacheKey){ut[et]===void 0&&(ut[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ut[et].usedTimes++;const At=ut[C.__cacheKey];At!==void 0&&(ut[C.__cacheKey].usedTimes--,At.usedTimes===0&&M(w)),C.__cacheKey=et,C.__webglTexture=ut[et].texture}return B}function Kt(C,w,B){return Math.floor(Math.floor(C/B)/w)}function te(C,w,B,$){const et=C.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,B,$,w.data);else{et.sort((lt,Tt)=>lt.start-Tt.start);let At=0;for(let lt=1;lt<et.length;lt++){const Tt=et[At],Gt=et[lt],Mt=Tt.start+Tt.count,_t=Kt(Gt.start,w.width,4),kt=Kt(Tt.start,w.width,4);Gt.start<=Mt+1&&_t===kt&&Kt(Gt.start+Gt.count-1,w.width,4)===_t?Tt.count=Math.max(Tt.count,Gt.start+Gt.count-Tt.start):(++At,et[At]=Gt)}et.length=At+1;const mt=i.getParameter(i.UNPACK_ROW_LENGTH),Ut=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let lt=0,Tt=et.length;lt<Tt;lt++){const Gt=et[lt],Mt=Math.floor(Gt.start/4),_t=Math.ceil(Gt.count/4),kt=Mt%w.width,N=Math.floor(Mt/w.width),ft=_t,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,kt,N,ft,vt,B,$,w.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function X(C,w,B){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);const ut=qt(C,w),et=w.source;e.bindTexture($,C.__webglTexture,i.TEXTURE0+B);const At=n.get(et);if(et.version!==At.__version||ut===!0){e.activeTexture(i.TEXTURE0+B);const mt=ye.getPrimaries(ye.workingColorSpace),Ut=w.colorSpace===Pi?null:ye.getPrimaries(w.colorSpace),It=w.colorSpace===Pi||mt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let lt=v(w.image,!1,s.maxTextureSize);lt=zt(w,lt);const Tt=r.convert(w.format,w.colorSpace),Gt=r.convert(w.type);let Mt=_(w.internalFormat,Tt,Gt,w.colorSpace,w.isVideoTexture);Dt($,w);let _t;const kt=w.mipmaps,N=w.isVideoTexture!==!0,ft=At.__version===void 0||ut===!0,vt=et.dataReady,Nt=T(w,lt);if(w.isDepthTexture)Mt=x(w.format===_r,w.type),ft&&(N?e.texStorage2D(i.TEXTURE_2D,1,Mt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Mt,lt.width,lt.height,0,Tt,Gt,null));else if(w.isDataTexture)if(kt.length>0){N&&ft&&e.texStorage2D(i.TEXTURE_2D,Nt,Mt,kt[0].width,kt[0].height);for(let xt=0,st=kt.length;xt<st;xt++)_t=kt[xt],N?vt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,_t.width,_t.height,Tt,Gt,_t.data):e.texImage2D(i.TEXTURE_2D,xt,Mt,_t.width,_t.height,0,Tt,Gt,_t.data);w.generateMipmaps=!1}else N?(ft&&e.texStorage2D(i.TEXTURE_2D,Nt,Mt,lt.width,lt.height),vt&&te(w,lt,Tt,Gt)):e.texImage2D(i.TEXTURE_2D,0,Mt,lt.width,lt.height,0,Tt,Gt,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Mt,kt[0].width,kt[0].height,lt.depth);for(let xt=0,st=kt.length;xt<st;xt++)if(_t=kt[xt],w.format!==Gn)if(Tt!==null)if(N){if(vt)if(w.layerUpdates.size>0){const Bt=Wc(_t.width,_t.height,w.format,w.type);for(const jt of w.layerUpdates){const re=_t.data.subarray(jt*Bt/_t.data.BYTES_PER_ELEMENT,(jt+1)*Bt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,jt,_t.width,_t.height,1,Tt,re)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,_t.width,_t.height,lt.depth,Tt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Mt,_t.width,_t.height,lt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,_t.width,_t.height,lt.depth,Tt,Gt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Mt,_t.width,_t.height,lt.depth,0,Tt,Gt,_t.data)}else{N&&ft&&e.texStorage2D(i.TEXTURE_2D,Nt,Mt,kt[0].width,kt[0].height);for(let xt=0,st=kt.length;xt<st;xt++)_t=kt[xt],w.format!==Gn?Tt!==null?N?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,_t.width,_t.height,Tt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Mt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?vt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,_t.width,_t.height,Tt,Gt,_t.data):e.texImage2D(i.TEXTURE_2D,xt,Mt,_t.width,_t.height,0,Tt,Gt,_t.data)}else if(w.isDataArrayTexture)if(N){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Mt,lt.width,lt.height,lt.depth),vt)if(w.layerUpdates.size>0){const xt=Wc(lt.width,lt.height,w.format,w.type);for(const st of w.layerUpdates){const Bt=lt.data.subarray(st*xt/lt.data.BYTES_PER_ELEMENT,(st+1)*xt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,Tt,Gt,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Gt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,lt.width,lt.height,lt.depth,0,Tt,Gt,lt.data);else if(w.isData3DTexture)N?(ft&&e.texStorage3D(i.TEXTURE_3D,Nt,Mt,lt.width,lt.height,lt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Gt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,lt.width,lt.height,lt.depth,0,Tt,Gt,lt.data);else if(w.isFramebufferTexture){if(ft)if(N)e.texStorage2D(i.TEXTURE_2D,Nt,Mt,lt.width,lt.height);else{let xt=lt.width,st=lt.height;for(let Bt=0;Bt<Nt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,Mt,xt,st,0,Tt,Gt,null),xt>>=1,st>>=1}}else if(kt.length>0){if(N&&ft){const xt=Xt(kt[0]);e.texStorage2D(i.TEXTURE_2D,Nt,Mt,xt.width,xt.height)}for(let xt=0,st=kt.length;xt<st;xt++)_t=kt[xt],N?vt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Tt,Gt,_t):e.texImage2D(i.TEXTURE_2D,xt,Mt,Tt,Gt,_t);w.generateMipmaps=!1}else if(N){if(ft){const xt=Xt(lt);e.texStorage2D(i.TEXTURE_2D,Nt,Mt,xt.width,xt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Gt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Mt,Tt,Gt,lt);g(w)&&m($),At.__version=et.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function rt(C,w,B){if(w.image.length!==6)return;const $=qt(C,w),ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);const et=n.get(ut);if(ut.version!==et.__version||$===!0){e.activeTexture(i.TEXTURE0+B);const At=ye.getPrimaries(ye.workingColorSpace),mt=w.colorSpace===Pi?null:ye.getPrimaries(w.colorSpace),Ut=w.colorSpace===Pi||At===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const It=w.isCompressedTexture||w.image[0].isCompressedTexture,lt=w.image[0]&&w.image[0].isDataTexture,Tt=[];for(let st=0;st<6;st++)!It&&!lt?Tt[st]=v(w.image[st],!0,s.maxCubemapSize):Tt[st]=lt?w.image[st].image:w.image[st],Tt[st]=zt(w,Tt[st]);const Gt=Tt[0],Mt=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),kt=_(w.internalFormat,Mt,_t,w.colorSpace),N=w.isVideoTexture!==!0,ft=et.__version===void 0||$===!0,vt=ut.dataReady;let Nt=T(w,Gt);Dt(i.TEXTURE_CUBE_MAP,w);let xt;if(It){N&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,kt,Gt.width,Gt.height);for(let st=0;st<6;st++){xt=Tt[st].mipmaps;for(let Bt=0;Bt<xt.length;Bt++){const jt=xt[Bt];w.format!==Gn?Mt!==null?N?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,0,0,jt.width,jt.height,Mt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,kt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,0,0,jt.width,jt.height,Mt,_t,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,kt,jt.width,jt.height,0,Mt,_t,jt.data)}}}else{if(xt=w.mipmaps,N&&ft){xt.length>0&&Nt++;const st=Xt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,kt,st.width,st.height)}for(let st=0;st<6;st++)if(lt){N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Tt[st].width,Tt[st].height,Mt,_t,Tt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,kt,Tt[st].width,Tt[st].height,0,Mt,_t,Tt[st].data);for(let Bt=0;Bt<xt.length;Bt++){const re=xt[Bt].image[st].image;N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,0,0,re.width,re.height,Mt,_t,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,kt,re.width,re.height,0,Mt,_t,re.data)}}else{N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Mt,_t,Tt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,kt,Mt,_t,Tt[st]);for(let Bt=0;Bt<xt.length;Bt++){const jt=xt[Bt];N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,0,0,Mt,_t,jt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,kt,Mt,_t,jt.image[st])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),et.__version=ut.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function wt(C,w,B,$,ut,et){const At=r.convert(B.format,B.colorSpace),mt=r.convert(B.type),Ut=_(B.internalFormat,At,mt,B.colorSpace),It=n.get(w),lt=n.get(B);if(lt.__renderTarget=w,!It.__hasExternalTextures){const Tt=Math.max(1,w.width>>et),Gt=Math.max(1,w.height>>et);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,et,Ut,Tt,Gt,w.depth,0,At,mt,null):e.texImage2D(ut,et,Ut,Tt,Gt,0,At,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ht(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ut,lt.__webglTexture,0,Et(w)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ut,lt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(C,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const $=w.depthTexture,ut=$&&$.isDepthTexture?$.type:null,et=x(w.stencilBuffer,ut),At=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Et(w);ht(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,et,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{const $=w.textures;for(let ut=0;ut<$.length;ut++){const et=$[ut],At=r.convert(et.format,et.colorSpace),mt=r.convert(et.type),Ut=_(et.internalFormat,At,mt,et.colorSpace),It=Et(w);B&&ht(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Ut,w.width,w.height):ht(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Ut,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);const ut=$.__webglTexture,et=Et(w);if(w.depthTexture.format===xr)ht(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(w.depthTexture.format===_r)ht(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Pt(C){const w=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",ut)};$.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=$}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const $=C.texture.mipmaps;$&&$.length>0?Rt(w.__webglFramebuffer[0],C):Rt(w.__webglFramebuffer,C)}else if(B){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),Vt(w.__webglDepthbuffer[$],C,!1);else{const ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,et)}}else{const $=C.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Vt(w.__webglDepthbuffer,C,!1);else{const ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(C,w,B){const $=n.get(C);w!==void 0&&wt($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Pt(C)}function I(C){const w=C.texture,B=n.get(C),$=n.get(w);C.addEventListener("dispose",A);const ut=C.textures,et=C.isWebGLCubeRenderTarget===!0,At=ut.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,o.memory.textures++),et){B.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[mt]=[];for(let Ut=0;Ut<w.mipmaps.length;Ut++)B.__webglFramebuffer[mt][Ut]=i.createFramebuffer()}else B.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)B.__webglFramebuffer[mt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(At)for(let mt=0,Ut=ut.length;mt<Ut;mt++){const It=n.get(ut[mt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ht(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let mt=0;mt<ut.length;mt++){const Ut=ut[mt];B.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[mt]);const It=r.convert(Ut.format,Ut.colorSpace),lt=r.convert(Ut.type),Tt=_(Ut.internalFormat,It,lt,Ut.colorSpace,C.isXRRenderTarget===!0),Gt=Et(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,B.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ut=0;Ut<w.mipmaps.length;Ut++)wt(B.__webglFramebuffer[mt][Ut],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ut);else wt(B.__webglFramebuffer[mt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let mt=0,Ut=ut.length;mt<Ut;mt++){const It=ut[mt],lt=n.get(It);let Tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,lt.__webglTexture),Dt(Tt,It),wt(B.__webglFramebuffer,C,It,i.COLOR_ATTACHMENT0+mt,Tt,0),g(It)&&m(Tt)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,$.__webglTexture),Dt(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ut=0;Ut<w.mipmaps.length;Ut++)wt(B.__webglFramebuffer[Ut],C,w,i.COLOR_ATTACHMENT0,mt,Ut);else wt(B.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,mt,0);g(w)&&m(mt),e.unbindTexture()}C.depthBuffer&&Pt(C)}function dt(C){const w=C.textures;for(let B=0,$=w.length;B<$;B++){const ut=w[B];if(g(ut)){const et=y(C),At=n.get(ut).__webglTexture;e.bindTexture(et,At),m(et),e.unbindTexture()}}}const Z=[],tt=[];function Q(C){if(C.samples>0){if(ht(C)===!1){const w=C.textures,B=C.width,$=C.height;let ut=i.COLOR_BUFFER_BIT;const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),mt=w.length>1;if(mt)for(let It=0;It<w.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const Ut=C.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let It=0;It<w.length;It++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);const lt=n.get(w[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,ut,i.NEAREST),l===!0&&(Z.length=0,tt.length=0,Z.push(i.COLOR_ATTACHMENT0+It),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Z.push(et),tt.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let It=0;It<w.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);const lt=n.get(w[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Et(C){return Math.min(s.maxSamples,C.samples)}function ht(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(C){const w=o.render.frame;f.get(C)!==w&&(f.set(C,w),C.update())}function zt(C,w){const B=C.colorSpace,$=C.format,ut=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==zs&&B!==Pi&&(ye.getTransfer(B)===Te?($!==Gn||ut!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=q,this.rebindTextures=ge,this.setupRenderTarget=I,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ht}function T1(i,t){function e(n,s=Pi){let r;const o=ye.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===Gn)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===Ol)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===Vh)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===ja||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Ka||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Ka)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===vl||n===xl||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`;class R1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new nu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Se({vertexShader:A1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P1 extends Gs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new R1,m={},y=e.getContextAttributes();let _=null,x=null;const T=[],S=[],A=new gt;let L=null;const M=new En;M.viewport=new Ae;const b=new En;b.viewport=new Ae;const P=[M,b],F=new Jd;let V=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let rt=T[X];return rt===void 0&&(rt=new aa,T[X]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(X){let rt=T[X];return rt===void 0&&(rt=new aa,T[X]=rt),rt.getGripSpace()},this.getHand=function(X){let rt=T[X];return rt===void 0&&(rt=new aa,T[X]=rt),rt.getHandSpace()};function U(X){const rt=S.indexOf(X.inputSource);if(rt===-1)return;const wt=T[rt];wt!==void 0&&(wt.update(X.inputSource,X.frame,c||o),wt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let X=0;X<T.length;X++){const rt=S[X];rt!==null&&(S[X]=null,T[X].disconnect(rt))}V=null,k=null,g.reset();for(const X in m)delete m[X];t.setRenderTarget(_),d=null,u=null,h=null,s=null,x=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Vt=null,Rt=null;y.depth&&(Rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?_r:xr,Vt=y.stencil?vr:Oi);const Pt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new zi(u.textureWidth,u.textureHeight,{format:Gn,type:li,depthTexture:new ql(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new zi(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(X){for(let rt=0;rt<X.removed.length;rt++){const wt=X.removed[rt],Vt=S.indexOf(wt);Vt>=0&&(S[Vt]=null,T[Vt].disconnect(wt))}for(let rt=0;rt<X.added.length;rt++){const wt=X.added[rt];let Vt=S.indexOf(wt);if(Vt===-1){for(let Pt=0;Pt<T.length;Pt++)if(Pt>=S.length){S.push(wt),Vt=Pt;break}else if(S[Pt]===null){S[Pt]=wt,Vt=Pt;break}if(Vt===-1)break}const Rt=T[Vt];Rt&&Rt.connect(wt)}}const q=new D,at=new D;function nt(X,rt,wt){q.setFromMatrixPosition(rt.matrixWorld),at.setFromMatrixPosition(wt.matrixWorld);const Vt=q.distanceTo(at),Rt=rt.projectionMatrix.elements,Pt=wt.projectionMatrix.elements,ge=Rt[14]/(Rt[10]-1),I=Rt[14]/(Rt[10]+1),dt=(Rt[9]+1)/Rt[5],Z=(Rt[9]-1)/Rt[5],tt=(Rt[8]-1)/Rt[0],Q=(Pt[8]+1)/Pt[0],Et=ge*tt,ht=ge*Q,pt=Vt/(-tt+Q),zt=pt*-tt;if(rt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(zt),X.translateZ(pt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Rt[10]===-1)X.projectionMatrix.copy(rt.projectionMatrix),X.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Xt=ge+pt,C=I+pt,w=Et-zt,B=ht+(Vt-zt),$=dt*I/C*Xt,ut=Z*I/C*Xt;X.projectionMatrix.makePerspective(w,B,$,ut,Xt,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function bt(X,rt){rt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(rt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let rt=X.near,wt=X.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),F.near=b.near=M.near=rt,F.far=b.far=M.far=wt,(V!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,k=F.far),F.layers.mask=X.layers.mask|6,M.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const Vt=X.parent,Rt=F.cameras;bt(F,Vt);for(let Pt=0;Pt<Rt.length;Pt++)bt(Rt[Pt],Vt);Rt.length===2?nt(F,M,b):F.projectionMatrix.copy(M.projectionMatrix),Dt(X,F,Vt)};function Dt(X,rt,wt){wt===null?X.matrix.copy(rt.matrixWorld):(X.matrix.copy(wt.matrixWorld),X.matrix.invert(),X.matrix.multiply(rt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(rt.projectionMatrix),X.projectionMatrixInverse.copy(rt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=yr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(X){return m[X]};let qt=null;function Kt(X,rt){if(f=rt.getViewerPose(c||o),p=rt,f!==null){const wt=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Vt=!1;wt.length!==F.cameras.length&&(F.cameras.length=0,Vt=!0);for(let I=0;I<wt.length;I++){const dt=wt[I];let Z=null;if(d!==null)Z=d.getViewport(dt);else{const Q=h.getViewSubImage(u,dt);Z=Q.viewport,I===0&&(t.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(x))}let tt=P[I];tt===void 0&&(tt=new En,tt.layers.enable(I),tt.viewport=new Ae,P[I]=tt),tt.matrix.fromArray(dt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(dt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Z.x,Z.y,Z.width,Z.height),I===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Vt===!0&&F.cameras.push(tt)}const Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const I=h.getDepthInformation(wt[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(Rt&&Rt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let I=0;I<wt.length;I++){const dt=wt[I].camera;if(dt){let Z=m[dt];Z||(Z=new nu,m[dt]=Z);const tt=h.getCameraImage(dt);Z.sourceTexture=tt}}}}for(let wt=0;wt<T.length;wt++){const Vt=S[wt],Rt=T[wt];Vt!==null&&Rt!==void 0&&Rt.update(Vt,rt,c||o)}qt&&qt(X,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}const te=new mu;te.setAnimationLoop(Kt),this.setAnimationLoop=function(X){qt=X},this.dispose=function(){}}}const Yi=new Mn,L1=new ve;function I1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Zh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Yi.copy(x),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),g.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Yi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(p(y),x=f(y),s[y.id]=x,y.addEventListener("dispose",g));const T=_.program;n.updateUBOMapping(y,T);const S=t.render.frame;r[y.id]!==S&&(u(y),r[y.id]=S)}function f(y){const _=h();y.__bindingPointIndex=_;const x=i.createBuffer(),T=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=s[y.id],x=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,A=x.length;S<A;S++){const L=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,b=L.length;M<b;M++){const P=L[M];if(d(P,S,M,T)===!0){const F=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let U=0;U<V.length;U++){const G=V[U],W=v(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,F+k,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,k),k+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,T){const S=y.value,A=_+"_"+x;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{const L=T[A];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return T[A]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function p(y){const _=y.uniforms;let x=0;const T=16;for(let A=0,L=_.length;A<L;A++){const M=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,P=M.length;b<P;b++){const F=M[b],V=Array.isArray(F.value)?F.value:[F.value];for(let k=0,U=V.length;k<U;k++){const G=V[k],W=v(G),q=x%T,at=q%W.boundary,nt=q+at;x+=at,nt!==0&&T-nt<W.storage&&(x+=T-nt),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=W.storage}}}const S=x%T;return S>0&&(x+=T-S),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class U1{constructor(t={}){const{canvas:e=Bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=In;let S=0,A=0,L=null,M=-1,b=null;const P=new Ae,F=new Ae;let V=null;const k=new le(0);let U=0,G=e.width,W=e.height,q=1,at=null,nt=null;const bt=new Ae(0,0,G,W),Dt=new Ae(0,0,G,W);let qt=!1;const Kt=new Xl;let te=!1,X=!1;const rt=new ve,wt=new D,Vt=new Ae,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function ge(){return L===null?q:1}let I=n;function dt(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dl}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),I===null){const O="webgl2";if(I=dt(O,E),I===null)throw dt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Z,tt,Q,Et,ht,pt,zt,Xt,C,w,B,$,ut,et,At,mt,Ut,It,lt,Tt,Gt,Mt,_t,kt;function N(){Z=new Wm(I),Z.init(),Mt=new T1(I,Z),tt=new Om(I,Z,t,Mt),Q=new b1(I,Z),tt.reversedDepthBuffer&&u&&Q.buffers.depth.setReversed(!0),Et=new Ym(I),ht=new u1,pt=new E1(I,Z,Q,ht,tt,Mt,Et),zt=new km(x),Xt=new Gm(x),C=new Qd(I),_t=new Nm(I,C),w=new Xm(I,C,Et,_t),B=new Zm(I,w,C,Et),lt=new jm(I,tt,pt),mt=new zm(ht),$=new h1(x,zt,Xt,Z,tt,_t,mt),ut=new I1(x,ht),et=new d1,At=new _1(Z),It=new Um(x,zt,Xt,Q,B,d,l),Ut=new w1(x,B,tt),kt=new D1(I,Et,tt,Q),Tt=new Fm(I,Z,Et),Gt=new qm(I,Z,Et),Et.programs=$.programs,x.capabilities=tt,x.extensions=Z,x.properties=ht,x.renderLists=et,x.shadowMap=Ut,x.state=Q,x.info=Et}N();const ft=new P1(x,I);this.xr=ft,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Z.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Z.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(G,W,!1))},this.getSize=function(E){return E.set(G,W)},this.setSize=function(E,O,J=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,W=O,e.width=Math.floor(E*q),e.height=Math.floor(O*q),J===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(G*q,W*q).floor()},this.setDrawingBufferSize=function(E,O,J){G=E,W=O,q=J,e.width=Math.floor(E*J),e.height=Math.floor(O*J),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(bt)},this.setViewport=function(E,O,J,K){E.isVector4?bt.set(E.x,E.y,E.z,E.w):bt.set(E,O,J,K),Q.viewport(P.copy(bt).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(Dt)},this.setScissor=function(E,O,J,K){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,O,J,K),Q.scissor(F.copy(Dt).multiplyScalar(q).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(E){Q.setScissorTest(qt=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let K=0;if(E){let H=!1;if(L!==null){const yt=L.texture.format;H=yt===Bl||yt===kl||yt===zl}if(H){const yt=L.texture.type,St=yt===li||yt===Oi||yt===gr||yt===vr||yt===Nl||yt===Fl,Ft=It.getClearColor(),Ot=It.getClearAlpha(),$t=Ft.r,Qt=Ft.g,Zt=Ft.b;St?(p[0]=$t,p[1]=Qt,p[2]=Zt,p[3]=Ot,I.clearBufferuiv(I.COLOR,0,p)):(v[0]=$t,v[1]=Qt,v[2]=Zt,v[3]=Ot,I.clearBufferiv(I.COLOR,0,v))}else K|=I.COLOR_BUFFER_BIT}O&&(K|=I.DEPTH_BUFFER_BIT),J&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),It.dispose(),et.dispose(),At.dispose(),ht.dispose(),zt.dispose(),Xt.dispose(),B.dispose(),_t.dispose(),kt.dispose(),$.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ce),ft.removeEventListener("sessionend",on),z.stop()};function vt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=Et.autoReset,O=Ut.enabled,J=Ut.autoUpdate,K=Ut.needsUpdate,H=Ut.type;N(),Et.autoReset=E,Ut.enabled=O,Ut.autoUpdate=J,Ut.needsUpdate=K,Ut.type=H}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function st(E){const O=E.target;O.removeEventListener("dispose",st),Bt(O)}function Bt(E){jt(E),ht.remove(E)}function jt(E){const O=ht.get(E).programs;O!==void 0&&(O.forEach(function(J){$.releaseProgram(J)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,K,H,yt){O===null&&(O=Rt);const St=H.isMesh&&H.matrixWorld.determinant()<0,Ft=Yn(E,O,J,K,H);Q.setMaterial(K,St);let Ot=J.index,$t=1;if(K.wireframe===!0){if(Ot=w.getWireframeAttribute(J),Ot===void 0)return;$t=2}const Qt=J.drawRange,Zt=J.attributes.position;let ne=Qt.start*$t,_e=(Qt.start+Qt.count)*$t;yt!==null&&(ne=Math.max(ne,yt.start*$t),_e=Math.min(_e,(yt.start+yt.count)*$t)),Ot!==null?(ne=Math.max(ne,0),_e=Math.min(_e,Ot.count)):Zt!=null&&(ne=Math.max(ne,0),_e=Math.min(_e,Zt.count));const Ie=_e-ne;if(Ie<0||Ie===1/0)return;_t.setup(H,K,Ft,J,Ot);let xe,be=Tt;if(Ot!==null&&(xe=C.get(Ot),be=Gt,be.setIndex(xe)),H.isMesh)K.wireframe===!0?(Q.setLineWidth(K.wireframeLinewidth*ge()),be.setMode(I.LINES)):be.setMode(I.TRIANGLES);else if(H.isLine){let Jt=K.linewidth;Jt===void 0&&(Jt=1),Q.setLineWidth(Jt*ge()),H.isLineSegments?be.setMode(I.LINES):H.isLineLoop?be.setMode(I.LINE_LOOP):be.setMode(I.LINE_STRIP)}else H.isPoints?be.setMode(I.POINTS):H.isSprite&&be.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Jt=H._multiDrawStarts,Re=H._multiDrawCounts,ue=H._multiDrawCount,De=Ot?C.get(Ot).bytesPerElement:1,gn=ht.get(K).currentProgram.getUniforms();for(let vn=0;vn<ue;vn++)gn.setValue(I,"_gl_DrawID",vn),be.render(Jt[vn]/De,Re[vn])}else if(H.isInstancedMesh)be.renderInstances(ne,Ie,H.count);else if(J.isInstancedBufferGeometry){const Jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Re=Math.min(J.instanceCount,Jt);be.renderInstances(ne,Ie,Re)}else be.render(ne,Ie)};function re(E,O,J){E.transparent===!0&&E.side===ze&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,qn(E,O,J),E.side=Fi,E.needsUpdate=!0,qn(E,O,J),E.side=ze):qn(E,O,J)}this.compile=function(E,O,J=null){J===null&&(J=E),m=At.get(J),m.init(O),_.push(m),J.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),E!==J&&E.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const K=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const yt=H.material;if(yt)if(Array.isArray(yt))for(let St=0;St<yt.length;St++){const Ft=yt[St];re(Ft,J,H),K.add(Ft)}else re(yt,J,H),K.add(yt)}),m=_.pop(),K},this.compileAsync=function(E,O,J=null){const K=this.compile(E,O,J);return new Promise(H=>{function yt(){if(K.forEach(function(St){ht.get(St).currentProgram.isReady()&&K.delete(St)}),K.size===0){H(E);return}setTimeout(yt,10)}Z.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ee=null;function Ke(E){ee&&ee(E)}function Ce(){z.stop()}function on(){z.start()}const z=new mu;z.setAnimationLoop(Ke),typeof self<"u"&&z.setContext(self),this.setAnimationLoop=function(E){ee=E,ft.setAnimationLoop(E),E===null?z.stop():z.start()},ft.addEventListener("sessionstart",Ce),ft.addEventListener("sessionend",on),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,O,L),m=At.get(E,_.length),m.init(O),_.push(m),rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Kt.setFromProjectionMatrix(rt,ai,O.reversedDepth),X=this.localClippingEnabled,te=mt.init(this.clippingPlanes,X),g=et.get(E,y.length),g.init(),y.push(g),ft.enabled===!0&&ft.isPresenting===!0){const yt=x.xr.getDepthSensingMesh();yt!==null&&ot(yt,O,-1/0,x.sortObjects)}ot(E,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(at,nt),Pt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Pt&&It.addToRenderList(g,E),this.info.render.frame++,te===!0&&mt.beginShadows();const J=m.state.shadowsArray;Ut.render(J,E,O),te===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=g.opaque,H=g.transmissive;if(m.setupLights(),O.isArrayCamera){const yt=O.cameras;if(H.length>0)for(let St=0,Ft=yt.length;St<Ft;St++){const Ot=yt[St];Yt(K,H,E,Ot)}Pt&&It.render(E);for(let St=0,Ft=yt.length;St<Ft;St++){const Ot=yt[St];Ht(g,E,Ot,Ot.viewport)}}else H.length>0&&Yt(K,H,E,O),Pt&&It.render(E),Ht(g,E,O);L!==null&&A===0&&(pt.updateMultisampleRenderTarget(L),pt.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(x,E,O),_t.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],te===!0&&mt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ot(E,O,J,K){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Kt.intersectsSprite(E)){K&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(rt);const St=B.update(E),Ft=E.material;Ft.visible&&g.push(E,St,Ft,J,Vt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Kt.intersectsObject(E))){const St=B.update(E),Ft=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Vt.copy(St.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(rt)),Array.isArray(Ft)){const Ot=St.groups;for(let $t=0,Qt=Ot.length;$t<Qt;$t++){const Zt=Ot[$t],ne=Ft[Zt.materialIndex];ne&&ne.visible&&g.push(E,St,ne,J,Vt.z,Zt)}}else Ft.visible&&g.push(E,St,Ft,J,Vt.z,null)}}const yt=E.children;for(let St=0,Ft=yt.length;St<Ft;St++)ot(yt[St],O,J,K)}function Ht(E,O,J,K){const H=E.opaque,yt=E.transmissive,St=E.transparent;m.setupLightsView(J),te===!0&&mt.setGlobalState(x.clippingPlanes,J),K&&Q.viewport(P.copy(K)),H.length>0&&ce(H,O,J),yt.length>0&&ce(yt,O,J),St.length>0&&ce(St,O,J),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Yt(E,O,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new zi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Cr:li,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const yt=m.state.transmissionRenderTarget[K.id],St=K.viewport||P;yt.setSize(St.z*x.transmissionResolutionScale,St.w*x.transmissionResolutionScale);const Ft=x.getRenderTarget(),Ot=x.getActiveCubeFace(),$t=x.getActiveMipmapLevel();x.setRenderTarget(yt),x.getClearColor(k),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),Pt&&It.render(J);const Qt=x.toneMapping;x.toneMapping=Ui;const Zt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),te===!0&&mt.setGlobalState(x.clippingPlanes,K),ce(E,J,K),pt.updateMultisampleRenderTarget(yt),pt.updateRenderTargetMipmap(yt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let _e=0,Ie=O.length;_e<Ie;_e++){const xe=O[_e],be=xe.object,Jt=xe.geometry,Re=xe.material,ue=xe.group;if(Re.side===ze&&be.layers.test(K.layers)){const De=Re.side;Re.side=fn,Re.needsUpdate=!0,Ee(be,J,K,Jt,Re,ue),Re.side=De,Re.needsUpdate=!0,ne=!0}}ne===!0&&(pt.updateMultisampleRenderTarget(yt),pt.updateRenderTargetMipmap(yt))}x.setRenderTarget(Ft,Ot,$t),x.setClearColor(k,U),Zt!==void 0&&(K.viewport=Zt),x.toneMapping=Qt}function ce(E,O,J){const K=O.isScene===!0?O.overrideMaterial:null;for(let H=0,yt=E.length;H<yt;H++){const St=E[H],Ft=St.object,Ot=St.geometry,$t=St.group;let Qt=St.material;Qt.allowOverride===!0&&K!==null&&(Qt=K),Ft.layers.test(J.layers)&&Ee(Ft,O,J,Ot,Qt,$t)}}function Ee(E,O,J,K,H,yt){E.onBeforeRender(x,O,J,K,H,yt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(x,O,J,K,E,yt),H.transparent===!0&&H.side===ze&&H.forceSinglePass===!1?(H.side=fn,H.needsUpdate=!0,x.renderBufferDirect(J,O,K,H,E,yt),H.side=Fi,H.needsUpdate=!0,x.renderBufferDirect(J,O,K,H,E,yt),H.side=ze):x.renderBufferDirect(J,O,K,H,E,yt),E.onAfterRender(x,O,J,K,H,yt)}function qn(E,O,J){O.isScene!==!0&&(O=Rt);const K=ht.get(E),H=m.state.lights,yt=m.state.shadowsArray,St=H.state.version,Ft=$.getParameters(E,H.state,yt,O,J),Ot=$.getProgramCacheKey(Ft);let $t=K.programs;K.environment=E.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(E.isMeshStandardMaterial?Xt:zt).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",st),$t=new Map,K.programs=$t);let Qt=$t.get(Ot);if(Qt!==void 0){if(K.currentProgram===Qt&&K.lightsStateVersion===St)return wn(E,Ft),Qt}else Ft.uniforms=$.getUniforms(E),E.onBeforeCompile(Ft,x),Qt=$.acquireProgram(Ft,Ot),$t.set(Ot,Qt),K.uniforms=Ft.uniforms;const Zt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Zt.clippingPlanes=mt.uniform),wn(E,Ft),K.needsLights=Fn(E),K.lightsStateVersion=St,K.needsLights&&(Zt.ambientLightColor.value=H.state.ambient,Zt.lightProbe.value=H.state.probe,Zt.directionalLights.value=H.state.directional,Zt.directionalLightShadows.value=H.state.directionalShadow,Zt.spotLights.value=H.state.spot,Zt.spotLightShadows.value=H.state.spotShadow,Zt.rectAreaLights.value=H.state.rectArea,Zt.ltc_1.value=H.state.rectAreaLTC1,Zt.ltc_2.value=H.state.rectAreaLTC2,Zt.pointLights.value=H.state.point,Zt.pointLightShadows.value=H.state.pointShadow,Zt.hemisphereLights.value=H.state.hemi,Zt.directionalShadowMap.value=H.state.directionalShadowMap,Zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Zt.spotShadowMap.value=H.state.spotShadowMap,Zt.spotLightMatrix.value=H.state.spotLightMatrix,Zt.spotLightMap.value=H.state.spotLightMap,Zt.pointShadowMap.value=H.state.pointShadowMap,Zt.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=Qt,K.uniformsList=null,Qt}function mn(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=fo.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function wn(E,O){const J=ht.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Yn(E,O,J,K,H){O.isScene!==!0&&(O=Rt),pt.resetTextureUnits();const yt=O.fog,St=K.isMeshStandardMaterial?O.environment:null,Ft=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:zs,Ot=(K.isMeshStandardMaterial?Xt:zt).get(K.envMap||St),$t=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Zt=!!J.morphAttributes.position,ne=!!J.morphAttributes.normal,_e=!!J.morphAttributes.color;let Ie=Ui;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ie=x.toneMapping);const xe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,be=xe!==void 0?xe.length:0,Jt=ht.get(K),Re=m.state.lights;if(te===!0&&(X===!0||E!==b)){const Ct=E===b&&K.id===M;mt.setState(K,E,Ct)}let ue=!1;K.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Re.state.version||Jt.outputColorSpace!==Ft||H.isBatchedMesh&&Jt.batching===!1||!H.isBatchedMesh&&Jt.batching===!0||H.isBatchedMesh&&Jt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Jt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Jt.instancing===!1||!H.isInstancedMesh&&Jt.instancing===!0||H.isSkinnedMesh&&Jt.skinning===!1||!H.isSkinnedMesh&&Jt.skinning===!0||H.isInstancedMesh&&Jt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Jt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Jt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Jt.instancingMorph===!1&&H.morphTexture!==null||Jt.envMap!==Ot||K.fog===!0&&Jt.fog!==yt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==mt.numPlanes||Jt.numIntersection!==mt.numIntersection)||Jt.vertexAlphas!==$t||Jt.vertexTangents!==Qt||Jt.morphTargets!==Zt||Jt.morphNormals!==ne||Jt.morphColors!==_e||Jt.toneMapping!==Ie||Jt.morphTargetsCount!==be)&&(ue=!0):(ue=!0,Jt.__version=K.version);let De=Jt.currentProgram;ue===!0&&(De=qn(K,O,H));let gn=!1,vn=!1,hi=!1;const R=De.getUniforms(),Y=Jt.uniforms;if(Q.useProgram(De.program)&&(gn=!0,vn=!0,hi=!0),K.id!==M&&(M=K.id,vn=!0),gn||b!==E){Q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),R.setValue(I,"projectionMatrix",E.projectionMatrix),R.setValue(I,"viewMatrix",E.matrixWorldInverse);const se=R.map.cameraPosition;se!==void 0&&se.setValue(I,wt.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&R.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&R.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,vn=!0,hi=!0)}if(H.isSkinnedMesh){R.setOptional(I,H,"bindMatrix"),R.setOptional(I,H,"bindMatrixInverse");const Ct=H.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),R.setValue(I,"boneTexture",Ct.boneTexture,pt))}H.isBatchedMesh&&(R.setOptional(I,H,"batchingTexture"),R.setValue(I,"batchingTexture",H._matricesTexture,pt),R.setOptional(I,H,"batchingIdTexture"),R.setValue(I,"batchingIdTexture",H._indirectTexture,pt),R.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&R.setValue(I,"batchingColorTexture",H._colorsTexture,pt));const ct=J.morphAttributes;if((ct.position!==void 0||ct.normal!==void 0||ct.color!==void 0)&&lt.update(H,J,De),(vn||Jt.receiveShadow!==H.receiveShadow)&&(Jt.receiveShadow=H.receiveShadow,R.setValue(I,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Y.envMap.value=Ot,Y.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&(Y.envMapIntensity.value=O.environmentIntensity),vn&&(R.setValue(I,"toneMappingExposure",x.toneMappingExposure),Jt.needsLights&&An(Y,hi),yt&&K.fog===!0&&ut.refreshFogUniforms(Y,yt),ut.refreshMaterialUniforms(Y,K,q,W,m.state.transmissionRenderTarget[E.id]),fo.upload(I,mn(Jt),Y,pt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(fo.upload(I,mn(Jt),Y,pt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&R.setValue(I,"center",H.center),R.setValue(I,"modelViewMatrix",H.modelViewMatrix),R.setValue(I,"normalMatrix",H.normalMatrix),R.setValue(I,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Ct=K.uniformsGroups;for(let se=0,Ue=Ct.length;se<Ue;se++){const We=Ct[se];kt.update(We,De),kt.bind(We,De)}}return De}function An(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Fn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,O,J){const K=ht.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ht.get(E.texture).__webglTexture=O,ht.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const J=ht.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0};const Be=I.createFramebuffer();this.setRenderTarget=function(E,O=0,J=0){L=E,S=O,A=J;let K=!0,H=null,yt=!1,St=!1;if(E){const Ot=ht.get(E);if(Ot.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Ot.__webglFramebuffer===void 0)pt.setupRenderTarget(E);else if(Ot.__hasExternalTextures)pt.rebindTextures(E,ht.get(E.texture).__webglTexture,ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Zt=E.depthTexture;if(Ot.__boundDepthTexture!==Zt){if(Zt!==null&&ht.has(Zt)&&(E.width!==Zt.image.width||E.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(E)}}const $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(St=!0);const Qt=ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qt[O])?H=Qt[O][J]:H=Qt[O],yt=!0):E.samples>0&&pt.useMultisampledRTT(E)===!1?H=ht.get(E).__webglMultisampledFramebuffer:Array.isArray(Qt)?H=Qt[J]:H=Qt,P.copy(E.viewport),F.copy(E.scissor),V=E.scissorTest}else P.copy(bt).multiplyScalar(q).floor(),F.copy(Dt).multiplyScalar(q).floor(),V=qt;if(J!==0&&(H=Be),Q.bindFramebuffer(I.FRAMEBUFFER,H)&&K&&Q.drawBuffers(E,H),Q.viewport(P),Q.scissor(F),Q.setScissorTest(V),yt){const Ot=ht.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ot.__webglTexture,J)}else if(St){const Ot=O;for(let $t=0;$t<E.textures.length;$t++){const Qt=ht.get(E.textures[$t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+$t,Qt.__webglTexture,J,Ot)}}else if(E!==null&&J!==0){const Ot=ht.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ot.__webglTexture,J)}M=-1},this.readRenderTargetPixels=function(E,O,J,K,H,yt,St,Ft=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Ot=Ot[St]),Ot){Q.bindFramebuffer(I.FRAMEBUFFER,Ot);try{const $t=E.textures[Ft],Qt=$t.format,Zt=$t.type;if(!tt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-K&&J>=0&&J<=E.height-H&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels(O,J,K,H,Mt.convert(Qt),Mt.convert(Zt),yt))}finally{const $t=L!==null?ht.get(L).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,K,H,yt,St,Ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Ot=Ot[St]),Ot)if(O>=0&&O<=E.width-K&&J>=0&&J<=E.height-H){Q.bindFramebuffer(I.FRAMEBUFFER,Ot);const $t=E.textures[Ft],Qt=$t.format,Zt=$t.type;if(!tt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ne),I.bufferData(I.PIXEL_PACK_BUFFER,yt.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels(O,J,K,H,Mt.convert(Qt),Mt.convert(Zt),0);const _e=L!==null?ht.get(L).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,_e);const Ie=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hf(I,Ie,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ne),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,yt),I.deleteBuffer(ne),I.deleteSync(Ie),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){const K=Math.pow(2,-J),H=Math.floor(E.image.width*K),yt=Math.floor(E.image.height*K),St=O!==null?O.x:0,Ft=O!==null?O.y:0;pt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,St,Ft,H,yt),Q.unbindTexture()};const Fe=I.createFramebuffer(),Sn=I.createFramebuffer();this.copyTextureToTexture=function(E,O,J=null,K=null,H=0,yt=null){yt===null&&(H!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=H,H=0):yt=0);let St,Ft,Ot,$t,Qt,Zt,ne,_e,Ie;const xe=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(J!==null)St=J.max.x-J.min.x,Ft=J.max.y-J.min.y,Ot=J.isBox3?J.max.z-J.min.z:1,$t=J.min.x,Qt=J.min.y,Zt=J.isBox3?J.min.z:0;else{const ct=Math.pow(2,-H);St=Math.floor(xe.width*ct),Ft=Math.floor(xe.height*ct),E.isDataArrayTexture?Ot=xe.depth:E.isData3DTexture?Ot=Math.floor(xe.depth*ct):Ot=1,$t=0,Qt=0,Zt=0}K!==null?(ne=K.x,_e=K.y,Ie=K.z):(ne=0,_e=0,Ie=0);const be=Mt.convert(O.format),Jt=Mt.convert(O.type);let Re;O.isData3DTexture?(pt.setTexture3D(O,0),Re=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(pt.setTexture2DArray(O,0),Re=I.TEXTURE_2D_ARRAY):(pt.setTexture2D(O,0),Re=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const ue=I.getParameter(I.UNPACK_ROW_LENGTH),De=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gn=I.getParameter(I.UNPACK_SKIP_PIXELS),vn=I.getParameter(I.UNPACK_SKIP_ROWS),hi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$t),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt);const R=E.isDataArrayTexture||E.isData3DTexture,Y=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const ct=ht.get(E),Ct=ht.get(O),se=ht.get(ct.__renderTarget),Ue=ht.get(Ct.__renderTarget);Q.bindFramebuffer(I.READ_FRAMEBUFFER,se.__webglFramebuffer),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let We=0;We<Ot;We++)R&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ht.get(E).__webglTexture,H,Zt+We),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ht.get(O).__webglTexture,yt,Ie+We)),I.blitFramebuffer($t,Qt,St,Ft,ne,_e,St,Ft,I.DEPTH_BUFFER_BIT,I.NEAREST);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||ht.has(E)){const ct=ht.get(E),Ct=ht.get(O);Q.bindFramebuffer(I.READ_FRAMEBUFFER,Fe),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,Sn);for(let se=0;se<Ot;se++)R?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.__webglTexture,H,Zt+se):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ct.__webglTexture,H),Y?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.__webglTexture,yt,Ie+se):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ct.__webglTexture,yt),H!==0?I.blitFramebuffer($t,Qt,St,Ft,ne,_e,St,Ft,I.COLOR_BUFFER_BIT,I.NEAREST):Y?I.copyTexSubImage3D(Re,yt,ne,_e,Ie+se,$t,Qt,St,Ft):I.copyTexSubImage2D(Re,yt,ne,_e,$t,Qt,St,Ft);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Y?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Re,yt,ne,_e,Ie,St,Ft,Ot,be,Jt,xe.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Re,yt,ne,_e,Ie,St,Ft,Ot,be,xe.data):I.texSubImage3D(Re,yt,ne,_e,Ie,St,Ft,Ot,be,Jt,xe):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,yt,ne,_e,St,Ft,be,Jt,xe.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,yt,ne,_e,xe.width,xe.height,be,xe.data):I.texSubImage2D(I.TEXTURE_2D,yt,ne,_e,St,Ft,be,Jt,xe);I.pixelStorei(I.UNPACK_ROW_LENGTH,ue),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,De),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gn),I.pixelStorei(I.UNPACK_SKIP_ROWS,vn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hi),yt===0&&O.generateMipmaps&&I.generateMipmap(Re),Q.unbindTexture()},this.initRenderTarget=function(E){ht.get(E).__webglFramebuffer===void 0&&pt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?pt.setTextureCube(E,0):E.isData3DTexture?pt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?pt.setTexture2DArray(E,0):pt.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){S=0,A=0,L=null,Q.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}const yu="https://christmas-nocturne.github.io/",El=yu,N1=["to","message","from"],F1=[24,96,24];function Mu(i){const t=new URLSearchParams;return N1.forEach((e,n)=>t.set(e,i[n])),t}function wu(i){return i.length===3&&i.every((t,e)=>t.length<=F1[e]&&!/[\uD800-\uDFFF]/u.test(t))}function Su(i){if(!wu(i))throw Error("请检查字数或不完整的表情。");const t=i.join(""),e=new TextEncoder().encode(t),n=e.length>t.length*2,s=new Uint8Array(4+(n?t.length*2:e.length));if(s.set([n?2:1,...i.map(r=>r.length)]),n)for(let r=0;r<t.length;r++){const o=t.charCodeAt(r);s[4+2*r]=o&255,s[5+2*r]=o>>8}else s.set(e,4);return"#g="+btoa(String.fromCharCode(...s)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function Tl(i){const t=new URLSearchParams,e=new URLSearchParams(i.slice(1));if(e.has("winter"))return new URLSearchParams({winter:""});if(!e.has("g"))return e;const n=e.get("g");if(!/^[\w-]{6,390}$/.test(n))return t;try{const s=Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),h=>h.charCodeAt(0)),[r,o,a,l]=s;if(r!==1&&r!==2)return t;const c=new TextDecoder(r===2?"utf-16le":"utf-8",{fatal:!0,ignoreBOM:!0}).decode(s.subarray(4));if(o+a+l!==c.length)return t;const f=[c.slice(0,o),c.slice(o,o+a),c.slice(o+a)];return wu(f)&&Su(f)===i?Mu(f):t}catch{return t}}function O1(i,t=globalThis.location?.origin){const e=Su(i),n="#"+Mu(i).toString();return t+"/"===El?El+(e.length<n.length?e:n):yu+n}function z1(i,t){const e=document.getElementById("menu"),n=document.getElementById("wish"),s=new Ls,r=new Kl(-1,1,1,-1,.1,10);r.position.z=4;const o=new gt(1,1),a={value:0},l=new Se({uniforms:{world:{value:i},sky:{value:t},size:{value:o},clock:a},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 st,screen;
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
   }`}),c=new oe(new je,l);c.frustumCulled=!1,s.add(c);let f,h=!0;const u=new ResizeObserver(()=>{h=!0});return u.observe(e),u.observe(n),window.addEventListener("resize",()=>{h=!0}),(d,p)=>{const v=e.open&&e.classList.contains("crystal")?e:!n.hidden&&!document.body.classList.contains("miracle")?n:void 0;if(!v){f=void 0;return}if(v!==f||h){f=v,h=!1;const g=v.getBoundingClientRect(),m=innerWidth,y=innerHeight;o.set(g.width,g.height),c.scale.set(2*g.width/m,2*g.height/y,1),c.position.set((g.left+g.right)/m-1,1-(g.top+g.bottom)/y,0)}a.value=p,d.autoClear=!1,d.render(s,r),d.autoClear=!0}}const j=D,pe=le,Me=Math.PI*2,Pe=(i,t,e)=>new j(Math.sin(i)*t,e,Math.cos(i)*t),we=i=>Math.min(1,Math.max(0,i));class os{positions=[];colors=[];indices=[];point(t,e){return this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.positions.length/3-1}triangle(t,e,n,s){this.indices.push(this.point(t,s),this.point(e,s),this.point(n,s))}geometry(){const t=new Le;return t.setAttribute("position",new ae(this.positions,3)),t.setAttribute("color",new ae(this.colors,3)),t.setIndex(this.indices),t.computeVertexNormals(),t}}class Bn{items=[];colors=[];put(t,e,n,s=new un){this.items.push(new ve().compose(t,s,e)),this.colors.push(n)}rod(t,e,n,s){const r=e.clone().sub(t);this.put(t.clone().lerp(e,.5),new j(n,r.length(),n),s,new un().setFromUnitVectors(new j(0,1,0),r.normalize()))}mesh(t,e){const n=new Po(t,e,this.items.length);return this.items.forEach((s,r)=>{n.setMatrixAt(r,s),n.setColorAt(r,this.colors[r])}),n}}class k1{room=new Ls;camera=new En(32,1,.01,20);turntable=new Ne;wash={value:0};pointer;yaw=0;tilt=0;size=0;near=!1;radius=1;amount=0;portrait=!1;anchors=new gt;bounds=new ni;note=document.getElementById("note");item;copies=new Map;get active(){return!!this.item}get info(){return this.active?{x:this.anchors.x,y:this.anchors.y,r:this.size,turn:this.yaw}:null}constructor(t){const e=new Mo(16769970,2.1),n=new Mo(10014463,2.7);e.position.set(-2,4,3),n.position.set(2,1,-1),this.room.add(e,n,new fu(16773855,9537452,1.44),this.turntable);const s=new oe(new je(2,2),new Se({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{amount:this.wash},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}",fragmentShader:`varying vec2 p;uniform float amount;
    void main(){
     float edge=smoothstep(.04,1.31,length(p));
     gl_FragColor=vec4(mix(vec3(.061,.118,.227),vec3(.017,.039,.101),edge),amount*(.68+.135*edge));
    }`}));s.frustumCulled=!1,s.renderOrder=-100,this.background.add(s);const r=o=>{!this.active||this.pointer||(t.setPointerCapture(o.pointerId),this.pointer={id:o.pointerId,x:o.clientX,y:o.clientY})};t.addEventListener("pointerdown",r),t.addEventListener("pointermove",o=>{!this.active||this.pointer?.id!==o.pointerId||(this.rotate((o.clientX-this.pointer.x)*.009,(o.clientY-this.pointer.y)*.008),this.pointer.x=o.clientX,this.pointer.y=o.clientY)}),t.addEventListener("lostpointercapture",()=>this.pointer=void 0),window.addEventListener("keydown",o=>{!this.active||!o.key.startsWith("Arrow")||(this.rotate(o.key==="ArrowLeft"?-.08:o.key==="ArrowRight"?.08:0,o.key==="ArrowDown"?.065:o.key==="ArrowUp"?-.065:0),o.preventDefault())})}background=new Ls;rotate(t,e){this.yaw=ie.clamp(this.yaw+t,-1.1,1.1),this.tilt=ie.clamp(this.tilt+e,-.59,.59)}open(t){this.item=t;const e=this.copies.get(t)??t.clone();this.copies.set(t,e),e.visible=!0,e.position.set(0,0,0),e.rotation.set(0,0,t.rotation.z),e.scale.setScalar(1),this.bounds.setFromObject(e,!0);const n=this.bounds.getCenter(new j);let s=0;const r=new j;e.traverse(o=>{if(!(o instanceof oe))return;const a=o.geometry.attributes.position;for(let l=0;l<a.count;l++)s=Math.max(s,r.fromBufferAttribute(a,l).applyMatrix4(o.matrixWorld).distanceToSquared(n))}),this.radius=Math.sqrt(s),e.position.sub(n),this.turntable.add(e),this.near=!1,this.yaw=-.105,this.tilt=.05,document.body.classList.add("showpiece")}close(){this.item&&(this.turntable.clear(),this.item=void 0,this.pointer=void 0,document.body.classList.remove("showpiece"))}detail(){return this.near=!this.near,this.near}animate(t){this.amount=we(t)}draw(t,e){if(!this.active||this.amount<=0)return;const n=e.clientWidth,s=e.clientHeight,r=this.note.getBoundingClientRect();this.portrait=n<=740&&s>n;const o=this.portrait?n:r.left,a=this.portrait?r.top:s,l=Math.min(o,a);this.size=l*(this.near?.402:this.portrait?.314:.263);const c=o*.5,f=a*.49;this.anchors.set(c,f);const h=this.camera;h.position.z=3.5,h.setViewOffset(n,s,n/2-c,s/2-f,n,s);const u=h.position.z,d=this.size*2*Math.tan(h.fov*Math.PI/360)/s,p=u*d/Math.sqrt(1+d*d);this.turntable.rotation.set(this.tilt,this.yaw,0,"YXZ"),this.turntable.scale.setScalar(p/this.radius*(.62+.38*this.amount)),this.turntable.position.y=-.42*(1-this.amount),this.wash.value=this.amount,t.autoClear=!1,t.clearDepth(),t.render(this.background,h),t.render(this.room,h),t.autoClear=!0}}const Ln=i=>document.getElementById(i),si=(i,t)=>hn(Ln(i),t);function B1(i,t,e){const n={move:["01　迈出一步",i?"推一下左下角的摇杆，松手就停。":"按住 W 向前走，松开就停。",i?"pad":"",i?"◎":"W"],look:["02　看看四周",i?"在空处用一根手指滑动。":"按住鼠标，在空处拖动。","","↔"],approach:["03　走近一点","选引路，沿星屑走向树下。","nearby","✧"],touch:["03　触碰",i?"轻触一件物品，或点下方亮起的按钮。":"点击附近的物品，或按 E。","interact","✧"],map:["04　选个去处","点「漫游」看看可以去哪里。","map","◇"],photo:["05　留下此刻","点「摄影」，试试推荐机位。","photo","▣"],spots:["05　选个角度","点「机位」，选一幅喜欢的风景。","spots","▣"],leave:["05　停在这里","可隐藏界面直接截屏。点「返回」继续。","leave","▣"],sound:["06　听一听","点右上角音符开启声音。","sound","♪"]};si("moveMark",i?"摇杆":"WASD"),si("moveLine",i?"左下角按住圆点，往想走的方向推。点「快走」加速。":"按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。"),si("lookMark",i?"单指":"拖动"),si("lookLine",i?"滑动看四周，双指张开放大。设置里可调方向与速度。":"鼠标拖动画面看四周，滚轮推近或拉远。"),si("pickMark",i?"轻触":"E"),si("pickLine",i?"走近后轻触物品，或点出现的按钮。":"靠近后点击物品，也可对准后按 E。");let s,r=0,o=0,a="";const l=Ln("coach");let c;function f(){a&&(document.body.classList.remove("coaching"),l.hidden=!0,c?.classList.remove("beckon"),a="")}function h(d=!1){if(s){s=void 0,f();try{localStorage.setItem("winter.preview.L.encounter",d?"done":"skipped")}catch{}d&&e()}}function u(){f(),s="move",r=o=0}return Ln("nearby").onclick=t,Ln("quiet").onclick=()=>h(!0),Ln("finishGuide").onclick=()=>h(),{start:u,stop:h,get active(){return!!s},look(d){s==="look"&&(o+=d)>.031&&(s="approach")},pick(){(s==="touch"||s==="approach")&&(s="map")},map(){s==="map"&&(s="photo")},camera(d){d&&s==="photo"?s="spots":!d&&(s==="leave"||s==="spots")&&(s="sound")},framed(){s==="spots"&&(s="leave")},update(d,p,v,g,m){if(!s)return;if(!v||g!==(s==="spots"||s==="leave")){f();return}if(s==="move"&&(r+=d*p)>.17&&(s="look"),(s==="approach"||s==="touch")&&(s=Ln("interact").hidden?"approach":"touch"),s==="sound"&&(m||Ln("sound").disabled)){h(!0);return}const[y,_,x,T]=n[s],S=s==="spots"&&!Ln("postcards").hidden?"postcards":x,A=s==="approach"&&!Ln("way").hidden,L=s+S+A;a!==L&&(f(),a=L,si("cueTitle",y),si("cueLine",A?i?"推摇杆沿星屑走，滑动看脚下。":"沿星屑按 W 往前走，拖动看脚下。":_),si("cueMark",T),Ln("cueHint").hidden=s!=="look",s==="look"&&si("cueHint","转动太快或太慢？可在右上角「设置」中调整灵敏度"),document.body.classList.add("coaching"),l.dataset.step=s,l.hidden=!1,Ln("nearby").hidden=s!=="approach"||A,Ln("quiet").hidden=s!=="sound",c=S?Ln(S):void 0,c?.classList.add("beckon"))}}}const H1="canvas,#tools,#title button,#film button,#camera button,#coach button,#postcards button,#lingerTools button";function ya(i,t){return i instanceof Element&&!!i.closest(t)}function V1(i){for(const t of["selectstart","contextmenu","dragstart"])document.addEventListener(t,e=>{ya(e.target,H1)&&(e.preventDefault(),t==="contextmenu"&&ya(e.target,"canvas,#pad")&&i())},!0);document.addEventListener("touchcancel",t=>{ya(t.target,"canvas,#pad")&&i()},{capture:!0,passive:!0})}function bu(i,t){try{return i.setPointerCapture(t),i.hasPointerCapture(t)}catch{return!1}}function Al(i,t){try{i.hasPointerCapture(t)&&i.releasePointerCapture(t)}catch{}}const sr=[{place:1,seconds:5.8,from:[-.9,2.64,23.85],to:[.39,2.1,19.14],focus:[1.46,2.07,14],end:[.58,3.96,0],lens:[45,59],bow:.22},{place:2,seconds:5.1,from:[-7.48,2.31,11.33],to:[-10.73,1.76,9.94],focus:[-9.88,1.55,6.1],end:[-10.03,1.79,5.98],lens:[37,58],bow:-.21},{place:4,seconds:6.1,from:[8.58,3.18,15.62],to:[11.21,2.3,12.44],focus:[10.89,2.72,4.32],end:[10.67,2.19,5.93],lens:[40,73],bow:.17},{place:3,seconds:5.1,from:[9.43,3.89,21.62],to:[7.69,3.86,21.25],focus:[8.08,3.8,17.65],end:[7.99,4.31,17.5],lens:[36,56],bow:.12},{place:3,seconds:6.3,from:[5.17,4.13,15.94],to:[5.73,4.54,15.35],focus:[.29,4.84,0],end:[-2,13.92,0],lens:[49,63],bow:.09},{place:0,seconds:5.3,from:[-1.8,1.38,3.91],to:[.84,2.65,3.65],focus:[-.43,1.31,1],end:[.21,3,1],lens:[33,47],bow:.23},{place:0,seconds:7.2,from:[2.9,2.19,9.86],to:[-.53,2.08,11.52],focus:[.05,3.28,0],end:[0,3.07,0],lens:[45,61],bow:.36}],G1=[["广场",6,.75],["木屋",2,.31],["望远镜",3,.52],["山丘",4,.38]];function mh(i,t,e){const{from:n,to:s,focus:r,end:o,lens:a,bow:l,place:c}=sr[i],f=t*t*(3-2*t),h=Math.sin(f*Math.PI),u=new D(...n).lerp(new D(...s),f);u.z+=h*l,u.y+=h*.09;const d=new D(...r).lerp(new D(...o),.5-.5*Math.cos(Math.PI*t)),p=Math.atan2(u.x-d.x,u.z-d.z),v=Math.atan2(d.y-u.y,Math.hypot(u.x-d.x,u.z-d.z))-(i===4?.106*ie.smoothstep(e,.55,1.1):0),g=ie.lerp(a[0],a[1],1-ie.smoothstep(e,.5,1.1));return{p:u,yaw:p,pitch:v,place:c,fov:g+ie.clamp((.46-e)*98,0,13)}}function Ge(i,t){const e=Math.hypot(i,t),n=we((e-1.86)/3.9),s=.18*Math.sin(.86*i+.66*t)+.2*Math.cos(1.2*t-.42*i)+.17*Math.cos(1.56*i+.28*t),r=2.28*Math.exp(-((i-8.7)**2/22+(t-18.4)**2/24)),o=we((Math.max(Math.abs(i-10.8),Math.abs(t-4.1))-2.5)*.72),a=we((Math.hypot((i+8)*.84,t-17.6)-1.76)*.75);return r+.38*(1-o*a)+o*a*(n*(s*(.69+.31*we((2-t)*.3))+.038*Math.sin(i*3.33+t*3.12)+.046*Math.sin(t*4.2)+.021*e)+.012*Math.sin(i*4-t*2)*Math.sin(t*5+i))}const No=Array.from({length:5},(i,t)=>[[-2.45,1.63,-1.82,2.08,-2.36][t],13.7+t*2.28]),Ma=[["圣诞广场","Christmas Square"],["星光小径","Starlight Path"],["低语森林","Whispering Woods"],["月光山丘","Moonlight Hill"],["冬日木屋","The Little Cabin"],["雪上的脚印","Secret Corner"]],io=[["希望","Hope","即使还看不见远方，也请相信手中的微光。","不灭的微光","第二盏路灯下，有一截红色的毛线。"],["勇气","Courage","鸟儿不必看见风的尽头，才决定展开翅膀。","一片羽毛","听一听白桦间，谁在等春天。"],["奇迹","Wonder","今夜望远镜的另一端，也有人许下同一个愿。","一弯新月","月光最高的地方，有一只望向远方的眼睛。"],["回忆","Memory","有些日子已经走远，却仍在我们心里下雪。","雪落之心","那扇亮着的窗，守着去年的信。"],["喜悦","Joy","愿那些微不足道的快乐，也值得你郑重收藏。","一朵雪花","沿小径向西找一串小脚印，白兔在等你。"]],[gh,vh]=No[1],as=[new j(gh-.29,Ge(gh,vh)+1.46,vh+.16),new j(-9.39,Ge(-9.95,6)+1.47,6.21),new j(7.46,Ge(8,17.65)+1.38,17.81),new j(9.74,1.96,6.19),new j(-7.29,1.73,17.99)],Ql=[[-13.6,3.6,8.2],[-12.9,7.8,5],[-14.5,10.3,8],[-11.9,16.4,7.6],[-10,15.1,5.8],[-7.4,14,6.6],[-5.5,15.4,4.7],[-4.9,17.2,4.2],[-13.8,20.8,6.2],[-8,24.2,7],[-5.7,21.4,5.7],[-3.8,24.8,8.1],[4.6,23.8,7],[12.8,19.3,6.8],[14,12.2,8.5],[13.8,6.9,6.4],[13.2,1.6,7.4],[6.3,13.1,3.7],[3.85,17.4,4.8]],tc=[[-11.75,5.42,7],[-8.28,4.76,6.62],[-10.32,3.19,5.3],[-11.27,3.85,6.5],[-8.94,2.53,7.8],[-12.15,14.36,6.7],[-4.63,15.13,4.94],[-11.52,18.23,6.13]],ec=[...Ql.map(([i,t,e])=>[i,t,.21*e+.24]),...tc.map(([i,t])=>[i,t,.5]),...No.map(([i,t])=>[i,t,.59]),[-9.95,6,1.01],[8,17.65,1.09],[12.13,6.71,.53],[-8,17.6,1.28],[-7.94,.38,2.42],[7.94,.38,2.42],[0,0,3.04]];function xh(i,t){return i<-12.34-1e-4||i>12.5+1e-4||t>24.62+1e-4||t<1.05+1.93*ie.smoothstep(Math.abs(i),3.5,6)-1e-4||i>7.91+1e-4&&t<6.99-1e-4?!1:!ec.some(([n,s,r])=>(i-n)**2+(t-s)**2<(r-1e-4)**2)}function Qn(i,t,e){for(let n=0;n<8;n++){const s=i.x,r=i.z;i.x=ie.clamp(i.x,-12.34,12.5),i.z=ie.clamp(i.z,1.05+1.93*ie.smoothstep(Math.abs(i.x),3.5,6),24.62),i.x>7.91&&i.z<6.99&&(i.x-7.91<6.99-i.z?i.x=7.91:i.z=6.99);for(const[o,a,l]of ec){const c=i.x-o,f=i.z-a,h=c*c+f*f;if(h<l*l){const u=Math.sqrt(h);i.x=o+(u?c/u:0)*l,i.z=a+(u?f/u:1)*l}}if((i.x-s)**2+(i.z-r)**2<1e-12)break}return t!==void 0&&e!==void 0&&!xh(i.x,i.z)&&xh(t,e)&&(i.x=t,i.z=e),i}function Tr(i,t){if(Math.min(i.z,t.z)<2.981){const a=Math.ceil(Math.hypot(i.x-t.x,i.z-t.z)*10);for(let l=1;l<a;l++){const c=ie.lerp(i.x,t.x,l/a);if(ie.lerp(i.z,t.z,l/a)<1.05+1.93*ie.smoothstep(Math.abs(c),3.5,6))return!1}}const e=t.x-i.x,n=t.z-i.z,s=e*e+n*n;if(s<1e-5)return!0;const r=7.911,o=6.989;if(Math.max(i.x,t.x)>r&&Math.min(i.z,t.z)<o&&(i.x>r&&i.z<o||t.x>r&&t.z<o||e!==0&&i.z+(r-i.x)*n/e<o))return!1;for(const a of ec){const l=a[0]-i.x,c=a[1]-i.z,f=ie.clamp((e*l+n*c)/s,0,1);if((l-e*f)**2+(c-n*f)**2<(a[2]-5e-4)**2)return!1}return!0}const Fo=[];for(let i=4;i<=24;i+=2)for(let t=-12;t<=12;t+=2){const e=Qn(new j(t,0,i));e.x===t&&e.z===i&&Fo.push(e)}function W1(i,t){if(i.z<12.1||i.x<-4&&i.z<13.1)return es(i,t);const e=new j(-1.03,0,10.86),n=new j(-4.4,0,9.78);return i.x<-9.45&&i.z<19.4?es(i,new j(-9.1,0,12.1)).slice(0,-1).concat([new j(-9.1,0,12.1),t]):[...es(i,e),n,...es(n,t).slice(1)]}const wa=new Int8Array(Fo.length**2);function X1(i,t,e,n){if(i<2||t<2)return Tr(e,n);const s=(Math.min(i,t)-2)*Fo.length+Math.max(i,t)-2;return wa[s]||(wa[s]=Tr(e,n)?1:-1),wa[s]>0}function es(i,t,e=!1){if(Tr(i,t))return[i,t];const n=[i,t,...Fo],s=n.map(()=>1/0),r=n.map(()=>-1),o=new Set([0]);for(s[0]=0;o.size;){const l=[...o].reduce((c,f)=>s[c]+n[c].distanceTo(t)<s[f]+n[f].distanceTo(t)?c:f);if(l===1)break;o.delete(l),n.forEach((c,f)=>{const h=n[l].distanceTo(c),u=s[l]+h;h>5.7&&f!==1&&l!==0||u>=s[f]||!X1(l,f,n[l],c)||(o.add(f),r[f]=l,s[f]=u)})}if(e&&r[1]<0)return[];const a=[t];for(let l=r[1];l>0;l=r[l])a.unshift(n[l]);return[i,...a]}function ke(i=93271){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const bs=53;class q1{age=-1;origin=0;waiting=!1;get pending(){return this.waiting}get ready(){return this.age>=bs}get flying(){return this.waiting||this.age>=0&&!this.ready}restore(t){this.waiting=!1,this.age=t?bs:-1}invite(t){this.origin=t,this.age=-1,this.waiting=!0}advance(t,e,n){return n?this.waiting?(this.waiting=!1,this.age=e?bs:0,!0):(this.flying&&(this.age=e?bs:Math.min(bs,this.age+t)),!1):!1}}function Y1(i){const t=ke(692),e=new je(2,2),n=new pu;n.setIndex(e.index),n.setAttribute("position",e.attributes.position);const s=[],r=[],o=[],a=[[1,.82,.5],[.46,.94,.81],[.76,.69,1],[1,.66,.58],[.57,.82,1]];for(let p=-2;p<86;p++)for(let v=0;v<(p===-2?1:5);v++){const g=as[v];s.push(v,p,t(),t()),r.push(g.x+.045,g.y+.06,g.z+.192),o.push(...a[v])}for(const[p,v,g]of[["grain",s,4],["sourcePoint",r,3],["tint",o,3]])n.setAttribute(p,new Bs(new Float32Array(v),g));const l={value:0},c={value:0},f={value:0},h={value:1},u=new Se({uniforms:{age:l,first:c,breath:f,focal:h,sceneDepth:{value:i}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn,vertexShader:`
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
  }`}),d=new oe(n,u);return d.frustumCulled=!1,d.renderOrder=10,d.visible=!1,{mesh:d,update(p,v,g,m,y,_,x){l.value=p.age*40/bs,c.value=p.origin,f.value=_?0:.75*Math.sin(v*1.07)+.18*Math.sin(v*2.23)+.07*Math.cos(v*4.67),h.value=g.projectionMatrix.elements[5]*m*.5,d.visible=!x&&l.value>=0,n.instanceCount=p.ready?1:6+5*(y?28:g.aspect<.82?48:86)}}}const Oo=new j(.76,.55,-.34).normalize(),Xn=`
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
`,_h=`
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
}`,yh=`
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
}`;class ki{centers=[];u=[];v=[];colors=[];shape=[];course=[];bounds=new ni;padding=0;rnd;constructor(t=941){this.rnd=ke(t)}get count(){return this.shape.length/3}stroke(t,e,n,s,r,o,a={}){const l=new j().crossVectors(n,e);if(l.lengthSq()<1e-12)return;l.setLength(r*.5);const c=new j().crossVectors(l,n).setLength(s*.5),f=o.clone().convertLinearToSRGB();this.centers.push(t.x,t.y,t.z),this.u.push(c.x,c.y,c.z),this.v.push(l.x,l.y,l.z),this.colors.push(f.r,f.g,f.b,a.alpha??1),a.course&&this.course.push(...a.course),this.shape.push(a.bend??0,a.height??r*.06,this.rnd()),this.bounds.expandByPoint(t),this.padding=Math.max(this.padding,s+r)}tiles(t,e,n){const s=new Map;for(let o=0;o<this.count;o++){const a=3*o,l=4*o,c=new j().fromArray(this.centers,a),f=[c.x,c.y,c.z].map(u=>Math.floor((u+t*.5)/t)).join("/");let h=s.get(f);h||(h=new ki,s.set(f,h)),h.centers.push(c.x,c.y,c.z),h.bounds.expandByPoint(c),h.u.push(this.u[a],this.u[a+1],this.u[a+2]),h.v.push(this.v[a],this.v[a+1],this.v[a+2]),h.colors.push(this.colors[l],this.colors[l+1],this.colors[l+2],this.colors[l+3]),h.shape.push(this.shape[a],this.shape[a+1],this.shape[a+2]),e.flow&&h.course.push(this.course[l],this.course[l+1],this.course[l+2],this.course[l+3]),h.padding=this.padding}const r=new Ne;for(const o of s.values()){const a=o.batch(e);a.renderOrder=n,r.add(a)}return r}batch(t={}){const e=new pu,n=[],s=[],r=t.segments??3,o=t.solid?3:2;for(let l=0;l<=r;l++)for(let c=0;c<o;c++){n.push(2*l/r-1,2*c/(o-1)-1,0);const f=l*o+c;l<r&&c<o-1&&s.push(f,f+o,f+1,f+1,f+o,f+o+1)}e.setIndex(s),e.instanceCount=this.count,e.setAttribute("position",new ae(n,3));for(const[l,c,f]of[["anchor",this.centers,3],["along",this.u,3],["across",this.v,3],["pigment",this.colors,4],["relief",this.shape,3]])e.setAttribute(l,new Bs(new Float32Array(c),f));t.flow&&e.setAttribute("course",new Bs(new Float32Array(this.course),4)),e.boundingSphere=this.bounds.getBoundingSphere(new Bi),e.boundingSphere.radius+=this.padding+(t.flow?18:0);const a=new Se({transparent:!t.solid,side:ze,depthTest:t.depth??!0,depthWrite:!!t.solid,defines:{BREEZE:!!t.flow,HALO:!!t.halo,GROUND:!!t.ground,SOLID:!!t.solid},uniforms:{...t.flow?{channel:{value:t.flow.channel},span:{value:t.flow.span},pace:{value:t.flow.pace}}:{},phase:t.time??{value:0},amount:t.amount??{value:1},lamplight:t.light??{value:0},polarLight:t.aurora??{value:0}},vertexShader:t.ground?`varying vec2 vGround;
`+_h.replace("st=position.xy;","st=position.xy;vGround=anchor.xz;"):_h,fragmentShader:t.ground?`varying vec2 vGround;
`+yh:yh});return a.forceSinglePass=!0,new oe(e,a)}}function j1(i,t,e,n,s,r){const o=t(n,s),a=(t(n+.04,s)-o)*25,l=(t(n,s+.04)-o)*25,c=new j(-a,1,-l).normalize(),f=new j(.46+l*.65,0,-a*.6+.095*Math.sin(n*1.1+s*.7)+.09*(e()-.5)),h=new le([6716357,9210059,5666980,10738671,14277355,8169929][Math.floor(e()*6)]);h.multiplyScalar(.38+Math.max(c.dot(Oo),0)*.8),i.stroke(new j(n,o+.008,s),f,c,r,r*(.09+.17*e()),h,{alpha:.22+e()*.5,bend:(e()-.5)*1.3,height:.004})}function Z1(i,t,e={value:1},n=16,s=27){const r=ke(i),o=new os,a=[],l=new ki(i+3);for(let d=0;d<n;d++){const p=.125+.857*d/n,v=7+Math.floor(3*r()),g=.235*(1-p)**.79;for(let m=0;m<v;m++){let y=function(k,U){return Pe(_+U*(.37+.19*k),.006+x*k,p+S-k*T-.033*k*Math.abs(U)-x*.1*Math.sin(k*4))};const _=Me*(m+.34*r())/v+d*2.39,x=g*(.58+.62*r()),T=x*(.2+.32*r())-.018,S=r()*.038,A=new pe([1056834,1188674,1914190,1454148,1654610][Math.floor(5*r())]),L=r()>.33,M=Pe(_,.74,.65).normalize(),b=.32+.63*Math.max(M.dot(Oo),0)+.19*r(),P=new pe(L?7903427:2839138).multiplyScalar(b*.68),F=o.positions.length/3;for(let k=0;k<=3;k++){const U=k/3;for(let G=0;G<=4;G++){const W=G*.5-1,q=y(U+(k===3?r()*.14:0),W),at=A.clone().lerp(P,Math.min(1,U*(1.18-.76*Math.abs(W))*(.63+.57*r())));if(o.point(q,at),a.push(U,W),G&&k){const nt=F+k*5+G;o.indices.push(nt-6,nt-1,nt,nt-6,nt,nt-5)}}}if(s<16){const k=ke(i*7+d*83+m*1147);for(let U=0;U<5;U++){const G=U*.46-.93,W=y(.71,G),q=y(.95,G+.15),at=y(1.06+k()*.21,G+(k()-.5)*.4);at.y-=k()*.041,o.triangle(W,q,at,A.clone().lerp(P,k()*.88)),a.push(.71,G,.95,G+.15,1.17,G)}}const V=ke(i+d*83+m*1181);for(let k=0;k<s;k++){const U=V,G=s<16?.46+U()*.62:.23+U()*.81,W=U()*2-1,q=y(G,W);q.y+=.003+U()*.008;const at=y(G+.14,W+(W>0?1:-1)*(.04+U()*.31)).sub(q),bt=Pe(_+Math.PI*.5,1,0).cross(at).normalize();bt.y<0&&bt.negate();const Dt=L&&Math.abs(W)<.66&&U()<.77,qt=new pe(Dt?U()<.32?11258084:7248072:U()>.5?2708849:2310236).multiplyScalar(b*(.58+.68*U())),Kt=.012+x*(.12+.26*U());l.stroke(q,at,bt,Kt,.005+.014*U(),qt,{height:.002,bend:U()-.5})}}}const c=o.geometry();c.setAttribute("uv",new ae(a,2));const f=new Se({uniforms:{amount:e},defines:{STROKES:t!=="geometry"},side:ze,vertexColors:!0,vertexShader:`varying vec3 c;varying vec2 v;varying float depth;
  void main(){vec4 p=modelViewMatrix*vec4(position,1.);depth=-p.z;c=color;v=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 c;varying vec2 v;varying float depth;uniform float amount;
  ${Xn}
  void main(){
   vec3 tint=c;
   #ifdef STROKES
    vec2 u=vec2(v.x,v.y*(1.+.77*v.x));
    float mark=filbert(u*vec2(4.,9.))+.62*filbert(u*vec2(9.,24.)+8.);
    tint*=1.+amount*mark*1.14;
   #endif
   gl_FragColor=vec4(mix(tint,vec3(.126,.192,.342),.62*smoothstep(11.,32.,depth)),1.);
   #include <colorspace_fragment>
  }`}),h=new Ne;h.add(new oe(c,f));const u=new oe(new Un(.003,.014,.97,7),new ei({color:1516089}));return u.position.y=.482,h.add(u),l.count&&h.add(l.batch({solid:!0,segments:2})),h}function Mh(i,t,e){const s=new os,r=[],o=e?66:46,a=e?8.91:6.75,l=7;for(let f=0;f<=500;f++){const h=Me*f/500,u=h+(e?.78:0),d=Math.sin(u*5+Math.sin(u*9))*.45+Math.sin(u*13)*.33+Math.sin(u*23)*.17+.07*Math.sin(u*71)+.07*Math.cos(u*119),p=a*(1+d*.58),v=we(.42+.26*Math.cos(u*24)+.16*Math.sin(u*61)+.24*Math.sin(u*14)+.13*Math.sin(u*123));for(let g=0;g<=l;g++){const m=g/l,y=h+.041*m*Math.sin(u*12)+.013*Math.sin(u*38+m*5)*m,_=o+4*Math.sin(u*7)-m*12+Math.sin(u*49+m),x=Pe(Math.PI-y,_,p*(1-m)-m*1.9),T=we((.5-m+.2*Math.sin(u*31)+.16*Math.sin(u*107+m*4))*3),S=new pe(e?4808593:2571882).lerp(new pe(e?8032697:5534886),v*(.31+T*.69));S.lerp(new pe(11256287),T*we(v-.42)*.46);const A=s.point(x,S);r.push(f*.43+m*3.6,m*12),g&&f&&s.indices.push(A-l-2,A-l-1,A,A-l-2,A,A-1)}}const c=s.geometry();c.setAttribute("uv",new ae(r,2)),i.add(new oe(c,new Se({side:ze,vertexColors:!0,uniforms:t,vertexShader:`varying vec2 st;varying vec3 tint;
   void main(){st=uv;tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;varying vec3 tint;uniform float paint,aurora;uniform vec3 hue;
   ${Xn}
   void main(){
    float k=filbert(st.yx*vec2(1.4,4.8))+.74*filbert(st.yx*vec2(3.,8.)+.45);
    vec3 c=tint*(1.+k*(.13+paint*.27));
    c+=aurora*hue*.055;
    gl_FragColor=vec4(mix(c,vec3(.124,.183,.33),smoothstep(2.,17.,st.y)*.79),1.);
    #include <colorspace_fragment>
   }`})))}function J1(i,t){const e=ke(i),n=new os,s=t>7?7:5;for(let r=0;r<t;r++){const o=.143+r*.855/t,a=(1-o)*.125,l=.221*(1-o)**.79+.011,c=r*2.02;for(let f=0;f<s;f++){const h=Me*(f+.16*e())/s+c,u=l*(.83+.51*e()),d=new j(0,Math.min(1,o+.148+e()*.052),0),p=o+.032*e()-a*.48,v=Pe(h-.73,u*.61,p+.042),g=Pe(h,u*(.91+.31*e()),p-.009),m=Pe(h+.8,u*.55,p+.016),y=Pe(h,u*.89,p-.039-e()*.068),_=new pe(e()>.43?5469336:2904184).multiplyScalar(.46+.26*e()+.39*Math.max(0,Pe(h,.87,.49).dot(Oo))),x=new pe(1320774).multiplyScalar(.63+.66*e());if(n.triangle(d,v,g,x),n.triangle(d,g,m,_.clone().multiplyScalar(.57)),n.triangle(v,y,m,x),t>5){const T=Pe(h-.37,u*1.13,p-.056);n.triangle(v,g,T,_.clone().multiplyScalar(.71))}t>7&&(n.triangle(v,g,d.clone().lerp(m,.41),_),n.triangle(g,y,m,x))}}return n.geometry()}function K1(i,t){const e=ke(4811);Mh(i,t,!0),Mh(i,t,!1);const n=[],s=new ei({side:ze,vertexColors:!0});s.onBeforeCompile=l=>{l.uniforms.painter=t.paint,l.vertexShader=`varying vec3 twig;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
twig=position;`),l.fragmentShader=`varying vec3 twig; uniform float painter;
`+Xn+l.fragmentShader.replace("#include <opaque_fragment>",`
    vec2 uvTree=vec2(twig.y+.52*length(twig.xz),twig.x+.43*twig.z);
    outgoingLight*=1.+(.58+painter*.9)*filbert(uvTree*vec2(18.,104.));
    #include <opaque_fragment>`)};for(const[l,c,f,h]of[[5,163,28,4.72],[7,119,19,4.61],[9,54,12,3.75]]){const u=Array.from({length:6},()=>new Bn);for(let d=0;d<c;d++){const p=((d+e()*.87)/c-.5)*5.4,v=f+e()*4+.74*Math.cos(p*11);if(Math.abs(p)>1.59&&v<20&&v*Math.sin(Math.PI-Math.abs(p)-1.06)<4)continue;const g=(.49+e()*.7)*h*(.92+.19*Math.cos(p*14)),m=Pe(Math.PI-p,v,0);if(m.z>1.6&&m.z<27&&Math.abs(m.x)<14.5)continue;m.y=Ge(m.x,m.z)-g*.088,n.push([m.x,m.z,g]);const y=g*(.53+.47*e());u[Math.floor(d*6/c)].put(m,new j(y,g,y),new pe().setScalar(.52+e()*.54),new un().setFromEuler(new Mn(.05*(e()-.5),e()*Me,(e()-.5)*.19)))}if(l===5){const d=ke(761);for(let p=0;p<51;p++){const v=2.8+d()*4.42,g=p*.83-20.74,m=28.5+3.12*d(),y=new j(g,Ge(g,m)-v*.106,m);u[p<25?0:5].put(y,new j(v*.84,v,v*.91),new pe(.45,.56,.74)),n.push([g,m,v])}}u.forEach((d,p)=>i.add(d.mesh(J1(l*53+p,l),s)))}const r=[[-1.58,8.68,8.78],[-1.31,7.9,7.3],[-1.08,9.2,5.36],[-.96,11.3,4.16],[-.85,7.25,5.99],[-.647,10.2,4.83],[-.447,8.8,3.59],[-.27,10.5,2.58],[.35,10.1,2.42],[.53,9.3,5.26],[.712,8.6,4.51],[.914,9.4,4.29],[1.166,9.5,5.82],[1.421,8.25,6.43],[1.62,7.91,9.15]],o=Ql;for(const[l,c,f]of o)r.push([Math.atan2(l,-c),Math.hypot(l,c),f]);const a=[];return r.forEach(([l,c,f],h)=>{const u=Z1(9348+h*11,"hybrid",t.paint,h<15?14:10,h<15?9:6),d=Pe(Math.PI-l,c,0);d.y=Ge(d.x,d.z)-f*.066,u.position.copy(d);const p=f*(.84+e()*.26);u.rotation.y=e()*Me,u.rotation.z=(e()-.5)*.12,u.scale.set(p,f,p),i.add(u),a.push(u),n.push([d.x,d.z,f])}),{roots:n,near:a}}const nc=[[-1.28,2.47,.72,.5,.28,9709110],[-.28,2.39,.49,.38,-.2,14727034],[1.12,2.15,.65,.67,-.32,1462864]];function $1(i,t){const n=new je(2,2,148,148).rotateX(-Math.PI/2),s=n.attributes.position,r=[],o=a=>a*(10+36*a*a);for(let a=0;a<s.count;a++){const l=o(s.getX(a)),c=o(s.getZ(a));s.setXYZ(a,l,Ge(l,c),c);let f=1;for(const[h,u,d]of i){const p=l-h,v=c-u;if(Math.abs(p)>d||Math.abs(v)>d)continue;const g=Math.hypot(p,v)/d,m=Math.abs(p*.72+v*.695)/d;f=Math.min(f,.47+.53*we(g*3.1),.58+.42*we(m*6+g*.76+(p-v>0?.5:0)))}r.push(f)}return n.computeVertexNormals(),n.setAttribute("shade",new ae(r,1)),new oe(n,new Se({uniforms:t,vertexShader:`attribute float shade;varying vec3 n,p;varying float occlusion;
   void main(){occlusion=shade;p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 n,p;varying float occlusion;uniform float light,paint,aurora; uniform vec3 hue;
   ${Xn}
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
   }`}))}function Q1(i,t){const{roots:e,near:n}=K1(i,t);i.add($1(e,t));const s=ke(3017),r=new ki(981);for(let f=0;f<6700;f++){const h=s()*Me,u=2.28+7.6*s();j1(r,Ge,s,Math.cos(h)*u,Math.sin(h)*u,.144+.42*s())}const o={value:t.paint.value*.51},a=r.batch({segments:2,ground:!0,...t,amount:o});a.onBeforeRender=()=>{o.value=t.paint.value*.51},a.renderOrder=2,i.add(a);const l=new ki(601),c=new Bn;for(let f=0;f<116;f++){const h=Me*s(),u=3.68+s()*5.76,d=Math.sin(h)*u,p=Math.cos(h)*u,v=(.135+s()**2*.27)*we(Math.abs(d)/2.87+.25);for(let g=0;g<22;g++){const m=d+s()*.51,y=p+s()*.34,_=new j(m,Ge(m,y)-.04,y),x=new j((s()-.5)*.51,v*(.54+s()*.62),.27*(s()-.5)),T=new pe([3429243,3362924,6852275,3492720,2047579][g%5]);l.stroke(_.clone().addScaledVector(x,.5),x,new j(s()-.5,0,s()-.5),x.length(),.009+s()*.024,T,{bend:s()*2.65,height:.002}),f%6===0&&g%4===0&&c.put(_.clone().add(x),new j(.017,.021,.016),new pe(10305616))}}return i.add(l.batch({solid:!0,segments:2}),c.mesh(new Vn(1,0),new yo)),n}function Es(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Le;let c=0;for(let f=0;f<i.length;++f){const h=i[f];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0;const h=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+f);f+=i[u].attributes.position.count}l.setIndex(h)}for(const f in r){const h=wh(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){const d=[];for(let v=0;v<o[f].length;++v)d.push(o[f][v][u]);const p=wh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}return l}function wh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new pn(o,e,n);let l=0;for(let c=0;c<i.length;++c){const f=i[c];if(f.isInterleavedBufferAttribute){const h=l/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){const v=f.getComponent(u,p);a.setComponent(u+h,p,v)}}else o.set(f.array,l);l+=f.count*e}return s!==void 0&&(a.gpuType=s),a}const Qs=new D;function zn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Qs.copy(t),Qs[n]=0,Qs.normalize();const c=.5*o/(o+a),f=1-Qs.angleTo(i)/l;return Math.sign(Qs[e])===1?f*c:a/(o+a)+c+c*(1-f)}class zo extends Mi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,f=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new D,g=.5/o;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=f.x*Math.sign(l.x)+c.x*r,h[m+1]=f.y*Math.sign(l.y)+c.y*r,h[m+2]=f.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[y+0]=zn(v,c,"z","y",r,n),d[y+1]=1-zn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-zn(v,c,"z","y",r,n),d[y+1]=1-zn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-zn(v,c,"x","z",r,t),d[y+1]=zn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-zn(v,c,"x","z",r,t),d[y+1]=1-zn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-zn(v,c,"x","y",r,t),d[y+1]=1-zn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=zn(v,c,"x","y",r,t),d[y+1]=1-zn(v,c,"y","x",r,e);break}}static fromJSON(t){return new zo(t.width,t.height,t.depth,t.segments,t.radius)}}const en=16104532,sn=16773055,wo=11135743,Eu=new Hn({vertexColors:!0,metalness:.41,roughness:.31,side:ze});Eu.onBeforeCompile=i=>{i.vertexShader=`varying vec3 grain;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
grain=position;`),i.fragmentShader=`varying vec3 grain;
`+Xn+i.fragmentShader.replace("#include <opaque_fragment>",`
  float fleck=filbert(grain.xy*vec2(76.,260.)+grain.z*21.);
  outgoingLight=outgoingLight*(.85+.32*fleck)+diffuseColor.rgb*.38;
  #include <opaque_fragment>`)};class Tn{parts=[];put(t,e,n=0,s=0,r=0,o=0){const a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),a.rotateZ(o),a.translate(n,s,r);const l=new Float32Array(a.attributes.position.count*3),c=new le(e);for(let f=0;f<l.length;f+=3)c.toArray(l,f);a.setAttribute("color",new pn(l,3)),this.parts.push(a)}oval(t,e,n,s,r,o=r,a=r,l=0){this.put(new yi(1,14,9).scale(r,o,a),t,e,n,s,l)}stroke(t,e,n,s){const r=new ii(e.map(([o,a])=>new j(o,a,s)));this.put(new rs(r,Math.max(3,e.length*3),n,6),t)}enamel(t,e,n,s=.018,r=.004){const o=new Zl(e.map(a=>new gt(...a)));this.put(new Do(o,{depth:s,bevelThickness:r,bevelSize:r,bevelSegments:3}),t,0,0,n-s/2)}star(t,e,n,s,r,o=5){this.enamel(t,Array.from({length:o*2},(a,l)=>{const c=l*Math.PI/o,f=l%2?r*.44:r;return[e+Math.sin(c)*f,n+Math.cos(c)*f]}),s,r*.14,r*.046)}mesh(t=Eu){return new oe(Es(this.parts),t)}}function tv(i,t){const e=[],n=[];function o(c,f){const h=Math.cos(c*1.989),u=Math.cos(1.989),d=Math.max(1e-4,(h-u)/(1-u));return new j(.013-.21*h+.075*d*(1-Math.cos(f)),.212*Math.sin(c*1.989),.065*Math.sin(f)*d**.74)}for(let c=0;c<=92;c++)for(let f=0;f<32;f++){const h=c*32+f,u=c*32+(f+1)%32;e.push(...o(c/92*2-1,f*Me/32).toArray()),c&&n.push(h-32,u-32,h,u-32,u,h)}const a=new Le;a.setAttribute("position",new ae(e,3)),a.setIndex(n),a.computeVertexNormals();const l=new Hn({roughness:.27,transparent:!0,opacity:.87,side:ze,depthWrite:!1});l.onBeforeCompile=c=>{c.vertexShader=`varying vec3 moon;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
moon=position;`),c.fragmentShader=`varying vec3 moon;
`+Xn+c.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 arc=vec2(atan(moon.y,.07-moon.x),length(vec2(moon.x-.048,moon.y)));
   float pigment=filbert(arc*vec2(7.,128.))+.45*filbert(arc*vec2(19.,305.));
   float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.4);
   vec3 pearl=mix(vec3(.27,.52,.84),vec3(1.,.78,.32),smoothstep(.141,.249,arc.y+.021*sin(3.*arc.x)));
   outgoingLight=pearl*(.53+.41*pigment+.18*outgoingLight)+edge*vec3(.69,.58,.25)+vec3(.06,.05,.033);
   diffuseColor.a=.77+.18*edge;
   #include <opaque_fragment>`)},i.add(new oe(a,l));for(const c of[0,Math.PI,.52]){const f=Array.from({length:42},(h,u)=>o(u/21-.975,c));t.put(new rs(new ii(f),64,c===.52?.0016:.0034,7),c===Math.PI?sn:en)}t.star(sn,.069,.04,.006,.052,4),t.star(en,.145,-.064,.011,.021,4);for(let c=0;c<11;c++){const f=o(-.69+c*.134,1.14);t.oval(c%2?sn:en,f.x,f.y,f.z,.0038+.0022*Math.cos(c*1.8))}for(let c=0;c<8;c++)t.oval(c%2?wo:sn,.12+.047*Math.sin(c*2.1),.154-c*.036,.032,.002+c%3*.0016)}function So(i){const t=new Ne,e=new Tn;if(i===0){e.star(en,0,0,0,.197),e.star(11225891,0,0,.023,.142),e.star(sn,0,0,.038,.111),e.oval(16025397,0,0,.055,.039,.039,.027);for(let n=0;n<5;n++)e.oval(sn,.155*Math.sin(n*Me/5),.155*Math.cos(n*Me/5),.02,.009)}else if(i===1){for(const n of[-1,1])for(let s=0;s<13;s++){const r=s/13,o=-.131+.3*r,a=.035*Math.sin(o*7),l=n*(.031+.068*Math.sin(2.9*r))*(n<0?.82:1)*(s===4?.73:1);e.enamel([6799054,12116690,16768923,15267291][(s+(n+1))%4],[[a,o],[a+l,o+.07-r*.019],[a+.48*l,o+.059],[a,o+.037]],.006*Math.sin(s),.009,.0017)}e.stroke(en,[[-.026,-.219],[-.031,-.124],[.005,.023],[.04,.221]],.006,.017),t.rotation.z=-.23}else if(i===2)tv(t,e);else if(i===3){const n=new Zl;n.moveTo(0,-.167),n.bezierCurveTo(-.24,.009,-.143,.216,0,.094),n.bezierCurveTo(.143,.216,.24,.009,0,-.167);for(const[s,r,o]of[[1,0,en],[.88,.023,11805251],[.8,.035,14564683]])e.put(new Do(n,{depth:.03,bevelSize:.009,bevelThickness:.01,bevelSegments:4,curveSegments:24}).scale(s,s,1),o,0,0,r-.03);e.star(sn,0,0,.051,.05,4),e.stroke(16751485,[[-.1,.042],[-.079,.085],[-.05,.083]],.005,.047)}else if(i===4){for(let n=0;n<6;n++){const s=n*Me/6,r=(o,a=0)=>[Math.sin(s)*o+Math.cos(s)*a,Math.cos(s)*o-Math.sin(s)*a];e.stroke(wo,[[0,0],r(.187)],.009,0);for(const o of[.078,.117])e.stroke(o>.1?sn:wo,[r(o+.036,-.039),r(o),r(o+.036,.039)],.006,.006);e.oval(sn,...r(.18),0,.013)}e.star(en,0,0,.014,.073,6),e.oval(12253951,0,0,.027,.033)}else if(i===5){e.put(new zo(.345,.229,.026,2,.011),13871224);for(const n of[-1,1])e.enamel(n>0?15849124:15519899,[[n*.167,-.107],[n*.167,.106],[n*.014,-.008]],.015,.004,.0023);e.enamel(16770233,[[-.165,-.107],[.165,-.107],[0,.016]],.022,.005,.002),e.enamel(12289369,[[-.165,.099],[.165,.099],[0,-.042]],.026,.006,.002),e.enamel(16772041,[[-.167,.109],[.167,.109],[.015,-.025],[-.015,-.025]],.031,.006,.0024),e.stroke(13015378,[[-.15,.104],[-.078,.045],[0,-.019],[.078,.045],[.15,.104]],.0014,.036),e.oval(8460327,0,-.018,.04,.043,.041,.012),e.put(new Dn(.034,.0039,6,26),12336186,0,-.018,.049),e.star(en,0,-.018,.052,.021,6)}else{const n=[[0,.135],[.027,.134],[.045,.128],[.063,.115],[.075,.102],[.083,.085],[.087,.058],[.092,.028],[.109,-.055],[.146,-.097],[.146,-.116],[.125,-.114],[.084,-.047],[.068,.05],[0,.097]];e.put(new Ws(n.map(([s,r])=>new gt(s,r)),48),14258242);for(const[s,r]of[[.138,-.084],[.145,-.11],[.093,.02]])e.put(new Dn(s,.006,8,36).rotateX(1.57),sn,0,r);e.oval(12411177,0,-.128,0,.037,.041,.037),e.put(new Dn(.039,.006,8,30),en,0,.157),e.star(sn,0,-.014,.103,.032,4);for(let s=0;s<24;s++){const r=Me*s/24;e.put(new Rr(.006).scale(1,1.46,1),s%2?10505759:sn,.114*Math.sin(r),-.062,.114*Math.cos(r))}}return t.add(e.mesh()),t}const Is={value:0};function ev(){Is.value=0}function nv(i,t,e){if(!i.name||e)return!1;const n=Math.floor(Is.value*16);return Is.value+=t,n!==Math.floor(Is.value*16)}function Ni(i,t,e="",n=!1){const s=new uu({vertexColors:n,transparent:!0,depthWrite:!1,side:ze,shininess:67});return s.customProgramCacheKey=()=>t+e,s.onBeforeCompile=r=>{r.uniforms.minute=Is;const o=`uniform float minute; varying vec3 cellPos;
`;r.vertexShader=o+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cellPos=position;
`+e),r.fragmentShader=o+Xn+r.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 q=cellPos;
   vec3 ray=normalize(vViewPosition);
   float edge=pow(max(0.,1.-abs(dot(normal,ray))),1.7);
   vec3 env=reflect(-ray,normal);
   float windowLight=pow(max(0.,dot(env,normalize(vec3(-.52,.54,.66)))),28.);
   float rimLight=pow(max(0.,dot(env,normalize(vec3(.88,.26,-.47)))),19.);
   ${t}
   #include <opaque_fragment>`)},new oe(i,s)}const rr=(i,t=44)=>new Ws(i.map(e=>new gt(...e)),t);function bo(i,t){return new rs(new ii(i),i.length*3,t,7)}function iv(i,t,e){const n=new Le,s=[],r=[];for(let o=0;o<=i;o++)for(let a=0;a<=t;a++){s.push(...e(o/i,a/t).toArray());const l=o*(t+1)+a;o&&a&&r.push(l-t-2,l-t-1,l,l-t-2,l,l-1)}return n.setAttribute("position",new ae(s,3)),n.setIndex(r),n.computeVertexNormals(),n}function sv(){const i=new Ne,t=new Tn,e=ke(1125);i.name="A Heart in Snow";const n=(f,h)=>{const u=Math.sin(h),d=Math.cos(h)*(1+.37*u)*(1-.58*Math.min(0,u)**2),p=.145*d*Math.sin(f),v=Math.exp(-((p/.045)**2))*ie.smoothstep(u,.38,1),g=.006+.185*u-.061*v+.081*p*(.4+u);return new j(p-.012*u+.008*Math.sin(2*h),g,.083*d*Math.cos(f)*(1-.32*v))},s=(f,h)=>{const u=iv(112,f,(p,v)=>h(Me*(p-.5),v)),d=u.attributes.normal;for(let p=0;p<=f;p++){const v=p+112*(f+1),g=new j().fromBufferAttribute(d,p).add(new j().fromBufferAttribute(d,v)).normalize();d.setXYZ(p,...g.toArray()),d.setXYZ(v,...g.toArray())}return u},r=Ni(s(58,(f,h)=>n(f,(h-.5)*Math.PI)),`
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
  diffuseColor.a=.49+.38*depth+.52*edge;`);r.renderOrder=1,i.add(r);const o=f=>1.083+.085*Math.sin(f*3+.7)+.053*Math.sin(f*8)+.033*Math.cos(f*21)+.018*Math.sin(f*41),a=s(16,(f,h)=>{const u=Math.max(0,(h-.13)/.87),d=o(f)+(Math.PI*.5-o(f))*u,p=n(f,d),v=ie.smoothstep(h,0,.21),g=.0024+.0024*Math.sin(f*4+.55)*Math.sin(Math.PI*u)+.0011*Math.cos(f*20+3*u)*(1-u);return p.y+=v*g-.002*(1-v),p.x+=.002*v*(1-u)*Math.sin(f),p.z+=.002*v*(1-u)*Math.cos(f),p}),l=new Hn({color:15593203,emissive:4738147,roughness:.96,side:ze});i.add(new oe(a,l));for(let f=0;f<170;f++){const h=Me*e(),u=n(h,o(h)-.26*e()**4+.02),d=6e-4+.0029*e()**2;t.put(new Vn(d),f%4?15398143:wo,u.x+.001*Math.sin(h),u.y+.001,u.z+.0016*Math.cos(h))}for(let f=0;f<9;f++){const h=f*.34-1.37,u=n(h,o(h)-.18*e()),d=.003+.005*e();for(let p=0;p<3;p++){const v=d*Math.cos(p*1.047),g=d*Math.sin(p*1.047);t.stroke(14678783,[[u.x-v,u.y-g],[u.x+v,u.y+g]],51e-5,u.z+.0026)}}const c=Ni(rr([[0,-.049],[.006,-.047],[.011,-.042],[.012,-.036],[.011,-.03],[.006,-.02],[.002,-.009],[.0015,.001],[0,.003]]),`
  float t=mod(minute,7.8);
  outgoingLight=vec3(.085,.185,.34)+vec3(.6,.82,1.)*(edge+1.4*windowLight+.86*rimLight+1.3*(1.-smoothstep(-.049,-.041,q.y)));
  diffuseColor.a=(.38+.62*edge+.59*windowLight)*(1.-smoothstep(5.99,6.39,t));`,`
  float t=mod(minute,7.8),grow=smoothstep(.1,5.98,t);
  float detach=smoothstep(5.84,6.09,t);
  float fall=clamp(t-5.9,0.,.5);
  transformed.xz*=sqrt(grow)*(1.-.92*smoothstep(-.027,-.004,position.y)*smoothstep(5.5,5.99,t));
  transformed.y=grow*mix(position.y,-.033+.56*position.y,detach)-.4*fall*fall;`);return c.position.set(.012,-.178,0),i.add(c,t.mesh()),i}function rv(){const i=new Ne,t=new Tn;i.name="The Unfading Light";const e=9986616,n=15117666,s=5059376,r=6832172,o=(v,g,m,y)=>t.put(new Dn(v,m,7,44).rotateX(Math.PI/2),y,0,g);t.put(rr([[0,-.161],[.076,-.161],[.083,-.157],[.083,-.15],[.077,-.146],[.073,-.125],[.069,-.119],[.05,-.113],[.04,-.109],[0,-.109]]),e),t.put(rr([[0,-.111],[.043,-.111],[.042,-.102],[.026,-.09],[.026,-.083],[.015,-.08],[0,-.08]]),r);for(const[v,g,m,y]of[[.083,-.151,.003,n],[.076,-.141,.002,s],[.071,-.12,.0023,n],[.066,-.104,.004,r],[.029,-.085,.002,n],[.074,.078,.003,n],[.046,.086,.003,s],[.051,.119,.002,n]])o(v,g,m,y);t.put(new Un(.005,.007,.016,10),3416613,0,-.074),t.put(rr([[0,.072],[.075,.072],[.074,.078],[.047,.089],[.042,.091],[.04,.114],[.052,.117],[.051,.122],[.028,.132],[0,.133]]),r);for(let v=0;v<14;v++){const g=Me*v/14;t.put(new Mi(.009,.013,.002).rotateY(g),2694433,...Pe(g,.041,.103).toArray())}for(const v of[-1,1]){const g=(m,y)=>new j(v*m,y,0);t.put(bo([g(.068,-.133),g(.095,-.106),g(.098,-.035),g(.09,.047),g(.079,.081),g(.045,.098)],.0068),e),t.oval(s,v*.088,.064,0,.011,.012,.01),t.oval(n,v*.088,.064,.009,.006)}const a=Array.from({length:21},(v,g)=>{const m=g*Math.PI/20;return new j(.095*Math.cos(m),.064+.142*Math.sin(m)**.72,-.026*Math.sin(m))});t.put(bo(a,.0036),e),t.put(new Un(.009,.009,.024,14).rotateZ(Math.PI/2),n,.081,-.098,0),t.put(new Un(.012,.012,.006,16).rotateZ(Math.PI/2),n,.095,-.098,0);const l=t.mesh(new Hn({vertexColors:!0,metalness:.52,roughness:.38,side:ze})),c="float fire=.91+.076*sin(4.7*minute+.77*cos(minute*3.1))+.05*cos(7.9*minute)+.073*sin(2.87*minute);";l.material.onBeforeCompile=v=>{v.uniforms.minute=Is,v.vertexShader=`varying vec3 localP;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localP=position;`),v.fragmentShader=`varying vec3 localP; uniform float minute;
`+Xn+v.fragmentShader.replace("#include <opaque_fragment>",c+`
   float grain=filbert(localP.xy*vec2(82.,480.)+localP.z*50.);
   float coat=.45+.19*sin(localP.x*120.+sin(localP.y*58.))+.3*grain;
   outgoingLight=outgoingLight*(.61+coat*.54)+diffuseColor.rgb*(.18+grain*.24);
   outgoingLight+=vec3(.65,.215,.029)*fire*exp(-112.*dot(localP,localP))*max(.0,1.-abs(normal.z));
   #include <opaque_fragment>`)};const f=[[.052,-.104],[.068,-.09],[.075,-.06],[.073,-.023],[.065,.029],[.061,.074]],h=new jl(f.map(v=>new gt(...v))),u=Ni(new Ws(h.getPoints(32),52),c+`
  float drift=.007*sin(2.13*minute);
  float pool=exp(-dot(q.xy-vec2(drift,-.018),q.xy-vec2(drift,-.018))*270.)*fire;
  float pane=exp(-abs(env.x+.76)*22.)*smoothstep(.2,.68,env.z)*(.76+.14*sin(67.*q.y));
  float grain=filbert(q.yx*vec2(53.,415.));
  outgoingLight=vec3(.06,.12,.23)+vec3(1.,.32,.042)*pool*(.88+.15*grain)
   +edge*vec3(.31,.39,.52)+.47*windowLight+.28*rimLight+pane*.64;
  diffuseColor.a=.042+.24*edge+.26*pool+.32*windowLight+.32*pane;`);u.renderOrder=3;const d=Ni(rr([[0,-.071],[.009,-.067],[.016,-.058],[.021,-.046],[.022,-.037],[.019,-.023],[.011,.001],[.007,.018],[.003,.032],[0,.045]],36),c+`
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
   transformed.y+=f*(.009*cos(minute*4.7)+.005*sin(6.3*minute));`),p=Ni(new yi(1,24,20).scale(.053,.079,.053),c+`
  outgoingLight=vec3(1.,.34,.05);diffuseColor.a=.17*pow(1.-edge,4.)*fire;`);return p.position.y=-.022,p.renderOrder=2,i.add(l,u,d,p),i}function ov(){if(Ar().get("rays")==="8")return av();const i=new Ne,t=new os;i.name="The Guiding Star";const e=(a,l,c)=>new j(Math.sin(a)*l,Math.cos(a)*l,c),n=[.191,.162,.164,.202,.16,.166],s=(a,l,c,f,h)=>{h===1?t.triangle(a,l,c,new le(f)):t.triangle(l,a,c,new le(f))};for(let a=0;a<6;a++){const l=Math.PI*a/3,c=n[a],f=.021*Math.sin(a*3.84+.6),h=e(l,c,f);for(const u of[1,-1]){const d=new j(0,0,.077*u),p=e(l+.034,.058,.059*u),v=e(l-.017,c*.63,.024*u+f*.56),g=e(l,c-.009,.007*u+f);for(const m of[-1,1]){const y=e(l+m*Math.PI/6,.067,0),_=e(l+m*Math.PI/6,.041,.046*u),x=e(l+m*.237,.099,f*.26),T=e(l+m*.063,c-.018,f*.82),S=x.clone().lerp(v,.47);S.z+=.007*u;const A=(L,M,b,P)=>s(L,M,b,P,m*u);A(d,_,p,16772541),A(_,y,p,m>0?14459760:16768151),A(y,x,S,16772550),A(y,S,p,m>0?16768157:16759909),A(p,S,v,m<0?16773074:16164435),A(S,x,T,m>0?16108177:12879961),A(S,T,v,m>0?16773083:16760932),A(v,T,g,16770220),A(g,T,h,16775391)}}}const r=Ni(t.geometry(),`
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
   transformed.xy*=1.+smoothstep(.04,.16,r)*(.031*sin(1.53*minute+2.*a)+.023*cos(2.02*minute-a));`,!0),o=Ni(new Vn(.036,2),`
  outgoingLight=vec3(2.1,1.42,.52)*(.98+.056*sin(minute*2.26));
  diffuseColor.a=.85-.49*edge;`);return r.renderOrder=1,i.add(o,r),i}function av(){const i=new Ne,t=new os,e=new Tn;i.name="The Guiding Star";const n=(a,l,c=0)=>new j(Math.sin(a*Math.PI/8)*l,Math.cos(a*Math.PI/8)*l,c),s=a=>n(a,a%4?.146:a%8?.214:.263),r=a=>new le(a);for(let a=0;a<8;a++){const l=a*2,c=s(l),f=n(l-1,.071),h=n(l+1,.071);for(const u of[-1,1]){const d=new j(0,0,.08*u),p=n(l,.083,.042*u),v=c.clone().lerp(p,.43);v.z+=.012*u;const g=f.clone().lerp(c,.27);t.triangle(f,g,v,r(a%2?14847544:15705434)),t.triangle(g,c,v,r(16772013)),t.triangle(f,v,p,r(16774366)),t.triangle(h,p,v,r(12216613)),t.triangle(h,v,c,r(a%2?5780562:7750180)),t.triangle(f,p,d,r(16774607)),t.triangle(d,p,h,r(15314772))}e.put(bo([f,c],.00135),en),e.put(bo([c,h],.00135),en);for(let u=0;u<3;u++){const d=n(l+.18*u+.24,.095+u*.042+.013*Math.cos(a),.026*Math.sin(a+u));e.oval(u===1?en:sn,...d.toArray(),.002+u*9e-4)}}const o=Ni(t.geometry(),`
  float rayDist=length(q.xy);
  float etch=filbert(vec2(rayDist*42.,atan(q.x,q.y)*18.));
  float arm=floor(atan(q.x,q.y)*1.27324+.5);
  float shimmer=pow(max(0.,sin(minute*(1.41+.17*sin(arm))+.57*sin(minute*.83+arm*1.7)+arm*4.28)),9.);
  float heartGlow=exp(-rayDist*rayDist*1360.)*(1.39+.14*cos(minute*2.1));
  float flash=shimmer*exp(-pow(abs(rayDist-.112-.05*sin(minute*.89+arm))*34.,2.));
  outgoingLight=diffuseColor.rgb*(.31+.23*outgoingLight+.3*etch)+vec3(1.,.71,.34)*heartGlow+edge*.22+windowLight*.48+vec3(1.,.92,.71)*flash;
  diffuseColor.a=.74+.22*edge+.27*heartGlow+.18*flash;`,"",!0);return i.add(o,e.mesh()),i}const tr=i=>ie.smoothstep(i,0,1),Sh=new WeakMap;function lv(i){const t=Sh.get(i);if(t)return t;i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert(),n=new ni,s=new j;i.traverse(o=>{if(!(o instanceof oe))return;const a=o.geometry.attributes.position,l=e.clone().multiply(o.matrixWorld);for(let c=0;c<a.count;c++)n.expandByPoint(s.fromBufferAttribute(a,c).applyMatrix4(l))});const r=n.getBoundingSphere(new Bi);return Sh.set(i,r),r}class cv{constructor(t,e){this.camera=t,this.sparks.visible=!1,this.sparks.frustumCulled=!1,e.add(this.sparks)}camera;sparks=new Po(new Rr(1),new ei({color:16767880}),17);dot=new Ye;shot;note=document.getElementById("note");t=0;closing=-1;spin=0;snowfall=0;settled=!1;w=0;h=0;clearWidth=0;clearHeight=0;size=0;projected=new j;point=new j;pivot=new j;get active(){return!!this.shot}get leaving(){return this.closing>=0}get item(){return this.shot?.item}get info(){return this.active?{x:this.projected.x,y:this.projected.y,r:this.size,world:this.point.toArray(),leaving:this.leaving}:null}compose(t,e,n){const s=this.camera,r=s.position.clone(),o=s.quaternion.clone(),a=s.zoom,l=lv(t),[c,f,,h]=nc[n?e:0],u=n?new j(c,h-.14,f):as[e].clone(),d=r.clone().sub(u);d.y=0;const p=d.length();p<.01&&d.set(0,0,1),d.normalize();const v=Qn(u.clone().addScaledVector(d,Math.max(1.66,p-.28*we(p-1.74))));v.y=r.y+(n?-.12:.025);const g=v.clone().sub(u);g.y=0,g.normalize();const m=new j(-g.z,0,g.x),y=u.clone().addScaledVector(g,n?.4:.62);y.y+=n?e===0?1.13:.99:e===2?.515:.47,y.addScaledVector(m,n?[.248,-.38,-.14][e]:e===2?.344:e===0?.39:.109);const _=new un().setFromRotationMatrix(new ve().lookAt(v,y,s.up)),x=v.distanceTo(y),T=Math.min(n?.274:.307,x*.184),S=t.parent;S.updateWorldMatrix(!0,!1);const A=S.matrixWorld.clone().invert(),L=S.getWorldQuaternion(new un).invert().multiply(_);return{item:t,box:n,index:e,p:r,q:o,zoom:a,shell:l,origin:u,goal:y,eye:v,orientation:_,localQ:L,inverse:A,depth:x,radius:T,towards:g}}begin(t,e,n){this.shot=this.compose(t,e,n),this.snowfall=0,ev();const s=!n&&e===3;this.sparks.material.color.setHex(s?14282239:16767880),this.sparks.count=s?13:17,this.spin=0,this.closing=-1,this.t=0,this.settled=!1,document.body.classList.add("unwrapping")}close(){if(!this.shot)return;const{p:t,q:e,zoom:n,item:s}=this.shot,r=this.camera;r.position.copy(t),r.quaternion.copy(e),r.zoom=n,r.clearViewOffset(),r.updateMatrixWorld(),this.sparks.visible=s.visible=!1,this.shot=void 0,this.closing=-1,document.body.classList.remove("unwrapping")}collect(){this.leaving||(this.closing=0)}tick(t,e,n){if(!this.shot)return!1;const s=nv(this.shot.item,t,e);if(n)return!1;const{item:r,box:o,index:a,p:l,q:c,zoom:f,shell:h,origin:u,goal:d,eye:p,orientation:v,localQ:g,inverse:m,depth:y,radius:_,towards:x}=this.shot,T=this.camera,S=innerWidth,A=innerHeight;if(o&&a===0&&!e&&(this.spin+=t*.42),!s&&this.settled&&!this.leaving&&S===this.w&&A===this.h)return!1;this.w=S,this.h=A,this.leaving?this.closing=e?1:we(this.closing+t/.82):this.t=e?6:Math.min(6,this.t+t),this.settled=this.t>=6;const L=this.t,M=tr(this.closing),b=tr(L/(o?1.62:1.34))*(1-M),P=tr((L-(o?.68:0))/(o?.94:1.21)),F=tr((6-L)/2)*P,V=S<=740&&A>S;if(!this.leaving){const nt=this.note.getBoundingClientRect();this.clearWidth=V?S:Math.max(.49*S,nt.left),this.clearHeight=V?Math.max(.46*A,nt.top):A}const k=this.clearWidth||S,U=this.clearHeight||A,W=Math.min(k*(V?.196:.18),U*(o?.134:.159),A*.168)*Math.sqrt(y*y-_*_)/_;T.position.lerpVectors(l,p,b),Qn(T.position),T.quaternion.copy(c).slerp(v,b),T.zoom=ie.lerp(f,ie.clamp(2*W*Math.tan(T.fov*Math.PI/360)/A,.52,4.45),b),T.setViewOffset(S,A,(S*.5-k*.52)*b,(A*.5-U*(o?.332:.405))*b,S,A),T.updateMatrixWorld(),this.point.lerpVectors(u,d,P),o&&this.point.addScaledVector(x,-.23*Math.sin(P*Math.PI)),o||this.point.addScaledVector(x,.23*(1-P)),this.point.y+=.027*Math.sin(L*2.96)*F+.123*M,r.quaternion.copy(g),r.rotateY(.33*Math.sin(this.spin)-.14-.96*(1-P)+.34*Math.sin(L*1.68)*F+M*.84),r.rotateZ(.074*Math.sin(this.spin*.83)),r.rotateZ(!o&&a===1?-.27:-.055+.049*Math.sin(L*2.7)*F);const q=_/h.radius*(.13+.87*P)*(1-tr(this.closing*1.49));if(r.visible=q>.002&&(!o||L>.68),r.scale.setScalar(q),r.position.copy(this.point).applyMatrix4(m).sub(this.pivot.copy(h.center).multiplyScalar(q).applyQuaternion(r.quaternion)),this.projected.copy(this.point).project(T),this.projected.set((this.projected.x+1)*S/2,(1-this.projected.y)*A/2,0),this.size=q*h.radius*T.projectionMatrix.elements[5]*A/(2*Math.max(.1,T.position.distanceTo(this.point))),!o&&a===3){if(this.sparks.visible=!e&&P>.01,e)return!0;this.snowfall+=t;for(let nt=0;nt<this.sparks.count;nt++){const bt=(nt*.618+this.snowfall*(.14+.012*(nt%5)))%1,Dt=nt*2.4,qt=this.dot;qt.position.set(Math.sin(Dt)*.91+.089*Math.sin(5*bt+Dt),.84-1.83*bt,.55*Math.cos(Dt)),qt.position.multiplyScalar(_).applyQuaternion(v).add(this.point),qt.scale.setScalar((.002+.003*(.5+.5*Math.sin(37*nt)))*Math.sin(Math.PI*bt)*P*(1-M)),qt.updateMatrix(),this.sparks.setMatrixAt(nt,qt.matrix)}return this.sparks.instanceMatrix.needsUpdate=!0,!0}const at=this.leaving?this.closing:we((L-(o?.78:.32))/3.3);if(this.sparks.visible=!e&&at>0&&at<1,this.sparks.visible){for(let nt=0;nt<this.sparks.count;nt++){const bt=we(at*1.39-nt%5*.094),Dt=Me*nt*.382+bt*1.16,qt=_*(this.leaving?.21+bt*1.24:.72+.45*bt),Kt=this.dot;Kt.position.set(Math.sin(Dt)*qt,Math.cos(Dt)*qt*.72+_*(bt-.62),Math.sin(Dt*4)*qt*.39),Kt.position.applyQuaternion(v).add(this.point),Kt.scale.set(.005,.011,.004).multiplyScalar((1+.34*Math.cos(nt*9))*Math.sin(bt*Math.PI)),Kt.updateMatrix(),this.sparks.setMatrixAt(nt,Kt.matrix)}this.sparks.instanceMatrix.needsUpdate=!0}return!0}get finished(){return this.closing===1}}const pr=new j(8,Ge(8,17.65)+1.773,17.65),Vs={yaw:.89,pitch:.604},Cl=1.014,hv=ie.degToRad,ji=i=>ie.smoothstep(i,0,1);function uv(){const i=new Ne,t=new Tn,e=1518918,n=11893305,s=16764535;i.position.copy(pr);function r(l,...c){t.put(new Ws(c.map(([f,h])=>new gt(h,f)),48).rotateX(-Math.PI/2),l)}r(e,[-.83,.103],[-.76,.146],[.36,.15],[.46,.178],[.87,.178]),r(791333,[.99,.165],[.85,.15],[.31,.129],[-.77,.128],[-.824,.073],[-.99,.059]),r(n,[.28,.149],[.33,.184],[.79,.191],[.82,.197],[.855,.193]),r(e,[.82,.192],[.839,.209],[.983,.209],[1,.201],[1,.17],[.86,.17]),r(n,[-.959,.085],[-.95,.099],[-.844,.102],[-.827,.121],[-.78,.125],[-.755,.151]),r(1316644,[-.928,.095],[-.988,.11],[-1.009,.097],[-Cl,.082],[-Cl,.064],[-1,.058],[-.962,.06]);for(const[l,c,f]of[[.995,.19,.014],[.863,.209,.006],[.814,.196,.006],[.69,.19,.004],[.657,.19,.002],[.364,.186,.009],[.306,.171,.007],[.068,.151,.011],[-.068,.151,.011],[-.589,.15,.006],[-.627,.15,.004],[-.754,.149,.009],[-.879,.103,.009],[-.977,.11,.004],[-1.012,.076,.005]])t.put(new Dn(c,f,7,48),s,0,0,-l);for(let l=0;l<40;l++){const c=l*Math.PI/20;t.put(new Mi(.005,.004,l%5?.021:.048),s,.192*Math.sin(-c),.192*Math.cos(c),-.736,c)}for(const l of[-1,1])t.put(new Un(.065,.065,.09,28).rotateZ(Math.PI/2),n,l*.169,0),t.oval(s,l*.222,0,0,.017,.045,.045);const o=new Hn({vertexColors:!0,metalness:.46,roughness:.34,side:ze});i.add(t.mesh(o));const a=new uu({color:2049633,emissive:795451,specular:9824511,shininess:74,transparent:!0,opacity:.77});for(const[l,c,f]of[[-.944,.165,-1],[.981,.058,1]]){const h=new oe(new yi(c,40,14).scale(1,1,.16),a);h.position.z=l,i.add(h);const u=new Io(0,0,.79*c,.78*c,.66,2.27),d=new oe(new rs(new ii(u.getPoints(20).map(p=>new j(p.x,p.y,l+f*c*.104))),22,.016*c,5),new ei({color:11131620}));i.add(d)}return i.rotation.set(Vs.pitch,Vs.yaw,0,"YXZ"),i}class fv{tube=uv();progress=0;back=!1;home;wide=!1;get angles(){return[this.offset.x,this.offset.y]}aim=new gt;offset=new gt;power=1;focus=1;rim={value:0};blink={value:0};aspect={value:1};aperture=new oe(new je(2,2),new Se({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{aspect:this.aspect,rim:this.rim,blink:this.blink},vertexShader:"varying vec2 xy;void main(){xy=position.xy;gl_Position=vec4(xy,0.,1.);}",fragmentShader:`varying vec2 xy;uniform float aspect,rim,blink;
   void main(){
    vec2 p=xy*vec2(aspect,1.)/min(1.,aspect);
    float r=length(p),h=atan(p.y,p.x);
    float edge=smoothstep(.914,.93,r);
    float light=.35+.19*cos(h-1.1)+.1*cos(h*3.);
    float brass=light*(1.-smoothstep(.001,.005,abs(r-.944)))+.18*(1.-smoothstep(.001,.003,abs(r-.955)));
    float a=max(edge,.69*smoothstep(.58,.965,r));
    vec3 ink=mix(vec3(.011,.018,.046),vec3(.044,.068,.119),exp(-8.*abs(r-.95)));
    gl_FragColor=vec4(ink+brass*vec3(1.,.76,.39),max(blink,a*rim));
   }`}));constructor(){this.aperture.renderOrder=100,this.aperture.frustumCulled=!1,this.aperture.visible=!1}get active(){return!!this.home}get viewing(){return this.progress===1&&!this.back}get through(){return this.progress>=.8}get magnification(){return this.focus}begin(t){this.wide=!1,this.reset(),this.progress=0,this.back=!1;const e=new j(0,0,1.82).applyQuaternion(this.tube.quaternion).add(pr);e.y=pr.y-.27,this.home={p:t.position.clone(),q:t.quaternion.clone(),fov:t.fov,zoom:t.zoom,path:new ii(es(t.position.clone(),e))},this.aperture.visible=!0}reset(){this.aim.set(0,0),this.power=1}leave(){this.back=!0}turn(t,e,n=!1){if(!this.viewing)return;const s=this.wide?1.42:.168,r=this.wide?-.405:-.105,o=this.wide?.81:.105,a=n?this.wide?.78:.65:this.wide?.81:.38;this.aim.x=ie.clamp(this.aim.x+t*a/this.focus,-s,s),this.aim.y=ie.clamp(this.aim.y+e*(a+.04)/this.focus,r,o)}zoom(t){this.power=ie.clamp(this.power+t,.81,1.46)}update(t,e,n){const s=this.home,r=this.progress=n?this.back?0:1:we(this.progress+e/(this.back?-1.36:2.15)),o=ji(r/.54),a=ji((r-.42)/.34),l=ji((r-.77)/.21),c=n?1:1-Math.exp(-e*19);this.offset.lerp(this.aim,c),this.offset.distanceToSquared(this.aim)<1e-9&&this.offset.copy(this.aim),this.focus=ie.lerp(this.focus,this.power,c),Math.abs(this.focus-this.power)<1e-5&&(this.focus=this.power),this.tube.rotation.set(Vs.pitch+this.offset.y*l,Vs.yaw+this.offset.x*l,0,"YXZ");const f=new j(0,0,Cl+.099).applyQuaternion(this.tube.quaternion).add(pr);t.position.copy(s.path.getPointAt(o)).lerp(f,a),t.quaternion.copy(s.q).slerp(this.tube.quaternion,ji(r/.71));const h=2*Math.atan(Math.tan(hv(10.6))/Math.min(1,t.aspect)/this.focus);t.fov=ie.lerp(s.fov,ie.radToDeg(h),l),t.zoom=ie.lerp(s.zoom,1,o),t.updateProjectionMatrix(),t.updateMatrixWorld(),this.rim.value=ji((r-.62)/.15),this.aspect.value=t.aspect,this.blink.value=ji((r-.702)/.08)*(1-ji((r-.823)/.17)),this.tube.visible=!this.through,!r&&this.back&&(this.home=void 0,this.aperture.visible=!1,this.offset.set(0,0),this.focus=1)}}const dv=new j(12.13,1.62,6.71),pv=pr,mv=new ni(new j(8.58,0,2.07),new j(13,3.64,6.05)),gv=[...Ql.map(([i,t,e])=>[i,t,.124*e,e*.87]),...tc.map(([i,t,e])=>[i,t,.136,e]),...No.map(([i,t])=>[i,t,.099,1.8]),[-9.95,6,.13,1.45],[-8.01,17.66,.26,1.02],[-8.68,0,.98,7],[7.91,.4,1.03,7]].map(([i,t,e,n])=>({x:i,z:t,r:e,top:Ge(i,t)+n}));function vv(i,t){const e=[...as.map((h,u)=>({p:h.clone().add(new j(0,-.329,0)),i:u,kind:"sock",r:.41,limit:3.65,label:"拾起圣诞袜"})),...nc.map(([h,u,d,p],v)=>({p:new j(h,p*.56,u),i:v,kind:"gift",r:d*.594,limit:4.35,label:"打开礼盒"})),{p:new j(0,6.37,0),i:-2,kind:"star",r:.419,limit:7.7,label:"触碰树顶星"},{p:dv,i:0,kind:"post",r:.369,limit:3.6,label:"打开信箱"},{p:pv,i:0,kind:"lens",r:.46,limit:3.6,label:"透过望远镜"},...t.map((h,u)=>({p:h,i:u,kind:"ball",r:.147,limit:u>=t.length-4?4.67:4.45,label:"轻拨挂饰"}))],n=new Kd,s=new gt,r=new j,o=new Ro,a=new j;let l=!1;function c(h){const u=i.position,d=h.p,p=u.distanceTo(d);if(p>h.limit)return!1;if(h.kind==="star")return Math.hypot(u.x,u.z)<(l?6.35:5.71)&&(l||i.rotation.x>.367);if(h.kind==="ball"&&d.x*u.x+d.z*u.z<.095)return!1;o.set(u,r.subVectors(d,u).normalize());const v=o.intersectBox(mv,a);if(v&&v.distanceTo(u)<p-.14)return!1;const g=d.x-u.x,m=d.z-u.z,y=Math.max(.01,g*g+m*m);for(const _ of gv){const x=((_.x-u.x)*g+(_.z-u.z)*m)/y;if(!(x<0||x>1||u.y+(d.y-u.y)*x>_.top)&&(u.x+g*x-_.x)**2+(u.z+m*x-_.z)**2<_.r**2)return!1}for(let _=1;_<10;_++){const x=a.lerpVectors(u,d,_*.1);if(Ge(x.x,x.z)>x.y||x.x*x.x+x.z*x.z<(.86*Math.max(0,1-x.y/6))**2)return!1}return!0}function f(h,u,d=!1,p){n.setFromCamera(s.set(h/innerWidth*2-1,1-u/innerHeight*2),i);let v,g=1/0,m=!1;const y=(innerWidth<700?24:15)*2*Math.tan(i.fov*Math.PI/360)/(i.zoom*innerHeight);for(const _ of e){if(p&&!p(_))continue;const x=_.p.distanceTo(i.position);if(d&&x>_.limit)continue;const T=a.copy(_.p).project(i);if(Math.abs(T.x)>.996||Math.abs(T.y)>.992||Math.abs(T.z)>1)continue;if(l&&_.kind==="star"){const L=T.x*innerWidth*.5+innerWidth*.5-h,M=-T.y*innerHeight*.5+innerHeight*.5-u,b=innerWidth<740?38:29;if(c(_)&&(d?Math.abs(T.x)<.59&&Math.abs(T.y)<.67:L*L+M*M<b*b))return{hit:_,far:!1}}const S=d?Math.hypot(T.x,T.y)*.68+(_.kind==="sock"?-.3:0):n.ray.distanceToPoint(_.p)/Math.max(_.r,x*y),A=_.kind==="ball"&&_.i>=t.length-4?.12:0;if(!(S>=1||S+x*.014-A>=g)){if(!c(_)){m=!0;continue}g=S+x*.014-A,v=_}}return{hit:v,far:m}}return{find:f,targets:e,sight:c,get shining(){return l},set shining(h){l=h;const u=e.find(d=>d.kind==="star");u.limit=h?8.2:7.7,u.label=h?"轻触星光":"触碰树顶星"}}}function xv(i,t){const e={value:0},n=new oe(new je(1.9,1.04),new Se({transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn,uniforms:{clock:t,wind:e},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float clock,wind; varying vec2 p;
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
  }`}));n.position.z=-1.02,n.renderOrder=-.5,i.add(n);const s=new Le,r=[],o=ke(1925);for(let l=0;l<62;l++)r.push(o(),o(),o());s.setAttribute("position",new ae(r,3));const a=new wr(s,new Se({transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn,uniforms:{clock:t,wind:e},vertexShader:`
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
  }`}));return a.frustumCulled=!1,a.renderOrder=3,i.add(a),(l,c,f,h)=>{e.value+=c?0:l,n.visible=h&&t.value>9,a.visible=!c&&t.value>17.7,s.setDrawRange(0,f?25:62)}}const po=.44,Tu=1.03,_v={stars:[[-.268,.083],[-.114,.062],[.005,-.012],[.167,.109],[.145,.011],[-.135,-.107],[-.172,-.046],[.083,.094],[.011,-.055]],brush:[[[-.268,.083],[-.178,.081],[-.114,.062],[-.053,.032],[.005,-.012]],[[-.268,.083],[-.151,.033],[-.082,-.017],[-.038,-.035]],[[-.23,.061],[-.156,.048],[-.083,.017],[-.038,-.026]],[[.005,-.012],[.035,.034],[.083,.094],[.167,.109]],[[.167,.109],[.119,.076],[.091,.035],[.077,.005]],[[.14,.094],[.096,.076],[.061,.024]],[[.005,-.012],[.076,.004],[.12,.022],[.145,.011],[.181,.004]],[[.181,.004],[.14,-.006],[.075,-.038],[.011,-.055],[-.05,-.064],[-.135,-.107]],[[-.038,-.035],[-.078,-.049],[-.172,-.046],[-.093,-.073],[-.135,-.107]]]},yv={stars:[[-.274,.081],[-.123,.064],[0,-.029],[.126,.068],[.275,.103],[-.083,-.011],[.086,-.006],[0,-.083]],brush:[[[-.274,.081],[-.206,.085],[-.123,.064],[-.053,.021],[0,-.029]],[[-.274,.081],[-.181,.053],[-.083,-.011],[-.024,-.042]],[[-.217,.068],[-.12,.032],[-.058,-.005]],[[0,-.029],[.058,.031],[.126,.068],[.208,.097],[.275,.103]],[[.275,.103],[.211,.075],[.086,-.006],[.024,-.042]],[[.215,.081],[.131,.032],[.063,.001]],[[-.024,-.042],[0,-.083],[.024,-.042]],[[-.037,-.025],[0,-.048],[.037,-.023]]]};function Mv(i,t){const e=[],n=[],s=[],r=[],o=ke(32446),a=48;i.brush.forEach((f,h)=>{const u=new ii(f.map(([d,p])=>new j(d,p,0)));for(let d=0;d<4;d++){const p=d===0?0:(o()-.5)*.0095,v=d===0?1:.58,g=11.64+.52*h+.082*d;for(let m=0;m<=a;m++){const y=m/a,_=u.getPointAt(y),x=u.getTangentAt(y),T=Math.sin(Math.PI*y)**.52*(.00186+59e-5*o())*(d===0?1:.44),S=p*Math.sin(Math.PI*y)+44e-5*Math.sin(y*27+d*1.71),A=e.length/3;for(const L of[-1,1])e.push(_.x-x.y*(S+T*L),_.y+x.x*(S+T*L),-1),n.push(y,L),r.push(g,v);m&&s.push(A-2,A-1,A,A-1,A+1,A)}}});const l=new Le;for(const[f,h]of Object.entries({position:e,uv:n,ink:r}))l.setAttribute(f,new ae(h,f==="position"?3:2));l.setIndex(s);const c=new oe(l,new Se({side:ze,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0,uniforms:{clock:t},vertexShader:`attribute vec2 ink;varying vec4 mark;void main(){
   mark=vec4(uv,ink);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`uniform float clock;varying vec4 mark;
   void main(){
    float f=(clock-mark.z)*.65-mark.x;
    float edge=1.-smoothstep(.36,1.,abs(mark.y));
    float gap=.79+.16*sin(127.*mark.x+mark.z)+.09*cos(43.*mark.x-mark.z);
    float lead=1.-smoothstep(.0,.23,abs(f));
    gl_FragColor=vec4(mix(vec3(1.,.762,.374),vec3(1.,.97,.741),lead+.27*edge),
       clamp((.46+.51*edge)*mark.w*gap*smoothstep(-.08,.025,f)+lead*.27,0.,1.));
   }`}));return c.renderOrder=1,c}function wv(i,t){const e=t==="B"?yv:_v,n=new Ne,s={value:-1};n.rotation.set(Tu,po,0,"YXZ"),n.scale.setScalar(97),i.add(n);const r=Mv(e,s),o=new Po(new je,new Se({uniforms:{clock:s},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`uniform float clock;varying vec2 v;varying float power,primary;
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
   }`}),e.stars.length);e.stars.forEach(([u,d],p)=>o.setMatrixAt(p,new ve().makeTranslation(u,d,-1))),o.frustumCulled=!1,o.renderOrder=2,n.add(r,o);const a=new oe(new je(2,2),new Se({uniforms:{clock:s},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float clock;void main(){
   float a=smoothstep(7.,15.,clock)*(.41+.23*(1.-v.y));
   gl_FragColor=vec4(.02,.052,.148,a);
  }`}));a.frustumCulled=!1,a.renderOrder=-1,n.add(a);const l=new je(1,1,24,1),c=[];for(let u=0;u<l.attributes.position.count;u++){const d=l.attributes.uv.getX(u);c.push(.86*d*d,.78*d*d,.63*d)}l.setAttribute("color",new ae(c,3));const f=[0,1].map(()=>{const u=new oe(l,new ei({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn}));return u.rotation.z=Math.PI+.51,u.renderOrder=0,n.add(u),u}),h=xv(n,s);return(u,d,p,v,g)=>{s.value=u,h(d,p,v,g),r.visible=u>11,a.visible=u>=7,f.forEach((m,y)=>{const _=(u-[13.4,17.62][y])/1.8;m.visible=_>0&&_<1,m.visible&&(m.position.set(.458-.882*_,.289-.21*y-.49*_,-.961),m.scale.set(.144,.00145,1),m.material.opacity=.83*Math.sin(_*Math.PI))})}}const or={angle:0,zoom:0,tilt:0,slide:0},Sv=Object.keys(or),Oe=ie.clamp,bh=i=>i*i*(3-2*i),Zi=(i,t)=>1.64+(Ge(i-.57,t)+Ge(i+.57,t)+Ge(i,t-.57)+Ge(i,t+.57))*.25,Eh=i=>i===6?6:i<6?i:i===14?4:i===15?0:i>=9?i-8:0;class bv{constructor(t){this.canvas=t,V1(()=>this.stop()),t.tabIndex=0,cr(t,"aria-label","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。"),t.onpointerdown=n=>{if(this.locked||n.button!==0||this.fingers.size>=2||!bu(t,n.pointerId))return;this.touching=n.pointerType==="touch",this.fingers.set(n.pointerId,new gt(n.clientX,n.clientY)),this.tap=this.fingers.size===1&&!this.stick.lengthSq()?new gt(n.clientX,n.clientY):null,this.touchSlop=this.touching?5:2.5,this.fling.set(0,0),this.lastMove=n.timeStamp;const[s,r]=this.fingers.values();this.gap=r?s.distanceTo(r):0},t.onpointermove=n=>{const s=this.fingers.get(n.pointerId);if(!s||this.locked)return;const r=n.clientX-s.x,o=n.clientY-s.y;if(!(this.tap&&Math.hypot(r,o)<this.touchSlop)){if(this.tap=null,this.interrupt(),s.set(n.clientX,n.clientY),this.fingers.size>1){const[a,l]=this.fingers.values(),c=a.distanceTo(l);this.gap>12&&c>12&&this.zoom(Oe(Math.log(c/this.gap),-.5,.5)*(this.optics.active?.67:this.photograph?.8:1.08)),this.gap=c,this.fling.set(0,0)}else{const a=this.sensitivity/this.camera.zoom,l=this.optics.active?84e-5:this.photograph?.00114:this.walking?.00183:.00158,c=Oe(400/Math.min(t.clientWidth,t.clientHeight),.66,1.08),f=r*(this.reverseX?-1:1)*a*(this.touching?l*c:-Oe((this.walking?1.86:1.48)/t.clientWidth,54e-5,.0031)),h=o*(this.reverseY?-1:1)*a*(this.touching?l*c*.79:Oe(1.03/t.clientHeight,63e-5,.0027));this.turn(f,h);const u=Oe((n.timeStamp-this.lastMove)*.001,.008,.12);this.fling.lerp(new gt(f/u,h/u).clampLength(0,1.5),1-Math.exp(-u*22))}this.lastMove=n.timeStamp}},t.onpointerup=n=>{if(!this.fingers.has(n.pointerId))return;const s=!this.locked&&!this.stick.lengthSq()&&this.tap&&this.tap.distanceTo(new gt(n.clientX,n.clientY))<this.touchSlop;(this.touching||n.timeStamp-this.lastMove>55||this.fingers.size!==1)&&this.fling.set(0,0),this.fingers.delete(n.pointerId),this.tap=null,this.gap=0,s&&this.onPick(n.clientX,n.clientY)},t.onpointercancel=()=>this.stop(),t.onlostpointercapture=n=>{this.fingers.has(n.pointerId)&&this.stop()},t.addEventListener("touchstart",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("touchmove",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("wheel",n=>{n.ctrlKey||n.metaKey||this.locked||(n.preventDefault(),this.interrupt(),this.zoom(-Oe(n.deltaY*(n.deltaMode===1?16:1),-136,136)*94e-5))},{passive:!1}),window.addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey||this.locked||n.target instanceof HTMLInputElement||n.target instanceof HTMLTextAreaElement)return;const s=n.key.toLowerCase();if(!((this.optics.active||this.skyHold)&&!s.startsWith("arrow"))){if(s==="shift"){this.held.add(s);return}if(["w","a","s","d"].includes(s)){if(n.repeat)return;this.walk(),this.held.add(s),n.shiftKey&&this.held.add("shift")}else if(s==="home")this.onHome();else if(s==="enter"&&n.target===t)this.onPick(innerWidth*.5,innerHeight*.5);else if(s.startsWith("arrow")){if(n.repeat)return;this.interrupt(),this.held.add(s);const r=this.walking?-.048:.048;this.turn(s==="arrowleft"?-r:s==="arrowright"?r:0,s==="arrowup"?.052:s==="arrowdown"?-.052:0)}else return;n.preventDefault()}}),window.addEventListener("keyup",n=>this.held.delete(n.key.toLowerCase()));const e=()=>this.stop();window.addEventListener("blur",e),window.addEventListener("pagehide",e),window.addEventListener("pageshow",n=>{n.persisted&&e()}),document.addEventListener("visibilitychange",e)}canvas;optics=new fv;camera=new En(43,1,.06,230);current={...or};goal={...or};fingers=new Map;gap=0;tap=null;held=new Set;quick=!1;get pace(){return this.speed.length()*2.73}speed=new gt;fling=new gt;lastMove=0;touchSlop=0;panKeys=new gt;yaw=0;pitch=0;focus=1;mount;frame(t){this.transition=void 0,this.walking=!0,this.place=t.place,this.yaw=t.yaw,this.pitch=t.pitch,this.focus=1,this.apply(t);const e=this.camera;(e.fov!==t.fov||e.zoom!==1)&&(e.fov=t.fov,e.zoom=1,e.updateProjectionMatrix())}tripod(t){this.mount=t,t&&(this.stop(),this.frame(t(this.camera.aspect)))}transition;place=0;walking=!1;locked=!1;still=!1;stick=new gt;sensitivity=1;reverseX=!1;reverseY=!1;photograph=!1;touching=!1;cancelTap(){this.tap=null,this.fling.set(0,0)}onHome=()=>{};skyHold=!1;onLook=t=>{};onPick=(t,e)=>{};onArrive=()=>{};onControl=()=>{};onStop=()=>{};get traveling(){return!!this.transition}stopStick(){this.stick.set(0,0),this.speed.set(0,0)}stop(){this.held.clear(),this.stopStick(),this.fling.set(0,0),this.panKeys.set(0,0);const t=[...this.fingers.keys()];this.fingers.clear(),this.tap=null,this.gap=0;for(const e of t)Al(this.canvas,e);this.onStop()}settle(){this.stop(),this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=this.camera.zoom,Object.assign(this.goal,this.current)}interrupt(){this.transition&&(this.transition=void 0,this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x),this.onControl()}walk(){this.mount=void 0,this.interrupt(),this.walking||(this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=1)}turn(t,e){if(this.optics.active)return this.optics.turn(t,e,this.touching);if(this.onLook(Math.hypot(t,e)),this.skyHold){this.yaw=Oe(this.yaw+t,po-.28,po+.38),this.pitch=Oe(this.pitch+e,.42,1.28);return}this.walking?(this.yaw+=t,this.pitch=Oe(this.pitch+e,-1.07,1.51)):this.set({angle:this.goal.angle+t,tilt:this.goal.tilt+e})}zoom(t){if(this.optics.active)return this.optics.zoom(t);this.skyHold?this.focus=Oe(this.focus+t*.65,.84,1.65):this.walking?this.focus=Oe(this.focus+t*.87,1,2.2):this.set({zoom:this.goal.zoom+t})}close(){this.walking?this.focus=this.focus>1.3?1:1.79:this.set({zoom:this.goal.zoom>.72?0:1,tilt:0,slide:0})}get closeUp(){return this.walking?this.focus>1.3:this.goal.zoom>.72}set(t,e=!1){const n=this.goal;Object.assign(n,t),n.angle=Oe(n.angle,-1.07,1.07),n.zoom=Oe(n.zoom,0,1.18),n.tilt=Oe(n.tilt,-.22,1.21),n.slide=Oe(n.slide,-1.08,1.08),e&&Object.assign(this.current,n)}squareFov(){const t=this.camera.aspect;return t<.82?Oe(ie.radToDeg(2*Math.atan(.266/t)),57.5,70):innerHeight<=540?47.5:44.5}resize(t){const e=this.camera,n=e.aspect<.82,s=this.mount?.(t);if(this.mount&&s){const r=s.pitch-this.mount(e.aspect).pitch;this.pitch=Oe(this.pitch+r,-1.07,1.51),e.rotation.x=Oe(e.rotation.x+r,-1.07,1.51),e.updateMatrixWorld()}if(e.aspect=t,e.fov=s?.fov??(this.walking?t<.82?this.phoneFov():48:this.squareFov()),this.transition&&this.place===0&&(this.transition.to=this.station(0)),n!==t<.82&&this.place===7&&this.walking&&!this.optics.active&&Math.abs(e.position.x)<.04&&Math.abs(e.position.z-(n?6.055:5.12))<.04){const r=this.station(7);this.pitch=r.pitch,this.apply(r)}e.updateProjectionMatrix()}orbit({angle:t,zoom:e,tilt:n,slide:s}){const r=this.camera,o=r.aspect<.82,a=o?Math.max(11.14,2.51/(Math.tan(this.squareFov()*Math.PI/360)*r.aspect)):11.47,l=we(e),c=Math.min(a,21.5,8.96/Math.max(.01,Math.abs(Math.sin(t)))),f=1/((1-l)/c+l/3.69)-Math.max(0,e-1)*3.46,h=s*(1-.58*l)-.194*l*l,u=Math.sin(t),d=Math.cos(t),p=1.94+.55*l+.42*we(1.54-1.7*r.aspect)*(1-l),v=new j(f*u+d*h,p,f*d-u*h);return(Math.abs(v.x)>4||v.z>12)&&Qn(v),{p:v,yaw:t,pitch:Math.atan2(3.05+(o?.03:0)*(1-l)-.64*l-p,f)+n}}station(t){if(!t)return this.orbit(or);if(t===7||t===8){const a=t===7&&this.camera.aspect<.82?6.055:5.12;return{p:new j(0,Zi(0,a),a),yaw:0,pitch:t===7?this.camera.aspect<.82?.131:-.256:.733}}if(t===15){const a=Ar().get("exhibit")==="one",l=a?.65:0,c=a?3.28:5.18;return{p:new j(l,Zi(l,c),c),yaw:a?.026:.019,pitch:a?-.205:.142}}if(t>=9){const a=t===14?new j(12.13,1.56,6.71):as[t-9].clone().add(new j(0,-.24,0)),l=Qn(new j(a.x+[.12,-.21,.45,.015,-.14,-.39][t-9],0,a.z+(this.camera.aspect<.8?3.03:2.77)));l.y=Zi(l.x,l.z);const c=Math.atan2(a.y-l.y,l.z-a.z);return{p:l,yaw:Math.atan2(l.x-a.x,l.z-a.z),pitch:c+.064}}const e=this.camera.aspect<.82,[n,s,r,o]=[[],[.23,20.36,e?-.211:-.154,-.014],[-9.15,10.83,.145,-.018],[8.69,21.92,.192,.073],e?[10.28,14.19,-.027,.012]:[8.97,13.58,-.194,.038],[-7.47,22.37,e?.042:.111,-.138],[0,24.24,0,.07]][t];return{p:new j(n,Zi(n,s),s),yaw:r,pitch:o}}go(t,e){this.mount=void 0,this.stop();const n=this.camera,s={p:n.position.clone(),yaw:n.rotation.y,pitch:n.rotation.x},r=this.station(t);this.place=t,this.focus=1;const o=new ii(e===0||this.still?[s.p,r.p]:(t===2||t===10?W1:es)(s.p,r.p));this.transition={path:o,from:s,to:r,elapsed:0,span:e??Oe(1.08+o.getLength()*.165,1.25,5.3)},(e===0||this.still)&&this.finish()}stand(t,e,n){const s=Qn(this.camera.position.set(t,0,e));s.y=Zi(s.x,s.z),this.look(Math.atan2(s.x-n.x,s.z-n.z),Math.atan2(n.y-s.y,Math.hypot(n.x-s.x,n.z-s.z)),!0)}phoneFov(){return this.place===15?Oe(ie.radToDeg(2*Math.atan(.325/this.camera.aspect)),56,91):this.place===7?Oe(ie.radToDeg(2*Math.atan(.591/this.camera.aspect)),94,113):56}framePrize(t){if(!this.walking||this.transition)return;const e=this.camera.position,n=Math.atan2(e.x-t.x,e.z-t.z)-this.yaw;this.yaw+=Math.atan2(Math.sin(n),Math.cos(n)),this.pitch=Oe(Math.atan2(t.y-e.y,Math.hypot(t.x-e.x,t.z-e.z)),-1.07,1.51);const s=this.camera.aspect<.82;this.pitch-=s?.065:0,this.focus=this.focus>1.56?1:s?1.69:2.12}look(t,e,n=!1){this.walk(),this.yaw=this.camera.rotation.y+Math.atan2(Math.sin(t-this.camera.rotation.y),Math.cos(t-this.camera.rotation.y)),this.pitch=Oe(e,-1.07,1.51),n&&this.apply({p:this.camera.position,yaw:this.yaw,pitch:this.pitch})}apply(t){this.camera.position.copy(t.p),this.camera.rotation.set(t.pitch,t.yaw,0,"YXZ"),this.camera.updateMatrixWorld()}finish(){const t=this.transition;t&&(this.transition=void 0,this.walking=this.place!==0,this.set(or,!0),this.yaw=t.to.yaw,this.pitch=t.to.pitch,this.apply(t.to),this.walking?this.camera.fov=this.camera.aspect<.82?this.phoneFov():48:this.resize(this.camera.aspect),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.onArrive())}ending(t){const e=bh(we((t-2.26)/9.54)),n=this.camera,s=this.station(0),r=Math.max(43,Math.min(88,ie.radToDeg(2*Math.atan(.357/n.aspect)))),o=ie.lerp(this.squareFov(),r,e);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix()),s.p.y+=3.74*e,s.p.z-=1.6*e,s.pitch=ie.lerp(s.pitch,Tu-Math.atan(.417*Math.tan(r*Math.PI/360)),e),s.yaw=(po+.061)*e,this.apply(s)}update(t,e){const n=this.camera,s=this.transition;this.still=e;const r=(l,c,f=9.5)=>e||Math.abs(l-c)<21e-5?c:ie.lerp(l,c,1-Math.exp(-t*f));if(!this.locked&&!s){const l=h=>+this.held.has("arrow"+h),c=l("right")-l("left"),f=l("up")-l("down");if(this.panKeys.set(r(this.panKeys.x,c,10),r(this.panKeys.y,f,10)),this.panKeys.lengthSq()&&this.turn(this.panKeys.x*(this.walking?-1:1)*t*.93,this.panKeys.y*t*.72),!this.fingers.size&&this.fling.lengthSq()>4e-4&&!e){const h=Math.exp(-t*15);this.turn(this.fling.x*(1-h)/15,this.fling.y*(1-h)/15),this.fling.multiplyScalar(h)}}if(this.optics.active)return this.optics.update(n,t,e);if(this.skyHold){n.rotation.set(r(n.rotation.x,this.pitch,14),r(n.rotation.y,this.yaw,14),0,"YXZ"),n.zoom=r(n.zoom,this.focus,12),n.fov=Oe(ie.radToDeg(2*Math.atan(.357/n.aspect)),43,88),n.updateMatrixWorld(),n.updateProjectionMatrix();return}const o=this.mount?n.fov:r(n.fov,(s?this.place!==0:this.walking)?n.aspect<.82?this.phoneFov():48:this.squareFov(),4.8);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix());const a=r(n.zoom,this.focus,this.touching?16:5.4);if(n.zoom!==a&&(n.zoom=a,n.updateProjectionMatrix()),s){const{from:l,to:c,path:f,span:h}=s;if(s.elapsed+=t,e||s.elapsed>=h){this.finish();return}const u=bh(s.elapsed/h),d=Qn(f.getPointAt(u),n.position.x,n.position.z),p=c.yaw-l.yaw,v=Math.sin(u*Math.PI)*we(f.getLength()/3);d.y=ie.lerp(l.p.y,c.p.y,u)*(1-v)+(Zi(d.x,d.z)+.37)*v,this.apply({p:d,yaw:l.yaw+Math.atan2(Math.sin(p),Math.cos(p))*u,pitch:ie.lerp(l.pitch,c.pitch,u)+v*.028})}else if(this.walking){const l=y=>+(!this.locked&&this.held.has(y)),c=new gt(l("d")-l("a"),l("w")-l("s")).add(this.stick).clampLength(0,1);(l("shift")||this.quick&&this.stick.lengthSq())&&c.multiplyScalar(1.7);const f=this.stick.lengthSq()||c.lengthSq()===0?16:7.2;this.speed.set(r(this.speed.x,c.x,f),r(this.speed.y,c.y,f));const h=this.yaw-n.rotation.y,u=this.touching?this.fingers.size?17:24:9.5,d=r(n.rotation.y,n.rotation.y+Math.atan2(Math.sin(h),Math.cos(h)),u),p=r(n.rotation.x,this.pitch,u),v=Math.cos(d),g=Math.sin(d),m=n.position;if(this.speed.lengthSq()>0){const y=m.x,_=m.z;m.x+=(this.speed.x*v-this.speed.y*g)*t*2.73,m.z-=(this.speed.x*g+this.speed.y*v)*t*2.73;const x=m.x,T=m.z;Qn(m,y,_),m.x===y&&m.z===_&&this.speed.set(0,0);const S=m.x-x,A=m.z-T;this.speed.lengthSq()&&S*S+A*A>1e-10&&t>0&&(this.speed.x+=(S*v-A*g)/(t*2.73),this.speed.y+=(-S*g-A*v)/(t*2.73),this.speed.clampLength(0,1.7))}this.mount||(m.y=r(m.y,Zi(m.x,m.z),4.3)),this.apply({p:m,yaw:d,pitch:p})}else{for(const l of Sv)this.current[l]=r(this.current[l],this.goal[l],this.touching?18:l==="zoom"?5.6:7.8);this.apply(this.orbit(this.current))}}}const Ev="致每一位途经冬夜的人",Tv=`见字如晤。

我想送你一场雪，一片星空，还有一棵永远为来客亮着灯的圣诞树。

于是，便有了这个小小的世界。

也许这一年，你有过许多值得珍藏的瞬间，也有一些没能如愿的故事。

有人相逢，有人告别；有些愿望实现了，有些仍在等待春天。

但至少在今夜，不必急着赶路。

你可以去森林里听风，去山丘上看星星，也可以在圣诞树下，为自己许一个小小的愿望。

或者什么也不做，只是安静地看一场我为你下的雪。

愿我们在漫长的岁月里，依然保有对世界的好奇、对美好的期待，以及重新出发的勇气。

愿远方有星光，归途有灯火。

谢谢你来过我的冬夜。`,Av="L",Sa={title:Ev,text:Tv,sender:Av},Cv={title:"To everyone passing through this winter night",text:`Reading these words, imagine us sitting face to face.

I wanted to give you a snowfall, a sky full of stars, and a Christmas tree that always keeps a light on for visitors.

And so this little world came to be.

Perhaps this year gave you moments you’ll treasure, and stories that didn’t quite turn out as you’d hoped.

Some people met. Others said goodbye. Some wishes came true, and some are still waiting for spring.

Tonight, at least, there’s no need to hurry.

Listen to the wind in the woods. Watch the stars from the hill. Or stand beneath the Christmas tree and make a little wish of your own.

You could also do nothing at all, and simply watch the snow I made fall for you.

May the years leave us curious about the world, hopeful for the good that lies ahead, and brave enough to begin again.

May there be stars in the distance and lights on the road home.

Thank you for spending a little of your night in mine.`};let Rl;Ia(()=>{Rl&&Au(Rl)});function Au(i,t="",e=!1){const n=!e&&i.title===Sa.title&&i.text===Sa.text&&i.sender===Sa.sender;Rl=n?i:void 0;const s=n&&Us()?{...i,...Cv}:i,r=l=>document.getElementById(l),o=[];for(const[l,c]of s.text.split(/\n{2,}/).entries()){l&&o.push(document.createTextNode(`

`));const f=document.createElement("span");f.textContent=c,o.push(f)}const a=r("dear");if(a.textContent=s.title||(Us()?"Dear visitor,":"致来访的你，"),s.title==="致每一位途经冬夜的人"){const l=document.createElement("span");l.textContent=s.title.slice(4),a.replaceChildren(s.title.slice(0,4),l)}r("bodyText").replaceChildren(...o),r("valediction").textContent=s.closing||"",r("byline").textContent=s.sender,r("seal").textContent=t}var Rv={text:`见字如晤。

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

December, 2026`};function ic(i){return location.pathname+"?quality="+i+(new URLSearchParams(location.hash.slice(1)).has("winter")?"":location.hash)}function Cu(i,t,e){const n=document.querySelector("#mail");Au(Rv),document.getElementById("personalView").hidden=!1,n.onclose=e,document.getElementById("fold").onclick=()=>{n.close(),e()};const s=async()=>{n.open||n.showModal(),n.scrollTop=0,e()};return{local:!0,show:s,receive:s,hasLink:()=>!1,hasLetter:()=>!1,hasPublic:()=>!1}}const Pv="/p8c1-preview/assets/noel.mp3",Lv="/p8c1-preview/assets/carol.mp3",Iv="/p8c1-preview/assets/sleigh.mp3",Dv="/p8c1-preview/assets/time.mp3",Uv="/p8c1-preview/assets/home.mp3",Nv={noel:Pv,carol:Lv,sleigh:Iv,time:Dv,home:Uv},Pl=Ar().get("encore"),gi=Pl==="time"||Pl==="home",ns=Pl==="home"?"home":"time",rn={first:9,ink:11.64,crest:ns==="home"?20.52:19.98,get name(){return this.crest+.95},get wish(){return this.name+4.2},end:39};function Fv(i){if(i<rn.ink)return i;const t=17.59;return i>=rn.crest?t+i-rn.crest:rn.ink+(i-rn.ink)*(t-rn.ink)/(rn.crest-rn.ink)}const ar=.26;function Ov(i){const t=Math.round(i.sampleRate*ar);for(let e=0;e<i.numberOfChannels;e++){const n=i.getChannelData(e);for(let s=0;s<t;s++){const r=s*Math.PI/(2*(t-1)),o=n.length-t+s;n[o]=n[o]*Math.cos(r)+n[s]*Math.sin(r)}}}function zv(i){let t;try{t=new BroadcastChannel("winter.preview.L.playback"),t.onmessage=e=>{e.data==="listen"&&i()}}catch{}return()=>t?.postMessage("listen")}const Cs={forest:{clip:"noel",at:0,inPoint:.97,length:10.6,level:2.48,fade:1.6,tail:2.3},lighting:{clip:"carol",at:0,inPoint:13.14,length:1/0,level:2.52,fade:5.2,tail:0},watch:{clip:"sleigh",at:3.12,inPoint:.24,length:15.75,level:1.02,fade:2.1,tail:2.54},ending:{clip:ns,at:rn.first,inPoint:.04,length:29.35,level:ns==="home"?.52:.56,fade:5.7,tail:8.24}},Ci=[{...Cs.forest,length:12.12,tail:2.8},{clip:"home",at:0,inPoint:.14,length:25.8,level:.29,fade:4.4,tail:6.4},{...Cs.forest,inPoint:12.4,length:12.55,fade:2.6,tail:3.4}],so=i=>Math.max(0,Math.min(1,i));function Ri(i,t,e){const n=i.gain,s=i.context.currentTime;if(n.cancelAndHoldAtTime)n.cancelAndHoldAtTime(s);else{const r=n.value;n.cancelScheduledValues(s),n.setValueAtTime(r,s)}n.linearRampToValueAtTime(t,s+e)}class kv{ctx;master;wind;bed;duck;fx;attenuation=1;voice;outgoing;cursor=Cs.lighting.inPoint;soloIn=10+Math.random()*5;arriving=!1;phrase=0;nearTree=!0;airZone=-1;buffers=new Map;pending=new Set;broken=new Set;clock=0;last=-1;scene="air";rest=0;paused=!1;waiting=0;prepared;resumePending=!1;resumeAttempt=0;resumeTimer=0;onStatus=()=>{};tree=!0;enabled=!1;level=.42;get state(){return this.ctx?.state??"off"}get needsGesture(){return this.enabled&&!this.paused&&this.state!=="running"&&!this.resumePending}get loading(){return this.enabled&&!this.paused&&(this.resumePending||this.pending.has(this.currentClip))}get unavailable(){return this.enabled&&this.broken.has(this.currentClip)}get currentClip(){return this.scene==="forest"||this.scene==="air"?Ci[this.phrase].clip:this.scene==="hush"?ns:Cs[this.scene].clip}get info(){const t=this.voice;return{scene:this.scene,playing:!!t,tail:this.outgoing?.clip??null,soloIn:this.soloIn,offset:t?.offset,clock:this.clock,failed:[...this.broken],ready:[...this.buffers.keys()],theme:ns,tree:this.tree,enabled:this.enabled,attenuation:this.attenuation,clip:t?.clip??null,wind:this.wind?.gain.value,head:t?t.source.context.currentTime-t.start:null,gain:t?.gain.gain.value,loop:t?.source.loop||!1}}constructor(){document.addEventListener("visibilitychange",()=>this.visibility(document.hidden)),window.addEventListener("pagehide",e=>{e.persisted?this.visibility(!0):this.ctx?.close().catch(()=>{})}),window.addEventListener("pageshow",()=>this.visibility(document.hidden));const t=e=>{e.target instanceof Element&&e.target.closest("#sound,#music")||this.needsGesture&&this.resume()};window.addEventListener("pointerup",t,!0),window.addEventListener("touchend",t,{capture:!0,passive:!0}),window.addEventListener("keydown",t,!0)}visibility(t){this.paused=t;const e=this.ctx;t?e?.state==="running"&&e.suspend().then(()=>{!this.paused&&this.enabled&&this.resume()},()=>{}):this.enabled&&this.resume(),this.onStatus()}resume(){const t=this.ctx;if(!t||this.paused||!this.enabled||this.resumePending||t.state==="running")return;const e=++this.resumeAttempt;this.resumePending=!0;const n=()=>{e===this.resumeAttempt&&(clearTimeout(this.resumeTimer),this.resumePending=!1,this.onStatus())};this.resumeTimer=window.setTimeout(n,1400);try{t.resume().then(n,n)}catch{n()}this.onStatus()}async download(t){const e=await fetch(Nv[t],{signal:AbortSignal.timeout?.(18e3)});if(!e.ok)throw Error("Music unavailable");return e.arrayBuffer()}prepare(t){const e=t&&this.tree?"carol":Ci[this.phrase].clip;this.prepared?.clip===e||this.buffers.has(e)||this.pending.has(e)||(this.prepared={clip:e,response:this.download(e).catch(()=>null)})}retry(){this.broken.delete(this.currentClip),this.resume(),this.warm(this.currentClip)}masterBus(){const t=this.ctx=new AudioContext;t.addEventListener("statechange",()=>{t.state==="running"&&(clearTimeout(this.resumeTimer),this.resumePending=!1),this.onStatus()});const e=(a,l=1)=>{const c=t.createGain();return c.gain.value=l,c.connect(a),c};this.master=e(t.destination,0),this.wind=e(this.master,.045),this.duck=e(this.master),this.bed=e(this.duck);const n=t.createBuffer(1,t.sampleRate*5,t.sampleRate),s=n.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;const r=t.createBufferSource(),o=t.createBiquadFilter();r.buffer=n,r.loop=!0,o.type="lowpass",o.frequency.value=417,r.connect(o),o.connect(this.wind),r.start()}enter(t){if(t&&this.tree){this.warm("carol");return}this.voice||this.scene==="forest"||(this.arriving=!0,this.soloIn=0,this.warm(Ci[this.phrase].clip))}async warm(t){if(!(!this.ctx||this.buffers.has(t)||this.pending.has(t)||this.broken.has(t))){this.pending.add(t),this.onStatus();try{const e=this.prepared?.clip===t?this.prepared:void 0;e&&(this.prepared=void 0);const n=await e?.response??await this.download(t),s=await this.ctx.decodeAudioData(n);t==="carol"&&Ov(s),this.buffers.set(t,s),t==="noel"&&this.enabled&&this.tree&&!this.pending.has("carol")&&!this.buffers.has("carol")&&this.prepare(!0)}catch{this.broken.add(t)}finally{this.pending.delete(t),this.onStatus()}}}relight(){this.tree&&this.nearTree&&this.release(this.scene==="forest"?.63:.16),this.cursor=Cs.lighting.inPoint,this.enabled&&this.tree&&(!this.buffers.has("carol")&&this.ctx?.state==="running"&&this.chime(2),this.warm("carol"))}carolPosition(t,e,n){const s=t+e;return s<n?s:ar+(s-ar)%(n-ar)}release(t=.32){if(this.voice){this.outgoing=this.voice;const{source:e,gain:n,clip:s,start:r,offset:o}=this.voice;s==="carol"&&(this.cursor=this.carolPosition(o,e.context.currentTime-r+t,e.buffer.duration)),Ri(n,0,t),e.stop(e.context.currentTime+t+.035),this.voice=void 0}this.fx&&(Ri(this.fx,0,Math.min(.48,t)),this.fx=void 0)}play(t,e){const n=this.ctx,s=this.buffers.get(t.clip),r=t.clip==="carol";if(!s||e<0||e>t.length-.16)return;if(this.voice){if(r||Math.abs(n.currentTime-this.voice.start-e)<.32)return;this.release(.08)}if(this.outgoing)return;const o=n.createBufferSource(),a=n.createGain(),l=n.currentTime,{length:c,fade:f,tail:h,level:u}=t;if(o.buffer=s,o.connect(a),this.scene==="watch"){const p=n.createBiquadFilter();p.type="lowpass",p.frequency.value=3680,p.Q.value=.36,a.connect(p),p.connect(this.duck)}else a.connect(r?this.bed:this.duck);if(a.gain.setValueAtTime(0,l),r)o.loop=!0,o.loopStart=ar,o.loopEnd=s.duration,a.gain.linearRampToValueAtTime(u*.61,l+.49),a.gain.linearRampToValueAtTime(u,l+f);else{const p=v=>u*Math.min(so(v/f),so((c-v)/h));for(const v of[e+.09,f,c-h,c])v>=e+.09&&a.gain.linearRampToValueAtTime(p(v),l+v-e)}o.onended=()=>{o.disconnect(),a.disconnect(),this.voice?.source===o&&(this.voice=void 0),this.outgoing?.source===o&&(this.outgoing=void 0)};const d=r?this.cursor:t.inPoint+e;this.voice={source:o,gain:a,clip:t.clip,offset:d,start:l-(r?0:e)},o.start(l,d),r||o.stop(l+c-e)}ping(t,e,n,s=0){const r=this.ctx,o=r.currentTime+s;this.fx||(this.fx=r.createGain(),this.fx.connect(this.master));const a=this.fx;for(const l of[1,2.016,3.87]){const c=r.createOscillator(),f=r.createGain();c.frequency.value=t*l,f.gain.setValueAtTime(1e-5,o),f.gain.exponentialRampToValueAtTime(e/l**2.3,o+.021),f.gain.exponentialRampToValueAtTime(1e-5,o+n/Math.sqrt(l)),c.connect(f),f.connect(a),c.start(o),c.stop(o+n+.05),c.onended=()=>{c.disconnect(),f.disconnect()}}}gather(){!this.enabled||this.ctx?.state!=="running"||this.paused||(this.rest=this.ctx.currentTime+1.9,this.ping(587.33,.016,3.6),this.ping(880,.011,3.25,.31),this.ping(1174.66,.007,3.9,.89),this.ping(1760,.0034,2.84,1.48))}chime(t,e=!1){if(!this.enabled||this.ctx?.state!=="running"||this.scene==="ending"||this.scene==="hush"||this.scene==="watch"||this.ctx.currentTime<this.rest)return;const n=this.ctx,s=n.currentTime;this.rest=s+.21,this.fx&&(Ri(this.fx,0,.05),this.fx=void 0),Ri(this.duck,.45,.09),this.duck.gain.linearRampToValueAtTime(1,s+1.62);const r=[392,440,523.25,587.33,659.26,784,329.63][t%7];this.ping(r,e?.037:.032,1.72),e&&this.ping(r*1.5,.025,2.12,.56)}tick(t,e,n,s,r,o,a,l,c){if(this.paused)return;const f=this.enabled&&this.ctx?.state==="running";this.nearTree=o<(this.nearTree?19:15);const h=r&&this.tree&&this.nearTree,u=!t&&!h&&f&&this.level>0;u&&a&&this.scene!=="forest"&&(this.soloIn=Math.max(0,this.soloIn-n)),(t||h||!this.enabled)&&(this.arriving=!1);const d=u&&(this.scene==="forest"?this.clock+n<Ci[this.phrase].length:(a||this.arriving)&&this.soloIn===0),p=t??(h?"lighting":d?"forest":"air"),v=p!==this.scene||!!t&&e<this.clock-.1;if(v&&(this.scene==="forest"&&(this.clock>4&&(this.phrase=(this.phrase+1)%Ci.length),this.soloIn=32+Math.random()*18),p==="air"&&["ending","hush","watch"].includes(this.scene)&&(this.soloIn=Math.max(14,this.soloIn)),this.release(p==="hush"||p==="ending"?4.65:p==="watch"?1.72:p==="lighting"?.63:.72),this.scene=p,this.last=-1,this.clock=0,this.onStatus(),this.ctx&&Ri(this.duck,1,.35)),p==="forest"){this.arriving=!1;const S=Ci[this.phrase].clip;(this.voice||this.broken.has(S))&&(this.clock+=n)}else this.clock=e;if(!f||!this.ctx)return;const g=this.clock,m=p==="ending"||p==="hush",y=l<5?0:o>17?2:1,x=(m?.021:p==="watch"?.014:[.029,.045,.054][y])*(c>.5&&a?1.06:1);if((v||this.last===-1||this.airZone!==x)&&(Ri(this.wind,x,m?5.6:1.5),this.airZone=x),p==="air"||p==="hush"){p==="hush"?this.warm(ns):u&&a&&this.soloIn<3&&this.warm(Ci[this.phrase].clip),this.last=g;return}if(p==="lighting"){const S=so((o-5)/14),A=1-.94*S*S*(3-2*S);(v||this.last===-1||Math.abs(this.attenuation-A)>.012)&&(this.attenuation=A,this.bed.gain.setTargetAtTime(A,this.ctx.currentTime,.23))}const T=p==="forest"?Ci[this.phrase]:Cs[p];if(s&&(p==="watch"||p==="ending")||g>=T.at+T.length){this.voice&&this.release(.78),this.last=g;return}if(this.warm(T.clip),p==="watch"){const S=Math.floor((g-2.64)/.63);if(S>=0&&S<25&&this.last<2.64+S*.63&&g-(2.64+S*.63)<.13){const A=.005*Math.sin(Math.PI*(S+1)/26);this.ping(S%2?2215:1976,A,.42),this.ping(2877,A*.36,.27,.046)}}this.play(T,g-T.at),this.last=g}volume(t){this.level=so(t),this.ctx&&Ri(this.master,this.enabled?this.level:0,.145)}toggle(){this.ctx||this.masterBus();const t=this.ctx;clearTimeout(this.waiting),this.enabled=!this.enabled,this.enabled?(this.last=-1,this.broken.clear(),this.resume()):(++this.resumeAttempt,clearTimeout(this.resumeTimer),this.resumePending=!1,this.outgoing&&(Ri(this.outgoing.gain,0,.095),this.outgoing.source.stop(t.currentTime+.13)),this.release(.115),this.waiting=window.setTimeout(()=>{this.enabled||t.suspend().catch(()=>{})},220)),this.volume(this.level)}}const it=i=>document.getElementById(i),Qe=i=>document.getElementById(i),Wt=(i,t)=>it(i).hidden=!t,he=(i,t)=>hn(it(i),t),Xe=(i,t)=>document.body.classList.toggle(i,t),ba=i=>we(i)**2*(3-2*we(i)),Th="winter.preview.L.stockings.v1",Ea=["亲爱的你","愿你走过最长的夜，也总有一盏灯为你留着。","一位冬夜来客"],er=["to","message","from"],Ta={handbook:["冬夜漫游指南","A Winter Companion"],travel:["漫游冬夜","The Winter Walk"],options:["冬夜设置","Christmas Nocturne"],collection:["遗落的圣诞袜","The Lost Stockings"],compose:["写一张玻璃信笺","A Winter Wish"]},Bv=["愿每一次出发，都有一条闪着星光的小路。","愿门前的铃声，常常捎来好消息。","愿寄向远方的心意，都有人轻轻拆开。"],cn=Ar();function Hv(i,t,e,n,s,r,o,a,l){const c=cn.has("review")&&cn.has("gather")&&!gi,f=cn.has("review")&&cn.has("sky"),h=new q1,u=new kv,d=document.querySelector("dialog"),p=e.camera,v=new cv(p,i),g=matchMedia("(prefers-reduced-motion: reduce)");let m=g.matches,y=!1,_=!1,x="free",T=0,S=0,A=-1,L=-1,M=-1,b=0,P=0,F="",V=-1;const k=!cn.has("review")&&!cn.has("lit")&&!gi;function U(R){try{return localStorage.getItem("winter.preview.L."+R)}catch{return null}}function G(R,Y){try{localStorage.setItem("winter.preview.L."+R,String(Y))}catch{}}let W=-1,q=100,at=!1,nt=cn.has("lit")||k&&U("lamps")==="true";u.tree=U("carol")!=="false";const bt=Number(U("volume")??42);Number.isFinite(bt)&&u.volume(bt/100),Qe("volume").value=String(Math.round(u.level*100));let Dt=U("sound")!=="false";const qt=zv(()=>{u.enabled&&Fn(!1)});function Kt(){it("withSound").ariaPressed=String(Dt),he("withSound",Dt?"♪ 声音开":"♪ 静音")}Kt();function te(){it("light").ariaPressed=String(nt),he("light",nt?"熄灯":"点亮"),it("carol").ariaPressed=String(u.tree),he("carol","圣诞树音乐 · "+(u.tree?"开":"关"));const R=typeof AudioContext>"u",Y=u.needsGesture?"轻触画面恢复声音。":u.loading?nt&&u.tree?"树下的音乐正在准备…":"声音正在准备…":u.unavailable?"音乐暂不可用，轻触音符重试。":"";Wt("soundNotice",!!Y&&x!=="opening"&&u.level>0),he("soundNotice",Y),it("sound").ariaPressed=String(u.enabled),he("sound",R?"无音频":u.enabled?"♪ 聆听":"♪ 静音"),he("music",R?"无音频":u.enabled?"静音":"开启声音"),he("soundStatus",Y||(R?"当前浏览器无法播放声音。":u.enabled?u.level===0?"音量已调至零。":nt?u.tree?"树下的乐声随脚步渐近、渐远。":"灯火依旧。回到雪地后，风声与乐声会自然交替。":"走进风里，钢琴与弦乐会交替响起。":"声音已关闭，灯光可以独立点亮。"))}u.onStatus=te,te(),Dt&&typeof AudioContext<"u"&&!c&&!gi&&u.level>0&&u.prepare(nt),it("light").onclick=()=>{x==="free"&&(nt=!nt,k&&G("lamps",nt),q=nt?0:100,nt&&u.relight(),mt(),te(),o())};const X=e.optics;let rt=!0,wt=0,Vt="",Rt=-1;const Pt=vv(p,n.beacons),ge=[0,1,4,3,2],I=()=>ge.find(R=>!Z.includes(R))??-1;let dt=!1,Z=[],tt=0;try{const R=JSON.parse(localStorage.getItem(Th)??"[]");Array.isArray(R)&&(Z=io.map((Y,ct)=>ct).filter(Y=>R.includes(Y)).sort((Y,ct)=>R.indexOf(Y)-R.indexOf(ct)))}catch{}c&&(Z=[0,1,2,3,4]),h.restore(!c&&Z.length===5),!c&&Z.length===5&&U("reunion")==="true"&&h.invite(Z[4]);const Q=(R,Y=2.9)=>{he("toast",R),Wt("toast",!0),tt=Y};function Et(){if(!(c||gi||f))try{localStorage.setItem(Th,JSON.stringify(Z))}catch{Q("无法使用本地存储，本次进度仅保留到关闭页面。")}}function ht(){he("album","圣诞袜 "+Z.length+"/5"),r(A,P,Z),a(Z),o()}ht();const pt=()=>{e.locked=v.active||t.active||x!=="free"&&x!=="arrival"&&x!=="tour"&&!e.skyHold||d.open||it("mail").open||!it("wish").hidden,e.locked&&e.stop()};if(typeof AudioContext>"u"){for(const R of["music","sound"])it(R).disabled=!0,he(R,"无音频");Qe("volume").disabled=!0,it("carol").disabled=!0}let zt=0;Wt("arrivals",!c&&!gi),Wt("withSound",typeof AudioContext<"u");function Xt(R){Xe("quietMail",R),e.still=m=R,it("reduce").ariaPressed=String(R),it("tour").disabled=R,cr(it("tour"),"title",R?"请先在设置中关闭减少动态":""),it("cinema").disabled=R,it("byFilm").disabled=R||it("enter").disabled,cr(it("byFilm"),"title",R?"请先在设置中关闭减少动态":""),R&&x==="tour"&&xe(),R&&x==="ending"&&(V=rn.end)}Xt(m),g.onchange=()=>Xt(g.matches),it("reduce").onclick=()=>Xt(!m);function C(){const R=v.active;t.close(),v.close(),R&&e.settle(),pt(),he("detail","细看"),Wt("note",!1),Wt("mailAction",!1),A=L=-1,r(-1,0,Z),s(-1,0),P=0,o()}function w(){if(!v.active||m)return C();t.close(),v.collect(),Wt("note",!1)}it("dismiss").onclick=w,it("detail").onclick=()=>{if(v.item){t.active?(t.close(),v.item.visible=!0,he("detail","细看")):(t.open(v.item),t.animate(1),v.item.visible=!1,he("detail","回到雪地")),o();return}const R=Pt.targets.find(Y=>Y.kind+Y.i===F);R&&e.framePrize(R.p.clone().add(A>=0?new j(A===2?-.089:0,.713,.74):L>=0?new j(0,.232,.08):new j))};let B="";function $(){const R=B.split("　·　");it("note").querySelector("em").textContent=Us()?["Hope","Memory"].includes(R[0])?"The Lost Stockings · "+R[0]:["The Guiding Star","Bells of Joy","Letters in the Snow"].includes(B)?"A Christmas Gift":B:B}Ia($);function ut(R,Y,ct,Ct=!1){const se=it("note");B=R,$(),hn(se.querySelector("h2"),Y),hn(se.querySelector("p"),ct),Wt("detail",v.active||e.walking&&M>=0),Wt("note",!0),Wt("reply",Ct)}function et(){it("list").replaceChildren(),ge.forEach((R,Y)=>{const[ct,Ct,,se,Ue]=io[R],We=document.createElement("button");hn(We,Z.includes(R)?"✧　"+ct+" · "+Ct:"◇　线索 "+(Y+1));const xn=document.createElement("span");hn(xn,Z.includes(R)?se:"…"),We.append(xn),We.onclick=()=>{Rt=Z.includes(R)?-1:R,he("clue",Z.includes(R)?io[R][2]:Ue)},it("list").append(We)}),Wt("help",I()>=0||h.flying),Rt=-1,dt=!1,he("reset","重置进度"),he("clue",h.flying?"微光正飞往树顶。望远镜旁的山丘也能看见它们。":Z.length===5?"五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"点一行读线索。找到挂在雪地里的袜子，轻触它。")}function At(R){R==="travel"&&lt.map(),R==="collection"&&et(),mt();for(const Y of Object.keys(Ta))Wt(Y,R===Y);d.classList.toggle("crystal",R==="compose"),he("heading",Ta[R][0]),he("sub",Ta[R][1]),d.open||d.showModal(),d.scrollTop=0,pt()}it("back").onclick=()=>d.close(),d.onclose=pt,d.onclick=R=>{if(R.target===d){const Y=d.getBoundingClientRect();(R.clientX<Y.left||R.clientX>Y.right||R.clientY<Y.top||R.clientY>Y.bottom)&&d.close()}},it("more").onclick=it("helpReturn").onclick=()=>At("options"),it("helpBook").onclick=it("book").onclick=()=>At("handbook"),it("album").onclick=()=>At("collection"),it("map").onclick=()=>At("travel"),it("reset").onclick=()=>{if(!dt){dt=!0,he("reset","确认清空五只袜子？");return}l.cancel(),G("reunion",!1),Z=[],h.restore(!1),C(),Et(),ht(),et(),F=""};function mt(){Wt("lesson",!1),wt=0}const Ut=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,It=new Set,lt=B1(Ut,()=>{re(!0),st(7)},()=>{Q("可点右上角「指南」重新查看操作。",4.5)});e.onLook=R=>lt.look(R),it("practice").onclick=()=>{d.close(),C(),mt(),re(!0),lt.start(),Ke()};let Tt="",Gt=0;function Mt(R,Y){!R||It.has(R)||wt||tt||!it("note").hidden||(It.add(R),he("lesson",Y),Wt("lesson",!0),wt=4.9)}function _t(){(U("encounter")||zt===0)&&It.add("fir"),zt===0&&!U("encounter")&&lt.start()}function kt(R){if(lt.active||h.flying||l.id>=0||!ue()||wt||tt||!it("note").hidden||e.stick.lengthSq())return;const Y=Re(),ct=e.place,Ct=Y?.kind==="post"?"post":ct===7||Y?.kind==="gift"?"gift":ct===15?"glass":Y?.kind==="lens"||ct===11?"lens":Y?.kind==="sock"?"sock":ct===4?"cabin":ct===0?"fir":"";if(Ct!==Tt){Tt=Ct,Gt=0;return}if(!Ct||It.has(Ct)||(Gt+=R)<1.13)return;const se={fir:"点「为我引路」，沿星屑走到树下。",gift:"轻触绿色礼盒，读 L 写给大家的信。",glass:"轻触玻璃信封，写一张可以分享的祝福。",post:"木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。",cabin:"窗边是寄信处，在线寄信暂未开放。",lens:"点「透过望远镜」，拖动看星星，"+(Ut?"双指调焦。":"滚轮调焦。"),sock:"轻触圣诞袜收藏礼物，在「圣诞袜」里重读。"};Mt(Ct,se[Ct])}function N(R){R=Eh(R),he("where",(R===5?"秘密角落":Ma[R]?.[0]??"冬夜序曲")+"　·　L")}const ft=it("way");let vt;const Nt=ft.querySelector("span"),xt=R=>R===15?"玻璃信笺":R===14?"木屋信箱":R>=9?"雪地线索":R===8?"树顶星":R===7?"树下礼盒":Ma[R][0];function st(R){x!=="free"||X.active||y||(d.close(),C(),mt(),Ke(),tt=0,Wt("toast",!1),e.walk(),l.start(R,p.position,e.station(R).p)||Q("往空地走两步，再试一次引路。"))}function Bt(R){const Y=l.id>=0&&ue()&&it("note").hidden;if(ft.hidden===Y&&Wt("way",Y),!Y)return;const ct=l.tick(R,p.position,p.rotation.y);if(ct>=0){Wt("way",!1),e.place=ct,N(e.place),Xe("gifts",ct===7),lt.active||Q(ct===3&&h.flying?"回望广场，看五束微光汇入树顶。":ct===8?"抬头，轻触树顶的星光。":ct===7?"到树下了，低头看看礼物。":xt(ct)+" · 环顾四周，轻触物品。");return}if(l.id<0){Q("移到空地，再选一次目的地。");return}const Ct=l.facing,Ue=(Math.abs(Ct)>1.96?"回身 · ":Ct>.62?"向左 · ":Ct<-.62?"向右 · ":p.rotation.x>.38?"低头 · ":"")+xt(l.id);vt!==Ue&&(vt=Ue,hn(Nt,Ue),cr(ft,"aria-label",Ue+"，取消引路"))}ft.onclick=()=>{l.cancel(),Wt("way",!1)},e.onHome=()=>st(0);function jt(R,Y){l.cancel(),tt=0,Wt("toast",!1),mt(),d.close(),C(),M=-1,n.sway(-1,0),e.go(R,Y),N(R)}Ma.forEach(([R,Y],ct)=>{const Ct=document.createElement("button"),se=document.createElement("span");Ct.id="go"+ct,hn(Ct,R),se.textContent=ct===5?"✧":Y,Ct.append(se),Ct.onclick=()=>st(ct),it("places").append(Ct)}),it("home").onclick=()=>st(0);for(const[R,Y]of[["atFir",7],["atPost",14],["atGlass",15]])it(R).onclick=()=>st(Y);function re(R){rt=R,it("walk").ariaPressed=String(!R&&x!=="tour"),it("journey").ariaPressed=String(R&&x!=="tour"),it("cinema").ariaPressed=String(x==="tour"),he("hint",Ut?"摇杆漫步　·　拖动环顾":R?"旅程　·　拖动环顾　·　E 触碰":"探索　·　WASD 移动　·　Shift 快走　·　E 触碰")}re(!0);for(const R of["reverseX","reverseY"]){const Y=ct=>{e[R]=ct,it(R).ariaPressed=String(ct)};Y(U(R)==="true"),it(R).onclick=()=>{Y(!e[R]),G(R,e[R])}}Qe("sensitivity").value=U("sensitivity")??(matchMedia("(pointer:coarse)").matches?"74":"100"),e.sensitivity=+Qe("sensitivity").value/100,Qe("sensitivity").oninput=()=>{e.sensitivity=+Qe("sensitivity").value/100,G("sensitivity",+Qe("sensitivity").value)},it("journey").onclick=()=>{re(!0),st(h.flying?3:Z.length===5?8:Z.length?I()+9:7)},it("walk").onclick=()=>{lt.stop(),l.cancel(),re(!1),d.close(),e.walk(),Q(Ut?"拖动环顾　·　左下摇杆漫步":"拖动环顾　·　WASD 漫步")},it("guide").onclick=()=>At("collection"),it("help").onclick=()=>{const R=Rt>=0?Rt:I();R>=0?st(R+9):h.flying&&st(3)},it("cinema").onclick=()=>{d.close(),it("tour").click()};let ee=0;function Ke(){ee=0,document.body.classList.contains("atRest")&&Xe("atRest",!1)}for(const R of["pointerdown","pointermove","keydown","focusin","pageshow","resize"])window.addEventListener(R,Ke,{passive:!0});it("quick").onclick=()=>{e.quick=!e.quick,it("quick").ariaPressed=String(e.quick),he("quick",e.quick?"快走中":"快走")};const Ce=it("pad");let on=0,z=0,ot=29;function Ht(R){e.stick.set((R.clientX-on)/ot,(z-R.clientY)/ot).clampLength(0,1);const Y=e.stick.length();if(Y>.105){const ct=(Y-.105)/.895;e.stick.setLength(ct*(.65+.35*ct))}else e.stick.set(0,0);Ce.firstElementChild.setAttribute("style","transform:translate("+e.stick.x*21+"px,"+-e.stick.y*21+"px)")}let Yt,ce;function Ee(){const R=Yt;Yt=ce=void 0,e.stopStick(),Ce.firstElementChild.removeAttribute("style"),R!==void 0&&Al(Ce,R)}e.onStop=Ee,Ce.onpointerdown=R=>{if(e.locked||e.optics.active||Yt!==void 0||R.button!==0)return;const Y=Ce.getBoundingClientRect();if(on=Y.left+Y.width/2,z=Y.top+Y.height/2,ot=R.pointerType==="touch"?Math.min(Y.width,Y.height)*.382:29,R.pointerType==="touch"&&Math.hypot(on-R.clientX,z-R.clientY)<11&&(on=R.clientX,z=R.clientY),!!bu(Ce,R.pointerId)){if(e.walk(),e.cancelTap(),e.locked||!Ce.hasPointerCapture(R.pointerId)){Al(Ce,R.pointerId);return}Yt=R.pointerId,Ht(R)}},Ce.onpointermove=R=>{R.pointerId===Yt&&(e.locked||!Ce.hasPointerCapture(R.pointerId)||R.pointerType==="mouse"&&!(R.buttons&1)?Ee():Ht(R))};const qn=R=>{R.pointerId===Yt&&Ee()};for(const R of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(R,qn,!0);Ce.addEventListener("touchstart",R=>{R.cancelable&&R.preventDefault(),Yt!==void 0&&ce===void 0&&(ce=R.changedTouches[0]?.identifier)},{passive:!1}),Ce.addEventListener("touchmove",R=>{R.cancelable&&R.preventDefault()},{passive:!1});const mn=R=>{Yt!==void 0&&Array.from(R.changedTouches).some(Y=>Y.identifier===ce)&&Ee()};window.addEventListener("touchend",mn,{capture:!0,passive:!0}),window.addEventListener("touchcancel",mn,{capture:!0,passive:!0}),window.addEventListener("resize",()=>{Yt!==void 0&&Ee()});const wn=it("stargaze");function Yn(){X.leave(),W=-1,gn=!1,Wt("again",!1),Wt("stargaze",!1),Vt="—"}it("again").onclick=()=>{X.viewing&&(W=0,X.wide=!1,X.reset())},it("align").onclick=()=>X.reset();function An(){const Y=W>=2.24&&W<6.58?`听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。
不妨闭上眼睛，许个愿吧。`:X.wide?"自由观星　·　拖动望远镜，双指或滚轮调焦":W<1.91?"拖动观星　·　滚轮或双指调焦":"";wn.textContent!==Li(Y)&&he("stargaze",Y),wn.hidden===!!Y&&Wt("stargaze",!!Y)}it("carol").onclick=()=>{u.tree=!u.tree,G("carol",u.tree),te()};async function Fn(R=!0){try{u.enabled||qt(),u.toggle(),te(),R&&(Dt=u.enabled,G("sound",Dt),Kt())}catch{Q("声音暂未启动，请轻触右上角音符。")}finally{te()}}it("music").onclick=it("sound").onclick=()=>{u.needsGesture||u.unavailable?u.retry():Fn()},Qe("volume").oninput=()=>{u.volume(+Qe("volume").value/100),te()},Qe("volume").onchange=()=>G("volume",+Qe("volume").value);const Be=Tl(location.hash);if(window.addEventListener("hashchange",()=>{const R=Tl(location.hash);(R.has("message")||R.has("winter"))&&location.reload()}),Be.has("winter")){for(const R of er)Be.delete(R);history.replaceState(null,"",location.pathname+location.search)}let Fe=Be.has("message"),Sn=!1;function E(R=!1){er.forEach((Y,ct)=>{const Ct=Qe(Y),se=R?Be.get(Y):null;Ct.dataset.defaulted=String(se===null),Ct.value=(se??Li(Ea[ct])).slice(0,Ct.maxLength)}),Wt("address",!1),he("copied","")}E(Fe),Ia(()=>er.forEach((R,Y)=>{const ct=Qe(R);ct.dataset.defaulted==="true"&&(ct.value=Li(Ea[Y]))}));const O=Cu(R=>{n.personalise(R),o()},R=>{n.shine(R),o()},pt),J=(R,Y=-1)=>{d.close(),C(),mt(),R==="receive"?O.receive():O.show()};it("broadcastLink").onclick=()=>J("receive"),it("mailAction").onclick=()=>J(L===2?"receive":F==="post0"?"sendNote":"publicTree",n.memorySlot(M));const K=()=>er.map((R,Y)=>Qe(R).value.trim()?Qe(R).value:Li(Ea[Y]));function H(){const[R,Y,ct]=K();Xe("miracle",x==="ending"),Xe("instant",m||V>=rn.wish+2),x==="ending"&&(he("poem",`愿你有勇气奔赴远方，
也有一盏灯，值得你归来。`),he("translation",`May you find the courage to fly,
and a light to guide you home.`)),it("recipient").textContent=R,it("words").textContent=Y,it("signed").textContent="— "+ct,he("wishTitle",x==="ending"?"午夜奇迹　·　THE MIDNIGHT MIRACLE":"玻璃信笺　·　A WINTER WISH");const Ct=x==="ending";Wt("replay",Ct),Wt("linger",Ct),Wt("relay",!Ct&&Fe),Wt("editWish",!Ct&&!Fe),Wt("sendGlass",!Ct&&!Fe),he("receipt",""),Wt("backupURL",!1),Wt("wish",!0),Wt("film",!1),Xe("silent",!0),pt()}function yt(){Fe&&(Fe=!1,E()),C(),Wt("wish",!1),Xe("silent",!1),At("compose")}it("relay").onclick=it("letter").onclick=it("editWish").onclick=it("reply").onclick=yt,he("reply","写玻璃信笺");for(const R of er)Qe(R).oninput=()=>{Qe(R).dataset.defaulted="false",Wt("address",!1),he("copied","")};it("default").onclick=()=>E(),it("read").onclick=()=>{d.close(),H()},it("sendGlass").onclick=it("copy").onclick=async()=>{const R=!it("wish").hidden,Y=Qe(R?"backupURL":"address"),ct=R?"receipt":"copied";let Ct;try{Ct=O1(K())}catch{he(ct,"请检查字数和表情后再复制。");return}try{await navigator.clipboard.writeText(Ct),he(ct,(location.origin+"/"===El?"已复制":"已复制 · 现有公开站兼容版")+" · 请发完整链接，含 # 后的文字。"),Y.hidden=!0}catch{Y.value=Ct,Y.hidden=!1,Y.select(),he(ct,"长按下方文字，复制整条链接。")}};function St(R){Xe("clear",R),R&&Wt("toast",!1)}function Ft(R){Wt("postcards",R),it("spots").setAttribute("aria-expanded",String(R))}it("spots").onclick=()=>{Wt("toast",!1),Ft(it("postcards").hidden)};let Ot=0;for(const[R,Y,ct]of G1){const Ct=document.createElement("button");Ct.id="photo"+Y,hn(Ct,R),Ct.onclick=()=>{Ft(!1),Wt("toast",!1);const se=()=>{l.cancel(),lt.framed(),e.tripod(xn=>mh(Y,ct,xn)),N(e.place),Xe("gifts",!1),o()};if(m||!it("splice").animate||!it("splice").getAnimations){se();return}const Ue=it("splice");clearTimeout(Ot),Ue.getAnimations().forEach(xn=>xn.cancel()),Ue.hidden=!1,Ue.style.opacity="0";const We=Ue.animate([{opacity:0},{opacity:1,offset:.42},{opacity:1,offset:.58},{opacity:0}],550);Ot=window.setTimeout(()=>{y&&x==="free"&&se()},270),We.onfinish=()=>{Ue.hidden=!0}},it("postcards").append(Ct)}function $t(){clearTimeout(Ot),it("splice").getAnimations?.().forEach(R=>R.cancel()),Wt("splice",!1),Ft(!1),e.tripod()}function Qt(R){lt.camera(R),$t(),mt(),e.photograph=y=R,C(),St(!1),Xe("taking",R),Wt("camera",R)}it("photo").onclick=()=>{Qt(!0),lt.active||Q("按 H 或轻触画面可恢复界面")},it("leave").onclick=()=>Qt(!1),it("hide").onclick=()=>St(!0),it("still").onclick=()=>{_=!0};function Zt(){_=!1,document.querySelector("canvas").toBlob(R=>{if(!R){Q("保存失败，请稍后重试");return}const Y=document.createElement("a");Y.href=URL.createObjectURL(R),Y.download="Christmas-Nocturne-L.png",Y.click(),Q("已请求下载 "+Y.download+"，请查看浏览器下载列表"),setTimeout(()=>URL.revokeObjectURL(Y.href),1e4)})}function ne(R){R!=="free"&&mt(),he("skip",R==="arrival"?"跳过运镜":"跳过"),x=R,Wt("title",R==="opening"),Xe("opening",R==="opening");const Y=!["opening","free"].includes(x);Xe("playing",Y),Wt("film",Y),Wt("camera",!Y&&y),te(),pt()}function _e(){l.cancel(),lt.stop(),d.close(),Qt(!1),M=-1,n.sway(-1,0),ne("opening"),e.go(6,0),o()}it("returnTitle").onclick=_e,c?(he("enter","聆听微光　→"),he("openingLine","五份礼物　·　星光汇聚　·　L")):gi&&(he("enter","有声试听　·　归鸟　→"),he("openingLine",(ns==="home"?"Hiraeth":"There Was A Time")+"　·　Scott Buckley")),it("withSound").onclick=()=>{Dt=!Dt,G("sound",Dt),Kt(),!Dt&&u.enabled?Fn(!1):Dt&&u.level>0&&u.prepare(nt)},it("enter").onclick=()=>Ie(0),it("byFoot").onclick=()=>Ie(1),it("byFilm").onclick=()=>Ie(2);function Ie(R){if(x==="opening"){if(zt=R,c){!u.enabled&&!it("sound").disabled&&Fn(),ne("free"),jt(1,0),e.stand(0,23.7,new j(0,4.97,0)),re(!0),Z.length===5&&!h.ready&&h.invite(0);return}if(gi){!u.enabled&&!it("sound").disabled&&Fn(),Jt();return}if(Dt&&!it("sound").disabled&&!u.enabled&&(Fn(!1),u.enter(nt)),zt===2&&!m){Sn=Fe,it("tour").click();return}zt===1&&!U("encounter")&&G("encounter",!0),re(zt===0),ne("arrival"),jt(0,zt===1?0:5.9)}}function xe(){const R=x;e.skyHold&&(e.skyHold=!1,e.photograph=!1,Wt("lingerTools",!1),e.stop(),p.zoom=1,p.updateProjectionMatrix()),Xe("miracle",!1),ne("free"),St(!1),Wt("wish",!1),Xe("silent",!1),R==="tour"&&($t(),N(e.place),re(rt),Sn&&Fe&&H(),Sn=!1),R==="arrival"&&(_t(),Fe&&H()),R==="arrival"&&O.local&&O.hasLink()&&queueMicrotask(()=>{x==="free"&&!it("mail").hasAttribute("open")&&O.show()}),(R==="ending"||R==="return")&&(V=-1,n.wave.value=-10,e.go(0,0),o()),pt()}it("resume").onclick=it("exit").onclick=()=>{if(x==="arrival"||x==="tour")return e.walk();xe()};function be(R){S+=R;const Y=it("splice");if(S<0){Y.style.opacity=String(ba(1+S/.32));return}if(S>=sr[T].seconds&&(S-=sr[T++].seconds,T===sr.length)){xe(),jt(0,0);return}const ct=sr[T].seconds;Y.style.opacity=String(1-ba(Math.min(S,ct-S)/.44)),e.frame(mh(T,S/ct,p.aspect))}it("tour").onclick=()=>{m||(l.cancel(),lt.stop(),$t(),e.stop(),St(!1),C(),Wt("toast",!1),Xe("gifts",!1),T=0,S=-.32,ne("tour"),re(rt),Wt("splice",!0),be(0))};function Jt(){!gi&&!h.ready||x==="return"||x==="ending"&&it("wish").hidden||(l.cancel(),lt.stop(),q=100,V=-1,d.close(),Wt("wish",!1),Xe("silent",!1),Qt(!1),ne("return"),p.position.distanceTo(e.station(0).p)<.02||m?jt(0,0):jt(0,3.73))}it("linger").onclick=()=>{x!=="ending"||it("wish").hidden||(e.settle(),e.skyHold=e.photograph=!0,Wt("wish",!1),Wt("lingerTools",!0),pt())},it("saveSky").onclick=()=>{_=!0},it("veilSky").onclick=()=>St(!0),it("backSky").onclick=xe,it("replay").onclick=()=>{x==="ending"&&!it("wish").hidden&&Jt()},it("skip").onclick=()=>{x==="return"||x==="ending"?(e.finish(),V=rn.end):x==="tour"?(xe(),jt(0,0)):e.finish()},e.onArrive=()=>{N(e.place),Xe("gifts",e.place===7),x==="arrival"?(xe(),zt===1&&e.walk()):x==="return"&&(ne("ending"),V=m?rn.end:0)},e.onControl=()=>{wt&&mt(),(x==="arrival"||x==="tour")&&xe(),it("note").hidden||C()},window.addEventListener("keydown",R=>{if(!(it("mail").hasAttribute("open")||d.open||R.ctrlKey||R.metaKey||R.altKey)){if(e.skyHold&&R.key.toLowerCase()==="h"){St(!document.body.classList.contains("clear"));return}if(X.active){(R.key==="Escape"||R.key.toLowerCase()==="e"&&!R.repeat)&&Yn();return}R.key.toLowerCase()==="e"&&!R.repeat&&x==="free"&&!e.locked&&!y&&(it("interact").hidden?it("next").hidden||it("next").click():it("interact").click()),R.key==="Escape"&&(document.body.classList.contains("clear")?St(!1):x!=="opening"&&(x!=="free"||!it("wish").hidden)?it("exit").click():y?Qt(!1):lt.active?lt.stop():e.traveling?e.walk():w()),!v.active&&!t.active&&R.key.toLowerCase()==="h"&&x==="free"&&it("wish").hidden&&St(!document.body.classList.contains("clear"))}});const Re=()=>{const R=innerWidth/2,Y=innerHeight/2;if(e.place===15){const ct=Pt.find(R,Y,!0,Ct=>Ct.kind==="ball"&&Ct.i===n.first+3).hit;if(ct)return ct}if((e.place===7||l.id===7)&&O.local){const ct=Pt.find(R,Y,!0,Ct=>Ct.kind==="gift"&&Ct.i===2).hit;if(ct)return ct}return Pt.find(R,Y,!0).hit},ue=()=>!X.active&&!y&&x==="free"&&!e.traveling&&!e.locked;let De=7,gn=!1;function vn(){const R=ue()&&it("note").hidden&&tt<=0,Y=R?Re():void 0;let ct="";const Ct=Eh(e.place),se=I();R&&l.id<0&&h.flying?(De=-3,ct="望向树顶"):R&&l.id<0&&(rt||h.ready)&&!h.flying&&(h.ready?Math.hypot(p.position.x,p.position.z)>5.9?(De=8,ct="为我引路 · 树下"):Y?.kind!=="star"&&(ct="抬头看星光",De=-4):!Y&&se>=0?(De=Ct>0&&Ct<=5&&e.place<7&&!Z.includes(Ct-1)?8+Ct:!Z.length&&Ct===0&&e.place!==7?7:9+se,ct=De===7?"为我引路 · 礼盒":"为我引路 · 线索"):Y&&Y.kind!=="sock"&&se>=0&&(De=9+se,ct="为我引路 · 线索")),X.active&&(ct="放下望远镜");const Ue=Y?.kind==="ball"&&Y.i===n.first+3?"写玻璃信笺":Y?.kind==="post"&&Iu?"查看信箱":Y?.kind==="gift"&&Y.i===2&&O.local?"打开绿色礼盒":Y?.kind==="ball"&&n.memorySlot(Y.i)>=0?"读金色回忆":Y?.kind==="star"&&h.flying?"":Y?.kind==="sock"&&Z.includes(Y.i)?"重读留言":Y?.label??"",We=Pt.targets.find(xn=>xn.kind==="lens");R&&Y?.kind==="sock"&&Y.i===2&&Pt.sight(We)&&!h.flying&&(ct="透过望远镜",De=-2),Ue+ct!==Vt&&(Vt=Ue+ct,he("interact",Ue),Wt("interact",!!Ue),he("next",ct),Wt("next",!!ct))}it("next").onclick=()=>{if(X.active)return Yn();if(ue()){if(De===-2){const R=Pt.targets.find(Y=>Y.kind==="lens");Pt.sight(R)&&hi(R);return}if(De===-3&&h.flying){Ee(),e.walk(),e.stop(),e.look(Math.atan2(p.position.x,p.position.z),Math.atan2(5.6-p.position.y,Math.hypot(p.position.x,p.position.z))),e.zoom(-3);return}if(De===-4){e.look(Math.atan2(p.position.x,p.position.z),.74);return}De>=0&&st(De)}},it("interact").onclick=()=>{const R=Re();R&&ue()&&hi(R)},e.onPick=(R,Y)=>{if(document.body.classList.contains("clear")){St(!1);return}if(!ue())return;mt();const{hit:ct,far:Ct}=Pt.find(R,Y);ct?hi(ct):(C(),Ct&&Q(Ut?"用左下摇杆走近，或点「漫游」前往。":"按 W 走近，或点「漫游」前往。"))};function hi(R){C(),mt(),lt.pick();const{kind:Y,i:ct}=R;if((Y==="gift"&&l.id===7||Y==="ball"&&l.id===15||Y==="post"&&l.id===14)&&l.cancel(),F=Y+ct,b=0,Y==="star"&&h.ready){Jt();return}if(Y==="star"&&h.flying){Q("还有几缕微光，在回来的路上。");return}(Y==="sock"||Y==="gift"||Y==="lens")&&(Ee(),e.settle());const Ct=Y==="sock"&&Z.length===4&&!Z.includes(ct);if(Y!=="lens"&&!Ct&&u.chime(ct+2,Y==="sock"||Y==="gift"),n.sway(-1,0),M=-1,Y==="post"){ut("Letters to the Winter","寄往冬夜","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。");return}else if(Y==="lens")e.stop(),X.begin(p),gn=!0,W=at?19:0,Xe("telescope",!0),Wt("align",!0);else if(Y==="sock"){A=ct,v.begin(r.prizes[ct],ct,!1),pt(),Z.includes(ct)||(Z.push(ct),(l.id===ct+9||Ct)&&l.cancel(),Ct&&(h.invite(ct),G("reunion",!0)),Et(),ht());const[se,Ue,We,xn]=io[ct];ut(ct===0?"Hope　·　The Unfading Light":ct===3?"Memory　·　A Heart in Snow":"The Lost Stockings　·　"+Ue,se+"　"+xn,We)}else if(Y==="gift"){L=ct,v.begin(s.prizes[ct],ct,!0),pt();const se=ct===2;ut(["The Guiding Star","Bells of Joy","Letters in the Snow"][ct],["一枚引路星","一只报喜铃","一封冬夜来信"][ct],se&&O.local?"这封来信，写给每一位走进冬夜的人。":Bv[ct],!se||!1),Wt("mailAction",se),he("mailAction","阅读公开信")}else if(M=ct,Y==="star")ut("North Star","树顶的星星","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。",!0);else if(ct>=n.first){if(ct===n.first&&O.hasLetter(),ct===n.first+3){if(n.memorySlot(ct)>=0){ut("A Winter Wish","玻璃信笺","写一份可分享的祝福，或读枝头获准公开的回忆。",!0),Wt("mailAction",!0),he("mailAction","读金色回忆");return}yt();return}if(n.memorySlot(ct)>=0){J("publicTree",n.memorySlot(ct));return}ut("Treasures of the Fir",["封存星光","初雪","平安铃","金色回忆"][ct-n.first],["有人把一颗星星留在了松枝间。","这一片雪，过了冬天也不会融化。","铃声响起时，愿远行的人平安。","玻璃里有一封很小的信。"][ct-n.first])}else Q(["雪松的低音","铃铛的回声","琥珀色和弦","玻璃上的月光"][ct%4]);o()}if(c||gi)_e();else if(f)ne("free"),e.go(0,0),e.set({tilt:.385},!0);else if(cn.has("review")&&cn.has("exhibit"))ne("free"),e.go(15,0);else if(cn.has("review")&&cn.has("hill"))ne("free"),e.go(11,0);else if(cn.has("square")||cn.has("clean")){const R=cn.has("review")&&document.querySelector('meta[name="winter-demo"]')?cn.get("keepsake"):null;ne("free"),e.go(R==="star"?7:R==="heart"?12:R==="lamp"?9:0,0)}else _e();return{gathering:h,preview(R){!cn.has("review")||Z.length!==5||(ne("ending"),V=R,Wt("wish",!1),e.finish(),o())},get cleanView(){return y||x!=="free"||!it("wish").hidden},get visitor(){return gn&&X.viewing?W:-1},get lit(){return nt},get lighting(){return q},get filming(){return x==="ending"||x==="return"},get reduced(){return m},get snapshot(){return _},save:Zt,say:Q,get data(){return{phase:x,destination:l.id,waypoints:l.path.map(R=>[R.x,R.z]),pending:h.pending,skyHold:e.skyHold,take:x==="tour"?T:-1,shotTime:S,lit:nt,gather:h.age,crown:h.ready,visitor:gn?W:-1,optical:X.viewing,focus:X.magnification,audio:u.info,display:t.info,reveal:v.info,cameraZoom:p.zoom,speed:e.pace,quick:e.quick,wide:X.wide,angles:X.angles,opening:P,mode:x==="tour"?"Cinema":rt?"Journey":"Explore",place:e.place,traveling:e.traveling||X.active&&!X.viewing,walking:e.walking,found:Z.length,lastHit:F,memories:n.memoryCount,finalTime:V,reduced:m,music:u.state,volume:u.level}},tick(R,Y){tt>0&&(tt-=R)<=0&&(tt=0,Wt("toast",!1)),wt>0&&(wt-=R)<=0&&mt(),x==="tour"?be(R):(x!=="ending"||e.skyHold)&&!v.active&&e.update(R,m),!X.active&&document.body.classList.contains("telescope")&&(Xe("telescope",!1),Wt("align",!1)),gn&&X.viewing&&(m||(W+=Y),W>=16.5&&(at=!0),X.wide=W>=16.5||m,An());const ct=gn&&!m&&W>17.5;it("again").hidden===ct&&Wt("again",ct),h.advance(Y,m,x==="free"&&!e.locked&&!X.active&&it("note").hidden)&&(c||G("reunion",!1),u.gather(),m||Q("五束微光正飞向树顶。山丘上也看得见。")),Pt.shining!==h.ready&&(Pt.shining=h.ready),Bt(R),vn(),lt.update(R,e.pace,x==="free"&&!e.traveling&&!e.locked&&!X.active&&it("note").hidden&&!document.body.classList.contains("clear"),y,u.enabled),kt(R),!lt.active&&l.id<0&&ue()&&!h.flying&&it("note").hidden&&!wt&&!tt&&!e.stick.lengthSq()?(ee+=R,ee>=5.8&&!document.body.classList.contains("atRest")&&Xe("atRest",!0)):Ke(),document.body.classList.contains("walking")!==(e.walking&&!e.traveling)&&Xe("walking",e.walking&&!e.traveling),v.active&&(P!==1&&!v.leaving&&!t.active&&(b+=R,P=m?1:ba(b/(L>=0?1.54:1.19)),r(A,P,Z),s(L,P)),v.tick(R,m,t.active)&&o(),v.finished&&C());let Ct=0;if(M!==-1){b+=R;const xn=m?1:we(b/1.68);n.sway(M,xn),Ct=Math.sin(Math.PI*xn),xn>=1&&(n.sway(-1,0),M=-1),o()}const se=x==="ending";se&&(V=Math.min(rn.end,V+Y),n.wave.value=(V-.35)*1.72,e.skyHold||e.ending(V),!e.skyHold&&V>=rn.wish&&it("wish").hidden&&H());const Ue=se&&V>=rn.name&&V<rn.wish;it("birdName").hidden===Ue&&Wt("birdName",Ue),q+=Y;const We=se?"ending":x==="return"?"hush":gn?"watch":null;return u.tick(We,se?V:gn?W:We?0:q,Y,m,nt,Math.hypot(p.position.x,p.position.z),(ue()||y||x==="tour")&&!h.flying&&it("note").hidden,Math.hypot(p.position.x-10.8,p.position.z-4.1),e.pace),{pulse:Ct,t:Fv(V)}}}}const tn=1185834,Vv=2367800,Aa=6496042,lr=11768169,xi=14329184,Gv=new ei({vertexColors:!0,transparent:!0,depthWrite:!1,side:ze,forceSinglePass:!0});function Ds(i){const t=i.mesh(Gv);return t.renderOrder=-2,t}function Wv(){const i=new Tn;for(const t of[-.77,.52])i.stroke(tn,[[t,.17],[t+.09,-.07],[t+.26,-.17]],.036,-.06);return i.stroke(tn,[[-1.24,.03],[-.98,-.145],[.92,-.154],[1.4,.06],[1.46,.28],[1.29,.24]],.049,.025),i.stroke(xi,[[-1.21,.005],[-.96,-.181],[.95,-.183],[1.4,.02],[1.49,.25]],.012,.078),i.oval(4793911,-.81,.68,-.18,.409,.574,.24,.2),i.enamel(tn,[[-.89,1.19],[-1.15,1.4],[-.948,1.38],[-.754,1.46],[-.76,1.24]],-.17),i.stroke(xi,[[-1.05,1.2],[-.82,1.18]],.023,.05),i.oval(Aa,-.165,.813,0,.433,.551,.264,-.27),i.oval(3942704,.082,1.39,.046,.246,.238,.19),i.oval(6175538,.322,1.374,.074,.067),i.enamel(Aa,[[-.2,1.48],[-.36,1.737],[-.668,1.567],[-.432,1.913],[-.21,1.983],[.035,1.93],[.29,1.516]],.008),i.oval(lr,-.66,1.56,.028,.114),i.oval(lr,.02,1.526,.106,.324,.088,.135,-.056),i.oval(tn,.218,1.423,.185,.022),i.enamel(lr,[[-.103,1.345],[.136,1.258],[.342,1.32],[.324,1.05],[.18,.884],[.15,.95],[-.082,.877],[-.14,1.182]],.213),i.stroke(Aa,[[-.23,.981],[.093,.773],[.408,.83]],.129,.288),i.oval(lr,.395,.837,.284,.066,.149,.111,.22),i.oval(tn,.522,.88,.248,.116,.101,.114),i.enamel(3611435,[[-1.385,1.003],[-.978,.83],[-.492,.464],[.76,.442],[1.22,.747],[1.009,.187],[.73,.03],[-.962,.04]],.348),i.stroke(xi,[[-1.382,1.027],[-1,.858],[-.51,.507],[.647,.479],[1.24,.75]],.038,.398),i.stroke(xi,[[-.953,.124],[.685,.103],[.99,.236]],.018,.4),i.star(xi,-.145,.289,.388,.144,6),i.stroke(tn,[[.994,.497],[1.072,1.02],[1.252,.964]],.031,.117),i.oval(sn,1.236,.845,.14,.073,.119,.064),Ds(i)}function Xv(i){const t=new Tn,e=new Ne;t.oval(tn,0,.32,0,.668,.283,.207,.046),t.oval(tn,.491,.517,0,.182,.462,.163,-.47),t.oval(tn,.786,.943,0,.241,.177,.152,-.254),t.oval(tn,.992,.887,.039,.198,.103,.12,-.219),t.oval(i===2?16166242:tn,1.161,.852,.029,.049),t.oval(xi,.866,.99,.147,.023),t.oval(tn,.595,1.051,.03,.145,.056,.068,-.59),t.oval(tn,-.661,.409,0,.164,.068,.068,-.66),t.stroke(13145956,[[-.565,.473],[-.32,.56],[.058,.605],[.346,.587]],.011,.14),t.stroke(14921061,[[.711,1.059],[.872,1.092],[1.017,1.007]],.009,.113),t.oval(lr,-.681,.362,.026,.102,.036,.052,-.64);for(const s of[-1,1]){const r=s>0?.493:.18,o=.075*s;t.stroke(tn,[[.769,1.055],[.665,1.299],[r,1.502],[r-.081,1.75]],.029,o),t.stroke(tn,[[r,1.485],[r-.223,1.551],[r-.33,1.681]],.022,o),t.stroke(11434323,[[.663,1.326],[r-.018,1.512],[r-.094,1.744]],.009,o+.023),t.stroke(tn,[[r+.138,1.408],[r+.112,1.63]],.024,o)}t.stroke(xi,[[.376,.75],[.621,.608],[.727,.593]],.035,.162),t.oval(xi,.718,.494,.165,.064),e.add(Ds(t));const n=[];for(const s of[-1,1])for(const r of[-1,1]){const o=r>0?tn:Vv,a=new Tn,l=new Tn;a.oval(o,0,-.155,0,.087,.259,.071),a.stroke(o,[[0,-.232],[.036,-.433]],.045,0),l.stroke(o,[[.036,.042],[.025,-.22],[.081,-.39]],.037,0),l.oval(o,.113,-.416,0,.08,.049,.051,.37);const c=Ds(a),f=Ds(l);c.position.set(s*.413,.325,r*.104),f.position.y=-.434,e.add(c),c.add(f),n.push({front:s,side:r,thigh:c,shin:f})}return{root:e,run(s){const r=s*Me*1.04-i*1.06;e.position.y=.45+i*.155+.128*Math.sin(r*2-.19),e.rotation.z=.056+.073*Math.sin(r*2+.61);for(const{front:o,side:a,thigh:l,shin:c}of n){const f=r+(a<0?Math.PI:0)+o*1.12;l.rotation.z=o*.48+.766*Math.sin(f),c.rotation.z=-o*(.22+.71*Math.max(0,Math.cos(f)))}}}}function qv(i){const t=new Ne,e=new Ne;t.rotation.set(Vs.pitch,Vs.yaw,0,"YXZ"),t.scale.setScalar(64),i.add(t),t.add(e),t.visible=!1;const n=Wv(),s=new Tn,r=[0,1,2].map(Xv);n.scale.set(.94,.87,.94),n.position.x=-3.12,e.add(n),r.forEach(({root:h},u)=>{h.position.x=-.68+1.94*u,e.add(h)});for(const h of[.011,.083])s.stroke(tn,[[-2.604,.913+h],[-1.68,.677+h],[-.17,.986+h],[.784,.882+h],[1.78,1.136+h],[2.724,1.04+h],[3.744,1.31+h]],.013,-.25);e.add(Ds(s));const o=ke(831),a=new Tn;for(let h=0;h<39;h++){const u=o();a.oval(h%3?xi:sn,-4.21-2.96*u,-.02-.54*u+(o()-.5)*(.3+.58*u),-.05,.009+o()*.031*(1-u))}const l=Ds(a);e.add(l);const c=[0,1].map(()=>{const h=new je(.063,61e-5,24,1),u=[];for(let p=0;p<h.attributes.uv.count;p++){const v=h.attributes.uv.getX(p)**3;u.push(v,.86*v,.64*v)}h.setAttribute("color",new ae(u,3));const d=new oe(h,new ei({vertexColors:!0,transparent:!0,blending:Wn,depthWrite:!1}));return d.renderOrder=-2,d.rotation.z=-.47,t.add(d),d});function f(h,u){if(t.visible=h>=0,!t.visible)return;const d=u?.5:we((h-5.95)/10.55),p=d*.598-.299;e.visible=u||d>0&&d<1,e.scale.setScalar(.0079+.00265*Math.sin(Math.PI*d)),e.position.set(p,-.036+.048*d+.019*Math.sin(d*5.65),-1-.65*p*p),e.rotation.y=-.28*p,e.rotation.z=.064+.146*Math.cos(d*5.65),n.rotation.z=.048*Math.sin(h*2.76),l.position.y=.052*Math.sin(h*3.11),r.forEach(v=>v.run(h)),c.forEach((v,g)=>{const m=(h+19-(g?16.21:1.14))%19/1.48;v.visible=!u&&m<1,v.visible&&(v.position.copy(new j(-.152+g*.054+.296*m,.113-.153*m,-1.05)),v.material.opacity=.83*Math.sin(m*Math.PI))})}return f}const nn=11848682,Ah=1656135,Pn=6830642,bn=2104625,kn=14261065,ro=12594483,Yv=new Mi,jv=new Vn(1,1),Zv=new Vn(1,0),Jv=new Un(1,1,1,9),Kv=new Un(.07,1,1,8),$v=new j(0,1,0);class Ll{pos=[];tints=[];norm=[];indices=[];glow=[];origin=new j;add(t,e,n,s,r=new un,o=0){const a=this.pos.length/3,l=new j,c=new j,f=new pe(e),{position:h,normal:u}=t.attributes;for(let p=0;p<h.count;p++)l.fromBufferAttribute(h,p).multiply(s).applyQuaternion(r).add(n).add(this.origin),c.fromBufferAttribute(u,p).divide(s).applyQuaternion(r).normalize(),this.pos.push(l.x,l.y,l.z),this.norm.push(c.x,c.y,c.z),this.tints.push(f.r,f.g,f.b),this.glow.push(o);const d=t.index;for(let p=0;p<(d?.count??h.count);p++)this.indices.push(a+(d?d.getX(p):p))}block(t,e,n,s,r,o,a,l=0,c=0,f=0){this.add(Yv,t,new j(e,n,s),new j(r,o,a),new un().setFromEuler(new Mn(0,f,l,"YXZ")),c)}oval(t,e,n,s,r,o=r,a=r,l=0,c=0){this.add(r<.066?Zv:jv,t,new j(e,n,s),new j(r,o,a),new un().setFromAxisAngle(new j(0,0,1),l),c)}line(t,e,n,s,r=!1,o=0){const a=n.clone().sub(e);this.add(r?Kv:Jv,t,e.clone().lerp(n,.5),new j(s,a.length(),s),new un().setFromUnitVectors($v,a.normalize()),o)}geometry(){const t=new Le;for(const[e,n]of Object.entries({position:this.pos,color:this.tints,normal:this.norm,ember:this.glow}))t.setAttribute(e,new ae(n,e==="ember"?1:3));return t.setIndex(this.indices),t}}function Qv(i){const t=new yo({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`attribute float ember;varying float flame;varying vec3 local;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
local=position;flame=ember;`),e.fragmentShader=`varying vec3 local;varying float flame;uniform float paint,aurora;uniform vec3 hue;
`+Xn+e.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 u=local.xy+local.z*vec2(.57,.24);
   u.y+=.023*sin(7.*u.x+u.y);
   float wash=filbert(u*vec2(5.7,34.))+.54*filbert(u*vec2(16.,72.));
   outgoingLight*=vec3(.85,.86,.94)+.67*wash*paint+aurora*hue*.21;
   outgoingLight+=diffuseColor.rgb*flame;
   #include <opaque_fragment>`)},t}function tx(i,t){const e=ke(104),n=Qv(t),s=new Bn;let r=new Ll;function o(){i.add(new oe(r.geometry(),n)),r=new Ll}function a(h,u,d,p=1){r.block(bn,h,u-.22*p,d,.38*p,.064*p,.38*p),r.block(16033603,h,u,d,.259*p,.395*p,.259*p,0,1.42),r.block(kn,h,u-.17*p,d,.329*p,.026*p,.329*p);for(const v of[-1,1])r.block(kn,h+v*.066*p,u,d+.134*p,.012*p,.285*p,.012*p,v*.48,.39);for(const v of[-1,1])for(const g of[-1,1])r.block(kn,h+.14*v*p,u,d+.14*g*p,.032*p,.42*p,.032*p);r.line(bn,new j(h,u+.185*p,d),new j(h,u+.4*p,d),.33*p,!0),r.oval(nn,h,u+.315*p,d,.2*p,.069*p,.2*p),r.oval(kn,h,u+.4*p,d,.054*p),s.put(new j(h,u,d).add(r.origin),new j(1.85*p,1.85*p,1),new pe)}function l(h,u,d,p){for(let v=0;v<34;v++){const g=v*Me/34,m=u+Math.cos(g)*p,y=h+Math.sin(g)*p;r.oval(v%2?Ah:2253139,y,m,d,p*.234,p*.38,p*.21,g+.54),v%3===0&&r.oval(v%2?ro:kn,y,m,d+p*.18,p*.105)}for(const v of[-1,1])r.oval(ro,h+v*p*.24,u-p,d+p*.28,p*.32,p*.174,p*.1,v*.4),r.block(ro,h+v*p*.21,u-p*1.33,d+p*.26,p*.16,p*.68,p*.037,v*.31)}r.origin.set(10.8,.38,4.1);for(let h=0;h<23;h++){const u=.098+h*.188,d=4.22-Math.max(0,u-2.47)*2.18;if(r.block([7223088,7618616,8208688,6172202][h%4],0,u,0,d,.179,3.65),h<13)for(const p of[-1,1])r.line(Pn,new j(p*2,u,-1.96),new j(p*2,u,1.97),.117),r.oval(10971202,p*2,u,1.967,.095,.095,.021)}r.block(bn,0,-.035,0,4.42,.41,3.92),r.block(Pn,0,.09,2.034,1.59,.185,.66),r.block(bn,0,1.09,1.844,1.076,2,.112);for(let h=-3;h<4;h++)r.block(h%2?1130564:1855569,h*.128,1.09,1.91,.122,1.826,.066);r.oval(kn,.311,.99,1.997,.074),l(0,1.453,1.99,.226);for(const h of[-1,1]){const u=-h*.738;r.block(bn,1.213*h,3.235,0,3.43,.235,4.658,u),r.block(nn,1.314*h,3.381,0,3.55,.21,4.77,u),r.block(Pn,1.22*h,3.231,2.356,3.45,.175,.125,u);for(let d=0;d<=23;d++){const p=d*.111,v=4.592-.906*p;r.oval(d%4?nn:10665952,h*p,v,2.338,.128+e()*.091,.084+e()*.108,.172,u),d%3===0&&r.line(10077919,new j(p*h,v-.042,2.444),new j(p*h,v-.19-e()*.274,2.444),.035,!0),r.oval(16758840,h*p,v-.31,2.436,.029,.036,.029,0,1.74)}for(let d=0;d<32;d++)r.oval(nn,h*2.53,2.288,-2.27+d*.145,.161,.126+e()*.085,.217)}r.block(6763054,1.44,3.975,-.92,.52,1.798,.61),r.block(bn,1.44,4.84,-.92,.682,.16,.728),r.oval(nn,1.4,4.951,-.969,.436,.127,.43);function c(h,u,d){r.block(bn,h,u,1.866,1.06*d,1.255*d,.142),r.block(16756290,h,u,1.94,.934*d,1.096*d,.053,0,1.09);for(const p of[-1,0,1])r.block(Pn,h+p*.452*d,u,1.987,.054*d,1.155*d,.062),r.block(Pn,h,u+p*.54*d,1.988,.956*d,.066*d,.064);r.block(Pn,h,u-.61*d,1.988,1.244*d,.112,.292);for(let p=-4;p<=4;p++)r.oval(nn,h+p*.124*d,u-.553*d,2.063,.151*d,.068+e()*.045,.108);s.put(new j(h,u,2.17).add(r.origin),new j(2.49*d,2.49*d,1),new pe)}c(1.26,1.255,1),c(-1.26,1.255,1),c(0,3.138,.63),a(.682,1.84,2.05,.79);for(let h=0;h<27;h++){const u=-2.13+h*.162;Math.abs(u)>.87&&r.oval(nn,u,.084,1.915,.286,.11+e()*.168,.238)}o();for(const[h,[u,d]]of No.entries()){const p=Ge(u,d),v=h===1?1.93:1.13+.28*e();r.origin.set(u,p,d),r.block(bn,0,v*.5-.24,0,.133,v+.41,.133);for(const g of[.21,v-.36])r.block(kn,0,g,0,.175,.062,.174);h===1&&(r.block(Pn,-.169,1.5,.114,.733,.105,.11),r.oval(nn,-.22,1.563,.114,.362,.053,.085),l(.015,1.292,.12,.146)),a(0,v,0),r.oval(nn,0,.022,0,.38,.161,.39)}r.origin.set(12.13,.38,6.71),r.block(Pn,0,.48,0,.116,1.13,.142),r.block(9314870,0,1.189,0,.531,.498,.301,0,.235),r.block(bn,0,1.271,.157,.366,.048,.021),r.block(kn,0,1.325,.158,.396,.022,.047),r.block(16768147,0,1.103,.16,.179,.108,.019);for(const h of[-1,1])r.line(Pn,new j(h*.091,1.157,.173),new j(0,1.087,.173),.008),r.block(5580856,h*.16,1.487,0,.358,.06,.443,-h*.327),r.oval(nn,h*.141,1.532,0,.217,.063,.239,-h*.273);r.oval(nn,0,.055,0,.266,.139,.24);for(let h=0;h<29;h++){const u=-1.4-h*.196,d=20.38+.39*Math.sin(u*1.9)+.08*(h%2);r.origin.set(u,Ge(u,d),d),r.oval(4610178,0,.01,0,.085,.044,.05)}o();for(const[h,u,d]of tc){r.origin.set(h,Ge(h,u),u);let p=new j(0,-.21,0);for(let v=1;v<=12;v++){const g=new j(p.x+(e()-.52)*.191,d*v/12,p.z+(e()-.52)*.137),m=.135-.0077*v;r.line(9939910,p,g,m);for(let y=0;y<4;y++){const _=p.clone().lerp(g,e());r.oval(3027534,_.x+(e()-.5)*m,_.y,_.z+m*.91,m*.72,.012+e()*.015,m*.22)}if(v>=4){const y=v%2?1:-1,_=g.clone().add(new j(y*(.58+e()*.84),.51+e()*.44,e()-.53));r.line(6186881,g,_,.051,!0);for(let x=0;x<6;x++){const T=g.clone().lerp(_,x/6);r.line(6518939,T,T.clone().add(new j(y*e()*.51,e()*.51,.16)),.021,!0),r.oval(nn,T.x,T.y+.038,T.z,.196,.046,.087,y*.494)}}p=g}}o(),r.origin.set(-9.95,Ge(-9.95,6),6),r.block(Pn,0,.773,0,.131,1.96,.136),r.block(Pn,0,1.467,0,1.83,.138,.58),r.block(9515826,0,1.806,0,.78,.68,.55),r.oval(bn,0,1.87,.285,.131,.131,.034);for(const h of[-1,1])r.block(bn,h*.26,2.157,0,.68,.092,.75,-h*.49),r.block(nn,h*.289,2.233,0,.68,.089,.78,-h*.49);r.oval(ro,-.397,1.664,.278,.207,.145,.111,0,.43),r.oval(13578292,-.277,1.793,.297,.101,.101,.101,0,.42),r.oval(bn,-.253,1.814,.392,.023),r.oval(16774082,-.247,1.822,.41,.008,.008,.008,0,.87);for(let h=0;h<5;h++)r.oval(h%2?9251124:12599859,-.44+h*.021,1.604+h*.018,.374,.113,.026,.021,.24,.23);r.line(kn,new j(-.206,1.783,.335),new j(-.099,1.784,.335),.045,!0),r.oval(bn,-.582,1.655,.32,.184,.065,.052,.352),a(-.684,1.766,.03,.628),r.oval(nn,0,0,0,.524,.181,.42),o(),r.origin.set(8,Ge(8,17.65),17.65);for(const h of[-1,0,1])r.line(Pn,new j(h*.67,-.45,h?.36:-.7),new j(0,1.49,0),.068);r.line(kn,new j(-.761,1.376,.116),new j(.264,1.376,.116),.043);for(const h of[-1,1])r.line(kn,new j(.1*h,1.51,0),new j(.139*h,1.754,-.171*h),.041);r.oval(kn,0,1.53,0,.167),a(.68,.526,.45,.91),o(),r.origin.set(-8,.38,17.6);for(let h=0;h<50;h++){const u=(h/49-.5)*4.64,d=1.149*Math.sin(u),p=.775+1.149*Math.cos(u);r.oval(h%3?Ah:2716779,d,p,0,.186,.28,.161,-u+.94),h%2===0&&r.oval(16759646,d,p,.175,.041,.041,.04,0,1.46),h%3===0&&r.oval(nn,d,p+.11,.07,.244,.083,.144)}r.line(Pn,new j(.703,1.654,0),new j(.703,1.35,.386),.041),r.oval(11322588,-.271,.31,.291,.347,.404,.381),r.oval(14804205,-.242,.724,.4,.296,.28,.248);for(const h of[-1,1])r.oval(nn,-.24+h*.147,1.106,.387,.087,.312,.089,-h*.291),r.oval(15638186,-.24+h*.147,1.118,.433,.05,.266,.045,-h*.291),r.oval(bn,-.24+h*.111,.764,.626,.035),r.oval(16773580,-.248+h*.111,.778,.654,.011,.011,.011,0,1.3),r.oval(11962264,-.24+h*.152,.699,.621,.043,.02,.013),r.oval(nn,-.24+h*.189,.117,.552,.139,.127,.177);r.oval(11150648,-.24,.536,.347,.361,.09,.317,0,.361),r.block(11150648,-.026,.415,.572,.106,.343,.048,.264,.22);for(let h=0;h<4;h++)r.block(15846279,.004+h*.005,.273+h*.019,.602,.108,.008,.015,.264);r.oval(15306872,-.24,.694,.65,.035),a(-.926,.384,.495,.746),o();const f=new Se({transparent:!0,depthWrite:!1,blending:Wn,vertexShader:`varying vec2 v;void main(){
   v=position.xy;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   p.xy+=position.xy*instanceMatrix[0][0];p.z+=.21;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(1.,.514,.106,.56*pow(max(0.,1.-2.*length(v)),3.));}"});return i.add(s.mesh(new je,f)),n}const ex=[[12786984,16115400,13013829],[1142880,15189633,13580077],[5457316,13165307,14460485],[9249852,15970137,16177593],[16764007,12070207,2125920]];function nx(i,t){const[e,n,s]=ex[i],r=new Ll,o=i%2?-1:1,a=[1.14,1,.98,1.13,.92][i],l=new ii([[0,-.125],[.014,-.306],[.003,-.446],[.046,-.545],[.17,-.563],[.262,-.536]].map(([u,d])=>new j(o*u,d*a,0)));r.add(new rs(l,24,.125+i%3*.008,18,!1),e,new j,new j(1,1,.77),void 0,.39);const c=l.getPoint(1);r.oval(s,c.x,c.y,0,.144,.13,.109,o*.27,.24),r.oval(s,-.036*o,-.502*a,0,.136,.139,.103,0,.32),r.line(n,new j(0,-.166,0),new j(0,-.03,0),.181,!1,.27);for(let u=0;u<19;u++){const d=u/19*Me;r.oval(n,.152*Math.sin(d),-.105+.012*Math.sin(d*3),.152*Math.cos(d),.047,.083,.042,d*.04,.33)}for(let u=-2;u<=2;u++){const d=Math.sqrt(.019600000000000003-(u*.048)**2)*.8;r.block(n,u*.048,-.283+Math.abs(u)*.016,d,.031,.031,.016,.785,.67)}r.line(n,new j(-.092,-.119,.124),new j(-.162,-.263,.125),.01),r.oval(n,-.162,-.263,.125,.048),r.add(new Dn(.083,.012,6,18),s,new j(0,-.015,0),new j(.66,1,1));const f=t.clone();f.customProgramCacheKey=()=>"knit"+i,f.onBeforeCompile=u=>{u.vertexShader=`varying vec3 weave;attribute float ember;varying float warm;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
weave=position;warm=ember;`),u.fragmentShader=`varying vec3 weave;varying float warm;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
    float v=weave.y+.008*sin(weave.x*167.);
    float ribs=cos(weave.x*273.)*cos(v*302.)*(1.-smoothstep(.002,.01,fwidth(v)));
    float stripe=1.-smoothstep(.011,.02,abs(weave.y+.368+.014*sin(weave.x*${(26+i*19).toFixed(1)})));
    outgoingLight=(outgoingLight+warm*diffuseColor.rgb)*(1.+.169*ribs)+vec3(.66,.49,.27)*stripe;
    #include <opaque_fragment>`)};const h=new oe(r.geometry(),f);return h.position.copy(as[i]),h}function ix(i,t){const e=as.map((s,r)=>{const o=nx(r,t),a=r===0?rv():r===3?sv():So(r);return i.add(o,a),{sock:o,gift:a,p:s}});function n(s,r,o){e.forEach(({sock:a,gift:l,p:c},f)=>{const h=f===s?r:0;a.rotation.z=(f%2?1:-1)*(.121+.24*Math.sin(h*Me)),a.scale.set(1+.165*h,1-.106*h,1+.1*h),a.position.z=c.z+.065*h,l.visible=f!==s&&o.includes(f),l.position.copy(c).add(new j(.045-(f===2?.144*h:0),.06+.365*h,.192+.626*h)),l.scale.setScalar(.34+.92*h),l.rotation.y=h*Me+.18*Math.sin(h*Math.PI)})}return Object.assign(n,{prizes:e.map(s=>s.gift)})}const mr=(i,t)=>new j(Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)),sx=`varying vec3 direction;void main(){
 direction=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,rx=`varying vec3 direction;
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
}`,ox=`
varying vec3 direction;
uniform float time;
uniform float strength;
varying vec2 current;
${Xn}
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
}`,ax=`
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
}`;function lx(i,t,e){const n=ke(714);function s(r,o,a,l,c,f,h){const u=[];for(let S=0;S<=96;S++){const A=S/96,L=l*(Math.PI*.5+(1-A)*Me*1.21);u.push(new j(r+a*A*Math.cos(L),o+a*.83*A*Math.sin(L),0))}for(const[S,A]of c)u.push(new j(S,A,0));const d=new ii(u);d.arcLengthDivisions=600;const p=d.getLength(),v=768,g=new Float32Array(8*v),m=d.getSpacedPoints(v-1).map(S=>mr(S.x,S.y)),y=new j;for(let S=0;S<v;S++)m[S].toArray(g,S*4),y.subVectors(m[Math.min(v-1,S+1)],m[Math.max(0,S-1)]).normalize().toArray(g,(S+v)*4);const _=new tu(g,v,2,Gn,ti);_.needsUpdate=!0;const x={channel:_,span:p,pace:.035+.009*Math.cos(r*4.1+o*9)},T=new ki(982);for(let S=0;S<f;S++){const A=(S+.5)/f-.5,L=A*2;let M=n()*.022;const b=.52+.47*n(),P=Math.exp(-L*L*10);for(;M<p;){const F=M/p,V=d.getPointAt(F),k=d.getTangentAt(F),U=we(M/.16)*we((p-M)/.36),W=(.28+.72*U)*(.035+.021*Math.sin(6*M+1)+.012*Math.sin(15*M))*(L+.064*Math.sin(S*3.3+M*29)+(n()-.5)*.155)+.006*Math.sin(16*M+L*4),q=V.x-k.y*W,at=V.y+k.x*W,nt=mr(q,at),bt=109+1.8*Math.sin(5*M+L),Dt=mr(q+k.x*.001,at+k.y*.001).sub(nt),qt=.007+n()**1.5*.022,Kt=.63+.26*Math.cos(M*29+L*3.2)+.19*Math.cos(M*11.4+L*4.7),te=.5+.5*Math.cos(M*12+L*5),X=we((.24+.62*P+.23*te)*b*(.68+.66*n())*h),rt=new pe(2248848).lerp(new pe(7780822),Math.min(1,X*1.24));rt.lerp(new pe(16775379),we((X-.61)*2.25)),T.stroke(nt.clone().multiplyScalar(bt),Dt,nt.clone().negate(),qt*bt,(.0016+n()*.0044)*bt,rt,{course:[M,W,L,U],bend:(n()-.5)*.87,alpha:(.36+.59*n())*(1-L*L*.9)*U*we(Kt+.27)}),M+=qt*(.59+n()**1.74*1.38)+(Kt<.27?.019*n():0)}}e.add(T.tiles(65,{segments:2,time:i,flow:x,amount:t,depth:!1},-6))}s(-.331,.258,.121,1,[[-.245,.348],[-.113,.31],[.06,.201],[.164,.176],[.323,.23],[.584,.195],[.882,.42]],28,1),s(.237,.193,.077,-1,[[.33,.135],[.49,.248],[.65,.281],[.78,.367]],16,.74),s(-.994,.402,.215,-1,[[-.82,.25],[-.68,.239],[-.51,.33],[-.36,.49],[.11,.55]],26,.85),s(.968,.328,.188,1,[[1.16,.526],[1.53,.34],[1.65,.25],[1.98,.38]],28,.96),s(.056,.793,.244,-1,[[.24,.635],[.51,.831],[.8,.765],[1.37,.88]],27,1.04),s(-1.63,.665,.185,1,[[-1.37,.829],[-.97,.7],[-.61,.868],[-.31,.72],[.03,.67]],27,.93),s(.68,1.06,.208,1,[[.95,1.26],[1.23,1.16],[1.72,.87]],22,.94),s(2.801,.397,.194,-1,[[3.014,.261],[3.26,.307],[3.45,.424],[3.68,.366],[4.24,.264]],23,1.04),s(-2.582,.658,.211,1,[[-2.33,.744],[-2.03,.501],[-1.76,.447],[-1.46,.288]],22,.91),s(-2.015,.254,.129,-1,[[-1.88,.171],[-1.72,.206],[-1.42,.34]],16,.8),s(1.764,.643,.185,1,[[1.94,.694],[2.26,.48],[2.58,.511],[2.86,.687]],21,.95),s(3.19,1.006,.218,-1,[[3.44,.92],[3.81,1.071],[4.14,1.173]],21,.77)}function cx(i,t,e){const n=ke(560),s=[[-.499,.245,.0075],[-.261,.157,.006],[-.151,.376,.011],[-.114,.206,.005],[.105,.315,.009],[.352,.335,.0225],[.51,.16,.006],[.58,.255,.006],[-.63,.159,.008],[-.78,.352,.009],[-1.128,.222,.02],[-1.46,.29,.01],[.816,.246,.013],[1.117,.332,.009],[1.47,.29,.018],[.269,.603,.017],[-.289,.626,.008],[-.51,.881,.02],[.584,.942,.011],[.1,1.11,.012],[-.163,.964,.006],[-.741,.65,.007],[.926,.613,.008]];for(let u=0;u<100;u++)s.push([(n()-.5)*5.6,.13+n()*1.29,.0016+n()**3*.006]);s.push([1.626,.452,.017],[1.95,.252,.009],[2.23,.71,.014],[2.38,.327,.021],[2.936,.589,.01],[3.066,.197,.015],[-3.03,.46,.022],[-2.74,.312,.009],[-2.286,.518,.018],[-1.86,.38,.011],[-1.62,.859,.015],[-2.954,.94,.011],[2.523,1.22,.017],[-.865,1.279,.011],[1.06,1.394,.011],[-2.4,1.475,.008],[2.47,.913,.007]);const r=new Po(new je(2,2),new Se({depthWrite:!1,depthTest:!1,transparent:!0,defines:{BRUSH:i!=="geometry"},uniforms:{time:e},vertexShader:`uniform float time;varying vec2 beat;varying vec2 st;
  void main(){float key=float(gl_InstanceID)*1.618;
   beat=vec2(.5+.5*sin(key*13.),.919+.081*sin(time*(.23+.14*sin(key))+key*5.));
   st=position.xy*(3.6+.147*sin(.215*time+key*7.)); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`uniform float time;varying vec2 beat;varying vec2 st;
  ${Xn}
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
  }`}),s.length),o=new ki,a=new Ye;s.forEach(([u,d,p],v)=>{const g=mr(u,d),m=new j(Math.cos(u),0,Math.sin(u)),y=new j().crossVectors(m,g);if(a.position.copy(g).multiplyScalar(154),a.lookAt(0,0,0),a.scale.setScalar(p*154*3.6),a.updateMatrix(),r.setMatrixAt(v,a.matrix),i==="shader")return;const _=p>.015?720:p>.005?210:25;for(let x=0;x<_;x++){const T=n()*Me,S=n()*2.73,A=p*153,L=Math.cos(T),M=Math.sin(T),b=g.clone().multiplyScalar(153).addScaledVector(m,A*S*L).addScaledVector(y,A*S*M),P=S<.88?n()<.5?16776145:16766567:S<1.36?n()<.6?16772506:16101192:n()<.6?13821901:7913169,F=m.clone().multiplyScalar(-M).addScaledVector(y,L);o.stroke(b,F,g.clone().negate(),(.2+n()*.61)*A,(.058+n()*.127)*A,new pe(P),{bend:.26+n()*.48,alpha:(.55+n()*.42)*(1-Math.pow(S/2.73,1.3))})}}),r.renderOrder=-9,t.add(r),o.count&&t.add(o.tiles(91,{segments:2,time:e,halo:!0,depth:!1},-8));const l=[],c=ke(874);for(let u=0;u<2700;u++)l.push(...mr((c()-.5)*Me,c()*1.38).multiplyScalar(159).toArray());const f=new Le;f.setAttribute("position",new ae(l,3));const h=new wr(f,new eu({size:.19,transparent:!0,opacity:.65,color:16772538,depthWrite:!1}));h.renderOrder=-10,t.add(h)}function hx(i="hybrid"){const t={value:0},e={value:0},n={value:1},s={value:1},r={value:new j},o={value:0},a={value:0},l=new Ne,c=new Ne,f=new Ne,h=new Ne,u=new oe(new yi(182,96,42),new Se({uniforms:{time:o,strength:s,drift:a},side:fn,depthWrite:!1,defines:{BARE:i==="geometry"},vertexShader:rx,fragmentShader:ox}));c.add(u),cx(i,c,o),i!=="shader"&&lx(o,n,f);const d=new oe(new yi(73,96,32),new Se({side:fn,transparent:!0,blending:Wn,depthWrite:!1,uniforms:{time:t,hue:r,glow:e},vertexShader:sx,fragmentShader:ax}));d.renderOrder=-3,h.add(d),l.add(c,f,h);const p=[[.133,.245,.613],[.055,.584,.543],[.139,.673,.392],[.492,.307,.714],[.557,.65,.764]].map(g=>new j(...g));function v(g){const m=g%160/32,y=Math.floor(m),_=m-y;return r.value.lerpVectors(p[y],p[(y+1)%5],_*_*(3-2*_))}return v(0),{mesh:l,far:c,hue:r,colour:v,time:t,ink:o,drift:a,aurora:e,amount:n,strength:s,update(g){c.position.copy(g),f.position.copy(g).multiplyScalar(.84),h.position.copy(g).multiplyScalar(.67),d.visible=e.value>.001}}}function Ca(i){const t=ke(746),e=new os;for(let r=0;r<i;r++){const o=r/i,a=r*2.39996+t()*.7,l=(.14+t()*.22)*(1-o*.53),c=new j(0,o*.88,0),f=Pe(a,l,.13+t()*.19).add(c),h=Pe(a+1.57,(.016+t()*.026)*Math.sqrt(82/i),0),u=new pe().setScalar(.35+t()*.78+o*.41);e.point(c.clone().sub(h),u.clone().multiplyScalar(.45)),e.point(c.clone().add(h),u);const d=e.point(f,u.clone().multiplyScalar(1.6));e.indices.push(d-2,d-1,d)}for(let r=0;r<4;r++)e.triangle(Pe(r*1.57,.125,.05),Pe((r+1)*1.57,.125,.05),new j(0,1,0),new pe(.31,.35,.28));const n=e.geometry(),s=[];for(let r=0;r<i+4;r++)s.push(-1,0,1,0,0,1);return n.setAttribute("uv",new ae(s,2)),n}function ux(i,t,e){const{light:n,paint:s}=t,r=new ki,o=ke(6294),a=ke(),l=new Bn,c=new Bn,f=new Bn,h=new Bn,u=new Bn,d=new Bn,p=new Bn,v=new Bn,g=[],m=[],y=new j(0,1,0),_=[2183494,1525820,2381129,3630412,2640188,2841427],x=()=>new pe(_[Math.floor(a()*_.length)]),T=z=>2.08*Math.max(0,1-z/6.12)**.81+.075;function S(z,ot,Ht,Yt){const ce=ot.clone().sub(z),Ee=ce.length(),mn=Math.hypot(z.x,z.z)>T(z.y)*.69;if(!mn&&o()<.38||(l.put(z,new j(Ee*Ht,Ee,Ee*Ht),Yt,new un().setFromUnitVectors(y,ce.clone().normalize())),!mn||o()<.63))return;const wn=new j(z.x,.35,z.z).normalize(),Yn=new pe([4555897,7645359,3434616,7709578,2979178][Math.floor(o()*5)]);Yn.multiplyScalar(.44+.6*Math.max(0,wn.dot(Oo))+.24*o());const An=z.clone().lerp(ot,.79).addScaledVector(wn,.029);r.stroke(An,ce,wn,Ee*.7,.012+Ee*.055,Yn,{height:.004,bend:(o()-.5)*1.6})}function A(z,ot,Ht){const Yt=new un().setFromEuler(new Mn(a()*.32-.16,ot,a()*.32-.16,"YXZ"));f.put(z,new j(Ht*(.63+a()*.46),Ht*(.22+a()*.27),Ht*1.14),new pe(10337233).multiplyScalar(.69+a()*.49),Yt)}c.rod(new j,new j(0,6.04,0),.134,new pe(5322795));for(let z=0;z<20;z++){const ot=1.01+z*.255,Ht=Math.round(13-z*.35);for(let Yt=0;Yt<Ht;Yt++){let ce=function(Be){return Pe(Ee,mn*Be,wn+mn*(.145*Be**5-qn*.61*Be)+.23*Be*ot/6)};const Ee=(Yt+a()*.36)*Me/Ht+z*2.4,qn=.18+a()*.42,mn=T(ot-.23)*(.83+a()*.26),wn=ot+(a()-.5)*.19,Yn=a()>.56,An=Math.round(5+mn*5);for(let Be=0;Be<An;Be++){const Fe=(Be+a()*.45)/An,Sn=ce(Fe),E=Math.min(.38,.12+mn*.28)*(.75+.46*a());Be%3===0&&c.rod(ce(Be/An),ce(Math.min(1,(Be+3)/An)),.008+.024*(1-Fe),new pe(4469031)),S(Sn,Sn.clone().add(Pe(Ee,E*.65,E*(.3+a()*.6))),1,x());for(const O of[-1,1]){const J=Ee+O*(.67+a()*.71),K=E*(1.38-.77*Fe),H=(a()-.39)*K*.79,yt=Sn.clone().add(Pe(J,K,H));S(Sn,yt,.94,x().multiplyScalar(.55+Fe*.42));for(let St=0;St<3;St++){const Ft=Sn.clone().lerp(yt,.27+St*.22),Ot=Ft.clone().add(Pe(J+(St%2?-.72:.65)*O,K*(.36+a()*.42),K*(a()*.65-.18)));S(Ft,Ot,1.03,x())}if(Yn&&Fe>.36&&a()<.48)for(let St=0;St<4;St++){const Ft=Sn.clone().lerp(yt,.16+St*.23);Ft.y+=K*(.36+a()*.1),A(Ft,J,K*(.54-St*.06))}}}const Fn=ce(1);if(S(ce(.83),Fn.clone().add(Pe(Ee,.09,.09)),1.1,x()),z<18&&(Yt+z*2)%3===0){const Be=(.077+a()*.056)*(1-z*.014),Fe=Fn.clone().add(Pe(Ee,.071,-Be-.058));z===0&&Fe.x<0&&Fe.z>0&&(Fe.y+=.117);const Sn=new pe([12790313,16166466,11867682,15587236,11413302][Math.floor(a()*5)]);h.put(Fe,new j(Be,Be*(1+a()**4*.45),Be),Sn);const E=h.items.at(-1).elements[5];u.put(Fe.clone().add(new j(0,E+.01,0)),new j(.031,.049,.031),new pe(16238201));const O=Fe.clone().add(new j(0,E+.049,0));g.push(O),d.rod(Fn,O,.004,new pe(14003031))}}}for(const[z,ot,Ht]of[[-.18,2.35,12129577],[.055,3.298,15112504],[-.55,2.95,14005352],[.294,1.34,11084836]]){const Yt=Pe(z,T(ot)+.39,ot);h.put(Yt,new j(.112,.123,.112),new pe(Ht)),u.put(Yt.clone().add(new j(0,.138,0)),new j(.03,.045,.03),new pe(16107385));const ce=Yt.clone().add(new j(0,.179,0));g.push(ce),d.rod(ce,Yt.clone().add(Pe(z,-.14,.26)),.004,new pe(14724446))}let L;for(let z=0;z<=920;z++){const ot=z/920,Ht=ot*Me*7.25-1.7,Yt=.81+ot*4.97+.125*Math.sin(4*Ht+ot*7),ce=Pe(Ht,T(Yt)*1.04+.053*Math.sin(Ht*7),Yt);L&&d.rod(L,ce,.007,new pe(9925186)),z%2===0&&p.put(ce,new j(.016,.016,.016),new pe(16760153)),z%4===0&&m.push(ce),L=ce}for(let z=0;z<235;z++){const ot=.77+a()*5.12;m.push(Pe(a()*Me,T(ot)*(.66+a()*.42),ot))}for(const z of m){const ot=.015+a()*.016;v.put(z,new j(ot,ot*1.22,ot),new pe(16767875))}const M=new Map,b=z=>Math.floor(z.x*2)+Math.floor(z.y*2)*32+Math.floor(z.z*2)*1024;for(const z of m){const ot=b(z);M.has(ot)||M.set(ot,[]),M.get(ot).push(z)}const P=[];for(let z=-1;z<=1;z++)for(let ot=-1;ot<=1;ot++)for(let Ht=-1;Ht<=1;Ht++)P.push(z*1024+ot*32+Ht);function F(z){const ot=new Float32Array(z.items.length),Ht=new j;return z.items.forEach((Yt,ce)=>{Ht.set(0,.42,0).applyMatrix4(Yt);let Ee=0;const qn=b(Ht);for(const mn of P){const wn=M.get(qn+mn);if(wn)for(const Yn of wn){const An=Ht.distanceToSquared(Yn);An<.22&&(Ee+=.021/(An+.009)-.09)}}ot[ce]=Math.min(1.6,Ee)*(.82-.53*we((Ht.y-2.35)/3.2))}),new Bs(ot,1)}const V=F(l),k=[Ca(9),Ca(15),Ca(46)];for(const z of k)z.setAttribute("warmth",V);const U=l.mesh(k[1],new Se({side:ze,uniforms:t,vertexColors:!0,vertexShader:`attribute float warmth;uniform float light,paint,aurora;uniform vec3 hue;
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
   }`})),G={value:0},W=r.batch({amount:G,segments:2});W.renderOrder=3,i.add(U,W);const q=new Vn(1,0),at=new Vn(1,1),nt=at.attributes.position;for(let z=0;z<nt.count;z++){const ot=new j().fromBufferAttribute(nt,z);ot.multiplyScalar(1+.12*Math.sin(9*ot.x+3*ot.y)*Math.sin(7*ot.z)),nt.setXYZ(z,ot.x,ot.y,ot.z)}const bt=F(f);at.setAttribute("warmth",bt),q.setAttribute("warmth",bt);const Dt=new yo;Dt.onBeforeCompile=z=>{Object.assign(z.uniforms,t),z.vertexShader=`attribute float warmth;varying float heat;varying vec3 offset;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
heat=warmth;offset=position;`),z.fragmentShader=`varying float heat;varying vec3 offset;uniform float light,paint,aurora;uniform vec3 hue;
`+z.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=vec3(.84,.88,1.)+hue*.23*aurora+.067*paint*sin(22.*offset.z+6.*offset.x+offset.y*4.);
   outgoingLight+=heat*light*vec3(.623,.262,.067);
   #include <opaque_fragment>`)};const qt=f.mesh(q,Dt);i.add(qt);const Kt=new Hn({metalness:.58,roughness:.29}),te=new Hn({metalness:.62,roughness:.21});te.onBeforeCompile=z=>{z.uniforms.lit=n,z.uniforms.scenery={value:e},z.uniforms.polarWash=t.aurora,z.uniforms.hue=t.hue,z.fragmentShader=`uniform float lit,polarWash;uniform vec3 hue;uniform samplerCube scenery;
`+z.fragmentShader.replace("#include <opaque_fragment>",`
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
  #include <opaque_fragment>`)};const X=h.mesh(new yi(1,26,18),te),rt=h.items.map(z=>new j().setFromMatrixPosition(z)),wt=rt.length-4;X.count=wt;const Vt=new Tn;Vt.put(new Un(.82,1,1,16),en),Vt.put(new Dn(.91,.086,5,16).rotateX(Math.PI/2),sn,0,.31),Vt.put(new Dn(.545,.091,6,16).scale(1,.72,1),en,0,.864);const Rt=u.mesh(Vt.mesh().geometry,new Hn({vertexColors:!0,roughness:.27,metalness:.54}));Rt.count=wt;const Pt=new Se({uniforms:{scenery:{value:e},lit:n,hue:t.hue},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 N,P;void main(){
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
   }`}),ge=new yi(.12,44,28),I=new Tn;I.put(new Dn(.089,.0017,6,42).rotateX(Math.PI/2),en,0,-.081),I.oval(15267327,0,-.085,0,.082,.021,.082),I.put(new Un(.026,.032,.027,24),11428649,0,.128);for(const z of[.116,.14])I.put(new Dn(z>.13?.026:.032,.0021,6,28).rotateX(1.57),en,0,z);for(let z=0;z<16;z++){const ot=z*Me/16;I.put(new Rr(.004).scale(1,3.6,1),z%2?en:sn,.029*Math.cos(ot),.125,.029*Math.sin(ot))}I.put(new Dn(.016,.0025,7,28),en,0,.159);const dt=I.mesh(),Z=rt.slice(wt).map((z,ot)=>{const Ht=new Ne,Yt=new oe(ge,Pt);Ht.position.copy(z),Yt.renderOrder=2;const ce=So([0,4,6,5][ot]);return ce.scale.setScalar(.386),ce.position.y=.009,ot===3&&ce.rotation.set(-.09,-.27,.09),Ht.add(Yt,dt.clone(),ce),i.add(Ht),{anchor:Ht,inset:ce}}),tt=[3,1,2],Q=tt.map((z,ot)=>{const{anchor:Ht}=Z[z],Yt=ot===0?Z[3].inset:Z[3].inset.clone();return ot&&(Yt.visible=!1,Yt.rotation.z=ot===1?.098:-.108,Ht.add(Yt)),Yt});let Et=0;function ht(z){Et=z;for(let ot=1;ot<tt.length;ot++)Q[ot].visible=z>ot,Z[tt[ot]].inset.visible=z<=ot}function pt(z){const ot=tt.indexOf(z-wt);return ot<Et?ot:-1}const zt=tt.map(z=>rt[wt+z]),Xt=new ve,C=new ve,w=new pe,B=new pe(16763760);function $(z,ot){const{x:Ht,y:Yt}=g[z],ce=Math.cos(ot),Ee=Math.sin(ot);return Xt.makeRotationZ(ot).setPosition(Ht-ce*Ht+Ee*Yt,Yt-Ee*Ht-ce*Yt,0)}function ut(z,ot){const{anchor:Ht}=Z[z-wt];Ht.position.copy(rt[z]).applyMatrix4($(z,ot)),Ht.rotation.z=ot}function et(z,ot){const Ht=ot.position.length();for(let Yt=0;Yt<4;Yt++){if(wt+Yt===ee)continue;const ce=(1-ie.smoothstep(Ht,4,8))*.031*Math.sin(z*1.18+Yt*1.71);ut(wt+Yt,ce)}}function At(z){const{inset:ot}=Z[0];ot.userData.decor!==z&&(ot.userData.decor=z,ot.traverse(Ht=>{Ht instanceof oe&&Ht.geometry.dispose()}),ot.clear(),ot.add(So(z)))}i.add(c.mesh(new Un(.36,1,1,5,1,!0),new Hn({roughness:.96})),d.mesh(new Un(1,1,1,3,1,!0),new yo),X,Rt,p.mesh(new Vn(1,0),Kt));const mt=new Hn({emissive:16759890,roughness:.42}),Ut=new Vn(1,0),It=new Vn(1,1),lt=v.mesh(Ut,mt);i.add(lt);const Tt=new os,Gt=new j(0,6.37,0);function Mt(z){const ot=z*Me/10,Ht=z%2?.137:.32;return Gt.clone().add(new j(Ht*Math.sin(ot),Ht*Math.cos(ot),0))}for(let z=0;z<10;z++)for(const ot of[-.098,.098])Tt.triangle(Mt(z),Mt(z+1),Gt.clone().add(new j(0,0,ot)),new pe(z%2?16624693:16774839));const _t=new Hn({vertexColors:!0,emissive:16757044,metalness:.46,side:ze}),kt=new oe(Tt.geometry().translate(0,-6.37,0),_t);kt.position.copy(Gt),i.add(kt);const N={value:-10},ft={value:8};mt.onBeforeCompile=z=>{z.uniforms.wave=N,z.uniforms.rise=ft,z.vertexShader=`varying float cord;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cord=instanceMatrix[3].y;`),z.fragmentShader=`uniform float wave,rise;varying float cord;
`+z.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=smoothstep(cord-.41,cord+.24,rise)*(1.+3.*exp(-abs(wave-cord)*2.)+.64*exp(-abs(rise-cord)*3.));diffuseColor.rgb*=.16+.84*smoothstep(cord-.41,cord+.24,rise);`)};const vt=document.createElement("canvas");vt.width=vt.height=96;const Nt=vt.getContext("2d"),xt=Nt.createRadialGradient(48,48,0,48,48,48);["#ffe4a7ed","#ffac3f8a","#ff881835","#ff720f0c","#ff730000"].forEach((z,ot)=>xt.addColorStop([0,.12,.31,.65,1][ot],z)),Nt.fillStyle=xt,Nt.fillRect(0,0,96,96);const st=new ei({map:new pd(vt),transparent:!0,blending:Wn,depthWrite:!1}),Bt=new Bn;for(const z of m){const ot=.27+a()*.18;Bt.put(z.clone().add(new j(0,0,.026)),new j(ot,ot,1),new pe)}Bt.put(Gt.clone().add(new j(0,0,.11)),new j(1.48,1.48,1),new pe),st.onBeforeCompile=z=>{z.uniforms.rise=ft,z.vertexShader=`uniform float rise;
`+z.vertexShader.replace("#include <project_vertex>",`
   vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   float h=instanceMatrix[3].y;
   mvPosition.xy+=position.xy*instanceMatrix[0][0]*smoothstep(h-.32,h+.29,rise);
   mvPosition.z+=.02;
   gl_Position=projectionMatrix*mvPosition;`)},i.add(Bt.mesh(new je,st));const jt=new Tn;for(let z=0;z<6;z++){const ot=z*2.4,Ht=.37+.041*z;jt.star(16770721,Ht*Math.cos(ot),Ht*Math.sin(ot),0,.018+.012*(z%3),4)}const re=jt.mesh(new ei({vertexColors:!0,transparent:!0,depthWrite:!1}));i.add(re);let ee=-1;function Ke(z,ot){if(ot=Number.isFinite(ot)?we(ot):1,(ot>=1||z>=g.length)&&(z=-1),ee>=0&&ee!==z){if(ee>=wt){const Yt=Z[ee-wt].anchor;Yt.position.copy(rt[ee]),Yt.rotation.z=0}else X.setMatrixAt(ee,h.items[ee]),X.setColorAt(ee,h.colors[ee]),X.instanceMatrix.needsUpdate=!0,X.instanceColor.needsUpdate=!0;ee<wt&&(Rt.setMatrixAt(ee,u.items[ee]),Rt.instanceMatrix.needsUpdate=!0)}if(ee=z,kt.rotation.y=z===-2?Me*ot:0,kt.scale.setScalar(z===-2?1+.24*Math.sin(ot*Math.PI):1),z<0)return;const Ht=.194*Math.sin(ot*Me*2.05)*Math.sin(Math.PI*ot)**.57*(1-.61*ot);if(z>=wt){ut(z,Ht);return}$(z,Ht),Rt.setMatrixAt(z,C.multiplyMatrices(Xt,u.items[z])),Rt.instanceMatrix.needsUpdate=!0,X.setMatrixAt(z,C.multiplyMatrices(Xt,h.items[z])),X.setColorAt(z,w.copy(h.colors[z]).lerp(B,.63*Math.sin(ot*Math.PI))),X.instanceMatrix.needsUpdate=!0,X.instanceColor.needsUpdate=!0}function Ce(z){const ot=g[z],Ht=rt[z],Yt=ot.clone();if(z>=wt){const ce=Z[z-wt].anchor;Yt.sub(Ht).applyEuler(ce.rotation).add(ce.position)}else Yt.applyMatrix4(h.items[z].clone().invert()),X.getMatrixAt(z,C),Yt.applyMatrix4(C);return Yt.distanceTo(ot)}function on(z){U.geometry=k[z],W.visible=s.value>.01,lt.geometry=z===2?It:Ut,qt.geometry=z===2?at:q,G.value=s.value*(z===2?.58:.92),st.opacity=n.value*.88,mt.emissiveIntensity=n.value*3.9;const ot=ie.smoothstep(ft.value,6.07,6.72);if(_t.emissiveIntensity=.012+n.value*ot*.63,_t.color.setScalar(.31+.69*ot),re.visible=ft.value>6.13&&ft.value<7.96,re.visible){const Ht=(ft.value-6.13)/1.83;re.position.set(0,6.37+Ht*.33,.086),re.scale.setScalar(.91+.59*Ht),re.material.opacity=.84*Math.sin(Math.PI*Ht)}te.emissive.setRGB(.016,.001,6e-4).multiplyScalar(n.value)}return{beacons:rt,sway:Ke,ornamentError:Ce,wave:N,rise:ft,update:on,personalise:At,first:wt,shine:ht,drift:et,memorySlot:pt,memoryCenters:zt,get memoryCount(){return Et}}}const Ch=new URLSearchParams(location.search);function Ru(i){const t=Math.min(i.getParameter(i.MAX_TEXTURE_SIZE),i.getParameter(i.MAX_RENDERBUFFER_SIZE)),e=i.getParameter(i.MAX_SAMPLES),n=navigator.hardwareConcurrency||4,s=n<=3||t<4096||e<2;let r=Ch.get("quality")==="low"?"low":Ch.get("quality")==="high"?"high":"auto";return{get tier(){return r},get budget(){return r==="low"||r==="auto"&&s},ceiling:t,samples:e,threads:n,change(){r=r==="auto"?"low":r==="low"?"high":"auto"}}}function Ra(i){document.getElementById("broadcastLink");const t=document.getElementById("mail"),e=document.getElementById("broadcastLink");document.body.className="fallback",document.body.innerHTML='<main><div class="language" role="group" aria-label="中文 / English"></div><h1>Christmas <i>Nocturne</i></h1><p></p><div>冬夜之灵　·　L</div><p id="fallbackText"></p><div id="pictures"></div></main>',Dh();const n=Tl(location.hash);if(n.has("message")?document.querySelector("main p").textContent=[n.get("to")?.slice(0,24),n.get("message")?.slice(0,96)||"愿每一盏灯，都照亮回家的路。",n.get("from")?.slice(0,24)].filter(Boolean).join("　"):hn(document.querySelector("main p"),"愿每一盏灯，都照亮回家的路。"),hn(document.getElementById("fallbackText"),i+" · 静态画廊"),t&&e&&document.querySelector('meta[name="winter-mail"]')){document.body.append(t),document.querySelector("main").append(e);const r=Cu(()=>{},()=>{},()=>{});e.onclick=()=>{r.receive()}}const s=[["广场","winter"],["小径","path"],["木屋","cabin"]];try{const r=JSON.parse(localStorage.getItem("winter.preview.L.stockings.v1")??"[]");Array.isArray(r)&&[0,1,2,3,4].every(o=>r.includes(o))&&s.push(["归鸟","wing"])}catch{}for(const[r,o]of[...s,["重试三维",""]]){const a=document.createElement("button");hn(a,r),a.onclick=()=>{if(!o){location.replace(ic("low"));return}document.body.style.backgroundImage="url(/p8c1-preview/"+o+".jpg)"},document.getElementById("pictures").append(a)}}function fx(i,t){let e=0;const n=document.getElementById("loading");t.addEventListener("webglcontextlost",s=>{s.preventDefault(),n.hidden=!1,hn(n,"正在恢复画面…"),e=window.setTimeout(()=>{i.isContextLost()&&location.replace(ic("light"))},6500)}),t.addEventListener("webglcontextrestored",()=>{clearTimeout(e),n.hidden=!0})}function dx(i,t){const e=Qn(new D(i.x,0,i.z)),n=Qn(new D(t.x,0,t.z));return es(e,n,!0)}function px(i,t,e){const n=ke(1723+t),s=new D,r=i.reduce((l,c,f)=>l+(f?c.distanceTo(i[f-1]):0),0);let o=0,a=.12;for(let l=1;l<i.length;l++){const c=i[l-1],f=i[l],h=c.distanceTo(f);for(;a<o+h;a+=.33+n()*.32){const u=(a-o)/h;for(let d=0;d<3;d++){const p=c.x+(f.x-c.x)*u,v=c.z+(f.z-c.z)*u,g=d?(n()-.5)*.4:0,m=d?(n()-.5)*.4:0;if(Qn(s.set(p+g,0,v+m)),(s.x-p-g)**2+(s.z-v-m)**2>1e-9)continue;const y=.14+n()**3*.27+.14*Math.sin(a*1.8)**2+.28*Math.max(0,1-(r-a)/1.5);e(s.x,Ge(s.x,s.z)+y,s.z,d===0?.85+n()*.15:n()*.66,a)}}o+=h}}class mx{constructor(t){this.paint=t}paint;id=-1;path=[];origin=new D;elapsed=0;walked=0;facing=0;vertex=1;distance=0;checked=new D;sample=0;replans=0;maxPlanMs=0;start(t,e,n){const s=performance.now(),r=dx(e,n);return!r.length&&t===this.id?(this.elapsed=0,!1):(t===this.id&&this.replans++,this.path=r,this.sample=this.elapsed=this.walked=this.distance=0,this.origin.set(e.x,0,e.z),this.checked.copy(this.origin),this.vertex=1,this.id=this.path.length?t:-1,this.paint(this.path,this.id),this.maxPlanMs=Math.max(this.maxPlanMs,performance.now()-s),this.id>=0)}cancel(){this.id!==-1&&(this.id=-1,this.path=[],this.paint([],this.id))}tick(t,e,n){if(this.id<0)return-1;const s=this.path[this.path.length-1],r=this.id;if(Math.hypot(e.x-s.x,e.z-s.z)<(r===16?1.3:r===7||r===15?.57:.71))return this.cancel(),r;this.elapsed+=t,this.origin.set(e.x,0,e.z);let a=this.path[this.vertex-1],l=this.path[this.vertex];l!==s&&this.origin.distanceTo(l)<.8&&Tr(this.origin,this.path[this.vertex+1])&&(this.distance+=a.distanceTo(l),a=l,l=this.path[++this.vertex]);const c=l.x-a.x,f=l.z-a.z,h=Math.hypot(c,f),u=Math.min(1,Math.max(0,((e.x-a.x)*c+(e.z-a.z)*f)/(h*h||1)));this.walked=this.distance+h*u;const d=Math.atan2(e.x-l.x,e.z-l.z)-n;return this.facing=Math.atan2(Math.sin(d),Math.cos(d)),this.sample+=t,this.sample>=.2&&this.elapsed>.82&&this.origin.distanceToSquared(this.checked)>.04&&(this.sample=0,this.checked.copy(this.origin),(Math.hypot(e.x-a.x-u*c,e.z-a.z-u*f)>1.65||!Tr(this.origin,l))&&this.start(r,e,s)),-1}}const Il=`
 uniform sampler2D sceneDepth;
 bool hidden(){
  float d=texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).r;
  return gl_FragCoord.z>d+.000002;
 }`;function gx(i,t){const n=[],s=[],r=ke(427);for(const f of t)for(let h=0;h<16;h++)n.push(...f.toArray()),s.push(h*2.4,r(),r());const o=new Le;o.setAttribute("position",new ae(n,3)),o.setAttribute("grain",new ae(s,3));const a={value:0},l={value:0},c=new wr(o,new Se({transparent:!0,blending:Wn,depthWrite:!1,depthTest:!1,uniforms:{time:a,size:l,sceneDepth:{value:i}},vertexShader:`attribute vec3 grain;uniform float time,size;varying float opacity;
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
  }`,fragmentShader:Il+`varying float opacity;
   void main(){
    if(opacity<.01||hidden())discard;
    vec2 p=gl_PointCoord-.5;
    float d=dot(p,p);
    float light=.29*exp(-19.*d)+1.5*exp(-177.*d);
    gl_FragColor=vec4(1.,.707,.284,light*opacity);
   }`}));return c.renderOrder=10,c.visible=!1,c.frustumCulled=!1,{mesh:c,update(f,h,u,d){c.visible=d>0&&f.position.length()<16,c.visible&&(o.setDrawRange(0,Math.min(3,d)*16),l.value=h*f.zoom/(2*Math.tan(f.fov*Math.PI/360)),a.value=u)}}}function vx(i,t){const e={value:0},n={value:1},s={value:i},r=ke(679),o=new Le,a=[],l=[],c=12400;for(let P=0;P<c;P++)P%3===0?a.push((r()-.5)*30,r()*16,r()*36-6):a.push((r()-.5)*55,r()*16,r()*61-18),l.push(r(),r(),r());o.setAttribute("position",new ae(a,3)),o.setAttribute("grain",new ae(l,3));const f=new Se({uniforms:{time:e,size:n,sceneDepth:s},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`attribute vec3 grain;uniform float time,size;varying float alpha;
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
  }`,fragmentShader:Il+`
   varying float alpha;
   void main(){
    if(alpha<.01||hidden())discard;
    vec2 q=gl_PointCoord-.5;
    gl_FragColor=vec4(.892,.927,1.,alpha*(1.-smoothstep(.025,.25,dot(q,q))));
   }`}),h=new wr(o,f);h.frustumCulled=!1,h.renderOrder=12;const u=new Le,d=new Float32Array(768*3),p=new Float32Array(768),v=new Float32Array(768),g={value:0},m={value:0},y={value:1},_={value:0};u.setAttribute("offsetM",new pn(v,1)),u.setAttribute("position",new pn(d,3)),u.setAttribute("seed",new pn(p,1));const x=new wr(u,new Se({uniforms:{sceneDepth:s,time:e,hue:t,size:n,alpha:g,walked:m,mixPath:y,oldWalk:_},transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn,vertexShader:`attribute float seed,offsetM;uniform float time,size,alpha,walked,mixPath,oldWalk;varying float a;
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
  }`,fragmentShader:Il+`
   uniform vec3 hue;varying float a;
   void main(){
    if(a<.01||hidden())discard;
    float d=length(gl_PointCoord-.5);
    vec3 gold=mix(vec3(1.,.648,.2),hue,.18);
    gl_FragColor=vec4(gold,a*(1.16*exp(-150.*d*d)+.43*exp(-15.*d*d)));
   }`}));x.renderOrder=11,x.frustumCulled=!1,x.visible=!1;let T=0,S=0,A=[];const L=(P,F,V=!1)=>{const k=V&&g.value>.02?S-T:0;if(k>0){d.copyWithin(384*3,T*3,S*3),p.copyWithin(384,T,S);for(let W=0;W<k;W++)v[384+W]=-2-v[T+W];_.value=m.value}y.value=k>0?0:1;let U=0;const G=ke(813);A.length&&as.forEach((W,q)=>{if(!A.includes(q))for(let at=0;at<8;at++){const nt=at*2.4+q;d.set([W.x+Math.sin(nt)*.286,W.y-.42+at*.081,W.z+.12+.13*Math.cos(nt)],3*U),v[U]=-1,p[U++]=.55+.41*G()}}),T=U,px(P,F,(W,q,at,nt,bt)=>{U>=384||(d.set([W,q,at],3*U),v[U]=bt,p[U++]=nt)}),S=U,k>0&&(d.copyWithin(U*3,384*3,(384+k)*3),v.copyWithin(U,384,384+k),p.copyWithin(U,384,384+k)),u.setDrawRange(0,U+k);for(const W of Object.values(u.attributes))W.needsUpdate=!0;x.visible=U+k>0},M=new mx((P,F)=>{F>=0&&L(P,F,!0)});function b(P){A=P,L(M.path,M.id)}return{mesh:h,trail:x,guide:b,way:M,time:e,configure(P,F,V,k,U){m.value=M.walked,y.value<1&&(y.value=U?1:Math.min(1,y.value+k/.54),y.value===1&&u.setDrawRange(0,S));const G=M.id>=0?1:0;g.value=U?G:ie.damp(g.value,G,3.5,k),G===0&&g.value<.01&&(u.setDrawRange(0,T),x.visible=T>0),n.value=P*F.zoom/(2*Math.tan(F.fov*Math.PI/360)),o.setDrawRange(0,V?4900:c)}}}function Pa(i,t,e){const n=new Hn({color:i,roughness:t?.34:.79,metalness:t?.38:.06,side:ze});return n.customProgramCacheKey=()=>t?"woven":"paper",n.onBeforeCompile=s=>{s.uniforms.art=e,s.vertexShader=`varying vec3 paper;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
paper=position;`),s.fragmentShader=`varying vec3 paper;uniform float art;
`+Xn+s.fragmentShader.replace("#include <color_fragment>",`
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
  `)},n}function xx(i,t){const e=[];for(const[s,r,o,a,l,c]of nc){let f=function(M,b,P,F,V,k,U){M.push(new zo(b,P,F,1,.004).translate(V,k,U))};const h=new Ne;h.position.set(s,-.021,r),h.rotation.y=l,i.add(h);const u=Pa(c,!1,t),d=Pa(s===-.28?9971505:16761698,!0,t),p=[],v=[],g=[],m=[],y=[],_=o*.82,x=.027,T=a*.934;f(g,o,.044,_,0,.022,0),f(y,o-x*2,.016,_-x*2,0,.052,0),f(p,o+.054,.033,_+.054,0,a+.014,0);for(const M of[-1,1])f(g,o,T,x,0,T/2,M*(_-x)/2),f(g,x,T,_-2*x,M*(o-x)/2,T/2,0),f(y,o-2*x,T-.07,.004,0,T/2+.03,M*(_/2-x)),f(y,.004,T-.07,_-x*2,M*(o/2-x),T/2+.03,0),f(m,o*.135,T,.009,0,T/2,M*(_/2+.002)),f(m,.009,T,o*.135,M*(o/2+.002),T/2,0),f(p,o+.054,a*.17,.018,0,a*.917,M*(_/2+.018)),f(p,.018,a*.17,_+.018,M*(o/2+.018),a*.917,0),f(v,o*.135,a*.17,.009,0,a*.917,M*(_/2+.029)),f(v,.009,a*.17,o*.135,M*(o/2+.029),a*.917,0);f(v,o+.059,.009,o*.135,0,a+.033,0),f(v,o*.135,.009,_+.059,0,a+.034,0);for(const M of[-1,1])for(const b of[!0,!1]){const P=new ii((b?[[0,0,0],[.18,.16,-.03],[.282,.137,.025],[.235,.041,.084],[0,0,0]]:[[0,.01,0],[.112,.049,.16],[.18,.008,.32],[.209,0,.417],[.234,-.162,.479]]).map(([k,U,G])=>new j(k*M*o,a+.044+U*o,G*o))),F=new je(1,1,4,24),V=F.attributes.position;for(let k=0;k<V.count;k++){const U=Math.floor(k/5)/24,G=k%5/4-.5,W=P.getPoint(U),q=b?new j(.024,.43*Math.sin(U*5),1):new j(1,.032,.06);W.addScaledVector(q,o*G*.11),W.y+=.009*Math.sin(G*Math.PI*2),!b&&U===1&&(W.y+=(.5-Math.abs(G))*.06),V.setXYZ(k,W.x,W.y,W.z)}F.computeVertexNormals(),v.push(F.toNonIndexed())}f(v,.105,.078,.096,0,a+.064,0),h.add(new oe(Es(g),u),new oe(Es(m),d),new oe(Es(y),Pa(12554088,!1,t)));const S=new Ne,A=new Ne;A.add(new oe(Es(p),u),new oe(Es(v),d)),A.position.set(0,-a,_/2),S.add(A);const L=e.length===0?ov():So(e.length===1?6:5);h.add(S,L),e.push({lid:S,prize:L,h:a,w:o})}return Object.assign((s,r)=>e.forEach(({lid:o,prize:a,h:l,w:c},f)=>{const h=s===f?r:0,u=ie.smoothstep(h,.4,1);o.position.set(0,l+Math.min(1,h*6)*.085,-c*.41),o.rotation.x=-2.37*ie.smoothstep(h,.08,.97),a.visible=h>0&&u<.44,a.position.set(0,.13+u*(l+.096),.048*u),a.scale.setScalar(.52+u*c*.84),a.rotation.set(-.53,.32*Math.sin(u*6.28),-.11)}),{prizes:e.map(s=>s.prize)})}Dh();const Kn=Ar(),He=document.createElement("canvas"),Pu=Kn.get("quality")==="light",oo=Pu?null:He.getContext("webgl2",{antialias:!1,alpha:!1});if(!oo)Ra(Pu?"轻量欣赏":"此浏览器未启用 WebGL 2");else if(Ru(oo).ceiling<1536)Ra("可用画幅较小");else{fx(oo,He);try{_x(oo)}catch(i){console.error(i),Ra("三维画面初始化失败")}}function _x(i){const t=Ru(i),e=new U1({canvas:He,context:i}),n=matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0,s=()=>n&&t.tier==="auto",r=()=>t.budget?0:Math.min(s()?2:4,t.samples);e.info.autoReset=!1,e.setClearAlpha(0),document.body.append(He);const o=new bv(He),a=o.camera,l=Mt=>document.getElementById(Mt),c={value:0},f={value:Kn.get("style")==="A"?0:1},h=hx(),u={light:c,paint:f,aurora:h.aurora,hue:h.hue},d=new Ls,p=new Ls;d.fog=new Wl(6979762,.025);const v=new Mo(12247039,2.08);v.position.set(6,9,-4);const g=new Mo(9026298,1.14);g.position.set(-6,4,3);const m=new Hc(16757069,6,5),y=new Hc(16760933,4,6);m.position.set(.1,1.1,2.85),y.position.set(-1.6,3.8,2.4),d.add(v,g,m,y,new fu(13098239,4342122,1.16));let _=+(Kn.get("aurora")!=="0"),x=0,T=0;h.aurora.value=_;const S=Kn.has("review"),A=wv(h.far,S&&Kn.get("bird")==="B"?"B":"A");document.body.classList.toggle("alternate",S&&Kn.get("type")==="B");const L=qv(h.far);d.add(o.optics.tube),p.add(o.optics.aperture);const M=new Ne;M.add(h.mesh),p.add(M);const b=new ql(1,1,Oi),P=vx(b,h.hue),F=Y1(b);p.add(F.mesh);const V=Kn.get("sky"),k=V==="still"?0:V==="expressive"?1.68:1;S&&Kn.has("sky")&&(P.mesh.visible=!1,l("snow").ariaPressed="false");const U=new zi(1,1,{samples:r(),depthTexture:b});U.texture.colorSpace=In;const G=new oe(new je(2,2),new Se({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{picture:{value:U.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D picture;varying vec2 st;
  void main(){vec4 c=texture2D(picture,st);gl_FragColor=sRGBTransferOETF(vec4(c.rgb/max(.001,c.a),c.a));}`}));G.renderOrder=5,G.frustumCulled=!1,p.add(G,P.mesh,P.trail);const W=new Qh(128,{generateMipmaps:!0,minFilter:Ii}),q=z1(U.texture,W.texture),at=new Kh(.1,230,W);at.position.set(0,2.74,0);const nt=new Ls,bt=Q1(d,u),Dt=xx(nt,f),qt=ix(d,tx(d,u));qt(-1,0,[]);const Kt=ux(nt,u,W.texture),te=gx(b,Kt.memoryCenters);p.add(te.mesh),Dt(-1,0),d.add(nt);let X=!0,rt=!1,wt=0,Vt=0;const Rt=new k1(He),Pt=Hv(d,Rt,o,Kt,Dt,qt,()=>{X=!0},P.guide,P.way);c.value=Number(Pt.lit);const ge=new ve;let I=0,dt=0,Z=-2,tt=-1,Q=0;function Et(Mt=!1){nt.visible=!1;const _t=P.trail.visible;if(P.trail.visible=!1,F.mesh.visible=!1,h.update(at.position),G.visible=P.mesh.visible=!1,te.mesh.visible=!1,Mt){at.coordinateSystem!==e.coordinateSystem&&(at.coordinateSystem=e.coordinateSystem,at.updateCoordinateSystem()),at.updateMatrixWorld();const kt=at.children[Q];W.texture.generateMipmaps=!1,e.setRenderTarget(W,Q),e.render(p,kt),e.autoClear=!1,W.texture.generateMipmaps=Q===5,e.render(d,kt),e.setRenderTarget(null),++Q===6&&(W.texture.needsPMREMUpdate=!0)}else at.update(e,p),e.autoClear=!1,at.update(e,d);e.autoClear=!0,G.visible=nt.visible=!0,P.mesh.visible=l("snow").ariaPressed==="true",P.trail.visible=_t,rt=!Mt||Q===6,rt&&(X=!0)}let ht=1,pt=16,zt=0,Xt=0,C=Kn.has("redraw"),w=0,B=0,$=!0;const ut=[1,.91,.82,.73],et=Kn.has("fixed");function At(){const Mt=He.clientWidth,_t=He.clientHeight;if(!Mt||!_t)return;a.aspect!==Mt/_t&&o.resize(Mt/_t);const kt=Math.min(devicePixelRatio,t.budget?1:a.aspect<1?1.6:1.25,Math.min(t.ceiling,t.budget?1280:2560)/Math.max(Mt,_t));He.width===Math.floor(Mt*kt*ht)&&He.height===Math.floor(_t*kt*ht)&&U.width===He.width&&U.height===He.height||(e.setDrawingBufferSize(Mt,_t,kt*ht),U.setSize(He.width,He.height),X=!0)}function mt(Mt,_t,kt){if(!(et||t.tier==="high")){if(s()&&!t.budget){if($||kt||!rt){$=!1;return}if(!_t){zt=0,w=0;return}B+=Mt,pt=pt*.9+Mt*100,zt=pt>18.5?zt+1:Math.max(0,zt-1),w=pt<14?w+Mt:0;const N=ut.indexOf(ht),ft=zt>=10&&B>.65?Math.min(3,N+1):w>4&&B>4?Math.max(0,N-1):N;ft!==N&&(ht=ut[ft],zt=w=B=0,pt=16,At(),$=!0);return}if(kt&&(!_t||ht<1)){Xt=0,zt=0;return}if(!_t){Xt+=Mt,zt=0,Xt>.61&&ht!==1&&(ht=1,At());return}Xt=0,pt=pt*.89+Mt*110,zt=pt>20?zt+1:Math.max(0,zt-1),zt>=10&&ht>.74&&(ht=ht===1?.81:.72,At(),zt=0,pt=16)}}function Ut(){hn(l("quality"),"画质 · "+{auto:"自动",low:"轻盈",high:"精细"}[t.tier]),ht=1,pt=16,zt=w=B=0,$=!0;const Mt=r();Mt!==U.samples&&(U.dispose(),U.samples=Mt),At()}l("quality").onclick=()=>{t.change(),Ut()},l("lite").onclick=()=>location.assign(ic("light")),Ut(),window.addEventListener("resize",At),window.visualViewport?.addEventListener("resize",At),window.addEventListener("pageshow",At);function It(Mt,_t,kt){const N=l(Mt),ft=String(_t);N.ariaPressed!==ft&&(N.ariaPressed=ft),kt&&hn(N,kt)}function lt(Mt){f.value=Mt,h.amount.value=Mt?1:.77,h.strength.value=Mt?1:.68,It("style",!!Mt,Mt?"画境 B":"光影 A"),X=!0}lt(f.value),l("style").onclick=()=>lt(1-f.value),l("sky").onclick=()=>{_=1-_,It("sky",!!_)},l("snow").onclick=()=>It("snow",P.mesh.visible=!P.mesh.visible),l("zoom").onclick=()=>o.close(),It("sky",!!_),document.body.classList.toggle("clear",Kn.has("clean"));function Tt(Mt){if(document.hidden||i.isContextLost())return;const _t=Math.max(0,Math.min((Mt-T)*.001,1)),kt=Math.min(_t,o.walking&&!o.traveling?.05:.1);T=Mt,Pt.reduced||(x+=kt),P.time.value=h.time.value=x;const N=Pt.reduced||t.budget?0:k;h.ink.value+=kt*N,h.drift.value=1;const{pulse:ft,t:vt}=Pt.tick(kt,_t);It("zoom",o.closeUp,o.closeUp?"全景":"近看");const Nt=(on,z,ot)=>Pt.reduced||Math.abs(on-z)<.002?z:ie.lerp(on,z,1-Math.exp(-kt*ot)),xt=Pt.lit,st=vt>=0||Pt.reduced?8:xt?Math.min(8,Pt.lighting*1.26):0;Kt.rise.value!==st&&(Kt.rise.value=st,X=!0);const Bt=vt<0?Number(xt)*(.21+.79*ie.smoothstep(st,0,6.7)+.29*ft):1+.43*Math.sin(Math.min(1,vt/7)*Math.PI)+.085*Math.sin(Math.min(vt,8)*2.356),jt=vt<0?_:_*(1+.54*ie.smoothstep(vt,4,15));(c.value!==Bt||vt<12&&(h.aurora.value!==jt||tt!==vt)||tt<12&&vt>=12)&&(X=!0),tt=vt,c.value=Nt(c.value,Bt,6),h.aurora.value=Nt(h.aurora.value,jt,3),m.intensity=c.value*7.4,y.intensity=c.value*3.3;const re=!a.matrixWorld.equals(ge)||I!==a.zoom||dt!==a.fov;if(I=a.zoom,dt=a.fov,mt(kt,re||ft>0,Pt.filming),Pt.snapshot){const on=t.budget?1600:a.aspect<1?2160:2560,z=t.budget?155e4:a.aspect<1?254e4:41e5,ot=He.clientWidth,Ht=He.clientHeight;e.setPixelRatio(Math.min(t.ceiling/Math.max(ot,Ht),on/Math.max(ot,Ht),Math.sqrt(z/(ot*Ht)))),U.setSize(He.width,He.height),X=!0}_&&x-Z>1.6&&(Z=x,X=!0),h.colour(x),vt>=0&&h.hue.value.lerp(new D(.221,.691,.618),ie.smoothstep(vt,4,14)*.82),A(vt,kt,Pt.reduced,t.budget,!!_),L(Pt.visitor,Pt.reduced),P.configure(He.height,a,t.budget,kt,Pt.reduced),te.update(a,He.height,x,o.optics.through||Pt.filming?0:Kt.memoryCount),F.update(Pt.gathering,x,a,He.height,t.budget||ht<1,Pt.reduced,o.optics.through||Pt.filming),h.update(a.position),e.info.reset();const ee=!o.optics.through&&(X||re||C);if(G.visible=!o.optics.through,ee){const on=t.budget||a.position.length()>12.45||ht<1?0:o.current.zoom>.71?2:1;Kt.drift(Pt.reduced?0:x,a),Kt.update(on);for(const z of bt)z.children[2].visible=z.position.distanceToSquared(a.position)<(ht<1?163:488);e.setRenderTarget(U),e.render(d,a),e.info.render.calls,e.info.render.triangles,e.setRenderTarget(null),ge.copy(a.matrixWorld),X=!1}const Ke=P.mesh.visible;o.optics.through&&(P.mesh.visible=!1);const Ce=P.trail.visible;(o.optics.through||Pt.filming||Pt.cleanView)&&(P.trail.visible=!1),e.render(p,a),P.trail.visible=Ce,P.mesh.visible=Ke,Rt.draw(e,He),q(e,x),Pt.snapshot&&(Pt.save(),At()),wt&&n&&!rt&&Et(!0),wt||(wt=performance.now(),hn(l("loading"),"拾起星光…"),n||requestAnimationFrame(()=>requestAnimationFrame(()=>Et()))),(rt||n)&&!Vt&&(Vt=performance.now(),l("enter").disabled=l("byFoot").disabled=!1,l("byFilm").disabled=Pt.reduced,l("withSound").disabled=typeof AudioContext>"u",l("loading").hidden=!0)}He.addEventListener("webglcontextrestored",()=>{X=!0,Q=0,rt=!1,n||Et()});const Gt=()=>{T=performance.now(),$=!0,pt=16,zt=w=0,document.hidden||(X=!0,At())};document.addEventListener("visibilitychange",Gt),window.addEventListener("pageshow",Gt),e.setAnimationLoop(Tt)}
