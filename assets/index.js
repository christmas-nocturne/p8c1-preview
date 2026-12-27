(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Iu="art",Uu=Iu==="art";function Cr(){const i=new URLSearchParams(location.search),t=new URLSearchParams,e=i.get("quality");return e&&["auto","low","high","light"].includes(e)&&t.set("quality",e),t}const Nu={},Bo={...Nu,"点亮冬夜…":"Lighting the night…","拾起星光…":"Gathering starlight…",冬夜序曲:"A Living Painting by L","一场为你而下的雪。":"A snowfall, just for you.",进入冬夜:"Enter the Night",其他体验与声音:"Other ways to enter and sound",自由探索:"Free Exploration",电影漫游:"Cinematic Journey",进入时播放音乐:"Play music on entry","♪ 声音开":"♪ Sound on","♪ 静音":"♪ Muted","♪ 聆听":"♪ Sound","切换画境 B 与光影 A":"Switch between Painterly B and Cinema A","画境 B":"Paint B","光影 A":"Film A",音乐与环境声:"Music & ambience",冬夜指南与操作演示:"Guide and walkthrough",指南:"Guide",设置:"Settings",冬夜设置:"Winter settings",漫游:"Map",点亮:"Light up",熄灯:"Lights off",近看:"Closer",全景:"Wide",摄影:"Photo","拖动环绕　·　WASD 漫步":"Drag to look around · WASD to walk",取消引路:"End trail",归中:"Center",再看雪橇:"Replay sleigh",摇杆快走:"Walk faster with the joystick",快走:"Fast",快走中:"Fast on",按住摇杆漫步:"Hold the joystick to walk",初见冬夜:"First steps",为我引路:"Guide me",保持安静:"Stay quiet",跳过引导:"Skip the guide",跳过:"Skip",退出:"Exit",推荐机位:"Photo spots",存高清:"Save HD",隐藏界面:"Hide UI",返回冬夜:"Return",机位:"Spots",电影:"Film",返回:"Back",打开信箱:"Open mailbox",细看:"Inspect",写祝福:"Write a wish",收起:"Put away",关闭:"Close",旅程:"Journey",跟随引导:"Guided",探索:"Explore",自由行走:"Walk freely",自动观赏:"Sit back","点地点让星屑为你引路，推摇杆或按 WASD 走。摄影可直接抵达机位。":"Pick a place, then follow the stardust with the joystick or WASD. In Photo, choose a spot to go there directly.",树下礼盒:"Gifts",木屋信箱:"Mailbox",玻璃信笺:"Glass card",给我线索:"A hint",回广场:"To the square",极光:"Aurora",落雪:"Snow",减少动态:"Less motion",反向横拖:"Invert horizontal",反向竖拖:"Invert vertical",观察灵敏度:"Look sensitivity","画质 · 自动":"Quality · Auto","画质 · 轻盈":"Quality · Low","画质 · 精细":"Quality · High",轻量欣赏:"Gallery",开启声音:"Enable sound","圣诞树音乐 · 开":"Tree music · On","圣诞树音乐 · 关":"Tree music · Off",写玻璃信笺:"Write a glass card",冬夜漫游指南:"Winter guide","L 的公开信":"A letter from L","打开声音，点亮圣诞树，听一支冬夜的曲子。":"Turn on sound and light the tree to hear a Christmas carol.","轻触星星、挂饰或礼物。H 隐藏界面，Esc 返回。摄影模式可以反复播放漫游。":"Touch a star, ornament or gift. H hides the controls. Esc takes you back. Replay the film in Photo.",授权节选与混音:"Licensed excerpts and mixes","曲目及许可 CC BY 4.0 ↗":"Music credits · CC BY 4.0 ↗",回到序幕:"Title screen","✧　跟着做一遍":"✧  Try the walkthrough",拖动:"Drag","选地点后自己沿星屑走。可随时点「取消引路」或换个去处。":"Choose a place and follow the stardust on foot. Tap End trail or pick a new place at any time.",去哪里看看:"Where to begin","先在广场点亮树灯，再向林间走走。靠近圣诞袜可以收藏，点「圣诞袜」重读或找线索。":"Light the tree in the square, then wander into the woods. Walk up to stockings to collect them. Open Socks to reread a wish or find a clue.","到月光山丘走近望远镜，拖动观星。双指或滚轮调焦，点「归中」回到原位。":"On Moonlight Hill, walk up to the telescope and drag to explore the stars. Pinch or scroll to zoom. Tap Center to reset.",灯光与声音:"Light and sound","「点亮」让灯光爬上枝头。右上角的音符开关声音，设置里还可单独关闭树下的音乐，留下风声和偶尔响起的乐曲。":"Tap Light up to watch the lights climb the tree. The music note toggles all sound. In Settings, turn off tree music to hear the wind and an occasional melody.","收信、寄信和分享":"Letters and sharing",雪中来信:"Letters in the Snow","绿色礼盒里是 L 写给大家的公开信。木屋信箱暂未开放在线寄信。":"The green gift holds a letter from L for everyone. The cabin mailbox is closed for now.","在树上的玻璃信封或设置中写祝福，复制明文链接给朋友。它不会寄到信箱，拿到链接的人都能读。":"Use the glass envelope on the tree or Settings to write a wish. Anyone with the link can read it. It never goes to the mailbox.",摄影与画质:"Photos and quality","「摄影 → 机位」可停在推荐构图，拖动微调。隐藏界面后直接截屏，轻触画面恢复按钮。「存高清」另存 PNG。在设置可调画质，关闭飘雪或减少动态。":"Choose Photo → Spots, then drag to frame the view. Hide UI for a screenshot and tap to bring the controls back. Save HD downloads a PNG. Adjust quality, snow or motion in Settings.",重置进度:"Reset progress",写给:"To",此刻想说的话:"Your wish",你的署名:"From",捧起信笺:"Preview",复制祝福链接:"Copy link",恢复默认:"Reset","链接不寄给 L。编码不加密，持有者可读、改写或转发，发出后无法撤回。请勿填写隐私。":"This link is not sent to L. It is unencrypted. Anyone with it can read, edit or forward the message. You cannot recall it. Leave out private details.",手动复制祝福链接:"Copy the full link manually",冬夜来信:"Winter letters",收起信件:"Close letter",归鸟:"The Returning Bird","候鸟循着星光飞向远方，":"By starlight they fly far from home.","也循着灯火找到归途。":"By lamplight they find their way back.",午夜奇迹:"The Midnight Miracle","✧　来客寄语　·　明文信笺　✧":"✧  A visitor’s wish · Unencrypted  ✧",也为某个人写一封:"Write one for someone",继续写:"Keep writing",手动复制链接:"Copy link manually",再看一次:"Replay",留在星空:"Stay here","01　迈出一步":"01   First steps","推一下左下角的摇杆，松手就停。":"Push the joystick at lower left. Release to stop.","按住 W 向前走，松开就停。":"Hold W to walk. Release to stop.","02　看看四周":"02   Look around","转动太快或太慢？可在右上角「设置」中调整灵敏度":"Turning too fast or too slow? Adjust sensitivity in Settings at the top right.","可点右上角「指南」重新查看操作。":"Open Guide at the top right to revisit the controls.","在空处用一根手指滑动。":"Swipe with one finger on the scene.","按住鼠标，在空处拖动。":"Click and drag on the scene.","03　走近一点":"03   Come closer","选引路，沿星屑走向树下。":"Tap Guide me, then follow the sparks.","03　触碰":"03   Reach out","轻触一件物品，或点下方亮起的按钮。":"Tap an object or the lit button below.","点击附近的物品，或按 E。":"Click a nearby object or press E.","04　选个去处":"04   Pick a place","点「漫游」看看可以去哪里。":"Open Map to see where you can go.","05　留下此刻":"05   Take a photo","点「摄影」，试试推荐机位。":"Open Photo to find a view.","05　选个角度":"05   Frame the view","点「机位」，选一幅喜欢的风景。":"Tap Spots and choose a view.","05　停在这里":"05   Hold still","可隐藏界面直接截屏。点「返回」继续。":"Hide UI for a screenshot. Tap Back to walk.","06　听一听":"06   Listen","点右上角音符开启声音。":"Tap the music note at the top right.",摇杆:"Stick","左下角按住圆点，往想走的方向推。点「快走」加速。":"Push the joystick at lower left to walk. Tap Fast to speed up.","按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。":"W and S move forward and back. A and D move sideways. Hold Shift for a quicker pace.",单指:"Swipe","滑动看四周，双指张开放大。设置里可调方向与速度。":"Swipe to look around. Pinch to zoom. Adjust direction and sensitivity in Settings.","鼠标拖动画面看四周，滚轮推近或拉远。":"Drag to look around. Scroll to zoom.",轻触:"Tap","走近后轻触物品，或点出现的按钮。":"Step closer and tap the object or its button.","靠近后点击物品，也可对准后按 E。":"Walk over and click, or face the object and press E.","推摇杆沿星屑走，滑动看脚下。":"Use the stick to follow the sparks. Swipe to look down.","沿星屑按 W 往前走，拖动看脚下。":"Hold W to follow the sparks. Drag to look down.","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。":"Drag or use the arrow keys to look around. Pinch or scroll to zoom. WASD to walk, Shift to move faster, Home for the square, Enter to interact.",拾起圣诞袜:"Pick up stocking",打开礼盒:"Open gift",触碰树顶星:"Touch the star",透过望远镜:"Look through",轻拨挂饰:"Tap ornament",轻触星光:"Touch starlight",圣诞广场:"Christmas Square",星光小径:"Starlight Path",低语森林:"Whispering Woods",月光山丘:"Moonlight Hill",冬日木屋:"The Little Cabin",雪上的脚印:"Tracks in the Snow",秘密角落:"Secret Corner",广场:"Square",木屋:"Cabin",望远镜:"Telescope",山丘:"Hill",小径:"Path",希望:"Hope","即使还看不见远方，也请相信手中的微光。":"Even when the road ahead is dark, trust the little light you hold.",不灭的微光:"The Unfading Light","第二盏路灯下，有一截红色的毛线。":"A thread of red wool lies beneath the second lamp.",勇气:"Courage","鸟儿不必看见风的尽头，才决定展开翅膀。":"A bird opens its wings without knowing where the wind will take it.",一片羽毛:"A Feather","听一听白桦间，谁在等春天。":"Listen among the birches. Who is waiting for spring?",奇迹:"Wonder","今夜望远镜的另一端，也有人许下同一个愿。":"Somewhere beyond the telescope, someone is making the same wish tonight.",一弯新月:"A Crescent Moon","月光最高的地方，有一只望向远方的眼睛。":"Find the eye that gazes into the distance, high in the moonlight.",回忆:"Memory","有些日子已经走远，却仍在我们心里下雪。":"Some days are long gone, yet their snow still falls inside us.",雪落之心:"A Heart in Snow","那扇亮着的窗，守着去年的信。":"A light in the window keeps watch over last year’s letter.",喜悦:"Joy","愿那些微不足道的快乐，也值得你郑重收藏。":"May you keep a place of honour for the smallest joys.",一朵雪花:"A Snowflake","沿小径向西找一串小脚印，白兔在等你。":"Look for tiny tracks west of the path. A white rabbit is waiting.",亲爱的你:"Dear friend","愿你走过最长的夜，也总有一盏灯为你留着。":"May a light be waiting for you, even at the end of the longest night.",一位冬夜来客:"A winter visitor",漫游冬夜:"A Winter Walk",遗落的圣诞袜:"The Lost Stockings",写一张玻璃信笺:"A Glass Card","愿每一次出发，都有一条闪着星光的小路。":"May a path of stars unfold each time you set out.","愿门前的铃声，常常捎来好消息。":"May the bell at your door bring good news often.","愿寄向远方的心意，都有人轻轻拆开。":"May every letter sent far away be opened with care.",无音频:"No audio",静音:"Mute","声音正在准备…":"Preparing sound…","树下的音乐正在准备…":"Preparing the tree music…","轻触画面恢复声音。":"Touch the scene to resume sound.","音乐未下载完成，轻触音符重试。":"Music didn’t finish downloading. Tap the note to retry.","音乐解码失败，轻触音符重试。":"Music couldn’t be decoded. Tap the note to retry.","声音未能播放，轻触音符重试。":"Sound couldn’t start. Tap the note to retry.","当前浏览器无法播放声音。":"Audio is unavailable in this browser.","声音已关闭，灯光可以独立点亮。":"Sound is off. You can still light the tree.","音量已调至零。":"Volume is at zero.","走进风里，钢琴与弦乐会交替响起。":"Listen for piano and strings in the wind.","灯火依旧。回到雪地后，风声与乐声会自然交替。":"The lights stay on. Out in the snow, music drifts in and out of the wind.","树下的乐声随脚步渐近、渐远。":"The music grows softer as you leave the tree.","无法使用本地存储，本次进度仅保留到关闭页面。":"Storage unavailable. Progress lasts only while this page is open.",请先在设置中关闭减少动态:"Turn off Less motion in Settings first",回到雪地:"Back to the snow","微光正飞往树顶。望远镜旁的山丘也能看见它们。":"The lights are rising to the treetop. You can also see them from the hill.","五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"Five lights rest on the highest branch. Walk to the tree and look up.","点一行读线索。找到挂在雪地里的袜子，轻触它。":"Pick a clue. When you find a stocking, touch it.","确认清空五只袜子？":"Clear all five stockings?","沿着灯光，去林间走走吧。":"Follow the lights into the woods.","现在，点亮树灯，或去林间走走吧。":"Light the tree, or wander into the woods.","点「为我引路」，沿星屑走到树下。":"Choose Guide me and follow the lights to the tree.","轻触绿色礼盒，读 L 写给大家的信。":"Open the green gift for a letter from L.","轻触玻璃信封，写一张可以分享的祝福。":"Tap the glass envelope to write a wish you can share.","木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。":"The mailbox is closed. Read L’s letter in the green gift.","窗边是寄信处，在线寄信暂未开放。":"The mailbox by the window is closed for now.","点「透过望远镜」，拖动看星星，双指调焦。":"Tap Look through, drag to explore and pinch to zoom.","点「透过望远镜」，拖动看星星，滚轮调焦。":"Choose Look through, drag to explore and scroll to zoom.","轻触圣诞袜收藏礼物，在「圣诞袜」里重读。":"Tap a stocking to collect it. Find it again under Socks.",雪地线索:"Clue",树顶星:"Treetop","往空地走两步，再试一次引路。":"Step into the open and try again.","回望广场，看五束微光汇入树顶。":"Look back at the square as five lights meet above the tree.","抬头，轻触树顶的星光。":"Look up and touch the star.","到树下了，低头看看礼物。":"Look down at the gifts beneath the tree.","环顾四周，轻触物品。":"Look around and touch an object.","移到空地，再选一次目的地。":"Step into the open and choose a place again.",回身:"Turn around",向左:"Left",向右:"Right",低头:"Look down","摇杆漫步　·　拖动环顾":"Joystick to walk · Swipe to look","旅程　·　拖动环顾　·　E 触碰":"Journey · Drag to look · E to interact","探索　·　WASD 移动　·　Shift 快走　·　E 触碰":"Explore · WASD to walk · Shift for speed · E to interact","拖动环顾　·　左下摇杆漫步":"Swipe to look · Joystick to walk","拖动环顾　·　WASD 漫步":"Drag to look · WASD to walk","听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。":"They say the first shooting star of winter carries a surprise.","不妨闭上眼睛，许个愿吧。":"Close your eyes and make a wish.","自由观星　·　拖动望远镜，双指或滚轮调焦":"Explore the sky · Drag to look, pinch or scroll to zoom","拖动观星　·　滚轮或双指调焦":"Drag to look · Pinch or scroll to zoom","声音暂未启动，请轻触右上角音符。":"Tap the music note to start sound.","愿你有勇气奔赴远方，":"May you find the courage to fly,","也有一盏灯，值得你归来。":"and a light to guide you home.","玻璃信笺　·　A WINTER WISH":"A WINTER WISH","午夜奇迹　·　THE MIDNIGHT MIRACLE":"THE MIDNIGHT MIRACLE","请检查字数和表情后再复制。":"Check the length and any incomplete emoji.",已复制:"Copied",现有公开站兼容版:"Original site","请发完整链接，含 # 后的文字。":"Include everything after the # when sharing.","长按下方文字，复制整条链接。":"Press and hold below to copy the entire link.","按 H 或轻触画面可恢复界面":"Tap the view or press H to bring controls back.","保存失败，请稍后重试":"Unable to save. Try again in a moment.","已请求下载 Christmas-Nocturne-L.png，请查看浏览器下载列表":"Look for Christmas-Nocturne-L.png in Downloads.",跳过运镜:"Skip intro",望向树顶:"Look up","为我引路 · 树下":"Guide me to the tree",抬头看星光:"Look up at the star","为我引路 · 礼盒":"Find the gifts","为我引路 · 线索":"Follow a clue",放下望远镜:"Step away",查看信箱:"Mailbox",打开绿色礼盒:"Open green gift",读金色回忆:"Read memories",重读留言:"Read again","用左下摇杆走近，或点「漫游」前往。":"Use the joystick to move closer, or open Map.","按 W 走近，或点「漫游」前往。":"Press W to move closer, or open Map.","还有几缕微光，在回来的路上。":"A few lights are still finding their way home.",寄往冬夜:"Winter Post","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。":"The mailbox is closed for now. A letter from L awaits you in the green gift under the tree.",一枚引路星:"The Guiding Star",一只报喜铃:"Bells of Joy",一封冬夜来信:"A Winter Letter","这封来信，写给每一位走进冬夜的人。":"For everyone who steps into this winter night.",阅读公开信:"Read the letter",树顶的星星:"The Treetop Star","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。":"If you have a wish, follow the lights and look for five lost stockings.","写一份可分享的祝福，或读枝头获准公开的回忆。":"Write a wish to share, or read the memories left among the branches.",封存星光:"Starlight in Glass",初雪:"First Snow",平安铃:"A Bell for Safe Travels",金色回忆:"Golden Memories","有人把一颗星星留在了松枝间。":"Someone left a star among the fir branches.","这一片雪，过了冬天也不会融化。":"This flake will outlast the winter.","铃声响起时，愿远行的人平安。":"As the bell rings, may all who travel be safe.","信封旁的金色星光，来自别人留下的祝福。":"The gold around the envelope shines with wishes left by others.","玻璃里有一封很小的信。":"A tiny letter rests inside the glass.",雪松的低音:"The low voice of cedar",铃铛的回声:"An echo of bells",琥珀色和弦:"A chord of amber",玻璃上的月光:"Moonlight on glass","五束微光正飞向树顶。山丘上也看得见。":"Five lights rise to the treetop, visible from the hill.","此浏览器未启用 WebGL 2":"WebGL 2 is unavailable",可用画幅较小:"Limited display resolution",三维画面初始化失败:"The 3D scene could not load","冬夜之灵　·　L":"The Breath of Winter · L","愿每一盏灯，都照亮回家的路。":"May every light show you the way home.",静态画廊:"Gallery",重试三维:"Retry 3D","正在恢复画面…":"Restoring the scene…"},Lh="winter.preview.L.language",Da=/[\u3400-\u9fff]/;function Fu(){try{const i=localStorage.getItem(Lh);if(i==="zh"||i==="en")return i}catch{}return/^zh(-|$)/i.test(navigator.language)?"zh":"en"}let go=Fu();const Us=()=>go==="en",Dh=new Set;function Ia(i){Dh.add(i)}const To=new WeakMap,Ih=["aria-label","title","placeholder"];function lo(i){if(!Da.test(i))return i;const t=i.trim();if(Object.hasOwn(Bo,t))return i.replace(t,Bo[t]);if(t.startsWith("再读一封　"))return t.replace("再读一封　","Another · ");if(/^删除第 \d+ 份祝福$/.test(t))return"Delete wish "+t.split(" ")[1];if(/^圣诞袜 \d\/5$/.test(t))return t.replace("圣诞袜","Socks");if(/^◇　线索 \d$/.test(t))return t.replace("线索","Clue");if(t.startsWith("✧　")&&t.includes(" · "))return"✧  "+t.split(" · ")[1];if(t.endsWith("，取消引路"))return lo(t.slice(0,-5))+", end trail";if(t.includes("　·　L")&&t.startsWith("冬夜序曲"))return"Christmas Nocturne · L";if(t.includes("　")&&t.split("　").length===2&&Bo[t.split("　")[0]])return lo(t.split("　")[1]);for(const e of[`
`,"　·　"," · "])if(t.includes(e))return t.split(e).map(lo).join(e);return i}function Li(i){return Us()?lo(i):i}function Uh(i,t){To.set(i,t),i.data=Li(t)}function pn(i,t){if(i.childNodes.length===1&&i.firstChild instanceof Text&&To.get(i.firstChild)===t)return;const e=document.createTextNode("");Uh(e,t),i.replaceChildren(e)}function cr(i,t,e){i.setAttribute("data-zh-"+t,e),i.setAttribute(t,Li(e))}function zu(i){const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;t.nextNode();){const e=t.currentNode;!To.has(e)&&Da.test(e.data)&&!e.parentElement?.closest("script,style,textarea,[data-language]")&&Uh(e,e.data)}for(const e of Ih)for(const n of i.querySelectorAll("["+e+"]")){const s=n.getAttribute(e);Da.test(s)&&cr(n,e,s)}}function rc(){document.documentElement.lang=Us()?"en":"zh-CN",document.title=Us()?"Christmas Nocturne — A Living Painting by L":"Christmas Nocturne · 冬夜序曲 — L";const i=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;i.nextNode();){const t=i.currentNode,e=To.get(t);e!==void 0&&(t.data=Li(e))}for(const t of Ih){const e="data-zh-"+t;for(const n of document.querySelectorAll("["+e+"]"))n.setAttribute(t,Li(n.getAttribute(e)))}for(const t of document.querySelectorAll("[data-language]"))t.ariaPressed=String(t.dataset.language===go);Dh.forEach(t=>t())}function Nh(){zu(document.body);for(const i of document.querySelectorAll(".language"))if(!i.childElementCount)for(const[t,e]of[["zh","中文"],["en","EN"]]){const n=document.createElement("button");n.type="button",n.lang=t,n.dataset.language=t,n.textContent=e,n.onclick=()=>{go=t==="zh"?"zh":"en";try{localStorage.setItem(Lh,go)}catch{}rc()},i.append(n)}rc()}const Ul="180",ku=0,oc=1,Ou=2,Fh=1,Bu=2,xi=3,Fi=0,gn=1,Oe=2,Ii=0,Rs=1,Wn=2,ac=3,lc=4,Hu=5,Qi=100,Vu=101,Gu=102,Wu=103,Xu=104,qu=200,Yu=201,ju=202,Zu=203,Ua=204,Na=205,Ju=206,Ku=207,$u=208,Qu=209,tf=210,ef=211,nf=212,sf=213,rf=214,Fa=0,za=1,ka=2,Ns=3,Oa=4,Ba=5,Ha=6,Va=7,Ao=0,of=1,af=2,Ui=0,lf=1,cf=2,hf=3,uf=4,ff=5,df=6,pf=7,zh=300,Fs=301,zs=302,Ga=303,Wa=304,Co=306,Xa=1e3,es=1001,qa=1002,Nn=1003,mf=1004,Lr=1005,oi=1006,Ho=1007,Di=1008,li=1009,kh=1010,Oh=1011,gr=1012,Nl=1013,zi=1014,Qn=1015,Rr=1016,Fl=1017,zl=1018,vr=1020,Bh=35902,Hh=35899,Vh=1021,Gh=1022,Gn=1023,xr=1026,_r=1027,kl=1028,Ol=1029,Wh=1030,Bl=1031,Hl=1033,co=33776,ho=33777,uo=33778,fo=33779,Ya=35840,ja=35841,Za=35842,Ja=35843,Ka=36196,$a=37492,Qa=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,fl=37820,dl=37821,pl=36492,ml=36494,gl=36495,vl=36283,xl=36284,_l=36285,yl=36286,gf=3200,vf=3201,Ro=0,xf=1,Pi="",Dn="srgb",ks="srgb-linear",vo="linear",Ce="srgb",cs=7680,cc=519,_f=512,yf=513,Mf=514,Xh=515,wf=516,Sf=517,bf=518,Ef=519,hc=35044,uc="300 es",ai=2e3,xo=2001;class Gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fc=1234567;const hr=Math.PI/180,yr=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Vl(i,t){return(i%t+t)%t}function Tf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Af(i,t,e){return i!==t?(e-i)/(t-i):0}function ur(i,t,e){return(1-e)*i+e*t}function Cf(i,t,e,n){return ur(i,t,1-Math.exp(-e*n))}function Rf(i,t=1){return t-Math.abs(Vl(i,t*2)-t)}function Pf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Df(i,t){return i+Math.floor(Math.random()*(t-i+1))}function If(i,t){return i+Math.random()*(t-i)}function Uf(i){return i*(.5-Math.random())}function Nf(i){i!==void 0&&(fc=i);let t=fc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ff(i){return i*hr}function zf(i){return i*yr}function kf(i){return(i&i-1)===0&&i!==0}function Of(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),f=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*f,l*h,l*u,a*c);break;case"YZY":i.set(l*u,a*f,l*h,a*c);break;case"ZXZ":i.set(l*h,l*u,a*f,a*c);break;case"XZX":i.set(a*f,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*f,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ne={DEG2RAD:hr,RAD2DEG:yr,generateUUID:rs,clamp:me,euclideanModulo:Vl,mapLinear:Tf,inverseLerp:Af,lerp:ur,damp:Cf,pingpong:Rf,smoothstep:Pf,smootherstep:Lf,randInt:Df,randFloat:If,randFloatSpread:Uf,seededRandom:Nf,degToRad:Ff,radToDeg:zf,isPowerOfTwo:kf,ceilPowerOfTwo:Of,floorPowerOfTwo:Bf,setQuaternionFromProperEuler:Hf,normalize:wn,denormalize:bs};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3];const u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||l!==u||c!==d||f!==p){let g=1-a;const m=l*u+c*d+f*p+h*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const T=Math.sqrt(_),b=Math.atan2(T,m*y);g=Math.sin(g*b)/T,a=Math.sin(a*b)/T}const x=a*y;if(l=l*g+u*x,c=c*g+d*x,f=f*g+p*x,h=h*g+v*x,g===1-a){const T=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=T,c*=T,f*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+f*h+l*d-c*u,t[e+1]=l*p+f*u+c*h-a*d,t[e+2]=c*p+f*d+a*u-l*h,t[e+3]=f*p-a*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),h=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vo.copy(this).projectOnVector(t),this.sub(Vo)}reflect(t){return this.sub(Vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vo=new I,dc=new mn;class fe{constructor(t,e,n,s,r,o,a,l,c){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],_=s[4],x=s[7],T=s[2],b=s[5],A=s[8];return r[0]=o*v+a*y+l*T,r[3]=o*g+a*_+l*b,r[6]=o*m+a*x+l*A,r[1]=c*v+f*y+h*T,r[4]=c*g+f*_+h*b,r[7]=c*m+f*x+h*A,r[2]=u*v+d*y+p*T,r[5]=u*g+d*_+p*b,r[8]=u*m+d*x+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,p=e*h+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*c-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Go.makeScale(t,e)),this}rotate(t){return this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Go=new fe;function qh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vf(){const i=_o("canvas");return i.style.display="block",i}const pc={};function Mr(i){i in pc||(pc[i]=!0,console.warn(i))}function Gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const mc=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){const i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:vo,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}const ye=Wf();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hs;class Xf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=_o("canvas")),hs.width=t.width,hs.height=t.height;const s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_o("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qf=0;class Gl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wo(s[o].image)):r.push(Wo(s[o]))}else r=Wo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yf=0;const Xo=new I;class vn extends Gs{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,n=es,s=es,r=oi,o=Di,a=Gn,l=li,c=vn.DEFAULT_ANISOTROPY,f=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=rs(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xa:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xa:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=zh;vn.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,n=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,T=(m+1)/2,b=(f+u)/4,A=(h+v)/4,L=(p+g)/4;return _>x&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=A/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=L/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(u-f)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jf extends Gs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new vn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends jf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yh extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zf extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ei{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Ir.subVectors(this.max,qs),us.subVectors(t.a,qs),fs.subVectors(t.b,qs),ds.subVectors(t.c,qs),bi.subVectors(fs,us),Ei.subVectors(ds,fs),Vi.subVectors(us,ds);let e=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-Vi.z,Vi.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,Vi.z,0,-Vi.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-Vi.y,Vi.x,0];return!qo(e,us,fs,ds,Ir)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,us,fs,ds,Ir))?!1:(Ur.crossVectors(bi,Ei),e=[Ur.x,Ur.y,Ur.z],qo(e,us,fs,ds,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ui=[new I,new I,new I,new I,new I,new I,new I,new I],Yn=new I,Dr=new ei,us=new I,fs=new I,ds=new I,bi=new I,Ei=new I,Vi=new I,qs=new I,Ir=new I,Ur=new I,Gi=new I;function qo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);const a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),f=n.dot(Gi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Jf=new ei,Ys=new I,Yo=new I;class Bi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Jf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);const e=Ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(Yo)),this.expandByPoint(Ys.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const fi=new I,jo=new I,Nr=new I,Ti=new I,Zo=new I,Fr=new I,Jo=new I;class Po{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jo.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(jo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=Ti.dot(this.direction),l=-Ti.dot(Nr),c=Ti.lengthSq(),f=Math.abs(1-o*o);let h,u,d,p;if(f>0)if(h=o*l-a,u=o*a-l,p=r*f,h>=0)if(u>=-p)if(u<=p){const v=1/f;h*=v,u*=v,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(jo).addScaledVector(Nr,u),d}intersectSphere(t,e){fi.subVectors(t.center,this.origin);const n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){Zo.subVectors(e,t),Fr.subVectors(n,t),Jo.crossVectors(Zo,Fr);let o=this.direction.dot(Jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);const l=a*this.direction.dot(Fr.crossVectors(Ti,Fr));if(l<0)return null;const c=a*this.direction.dot(Zo.cross(Ti));if(c<0||l+c>o)return null;const f=-a*Ti.dot(Jo);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,s,r,o,a,l,c,f,h,u,d,p,v,g){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,h,u,d,p,v,g)}set(t,e,n,s,r,o,a,l,c,f,h,u,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u-v*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*f,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=l*f,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*f,e[4]=v-u*h,e[8]=p*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*h+p,e[10]=u-v*h}else if(t.order==="XZY"){const u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=o*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kf,t,$f)}lookAt(t,e,n){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ai.crossVectors(n,Cn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ai.crossVectors(n,Cn)),Ai.normalize(),zr.crossVectors(Cn,Ai),s[0]=Ai.x,s[4]=zr.x,s[8]=Cn.x,s[1]=Ai.y,s[5]=zr.y,s[9]=Cn.y,s[2]=Ai.z,s[6]=zr.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],_=n[7],x=n[11],T=n[15],b=s[0],A=s[4],L=s[8],M=s[12],S=s[1],P=s[5],F=s[9],V=s[13],H=s[2],U=s[6],G=s[10],W=s[14],X=s[3],ot=s[7],nt=s[11],wt=s[15];return r[0]=o*b+a*S+l*H+c*X,r[4]=o*A+a*P+l*U+c*ot,r[8]=o*L+a*F+l*G+c*nt,r[12]=o*M+a*V+l*W+c*wt,r[1]=f*b+h*S+u*H+d*X,r[5]=f*A+h*P+u*U+d*ot,r[9]=f*L+h*F+u*G+d*nt,r[13]=f*M+h*V+u*W+d*wt,r[2]=p*b+v*S+g*H+m*X,r[6]=p*A+v*P+g*U+m*ot,r[10]=p*L+v*F+g*G+m*nt,r[14]=p*M+v*V+g*W+m*wt,r[3]=y*b+_*S+x*H+T*X,r[7]=y*A+_*P+x*U+T*ot,r[11]=y*L+_*F+x*G+T*nt,r[15]=y*M+_*V+x*W+T*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*h-s*c*h-r*a*u+n*c*u+s*a*d-n*l*d)+v*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*f-r*l*f)+g*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*f-n*c*f)+m*(-s*a*f-e*l*h+e*a*u+s*o*h-n*o*u+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=h*g*c-v*u*c+v*l*d-a*g*d-h*l*m+a*u*m,_=p*u*c-f*g*c-p*l*d+o*g*d+f*l*m-o*u*m,x=f*v*c-p*h*c+p*a*d-o*v*d-f*a*m+o*h*m,T=p*h*l-f*v*l-p*a*u+o*v*u+f*a*g-o*h*g,b=e*y+n*_+s*x+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=y*A,t[1]=(v*u*r-h*g*r-v*s*d+n*g*d+h*s*m-n*u*m)*A,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*A,t[3]=(h*l*r-a*u*r-h*s*c+n*u*c+a*s*d-n*l*d)*A,t[4]=_*A,t[5]=(f*g*r-p*u*r+p*s*d-e*g*d-f*s*m+e*u*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*u*r-f*l*r+f*s*c-e*u*c-o*s*d+e*l*d)*A,t[8]=x*A,t[9]=(p*h*r-f*v*r-p*n*d+e*v*d+f*n*m-e*h*m)*A,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*A,t[11]=(f*a*r-o*h*r-f*n*c+e*h*c+o*n*d-e*a*d)*A,t[12]=T*A,t[13]=(f*v*s-p*h*s+p*n*u-e*v*u-f*n*g+e*h*g)*A,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*A,t[15]=(o*h*s-f*a*s+f*n*l-e*h*l-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,p=r*h,v=o*f,g=o*h,m=a*h,y=l*c,_=l*f,x=l*h,T=n.x,b=n.y,A=n.z;return s[0]=(1-(v+m))*T,s[1]=(d+x)*T,s[2]=(p-_)*T,s[3]=0,s[4]=(d-x)*b,s[5]=(1-(u+m))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(p+_)*A,s[9]=(g-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ps.set(s[0],s[1],s[2]).length();const o=ps.set(s[4],s[5],s[6]).length(),a=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);const c=1/r,f=1/o,h=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=f,jn.elements[5]*=f,jn.elements[6]*=f,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ai,l=!1){const c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===xo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai,l=!1){const c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===ai)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===xo)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ps=new I,jn=new ve,Kf=new I(0,0,0),$f=new I(1,1,1),Ai=new I,zr=new I,Cn=new I,vc=new ve,xc=new mn;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qf=0;const _c=new I,ms=new mn,di=new ve,kr=new I,js=new I,td=new I,ed=new mn,yc=new I(1,0,0),Mc=new I(0,1,0),wc=new I(0,0,1),Sc={type:"added"},nd={type:"removed"},gs={type:"childadded",child:null},Ko={type:"childremoved",child:null};class Ze extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new I,e=new bn,n=new mn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new fe}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(js,kr,this.up):di.lookAt(kr,js,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(di),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sc),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nd),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sc),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ze.DEFAULT_UP=new I(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new I,pi=new I,$o=new I,mi=new I,vs=new I,xs=new I,bc=new I,Qo=new I,ta=new I,ea=new I,na=new Re,ia=new Re,sa=new Re;class Kn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),pi.subVectors(n,e),$o.subVectors(t,e);const o=Zn.dot(Zn),a=Zn.dot(pi),l=Zn.dot($o),c=pi.dot(pi),f=pi.dot($o),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(c*l-a*f)*u,p=(o*f-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(t,e),ia.fromBufferAttribute(t,n),sa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(na,r.x),o.addScaledVector(ia,r.y),o.addScaledVector(sa,r.z),o}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),pi.subVectors(t,e),Zn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Zn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;vs.subVectors(s,n),xs.subVectors(r,n),Qo.subVectors(t,n);const l=vs.dot(Qo),c=xs.dot(Qo);if(l<=0&&c<=0)return e.copy(n);ta.subVectors(t,s);const f=vs.dot(ta),h=xs.dot(ta);if(f>=0&&h<=f)return e.copy(s);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(vs,o);ea.subVectors(t,r);const d=vs.dot(ea),p=xs.dot(ea);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(xs,a);const g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return bc.subVectors(r,s),a=(h-f)/(h-f+(d-p)),e.copy(s).addScaledVector(bc,a);const m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(vs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Or={h:0,s:0,l:0};function ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Vl(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ra(o,r,t+1/3),this.g=ra(o,r,t),this.b=ra(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){const n=jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return ye.workingToColorSpace(fn.copy(this),t),Math.round(me(fn.r*255,0,255))*65536+Math.round(me(fn.g*255,0,255))*256+Math.round(me(fn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(fn.copy(this),e);const n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Dn){ye.workingToColorSpace(fn.copy(this),t);const e=fn.r,n=fn.g,s=fn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Or);const n=ur(Ci.h,Or.h,e),s=ur(Ci.s,Or.s,e),r=ur(Ci.l,Or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new ae;ae.NAMES=jh;let id=0;class Hi extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Rs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Na,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ua&&(n.blendSrc=this.blendSrc),this.blendDst!==Na&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ti extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const je=new I,Br=new gt;let sd=0;class xn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array),s=wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=wn(e,this.array),n=wn(n,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}}class Zh extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jh extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let rd=0;const zn=new ve,oa=new Ze,_s=new I,Rn=new ei,Zs=new ei,en=new I;class Ie extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qh(t)?Jh:Zh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return oa.lookAt(t),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Rn.min,Zs.min),Rn.expandByPoint(en),en.addVectors(Rn.max,Zs.max),Rn.expandByPoint(en)):(Rn.expandByPoint(Zs.min),Rn.expandByPoint(Zs.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)en.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(t,c),en.add(_s)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new I,l[L]=new I;const c=new I,f=new I,h=new I,u=new gt,d=new gt,p=new gt,v=new I,g=new I;function m(L,M,S){c.fromBufferAttribute(n,L),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),f.sub(c),h.sub(c),d.sub(u),p.sub(u);const P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(P),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(P),a[L].add(v),a[M].add(v),a[S].add(v),l[L].add(g),l[M].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,M=y.length;L<M;++L){const S=y[L],P=S.start,F=S.count;for(let V=P,H=P+F;V<H;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const _=new I,x=new I,T=new I,b=new I;function A(L){T.fromBufferAttribute(s,L),b.copy(T);const M=a[L];_.copy(M),_.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(b,M);const P=x.dot(l[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,P)}for(let L=0,M=y.length;L<M;++L){const S=y[L],P=S.start,F=S.count;for(let V=P,H=P+F;V<H;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,f=new I,h=new I;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*f;for(let m=0;m<f;m++)u[p++]=c[d++]}return new xn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const r=t.morphAttributes;for(const c in r){const f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ec=new ve,Wi=new Po,Hr=new Bi,Tc=new I,Vr=new I,Gr=new I,Wr=new I,aa=new I,Xr=new I,Ac=new I,qr=new I;class se extends Ze{constructor(t=new Ie,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],h=r[l];f!==0&&(aa.fromBufferAttribute(h,t),o?Xr.addScaledVector(aa,f):Xr.addScaledVector(aa.sub(e),f))}e.add(Xr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Hr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Hr,Tc)===null||Wi.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(Ec.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,T=_;x<T;x+=3){const b=a.getX(x),A=a.getX(x+1),L=a.getX(x+2);s=Yr(this,m,t,n,c,f,h,b,A,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=Yr(this,o,t,n,c,f,h,y,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,T=_;x<T;x+=3){const b=x,A=x+1,L=x+2;s=Yr(this,m,t,n,c,f,h,b,A,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=g,_=g+1,x=g+2;s=Yr(this,o,t,n,c,f,h,y,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function od(i,t,e,n,s,r,o,a){let l;if(t.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;qr.copy(a),qr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(qr);return c<e.near||c>e.far?null:{distance:c,point:qr.clone(),object:i}}function Yr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Vr),i.getVertexPosition(l,Gr),i.getVertexPosition(c,Wr);const f=od(i,t,e,n,Vr,Gr,Wr,Ac);if(f){const h=new I;Kn.getBarycoord(Ac,Vr,Gr,Wr,h),s&&(f.uv=Kn.getInterpolatedAttribute(s,a,l,c,h,new gt)),r&&(f.uv1=Kn.getInterpolatedAttribute(r,a,l,c,h,new gt)),o&&(f.normal=Kn.getInterpolatedAttribute(o,a,l,c,h,new I),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new I,materialIndex:0};Kn.getNormal(Vr,Gr,Wr,u.normal),f.face=u,f.barycoord=h}return f}class Si extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(h,2));function p(v,g,m,y,_,x,T,b,A,L,M){const S=x/A,P=T/L,F=x/2,V=T/2,H=b/2,U=A+1,G=L+1;let W=0,X=0;const ot=new I;for(let nt=0;nt<G;nt++){const wt=nt*P-V;for(let kt=0;kt<U;kt++){const Wt=kt*S-F;ot[v]=Wt*y,ot[g]=wt*_,ot[m]=H,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[g]=0,ot[m]=b>0?1:-1,f.push(ot.x,ot.y,ot.z),h.push(kt/A),h.push(1-nt/L),W+=1}}for(let nt=0;nt<L;nt++)for(let wt=0;wt<A;wt++){const kt=u+wt+U*nt,Wt=u+wt+U*(nt+1),Zt=u+(wt+1)+U*(nt+1),te=u+(wt+1)+U*nt;l.push(kt,Wt,te),l.push(Wt,Zt,te),X+=6}a.addGroup(d,X,M),d+=X,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Os(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Sn(i){const t={};for(let e=0;e<i.length;e++){const n=Os(i[e]);for(const s in n)t[s]=n[s]}return t}function ad(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const ld={clone:Os,merge:Sn};var cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class be extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class $h extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new I,Cc=new gt,Rc=new gt;class Tn extends $h{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Rc),e.subVectors(Rc,Cc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ys=-90,Ms=1;class Qh extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(ys,Ms,t,e);s.layers=this.layers,this.add(s);const r=new Tn(ys,Ms,t,e);r.layers=this.layers,this.add(r);const o=new Tn(ys,Ms,t,e);o.layers=this.layers,this.add(o);const a=new Tn(ys,Ms,t,e);a.layers=this.layers,this.add(a);const l=new Tn(ys,Ms,t,e);l.layers=this.layers,this.add(l);const c=new Tn(ys,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class tu extends vn{constructor(t=[],e=Fs,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class eu extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ii});r.uniforms.tEquirect.value=e;const o=new se(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=oi),new Qh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ze extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ud={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Xl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(t),this.density=e}clone(){return new Xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ls extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nu extends vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Nn,f=Nn,h,u){super(null,o,a,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bs extends xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ws=new ve,Pc=new ve,jr=[],Lc=new ei,fd=new ve,Js=new se,Ks=new Bi;class Lo extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Lc.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Ks.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Pc.multiplyMatrices(n,ws),Js.matrixWorld=Pc,Js.raycast(t,jr);for(let o=0,a=jr.length;o<a;o++){const l=jr[o];l.instanceId=r,l.object=this,e.push(l)}jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nu(new Float32Array(s*this.count),s,this.count,kl,Qn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ca=new I,dd=new I,pd=new fe;class Ki{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ca.subVectors(n,e).cross(dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pd.getNormalMatrix(t),s=this.coplanarPoint(ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new Bi,md=new gt(.5,.5),Zr=new I;class ql{constructor(t=new Ki,e=new Ki,n=new Ki,s=new Ki,r=new Ki,o=new Ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],_=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,d-f,m-p,T-y).normalize(),s[1].setComponents(c+o,d+f,m+p,T+y).normalize(),s[2].setComponents(c+a,d+h,m+v,T+_).normalize(),s[3].setComponents(c-a,d-h,m-v,T-_).normalize(),n)s[4].setComponents(l,u,g,x).normalize(),s[5].setComponents(c-l,d-u,m-g,T-x).normalize();else if(s[4].setComponents(c-l,d-u,m-g,T-x).normalize(),e===ai)s[5].setComponents(c+l,d+u,m+g,T+x).normalize();else if(e===xo)s[5].setComponents(l,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=md.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class iu extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dc=new ve,Ml=new Po,Jr=new Bi,Kr=new I;class wr extends Ze{constructor(t=new Ie,e=new iu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,t.ray.intersectsSphere(Jr)===!1)return;Dc.copy(s).invert(),Ml.copy(t.ray).applyMatrix4(Dc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,v=d;p<v;p++){const g=c.getX(p);Kr.fromBufferAttribute(h,g),Ic(Kr,g,l,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,v=d;p<v;p++)Kr.fromBufferAttribute(h,p),Ic(Kr,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ic(i,t,e,n,s,r,o){const a=Ml.distanceSqToPoint(i);if(a<e){const l=new I;Ml.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class gd extends vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yl extends vn{constructor(t,e,n=zi,s,r,o,a=Nn,l=Nn,c,f=xr,h=1){if(f!==xr&&f!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class su extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Un extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],d=[];let p=0;const v=[],g=n/2;let m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function y(){const x=new I,T=new I;let b=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const M=[],S=L/r,P=S*(e-t)+t;for(let F=0;F<=s;F++){const V=F/s,H=V*l+a,U=Math.sin(H),G=Math.cos(H);T.x=P*U,T.y=-S*n+g,T.z=P*G,h.push(T.x,T.y,T.z),x.set(U,A,G).normalize(),u.push(x.x,x.y,x.z),d.push(V,1-S),M.push(p++)}v.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){const S=v[M][L],P=v[M+1][L],F=v[M+1][L+1],V=v[M][L+1];(t>0||M!==0)&&(f.push(S,P,V),b+=3),(e>0||M!==r-1)&&(f.push(P,F,V),b+=3)}c.addGroup(m,b,0),m+=b}function _(x){const T=p,b=new gt,A=new I;let L=0;const M=x===!0?t:e,S=x===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),p++;const P=p;for(let F=0;F<=s;F++){const H=F/s*l+a,U=Math.cos(H),G=Math.sin(H);A.x=M*G,A.y=g*S,A.z=M*U,h.push(A.x,A.y,A.z),u.push(0,S,0),b.x=U*.5+.5,b.y=G*.5*S+.5,d.push(b.x,b.y),p++}for(let F=0;F<s;F++){const V=T+F,H=P+F;x===!0?f.push(H,H+1,V):f.push(H+1,H,V),L+=3}c.addGroup(m,L,x===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Do extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new I,x=new I,T=new I;for(let b=0;b<e.length;b+=3)d(e[b+0],_),d(e[b+1],x),d(e[b+2],T),l(_,x,T,y)}function l(y,_,x,T){const b=T+1,A=[];for(let L=0;L<=b;L++){A[L]=[];const M=y.clone().lerp(x,L/b),S=_.clone().lerp(x,L/b),P=b-L;for(let F=0;F<=P;F++)F===0&&L===b?A[L][F]=M:A[L][F]=M.clone().lerp(S,F/P)}for(let L=0;L<b;L++)for(let M=0;M<2*(b-L)-1;M++){const S=Math.floor(M/2);M%2===0?(u(A[L][S+1]),u(A[L+1][S]),u(A[L][S])):(u(A[L][S+1]),u(A[L+1][S+1]),u(A[L+1][S]))}}function c(y){const _=new I;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function f(){const y=new I;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=g(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;o.push(x,1-T)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],T=o[y+4],b=Math.max(_,x,T),A=Math.min(_,x,T);b>.9&&A<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function p(){const y=new I,_=new I,x=new I,T=new I,b=new gt,A=new gt,L=new gt;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),b.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),L.set(o[S+4],o[S+5]),T.copy(y).add(_).add(x).divideScalar(3);const P=g(T);v(b,S+0,y,P),v(A,S+2,_,P),v(L,S+4,x,P)}}function v(y,_,x,T){T<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.vertices,t.indices,t.radius,t.details)}}class ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const f=n[s],u=n[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new ve;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Io extends ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vd extends Io{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function jl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const $r=new I,ha=new jl,ua=new jl,fa=new jl;class ni extends ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),c=$r);const h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),ha.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,v,g),ua.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,v,g),fa.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(ha.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),ua.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),fa.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return n.set(ha.calc(l),ua.calc(l),fa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function xd(i,t){const e=1-i;return e*e*t}function _d(i,t){return 2*(1-i)*i*t}function yd(i,t){return i*i*t}function fr(i,t,e,n){return xd(i,t)+_d(i,e)+yd(i,n)}function Md(i,t){const e=1-i;return e*e*e*t}function wd(i,t){const e=1-i;return 3*e*e*i*t}function Sd(i,t){return 3*(1-i)*i*i*t}function bd(i,t){return i*i*i*t}function dr(i,t,e,n,s){return Md(i,t)+wd(i,e)+Sd(i,n)+bd(i,s)}class ru extends ci{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ed extends ci{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y),dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ou extends ci{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Td extends ci{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends ci{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lu extends ci{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Uc(a,l.x,c.x,f.x,h.x),Uc(a,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var yo=Object.freeze({__proto__:null,ArcCurve:vd,CatmullRomCurve3:ni,CubicBezierCurve:ru,CubicBezierCurve3:Ed,EllipseCurve:Io,LineCurve:ou,LineCurve3:Td,QuadraticBezierCurve:au,QuadraticBezierCurve3:lu,SplineCurve:Zl});class Ad extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new yo[s.type]().fromJSON(s))}return this}}class Nc extends Ad{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ou(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new au(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new ru(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Io(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Jl extends Nc{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Nc().fromJSON(s))}return this}}function Cd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=cu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Id(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let f=-1/0,h=-1/0;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>f&&(f=d),p>h&&(h=p)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return Sr(r,o,e,a,l,c,0),o}function cu(i,t,e,n,s){let r;if(s===Wd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Fc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Fc(o/n|0,i[o],i[o+1],r);return r&&Hs(r,r.next)&&(Er(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hs(e,e.next)||We(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Pd(i,n,s,r):Rd(i)){t.push(l.i,i.i,c.i),Er(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ld(ss(i),t),Sr(i,t,e,n,s,r,2)):o===2&&Dd(i,t,e,n,s,r):Sr(ss(i),t,e,n,s,r,1);break}}}function Rd(i){const t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),h=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&nr(s,a,r,l,o,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Pd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(f,h,u),v=Math.max(a,l,c),g=Math.max(f,h,u),m=wl(d,p,t,e,n),y=wl(v,g,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&nr(a,f,l,h,c,u,_.x,_.y)&&We(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&nr(a,f,l,h,c,u,x.x,x.y)&&We(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&nr(a,f,l,h,c,u,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&nr(a,f,l,h,c,u,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ld(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Hs(n,s)&&uu(n,e,e.next,s)&&br(n,s)&&br(s,n)&&(t.push(n.i,e.i,s.i),Er(e),Er(e.next),e=i=s),e=e.next}while(e!==i);return ss(e)}function Dd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hd(o,a)){let l=fu(o,a);o=ss(o,o.next),l=ss(l,l.next),Sr(o,t,e,n,s,r,0),Sr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Id(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=cu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bd(c))}s.sort(Ud);for(let r=0;r<s.length;r++)e=Nd(s[r],e);return e}function Ud(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Nd(i,t){const e=Fd(i,t);if(!e)return t;const n=fu(e,i);return ss(n,n.next),ss(e,e.next)}function Fd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Hs(i,e))return e;do{if(Hs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);br(e,i)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&zd(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function zd(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function kd(i,t,e,n){let s=i;do s.z===0&&(s.z=wl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Od(s)}function Od(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function wl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function nr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&hu(i,t,e,n,s,r,o,a)}function Hd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vd(i,t)&&(br(i,t)&&br(t,i)&&Gd(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Hs(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hs(i,t){return i.x===t.x&&i.y===t.y}function uu(i,t,e,n){const s=to(We(i,t,e)),r=to(We(i,t,n)),o=to(We(e,n,i)),a=to(We(e,n,t));return!!(s!==r&&o!==a||s===0&&Qr(i,e,t)||r===0&&Qr(i,n,t)||o===0&&Qr(e,i,n)||a===0&&Qr(e,t,n))}function Qr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function to(i){return i>0?1:i<0?-1:0}function Vd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function br(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Gd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fu(i,t){const e=Sl(i.i,i.x,i.y),n=Sl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fc(i,t,e,n){const s=Sl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Xd{static triangulate(t,e,n=2){return Cd(t,e,n)}}class As{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return As.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];zc(t),kc(n,t);let o=t.length;e.forEach(zc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kc(n,e[l]);const a=Xd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function zc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Uo extends Ie{constructor(t=new Jl([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:qd;let _,x=!1,T,b,A,L;m&&(_=m.getSpacedPoints(f),x=!0,u=!1,T=m.computeFrenetFrames(f,!1),b=new I,A=new I,L=new I),u||(g=0,d=0,p=0,v=0);const M=a.extractPoints(c);let S=M.shape;const P=M.holes;if(!As.isClockWise(S)){S=S.reverse();for(let ct=0,K=P.length;ct<K;ct++){const tt=P[ct];As.isClockWise(tt)&&(P[ct]=tt.reverse())}}function V(ct){const tt=10000000000000001e-36;let Q=ct[0];for(let St=1;St<=ct.length;St++){const at=St%ct.length,dt=ct[at],Bt=dt.x-Q.x,Yt=dt.y-Q.y,C=Bt*Bt+Yt*Yt,w=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(Q.x),Math.abs(Q.y)),O=tt*w*w;if(C<=O){ct.splice(at,1),St--;continue}Q=dt}}V(S),P.forEach(V);const H=P.length,U=S;for(let ct=0;ct<H;ct++){const K=P[ct];S=S.concat(K)}function G(ct,K,tt){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(K,tt)}const W=S.length;function X(ct,K,tt){let Q,St,at;const dt=ct.x-K.x,Bt=ct.y-K.y,Yt=tt.x-ct.x,C=tt.y-ct.y,w=dt*dt+Bt*Bt,O=dt*C-Bt*Yt;if(Math.abs(O)>Number.EPSILON){const $=Math.sqrt(w),ft=Math.sqrt(Yt*Yt+C*C),et=K.x-Bt/$,Rt=K.y+dt/$,vt=tt.x-C/ft,Ft=tt.y+Yt/ft,Ut=((vt-et)*C-(Ft-Rt)*Yt)/(dt*C-Bt*Yt);Q=et+dt*Ut-ct.x,St=Rt+Bt*Ut-ct.y;const ht=Q*Q+St*St;if(ht<=2)return new gt(Q,St);at=Math.sqrt(ht/2)}else{let $=!1;dt>Number.EPSILON?Yt>Number.EPSILON&&($=!0):dt<-Number.EPSILON?Yt<-Number.EPSILON&&($=!0):Math.sign(Bt)===Math.sign(C)&&($=!0),$?(Q=-Bt,St=dt,at=Math.sqrt(w)):(Q=dt,St=Bt,at=Math.sqrt(w/2))}return new gt(Q/at,St/at)}const ot=[];for(let ct=0,K=U.length,tt=K-1,Q=ct+1;ct<K;ct++,tt++,Q++)tt===K&&(tt=0),Q===K&&(Q=0),ot[ct]=X(U[ct],U[tt],U[Q]);const nt=[];let wt,kt=ot.concat();for(let ct=0,K=H;ct<K;ct++){const tt=P[ct];wt=[];for(let Q=0,St=tt.length,at=St-1,dt=Q+1;Q<St;Q++,at++,dt++)at===St&&(at=0),dt===St&&(dt=0),wt[Q]=X(tt[Q],tt[at],tt[dt]);nt.push(wt),kt=kt.concat(wt)}let Wt;if(g===0)Wt=As.triangulateShape(U,P);else{const ct=[],K=[];for(let tt=0;tt<g;tt++){const Q=tt/g,St=d*Math.cos(Q*Math.PI/2),at=p*Math.sin(Q*Math.PI/2)+v;for(let dt=0,Bt=U.length;dt<Bt;dt++){const Yt=G(U[dt],ot[dt],at);Ct(Yt.x,Yt.y,-St),Q===0&&ct.push(Yt)}for(let dt=0,Bt=H;dt<Bt;dt++){const Yt=P[dt];wt=nt[dt];const C=[];for(let w=0,O=Yt.length;w<O;w++){const $=G(Yt[w],wt[w],at);Ct($.x,$.y,-St),Q===0&&C.push($)}Q===0&&K.push(C)}}Wt=As.triangulateShape(ct,K)}const Zt=Wt.length,te=p+v;for(let ct=0;ct<W;ct++){const K=u?G(S[ct],kt[ct],te):S[ct];x?(A.copy(T.normals[0]).multiplyScalar(K.x),b.copy(T.binormals[0]).multiplyScalar(K.y),L.copy(_[0]).add(A).add(b),Ct(L.x,L.y,L.z)):Ct(K.x,K.y,0)}for(let ct=1;ct<=f;ct++)for(let K=0;K<W;K++){const tt=u?G(S[K],kt[K],te):S[K];x?(A.copy(T.normals[ct]).multiplyScalar(tt.x),b.copy(T.binormals[ct]).multiplyScalar(tt.y),L.copy(_[ct]).add(A).add(b),Ct(L.x,L.y,L.z)):Ct(tt.x,tt.y,h/f*ct)}for(let ct=g-1;ct>=0;ct--){const K=ct/g,tt=d*Math.cos(K*Math.PI/2),Q=p*Math.sin(K*Math.PI/2)+v;for(let St=0,at=U.length;St<at;St++){const dt=G(U[St],ot[St],Q);Ct(dt.x,dt.y,h+tt)}for(let St=0,at=P.length;St<at;St++){const dt=P[St];wt=nt[St];for(let Bt=0,Yt=dt.length;Bt<Yt;Bt++){const C=G(dt[Bt],wt[Bt],Q);x?Ct(C.x,C.y+_[f-1].y,_[f-1].x+tt):Ct(C.x,C.y,h+tt)}}}Y(),st();function Y(){const ct=s.length/3;if(u){let K=0,tt=W*K;for(let Q=0;Q<Zt;Q++){const St=Wt[Q];Nt(St[2]+tt,St[1]+tt,St[0]+tt)}K=f+g*2,tt=W*K;for(let Q=0;Q<Zt;Q++){const St=Wt[Q];Nt(St[0]+tt,St[1]+tt,St[2]+tt)}}else{for(let K=0;K<Zt;K++){const tt=Wt[K];Nt(tt[2],tt[1],tt[0])}for(let K=0;K<Zt;K++){const tt=Wt[K];Nt(tt[0]+W*f,tt[1]+W*f,tt[2]+W*f)}}n.addGroup(ct,s.length/3-ct,0)}function st(){const ct=s.length/3;let K=0;Et(U,K),K+=U.length;for(let tt=0,Q=P.length;tt<Q;tt++){const St=P[tt];Et(St,K),K+=St.length}n.addGroup(ct,s.length/3-ct,1)}function Et(ct,K){let tt=ct.length;for(;--tt>=0;){const Q=tt;let St=tt-1;St<0&&(St=ct.length-1);for(let at=0,dt=f+g*2;at<dt;at++){const Bt=W*at,Yt=W*(at+1),C=K+Q+Bt,w=K+St+Bt,O=K+St+Yt,$=K+Q+Yt;Tt(C,w,O,$)}}}function Ct(ct,K,tt){l.push(ct),l.push(K),l.push(tt)}function Nt(ct,K,tt){ge(ct),ge(K),ge(tt);const Q=s.length/3,St=y.generateTopUV(n,s,Q-3,Q-2,Q-1);D(St[0]),D(St[1]),D(St[2])}function Tt(ct,K,tt,Q){ge(ct),ge(K),ge(Q),ge(K),ge(tt),ge(Q);const St=s.length/3,at=y.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);D(at[0]),D(at[1]),D(at[3]),D(at[1]),D(at[2]),D(at[3])}function ge(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function D(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yo[s.type]().fromJSON(s)),new Uo(n,t.options)}}const qd={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],h=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-h),new gt(u,1-p),new gt(v,1-m)]:[new gt(a,1-l),new gt(f,1-h),new gt(d,1-p),new gt(g,1-m)]}};function Yd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Vn extends Do{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vn(t.radius,t.detail)}}class Ws extends Ie{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],f=1/e,h=new I,u=new gt,d=new I,p=new I,v=new I;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){const _=n+y*f*s,x=Math.sin(_),T=Math.cos(_);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*x,h.y=t[b].y,h.z=t[b].x*T,o.push(h.x,h.y,h.z),u.x=y/e,u.y=b/(t.length-1),a.push(u.x,u.y);const A=l[3*b+0]*x,L=l[3*b+1],M=l[3*b+0]*T;c.push(A,L,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,T=x,b=x+t.length,A=x+t.length+1,L=x+1;r.push(T,b,L),r.push(A,L,b)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.points,t.segments,t.phiStart,t.phiLength)}}class Pr extends Do{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pr(t.radius,t.detail)}}class Ke extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,h=t/a,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<f;m++){const y=m*u-o;for(let _=0;_<c;_++){const x=_*h-r;p.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const _=y+c*m,x=y+c*(m+1),T=y+1+c*(m+1),b=y+1+c*m;d.push(_,x,b),d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.widthSegments,t.heightSegments)}}class wi extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new I,u=new I,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],_=m/n;let x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const b=T/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(b+x,1-_),y.push(c++)}f.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const _=f[m][y+1],x=f[m][y],T=f[m+1][y],b=f[m+1][y+1];(m!==0||o>0)&&d.push(_,x,b),(m!==n-1||l<Math.PI)&&d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],f=new I,h=new I,u=new I;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(v,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class os extends Ie{constructor(t=new lu(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new gt;let f=new I;const h=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){f=t.getPointAt(_/e,f);const x=o.normals[_],T=o.binormals[_];for(let b=0;b<=s;b++){const A=b/s*Math.PI*2,L=Math.sin(A),M=-Math.cos(A);l.x=M*x.x+L*T.x,l.y=M*x.y+L*T.y,l.z=M*x.z+L*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){const T=(s+1)*(_-1)+(x-1),b=(s+1)*_+(x-1),A=(s+1)*_+x,L=(s+1)*(_-1)+x;p.push(T,b,L),p.push(b,A,L)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new os(new yo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Hn extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class du extends Hi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ae(16777215),this.specular=new ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mo extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jd extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zd extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Kl extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class pu extends Kl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const da=new ve,Oc=new I,Bc=new I;class mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ql,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oc),Bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bc),e.updateMatrixWorld(),da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(da,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hc=new ve,$s=new I,pa=new I;class Jd extends mu{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),pa.copy(n.position),pa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pa),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),Hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc,n.coordinateSystem,n.reversedDepth)}}class Vc extends Kl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $l extends $h{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kd extends mu{constructor(){super(new $l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wo extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Kd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gu extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class $d extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Gc=new ve;class Qd{constructor(t,e,n=0,s=1/0){this.ray=new Po(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gc),this}intersectObject(t,e=!0,n=[]){return bl(t,this,n,e),n.sort(Wc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bl(t[s],this,n,e);return n.sort(Wc),n}}function Wc(i,t){return i.distance-t.distance}function bl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)bl(r[o],t,e,!0)}}function Xc(i,t,e,n){const s=tp(n);switch(e){case Vh:return i*t;case kl:return i*t/s.components*s.byteLength;case Ol:return i*t/s.components*s.byteLength;case Wh:return i*t*2/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case Gh:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case Hl:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:case Ja:return Math.max(i,16)*Math.max(t,8)/4;case Ya:case Za:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _l:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tp(i){switch(i){case li:case kh:return{byteLength:1,components:1};case gr:case Oh:case Rr:return{byteLength:2,components:1};case Fl:case zl:return{byteLength:2,components:4};case zi:case Nl:case Qn:return{byteLength:4,components:1};case Bh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ul);function vu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ep(i){const t=new WeakMap;function e(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const f=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){const p=h[u],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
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
#endif`,t0=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`float getShadowMask() {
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
}`,cm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,xm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,Cm=`#define TOON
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
}`,Rm=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:op,alphatest_pars_fragment:ap,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:fp,beginnormal_vertex:dp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:yp,color_fragment:Mp,color_pars_fragment:wp,color_pars_vertex:Sp,color_vertex:bp,common:Ep,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Cp,displacementmap_vertex:Rp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Ip,envmap_fragment:Up,envmap_common_pars_fragment:Np,envmap_pars_fragment:Fp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:jp,envmap_vertex:kp,fog_vertex:Op,fog_pars_vertex:Bp,fog_fragment:Hp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Zp,lights_toon_pars_fragment:Jp,lights_phong_fragment:Kp,lights_phong_pars_fragment:$p,lights_physical_fragment:Qp,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:a0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:d0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:v0,morphtarget_vertex:x0,normal_fragment_begin:_0,normal_fragment_maps:y0,normal_pars_fragment:M0,normal_pars_vertex:w0,normal_vertex:S0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:C0,opaque_fragment:R0,packing:P0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:I0,dithering_pars_fragment:U0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:k0,shadowmap_vertex:O0,shadowmask_pars_fragment:B0,skinbase_vertex:H0,skinning_pars_vertex:V0,skinning_vertex:G0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:j0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:K0,uv_pars_vertex:$0,uv_vertex:Q0,worldpos_vertex:tm,background_vert:em,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:om,depth_vert:am,depth_frag:lm,distanceRGBA_vert:cm,distanceRGBA_frag:hm,equirect_vert:um,equirect_frag:fm,linedashed_vert:dm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:vm,meshlambert_frag:xm,meshmatcap_vert:_m,meshmatcap_frag:ym,meshnormal_vert:Mm,meshnormal_frag:wm,meshphong_vert:Sm,meshphong_frag:bm,meshphysical_vert:Em,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:Cm,points_vert:Rm,points_frag:Pm,shadow_vert:Lm,shadow_frag:Dm,sprite_vert:Im,sprite_frag:Um},It={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ri={basic:{uniforms:Sn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Sn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ae(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Sn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Sn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Sn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ae(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Sn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Sn([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Sn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Sn([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Sn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Sn([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:Sn([It.common,It.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:Sn([It.lights,It.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};ri.physical={uniforms:Sn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const eo={r:0,b:0,g:0},qi=new bn,Nm=new ve;function Fm(i,t,e,n,s,r,o){const a=new ae(0);let l=r===!0?0:1,c,f,h=null,u=0,d=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const T=p(_);T===null?m(a,l):T&&T.isColor&&(m(T,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){const T=p(x);T&&(T.isCubeTexture||T.mapping===Co)?(f===void 0&&(f=new se(new Si(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Os(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),qi.copy(x.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(qi)),f.material.toneMapped=ye.getTransfer(T.colorSpace)!==Ce,(h!==T||u!==T.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new se(new Ke(2,2),new be({name:"BackgroundMaterial",uniforms:Os(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ye.getTransfer(T.colorSpace)!==Ce,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(eo,Kh(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,x,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:g,dispose:y}}function zm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(S,P,F,V,H){let U=!1;const G=h(V,F,P);r!==G&&(r=G,c(r.object)),U=d(S,V,F,H),U&&p(S,V,F,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(S,P,F,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function f(S){return i.deleteVertexArray(S)}function h(S,P,F){const V=F.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let U=H[P.id];U===void 0&&(U={},H[P.id]=U);let G=U[V];return G===void 0&&(G=u(l()),U[V]=G),G}function u(S){const P=[],F=[],V=[];for(let H=0;H<e;H++)P[H]=0,F[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:V,object:S,attributes:{},index:null}}function d(S,P,F,V){const H=r.attributes,U=P.attributes;let G=0;const W=F.getAttributes();for(const X in W)if(W[X].location>=0){const nt=H[X];let wt=U[X];if(wt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(wt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(wt=S.instanceColor)),nt===void 0||nt.attribute!==wt||wt&&nt.data!==wt.data)return!0;G++}return r.attributesNum!==G||r.index!==V}function p(S,P,F,V){const H={},U=P.attributes;let G=0;const W=F.getAttributes();for(const X in W)if(W[X].location>=0){let nt=U[X];nt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor));const wt={};wt.attribute=nt,nt&&nt.data&&(wt.data=nt.data),H[X]=wt,G++}r.attributes=H,r.attributesNum=G,r.index=V}function v(){const S=r.newAttributes;for(let P=0,F=S.length;P<F;P++)S[P]=0}function g(S){m(S,0)}function m(S,P){const F=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;F[S]=1,V[S]===0&&(i.enableVertexAttribArray(S),V[S]=1),H[S]!==P&&(i.vertexAttribDivisor(S,P),H[S]=P)}function y(){const S=r.newAttributes,P=r.enabledAttributes;for(let F=0,V=P.length;F<V;F++)P[F]!==S[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function _(S,P,F,V,H,U,G){G===!0?i.vertexAttribIPointer(S,P,F,H,U):i.vertexAttribPointer(S,P,F,V,H,U)}function x(S,P,F,V){v();const H=V.attributes,U=F.getAttributes(),G=P.defaultAttributeValues;for(const W in U){const X=U[W];if(X.location>=0){let ot=H[W];if(ot===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor)),ot!==void 0){const nt=ot.normalized,wt=ot.itemSize,kt=t.get(ot);if(kt===void 0)continue;const Wt=kt.buffer,Zt=kt.type,te=kt.bytesPerElement,Y=Zt===i.INT||Zt===i.UNSIGNED_INT||ot.gpuType===Nl;if(ot.isInterleavedBufferAttribute){const st=ot.data,Et=st.stride,Ct=ot.offset;if(st.isInstancedInterleavedBuffer){for(let Nt=0;Nt<X.locationSize;Nt++)m(X.location+Nt,st.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Nt=0;Nt<X.locationSize;Nt++)g(X.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Nt=0;Nt<X.locationSize;Nt++)_(X.location+Nt,wt/X.locationSize,Zt,nt,Et*te,(Ct+wt/X.locationSize*Nt)*te,Y)}else{if(ot.isInstancedBufferAttribute){for(let st=0;st<X.locationSize;st++)m(X.location+st,ot.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let st=0;st<X.locationSize;st++)g(X.location+st);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let st=0;st<X.locationSize;st++)_(X.location+st,wt/X.locationSize,Zt,nt,wt*te,wt/X.locationSize*st*te,Y)}}else if(G!==void 0){const nt=G[W];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(X.location,nt);break;case 3:i.vertexAttrib3fv(X.location,nt);break;case 4:i.vertexAttrib4fv(X.location,nt);break;default:i.vertexAttrib1fv(X.location,nt)}}}}y()}function T(){L();for(const S in n){const P=n[S];for(const F in P){const V=P[F];for(const H in V)f(V[H].object),delete V[H];delete P[F]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const F in P){const V=P[F];for(const H in V)f(V[H].object),delete V[H];delete P[F]}delete n[S.id]}function A(S){for(const P in n){const F=n[P];if(F[S.id]===void 0)continue;const V=F[S.id];for(const H in V)f(V[H].object),delete V[H];delete F[S.id]}}function L(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function km(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,h){h!==0&&(i.drawArraysInstanced(n,c,f,h),e.update(f,n,h))}function a(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];e.update(d,n,1)}function l(c,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=f[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Om(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===Rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==li&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qn&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function Bm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ki,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{const y=r?0:n,_=y*4;let x=m.clippingState||null;l.value=x,x=f(p,u,_,d);for(let T=0;T!==_;++T)x[T]=e[T];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Hm(i){let t=new WeakMap;function e(o,a){return a===Ga?o.mapping=Fs:a===Wa&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ga||a===Wa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new eu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Cs=4,qc=[.125,.215,.35,.446,.526,.582],ts=20,ma=new $l,Yc=new ae;let ga=null,va=0,xa=0,_a=!1;const $i=(1+Math.sqrt(5))/2,Ss=1/$i,jc=[new I(-$i,Ss,0),new I($i,Ss,0),new I(-Ss,0,$i),new I(Ss,0,$i),new I(0,$i,-Ss),new I(0,$i,Ss),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Vm=new I;class Zc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Vm}=r;ga=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ga,va,xa),this._renderer.xr.enabled=_a,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ga=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Rr,format:Gn,colorSpace:ks,depthBuffer:!1},s=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gm(r)),this._blurMaterial=Wm(r,t,e)}return s}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,ma)}_sceneToCubeUV(t,e,n,s,r){const l=new Tn(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Yc),h.toneMapping=Ui,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new ti({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new se(new Si,v);let m=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,m=!0):(v.color.copy(Yc),m=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[_]));const T=this._cubeSize;no(s,x*T,_>2?T:0,T,T),h.setRenderTarget(s),m&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Fs||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;no(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ma)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jc[(s-r-1)%jc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new se(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ts-1),v=r/p,g=isFinite(r)?1+Math.floor(f*v):ts;g>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ts}`);const m=[];let y=0;for(let A=0;A<ts;++A){const L=A/v,M=Math.exp(-L*L/2);m.push(M),A===0?y+=M:A<g&&(y+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;const x=this._sizeLods[s],T=3*x*(s>_-Cs?s-_+Cs:0),b=4*(this._cubeSize-x);no(e,T,b,3*x,2*x),l.setRenderTarget(e),l.render(h,ma)}}function Gm(i){const t=[],e=[],n=[];let s=i;const r=i-Cs+1+qc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Cs?l=qc[o-i+Cs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),_=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let b=0;b<d;b++){const A=b%3*2/3-1,L=b>2?0:-1,M=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(M,v*p*b),_.set(u,g*p*b);const S=[b,b,b,b,b,b];x.set(S,m*p*b)}const T=new Ie;T.setAttribute("position",new xn(y,v)),T.setAttribute("uv",new xn(_,g)),T.setAttribute("faceIndex",new xn(x,m)),t.push(T),s>Cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(i,t,e){const n=new ki(i,t,e);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wm(i,t,e){const n=new Float32Array(ts),s=new I(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Kc(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function $c(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function Xm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ga||l===Wa,f=l===Fs||l===zs;if(c||f){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Zc(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Zc(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ym(i,t,e,n){const s={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(h){const u=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const T=y[_+0],b=y[_+1],A=y[_+2];u.push(T,b,b,A,A,T)}}else if(p!==void 0){const y=p.array;v=p.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const T=_+0,b=_+1,A=_+2;u.push(T,b,b,A,A,T)}}else return;const g=new(qh(u)?Jh:Zh)(u,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function jm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function f(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function h(u,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Zm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jm(i,t,e){const n=new WeakMap,s=new Re;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let S=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let T=a.attributes.position.count*x,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*b*4*h),L=new Yh(A,T,b,h);L.type=Qn,L.needsUpdate=!0;const M=x*4;for(let P=0;P<h;P++){const F=m[P],V=y[P],H=_[P],U=T*b*4*P;for(let G=0;G<F.count;G++){const W=G*M;p===!0&&(s.fromBufferAttribute(F,G),A[U+W+0]=s.x,A[U+W+1]=s.y,A[U+W+2]=s.z,A[U+W+3]=0),v===!0&&(s.fromBufferAttribute(V,G),A[U+W+4]=s.x,A[U+W+5]=s.y,A[U+W+6]=s.z,A[U+W+7]=0),g===!0&&(s.fromBufferAttribute(H,G),A[U+W+8]=s.x,A[U+W+9]=s.y,A[U+W+10]=s.z,A[U+W+11]=H.itemSize===4?s.w:1)}}u={count:h,texture:L,size:new gt(T,b)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Km(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const xu=new vn,Qc=new Yl(1,1),_u=new Yh,yu=new Zf,Mu=new tu,th=[],eh=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function Xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function No(i,t){let e=eh[t];e===void 0&&(e=new Int32Array(t),eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),Qe(e,n)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,n))return;ih.set(n),i.uniformMatrix3fv(this.addr,!1,ih),Qe(e,n)}}function sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,n))return;nh.set(n),i.uniformMatrix4fv(this.addr,!1,nh),Qe(e,n)}}function rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qc.compareFunction=Xh,r=Qc):r=xu,e.setTexture2D(t||r,s)}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yu,s)}function mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Mu,s)}function gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_u,s)}function vg(i){switch(i){case 5126:return $m;case 35664:return Qm;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function xg(i,t){i.uniform1fv(this.addr,t)}function _g(i,t){const e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function yg(i,t){const e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Mg(i,t){const e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function wg(i,t){const e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sg(i,t){const e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bg(i,t){const e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Eg(i,t){i.uniform1iv(this.addr,t)}function Tg(i,t){i.uniform2iv(this.addr,t)}function Ag(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Rg(i,t){i.uniform1uiv(this.addr,t)}function Pg(i,t){i.uniform2uiv(this.addr,t)}function Lg(i,t){i.uniform3uiv(this.addr,t)}function Dg(i,t){i.uniform4uiv(this.addr,t)}function Ig(i,t,e){const n=this.cache,s=t.length,r=No(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xu,r[o])}function Ug(i,t,e){const n=this.cache,s=t.length,r=No(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yu,r[o])}function Ng(i,t,e){const n=this.cache,s=t.length,r=No(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mu,r[o])}function Fg(i,t,e){const n=this.cache,s=t.length,r=No(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_u,r[o])}function zg(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return yg;case 35666:return Mg;case 35674:return wg;case 35675:return Sg;case 35676:return bg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}class kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}}class Og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}}class Bg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ya=/(\w+)(\])?(\[|\.)?/g;function rh(i,t){i.seq.push(t),i.map[t.id]=t}function Hg(i,t,e){const n=i.name,s=n.length;for(ya.lastIndex=0;;){const r=ya.exec(n),o=ya.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rh(e,c===void 0?new kg(a,i,t):new Og(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Bg(a),rh(e,h)),e=h}}}class po{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Hg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function oh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vg=37297;let Gg=0;function Wg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ah=new fe;function Xg(i){ye._getMatrix(ah,ye.workingColorSpace,i);const t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case vo:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wg(i.getShaderSource(t),a)}else return r}function qg(i,t){const e=Xg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yg(i,t){let e;switch(t){case lf:e="Linear";break;case cf:e="Reinhard";break;case hf:e="Cineon";break;case uf:e="ACESFilmic";break;case df:e="AgX";break;case pf:e="Neutral";break;case ff:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const io=new I;function jg(){ye.getLuminanceCoefficients(io);const i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function Jg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ir(i){return i!==""}function ch(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace($g,t1)}const Qg=new Map;function t1(i,t){let e=de[t];if(e===void 0){const n=Qg.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}const e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(i){return i.replace(e1,n1)}function n1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function i1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function s1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case zs:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zs&&(t="ENVMAP_MODE_REFRACTION"),t}function o1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ao:t="ENVMAP_BLENDING_MULTIPLY";break;case of:t="ENVMAP_BLENDING_MIX";break;case af:t="ENVMAP_BLENDING_ADD";break}return t}function a1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function l1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=i1(e),c=s1(e),f=r1(e),h=o1(e),u=a1(e),d=Zg(e),p=Jg(r),v=s.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ir).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ir).join(`
`),m.length>0&&(m+=`
`)):(g=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),m=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?de.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),o=El(o),o=ch(o,e),o=hh(o,e),a=El(a),a=ch(a,e),a=hh(a,e),o=uh(o),a=uh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=y+g+o,x=y+m+a,T=oh(s,s.VERTEX_SHADER,_),b=oh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(b)||"",U=F.trim(),G=V.trim(),W=H.trim();let X=!0,ot=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,b);else{const nt=lh(s,T,"vertex"),wt=lh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+nt+`
`+wt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(G===""||W==="")&&(ot=!1);ot&&(P.diagnostics={runnable:X,programLog:U,vertexShader:{log:G,prefix:g},fragmentShader:{log:W,prefix:m}})}s.deleteShader(T),s.deleteShader(b),L=new po(s,v),M=Kg(s,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Vg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}let c1=0;class h1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new u1(t),e.set(t,n)),n}}class u1{constructor(t){this.id=c1++,this.code=t,this.usedTimes=0}}function f1(i,t,e,n,s,r,o){const a=new Wl,l=new h1,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,P,F,V){const H=F.fog,U=V.geometry,G=M.isMeshStandardMaterial?F.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),X=W&&W.mapping===Co?W.image.height:null,ot=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const nt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,wt=nt!==void 0?nt.length:0;let kt=0;U.morphAttributes.position!==void 0&&(kt=1),U.morphAttributes.normal!==void 0&&(kt=2),U.morphAttributes.color!==void 0&&(kt=3);let Wt,Zt,te,Y;if(ot){const le=ri[ot];Wt=le.vertexShader,Zt=le.fragmentShader}else Wt=M.vertexShader,Zt=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);const st=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Ct=V.isInstancedMesh===!0,Nt=V.isBatchedMesh===!0,Tt=!!M.map,ge=!!M.matcap,D=!!W,ct=!!M.aoMap,K=!!M.lightMap,tt=!!M.bumpMap,Q=!!M.normalMap,St=!!M.displacementMap,at=!!M.emissiveMap,dt=!!M.metalnessMap,Bt=!!M.roughnessMap,Yt=M.anisotropy>0,C=M.clearcoat>0,w=M.dispersion>0,O=M.iridescence>0,$=M.sheen>0,ft=M.transmission>0,et=Yt&&!!M.anisotropyMap,Rt=C&&!!M.clearcoatMap,vt=C&&!!M.clearcoatNormalMap,Ft=C&&!!M.clearcoatRoughnessMap,Ut=O&&!!M.iridescenceMap,ht=O&&!!M.iridescenceThicknessMap,At=$&&!!M.sheenColorMap,Xt=$&&!!M.sheenRoughnessMap,_t=!!M.specularMap,yt=!!M.specularColorMap,Vt=!!M.specularIntensityMap,N=ft&&!!M.transmissionMap,pt=ft&&!!M.thicknessMap,mt=!!M.gradientMap,zt=!!M.alphaMap,xt=M.alphaTest>0,rt=!!M.alphaHash,Ht=!!M.extensions;let qt=Ui;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(qt=i.toneMapping);const he={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:Wt,fragmentShader:Zt,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&V._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&V.instanceColor!==null,instancingMorph:Ct&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ks,alphaToCoverage:!!M.alphaToCoverage,map:Tt,matcap:ge,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:X,aoMap:ct,lightMap:K,bumpMap:tt,normalMap:Q,displacementMap:u&&St,emissiveMap:at,normalMapObjectSpace:Q&&M.normalMapType===xf,normalMapTangentSpace:Q&&M.normalMapType===Ro,metalnessMap:dt,roughnessMap:Bt,anisotropy:Yt,anisotropyMap:et,clearcoat:C,clearcoatMap:Rt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Ft,dispersion:w,iridescence:O,iridescenceMap:Ut,iridescenceThicknessMap:ht,sheen:$,sheenColorMap:At,sheenRoughnessMap:Xt,specularMap:_t,specularColorMap:yt,specularIntensityMap:Vt,transmission:ft,transmissionMap:N,thicknessMap:pt,gradientMap:mt,opaque:M.transparent===!1&&M.blending===Rs&&M.alphaToCoverage===!1,alphaMap:zt,alphaTest:xt,alphaHash:rt,combine:M.combine,mapUv:Tt&&v(M.map.channel),aoMapUv:ct&&v(M.aoMap.channel),lightMapUv:K&&v(M.lightMap.channel),bumpMapUv:tt&&v(M.bumpMap.channel),normalMapUv:Q&&v(M.normalMap.channel),displacementMapUv:St&&v(M.displacementMap.channel),emissiveMapUv:at&&v(M.emissiveMap.channel),metalnessMapUv:dt&&v(M.metalnessMap.channel),roughnessMapUv:Bt&&v(M.roughnessMap.channel),anisotropyMapUv:et&&v(M.anisotropyMap.channel),clearcoatMapUv:Rt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:vt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:At&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&v(M.sheenRoughnessMap.channel),specularMapUv:_t&&v(M.specularMap.channel),specularColorMapUv:yt&&v(M.specularColorMap.channel),specularIntensityMapUv:Vt&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:pt&&v(M.thicknessMap.channel),alphaMapUv:zt&&v(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Q||Yt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!U.attributes.uv&&(Tt||zt),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Et,skinning:V.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:kt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Tt&&M.map.isVideoTexture===!0&&ye.getTransfer(M.map.colorSpace)===Ce,decodeVideoTextureEmissive:at&&M.emissiveMap.isVideoTexture===!0&&ye.getTransfer(M.emissiveMap.colorSpace)===Ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Oe,flipSided:M.side===gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ht&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&M.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(S,M),_(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const S=p[M.type];let P;if(S){const F=ri[S];P=ld.clone(F.uniforms)}else P=M.uniforms;return P}function T(M,S){let P;for(let F=0,V=f.length;F<V;F++){const H=f[F];if(H.cacheKey===S){P=H,++P.usedTimes;break}}return P===void 0&&(P=new l1(i,S,M,r),f.push(P)),P}function b(M){if(--M.usedTimes===0){const S=f.indexOf(M);f[S]=f[f.length-1],f.pop(),M.destroy()}}function A(M){l.remove(M)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:f,dispose:L}}function d1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ph(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,u,d,p,v,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function a(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,u){e.length>1&&e.sort(h||p1),n.length>1&&n.sort(u||dh),s.length>1&&s.sort(u||dh)}function f(){for(let h=t,u=i.length;h<u;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function m1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ph,i.set(n,[o])):s>=r.length?(o=new ph,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function g1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new ae};break;case"SpotLight":e={position:new I,direction:new I,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function v1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let x1=0;function _1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y1(i){const t=new g1,e=v1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new ve,o=new ve;function a(c){let f=0,h=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,_=0,x=0,T=0,b=0,A=0;c.sort(_1);for(let M=0,S=c.length;M<S;M++){const P=c[M],F=P.color,V=P.intensity,H=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=F.r*V,h+=F.g*V,u+=F.b*V;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],V);A++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,X=e.get(P);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=G,d++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(F).multiplyScalar(V),G.distance=H,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;const W=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,W.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[v]=W.matrix,P.castShadow){const X=e.get(P);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=U,x++}v++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(F).multiplyScalar(V),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=G,g++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const W=P.shadow,X=e.get(P);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=P.shadow.matrix,_++}n.point[p]=G,p++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(V),G.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==d||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==y||L.numPointShadows!==_||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,L.directionalLength=d,L.pointLength=p,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=y,L.numPointShadows=_,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=A,n.version=x1++)}function l(c,f){let h=0,u=0,d=0,p=0,v=0;const g=f.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const _=c[m];if(_.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function mh(i){const t=new y1(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function M1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new mh(i),t.set(s,[a])):r>=o.length?(a=new mh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S1=`uniform sampler2D shadow_pass;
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
}`;function b1(i,t,e){let n=new ql;const s=new gt,r=new gt,o=new Re,a=new jd({depthPacking:vf}),l=new Zd,c={},f=e.maxTextureSize,h={[Fi]:gn,[gn]:Fi,[Oe]:Oe},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:w1,fragmentShader:S1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ie;p.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let m=this.type;this.render=function(b,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ii),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=m!==xi&&this.type===xi,H=m===xi&&this.type!==xi;for(let U=0,G=b.length;U<G;U++){const W=b[U],X=W.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ot=X.getFrameExtents();if(s.multiply(ot),r.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ot.x),s.x=r.x*ot.x,X.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ot.y),s.y=r.y*ot.y,X.mapSize.y=r.y)),X.map===null||V===!0||H===!0){const wt=this.type!==xi?{minFilter:Nn,magFilter:Nn}:{};X.map!==null&&X.map.dispose(),X.map=new ki(s.x,s.y,wt),X.map.texture.name=W.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const nt=X.getViewportCount();for(let wt=0;wt<nt;wt++){const kt=X.getViewport(wt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),F.viewport(o),X.updateMatrices(W,wt),n=X.getFrustum(),x(A,L,X.camera,W,this.type)}X.isPointLightShadow!==!0&&this.type===xi&&y(X,L),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,S,P)};function y(b,A){const L=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ki(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,L,u,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,L,d,v,null)}function _(b,A,L,M){let S=null;const P=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)S=P;else if(S=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=S.uuid,V=A.uuid;let H=c[F];H===void 0&&(H={},c[F]=H);let U=H[V];U===void 0&&(U=S.clone(),H[V]=U,A.addEventListener("dispose",T)),S=U}if(S.visible=A.visible,S.wireframe=A.wireframe,M===xi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=i.properties.get(S);F.light=L}return S}function x(b,A,L,M,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===xi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);const V=t.update(b),H=b.material;if(Array.isArray(H)){const U=V.groups;for(let G=0,W=U.length;G<W;G++){const X=U[G],ot=H[X.materialIndex];if(ot&&ot.visible){const nt=_(b,ot,M,S);b.onBeforeShadow(i,b,A,L,V,nt,X),i.renderBufferDirect(L,null,V,nt,b,X),b.onAfterShadow(i,b,A,L,V,nt,X)}}}else if(H.visible){const U=_(b,H,M,S);b.onBeforeShadow(i,b,A,L,V,U,null),i.renderBufferDirect(L,null,V,U,b,null),b.onAfterShadow(i,b,A,L,V,U,null)}}const F=b.children;for(let V=0,H=F.length;V<H;V++)x(F[V],A,L,M,S)}function T(b){b.target.removeEventListener("dispose",T);for(const L in c){const M=c[L],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const E1={[Fa]:za,[ka]:Ha,[Oa]:Va,[Ns]:Ba,[za]:Fa,[Ha]:ka,[Va]:Oa,[Ba]:Ns};function T1(i,t){function e(){let N=!1;const pt=new Re;let mt=null;const zt=new Re(0,0,0,0);return{setMask:function(xt){mt!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),mt=xt)},setLocked:function(xt){N=xt},setClear:function(xt,rt,Ht,qt,he){he===!0&&(xt*=qt,rt*=qt,Ht*=qt),pt.set(xt,rt,Ht,qt),zt.equals(pt)===!1&&(i.clearColor(xt,rt,Ht,qt),zt.copy(pt))},reset:function(){N=!1,mt=null,zt.set(-1,0,0,0)}}}function n(){let N=!1,pt=!1,mt=null,zt=null,xt=null;return{setReversed:function(rt){if(pt!==rt){const Ht=t.get("EXT_clip_control");rt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),pt=rt;const qt=xt;xt=null,this.setClear(qt)}},getReversed:function(){return pt},setTest:function(rt){rt?st(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(rt){mt!==rt&&!N&&(i.depthMask(rt),mt=rt)},setFunc:function(rt){if(pt&&(rt=E1[rt]),zt!==rt){switch(rt){case Fa:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}zt=rt}},setLocked:function(rt){N=rt},setClear:function(rt){xt!==rt&&(pt&&(rt=1-rt),i.clearDepth(rt),xt=rt)},reset:function(){N=!1,mt=null,zt=null,xt=null,pt=!1}}}function s(){let N=!1,pt=null,mt=null,zt=null,xt=null,rt=null,Ht=null,qt=null,he=null;return{setTest:function(le){N||(le?st(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(le){pt!==le&&!N&&(i.stencilMask(le),pt=le)},setFunc:function(le,Me,Pe){(mt!==le||zt!==Me||xt!==Pe)&&(i.stencilFunc(le,Me,Pe),mt=le,zt=Me,xt=Pe)},setOp:function(le,Me,Pe){(rt!==le||Ht!==Me||qt!==Pe)&&(i.stencilOp(le,Me,Pe),rt=le,Ht=Me,qt=Pe)},setLocked:function(le){N=le},setClear:function(le){he!==le&&(i.clearStencil(le),he=le)},reset:function(){N=!1,pt=null,mt=null,zt=null,xt=null,rt=null,Ht=null,qt=null,he=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,T=null,b=null,A=new ae(0,0,0),L=0,M=!1,S=null,P=null,F=null,V=null,H=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,W=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=W>=1):X.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=W>=2);let ot=null,nt={};const wt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Wt=new Re().fromArray(wt),Zt=new Re().fromArray(kt);function te(N,pt,mt,zt){const xt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(N,rt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<mt;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,zt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(pt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return rt}const Y={};Y[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Ns),tt(!1),Q(oc),st(i.CULL_FACE),ct(Ii);function st(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Et(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Ct(N,pt){return h[N]!==pt?(i.bindFramebuffer(N,pt),h[N]=pt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Nt(N,pt){let mt=d,zt=!1;if(N){mt=u.get(pt),mt===void 0&&(mt=[],u.set(pt,mt));const xt=N.textures;if(mt.length!==xt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Ht=xt.length;rt<Ht;rt++)mt[rt]=i.COLOR_ATTACHMENT0+rt;mt.length=xt.length,zt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,zt=!0);zt&&i.drawBuffers(mt)}function Tt(N){return p!==N?(i.useProgram(N),p=N,!0):!1}const ge={[Qi]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};ge[Wu]=i.MIN,ge[Xu]=i.MAX;const D={[qu]:i.ZERO,[Yu]:i.ONE,[ju]:i.SRC_COLOR,[Ua]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[$u]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[Na]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(N,pt,mt,zt,xt,rt,Ht,qt,he,le){if(N===Ii){v===!0&&(Et(i.BLEND),v=!1);return}if(v===!1&&(st(i.BLEND),v=!0),N!==Hu){if(N!==g||le!==M){if((m!==Qi||x!==Qi)&&(i.blendEquation(i.FUNC_ADD),m=Qi,x=Qi),le)switch(N){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wn:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,T=null,b=null,A.set(0,0,0),L=0,g=N,M=le}return}xt=xt||pt,rt=rt||mt,Ht=Ht||zt,(pt!==m||xt!==x)&&(i.blendEquationSeparate(ge[pt],ge[xt]),m=pt,x=xt),(mt!==y||zt!==_||rt!==T||Ht!==b)&&(i.blendFuncSeparate(D[mt],D[zt],D[rt],D[Ht]),y=mt,_=zt,T=rt,b=Ht),(qt.equals(A)===!1||he!==L)&&(i.blendColor(qt.r,qt.g,qt.b,he),A.copy(qt),L=he),g=N,M=!1}function K(N,pt){N.side===Oe?Et(i.CULL_FACE):st(i.CULL_FACE);let mt=N.side===gn;pt&&(mt=!mt),tt(mt),N.blending===Rs&&N.transparent===!1?ct(Ii):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const zt=N.stencilWrite;a.setTest(zt),zt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),at(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function Q(N){N!==ku?(st(i.CULL_FACE),N!==P&&(N===oc?i.cullFace(i.BACK):N===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),P=N}function St(N){N!==F&&(G&&i.lineWidth(N),F=N)}function at(N,pt,mt){N?(st(i.POLYGON_OFFSET_FILL),(V!==pt||H!==mt)&&(i.polygonOffset(pt,mt),V=pt,H=mt)):Et(i.POLYGON_OFFSET_FILL)}function dt(N){N?st(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Bt(N){N===void 0&&(N=i.TEXTURE0+U-1),ot!==N&&(i.activeTexture(N),ot=N)}function Yt(N,pt,mt){mt===void 0&&(ot===null?mt=i.TEXTURE0+U-1:mt=ot);let zt=nt[mt];zt===void 0&&(zt={type:void 0,texture:void 0},nt[mt]=zt),(zt.type!==N||zt.texture!==pt)&&(ot!==mt&&(i.activeTexture(mt),ot=mt),i.bindTexture(N,pt||Y[N]),zt.type=N,zt.texture=pt)}function C(){const N=nt[ot];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(N){Wt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Wt.copy(N))}function Xt(N){Zt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Zt.copy(N))}function _t(N,pt){let mt=c.get(pt);mt===void 0&&(mt=new WeakMap,c.set(pt,mt));let zt=mt.get(N);zt===void 0&&(zt=i.getUniformBlockIndex(pt,N.name),mt.set(N,zt))}function yt(N,pt){const zt=c.get(pt).get(N);l.get(pt)!==zt&&(i.uniformBlockBinding(pt,zt,N.__bindingPointIndex),l.set(pt,zt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ot=null,nt={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,T=null,b=null,A=new ae(0,0,0),L=0,M=!1,S=null,P=null,F=null,V=null,H=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Et,bindFramebuffer:Ct,drawBuffers:Nt,useProgram:Tt,setBlending:ct,setMaterial:K,setFlipSided:tt,setCullFace:Q,setLineWidth:St,setPolygonOffset:at,setScissorTest:dt,activeTexture:Bt,bindTexture:Yt,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:O,texImage2D:Ut,texImage3D:ht,updateUBOMapping:_t,uniformBlockBinding:yt,texStorage2D:vt,texStorage3D:Ft,texSubImage2D:$,texSubImage3D:ft,compressedTexSubImage2D:et,compressedTexSubImage3D:Rt,scissor:At,viewport:Xt,reset:Vt}}function A1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return d?new OffscreenCanvas(C,w):_o("canvas")}function v(C,w,O){let $=1;const ft=Yt(C);if((ft.width>O||ft.height>O)&&($=O/Math.max(ft.width,ft.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const et=Math.floor($*ft.width),Rt=Math.floor($*ft.height);h===void 0&&(h=p(et,Rt));const vt=w?p(et,Rt):h;return vt.width=et,vt.height=Rt,vt.getContext("2d").drawImage(C,0,0,et,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+et+"x"+Rt+")."),vt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,w,O,$,ft=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=w;if(w===i.RED&&(O===i.FLOAT&&(et=i.R32F),O===i.HALF_FLOAT&&(et=i.R16F),O===i.UNSIGNED_BYTE&&(et=i.R8)),w===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(et=i.R8UI),O===i.UNSIGNED_SHORT&&(et=i.R16UI),O===i.UNSIGNED_INT&&(et=i.R32UI),O===i.BYTE&&(et=i.R8I),O===i.SHORT&&(et=i.R16I),O===i.INT&&(et=i.R32I)),w===i.RG&&(O===i.FLOAT&&(et=i.RG32F),O===i.HALF_FLOAT&&(et=i.RG16F),O===i.UNSIGNED_BYTE&&(et=i.RG8)),w===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(et=i.RG8UI),O===i.UNSIGNED_SHORT&&(et=i.RG16UI),O===i.UNSIGNED_INT&&(et=i.RG32UI),O===i.BYTE&&(et=i.RG8I),O===i.SHORT&&(et=i.RG16I),O===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(et=i.RGB8UI),O===i.UNSIGNED_SHORT&&(et=i.RGB16UI),O===i.UNSIGNED_INT&&(et=i.RGB32UI),O===i.BYTE&&(et=i.RGB8I),O===i.SHORT&&(et=i.RGB16I),O===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),O===i.UNSIGNED_INT&&(et=i.RGBA32UI),O===i.BYTE&&(et=i.RGBA8I),O===i.SHORT&&(et=i.RGBA16I),O===i.INT&&(et=i.RGBA32I)),w===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){const Rt=ft?vo:ye.getTransfer($);O===i.FLOAT&&(et=i.RGBA32F),O===i.HALF_FLOAT&&(et=i.RGBA16F),O===i.UNSIGNED_BYTE&&(et=Rt===Ce?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(C,w){let O;return C?w===null||w===zi||w===vr?O=i.DEPTH24_STENCIL8:w===Qn?O=i.DEPTH32F_STENCIL8:w===gr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zi||w===vr?O=i.DEPTH_COMPONENT24:w===Qn?O=i.DEPTH_COMPONENT32F:w===gr&&(O=i.DEPTH_COMPONENT16),O}function T(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nn&&C.minFilter!==oi?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function b(C){const w=C.target;w.removeEventListener("dispose",b),L(w),w.isVideoTexture&&f.delete(w)}function A(C){const w=C.target;w.removeEventListener("dispose",A),S(w)}function L(C){const w=n.get(C);if(w.__webglInit===void 0)return;const O=C.source,$=u.get(O);if($){const ft=$[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&M(C),Object.keys($).length===0&&u.delete(O)}n.remove(C)}function M(C){const w=n.get(C);i.deleteTexture(w.__webglTexture);const O=C.source,$=u.get(O);delete $[w.__cacheKey],o.memory.textures--}function S(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let ft=0;ft<w.__webglFramebuffer[$].length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[$][ft]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const O=C.textures;for(let $=0,ft=O.length;$<ft;$++){const et=n.get(O[$]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(O[$])}n.remove(C)}let P=0;function F(){P=0}function V(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function H(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function U(C,w){const O=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,C,w);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+w)}function G(C,w){const O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Y(O,C,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+w)}function W(C,w){const O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){Y(O,C,w);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+w)}function X(C,w){const O=n.get(C);if(C.version>0&&O.__version!==C.version){st(O,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+w)}const ot={[Xa]:i.REPEAT,[es]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},nt={[Nn]:i.NEAREST,[mf]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Ho]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},wt={[_f]:i.NEVER,[Ef]:i.ALWAYS,[yf]:i.LESS,[Xh]:i.LEQUAL,[Mf]:i.EQUAL,[bf]:i.GEQUAL,[wf]:i.GREATER,[Sf]:i.NOTEQUAL};function kt(C,w){if(w.type===Qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===oi||w.magFilter===Ho||w.magFilter===Lr||w.magFilter===Di||w.minFilter===oi||w.minFilter===Ho||w.minFilter===Lr||w.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ot[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ot[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ot[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,nt[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,wt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==Lr&&w.minFilter!==Di||w.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Wt(C,w){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",b));const $=w.source;let ft=u.get($);ft===void 0&&(ft={},u.set($,ft));const et=H(w);if(et!==C.__cacheKey){ft[et]===void 0&&(ft[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ft[et].usedTimes++;const Rt=ft[C.__cacheKey];Rt!==void 0&&(ft[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(w)),C.__cacheKey=et,C.__webglTexture=ft[et].texture}return O}function Zt(C,w,O){return Math.floor(Math.floor(C/O)/w)}function te(C,w,O,$){const et=C.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,O,$,w.data);else{et.sort((ht,At)=>ht.start-At.start);let Rt=0;for(let ht=1;ht<et.length;ht++){const At=et[Rt],Xt=et[ht],_t=At.start+At.count,yt=Zt(Xt.start,w.width,4),Vt=Zt(At.start,w.width,4);Xt.start<=_t+1&&yt===Vt&&Zt(Xt.start+Xt.count-1,w.width,4)===yt?At.count=Math.max(At.count,Xt.start+Xt.count-At.start):(++Rt,et[Rt]=Xt)}et.length=Rt+1;const vt=i.getParameter(i.UNPACK_ROW_LENGTH),Ft=i.getParameter(i.UNPACK_SKIP_PIXELS),Ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ht=0,At=et.length;ht<At;ht++){const Xt=et[ht],_t=Math.floor(Xt.start/4),yt=Math.ceil(Xt.count/4),Vt=_t%w.width,N=Math.floor(_t/w.width),pt=yt,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Vt,N,pt,mt,O,$,w.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function Y(C,w,O){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);const ft=Wt(C,w),et=w.source;e.bindTexture($,C.__webglTexture,i.TEXTURE0+O);const Rt=n.get(et);if(et.version!==Rt.__version||ft===!0){e.activeTexture(i.TEXTURE0+O);const vt=ye.getPrimaries(ye.workingColorSpace),Ft=w.colorSpace===Pi?null:ye.getPrimaries(w.colorSpace),Ut=w.colorSpace===Pi||vt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let ht=v(w.image,!1,s.maxTextureSize);ht=Bt(w,ht);const At=r.convert(w.format,w.colorSpace),Xt=r.convert(w.type);let _t=_(w.internalFormat,At,Xt,w.colorSpace,w.isVideoTexture);kt($,w);let yt;const Vt=w.mipmaps,N=w.isVideoTexture!==!0,pt=Rt.__version===void 0||ft===!0,mt=et.dataReady,zt=T(w,ht);if(w.isDepthTexture)_t=x(w.format===_r,w.type),pt&&(N?e.texStorage2D(i.TEXTURE_2D,1,_t,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,_t,ht.width,ht.height,0,At,Xt,null));else if(w.isDataTexture)if(Vt.length>0){N&&pt&&e.texStorage2D(i.TEXTURE_2D,zt,_t,Vt[0].width,Vt[0].height);for(let xt=0,rt=Vt.length;xt<rt;xt++)yt=Vt[xt],N?mt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,yt.width,yt.height,At,Xt,yt.data):e.texImage2D(i.TEXTURE_2D,xt,_t,yt.width,yt.height,0,At,Xt,yt.data);w.generateMipmaps=!1}else N?(pt&&e.texStorage2D(i.TEXTURE_2D,zt,_t,ht.width,ht.height),mt&&te(w,ht,At,Xt)):e.texImage2D(i.TEXTURE_2D,0,_t,ht.width,ht.height,0,At,Xt,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,_t,Vt[0].width,Vt[0].height,ht.depth);for(let xt=0,rt=Vt.length;xt<rt;xt++)if(yt=Vt[xt],w.format!==Gn)if(At!==null)if(N){if(mt)if(w.layerUpdates.size>0){const Ht=Xc(yt.width,yt.height,w.format,w.type);for(const qt of w.layerUpdates){const he=yt.data.subarray(qt*Ht/yt.data.BYTES_PER_ELEMENT,(qt+1)*Ht/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,qt,yt.width,yt.height,1,At,he)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,yt.width,yt.height,ht.depth,At,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,_t,yt.width,yt.height,ht.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,yt.width,yt.height,ht.depth,At,Xt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,_t,yt.width,yt.height,ht.depth,0,At,Xt,yt.data)}else{N&&pt&&e.texStorage2D(i.TEXTURE_2D,zt,_t,Vt[0].width,Vt[0].height);for(let xt=0,rt=Vt.length;xt<rt;xt++)yt=Vt[xt],w.format!==Gn?At!==null?N?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,yt.width,yt.height,At,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,_t,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?mt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,yt.width,yt.height,At,Xt,yt.data):e.texImage2D(i.TEXTURE_2D,xt,_t,yt.width,yt.height,0,At,Xt,yt.data)}else if(w.isDataArrayTexture)if(N){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,_t,ht.width,ht.height,ht.depth),mt)if(w.layerUpdates.size>0){const xt=Xc(ht.width,ht.height,w.format,w.type);for(const rt of w.layerUpdates){const Ht=ht.data.subarray(rt*xt/ht.data.BYTES_PER_ELEMENT,(rt+1)*xt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ht.width,ht.height,1,At,Xt,Ht)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,At,Xt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,ht.width,ht.height,ht.depth,0,At,Xt,ht.data);else if(w.isData3DTexture)N?(pt&&e.texStorage3D(i.TEXTURE_3D,zt,_t,ht.width,ht.height,ht.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,At,Xt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,_t,ht.width,ht.height,ht.depth,0,At,Xt,ht.data);else if(w.isFramebufferTexture){if(pt)if(N)e.texStorage2D(i.TEXTURE_2D,zt,_t,ht.width,ht.height);else{let xt=ht.width,rt=ht.height;for(let Ht=0;Ht<zt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,_t,xt,rt,0,At,Xt,null),xt>>=1,rt>>=1}}else if(Vt.length>0){if(N&&pt){const xt=Yt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,zt,_t,xt.width,xt.height)}for(let xt=0,rt=Vt.length;xt<rt;xt++)yt=Vt[xt],N?mt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,At,Xt,yt):e.texImage2D(i.TEXTURE_2D,xt,_t,At,Xt,yt);w.generateMipmaps=!1}else if(N){if(pt){const xt=Yt(ht);e.texStorage2D(i.TEXTURE_2D,zt,_t,xt.width,xt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Xt,ht)}else e.texImage2D(i.TEXTURE_2D,0,_t,At,Xt,ht);g(w)&&m($),Rt.__version=et.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function st(C,w,O){if(w.image.length!==6)return;const $=Wt(C,w),ft=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);const et=n.get(ft);if(ft.version!==et.__version||$===!0){e.activeTexture(i.TEXTURE0+O);const Rt=ye.getPrimaries(ye.workingColorSpace),vt=w.colorSpace===Pi?null:ye.getPrimaries(w.colorSpace),Ft=w.colorSpace===Pi||Rt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const Ut=w.isCompressedTexture||w.image[0].isCompressedTexture,ht=w.image[0]&&w.image[0].isDataTexture,At=[];for(let rt=0;rt<6;rt++)!Ut&&!ht?At[rt]=v(w.image[rt],!0,s.maxCubemapSize):At[rt]=ht?w.image[rt].image:w.image[rt],At[rt]=Bt(w,At[rt]);const Xt=At[0],_t=r.convert(w.format,w.colorSpace),yt=r.convert(w.type),Vt=_(w.internalFormat,_t,yt,w.colorSpace),N=w.isVideoTexture!==!0,pt=et.__version===void 0||$===!0,mt=ft.dataReady;let zt=T(w,Xt);kt(i.TEXTURE_CUBE_MAP,w);let xt;if(Ut){N&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Vt,Xt.width,Xt.height);for(let rt=0;rt<6;rt++){xt=At[rt].mipmaps;for(let Ht=0;Ht<xt.length;Ht++){const qt=xt[Ht];w.format!==Gn?_t!==null?N?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ht,0,0,qt.width,qt.height,_t,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ht,Vt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ht,0,0,qt.width,qt.height,_t,yt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ht,Vt,qt.width,qt.height,0,_t,yt,qt.data)}}}else{if(xt=w.mipmaps,N&&pt){xt.length>0&&zt++;const rt=Yt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Vt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ht){N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At[rt].width,At[rt].height,_t,yt,At[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Vt,At[rt].width,At[rt].height,0,_t,yt,At[rt].data);for(let Ht=0;Ht<xt.length;Ht++){const he=xt[Ht].image[rt].image;N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ht+1,0,0,he.width,he.height,_t,yt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ht+1,Vt,he.width,he.height,0,_t,yt,he.data)}}else{N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,_t,yt,At[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Vt,_t,yt,At[rt]);for(let Ht=0;Ht<xt.length;Ht++){const qt=xt[Ht];N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ht+1,0,0,_t,yt,qt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ht+1,Vt,_t,yt,qt.image[rt])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),et.__version=ft.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Et(C,w,O,$,ft,et){const Rt=r.convert(O.format,O.colorSpace),vt=r.convert(O.type),Ft=_(O.internalFormat,Rt,vt,O.colorSpace),Ut=n.get(w),ht=n.get(O);if(ht.__renderTarget=w,!Ut.__hasExternalTextures){const At=Math.max(1,w.width>>et),Xt=Math.max(1,w.height>>et);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,et,Ft,At,Xt,w.depth,0,Rt,vt,null):e.texImage2D(ft,et,Ft,At,Xt,0,Rt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),at(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ft,ht.__webglTexture,0,St(w)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ft,ht.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(C,w,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const $=w.depthTexture,ft=$&&$.isDepthTexture?$.type:null,et=x(w.stencilBuffer,ft),Rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=St(w);at(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,et,w.width,w.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,C)}else{const $=w.textures;for(let ft=0;ft<$.length;ft++){const et=$[ft],Rt=r.convert(et.format,et.colorSpace),vt=r.convert(et.type),Ft=_(et.internalFormat,Rt,vt,et.colorSpace),Ut=St(w);O&&at(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Ft,w.width,w.height):at(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,Ft,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);const ft=$.__webglTexture,et=St(w);if(w.depthTexture.format===xr)at(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(w.depthTexture.format===_r)at(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Tt(C){const w=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",ft)};$.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=$}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const $=C.texture.mipmaps;$&&$.length>0?Nt(w.__webglFramebuffer[0],C):Nt(w.__webglFramebuffer,C)}else if(O){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),Ct(w.__webglDepthbuffer[$],C,!1);else{const ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,et)}}else{const $=C.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ct(w.__webglDepthbuffer,C,!1);else{const ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(C,w,O){const $=n.get(C);w!==void 0&&Et($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Tt(C)}function D(C){const w=C.texture,O=n.get(C),$=n.get(w);C.addEventListener("dispose",A);const ft=C.textures,et=C.isWebGLCubeRenderTarget===!0,Rt=ft.length>1;if(Rt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,o.memory.textures++),et){O.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[vt]=[];for(let Ft=0;Ft<w.mipmaps.length;Ft++)O.__webglFramebuffer[vt][Ft]=i.createFramebuffer()}else O.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let vt=0;vt<w.mipmaps.length;vt++)O.__webglFramebuffer[vt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let vt=0,Ft=ft.length;vt<Ft;vt++){const Ut=n.get(ft[vt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&at(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let vt=0;vt<ft.length;vt++){const Ft=ft[vt];O.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[vt]);const Ut=r.convert(Ft.format,Ft.colorSpace),ht=r.convert(Ft.type),At=_(Ft.internalFormat,Ut,ht,Ft.colorSpace,C.isXRRenderTarget===!0),Xt=St(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,At,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,O.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),kt(i.TEXTURE_CUBE_MAP,w);for(let vt=0;vt<6;vt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)Et(O.__webglFramebuffer[vt][Ft],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ft);else Et(O.__webglFramebuffer[vt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let vt=0,Ft=ft.length;vt<Ft;vt++){const Ut=ft[vt],ht=n.get(Ut);let At=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(At=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,ht.__webglTexture),kt(At,Ut),Et(O.__webglFramebuffer,C,Ut,i.COLOR_ATTACHMENT0+vt,At,0),g(Ut)&&m(At)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,$.__webglTexture),kt(vt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)Et(O.__webglFramebuffer[Ft],C,w,i.COLOR_ATTACHMENT0,vt,Ft);else Et(O.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,vt,0);g(w)&&m(vt),e.unbindTexture()}C.depthBuffer&&Tt(C)}function ct(C){const w=C.textures;for(let O=0,$=w.length;O<$;O++){const ft=w[O];if(g(ft)){const et=y(C),Rt=n.get(ft).__webglTexture;e.bindTexture(et,Rt),m(et),e.unbindTexture()}}}const K=[],tt=[];function Q(C){if(C.samples>0){if(at(C)===!1){const w=C.textures,O=C.width,$=C.height;let ft=i.COLOR_BUFFER_BIT;const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(C),vt=w.length>1;if(vt)for(let Ut=0;Ut<w.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Ft=C.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ut=0;Ut<w.length;Ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ut]);const ht=n.get(w[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,O,$,0,0,O,$,ft,i.NEAREST),l===!0&&(K.length=0,tt.length=0,K.push(i.COLOR_ATTACHMENT0+Ut),C.depthBuffer&&C.resolveDepthBuffer===!1&&(K.push(et),tt.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Ut=0;Ut<w.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ut]);const ht=n.get(w[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function St(C){return Math.min(s.maxSamples,C.samples)}function at(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(C){const w=o.render.frame;f.get(C)!==w&&(f.set(C,w),C.update())}function Bt(C,w){const O=C.colorSpace,$=C.format,ft=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==ks&&O!==Pi&&(ye.getTransfer(O)===Ce?($!==Gn||ft!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=X,this.rebindTextures=ge,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=at}function C1(i,t){function e(n,s=Pi){let r;const o=ye.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===Rr)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===Gn)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===Wh)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===ja||n===Za||n===Ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===$a||n===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===$a)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===xl||n===_l||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`;class L1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new su(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new be({vertexShader:R1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D1 extends Gs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new L1,m={},y=e.getContextAttributes();let _=null,x=null;const T=[],b=[],A=new gt;let L=null;const M=new Tn;M.viewport=new Re;const S=new Tn;S.viewport=new Re;const P=[M,S],F=new $d;let V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=T[Y];return st===void 0&&(st=new la,T[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=T[Y];return st===void 0&&(st=new la,T[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=T[Y];return st===void 0&&(st=new la,T[Y]=st),st.getHandSpace()};function U(Y){const st=b.indexOf(Y.inputSource);if(st===-1)return;const Et=T[st];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,c||o),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<T.length;Y++){const st=b[Y];st!==null&&(b[Y]=null,T[Y].disconnect(st))}V=null,H=null,g.reset();for(const Y in m)delete m[Y];t.setRenderTarget(_),d=null,u=null,h=null,s=null,x=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ct=null,Nt=null;y.depth&&(Nt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?_r:xr,Ct=y.stencil?vr:zi);const Tt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ki(u.textureWidth,u.textureHeight,{format:Gn,type:li,depthTexture:new Yl(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ki(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Y){for(let st=0;st<Y.removed.length;st++){const Et=Y.removed[st],Ct=b.indexOf(Et);Ct>=0&&(b[Ct]=null,T[Ct].disconnect(Et))}for(let st=0;st<Y.added.length;st++){const Et=Y.added[st];let Ct=b.indexOf(Et);if(Ct===-1){for(let Tt=0;Tt<T.length;Tt++)if(Tt>=b.length){b.push(Et),Ct=Tt;break}else if(b[Tt]===null){b[Tt]=Et,Ct=Tt;break}if(Ct===-1)break}const Nt=T[Ct];Nt&&Nt.connect(Et)}}const X=new I,ot=new I;function nt(Y,st,Et){X.setFromMatrixPosition(st.matrixWorld),ot.setFromMatrixPosition(Et.matrixWorld);const Ct=X.distanceTo(ot),Nt=st.projectionMatrix.elements,Tt=Et.projectionMatrix.elements,ge=Nt[14]/(Nt[10]-1),D=Nt[14]/(Nt[10]+1),ct=(Nt[9]+1)/Nt[5],K=(Nt[9]-1)/Nt[5],tt=(Nt[8]-1)/Nt[0],Q=(Tt[8]+1)/Tt[0],St=ge*tt,at=ge*Q,dt=Ct/(-tt+Q),Bt=dt*-tt;if(st.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Bt),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Nt[10]===-1)Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Yt=ge+dt,C=D+dt,w=St-Bt,O=at+(Ct-Bt),$=ct*D/C*Yt,ft=K*D/C*Yt;Y.projectionMatrix.makePerspective(w,O,$,ft,Yt,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function wt(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let st=Y.near,Et=Y.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),F.near=S.near=M.near=st,F.far=S.far=M.far=Et,(V!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,H=F.far),F.layers.mask=Y.layers.mask|6,M.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const Ct=Y.parent,Nt=F.cameras;wt(F,Ct);for(let Tt=0;Tt<Nt.length;Tt++)wt(Nt[Tt],Ct);Nt.length===2?nt(F,M,S):F.projectionMatrix.copy(M.projectionMatrix),kt(Y,F,Ct)};function kt(Y,st,Et){Et===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=yr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return m[Y]};let Wt=null;function Zt(Y,st){if(f=st.getViewerPose(c||o),p=st,f!==null){const Et=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Ct=!1;Et.length!==F.cameras.length&&(F.cameras.length=0,Ct=!0);for(let D=0;D<Et.length;D++){const ct=Et[D];let K=null;if(d!==null)K=d.getViewport(ct);else{const Q=h.getViewSubImage(u,ct);K=Q.viewport,D===0&&(t.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(x))}let tt=P[D];tt===void 0&&(tt=new Tn,tt.layers.enable(D),tt.viewport=new Re,P[D]=tt),tt.matrix.fromArray(ct.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ct.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(K.x,K.y,K.width,K.height),D===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ct===!0&&F.cameras.push(tt)}const Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const D=h.getDepthInformation(Et[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Nt&&Nt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<Et.length;D++){const ct=Et[D].camera;if(ct){let K=m[ct];K||(K=new su,m[ct]=K);const tt=h.getCameraImage(ct);K.sourceTexture=tt}}}}for(let Et=0;Et<T.length;Et++){const Ct=b[Et],Nt=T[Et];Ct!==null&&Nt!==void 0&&Nt.update(Ct,st,c||o)}Wt&&Wt(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}const te=new vu;te.setAnimationLoop(Zt),this.setAnimationLoop=function(Y){Wt=Y},this.dispose=function(){}}}const Yi=new bn,I1=new ve;function U1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Kh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Yi.copy(x),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),g.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(Yi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(p(y),x=f(y),s[y.id]=x,y.addEventListener("dispose",g));const T=_.program;n.updateUBOMapping(y,T);const b=t.render.frame;r[y.id]!==b&&(u(y),r[y.id]=b)}function f(y){const _=h();y.__bindingPointIndex=_;const x=i.createBuffer(),T=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=s[y.id],x=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,A=x.length;b<A;b++){const L=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,S=L.length;M<S;M++){const P=L[M];if(d(P,b,M,T)===!0){const F=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let U=0;U<V.length;U++){const G=V[U],W=v(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,F+H,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,H),H+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,T){const b=y.value,A=_+"_"+x;if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:T[A]=b.clone(),!0;{const L=T[A];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return T[A]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function p(y){const _=y.uniforms;let x=0;const T=16;for(let A=0,L=_.length;A<L;A++){const M=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,P=M.length;S<P;S++){const F=M[S],V=Array.isArray(F.value)?F.value:[F.value];for(let H=0,U=V.length;H<U;H++){const G=V[H],W=v(G),X=x%T,ot=X%W.boundary,nt=X+ot;x+=ot,nt!==0&&T-nt<W.storage&&(x+=T-nt),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=W.storage}}}const b=x%T;return b>0&&(x+=T-b),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class F1{constructor(t={}){const{canvas:e=Vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Dn;let b=0,A=0,L=null,M=-1,S=null;const P=new Re,F=new Re;let V=null;const H=new ae(0);let U=0,G=e.width,W=e.height,X=1,ot=null,nt=null;const wt=new Re(0,0,G,W),kt=new Re(0,0,G,W);let Wt=!1;const Zt=new ql;let te=!1,Y=!1;const st=new ve,Et=new I,Ct=new Re,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function ge(){return L===null?X:1}let D=n;function ct(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ul}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),D===null){const z="webgl2";if(D=ct(z,E),D===null)throw ct(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let K,tt,Q,St,at,dt,Bt,Yt,C,w,O,$,ft,et,Rt,vt,Ft,Ut,ht,At,Xt,_t,yt,Vt;function N(){K=new qm(D),K.init(),_t=new C1(D,K),tt=new Om(D,K,t,_t),Q=new T1(D,K),tt.reversedDepthBuffer&&u&&Q.buffers.depth.setReversed(!0),St=new Zm(D),at=new d1,dt=new A1(D,K,Q,at,tt,_t,St),Bt=new Hm(x),Yt=new Xm(x),C=new ep(D),yt=new zm(D,C),w=new Ym(D,C,St,yt),O=new Km(D,w,C,St),ht=new Jm(D,tt,dt),vt=new Bm(at),$=new f1(x,Bt,Yt,K,tt,yt,vt),ft=new U1(x,at),et=new m1,Rt=new M1(K),Ut=new Fm(x,Bt,Yt,Q,O,d,l),Ft=new b1(x,O,tt),Vt=new N1(D,St,tt,Q),At=new km(D,K,St),Xt=new jm(D,K,St),St.programs=$.programs,x.capabilities=tt,x.extensions=K,x.properties=at,x.renderLists=et,x.shadowMap=Ft,x.state=Q,x.info=St}N();const pt=new D1(x,D);this.xr=pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=K.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=K.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(G,W,!1))},this.getSize=function(E){return E.set(G,W)},this.setSize=function(E,z,Z=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,W=z,e.width=Math.floor(E*X),e.height=Math.floor(z*X),Z===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(G*X,W*X).floor()},this.setDrawingBufferSize=function(E,z,Z){G=E,W=z,X=Z,e.width=Math.floor(E*Z),e.height=Math.floor(z*Z),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(wt)},this.setViewport=function(E,z,Z,J){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,z,Z,J),Q.viewport(P.copy(wt).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(kt)},this.setScissor=function(E,z,Z,J){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,z,Z,J),Q.scissor(F.copy(kt).multiplyScalar(X).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(E){Q.setScissorTest(Wt=E)},this.setOpaqueSort=function(E){ot=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Z=!0){let J=0;if(E){let k=!1;if(L!==null){const Mt=L.texture.format;k=Mt===Hl||Mt===Bl||Mt===Ol}if(k){const Mt=L.texture.type,bt=Mt===li||Mt===zi||Mt===gr||Mt===vr||Mt===Fl||Mt===zl,Lt=Ut.getClearColor(),Dt=Ut.getClearAlpha(),Jt=Lt.r,Qt=Lt.g,Kt=Lt.b;bt?(p[0]=Jt,p[1]=Qt,p[2]=Kt,p[3]=Dt,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=Jt,v[1]=Qt,v[2]=Kt,v[3]=Dt,D.clearBufferiv(D.COLOR,0,v))}else J|=D.COLOR_BUFFER_BIT}z&&(J|=D.DEPTH_BUFFER_BIT),Z&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ut.dispose(),et.dispose(),Rt.dispose(),at.dispose(),Bt.dispose(),Yt.dispose(),O.dispose(),yt.dispose(),Vt.dispose(),$.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Pe),pt.removeEventListener("sessionend",cn),He.stop()};function mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=St.autoReset,z=Ft.enabled,Z=Ft.autoUpdate,J=Ft.needsUpdate,k=Ft.type;N(),St.autoReset=E,Ft.enabled=z,Ft.autoUpdate=Z,Ft.needsUpdate=J,Ft.type=k}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function rt(E){const z=E.target;z.removeEventListener("dispose",rt),Ht(z)}function Ht(E){qt(E),at.remove(E)}function qt(E){const z=at.get(E).programs;z!==void 0&&(z.forEach(function(Z){$.releaseProgram(Z)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Z,J,k,Mt){z===null&&(z=Nt);const bt=k.isMesh&&k.matrixWorld.determinant()<0,Lt=hn(E,z,Z,J,k);Q.setMaterial(J,bt);let Dt=Z.index,Jt=1;if(J.wireframe===!0){if(Dt=w.getWireframeAttribute(Z),Dt===void 0)return;Jt=2}const Qt=Z.drawRange,Kt=Z.attributes.position;let ee=Qt.start*Jt,_e=(Qt.start+Qt.count)*Jt;Mt!==null&&(ee=Math.max(ee,Mt.start*Jt),_e=Math.min(_e,(Mt.start+Mt.count)*Jt)),Dt!==null?(ee=Math.max(ee,0),_e=Math.min(_e,Dt.count)):Kt!=null&&(ee=Math.max(ee,0),_e=Math.min(_e,Kt.count));const Ue=_e-ee;if(Ue<0||Ue===1/0)return;yt.setup(k,J,Lt,Z,Dt);let xe,Ee=At;if(Dt!==null&&(xe=C.get(Dt),Ee=Xt,Ee.setIndex(xe)),k.isMesh)J.wireframe===!0?(Q.setLineWidth(J.wireframeLinewidth*ge()),Ee.setMode(D.LINES)):Ee.setMode(D.TRIANGLES);else if(k.isLine){let $t=J.linewidth;$t===void 0&&($t=1),Q.setLineWidth($t*ge()),k.isLineSegments?Ee.setMode(D.LINES):k.isLineLoop?Ee.setMode(D.LINE_LOOP):Ee.setMode(D.LINE_STRIP)}else k.isPoints?Ee.setMode(D.POINTS):k.isSprite&&Ee.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Ee.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const $t=k._multiDrawStarts,Le=k._multiDrawCounts,ue=k._multiDrawCount,Ne=Dt?C.get(Dt).bytesPerElement:1,_n=at.get(J).currentProgram.getUniforms();for(let yn=0;yn<ue;yn++)_n.setValue(D,"_gl_DrawID",yn),Ee.render($t[yn]/Ne,Le[yn])}else if(k.isInstancedMesh)Ee.renderInstances(ee,Ue,k.count);else if(Z.isInstancedBufferGeometry){const $t=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Le=Math.min(Z.instanceCount,$t);Ee.renderInstances(ee,Ue,Le)}else Ee.render(ee,Ue)};function he(E,z,Z){E.transparent===!0&&E.side===Oe&&E.forceSinglePass===!1?(E.side=gn,E.needsUpdate=!0,Te(E,z,Z),E.side=Fi,E.needsUpdate=!0,Te(E,z,Z),E.side=Oe):Te(E,z,Z)}this.compile=function(E,z,Z=null){Z===null&&(Z=E),m=Rt.get(Z),m.init(z),_.push(m),Z.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),E!==Z&&E.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const J=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Mt=k.material;if(Mt)if(Array.isArray(Mt))for(let bt=0;bt<Mt.length;bt++){const Lt=Mt[bt];he(Lt,Z,k),J.add(Lt)}else he(Mt,Z,k),J.add(Mt)}),m=_.pop(),J},this.compileAsync=function(E,z,Z=null){const J=this.compile(E,z,Z);return new Promise(k=>{function Mt(){if(J.forEach(function(bt){at.get(bt).currentProgram.isReady()&&J.delete(bt)}),J.size===0){k(E);return}setTimeout(Mt,10)}K.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let le=null;function Me(E){le&&le(E)}function Pe(){He.stop()}function cn(){He.start()}const He=new vu;He.setAnimationLoop(Me),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(E){le=E,pt.setAnimationLoop(E),E===null?He.stop():He.start()},pt.addEventListener("sessionstart",Pe),pt.addEventListener("sessionend",cn),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(z),z=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,z,L),m=Rt.get(E,_.length),m.init(z),_.push(m),st.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Zt.setFromProjectionMatrix(st,ai,z.reversedDepth),Y=this.localClippingEnabled,te=vt.init(this.clippingPlanes,Y),g=et.get(E,y.length),g.init(),y.push(g),pt.enabled===!0&&pt.isPresenting===!0){const Mt=x.xr.getDepthSensingMesh();Mt!==null&&B(Mt,z,-1/0,x.sortObjects)}B(E,z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ot,nt),Tt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Tt&&Ut.addToRenderList(g,E),this.info.render.frame++,te===!0&&vt.beginShadows();const Z=m.state.shadowsArray;Ft.render(Z,E,z),te===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=g.opaque,k=g.transmissive;if(m.setupLights(),z.isArrayCamera){const Mt=z.cameras;if(k.length>0)for(let bt=0,Lt=Mt.length;bt<Lt;bt++){const Dt=Mt[bt];Ot(J,k,E,Dt)}Tt&&Ut.render(E);for(let bt=0,Lt=Mt.length;bt<Lt;bt++){const Dt=Mt[bt];lt(g,E,Dt,Dt.viewport)}}else k.length>0&&Ot(J,k,E,z),Tt&&Ut.render(E),lt(g,E,z);L!==null&&A===0&&(dt.updateMultisampleRenderTarget(L),dt.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(x,E,z),yt.resetDefaultState(),M=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],te===!0&&vt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function B(E,z,Z,J){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Zt.intersectsSprite(E)){J&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(st);const bt=O.update(E),Lt=E.material;Lt.visible&&g.push(E,bt,Lt,Z,Ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Zt.intersectsObject(E))){const bt=O.update(E),Lt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ct.copy(bt.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4(st)),Array.isArray(Lt)){const Dt=bt.groups;for(let Jt=0,Qt=Dt.length;Jt<Qt;Jt++){const Kt=Dt[Jt],ee=Lt[Kt.materialIndex];ee&&ee.visible&&g.push(E,bt,ee,Z,Ct.z,Kt)}}else Lt.visible&&g.push(E,bt,Lt,Z,Ct.z,null)}}const Mt=E.children;for(let bt=0,Lt=Mt.length;bt<Lt;bt++)B(Mt[bt],z,Z,J)}function lt(E,z,Z,J){const k=E.opaque,Mt=E.transmissive,bt=E.transparent;m.setupLightsView(Z),te===!0&&vt.setGlobalState(x.clippingPlanes,Z),J&&Q.viewport(P.copy(J)),k.length>0&&jt(k,z,Z),Mt.length>0&&jt(Mt,z,Z),bt.length>0&&jt(bt,z,Z),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Ot(E,z,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new ki(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Rr:li,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const Mt=m.state.transmissionRenderTarget[J.id],bt=J.viewport||P;Mt.setSize(bt.z*x.transmissionResolutionScale,bt.w*x.transmissionResolutionScale);const Lt=x.getRenderTarget(),Dt=x.getActiveCubeFace(),Jt=x.getActiveMipmapLevel();x.setRenderTarget(Mt),x.getClearColor(H),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),Tt&&Ut.render(Z);const Qt=x.toneMapping;x.toneMapping=Ui;const Kt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),te===!0&&vt.setGlobalState(x.clippingPlanes,J),jt(E,Z,J),dt.updateMultisampleRenderTarget(Mt),dt.updateRenderTargetMipmap(Mt),K.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let _e=0,Ue=z.length;_e<Ue;_e++){const xe=z[_e],Ee=xe.object,$t=xe.geometry,Le=xe.material,ue=xe.group;if(Le.side===Oe&&Ee.layers.test(J.layers)){const Ne=Le.side;Le.side=gn,Le.needsUpdate=!0,oe(Ee,Z,J,$t,Le,ue),Le.side=Ne,Le.needsUpdate=!0,ee=!0}}ee===!0&&(dt.updateMultisampleRenderTarget(Mt),dt.updateRenderTargetMipmap(Mt))}x.setRenderTarget(Lt,Dt,Jt),x.setClearColor(H,U),Kt!==void 0&&(J.viewport=Kt),x.toneMapping=Qt}function jt(E,z,Z){const J=z.isScene===!0?z.overrideMaterial:null;for(let k=0,Mt=E.length;k<Mt;k++){const bt=E[k],Lt=bt.object,Dt=bt.geometry,Jt=bt.group;let Qt=bt.material;Qt.allowOverride===!0&&J!==null&&(Qt=J),Lt.layers.test(Z.layers)&&oe(Lt,z,Z,Dt,Qt,Jt)}}function oe(E,z,Z,J,k,Mt){E.onBeforeRender(x,z,Z,J,k,Mt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(x,z,Z,J,E,Mt),k.transparent===!0&&k.side===Oe&&k.forceSinglePass===!1?(k.side=gn,k.needsUpdate=!0,x.renderBufferDirect(Z,z,J,k,E,Mt),k.side=Fi,k.needsUpdate=!0,x.renderBufferDirect(Z,z,J,k,E,Mt),k.side=Oe):x.renderBufferDirect(Z,z,J,k,E,Mt),E.onAfterRender(x,z,Z,J,k,Mt)}function Te(E,z,Z){z.isScene!==!0&&(z=Nt);const J=at.get(E),k=m.state.lights,Mt=m.state.shadowsArray,bt=k.state.version,Lt=$.getParameters(E,k.state,Mt,z,Z),Dt=$.getProgramCacheKey(Lt);let Jt=J.programs;J.environment=E.isMeshStandardMaterial?z.environment:null,J.fog=z.fog,J.envMap=(E.isMeshStandardMaterial?Yt:Bt).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Jt===void 0&&(E.addEventListener("dispose",rt),Jt=new Map,J.programs=Jt);let Qt=Jt.get(Dt);if(Qt!==void 0){if(J.currentProgram===Qt&&J.lightsStateVersion===bt)return Ve(E,Lt),Qt}else Lt.uniforms=$.getUniforms(E),E.onBeforeCompile(Lt,x),Qt=$.acquireProgram(Lt,Dt),Jt.set(Dt,Qt),J.uniforms=Lt.uniforms;const Kt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Kt.clippingPlanes=vt.uniform),Ve(E,Lt),J.needsLights=Je(E),J.lightsStateVersion=bt,J.needsLights&&(Kt.ambientLightColor.value=k.state.ambient,Kt.lightProbe.value=k.state.probe,Kt.directionalLights.value=k.state.directional,Kt.directionalLightShadows.value=k.state.directionalShadow,Kt.spotLights.value=k.state.spot,Kt.spotLightShadows.value=k.state.spotShadow,Kt.rectAreaLights.value=k.state.rectArea,Kt.ltc_1.value=k.state.rectAreaLTC1,Kt.ltc_2.value=k.state.rectAreaLTC2,Kt.pointLights.value=k.state.point,Kt.pointLightShadows.value=k.state.pointShadow,Kt.hemisphereLights.value=k.state.hemi,Kt.directionalShadowMap.value=k.state.directionalShadowMap,Kt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Kt.spotShadowMap.value=k.state.spotShadowMap,Kt.spotLightMatrix.value=k.state.spotLightMatrix,Kt.spotLightMap.value=k.state.spotLightMap,Kt.pointShadowMap.value=k.state.pointShadowMap,Kt.pointShadowMatrix.value=k.state.pointShadowMatrix),J.currentProgram=Qt,J.uniformsList=null,Qt}function Fn(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=po.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Ve(E,z){const Z=at.get(E);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function hn(E,z,Z,J,k){z.isScene!==!0&&(z=Nt),dt.resetTextureUnits();const Mt=z.fog,bt=J.isMeshStandardMaterial?z.environment:null,Lt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ks,Dt=(J.isMeshStandardMaterial?Yt:Bt).get(J.envMap||bt),Jt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Qt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Kt=!!Z.morphAttributes.position,ee=!!Z.morphAttributes.normal,_e=!!Z.morphAttributes.color;let Ue=Ui;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ue=x.toneMapping);const xe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ee=xe!==void 0?xe.length:0,$t=at.get(J),Le=m.state.lights;if(te===!0&&(Y===!0||E!==S)){const Pt=E===S&&J.id===M;vt.setState(J,E,Pt)}let ue=!1;J.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Le.state.version||$t.outputColorSpace!==Lt||k.isBatchedMesh&&$t.batching===!1||!k.isBatchedMesh&&$t.batching===!0||k.isBatchedMesh&&$t.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&$t.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&$t.instancing===!1||!k.isInstancedMesh&&$t.instancing===!0||k.isSkinnedMesh&&$t.skinning===!1||!k.isSkinnedMesh&&$t.skinning===!0||k.isInstancedMesh&&$t.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&$t.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&$t.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&$t.instancingMorph===!1&&k.morphTexture!==null||$t.envMap!==Dt||J.fog===!0&&$t.fog!==Mt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==vt.numPlanes||$t.numIntersection!==vt.numIntersection)||$t.vertexAlphas!==Jt||$t.vertexTangents!==Qt||$t.morphTargets!==Kt||$t.morphNormals!==ee||$t.morphColors!==_e||$t.toneMapping!==Ue||$t.morphTargetsCount!==Ee)&&(ue=!0):(ue=!0,$t.__version=J.version);let Ne=$t.currentProgram;ue===!0&&(Ne=Te(J,z,k));let _n=!1,yn=!1,hi=!1;const R=Ne.getUniforms(),q=$t.uniforms;if(Q.useProgram(Ne.program)&&(_n=!0,yn=!0,hi=!0),J.id!==M&&(M=J.id,yn=!0),_n||S!==E){Q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),R.setValue(D,"projectionMatrix",E.projectionMatrix),R.setValue(D,"viewMatrix",E.matrixWorldInverse);const ie=R.map.cameraPosition;ie!==void 0&&ie.setValue(D,Et.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&R.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&R.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,yn=!0,hi=!0)}if(k.isSkinnedMesh){R.setOptional(D,k,"bindMatrix"),R.setOptional(D,k,"bindMatrixInverse");const Pt=k.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),R.setValue(D,"boneTexture",Pt.boneTexture,dt))}k.isBatchedMesh&&(R.setOptional(D,k,"batchingTexture"),R.setValue(D,"batchingTexture",k._matricesTexture,dt),R.setOptional(D,k,"batchingIdTexture"),R.setValue(D,"batchingIdTexture",k._indirectTexture,dt),R.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&R.setValue(D,"batchingColorTexture",k._colorsTexture,dt));const ut=Z.morphAttributes;if((ut.position!==void 0||ut.normal!==void 0||ut.color!==void 0)&&ht.update(k,Z,Ne),(yn||$t.receiveShadow!==k.receiveShadow)&&($t.receiveShadow=k.receiveShadow,R.setValue(D,"receiveShadow",k.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(q.envMap.value=Dt,q.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&z.environment!==null&&(q.envMapIntensity.value=z.environmentIntensity),yn&&(R.setValue(D,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&ii(q,hi),Mt&&J.fog===!0&&ft.refreshFogUniforms(q,Mt),ft.refreshMaterialUniforms(q,J,X,W,m.state.transmissionRenderTarget[E.id]),po.upload(D,Fn($t),q,dt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(po.upload(D,Fn($t),q,dt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&R.setValue(D,"center",k.center),R.setValue(D,"modelViewMatrix",k.modelViewMatrix),R.setValue(D,"normalMatrix",k.normalMatrix),R.setValue(D,"modelMatrix",k.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Pt=J.uniformsGroups;for(let ie=0,Fe=Pt.length;ie<Fe;ie++){const qe=Pt[ie];Vt.update(qe,Ne),Vt.bind(qe,Ne)}}return Ne}function ii(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Je(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,z,Z){const J=at.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),at.get(E.texture).__webglTexture=z,at.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const Z=at.get(E);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0};const qn=D.createFramebuffer();this.setRenderTarget=function(E,z=0,Z=0){L=E,b=z,A=Z;let J=!0,k=null,Mt=!1,bt=!1;if(E){const Dt=at.get(E);if(Dt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Dt.__webglFramebuffer===void 0)dt.setupRenderTarget(E);else if(Dt.__hasExternalTextures)dt.rebindTextures(E,at.get(E.texture).__webglTexture,at.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Kt=E.depthTexture;if(Dt.__boundDepthTexture!==Kt){if(Kt!==null&&at.has(Kt)&&(E.width!==Kt.image.width||E.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(E)}}const Jt=E.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(bt=!0);const Qt=at.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qt[z])?k=Qt[z][Z]:k=Qt[z],Mt=!0):E.samples>0&&dt.useMultisampledRTT(E)===!1?k=at.get(E).__webglMultisampledFramebuffer:Array.isArray(Qt)?k=Qt[Z]:k=Qt,P.copy(E.viewport),F.copy(E.scissor),V=E.scissorTest}else P.copy(wt).multiplyScalar(X).floor(),F.copy(kt).multiplyScalar(X).floor(),V=Wt;if(Z!==0&&(k=qn),Q.bindFramebuffer(D.FRAMEBUFFER,k)&&J&&Q.drawBuffers(E,k),Q.viewport(P),Q.scissor(F),Q.setScissorTest(V),Mt){const Dt=at.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Dt.__webglTexture,Z)}else if(bt){const Dt=z;for(let Jt=0;Jt<E.textures.length;Jt++){const Qt=at.get(E.textures[Jt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Jt,Qt.__webglTexture,Z,Dt)}}else if(E!==null&&Z!==0){const Dt=at.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(E,z,Z,J,k,Mt,bt,Lt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=at.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Dt=Dt[bt]),Dt){Q.bindFramebuffer(D.FRAMEBUFFER,Dt);try{const Jt=E.textures[Lt],Qt=Jt.format,Kt=Jt.type;if(!tt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-J&&Z>=0&&Z<=E.height-k&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt),D.readPixels(z,Z,J,k,_t.convert(Qt),_t.convert(Kt),Mt))}finally{const Jt=L!==null?at.get(L).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(E,z,Z,J,k,Mt,bt,Lt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=at.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Dt=Dt[bt]),Dt)if(z>=0&&z<=E.width-J&&Z>=0&&Z<=E.height-k){Q.bindFramebuffer(D.FRAMEBUFFER,Dt);const Jt=E.textures[Lt],Qt=Jt.format,Kt=Jt.type;if(!tt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.bufferData(D.PIXEL_PACK_BUFFER,Mt.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt),D.readPixels(z,Z,J,k,_t.convert(Qt),_t.convert(Kt),0);const _e=L!==null?at.get(L).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,_e);const Ue=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gf(D,Ue,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Mt),D.deleteBuffer(ee),D.deleteSync(Ue),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Z=0){const J=Math.pow(2,-Z),k=Math.floor(E.image.width*J),Mt=Math.floor(E.image.height*J),bt=z!==null?z.x:0,Lt=z!==null?z.y:0;dt.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,bt,Lt,k,Mt),Q.unbindTexture()};const Ae=D.createFramebuffer(),tn=D.createFramebuffer();this.copyTextureToTexture=function(E,z,Z=null,J=null,k=0,Mt=null){Mt===null&&(k!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=k,k=0):Mt=0);let bt,Lt,Dt,Jt,Qt,Kt,ee,_e,Ue;const xe=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(Z!==null)bt=Z.max.x-Z.min.x,Lt=Z.max.y-Z.min.y,Dt=Z.isBox3?Z.max.z-Z.min.z:1,Jt=Z.min.x,Qt=Z.min.y,Kt=Z.isBox3?Z.min.z:0;else{const ut=Math.pow(2,-k);bt=Math.floor(xe.width*ut),Lt=Math.floor(xe.height*ut),E.isDataArrayTexture?Dt=xe.depth:E.isData3DTexture?Dt=Math.floor(xe.depth*ut):Dt=1,Jt=0,Qt=0,Kt=0}J!==null?(ee=J.x,_e=J.y,Ue=J.z):(ee=0,_e=0,Ue=0);const Ee=_t.convert(z.format),$t=_t.convert(z.type);let Le;z.isData3DTexture?(dt.setTexture3D(z,0),Le=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(dt.setTexture2DArray(z,0),Le=D.TEXTURE_2D_ARRAY):(dt.setTexture2D(z,0),Le=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const ue=D.getParameter(D.UNPACK_ROW_LENGTH),Ne=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_n=D.getParameter(D.UNPACK_SKIP_PIXELS),yn=D.getParameter(D.UNPACK_SKIP_ROWS),hi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Jt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Kt);const R=E.isDataArrayTexture||E.isData3DTexture,q=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const ut=at.get(E),Pt=at.get(z),ie=at.get(ut.__renderTarget),Fe=at.get(Pt.__renderTarget);Q.bindFramebuffer(D.READ_FRAMEBUFFER,ie.__webglFramebuffer),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let qe=0;qe<Dt;qe++)R&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(E).__webglTexture,k,Kt+qe),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,at.get(z).__webglTexture,Mt,Ue+qe)),D.blitFramebuffer(Jt,Qt,bt,Lt,ee,_e,bt,Lt,D.DEPTH_BUFFER_BIT,D.NEAREST);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||at.has(E)){const ut=at.get(E),Pt=at.get(z);Q.bindFramebuffer(D.READ_FRAMEBUFFER,Ae),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,tn);for(let ie=0;ie<Dt;ie++)R?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ut.__webglTexture,k,Kt+ie):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ut.__webglTexture,k),q?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.__webglTexture,Mt,Ue+ie):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pt.__webglTexture,Mt),k!==0?D.blitFramebuffer(Jt,Qt,bt,Lt,ee,_e,bt,Lt,D.COLOR_BUFFER_BIT,D.NEAREST):q?D.copyTexSubImage3D(Le,Mt,ee,_e,Ue+ie,Jt,Qt,bt,Lt):D.copyTexSubImage2D(Le,Mt,ee,_e,Jt,Qt,bt,Lt);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else q?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Le,Mt,ee,_e,Ue,bt,Lt,Dt,Ee,$t,xe.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Le,Mt,ee,_e,Ue,bt,Lt,Dt,Ee,xe.data):D.texSubImage3D(Le,Mt,ee,_e,Ue,bt,Lt,Dt,Ee,$t,xe):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Mt,ee,_e,bt,Lt,Ee,$t,xe.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Mt,ee,_e,xe.width,xe.height,Ee,xe.data):D.texSubImage2D(D.TEXTURE_2D,Mt,ee,_e,bt,Lt,Ee,$t,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ne),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_n),D.pixelStorei(D.UNPACK_SKIP_ROWS,yn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,hi),Mt===0&&z.generateMipmaps&&D.generateMipmap(Le),Q.unbindTexture()},this.initRenderTarget=function(E){at.get(E).__webglFramebuffer===void 0&&dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?dt.setTextureCube(E,0):E.isData3DTexture?dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?dt.setTexture2DArray(E,0):dt.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){b=0,A=0,L=null,Q.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}const wu="https://christmas-nocturne.github.io/",Tl=wu,z1=["to","message","from"],k1=[24,96,24];function Su(i){const t=new URLSearchParams;return z1.forEach((e,n)=>t.set(e,i[n])),t}function bu(i){return i.length===3&&i.every((t,e)=>t.length<=k1[e]&&!/[\uD800-\uDFFF]/u.test(t))}function Eu(i){if(!bu(i))throw Error("请检查字数或不完整的表情。");const t=i.join(""),e=new TextEncoder().encode(t),n=e.length>t.length*2,s=new Uint8Array(4+(n?t.length*2:e.length));if(s.set([n?2:1,...i.map(r=>r.length)]),n)for(let r=0;r<t.length;r++){const o=t.charCodeAt(r);s[4+2*r]=o&255,s[5+2*r]=o>>8}else s.set(e,4);return"#g="+btoa(String.fromCharCode(...s)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function Al(i){const t=new URLSearchParams,e=new URLSearchParams(i.slice(1));if(e.has("winter"))return new URLSearchParams({winter:""});if(!e.has("g"))return e;const n=e.get("g");if(!/^[\w-]{6,390}$/.test(n))return t;try{const s=Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),h=>h.charCodeAt(0)),[r,o,a,l]=s;if(r!==1&&r!==2)return t;const c=new TextDecoder(r===2?"utf-16le":"utf-8",{fatal:!0,ignoreBOM:!0}).decode(s.subarray(4));if(o+a+l!==c.length)return t;const f=[c.slice(0,o),c.slice(o,o+a),c.slice(o+a)];return bu(f)&&Eu(f)===i?Su(f):t}catch{return t}}function O1(i,t=globalThis.location?.origin){const e=Eu(i),n="#"+Su(i).toString();return t+"/"===Tl?Tl+(e.length<n.length?e:n):wu+n}function B1(i,t){const e=document.getElementById("menu"),n=document.getElementById("wish"),s=new Ls,r=new $l(-1,1,1,-1,.1,10);r.position.z=4;const o=new gt(1,1),a={value:0},l=new be({uniforms:{world:{value:i},sky:{value:t},size:{value:o},clock:a},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 st,screen;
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
   }`}),c=new se(new Ke,l);c.frustumCulled=!1,s.add(c);let f,h=!0;const u=new ResizeObserver(()=>{h=!0});return u.observe(e),u.observe(n),window.addEventListener("resize",()=>{h=!0}),(d,p)=>{const v=e.open&&e.classList.contains("crystal")?e:!n.hidden&&!document.body.classList.contains("miracle")?n:void 0;if(!v){f=void 0;return}if(v!==f||h){f=v,h=!1;const g=v.getBoundingClientRect(),m=innerWidth,y=innerHeight;o.set(g.width,g.height),c.scale.set(2*g.width/m,2*g.height/y,1),c.position.set((g.left+g.right)/m-1,1-(g.top+g.bottom)/y,0)}a.value=p,d.autoClear=!1,d.render(s,r),d.autoClear=!0}}const j=I,pe=ae,we=Math.PI*2,De=(i,t,e)=>new j(Math.sin(i)*t,e,Math.cos(i)*t),Se=i=>Math.min(1,Math.max(0,i));class as{positions=[];colors=[];indices=[];point(t,e){return this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.positions.length/3-1}triangle(t,e,n,s){this.indices.push(this.point(t,s),this.point(e,s),this.point(n,s))}geometry(){const t=new Ie;return t.setAttribute("position",new re(this.positions,3)),t.setAttribute("color",new re(this.colors,3)),t.setIndex(this.indices),t.computeVertexNormals(),t}}class Bn{items=[];colors=[];put(t,e,n,s=new mn){this.items.push(new ve().compose(t,s,e)),this.colors.push(n)}rod(t,e,n,s){const r=e.clone().sub(t);this.put(t.clone().lerp(e,.5),new j(n,r.length(),n),s,new mn().setFromUnitVectors(new j(0,1,0),r.normalize()))}mesh(t,e){const n=new Lo(t,e,this.items.length);return this.items.forEach((s,r)=>{n.setMatrixAt(r,s),n.setColorAt(r,this.colors[r])}),n}}class H1{room=new Ls;camera=new Tn(32,1,.01,20);turntable=new ze;wash={value:0};pointer;yaw=0;tilt=0;size=0;near=!1;radius=1;amount=0;portrait=!1;anchors=new gt;bounds=new ei;note=document.getElementById("note");item;copies=new Map;get active(){return!!this.item}get info(){return this.active?{x:this.anchors.x,y:this.anchors.y,r:this.size,turn:this.yaw}:null}constructor(t){const e=new wo(16769970,2.1),n=new wo(10014463,2.7);e.position.set(-2,4,3),n.position.set(2,1,-1),this.room.add(e,n,new pu(16773855,9537452,1.44),this.turntable);const s=new se(new Ke(2,2),new be({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{amount:this.wash},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}",fragmentShader:`varying vec2 p;uniform float amount;
    void main(){
     float edge=smoothstep(.04,1.31,length(p));
     gl_FragColor=vec4(mix(vec3(.061,.118,.227),vec3(.017,.039,.101),edge),amount*(.68+.135*edge));
    }`}));s.frustumCulled=!1,s.renderOrder=-100,this.background.add(s);const r=o=>{!this.active||this.pointer||(t.setPointerCapture(o.pointerId),this.pointer={id:o.pointerId,x:o.clientX,y:o.clientY})};t.addEventListener("pointerdown",r),t.addEventListener("pointermove",o=>{!this.active||this.pointer?.id!==o.pointerId||(this.rotate((o.clientX-this.pointer.x)*.009,(o.clientY-this.pointer.y)*.008),this.pointer.x=o.clientX,this.pointer.y=o.clientY)}),t.addEventListener("lostpointercapture",()=>this.pointer=void 0),window.addEventListener("keydown",o=>{!this.active||!o.key.startsWith("Arrow")||(this.rotate(o.key==="ArrowLeft"?-.08:o.key==="ArrowRight"?.08:0,o.key==="ArrowDown"?.065:o.key==="ArrowUp"?-.065:0),o.preventDefault())})}background=new Ls;rotate(t,e){this.yaw=ne.clamp(this.yaw+t,-1.1,1.1),this.tilt=ne.clamp(this.tilt+e,-.59,.59)}open(t){this.item=t;const e=this.copies.get(t)??t.clone();this.copies.set(t,e),e.visible=!0,e.position.set(0,0,0),e.rotation.set(0,0,t.rotation.z),e.scale.setScalar(1),this.bounds.setFromObject(e,!0);const n=this.bounds.getCenter(new j);let s=0;const r=new j;e.traverse(o=>{if(!(o instanceof se))return;const a=o.geometry.attributes.position;for(let l=0;l<a.count;l++)s=Math.max(s,r.fromBufferAttribute(a,l).applyMatrix4(o.matrixWorld).distanceToSquared(n))}),this.radius=Math.sqrt(s),e.position.sub(n),this.turntable.add(e),this.near=!1,this.yaw=-.105,this.tilt=.05,document.body.classList.add("showpiece")}close(){this.item&&(this.turntable.clear(),this.item=void 0,this.pointer=void 0,document.body.classList.remove("showpiece"))}detail(){return this.near=!this.near,this.near}animate(t){this.amount=Se(t)}draw(t,e){if(!this.active||this.amount<=0)return;const n=e.clientWidth,s=e.clientHeight,r=this.note.getBoundingClientRect();this.portrait=n<=740&&s>n;const o=this.portrait?n:r.left,a=this.portrait?r.top:s,l=Math.min(o,a);this.size=l*(this.near?.402:this.portrait?.314:.263);const c=o*.5,f=a*.49;this.anchors.set(c,f);const h=this.camera;h.position.z=3.5,h.setViewOffset(n,s,n/2-c,s/2-f,n,s);const u=h.position.z,d=this.size*2*Math.tan(h.fov*Math.PI/360)/s,p=u*d/Math.sqrt(1+d*d);this.turntable.rotation.set(this.tilt,this.yaw,0,"YXZ"),this.turntable.scale.setScalar(p/this.radius*(.62+.38*this.amount)),this.turntable.position.y=-.42*(1-this.amount),this.wash.value=this.amount,t.autoClear=!1,t.clearDepth(),t.render(this.background,h),t.render(this.room,h),t.autoClear=!0}}const Ln=i=>document.getElementById(i),si=(i,t)=>pn(Ln(i),t);function V1(i,t,e){const n={move:["01　迈出一步",i?"推一下左下角的摇杆，松手就停。":"按住 W 向前走，松开就停。",i?"pad":"",i?"◎":"W"],look:["02　看看四周",i?"在空处用一根手指滑动。":"按住鼠标，在空处拖动。","","↔"],approach:["03　走近一点","选引路，沿星屑走向树下。","nearby","✧"],touch:["03　触碰",i?"轻触一件物品，或点下方亮起的按钮。":"点击附近的物品，或按 E。","interact","✧"],map:["04　选个去处","点「漫游」看看可以去哪里。","map","◇"],photo:["05　留下此刻","点「摄影」，试试推荐机位。","photo","▣"],spots:["05　选个角度","点「机位」，选一幅喜欢的风景。","spots","▣"],leave:["05　停在这里","可隐藏界面直接截屏。点「返回」继续。","leave","▣"],sound:["06　听一听","点右上角音符开启声音。","sound","♪"]};si("moveMark",i?"摇杆":"WASD"),si("moveLine",i?"左下角按住圆点，往想走的方向推。点「快走」加速。":"按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。"),si("lookMark",i?"单指":"拖动"),si("lookLine",i?"滑动看四周，双指张开放大。设置里可调方向与速度。":"鼠标拖动画面看四周，滚轮推近或拉远。"),si("pickMark",i?"轻触":"E"),si("pickLine",i?"走近后轻触物品，或点出现的按钮。":"靠近后点击物品，也可对准后按 E。");let s,r=0,o=0,a=0,l="";const c=Ln("coach");let f;function h(){l&&(document.body.classList.remove("coaching"),c.hidden=!0,f?.classList.remove("beckon"),l="")}function u(p=!1){if(s){s=void 0,h();try{localStorage.setItem("winter.preview.L.encounter",p?"done":"skipped")}catch{}p&&e()}}function d(){h(),s="move",r=o=a=0}return Ln("nearby").onclick=t,Ln("quiet").onclick=()=>u(!0),Ln("finishGuide").onclick=()=>u(),{start:d,stop:u,get active(){return!!s},look(p){s==="look"&&!c.hidden&&p>=.023&&a++},pick(){(s==="touch"||s==="approach")&&(s="map")},map(){s==="map"&&(s="photo")},camera(p){p&&s==="photo"?s="spots":!p&&(s==="leave"||s==="spots")&&(s="sound")},framed(){s==="spots"&&(s="leave")},update(p,v,g,m,y){if(!s)return;if(!g||m!==(s==="spots"||s==="leave")){h();return}if(s==="move"&&(r+=p*v)>.17&&(s="look"),s==="look"&&!c.hidden&&c.dataset.step==="look"&&(o+=p)>=5&&a>=2&&(s="approach"),(s==="approach"||s==="touch")&&(s=Ln("interact").hidden?"approach":"touch"),s==="sound"&&(y||Ln("sound").disabled)){u(!0);return}const[_,x,T,b]=n[s],A=s==="spots"&&!Ln("postcards").hidden?"postcards":T,L=s==="approach"&&!Ln("way").hidden,M=s+A+L;l!==M&&(h(),l=M,si("cueTitle",_),si("cueLine",L?i?"推摇杆沿星屑走，滑动看脚下。":"沿星屑按 W 往前走，拖动看脚下。":x),si("cueMark",b),Ln("cueHint").hidden=s!=="look",s==="look"&&si("cueHint","转动太快或太慢？可在右上角「设置」中调整灵敏度"),document.body.classList.add("coaching"),c.dataset.step=s,c.hidden=!1,Ln("nearby").hidden=s!=="approach"||L,Ln("quiet").hidden=s!=="sound",f=A?Ln(A):void 0,f?.classList.add("beckon"))}}}const G1="canvas,#tools,#title button,#film button,#camera button,#coach button,#postcards button,#lingerTools button";function Ma(i,t){return i instanceof Element&&!!i.closest(t)}function W1(i){for(const t of["selectstart","contextmenu","dragstart"])document.addEventListener(t,e=>{Ma(e.target,G1)&&(e.preventDefault(),t==="contextmenu"&&Ma(e.target,"canvas,#pad")&&i())},!0);document.addEventListener("touchcancel",t=>{Ma(t.target,"canvas,#pad")&&i()},{capture:!0,passive:!0})}function Tu(i,t){try{return i.setPointerCapture(t),i.hasPointerCapture(t)}catch{return!1}}function Cl(i,t){try{i.hasPointerCapture(t)&&i.releasePointerCapture(t)}catch{}}const sr=[{place:1,seconds:5.8,from:[-.9,2.64,23.85],to:[.39,2.1,19.14],focus:[1.46,2.07,14],end:[.58,3.96,0],lens:[45,59],bow:.22},{place:2,seconds:5.1,from:[-7.48,2.31,11.33],to:[-10.73,1.76,9.94],focus:[-9.88,1.55,6.1],end:[-10.03,1.79,5.98],lens:[37,58],bow:-.21},{place:4,seconds:6.1,from:[8.58,3.18,15.62],to:[11.21,2.3,12.44],focus:[10.89,2.72,4.32],end:[10.67,2.19,5.93],lens:[40,73],bow:.17},{place:3,seconds:5.1,from:[9.43,3.89,21.62],to:[7.69,3.86,21.25],focus:[8.08,3.8,17.65],end:[7.99,4.31,17.5],lens:[36,56],bow:.12},{place:3,seconds:6.3,from:[5.17,4.13,15.94],to:[5.73,4.54,15.35],focus:[.29,4.84,0],end:[-2,13.92,0],lens:[49,63],bow:.09},{place:0,seconds:5.3,from:[-1.8,1.38,3.91],to:[.84,2.65,3.65],focus:[-.43,1.31,1],end:[.21,3,1],lens:[33,47],bow:.23},{place:0,seconds:7.2,from:[2.9,2.19,9.86],to:[-.53,2.08,11.52],focus:[.05,3.28,0],end:[0,3.07,0],lens:[45,61],bow:.36}],X1=[["广场",6,.75],["木屋",2,.31],["望远镜",3,.52],["山丘",4,.38]];function gh(i,t,e){const{from:n,to:s,focus:r,end:o,lens:a,bow:l,place:c}=sr[i],f=t*t*(3-2*t),h=Math.sin(f*Math.PI),u=new I(...n).lerp(new I(...s),f);u.z+=h*l,u.y+=h*.09;const d=new I(...r).lerp(new I(...o),.5-.5*Math.cos(Math.PI*t)),p=Math.atan2(u.x-d.x,u.z-d.z),v=Math.atan2(d.y-u.y,Math.hypot(u.x-d.x,u.z-d.z))-(i===4?.106*ne.smoothstep(e,.55,1.1):0),g=ne.lerp(a[0],a[1],1-ne.smoothstep(e,.5,1.1));return{p:u,yaw:p,pitch:v,place:c,fov:g+ne.clamp((.46-e)*98,0,13)}}function Xe(i,t){const e=Math.hypot(i,t),n=Se((e-1.86)/3.9),s=.18*Math.sin(.86*i+.66*t)+.2*Math.cos(1.2*t-.42*i)+.17*Math.cos(1.56*i+.28*t),r=2.28*Math.exp(-((i-8.7)**2/22+(t-18.4)**2/24)),o=Se((Math.max(Math.abs(i-10.8),Math.abs(t-4.1))-2.5)*.72),a=Se((Math.hypot((i+8)*.84,t-17.6)-1.76)*.75);return r+.38*(1-o*a)+o*a*(n*(s*(.69+.31*Se((2-t)*.3))+.038*Math.sin(i*3.33+t*3.12)+.046*Math.sin(t*4.2)+.021*e)+.012*Math.sin(i*4-t*2)*Math.sin(t*5+i))}const Fo=Array.from({length:5},(i,t)=>[[-2.45,1.63,-1.82,2.08,-2.36][t],13.7+t*2.28]),wa=[["圣诞广场","Christmas Square"],["星光小径","Starlight Path"],["低语森林","Whispering Woods"],["月光山丘","Moonlight Hill"],["冬日木屋","The Little Cabin"],["雪上的脚印","Secret Corner"]],so=[["希望","Hope","即使还看不见远方，也请相信手中的微光。","不灭的微光","第二盏路灯下，有一截红色的毛线。"],["勇气","Courage","鸟儿不必看见风的尽头，才决定展开翅膀。","一片羽毛","听一听白桦间，谁在等春天。"],["奇迹","Wonder","今夜望远镜的另一端，也有人许下同一个愿。","一弯新月","月光最高的地方，有一只望向远方的眼睛。"],["回忆","Memory","有些日子已经走远，却仍在我们心里下雪。","雪落之心","那扇亮着的窗，守着去年的信。"],["喜悦","Joy","愿那些微不足道的快乐，也值得你郑重收藏。","一朵雪花","沿小径向西找一串小脚印，白兔在等你。"]],[vh,xh]=Fo[1],ls=[new j(vh-.29,Xe(vh,xh)+1.46,xh+.16),new j(-9.39,Xe(-9.95,6)+1.47,6.21),new j(7.46,Xe(8,17.65)+1.38,17.81),new j(9.74,1.96,6.19),new j(-7.29,1.73,17.99)],tc=[[-13.6,3.6,8.2],[-12.9,7.8,5],[-14.5,10.3,8],[-11.9,16.4,7.6],[-10,15.1,5.8],[-7.4,14,6.6],[-5.5,15.4,4.7],[-4.9,17.2,4.2],[-13.8,20.8,6.2],[-8,24.2,7],[-5.7,21.4,5.7],[-3.8,24.8,8.1],[4.6,23.8,7],[12.8,19.3,6.8],[14,12.2,8.5],[13.8,6.9,6.4],[13.2,1.6,7.4],[6.3,13.1,3.7],[3.85,17.4,4.8]],ec=[[-11.75,5.42,7],[-8.28,4.76,6.62],[-10.32,3.19,5.3],[-11.27,3.85,6.5],[-8.94,2.53,7.8],[-12.15,14.36,6.7],[-4.63,15.13,4.94],[-11.52,18.23,6.13]],nc=[...tc.map(([i,t,e])=>[i,t,.21*e+.24]),...ec.map(([i,t])=>[i,t,.5]),...Fo.map(([i,t])=>[i,t,.59]),[-9.95,6,1.01],[8,17.65,1.09],[12.13,6.71,.53],[-8,17.6,1.28],[-7.94,.38,2.42],[7.94,.38,2.42],[0,0,3.04]];function _h(i,t){return i<-12.34-1e-4||i>12.5+1e-4||t>24.62+1e-4||t<1.05+1.93*ne.smoothstep(Math.abs(i),3.5,6)-1e-4||i>7.91+1e-4&&t<6.99-1e-4?!1:!nc.some(([n,s,r])=>(i-n)**2+(t-s)**2<(r-1e-4)**2)}function $n(i,t,e){for(let n=0;n<8;n++){const s=i.x,r=i.z;i.x=ne.clamp(i.x,-12.34,12.5),i.z=ne.clamp(i.z,1.05+1.93*ne.smoothstep(Math.abs(i.x),3.5,6),24.62),i.x>7.91&&i.z<6.99&&(i.x-7.91<6.99-i.z?i.x=7.91:i.z=6.99);for(const[o,a,l]of nc){const c=i.x-o,f=i.z-a,h=c*c+f*f;if(h<l*l){const u=Math.sqrt(h);i.x=o+(u?c/u:0)*l,i.z=a+(u?f/u:1)*l}}if((i.x-s)**2+(i.z-r)**2<1e-12)break}return t!==void 0&&e!==void 0&&!_h(i.x,i.z)&&_h(t,e)&&(i.x=t,i.z=e),i}function Tr(i,t){if(Math.min(i.z,t.z)<2.981){const a=Math.ceil(Math.hypot(i.x-t.x,i.z-t.z)*10);for(let l=1;l<a;l++){const c=ne.lerp(i.x,t.x,l/a);if(ne.lerp(i.z,t.z,l/a)<1.05+1.93*ne.smoothstep(Math.abs(c),3.5,6))return!1}}const e=t.x-i.x,n=t.z-i.z,s=e*e+n*n;if(s<1e-5)return!0;const r=7.911,o=6.989;if(Math.max(i.x,t.x)>r&&Math.min(i.z,t.z)<o&&(i.x>r&&i.z<o||t.x>r&&t.z<o||e!==0&&i.z+(r-i.x)*n/e<o))return!1;for(const a of nc){const l=a[0]-i.x,c=a[1]-i.z,f=ne.clamp((e*l+n*c)/s,0,1);if((l-e*f)**2+(c-n*f)**2<(a[2]-5e-4)**2)return!1}return!0}const zo=[];for(let i=4;i<=24;i+=2)for(let t=-12;t<=12;t+=2){const e=$n(new j(t,0,i));e.x===t&&e.z===i&&zo.push(e)}function q1(i,t){if(i.z<12.1||i.x<-4&&i.z<13.1)return ns(i,t);const e=new j(-1.03,0,10.86),n=new j(-4.4,0,9.78);return i.x<-9.45&&i.z<19.4?ns(i,new j(-9.1,0,12.1)).slice(0,-1).concat([new j(-9.1,0,12.1),t]):[...ns(i,e),n,...ns(n,t).slice(1)]}const Sa=new Int8Array(zo.length**2);function Y1(i,t,e,n){if(i<2||t<2)return Tr(e,n);const s=(Math.min(i,t)-2)*zo.length+Math.max(i,t)-2;return Sa[s]||(Sa[s]=Tr(e,n)?1:-1),Sa[s]>0}function ns(i,t,e=!1){if(Tr(i,t))return[i,t];const n=[i,t,...zo],s=n.map(()=>1/0),r=n.map(()=>-1),o=new Set([0]);for(s[0]=0;o.size;){const l=[...o].reduce((c,f)=>s[c]+n[c].distanceTo(t)<s[f]+n[f].distanceTo(t)?c:f);if(l===1)break;o.delete(l),n.forEach((c,f)=>{const h=n[l].distanceTo(c),u=s[l]+h;h>5.7&&f!==1&&l!==0||u>=s[f]||!Y1(l,f,n[l],c)||(o.add(f),r[f]=l,s[f]=u)})}if(e&&r[1]<0)return[];const a=[t];for(let l=r[1];l>0;l=r[l])a.unshift(n[l]);return[i,...a]}function Be(i=93271){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const Es=53;class j1{age=-1;origin=0;waiting=!1;get pending(){return this.waiting}get ready(){return this.age>=Es}get flying(){return this.waiting||this.age>=0&&!this.ready}restore(t){this.waiting=!1,this.age=t?Es:-1}invite(t){this.origin=t,this.age=-1,this.waiting=!0}advance(t,e,n){return n?this.waiting?(this.waiting=!1,this.age=e?Es:0,!0):(this.flying&&(this.age=e?Es:Math.min(Es,this.age+t)),!1):!1}}function Z1(i){const t=Be(692),e=new Ke(2,2),n=new gu;n.setIndex(e.index),n.setAttribute("position",e.attributes.position);const s=[],r=[],o=[],a=[[1,.82,.5],[.46,.94,.81],[.76,.69,1],[1,.66,.58],[.57,.82,1]];for(let p=-2;p<86;p++)for(let v=0;v<(p===-2?1:5);v++){const g=ls[v];s.push(v,p,t(),t()),r.push(g.x+.045,g.y+.06,g.z+.192),o.push(...a[v])}for(const[p,v,g]of[["grain",s,4],["sourcePoint",r,3],["tint",o,3]])n.setAttribute(p,new Bs(new Float32Array(v),g));const l={value:0},c={value:0},f={value:0},h={value:1},u=new be({uniforms:{age:l,first:c,breath:f,focal:h,sceneDepth:{value:i}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn,vertexShader:`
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
  }`}),d=new se(n,u);return d.frustumCulled=!1,d.renderOrder=10,d.visible=!1,{mesh:d,update(p,v,g,m,y,_,x){l.value=p.age*40/Es,c.value=p.origin,f.value=_?0:.75*Math.sin(v*1.07)+.18*Math.sin(v*2.23)+.07*Math.cos(v*4.67),h.value=g.projectionMatrix.elements[5]*m*.5,d.visible=!x&&l.value>=0,n.instanceCount=p.ready?1:6+5*(y?28:g.aspect<.82?48:86)}}}const ko=new j(.76,.55,-.34).normalize(),Xn=`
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
`,yh=`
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
}`,Mh=`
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
}`;class Oi{centers=[];u=[];v=[];colors=[];shape=[];course=[];bounds=new ei;padding=0;rnd;constructor(t=941){this.rnd=Be(t)}get count(){return this.shape.length/3}stroke(t,e,n,s,r,o,a={}){const l=new j().crossVectors(n,e);if(l.lengthSq()<1e-12)return;l.setLength(r*.5);const c=new j().crossVectors(l,n).setLength(s*.5),f=o.clone().convertLinearToSRGB();this.centers.push(t.x,t.y,t.z),this.u.push(c.x,c.y,c.z),this.v.push(l.x,l.y,l.z),this.colors.push(f.r,f.g,f.b,a.alpha??1),a.course&&this.course.push(...a.course),this.shape.push(a.bend??0,a.height??r*.06,this.rnd()),this.bounds.expandByPoint(t),this.padding=Math.max(this.padding,s+r)}tiles(t,e,n){const s=new Map;for(let o=0;o<this.count;o++){const a=3*o,l=4*o,c=new j().fromArray(this.centers,a),f=[c.x,c.y,c.z].map(u=>Math.floor((u+t*.5)/t)).join("/");let h=s.get(f);h||(h=new Oi,s.set(f,h)),h.centers.push(c.x,c.y,c.z),h.bounds.expandByPoint(c),h.u.push(this.u[a],this.u[a+1],this.u[a+2]),h.v.push(this.v[a],this.v[a+1],this.v[a+2]),h.colors.push(this.colors[l],this.colors[l+1],this.colors[l+2],this.colors[l+3]),h.shape.push(this.shape[a],this.shape[a+1],this.shape[a+2]),e.flow&&h.course.push(this.course[l],this.course[l+1],this.course[l+2],this.course[l+3]),h.padding=this.padding}const r=new ze;for(const o of s.values()){const a=o.batch(e);a.renderOrder=n,r.add(a)}return r}batch(t={}){const e=new gu,n=[],s=[],r=t.segments??3,o=t.solid?3:2;for(let l=0;l<=r;l++)for(let c=0;c<o;c++){n.push(2*l/r-1,2*c/(o-1)-1,0);const f=l*o+c;l<r&&c<o-1&&s.push(f,f+o,f+1,f+1,f+o,f+o+1)}e.setIndex(s),e.instanceCount=this.count,e.setAttribute("position",new re(n,3));for(const[l,c,f]of[["anchor",this.centers,3],["along",this.u,3],["across",this.v,3],["pigment",this.colors,4],["relief",this.shape,3]])e.setAttribute(l,new Bs(new Float32Array(c),f));t.flow&&e.setAttribute("course",new Bs(new Float32Array(this.course),4)),e.boundingSphere=this.bounds.getBoundingSphere(new Bi),e.boundingSphere.radius+=this.padding+(t.flow?18:0);const a=new be({transparent:!t.solid,side:Oe,depthTest:t.depth??!0,depthWrite:!!t.solid,defines:{BREEZE:!!t.flow,HALO:!!t.halo,GROUND:!!t.ground,SOLID:!!t.solid},uniforms:{...t.flow?{channel:{value:t.flow.channel},span:{value:t.flow.span},pace:{value:t.flow.pace}}:{},phase:t.time??{value:0},amount:t.amount??{value:1},lamplight:t.light??{value:0},polarLight:t.aurora??{value:0}},vertexShader:t.ground?`varying vec2 vGround;
`+yh.replace("st=position.xy;","st=position.xy;vGround=anchor.xz;"):yh,fragmentShader:t.ground?`varying vec2 vGround;
`+Mh:Mh});return a.forceSinglePass=!0,new se(e,a)}}function J1(i,t,e,n,s,r){const o=t(n,s),a=(t(n+.04,s)-o)*25,l=(t(n,s+.04)-o)*25,c=new j(-a,1,-l).normalize(),f=new j(.46+l*.65,0,-a*.6+.095*Math.sin(n*1.1+s*.7)+.09*(e()-.5)),h=new ae([6716357,9210059,5666980,10738671,14277355,8169929][Math.floor(e()*6)]);h.multiplyScalar(.38+Math.max(c.dot(ko),0)*.8),i.stroke(new j(n,o+.008,s),f,c,r,r*(.09+.17*e()),h,{alpha:.22+e()*.5,bend:(e()-.5)*1.3,height:.004})}function K1(i,t,e={value:1},n=16,s=27){const r=Be(i),o=new as,a=[],l=new Oi(i+3);for(let d=0;d<n;d++){const p=.125+.857*d/n,v=7+Math.floor(3*r()),g=.235*(1-p)**.79;for(let m=0;m<v;m++){let y=function(H,U){return De(_+U*(.37+.19*H),.006+x*H,p+b-H*T-.033*H*Math.abs(U)-x*.1*Math.sin(H*4))};const _=we*(m+.34*r())/v+d*2.39,x=g*(.58+.62*r()),T=x*(.2+.32*r())-.018,b=r()*.038,A=new pe([1056834,1188674,1914190,1454148,1654610][Math.floor(5*r())]),L=r()>.33,M=De(_,.74,.65).normalize(),S=.32+.63*Math.max(M.dot(ko),0)+.19*r(),P=new pe(L?7903427:2839138).multiplyScalar(S*.68),F=o.positions.length/3;for(let H=0;H<=3;H++){const U=H/3;for(let G=0;G<=4;G++){const W=G*.5-1,X=y(U+(H===3?r()*.14:0),W),ot=A.clone().lerp(P,Math.min(1,U*(1.18-.76*Math.abs(W))*(.63+.57*r())));if(o.point(X,ot),a.push(U,W),G&&H){const nt=F+H*5+G;o.indices.push(nt-6,nt-1,nt,nt-6,nt,nt-5)}}}if(s<16){const H=Be(i*7+d*83+m*1147);for(let U=0;U<5;U++){const G=U*.46-.93,W=y(.71,G),X=y(.95,G+.15),ot=y(1.06+H()*.21,G+(H()-.5)*.4);ot.y-=H()*.041,o.triangle(W,X,ot,A.clone().lerp(P,H()*.88)),a.push(.71,G,.95,G+.15,1.17,G)}}const V=Be(i+d*83+m*1181);for(let H=0;H<s;H++){const U=V,G=s<16?.46+U()*.62:.23+U()*.81,W=U()*2-1,X=y(G,W);X.y+=.003+U()*.008;const ot=y(G+.14,W+(W>0?1:-1)*(.04+U()*.31)).sub(X),wt=De(_+Math.PI*.5,1,0).cross(ot).normalize();wt.y<0&&wt.negate();const kt=L&&Math.abs(W)<.66&&U()<.77,Wt=new pe(kt?U()<.32?11258084:7248072:U()>.5?2708849:2310236).multiplyScalar(S*(.58+.68*U())),Zt=.012+x*(.12+.26*U());l.stroke(X,ot,wt,Zt,.005+.014*U(),Wt,{height:.002,bend:U()-.5})}}}const c=o.geometry();c.setAttribute("uv",new re(a,2));const f=new be({uniforms:{amount:e},defines:{STROKES:t!=="geometry"},side:Oe,vertexColors:!0,vertexShader:`varying vec3 c;varying vec2 v;varying float depth;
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
  }`}),h=new ze;h.add(new se(c,f));const u=new se(new Un(.003,.014,.97,7),new ti({color:1516089}));return u.position.y=.482,h.add(u),l.count&&h.add(l.batch({solid:!0,segments:2})),h}function wh(i,t,e){const s=new as,r=[],o=e?66:46,a=e?8.91:6.75,l=7;for(let f=0;f<=500;f++){const h=we*f/500,u=h+(e?.78:0),d=Math.sin(u*5+Math.sin(u*9))*.45+Math.sin(u*13)*.33+Math.sin(u*23)*.17+.07*Math.sin(u*71)+.07*Math.cos(u*119),p=a*(1+d*.58),v=Se(.42+.26*Math.cos(u*24)+.16*Math.sin(u*61)+.24*Math.sin(u*14)+.13*Math.sin(u*123));for(let g=0;g<=l;g++){const m=g/l,y=h+.041*m*Math.sin(u*12)+.013*Math.sin(u*38+m*5)*m,_=o+4*Math.sin(u*7)-m*12+Math.sin(u*49+m),x=De(Math.PI-y,_,p*(1-m)-m*1.9),T=Se((.5-m+.2*Math.sin(u*31)+.16*Math.sin(u*107+m*4))*3),b=new pe(e?4808593:2571882).lerp(new pe(e?8032697:5534886),v*(.31+T*.69));b.lerp(new pe(11256287),T*Se(v-.42)*.46);const A=s.point(x,b);r.push(f*.43+m*3.6,m*12),g&&f&&s.indices.push(A-l-2,A-l-1,A,A-l-2,A,A-1)}}const c=s.geometry();c.setAttribute("uv",new re(r,2)),i.add(new se(c,new be({side:Oe,vertexColors:!0,uniforms:t,vertexShader:`varying vec2 st;varying vec3 tint;
   void main(){st=uv;tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;varying vec3 tint;uniform float paint,aurora;uniform vec3 hue;
   ${Xn}
   void main(){
    float k=filbert(st.yx*vec2(1.4,4.8))+.74*filbert(st.yx*vec2(3.,8.)+.45);
    vec3 c=tint*(1.+k*(.13+paint*.27));
    c+=aurora*hue*.055;
    gl_FragColor=vec4(mix(c,vec3(.124,.183,.33),smoothstep(2.,17.,st.y)*.79),1.);
    #include <colorspace_fragment>
   }`})))}function $1(i,t){const e=Be(i),n=new as,s=t>7?7:5;for(let r=0;r<t;r++){const o=.143+r*.855/t,a=(1-o)*.125,l=.221*(1-o)**.79+.011,c=r*2.02;for(let f=0;f<s;f++){const h=we*(f+.16*e())/s+c,u=l*(.83+.51*e()),d=new j(0,Math.min(1,o+.148+e()*.052),0),p=o+.032*e()-a*.48,v=De(h-.73,u*.61,p+.042),g=De(h,u*(.91+.31*e()),p-.009),m=De(h+.8,u*.55,p+.016),y=De(h,u*.89,p-.039-e()*.068),_=new pe(e()>.43?5469336:2904184).multiplyScalar(.46+.26*e()+.39*Math.max(0,De(h,.87,.49).dot(ko))),x=new pe(1320774).multiplyScalar(.63+.66*e());if(n.triangle(d,v,g,x),n.triangle(d,g,m,_.clone().multiplyScalar(.57)),n.triangle(v,y,m,x),t>5){const T=De(h-.37,u*1.13,p-.056);n.triangle(v,g,T,_.clone().multiplyScalar(.71))}t>7&&(n.triangle(v,g,d.clone().lerp(m,.41),_),n.triangle(g,y,m,x))}}return n.geometry()}function Q1(i,t){const e=Be(4811);wh(i,t,!0),wh(i,t,!1);const n=[],s=new ti({side:Oe,vertexColors:!0});s.onBeforeCompile=l=>{l.uniforms.painter=t.paint,l.vertexShader=`varying vec3 twig;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
twig=position;`),l.fragmentShader=`varying vec3 twig; uniform float painter;
`+Xn+l.fragmentShader.replace("#include <opaque_fragment>",`
    vec2 uvTree=vec2(twig.y+.52*length(twig.xz),twig.x+.43*twig.z);
    outgoingLight*=1.+(.58+painter*.9)*filbert(uvTree*vec2(18.,104.));
    #include <opaque_fragment>`)};for(const[l,c,f,h]of[[5,163,28,4.72],[7,119,19,4.61],[9,54,12,3.75]]){const u=Array.from({length:6},()=>new Bn);for(let d=0;d<c;d++){const p=((d+e()*.87)/c-.5)*5.4,v=f+e()*4+.74*Math.cos(p*11);if(Math.abs(p)>1.59&&v<20&&v*Math.sin(Math.PI-Math.abs(p)-1.06)<4)continue;const g=(.49+e()*.7)*h*(.92+.19*Math.cos(p*14)),m=De(Math.PI-p,v,0);if(m.z>1.6&&m.z<27&&Math.abs(m.x)<14.5)continue;m.y=Xe(m.x,m.z)-g*.088,n.push([m.x,m.z,g]);const y=g*(.53+.47*e());u[Math.floor(d*6/c)].put(m,new j(y,g,y),new pe().setScalar(.52+e()*.54),new mn().setFromEuler(new bn(.05*(e()-.5),e()*we,(e()-.5)*.19)))}if(l===5){const d=Be(761);for(let p=0;p<51;p++){const v=2.8+d()*4.42,g=p*.83-20.74,m=28.5+3.12*d(),y=new j(g,Xe(g,m)-v*.106,m);u[p<25?0:5].put(y,new j(v*.84,v,v*.91),new pe(.45,.56,.74)),n.push([g,m,v])}}u.forEach((d,p)=>i.add(d.mesh($1(l*53+p,l),s)))}const r=[[-1.58,8.68,8.78],[-1.31,7.9,7.3],[-1.08,9.2,5.36],[-.96,11.3,4.16],[-.85,7.25,5.99],[-.647,10.2,4.83],[-.447,8.8,3.59],[-.27,10.5,2.58],[.35,10.1,2.42],[.53,9.3,5.26],[.712,8.6,4.51],[.914,9.4,4.29],[1.166,9.5,5.82],[1.421,8.25,6.43],[1.62,7.91,9.15]],o=tc;for(const[l,c,f]of o)r.push([Math.atan2(l,-c),Math.hypot(l,c),f]);const a=[];return r.forEach(([l,c,f],h)=>{const u=K1(9348+h*11,"hybrid",t.paint,h<15?14:10,h<15?9:6),d=De(Math.PI-l,c,0);d.y=Xe(d.x,d.z)-f*.066,u.position.copy(d);const p=f*(.84+e()*.26);u.rotation.y=e()*we,u.rotation.z=(e()-.5)*.12,u.scale.set(p,f,p),i.add(u),a.push(u),n.push([d.x,d.z,f])}),{roots:n,near:a}}const ic=[[-1.28,2.47,.72,.5,.28,9709110],[-.28,2.39,.49,.38,-.2,14727034],[1.12,2.15,.65,.67,-.32,1462864]];function tv(i,t){const n=new Ke(2,2,148,148).rotateX(-Math.PI/2),s=n.attributes.position,r=[],o=a=>a*(10+36*a*a);for(let a=0;a<s.count;a++){const l=o(s.getX(a)),c=o(s.getZ(a));s.setXYZ(a,l,Xe(l,c),c);let f=1;for(const[h,u,d]of i){const p=l-h,v=c-u;if(Math.abs(p)>d||Math.abs(v)>d)continue;const g=Math.hypot(p,v)/d,m=Math.abs(p*.72+v*.695)/d;f=Math.min(f,.47+.53*Se(g*3.1),.58+.42*Se(m*6+g*.76+(p-v>0?.5:0)))}r.push(f)}return n.computeVertexNormals(),n.setAttribute("shade",new re(r,1)),new se(n,new be({uniforms:t,vertexShader:`attribute float shade;varying vec3 n,p;varying float occlusion;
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
   }`}))}function ev(i,t){const{roots:e,near:n}=Q1(i,t);i.add(tv(e,t));const s=Be(3017),r=new Oi(981);for(let f=0;f<6700;f++){const h=s()*we,u=2.28+7.6*s();J1(r,Xe,s,Math.cos(h)*u,Math.sin(h)*u,.144+.42*s())}const o={value:t.paint.value*.51},a=r.batch({segments:2,ground:!0,...t,amount:o});a.onBeforeRender=()=>{o.value=t.paint.value*.51},a.renderOrder=2,i.add(a);const l=new Oi(601),c=new Bn;for(let f=0;f<116;f++){const h=we*s(),u=3.68+s()*5.76,d=Math.sin(h)*u,p=Math.cos(h)*u,v=(.135+s()**2*.27)*Se(Math.abs(d)/2.87+.25);for(let g=0;g<22;g++){const m=d+s()*.51,y=p+s()*.34,_=new j(m,Xe(m,y)-.04,y),x=new j((s()-.5)*.51,v*(.54+s()*.62),.27*(s()-.5)),T=new pe([3429243,3362924,6852275,3492720,2047579][g%5]);l.stroke(_.clone().addScaledVector(x,.5),x,new j(s()-.5,0,s()-.5),x.length(),.009+s()*.024,T,{bend:s()*2.65,height:.002}),f%6===0&&g%4===0&&c.put(_.clone().add(x),new j(.017,.021,.016),new pe(10305616))}}return i.add(l.batch({solid:!0,segments:2}),c.mesh(new Vn(1,0),new Mo)),n}function Ts(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ie;let c=0;for(let f=0;f<i.length;++f){const h=i[f];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0;const h=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+f);f+=i[u].attributes.position.count}l.setIndex(h)}for(const f in r){const h=Sh(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){const d=[];for(let v=0;v<o[f].length;++v)d.push(o[f][v][u]);const p=Sh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}return l}function Sh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new xn(o,e,n);let l=0;for(let c=0;c<i.length;++c){const f=i[c];if(f.isInterleavedBufferAttribute){const h=l/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){const v=f.getComponent(u,p);a.setComponent(u+h,p,v)}}else o.set(f.array,l);l+=f.count*e}return s!==void 0&&(a.gpuType=s),a}const Qs=new I;function kn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Qs.copy(t),Qs[n]=0,Qs.normalize();const c=.5*o/(o+a),f=1-Qs.angleTo(i)/l;return Math.sign(Qs[e])===1?f*c:a/(o+a)+c+c*(1-f)}class Oo extends Si{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,c=new I,f=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new I,g=.5/o;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=f.x*Math.sign(l.x)+c.x*r,h[m+1]=f.y*Math.sign(l.y)+c.y*r,h[m+2]=f.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[y+0]=kn(v,c,"z","y",r,n),d[y+1]=1-kn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-kn(v,c,"z","y",r,n),d[y+1]=1-kn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-kn(v,c,"x","z",r,t),d[y+1]=kn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-kn(v,c,"x","z",r,t),d[y+1]=1-kn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-kn(v,c,"x","y",r,t),d[y+1]=1-kn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=kn(v,c,"x","y",r,t),d[y+1]=1-kn(v,c,"y","x",r,e);break}}static fromJSON(t){return new Oo(t.width,t.height,t.depth,t.segments,t.radius)}}const rn=16104532,an=16773055,So=11135743,Au=new Hn({vertexColors:!0,metalness:.41,roughness:.31,side:Oe});Au.onBeforeCompile=i=>{i.vertexShader=`varying vec3 grain;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
grain=position;`),i.fragmentShader=`varying vec3 grain;
`+Xn+i.fragmentShader.replace("#include <opaque_fragment>",`
  float fleck=filbert(grain.xy*vec2(76.,260.)+grain.z*21.);
  outgoingLight=outgoingLight*(.85+.32*fleck)+diffuseColor.rgb*.38;
  #include <opaque_fragment>`)};class An{parts=[];put(t,e,n=0,s=0,r=0,o=0){const a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),a.rotateZ(o),a.translate(n,s,r);const l=new Float32Array(a.attributes.position.count*3),c=new ae(e);for(let f=0;f<l.length;f+=3)c.toArray(l,f);a.setAttribute("color",new xn(l,3)),this.parts.push(a)}oval(t,e,n,s,r,o=r,a=r,l=0){this.put(new wi(1,14,9).scale(r,o,a),t,e,n,s,l)}stroke(t,e,n,s){const r=new ni(e.map(([o,a])=>new j(o,a,s)));this.put(new os(r,Math.max(3,e.length*3),n,6),t)}enamel(t,e,n,s=.018,r=.004){const o=new Jl(e.map(a=>new gt(...a)));this.put(new Uo(o,{depth:s,bevelThickness:r,bevelSize:r,bevelSegments:3}),t,0,0,n-s/2)}star(t,e,n,s,r,o=5){this.enamel(t,Array.from({length:o*2},(a,l)=>{const c=l*Math.PI/o,f=l%2?r*.44:r;return[e+Math.sin(c)*f,n+Math.cos(c)*f]}),s,r*.14,r*.046)}mesh(t=Au){return new se(Ts(this.parts),t)}}function nv(i,t){const e=[],n=[];function o(c,f){const h=Math.cos(c*1.989),u=Math.cos(1.989),d=Math.max(1e-4,(h-u)/(1-u));return new j(.013-.21*h+.075*d*(1-Math.cos(f)),.212*Math.sin(c*1.989),.065*Math.sin(f)*d**.74)}for(let c=0;c<=92;c++)for(let f=0;f<32;f++){const h=c*32+f,u=c*32+(f+1)%32;e.push(...o(c/92*2-1,f*we/32).toArray()),c&&n.push(h-32,u-32,h,u-32,u,h)}const a=new Ie;a.setAttribute("position",new re(e,3)),a.setIndex(n),a.computeVertexNormals();const l=new Hn({roughness:.27,transparent:!0,opacity:.87,side:Oe,depthWrite:!1});l.onBeforeCompile=c=>{c.vertexShader=`varying vec3 moon;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
moon=position;`),c.fragmentShader=`varying vec3 moon;
`+Xn+c.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 arc=vec2(atan(moon.y,.07-moon.x),length(vec2(moon.x-.048,moon.y)));
   float pigment=filbert(arc*vec2(7.,128.))+.45*filbert(arc*vec2(19.,305.));
   float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.4);
   vec3 pearl=mix(vec3(.27,.52,.84),vec3(1.,.78,.32),smoothstep(.141,.249,arc.y+.021*sin(3.*arc.x)));
   outgoingLight=pearl*(.53+.41*pigment+.18*outgoingLight)+edge*vec3(.69,.58,.25)+vec3(.06,.05,.033);
   diffuseColor.a=.77+.18*edge;
   #include <opaque_fragment>`)},i.add(new se(a,l));for(const c of[0,Math.PI,.52]){const f=Array.from({length:42},(h,u)=>o(u/21-.975,c));t.put(new os(new ni(f),64,c===.52?.0016:.0034,7),c===Math.PI?an:rn)}t.star(an,.069,.04,.006,.052,4),t.star(rn,.145,-.064,.011,.021,4);for(let c=0;c<11;c++){const f=o(-.69+c*.134,1.14);t.oval(c%2?an:rn,f.x,f.y,f.z,.0038+.0022*Math.cos(c*1.8))}for(let c=0;c<8;c++)t.oval(c%2?So:an,.12+.047*Math.sin(c*2.1),.154-c*.036,.032,.002+c%3*.0016)}function bo(i){const t=new ze,e=new An;if(i===0){e.star(rn,0,0,0,.197),e.star(11225891,0,0,.023,.142),e.star(an,0,0,.038,.111),e.oval(16025397,0,0,.055,.039,.039,.027);for(let n=0;n<5;n++)e.oval(an,.155*Math.sin(n*we/5),.155*Math.cos(n*we/5),.02,.009)}else if(i===1){for(const n of[-1,1])for(let s=0;s<13;s++){const r=s/13,o=-.131+.3*r,a=.035*Math.sin(o*7),l=n*(.031+.068*Math.sin(2.9*r))*(n<0?.82:1)*(s===4?.73:1);e.enamel([6799054,12116690,16768923,15267291][(s+(n+1))%4],[[a,o],[a+l,o+.07-r*.019],[a+.48*l,o+.059],[a,o+.037]],.006*Math.sin(s),.009,.0017)}e.stroke(rn,[[-.026,-.219],[-.031,-.124],[.005,.023],[.04,.221]],.006,.017),t.rotation.z=-.23}else if(i===2)nv(t,e);else if(i===3){const n=new Jl;n.moveTo(0,-.167),n.bezierCurveTo(-.24,.009,-.143,.216,0,.094),n.bezierCurveTo(.143,.216,.24,.009,0,-.167);for(const[s,r,o]of[[1,0,rn],[.88,.023,11805251],[.8,.035,14564683]])e.put(new Uo(n,{depth:.03,bevelSize:.009,bevelThickness:.01,bevelSegments:4,curveSegments:24}).scale(s,s,1),o,0,0,r-.03);e.star(an,0,0,.051,.05,4),e.stroke(16751485,[[-.1,.042],[-.079,.085],[-.05,.083]],.005,.047)}else if(i===4){for(let n=0;n<6;n++){const s=n*we/6,r=(o,a=0)=>[Math.sin(s)*o+Math.cos(s)*a,Math.cos(s)*o-Math.sin(s)*a];e.stroke(So,[[0,0],r(.187)],.009,0);for(const o of[.078,.117])e.stroke(o>.1?an:So,[r(o+.036,-.039),r(o),r(o+.036,.039)],.006,.006);e.oval(an,...r(.18),0,.013)}e.star(rn,0,0,.014,.073,6),e.oval(12253951,0,0,.027,.033)}else if(i===5){e.put(new Oo(.345,.229,.026,2,.011),13871224);for(const n of[-1,1])e.enamel(n>0?15849124:15519899,[[n*.167,-.107],[n*.167,.106],[n*.014,-.008]],.015,.004,.0023);e.enamel(16770233,[[-.165,-.107],[.165,-.107],[0,.016]],.022,.005,.002),e.enamel(12289369,[[-.165,.099],[.165,.099],[0,-.042]],.026,.006,.002),e.enamel(16772041,[[-.167,.109],[.167,.109],[.015,-.025],[-.015,-.025]],.031,.006,.0024),e.stroke(13015378,[[-.15,.104],[-.078,.045],[0,-.019],[.078,.045],[.15,.104]],.0014,.036),e.oval(8460327,0,-.018,.04,.043,.041,.012),e.put(new In(.034,.0039,6,26),12336186,0,-.018,.049),e.star(rn,0,-.018,.052,.021,6)}else{const n=[[0,.135],[.027,.134],[.045,.128],[.063,.115],[.075,.102],[.083,.085],[.087,.058],[.092,.028],[.109,-.055],[.146,-.097],[.146,-.116],[.125,-.114],[.084,-.047],[.068,.05],[0,.097]];e.put(new Ws(n.map(([s,r])=>new gt(s,r)),48),14258242);for(const[s,r]of[[.138,-.084],[.145,-.11],[.093,.02]])e.put(new In(s,.006,8,36).rotateX(1.57),an,0,r);e.oval(12411177,0,-.128,0,.037,.041,.037),e.put(new In(.039,.006,8,30),rn,0,.157),e.star(an,0,-.014,.103,.032,4);for(let s=0;s<24;s++){const r=we*s/24;e.put(new Pr(.006).scale(1,1.46,1),s%2?10505759:an,.114*Math.sin(r),-.062,.114*Math.cos(r))}}return t.add(e.mesh()),t}const Ds={value:0};function iv(){Ds.value=0}function sv(i,t,e){if(!i.name||e)return!1;const n=Math.floor(Ds.value*16);return Ds.value+=t,n!==Math.floor(Ds.value*16)}function Ni(i,t,e="",n=!1){const s=new du({vertexColors:n,transparent:!0,depthWrite:!1,side:Oe,shininess:67});return s.customProgramCacheKey=()=>t+e,s.onBeforeCompile=r=>{r.uniforms.minute=Ds;const o=`uniform float minute; varying vec3 cellPos;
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
   #include <opaque_fragment>`)},new se(i,s)}const rr=(i,t=44)=>new Ws(i.map(e=>new gt(...e)),t);function Eo(i,t){return new os(new ni(i),i.length*3,t,7)}function rv(i,t,e){const n=new Ie,s=[],r=[];for(let o=0;o<=i;o++)for(let a=0;a<=t;a++){s.push(...e(o/i,a/t).toArray());const l=o*(t+1)+a;o&&a&&r.push(l-t-2,l-t-1,l,l-t-2,l,l-1)}return n.setAttribute("position",new re(s,3)),n.setIndex(r),n.computeVertexNormals(),n}function ov(){const i=new ze,t=new An,e=Be(1125);i.name="A Heart in Snow";const n=(f,h)=>{const u=Math.sin(h),d=Math.cos(h)*(1+.37*u)*(1-.58*Math.min(0,u)**2),p=.145*d*Math.sin(f),v=Math.exp(-((p/.045)**2))*ne.smoothstep(u,.38,1),g=.006+.185*u-.061*v+.081*p*(.4+u);return new j(p-.012*u+.008*Math.sin(2*h),g,.083*d*Math.cos(f)*(1-.32*v))},s=(f,h)=>{const u=rv(112,f,(p,v)=>h(we*(p-.5),v)),d=u.attributes.normal;for(let p=0;p<=f;p++){const v=p+112*(f+1),g=new j().fromBufferAttribute(d,p).add(new j().fromBufferAttribute(d,v)).normalize();d.setXYZ(p,...g.toArray()),d.setXYZ(v,...g.toArray())}return u},r=Ni(s(58,(f,h)=>n(f,(h-.5)*Math.PI)),`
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
  diffuseColor.a=.49+.38*depth+.52*edge;`);r.renderOrder=1,i.add(r);const o=f=>1.083+.085*Math.sin(f*3+.7)+.053*Math.sin(f*8)+.033*Math.cos(f*21)+.018*Math.sin(f*41),a=s(16,(f,h)=>{const u=Math.max(0,(h-.13)/.87),d=o(f)+(Math.PI*.5-o(f))*u,p=n(f,d),v=ne.smoothstep(h,0,.21),g=.0024+.0024*Math.sin(f*4+.55)*Math.sin(Math.PI*u)+.0011*Math.cos(f*20+3*u)*(1-u);return p.y+=v*g-.002*(1-v),p.x+=.002*v*(1-u)*Math.sin(f),p.z+=.002*v*(1-u)*Math.cos(f),p}),l=new Hn({color:15593203,emissive:4738147,roughness:.96,side:Oe});i.add(new se(a,l));for(let f=0;f<170;f++){const h=we*e(),u=n(h,o(h)-.26*e()**4+.02),d=6e-4+.0029*e()**2;t.put(new Vn(d),f%4?15398143:So,u.x+.001*Math.sin(h),u.y+.001,u.z+.0016*Math.cos(h))}for(let f=0;f<9;f++){const h=f*.34-1.37,u=n(h,o(h)-.18*e()),d=.003+.005*e();for(let p=0;p<3;p++){const v=d*Math.cos(p*1.047),g=d*Math.sin(p*1.047);t.stroke(14678783,[[u.x-v,u.y-g],[u.x+v,u.y+g]],51e-5,u.z+.0026)}}const c=Ni(rr([[0,-.049],[.006,-.047],[.011,-.042],[.012,-.036],[.011,-.03],[.006,-.02],[.002,-.009],[.0015,.001],[0,.003]]),`
  float t=mod(minute,7.8);
  outgoingLight=vec3(.085,.185,.34)+vec3(.6,.82,1.)*(edge+1.4*windowLight+.86*rimLight+1.3*(1.-smoothstep(-.049,-.041,q.y)));
  diffuseColor.a=(.38+.62*edge+.59*windowLight)*(1.-smoothstep(5.99,6.39,t));`,`
  float t=mod(minute,7.8),grow=smoothstep(.1,5.98,t);
  float detach=smoothstep(5.84,6.09,t);
  float fall=clamp(t-5.9,0.,.5);
  transformed.xz*=sqrt(grow)*(1.-.92*smoothstep(-.027,-.004,position.y)*smoothstep(5.5,5.99,t));
  transformed.y=grow*mix(position.y,-.033+.56*position.y,detach)-.4*fall*fall;`);return c.position.set(.012,-.178,0),i.add(c,t.mesh()),i}function av(){const i=new ze,t=new An;i.name="The Unfading Light";const e=9986616,n=15117666,s=5059376,r=6832172,o=(v,g,m,y)=>t.put(new In(v,m,7,44).rotateX(Math.PI/2),y,0,g);t.put(rr([[0,-.161],[.076,-.161],[.083,-.157],[.083,-.15],[.077,-.146],[.073,-.125],[.069,-.119],[.05,-.113],[.04,-.109],[0,-.109]]),e),t.put(rr([[0,-.111],[.043,-.111],[.042,-.102],[.026,-.09],[.026,-.083],[.015,-.08],[0,-.08]]),r);for(const[v,g,m,y]of[[.083,-.151,.003,n],[.076,-.141,.002,s],[.071,-.12,.0023,n],[.066,-.104,.004,r],[.029,-.085,.002,n],[.074,.078,.003,n],[.046,.086,.003,s],[.051,.119,.002,n]])o(v,g,m,y);t.put(new Un(.005,.007,.016,10),3416613,0,-.074),t.put(rr([[0,.072],[.075,.072],[.074,.078],[.047,.089],[.042,.091],[.04,.114],[.052,.117],[.051,.122],[.028,.132],[0,.133]]),r);for(let v=0;v<14;v++){const g=we*v/14;t.put(new Si(.009,.013,.002).rotateY(g),2694433,...De(g,.041,.103).toArray())}for(const v of[-1,1]){const g=(m,y)=>new j(v*m,y,0);t.put(Eo([g(.068,-.133),g(.095,-.106),g(.098,-.035),g(.09,.047),g(.079,.081),g(.045,.098)],.0068),e),t.oval(s,v*.088,.064,0,.011,.012,.01),t.oval(n,v*.088,.064,.009,.006)}const a=Array.from({length:21},(v,g)=>{const m=g*Math.PI/20;return new j(.095*Math.cos(m),.064+.142*Math.sin(m)**.72,-.026*Math.sin(m))});t.put(Eo(a,.0036),e),t.put(new Un(.009,.009,.024,14).rotateZ(Math.PI/2),n,.081,-.098,0),t.put(new Un(.012,.012,.006,16).rotateZ(Math.PI/2),n,.095,-.098,0);const l=t.mesh(new Hn({vertexColors:!0,metalness:.52,roughness:.38,side:Oe})),c="float fire=.91+.076*sin(4.7*minute+.77*cos(minute*3.1))+.05*cos(7.9*minute)+.073*sin(2.87*minute);";l.material.onBeforeCompile=v=>{v.uniforms.minute=Ds,v.vertexShader=`varying vec3 localP;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localP=position;`),v.fragmentShader=`varying vec3 localP; uniform float minute;
`+Xn+v.fragmentShader.replace("#include <opaque_fragment>",c+`
   float grain=filbert(localP.xy*vec2(82.,480.)+localP.z*50.);
   float coat=.45+.19*sin(localP.x*120.+sin(localP.y*58.))+.3*grain;
   outgoingLight=outgoingLight*(.61+coat*.54)+diffuseColor.rgb*(.18+grain*.24);
   outgoingLight+=vec3(.65,.215,.029)*fire*exp(-112.*dot(localP,localP))*max(.0,1.-abs(normal.z));
   #include <opaque_fragment>`)};const f=[[.052,-.104],[.068,-.09],[.075,-.06],[.073,-.023],[.065,.029],[.061,.074]],h=new Zl(f.map(v=>new gt(...v))),u=Ni(new Ws(h.getPoints(32),52),c+`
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
   transformed.y+=f*(.009*cos(minute*4.7)+.005*sin(6.3*minute));`),p=Ni(new wi(1,24,20).scale(.053,.079,.053),c+`
  outgoingLight=vec3(1.,.34,.05);diffuseColor.a=.17*pow(1.-edge,4.)*fire;`);return p.position.y=-.022,p.renderOrder=2,i.add(l,u,d,p),i}function lv(){if(Cr().get("rays")==="8")return cv();const i=new ze,t=new as;i.name="The Guiding Star";const e=(a,l,c)=>new j(Math.sin(a)*l,Math.cos(a)*l,c),n=[.191,.162,.164,.202,.16,.166],s=(a,l,c,f,h)=>{h===1?t.triangle(a,l,c,new ae(f)):t.triangle(l,a,c,new ae(f))};for(let a=0;a<6;a++){const l=Math.PI*a/3,c=n[a],f=.021*Math.sin(a*3.84+.6),h=e(l,c,f);for(const u of[1,-1]){const d=new j(0,0,.077*u),p=e(l+.034,.058,.059*u),v=e(l-.017,c*.63,.024*u+f*.56),g=e(l,c-.009,.007*u+f);for(const m of[-1,1]){const y=e(l+m*Math.PI/6,.067,0),_=e(l+m*Math.PI/6,.041,.046*u),x=e(l+m*.237,.099,f*.26),T=e(l+m*.063,c-.018,f*.82),b=x.clone().lerp(v,.47);b.z+=.007*u;const A=(L,M,S,P)=>s(L,M,S,P,m*u);A(d,_,p,16772541),A(_,y,p,m>0?14459760:16768151),A(y,x,b,16772550),A(y,b,p,m>0?16768157:16759909),A(p,b,v,m<0?16773074:16164435),A(b,x,T,m>0?16108177:12879961),A(b,T,v,m>0?16773083:16760932),A(v,T,g,16770220),A(g,T,h,16775391)}}}const r=Ni(t.geometry(),`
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
  diffuseColor.a=.85-.49*edge;`);return r.renderOrder=1,i.add(o,r),i}function cv(){const i=new ze,t=new as,e=new An;i.name="The Guiding Star";const n=(a,l,c=0)=>new j(Math.sin(a*Math.PI/8)*l,Math.cos(a*Math.PI/8)*l,c),s=a=>n(a,a%4?.146:a%8?.214:.263),r=a=>new ae(a);for(let a=0;a<8;a++){const l=a*2,c=s(l),f=n(l-1,.071),h=n(l+1,.071);for(const u of[-1,1]){const d=new j(0,0,.08*u),p=n(l,.083,.042*u),v=c.clone().lerp(p,.43);v.z+=.012*u;const g=f.clone().lerp(c,.27);t.triangle(f,g,v,r(a%2?14847544:15705434)),t.triangle(g,c,v,r(16772013)),t.triangle(f,v,p,r(16774366)),t.triangle(h,p,v,r(12216613)),t.triangle(h,v,c,r(a%2?5780562:7750180)),t.triangle(f,p,d,r(16774607)),t.triangle(d,p,h,r(15314772))}e.put(Eo([f,c],.00135),rn),e.put(Eo([c,h],.00135),rn);for(let u=0;u<3;u++){const d=n(l+.18*u+.24,.095+u*.042+.013*Math.cos(a),.026*Math.sin(a+u));e.oval(u===1?rn:an,...d.toArray(),.002+u*9e-4)}}const o=Ni(t.geometry(),`
  float rayDist=length(q.xy);
  float etch=filbert(vec2(rayDist*42.,atan(q.x,q.y)*18.));
  float arm=floor(atan(q.x,q.y)*1.27324+.5);
  float shimmer=pow(max(0.,sin(minute*(1.41+.17*sin(arm))+.57*sin(minute*.83+arm*1.7)+arm*4.28)),9.);
  float heartGlow=exp(-rayDist*rayDist*1360.)*(1.39+.14*cos(minute*2.1));
  float flash=shimmer*exp(-pow(abs(rayDist-.112-.05*sin(minute*.89+arm))*34.,2.));
  outgoingLight=diffuseColor.rgb*(.31+.23*outgoingLight+.3*etch)+vec3(1.,.71,.34)*heartGlow+edge*.22+windowLight*.48+vec3(1.,.92,.71)*flash;
  diffuseColor.a=.74+.22*edge+.27*heartGlow+.18*flash;`,"",!0);return i.add(o,e.mesh()),i}const tr=i=>ne.smoothstep(i,0,1),bh=new WeakMap;function hv(i){const t=bh.get(i);if(t)return t;i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert(),n=new ei,s=new j;i.traverse(o=>{if(!(o instanceof se))return;const a=o.geometry.attributes.position,l=e.clone().multiply(o.matrixWorld);for(let c=0;c<a.count;c++)n.expandByPoint(s.fromBufferAttribute(a,c).applyMatrix4(l))});const r=n.getBoundingSphere(new Bi);return bh.set(i,r),r}class uv{constructor(t,e){this.camera=t,this.sparks.visible=!1,this.sparks.frustumCulled=!1,e.add(this.sparks)}camera;sparks=new Lo(new Pr(1),new ti({color:16767880}),17);dot=new Ze;shot;note=document.getElementById("note");t=0;closing=-1;spin=0;snowfall=0;settled=!1;w=0;h=0;clearWidth=0;clearHeight=0;size=0;projected=new j;point=new j;pivot=new j;get active(){return!!this.shot}get leaving(){return this.closing>=0}get item(){return this.shot?.item}get info(){return this.active?{x:this.projected.x,y:this.projected.y,r:this.size,world:this.point.toArray(),leaving:this.leaving}:null}compose(t,e,n){const s=this.camera,r=s.position.clone(),o=s.quaternion.clone(),a=s.zoom,l=hv(t),[c,f,,h]=ic[n?e:0],u=n?new j(c,h-.14,f):ls[e].clone(),d=r.clone().sub(u);d.y=0;const p=d.length();p<.01&&d.set(0,0,1),d.normalize();const v=$n(u.clone().addScaledVector(d,Math.max(1.66,p-.28*Se(p-1.74))));v.y=r.y+(n?-.12:.025);const g=v.clone().sub(u);g.y=0,g.normalize();const m=new j(-g.z,0,g.x),y=u.clone().addScaledVector(g,n?.4:.62);y.y+=n?e===0?1.13:.99:e===2?.515:.47,y.addScaledVector(m,n?[.248,-.38,-.14][e]:e===2?.344:e===0?.39:.109);const _=new mn().setFromRotationMatrix(new ve().lookAt(v,y,s.up)),x=v.distanceTo(y),T=Math.min(n?.274:.307,x*.184),b=t.parent;b.updateWorldMatrix(!0,!1);const A=b.matrixWorld.clone().invert(),L=b.getWorldQuaternion(new mn).invert().multiply(_);return{item:t,box:n,index:e,p:r,q:o,zoom:a,shell:l,origin:u,goal:y,eye:v,orientation:_,localQ:L,inverse:A,depth:x,radius:T,towards:g}}begin(t,e,n){this.shot=this.compose(t,e,n),this.snowfall=0,iv();const s=!n&&e===3;this.sparks.material.color.setHex(s?14282239:16767880),this.sparks.count=s?13:17,this.spin=0,this.closing=-1,this.t=0,this.settled=!1,document.body.classList.add("unwrapping")}close(){if(!this.shot)return;const{p:t,q:e,zoom:n,item:s}=this.shot,r=this.camera;r.position.copy(t),r.quaternion.copy(e),r.zoom=n,r.clearViewOffset(),r.updateMatrixWorld(),this.sparks.visible=s.visible=!1,this.shot=void 0,this.closing=-1,document.body.classList.remove("unwrapping")}collect(){this.leaving||(this.closing=0)}tick(t,e,n){if(!this.shot)return!1;const s=sv(this.shot.item,t,e);if(n)return!1;const{item:r,box:o,index:a,p:l,q:c,zoom:f,shell:h,origin:u,goal:d,eye:p,orientation:v,localQ:g,inverse:m,depth:y,radius:_,towards:x}=this.shot,T=this.camera,b=innerWidth,A=innerHeight;if(o&&a===0&&!e&&(this.spin+=t*.42),!s&&this.settled&&!this.leaving&&b===this.w&&A===this.h)return!1;this.w=b,this.h=A,this.leaving?this.closing=e?1:Se(this.closing+t/.82):this.t=e?6:Math.min(6,this.t+t),this.settled=this.t>=6;const L=this.t,M=tr(this.closing),S=tr(L/(o?1.62:1.34))*(1-M),P=tr((L-(o?.68:0))/(o?.94:1.21)),F=tr((6-L)/2)*P,V=b<=740&&A>b;if(!this.leaving){const nt=this.note.getBoundingClientRect();this.clearWidth=V?b:Math.max(.49*b,nt.left),this.clearHeight=V?Math.max(.46*A,nt.top):A}const H=this.clearWidth||b,U=this.clearHeight||A,W=Math.min(H*(V?.196:.18),U*(o?.134:.159),A*.168)*Math.sqrt(y*y-_*_)/_;T.position.lerpVectors(l,p,S),$n(T.position),T.quaternion.copy(c).slerp(v,S),T.zoom=ne.lerp(f,ne.clamp(2*W*Math.tan(T.fov*Math.PI/360)/A,.52,4.45),S),T.setViewOffset(b,A,(b*.5-H*.52)*S,(A*.5-U*(o?.332:.405))*S,b,A),T.updateMatrixWorld(),this.point.lerpVectors(u,d,P),o&&this.point.addScaledVector(x,-.23*Math.sin(P*Math.PI)),o||this.point.addScaledVector(x,.23*(1-P)),this.point.y+=.027*Math.sin(L*2.96)*F+.123*M,r.quaternion.copy(g),r.rotateY(.33*Math.sin(this.spin)-.14-.96*(1-P)+.34*Math.sin(L*1.68)*F+M*.84),r.rotateZ(.074*Math.sin(this.spin*.83)),r.rotateZ(!o&&a===1?-.27:-.055+.049*Math.sin(L*2.7)*F);const X=_/h.radius*(.13+.87*P)*(1-tr(this.closing*1.49));if(r.visible=X>.002&&(!o||L>.68),r.scale.setScalar(X),r.position.copy(this.point).applyMatrix4(m).sub(this.pivot.copy(h.center).multiplyScalar(X).applyQuaternion(r.quaternion)),this.projected.copy(this.point).project(T),this.projected.set((this.projected.x+1)*b/2,(1-this.projected.y)*A/2,0),this.size=X*h.radius*T.projectionMatrix.elements[5]*A/(2*Math.max(.1,T.position.distanceTo(this.point))),!o&&a===3){if(this.sparks.visible=!e&&P>.01,e)return!0;this.snowfall+=t;for(let nt=0;nt<this.sparks.count;nt++){const wt=(nt*.618+this.snowfall*(.14+.012*(nt%5)))%1,kt=nt*2.4,Wt=this.dot;Wt.position.set(Math.sin(kt)*.91+.089*Math.sin(5*wt+kt),.84-1.83*wt,.55*Math.cos(kt)),Wt.position.multiplyScalar(_).applyQuaternion(v).add(this.point),Wt.scale.setScalar((.002+.003*(.5+.5*Math.sin(37*nt)))*Math.sin(Math.PI*wt)*P*(1-M)),Wt.updateMatrix(),this.sparks.setMatrixAt(nt,Wt.matrix)}return this.sparks.instanceMatrix.needsUpdate=!0,!0}const ot=this.leaving?this.closing:Se((L-(o?.78:.32))/3.3);if(this.sparks.visible=!e&&ot>0&&ot<1,this.sparks.visible){for(let nt=0;nt<this.sparks.count;nt++){const wt=Se(ot*1.39-nt%5*.094),kt=we*nt*.382+wt*1.16,Wt=_*(this.leaving?.21+wt*1.24:.72+.45*wt),Zt=this.dot;Zt.position.set(Math.sin(kt)*Wt,Math.cos(kt)*Wt*.72+_*(wt-.62),Math.sin(kt*4)*Wt*.39),Zt.position.applyQuaternion(v).add(this.point),Zt.scale.set(.005,.011,.004).multiplyScalar((1+.34*Math.cos(nt*9))*Math.sin(wt*Math.PI)),Zt.updateMatrix(),this.sparks.setMatrixAt(nt,Zt.matrix)}this.sparks.instanceMatrix.needsUpdate=!0}return!0}get finished(){return this.closing===1}}const pr=new j(8,Xe(8,17.65)+1.773,17.65),Vs={yaw:.89,pitch:.604},Rl=1.014,fv=ne.degToRad,ji=i=>ne.smoothstep(i,0,1);function dv(){const i=new ze,t=new An,e=1518918,n=11893305,s=16764535;i.position.copy(pr);function r(l,...c){t.put(new Ws(c.map(([f,h])=>new gt(h,f)),48).rotateX(-Math.PI/2),l)}r(e,[-.83,.103],[-.76,.146],[.36,.15],[.46,.178],[.87,.178]),r(791333,[.99,.165],[.85,.15],[.31,.129],[-.77,.128],[-.824,.073],[-.99,.059]),r(n,[.28,.149],[.33,.184],[.79,.191],[.82,.197],[.855,.193]),r(e,[.82,.192],[.839,.209],[.983,.209],[1,.201],[1,.17],[.86,.17]),r(n,[-.959,.085],[-.95,.099],[-.844,.102],[-.827,.121],[-.78,.125],[-.755,.151]),r(1316644,[-.928,.095],[-.988,.11],[-1.009,.097],[-Rl,.082],[-Rl,.064],[-1,.058],[-.962,.06]);for(const[l,c,f]of[[.995,.19,.014],[.863,.209,.006],[.814,.196,.006],[.69,.19,.004],[.657,.19,.002],[.364,.186,.009],[.306,.171,.007],[.068,.151,.011],[-.068,.151,.011],[-.589,.15,.006],[-.627,.15,.004],[-.754,.149,.009],[-.879,.103,.009],[-.977,.11,.004],[-1.012,.076,.005]])t.put(new In(c,f,7,48),s,0,0,-l);for(let l=0;l<40;l++){const c=l*Math.PI/20;t.put(new Si(.005,.004,l%5?.021:.048),s,.192*Math.sin(-c),.192*Math.cos(c),-.736,c)}for(const l of[-1,1])t.put(new Un(.065,.065,.09,28).rotateZ(Math.PI/2),n,l*.169,0),t.oval(s,l*.222,0,0,.017,.045,.045);const o=new Hn({vertexColors:!0,metalness:.46,roughness:.34,side:Oe});i.add(t.mesh(o));const a=new du({color:2049633,emissive:795451,specular:9824511,shininess:74,transparent:!0,opacity:.77});for(const[l,c,f]of[[-.944,.165,-1],[.981,.058,1]]){const h=new se(new wi(c,40,14).scale(1,1,.16),a);h.position.z=l,i.add(h);const u=new Io(0,0,.79*c,.78*c,.66,2.27),d=new se(new os(new ni(u.getPoints(20).map(p=>new j(p.x,p.y,l+f*c*.104))),22,.016*c,5),new ti({color:11131620}));i.add(d)}return i.rotation.set(Vs.pitch,Vs.yaw,0,"YXZ"),i}class pv{tube=dv();progress=0;back=!1;home;wide=!1;get angles(){return[this.offset.x,this.offset.y]}aim=new gt;offset=new gt;power=1;focus=1;rim={value:0};blink={value:0};aspect={value:1};aperture=new se(new Ke(2,2),new be({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{aspect:this.aspect,rim:this.rim,blink:this.blink},vertexShader:"varying vec2 xy;void main(){xy=position.xy;gl_Position=vec4(xy,0.,1.);}",fragmentShader:`varying vec2 xy;uniform float aspect,rim,blink;
   void main(){
    vec2 p=xy*vec2(aspect,1.)/min(1.,aspect);
    float r=length(p),h=atan(p.y,p.x);
    float edge=smoothstep(.914,.93,r);
    float light=.35+.19*cos(h-1.1)+.1*cos(h*3.);
    float brass=light*(1.-smoothstep(.001,.005,abs(r-.944)))+.18*(1.-smoothstep(.001,.003,abs(r-.955)));
    float a=max(edge,.69*smoothstep(.58,.965,r));
    vec3 ink=mix(vec3(.011,.018,.046),vec3(.044,.068,.119),exp(-8.*abs(r-.95)));
    gl_FragColor=vec4(ink+brass*vec3(1.,.76,.39),max(blink,a*rim));
   }`}));constructor(){this.aperture.renderOrder=100,this.aperture.frustumCulled=!1,this.aperture.visible=!1}get active(){return!!this.home}get viewing(){return this.progress===1&&!this.back}get through(){return this.progress>=.8}get magnification(){return this.focus}begin(t){this.wide=!1,this.reset(),this.progress=0,this.back=!1;const e=new j(0,0,1.82).applyQuaternion(this.tube.quaternion).add(pr);e.y=pr.y-.27,this.home={p:t.position.clone(),q:t.quaternion.clone(),fov:t.fov,zoom:t.zoom,path:new ni(ns(t.position.clone(),e))},this.aperture.visible=!0}reset(){this.aim.set(0,0),this.power=1}leave(){this.back=!0}turn(t,e,n=!1){if(!this.viewing)return;const s=this.wide?1.42:.168,r=this.wide?-.405:-.105,o=this.wide?.81:.105,a=n?this.wide?.78:.65:this.wide?.81:.38;this.aim.x=ne.clamp(this.aim.x+t*a/this.focus,-s,s),this.aim.y=ne.clamp(this.aim.y+e*(a+.04)/this.focus,r,o)}zoom(t){this.power=ne.clamp(this.power+t,.81,1.46)}update(t,e,n){const s=this.home,r=this.progress=n?this.back?0:1:Se(this.progress+e/(this.back?-1.36:2.15)),o=ji(r/.54),a=ji((r-.42)/.34),l=ji((r-.77)/.21),c=n?1:1-Math.exp(-e*19);this.offset.lerp(this.aim,c),this.offset.distanceToSquared(this.aim)<1e-9&&this.offset.copy(this.aim),this.focus=ne.lerp(this.focus,this.power,c),Math.abs(this.focus-this.power)<1e-5&&(this.focus=this.power),this.tube.rotation.set(Vs.pitch+this.offset.y*l,Vs.yaw+this.offset.x*l,0,"YXZ");const f=new j(0,0,Rl+.099).applyQuaternion(this.tube.quaternion).add(pr);t.position.copy(s.path.getPointAt(o)).lerp(f,a),t.quaternion.copy(s.q).slerp(this.tube.quaternion,ji(r/.71));const h=2*Math.atan(Math.tan(fv(10.6))/Math.min(1,t.aspect)/this.focus);t.fov=ne.lerp(s.fov,ne.radToDeg(h),l),t.zoom=ne.lerp(s.zoom,1,o),t.updateProjectionMatrix(),t.updateMatrixWorld(),this.rim.value=ji((r-.62)/.15),this.aspect.value=t.aspect,this.blink.value=ji((r-.702)/.08)*(1-ji((r-.823)/.17)),this.tube.visible=!this.through,!r&&this.back&&(this.home=void 0,this.aperture.visible=!1,this.offset.set(0,0),this.focus=1)}}const mv=new j(12.13,1.62,6.71),gv=pr,vv=new ei(new j(8.58,0,2.07),new j(13,3.64,6.05)),xv=[...tc.map(([i,t,e])=>[i,t,.124*e,e*.87]),...ec.map(([i,t,e])=>[i,t,.136,e]),...Fo.map(([i,t])=>[i,t,.099,1.8]),[-9.95,6,.13,1.45],[-8.01,17.66,.26,1.02],[-8.68,0,.98,7],[7.91,.4,1.03,7]].map(([i,t,e,n])=>({x:i,z:t,r:e,top:Xe(i,t)+n}));function _v(i,t){const e=[...ls.map((h,u)=>({p:h.clone().add(new j(0,-.329,0)),i:u,kind:"sock",r:.41,limit:3.65,label:"拾起圣诞袜"})),...ic.map(([h,u,d,p],v)=>({p:new j(h,p*.56,u),i:v,kind:"gift",r:d*.594,limit:4.35,label:"打开礼盒"})),{p:new j(0,6.37,0),i:-2,kind:"star",r:.419,limit:7.7,label:"触碰树顶星"},{p:mv,i:0,kind:"post",r:.369,limit:3.6,label:"打开信箱"},{p:gv,i:0,kind:"lens",r:.46,limit:3.6,label:"透过望远镜"},...t.map((h,u)=>({p:h,i:u,kind:"ball",r:.147,limit:u>=t.length-4?4.67:4.45,label:"轻拨挂饰"}))],n=new Qd,s=new gt,r=new j,o=new Po,a=new j;let l=!1;function c(h){const u=i.position,d=h.p,p=u.distanceTo(d);if(p>h.limit)return!1;if(h.kind==="star")return Math.hypot(u.x,u.z)<(l?6.35:5.71)&&(l||i.rotation.x>.367);if(h.kind==="ball"&&d.x*u.x+d.z*u.z<.095)return!1;o.set(u,r.subVectors(d,u).normalize());const v=o.intersectBox(vv,a);if(v&&v.distanceTo(u)<p-.14)return!1;const g=d.x-u.x,m=d.z-u.z,y=Math.max(.01,g*g+m*m);for(const _ of xv){const x=((_.x-u.x)*g+(_.z-u.z)*m)/y;if(!(x<0||x>1||u.y+(d.y-u.y)*x>_.top)&&(u.x+g*x-_.x)**2+(u.z+m*x-_.z)**2<_.r**2)return!1}for(let _=1;_<10;_++){const x=a.lerpVectors(u,d,_*.1);if(Xe(x.x,x.z)>x.y||x.x*x.x+x.z*x.z<(.86*Math.max(0,1-x.y/6))**2)return!1}return!0}function f(h,u,d=!1,p){n.setFromCamera(s.set(h/innerWidth*2-1,1-u/innerHeight*2),i);let v,g=1/0,m=!1;const y=(innerWidth<700?24:15)*2*Math.tan(i.fov*Math.PI/360)/(i.zoom*innerHeight);for(const _ of e){if(p&&!p(_))continue;const x=_.p.distanceTo(i.position);if(d&&x>_.limit)continue;const T=a.copy(_.p).project(i);if(Math.abs(T.x)>.996||Math.abs(T.y)>.992||Math.abs(T.z)>1)continue;if(l&&_.kind==="star"){const L=T.x*innerWidth*.5+innerWidth*.5-h,M=-T.y*innerHeight*.5+innerHeight*.5-u,S=innerWidth<740?38:29;if(c(_)&&(d?Math.abs(T.x)<.59&&Math.abs(T.y)<.67:L*L+M*M<S*S))return{hit:_,far:!1}}const b=d?Math.hypot(T.x,T.y)*.68+(_.kind==="sock"?-.3:0):n.ray.distanceToPoint(_.p)/Math.max(_.r,x*y),A=_.kind==="ball"&&_.i>=t.length-4?.12:0;if(!(b>=1||b+x*.014-A>=g)){if(!c(_)){m=!0;continue}g=b+x*.014-A,v=_}}return{hit:v,far:m}}return{find:f,targets:e,sight:c,get shining(){return l},set shining(h){l=h;const u=e.find(d=>d.kind==="star");u.limit=h?8.2:7.7,u.label=h?"轻触星光":"触碰树顶星"}}}function yv(i,t){const e={value:0},n=new se(new Ke(1.9,1.04),new be({transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn,uniforms:{clock:t,wind:e},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float clock,wind; varying vec2 p;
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
  }`}));n.position.z=-1.02,n.renderOrder=-.5,i.add(n);const s=new Ie,r=[],o=Be(1925);for(let l=0;l<62;l++)r.push(o(),o(),o());s.setAttribute("position",new re(r,3));const a=new wr(s,new be({transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn,uniforms:{clock:t,wind:e},vertexShader:`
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
  }`}));return a.frustumCulled=!1,a.renderOrder=3,i.add(a),(l,c,f,h)=>{e.value+=c?0:l,n.visible=h&&t.value>9,a.visible=!c&&t.value>17.7,s.setDrawRange(0,f?25:62)}}const mo=.44,Cu=1.03,Mv={stars:[[-.268,.083],[-.114,.062],[.005,-.012],[.167,.109],[.145,.011],[-.135,-.107],[-.172,-.046],[.083,.094],[.011,-.055]],brush:[[[-.268,.083],[-.178,.081],[-.114,.062],[-.053,.032],[.005,-.012]],[[-.268,.083],[-.151,.033],[-.082,-.017],[-.038,-.035]],[[-.23,.061],[-.156,.048],[-.083,.017],[-.038,-.026]],[[.005,-.012],[.035,.034],[.083,.094],[.167,.109]],[[.167,.109],[.119,.076],[.091,.035],[.077,.005]],[[.14,.094],[.096,.076],[.061,.024]],[[.005,-.012],[.076,.004],[.12,.022],[.145,.011],[.181,.004]],[[.181,.004],[.14,-.006],[.075,-.038],[.011,-.055],[-.05,-.064],[-.135,-.107]],[[-.038,-.035],[-.078,-.049],[-.172,-.046],[-.093,-.073],[-.135,-.107]]]},wv={stars:[[-.274,.081],[-.123,.064],[0,-.029],[.126,.068],[.275,.103],[-.083,-.011],[.086,-.006],[0,-.083]],brush:[[[-.274,.081],[-.206,.085],[-.123,.064],[-.053,.021],[0,-.029]],[[-.274,.081],[-.181,.053],[-.083,-.011],[-.024,-.042]],[[-.217,.068],[-.12,.032],[-.058,-.005]],[[0,-.029],[.058,.031],[.126,.068],[.208,.097],[.275,.103]],[[.275,.103],[.211,.075],[.086,-.006],[.024,-.042]],[[.215,.081],[.131,.032],[.063,.001]],[[-.024,-.042],[0,-.083],[.024,-.042]],[[-.037,-.025],[0,-.048],[.037,-.023]]]};function Sv(i,t){const e=[],n=[],s=[],r=[],o=Be(32446),a=48;i.brush.forEach((f,h)=>{const u=new ni(f.map(([d,p])=>new j(d,p,0)));for(let d=0;d<4;d++){const p=d===0?0:(o()-.5)*.0095,v=d===0?1:.58,g=11.64+.52*h+.082*d;for(let m=0;m<=a;m++){const y=m/a,_=u.getPointAt(y),x=u.getTangentAt(y),T=Math.sin(Math.PI*y)**.52*(.00186+59e-5*o())*(d===0?1:.44),b=p*Math.sin(Math.PI*y)+44e-5*Math.sin(y*27+d*1.71),A=e.length/3;for(const L of[-1,1])e.push(_.x-x.y*(b+T*L),_.y+x.x*(b+T*L),-1),n.push(y,L),r.push(g,v);m&&s.push(A-2,A-1,A,A-1,A+1,A)}}});const l=new Ie;for(const[f,h]of Object.entries({position:e,uv:n,ink:r}))l.setAttribute(f,new re(h,f==="position"?3:2));l.setIndex(s);const c=new se(l,new be({side:Oe,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0,uniforms:{clock:t},vertexShader:`attribute vec2 ink;varying vec4 mark;void main(){
   mark=vec4(uv,ink);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`uniform float clock;varying vec4 mark;
   void main(){
    float f=(clock-mark.z)*.65-mark.x;
    float edge=1.-smoothstep(.36,1.,abs(mark.y));
    float gap=.79+.16*sin(127.*mark.x+mark.z)+.09*cos(43.*mark.x-mark.z);
    float lead=1.-smoothstep(.0,.23,abs(f));
    gl_FragColor=vec4(mix(vec3(1.,.762,.374),vec3(1.,.97,.741),lead+.27*edge),
       clamp((.46+.51*edge)*mark.w*gap*smoothstep(-.08,.025,f)+lead*.27,0.,1.));
   }`}));return c.renderOrder=1,c}function bv(i,t){const e=t==="B"?wv:Mv,n=new ze,s={value:-1};n.rotation.set(Cu,mo,0,"YXZ"),n.scale.setScalar(97),i.add(n);const r=Sv(e,s),o=new Lo(new Ke,new be({uniforms:{clock:s},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`uniform float clock;varying vec2 v;varying float power,primary;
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
   }`}),e.stars.length);e.stars.forEach(([u,d],p)=>o.setMatrixAt(p,new ve().makeTranslation(u,d,-1))),o.frustumCulled=!1,o.renderOrder=2,n.add(r,o);const a=new se(new Ke(2,2),new be({uniforms:{clock:s},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float clock;void main(){
   float a=smoothstep(7.,15.,clock)*(.41+.23*(1.-v.y));
   gl_FragColor=vec4(.02,.052,.148,a);
  }`}));a.frustumCulled=!1,a.renderOrder=-1,n.add(a);const l=new Ke(1,1,24,1),c=[];for(let u=0;u<l.attributes.position.count;u++){const d=l.attributes.uv.getX(u);c.push(.86*d*d,.78*d*d,.63*d)}l.setAttribute("color",new re(c,3));const f=[0,1].map(()=>{const u=new se(l,new ti({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn}));return u.rotation.z=Math.PI+.51,u.renderOrder=0,n.add(u),u}),h=yv(n,s);return(u,d,p,v,g)=>{s.value=u,h(d,p,v,g),r.visible=u>11,a.visible=u>=7,f.forEach((m,y)=>{const _=(u-[13.4,17.62][y])/1.8;m.visible=_>0&&_<1,m.visible&&(m.position.set(.458-.882*_,.289-.21*y-.49*_,-.961),m.scale.set(.144,.00145,1),m.material.opacity=.83*Math.sin(_*Math.PI))})}}const or={angle:0,zoom:0,tilt:0,slide:0},Ev=Object.keys(or),ke=ne.clamp,Eh=i=>i*i*(3-2*i),Zi=(i,t)=>1.64+(Xe(i-.57,t)+Xe(i+.57,t)+Xe(i,t-.57)+Xe(i,t+.57))*.25,Th=i=>i===6?6:i<6?i:i===14?4:i===15?0:i>=9?i-8:0;class Tv{constructor(t){this.canvas=t,W1(()=>this.stop()),t.tabIndex=0,cr(t,"aria-label","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。"),t.onpointerdown=n=>{if(this.locked||n.button!==0||this.fingers.size>=2||!Tu(t,n.pointerId))return;this.touching=n.pointerType==="touch",this.fingers.set(n.pointerId,new gt(n.clientX,n.clientY)),this.singleDrag=this.fingers.size===1,this.lookDrag.set(0,0),this.tap=this.fingers.size===1&&!this.stick.lengthSq()?new gt(n.clientX,n.clientY):null,this.touchSlop=this.touching?5:2.5,this.fling.set(0,0),this.lastMove=n.timeStamp;const[s,r]=this.fingers.values();this.gap=r?s.distanceTo(r):0},t.onpointermove=n=>{const s=this.fingers.get(n.pointerId);if(!s||this.locked)return;const r=n.clientX-s.x,o=n.clientY-s.y;if(!(this.tap&&Math.hypot(r,o)<this.touchSlop)){if(this.tap=null,this.interrupt(),s.set(n.clientX,n.clientY),this.fingers.size>1){const[a,l]=this.fingers.values(),c=a.distanceTo(l);this.gap>12&&c>12&&this.zoom(ke(Math.log(c/this.gap),-.5,.5)*(this.optics.active?.67:this.photograph?.8:1.08)),this.gap=c,this.fling.set(0,0)}else{const a=this.sensitivity/this.camera.zoom,l=this.optics.active?84e-5:this.photograph?.00114:this.walking?.00183:.00158,c=ke(400/Math.min(t.clientWidth,t.clientHeight),.66,1.08),f=r*(this.reverseX?-1:1)*a*(this.touching?l*c:-ke((this.walking?1.86:1.48)/t.clientWidth,54e-5,.0031)),h=o*(this.reverseY?-1:1)*a*(this.touching?l*c*.79:ke(1.03/t.clientHeight,63e-5,.0027));this.turn(f,h),this.singleDrag&&(this.lookDrag.x+=f,this.lookDrag.y+=h);const u=ke((n.timeStamp-this.lastMove)*.001,.008,.12);this.fling.lerp(new gt(f/u,h/u).clampLength(0,1.5),1-Math.exp(-u*22))}this.lastMove=n.timeStamp}},t.onpointerup=n=>{if(!this.fingers.has(n.pointerId))return;const s=!this.locked&&!this.stick.lengthSq()&&this.tap&&this.tap.distanceTo(new gt(n.clientX,n.clientY))<this.touchSlop;(this.touching||n.timeStamp-this.lastMove>55||this.fingers.size!==1)&&this.fling.set(0,0),this.fingers.delete(n.pointerId),this.singleDrag&&!this.locked&&this.onLookGesture(this.lookDrag.length()),this.singleDrag=!1,this.lookDrag.set(0,0),this.tap=null,this.gap=0,s&&this.onPick(n.clientX,n.clientY)},t.onpointercancel=()=>this.stop(),t.onlostpointercapture=n=>{this.fingers.has(n.pointerId)&&this.stop()},t.addEventListener("touchstart",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("touchmove",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("wheel",n=>{n.ctrlKey||n.metaKey||this.locked||(n.preventDefault(),this.interrupt(),this.zoom(-ke(n.deltaY*(n.deltaMode===1?16:1),-136,136)*94e-5))},{passive:!1}),window.addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey||this.locked||n.target instanceof HTMLInputElement||n.target instanceof HTMLTextAreaElement)return;const s=n.key.toLowerCase();if(!((this.optics.active||this.skyHold)&&!s.startsWith("arrow"))){if(s==="shift"){this.held.add(s);return}if(["w","a","s","d"].includes(s)){if(n.repeat)return;this.walk(),this.held.add(s),n.shiftKey&&this.held.add("shift")}else if(s==="home")this.onHome();else if(s==="enter"&&n.target===t)this.onPick(innerWidth*.5,innerHeight*.5);else if(s.startsWith("arrow")){if(n.repeat)return;this.interrupt(),this.held.add(s);const r=this.walking?-.048:.048;this.turn(s==="arrowleft"?-r:s==="arrowright"?r:0,s==="arrowup"?.052:s==="arrowdown"?-.052:0)}else return;n.preventDefault()}}),window.addEventListener("keyup",n=>this.held.delete(n.key.toLowerCase()));const e=()=>this.stop();window.addEventListener("blur",e),window.addEventListener("pagehide",e),window.addEventListener("pageshow",n=>{n.persisted&&e()}),document.addEventListener("visibilitychange",e)}canvas;optics=new pv;camera=new Tn(43,1,.06,230);current={...or};goal={...or};fingers=new Map;gap=0;tap=null;held=new Set;quick=!1;get pace(){return this.speed.length()*2.73}speed=new gt;fling=new gt;lastMove=0;touchSlop=0;lookDrag=new gt;singleDrag=!1;panKeys=new gt;yaw=0;pitch=0;focus=1;mount;frame(t){this.transition=void 0,this.walking=!0,this.place=t.place,this.yaw=t.yaw,this.pitch=t.pitch,this.focus=1,this.apply(t);const e=this.camera;(e.fov!==t.fov||e.zoom!==1)&&(e.fov=t.fov,e.zoom=1,e.updateProjectionMatrix())}tripod(t){this.mount=t,t&&(this.stop(),this.frame(t(this.camera.aspect)))}transition;place=0;walking=!1;locked=!1;still=!1;stick=new gt;sensitivity=1;reverseX=!1;reverseY=!1;photograph=!1;touching=!1;cancelTap(){this.tap=null,this.fling.set(0,0)}onHome=()=>{};skyHold=!1;onLookGesture=t=>{};onPick=(t,e)=>{};onArrive=()=>{};onControl=()=>{};onStop=()=>{};get traveling(){return!!this.transition}stopStick(){this.stick.set(0,0),this.speed.set(0,0)}stop(){this.held.clear(),this.stopStick(),this.fling.set(0,0),this.panKeys.set(0,0);const t=[...this.fingers.keys()];this.fingers.clear(),this.tap=null,this.gap=0,this.singleDrag=!1,this.lookDrag.set(0,0);for(const e of t)Cl(this.canvas,e);this.onStop()}settle(){this.stop(),this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=this.camera.zoom,Object.assign(this.goal,this.current)}interrupt(){this.transition&&(this.transition=void 0,this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x),this.onControl()}walk(){this.mount=void 0,this.interrupt(),this.walking||(this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=1)}turn(t,e){if(this.optics.active)return this.optics.turn(t,e,this.touching);if(this.skyHold){this.yaw=ke(this.yaw+t,mo-.28,mo+.38),this.pitch=ke(this.pitch+e,.42,1.28);return}this.walking?(this.yaw+=t,this.pitch=ke(this.pitch+e,-1.07,1.51)):this.set({angle:this.goal.angle+t,tilt:this.goal.tilt+e})}zoom(t){if(this.optics.active)return this.optics.zoom(t);this.skyHold?this.focus=ke(this.focus+t*.65,.84,1.65):this.walking?this.focus=ke(this.focus+t*.87,1,2.2):this.set({zoom:this.goal.zoom+t})}close(){this.walking?this.focus=this.focus>1.3?1:1.79:this.set({zoom:this.goal.zoom>.72?0:1,tilt:0,slide:0})}get closeUp(){return this.walking?this.focus>1.3:this.goal.zoom>.72}set(t,e=!1){const n=this.goal;Object.assign(n,t),n.angle=ke(n.angle,-1.07,1.07),n.zoom=ke(n.zoom,0,1.18),n.tilt=ke(n.tilt,-.22,1.21),n.slide=ke(n.slide,-1.08,1.08),e&&Object.assign(this.current,n)}squareFov(){const t=this.camera.aspect;return t<.82?ke(ne.radToDeg(2*Math.atan(.266/t)),57.5,70):innerHeight<=540?47.5:44.5}resize(t){const e=this.camera,n=e.aspect<.82,s=this.mount?.(t);if(this.mount&&s){const r=s.pitch-this.mount(e.aspect).pitch;this.pitch=ke(this.pitch+r,-1.07,1.51),e.rotation.x=ke(e.rotation.x+r,-1.07,1.51),e.updateMatrixWorld()}if(e.aspect=t,e.fov=s?.fov??(this.walking?t<.82?this.phoneFov():48:this.squareFov()),this.transition&&this.place===0&&(this.transition.to=this.station(0)),n!==t<.82&&this.place===7&&this.walking&&!this.optics.active&&Math.abs(e.position.x)<.04&&Math.abs(e.position.z-(n?6.055:5.12))<.04){const r=this.station(7);this.pitch=r.pitch,this.apply(r)}e.updateProjectionMatrix()}orbit({angle:t,zoom:e,tilt:n,slide:s}){const r=this.camera,o=r.aspect<.82,a=o?Math.max(11.14,2.51/(Math.tan(this.squareFov()*Math.PI/360)*r.aspect)):11.47,l=Se(e),c=Math.min(a,21.5,8.96/Math.max(.01,Math.abs(Math.sin(t)))),f=1/((1-l)/c+l/3.69)-Math.max(0,e-1)*3.46,h=s*(1-.58*l)-.194*l*l,u=Math.sin(t),d=Math.cos(t),p=1.94+.55*l+.42*Se(1.54-1.7*r.aspect)*(1-l),v=new j(f*u+d*h,p,f*d-u*h);return(Math.abs(v.x)>4||v.z>12)&&$n(v),{p:v,yaw:t,pitch:Math.atan2(3.05+(o?.03:0)*(1-l)-.64*l-p,f)+n}}station(t){if(!t)return this.orbit(or);if(t===7||t===8){const a=t===7&&this.camera.aspect<.82?6.055:5.12;return{p:new j(0,Zi(0,a),a),yaw:0,pitch:t===7?this.camera.aspect<.82?.131:-.256:.733}}if(t===15){const a=Cr().get("exhibit")==="one",l=a?.65:0,c=a?3.28:5.18;return{p:new j(l,Zi(l,c),c),yaw:a?.026:.019,pitch:a?-.205:.142}}if(t>=9){const a=t===14?new j(12.13,1.56,6.71):ls[t-9].clone().add(new j(0,-.24,0)),l=$n(new j(a.x+[.12,-.21,.45,.015,-.14,-.39][t-9],0,a.z+(this.camera.aspect<.8?3.03:2.77)));l.y=Zi(l.x,l.z);const c=Math.atan2(a.y-l.y,l.z-a.z);return{p:l,yaw:Math.atan2(l.x-a.x,l.z-a.z),pitch:c+.064}}const e=this.camera.aspect<.82,[n,s,r,o]=[[],[.23,20.36,e?-.211:-.154,-.014],[-9.15,10.83,.145,-.018],[8.69,21.92,.192,.073],e?[10.28,14.19,-.027,.012]:[8.97,13.58,-.194,.038],[-7.47,22.37,e?.042:.111,-.138],[0,24.24,0,.07]][t];return{p:new j(n,Zi(n,s),s),yaw:r,pitch:o}}go(t,e){this.mount=void 0,this.stop();const n=this.camera,s={p:n.position.clone(),yaw:n.rotation.y,pitch:n.rotation.x},r=this.station(t);this.place=t,this.focus=1;const o=new ni(e===0||this.still?[s.p,r.p]:(t===2||t===10?q1:ns)(s.p,r.p));this.transition={path:o,from:s,to:r,elapsed:0,span:e??ke(1.08+o.getLength()*.165,1.25,5.3)},(e===0||this.still)&&this.finish()}stand(t,e,n){const s=$n(this.camera.position.set(t,0,e));s.y=Zi(s.x,s.z),this.look(Math.atan2(s.x-n.x,s.z-n.z),Math.atan2(n.y-s.y,Math.hypot(n.x-s.x,n.z-s.z)),!0)}phoneFov(){return this.place===15?ke(ne.radToDeg(2*Math.atan(.325/this.camera.aspect)),56,91):this.place===7?ke(ne.radToDeg(2*Math.atan(.591/this.camera.aspect)),94,113):56}framePrize(t){if(!this.walking||this.transition)return;const e=this.camera.position,n=Math.atan2(e.x-t.x,e.z-t.z)-this.yaw;this.yaw+=Math.atan2(Math.sin(n),Math.cos(n)),this.pitch=ke(Math.atan2(t.y-e.y,Math.hypot(t.x-e.x,t.z-e.z)),-1.07,1.51);const s=this.camera.aspect<.82;this.pitch-=s?.065:0,this.focus=this.focus>1.56?1:s?1.69:2.12}look(t,e,n=!1){this.walk(),this.yaw=this.camera.rotation.y+Math.atan2(Math.sin(t-this.camera.rotation.y),Math.cos(t-this.camera.rotation.y)),this.pitch=ke(e,-1.07,1.51),n&&this.apply({p:this.camera.position,yaw:this.yaw,pitch:this.pitch})}apply(t){this.camera.position.copy(t.p),this.camera.rotation.set(t.pitch,t.yaw,0,"YXZ"),this.camera.updateMatrixWorld()}finish(){const t=this.transition;t&&(this.transition=void 0,this.walking=this.place!==0,this.set(or,!0),this.yaw=t.to.yaw,this.pitch=t.to.pitch,this.apply(t.to),this.walking?this.camera.fov=this.camera.aspect<.82?this.phoneFov():48:this.resize(this.camera.aspect),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.onArrive())}ending(t){const e=Eh(Se((t-2.26)/9.54)),n=this.camera,s=this.station(0),r=Math.max(43,Math.min(88,ne.radToDeg(2*Math.atan(.357/n.aspect)))),o=ne.lerp(this.squareFov(),r,e);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix()),s.p.y+=3.74*e,s.p.z-=1.6*e,s.pitch=ne.lerp(s.pitch,Cu-Math.atan(.417*Math.tan(r*Math.PI/360)),e),s.yaw=(mo+.061)*e,this.apply(s)}update(t,e){const n=this.camera,s=this.transition;this.still=e;const r=(l,c,f=9.5)=>e||Math.abs(l-c)<21e-5?c:ne.lerp(l,c,1-Math.exp(-t*f));if(!this.locked&&!s){const l=h=>+this.held.has("arrow"+h),c=l("right")-l("left"),f=l("up")-l("down");if(this.panKeys.set(r(this.panKeys.x,c,10),r(this.panKeys.y,f,10)),this.panKeys.lengthSq()&&this.turn(this.panKeys.x*(this.walking?-1:1)*t*.93,this.panKeys.y*t*.72),!this.fingers.size&&this.fling.lengthSq()>4e-4&&!e){const h=Math.exp(-t*15);this.turn(this.fling.x*(1-h)/15,this.fling.y*(1-h)/15),this.fling.multiplyScalar(h)}}if(this.optics.active)return this.optics.update(n,t,e);if(this.skyHold){n.rotation.set(r(n.rotation.x,this.pitch,14),r(n.rotation.y,this.yaw,14),0,"YXZ"),n.zoom=r(n.zoom,this.focus,12),n.fov=ke(ne.radToDeg(2*Math.atan(.357/n.aspect)),43,88),n.updateMatrixWorld(),n.updateProjectionMatrix();return}const o=this.mount?n.fov:r(n.fov,(s?this.place!==0:this.walking)?n.aspect<.82?this.phoneFov():48:this.squareFov(),4.8);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix());const a=r(n.zoom,this.focus,this.touching?16:5.4);if(n.zoom!==a&&(n.zoom=a,n.updateProjectionMatrix()),s){const{from:l,to:c,path:f,span:h}=s;if(s.elapsed+=t,e||s.elapsed>=h){this.finish();return}const u=Eh(s.elapsed/h),d=$n(f.getPointAt(u),n.position.x,n.position.z),p=c.yaw-l.yaw,v=Math.sin(u*Math.PI)*Se(f.getLength()/3);d.y=ne.lerp(l.p.y,c.p.y,u)*(1-v)+(Zi(d.x,d.z)+.37)*v,this.apply({p:d,yaw:l.yaw+Math.atan2(Math.sin(p),Math.cos(p))*u,pitch:ne.lerp(l.pitch,c.pitch,u)+v*.028})}else if(this.walking){const l=y=>+(!this.locked&&this.held.has(y)),c=new gt(l("d")-l("a"),l("w")-l("s")).add(this.stick).clampLength(0,1);(l("shift")||this.quick&&this.stick.lengthSq())&&c.multiplyScalar(1.7);const f=this.stick.lengthSq()||c.lengthSq()===0?16:7.2;this.speed.set(r(this.speed.x,c.x,f),r(this.speed.y,c.y,f));const h=this.yaw-n.rotation.y,u=this.touching?this.fingers.size?17:24:9.5,d=r(n.rotation.y,n.rotation.y+Math.atan2(Math.sin(h),Math.cos(h)),u),p=r(n.rotation.x,this.pitch,u),v=Math.cos(d),g=Math.sin(d),m=n.position;if(this.speed.lengthSq()>0){const y=m.x,_=m.z;m.x+=(this.speed.x*v-this.speed.y*g)*t*2.73,m.z-=(this.speed.x*g+this.speed.y*v)*t*2.73;const x=m.x,T=m.z;$n(m,y,_),m.x===y&&m.z===_&&this.speed.set(0,0);const b=m.x-x,A=m.z-T;this.speed.lengthSq()&&b*b+A*A>1e-10&&t>0&&(this.speed.x+=(b*v-A*g)/(t*2.73),this.speed.y+=(-b*g-A*v)/(t*2.73),this.speed.clampLength(0,1.7))}this.mount||(m.y=r(m.y,Zi(m.x,m.z),4.3)),this.apply({p:m,yaw:d,pitch:p})}else{for(const l of Ev)this.current[l]=r(this.current[l],this.goal[l],this.touching?18:l==="zoom"?5.6:7.8);this.apply(this.orbit(this.current))}}}const Av="致每一位途经冬夜的人",Cv=`见字如晤。

我想送你一场雪，一片星空，还有一棵永远为来客亮着灯的圣诞树。

于是，便有了这个小小的世界。

也许这一年，你有过许多值得珍藏的瞬间，也有一些没能如愿的故事。

有人相逢，有人告别；有些愿望实现了，有些仍在等待春天。

但至少在今夜，不必急着赶路。

你可以去森林里听风，去山丘上看星星，也可以在圣诞树下，为自己许一个小小的愿望。

或者什么也不做，只是安静地看一场我为你下的雪。

愿我们在漫长的岁月里，依然保有对世界的好奇、对美好的期待，以及重新出发的勇气。

愿远方有星光，归途有灯火。

谢谢你来过我的冬夜。`,Rv="L",ba={title:Av,text:Cv,sender:Rv},Pv={title:"To everyone passing through this winter night",text:`Reading these words, imagine us sitting face to face.

I wanted to give you a snowfall, a sky full of stars, and a Christmas tree that always keeps a light on for visitors.

And so this little world came to be.

Perhaps this year gave you moments you’ll treasure, and stories that didn’t quite turn out as you’d hoped.

Some people met. Others said goodbye. Some wishes came true, and some are still waiting for spring.

Tonight, at least, there’s no need to hurry.

Listen to the wind in the woods. Watch the stars from the hill. Or stand beneath the Christmas tree and make a little wish of your own.

You could also do nothing at all, and simply watch the snow I made fall for you.

May the years leave us curious about the world, hopeful for the good that lies ahead, and brave enough to begin again.

May there be stars in the distance and lights on the road home.

Thank you for spending a little of your night in mine.`};let Pl;Ia(()=>{Pl&&Ru(Pl)});function Ru(i,t="",e=!1){const n=!e&&i.title===ba.title&&i.text===ba.text&&i.sender===ba.sender;Pl=n?i:void 0;const s=n&&Us()?{...i,...Pv}:i,r=l=>document.getElementById(l),o=[];for(const[l,c]of s.text.split(/\n{2,}/).entries()){l&&o.push(document.createTextNode(`

`));const f=document.createElement("span");f.textContent=c,o.push(f)}const a=r("dear");if(a.textContent=s.title||(Us()?"Dear visitor,":"致来访的你，"),s.title==="致每一位途经冬夜的人"){const l=document.createElement("span");l.textContent=s.title.slice(4),a.replaceChildren(s.title.slice(0,4),l)}r("bodyText").replaceChildren(...o),r("valediction").textContent=s.closing||"",r("byline").textContent=s.sender,r("seal").textContent=t}var Lv={text:`见字如晤。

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

December, 2026`};function sc(i){return location.pathname+"?quality="+i+(new URLSearchParams(location.hash.slice(1)).has("winter")?"":location.hash)}function Pu(i,t,e){const n=document.querySelector("#mail");Ru(Lv),document.getElementById("personalView").hidden=!1,n.onclose=e,document.getElementById("fold").onclick=()=>{n.close(),e()};const s=async()=>{n.open||n.showModal(),n.scrollTop=0,e()};return{local:!0,show:s,receive:s,hasLink:()=>!1,hasLetter:()=>!1,hasPublic:()=>!1}}const Dv="/p8c1-preview/assets/noel.mp3",Iv="/p8c1-preview/assets/carol.mp3",Uv="/p8c1-preview/assets/sleigh.mp3",Nv="/p8c1-preview/assets/time.mp3",Fv="/p8c1-preview/assets/home.mp3",zv={noel:Dv,carol:Iv,sleigh:Uv,time:Nv,home:Fv},Ll=Cr().get("encore"),gi=Ll==="time"||Ll==="home",is=Ll==="home"?"home":"time",ln={first:9,ink:11.64,crest:is==="home"?20.52:19.98,get name(){return this.crest+.95},get wish(){return this.name+4.2},end:39};function kv(i){if(i<ln.ink)return i;const t=17.59;return i>=ln.crest?t+i-ln.crest:ln.ink+(i-ln.ink)*(t-ln.ink)/(ln.crest-ln.ink)}const ar=.26;function Ov(i){const t=Math.round(i.sampleRate*ar);for(let e=0;e<i.numberOfChannels;e++){const n=i.getChannelData(e);for(let s=0;s<t;s++){const r=s*Math.PI/(2*(t-1)),o=n.length-t+s;n[o]=n[o]*Math.cos(r)+n[s]*Math.sin(r)}}}function Bv(i){let t;try{t=new BroadcastChannel("winter.preview.L.playback"),t.onmessage=e=>{e.data==="listen"&&i()}}catch{}return()=>t?.postMessage("listen")}class Ar extends Error{constructor(t){super(t),this.reason=t}reason}async function Ah(i,t){const e=new AbortController,n=window.setTimeout(()=>e.abort(),8500);try{const s=await fetch(zv[i],{signal:e.signal,cache:t?"reload":"default"});if(!s.ok)throw Error("HTTP");const r=await s.arrayBuffer();if(!r.byteLength)throw Error("empty response");return r}catch{throw new Ar("network")}finally{clearTimeout(n)}}async function Hv(i,t){let e=0;try{return await Promise.race([i.decodeAudioData(t),new Promise((n,s)=>{e=window.setTimeout(()=>s(new Ar("decode")),4500)})])}catch{throw new Ar("decode")}finally{clearTimeout(e)}}class Vv{constructor(t){this.changed=t}changed;buffers=new Map;pending=new Set;failed=new Map;prepared;prepare(t){this.prepared?.clip===t||this.buffers.has(t)||this.pending.has(t)||this.failed.has(t)||(this.prepared={clip:t,bytes:Ah(t,!1).catch(()=>null)})}async load(t,e,n=!1){if(this.buffers.has(e)||this.failed.has(e)||this.pending.has(e))return;const s=this.prepared?.clip===e?this.prepared:void 0;s&&(this.prepared=void 0),this.pending.add(e),this.changed();for(let r=0;r<2;r++)try{let o;if(!r&&!n&&s){const l=await s.bytes;if(!l)throw new Ar("network");o=l}else o=await Ah(e,n||r>0);const a=await Hv(t,o);e==="carol"&&Ov(a),this.buffers.set(e,a),this.failed.delete(e);break}catch(o){if(r===1||t.state==="closed"){this.failed.set(e,o instanceof Ar?o.reason:"decode");break}await new Promise(a=>window.setTimeout(a,330))}this.pending.delete(e),this.changed()}}const _i={forest:{clip:"noel",at:0,inPoint:.97,length:10.6,level:2.48,fade:1.6,tail:2.3},lighting:{clip:"carol",at:0,inPoint:13.14,length:1/0,level:2.52,fade:5.2,tail:0},watch:{clip:"sleigh",at:3.12,inPoint:.24,length:15.75,level:1.02,fade:2.1,tail:2.54},ending:{clip:is,at:ln.first,inPoint:.04,length:29.35,level:is==="home"?.52:.56,fade:5.7,tail:8.24}},vi=[{..._i.forest,inPoint:.08,length:25.65,fade:1.85,tail:5.8},{clip:"home",at:0,inPoint:.14,length:29.15,level:.34,fade:5.8,tail:6.4}],Gv=5.8,ro=i=>Math.max(0,Math.min(1,i));function Ji(i,t,e){const n=i.gain,s=i.context.currentTime;if(n.cancelAndHoldAtTime)n.cancelAndHoldAtTime(s);else{const r=n.value;n.cancelScheduledValues(s),n.setValueAtTime(r,s)}n.linearRampToValueAtTime(t,s+e)}class Wv{ctx;master;wind;bed;duck;fx;attenuation=1;voice;outgoing=new Set;cursor=_i.lighting.inPoint;soloIn=10+Math.random()*5;arriving=!1;phrase=0;playedPhrase=!1;forestDone=!1;nearTree=!0;airZone=-1;records=new Vv(()=>this.onStatus());clock=0;last=-1;scene="air";rest=0;paused=!1;waiting=0;resumePending=!1;resumeAttempt=0;resumeTimer=0;onStatus=()=>{};tree=!0;enabled=!1;level=.42;get state(){return this.ctx?.state??"off"}get needsGesture(){return this.enabled&&!this.paused&&this.state!=="running"&&!this.resumePending}get loading(){return this.enabled&&!this.paused&&(this.resumePending||!!this.currentClip&&this.records.pending.has(this.currentClip))}get failure(){return this.enabled&&!this.paused&&this.currentClip?this.records.failed.get(this.currentClip):void 0}get unavailable(){return!!this.failure}get currentClip(){if(!(this.scene==="watch"&&this.clock>=_i.watch.at+_i.watch.length)&&!(this.scene==="ending"&&this.clock>=_i.ending.at+_i.ending.length))return this.scene==="forest"||this.scene==="air"?vi[this.phrase].clip:this.scene==="hush"?is:_i[this.scene].clip}get info(){const t=this.voice;return{scene:this.scene,playing:!!t,tail:[...this.outgoing][0]?.clip??null,tails:this.outgoing.size,soloIn:this.soloIn,offset:t?.offset,clock:this.clock,failed:[...this.records.failed],ready:[...this.records.buffers.keys()],theme:is,tree:this.tree,enabled:this.enabled,attenuation:this.attenuation,clip:t?.clip??null,wind:this.wind?.gain.value,head:t?t.source.context.currentTime-t.start:null,gain:t?.gain.gain.value,loop:t?.source.loop||!1}}constructor(){document.addEventListener("visibilitychange",()=>this.visibility(document.hidden)),window.addEventListener("pagehide",e=>{e.persisted?this.visibility(!0):this.ctx?.close().catch(()=>{})}),window.addEventListener("pageshow",()=>this.visibility(document.hidden));const t=e=>{e.target instanceof Element&&e.target.closest("#sound,#music")||this.needsGesture&&this.resume()};window.addEventListener("pointerup",t,!0),window.addEventListener("touchend",t,{capture:!0,passive:!0}),window.addEventListener("keydown",t,!0)}visibility(t){this.paused=t;const e=this.ctx;t?(++this.resumeAttempt,clearTimeout(this.resumeTimer),this.resumePending=!1,e?.state==="running"&&e.suspend().then(()=>{!this.paused&&this.enabled&&this.resume()},()=>{})):this.enabled&&this.resume(),this.onStatus()}resume(){const t=this.ctx;if(!t||this.paused||!this.enabled||this.resumePending||t.state==="running")return;const e=++this.resumeAttempt;this.resumePending=!0;const n=()=>{e===this.resumeAttempt&&(clearTimeout(this.resumeTimer),this.resumePending=!1,this.onStatus())};this.resumeTimer=window.setTimeout(n,1400);try{t.resume().then(n,n)}catch{n()}this.onStatus()}prepare(t){this.records.prepare(t&&this.tree?"carol":vi[0].clip)}prepareWatch(){!this.enabled||!this.ctx||(this.records.failed.delete("sleigh")?this.records.load(this.ctx,"sleigh",!0):this.warm("sleigh"))}retry(){this.resume();const t=this.currentClip;t&&this.records.failed.delete(t)&&this.ctx&&this.records.load(this.ctx,t,!0)}masterBus(){const t=this.ctx=new AudioContext;t.addEventListener("statechange",()=>{t.state==="running"&&(clearTimeout(this.resumeTimer),this.resumePending=!1),this.onStatus()});const e=(a,l=1)=>{const c=t.createGain();return c.gain.value=l,c.connect(a),c};this.master=e(t.destination,0),this.wind=e(this.master,.045),this.duck=e(this.master),this.bed=e(this.duck);const n=t.createBuffer(1,t.sampleRate*5,t.sampleRate),s=n.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;const r=t.createBufferSource(),o=t.createBiquadFilter();r.buffer=n,r.loop=!0,o.type="lowpass",o.frequency.value=417,r.connect(o),o.connect(this.wind),r.start()}enter(t){if(t&&this.tree){this.warm("carol");return}this.voice||this.scene==="forest"||(this.arriving=!0,this.soloIn=0,this.warm(vi[this.phrase].clip))}async warm(t){!this.ctx||this.records.buffers.has(t)||this.records.pending.has(t)||this.records.failed.has(t)||(await this.records.load(this.ctx,t),t==="noel"&&this.enabled&&this.tree&&this.records.buffers.has(t)&&this.prepare(!0))}relight(){this.tree&&this.nearTree&&this.release(this.scene==="forest"?1.65:.16),this.cursor=_i.lighting.inPoint,this.enabled&&this.tree&&(!this.records.buffers.has("carol")&&this.ctx?.state==="running"&&this.chime(2),this.warm("carol"))}carolPosition(t,e,n){const s=t+e;return s<n?s:ar+(s-ar)%(n-ar)}fadeVoice(t,e){const n=t.source.context.currentTime,s=Math.max(0,Math.min(e,t.stopAt-n));s!==0&&(Ji(t.gain,0,s),t.stopAt=Math.min(t.stopAt,n+s+.025),t.source.stop(t.stopAt))}release(t=.32,e=!1){if(e)for(const n of this.outgoing)this.fadeVoice(n,t);if(this.voice){const n=this.voice,{source:s,clip:r,start:o,offset:a}=n;this.outgoing.add(n),r==="carol"&&(this.cursor=this.carolPosition(a,s.context.currentTime-o+t,s.buffer.duration)),this.fadeVoice(n,t),this.voice=void 0}this.fx&&(Ji(this.fx,0,Math.min(.48,t)),this.fx=void 0)}play(t,e,n=!1){const s=this.ctx,r=this.records.buffers.get(t.clip),o=t.clip==="carol",a=o?1/0:Math.min(t.length,(r?.duration??0)-t.inPoint);if(!r||this.records.failed.has(t.clip)||e<0||e>a-.16||this.voice||!n&&this.outgoing.size)return!1;const l=s.createBufferSource(),c=s.createGain(),f=s.currentTime,{fade:h,tail:u,level:d}=t;l.buffer=r,l.connect(c);const p=this.scene==="watch"?s.createBiquadFilter():void 0;if(p?(p.type="lowpass",p.frequency.value=3680,p.Q.value=.36,c.connect(p),p.connect(this.duck)):c.connect(o?this.bed:this.duck),c.gain.setValueAtTime(0,f),o)l.loop=!0,l.loopStart=ar,l.loopEnd=r.duration,c.gain.linearRampToValueAtTime(d*.61,f+.49),c.gain.linearRampToValueAtTime(d,f+h);else{const y=_=>d*Math.min(ro(_/h),ro((a-_)/u));for(const _ of[e+.09,h,a-u,a])_>=e+.09&&c.gain.linearRampToValueAtTime(y(_),f+_-e)}const v=o?this.cursor:t.inPoint+e,g=o?1/0:f+a-e,m={source:l,gain:c,clip:t.clip,offset:v,start:f-(o?0:e),stopAt:g};l.onended=()=>{l.disconnect(),c.disconnect(),p?.disconnect(),this.voice===m&&(this.voice=void 0),this.outgoing.delete(m)};try{l.start(f,v),o||l.stop(g)}catch{return l.disconnect(),c.disconnect(),p?.disconnect(),this.records.failed.set(t.clip,"output"),this.onStatus(),!1}return this.voice=m,!0}forest(){vi[this.phrase];const t=vi[this.phrase+1];if(this.voice){const n=this.ctx.currentTime,s=this.voice.stopAt-n;this.clock=n-this.voice.start,t&&s<15&&this.warm(t.clip),t&&s<=Gv&&s>.17&&this.records.buffers.has(t.clip)&&(this.release(s),this.phrase++,this.clock=0,this.playedPhrase=this.play({...t,fade:s},0,!0));return}if(this.playedPhrase){if(!t){this.forestDone=!0;return}this.phrase++,this.playedPhrase=!1,this.clock=0}const e=vi[this.phrase];this.records.failed.has(e.clip)&&this.phrase===0&&(this.phrase=1,this.onStatus()),this.warm(vi[this.phrase].clip),this.playedPhrase=this.play(vi[this.phrase],0)}ping(t,e,n,s=0){const r=this.ctx,o=r.currentTime+s;this.fx||(this.fx=r.createGain(),this.fx.connect(this.master));const a=this.fx;for(const l of[1,2.016,3.87]){const c=r.createOscillator(),f=r.createGain();c.frequency.value=t*l,f.gain.setValueAtTime(1e-5,o),f.gain.exponentialRampToValueAtTime(e/l**2.3,o+.021),f.gain.exponentialRampToValueAtTime(1e-5,o+n/Math.sqrt(l)),c.connect(f),f.connect(a),c.start(o),c.stop(o+n+.05),c.onended=()=>{c.disconnect(),f.disconnect()}}}gather(){!this.enabled||this.ctx?.state!=="running"||this.paused||(this.rest=this.ctx.currentTime+1.9,this.ping(587.33,.016,3.6),this.ping(880,.011,3.25,.31),this.ping(1174.66,.007,3.9,.89),this.ping(1760,.0034,2.84,1.48))}chime(t,e=!1){if(!this.enabled||this.ctx?.state!=="running"||this.scene==="ending"||this.scene==="hush"||this.scene==="watch"||this.ctx.currentTime<this.rest)return;const n=this.ctx,s=n.currentTime;this.rest=s+.21,this.fx&&(Ji(this.fx,0,.05),this.fx=void 0),Ji(this.duck,.45,.09),this.duck.gain.linearRampToValueAtTime(1,s+1.62);const r=[392,440,523.25,587.33,659.26,784,329.63][t%7];this.ping(r,e?.037:.032,1.72),e&&this.ping(r*1.5,.025,2.12,.56)}tick(t,e,n,s,r,o,a,l,c){if(this.paused)return;const f=this.enabled&&this.ctx?.state==="running";this.nearTree=o<(this.nearTree?19:15);const h=r&&this.tree&&this.nearTree,u=!t&&!h&&f&&this.level>0;u&&a&&this.scene!=="forest"&&(this.soloIn=Math.max(0,this.soloIn-n)),(t||h||!this.enabled)&&(this.arriving=!1);const d=u&&(this.scene==="forest"?!this.forestDone:(a||this.arriving)&&this.soloIn===0),p=t??(h?"lighting":d?"forest":"air"),v=this.currentClip,g=p!==this.scene||!!t&&e<this.clock-.1;if(g&&(this.scene==="forest"&&(this.soloIn=26+Math.random()*12),p==="forest"&&(this.phrase=0,this.playedPhrase=!1,this.forestDone=!1),p==="air"&&["ending","hush","watch"].includes(this.scene)&&(this.soloIn=Math.max(14,this.soloIn)),this.release(p==="hush"||p==="ending"?4.65:p==="watch"?2.1:p==="lighting"?1.65:1.2,!0),this.scene=p,this.last=-1,this.clock=0,this.onStatus(),this.ctx&&Ji(this.duck,1,.35)),p==="forest"?this.arriving=!1:this.clock=e,!g&&v!==this.currentClip&&this.onStatus(),!f||!this.ctx)return;const m=this.clock,y=p==="ending"||p==="hush",_=l<5?0:o>17?2:1,T=(y?.021:p==="watch"?.014:[.029,.045,.054][_])*(c>.5&&a?1.06:1);if((g||this.last===-1||this.airZone!==T)&&(Ji(this.wind,T,y?5.6:1.5),this.airZone=T),p==="air"||p==="hush"){p==="hush"?this.warm(is):u&&a&&this.soloIn<3&&this.warm(vi[0].clip),this.last=m;return}if(p==="lighting"){const A=ro((o-5)/14),L=1-.94*A*A*(3-2*A);(g||this.last===-1||Math.abs(this.attenuation-L)>.012)&&(this.attenuation=L,this.bed.gain.setTargetAtTime(L,this.ctx.currentTime,.23))}if(p==="forest"){this.forest(),this.last=this.clock;return}const b=_i[p];if(s&&(p==="watch"||p==="ending")||m>=b.at+b.length){this.voice&&this.release(.78),this.last=m;return}if(this.warm(b.clip),p==="watch"){const A=Math.floor((m-2.64)/.63);if(A>=0&&A<25&&this.last<2.64+A*.63&&m-(2.64+A*.63)<.13){const L=.005*Math.sin(Math.PI*(A+1)/26);this.ping(A%2?2215:1976,L,.42),this.ping(2877,L*.36,.27,.046)}}this.play(b,m-b.at),this.last=m}volume(t){this.level=ro(t),this.ctx&&Ji(this.master,this.enabled?this.level:0,.145)}toggle(){this.ctx||this.masterBus();const t=this.ctx;clearTimeout(this.waiting),this.enabled=!this.enabled,this.enabled?(this.last=-1,this.records.failed.clear(),this.resume()):(++this.resumeAttempt,clearTimeout(this.resumeTimer),this.resumePending=!1,this.release(.115,!0),this.waiting=window.setTimeout(()=>{this.enabled||t.suspend().then(()=>{this.enabled&&!this.paused&&this.resume()},()=>{})},220)),this.volume(this.level)}}const it=i=>document.getElementById(i),nn=i=>document.getElementById(i),Gt=(i,t)=>it(i).hidden=!t,ce=(i,t)=>pn(it(i),t),Ye=(i,t)=>document.body.classList.toggle(i,t),Ea=i=>Se(i)**2*(3-2*Se(i)),Ch="winter.preview.L.stockings.v1",Ta=["亲爱的你","愿你走过最长的夜，也总有一盏灯为你留着。","一位冬夜来客"],er=["to","message","from"],Aa={handbook:["冬夜漫游指南","A Winter Companion"],travel:["漫游冬夜","The Winter Walk"],options:["冬夜设置","Christmas Nocturne"],collection:["遗落的圣诞袜","The Lost Stockings"],compose:["写一张玻璃信笺","A Winter Wish"]},Xv=["愿每一次出发，都有一条闪着星光的小路。","愿门前的铃声，常常捎来好消息。","愿寄向远方的心意，都有人轻轻拆开。"],dn=Cr();function qv(i,t,e,n,s,r,o,a,l){const c=dn.has("review")&&dn.has("gather")&&!gi,f=dn.has("review")&&dn.has("sky"),h=new j1,u=new Wv,d=document.querySelector("dialog"),p=e.camera,v=new uv(p,i),g=matchMedia("(prefers-reduced-motion: reduce)");let m=g.matches,y=!1,_=!1,x="free",T=0,b=0,A=-1,L=-1,M=-1,S=0,P=0,F="",V=-1;const H=!dn.has("review")&&!dn.has("lit")&&!gi;function U(R){try{return localStorage.getItem("winter.preview.L."+R)}catch{return null}}function G(R,q){try{localStorage.setItem("winter.preview.L."+R,String(q))}catch{}}let W=-1,X=100,ot=!1,nt=dn.has("lit")||H&&U("lamps")==="true";u.tree=U("carol")!=="false";const wt=Number(U("volume")??42);Number.isFinite(wt)&&u.volume(wt/100),nn("volume").value=String(Math.round(u.level*100));let kt=U("sound")!=="false";const Wt=Bv(()=>{u.enabled&&Je(!1)});function Zt(){it("withSound").ariaPressed=String(kt),ce("withSound",kt?"♪ 声音开":"♪ 静音")}Zt();function te(){it("light").ariaPressed=String(nt),ce("light",nt?"熄灯":"点亮"),it("carol").ariaPressed=String(u.tree),ce("carol","圣诞树音乐 · "+(u.tree?"开":"关"));const R=typeof AudioContext>"u",q=u.needsGesture?"轻触画面恢复声音。":u.loading?nt&&u.tree?"树下的音乐正在准备…":"声音正在准备…":u.failure==="network"?"音乐未下载完成，轻触音符重试。":u.failure==="decode"?"音乐解码失败，轻触音符重试。":u.failure==="output"?"声音未能播放，轻触音符重试。":"";Gt("soundNotice",!!q&&x!=="opening"&&u.level>0),ce("soundNotice",q),it("sound").ariaPressed=String(u.enabled),ce("sound",R?"无音频":u.enabled?"♪ 聆听":"♪ 静音"),ce("music",R?"无音频":u.enabled?"静音":"开启声音"),ce("soundStatus",q||(R?"当前浏览器无法播放声音。":u.enabled?u.level===0?"音量已调至零。":nt?u.tree?"树下的乐声随脚步渐近、渐远。":"灯火依旧。回到雪地后，风声与乐声会自然交替。":"走进风里，钢琴与弦乐会交替响起。":"声音已关闭，灯光可以独立点亮。"))}u.onStatus=te,te(),kt&&typeof AudioContext<"u"&&!c&&!gi&&u.level>0&&u.prepare(nt),it("light").onclick=()=>{x==="free"&&(nt=!nt,H&&G("lamps",nt),X=nt?0:100,nt&&u.relight(),vt(),te(),o())};const Y=e.optics;let st=!0,Et=0,Ct="",Nt=-1;const Tt=_v(p,n.beacons),ge=[0,1,4,3,2],D=()=>ge.find(R=>!K.includes(R))??-1;let ct=!1,K=[],tt=0;try{const R=JSON.parse(localStorage.getItem(Ch)??"[]");Array.isArray(R)&&(K=so.map((q,ut)=>ut).filter(q=>R.includes(q)).sort((q,ut)=>R.indexOf(q)-R.indexOf(ut)))}catch{}c&&(K=[0,1,2,3,4]),h.restore(!c&&K.length===5),!c&&K.length===5&&U("reunion")==="true"&&h.invite(K[4]);const Q=(R,q=2.9)=>{ce("toast",R),Gt("toast",!0),tt=q};function St(){if(!(c||gi||f))try{localStorage.setItem(Ch,JSON.stringify(K))}catch{Q("无法使用本地存储，本次进度仅保留到关闭页面。")}}function at(){ce("album","圣诞袜 "+K.length+"/5"),r(A,P,K),a(K),o()}at();const dt=()=>{e.locked=v.active||t.active||x!=="free"&&x!=="arrival"&&x!=="tour"&&!e.skyHold||d.open||it("mail").open||!it("wish").hidden,e.locked&&e.stop()};if(typeof AudioContext>"u"){for(const R of["music","sound"])it(R).disabled=!0,ce(R,"无音频");nn("volume").disabled=!0,it("carol").disabled=!0}let Bt=0;Gt("arrivals",!c&&!gi),Gt("withSound",typeof AudioContext<"u");function Yt(R){Ye("quietMail",R),e.still=m=R,it("reduce").ariaPressed=String(R),it("tour").disabled=R,cr(it("tour"),"title",R?"请先在设置中关闭减少动态":""),it("cinema").disabled=R,it("byFilm").disabled=R||it("enter").disabled,cr(it("byFilm"),"title",R?"请先在设置中关闭减少动态":""),R&&x==="tour"&&xe(),R&&x==="ending"&&(V=ln.end)}Yt(m),g.onchange=()=>Yt(g.matches),it("reduce").onclick=()=>Yt(!m);function C(){const R=v.active;t.close(),v.close(),R&&e.settle(),dt(),ce("detail","细看"),Gt("note",!1),Gt("mailAction",!1),A=L=-1,r(-1,0,K),s(-1,0),P=0,o()}function w(){if(!v.active||m)return C();t.close(),v.collect(),Gt("note",!1)}it("dismiss").onclick=w,it("detail").onclick=()=>{if(v.item){t.active?(t.close(),v.item.visible=!0,ce("detail","细看")):(t.open(v.item),t.animate(1),v.item.visible=!1,ce("detail","回到雪地")),o();return}const R=Tt.targets.find(q=>q.kind+q.i===F);R&&e.framePrize(R.p.clone().add(A>=0?new j(A===2?-.089:0,.713,.74):L>=0?new j(0,.232,.08):new j))};let O="";function $(){const R=O.split("　·　");it("note").querySelector("em").textContent=Us()?["Hope","Memory"].includes(R[0])?"The Lost Stockings · "+R[0]:["The Guiding Star","Bells of Joy","Letters in the Snow"].includes(O)?"A Christmas Gift":O:O}Ia($);function ft(R,q,ut,Pt=!1){const ie=it("note");O=R,$(),pn(ie.querySelector("h2"),q),pn(ie.querySelector("p"),ut),Gt("detail",v.active||e.walking&&M>=0),Gt("note",!0),Gt("reply",Pt)}function et(){it("list").replaceChildren(),ge.forEach((R,q)=>{const[ut,Pt,,ie,Fe]=so[R],qe=document.createElement("button");pn(qe,K.includes(R)?"✧　"+ut+" · "+Pt:"◇　线索 "+(q+1));const Mn=document.createElement("span");pn(Mn,K.includes(R)?ie:"…"),qe.append(Mn),qe.onclick=()=>{Nt=K.includes(R)?-1:R,ce("clue",K.includes(R)?so[R][2]:Fe)},it("list").append(qe)}),Gt("help",D()>=0||h.flying),Nt=-1,ct=!1,ce("reset","重置进度"),ce("clue",h.flying?"微光正飞往树顶。望远镜旁的山丘也能看见它们。":K.length===5?"五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"点一行读线索。找到挂在雪地里的袜子，轻触它。")}function Rt(R){R==="travel"&&ht.map(),R==="collection"&&et(),vt();for(const q of Object.keys(Aa))Gt(q,R===q);d.classList.toggle("crystal",R==="compose"),ce("heading",Aa[R][0]),ce("sub",Aa[R][1]),d.open||d.showModal(),d.scrollTop=0,dt()}it("back").onclick=()=>d.close(),d.onclose=dt,d.onclick=R=>{if(R.target===d){const q=d.getBoundingClientRect();(R.clientX<q.left||R.clientX>q.right||R.clientY<q.top||R.clientY>q.bottom)&&d.close()}},it("more").onclick=it("helpReturn").onclick=()=>Rt("options"),it("helpBook").onclick=it("book").onclick=()=>Rt("handbook"),it("album").onclick=()=>Rt("collection"),it("map").onclick=()=>Rt("travel"),it("reset").onclick=()=>{if(!ct){ct=!0,ce("reset","确认清空五只袜子？");return}l.cancel(),G("reunion",!1),K=[],h.restore(!1),C(),St(),at(),et(),F=""};function vt(){Gt("lesson",!1),Et=0}const Ft=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Ut=new Set,ht=V1(Ft,()=>{he(!0),rt(7)},()=>{Q("可点右上角「指南」重新查看操作。",4.5)});e.onLookGesture=R=>ht.look(R),it("practice").onclick=()=>{d.close(),C(),vt(),he(!0),ht.start(),Me()};let At="",Xt=0;function _t(R,q){!R||Ut.has(R)||Et||tt||!it("note").hidden||(Ut.add(R),ce("lesson",q),Gt("lesson",!0),Et=4.9)}function yt(){(U("encounter")||Bt===0)&&Ut.add("fir"),Bt===0&&!U("encounter")&&ht.start()}function Vt(R){if(ht.active||h.flying||l.id>=0||!ue()||Et||tt||!it("note").hidden||e.stick.lengthSq())return;const q=Le(),ut=e.place,Pt=q?.kind==="post"?"post":ut===7||q?.kind==="gift"?"gift":ut===15?"glass":q?.kind==="lens"||ut===11?"lens":q?.kind==="sock"?"sock":ut===4?"cabin":ut===0?"fir":"";if(Pt!==At){At=Pt,Xt=0;return}if(!Pt||Ut.has(Pt)||(Xt+=R)<1.13)return;const ie={fir:"点「为我引路」，沿星屑走到树下。",gift:"轻触绿色礼盒，读 L 写给大家的信。",glass:"轻触玻璃信封，写一张可以分享的祝福。",post:"木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。",cabin:"窗边是寄信处，在线寄信暂未开放。",lens:"点「透过望远镜」，拖动看星星，"+(Ft?"双指调焦。":"滚轮调焦。"),sock:"轻触圣诞袜收藏礼物，在「圣诞袜」里重读。"};_t(Pt,ie[Pt])}function N(R){R=Th(R),ce("where",(R===5?"秘密角落":wa[R]?.[0]??"冬夜序曲")+"　·　L")}const pt=it("way");let mt;const zt=pt.querySelector("span"),xt=R=>R===15?"玻璃信笺":R===14?"木屋信箱":R>=9?"雪地线索":R===8?"树顶星":R===7?"树下礼盒":wa[R][0];function rt(R){x!=="free"||Y.active||y||(d.close(),C(),vt(),Me(),tt=0,Gt("toast",!1),e.walk(),l.start(R,p.position,e.station(R).p)||Q("往空地走两步，再试一次引路。"))}function Ht(R){const q=l.id>=0&&ue()&&it("note").hidden;if(pt.hidden===q&&Gt("way",q),!q)return;const ut=l.tick(R,p.position,p.rotation.y);if(ut>=0){Gt("way",!1),e.place=ut,N(e.place),Ye("gifts",ut===7),ht.active||Q(ut===3&&h.flying?"回望广场，看五束微光汇入树顶。":ut===8?"抬头，轻触树顶的星光。":ut===7?"到树下了，低头看看礼物。":xt(ut)+" · 环顾四周，轻触物品。");return}if(l.id<0){Q("移到空地，再选一次目的地。");return}const Pt=l.facing,Fe=(Math.abs(Pt)>1.96?"回身 · ":Pt>.62?"向左 · ":Pt<-.62?"向右 · ":p.rotation.x>.38?"低头 · ":"")+xt(l.id);mt!==Fe&&(mt=Fe,pn(zt,Fe),cr(pt,"aria-label",Fe+"，取消引路"))}pt.onclick=()=>{l.cancel(),Gt("way",!1)},e.onHome=()=>rt(0);function qt(R,q){l.cancel(),tt=0,Gt("toast",!1),vt(),d.close(),C(),M=-1,n.sway(-1,0),e.go(R,q),N(R)}wa.forEach(([R,q],ut)=>{const Pt=document.createElement("button"),ie=document.createElement("span");Pt.id="go"+ut,pn(Pt,R),ie.textContent=ut===5?"✧":q,Pt.append(ie),Pt.onclick=()=>rt(ut),it("places").append(Pt)}),it("home").onclick=()=>rt(0);for(const[R,q]of[["atFir",7],["atPost",14],["atGlass",15]])it(R).onclick=()=>rt(q);function he(R){st=R,it("walk").ariaPressed=String(!R&&x!=="tour"),it("journey").ariaPressed=String(R&&x!=="tour"),it("cinema").ariaPressed=String(x==="tour"),ce("hint",Ft?"摇杆漫步　·　拖动环顾":R?"旅程　·　拖动环顾　·　E 触碰":"探索　·　WASD 移动　·　Shift 快走　·　E 触碰")}he(!0);for(const R of["reverseX","reverseY"]){const q=ut=>{e[R]=ut,it(R).ariaPressed=String(ut)};q(U(R)==="true"),it(R).onclick=()=>{q(!e[R]),G(R,e[R])}}nn("sensitivity").value=U("sensitivity")??(matchMedia("(pointer:coarse)").matches?"74":"100"),e.sensitivity=+nn("sensitivity").value/100,nn("sensitivity").oninput=()=>{e.sensitivity=+nn("sensitivity").value/100,G("sensitivity",+nn("sensitivity").value)},it("journey").onclick=()=>{he(!0),rt(h.flying?3:K.length===5?8:K.length?D()+9:7)},it("walk").onclick=()=>{ht.stop(),l.cancel(),he(!1),d.close(),e.walk(),Q(Ft?"拖动环顾　·　左下摇杆漫步":"拖动环顾　·　WASD 漫步")},it("guide").onclick=()=>Rt("collection"),it("help").onclick=()=>{const R=Nt>=0?Nt:D();R>=0?rt(R+9):h.flying&&rt(3)},it("cinema").onclick=()=>{d.close(),it("tour").click()};let le=0;function Me(){le=0,document.body.classList.contains("atRest")&&Ye("atRest",!1)}for(const R of["pointerdown","pointermove","keydown","focusin","pageshow","resize"])window.addEventListener(R,Me,{passive:!0});it("quick").onclick=()=>{e.quick=!e.quick,it("quick").ariaPressed=String(e.quick),ce("quick",e.quick?"快走中":"快走")};const Pe=it("pad");let cn=0,He=0,B=29;function lt(R){e.stick.set((R.clientX-cn)/B,(He-R.clientY)/B).clampLength(0,1);const q=e.stick.length();if(q>.105){const ut=(q-.105)/.895;e.stick.setLength(ut*(.65+.35*ut))}else e.stick.set(0,0);Pe.firstElementChild.setAttribute("style","transform:translate("+e.stick.x*21+"px,"+-e.stick.y*21+"px)")}let Ot,jt;function oe(){const R=Ot;Ot=jt=void 0,e.stopStick(),Pe.firstElementChild.removeAttribute("style"),R!==void 0&&Cl(Pe,R)}e.onStop=oe,Pe.onpointerdown=R=>{if(e.locked||e.optics.active||Ot!==void 0||R.button!==0)return;const q=Pe.getBoundingClientRect();if(cn=q.left+q.width/2,He=q.top+q.height/2,B=R.pointerType==="touch"?Math.min(q.width,q.height)*.382:29,R.pointerType==="touch"&&Math.hypot(cn-R.clientX,He-R.clientY)<11&&(cn=R.clientX,He=R.clientY),!!Tu(Pe,R.pointerId)){if(e.walk(),e.cancelTap(),e.locked||!Pe.hasPointerCapture(R.pointerId)){Cl(Pe,R.pointerId);return}Ot=R.pointerId,lt(R)}},Pe.onpointermove=R=>{R.pointerId===Ot&&(e.locked||!Pe.hasPointerCapture(R.pointerId)||R.pointerType==="mouse"&&!(R.buttons&1)?oe():lt(R))};const Te=R=>{R.pointerId===Ot&&oe()};for(const R of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(R,Te,!0);Pe.addEventListener("touchstart",R=>{R.cancelable&&R.preventDefault(),Ot!==void 0&&jt===void 0&&(jt=R.changedTouches[0]?.identifier)},{passive:!1}),Pe.addEventListener("touchmove",R=>{R.cancelable&&R.preventDefault()},{passive:!1});const Fn=R=>{Ot!==void 0&&Array.from(R.changedTouches).some(q=>q.identifier===jt)&&oe()};window.addEventListener("touchend",Fn,{capture:!0,passive:!0}),window.addEventListener("touchcancel",Fn,{capture:!0,passive:!0}),window.addEventListener("resize",()=>{Ot!==void 0&&oe()});const Ve=it("stargaze");function hn(){Y.leave(),W=-1,_n=!1,Gt("again",!1),Gt("stargaze",!1),Ct="—"}it("again").onclick=()=>{Y.viewing&&(W=0,Y.wide=!1,Y.reset(),u.prepareWatch())},it("align").onclick=()=>Y.reset();function ii(){const q=W>=2.24&&W<6.58?`听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。
不妨闭上眼睛，许个愿吧。`:Y.wide?"自由观星　·　拖动望远镜，双指或滚轮调焦":W<1.91?"拖动观星　·　滚轮或双指调焦":"";Ve.textContent!==Li(q)&&ce("stargaze",q),Ve.hidden===!!q&&Gt("stargaze",!!q)}it("carol").onclick=()=>{u.tree=!u.tree,G("carol",u.tree),te()};async function Je(R=!0){try{u.enabled||Wt(),u.toggle(),te(),R&&(kt=u.enabled,G("sound",kt),Zt())}catch{Q("声音暂未启动，请轻触右上角音符。")}finally{te()}}it("music").onclick=()=>{Je()},it("sound").onclick=()=>{u.needsGesture||u.unavailable?u.retry():Je()},nn("volume").oninput=()=>{u.volume(+nn("volume").value/100),te()},nn("volume").onchange=()=>G("volume",+nn("volume").value);const qn=Al(location.hash);if(window.addEventListener("hashchange",()=>{const R=Al(location.hash);(R.has("message")||R.has("winter"))&&location.reload()}),qn.has("winter")){for(const R of er)qn.delete(R);history.replaceState(null,"",location.pathname+location.search)}let Ae=qn.has("message"),tn=!1;function E(R=!1){er.forEach((q,ut)=>{const Pt=nn(q),ie=R?qn.get(q):null;Pt.dataset.defaulted=String(ie===null),Pt.value=(ie??Li(Ta[ut])).slice(0,Pt.maxLength)}),Gt("address",!1),ce("copied","")}E(Ae),Ia(()=>er.forEach((R,q)=>{const ut=nn(R);ut.dataset.defaulted==="true"&&(ut.value=Li(Ta[q]))}));const z=Pu(R=>{n.personalise(R),o()},R=>{n.shine(R),o()},dt),Z=(R,q=-1)=>{d.close(),C(),vt(),R==="receive"?z.receive():z.show()};it("broadcastLink").onclick=()=>Z("receive"),it("mailAction").onclick=()=>Z(L===2?"receive":F==="post0"?"sendNote":"publicTree",n.memorySlot(M));const J=()=>er.map((R,q)=>nn(R).value.trim()?nn(R).value:Li(Ta[q]));function k(){const[R,q,ut]=J();Ye("miracle",x==="ending"),Ye("instant",m||V>=ln.wish+2),x==="ending"&&(ce("poem",`愿你有勇气奔赴远方，
也有一盏灯，值得你归来。`),ce("translation",`May you find the courage to fly,
and a light to guide you home.`)),it("recipient").textContent=R,it("words").textContent=q,it("signed").textContent="— "+ut,ce("wishTitle",x==="ending"?"午夜奇迹　·　THE MIDNIGHT MIRACLE":"玻璃信笺　·　A WINTER WISH");const Pt=x==="ending";Gt("replay",Pt),Gt("linger",Pt),Gt("relay",!Pt&&Ae),Gt("editWish",!Pt&&!Ae),Gt("sendGlass",!Pt&&!Ae),ce("receipt",""),Gt("backupURL",!1),Gt("wish",!0),Gt("film",!1),Ye("silent",!0),dt()}function Mt(){Ae&&(Ae=!1,E()),C(),Gt("wish",!1),Ye("silent",!1),Rt("compose")}it("relay").onclick=it("letter").onclick=it("editWish").onclick=it("reply").onclick=Mt,ce("reply","写玻璃信笺");for(const R of er)nn(R).oninput=()=>{nn(R).dataset.defaulted="false",Gt("address",!1),ce("copied","")};it("default").onclick=()=>E(),it("read").onclick=()=>{d.close(),k()},it("sendGlass").onclick=it("copy").onclick=async()=>{const R=!it("wish").hidden,q=nn(R?"backupURL":"address"),ut=R?"receipt":"copied";let Pt;try{Pt=O1(J())}catch{ce(ut,"请检查字数和表情后再复制。");return}try{await navigator.clipboard.writeText(Pt),ce(ut,(location.origin+"/"===Tl?"已复制":"已复制 · 现有公开站兼容版")+" · 请发完整链接，含 # 后的文字。"),q.hidden=!0}catch{q.value=Pt,q.hidden=!1,q.select(),ce(ut,"长按下方文字，复制整条链接。")}};function bt(R){Ye("clear",R),R&&Gt("toast",!1)}function Lt(R){Gt("postcards",R),it("spots").setAttribute("aria-expanded",String(R))}it("spots").onclick=()=>{Gt("toast",!1),Lt(it("postcards").hidden)};let Dt=0;for(const[R,q,ut]of X1){const Pt=document.createElement("button");Pt.id="photo"+q,pn(Pt,R),Pt.onclick=()=>{Lt(!1),Gt("toast",!1);const ie=()=>{l.cancel(),ht.framed(),e.tripod(Mn=>gh(q,ut,Mn)),N(e.place),Ye("gifts",!1),o()};if(m||!it("splice").animate||!it("splice").getAnimations){ie();return}const Fe=it("splice");clearTimeout(Dt),Fe.getAnimations().forEach(Mn=>Mn.cancel()),Fe.hidden=!1,Fe.style.opacity="0";const qe=Fe.animate([{opacity:0},{opacity:1,offset:.42},{opacity:1,offset:.58},{opacity:0}],550);Dt=window.setTimeout(()=>{y&&x==="free"&&ie()},270),qe.onfinish=()=>{Fe.hidden=!0}},it("postcards").append(Pt)}function Jt(){clearTimeout(Dt),it("splice").getAnimations?.().forEach(R=>R.cancel()),Gt("splice",!1),Lt(!1),e.tripod()}function Qt(R){ht.camera(R),Jt(),vt(),e.photograph=y=R,C(),bt(!1),Ye("taking",R),Gt("camera",R)}it("photo").onclick=()=>{Qt(!0),ht.active||Q("按 H 或轻触画面可恢复界面")},it("leave").onclick=()=>Qt(!1),it("hide").onclick=()=>bt(!0),it("still").onclick=()=>{_=!0};function Kt(){_=!1,document.querySelector("canvas").toBlob(R=>{if(!R){Q("保存失败，请稍后重试");return}const q=document.createElement("a");q.href=URL.createObjectURL(R),q.download="Christmas-Nocturne-L.png",q.click(),Q("已请求下载 "+q.download+"，请查看浏览器下载列表"),setTimeout(()=>URL.revokeObjectURL(q.href),1e4)})}function ee(R){R!=="free"&&vt(),ce("skip",R==="arrival"?"跳过运镜":"跳过"),x=R,Gt("title",R==="opening"),Ye("opening",R==="opening");const q=!["opening","free"].includes(x);Ye("playing",q),Gt("film",q),Gt("camera",!q&&y),te(),dt()}function _e(){l.cancel(),ht.stop(),d.close(),Qt(!1),M=-1,n.sway(-1,0),ee("opening"),e.go(6,0),o()}it("returnTitle").onclick=_e,c?(ce("enter","聆听微光　→"),ce("openingLine","五份礼物　·　星光汇聚　·　L")):gi&&(ce("enter","有声试听　·　归鸟　→"),ce("openingLine",(is==="home"?"Hiraeth":"There Was A Time")+"　·　Scott Buckley")),it("withSound").onclick=()=>{kt=!kt,G("sound",kt),Zt(),!kt&&u.enabled?Je(!1):kt&&u.level>0&&u.prepare(nt)},it("enter").onclick=()=>Ue(0),it("byFoot").onclick=()=>Ue(1),it("byFilm").onclick=()=>Ue(2);function Ue(R){if(x==="opening"){if(Bt=R,c){!u.enabled&&!it("sound").disabled&&Je(),ee("free"),qt(1,0),e.stand(0,23.7,new j(0,4.97,0)),he(!0),K.length===5&&!h.ready&&h.invite(0);return}if(gi){!u.enabled&&!it("sound").disabled&&Je(),$t();return}if(kt&&!it("sound").disabled&&!u.enabled&&(Je(!1),u.enter(nt)),Bt===2&&!m){tn=Ae,it("tour").click();return}Bt===1&&!U("encounter")&&G("encounter",!0),he(Bt===0),ee("arrival"),qt(0,Bt===1?0:5.9)}}function xe(){const R=x;e.skyHold&&(e.skyHold=!1,e.photograph=!1,Gt("lingerTools",!1),e.stop(),p.zoom=1,p.updateProjectionMatrix()),Ye("miracle",!1),ee("free"),bt(!1),Gt("wish",!1),Ye("silent",!1),R==="tour"&&(Jt(),N(e.place),he(st),tn&&Ae&&k(),tn=!1),R==="arrival"&&(yt(),Ae&&k()),R==="arrival"&&z.local&&z.hasLink()&&queueMicrotask(()=>{x==="free"&&!it("mail").hasAttribute("open")&&z.show()}),(R==="ending"||R==="return")&&(V=-1,n.wave.value=-10,e.go(0,0),o()),dt()}it("resume").onclick=it("exit").onclick=()=>{if(x==="arrival"||x==="tour")return e.walk();xe()};function Ee(R){b+=R;const q=it("splice");if(b<0){q.style.opacity=String(Ea(1+b/.32));return}if(b>=sr[T].seconds&&(b-=sr[T++].seconds,T===sr.length)){xe(),qt(0,0);return}const ut=sr[T].seconds;q.style.opacity=String(1-Ea(Math.min(b,ut-b)/.44)),e.frame(gh(T,b/ut,p.aspect))}it("tour").onclick=()=>{m||(l.cancel(),ht.stop(),Jt(),e.stop(),bt(!1),C(),Gt("toast",!1),Ye("gifts",!1),T=0,b=-.32,ee("tour"),he(st),Gt("splice",!0),Ee(0))};function $t(){!gi&&!h.ready||x==="return"||x==="ending"&&it("wish").hidden||(l.cancel(),ht.stop(),X=100,V=-1,d.close(),Gt("wish",!1),Ye("silent",!1),Qt(!1),ee("return"),p.position.distanceTo(e.station(0).p)<.02||m?qt(0,0):qt(0,3.73))}it("linger").onclick=()=>{x!=="ending"||it("wish").hidden||(e.settle(),e.skyHold=e.photograph=!0,Gt("wish",!1),Gt("lingerTools",!0),dt())},it("saveSky").onclick=()=>{_=!0},it("veilSky").onclick=()=>bt(!0),it("backSky").onclick=xe,it("replay").onclick=()=>{x==="ending"&&!it("wish").hidden&&$t()},it("skip").onclick=()=>{x==="return"||x==="ending"?(e.finish(),V=ln.end):x==="tour"?(xe(),qt(0,0)):e.finish()},e.onArrive=()=>{N(e.place),Ye("gifts",e.place===7),x==="arrival"?(xe(),Bt===1&&e.walk()):x==="return"&&(ee("ending"),V=m?ln.end:0)},e.onControl=()=>{Et&&vt(),(x==="arrival"||x==="tour")&&xe(),it("note").hidden||C()},window.addEventListener("keydown",R=>{if(!(it("mail").hasAttribute("open")||d.open||R.ctrlKey||R.metaKey||R.altKey)){if(e.skyHold&&R.key.toLowerCase()==="h"){bt(!document.body.classList.contains("clear"));return}if(Y.active){(R.key==="Escape"||R.key.toLowerCase()==="e"&&!R.repeat)&&hn();return}R.key.toLowerCase()==="e"&&!R.repeat&&x==="free"&&!e.locked&&!y&&(it("interact").hidden?it("next").hidden||it("next").click():it("interact").click()),R.key==="Escape"&&(document.body.classList.contains("clear")?bt(!1):x!=="opening"&&(x!=="free"||!it("wish").hidden)?it("exit").click():y?Qt(!1):ht.active?ht.stop():e.traveling?e.walk():w()),!v.active&&!t.active&&R.key.toLowerCase()==="h"&&x==="free"&&it("wish").hidden&&bt(!document.body.classList.contains("clear"))}});const Le=()=>{const R=innerWidth/2,q=innerHeight/2;if(e.place===15){const ut=Tt.find(R,q,!0,Pt=>Pt.kind==="ball"&&Pt.i===n.first+3).hit;if(ut)return ut}if((e.place===7||l.id===7)&&z.local){const ut=Tt.find(R,q,!0,Pt=>Pt.kind==="gift"&&Pt.i===2).hit;if(ut)return ut}return Tt.find(R,q,!0).hit},ue=()=>!Y.active&&!y&&x==="free"&&!e.traveling&&!e.locked;let Ne=7,_n=!1;function yn(){const R=ue()&&it("note").hidden&&tt<=0,q=R?Le():void 0;let ut="";const Pt=Th(e.place),ie=D();R&&l.id<0&&h.flying?(Ne=-3,ut="望向树顶"):R&&l.id<0&&(st||h.ready)&&!h.flying&&(h.ready?Math.hypot(p.position.x,p.position.z)>5.9?(Ne=8,ut="为我引路 · 树下"):q?.kind!=="star"&&(ut="抬头看星光",Ne=-4):!q&&ie>=0?(Ne=Pt>0&&Pt<=5&&e.place<7&&!K.includes(Pt-1)?8+Pt:!K.length&&Pt===0&&e.place!==7?7:9+ie,ut=Ne===7?"为我引路 · 礼盒":"为我引路 · 线索"):q&&q.kind!=="sock"&&ie>=0&&(Ne=9+ie,ut="为我引路 · 线索")),Y.active&&(ut="放下望远镜");const Fe=q?.kind==="ball"&&q.i===n.first+3?"写玻璃信笺":q?.kind==="post"&&Uu?"查看信箱":q?.kind==="gift"&&q.i===2&&z.local?"打开绿色礼盒":q?.kind==="ball"&&n.memorySlot(q.i)>=0?"读金色回忆":q?.kind==="star"&&h.flying?"":q?.kind==="sock"&&K.includes(q.i)?"重读留言":q?.label??"",qe=Tt.targets.find(Mn=>Mn.kind==="lens");R&&q?.kind==="sock"&&q.i===2&&Tt.sight(qe)&&!h.flying&&(ut="透过望远镜",Ne=-2),Fe+ut!==Ct&&(Ct=Fe+ut,ce("interact",Fe),Gt("interact",!!Fe),ce("next",ut),Gt("next",!!ut))}it("next").onclick=()=>{if(Y.active)return hn();if(ue()){if(Ne===-2){const R=Tt.targets.find(q=>q.kind==="lens");Tt.sight(R)&&hi(R);return}if(Ne===-3&&h.flying){oe(),e.walk(),e.stop(),e.look(Math.atan2(p.position.x,p.position.z),Math.atan2(5.6-p.position.y,Math.hypot(p.position.x,p.position.z))),e.zoom(-3);return}if(Ne===-4){e.look(Math.atan2(p.position.x,p.position.z),.74);return}Ne>=0&&rt(Ne)}},it("interact").onclick=()=>{const R=Le();R&&ue()&&hi(R)},e.onPick=(R,q)=>{if(document.body.classList.contains("clear")){bt(!1);return}if(!ue())return;vt();const{hit:ut,far:Pt}=Tt.find(R,q);ut?hi(ut):(C(),Pt&&Q(Ft?"用左下摇杆走近，或点「漫游」前往。":"按 W 走近，或点「漫游」前往。"))};function hi(R){C(),vt(),ht.pick();const{kind:q,i:ut}=R;if((q==="gift"&&l.id===7||q==="ball"&&l.id===15||q==="post"&&l.id===14)&&l.cancel(),F=q+ut,S=0,q==="star"&&h.ready){$t();return}if(q==="star"&&h.flying){Q("还有几缕微光，在回来的路上。");return}(q==="sock"||q==="gift"||q==="lens")&&(oe(),e.settle());const Pt=q==="sock"&&K.length===4&&!K.includes(ut);if(q!=="lens"&&!Pt&&u.chime(ut+2,q==="sock"||q==="gift"),n.sway(-1,0),M=-1,q==="post"){ft("Letters to the Winter","寄往冬夜","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。");return}else if(q==="lens")e.stop(),Y.begin(p),_n=!0,W=ot?19:0,ot||u.prepareWatch(),Ye("telescope",!0),Gt("align",!0);else if(q==="sock"){A=ut,v.begin(r.prizes[ut],ut,!1),dt(),K.includes(ut)||(K.push(ut),(l.id===ut+9||Pt)&&l.cancel(),Pt&&(h.invite(ut),G("reunion",!0)),St(),at());const[ie,Fe,qe,Mn]=so[ut];ft(ut===0?"Hope　·　The Unfading Light":ut===3?"Memory　·　A Heart in Snow":"The Lost Stockings　·　"+Fe,ie+"　"+Mn,qe)}else if(q==="gift"){L=ut,v.begin(s.prizes[ut],ut,!0),dt();const ie=ut===2;ft(["The Guiding Star","Bells of Joy","Letters in the Snow"][ut],["一枚引路星","一只报喜铃","一封冬夜来信"][ut],ie&&z.local?"这封来信，写给每一位走进冬夜的人。":Xv[ut],!ie||!1),Gt("mailAction",ie),ce("mailAction","阅读公开信")}else if(M=ut,q==="star")ft("North Star","树顶的星星","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。",!0);else if(ut>=n.first){if(ut===n.first&&z.hasLetter(),ut===n.first+3){if(n.memorySlot(ut)>=0){ft("A Winter Wish","玻璃信笺","写一份可分享的祝福，或读枝头获准公开的回忆。",!0),Gt("mailAction",!0),ce("mailAction","读金色回忆");return}Mt();return}if(n.memorySlot(ut)>=0){Z("publicTree",n.memorySlot(ut));return}ft("Treasures of the Fir",["封存星光","初雪","平安铃","金色回忆"][ut-n.first],["有人把一颗星星留在了松枝间。","这一片雪，过了冬天也不会融化。","铃声响起时，愿远行的人平安。","玻璃里有一封很小的信。"][ut-n.first])}else Q(["雪松的低音","铃铛的回声","琥珀色和弦","玻璃上的月光"][ut%4]);o()}if(c||gi)_e();else if(f)ee("free"),e.go(0,0),e.set({tilt:.385},!0);else if(dn.has("review")&&dn.has("exhibit"))ee("free"),e.go(15,0);else if(dn.has("review")&&dn.has("hill"))ee("free"),e.go(11,0);else if(dn.has("square")||dn.has("clean")){const R=dn.has("review")&&document.querySelector('meta[name="winter-demo"]')?dn.get("keepsake"):null;ee("free"),e.go(R==="star"?7:R==="heart"?12:R==="lamp"?9:0,0)}else _e();return{gathering:h,preview(R){!dn.has("review")||K.length!==5||(ee("ending"),V=R,Gt("wish",!1),e.finish(),o())},get cleanView(){return y||x!=="free"||!it("wish").hidden},get visitor(){return _n&&Y.viewing?W:-1},get lit(){return nt},get lighting(){return X},get filming(){return x==="ending"||x==="return"},get reduced(){return m},get snapshot(){return _},save:Kt,say:Q,get data(){return{phase:x,destination:l.id,waypoints:l.path.map(R=>[R.x,R.z]),pending:h.pending,skyHold:e.skyHold,take:x==="tour"?T:-1,shotTime:b,lit:nt,gather:h.age,crown:h.ready,visitor:_n?W:-1,optical:Y.viewing,focus:Y.magnification,audio:u.info,display:t.info,reveal:v.info,cameraZoom:p.zoom,speed:e.pace,quick:e.quick,wide:Y.wide,angles:Y.angles,opening:P,mode:x==="tour"?"Cinema":st?"Journey":"Explore",place:e.place,traveling:e.traveling||Y.active&&!Y.viewing,walking:e.walking,found:K.length,lastHit:F,memories:n.memoryCount,finalTime:V,reduced:m,music:u.state,volume:u.level}},tick(R,q){tt>0&&(tt-=R)<=0&&(tt=0,Gt("toast",!1)),Et>0&&(Et-=R)<=0&&vt(),x==="tour"?Ee(R):(x!=="ending"||e.skyHold)&&!v.active&&e.update(R,m),!Y.active&&document.body.classList.contains("telescope")&&(Ye("telescope",!1),Gt("align",!1)),_n&&Y.viewing&&(m||(W+=q),W>=16.5&&(ot=!0),Y.wide=W>=16.5||m,ii());const ut=_n&&!m&&W>17.5;it("again").hidden===ut&&Gt("again",ut),h.advance(q,m,x==="free"&&!e.locked&&!Y.active&&it("note").hidden)&&(c||G("reunion",!1),u.gather(),m||Q("五束微光正飞向树顶。山丘上也看得见。")),Tt.shining!==h.ready&&(Tt.shining=h.ready),Ht(R),yn(),ht.update(R,e.pace,x==="free"&&!e.traveling&&!e.locked&&!Y.active&&it("note").hidden&&!document.body.classList.contains("clear"),y,u.enabled),Vt(R),!ht.active&&l.id<0&&ue()&&!h.flying&&it("note").hidden&&!Et&&!tt&&!e.stick.lengthSq()?(le+=R,le>=5.8&&!document.body.classList.contains("atRest")&&Ye("atRest",!0)):Me(),document.body.classList.contains("walking")!==(e.walking&&!e.traveling)&&Ye("walking",e.walking&&!e.traveling),v.active&&(P!==1&&!v.leaving&&!t.active&&(S+=R,P=m?1:Ea(S/(L>=0?1.54:1.19)),r(A,P,K),s(L,P)),v.tick(R,m,t.active)&&o(),v.finished&&C());let Pt=0;if(M!==-1){S+=R;const Mn=m?1:Se(S/1.68);n.sway(M,Mn),Pt=Math.sin(Math.PI*Mn),Mn>=1&&(n.sway(-1,0),M=-1),o()}const ie=x==="ending";ie&&(V=Math.min(ln.end,V+q),n.wave.value=(V-.35)*1.72,e.skyHold||e.ending(V),!e.skyHold&&V>=ln.wish&&it("wish").hidden&&k());const Fe=ie&&V>=ln.name&&V<ln.wish;it("birdName").hidden===Fe&&Gt("birdName",Fe),X+=q;const qe=ie?"ending":x==="return"?"hush":_n?"watch":null;return u.tick(qe,ie?V:_n?W:qe?0:X,q,m,nt,Math.hypot(p.position.x,p.position.z),(ue()||y||x==="tour")&&!h.flying&&it("note").hidden,Math.hypot(p.position.x-10.8,p.position.z-4.1),e.pace),{pulse:Pt,t:kv(V)}}}}const sn=1185834,Yv=2367800,Ca=6496042,lr=11768169,yi=14329184,jv=new ti({vertexColors:!0,transparent:!0,depthWrite:!1,side:Oe,forceSinglePass:!0});function Is(i){const t=i.mesh(jv);return t.renderOrder=-2,t}function Zv(){const i=new An;for(const t of[-.77,.52])i.stroke(sn,[[t,.17],[t+.09,-.07],[t+.26,-.17]],.036,-.06);return i.stroke(sn,[[-1.24,.03],[-.98,-.145],[.92,-.154],[1.4,.06],[1.46,.28],[1.29,.24]],.049,.025),i.stroke(yi,[[-1.21,.005],[-.96,-.181],[.95,-.183],[1.4,.02],[1.49,.25]],.012,.078),i.oval(4793911,-.81,.68,-.18,.409,.574,.24,.2),i.enamel(sn,[[-.89,1.19],[-1.15,1.4],[-.948,1.38],[-.754,1.46],[-.76,1.24]],-.17),i.stroke(yi,[[-1.05,1.2],[-.82,1.18]],.023,.05),i.oval(Ca,-.165,.813,0,.433,.551,.264,-.27),i.oval(3942704,.082,1.39,.046,.246,.238,.19),i.oval(6175538,.322,1.374,.074,.067),i.enamel(Ca,[[-.2,1.48],[-.36,1.737],[-.668,1.567],[-.432,1.913],[-.21,1.983],[.035,1.93],[.29,1.516]],.008),i.oval(lr,-.66,1.56,.028,.114),i.oval(lr,.02,1.526,.106,.324,.088,.135,-.056),i.oval(sn,.218,1.423,.185,.022),i.enamel(lr,[[-.103,1.345],[.136,1.258],[.342,1.32],[.324,1.05],[.18,.884],[.15,.95],[-.082,.877],[-.14,1.182]],.213),i.stroke(Ca,[[-.23,.981],[.093,.773],[.408,.83]],.129,.288),i.oval(lr,.395,.837,.284,.066,.149,.111,.22),i.oval(sn,.522,.88,.248,.116,.101,.114),i.enamel(3611435,[[-1.385,1.003],[-.978,.83],[-.492,.464],[.76,.442],[1.22,.747],[1.009,.187],[.73,.03],[-.962,.04]],.348),i.stroke(yi,[[-1.382,1.027],[-1,.858],[-.51,.507],[.647,.479],[1.24,.75]],.038,.398),i.stroke(yi,[[-.953,.124],[.685,.103],[.99,.236]],.018,.4),i.star(yi,-.145,.289,.388,.144,6),i.stroke(sn,[[.994,.497],[1.072,1.02],[1.252,.964]],.031,.117),i.oval(an,1.236,.845,.14,.073,.119,.064),Is(i)}function Jv(i){const t=new An,e=new ze;t.oval(sn,0,.32,0,.668,.283,.207,.046),t.oval(sn,.491,.517,0,.182,.462,.163,-.47),t.oval(sn,.786,.943,0,.241,.177,.152,-.254),t.oval(sn,.992,.887,.039,.198,.103,.12,-.219),t.oval(i===2?16166242:sn,1.161,.852,.029,.049),t.oval(yi,.866,.99,.147,.023),t.oval(sn,.595,1.051,.03,.145,.056,.068,-.59),t.oval(sn,-.661,.409,0,.164,.068,.068,-.66),t.stroke(13145956,[[-.565,.473],[-.32,.56],[.058,.605],[.346,.587]],.011,.14),t.stroke(14921061,[[.711,1.059],[.872,1.092],[1.017,1.007]],.009,.113),t.oval(lr,-.681,.362,.026,.102,.036,.052,-.64);for(const s of[-1,1]){const r=s>0?.493:.18,o=.075*s;t.stroke(sn,[[.769,1.055],[.665,1.299],[r,1.502],[r-.081,1.75]],.029,o),t.stroke(sn,[[r,1.485],[r-.223,1.551],[r-.33,1.681]],.022,o),t.stroke(11434323,[[.663,1.326],[r-.018,1.512],[r-.094,1.744]],.009,o+.023),t.stroke(sn,[[r+.138,1.408],[r+.112,1.63]],.024,o)}t.stroke(yi,[[.376,.75],[.621,.608],[.727,.593]],.035,.162),t.oval(yi,.718,.494,.165,.064),e.add(Is(t));const n=[];for(const s of[-1,1])for(const r of[-1,1]){const o=r>0?sn:Yv,a=new An,l=new An;a.oval(o,0,-.155,0,.087,.259,.071),a.stroke(o,[[0,-.232],[.036,-.433]],.045,0),l.stroke(o,[[.036,.042],[.025,-.22],[.081,-.39]],.037,0),l.oval(o,.113,-.416,0,.08,.049,.051,.37);const c=Is(a),f=Is(l);c.position.set(s*.413,.325,r*.104),f.position.y=-.434,e.add(c),c.add(f),n.push({front:s,side:r,thigh:c,shin:f})}return{root:e,run(s){const r=s*we*1.04-i*1.06;e.position.y=.45+i*.155+.128*Math.sin(r*2-.19),e.rotation.z=.056+.073*Math.sin(r*2+.61);for(const{front:o,side:a,thigh:l,shin:c}of n){const f=r+(a<0?Math.PI:0)+o*1.12;l.rotation.z=o*.48+.766*Math.sin(f),c.rotation.z=-o*(.22+.71*Math.max(0,Math.cos(f)))}}}}function Kv(i){const t=new ze,e=new ze;t.rotation.set(Vs.pitch,Vs.yaw,0,"YXZ"),t.scale.setScalar(64),i.add(t),t.add(e),t.visible=!1;const n=Zv(),s=new An,r=[0,1,2].map(Jv);n.scale.set(.94,.87,.94),n.position.x=-3.12,e.add(n),r.forEach(({root:h},u)=>{h.position.x=-.68+1.94*u,e.add(h)});for(const h of[.011,.083])s.stroke(sn,[[-2.604,.913+h],[-1.68,.677+h],[-.17,.986+h],[.784,.882+h],[1.78,1.136+h],[2.724,1.04+h],[3.744,1.31+h]],.013,-.25);e.add(Is(s));const o=Be(831),a=new An;for(let h=0;h<39;h++){const u=o();a.oval(h%3?yi:an,-4.21-2.96*u,-.02-.54*u+(o()-.5)*(.3+.58*u),-.05,.009+o()*.031*(1-u))}const l=Is(a);e.add(l);const c=[0,1].map(()=>{const h=new Ke(.063,61e-5,24,1),u=[];for(let p=0;p<h.attributes.uv.count;p++){const v=h.attributes.uv.getX(p)**3;u.push(v,.86*v,.64*v)}h.setAttribute("color",new re(u,3));const d=new se(h,new ti({vertexColors:!0,transparent:!0,blending:Wn,depthWrite:!1}));return d.renderOrder=-2,d.rotation.z=-.47,t.add(d),d});function f(h,u){if(t.visible=h>=0,!t.visible)return;const d=u?.5:Se((h-5.95)/10.55),p=d*.598-.299;e.visible=u||d>0&&d<1,e.scale.setScalar(.0079+.00265*Math.sin(Math.PI*d)),e.position.set(p,-.036+.048*d+.019*Math.sin(d*5.65),-1-.65*p*p),e.rotation.y=-.28*p,e.rotation.z=.064+.146*Math.cos(d*5.65),n.rotation.z=.048*Math.sin(h*2.76),l.position.y=.052*Math.sin(h*3.11),r.forEach(v=>v.run(h)),c.forEach((v,g)=>{const m=(h+19-(g?16.21:1.14))%19/1.48;v.visible=!u&&m<1,v.visible&&(v.position.copy(new j(-.152+g*.054+.296*m,.113-.153*m,-1.05)),v.material.opacity=.83*Math.sin(m*Math.PI))})}return f}const on=11848682,Rh=1656135,Pn=6830642,En=2104625,On=14261065,oo=12594483,$v=new Si,Qv=new Vn(1,1),tx=new Vn(1,0),ex=new Un(1,1,1,9),nx=new Un(.07,1,1,8),ix=new j(0,1,0);class Dl{pos=[];tints=[];norm=[];indices=[];glow=[];origin=new j;add(t,e,n,s,r=new mn,o=0){const a=this.pos.length/3,l=new j,c=new j,f=new pe(e),{position:h,normal:u}=t.attributes;for(let p=0;p<h.count;p++)l.fromBufferAttribute(h,p).multiply(s).applyQuaternion(r).add(n).add(this.origin),c.fromBufferAttribute(u,p).divide(s).applyQuaternion(r).normalize(),this.pos.push(l.x,l.y,l.z),this.norm.push(c.x,c.y,c.z),this.tints.push(f.r,f.g,f.b),this.glow.push(o);const d=t.index;for(let p=0;p<(d?.count??h.count);p++)this.indices.push(a+(d?d.getX(p):p))}block(t,e,n,s,r,o,a,l=0,c=0,f=0){this.add($v,t,new j(e,n,s),new j(r,o,a),new mn().setFromEuler(new bn(0,f,l,"YXZ")),c)}oval(t,e,n,s,r,o=r,a=r,l=0,c=0){this.add(r<.066?tx:Qv,t,new j(e,n,s),new j(r,o,a),new mn().setFromAxisAngle(new j(0,0,1),l),c)}line(t,e,n,s,r=!1,o=0){const a=n.clone().sub(e);this.add(r?nx:ex,t,e.clone().lerp(n,.5),new j(s,a.length(),s),new mn().setFromUnitVectors(ix,a.normalize()),o)}geometry(){const t=new Ie;for(const[e,n]of Object.entries({position:this.pos,color:this.tints,normal:this.norm,ember:this.glow}))t.setAttribute(e,new re(n,e==="ember"?1:3));return t.setIndex(this.indices),t}}function sx(i){const t=new Mo({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`attribute float ember;varying float flame;varying vec3 local;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
local=position;flame=ember;`),e.fragmentShader=`varying vec3 local;varying float flame;uniform float paint,aurora;uniform vec3 hue;
`+Xn+e.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 u=local.xy+local.z*vec2(.57,.24);
   u.y+=.023*sin(7.*u.x+u.y);
   float wash=filbert(u*vec2(5.7,34.))+.54*filbert(u*vec2(16.,72.));
   outgoingLight*=vec3(.85,.86,.94)+.67*wash*paint+aurora*hue*.21;
   outgoingLight+=diffuseColor.rgb*flame;
   #include <opaque_fragment>`)},t}function rx(i,t){const e=Be(104),n=sx(t),s=new Bn;let r=new Dl;function o(){i.add(new se(r.geometry(),n)),r=new Dl}function a(h,u,d,p=1){r.block(En,h,u-.22*p,d,.38*p,.064*p,.38*p),r.block(16033603,h,u,d,.259*p,.395*p,.259*p,0,1.42),r.block(On,h,u-.17*p,d,.329*p,.026*p,.329*p);for(const v of[-1,1])r.block(On,h+v*.066*p,u,d+.134*p,.012*p,.285*p,.012*p,v*.48,.39);for(const v of[-1,1])for(const g of[-1,1])r.block(On,h+.14*v*p,u,d+.14*g*p,.032*p,.42*p,.032*p);r.line(En,new j(h,u+.185*p,d),new j(h,u+.4*p,d),.33*p,!0),r.oval(on,h,u+.315*p,d,.2*p,.069*p,.2*p),r.oval(On,h,u+.4*p,d,.054*p),s.put(new j(h,u,d).add(r.origin),new j(1.85*p,1.85*p,1),new pe)}function l(h,u,d,p){for(let v=0;v<34;v++){const g=v*we/34,m=u+Math.cos(g)*p,y=h+Math.sin(g)*p;r.oval(v%2?Rh:2253139,y,m,d,p*.234,p*.38,p*.21,g+.54),v%3===0&&r.oval(v%2?oo:On,y,m,d+p*.18,p*.105)}for(const v of[-1,1])r.oval(oo,h+v*p*.24,u-p,d+p*.28,p*.32,p*.174,p*.1,v*.4),r.block(oo,h+v*p*.21,u-p*1.33,d+p*.26,p*.16,p*.68,p*.037,v*.31)}r.origin.set(10.8,.38,4.1);for(let h=0;h<23;h++){const u=.098+h*.188,d=4.22-Math.max(0,u-2.47)*2.18;if(r.block([7223088,7618616,8208688,6172202][h%4],0,u,0,d,.179,3.65),h<13)for(const p of[-1,1])r.line(Pn,new j(p*2,u,-1.96),new j(p*2,u,1.97),.117),r.oval(10971202,p*2,u,1.967,.095,.095,.021)}r.block(En,0,-.035,0,4.42,.41,3.92),r.block(Pn,0,.09,2.034,1.59,.185,.66),r.block(En,0,1.09,1.844,1.076,2,.112);for(let h=-3;h<4;h++)r.block(h%2?1130564:1855569,h*.128,1.09,1.91,.122,1.826,.066);r.oval(On,.311,.99,1.997,.074),l(0,1.453,1.99,.226);for(const h of[-1,1]){const u=-h*.738;r.block(En,1.213*h,3.235,0,3.43,.235,4.658,u),r.block(on,1.314*h,3.381,0,3.55,.21,4.77,u),r.block(Pn,1.22*h,3.231,2.356,3.45,.175,.125,u);for(let d=0;d<=23;d++){const p=d*.111,v=4.592-.906*p;r.oval(d%4?on:10665952,h*p,v,2.338,.128+e()*.091,.084+e()*.108,.172,u),d%3===0&&r.line(10077919,new j(p*h,v-.042,2.444),new j(p*h,v-.19-e()*.274,2.444),.035,!0),r.oval(16758840,h*p,v-.31,2.436,.029,.036,.029,0,1.74)}for(let d=0;d<32;d++)r.oval(on,h*2.53,2.288,-2.27+d*.145,.161,.126+e()*.085,.217)}r.block(6763054,1.44,3.975,-.92,.52,1.798,.61),r.block(En,1.44,4.84,-.92,.682,.16,.728),r.oval(on,1.4,4.951,-.969,.436,.127,.43);function c(h,u,d){r.block(En,h,u,1.866,1.06*d,1.255*d,.142),r.block(16756290,h,u,1.94,.934*d,1.096*d,.053,0,1.09);for(const p of[-1,0,1])r.block(Pn,h+p*.452*d,u,1.987,.054*d,1.155*d,.062),r.block(Pn,h,u+p*.54*d,1.988,.956*d,.066*d,.064);r.block(Pn,h,u-.61*d,1.988,1.244*d,.112,.292);for(let p=-4;p<=4;p++)r.oval(on,h+p*.124*d,u-.553*d,2.063,.151*d,.068+e()*.045,.108);s.put(new j(h,u,2.17).add(r.origin),new j(2.49*d,2.49*d,1),new pe)}c(1.26,1.255,1),c(-1.26,1.255,1),c(0,3.138,.63),a(.682,1.84,2.05,.79);for(let h=0;h<27;h++){const u=-2.13+h*.162;Math.abs(u)>.87&&r.oval(on,u,.084,1.915,.286,.11+e()*.168,.238)}o();for(const[h,[u,d]]of Fo.entries()){const p=Xe(u,d),v=h===1?1.93:1.13+.28*e();r.origin.set(u,p,d),r.block(En,0,v*.5-.24,0,.133,v+.41,.133);for(const g of[.21,v-.36])r.block(On,0,g,0,.175,.062,.174);h===1&&(r.block(Pn,-.169,1.5,.114,.733,.105,.11),r.oval(on,-.22,1.563,.114,.362,.053,.085),l(.015,1.292,.12,.146)),a(0,v,0),r.oval(on,0,.022,0,.38,.161,.39)}r.origin.set(12.13,.38,6.71),r.block(Pn,0,.48,0,.116,1.13,.142),r.block(9314870,0,1.189,0,.531,.498,.301,0,.235),r.block(En,0,1.271,.157,.366,.048,.021),r.block(On,0,1.325,.158,.396,.022,.047),r.block(16768147,0,1.103,.16,.179,.108,.019);for(const h of[-1,1])r.line(Pn,new j(h*.091,1.157,.173),new j(0,1.087,.173),.008),r.block(5580856,h*.16,1.487,0,.358,.06,.443,-h*.327),r.oval(on,h*.141,1.532,0,.217,.063,.239,-h*.273);r.oval(on,0,.055,0,.266,.139,.24);for(let h=0;h<29;h++){const u=-1.4-h*.196,d=20.38+.39*Math.sin(u*1.9)+.08*(h%2);r.origin.set(u,Xe(u,d),d),r.oval(4610178,0,.01,0,.085,.044,.05)}o();for(const[h,u,d]of ec){r.origin.set(h,Xe(h,u),u);let p=new j(0,-.21,0);for(let v=1;v<=12;v++){const g=new j(p.x+(e()-.52)*.191,d*v/12,p.z+(e()-.52)*.137),m=.135-.0077*v;r.line(9939910,p,g,m);for(let y=0;y<4;y++){const _=p.clone().lerp(g,e());r.oval(3027534,_.x+(e()-.5)*m,_.y,_.z+m*.91,m*.72,.012+e()*.015,m*.22)}if(v>=4){const y=v%2?1:-1,_=g.clone().add(new j(y*(.58+e()*.84),.51+e()*.44,e()-.53));r.line(6186881,g,_,.051,!0);for(let x=0;x<6;x++){const T=g.clone().lerp(_,x/6);r.line(6518939,T,T.clone().add(new j(y*e()*.51,e()*.51,.16)),.021,!0),r.oval(on,T.x,T.y+.038,T.z,.196,.046,.087,y*.494)}}p=g}}o(),r.origin.set(-9.95,Xe(-9.95,6),6),r.block(Pn,0,.773,0,.131,1.96,.136),r.block(Pn,0,1.467,0,1.83,.138,.58),r.block(9515826,0,1.806,0,.78,.68,.55),r.oval(En,0,1.87,.285,.131,.131,.034);for(const h of[-1,1])r.block(En,h*.26,2.157,0,.68,.092,.75,-h*.49),r.block(on,h*.289,2.233,0,.68,.089,.78,-h*.49);r.oval(oo,-.397,1.664,.278,.207,.145,.111,0,.43),r.oval(13578292,-.277,1.793,.297,.101,.101,.101,0,.42),r.oval(En,-.253,1.814,.392,.023),r.oval(16774082,-.247,1.822,.41,.008,.008,.008,0,.87);for(let h=0;h<5;h++)r.oval(h%2?9251124:12599859,-.44+h*.021,1.604+h*.018,.374,.113,.026,.021,.24,.23);r.line(On,new j(-.206,1.783,.335),new j(-.099,1.784,.335),.045,!0),r.oval(En,-.582,1.655,.32,.184,.065,.052,.352),a(-.684,1.766,.03,.628),r.oval(on,0,0,0,.524,.181,.42),o(),r.origin.set(8,Xe(8,17.65),17.65);for(const h of[-1,0,1])r.line(Pn,new j(h*.67,-.45,h?.36:-.7),new j(0,1.49,0),.068);r.line(On,new j(-.761,1.376,.116),new j(.264,1.376,.116),.043);for(const h of[-1,1])r.line(On,new j(.1*h,1.51,0),new j(.139*h,1.754,-.171*h),.041);r.oval(On,0,1.53,0,.167),a(.68,.526,.45,.91),o(),r.origin.set(-8,.38,17.6);for(let h=0;h<50;h++){const u=(h/49-.5)*4.64,d=1.149*Math.sin(u),p=.775+1.149*Math.cos(u);r.oval(h%3?Rh:2716779,d,p,0,.186,.28,.161,-u+.94),h%2===0&&r.oval(16759646,d,p,.175,.041,.041,.04,0,1.46),h%3===0&&r.oval(on,d,p+.11,.07,.244,.083,.144)}r.line(Pn,new j(.703,1.654,0),new j(.703,1.35,.386),.041),r.oval(11322588,-.271,.31,.291,.347,.404,.381),r.oval(14804205,-.242,.724,.4,.296,.28,.248);for(const h of[-1,1])r.oval(on,-.24+h*.147,1.106,.387,.087,.312,.089,-h*.291),r.oval(15638186,-.24+h*.147,1.118,.433,.05,.266,.045,-h*.291),r.oval(En,-.24+h*.111,.764,.626,.035),r.oval(16773580,-.248+h*.111,.778,.654,.011,.011,.011,0,1.3),r.oval(11962264,-.24+h*.152,.699,.621,.043,.02,.013),r.oval(on,-.24+h*.189,.117,.552,.139,.127,.177);r.oval(11150648,-.24,.536,.347,.361,.09,.317,0,.361),r.block(11150648,-.026,.415,.572,.106,.343,.048,.264,.22);for(let h=0;h<4;h++)r.block(15846279,.004+h*.005,.273+h*.019,.602,.108,.008,.015,.264);r.oval(15306872,-.24,.694,.65,.035),a(-.926,.384,.495,.746),o();const f=new be({transparent:!0,depthWrite:!1,blending:Wn,vertexShader:`varying vec2 v;void main(){
   v=position.xy;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   p.xy+=position.xy*instanceMatrix[0][0];p.z+=.21;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(1.,.514,.106,.56*pow(max(0.,1.-2.*length(v)),3.));}"});return i.add(s.mesh(new Ke,f)),n}const ox=[[12786984,16115400,13013829],[1142880,15189633,13580077],[5457316,13165307,14460485],[9249852,15970137,16177593],[16764007,12070207,2125920]];function ax(i,t){const[e,n,s]=ox[i],r=new Dl,o=i%2?-1:1,a=[1.14,1,.98,1.13,.92][i],l=new ni([[0,-.125],[.014,-.306],[.003,-.446],[.046,-.545],[.17,-.563],[.262,-.536]].map(([u,d])=>new j(o*u,d*a,0)));r.add(new os(l,24,.125+i%3*.008,18,!1),e,new j,new j(1,1,.77),void 0,.39);const c=l.getPoint(1);r.oval(s,c.x,c.y,0,.144,.13,.109,o*.27,.24),r.oval(s,-.036*o,-.502*a,0,.136,.139,.103,0,.32),r.line(n,new j(0,-.166,0),new j(0,-.03,0),.181,!1,.27);for(let u=0;u<19;u++){const d=u/19*we;r.oval(n,.152*Math.sin(d),-.105+.012*Math.sin(d*3),.152*Math.cos(d),.047,.083,.042,d*.04,.33)}for(let u=-2;u<=2;u++){const d=Math.sqrt(.019600000000000003-(u*.048)**2)*.8;r.block(n,u*.048,-.283+Math.abs(u)*.016,d,.031,.031,.016,.785,.67)}r.line(n,new j(-.092,-.119,.124),new j(-.162,-.263,.125),.01),r.oval(n,-.162,-.263,.125,.048),r.add(new In(.083,.012,6,18),s,new j(0,-.015,0),new j(.66,1,1));const f=t.clone();f.customProgramCacheKey=()=>"knit"+i,f.onBeforeCompile=u=>{u.vertexShader=`varying vec3 weave;attribute float ember;varying float warm;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
weave=position;warm=ember;`),u.fragmentShader=`varying vec3 weave;varying float warm;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
    float v=weave.y+.008*sin(weave.x*167.);
    float ribs=cos(weave.x*273.)*cos(v*302.)*(1.-smoothstep(.002,.01,fwidth(v)));
    float stripe=1.-smoothstep(.011,.02,abs(weave.y+.368+.014*sin(weave.x*${(26+i*19).toFixed(1)})));
    outgoingLight=(outgoingLight+warm*diffuseColor.rgb)*(1.+.169*ribs)+vec3(.66,.49,.27)*stripe;
    #include <opaque_fragment>`)};const h=new se(r.geometry(),f);return h.position.copy(ls[i]),h}function lx(i,t){const e=ls.map((s,r)=>{const o=ax(r,t),a=r===0?av():r===3?ov():bo(r);return i.add(o,a),{sock:o,gift:a,p:s}});function n(s,r,o){e.forEach(({sock:a,gift:l,p:c},f)=>{const h=f===s?r:0;a.rotation.z=(f%2?1:-1)*(.121+.24*Math.sin(h*we)),a.scale.set(1+.165*h,1-.106*h,1+.1*h),a.position.z=c.z+.065*h,l.visible=f!==s&&o.includes(f),l.position.copy(c).add(new j(.045-(f===2?.144*h:0),.06+.365*h,.192+.626*h)),l.scale.setScalar(.34+.92*h),l.rotation.y=h*we+.18*Math.sin(h*Math.PI)})}return Object.assign(n,{prizes:e.map(s=>s.gift)})}const mr=(i,t)=>new j(Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)),cx=`varying vec3 direction;void main(){
 direction=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,hx=`varying vec3 direction;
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
}`,ux=`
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
}`,fx=`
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
}`;function dx(i,t,e){const n=Be(714);function s(r,o,a,l,c,f,h){const u=[];for(let b=0;b<=96;b++){const A=b/96,L=l*(Math.PI*.5+(1-A)*we*1.21);u.push(new j(r+a*A*Math.cos(L),o+a*.83*A*Math.sin(L),0))}for(const[b,A]of c)u.push(new j(b,A,0));const d=new ni(u);d.arcLengthDivisions=600;const p=d.getLength(),v=768,g=new Float32Array(8*v),m=d.getSpacedPoints(v-1).map(b=>mr(b.x,b.y)),y=new j;for(let b=0;b<v;b++)m[b].toArray(g,b*4),y.subVectors(m[Math.min(v-1,b+1)],m[Math.max(0,b-1)]).normalize().toArray(g,(b+v)*4);const _=new nu(g,v,2,Gn,Qn);_.needsUpdate=!0;const x={channel:_,span:p,pace:.035+.009*Math.cos(r*4.1+o*9)},T=new Oi(982);for(let b=0;b<f;b++){const A=(b+.5)/f-.5,L=A*2;let M=n()*.022;const S=.52+.47*n(),P=Math.exp(-L*L*10);for(;M<p;){const F=M/p,V=d.getPointAt(F),H=d.getTangentAt(F),U=Se(M/.16)*Se((p-M)/.36),W=(.28+.72*U)*(.035+.021*Math.sin(6*M+1)+.012*Math.sin(15*M))*(L+.064*Math.sin(b*3.3+M*29)+(n()-.5)*.155)+.006*Math.sin(16*M+L*4),X=V.x-H.y*W,ot=V.y+H.x*W,nt=mr(X,ot),wt=109+1.8*Math.sin(5*M+L),kt=mr(X+H.x*.001,ot+H.y*.001).sub(nt),Wt=.007+n()**1.5*.022,Zt=.63+.26*Math.cos(M*29+L*3.2)+.19*Math.cos(M*11.4+L*4.7),te=.5+.5*Math.cos(M*12+L*5),Y=Se((.24+.62*P+.23*te)*S*(.68+.66*n())*h),st=new pe(2248848).lerp(new pe(7780822),Math.min(1,Y*1.24));st.lerp(new pe(16775379),Se((Y-.61)*2.25)),T.stroke(nt.clone().multiplyScalar(wt),kt,nt.clone().negate(),Wt*wt,(.0016+n()*.0044)*wt,st,{course:[M,W,L,U],bend:(n()-.5)*.87,alpha:(.36+.59*n())*(1-L*L*.9)*U*Se(Zt+.27)}),M+=Wt*(.59+n()**1.74*1.38)+(Zt<.27?.019*n():0)}}e.add(T.tiles(65,{segments:2,time:i,flow:x,amount:t,depth:!1},-6))}s(-.331,.258,.121,1,[[-.245,.348],[-.113,.31],[.06,.201],[.164,.176],[.323,.23],[.584,.195],[.882,.42]],28,1),s(.237,.193,.077,-1,[[.33,.135],[.49,.248],[.65,.281],[.78,.367]],16,.74),s(-.994,.402,.215,-1,[[-.82,.25],[-.68,.239],[-.51,.33],[-.36,.49],[.11,.55]],26,.85),s(.968,.328,.188,1,[[1.16,.526],[1.53,.34],[1.65,.25],[1.98,.38]],28,.96),s(.056,.793,.244,-1,[[.24,.635],[.51,.831],[.8,.765],[1.37,.88]],27,1.04),s(-1.63,.665,.185,1,[[-1.37,.829],[-.97,.7],[-.61,.868],[-.31,.72],[.03,.67]],27,.93),s(.68,1.06,.208,1,[[.95,1.26],[1.23,1.16],[1.72,.87]],22,.94),s(2.801,.397,.194,-1,[[3.014,.261],[3.26,.307],[3.45,.424],[3.68,.366],[4.24,.264]],23,1.04),s(-2.582,.658,.211,1,[[-2.33,.744],[-2.03,.501],[-1.76,.447],[-1.46,.288]],22,.91),s(-2.015,.254,.129,-1,[[-1.88,.171],[-1.72,.206],[-1.42,.34]],16,.8),s(1.764,.643,.185,1,[[1.94,.694],[2.26,.48],[2.58,.511],[2.86,.687]],21,.95),s(3.19,1.006,.218,-1,[[3.44,.92],[3.81,1.071],[4.14,1.173]],21,.77)}function px(i,t,e){const n=Be(560),s=[[-.499,.245,.0075],[-.261,.157,.006],[-.151,.376,.011],[-.114,.206,.005],[.105,.315,.009],[.352,.335,.0225],[.51,.16,.006],[.58,.255,.006],[-.63,.159,.008],[-.78,.352,.009],[-1.128,.222,.02],[-1.46,.29,.01],[.816,.246,.013],[1.117,.332,.009],[1.47,.29,.018],[.269,.603,.017],[-.289,.626,.008],[-.51,.881,.02],[.584,.942,.011],[.1,1.11,.012],[-.163,.964,.006],[-.741,.65,.007],[.926,.613,.008]];for(let u=0;u<100;u++)s.push([(n()-.5)*5.6,.13+n()*1.29,.0016+n()**3*.006]);s.push([1.626,.452,.017],[1.95,.252,.009],[2.23,.71,.014],[2.38,.327,.021],[2.936,.589,.01],[3.066,.197,.015],[-3.03,.46,.022],[-2.74,.312,.009],[-2.286,.518,.018],[-1.86,.38,.011],[-1.62,.859,.015],[-2.954,.94,.011],[2.523,1.22,.017],[-.865,1.279,.011],[1.06,1.394,.011],[-2.4,1.475,.008],[2.47,.913,.007]);const r=new Lo(new Ke(2,2),new be({depthWrite:!1,depthTest:!1,transparent:!0,defines:{BRUSH:i!=="geometry"},uniforms:{time:e},vertexShader:`uniform float time;varying vec2 beat;varying vec2 st;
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
  }`}),s.length),o=new Oi,a=new Ze;s.forEach(([u,d,p],v)=>{const g=mr(u,d),m=new j(Math.cos(u),0,Math.sin(u)),y=new j().crossVectors(m,g);if(a.position.copy(g).multiplyScalar(154),a.lookAt(0,0,0),a.scale.setScalar(p*154*3.6),a.updateMatrix(),r.setMatrixAt(v,a.matrix),i==="shader")return;const _=p>.015?720:p>.005?210:25;for(let x=0;x<_;x++){const T=n()*we,b=n()*2.73,A=p*153,L=Math.cos(T),M=Math.sin(T),S=g.clone().multiplyScalar(153).addScaledVector(m,A*b*L).addScaledVector(y,A*b*M),P=b<.88?n()<.5?16776145:16766567:b<1.36?n()<.6?16772506:16101192:n()<.6?13821901:7913169,F=m.clone().multiplyScalar(-M).addScaledVector(y,L);o.stroke(S,F,g.clone().negate(),(.2+n()*.61)*A,(.058+n()*.127)*A,new pe(P),{bend:.26+n()*.48,alpha:(.55+n()*.42)*(1-Math.pow(b/2.73,1.3))})}}),r.renderOrder=-9,t.add(r),o.count&&t.add(o.tiles(91,{segments:2,time:e,halo:!0,depth:!1},-8));const l=[],c=Be(874);for(let u=0;u<2700;u++)l.push(...mr((c()-.5)*we,c()*1.38).multiplyScalar(159).toArray());const f=new Ie;f.setAttribute("position",new re(l,3));const h=new wr(f,new iu({size:.19,transparent:!0,opacity:.65,color:16772538,depthWrite:!1}));h.renderOrder=-10,t.add(h)}function mx(i="hybrid"){const t={value:0},e={value:0},n={value:1},s={value:1},r={value:new j},o={value:0},a={value:0},l=new ze,c=new ze,f=new ze,h=new ze,u=new se(new wi(182,96,42),new be({uniforms:{time:o,strength:s,drift:a},side:gn,depthWrite:!1,defines:{BARE:i==="geometry"},vertexShader:hx,fragmentShader:ux}));c.add(u),px(i,c,o),i!=="shader"&&dx(o,n,f);const d=new se(new wi(73,96,32),new be({side:gn,transparent:!0,blending:Wn,depthWrite:!1,uniforms:{time:t,hue:r,glow:e},vertexShader:cx,fragmentShader:fx}));d.renderOrder=-3,h.add(d),l.add(c,f,h);const p=[[.133,.245,.613],[.055,.584,.543],[.139,.673,.392],[.492,.307,.714],[.557,.65,.764]].map(g=>new j(...g));function v(g){const m=g%160/32,y=Math.floor(m),_=m-y;return r.value.lerpVectors(p[y],p[(y+1)%5],_*_*(3-2*_))}return v(0),{mesh:l,far:c,hue:r,colour:v,time:t,ink:o,drift:a,aurora:e,amount:n,strength:s,update(g){c.position.copy(g),f.position.copy(g).multiplyScalar(.84),h.position.copy(g).multiplyScalar(.67),d.visible=e.value>.001}}}function Ra(i){const t=Be(746),e=new as;for(let r=0;r<i;r++){const o=r/i,a=r*2.39996+t()*.7,l=(.14+t()*.22)*(1-o*.53),c=new j(0,o*.88,0),f=De(a,l,.13+t()*.19).add(c),h=De(a+1.57,(.016+t()*.026)*Math.sqrt(82/i),0),u=new pe().setScalar(.35+t()*.78+o*.41);e.point(c.clone().sub(h),u.clone().multiplyScalar(.45)),e.point(c.clone().add(h),u);const d=e.point(f,u.clone().multiplyScalar(1.6));e.indices.push(d-2,d-1,d)}for(let r=0;r<4;r++)e.triangle(De(r*1.57,.125,.05),De((r+1)*1.57,.125,.05),new j(0,1,0),new pe(.31,.35,.28));const n=e.geometry(),s=[];for(let r=0;r<i+4;r++)s.push(-1,0,1,0,0,1);return n.setAttribute("uv",new re(s,2)),n}function gx(i,t,e){const{light:n,paint:s}=t,r=new Oi,o=Be(6294),a=Be(),l=new Bn,c=new Bn,f=new Bn,h=new Bn,u=new Bn,d=new Bn,p=new Bn,v=new Bn,g=[],m=[],y=[],_=new j(0,1,0),x=[2183494,1525820,2381129,3630412,2640188,2841427],T=()=>new pe(x[Math.floor(a()*x.length)]),b=B=>2.08*Math.max(0,1-B/6.12)**.81+.075;function A(B,lt,Ot,jt){const oe=lt.clone().sub(B),Te=oe.length(),Ve=Math.hypot(B.x,B.z)>b(B.y)*.69;if(!Ve&&o()<.38||(l.put(B,new j(Te*Ot,Te,Te*Ot),jt,new mn().setFromUnitVectors(_,oe.clone().normalize())),!Ve||o()<.63))return;const hn=new j(B.x,.35,B.z).normalize(),ii=new pe([4555897,7645359,3434616,7709578,2979178][Math.floor(o()*5)]);ii.multiplyScalar(.44+.6*Math.max(0,hn.dot(ko))+.24*o());const Je=B.clone().lerp(lt,.79).addScaledVector(hn,.029);r.stroke(Je,oe,hn,Te*.7,.012+Te*.055,ii,{height:.004,bend:(o()-.5)*1.6})}function L(B,lt,Ot){const jt=new mn().setFromEuler(new bn(a()*.32-.16,lt,a()*.32-.16,"YXZ"));f.put(B,new j(Ot*(.63+a()*.46),Ot*(.22+a()*.27),Ot*1.14),new pe(10337233).multiplyScalar(.69+a()*.49),jt)}c.rod(new j,new j(0,6.04,0),.134,new pe(5322795));for(let B=0;B<20;B++){const lt=1.01+B*.255,Ot=Math.round(13-B*.35);for(let jt=0;jt<Ot;jt++){let oe=function(Ae){return De(Te,Ve*Ae,hn+Ve*(.145*Ae**5-Fn*.61*Ae)+.23*Ae*lt/6)};const Te=(jt+a()*.36)*we/Ot+B*2.4,Fn=.18+a()*.42,Ve=b(lt-.23)*(.83+a()*.26),hn=lt+(a()-.5)*.19,ii=a()>.56,Je=Math.round(5+Ve*5);for(let Ae=0;Ae<Je;Ae++){const tn=(Ae+a()*.45)/Je,E=oe(tn),z=Math.min(.38,.12+Ve*.28)*(.75+.46*a());Ae%3===0&&c.rod(oe(Ae/Je),oe(Math.min(1,(Ae+3)/Je)),.008+.024*(1-tn),new pe(4469031)),A(E,E.clone().add(De(Te,z*.65,z*(.3+a()*.6))),1,T());for(const Z of[-1,1]){const J=Te+Z*(.67+a()*.71),k=z*(1.38-.77*tn),Mt=(a()-.39)*k*.79,bt=E.clone().add(De(J,k,Mt));A(E,bt,.94,T().multiplyScalar(.55+tn*.42));for(let Lt=0;Lt<3;Lt++){const Dt=E.clone().lerp(bt,.27+Lt*.22),Jt=Dt.clone().add(De(J+(Lt%2?-.72:.65)*Z,k*(.36+a()*.42),k*(a()*.65-.18)));A(Dt,Jt,1.03,T())}if(ii&&tn>.36&&a()<.48)for(let Lt=0;Lt<4;Lt++){const Dt=E.clone().lerp(bt,.16+Lt*.23);Dt.y+=k*(.36+a()*.1),L(Dt,J,k*(.54-Lt*.06))}}}const qn=oe(1);if(m.push(qn),A(oe(.83),qn.clone().add(De(Te,.09,.09)),1.1,T()),B<18&&(jt+B*2)%3===0){const Ae=(.077+a()*.056)*(1-B*.014),tn=qn.clone().add(De(Te,.071,-Ae-.058));B===0&&tn.x<0&&tn.z>0&&(tn.y+=.117);const E=new pe([12790313,16166466,11867682,15587236,11413302][Math.floor(a()*5)]);h.put(tn,new j(Ae,Ae*(1+a()**4*.45),Ae),E);const z=h.items.at(-1).elements[5];u.put(tn.clone().add(new j(0,z+.01,0)),new j(.031,.049,.031),new pe(16238201));const Z=tn.clone().add(new j(0,z+.049,0));g.push(Z),d.rod(qn,Z,.004,new pe(14003031))}}}for(const[B,lt,Ot]of[[-.18,2.35,12129577],[.055,3.298,15112504],[-.55,2.95,14005352],[.294,1.34,11084836]]){const jt=De(B,b(lt)+.39,lt);h.put(jt,new j(.112,.123,.112),new pe(Ot)),u.put(jt.clone().add(new j(0,.138,0)),new j(.03,.045,.03),new pe(16107385));const oe=jt.clone().add(new j(0,.179,0)),Te=jt.clone().add(De(B,-.14,.26)),Fn=Ot===14005352?m.filter(Ve=>Ve.y>oe.y+.045&&Math.hypot(Ve.x,Ve.z)<Math.hypot(jt.x,jt.z)).reduce((Ve,hn)=>!Ve||hn.distanceToSquared(Te)<Ve.distanceToSquared(Te)?hn:Ve,void 0):void 0;g.push(oe),d.rod(oe,Fn??Te,.004,new pe(14724446))}let M;for(let B=0;B<=920;B++){const lt=B/920,Ot=lt*we*7.25-1.7,jt=.81+lt*4.97+.125*Math.sin(4*Ot+lt*7),oe=De(Ot,b(jt)*1.04+.053*Math.sin(Ot*7),jt);M&&d.rod(M,oe,.007,new pe(9925186)),B%2===0&&p.put(oe,new j(.016,.016,.016),new pe(16760153)),B%4===0&&y.push(oe),M=oe}for(let B=0;B<235;B++){const lt=.77+a()*5.12;y.push(De(a()*we,b(lt)*(.66+a()*.42),lt))}for(const B of y){const lt=.015+a()*.016;v.put(B,new j(lt,lt*1.22,lt),new pe(16767875))}const S=new Map,P=B=>Math.floor(B.x*2)+Math.floor(B.y*2)*32+Math.floor(B.z*2)*1024;for(const B of y){const lt=P(B);S.has(lt)||S.set(lt,[]),S.get(lt).push(B)}const F=[];for(let B=-1;B<=1;B++)for(let lt=-1;lt<=1;lt++)for(let Ot=-1;Ot<=1;Ot++)F.push(B*1024+lt*32+Ot);function V(B){const lt=new Float32Array(B.items.length),Ot=new j;return B.items.forEach((jt,oe)=>{Ot.set(0,.42,0).applyMatrix4(jt);let Te=0;const Fn=P(Ot);for(const Ve of F){const hn=S.get(Fn+Ve);if(hn)for(const ii of hn){const Je=Ot.distanceToSquared(ii);Je<.22&&(Te+=.021/(Je+.009)-.09)}}lt[oe]=Math.min(1.6,Te)*(.82-.53*Se((Ot.y-2.35)/3.2))}),new Bs(lt,1)}const H=V(l),U=[Ra(9),Ra(15),Ra(46)];for(const B of U)B.setAttribute("warmth",H);const G=l.mesh(U[1],new be({side:Oe,uniforms:t,vertexColors:!0,vertexShader:`attribute float warmth;uniform float light,paint,aurora;uniform vec3 hue;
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
   }`})),W={value:0},X=r.batch({amount:W,segments:2});X.renderOrder=3,i.add(G,X);const ot=new Vn(1,0),nt=new Vn(1,1),wt=nt.attributes.position;for(let B=0;B<wt.count;B++){const lt=new j().fromBufferAttribute(wt,B);lt.multiplyScalar(1+.12*Math.sin(9*lt.x+3*lt.y)*Math.sin(7*lt.z)),wt.setXYZ(B,lt.x,lt.y,lt.z)}const kt=V(f);nt.setAttribute("warmth",kt),ot.setAttribute("warmth",kt);const Wt=new Mo;Wt.onBeforeCompile=B=>{Object.assign(B.uniforms,t),B.vertexShader=`attribute float warmth;varying float heat;varying vec3 offset;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
heat=warmth;offset=position;`),B.fragmentShader=`varying float heat;varying vec3 offset;uniform float light,paint,aurora;uniform vec3 hue;
`+B.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=vec3(.84,.88,1.)+hue*.23*aurora+.067*paint*sin(22.*offset.z+6.*offset.x+offset.y*4.);
   outgoingLight+=heat*light*vec3(.623,.262,.067);
   #include <opaque_fragment>`)};const Zt=f.mesh(ot,Wt);i.add(Zt);const te=new Hn({metalness:.58,roughness:.29}),Y=new Hn({metalness:.62,roughness:.21});Y.onBeforeCompile=B=>{B.uniforms.lit=n,B.uniforms.scenery={value:e},B.uniforms.polarWash=t.aurora,B.uniforms.hue=t.hue,B.fragmentShader=`uniform float lit,polarWash;uniform vec3 hue;uniform samplerCube scenery;
`+B.fragmentShader.replace("#include <opaque_fragment>",`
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
  #include <opaque_fragment>`)};const st=h.mesh(new wi(1,26,18),Y),Et=h.items.map(B=>new j().setFromMatrixPosition(B)),Ct=Et.length-4;st.count=Ct;const Nt=new An;Nt.put(new Un(.82,1,1,16),rn),Nt.put(new In(.91,.086,5,16).rotateX(Math.PI/2),an,0,.31),Nt.put(new In(.545,.091,6,16).scale(1,.72,1),rn,0,.864);const Tt=u.mesh(Nt.mesh().geometry,new Hn({vertexColors:!0,roughness:.27,metalness:.54}));Tt.count=Ct;const ge=new be({uniforms:{scenery:{value:e},lit:n,hue:t.hue},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 N,P;void main(){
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
   }`}),D=new wi(.12,44,28),ct=new An;ct.put(new In(.089,.0017,6,42).rotateX(Math.PI/2),rn,0,-.081),ct.oval(15267327,0,-.085,0,.082,.021,.082),ct.put(new Un(.026,.032,.027,24),11428649,0,.128);for(const B of[.116,.14])ct.put(new In(B>.13?.026:.032,.0021,6,28).rotateX(1.57),rn,0,B);for(let B=0;B<16;B++){const lt=B*we/16;ct.put(new Pr(.004).scale(1,3.6,1),B%2?rn:an,.029*Math.cos(lt),.125,.029*Math.sin(lt))}ct.put(new In(.016,.0025,7,28),rn,0,.159);const K=ct.mesh(),tt=Et.slice(Ct).map((B,lt)=>{const Ot=new ze,jt=new se(D,ge);Ot.position.copy(B),jt.renderOrder=2;const oe=bo([0,4,6,5][lt]);return oe.scale.setScalar(.386),oe.position.y=.009,lt===3&&oe.rotation.set(-.09,-.27,.09),Ot.add(jt,K.clone(),oe),i.add(Ot),{anchor:Ot,inset:oe}}),Q=[3,1,2],St=Q.map((B,lt)=>{const{anchor:Ot}=tt[B],jt=lt===0?tt[3].inset:tt[3].inset.clone();return lt&&(jt.visible=!1,jt.rotation.z=lt===1?.098:-.108,Ot.add(jt)),jt});let at=0;function dt(B){at=B;for(let lt=1;lt<Q.length;lt++)St[lt].visible=B>lt,tt[Q[lt]].inset.visible=B<=lt}function Bt(B){const lt=Q.indexOf(B-Ct);return lt<at?lt:-1}const Yt=Q.map(B=>Et[Ct+B]),C=new ve,w=new ve,O=new pe,$=new pe(16763760);function ft(B,lt){const{x:Ot,y:jt}=g[B],oe=Math.cos(lt),Te=Math.sin(lt);return C.makeRotationZ(lt).setPosition(Ot-oe*Ot+Te*jt,jt-Te*Ot-oe*jt,0)}function et(B,lt){const{anchor:Ot}=tt[B-Ct];Ot.position.copy(Et[B]).applyMatrix4(ft(B,lt)),Ot.rotation.z=lt}function Rt(B,lt){const Ot=lt.position.length();for(let jt=0;jt<4;jt++){if(Ct+jt===Me)continue;const oe=(1-ne.smoothstep(Ot,4,8))*.031*Math.sin(B*1.18+jt*1.71);et(Ct+jt,oe)}}function vt(B){const{inset:lt}=tt[0];lt.userData.decor!==B&&(lt.userData.decor=B,lt.traverse(Ot=>{Ot instanceof se&&Ot.geometry.dispose()}),lt.clear(),lt.add(bo(B)))}i.add(c.mesh(new Un(.36,1,1,5,1,!0),new Hn({roughness:.96})),d.mesh(new Un(1,1,1,3,1,!0),new Mo),st,Tt,p.mesh(new Vn(1,0),te));const Ft=new Hn({emissive:16759890,roughness:.42}),Ut=new Vn(1,0),ht=new Vn(1,1),At=v.mesh(Ut,Ft);i.add(At);const Xt=new as,_t=new j(0,6.37,0);function yt(B){const lt=B*we/10,Ot=B%2?.137:.32;return _t.clone().add(new j(Ot*Math.sin(lt),Ot*Math.cos(lt),0))}for(let B=0;B<10;B++)for(const lt of[-.098,.098])Xt.triangle(yt(B),yt(B+1),_t.clone().add(new j(0,0,lt)),new pe(B%2?16624693:16774839));const Vt=new Hn({vertexColors:!0,emissive:16757044,metalness:.46,side:Oe}),N=new se(Xt.geometry().translate(0,-6.37,0),Vt);N.position.copy(_t),i.add(N);const pt={value:-10},mt={value:8};Ft.onBeforeCompile=B=>{B.uniforms.wave=pt,B.uniforms.rise=mt,B.vertexShader=`varying float cord;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cord=instanceMatrix[3].y;`),B.fragmentShader=`uniform float wave,rise;varying float cord;
`+B.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=smoothstep(cord-.41,cord+.24,rise)*(1.+3.*exp(-abs(wave-cord)*2.)+.64*exp(-abs(rise-cord)*3.));diffuseColor.rgb*=.16+.84*smoothstep(cord-.41,cord+.24,rise);`)};const zt=document.createElement("canvas");zt.width=zt.height=96;const xt=zt.getContext("2d"),rt=xt.createRadialGradient(48,48,0,48,48,48);["#ffe4a7ed","#ffac3f8a","#ff881835","#ff720f0c","#ff730000"].forEach((B,lt)=>rt.addColorStop([0,.12,.31,.65,1][lt],B)),xt.fillStyle=rt,xt.fillRect(0,0,96,96);const Ht=new ti({map:new gd(zt),transparent:!0,blending:Wn,depthWrite:!1}),qt=new Bn;for(const B of y){const lt=.27+a()*.18;qt.put(B.clone().add(new j(0,0,.026)),new j(lt,lt,1),new pe)}qt.put(_t.clone().add(new j(0,0,.11)),new j(1.48,1.48,1),new pe),Ht.onBeforeCompile=B=>{B.uniforms.rise=mt,B.vertexShader=`uniform float rise;
`+B.vertexShader.replace("#include <project_vertex>",`
   vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   float h=instanceMatrix[3].y;
   mvPosition.xy+=position.xy*instanceMatrix[0][0]*smoothstep(h-.32,h+.29,rise);
   mvPosition.z+=.02;
   gl_Position=projectionMatrix*mvPosition;`)},i.add(qt.mesh(new Ke,Ht));const he=new An;for(let B=0;B<6;B++){const lt=B*2.4,Ot=.37+.041*B;he.star(16770721,Ot*Math.cos(lt),Ot*Math.sin(lt),0,.018+.012*(B%3),4)}const le=he.mesh(new ti({vertexColors:!0,transparent:!0,depthWrite:!1}));i.add(le);let Me=-1;function Pe(B,lt){if(lt=Number.isFinite(lt)?Se(lt):1,(lt>=1||B>=g.length)&&(B=-1),Me>=0&&Me!==B){if(Me>=Ct){const jt=tt[Me-Ct].anchor;jt.position.copy(Et[Me]),jt.rotation.z=0}else st.setMatrixAt(Me,h.items[Me]),st.setColorAt(Me,h.colors[Me]),st.instanceMatrix.needsUpdate=!0,st.instanceColor.needsUpdate=!0;Me<Ct&&(Tt.setMatrixAt(Me,u.items[Me]),Tt.instanceMatrix.needsUpdate=!0)}if(Me=B,N.rotation.y=B===-2?we*lt:0,N.scale.setScalar(B===-2?1+.24*Math.sin(lt*Math.PI):1),B<0)return;const Ot=.194*Math.sin(lt*we*2.05)*Math.sin(Math.PI*lt)**.57*(1-.61*lt);if(B>=Ct){et(B,Ot);return}ft(B,Ot),Tt.setMatrixAt(B,w.multiplyMatrices(C,u.items[B])),Tt.instanceMatrix.needsUpdate=!0,st.setMatrixAt(B,w.multiplyMatrices(C,h.items[B])),st.setColorAt(B,O.copy(h.colors[B]).lerp($,.63*Math.sin(lt*Math.PI))),st.instanceMatrix.needsUpdate=!0,st.instanceColor.needsUpdate=!0}function cn(B){const lt=g[B],Ot=Et[B],jt=lt.clone();if(B>=Ct){const oe=tt[B-Ct].anchor;jt.sub(Ot).applyEuler(oe.rotation).add(oe.position)}else jt.applyMatrix4(h.items[B].clone().invert()),st.getMatrixAt(B,w),jt.applyMatrix4(w);return jt.distanceTo(lt)}function He(B){G.geometry=U[B],X.visible=s.value>.01,At.geometry=B===2?ht:Ut,Zt.geometry=B===2?nt:ot,W.value=s.value*(B===2?.58:.92),Ht.opacity=n.value*.88,Ft.emissiveIntensity=n.value*3.9;const lt=ne.smoothstep(mt.value,6.07,6.72);if(Vt.emissiveIntensity=.012+n.value*lt*.63,Vt.color.setScalar(.31+.69*lt),le.visible=mt.value>6.13&&mt.value<7.96,le.visible){const Ot=(mt.value-6.13)/1.83;le.position.set(0,6.37+Ot*.33,.086),le.scale.setScalar(.91+.59*Ot),le.material.opacity=.84*Math.sin(Math.PI*Ot)}Y.emissive.setRGB(.016,.001,6e-4).multiplyScalar(n.value)}return{beacons:Et,sway:Pe,ornamentError:cn,wave:pt,rise:mt,update:He,personalise:vt,first:Ct,shine:dt,drift:Rt,memorySlot:Bt,memoryCenters:Yt,get memoryCount(){return at}}}const Ph=new URLSearchParams(location.search);function Lu(i){const t=Math.min(i.getParameter(i.MAX_TEXTURE_SIZE),i.getParameter(i.MAX_RENDERBUFFER_SIZE)),e=i.getParameter(i.MAX_SAMPLES),n=navigator.hardwareConcurrency||4,s=n<=3||t<4096||e<2;let r=Ph.get("quality")==="low"?"low":Ph.get("quality")==="high"?"high":"auto";return{get tier(){return r},get budget(){return r==="low"||r==="auto"&&s},ceiling:t,samples:e,threads:n,change(){r=r==="auto"?"low":r==="low"?"high":"auto"}}}function Pa(i){document.getElementById("broadcastLink");const t=document.getElementById("mail"),e=document.getElementById("broadcastLink");document.body.className="fallback",document.body.innerHTML='<main><div class="language" role="group" aria-label="中文 / English"></div><h1>Christmas <i>Nocturne</i></h1><p></p><div>冬夜之灵　·　L</div><p id="fallbackText"></p><div id="pictures"></div></main>',Nh();const n=Al(location.hash);if(n.has("message")?document.querySelector("main p").textContent=[n.get("to")?.slice(0,24),n.get("message")?.slice(0,96)||"愿每一盏灯，都照亮回家的路。",n.get("from")?.slice(0,24)].filter(Boolean).join("　"):pn(document.querySelector("main p"),"愿每一盏灯，都照亮回家的路。"),pn(document.getElementById("fallbackText"),i+" · 静态画廊"),t&&e&&document.querySelector('meta[name="winter-mail"]')){document.body.append(t),document.querySelector("main").append(e);const r=Pu(()=>{},()=>{},()=>{});e.onclick=()=>{r.receive()}}const s=[["广场","winter"],["小径","path"],["木屋","cabin"]];try{const r=JSON.parse(localStorage.getItem("winter.preview.L.stockings.v1")??"[]");Array.isArray(r)&&[0,1,2,3,4].every(o=>r.includes(o))&&s.push(["归鸟","wing"])}catch{}for(const[r,o]of[...s,["重试三维",""]]){const a=document.createElement("button");pn(a,r),a.onclick=()=>{if(!o){location.replace(sc("low"));return}document.body.style.backgroundImage="url(/p8c1-preview/"+o+".jpg)"},document.getElementById("pictures").append(a)}}function vx(i,t){let e=0;const n=document.getElementById("loading");t.addEventListener("webglcontextlost",s=>{s.preventDefault(),n.hidden=!1,pn(n,"正在恢复画面…"),e=window.setTimeout(()=>{i.isContextLost()&&location.replace(sc("light"))},6500)}),t.addEventListener("webglcontextrestored",()=>{clearTimeout(e),n.hidden=!0})}function xx(i,t){const e=$n(new I(i.x,0,i.z)),n=$n(new I(t.x,0,t.z));return ns(e,n,!0)}function _x(i,t,e){const n=Be(1723+t),s=new I,r=i.reduce((l,c,f)=>l+(f?c.distanceTo(i[f-1]):0),0);let o=0,a=.12;for(let l=1;l<i.length;l++){const c=i[l-1],f=i[l],h=c.distanceTo(f);for(;a<o+h;a+=.33+n()*.32){const u=(a-o)/h;for(let d=0;d<3;d++){const p=c.x+(f.x-c.x)*u,v=c.z+(f.z-c.z)*u,g=d?(n()-.5)*.4:0,m=d?(n()-.5)*.4:0;if($n(s.set(p+g,0,v+m)),(s.x-p-g)**2+(s.z-v-m)**2>1e-9)continue;const y=.14+n()**3*.27+.14*Math.sin(a*1.8)**2+.28*Math.max(0,1-(r-a)/1.5);e(s.x,Xe(s.x,s.z)+y,s.z,d===0?.85+n()*.15:n()*.66,a)}}o+=h}}class yx{constructor(t){this.paint=t}paint;id=-1;path=[];origin=new I;elapsed=0;walked=0;facing=0;vertex=1;distance=0;checked=new I;sample=0;replans=0;maxPlanMs=0;start(t,e,n){const s=performance.now(),r=xx(e,n);return!r.length&&t===this.id?(this.elapsed=0,!1):(t===this.id&&this.replans++,this.path=r,this.sample=this.elapsed=this.walked=this.distance=0,this.origin.set(e.x,0,e.z),this.checked.copy(this.origin),this.vertex=1,this.id=this.path.length?t:-1,this.paint(this.path,this.id),this.maxPlanMs=Math.max(this.maxPlanMs,performance.now()-s),this.id>=0)}cancel(){this.id!==-1&&(this.id=-1,this.path=[],this.paint([],this.id))}tick(t,e,n){if(this.id<0)return-1;const s=this.path[this.path.length-1],r=this.id;if(Math.hypot(e.x-s.x,e.z-s.z)<(r===16?1.3:r===7||r===15?.57:.71))return this.cancel(),r;this.elapsed+=t,this.origin.set(e.x,0,e.z);let a=this.path[this.vertex-1],l=this.path[this.vertex];l!==s&&this.origin.distanceTo(l)<.8&&Tr(this.origin,this.path[this.vertex+1])&&(this.distance+=a.distanceTo(l),a=l,l=this.path[++this.vertex]);const c=l.x-a.x,f=l.z-a.z,h=Math.hypot(c,f),u=Math.min(1,Math.max(0,((e.x-a.x)*c+(e.z-a.z)*f)/(h*h||1)));this.walked=this.distance+h*u;const d=Math.atan2(e.x-l.x,e.z-l.z)-n;return this.facing=Math.atan2(Math.sin(d),Math.cos(d)),this.sample+=t,this.sample>=.2&&this.elapsed>.82&&this.origin.distanceToSquared(this.checked)>.04&&(this.sample=0,this.checked.copy(this.origin),(Math.hypot(e.x-a.x-u*c,e.z-a.z-u*f)>1.65||!Tr(this.origin,l))&&this.start(r,e,s)),-1}}const Il=`
 uniform sampler2D sceneDepth;
 bool hidden(){
  float d=texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).r;
  return gl_FragCoord.z>d+.000002;
 }`;function Mx(i,t){const n=[],s=[],r=Be(427);for(const f of t)for(let h=0;h<16;h++)n.push(...f.toArray()),s.push(h*2.4,r(),r());const o=new Ie;o.setAttribute("position",new re(n,3)),o.setAttribute("grain",new re(s,3));const a={value:0},l={value:0},c=new wr(o,new be({transparent:!0,blending:Wn,depthWrite:!1,depthTest:!1,uniforms:{time:a,size:l,sceneDepth:{value:i}},vertexShader:`attribute vec3 grain;uniform float time,size;varying float opacity;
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
   }`}));return c.renderOrder=10,c.visible=!1,c.frustumCulled=!1,{mesh:c,update(f,h,u,d){c.visible=d>0&&f.position.length()<16,c.visible&&(o.setDrawRange(0,Math.min(3,d)*16),l.value=h*f.zoom/(2*Math.tan(f.fov*Math.PI/360)),a.value=u)}}}function wx(i,t){const e={value:0},n={value:1},s={value:i},r=Be(679),o=new Ie,a=[],l=[],c=12400;for(let P=0;P<c;P++)P%3===0?a.push((r()-.5)*30,r()*16,r()*36-6):a.push((r()-.5)*55,r()*16,r()*61-18),l.push(r(),r(),r());o.setAttribute("position",new re(a,3)),o.setAttribute("grain",new re(l,3));const f=new be({uniforms:{time:e,size:n,sceneDepth:s},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`attribute vec3 grain;uniform float time,size;varying float alpha;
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
   }`}),h=new wr(o,f);h.frustumCulled=!1,h.renderOrder=12;const u=new Ie,d=new Float32Array(768*3),p=new Float32Array(768),v=new Float32Array(768),g={value:0},m={value:0},y={value:1},_={value:0};u.setAttribute("offsetM",new xn(v,1)),u.setAttribute("position",new xn(d,3)),u.setAttribute("seed",new xn(p,1));const x=new wr(u,new be({uniforms:{sceneDepth:s,time:e,hue:t,size:n,alpha:g,walked:m,mixPath:y,oldWalk:_},transparent:!0,depthTest:!1,depthWrite:!1,blending:Wn,vertexShader:`attribute float seed,offsetM;uniform float time,size,alpha,walked,mixPath,oldWalk;varying float a;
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
   }`}));x.renderOrder=11,x.frustumCulled=!1,x.visible=!1;let T=0,b=0,A=[];const L=(P,F,V=!1)=>{const H=V&&g.value>.02?b-T:0;if(H>0){d.copyWithin(384*3,T*3,b*3),p.copyWithin(384,T,b);for(let W=0;W<H;W++)v[384+W]=-2-v[T+W];_.value=m.value}y.value=H>0?0:1;let U=0;const G=Be(813);A.length&&ls.forEach((W,X)=>{if(!A.includes(X))for(let ot=0;ot<8;ot++){const nt=ot*2.4+X;d.set([W.x+Math.sin(nt)*.286,W.y-.42+ot*.081,W.z+.12+.13*Math.cos(nt)],3*U),v[U]=-1,p[U++]=.55+.41*G()}}),T=U,_x(P,F,(W,X,ot,nt,wt)=>{U>=384||(d.set([W,X,ot],3*U),v[U]=wt,p[U++]=nt)}),b=U,H>0&&(d.copyWithin(U*3,384*3,(384+H)*3),v.copyWithin(U,384,384+H),p.copyWithin(U,384,384+H)),u.setDrawRange(0,U+H);for(const W of Object.values(u.attributes))W.needsUpdate=!0;x.visible=U+H>0},M=new yx((P,F)=>{F>=0&&L(P,F,!0)});function S(P){A=P,L(M.path,M.id)}return{mesh:h,trail:x,guide:S,way:M,time:e,configure(P,F,V,H,U){m.value=M.walked,y.value<1&&(y.value=U?1:Math.min(1,y.value+H/.54),y.value===1&&u.setDrawRange(0,b));const G=M.id>=0?1:0;g.value=U?G:ne.damp(g.value,G,3.5,H),G===0&&g.value<.01&&(u.setDrawRange(0,T),x.visible=T>0),n.value=P*F.zoom/(2*Math.tan(F.fov*Math.PI/360)),o.setDrawRange(0,V?4900:c)}}}function La(i,t,e){const n=new Hn({color:i,roughness:t?.34:.79,metalness:t?.38:.06,side:Oe});return n.customProgramCacheKey=()=>t?"woven":"paper",n.onBeforeCompile=s=>{s.uniforms.art=e,s.vertexShader=`varying vec3 paper;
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
  `)},n}function Sx(i,t){const e=[];for(const[s,r,o,a,l,c]of ic){let f=function(M,S,P,F,V,H,U){M.push(new Oo(S,P,F,1,.004).translate(V,H,U))};const h=new ze;h.position.set(s,-.021,r),h.rotation.y=l,i.add(h);const u=La(c,!1,t),d=La(s===-.28?9971505:16761698,!0,t),p=[],v=[],g=[],m=[],y=[],_=o*.82,x=.027,T=a*.934;f(g,o,.044,_,0,.022,0),f(y,o-x*2,.016,_-x*2,0,.052,0),f(p,o+.054,.033,_+.054,0,a+.014,0);for(const M of[-1,1])f(g,o,T,x,0,T/2,M*(_-x)/2),f(g,x,T,_-2*x,M*(o-x)/2,T/2,0),f(y,o-2*x,T-.07,.004,0,T/2+.03,M*(_/2-x)),f(y,.004,T-.07,_-x*2,M*(o/2-x),T/2+.03,0),f(m,o*.135,T,.009,0,T/2,M*(_/2+.002)),f(m,.009,T,o*.135,M*(o/2+.002),T/2,0),f(p,o+.054,a*.17,.018,0,a*.917,M*(_/2+.018)),f(p,.018,a*.17,_+.018,M*(o/2+.018),a*.917,0),f(v,o*.135,a*.17,.009,0,a*.917,M*(_/2+.029)),f(v,.009,a*.17,o*.135,M*(o/2+.029),a*.917,0);f(v,o+.059,.009,o*.135,0,a+.033,0),f(v,o*.135,.009,_+.059,0,a+.034,0);for(const M of[-1,1])for(const S of[!0,!1]){const P=new ni((S?[[0,0,0],[.18,.16,-.03],[.282,.137,.025],[.235,.041,.084],[0,0,0]]:[[0,.01,0],[.112,.049,.16],[.18,.008,.32],[.209,0,.417],[.234,-.162,.479]]).map(([H,U,G])=>new j(H*M*o,a+.044+U*o,G*o))),F=new Ke(1,1,4,24),V=F.attributes.position;for(let H=0;H<V.count;H++){const U=Math.floor(H/5)/24,G=H%5/4-.5,W=P.getPoint(U),X=S?new j(.024,.43*Math.sin(U*5),1):new j(1,.032,.06);W.addScaledVector(X,o*G*.11),W.y+=.009*Math.sin(G*Math.PI*2),!S&&U===1&&(W.y+=(.5-Math.abs(G))*.06),V.setXYZ(H,W.x,W.y,W.z)}F.computeVertexNormals(),v.push(F.toNonIndexed())}f(v,.105,.078,.096,0,a+.064,0),h.add(new se(Ts(g),u),new se(Ts(m),d),new se(Ts(y),La(12554088,!1,t)));const b=new ze,A=new ze;A.add(new se(Ts(p),u),new se(Ts(v),d)),A.position.set(0,-a,_/2),b.add(A);const L=e.length===0?lv():bo(e.length===1?6:5);h.add(b,L),e.push({lid:b,prize:L,h:a,w:o})}return Object.assign((s,r)=>e.forEach(({lid:o,prize:a,h:l,w:c},f)=>{const h=s===f?r:0,u=ne.smoothstep(h,.4,1);o.position.set(0,l+Math.min(1,h*6)*.085,-c*.41),o.rotation.x=-2.37*ne.smoothstep(h,.08,.97),a.visible=h>0&&u<.44,a.position.set(0,.13+u*(l+.096),.048*u),a.scale.setScalar(.52+u*c*.84),a.rotation.set(-.53,.32*Math.sin(u*6.28),-.11)}),{prizes:e.map(s=>s.prize)})}Nh();const Jn=Cr(),Ge=document.createElement("canvas"),Du=Jn.get("quality")==="light",ao=Du?null:Ge.getContext("webgl2",{antialias:!1,alpha:!1});if(!ao)Pa(Du?"轻量欣赏":"此浏览器未启用 WebGL 2");else if(Lu(ao).ceiling<1536)Pa("可用画幅较小");else{vx(ao,Ge);try{bx(ao)}catch(i){console.error(i),Pa("三维画面初始化失败")}}function bx(i){const t=Lu(i),e=new F1({canvas:Ge,context:i}),n=matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0,s=()=>n&&t.tier==="auto",r=()=>t.budget?0:Math.min(s()?2:4,t.samples);e.info.autoReset=!1,e.setClearAlpha(0),document.body.append(Ge);const o=new Tv(Ge),a=o.camera,l=_t=>document.getElementById(_t),c={value:0},f={value:Jn.get("style")==="A"?0:1},h=mx(),u={light:c,paint:f,aurora:h.aurora,hue:h.hue},d=new Ls,p=new Ls;d.fog=new Xl(6979762,.025);const v=new wo(12247039,2.08);v.position.set(6,9,-4);const g=new wo(9026298,1.14);g.position.set(-6,4,3);const m=new Vc(16757069,6,5),y=new Vc(16760933,4,6);m.position.set(.1,1.1,2.85),y.position.set(-1.6,3.8,2.4),d.add(v,g,m,y,new pu(13098239,4342122,1.16));let _=+(Jn.get("aurora")!=="0"),x=0,T=0;h.aurora.value=_;const b=Jn.has("review"),A=bv(h.far,b&&Jn.get("bird")==="B"?"B":"A");document.body.classList.toggle("alternate",b&&Jn.get("type")==="B");const L=Kv(h.far);d.add(o.optics.tube),p.add(o.optics.aperture);const M=new ze;M.add(h.mesh),p.add(M);const S=new Yl(1,1,zi),P=wx(S,h.hue),F=Z1(S);p.add(F.mesh);const V=Jn.get("sky"),H=V==="still"?0:V==="expressive"?1.68:1;b&&Jn.has("sky")&&(P.mesh.visible=!1,l("snow").ariaPressed="false");const U=new ki(1,1,{samples:r(),depthTexture:S});U.texture.colorSpace=Dn;const G=new se(new Ke(2,2),new be({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{picture:{value:U.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D picture;varying vec2 st;
  void main(){vec4 c=texture2D(picture,st);gl_FragColor=sRGBTransferOETF(vec4(c.rgb/max(.001,c.a),c.a));}`}));G.renderOrder=5,G.frustumCulled=!1,p.add(G,P.mesh,P.trail);const W=new eu(128,{generateMipmaps:!0,minFilter:Di}),X=B1(U.texture,W.texture),ot=new Qh(.1,230,W);ot.position.set(0,2.74,0);const nt=new Ls,wt=ev(d,u),kt=Sx(nt,f),Wt=lx(d,rx(d,u));Wt(-1,0,[]);const Zt=gx(nt,u,W.texture),te=Mx(S,Zt.memoryCenters);p.add(te.mesh),kt(-1,0),d.add(nt);let Y=!0,st=!1,Et=0,Ct=0;const Nt=new H1(Ge),Tt=qv(d,Nt,o,Zt,kt,Wt,()=>{Y=!0},P.guide,P.way);c.value=Number(Tt.lit);const ge=new ve;let D=0,ct=0,K=-2,tt=-1,Q=0;function St(_t=!1){nt.visible=!1;const yt=P.trail.visible;if(P.trail.visible=!1,F.mesh.visible=!1,h.update(ot.position),G.visible=P.mesh.visible=!1,te.mesh.visible=!1,_t){ot.coordinateSystem!==e.coordinateSystem&&(ot.coordinateSystem=e.coordinateSystem,ot.updateCoordinateSystem()),ot.updateMatrixWorld();const Vt=ot.children[Q];W.texture.generateMipmaps=!1,e.setRenderTarget(W,Q),e.render(p,Vt),e.autoClear=!1,W.texture.generateMipmaps=Q===5,e.render(d,Vt),e.setRenderTarget(null),++Q===6&&(W.texture.needsPMREMUpdate=!0)}else ot.update(e,p),e.autoClear=!1,ot.update(e,d);e.autoClear=!0,G.visible=nt.visible=!0,P.mesh.visible=l("snow").ariaPressed==="true",P.trail.visible=yt,st=!_t||Q===6,st&&(Y=!0)}let at=1,dt=16,Bt=0,Yt=0,C=Jn.has("redraw"),w=0,O=0,$=!0;const ft=[1,.91,.82,.73],et=Jn.has("fixed");function Rt(){const _t=Ge.clientWidth,yt=Ge.clientHeight;if(!_t||!yt)return;a.aspect!==_t/yt&&o.resize(_t/yt);const Vt=Math.min(devicePixelRatio,t.budget?1:a.aspect<1?1.6:1.25,Math.min(t.ceiling,t.budget?1280:2560)/Math.max(_t,yt));Ge.width===Math.floor(_t*Vt*at)&&Ge.height===Math.floor(yt*Vt*at)&&U.width===Ge.width&&U.height===Ge.height||(e.setDrawingBufferSize(_t,yt,Vt*at),U.setSize(Ge.width,Ge.height),Y=!0)}function vt(_t,yt,Vt){if(!(et||t.tier==="high")){if(s()&&!t.budget){if($||Vt||!st){$=!1;return}if(!yt){Bt=0,w=0;return}O+=_t,dt=dt*.9+_t*100,Bt=dt>18.5?Bt+1:Math.max(0,Bt-1),w=dt<14?w+_t:0;const N=ft.indexOf(at),pt=Bt>=10&&O>.65?Math.min(3,N+1):w>4&&O>4?Math.max(0,N-1):N;pt!==N&&(at=ft[pt],Bt=w=O=0,dt=16,Rt(),$=!0);return}if(Vt&&(!yt||at<1)){Yt=0,Bt=0;return}if(!yt){Yt+=_t,Bt=0,Yt>.61&&at!==1&&(at=1,Rt());return}Yt=0,dt=dt*.89+_t*110,Bt=dt>20?Bt+1:Math.max(0,Bt-1),Bt>=10&&at>.74&&(at=at===1?.81:.72,Rt(),Bt=0,dt=16)}}function Ft(){pn(l("quality"),"画质 · "+{auto:"自动",low:"轻盈",high:"精细"}[t.tier]),at=1,dt=16,Bt=w=O=0,$=!0;const _t=r();_t!==U.samples&&(U.dispose(),U.samples=_t),Rt()}l("quality").onclick=()=>{t.change(),Ft()},l("lite").onclick=()=>location.assign(sc("light")),Ft(),window.addEventListener("resize",Rt),window.visualViewport?.addEventListener("resize",Rt),window.addEventListener("pageshow",Rt);function Ut(_t,yt,Vt){const N=l(_t),pt=String(yt);N.ariaPressed!==pt&&(N.ariaPressed=pt),Vt&&pn(N,Vt)}function ht(_t){f.value=_t,h.amount.value=_t?1:.77,h.strength.value=_t?1:.68,Ut("style",!!_t,_t?"画境 B":"光影 A"),Y=!0}ht(f.value),l("style").onclick=()=>ht(1-f.value),l("sky").onclick=()=>{_=1-_,Ut("sky",!!_)},l("snow").onclick=()=>Ut("snow",P.mesh.visible=!P.mesh.visible),l("zoom").onclick=()=>o.close(),Ut("sky",!!_),document.body.classList.toggle("clear",Jn.has("clean"));function At(_t){if(document.hidden||i.isContextLost())return;const yt=Math.max(0,Math.min((_t-T)*.001,1)),Vt=Math.min(yt,o.walking&&!o.traveling?.05:.1);T=_t,Tt.reduced||(x+=Vt),P.time.value=h.time.value=x;const N=Tt.reduced||t.budget?0:H;h.ink.value+=Vt*N,h.drift.value=1;const{pulse:pt,t:mt}=Tt.tick(Vt,yt);Ut("zoom",o.closeUp,o.closeUp?"全景":"近看");const zt=(cn,He,B)=>Tt.reduced||Math.abs(cn-He)<.002?He:ne.lerp(cn,He,1-Math.exp(-Vt*B)),xt=Tt.lit,rt=mt>=0||Tt.reduced?8:xt?Math.min(8,Tt.lighting*1.26):0;Zt.rise.value!==rt&&(Zt.rise.value=rt,Y=!0);const Ht=mt<0?Number(xt)*(.21+.79*ne.smoothstep(rt,0,6.7)+.29*pt):1+.43*Math.sin(Math.min(1,mt/7)*Math.PI)+.085*Math.sin(Math.min(mt,8)*2.356),qt=mt<0?_:_*(1+.54*ne.smoothstep(mt,4,15));(c.value!==Ht||mt<12&&(h.aurora.value!==qt||tt!==mt)||tt<12&&mt>=12)&&(Y=!0),tt=mt,c.value=zt(c.value,Ht,6),h.aurora.value=zt(h.aurora.value,qt,3),m.intensity=c.value*7.4,y.intensity=c.value*3.3;const he=!a.matrixWorld.equals(ge)||D!==a.zoom||ct!==a.fov;if(D=a.zoom,ct=a.fov,vt(Vt,he||pt>0,Tt.filming),Tt.snapshot){const cn=t.budget?1600:a.aspect<1?2160:2560,He=t.budget?155e4:a.aspect<1?254e4:41e5,B=Ge.clientWidth,lt=Ge.clientHeight;e.setPixelRatio(Math.min(t.ceiling/Math.max(B,lt),cn/Math.max(B,lt),Math.sqrt(He/(B*lt)))),U.setSize(Ge.width,Ge.height),Y=!0}_&&x-K>1.6&&(K=x,Y=!0),h.colour(x),mt>=0&&h.hue.value.lerp(new I(.221,.691,.618),ne.smoothstep(mt,4,14)*.82),A(mt,Vt,Tt.reduced,t.budget,!!_),L(Tt.visitor,Tt.reduced),P.configure(Ge.height,a,t.budget,Vt,Tt.reduced),te.update(a,Ge.height,x,o.optics.through||Tt.filming?0:Zt.memoryCount),F.update(Tt.gathering,x,a,Ge.height,t.budget||at<1,Tt.reduced,o.optics.through||Tt.filming),h.update(a.position),e.info.reset();const le=!o.optics.through&&(Y||he||C);if(G.visible=!o.optics.through,le){const cn=t.budget||a.position.length()>12.45||at<1?0:o.current.zoom>.71?2:1;Zt.drift(Tt.reduced?0:x,a),Zt.update(cn);for(const He of wt)He.children[2].visible=He.position.distanceToSquared(a.position)<(at<1?163:488);e.setRenderTarget(U),e.render(d,a),e.info.render.calls,e.info.render.triangles,e.setRenderTarget(null),ge.copy(a.matrixWorld),Y=!1}const Me=P.mesh.visible;o.optics.through&&(P.mesh.visible=!1);const Pe=P.trail.visible;(o.optics.through||Tt.filming||Tt.cleanView)&&(P.trail.visible=!1),e.render(p,a),P.trail.visible=Pe,P.mesh.visible=Me,Nt.draw(e,Ge),X(e,x),Tt.snapshot&&(Tt.save(),Rt()),Et&&n&&!st&&St(!0),Et||(Et=performance.now(),pn(l("loading"),"拾起星光…"),n||requestAnimationFrame(()=>requestAnimationFrame(()=>St()))),(st||n)&&!Ct&&(Ct=performance.now(),l("enter").disabled=l("byFoot").disabled=!1,l("byFilm").disabled=Tt.reduced,l("withSound").disabled=typeof AudioContext>"u",l("loading").hidden=!0)}Ge.addEventListener("webglcontextrestored",()=>{Y=!0,Q=0,st=!1,n||St()});const Xt=()=>{T=performance.now(),$=!0,dt=16,Bt=w=0,document.hidden||(Y=!0,Rt())};document.addEventListener("visibilitychange",Xt),window.addEventListener("pageshow",Xt),e.setAnimationLoop(At)}
