(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Wu="art",Oh=Wu==="art";function Dr(){const i=new URLSearchParams(location.search),t=new URLSearchParams,e=i.get("quality");return e&&["auto","low","high","light"].includes(e)&&t.set("quality",e),t}const Xu={},Wo={...Xu,"点亮冬夜…":"Lighting the night…","拾起星光…":"Gathering starlight…",冬夜序曲:"A Living Painting by L","一场为你而下的雪。":"A snowfall, just for you.",进入冬夜:"Enter the Night",其他体验与声音:"Other ways to enter and sound",自由探索:"Free Exploration",继续探索:"Continue exploring","此刻只有风声，漫游音乐会稍后响起。":"Just the wind for now. Music will return as you wander.","灯已点亮。树下音乐已关闭，可在设置中开启。":"The tree is lit. Its music is off. Turn it on in Settings.",电影漫游:"Cinematic Journey",进入时播放音乐:"Play music on entry","♪ 声音开":"♪ Sound on","♪ 静音":"♪ Muted","♪ 聆听":"♪ Sound","切换画境 B 与光影 A":"Switch between Painterly B and Cinema A","画境 B":"Paint B","光影、画境与动态":"Light, brushwork and motion","光影 A　云带更轻，树针和雪地少一层笔触。适合喜欢清晰轮廓或希望减轻绘制负担的设备。":"Film A · Softer clouds and fewer brush marks on pine needles and snow. Choose this for crisper outlines or a lighter render.","画境 B　云带更浓，枝叶和积雪保留细笔触。近看细节更多，绘制开销略高。":"Paint B · Richer clouds and fine strokes on branches and snow. Close views take a little more work to draw.","动态　两种画境都能看见星云流动。手机发热可选「轻盈」，让云带静下来。容易晕动可用「减少动态」，同时停用电影漫游。":"Motion · Clouds drift in both styles. If your phone runs warm, choose Low to still them. Less motion also turns off Cinematic Journey.","光影 A":"Film A",音乐与环境声:"Music & ambience",冬夜指南与操作演示:"Guide and walkthrough",指南:"Guide",设置:"Settings",冬夜设置:"Winter settings",漫游:"Map",点亮:"Light up",熄灯:"Lights off",近看:"Closer",全景:"Wide",摄影:"Photo","拖动环绕　·　WASD 漫步":"Drag to look around · WASD to walk",取消引路:"End trail",归中:"Center",再看雪橇:"Replay sleigh",摇杆快走:"Walk faster with the joystick",快走:"Fast",快走中:"Fast on",按住摇杆漫步:"Hold the joystick to walk",初见冬夜:"First steps",为我引路:"Guide me",保持安静:"Stay quiet",跳过引导:"Skip the guide",跳过:"Skip",退出:"Exit",推荐机位:"Photo spots",存高清:"Save HD",隐藏界面:"Hide UI",返回冬夜:"Return",机位:"Spots",电影:"Film",返回:"Back",打开信箱:"Open mailbox",细看:"Inspect",写祝福:"Write a wish",收起:"Put away",关闭:"Close",旅程:"Journey",跟随引导:"Guided",探索:"Explore",自由行走:"Walk freely",自动观赏:"Sit back","点地点让星屑为你引路，推摇杆或按 WASD 走。摄影可直接抵达机位。":"Pick a place, then follow the stardust with the joystick or WASD. In Photo, choose a spot to go there directly.",树下礼盒:"Gifts",木屋信箱:"Mailbox",玻璃信笺:"Glass card",给我线索:"A hint",回广场:"To the square",极光:"Aurora",落雪:"Snow",减少动态:"Less motion",反向横拖:"Invert horizontal",反向竖拖:"Invert vertical",观察灵敏度:"Look sensitivity","画质 · 自动":"Quality · Auto","画质 · 轻盈":"Quality · Low","画质 · 精细":"Quality · High",轻量欣赏:"Gallery",开启声音:"Enable sound","圣诞树音乐 · 开":"Tree music · On","圣诞树音乐 · 关":"Tree music · Off",写玻璃信笺:"Write a glass card",冬夜漫游指南:"Winter guide","L 的公开信":"A letter from L","打开声音，点亮圣诞树，听一支冬夜的曲子。":"Turn on sound and light the tree to hear a Christmas carol.","轻触星星、挂饰或礼物。H 隐藏界面，Esc 返回。摄影模式可以反复播放漫游。":"Touch a star, ornament or gift. H hides the controls. Esc takes you back. Replay the film in Photo.",授权节选与混音:"Licensed excerpts and mixes","曲目及许可 CC BY 4.0 ↗":"Music credits · CC BY 4.0 ↗",回到序幕:"Title screen","✧　跟着做一遍":"✧  Try the walkthrough",拖动:"Drag","选地点后自己沿星屑走。可随时点「取消引路」或换个去处。":"Choose a place and follow the stardust on foot. Tap End trail or pick a new place at any time.",去哪里看看:"Where to begin","先在广场点亮树灯，再向林间走走。靠近圣诞袜可以收藏，点「圣诞袜」重读或找线索。":"Light the tree in the square, then wander into the woods. Walk up to stockings to collect them. Open Socks to reread a wish or find a clue.","到月光山丘走近望远镜，拖动观星。双指或滚轮调焦，点「归中」回到原位。":"On Moonlight Hill, walk up to the telescope and drag to explore the stars. Pinch or scroll to zoom. Tap Center to reset.",灯光与声音:"Light and sound","「点亮」让灯光爬上枝头。右上角的音符开关声音，设置里还可单独关闭树下的音乐，留下风声和偶尔响起的乐曲。":"Tap Light up to watch the lights climb the tree. The music note toggles all sound. In Settings, turn off tree music to hear the wind and an occasional melody.","收信、寄信和分享":"Letters and sharing",雪中来信:"Letters in the Snow","绿色礼盒里是 L 写给大家的公开信。木屋信箱暂未开放在线寄信。":"The green gift holds a letter from L for everyone. The cabin mailbox is closed for now.","在树上的玻璃信封或设置中写祝福，复制明文链接给朋友。它不会寄到信箱，拿到链接的人都能读。":"Use the glass envelope on the tree or Settings to write a wish. Anyone with the link can read it. It never goes to the mailbox.",摄影与画质:"Photos and quality","「摄影 → 机位」可停在推荐构图，拖动微调。隐藏界面后直接截屏，轻触画面恢复按钮。「存高清」另存 PNG。在设置可调画质，关闭飘雪或减少动态。":"Choose Photo → Spots, then drag to frame the view. Hide UI for a screenshot and tap to bring the controls back. Save HD downloads a PNG. Adjust quality, snow or motion in Settings.",重置进度:"Reset progress",写给:"To",此刻想说的话:"Your wish",你的署名:"From",捧起信笺:"Preview",复制祝福链接:"Copy link",恢复默认:"Reset","链接不寄给 L。编码不加密，持有者可读、改写或转发，发出后无法撤回。请勿填写隐私。":"This link is not sent to L. It is unencrypted. Anyone with it can read, edit or forward the message. You cannot recall it. Leave out private details.",手动复制祝福链接:"Copy the full link manually",冬夜来信:"Winter letters",收起信件:"Close letter",归鸟:"The Returning Bird","候鸟循着星光飞向远方，":"By starlight they fly far from home.","也循着灯火找到归途。":"By lamplight they find their way back.",午夜奇迹:"The Midnight Miracle","✧　来客寄语　·　明文信笺　✧":"✧  A visitor’s wish · Unencrypted  ✧",也为某个人写一封:"Write one for someone",继续写:"Keep writing",手动复制链接:"Copy link manually",再看一次:"Replay",留在星空:"Stay here","01　迈出一步":"01   First steps","推一下左下角的摇杆，松手就停。":"Push the joystick at lower left. Release to stop.","按住 W 向前走，松开就停。":"Hold W to walk. Release to stop.","02　看看四周":"02   Look around","转动太快或太慢？可在右上角「设置」中调整灵敏度":"Turning too fast or too slow? Adjust sensitivity in Settings at the top right.","可点右上角「指南」重新查看操作。":"Open Guide at the top right to revisit the controls.","在空处用一根手指滑动。":"Swipe with one finger on the scene.","按住鼠标，在空处拖动。":"Click and drag on the scene.","03　走近一点":"03   Come closer","选引路，沿星屑走向树下。":"Tap Guide me, then follow the sparks.","03　触碰":"03   Reach out","轻触一件物品，或点下方亮起的按钮。":"Tap an object or the lit button below.","点击附近的物品，或按 E。":"Click a nearby object or press E.","04　选个去处":"04   Pick a place","点「漫游」看看可以去哪里。":"Open Map to see where you can go.","05　留下此刻":"05   Take a photo","点「摄影」，试试推荐机位。":"Open Photo to find a view.","05　选个角度":"05   Frame the view","点「机位」，选一幅喜欢的风景。":"Tap Spots and choose a view.","05　停在这里":"05   Hold still","可隐藏界面直接截屏。点「返回」继续。":"Hide UI for a screenshot. Tap Back to walk.","06　听一听":"06   Listen","点右上角音符开启声音。":"Tap the music note at the top right.",摇杆:"Stick","左下角按住圆点，往想走的方向推。点「快走」加速。":"Push the joystick at lower left to walk. Tap Fast to speed up.","按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。":"W and S move forward and back. A and D move sideways. Hold Shift for a quicker pace.",单指:"Swipe","滑动看四周，双指张开放大。设置里可调方向与速度。":"Swipe to look around. Pinch to zoom. Adjust direction and sensitivity in Settings.","鼠标拖动画面看四周，滚轮推近或拉远。":"Drag to look around. Scroll to zoom.",轻触:"Tap","走近后轻触物品，或点出现的按钮。":"Step closer and tap the object or its button.","靠近后点击物品，也可对准后按 E。":"Walk over and click, or face the object and press E.","推摇杆沿星屑走，滑动看脚下。":"Use the stick to follow the sparks. Swipe to look down.","沿星屑按 W 往前走，拖动看脚下。":"Hold W to follow the sparks. Drag to look down.","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。":"Drag or use the arrow keys to look around. Pinch or scroll to zoom. WASD to walk, Shift to move faster, Home for the square, Enter to interact.",拾起圣诞袜:"Pick up stocking",打开礼盒:"Open gift",触碰树顶星:"Touch the star",透过望远镜:"Look through",轻拨挂饰:"Tap ornament",轻触星光:"Touch starlight",圣诞广场:"Christmas Square",星光小径:"Starlight Path",低语森林:"Whispering Woods",月光山丘:"Moonlight Hill",冬日木屋:"The Little Cabin",雪上的脚印:"Tracks in the Snow",秘密角落:"Secret Corner",广场:"Square",木屋:"Cabin",望远镜:"Telescope",山丘:"Hill",小径:"Path",希望:"Hope","即使还看不见远方，也请相信手中的微光。":"Even when the road ahead is dark, trust the little light you hold.",不灭的微光:"The Unfading Light","第二盏路灯下，有一截红色的毛线。":"A thread of red wool lies beneath the second lamp.",勇气:"Courage","鸟儿不必看见风的尽头，才决定展开翅膀。":"A bird opens its wings without knowing where the wind will take it.",一片羽毛:"A Feather","听一听白桦间，谁在等春天。":"Listen among the birches. Who is waiting for spring?",奇迹:"Wonder","今夜望远镜的另一端，也有人许下同一个愿。":"Somewhere beyond the telescope, someone is making the same wish tonight.",一弯新月:"A Crescent Moon","月光最高的地方，有一只望向远方的眼睛。":"Find the eye that gazes into the distance, high in the moonlight.",回忆:"Memory","有些日子已经走远，却仍在我们心里下雪。":"Some days are long gone, yet their snow still falls inside us.",雪落之心:"A Heart in Snow","那扇亮着的窗，守着去年的信。":"A light in the window keeps watch over last year’s letter.",喜悦:"Joy","愿那些微不足道的快乐，也值得你郑重收藏。":"May you keep a place of honour for the smallest joys.",一朵雪花:"A Snowflake","沿小径向西找一串小脚印，白兔在等你。":"Look for tiny tracks west of the path. A white rabbit is waiting.",亲爱的你:"Dear friend","愿你走过最长的夜，也总有一盏灯为你留着。":"May a light be waiting for you, even at the end of the longest night.",一位冬夜来客:"A winter visitor",漫游冬夜:"A Winter Walk",遗落的圣诞袜:"The Lost Stockings",写一张玻璃信笺:"A Glass Card","愿每一次出发，都有一条闪着星光的小路。":"May a path of stars unfold each time you set out.","愿门前的铃声，常常捎来好消息。":"May the bell at your door bring good news often.","愿寄向远方的心意，都有人轻轻拆开。":"May every letter sent far away be opened with care.",无音频:"No audio",静音:"Mute","声音正在准备…":"Preparing sound…","树下的音乐正在准备…":"Preparing the tree music…","轻触画面恢复声音。":"Touch the scene to resume sound.","音乐未下载完成，轻触音符重试。":"Music didn’t finish downloading. Tap the note to retry.","音乐解码失败，轻触音符重试。":"Music couldn’t be decoded. Tap the note to retry.","声音未能播放，轻触音符重试。":"Sound couldn’t start. Tap the note to retry.","当前浏览器无法播放声音。":"Audio is unavailable in this browser.","声音已关闭，灯光可以独立点亮。":"Sound is off. You can still light the tree.","音量已调至零。":"Volume is at zero.","走进风里，钢琴与弦乐会交替响起。":"Listen for piano and strings in the wind.","灯火依旧。回到雪地后，风声与乐声会自然交替。":"The lights stay on. Out in the snow, music drifts in and out of the wind.","树下的乐声随脚步渐近、渐远。":"The music grows softer as you leave the tree.","无法使用本地存储，本次进度仅保留到关闭页面。":"Storage unavailable. Progress lasts only while this page is open.",请先在设置中关闭减少动态:"Turn off Less motion in Settings first",回到雪地:"Back to the snow","微光正飞往树顶。望远镜旁的山丘也能看见它们。":"The lights are rising to the treetop. You can also see them from the hill.","五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"Five lights rest on the highest branch. Walk to the tree and look up.","点一行读线索。找到挂在雪地里的袜子，轻触它。":"Pick a clue. When you find a stocking, touch it.","确认清空五只袜子？":"Clear all five stockings?","沿着灯光，去林间走走吧。":"Follow the lights into the woods.","现在，点亮树灯，或去林间走走吧。":"Light the tree, or wander into the woods.","点「为我引路」，沿星屑走到树下。":"Choose Guide me and follow the lights to the tree.","轻触绿色礼盒，读 L 写给大家的信。":"Open the green gift for a letter from L.","轻触玻璃信封，写一张可以分享的祝福。":"Tap the glass envelope to write a wish you can share.","木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。":"The mailbox is closed. Read L’s letter in the green gift.","窗边是寄信处，在线寄信暂未开放。":"The mailbox by the window is closed for now.","点「透过望远镜」，拖动看星星，双指调焦。":"Tap Look through, drag to explore and pinch to zoom.","点「透过望远镜」，拖动看星星，滚轮调焦。":"Choose Look through, drag to explore and scroll to zoom.","轻触圣诞袜收藏礼物，在「圣诞袜」里重读。":"Tap a stocking to collect it. Find it again under Socks.",雪地线索:"Clue",树顶星:"Treetop","往空地走两步，再试一次引路。":"Step into the open and try again.","回望广场，看五束微光汇入树顶。":"Look back at the square as five lights meet above the tree.","抬头，轻触树顶的星光。":"Look up and touch the star.","到树下了，低头看看礼物。":"Look down at the gifts beneath the tree.","环顾四周，轻触物品。":"Look around and touch an object.","移到空地，再选一次目的地。":"Step into the open and choose a place again.",回身:"Turn around",向左:"Left",向右:"Right",低头:"Look down","摇杆漫步　·　拖动环顾":"Joystick to walk · Swipe to look","旅程　·　拖动环顾　·　E 触碰":"Journey · Drag to look · E to interact","探索　·　WASD 移动　·　Shift 快走　·　E 触碰":"Explore · WASD to walk · Shift for speed · E to interact","拖动环顾　·　左下摇杆漫步":"Swipe to look · Joystick to walk","拖动环顾　·　WASD 漫步":"Drag to look · WASD to walk","听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。":"They say the first shooting star of winter carries a surprise.","不妨闭上眼睛，许个愿吧。":"Close your eyes and make a wish.","自由观星　·　拖动望远镜，双指或滚轮调焦":"Explore the sky · Drag to look, pinch or scroll to zoom","拖动观星　·　滚轮或双指调焦":"Drag to look · Pinch or scroll to zoom","声音暂未启动，请轻触右上角音符。":"Tap the music note to start sound.","愿你有勇气奔赴远方，":"May you find the courage to fly,","也有一盏灯，值得你归来。":"and a light to guide you home.","玻璃信笺　·　A WINTER WISH":"A WINTER WISH","午夜奇迹　·　THE MIDNIGHT MIRACLE":"THE MIDNIGHT MIRACLE","请检查字数和表情后再复制。":"Check the length and any incomplete emoji.",已复制:"Copied",现有公开站兼容版:"Original site","请发完整链接，含 # 后的文字。":"Include everything after the # when sharing.","长按下方文字，复制整条链接。":"Press and hold below to copy the entire link.","按 H 或轻触画面可恢复界面":"Tap the view or press H to bring controls back.","保存失败，请稍后重试":"Unable to save. Try again in a moment.","已请求下载 Christmas-Nocturne-L.png，请查看浏览器下载列表":"Look for Christmas-Nocturne-L.png in Downloads.",跳过运镜:"Skip intro",望向树顶:"Look up","为我引路 · 树下":"Guide me to the tree",抬头看星光:"Look up at the star","为我引路 · 礼盒":"Find the gifts","为我引路 · 线索":"Follow a clue",放下望远镜:"Step away",查看信箱:"Mailbox",打开绿色礼盒:"Open green gift",读金色回忆:"Read memories",重读留言:"Read again","用左下摇杆走近，或点「漫游」前往。":"Use the joystick to move closer, or open Map.","按 W 走近，或点「漫游」前往。":"Press W to move closer, or open Map.","还有几缕微光，在回来的路上。":"A few lights are still finding their way home.",寄往冬夜:"Winter Post","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。":"The mailbox is closed for now. A letter from L awaits you in the green gift under the tree.",一枚引路星:"The Guiding Star",一只报喜铃:"Bells of Joy",一封冬夜来信:"A Winter Letter","这封来信，写给每一位走进冬夜的人。":"For everyone who steps into this winter night.",阅读公开信:"Read the letter",树顶的星星:"The Treetop Star","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。":"If you have a wish, follow the lights and look for five lost stockings.","写一份可分享的祝福，或读枝头获准公开的回忆。":"Write a wish to share, or read the memories left among the branches.",封存星光:"Starlight in Glass",初雪:"First Snow",平安铃:"A Bell for Safe Travels",金色回忆:"Golden Memories","有人把一颗星星留在了松枝间。":"Someone left a star among the fir branches.","这一片雪，过了冬天也不会融化。":"This flake will outlast the winter.","铃声响起时，愿远行的人平安。":"As the bell rings, may all who travel be safe.","信封旁的金色星光，来自别人留下的祝福。":"The gold around the envelope shines with wishes left by others.","玻璃里有一封很小的信。":"A tiny letter rests inside the glass.",雪松的低音:"The low voice of cedar",铃铛的回声:"An echo of bells",琥珀色和弦:"A chord of amber",玻璃上的月光:"Moonlight on glass","五束微光正飞向树顶。山丘上也看得见。":"Five lights rise to the treetop, visible from the hill.","此浏览器未启用 WebGL 2":"WebGL 2 is unavailable",可用画幅较小:"Limited display resolution",三维画面初始化失败:"The 3D scene could not load","冬夜之灵　·　L":"The Breath of Winter · L","愿每一盏灯，都照亮回家的路。":"May every light show you the way home.",静态画廊:"Gallery",重试三维:"Retry 3D","正在恢复画面…":"Restoring the scene…"},Bh="winter.preview.L.language",ka=/[\u3400-\u9fff]/;function qu(){try{const i=localStorage.getItem(Bh);if(i==="zh"||i==="en")return i}catch{}return/^zh(-|$)/i.test(navigator.language)?"zh":"en"}let Mo=qu();const Hs=()=>Mo==="en",Hh=new Set;function za(i){Hh.add(i)}const Lo=new WeakMap,Vh=["aria-label","title","placeholder"];function po(i){if(!ka.test(i))return i;const t=i.trim();if(Object.hasOwn(Wo,t))return i.replace(t,Wo[t]);if(t.startsWith("再读一封　"))return t.replace("再读一封　","Another · ");if(/^删除第 \d+ 份祝福$/.test(t))return"Delete wish "+t.split(" ")[1];if(/^圣诞袜 \d\/5$/.test(t))return t.replace("圣诞袜","Socks");if(/^◇　线索 \d$/.test(t))return t.replace("线索","Clue");if(t.startsWith("✧　")&&t.includes(" · "))return"✧  "+t.split(" · ")[1];if(t.endsWith("，取消引路"))return po(t.slice(0,-5))+", end trail";if(t.includes("　·　L")&&t.startsWith("冬夜序曲"))return"Christmas Nocturne · L";if(t.includes("　")&&t.split("　").length===2&&Wo[t.split("　")[0]])return po(t.split("　")[1]);for(const e of[`
`,"　·　"," · "])if(t.includes(e))return t.split(e).map(po).join(e);return i}function Oi(i){return Hs()?po(i):i}function Gh(i,t){Lo.set(i,t),i.data=Oi(t)}function xn(i,t){if(i.childNodes.length===1&&i.firstChild instanceof Text&&Lo.get(i.firstChild)===t)return;const e=document.createTextNode("");Gh(e,t),i.replaceChildren(e)}function mr(i,t,e){i.setAttribute("data-zh-"+t,e),i.setAttribute(t,Oi(e))}function Yu(i){const t=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;t.nextNode();){const e=t.currentNode;!Lo.has(e)&&ka.test(e.data)&&!e.parentElement?.closest("script,style,textarea,[data-language]")&&Gh(e,e.data)}for(const e of Vh)for(const n of i.querySelectorAll("["+e+"]")){const s=n.getAttribute(e);ka.test(s)&&mr(n,e,s)}}function uc(){document.documentElement.lang=Hs()?"en":"zh-CN",document.title=Hs()?"Christmas Nocturne — A Living Painting by L":"Christmas Nocturne · 冬夜序曲 — L";const i=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;i.nextNode();){const t=i.currentNode,e=Lo.get(t);e!==void 0&&(t.data=Oi(e))}for(const t of Vh){const e="data-zh-"+t;for(const n of document.querySelectorAll("["+e+"]"))n.setAttribute(t,Oi(n.getAttribute(e)))}for(const t of document.querySelectorAll("[data-language]"))t.ariaPressed=String(t.dataset.language===Mo);Hh.forEach(t=>t())}function Wh(){Yu(document.body);for(const i of document.querySelectorAll(".language"))if(!i.childElementCount)for(const[t,e]of[["zh","中文"],["en","EN"]]){const n=document.createElement("button");n.type="button",n.lang=t,n.dataset.language=t,n.textContent=e,n.onclick=()=>{Mo=t==="zh"?"zh":"en";try{localStorage.setItem(Bh,Mo)}catch{}uc()},i.append(n)}uc()}const Ol="180",ju=0,fc=1,Zu=2,Xh=1,Ju=2,Si=3,Wi=0,_n=1,He=2,Hi=0,Fs=1,Zn=2,dc=3,pc=4,Ku=5,os=100,$u=101,Qu=102,tf=103,ef=104,nf=200,sf=201,rf=202,of=203,Oa=204,Ba=205,af=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,Ha=0,Va=1,Ga=2,Vs=3,Wa=4,Xa=5,qa=6,Ya=7,Io=0,gf=1,vf=2,Vi=0,xf=1,_f=2,yf=3,Mf=4,wf=5,Sf=6,bf=7,qh=300,Gs=301,Ws=302,ja=303,Za=304,Do=306,Ja=1e3,ls=1001,Ka=1002,Bn=1003,Ef=1004,kr=1005,ui=1006,Xo=1007,Bi=1008,di=1009,Yh=1010,jh=1011,Mr=1012,Bl=1013,Xi=1014,ri=1015,Ur=1016,Hl=1017,Vl=1018,wr=1020,Zh=35902,Jh=35899,Kh=1021,$h=1022,jn=1023,Sr=1026,br=1027,Gl=1028,Wl=1029,Qh=1030,Xl=1031,ql=1033,mo=33776,go=33777,vo=33778,xo=33779,$a=35840,Qa=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,vl=37820,xl=37821,_l=36492,yl=36494,Ml=36495,wl=36283,Sl=36284,bl=36285,El=36286,Tf=3200,Af=3201,Uo=0,Cf=1,zi="",kn="srgb",Xs="srgb-linear",wo="linear",Pe="srgb",ms=7680,mc=519,Rf=512,Pf=513,Lf=514,tu=515,If=516,Df=517,Uf=518,Nf=519,gc=35044,vc="300 es",fi=2e3,So=2001;class Zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xc=1234567;const gr=Math.PI/180,Er=180/Math.PI;function us(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Yl(i,t){return(i%t+t)%t}function Ff(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kf(i,t,e){return i!==t?(e-i)/(t-i):0}function vr(i,t,e){return(1-e)*i+e*t}function zf(i,t,e,n){return vr(i,t,1-Math.exp(-e*n))}function Of(i,t=1){return t-Math.abs(Yl(i,t*2)-t)}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gf(i,t){return i+Math.random()*(t-i)}function Wf(i){return i*(.5-Math.random())}function Xf(i){i!==void 0&&(xc=i);let t=xc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qf(i){return i*gr}function Yf(i){return i*Er}function jf(i){return(i&i-1)===0&&i!==0}function Zf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),f=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*f,l*h,l*u,a*c);break;case"YZY":i.set(l*u,a*f,l*h,a*c);break;case"ZXZ":i.set(l*h,l*u,a*f,a*c);break;case"XZX":i.set(a*f,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*f,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $t={DEG2RAD:gr,RAD2DEG:Er,generateUUID:us,clamp:de,euclideanModulo:Yl,mapLinear:Ff,inverseLerp:kf,lerp:vr,damp:zf,pingpong:Of,smoothstep:Bf,smootherstep:Hf,randInt:Vf,randFloat:Gf,randFloatSpread:Wf,seededRandom:Xf,degToRad:qf,radToDeg:Yf,isPowerOfTwo:jf,ceilPowerOfTwo:Zf,floorPowerOfTwo:Jf,setQuaternionFromProperEuler:Kf,normalize:Tn,denormalize:Ps};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3];const u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||l!==u||c!==d||f!==p){let g=1-a;const m=l*u+c*d+f*p+h*v,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const T=Math.sqrt(x),M=Math.atan2(T,m*y);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T}const _=a*y;if(l=l*g+u*_,c=c*g+d*_,f=f*g+p*_,h=h*g+v*_,g===1-a){const T=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=T,c*=T,f*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+f*h+l*d-c*u,t[e+1]=l*p+f*u+c*h-a*d,t[e+2]=c*p+f*d+a*u-l*h,t[e+3]=f*p-a*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),h=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qo=new D,_c=new fn;class he{constructor(t,e,n,s,r,o,a,l,c){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],x=s[4],_=s[7],T=s[2],M=s[5],A=s[8];return r[0]=o*v+a*y+l*T,r[3]=o*g+a*x+l*M,r[6]=o*m+a*_+l*A,r[1]=c*v+f*y+h*T,r[4]=c*g+f*x+h*M,r[7]=c*m+f*_+h*A,r[2]=u*v+d*y+p*T,r[5]=u*g+d*x+p*M,r[8]=u*m+d*_+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,p=e*h+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*c-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yo=new he;function eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){const i=bo("canvas");return i.style.display="block",i}const yc={};function Tr(i){i in yc||(yc[i]=!0,console.warn(i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Mc=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wc=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){const i={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xs]:{primaries:t,whitePoint:n,transfer:wo,toXYZ:Mc,fromXYZ:wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:Mc,fromXYZ:wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}const ye=td();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gs;class ed{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=bo("canvas")),gs.width=t.width,gs.height=t.height;const s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nd=0;class jl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jo(s[o].image)):r.push(jo(s[o]))}else r=jo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ed.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let id=0;const Zo=new D;class yn extends Zs{constructor(t=yn.DEFAULT_IMAGE,e=yn.DEFAULT_MAPPING,n=ls,s=ls,r=ui,o=Bi,a=jn,l=di,c=yn.DEFAULT_ANISOTROPY,f=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=us(),this.name="",this.source=new jl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ja:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ja:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=qh;yn.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(d+1)/2,T=(m+1)/2,M=(f+u)/4,A=(h+v)/4,R=(p+g)/4;return x>_&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=A/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(u-f)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sd extends Zs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new yn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new jl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends sd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nu extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rd extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),Or.subVectors(this.max,$s),vs.subVectors(t.a,$s),xs.subVectors(t.b,$s),_s.subVectors(t.c,$s),Ri.subVectors(xs,vs),Pi.subVectors(_s,xs),Ji.subVectors(vs,_s);let e=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-Ji.z,Ji.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,Ji.z,0,-Ji.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-Ji.y,Ji.x,0];return!Jo(e,vs,xs,_s,Or)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,vs,xs,_s,Or))?!1:(Br.crossVectors(Ri,Pi),e=[Br.x,Br.y,Br.z],Jo(e,vs,xs,_s,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new D,new D,new D,new D,new D,new D,new D,new D],Kn=new D,zr=new ai,vs=new D,xs=new D,_s=new D,Ri=new D,Pi=new D,Ji=new D,$s=new D,Or=new D,Br=new D,Ki=new D;function Jo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);const a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),f=n.dot(Ki);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const od=new ai,Qs=new D,Ko=new D;class ji{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);const e=Qs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Ko)),this.expandByPoint(Qs.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const vi=new D,$o=new D,Hr=new D,Li=new D,Qo=new D,Vr=new D,ta=new D;class No{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Li.copy(this.origin).sub($o);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Hr),a=Li.dot(this.direction),l=-Li.dot(Hr),c=Li.lengthSq(),f=Math.abs(1-o*o);let h,u,d,p;if(f>0)if(h=o*l-a,u=o*a-l,p=r*f,h>=0)if(u>=-p)if(u<=p){const v=1/f;h*=v,u*=v,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($o).addScaledVector(Hr,u),d}intersectSphere(t,e){vi.subVectors(t.center,this.origin);const n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){Qo.subVectors(e,t),Vr.subVectors(n,t),ta.crossVectors(Qo,Vr);let o=this.direction.dot(ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);const l=a*this.direction.dot(Vr.crossVectors(Li,Vr));if(l<0)return null;const c=a*this.direction.dot(Qo.cross(Li));if(c<0||l+c>o)return null;const f=-a*Li.dot(ta);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,r,o,a,l,c,f,h,u,d,p,v,g){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,h,u,d,p,v,g)}set(t,e,n,s,r,o,a,l,c,f,h,u,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*f,d=l*h,p=c*f,v=c*h;e[0]=u-v*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*f,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*f,d=o*h,p=a*f,v=a*h;e[0]=l*f,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*f,e[4]=v-u*h,e[8]=p*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*h+p,e[10]=u-v*h}else if(t.order==="XZY"){const u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=o*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,ld)}lookAt(t,e,n){const s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Ii.crossVectors(n,Dn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Ii.crossVectors(n,Dn)),Ii.normalize(),Gr.crossVectors(Dn,Ii),s[0]=Ii.x,s[4]=Gr.x,s[8]=Dn.x,s[1]=Ii.y,s[5]=Gr.y,s[9]=Dn.y,s[2]=Ii.z,s[6]=Gr.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],x=n[7],_=n[11],T=n[15],M=s[0],A=s[4],R=s[8],w=s[12],b=s[1],P=s[5],F=s[9],W=s[13],H=s[2],U=s[6],X=s[10],G=s[14],V=s[3],tt=s[7],rt=s[11],yt=s[15];return r[0]=o*M+a*b+l*H+c*V,r[4]=o*A+a*P+l*U+c*tt,r[8]=o*R+a*F+l*X+c*rt,r[12]=o*w+a*W+l*G+c*yt,r[1]=f*M+h*b+u*H+d*V,r[5]=f*A+h*P+u*U+d*tt,r[9]=f*R+h*F+u*X+d*rt,r[13]=f*w+h*W+u*G+d*yt,r[2]=p*M+v*b+g*H+m*V,r[6]=p*A+v*P+g*U+m*tt,r[10]=p*R+v*F+g*X+m*rt,r[14]=p*w+v*W+g*G+m*yt,r[3]=y*M+x*b+_*H+T*V,r[7]=y*A+x*P+_*U+T*tt,r[11]=y*R+x*F+_*X+T*rt,r[15]=y*w+x*W+_*G+T*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*h-s*c*h-r*a*u+n*c*u+s*a*d-n*l*d)+v*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*f-r*l*f)+g*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*f-n*c*f)+m*(-s*a*f-e*l*h+e*a*u+s*o*h-n*o*u+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=h*g*c-v*u*c+v*l*d-a*g*d-h*l*m+a*u*m,x=p*u*c-f*g*c-p*l*d+o*g*d+f*l*m-o*u*m,_=f*v*c-p*h*c+p*a*d-o*v*d-f*a*m+o*h*m,T=p*h*l-f*v*l-p*a*u+o*v*u+f*a*g-o*h*g,M=e*y+n*x+s*_+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/M;return t[0]=y*A,t[1]=(v*u*r-h*g*r-v*s*d+n*g*d+h*s*m-n*u*m)*A,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*A,t[3]=(h*l*r-a*u*r-h*s*c+n*u*c+a*s*d-n*l*d)*A,t[4]=x*A,t[5]=(f*g*r-p*u*r+p*s*d-e*g*d-f*s*m+e*u*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*u*r-f*l*r+f*s*c-e*u*c-o*s*d+e*l*d)*A,t[8]=_*A,t[9]=(p*h*r-f*v*r-p*n*d+e*v*d+f*n*m-e*h*m)*A,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*A,t[11]=(f*a*r-o*h*r-f*n*c+e*h*c+o*n*d-e*a*d)*A,t[12]=T*A,t[13]=(f*v*s-p*h*s+p*n*u-e*v*u-f*n*g+e*h*g)*A,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*A,t[15]=(o*h*s-f*a*s+f*n*l-e*h*l-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,p=r*h,v=o*f,g=o*h,m=a*h,y=l*c,x=l*f,_=l*h,T=n.x,M=n.y,A=n.z;return s[0]=(1-(v+m))*T,s[1]=(d+_)*T,s[2]=(p-x)*T,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(u+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+x)*A,s[9]=(g-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ys.set(s[0],s[1],s[2]).length();const o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);const c=1/r,f=1/o,h=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=f,$n.elements[5]*=f,$n.elements[6]*=f,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,e.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=fi,l=!1){const c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===fi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===So)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fi,l=!1){const c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===fi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===So)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ys=new D,$n=new _e,ad=new D(0,0,0),ld=new D(1,1,1),Ii=new D,Gr=new D,Dn=new D,Sc=new _e,bc=new fn;class Sn{constructor(t=0,e=0,n=0,s=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bc.setFromEuler(this),this.setFromQuaternion(bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class Zl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cd=0;const Ec=new D,Ms=new fn,xi=new _e,Wr=new D,tr=new D,hd=new D,ud=new fn,Tc=new D(1,0,0),Ac=new D(0,1,0),Cc=new D(0,0,1),Rc={type:"added"},fd={type:"removed"},ws={type:"childadded",child:null},ea={type:"childremoved",child:null};class Ke extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new D,e=new Sn,n=new fn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new he}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Ac,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Ec.copy(t).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Ac,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(tr,Wr,this.up):xi.lookAt(Wr,tr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(xi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),ws.child=t,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fd),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ke.DEFAULT_UP=new D(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new D,_i=new D,na=new D,yi=new D,Ss=new D,bs=new D,Pc=new D,ia=new D,sa=new D,ra=new D,oa=new Le,aa=new Le,la=new Le;class ii{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),_i.subVectors(n,e),na.subVectors(t,e);const o=Qn.dot(Qn),a=Qn.dot(_i),l=Qn.dot(na),c=_i.dot(_i),f=_i.dot(na),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(c*l-a*f)*u,p=(o*f-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oa.setScalar(0),aa.setScalar(0),la.setScalar(0),oa.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,n),la.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oa,r.x),o.addScaledVector(aa,r.y),o.addScaledVector(la,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),_i.subVectors(t,e),Qn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Qn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ii.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ss.subVectors(s,n),bs.subVectors(r,n),ia.subVectors(t,n);const l=Ss.dot(ia),c=bs.dot(ia);if(l<=0&&c<=0)return e.copy(n);sa.subVectors(t,s);const f=Ss.dot(sa),h=bs.dot(sa);if(f>=0&&h<=f)return e.copy(s);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(Ss,o);ra.subVectors(t,r);const d=Ss.dot(ra),p=bs.dot(ra);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(bs,a);const g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return Pc.subVectors(r,s),a=(h-f)/(h-f+(d-p)),e.copy(s).addScaledVector(Pc,a);const m=1/(g+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(Ss,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class oe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Yl(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=kn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){const n=iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return ye.workingToColorSpace(gn.copy(this),t),Math.round(de(gn.r*255,0,255))*65536+Math.round(de(gn.g*255,0,255))*256+Math.round(de(gn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(gn.copy(this),e);const n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=kn){ye.workingToColorSpace(gn.copy(this),t);const e=gn.r,n=gn.g,s=gn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Xr);const n=vr(Di.h,Xr.h,e),s=vr(Di.s,Xr.s,e),r=vr(Di.l,Xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new oe;oe.NAMES=iu;let dd=0;class Zi extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Fs,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class oi extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new D,qr=new gt;let pd=0;class Mn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),s=Tn(s,this.array),r=Tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gc&&(t.usage=this.usage),t}}class su extends Mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ru extends Mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends Mn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let md=0;const Vn=new _e,ha=new Ke,Es=new D,Un=new ai,er=new ai,sn=new D;class Ue extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?ru:su)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Un.min,er.min),Un.expandByPoint(sn),sn.addVectors(Un.max,er.max),Un.expandByPoint(sn)):(Un.expandByPoint(er.min),Un.expandByPoint(er.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)sn.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),sn.add(Es)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;const c=new D,f=new D,h=new D,u=new gt,d=new gt,p=new gt,v=new D,g=new D;function m(R,w,b){c.fromBufferAttribute(n,R),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),f.sub(c),h.sub(c),d.sub(u),p.sub(u);const P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(P),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(P),a[R].add(v),a[w].add(v),a[b].add(v),l[R].add(g),l[w].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,w=y.length;R<w;++R){const b=y[R],P=b.start,F=b.count;for(let W=P,H=P+F;W<H;W+=3)m(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const x=new D,_=new D,T=new D,M=new D;function A(R){T.fromBufferAttribute(s,R),M.copy(T);const w=a[R];x.copy(w),x.sub(T.multiplyScalar(T.dot(w))).normalize(),_.crossVectors(M,w);const P=_.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,P)}for(let R=0,w=y.length;R<w;++R){const b=y[R],P=b.start,F=b.count;for(let W=P,H=P+F;W<H;W+=3)A(t.getX(W+0)),A(t.getX(W+1)),A(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,f=new D,h=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*f;for(let m=0;m<f;m++)u[p++]=c[d++]}return new Mn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const r=t.morphAttributes;for(const c in r){const f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lc=new _e,$i=new No,Yr=new ji,Ic=new D,jr=new D,Zr=new D,Jr=new D,ua=new D,Kr=new D,Dc=new D,$r=new D;class ie extends Ke{constructor(t=new Ue,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],h=r[l];f!==0&&(ua.fromBufferAttribute(h,t),o?Kr.addScaledVector(ua,f):Kr.addScaledVector(ua.sub(e),f))}e.add(Kr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Yr.containsPoint($i.origin)===!1&&($i.intersectSphere(Yr,Ic)===null||$i.origin.distanceToSquared(Ic)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),$i.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,T=x;_<T;_+=3){const M=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);s=Qr(this,m,t,n,c,f,h,M,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);s=Qr(this,o,t,n,c,f,h,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,T=x;_<T;_+=3){const M=_,A=_+1,R=_+2;s=Qr(this,m,t,n,c,f,h,M,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=g,x=g+1,_=g+2;s=Qr(this,o,t,n,c,f,h,y,x,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function gd(i,t,e,n,s,r,o,a){let l;if(t.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wi,a),l===null)return null;$r.copy(a),$r.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo($r);return c<e.near||c>e.far?null:{distance:c,point:$r.clone(),object:i}}function Qr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,jr),i.getVertexPosition(l,Zr),i.getVertexPosition(c,Jr);const f=gd(i,t,e,n,jr,Zr,Jr,Dc);if(f){const h=new D;ii.getBarycoord(Dc,jr,Zr,Jr,h),s&&(f.uv=ii.getInterpolatedAttribute(s,a,l,c,h,new gt)),r&&(f.uv1=ii.getInterpolatedAttribute(r,a,l,c,h,new gt)),o&&(f.normal=ii.getInterpolatedAttribute(o,a,l,c,h,new D),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new D,materialIndex:0};ii.getNormal(jr,Zr,Jr,u.normal),f.face=u,f.barycoord=h}return f}class Ci extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(h,2));function p(v,g,m,y,x,_,T,M,A,R,w){const b=_/A,P=T/R,F=_/2,W=T/2,H=M/2,U=A+1,X=R+1;let G=0,V=0;const tt=new D;for(let rt=0;rt<X;rt++){const yt=rt*P-W;for(let Dt=0;Dt<U;Dt++){const Zt=Dt*b-F;tt[v]=Zt*y,tt[g]=yt*x,tt[m]=H,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[g]=0,tt[m]=M>0?1:-1,f.push(tt.x,tt.y,tt.z),h.push(Dt/A),h.push(1-rt/R),G+=1}}for(let rt=0;rt<R;rt++)for(let yt=0;yt<A;yt++){const Dt=u+yt+U*rt,Zt=u+yt+U*(rt+1),Wt=u+(yt+1)+U*(rt+1),le=u+(yt+1)+U*rt;l.push(Dt,Zt,le),l.push(Zt,Wt,le),V+=6}a.addGroup(d,V,w),d+=V,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function An(i){const t={};for(let e=0;e<i.length;e++){const n=qs(i[e]);for(const s in n)t[s]=n[s]}return t}function vd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ou(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const xd={clone:qs,merge:An};var _d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ee extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class au extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new D,Uc=new gt,Nc=new gt;class Pn extends au{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Uc,Nc),e.subVectors(Nc,Uc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,As=1;class lu extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(Ts,As,t,e);s.layers=this.layers,this.add(s);const r=new Pn(Ts,As,t,e);r.layers=this.layers,this.add(r);const o=new Pn(Ts,As,t,e);o.layers=this.layers,this.add(o);const a=new Pn(Ts,As,t,e);a.layers=this.layers,this.add(a);const l=new Pn(Ts,As,t,e);l.layers=this.layers,this.add(l);const c=new Pn(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class cu extends yn{constructor(t=[],e=Gs,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hu extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Hi});r.uniforms.tEquirect.value=e;const o=new ie(s,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=ui),new lu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class De extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Md={type:"move"};class fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Jl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(t),this.density=e}clone(){return new Jl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zs extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uu extends yn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Bn,f=Bn,h,u){super(null,o,a,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ys extends Mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cs=new _e,Fc=new _e,to=[],kc=new ai,wd=new _e,nr=new ie,ir=new ji;class Fo extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),kc.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(kc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),ir.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Fc.multiplyMatrices(n,Cs),nr.matrixWorld=Fc,nr.raycast(t,to);for(let o=0,a=to.length;o<a;o++){const l=to[o];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uu(new Float32Array(s*this.count),s,this.count,Gl,ri));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const da=new D,Sd=new D,bd=new he;class ss{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=da.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bd.getNormalMatrix(t),s=this.coplanarPoint(da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new ji,Ed=new gt(.5,.5),eo=new D;class Kl{constructor(t=new ss,e=new ss,n=new ss,s=new ss,r=new ss,o=new ss){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],x=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,d-f,m-p,T-y).normalize(),s[1].setComponents(c+o,d+f,m+p,T+y).normalize(),s[2].setComponents(c+a,d+h,m+v,T+x).normalize(),s[3].setComponents(c-a,d-h,m-v,T-x).normalize(),n)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,d-u,m-g,T-_).normalize();else if(s[4].setComponents(c-l,d-u,m-g,T-_).normalize(),e===fi)s[5].setComponents(c+l,d+u,m+g,T+_).normalize();else if(e===So)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);const e=Ed.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fu extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zc=new _e,Tl=new No,no=new ji,io=new D;class Ar extends Ke{constructor(t=new Ue,e=new fu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;zc.copy(s).invert(),Tl.copy(t.ray).applyMatrix4(zc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,v=d;p<v;p++){const g=c.getX(p);io.fromBufferAttribute(h,g),Oc(io,g,l,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,v=d;p<v;p++)io.fromBufferAttribute(h,p),Oc(io,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Oc(i,t,e,n,s,r,o){const a=Tl.distanceSqToPoint(i);if(a<e){const l=new D;Tl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Td extends yn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $l extends yn{constructor(t,e,n=Xi,s,r,o,a=Bn,l=Bn,c,f=Sr,h=1){if(f!==Sr&&f!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class du extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class On extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],d=[];let p=0;const v=[],g=n/2;let m=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function y(){const _=new D,T=new D;let M=0;const A=(e-t)/n;for(let R=0;R<=r;R++){const w=[],b=R/r,P=b*(e-t)+t;for(let F=0;F<=s;F++){const W=F/s,H=W*l+a,U=Math.sin(H),X=Math.cos(H);T.x=P*U,T.y=-b*n+g,T.z=P*X,h.push(T.x,T.y,T.z),_.set(U,A,X).normalize(),u.push(_.x,_.y,_.z),d.push(W,1-b),w.push(p++)}v.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){const b=v[w][R],P=v[w+1][R],F=v[w+1][R+1],W=v[w][R+1];(t>0||w!==0)&&(f.push(b,P,W),M+=3),(e>0||w!==r-1)&&(f.push(P,F,W),M+=3)}c.addGroup(m,M,0),m+=M}function x(_){const T=p,M=new gt,A=new D;let R=0;const w=_===!0?t:e,b=_===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),p++;const P=p;for(let F=0;F<=s;F++){const H=F/s*l+a,U=Math.cos(H),X=Math.sin(H);A.x=w*X,A.y=g*b,A.z=w*U,h.push(A.x,A.y,A.z),u.push(0,b,0),M.x=U*.5+.5,M.y=X*.5*b+.5,d.push(M.x,M.y),p++}for(let F=0;F<s;F++){const W=T+F,H=P+F;_===!0?f.push(H,H+1,W):f.push(H+1,H,W),R+=3}c.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ko extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new D,_=new D,T=new D;for(let M=0;M<e.length;M+=3)d(e[M+0],x),d(e[M+1],_),d(e[M+2],T),l(x,_,T,y)}function l(y,x,_,T){const M=T+1,A=[];for(let R=0;R<=M;R++){A[R]=[];const w=y.clone().lerp(_,R/M),b=x.clone().lerp(_,R/M),P=M-R;for(let F=0;F<=P;F++)F===0&&R===M?A[R][F]=w:A[R][F]=w.clone().lerp(b,F/P)}for(let R=0;R<M;R++)for(let w=0;w<2*(M-R)-1;w++){const b=Math.floor(w/2);w%2===0?(u(A[R][b+1]),u(A[R+1][b]),u(A[R][b])):(u(A[R][b+1]),u(A[R+1][b+1]),u(A[R+1][b]))}}function c(y){const x=new D;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function f(){const y=new D;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=g(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;o.push(_,1-T)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){const x=o[y+0],_=o[y+2],T=o[y+4],M=Math.max(x,_,T),A=Math.min(x,_,T);M>.9&&A<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){const y=new D,x=new D,_=new D,T=new D,M=new gt,A=new gt,R=new gt;for(let w=0,b=0;w<r.length;w+=9,b+=6){y.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),M.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),T.copy(y).add(x).add(_).divideScalar(3);const P=g(T);v(M,b+0,y,P),v(A,b+2,x,P),v(R,b+4,_,P)}}function v(y,x,_,T){T<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.vertices,t.indices,t.radius,t.details)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const f=n[s],u=n[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,l=new _e;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class zo extends pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ad extends zo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ql(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const so=new D,pa=new Ql,ma=new Ql,ga=new Ql;class mi extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(so.subVectors(s[0],s[1]).add(s[0]),c=so);const h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(so.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=so),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),pa.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,v,g),ma.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,v,g),ga.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(pa.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),ma.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),ga.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return n.set(pa.calc(l),ma.calc(l),ga.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Cd(i,t){const e=1-i;return e*e*t}function Rd(i,t){return 2*(1-i)*i*t}function Pd(i,t){return i*i*t}function xr(i,t,e,n){return Cd(i,t)+Rd(i,e)+Pd(i,n)}function Ld(i,t){const e=1-i;return e*e*e*t}function Id(i,t){const e=1-i;return 3*e*e*i*t}function Dd(i,t){return 3*(1-i)*i*i*t}function Ud(i,t){return i*i*i*t}function _r(i,t,e,n,s){return Ld(i,t)+Id(i,e)+Dd(i,n)+Ud(i,s)}class pu extends pi{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nd extends pi{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y),_r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mu extends pi{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fd extends pi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends pi{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends pi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tc extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Bc(a,l.x,c.x,f.x,h.x),Bc(a,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var Eo=Object.freeze({__proto__:null,ArcCurve:Ad,CatmullRomCurve3:mi,CubicBezierCurve:pu,CubicBezierCurve3:Nd,EllipseCurve:zo,LineCurve:mu,LineCurve3:Fd,QuadraticBezierCurve:gu,QuadraticBezierCurve3:vu,SplineCurve:tc});class kd extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Eo[s.type]().fromJSON(s))}return this}}class Hc extends kd{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new mu(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new gu(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new pu(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new tc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new zo(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ec extends Hc{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Hc().fromJSON(s))}return this}}function zd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=xu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gd(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let f=-1/0,h=-1/0;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>f&&(f=d),p>h&&(h=p)}c=Math.max(f-a,h-l),c=c!==0?32767/c:0}return Cr(r,o,e,a,l,c,0),o}function xu(i,t,e,n,s){let r;if(s===tp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Vc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Vc(o/n|0,i[o],i[o+1],r);return r&&js(r,r.next)&&(Pr(r),r=r.next),r}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(js(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&jd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Bd(i,n,s,r):Od(i)){t.push(l.i,i.i,c.i),Pr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Hd(hs(i),t),Cr(i,t,e,n,s,r,2)):o===2&&Vd(i,t,e,n,s,r):Cr(hs(i),t,e,n,s,r,1);break}}}function Od(i){const t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),h=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&lr(s,a,r,l,o,c,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(f,h,u),v=Math.max(a,l,c),g=Math.max(f,h,u),m=Al(d,p,t,e,n),y=Al(v,g,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=m&&_&&_.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&lr(a,f,l,h,c,u,x.x,x.y)&&Ge(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&lr(a,f,l,h,c,u,_.x,_.y)&&Ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&lr(a,f,l,h,c,u,x.x,x.y)&&Ge(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&lr(a,f,l,h,c,u,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Hd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!js(n,s)&&yu(n,e,e.next,s)&&Rr(n,s)&&Rr(s,n)&&(t.push(n.i,e.i,s.i),Pr(e),Pr(e.next),e=i=s),e=e.next}while(e!==i);return hs(e)}function Vd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kd(o,a)){let l=Mu(o,a);o=hs(o,o.next),l=hs(l,l.next),Cr(o,t,e,n,s,r,0),Cr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=xu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jd(c))}s.sort(Wd);for(let r=0;r<s.length;r++)e=Xd(s[r],e);return e}function Wd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xd(i,t){const e=qd(i,t);if(!e)return t;const n=Mu(e,i);return hs(n,n.next),hs(e,e.next)}function qd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(js(i,e))return e;do{if(js(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&_u(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Rr(e,i)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&Yd(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function Yd(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function jd(i,t,e,n){let s=i;do s.z===0&&(s.z=Al(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zd(s)}function Zd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Al(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _u(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function lr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&_u(i,t,e,n,s,r,o,a)}function Kd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$d(i,t)&&(Rr(i,t)&&Rr(t,i)&&Qd(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||js(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function js(i,t){return i.x===t.x&&i.y===t.y}function yu(i,t,e,n){const s=oo(Ge(i,t,e)),r=oo(Ge(i,t,n)),o=oo(Ge(e,n,i)),a=oo(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||o===0&&ro(e,i,n)||a===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oo(i){return i>0?1:i<0?-1:0}function $d(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Qd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mu(i,t){const e=Cl(i.i,i.x,i.y),n=Cl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vc(i,t,e,n){const s=Cl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ep{static triangulate(t,e,n=2){return zd(t,e,n)}}class Ds{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ds.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Gc(t),Wc(n,t);let o=t.length;e.forEach(Gc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Wc(n,e[l]);const a=ep.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Gc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Oo extends Ue{constructor(t=new ec([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:np;let x,_=!1,T,M,A,R;m&&(x=m.getSpacedPoints(f),_=!0,u=!1,T=m.computeFrenetFrames(f,!1),M=new D,A=new D,R=new D),u||(g=0,d=0,p=0,v=0);const w=a.extractPoints(c);let b=w.shape;const P=w.holes;if(!Ds.isClockWise(b)){b=b.reverse();for(let ut=0,at=P.length;ut<at;ut++){const nt=P[ut];Ds.isClockWise(nt)&&(P[ut]=nt.reverse())}}function W(ut){const nt=10000000000000001e-36;let j=ut[0];for(let xt=1;xt<=ut.length;xt++){const ot=xt%ut.length,wt=ut[ot],Vt=wt.x-j.x,Ot=wt.y-j.y,C=Vt*Vt+Ot*Ot,S=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(j.x),Math.abs(j.y)),z=nt*S*S;if(C<=z){ut.splice(ot,1),xt--;continue}j=wt}}W(b),P.forEach(W);const H=P.length,U=b;for(let ut=0;ut<H;ut++){const at=P[ut];b=b.concat(at)}function X(ut,at,nt){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(at,nt)}const G=b.length;function V(ut,at,nt){let j,xt,ot;const wt=ut.x-at.x,Vt=ut.y-at.y,Ot=nt.x-ut.x,C=nt.y-ut.y,S=wt*wt+Vt*Vt,z=wt*C-Vt*Ot;if(Math.abs(z)>Number.EPSILON){const K=Math.sqrt(S),ct=Math.sqrt(Ot*Ot+C*C),$=at.x-Vt/K,kt=at.y+wt/K,Mt=nt.x-C/ct,At=nt.y+Ot/ct,It=((Mt-$)*C-(At-kt)*Ot)/(wt*C-Vt*Ot);j=$+wt*It-ut.x,xt=kt+Vt*It-ut.y;const vt=j*j+xt*xt;if(vt<=2)return new gt(j,xt);ot=Math.sqrt(vt/2)}else{let K=!1;wt>Number.EPSILON?Ot>Number.EPSILON&&(K=!0):wt<-Number.EPSILON?Ot<-Number.EPSILON&&(K=!0):Math.sign(Vt)===Math.sign(C)&&(K=!0),K?(j=-Vt,xt=wt,ot=Math.sqrt(S)):(j=wt,xt=Vt,ot=Math.sqrt(S/2))}return new gt(j/ot,xt/ot)}const tt=[];for(let ut=0,at=U.length,nt=at-1,j=ut+1;ut<at;ut++,nt++,j++)nt===at&&(nt=0),j===at&&(j=0),tt[ut]=V(U[ut],U[nt],U[j]);const rt=[];let yt,Dt=tt.concat();for(let ut=0,at=H;ut<at;ut++){const nt=P[ut];yt=[];for(let j=0,xt=nt.length,ot=xt-1,wt=j+1;j<xt;j++,ot++,wt++)ot===xt&&(ot=0),wt===xt&&(wt=0),yt[j]=V(nt[j],nt[ot],nt[wt]);rt.push(yt),Dt=Dt.concat(yt)}let Zt;if(g===0)Zt=Ds.triangulateShape(U,P);else{const ut=[],at=[];for(let nt=0;nt<g;nt++){const j=nt/g,xt=d*Math.cos(j*Math.PI/2),ot=p*Math.sin(j*Math.PI/2)+v;for(let wt=0,Vt=U.length;wt<Vt;wt++){const Ot=X(U[wt],tt[wt],ot);bt(Ot.x,Ot.y,-xt),j===0&&ut.push(Ot)}for(let wt=0,Vt=H;wt<Vt;wt++){const Ot=P[wt];yt=rt[wt];const C=[];for(let S=0,z=Ot.length;S<z;S++){const K=X(Ot[S],yt[S],ot);bt(K.x,K.y,-xt),j===0&&C.push(K)}j===0&&at.push(C)}}Zt=Ds.triangulateShape(ut,at)}const Wt=Zt.length,le=p+v;for(let ut=0;ut<G;ut++){const at=u?X(b[ut],Dt[ut],le):b[ut];_?(A.copy(T.normals[0]).multiplyScalar(at.x),M.copy(T.binormals[0]).multiplyScalar(at.y),R.copy(x[0]).add(A).add(M),bt(R.x,R.y,R.z)):bt(at.x,at.y,0)}for(let ut=1;ut<=f;ut++)for(let at=0;at<G;at++){const nt=u?X(b[at],Dt[at],le):b[at];_?(A.copy(T.normals[ut]).multiplyScalar(nt.x),M.copy(T.binormals[ut]).multiplyScalar(nt.y),R.copy(x[ut]).add(A).add(M),bt(R.x,R.y,R.z)):bt(nt.x,nt.y,h/f*ut)}for(let ut=g-1;ut>=0;ut--){const at=ut/g,nt=d*Math.cos(at*Math.PI/2),j=p*Math.sin(at*Math.PI/2)+v;for(let xt=0,ot=U.length;xt<ot;xt++){const wt=X(U[xt],tt[xt],j);bt(wt.x,wt.y,h+nt)}for(let xt=0,ot=P.length;xt<ot;xt++){const wt=P[xt];yt=rt[xt];for(let Vt=0,Ot=wt.length;Vt<Ot;Vt++){const C=X(wt[Vt],yt[Vt],j);_?bt(C.x,C.y+x[f-1].y,x[f-1].x+nt):bt(C.x,C.y,h+nt)}}}it(),et();function it(){const ut=s.length/3;if(u){let at=0,nt=G*at;for(let j=0;j<Wt;j++){const xt=Zt[j];Lt(xt[2]+nt,xt[1]+nt,xt[0]+nt)}at=f+g*2,nt=G*at;for(let j=0;j<Wt;j++){const xt=Zt[j];Lt(xt[0]+nt,xt[1]+nt,xt[2]+nt)}}else{for(let at=0;at<Wt;at++){const nt=Zt[at];Lt(nt[2],nt[1],nt[0])}for(let at=0;at<Wt;at++){const nt=Zt[at];Lt(nt[0]+G*f,nt[1]+G*f,nt[2]+G*f)}}n.addGroup(ut,s.length/3-ut,0)}function et(){const ut=s.length/3;let at=0;pt(U,at),at+=U.length;for(let nt=0,j=P.length;nt<j;nt++){const xt=P[nt];pt(xt,at),at+=xt.length}n.addGroup(ut,s.length/3-ut,1)}function pt(ut,at){let nt=ut.length;for(;--nt>=0;){const j=nt;let xt=nt-1;xt<0&&(xt=ut.length-1);for(let ot=0,wt=f+g*2;ot<wt;ot++){const Vt=G*ot,Ot=G*(ot+1),C=at+j+Vt,S=at+xt+Vt,z=at+xt+Ot,K=at+j+Ot;te(C,S,z,K)}}}function bt(ut,at,nt){l.push(ut),l.push(at),l.push(nt)}function Lt(ut,at,nt){me(ut),me(at),me(nt);const j=s.length/3,xt=y.generateTopUV(n,s,j-3,j-2,j-1);I(xt[0]),I(xt[1]),I(xt[2])}function te(ut,at,nt,j){me(ut),me(at),me(j),me(at),me(nt),me(j);const xt=s.length/3,ot=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);I(ot[0]),I(ot[1]),I(ot[3]),I(ot[1]),I(ot[2]),I(ot[3])}function me(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function I(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ip(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Eo[s.type]().fromJSON(s)),new Oo(n,t.options)}}const np={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],h=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-h),new gt(u,1-p),new gt(v,1-m)]:[new gt(a,1-l),new gt(f,1-h),new gt(d,1-p),new gt(g,1-m)]}};function ip(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Yn extends ko{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yn(t.radius,t.detail)}}class Js extends Ue{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],f=1/e,h=new D,u=new gt,d=new D,p=new D,v=new D;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){const x=n+y*f*s,_=Math.sin(x),T=Math.cos(x);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*_,h.y=t[M].y,h.z=t[M].x*T,o.push(h.x,h.y,h.z),u.x=y/e,u.y=M/(t.length-1),a.push(u.x,u.y);const A=l[3*M+0]*_,R=l[3*M+1],w=l[3*M+0]*T;c.push(A,R,w)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,T=_,M=_+t.length,A=_+t.length+1,R=_+1;r.push(T,M,R),r.push(A,R,M)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.points,t.segments,t.phiStart,t.phiLength)}}class Nr extends ko{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Nr(t.radius,t.detail)}}class Qe extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,h=t/a,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<f;m++){const y=m*u-o;for(let x=0;x<c;x++){const _=x*h-r;p.push(_,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const x=y+c*m,_=y+c*(m+1),T=y+1+c*(m+1),M=y+1+c*m;d.push(x,_,M),d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ai extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new D,u=new D,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const M=T/e;h.x=-t*Math.cos(s+M*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+M*r)*Math.sin(o+x*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(M+_,1-x),y.push(c++)}f.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=f[m][y+1],_=f[m][y],T=f[m+1][y],M=f[m+1][y+1];(m!==0||o>0)&&d.push(x,_,M),(m!==n-1||l<Math.PI)&&d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zn extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],f=new D,h=new D,u=new D;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(v,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fs extends Ue{constructor(t=new vu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new gt;let f=new D;const h=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),m()}function g(x){f=t.getPointAt(x/e,f);const _=o.normals[x],T=o.binormals[x];for(let M=0;M<=s;M++){const A=M/s*Math.PI*2,R=Math.sin(A),w=-Math.cos(A);l.x=w*_.x+R*T.x,l.y=w*_.y+R*T.y,l.z=w*_.z+R*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const T=(s+1)*(x-1)+(_-1),M=(s+1)*x+(_-1),A=(s+1)*x+_,R=(s+1)*(x-1)+_;p.push(T,M,R),p.push(M,A,R)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)c.x=x/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new fs(new Eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ln extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wu extends Zi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new oe(16777215),this.specular=new oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class To extends Zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sp extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rp extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class nc extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Su extends nc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const va=new _e,Xc=new D,qc=new D;class bu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kl,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xc),qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qc),e.updateMatrixWorld(),va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(va,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yc=new _e,sr=new D,xa=new D;class op extends bu{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sr.setFromMatrixPosition(t.matrixWorld),n.position.copy(sr),xa.copy(n.position),xa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xa),n.updateMatrixWorld(),s.makeTranslation(-sr.x,-sr.y,-sr.z),Yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc,n.coordinateSystem,n.reversedDepth)}}class jc extends nc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new op}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ic extends au{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ap extends bu{constructor(){super(new ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ao extends nc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new ap}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Eu extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class lp extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Zc=new _e;class cp{constructor(t,e,n=0,s=1/0){this.ray=new No(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zc),this}intersectObject(t,e=!0,n=[]){return Rl(t,this,n,e),n.sort(Jc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Rl(t[s],this,n,e);return n.sort(Jc),n}}function Jc(i,t){return i.distance-t.distance}function Rl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Rl(r[o],t,e,!0)}}function Kc(i,t,e,n){const s=hp(n);switch(e){case Kh:return i*t;case Gl:return i*t/s.components*s.byteLength;case Wl:return i*t/s.components*s.byteLength;case Qh:return i*t*2/s.components*s.byteLength;case Xl:return i*t*2/s.components*s.byteLength;case $h:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case ql:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case el:return Math.max(i,16)*Math.max(t,8)/4;case $a:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _l:case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hp(i){switch(i){case di:case Yh:return{byteLength:1,components:1};case Mr:case jh:case Ur:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case Xi:case Bl:case ri:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);function Tu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function up(i){const t=new WeakMap;function e(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const f=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){const p=h[u],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Tp=`#ifdef USE_BUMPMAP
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Np=`#define PI 3.141592653589793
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
} // validated`,Fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`struct PhysicalMaterial {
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
}`,u0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,km=`#define TOON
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
}`,zm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:fp,alphahash_pars_fragment:dp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:vp,aomap_fragment:xp,aomap_pars_fragment:_p,batching_pars_vertex:yp,batching_vertex:Mp,begin_vertex:wp,beginnormal_vertex:Sp,bsdfs:bp,iridescence_fragment:Ep,bumpmap_pars_fragment:Tp,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Rp,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Ip,color_pars_vertex:Dp,color_vertex:Up,common:Np,cube_uv_reflection_fragment:Fp,defaultnormal_vertex:kp,displacementmap_pars_vertex:zp,displacementmap_vertex:Op,emissivemap_fragment:Bp,emissivemap_pars_fragment:Hp,colorspace_fragment:Vp,colorspace_pars_fragment:Gp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:s0,envmap_vertex:jp,fog_vertex:Zp,fog_pars_vertex:Jp,fog_fragment:Kp,fog_pars_fragment:$p,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:v0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:y0,map_particle_pars_fragment:M0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:E0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:C0,normal_fragment_begin:R0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:I0,normal_vertex:D0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:z0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:H0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:j0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:K0,skinning_pars_vertex:$0,skinning_vertex:Q0,skinnormal_vertex:tm,specularmap_fragment:em,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:om,uv_pars_fragment:am,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:hm,background_vert:um,background_frag:fm,backgroundCube_vert:dm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:vm,depth_frag:xm,distanceRGBA_vert:_m,distanceRGBA_frag:ym,equirect_vert:Mm,equirect_frag:wm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Cm,meshmatcap_vert:Rm,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Im,meshphong_vert:Dm,meshphong_frag:Um,meshphysical_vert:Nm,meshphysical_frag:Fm,meshtoon_vert:km,meshtoon_frag:zm,points_vert:Om,points_frag:Bm,shadow_vert:Hm,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Wm},Ut={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},hi={basic:{uniforms:An([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:An([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new oe(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:An([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:An([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:An([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new oe(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:An([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:An([Ut.points,Ut.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:An([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:An([Ut.common,Ut.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:An([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:An([Ut.sprite,Ut.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:An([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:An([Ut.lights,Ut.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};hi.physical={uniforms:An([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const ao={r:0,b:0,g:0},ts=new Sn,Xm=new _e;function qm(i,t,e,n,s,r,o){const a=new oe(0);let l=r===!0?0:1,c,f,h=null,u=0,d=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const T=p(x);T===null?m(a,l):T&&T.isColor&&(m(T,1),_=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,_){const T=p(_);T&&(T.isCubeTexture||T.mapping===Do)?(f===void 0&&(f=new ie(new Ci(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:qs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ts.copy(_.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(ts)),f.material.toneMapped=ye.getTransfer(T.colorSpace)!==Pe,(h!==T||u!==T.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ie(new Qe(2,2),new Ee({name:"BackgroundMaterial",uniforms:qs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ye.getTransfer(T.colorSpace)!==Pe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,_){x.getRGB(ao,ou(i)),n.buffers.color.setClear(ao.r,ao.g,ao.b,_,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:v,addToRenderList:g,dispose:y}}function Ym(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(b,P,F,W,H){let U=!1;const X=h(W,F,P);r!==X&&(r=X,c(r.object)),U=d(b,W,F,H),U&&p(b,W,F,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(b,P,F,W),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function h(b,P,F){const W=F.wireframe===!0;let H=n[b.id];H===void 0&&(H={},n[b.id]=H);let U=H[P.id];U===void 0&&(U={},H[P.id]=U);let X=U[W];return X===void 0&&(X=u(l()),U[W]=X),X}function u(b){const P=[],F=[],W=[];for(let H=0;H<e;H++)P[H]=0,F[H]=0,W[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:W,object:b,attributes:{},index:null}}function d(b,P,F,W){const H=r.attributes,U=P.attributes;let X=0;const G=F.getAttributes();for(const V in G)if(G[V].location>=0){const rt=H[V];let yt=U[V];if(yt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),rt===void 0||rt.attribute!==yt||yt&&rt.data!==yt.data)return!0;X++}return r.attributesNum!==X||r.index!==W}function p(b,P,F,W){const H={},U=P.attributes;let X=0;const G=F.getAttributes();for(const V in G)if(G[V].location>=0){let rt=U[V];rt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));const yt={};yt.attribute=rt,rt&&rt.data&&(yt.data=rt.data),H[V]=yt,X++}r.attributes=H,r.attributesNum=X,r.index=W}function v(){const b=r.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function g(b){m(b,0)}function m(b,P){const F=r.newAttributes,W=r.enabledAttributes,H=r.attributeDivisors;F[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),H[b]!==P&&(i.vertexAttribDivisor(b,P),H[b]=P)}function y(){const b=r.newAttributes,P=r.enabledAttributes;for(let F=0,W=P.length;F<W;F++)P[F]!==b[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function x(b,P,F,W,H,U,X){X===!0?i.vertexAttribIPointer(b,P,F,H,U):i.vertexAttribPointer(b,P,F,W,H,U)}function _(b,P,F,W){v();const H=W.attributes,U=F.getAttributes(),X=P.defaultAttributeValues;for(const G in U){const V=U[G];if(V.location>=0){let tt=H[G];if(tt===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),tt!==void 0){const rt=tt.normalized,yt=tt.itemSize,Dt=t.get(tt);if(Dt===void 0)continue;const Zt=Dt.buffer,Wt=Dt.type,le=Dt.bytesPerElement,it=Wt===i.INT||Wt===i.UNSIGNED_INT||tt.gpuType===Bl;if(tt.isInterleavedBufferAttribute){const et=tt.data,pt=et.stride,bt=tt.offset;if(et.isInstancedInterleavedBuffer){for(let Lt=0;Lt<V.locationSize;Lt++)m(V.location+Lt,et.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)g(V.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Lt=0;Lt<V.locationSize;Lt++)x(V.location+Lt,yt/V.locationSize,Wt,rt,pt*le,(bt+yt/V.locationSize*Lt)*le,it)}else{if(tt.isInstancedBufferAttribute){for(let et=0;et<V.locationSize;et++)m(V.location+et,tt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let et=0;et<V.locationSize;et++)g(V.location+et);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let et=0;et<V.locationSize;et++)x(V.location+et,yt/V.locationSize,Wt,rt,yt*le,yt/V.locationSize*et*le,it)}}else if(X!==void 0){const rt=X[G];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(V.location,rt);break;case 3:i.vertexAttrib3fv(V.location,rt);break;case 4:i.vertexAttrib4fv(V.location,rt);break;default:i.vertexAttrib1fv(V.location,rt)}}}}y()}function T(){R();for(const b in n){const P=n[b];for(const F in P){const W=P[F];for(const H in W)f(W[H].object),delete W[H];delete P[F]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const F in P){const W=P[F];for(const H in W)f(W[H].object),delete W[H];delete P[F]}delete n[b.id]}function A(b){for(const P in n){const F=n[P];if(F[b.id]===void 0)continue;const W=F[b.id];for(const H in W)f(W[H].object),delete W[H];delete F[b.id]}}function R(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function jm(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,h){h!==0&&(i.drawArraysInstanced(n,c,f,h),e.update(f,n,h))}function a(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];e.update(d,n,1)}function l(c,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=f[v]*u[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==di&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ri&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:M}}function Jm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ss,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{const y=r?0:n,x=y*4;let _=m.clippingState||null;l.value=_,_=f(p,u,x,d);for(let T=0;T!==x;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Km(i){let t=new WeakMap;function e(o,a){return a===ja?o.mapping=Gs:a===Za&&(o.mapping=Ws),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ja||a===Za)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new hu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Us=4,$c=[.125,.215,.35,.446,.526,.582],as=20,_a=new ic,Qc=new oe;let ya=null,Ma=0,wa=0,Sa=!1;const rs=(1+Math.sqrt(5))/2,Rs=1/rs,th=[new D(-rs,Rs,0),new D(rs,Rs,0),new D(-Rs,0,rs),new D(Rs,0,rs),new D(0,rs,-Rs),new D(0,rs,Rs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],$m=new D;class eh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=$m}=r;ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ya,Ma,wa),this._renderer.xr.enabled=Sa,t.scissorTest=!1,lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Ur,format:jn,colorSpace:Xs,depthBuffer:!1},s=nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=tg(r,t,e)}return s}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,n,s,r){const l=new Pn(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Qc),h.toneMapping=Vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new oi({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new ie(new Ci,v);let m=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,m=!0):(v.color.copy(Qc),m=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[x],r.y,r.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[x]));const T=this._cubeSize;lo(s,_*T,x>2?T:0,T,T),h.setRenderTarget(s),m&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Gs||t.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;lo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=th[(s-r-1)%th.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new ie(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*as-1),v=r/p,g=isFinite(r)?1+Math.floor(f*v):as;g>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${as}`);const m=[];let y=0;for(let A=0;A<as;++A){const R=A/v,w=Math.exp(-R*R/2);m.push(w),A===0?y+=w:A<g&&(y+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;const _=this._sizeLods[s],T=3*_*(s>x-Us?s-x+Us:0),M=4*(this._cubeSize-_);lo(e,T,M,3*_,2*_),l.setRenderTarget(e),l.render(h,_a)}}function Qm(i){const t=[],e=[],n=[];let s=i;const r=i-Us+1+$c.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Us?l=$c[o-i+Us-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),x=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let M=0;M<d;M++){const A=M%3*2/3-1,R=M>2?0:-1,w=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(w,v*p*M),x.set(u,g*p*M);const b=[M,M,M,M,M,M];_.set(b,m*p*M)}const T=new Ue;T.setAttribute("position",new Mn(y,v)),T.setAttribute("uv",new Mn(x,g)),T.setAttribute("faceIndex",new Mn(_,m)),t.push(T),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nh(i,t,e){const n=new qi(i,t,e);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tg(i,t,e){const n=new Float32Array(as),s=new D(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function ih(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function sh(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function sc(){return`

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
	`}function eg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ja||l===Za,f=l===Gs||l===Ws;if(c||f){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new eh(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new eh(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ng(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ig(i,t,e,n){const s={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(h){const u=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let x=0,_=y.length;x<_;x+=3){const T=y[x+0],M=y[x+1],A=y[x+2];u.push(T,M,M,A,A,T)}}else if(p!==void 0){const y=p.array;v=p.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const T=x+0,M=x+1,A=x+2;u.push(T,M,M,A,A,T)}}else return;const g=new(eu(u)?ru:su)(u,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function sg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function f(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function h(u,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function rg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function og(i,t,e){const n=new WeakMap,s=new Le;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let T=a.attributes.position.count*_,M=1;T>t.maxTextureSize&&(M=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*M*4*h),R=new nu(A,T,M,h);R.type=ri,R.needsUpdate=!0;const w=_*4;for(let P=0;P<h;P++){const F=m[P],W=y[P],H=x[P],U=T*M*4*P;for(let X=0;X<F.count;X++){const G=X*w;p===!0&&(s.fromBufferAttribute(F,X),A[U+G+0]=s.x,A[U+G+1]=s.y,A[U+G+2]=s.z,A[U+G+3]=0),v===!0&&(s.fromBufferAttribute(W,X),A[U+G+4]=s.x,A[U+G+5]=s.y,A[U+G+6]=s.z,A[U+G+7]=0),g===!0&&(s.fromBufferAttribute(H,X),A[U+G+8]=s.x,A[U+G+9]=s.y,A[U+G+10]=s.z,A[U+G+11]=H.itemSize===4?s.w:1)}}u={count:h,texture:R,size:new gt(T,M)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ag(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Au=new yn,rh=new $l(1,1),Cu=new nu,Ru=new rd,Pu=new cu,oh=[],ah=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function Ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bo(i,t){let e=ah[t];e===void 0&&(e=new Int32Array(t),ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function fg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),en(e,n)}}function dg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),en(e,n)}}function pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),en(e,n)}}function mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=tu,r=rh):r=Au,e.setTexture2D(t||r,s)}function bg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ru,s)}function Eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pu,s)}function Tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cu,s)}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return yg;case 36295:return Mg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Cg(i,t){i.uniform1fv(this.addr,t)}function Rg(i,t){const e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function Pg(i,t){const e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function Lg(i,t){const e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Ig(i,t){const e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dg(i,t){const e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ug(i,t){const e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ng(i,t){i.uniform1iv(this.addr,t)}function Fg(i,t){i.uniform2iv(this.addr,t)}function kg(i,t){i.uniform3iv(this.addr,t)}function zg(i,t){i.uniform4iv(this.addr,t)}function Og(i,t){i.uniform1uiv(this.addr,t)}function Bg(i,t){i.uniform2uiv(this.addr,t)}function Hg(i,t){i.uniform3uiv(this.addr,t)}function Vg(i,t){i.uniform4uiv(this.addr,t)}function Gg(i,t,e){const n=this.cache,s=t.length,r=Bo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Au,r[o])}function Wg(i,t,e){const n=this.cache,s=t.length,r=Bo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ru,r[o])}function Xg(i,t,e){const n=this.cache,s=t.length,r=Bo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pu,r[o])}function qg(i,t,e){const n=this.cache,s=t.length,r=Bo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cu,r[o])}function Yg(i){switch(i){case 5126:return Cg;case 35664:return Rg;case 35665:return Pg;case 35666:return Lg;case 35674:return Ig;case 35675:return Dg;case 35676:return Ug;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return kg;case 35669:case 35673:return zg;case 5125:return Og;case 36294:return Bg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ag(e.type)}}class Zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}}class Jg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function uh(i,t){i.seq.push(t),i.map[t.id]=t}function Kg(i,t,e){const n=i.name,s=n.length;for(ba.lastIndex=0;;){const r=ba.exec(n),o=ba.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uh(e,c===void 0?new jg(a,i,t):new Zg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Jg(a),uh(e,h)),e=h}}}class _o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function fh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const $g=37297;let Qg=0;function t1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const dh=new he;function e1(i){ye._getMatrix(dh,ye.workingColorSpace,i);const t=`mat3( ${dh.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case wo:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+t1(i.getShaderSource(t),a)}else return r}function n1(i,t){const e=e1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i1(i,t){let e;switch(t){case xf:e="Linear";break;case _f:e="Reinhard";break;case yf:e="Cineon";break;case Mf:e="ACESFilmic";break;case Sf:e="AgX";break;case bf:e="Neutral";break;case wf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const co=new D;function s1(){ye.getLuminanceCoefficients(co);const i=co.x.toFixed(4),t=co.y.toFixed(4),e=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function o1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function cr(i){return i!==""}function mh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const l1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(l1,h1)}const c1=new Map;function h1(i,t){let e=fe[t];if(e===void 0){const n=c1.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pl(e)}const u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(u1,f1)}function f1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function d1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function p1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gs:case Ws:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ws&&(t="ENVMAP_MODE_REFRACTION"),t}function g1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Io:t="ENVMAP_BLENDING_MULTIPLY";break;case gf:t="ENVMAP_BLENDING_MIX";break;case vf:t="ENVMAP_BLENDING_ADD";break}return t}function v1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function x1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=d1(e),c=p1(e),f=m1(e),h=g1(e),u=v1(e),d=r1(e),p=o1(r),v=s.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(cr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(cr).join(`
`),m.length>0&&(m+=`
`)):(g=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),m=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Vi?i1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,n1("linearToOutputTexel",e.outputColorSpace),s1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=Pl(o),o=mh(o,e),o=gh(o,e),a=Pl(a),a=mh(a,e),a=gh(a,e),o=vh(o),a=vh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+g+o,_=y+m+a,T=fh(s,s.VERTEX_SHADER,x),M=fh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,M),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v)||"",W=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(M)||"",U=F.trim(),X=W.trim(),G=H.trim();let V=!0,tt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,M);else{const rt=ph(s,T,"vertex"),yt=ph(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+rt+`
`+yt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(X===""||G==="")&&(tt=!1);tt&&(P.diagnostics={runnable:V,programLog:U,vertexShader:{log:X,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(T),s.deleteShader(M),R=new _o(s,v),w=a1(s,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,$g)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=M,this}let _1=0;class y1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new M1(t),e.set(t,n)),n}}class M1{constructor(t){this.id=_1++,this.code=t,this.usedTimes=0}}function w1(i,t,e,n,s,r,o){const a=new Zl,l=new y1,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,P,F,W){const H=F.fog,U=W.geometry,X=w.isMeshStandardMaterial?F.environment:null,G=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),V=G&&G.mapping===Do?G.image.height:null,tt=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const rt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,yt=rt!==void 0?rt.length:0;let Dt=0;U.morphAttributes.position!==void 0&&(Dt=1),U.morphAttributes.normal!==void 0&&(Dt=2),U.morphAttributes.color!==void 0&&(Dt=3);let Zt,Wt,le,it;if(tt){const ne=hi[tt];Zt=ne.vertexShader,Wt=ne.fragmentShader}else Zt=w.vertexShader,Wt=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),it=l.getFragmentShaderID(w);const et=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),bt=W.isInstancedMesh===!0,Lt=W.isBatchedMesh===!0,te=!!w.map,me=!!w.matcap,I=!!G,ut=!!w.aoMap,at=!!w.lightMap,nt=!!w.bumpMap,j=!!w.normalMap,xt=!!w.displacementMap,ot=!!w.emissiveMap,wt=!!w.metalnessMap,Vt=!!w.roughnessMap,Ot=w.anisotropy>0,C=w.clearcoat>0,S=w.dispersion>0,z=w.iridescence>0,K=w.sheen>0,ct=w.transmission>0,$=Ot&&!!w.anisotropyMap,kt=C&&!!w.clearcoatMap,Mt=C&&!!w.clearcoatNormalMap,At=C&&!!w.clearcoatRoughnessMap,It=z&&!!w.iridescenceMap,vt=z&&!!w.iridescenceThicknessMap,St=K&&!!w.sheenColorMap,Ft=K&&!!w.sheenRoughnessMap,Ht=!!w.specularMap,Et=!!w.specularColorMap,Ct=!!w.specularIntensityMap,N=ct&&!!w.transmissionMap,ft=ct&&!!w.thicknessMap,mt=!!w.gradientMap,Tt=!!w.alphaMap,dt=w.alphaTest>0,ht=!!w.alphaHash,Bt=!!w.extensions;let Xt=Vi;w.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const xe={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:Zt,fragmentShader:Wt,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:it,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&W._colorsTexture!==null,instancing:bt,instancingColor:bt&&W.instanceColor!==null,instancingMorph:bt&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Xs,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:me,envMap:I,envMapMode:I&&G.mapping,envMapCubeUVHeight:V,aoMap:ut,lightMap:at,bumpMap:nt,normalMap:j,displacementMap:u&&xt,emissiveMap:ot,normalMapObjectSpace:j&&w.normalMapType===Cf,normalMapTangentSpace:j&&w.normalMapType===Uo,metalnessMap:wt,roughnessMap:Vt,anisotropy:Ot,anisotropyMap:$,clearcoat:C,clearcoatMap:kt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:At,dispersion:S,iridescence:z,iridescenceMap:It,iridescenceThicknessMap:vt,sheen:K,sheenColorMap:St,sheenRoughnessMap:Ft,specularMap:Ht,specularColorMap:Et,specularIntensityMap:Ct,transmission:ct,transmissionMap:N,thicknessMap:ft,gradientMap:mt,opaque:w.transparent===!1&&w.blending===Fs&&w.alphaToCoverage===!1,alphaMap:Tt,alphaTest:dt,alphaHash:ht,combine:w.combine,mapUv:te&&v(w.map.channel),aoMapUv:ut&&v(w.aoMap.channel),lightMapUv:at&&v(w.lightMap.channel),bumpMapUv:nt&&v(w.bumpMap.channel),normalMapUv:j&&v(w.normalMap.channel),displacementMapUv:xt&&v(w.displacementMap.channel),emissiveMapUv:ot&&v(w.emissiveMap.channel),metalnessMapUv:wt&&v(w.metalnessMap.channel),roughnessMapUv:Vt&&v(w.roughnessMap.channel),anisotropyMapUv:$&&v(w.anisotropyMap.channel),clearcoatMapUv:kt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(w.sheenRoughnessMap.channel),specularMapUv:Ht&&v(w.specularMap.channel),specularColorMapUv:Et&&v(w.specularColorMap.channel),specularIntensityMapUv:Ct&&v(w.specularIntensityMap.channel),transmissionMapUv:N&&v(w.transmissionMap.channel),thicknessMapUv:ft&&v(w.thicknessMap.channel),alphaMapUv:Tt&&v(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(j||Ot),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!U.attributes.uv&&(te||Tt),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pt,skinning:W.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&ye.getTransfer(w.map.colorSpace)===Pe,decodeVideoTextureEmissive:ot&&w.emissiveMap.isVideoTexture===!0&&ye.getTransfer(w.emissiveMap.colorSpace)===Pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===He,flipSided:w.side===_n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function m(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)b.push(P),b.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(y(b,w),x(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function x(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const b=p[w.type];let P;if(b){const F=hi[b];P=xd.clone(F.uniforms)}else P=w.uniforms;return P}function T(w,b){let P;for(let F=0,W=f.length;F<W;F++){const H=f[F];if(H.cacheKey===b){P=H,++P.usedTimes;break}}return P===void 0&&(P=new x1(i,b,w,r),f.push(P)),P}function M(w){if(--w.usedTimes===0){const b=f.indexOf(w);f[b]=f[f.length-1],f.pop(),w.destroy()}}function A(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:f,dispose:R}}function S1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,u,d,p,v,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function a(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(h,u,d,p,v,g){const m=o(h,u,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,u){e.length>1&&e.sort(h||b1),n.length>1&&n.sort(u||_h),s.length>1&&s.sort(u||_h)}function f(){for(let h=t,u=i.length;h<u;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function E1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new yh,i.set(n,[o])):s>=r.length?(o=new yh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function T1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new oe};break;case"SpotLight":e={position:new D,direction:new D,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function A1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let C1=0;function R1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P1(i){const t=new T1,e=A1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new _e,o=new _e;function a(c){let f=0,h=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,x=0,_=0,T=0,M=0,A=0;c.sort(R1);for(let w=0,b=c.length;w<b;w++){const P=c[w],F=P.color,W=P.intensity,H=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=F.r*W,h+=F.g*W,u+=F.b*W;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],W);A++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=X,d++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(F).multiplyScalar(W),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;const G=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,G.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[v]=G.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=U,_++}v++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(F).multiplyScalar(W),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=X,g++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const G=P.shadow,V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=P.shadow.matrix,x++}n.point[p]=X,p++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(W),X.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[m]=X,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,R.directionalLength=d,R.pointLength=p,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=A,n.version=C1++)}function l(c,f){let h=0,u=0,d=0,p=0,v=0;const g=f.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const x=c[m];if(x.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Mh(i){const t=new P1(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function L1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Mh(i),t.set(s,[a])):r>=o.length?(a=new Mh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const I1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`;function U1(i,t,e){let n=new Kl;const s=new gt,r=new gt,o=new Le,a=new sp({depthPacking:Af}),l=new rp,c={},f=e.maxTextureSize,h={[Wi]:_n,[_n]:Wi,[He]:He},u=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:I1,fragmentShader:D1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ue;p.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ie(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let m=this.type;this.render=function(M,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Hi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const W=m!==Si&&this.type===Si,H=m===Si&&this.type!==Si;for(let U=0,X=M.length;U<X;U++){const G=M[U],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const tt=V.getFrameExtents();if(s.multiply(tt),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/tt.x),s.x=r.x*tt.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/tt.y),s.y=r.y*tt.y,V.mapSize.y=r.y)),V.map===null||W===!0||H===!0){const yt=this.type!==Si?{minFilter:Bn,magFilter:Bn}:{};V.map!==null&&V.map.dispose(),V.map=new qi(s.x,s.y,yt),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const rt=V.getViewportCount();for(let yt=0;yt<rt;yt++){const Dt=V.getViewport(yt);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),F.viewport(o),V.updateMatrices(G,yt),n=V.getFrustum(),_(A,R,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===Si&&y(V,R),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,P)};function y(M,A){const R=t.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new qi(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,R,u,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,R,d,v,null)}function x(M,A,R,w){let b=null;const P=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=b.uuid,W=A.uuid;let H=c[F];H===void 0&&(H={},c[F]=H);let U=H[W];U===void 0&&(U=b.clone(),H[W]=U,A.addEventListener("dispose",T)),b=U}if(b.visible=A.visible,b.wireframe=A.wireframe,w===Si?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=i.properties.get(b);F.light=R}return b}function _(M,A,R,w,b){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Si)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);const W=t.update(M),H=M.material;if(Array.isArray(H)){const U=W.groups;for(let X=0,G=U.length;X<G;X++){const V=U[X],tt=H[V.materialIndex];if(tt&&tt.visible){const rt=x(M,tt,w,b);M.onBeforeShadow(i,M,A,R,W,rt,V),i.renderBufferDirect(R,null,W,rt,M,V),M.onAfterShadow(i,M,A,R,W,rt,V)}}}else if(H.visible){const U=x(M,H,w,b);M.onBeforeShadow(i,M,A,R,W,U,null),i.renderBufferDirect(R,null,W,U,M,null),M.onAfterShadow(i,M,A,R,W,U,null)}}const F=M.children;for(let W=0,H=F.length;W<H;W++)_(F[W],A,R,w,b)}function T(M){M.target.removeEventListener("dispose",T);for(const R in c){const w=c[R],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const N1={[Ha]:Va,[Ga]:qa,[Wa]:Ya,[Vs]:Xa,[Va]:Ha,[qa]:Ga,[Ya]:Wa,[Xa]:Vs};function F1(i,t){function e(){let N=!1;const ft=new Le;let mt=null;const Tt=new Le(0,0,0,0);return{setMask:function(dt){mt!==dt&&!N&&(i.colorMask(dt,dt,dt,dt),mt=dt)},setLocked:function(dt){N=dt},setClear:function(dt,ht,Bt,Xt,xe){xe===!0&&(dt*=Xt,ht*=Xt,Bt*=Xt),ft.set(dt,ht,Bt,Xt),Tt.equals(ft)===!1&&(i.clearColor(dt,ht,Bt,Xt),Tt.copy(ft))},reset:function(){N=!1,mt=null,Tt.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,mt=null,Tt=null,dt=null;return{setReversed:function(ht){if(ft!==ht){const Bt=t.get("EXT_clip_control");ht?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ft=ht;const Xt=dt;dt=null,this.setClear(Xt)}},getReversed:function(){return ft},setTest:function(ht){ht?et(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(ht){mt!==ht&&!N&&(i.depthMask(ht),mt=ht)},setFunc:function(ht){if(ft&&(ht=N1[ht]),Tt!==ht){switch(ht){case Ha:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=ht}},setLocked:function(ht){N=ht},setClear:function(ht){dt!==ht&&(ft&&(ht=1-ht),i.clearDepth(ht),dt=ht)},reset:function(){N=!1,mt=null,Tt=null,dt=null,ft=!1}}}function s(){let N=!1,ft=null,mt=null,Tt=null,dt=null,ht=null,Bt=null,Xt=null,xe=null;return{setTest:function(ne){N||(ne?et(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(ne){ft!==ne&&!N&&(i.stencilMask(ne),ft=ne)},setFunc:function(ne,pe,nn){(mt!==ne||Tt!==pe||dt!==nn)&&(i.stencilFunc(ne,pe,nn),mt=ne,Tt=pe,dt=nn)},setOp:function(ne,pe,nn){(ht!==ne||Bt!==pe||Xt!==nn)&&(i.stencilOp(ne,pe,nn),ht=ne,Bt=pe,Xt=nn)},setLocked:function(ne){N=ne},setClear:function(ne){xe!==ne&&(i.clearStencil(ne),xe=ne)},reset:function(){N=!1,ft=null,mt=null,Tt=null,dt=null,ht=null,Bt=null,Xt=null,xe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,x=null,_=null,T=null,M=null,A=new oe(0,0,0),R=0,w=!1,b=null,P=null,F=null,W=null,H=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,G=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=G>=2);let tt=null,rt={};const yt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Zt=new Le().fromArray(yt),Wt=new Le().fromArray(Dt);function le(N,ft,mt,Tt){const dt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(N,ht),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<mt;Bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(ft+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ht}const it={};it[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Vs),nt(!1),j(fc),et(i.CULL_FACE),ut(Hi);function et(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function pt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function bt(N,ft){return h[N]!==ft?(i.bindFramebuffer(N,ft),h[N]=ft,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Lt(N,ft){let mt=d,Tt=!1;if(N){mt=u.get(ft),mt===void 0&&(mt=[],u.set(ft,mt));const dt=N.textures;if(mt.length!==dt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Bt=dt.length;ht<Bt;ht++)mt[ht]=i.COLOR_ATTACHMENT0+ht;mt.length=dt.length,Tt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(mt)}function te(N){return p!==N?(i.useProgram(N),p=N,!0):!1}const me={[os]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};me[tf]=i.MIN,me[ef]=i.MAX;const I={[nf]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[af]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(N,ft,mt,Tt,dt,ht,Bt,Xt,xe,ne){if(N===Hi){v===!0&&(pt(i.BLEND),v=!1);return}if(v===!1&&(et(i.BLEND),v=!0),N!==Ku){if(N!==g||ne!==w){if((m!==os||_!==os)&&(i.blendEquation(i.FUNC_ADD),m=os,_=os),ne)switch(N){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,x=null,T=null,M=null,A.set(0,0,0),R=0,g=N,w=ne}return}dt=dt||ft,ht=ht||mt,Bt=Bt||Tt,(ft!==m||dt!==_)&&(i.blendEquationSeparate(me[ft],me[dt]),m=ft,_=dt),(mt!==y||Tt!==x||ht!==T||Bt!==M)&&(i.blendFuncSeparate(I[mt],I[Tt],I[ht],I[Bt]),y=mt,x=Tt,T=ht,M=Bt),(Xt.equals(A)===!1||xe!==R)&&(i.blendColor(Xt.r,Xt.g,Xt.b,xe),A.copy(Xt),R=xe),g=N,w=!1}function at(N,ft){N.side===He?pt(i.CULL_FACE):et(i.CULL_FACE);let mt=N.side===_n;ft&&(mt=!mt),nt(mt),N.blending===Fs&&N.transparent===!1?ut(Hi):ut(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const Tt=N.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function j(N){N!==ju?(et(i.CULL_FACE),N!==P&&(N===fc?i.cullFace(i.BACK):N===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),P=N}function xt(N){N!==F&&(X&&i.lineWidth(N),F=N)}function ot(N,ft,mt){N?(et(i.POLYGON_OFFSET_FILL),(W!==ft||H!==mt)&&(i.polygonOffset(ft,mt),W=ft,H=mt)):pt(i.POLYGON_OFFSET_FILL)}function wt(N){N?et(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function Vt(N){N===void 0&&(N=i.TEXTURE0+U-1),tt!==N&&(i.activeTexture(N),tt=N)}function Ot(N,ft,mt){mt===void 0&&(tt===null?mt=i.TEXTURE0+U-1:mt=tt);let Tt=rt[mt];Tt===void 0&&(Tt={type:void 0,texture:void 0},rt[mt]=Tt),(Tt.type!==N||Tt.texture!==ft)&&(tt!==mt&&(i.activeTexture(mt),tt=mt),i.bindTexture(N,ft||it[N]),Tt.type=N,Tt.texture=ft)}function C(){const N=rt[tt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(N){Zt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Zt.copy(N))}function Ft(N){Wt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Wt.copy(N))}function Ht(N,ft){let mt=c.get(ft);mt===void 0&&(mt=new WeakMap,c.set(ft,mt));let Tt=mt.get(N);Tt===void 0&&(Tt=i.getUniformBlockIndex(ft,N.name),mt.set(N,Tt))}function Et(N,ft){const Tt=c.get(ft).get(N);l.get(ft)!==Tt&&(i.uniformBlockBinding(ft,Tt,N.__bindingPointIndex),l.set(ft,Tt))}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},tt=null,rt={},h={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,x=null,_=null,T=null,M=null,A=new oe(0,0,0),R=0,w=!1,b=null,P=null,F=null,W=null,H=null,Zt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:pt,bindFramebuffer:bt,drawBuffers:Lt,useProgram:te,setBlending:ut,setMaterial:at,setFlipSided:nt,setCullFace:j,setLineWidth:xt,setPolygonOffset:ot,setScissorTest:wt,activeTexture:Vt,bindTexture:Ot,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:It,texImage3D:vt,updateUBOMapping:Ht,uniformBlockBinding:Et,texStorage2D:Mt,texStorage3D:At,texSubImage2D:K,texSubImage3D:ct,compressedTexSubImage2D:$,compressedTexSubImage3D:kt,scissor:St,viewport:Ft,reset:Ct}}function k1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return d?new OffscreenCanvas(C,S):bo("canvas")}function v(C,S,z){let K=1;const ct=Ot(C);if((ct.width>z||ct.height>z)&&(K=z/Math.max(ct.width,ct.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(K*ct.width),kt=Math.floor(K*ct.height);h===void 0&&(h=p($,kt));const Mt=S?p($,kt):h;return Mt.width=$,Mt.height=kt,Mt.getContext("2d").drawImage(C,0,0,$,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+$+"x"+kt+")."),Mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,S,z,K,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=S;if(S===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),S===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){const kt=ct?wo:ye.getTransfer(K);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=kt===Pe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(C,S){let z;return C?S===null||S===Xi||S===wr?z=i.DEPTH24_STENCIL8:S===ri?z=i.DEPTH32F_STENCIL8:S===Mr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xi||S===wr?z=i.DEPTH_COMPONENT24:S===ri?z=i.DEPTH_COMPONENT32F:S===Mr&&(z=i.DEPTH_COMPONENT16),z}function T(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bn&&C.minFilter!==ui?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function M(C){const S=C.target;S.removeEventListener("dispose",M),R(S),S.isVideoTexture&&f.delete(S)}function A(C){const S=C.target;S.removeEventListener("dispose",A),b(S)}function R(C){const S=n.get(C);if(S.__webglInit===void 0)return;const z=C.source,K=u.get(z);if(K){const ct=K[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&w(C),Object.keys(K).length===0&&u.delete(z)}n.remove(C)}function w(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const z=C.source,K=u.get(z);delete K[S.__cacheKey],o.memory.textures--}function b(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ct=0;ct<S.__webglFramebuffer[K].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[K][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=C.textures;for(let K=0,ct=z.length;K<ct;K++){const $=n.get(z[K]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(C)}let P=0;function F(){P=0}function W(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function H(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function U(C,S){const z=n.get(C);if(C.isVideoTexture&&wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(z,C,S);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function X(C,S){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){it(z,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function G(C,S){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){it(z,C,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function V(C,S){const z=n.get(C);if(C.version>0&&z.__version!==C.version){et(z,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const tt={[Ja]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},rt={[Bn]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},yt={[Rf]:i.NEVER,[Nf]:i.ALWAYS,[Pf]:i.LESS,[tu]:i.LEQUAL,[Lf]:i.EQUAL,[Uf]:i.GEQUAL,[If]:i.GREATER,[Df]:i.NOTEQUAL};function Dt(C,S){if(S.type===ri&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ui||S.magFilter===Xo||S.magFilter===kr||S.magFilter===Bi||S.minFilter===ui||S.minFilter===Xo||S.minFilter===kr||S.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,tt[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,tt[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,tt[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,rt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,rt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bn||S.minFilter!==kr&&S.minFilter!==Bi||S.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Zt(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",M));const K=S.source;let ct=u.get(K);ct===void 0&&(ct={},u.set(K,ct));const $=H(S);if($!==C.__cacheKey){ct[$]===void 0&&(ct[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ct[$].usedTimes++;const kt=ct[C.__cacheKey];kt!==void 0&&(ct[C.__cacheKey].usedTimes--,kt.usedTimes===0&&w(S)),C.__cacheKey=$,C.__webglTexture=ct[$].texture}return z}function Wt(C,S,z){return Math.floor(Math.floor(C/z)/S)}function le(C,S,z,K){const $=C.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,K,S.data);else{$.sort((vt,St)=>vt.start-St.start);let kt=0;for(let vt=1;vt<$.length;vt++){const St=$[kt],Ft=$[vt],Ht=St.start+St.count,Et=Wt(Ft.start,S.width,4),Ct=Wt(St.start,S.width,4);Ft.start<=Ht+1&&Et===Ct&&Wt(Ft.start+Ft.count-1,S.width,4)===Et?St.count=Math.max(St.count,Ft.start+Ft.count-St.start):(++kt,$[kt]=Ft)}$.length=kt+1;const Mt=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let vt=0,St=$.length;vt<St;vt++){const Ft=$[vt],Ht=Math.floor(Ft.start/4),Et=Math.ceil(Ft.count/4),Ct=Ht%S.width,N=Math.floor(Ht/S.width),ft=Et,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Ct,N,ft,mt,z,K,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function it(C,S,z){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);const ct=Zt(C,S),$=S.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+z);const kt=n.get($);if($.version!==kt.__version||ct===!0){e.activeTexture(i.TEXTURE0+z);const Mt=ye.getPrimaries(ye.workingColorSpace),At=S.colorSpace===zi?null:ye.getPrimaries(S.colorSpace),It=S.colorSpace===zi||Mt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let vt=v(S.image,!1,s.maxTextureSize);vt=Vt(S,vt);const St=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type);let Ht=x(S.internalFormat,St,Ft,S.colorSpace,S.isVideoTexture);Dt(K,S);let Et;const Ct=S.mipmaps,N=S.isVideoTexture!==!0,ft=kt.__version===void 0||ct===!0,mt=$.dataReady,Tt=T(S,vt);if(S.isDepthTexture)Ht=_(S.format===br,S.type),ft&&(N?e.texStorage2D(i.TEXTURE_2D,1,Ht,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,vt.width,vt.height,0,St,Ft,null));else if(S.isDataTexture)if(Ct.length>0){N&&ft&&e.texStorage2D(i.TEXTURE_2D,Tt,Ht,Ct[0].width,Ct[0].height);for(let dt=0,ht=Ct.length;dt<ht;dt++)Et=Ct[dt],N?mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Et.width,Et.height,St,Ft,Et.data):e.texImage2D(i.TEXTURE_2D,dt,Ht,Et.width,Et.height,0,St,Ft,Et.data);S.generateMipmaps=!1}else N?(ft&&e.texStorage2D(i.TEXTURE_2D,Tt,Ht,vt.width,vt.height),mt&&le(S,vt,St,Ft)):e.texImage2D(i.TEXTURE_2D,0,Ht,vt.width,vt.height,0,St,Ft,vt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ht,Ct[0].width,Ct[0].height,vt.depth);for(let dt=0,ht=Ct.length;dt<ht;dt++)if(Et=Ct[dt],S.format!==jn)if(St!==null)if(N){if(mt)if(S.layerUpdates.size>0){const Bt=Kc(Et.width,Et.height,S.format,S.type);for(const Xt of S.layerUpdates){const xe=Et.data.subarray(Xt*Bt/Et.data.BYTES_PER_ELEMENT,(Xt+1)*Bt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Xt,Et.width,Et.height,1,St,xe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Et.width,Et.height,vt.depth,St,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Ht,Et.width,Et.height,vt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Et.width,Et.height,vt.depth,St,Ft,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Ht,Et.width,Et.height,vt.depth,0,St,Ft,Et.data)}else{N&&ft&&e.texStorage2D(i.TEXTURE_2D,Tt,Ht,Ct[0].width,Ct[0].height);for(let dt=0,ht=Ct.length;dt<ht;dt++)Et=Ct[dt],S.format!==jn?St!==null?N?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Et.width,Et.height,St,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Et.width,Et.height,St,Ft,Et.data):e.texImage2D(i.TEXTURE_2D,dt,Ht,Et.width,Et.height,0,St,Ft,Et.data)}else if(S.isDataArrayTexture)if(N){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ht,vt.width,vt.height,vt.depth),mt)if(S.layerUpdates.size>0){const dt=Kc(vt.width,vt.height,S.format,S.type);for(const ht of S.layerUpdates){const Bt=vt.data.subarray(ht*dt/vt.data.BYTES_PER_ELEMENT,(ht+1)*dt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,vt.width,vt.height,1,St,Ft,Bt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,St,Ft,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,vt.width,vt.height,vt.depth,0,St,Ft,vt.data);else if(S.isData3DTexture)N?(ft&&e.texStorage3D(i.TEXTURE_3D,Tt,Ht,vt.width,vt.height,vt.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,St,Ft,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,vt.width,vt.height,vt.depth,0,St,Ft,vt.data);else if(S.isFramebufferTexture){if(ft)if(N)e.texStorage2D(i.TEXTURE_2D,Tt,Ht,vt.width,vt.height);else{let dt=vt.width,ht=vt.height;for(let Bt=0;Bt<Tt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,Ht,dt,ht,0,St,Ft,null),dt>>=1,ht>>=1}}else if(Ct.length>0){if(N&&ft){const dt=Ot(Ct[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Ht,dt.width,dt.height)}for(let dt=0,ht=Ct.length;dt<ht;dt++)Et=Ct[dt],N?mt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St,Ft,Et):e.texImage2D(i.TEXTURE_2D,dt,Ht,St,Ft,Et);S.generateMipmaps=!1}else if(N){if(ft){const dt=Ot(vt);e.texStorage2D(i.TEXTURE_2D,Tt,Ht,dt.width,dt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ft,vt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,St,Ft,vt);g(S)&&m(K),kt.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function et(C,S,z){if(S.image.length!==6)return;const K=Zt(C,S),ct=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);const $=n.get(ct);if(ct.version!==$.__version||K===!0){e.activeTexture(i.TEXTURE0+z);const kt=ye.getPrimaries(ye.workingColorSpace),Mt=S.colorSpace===zi?null:ye.getPrimaries(S.colorSpace),At=S.colorSpace===zi||kt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const It=S.isCompressedTexture||S.image[0].isCompressedTexture,vt=S.image[0]&&S.image[0].isDataTexture,St=[];for(let ht=0;ht<6;ht++)!It&&!vt?St[ht]=v(S.image[ht],!0,s.maxCubemapSize):St[ht]=vt?S.image[ht].image:S.image[ht],St[ht]=Vt(S,St[ht]);const Ft=St[0],Ht=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),Ct=x(S.internalFormat,Ht,Et,S.colorSpace),N=S.isVideoTexture!==!0,ft=$.__version===void 0||K===!0,mt=ct.dataReady;let Tt=T(S,Ft);Dt(i.TEXTURE_CUBE_MAP,S);let dt;if(It){N&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ct,Ft.width,Ft.height);for(let ht=0;ht<6;ht++){dt=St[ht].mipmaps;for(let Bt=0;Bt<dt.length;Bt++){const Xt=dt[Bt];S.format!==jn?Ht!==null?N?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,0,0,Xt.width,Xt.height,Ht,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,Ct,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,0,0,Xt.width,Xt.height,Ht,Et,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,Ct,Xt.width,Xt.height,0,Ht,Et,Xt.data)}}}else{if(dt=S.mipmaps,N&&ft){dt.length>0&&Tt++;const ht=Ot(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ct,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(vt){N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,St[ht].width,St[ht].height,Ht,Et,St[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ct,St[ht].width,St[ht].height,0,Ht,Et,St[ht].data);for(let Bt=0;Bt<dt.length;Bt++){const xe=dt[Bt].image[ht].image;N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,0,0,xe.width,xe.height,Ht,Et,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,Ct,xe.width,xe.height,0,Ht,Et,xe.data)}}else{N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ht,Et,St[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ct,Ht,Et,St[ht]);for(let Bt=0;Bt<dt.length;Bt++){const Xt=dt[Bt];N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,0,0,Ht,Et,Xt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,Ct,Ht,Et,Xt.image[ht])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),$.__version=ct.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function pt(C,S,z,K,ct,$){const kt=r.convert(z.format,z.colorSpace),Mt=r.convert(z.type),At=x(z.internalFormat,kt,Mt,z.colorSpace),It=n.get(S),vt=n.get(z);if(vt.__renderTarget=S,!It.__hasExternalTextures){const St=Math.max(1,S.width>>$),Ft=Math.max(1,S.height>>$);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,$,At,St,Ft,S.depth,0,kt,Mt,null):e.texImage2D(ct,$,At,St,Ft,0,kt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ct,vt.__webglTexture,0,xt(S)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ct,vt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(C,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const K=S.depthTexture,ct=K&&K.isDepthTexture?K.type:null,$=_(S.stencilBuffer,ct),kt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=xt(S);ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,$,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,C)}else{const K=S.textures;for(let ct=0;ct<K.length;ct++){const $=K[ct],kt=r.convert($.format,$.colorSpace),Mt=r.convert($.type),At=x($.internalFormat,kt,Mt,$.colorSpace),It=xt(S);z&&ot(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,At,S.width,S.height):ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,At,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,At,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);const ct=K.__webglTexture,$=xt(S);if(S.depthTexture.format===Sr)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(S.depthTexture.format===br)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function te(C){const S=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ct)};K.addEventListener("dispose",ct),S.__depthDisposeCallback=ct}S.__boundDepthTexture=K}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const K=C.texture.mipmaps;K&&K.length>0?Lt(S.__webglFramebuffer[0],C):Lt(S.__webglFramebuffer,C)}else if(z){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),bt(S.__webglDepthbuffer[K],C,!1);else{const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,$)}}else{const K=C.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),bt(S.__webglDepthbuffer,C,!1);else{const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,S,z){const K=n.get(C);S!==void 0&&pt(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&te(C)}function I(C){const S=C.texture,z=n.get(C),K=n.get(S);C.addEventListener("dispose",A);const ct=C.textures,$=C.isWebGLCubeRenderTarget===!0,kt=ct.length>1;if(kt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,o.memory.textures++),$){z.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[Mt]=[];for(let At=0;At<S.mipmaps.length;At++)z.__webglFramebuffer[Mt][At]=i.createFramebuffer()}else z.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)z.__webglFramebuffer[Mt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Mt=0,At=ct.length;Mt<At;Mt++){const It=n.get(ct[Mt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ot(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ct.length;Mt++){const At=ct[Mt];z.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Mt]);const It=r.convert(At.format,At.colorSpace),vt=r.convert(At.type),St=x(At.internalFormat,It,vt,At.colorSpace,C.isXRRenderTarget===!0),Ft=xt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,St,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,z.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,S);for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)pt(z.__webglFramebuffer[Mt][At],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,At);else pt(z.__webglFramebuffer[Mt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Mt=0,At=ct.length;Mt<At;Mt++){const It=ct[Mt],vt=n.get(It);let St=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,vt.__webglTexture),Dt(St,It),pt(z.__webglFramebuffer,C,It,i.COLOR_ATTACHMENT0+Mt,St,0),g(It)&&m(St)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,K.__webglTexture),Dt(Mt,S),S.mipmaps&&S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)pt(z.__webglFramebuffer[At],C,S,i.COLOR_ATTACHMENT0,Mt,At);else pt(z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Mt,0);g(S)&&m(Mt),e.unbindTexture()}C.depthBuffer&&te(C)}function ut(C){const S=C.textures;for(let z=0,K=S.length;z<K;z++){const ct=S[z];if(g(ct)){const $=y(C),kt=n.get(ct).__webglTexture;e.bindTexture($,kt),m($),e.unbindTexture()}}}const at=[],nt=[];function j(C){if(C.samples>0){if(ot(C)===!1){const S=C.textures,z=C.width,K=C.height;let ct=i.COLOR_BUFFER_BIT;const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(C),Mt=S.length>1;if(Mt)for(let It=0;It<S.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const At=C.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let It=0;It<S.length;It++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[It]);const vt=n.get(S[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,ct,i.NEAREST),l===!0&&(at.length=0,nt.length=0,at.push(i.COLOR_ATTACHMENT0+It),C.depthBuffer&&C.resolveDepthBuffer===!1&&(at.push($),nt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let It=0;It<S.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,kt.__webglColorRenderbuffer[It]);const vt=n.get(S[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xt(C){return Math.min(s.maxSamples,C.samples)}function ot(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function wt(C){const S=o.render.frame;f.get(C)!==S&&(f.set(C,S),C.update())}function Vt(C,S){const z=C.colorSpace,K=C.format,ct=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Xs&&z!==zi&&(ye.getTransfer(z)===Pe?(K!==jn||ct!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=X,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=me,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot}function z1(i,t){function e(n,s=zi){let r;const o=ye.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return i.BYTE;if(n===jh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===Ur)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===$h)return i.RGB;if(n===jn)return i.RGBA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===Qh)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===mo||n===go||n===vo||n===xo)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Qa||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===yl||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Sl||n===bl||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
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

}`;class H1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new du(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ee({vertexShader:O1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V1 extends Zs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new H1,m={},y=e.getContextAttributes();let x=null,_=null;const T=[],M=[],A=new gt;let R=null;const w=new Pn;w.viewport=new Le;const b=new Pn;b.viewport=new Le;const P=[w,b],F=new lp;let W=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let et=T[it];return et===void 0&&(et=new fa,T[it]=et),et.getTargetRaySpace()},this.getControllerGrip=function(it){let et=T[it];return et===void 0&&(et=new fa,T[it]=et),et.getGripSpace()},this.getHand=function(it){let et=T[it];return et===void 0&&(et=new fa,T[it]=et),et.getHandSpace()};function U(it){const et=M.indexOf(it.inputSource);if(et===-1)return;const pt=T[et];pt!==void 0&&(pt.update(it.inputSource,it.frame,c||o),pt.dispatchEvent({type:it.type,data:it.inputSource}))}function X(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",G);for(let it=0;it<T.length;it++){const et=M[it];et!==null&&(M[it]=null,T[it].disconnect(et))}W=null,H=null,g.reset();for(const it in m)delete m[it];t.setRenderTarget(x),d=null,u=null,h=null,s=null,_=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",X),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,bt=null,Lt=null;y.depth&&(Lt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?br:Sr,bt=y.stencil?wr:Xi);const te={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(te),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new qi(u.textureWidth,u.textureHeight,{format:jn,type:di,depthTexture:new $l(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new qi(d.framebufferWidth,d.framebufferHeight,{format:jn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(it){for(let et=0;et<it.removed.length;et++){const pt=it.removed[et],bt=M.indexOf(pt);bt>=0&&(M[bt]=null,T[bt].disconnect(pt))}for(let et=0;et<it.added.length;et++){const pt=it.added[et];let bt=M.indexOf(pt);if(bt===-1){for(let te=0;te<T.length;te++)if(te>=M.length){M.push(pt),bt=te;break}else if(M[te]===null){M[te]=pt,bt=te;break}if(bt===-1)break}const Lt=T[bt];Lt&&Lt.connect(pt)}}const V=new D,tt=new D;function rt(it,et,pt){V.setFromMatrixPosition(et.matrixWorld),tt.setFromMatrixPosition(pt.matrixWorld);const bt=V.distanceTo(tt),Lt=et.projectionMatrix.elements,te=pt.projectionMatrix.elements,me=Lt[14]/(Lt[10]-1),I=Lt[14]/(Lt[10]+1),ut=(Lt[9]+1)/Lt[5],at=(Lt[9]-1)/Lt[5],nt=(Lt[8]-1)/Lt[0],j=(te[8]+1)/te[0],xt=me*nt,ot=me*j,wt=bt/(-nt+j),Vt=wt*-nt;if(et.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Vt),it.translateZ(wt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Lt[10]===-1)it.projectionMatrix.copy(et.projectionMatrix),it.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ot=me+wt,C=I+wt,S=xt-Vt,z=ot+(bt-Vt),K=ut*I/C*Ot,ct=at*I/C*Ot;it.projectionMatrix.makePerspective(S,z,K,ct,Ot,C),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function yt(it,et){et===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(et.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let et=it.near,pt=it.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),F.near=b.near=w.near=et,F.far=b.far=w.far=pt,(W!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,H=F.far),F.layers.mask=it.layers.mask|6,w.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const bt=it.parent,Lt=F.cameras;yt(F,bt);for(let te=0;te<Lt.length;te++)yt(Lt[te],bt);Lt.length===2?rt(F,w,b):F.projectionMatrix.copy(w.projectionMatrix),Dt(it,F,bt)};function Dt(it,et,pt){pt===null?it.matrix.copy(et.matrixWorld):(it.matrix.copy(pt.matrixWorld),it.matrix.invert(),it.matrix.multiply(et.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(et.projectionMatrix),it.projectionMatrixInverse.copy(et.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Er*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(it){l=it,u!==null&&(u.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(it){return m[it]};let Zt=null;function Wt(it,et){if(f=et.getViewerPose(c||o),p=et,f!==null){const pt=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let bt=!1;pt.length!==F.cameras.length&&(F.cameras.length=0,bt=!0);for(let I=0;I<pt.length;I++){const ut=pt[I];let at=null;if(d!==null)at=d.getViewport(ut);else{const j=h.getViewSubImage(u,ut);at=j.viewport,I===0&&(t.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(_))}let nt=P[I];nt===void 0&&(nt=new Pn,nt.layers.enable(I),nt.viewport=new Le,P[I]=nt),nt.matrix.fromArray(ut.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ut.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(at.x,at.y,at.width,at.height),I===0&&(F.matrix.copy(nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),bt===!0&&F.cameras.push(nt)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const I=h.getDepthInformation(pt[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(Lt&&Lt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let I=0;I<pt.length;I++){const ut=pt[I].camera;if(ut){let at=m[ut];at||(at=new du,m[ut]=at);const nt=h.getCameraImage(ut);at.sourceTexture=nt}}}}for(let pt=0;pt<T.length;pt++){const bt=M[pt],Lt=T[pt];bt!==null&&Lt!==void 0&&Lt.update(bt,et,c||o)}Zt&&Zt(it,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}const le=new Tu;le.setAnimationLoop(Wt),this.setAnimationLoop=function(it){Zt=it},this.dispose=function(){}}}const es=new Sn,G1=new _e;function W1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ou(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,es.copy(_),es.x*=-1,es.y*=-1,es.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(es)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function c(y,x){let _=s[y.id];_===void 0&&(p(y),_=f(y),s[y.id]=_,y.addEventListener("dispose",g));const T=x.program;n.updateUBOMapping(y,T);const M=t.render.frame;r[y.id]!==M&&(u(y),r[y.id]=M)}function f(y){const x=h();y.__bindingPointIndex=x;const _=i.createBuffer(),T=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,A=_.length;M<A;M++){const R=Array.isArray(_[M])?_[M]:[_[M]];for(let w=0,b=R.length;w<b;w++){const P=R[w];if(d(P,M,w,T)===!0){const F=P.__offset,W=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let U=0;U<W.length;U++){const X=W[U],G=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,F+H,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,H),H+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,_,T){const M=y.value,A=x+"_"+_;if(T[A]===void 0)return typeof M=="number"||typeof M=="boolean"?T[A]=M:T[A]=M.clone(),!0;{const R=T[A];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[A]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function p(y){const x=y.uniforms;let _=0;const T=16;for(let A=0,R=x.length;A<R;A++){const w=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,P=w.length;b<P;b++){const F=w[b],W=Array.isArray(F.value)?F.value:[F.value];for(let H=0,U=W.length;H<U;H++){const X=W[H],G=v(X),V=_%T,tt=V%G.boundary,rt=V+tt;_+=tt,rt!==0&&T-rt<G.storage&&(_+=T-rt),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=G.storage}}}const M=_%T;return M>0&&(_+=T-M),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class q1{constructor(t={}){const{canvas:e=$f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=kn;let M=0,A=0,R=null,w=-1,b=null;const P=new Le,F=new Le;let W=null;const H=new oe(0);let U=0,X=e.width,G=e.height,V=1,tt=null,rt=null;const yt=new Le(0,0,X,G),Dt=new Le(0,0,X,G);let Zt=!1;const Wt=new Kl;let le=!1,it=!1;const et=new _e,pt=new D,bt=new Le,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function me(){return R===null?V:1}let I=n;function ut(E,k){return e.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ol}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),I===null){const k="webgl2";if(I=ut(k,E),I===null)throw ut(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let at,nt,j,xt,ot,wt,Vt,Ot,C,S,z,K,ct,$,kt,Mt,At,It,vt,St,Ft,Ht,Et,Ct;function N(){at=new ng(I),at.init(),Ht=new z1(I,at),nt=new Zm(I,at,t,Ht),j=new F1(I,at),nt.reversedDepthBuffer&&u&&j.buffers.depth.setReversed(!0),xt=new rg(I),ot=new S1,wt=new k1(I,at,j,ot,nt,Ht,xt),Vt=new Km(_),Ot=new eg(_),C=new up(I),Et=new Ym(I,C),S=new ig(I,C,xt,Et),z=new ag(I,S,C,xt),vt=new og(I,nt,wt),Mt=new Jm(ot),K=new w1(_,Vt,Ot,at,nt,Et,Mt),ct=new W1(_,ot),$=new E1,kt=new L1(at),It=new qm(_,Vt,Ot,j,z,d,l),At=new U1(_,z,nt),Ct=new X1(I,xt,nt,j),St=new jm(I,at,xt),Ft=new sg(I,at,xt),xt.programs=K.programs,_.capabilities=nt,_.extensions=at,_.properties=ot,_.renderLists=$,_.shadowMap=At,_.state=j,_.info=xt}N();const ft=new V1(_,I);this.xr=ft,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(X,G,!1))},this.getSize=function(E){return E.set(X,G)},this.setSize=function(E,k,J=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,G=k,e.width=Math.floor(E*V),e.height=Math.floor(k*V),J===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(X*V,G*V).floor()},this.setDrawingBufferSize=function(E,k,J){X=E,G=k,V=J,e.width=Math.floor(E*J),e.height=Math.floor(k*J),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(yt)},this.setViewport=function(E,k,J,Z){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,k,J,Z),j.viewport(P.copy(yt).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Dt)},this.setScissor=function(E,k,J,Z){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,k,J,Z),j.scissor(F.copy(Dt).multiplyScalar(V).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(E){j.setScissorTest(Zt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,J=!0){let Z=0;if(E){let O=!1;if(R!==null){const _t=R.texture.format;O=_t===ql||_t===Xl||_t===Wl}if(O){const _t=R.texture.type,Rt=_t===di||_t===Xi||_t===Mr||_t===wr||_t===Hl||_t===Vl,Nt=It.getClearColor(),Pt=It.getClearAlpha(),Kt=Nt.r,Qt=Nt.g,Jt=Nt.b;Rt?(p[0]=Kt,p[1]=Qt,p[2]=Jt,p[3]=Pt,I.clearBufferuiv(I.COLOR,0,p)):(v[0]=Kt,v[1]=Qt,v[2]=Jt,v[3]=Pt,I.clearBufferiv(I.COLOR,0,v))}else Z|=I.COLOR_BUFFER_BIT}k&&(Z|=I.DEPTH_BUFFER_BIT),J&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),It.dispose(),$.dispose(),kt.dispose(),ot.dispose(),Vt.dispose(),Ot.dispose(),z.dispose(),Et.dispose(),Ct.dispose(),K.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",nn),ft.removeEventListener("sessionend",Jn),Oe.stop()};function mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=xt.autoReset,k=At.enabled,J=At.autoUpdate,Z=At.needsUpdate,O=At.type;N(),xt.autoReset=E,At.enabled=k,At.autoUpdate=J,At.needsUpdate=Z,At.type=O}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ht(E){const k=E.target;k.removeEventListener("dispose",ht),Bt(k)}function Bt(E){Xt(E),ot.remove(E)}function Xt(E){const k=ot.get(E).programs;k!==void 0&&(k.forEach(function(J){K.releaseProgram(J)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,J,Z,O,_t){k===null&&(k=Lt);const Rt=O.isMesh&&O.matrixWorld.determinant()<0,Nt=qe(E,k,J,Z,O);j.setMaterial(Z,Rt);let Pt=J.index,Kt=1;if(Z.wireframe===!0){if(Pt=S.getWireframeAttribute(J),Pt===void 0)return;Kt=2}const Qt=J.drawRange,Jt=J.attributes.position;let ce=Qt.start*Kt,Ae=(Qt.start+Qt.count)*Kt;_t!==null&&(ce=Math.max(ce,_t.start*Kt),Ae=Math.min(Ae,(_t.start+_t.count)*Kt)),Pt!==null?(ce=Math.max(ce,0),Ae=Math.min(Ae,Pt.count)):Jt!=null&&(ce=Math.max(ce,0),Ae=Math.min(Ae,Jt.count));const ve=Ae-ce;if(ve<0||ve===1/0)return;Et.setup(O,Z,Nt,J,Pt);let Re,Se=St;if(Pt!==null&&(Re=C.get(Pt),Se=Ft,Se.setIndex(Re)),O.isMesh)Z.wireframe===!0?(j.setLineWidth(Z.wireframeLinewidth*me()),Se.setMode(I.LINES)):Se.setMode(I.TRIANGLES);else if(O.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),j.setLineWidth(Yt*me()),O.isLineSegments?Se.setMode(I.LINES):O.isLineLoop?Se.setMode(I.LINE_LOOP):Se.setMode(I.LINE_STRIP)}else O.isPoints?Se.setMode(I.POINTS):O.isSprite&&Se.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Se.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Yt=O._multiDrawStarts,Ne=O._multiDrawCounts,ge=O._multiDrawCount,ln=Pt?C.get(Pt).bytesPerElement:1,bn=ot.get(Z).currentProgram.getUniforms();for(let Fe=0;Fe<ge;Fe++)bn.setValue(I,"_gl_DrawID",Fe),Se.render(Yt[Fe]/ln,Ne[Fe])}else if(O.isInstancedMesh)Se.renderInstances(ce,ve,O.count);else if(J.isInstancedBufferGeometry){const Yt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ne=Math.min(J.instanceCount,Yt);Se.renderInstances(ce,ve,Ne)}else Se.render(ce,ve)};function xe(E,k,J){E.transparent===!0&&E.side===He&&E.forceSinglePass===!1?(E.side=_n,E.needsUpdate=!0,we(E,k,J),E.side=Wi,E.needsUpdate=!0,we(E,k,J),E.side=He):we(E,k,J)}this.compile=function(E,k,J=null){J===null&&(J=E),m=kt.get(J),m.init(k),x.push(m),J.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),E!==J&&E.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const Z=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const _t=O.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){const Nt=_t[Rt];xe(Nt,J,O),Z.add(Nt)}else xe(_t,J,O),Z.add(_t)}),m=x.pop(),Z},this.compileAsync=function(E,k,J=null){const Z=this.compile(E,k,J);return new Promise(O=>{function _t(){if(Z.forEach(function(Rt){ot.get(Rt).currentProgram.isReady()&&Z.delete(Rt)}),Z.size===0){O(E);return}setTimeout(_t,10)}at.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ne=null;function pe(E){ne&&ne(E)}function nn(){Oe.stop()}function Jn(){Oe.start()}const Oe=new Tu;Oe.setAnimationLoop(pe),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(E){ne=E,ft.setAnimationLoop(E),E===null?Oe.stop():Oe.start()},ft.addEventListener("sessionstart",nn),ft.addEventListener("sessionend",Jn),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(k),k=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,R),m=kt.get(E,x.length),m.init(k),x.push(m),et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Wt.setFromProjectionMatrix(et,fi,k.reversedDepth),it=this.localClippingEnabled,le=Mt.init(this.clippingPlanes,it),g=$.get(E,y.length),g.init(),y.push(g),ft.enabled===!0&&ft.isPresenting===!0){const _t=_.xr.getDepthSensingMesh();_t!==null&&B(_t,k,-1/0,_.sortObjects)}B(E,k,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(tt,rt),te=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,te&&It.addToRenderList(g,E),this.info.render.frame++,le===!0&&Mt.beginShadows();const J=m.state.shadowsArray;At.render(J,E,k),le===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,O=g.transmissive;if(m.setupLights(),k.isArrayCamera){const _t=k.cameras;if(O.length>0)for(let Rt=0,Nt=_t.length;Rt<Nt;Rt++){const Pt=_t[Rt];zt(Z,O,E,Pt)}te&&It.render(E);for(let Rt=0,Nt=_t.length;Rt<Nt;Rt++){const Pt=_t[Rt];st(g,E,Pt,Pt.viewport)}}else O.length>0&&zt(Z,O,E,k),te&&It.render(E),st(g,E,k);R!==null&&A===0&&(wt.updateMultisampleRenderTarget(R),wt.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,k),Et.resetDefaultState(),w=-1,b=null,x.pop(),x.length>0?(m=x[x.length-1],le===!0&&Mt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function B(E,k,J,Z){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Wt.intersectsSprite(E)){Z&&bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(et);const Rt=z.update(E),Nt=E.material;Nt.visible&&g.push(E,Rt,Nt,J,bt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Wt.intersectsObject(E))){const Rt=z.update(E),Nt=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),bt.copy(E.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),bt.copy(Rt.boundingSphere.center)),bt.applyMatrix4(E.matrixWorld).applyMatrix4(et)),Array.isArray(Nt)){const Pt=Rt.groups;for(let Kt=0,Qt=Pt.length;Kt<Qt;Kt++){const Jt=Pt[Kt],ce=Nt[Jt.materialIndex];ce&&ce.visible&&g.push(E,Rt,ce,J,bt.z,Jt)}}else Nt.visible&&g.push(E,Rt,Nt,J,bt.z,null)}}const _t=E.children;for(let Rt=0,Nt=_t.length;Rt<Nt;Rt++)B(_t[Rt],k,J,Z)}function st(E,k,J,Z){const O=E.opaque,_t=E.transmissive,Rt=E.transparent;m.setupLightsView(J),le===!0&&Mt.setGlobalState(_.clippingPlanes,J),Z&&j.viewport(P.copy(Z)),O.length>0&&qt(O,k,J),_t.length>0&&qt(_t,k,J),Rt.length>0&&qt(Rt,k,J),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function zt(E,k,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new qi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ur:di,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const _t=m.state.transmissionRenderTarget[Z.id],Rt=Z.viewport||P;_t.setSize(Rt.z*_.transmissionResolutionScale,Rt.w*_.transmissionResolutionScale);const Nt=_.getRenderTarget(),Pt=_.getActiveCubeFace(),Kt=_.getActiveMipmapLevel();_.setRenderTarget(_t),_.getClearColor(H),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),te&&It.render(J);const Qt=_.toneMapping;_.toneMapping=Vi;const Jt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),le===!0&&Mt.setGlobalState(_.clippingPlanes,Z),qt(E,J,Z),wt.updateMultisampleRenderTarget(_t),wt.updateRenderTargetMipmap(_t),at.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Ae=0,ve=k.length;Ae<ve;Ae++){const Re=k[Ae],Se=Re.object,Yt=Re.geometry,Ne=Re.material,ge=Re.group;if(Ne.side===He&&Se.layers.test(Z.layers)){const ln=Ne.side;Ne.side=_n,Ne.needsUpdate=!0,ee(Se,J,Z,Yt,Ne,ge),Ne.side=ln,Ne.needsUpdate=!0,ce=!0}}ce===!0&&(wt.updateMultisampleRenderTarget(_t),wt.updateRenderTargetMipmap(_t))}_.setRenderTarget(Nt,Pt,Kt),_.setClearColor(H,U),Jt!==void 0&&(Z.viewport=Jt),_.toneMapping=Qt}function qt(E,k,J){const Z=k.isScene===!0?k.overrideMaterial:null;for(let O=0,_t=E.length;O<_t;O++){const Rt=E[O],Nt=Rt.object,Pt=Rt.geometry,Kt=Rt.group;let Qt=Rt.material;Qt.allowOverride===!0&&Z!==null&&(Qt=Z),Nt.layers.test(J.layers)&&ee(Nt,k,J,Pt,Qt,Kt)}}function ee(E,k,J,Z,O,_t){E.onBeforeRender(_,k,J,Z,O,_t),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(_,k,J,Z,E,_t),O.transparent===!0&&O.side===He&&O.forceSinglePass===!1?(O.side=_n,O.needsUpdate=!0,_.renderBufferDirect(J,k,Z,O,E,_t),O.side=Wi,O.needsUpdate=!0,_.renderBufferDirect(J,k,Z,O,E,_t),O.side=He):_.renderBufferDirect(J,k,Z,O,E,_t),E.onAfterRender(_,k,J,Z,O,_t)}function we(E,k,J){k.isScene!==!0&&(k=Lt);const Z=ot.get(E),O=m.state.lights,_t=m.state.shadowsArray,Rt=O.state.version,Nt=K.getParameters(E,O.state,_t,k,J),Pt=K.getProgramCacheKey(Nt);let Kt=Z.programs;Z.environment=E.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(E.isMeshStandardMaterial?Ot:Vt).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",ht),Kt=new Map,Z.programs=Kt);let Qt=Kt.get(Pt);if(Qt!==void 0){if(Z.currentProgram===Qt&&Z.lightsStateVersion===Rt)return Ce(E,Nt),Qt}else Nt.uniforms=K.getUniforms(E),E.onBeforeCompile(Nt,_),Qt=K.acquireProgram(Nt,Pt),Kt.set(Pt,Qt),Z.uniforms=Nt.uniforms;const Jt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=Mt.uniform),Ce(E,Nt),Z.needsLights=dn(E),Z.lightsStateVersion=Rt,Z.needsLights&&(Jt.ambientLightColor.value=O.state.ambient,Jt.lightProbe.value=O.state.probe,Jt.directionalLights.value=O.state.directional,Jt.directionalLightShadows.value=O.state.directionalShadow,Jt.spotLights.value=O.state.spot,Jt.spotLightShadows.value=O.state.spotShadow,Jt.rectAreaLights.value=O.state.rectArea,Jt.ltc_1.value=O.state.rectAreaLTC1,Jt.ltc_2.value=O.state.rectAreaLTC2,Jt.pointLights.value=O.state.point,Jt.pointLightShadows.value=O.state.pointShadow,Jt.hemisphereLights.value=O.state.hemi,Jt.directionalShadowMap.value=O.state.directionalShadowMap,Jt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Jt.spotShadowMap.value=O.state.spotShadowMap,Jt.spotLightMatrix.value=O.state.spotLightMatrix,Jt.spotLightMap.value=O.state.spotLightMap,Jt.pointShadowMap.value=O.state.pointShadowMap,Jt.pointShadowMatrix.value=O.state.pointShadowMatrix),Z.currentProgram=Qt,Z.uniformsList=null,Qt}function Ze(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=_o.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Ce(E,k){const J=ot.get(E);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function qe(E,k,J,Z,O){k.isScene!==!0&&(k=Lt),wt.resetTextureUnits();const _t=k.fog,Rt=Z.isMeshStandardMaterial?k.environment:null,Nt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xs,Pt=(Z.isMeshStandardMaterial?Ot:Vt).get(Z.envMap||Rt),Kt=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qt=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Jt=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,Ae=!!J.morphAttributes.color;let ve=Vi;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=_.toneMapping);const Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Se=Re!==void 0?Re.length:0,Yt=ot.get(Z),Ne=m.state.lights;if(le===!0&&(it===!0||E!==b)){const q=E===b&&Z.id===w;Mt.setState(Z,E,q)}let ge=!1;Z.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ne.state.version||Yt.outputColorSpace!==Nt||O.isBatchedMesh&&Yt.batching===!1||!O.isBatchedMesh&&Yt.batching===!0||O.isBatchedMesh&&Yt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Yt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Yt.instancing===!1||!O.isInstancedMesh&&Yt.instancing===!0||O.isSkinnedMesh&&Yt.skinning===!1||!O.isSkinnedMesh&&Yt.skinning===!0||O.isInstancedMesh&&Yt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Yt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Yt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Yt.instancingMorph===!1&&O.morphTexture!==null||Yt.envMap!==Pt||Z.fog===!0&&Yt.fog!==_t||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==Kt||Yt.vertexTangents!==Qt||Yt.morphTargets!==Jt||Yt.morphNormals!==ce||Yt.morphColors!==Ae||Yt.toneMapping!==ve||Yt.morphTargetsCount!==Se)&&(ge=!0):(ge=!0,Yt.__version=Z.version);let ln=Yt.currentProgram;ge===!0&&(ln=we(Z,k,O));let bn=!1,Fe=!1,Cn=!1;const ke=ln.getUniforms(),pn=Yt.uniforms;if(j.useProgram(ln.program)&&(bn=!0,Fe=!0,Cn=!0),Z.id!==w&&(w=Z.id,Fe=!0),bn||b!==E){j.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ke.setValue(I,"projectionMatrix",E.projectionMatrix),ke.setValue(I,"viewMatrix",E.matrixWorldInverse);const lt=ke.map.cameraPosition;lt!==void 0&&lt.setValue(I,pt.setFromMatrixPosition(E.matrixWorld)),nt.logarithmicDepthBuffer&&ke.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ke.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Fe=!0,Cn=!0)}if(O.isSkinnedMesh){ke.setOptional(I,O,"bindMatrix"),ke.setOptional(I,O,"bindMatrixInverse");const q=O.skeleton;q&&(q.boneTexture===null&&q.computeBoneTexture(),ke.setValue(I,"boneTexture",q.boneTexture,wt))}O.isBatchedMesh&&(ke.setOptional(I,O,"batchingTexture"),ke.setValue(I,"batchingTexture",O._matricesTexture,wt),ke.setOptional(I,O,"batchingIdTexture"),ke.setValue(I,"batchingIdTexture",O._indirectTexture,wt),ke.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ke.setValue(I,"batchingColorTexture",O._colorsTexture,wt));const L=J.morphAttributes;if((L.position!==void 0||L.normal!==void 0||L.color!==void 0)&&vt.update(O,J,ln),(Fe||Yt.receiveShadow!==O.receiveShadow)&&(Yt.receiveShadow=O.receiveShadow,ke.setValue(I,"receiveShadow",O.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(pn.envMap.value=Pt,pn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(pn.envMapIntensity.value=k.environmentIntensity),Fe&&(ke.setValue(I,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&Ye(pn,Cn),_t&&Z.fog===!0&&ct.refreshFogUniforms(pn,_t),ct.refreshMaterialUniforms(pn,Z,V,G,m.state.transmissionRenderTarget[E.id]),_o.upload(I,Ze(Yt),pn,wt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(_o.upload(I,Ze(Yt),pn,wt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ke.setValue(I,"center",O.center),ke.setValue(I,"modelViewMatrix",O.modelViewMatrix),ke.setValue(I,"normalMatrix",O.normalMatrix),ke.setValue(I,"modelMatrix",O.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const q=Z.uniformsGroups;for(let lt=0,Gt=q.length;lt<Gt;lt++){const ue=q[lt];Ct.update(ue,ln),Ct.bind(ue,ln)}}return ln}function Ye(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function dn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,k,J){const Z=ot.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ot.get(E.texture).__webglTexture=k,ot.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:J,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const J=ot.get(E);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0};const li=I.createFramebuffer();this.setRenderTarget=function(E,k=0,J=0){R=E,M=k,A=J;let Z=!0,O=null,_t=!1,Rt=!1;if(E){const Pt=ot.get(E);if(Pt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Pt.__webglFramebuffer===void 0)wt.setupRenderTarget(E);else if(Pt.__hasExternalTextures)wt.rebindTextures(E,ot.get(E.texture).__webglTexture,ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Jt=E.depthTexture;if(Pt.__boundDepthTexture!==Jt){if(Jt!==null&&ot.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(E)}}const Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Rt=!0);const Qt=ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qt[k])?O=Qt[k][J]:O=Qt[k],_t=!0):E.samples>0&&wt.useMultisampledRTT(E)===!1?O=ot.get(E).__webglMultisampledFramebuffer:Array.isArray(Qt)?O=Qt[J]:O=Qt,P.copy(E.viewport),F.copy(E.scissor),W=E.scissorTest}else P.copy(yt).multiplyScalar(V).floor(),F.copy(Dt).multiplyScalar(V).floor(),W=Zt;if(J!==0&&(O=li),j.bindFramebuffer(I.FRAMEBUFFER,O)&&Z&&j.drawBuffers(E,O),j.viewport(P),j.scissor(F),j.setScissorTest(W),_t){const Pt=ot.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pt.__webglTexture,J)}else if(Rt){const Pt=k;for(let Kt=0;Kt<E.textures.length;Kt++){const Qt=ot.get(E.textures[Kt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Kt,Qt.__webglTexture,J,Pt)}}else if(E!==null&&J!==0){const Pt=ot.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pt.__webglTexture,J)}w=-1},this.readRenderTargetPixels=function(E,k,J,Z,O,_t,Rt,Nt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt){j.bindFramebuffer(I.FRAMEBUFFER,Pt);try{const Kt=E.textures[Nt],Qt=Kt.format,Jt=Kt.type;if(!nt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Z&&J>=0&&J<=E.height-O&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Nt),I.readPixels(k,J,Z,O,Ht.convert(Qt),Ht.convert(Jt),_t))}finally{const Kt=R!==null?ot.get(R).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,k,J,Z,O,_t,Rt,Nt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt)if(k>=0&&k<=E.width-Z&&J>=0&&J<=E.height-O){j.bindFramebuffer(I.FRAMEBUFFER,Pt);const Kt=E.textures[Nt],Qt=Kt.format,Jt=Kt.type;if(!nt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ce),I.bufferData(I.PIXEL_PACK_BUFFER,_t.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Nt),I.readPixels(k,J,Z,O,Ht.convert(Qt),Ht.convert(Jt),0);const Ae=R!==null?ot.get(R).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,Ae);const ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Qf(I,ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ce),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_t),I.deleteBuffer(ce),I.deleteSync(ve),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,J=0){const Z=Math.pow(2,-J),O=Math.floor(E.image.width*Z),_t=Math.floor(E.image.height*Z),Rt=k!==null?k.x:0,Nt=k!==null?k.y:0;wt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,Rt,Nt,O,_t),j.unbindTexture()};const Te=I.createFramebuffer(),$e=I.createFramebuffer();this.copyTextureToTexture=function(E,k,J=null,Z=null,O=0,_t=null){_t===null&&(O!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=O,O=0):_t=0);let Rt,Nt,Pt,Kt,Qt,Jt,ce,Ae,ve;const Re=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(J!==null)Rt=J.max.x-J.min.x,Nt=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,Kt=J.min.x,Qt=J.min.y,Jt=J.isBox3?J.min.z:0;else{const L=Math.pow(2,-O);Rt=Math.floor(Re.width*L),Nt=Math.floor(Re.height*L),E.isDataArrayTexture?Pt=Re.depth:E.isData3DTexture?Pt=Math.floor(Re.depth*L):Pt=1,Kt=0,Qt=0,Jt=0}Z!==null?(ce=Z.x,Ae=Z.y,ve=Z.z):(ce=0,Ae=0,ve=0);const Se=Ht.convert(k.format),Yt=Ht.convert(k.type);let Ne;k.isData3DTexture?(wt.setTexture3D(k,0),Ne=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(wt.setTexture2DArray(k,0),Ne=I.TEXTURE_2D_ARRAY):(wt.setTexture2D(k,0),Ne=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const ge=I.getParameter(I.UNPACK_ROW_LENGTH),ln=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bn=I.getParameter(I.UNPACK_SKIP_PIXELS),Fe=I.getParameter(I.UNPACK_SKIP_ROWS),Cn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Re.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Re.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Jt);const ke=E.isDataArrayTexture||E.isData3DTexture,pn=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const L=ot.get(E),q=ot.get(k),lt=ot.get(L.__renderTarget),Gt=ot.get(q.__renderTarget);j.bindFramebuffer(I.READ_FRAMEBUFFER,lt.__webglFramebuffer),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let ue=0;ue<Pt;ue++)ke&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(E).__webglTexture,O,Jt+ue),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(k).__webglTexture,_t,ve+ue)),I.blitFramebuffer(Kt,Qt,Rt,Nt,ce,Ae,Rt,Nt,I.DEPTH_BUFFER_BIT,I.NEAREST);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||ot.has(E)){const L=ot.get(E),q=ot.get(k);j.bindFramebuffer(I.READ_FRAMEBUFFER,Te),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,$e);for(let lt=0;lt<Pt;lt++)ke?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,L.__webglTexture,O,Jt+lt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,L.__webglTexture,O),pn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,q.__webglTexture,_t,ve+lt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,q.__webglTexture,_t),O!==0?I.blitFramebuffer(Kt,Qt,Rt,Nt,ce,Ae,Rt,Nt,I.COLOR_BUFFER_BIT,I.NEAREST):pn?I.copyTexSubImage3D(Ne,_t,ce,Ae,ve+lt,Kt,Qt,Rt,Nt):I.copyTexSubImage2D(Ne,_t,ce,Ae,Kt,Qt,Rt,Nt);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else pn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ne,_t,ce,Ae,ve,Rt,Nt,Pt,Se,Yt,Re.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Ne,_t,ce,Ae,ve,Rt,Nt,Pt,Se,Re.data):I.texSubImage3D(Ne,_t,ce,Ae,ve,Rt,Nt,Pt,Se,Yt,Re):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_t,ce,Ae,Rt,Nt,Se,Yt,Re.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_t,ce,Ae,Re.width,Re.height,Se,Re.data):I.texSubImage2D(I.TEXTURE_2D,_t,ce,Ae,Rt,Nt,Se,Yt,Re);I.pixelStorei(I.UNPACK_ROW_LENGTH,ge),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ln),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Cn),_t===0&&k.generateMipmaps&&I.generateMipmap(Ne),j.unbindTexture()},this.initRenderTarget=function(E){ot.get(E).__webglFramebuffer===void 0&&wt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?wt.setTextureCube(E,0):E.isData3DTexture?wt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?wt.setTexture2DArray(E,0):wt.setTexture2D(E,0),j.unbindTexture()},this.resetState=function(){M=0,A=0,R=null,j.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}const Lu="https://christmas-nocturne.github.io/",Ll=Lu,Y1=["to","message","from"],j1=[24,96,24];function Iu(i){const t=new URLSearchParams;return Y1.forEach((e,n)=>t.set(e,i[n])),t}function Du(i){return i.length===3&&i.every((t,e)=>t.length<=j1[e]&&!/[\uD800-\uDFFF]/u.test(t))}function Uu(i){if(!Du(i))throw Error("请检查字数或不完整的表情。");const t=i.join(""),e=new TextEncoder().encode(t),n=e.length>t.length*2,s=new Uint8Array(4+(n?t.length*2:e.length));if(s.set([n?2:1,...i.map(r=>r.length)]),n)for(let r=0;r<t.length;r++){const o=t.charCodeAt(r);s[4+2*r]=o&255,s[5+2*r]=o>>8}else s.set(e,4);return"#g="+btoa(String.fromCharCode(...s)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function Il(i){const t=new URLSearchParams,e=new URLSearchParams(i.slice(1));if(e.has("winter"))return new URLSearchParams({winter:""});if(!e.has("g"))return e;const n=e.get("g");if(!/^[\w-]{6,390}$/.test(n))return t;try{const s=Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),h=>h.charCodeAt(0)),[r,o,a,l]=s;if(r!==1&&r!==2)return t;const c=new TextDecoder(r===2?"utf-16le":"utf-8",{fatal:!0,ignoreBOM:!0}).decode(s.subarray(4));if(o+a+l!==c.length)return t;const f=[c.slice(0,o),c.slice(o,o+a),c.slice(o+a)];return Du(f)&&Uu(f)===i?Iu(f):t}catch{return t}}function Z1(i,t=globalThis.location?.origin){const e=Uu(i),n="#"+Iu(i).toString();return t+"/"===Ll?Ll+(e.length<n.length?e:n):Lu+n}function J1(i,t){const e=document.getElementById("menu"),n=document.getElementById("wish"),s=new zs,r=new ic(-1,1,1,-1,.1,10);r.position.z=4;const o=new gt(1,1),a={value:0},l=new Ee({uniforms:{world:{value:i},sky:{value:t},size:{value:o},clock:a},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 st,screen;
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
   }`}),c=new ie(new Qe,l);c.frustumCulled=!1,s.add(c);let f,h=!0;const u=new ResizeObserver(()=>{h=!0});return u.observe(e),u.observe(n),window.addEventListener("resize",()=>{h=!0}),(d,p)=>{const v=e.open&&e.classList.contains("crystal")?e:!n.hidden&&!document.body.classList.contains("miracle")?n:void 0;if(!v){f=void 0;return}if(v!==f||h){f=v,h=!1;const g=v.getBoundingClientRect(),m=innerWidth,y=innerHeight;o.set(g.width,g.height),c.scale.set(2*g.width/m,2*g.height/y,1),c.position.set((g.left+g.right)/m-1,1-(g.top+g.bottom)/y,0)}a.value=p,d.autoClear=!1,d.render(s,r),d.autoClear=!0}}const Y=D,re=oe,Me=Math.PI*2,Ie=(i,t,e)=>new Y(Math.sin(i)*t,e,Math.cos(i)*t),be=i=>Math.min(1,Math.max(0,i));class ds{positions=[];colors=[];indices=[];point(t,e){return this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.positions.length/3-1}triangle(t,e,n,s){this.indices.push(this.point(t,s),this.point(e,s),this.point(n,s))}geometry(){const t=new Ue;return t.setAttribute("position",new se(this.positions,3)),t.setAttribute("color",new se(this.colors,3)),t.setIndex(this.indices),t.computeVertexNormals(),t}}class Xn{items=[];colors=[];put(t,e,n,s=new fn){this.items.push(new _e().compose(t,s,e)),this.colors.push(n)}rod(t,e,n,s){const r=e.clone().sub(t);this.put(t.clone().lerp(e,.5),new Y(n,r.length(),n),s,new fn().setFromUnitVectors(new Y(0,1,0),r.normalize()))}mesh(t,e){const n=new Fo(t,e,this.items.length);return this.items.forEach((s,r)=>{n.setMatrixAt(r,s),n.setColorAt(r,this.colors[r])}),n}}class K1{room=new zs;camera=new Pn(32,1,.01,20);turntable=new De;wash={value:0};pointer;yaw=0;tilt=0;size=0;near=!1;radius=1;amount=0;portrait=!1;anchors=new gt;bounds=new ai;note=document.getElementById("note");item;copies=new Map;get active(){return!!this.item}get info(){return this.active?{x:this.anchors.x,y:this.anchors.y,r:this.size,turn:this.yaw}:null}constructor(t){const e=new Ao(16769970,2.1),n=new Ao(10014463,2.7);e.position.set(-2,4,3),n.position.set(2,1,-1),this.room.add(e,n,new Su(16773855,9537452,1.44),this.turntable);const s=new ie(new Qe(2,2),new Ee({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{amount:this.wash},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}",fragmentShader:`varying vec2 p;uniform float amount;
    void main(){
     float edge=smoothstep(.04,1.31,length(p));
     gl_FragColor=vec4(mix(vec3(.061,.118,.227),vec3(.017,.039,.101),edge),amount*(.68+.135*edge));
    }`}));s.frustumCulled=!1,s.renderOrder=-100,this.background.add(s);const r=o=>{!this.active||this.pointer||(t.setPointerCapture(o.pointerId),this.pointer={id:o.pointerId,x:o.clientX,y:o.clientY})};t.addEventListener("pointerdown",r),t.addEventListener("pointermove",o=>{!this.active||this.pointer?.id!==o.pointerId||(this.rotate((o.clientX-this.pointer.x)*.009,(o.clientY-this.pointer.y)*.008),this.pointer.x=o.clientX,this.pointer.y=o.clientY)}),t.addEventListener("lostpointercapture",()=>this.pointer=void 0),window.addEventListener("keydown",o=>{!this.active||!o.key.startsWith("Arrow")||(this.rotate(o.key==="ArrowLeft"?-.08:o.key==="ArrowRight"?.08:0,o.key==="ArrowDown"?.065:o.key==="ArrowUp"?-.065:0),o.preventDefault())})}background=new zs;rotate(t,e){this.yaw=$t.clamp(this.yaw+t,-1.1,1.1),this.tilt=$t.clamp(this.tilt+e,-.59,.59)}open(t){this.item=t;const e=this.copies.get(t)??t.clone();this.copies.set(t,e),e.visible=!0,e.position.set(0,0,0),e.rotation.set(0,0,t.rotation.z),e.scale.setScalar(1),this.bounds.setFromObject(e,!0);const n=this.bounds.getCenter(new Y);let s=0;const r=new Y;e.traverse(o=>{if(!(o instanceof ie))return;const a=o.geometry.attributes.position;for(let l=0;l<a.count;l++)s=Math.max(s,r.fromBufferAttribute(a,l).applyMatrix4(o.matrixWorld).distanceToSquared(n))}),this.radius=Math.sqrt(s),e.position.sub(n),this.turntable.add(e),this.near=!1,this.yaw=-.105,this.tilt=.05,document.body.classList.add("showpiece")}close(){this.item&&(this.turntable.clear(),this.item=void 0,this.pointer=void 0,document.body.classList.remove("showpiece"))}detail(){return this.near=!this.near,this.near}animate(t){this.amount=be(t)}draw(t,e){if(!this.active||this.amount<=0)return;const n=e.clientWidth,s=e.clientHeight,r=this.note.getBoundingClientRect();this.portrait=n<=740&&s>n;const o=this.portrait?n:r.left,a=this.portrait?r.top:s,l=Math.min(o,a);this.size=l*(this.near?.402:this.portrait?.314:.263);const c=o*.5,f=a*.49;this.anchors.set(c,f);const h=this.camera;h.position.z=3.5,h.setViewOffset(n,s,n/2-c,s/2-f,n,s);const u=h.position.z,d=this.size*2*Math.tan(h.fov*Math.PI/360)/s,p=u*d/Math.sqrt(1+d*d);this.turntable.rotation.set(this.tilt,this.yaw,0,"YXZ"),this.turntable.scale.setScalar(p/this.radius*(.62+.38*this.amount)),this.turntable.position.y=-.42*(1-this.amount),this.wash.value=this.amount,t.autoClear=!1,t.clearDepth(),t.render(this.background,h),t.render(this.room,h),t.autoClear=!0}}const Fn=i=>document.getElementById(i),ci=(i,t)=>xn(Fn(i),t);function $1(i,t,e){const n={move:["01　迈出一步",i?"推一下左下角的摇杆，松手就停。":"按住 W 向前走，松开就停。",i?"pad":"",i?"◎":"W"],look:["02　看看四周",i?"在空处用一根手指滑动。":"按住鼠标，在空处拖动。","","↔"],approach:["03　走近一点","选引路，沿星屑走向树下。","nearby","✧"],touch:["03　触碰",i?"轻触一件物品，或点下方亮起的按钮。":"点击附近的物品，或按 E。","interact","✧"],map:["04　选个去处","点「漫游」看看可以去哪里。","map","◇"],photo:["05　留下此刻","点「摄影」，试试推荐机位。","photo","▣"],spots:["05　选个角度","点「机位」，选一幅喜欢的风景。","spots","▣"],leave:["05　停在这里","可隐藏界面直接截屏。点「返回」继续。","leave","▣"],sound:["06　听一听","点右上角音符开启声音。","sound","♪"]};ci("moveMark",i?"摇杆":"WASD"),ci("moveLine",i?"左下角按住圆点，往想走的方向推。点「快走」加速。":"按 W 前进，S 后退，A / D 左右走。按住 Shift 快走。"),ci("lookMark",i?"单指":"拖动"),ci("lookLine",i?"滑动看四周，双指张开放大。设置里可调方向与速度。":"鼠标拖动画面看四周，滚轮推近或拉远。"),ci("pickMark",i?"轻触":"E"),ci("pickLine",i?"走近后轻触物品，或点出现的按钮。":"靠近后点击物品，也可对准后按 E。");let s,r=0,o=0,a=0,l="";const c=Fn("coach");let f;function h(){l&&(document.body.classList.remove("coaching"),c.hidden=!0,f?.classList.remove("beckon"),l="")}function u(p=!1){if(s){s=void 0,h();try{localStorage.setItem("winter.preview.L.encounter",p?"done":"skipped")}catch{}p&&e()}}function d(){h(),s="move",r=o=a=0}return Fn("nearby").onclick=t,Fn("quiet").onclick=()=>u(!0),Fn("finishGuide").onclick=()=>u(),{start:d,stop:u,get active(){return!!s},look(p){s==="look"&&!c.hidden&&p>=.023&&a++},pick(){(s==="touch"||s==="approach")&&(s="map")},map(){s==="map"&&(s="photo")},camera(p){p&&s==="photo"?s="spots":!p&&(s==="leave"||s==="spots")&&(s="sound")},framed(){s==="spots"&&(s="leave")},update(p,v,g,m,y){if(!s)return;if(!g||m!==(s==="spots"||s==="leave")){h();return}if(s==="move"&&(r+=p*v)>.17&&(s="look"),s==="look"&&!c.hidden&&c.dataset.step==="look"&&(o+=p)>=5&&a>=2&&(s="approach"),(s==="approach"||s==="touch")&&(s=Fn("interact").hidden?"approach":"touch"),s==="sound"&&(y||Fn("sound").disabled)){u(!0);return}const[x,_,T,M]=n[s],A=s==="spots"&&!Fn("postcards").hidden?"postcards":T,R=s==="approach"&&!Fn("way").hidden,w=s+A+R;l!==w&&(h(),l=w,ci("cueTitle",x),ci("cueLine",R?i?"推摇杆沿星屑走，滑动看脚下。":"沿星屑按 W 往前走，拖动看脚下。":_),ci("cueMark",M),Fn("cueHint").hidden=s!=="look",s==="look"&&ci("cueHint","转动太快或太慢？可在右上角「设置」中调整灵敏度"),document.body.classList.add("coaching"),c.dataset.step=s,c.hidden=!1,Fn("nearby").hidden=s!=="approach"||R,Fn("quiet").hidden=s!=="sound",f=A?Fn(A):void 0,f?.classList.add("beckon"))}}}const Q1="canvas,#tools,#title button,#film button,#camera button,#coach button,#postcards button,#lingerTools button";function Ea(i,t){return i instanceof Element&&!!i.closest(t)}function tv(i){for(const t of["selectstart","contextmenu","dragstart"])document.addEventListener(t,e=>{Ea(e.target,Q1)&&(e.preventDefault(),t==="contextmenu"&&Ea(e.target,"canvas,#pad")&&i())},!0);document.addEventListener("touchcancel",t=>{Ea(t.target,"canvas,#pad")&&i()},{capture:!0,passive:!0})}function Nu(i,t){try{return i.setPointerCapture(t),i.hasPointerCapture(t)}catch{return!1}}function Dl(i,t){try{i.hasPointerCapture(t)&&i.releasePointerCapture(t)}catch{}}const hr=[{place:1,seconds:5.8,from:[-.9,2.64,23.85],to:[.39,2.1,19.14],focus:[1.46,2.07,14],end:[.58,3.96,0],lens:[45,59],bow:.22},{place:2,seconds:5.1,from:[-7.48,2.31,11.33],to:[-10.73,1.76,9.94],focus:[-9.88,1.55,6.1],end:[-10.03,1.79,5.98],lens:[37,58],bow:-.21},{place:4,seconds:6.1,from:[8.58,3.18,15.62],to:[11.21,2.3,12.44],focus:[10.89,2.72,4.32],end:[10.67,2.19,5.93],lens:[40,73],bow:.17},{place:3,seconds:5.1,from:[9.43,3.89,21.62],to:[7.69,3.86,21.25],focus:[8.08,3.8,17.65],end:[7.99,4.31,17.5],lens:[36,56],bow:.12},{place:3,seconds:6.3,from:[5.17,4.13,15.94],to:[5.73,4.54,15.35],focus:[.29,4.84,0],end:[-2,13.92,0],lens:[49,63],bow:.09},{place:0,seconds:5.3,from:[-1.8,1.38,3.91],to:[.84,2.65,3.65],focus:[-.43,1.31,1],end:[.21,3,1],lens:[33,47],bow:.23},{place:0,seconds:7.2,from:[2.9,2.19,9.86],to:[-.53,2.08,11.52],focus:[.05,3.28,0],end:[0,3.07,0],lens:[45,61],bow:.36}],ev=[["广场",6,.75],["木屋",2,.31],["望远镜",3,.52],["山丘",4,.38]];function wh(i,t,e){const{from:n,to:s,focus:r,end:o,lens:a,bow:l,place:c}=hr[i],f=t*t*(3-2*t),h=Math.sin(f*Math.PI),u=new D(...n).lerp(new D(...s),f);u.z+=h*l,u.y+=h*.09;const d=new D(...r).lerp(new D(...o),.5-.5*Math.cos(Math.PI*t)),p=Math.atan2(u.x-d.x,u.z-d.z),v=Math.atan2(d.y-u.y,Math.hypot(u.x-d.x,u.z-d.z))-(i===4?.106*$t.smoothstep(e,.55,1.1):0),g=$t.lerp(a[0],a[1],1-$t.smoothstep(e,.5,1.1));return{p:u,yaw:p,pitch:v,place:c,fov:g+$t.clamp((.46-e)*98,0,13)}}function We(i,t){const e=Math.hypot(i,t),n=be((e-1.86)/3.9),s=.18*Math.sin(.86*i+.66*t)+.2*Math.cos(1.2*t-.42*i)+.17*Math.cos(1.56*i+.28*t),r=2.28*Math.exp(-((i-8.7)**2/22+(t-18.4)**2/24)),o=be((Math.max(Math.abs(i-10.8),Math.abs(t-4.1))-2.5)*.72),a=be((Math.hypot((i+8)*.84,t-17.6)-1.76)*.75);return r+.38*(1-o*a)+o*a*(n*(s*(.69+.31*be((2-t)*.3))+.038*Math.sin(i*3.33+t*3.12)+.046*Math.sin(t*4.2)+.021*e)+.012*Math.sin(i*4-t*2)*Math.sin(t*5+i))}const Ho=Array.from({length:5},(i,t)=>[[-2.45,1.63,-1.82,2.08,-2.36][t],13.7+t*2.28]),Ta=[["圣诞广场","Christmas Square"],["星光小径","Starlight Path"],["低语森林","Whispering Woods"],["月光山丘","Moonlight Hill"],["冬日木屋","The Little Cabin"],["雪上的脚印","Secret Corner"]],ho=[["希望","Hope","即使还看不见远方，也请相信手中的微光。","不灭的微光","第二盏路灯下，有一截红色的毛线。"],["勇气","Courage","鸟儿不必看见风的尽头，才决定展开翅膀。","一片羽毛","听一听白桦间，谁在等春天。"],["奇迹","Wonder","今夜望远镜的另一端，也有人许下同一个愿。","一弯新月","月光最高的地方，有一只望向远方的眼睛。"],["回忆","Memory","有些日子已经走远，却仍在我们心里下雪。","雪落之心","那扇亮着的窗，守着去年的信。"],["喜悦","Joy","愿那些微不足道的快乐，也值得你郑重收藏。","一朵雪花","沿小径向西找一串小脚印，白兔在等你。"]],[Sh,bh]=Ho[1],ps=[new Y(Sh-.29,We(Sh,bh)+1.46,bh+.16),new Y(-9.39,We(-9.95,6)+1.47,6.21),new Y(7.46,We(8,17.65)+1.38,17.81),new Y(9.74,1.96,6.19),new Y(-7.29,1.73,17.99)],rc=[[-13.6,3.6,8.2],[-12.9,7.8,5],[-14.5,10.3,8],[-11.9,16.4,7.6],[-10,15.1,5.8],[-7.4,14,6.6],[-5.5,15.4,4.7],[-4.9,17.2,4.2],[-13.8,20.8,6.2],[-8,24.2,7],[-5.7,21.4,5.7],[-3.8,24.8,8.1],[4.6,23.8,7],[12.8,19.3,6.8],[14,12.2,8.5],[13.8,6.9,6.4],[13.2,1.6,7.4],[6.3,13.1,3.7],[3.85,17.4,4.8]],oc=[[-11.75,5.42,7],[-8.28,4.76,6.62],[-10.32,3.19,5.3],[-11.27,3.85,6.5],[-8.94,2.53,7.8],[-12.15,14.36,6.7],[-4.63,15.13,4.94],[-11.52,18.23,6.13]],ac=[...rc.map(([i,t,e])=>[i,t,.21*e+.24]),...oc.map(([i,t])=>[i,t,.5]),...Ho.map(([i,t])=>[i,t,.59]),[-9.95,6,1.01],[8,17.65,1.09],[12.13,6.71,.53],[-8,17.6,1.28],[-7.94,.38,2.42],[7.94,.38,2.42],[0,0,3.04]];function Eh(i,t){return i<-12.34-1e-4||i>12.5+1e-4||t>24.62+1e-4||t<1.05+1.93*$t.smoothstep(Math.abs(i),3.5,6)-1e-4||i>7.91+1e-4&&t<6.99-1e-4?!1:!ac.some(([n,s,r])=>(i-n)**2+(t-s)**2<(r-1e-4)**2)}function si(i,t,e){for(let n=0;n<8;n++){const s=i.x,r=i.z;i.x=$t.clamp(i.x,-12.34,12.5),i.z=$t.clamp(i.z,1.05+1.93*$t.smoothstep(Math.abs(i.x),3.5,6),24.62),i.x>7.91&&i.z<6.99&&(i.x-7.91<6.99-i.z?i.x=7.91:i.z=6.99);for(const[o,a,l]of ac){const c=i.x-o,f=i.z-a,h=c*c+f*f;if(h<l*l){const u=Math.sqrt(h);i.x=o+(u?c/u:0)*l,i.z=a+(u?f/u:1)*l}}if((i.x-s)**2+(i.z-r)**2<1e-12)break}return t!==void 0&&e!==void 0&&!Eh(i.x,i.z)&&Eh(t,e)&&(i.x=t,i.z=e),i}function Lr(i,t){if(Math.min(i.z,t.z)<2.981){const a=Math.ceil(Math.hypot(i.x-t.x,i.z-t.z)*10);for(let l=1;l<a;l++){const c=$t.lerp(i.x,t.x,l/a);if($t.lerp(i.z,t.z,l/a)<1.05+1.93*$t.smoothstep(Math.abs(c),3.5,6))return!1}}const e=t.x-i.x,n=t.z-i.z,s=e*e+n*n;if(s<1e-5)return!0;const r=7.911,o=6.989;if(Math.max(i.x,t.x)>r&&Math.min(i.z,t.z)<o&&(i.x>r&&i.z<o||t.x>r&&t.z<o||e!==0&&i.z+(r-i.x)*n/e<o))return!1;for(const a of ac){const l=a[0]-i.x,c=a[1]-i.z,f=$t.clamp((e*l+n*c)/s,0,1);if((l-e*f)**2+(c-n*f)**2<(a[2]-5e-4)**2)return!1}return!0}const Vo=[];for(let i=4;i<=24;i+=2)for(let t=-12;t<=12;t+=2){const e=si(new Y(t,0,i));e.x===t&&e.z===i&&Vo.push(e)}function nv(i,t){if(i.z<12.1||i.x<-4&&i.z<13.1)return Ns(i,t);const e=new Y(-1.03,0,10.86),n=new Y(-4.4,0,9.78);return i.x<-9.45&&i.z<19.4?Ns(i,new Y(-9.1,0,12.1)).slice(0,-1).concat([new Y(-9.1,0,12.1),t]):[...Ns(i,e),n,...Ns(n,t).slice(1)]}const Aa=new Int8Array(Vo.length**2);function iv(i,t,e,n){if(i<2||t<2)return Lr(e,n);const s=(Math.min(i,t)-2)*Vo.length+Math.max(i,t)-2;return Aa[s]||(Aa[s]=Lr(e,n)?1:-1),Aa[s]>0}function Ns(i,t,e=!1){if(Lr(i,t))return[i,t];const n=[i,t,...Vo],s=n.map(()=>1/0),r=n.map(()=>-1),o=new Set([0]);for(s[0]=0;o.size;){const l=[...o].reduce((c,f)=>s[c]+n[c].distanceTo(t)<s[f]+n[f].distanceTo(t)?c:f);if(l===1)break;o.delete(l),n.forEach((c,f)=>{const h=n[l].distanceTo(c),u=s[l]+h;h>5.7&&f!==1&&l!==0||u>=s[f]||!iv(l,f,n[l],c)||(o.add(f),r[f]=l,s[f]=u)})}if(e&&r[1]<0)return[];const a=[t];for(let l=r[1];l>0;l=r[l])a.unshift(n[l]);return[i,...a]}function ze(i=93271){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const Ls=53;class sv{age=-1;origin=0;waiting=!1;get pending(){return this.waiting}get ready(){return this.age>=Ls}get flying(){return this.waiting||this.age>=0&&!this.ready}restore(t){this.waiting=!1,this.age=t?Ls:-1}invite(t){this.origin=t,this.age=-1,this.waiting=!0}advance(t,e,n){return n?this.waiting?(this.waiting=!1,this.age=e?Ls:0,!0):(this.flying&&(this.age=e?Ls:Math.min(Ls,this.age+t)),!1):!1}}function rv(i){const t=ze(692),e=new Qe(2,2),n=new Eu;n.setIndex(e.index),n.setAttribute("position",e.attributes.position);const s=[],r=[],o=[],a=[[1,.82,.5],[.46,.94,.81],[.76,.69,1],[1,.66,.58],[.57,.82,1]];for(let p=-2;p<86;p++)for(let v=0;v<(p===-2?1:5);v++){const g=ps[v];s.push(v,p,t(),t()),r.push(g.x+.045,g.y+.06,g.z+.192),o.push(...a[v])}for(const[p,v,g]of[["grain",s,4],["sourcePoint",r,3],["tint",o,3]])n.setAttribute(p,new Ys(new Float32Array(v),g));const l={value:0},c={value:0},f={value:0},h={value:1},u=new Ee({uniforms:{age:l,first:c,breath:f,focal:h,sceneDepth:{value:i}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Zn,vertexShader:`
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
  }`}),d=new ie(n,u);return d.frustumCulled=!1,d.renderOrder=10,d.visible=!1,{mesh:d,update(p,v,g,m,y,x,_){l.value=p.age*40/Ls,c.value=p.origin,f.value=x?0:.75*Math.sin(v*1.07)+.18*Math.sin(v*2.23)+.07*Math.cos(v*4.67),h.value=g.projectionMatrix.elements[5]*m*.5,d.visible=!_&&l.value>=0,n.instanceCount=p.ready?1:6+5*(y?28:g.aspect<.82?48:86)}}}const Go=new Y(.76,.55,-.34).normalize(),Hn=`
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
`,Th=`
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
}`,Ah=`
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
}`;class Yi{centers=[];u=[];v=[];colors=[];shape=[];course=[];bounds=new ai;padding=0;rnd;constructor(t=941){this.rnd=ze(t)}get count(){return this.shape.length/3}stroke(t,e,n,s,r,o,a={}){const l=new Y().crossVectors(n,e);if(l.lengthSq()<1e-12)return;l.setLength(r*.5);const c=new Y().crossVectors(l,n).setLength(s*.5),f=o.clone().convertLinearToSRGB();this.centers.push(t.x,t.y,t.z),this.u.push(c.x,c.y,c.z),this.v.push(l.x,l.y,l.z),this.colors.push(f.r,f.g,f.b,a.alpha??1),a.course&&this.course.push(...a.course),this.shape.push(a.bend??0,a.height??r*.06,this.rnd()),this.bounds.expandByPoint(t),this.padding=Math.max(this.padding,s+r)}tiles(t,e,n){const s=new Map;for(let o=0;o<this.count;o++){const a=3*o,l=4*o,c=new Y().fromArray(this.centers,a),f=[c.x,c.y,c.z].map(u=>Math.floor((u+t*.5)/t)).join("/");let h=s.get(f);h||(h=new Yi,s.set(f,h)),h.centers.push(c.x,c.y,c.z),h.bounds.expandByPoint(c),h.u.push(this.u[a],this.u[a+1],this.u[a+2]),h.v.push(this.v[a],this.v[a+1],this.v[a+2]),h.colors.push(this.colors[l],this.colors[l+1],this.colors[l+2],this.colors[l+3]),h.shape.push(this.shape[a],this.shape[a+1],this.shape[a+2]),e.flow&&h.course.push(this.course[l],this.course[l+1],this.course[l+2],this.course[l+3]),h.padding=this.padding}const r=new De;for(const o of s.values()){const a=o.batch(e);a.renderOrder=n,r.add(a)}return r}batch(t={}){const e=new Eu,n=[],s=[],r=t.segments??3,o=t.solid?3:2;for(let l=0;l<=r;l++)for(let c=0;c<o;c++){n.push(2*l/r-1,2*c/(o-1)-1,0);const f=l*o+c;l<r&&c<o-1&&s.push(f,f+o,f+1,f+1,f+o,f+o+1)}e.setIndex(s),e.instanceCount=this.count,e.setAttribute("position",new se(n,3));for(const[l,c,f]of[["anchor",this.centers,3],["along",this.u,3],["across",this.v,3],["pigment",this.colors,4],["relief",this.shape,3]])e.setAttribute(l,new Ys(new Float32Array(c),f));t.flow&&e.setAttribute("course",new Ys(new Float32Array(this.course),4)),e.boundingSphere=this.bounds.getBoundingSphere(new ji),e.boundingSphere.radius+=this.padding+(t.flow?18:0);const a=new Ee({transparent:!t.solid,side:He,depthTest:t.depth??!0,depthWrite:!!t.solid,defines:{BREEZE:!!t.flow,HALO:!!t.halo,GROUND:!!t.ground,SOLID:!!t.solid},uniforms:{...t.flow?{channel:{value:t.flow.channel},span:{value:t.flow.span},pace:{value:t.flow.pace}}:{},phase:t.time??{value:0},amount:t.amount??{value:1},lamplight:t.light??{value:0},polarLight:t.aurora??{value:0}},vertexShader:t.ground?`varying vec2 vGround;
`+Th.replace("st=position.xy;","st=position.xy;vGround=anchor.xz;"):Th,fragmentShader:t.ground?`varying vec2 vGround;
`+Ah:Ah});return a.forceSinglePass=!0,new ie(e,a)}}function ov(i,t,e,n,s,r){const o=t(n,s),a=(t(n+.04,s)-o)*25,l=(t(n,s+.04)-o)*25,c=new Y(-a,1,-l).normalize(),f=new Y(.46+l*.65,0,-a*.6+.095*Math.sin(n*1.1+s*.7)+.09*(e()-.5)),h=new oe([6716357,9210059,5666980,10738671,14277355,8169929][Math.floor(e()*6)]);h.multiplyScalar(.38+Math.max(c.dot(Go),0)*.8),i.stroke(new Y(n,o+.008,s),f,c,r,r*(.09+.17*e()),h,{alpha:.22+e()*.5,bend:(e()-.5)*1.3,height:.004})}function av(i,t,e={value:1},n=16,s=27){const r=ze(i),o=new ds,a=[],l=new Yi(i+3);for(let d=0;d<n;d++){const p=.125+.857*d/n,v=7+Math.floor(3*r()),g=.235*(1-p)**.79;for(let m=0;m<v;m++){let y=function(H,U){return Ie(x+U*(.37+.19*H),.006+_*H,p+M-H*T-.033*H*Math.abs(U)-_*.1*Math.sin(H*4))};const x=Me*(m+.34*r())/v+d*2.39,_=g*(.58+.62*r()),T=_*(.2+.32*r())-.018,M=r()*.038,A=new re([1056834,1188674,1914190,1454148,1654610][Math.floor(5*r())]),R=r()>.33,w=Ie(x,.74,.65).normalize(),b=.32+.63*Math.max(w.dot(Go),0)+.19*r(),P=new re(R?7903427:2839138).multiplyScalar(b*.68),F=o.positions.length/3;for(let H=0;H<=3;H++){const U=H/3;for(let X=0;X<=4;X++){const G=X*.5-1,V=y(U+(H===3?r()*.14:0),G),tt=A.clone().lerp(P,Math.min(1,U*(1.18-.76*Math.abs(G))*(.63+.57*r())));if(o.point(V,tt),a.push(U,G),X&&H){const rt=F+H*5+X;o.indices.push(rt-6,rt-1,rt,rt-6,rt,rt-5)}}}if(s<16){const H=ze(i*7+d*83+m*1147);for(let U=0;U<5;U++){const X=U*.46-.93,G=y(.71,X),V=y(.95,X+.15),tt=y(1.06+H()*.21,X+(H()-.5)*.4);tt.y-=H()*.041,o.triangle(G,V,tt,A.clone().lerp(P,H()*.88)),a.push(.71,X,.95,X+.15,1.17,X)}}const W=ze(i+d*83+m*1181);for(let H=0;H<s;H++){const U=W,X=s<16?.46+U()*.62:.23+U()*.81,G=U()*2-1,V=y(X,G);V.y+=.003+U()*.008;const tt=y(X+.14,G+(G>0?1:-1)*(.04+U()*.31)).sub(V),yt=Ie(x+Math.PI*.5,1,0).cross(tt).normalize();yt.y<0&&yt.negate();const Dt=R&&Math.abs(G)<.66&&U()<.77,Zt=new re(Dt?U()<.32?11258084:7248072:U()>.5?2708849:2310236).multiplyScalar(b*(.58+.68*U())),Wt=.012+_*(.12+.26*U());l.stroke(V,tt,yt,Wt,.005+.014*U(),Zt,{height:.002,bend:U()-.5})}}}const c=o.geometry();c.setAttribute("uv",new se(a,2));const f=new Ee({uniforms:{amount:e},defines:{STROKES:t!=="geometry"},side:He,vertexColors:!0,vertexShader:`varying vec3 c;varying vec2 v;varying float depth;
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
  }`}),h=new De;h.add(new ie(c,f));const u=new ie(new On(.003,.014,.97,7),new oi({color:1516089}));return u.position.y=.482,h.add(u),l.count&&h.add(l.batch({solid:!0,segments:2})),h}function Ch(i,t,e){const s=new ds,r=[],o=e?66:46,a=e?8.91:6.75,l=7;for(let f=0;f<=500;f++){const h=Me*f/500,u=h+(e?.78:0),d=Math.sin(u*5+Math.sin(u*9))*.45+Math.sin(u*13)*.33+Math.sin(u*23)*.17+.07*Math.sin(u*71)+.07*Math.cos(u*119),p=a*(1+d*.58),v=be(.42+.26*Math.cos(u*24)+.16*Math.sin(u*61)+.24*Math.sin(u*14)+.13*Math.sin(u*123));for(let g=0;g<=l;g++){const m=g/l,y=h+.041*m*Math.sin(u*12)+.013*Math.sin(u*38+m*5)*m,x=o+4*Math.sin(u*7)-m*12+Math.sin(u*49+m),_=Ie(Math.PI-y,x,p*(1-m)-m*1.9),T=be((.5-m+.2*Math.sin(u*31)+.16*Math.sin(u*107+m*4))*3),M=new re(e?4808593:2571882).lerp(new re(e?8032697:5534886),v*(.31+T*.69));M.lerp(new re(11256287),T*be(v-.42)*.46);const A=s.point(_,M);r.push(f*.43+m*3.6,m*12),g&&f&&s.indices.push(A-l-2,A-l-1,A,A-l-2,A,A-1)}}const c=s.geometry();c.setAttribute("uv",new se(r,2)),i.add(new ie(c,new Ee({side:He,vertexColors:!0,uniforms:t,vertexShader:`varying vec2 st;varying vec3 tint;
   void main(){st=uv;tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;varying vec3 tint;uniform float paint,aurora;uniform vec3 hue;
   ${Hn}
   void main(){
    float k=filbert(st.yx*vec2(1.4,4.8))+.74*filbert(st.yx*vec2(3.,8.)+.45);
    vec3 c=tint*(1.+k*(.13+paint*.27));
    c+=aurora*hue*.055;
    gl_FragColor=vec4(mix(c,vec3(.124,.183,.33),smoothstep(2.,17.,st.y)*.79),1.);
    #include <colorspace_fragment>
   }`})))}function lv(i,t){const e=ze(i),n=new ds,s=t>7?7:5;for(let r=0;r<t;r++){const o=.143+r*.855/t,a=(1-o)*.125,l=.221*(1-o)**.79+.011,c=r*2.02;for(let f=0;f<s;f++){const h=Me*(f+.16*e())/s+c,u=l*(.83+.51*e()),d=new Y(0,Math.min(1,o+.148+e()*.052),0),p=o+.032*e()-a*.48,v=Ie(h-.73,u*.61,p+.042),g=Ie(h,u*(.91+.31*e()),p-.009),m=Ie(h+.8,u*.55,p+.016),y=Ie(h,u*.89,p-.039-e()*.068),x=new re(e()>.43?5469336:2904184).multiplyScalar(.46+.26*e()+.39*Math.max(0,Ie(h,.87,.49).dot(Go))),_=new re(1320774).multiplyScalar(.63+.66*e());if(n.triangle(d,v,g,_),n.triangle(d,g,m,x.clone().multiplyScalar(.57)),n.triangle(v,y,m,_),t>5){const T=Ie(h-.37,u*1.13,p-.056);n.triangle(v,g,T,x.clone().multiplyScalar(.71))}t>7&&(n.triangle(v,g,d.clone().lerp(m,.41),x),n.triangle(g,y,m,_))}}return n.geometry()}function cv(i,t){const e=ze(4811);Ch(i,t,!0),Ch(i,t,!1);const n=[],s=new oi({side:He,vertexColors:!0});s.onBeforeCompile=l=>{l.uniforms.painter=t.paint,l.vertexShader=`varying vec3 twig;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
twig=position;`),l.fragmentShader=`varying vec3 twig; uniform float painter;
`+Hn+l.fragmentShader.replace("#include <opaque_fragment>",`
    vec2 uvTree=vec2(twig.y+.52*length(twig.xz),twig.x+.43*twig.z);
    outgoingLight*=1.+(.58+painter*.9)*filbert(uvTree*vec2(18.,104.));
    #include <opaque_fragment>`)};for(const[l,c,f,h]of[[5,163,28,4.72],[7,119,19,4.61],[9,54,12,3.75]]){const u=Array.from({length:6},()=>new Xn);for(let d=0;d<c;d++){const p=((d+e()*.87)/c-.5)*5.4,v=f+e()*4+.74*Math.cos(p*11);if(Math.abs(p)>1.59&&v<20&&v*Math.sin(Math.PI-Math.abs(p)-1.06)<4)continue;const g=(.49+e()*.7)*h*(.92+.19*Math.cos(p*14)),m=Ie(Math.PI-p,v,0);if(m.z>1.6&&m.z<27&&Math.abs(m.x)<14.5)continue;m.y=We(m.x,m.z)-g*.088,n.push([m.x,m.z,g]);const y=g*(.53+.47*e());u[Math.floor(d*6/c)].put(m,new Y(y,g,y),new re().setScalar(.52+e()*.54),new fn().setFromEuler(new Sn(.05*(e()-.5),e()*Me,(e()-.5)*.19)))}if(l===5){const d=ze(761);for(let p=0;p<51;p++){const v=2.8+d()*4.42,g=p*.83-20.74,m=28.5+3.12*d(),y=new Y(g,We(g,m)-v*.106,m);u[p<25?0:5].put(y,new Y(v*.84,v,v*.91),new re(.45,.56,.74)),n.push([g,m,v])}}u.forEach((d,p)=>i.add(d.mesh(lv(l*53+p,l),s)))}const r=[[-1.58,8.68,8.78],[-1.31,7.9,7.3],[-1.08,9.2,5.36],[-.96,11.3,4.16],[-.85,7.25,5.99],[-.647,10.2,4.83],[-.447,8.8,3.59],[-.27,10.5,2.58],[.35,10.1,2.42],[.53,9.3,5.26],[.712,8.6,4.51],[.914,9.4,4.29],[1.166,9.5,5.82],[1.421,8.25,6.43],[1.62,7.91,9.15]],o=rc;for(const[l,c,f]of o)r.push([Math.atan2(l,-c),Math.hypot(l,c),f]);const a=[];return r.forEach(([l,c,f],h)=>{const u=av(9348+h*11,"hybrid",t.paint,h<15?14:10,h<15?9:6),d=Ie(Math.PI-l,c,0);d.y=We(d.x,d.z)-f*.066,u.position.copy(d);const p=f*(.84+e()*.26);u.rotation.y=e()*Me,u.rotation.z=(e()-.5)*.12,u.scale.set(p,f,p),i.add(u),a.push(u),n.push([d.x,d.z,f])}),{roots:n,near:a}}const lc=[[-1.28,2.47,.72,.5,.28,9709110],[-.28,2.39,.49,.38,-.2,14727034],[1.12,2.15,.65,.67,-.32,1462864]];function hv(i,t){const n=new Qe(2,2,148,148).rotateX(-Math.PI/2),s=n.attributes.position,r=[],o=a=>a*(10+36*a*a);for(let a=0;a<s.count;a++){const l=o(s.getX(a)),c=o(s.getZ(a));s.setXYZ(a,l,We(l,c),c);let f=1;for(const[h,u,d]of i){const p=l-h,v=c-u;if(Math.abs(p)>d||Math.abs(v)>d)continue;const g=Math.hypot(p,v)/d,m=Math.abs(p*.72+v*.695)/d;f=Math.min(f,.47+.53*be(g*3.1),.58+.42*be(m*6+g*.76+(p-v>0?.5:0)))}r.push(f)}return n.computeVertexNormals(),n.setAttribute("shade",new se(r,1)),new ie(n,new Ee({uniforms:t,vertexShader:`attribute float shade;varying vec3 n,p;varying float occlusion;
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
   }`}))}function uv(i,t){const{roots:e,near:n}=cv(i,t);i.add(hv(e,t));const s=ze(3017),r=new Yi(981);for(let f=0;f<6700;f++){const h=s()*Me,u=2.28+7.6*s();ov(r,We,s,Math.cos(h)*u,Math.sin(h)*u,.144+.42*s())}const o={value:t.paint.value*.51},a=r.batch({segments:2,ground:!0,...t,amount:o});a.onBeforeRender=()=>{o.value=t.paint.value*.51},a.renderOrder=2,i.add(a);const l=new Yi(601),c=new Xn;for(let f=0;f<116;f++){const h=Me*s(),u=3.68+s()*5.76,d=Math.sin(h)*u,p=Math.cos(h)*u,v=(.135+s()**2*.27)*be(Math.abs(d)/2.87+.25);for(let g=0;g<22;g++){const m=d+s()*.51,y=p+s()*.34,x=new Y(m,We(m,y)-.04,y),_=new Y((s()-.5)*.51,v*(.54+s()*.62),.27*(s()-.5)),T=new re([3429243,3362924,6852275,3492720,2047579][g%5]);l.stroke(x.clone().addScaledVector(_,.5),_,new Y(s()-.5,0,s()-.5),_.length(),.009+s()*.024,T,{bend:s()*2.65,height:.002}),f%6===0&&g%4===0&&c.put(x.clone().add(_),new Y(.017,.021,.016),new re(10305616))}}return i.add(l.batch({solid:!0,segments:2}),c.mesh(new Yn(1,0),new To)),n}function Is(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ue;let c=0;for(let f=0;f<i.length;++f){const h=i[f];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0;const h=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+f);f+=i[u].attributes.position.count}l.setIndex(h)}for(const f in r){const h=Rh(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){const d=[];for(let v=0;v<o[f].length;++v)d.push(o[f][v][u]);const p=Rh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}return l}function Rh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new Mn(o,e,n);let l=0;for(let c=0;c<i.length;++c){const f=i[c];if(f.isInterleavedBufferAttribute){const h=l/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){const v=f.getComponent(u,p);a.setComponent(u+h,p,v)}}else o.set(f.array,l);l+=f.count*e}return s!==void 0&&(a.gpuType=s),a}const rr=new D;function Gn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;rr.copy(t),rr[n]=0,rr.normalize();const c=.5*o/(o+a),f=1-rr.angleTo(i)/l;return Math.sign(rr[e])===1?f*c:a/(o+a)+c+c*(1-f)}class Fr extends Ci{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,f=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new D,g=.5/o;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=f.x*Math.sign(l.x)+c.x*r,h[m+1]=f.y*Math.sign(l.y)+c.y*r,h[m+2]=f.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[y+0]=Gn(v,c,"z","y",r,n),d[y+1]=1-Gn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-Gn(v,c,"z","y",r,n),d[y+1]=1-Gn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-Gn(v,c,"x","z",r,t),d[y+1]=Gn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Gn(v,c,"x","z",r,t),d[y+1]=1-Gn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Gn(v,c,"x","y",r,t),d[y+1]=1-Gn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=Gn(v,c,"x","y",r,t),d[y+1]=1-Gn(v,c,"y","x",r,e);break}}static fromJSON(t){return new Fr(t.width,t.height,t.depth,t.segments,t.radius)}}const an=16104532,hn=16773055,Co=11135743,Fu=new Ln({vertexColors:!0,metalness:.41,roughness:.31,side:He});Fu.onBeforeCompile=i=>{i.vertexShader=`varying vec3 grain;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
grain=position;`),i.fragmentShader=`varying vec3 grain;
`+Hn+i.fragmentShader.replace("#include <opaque_fragment>",`
  float fleck=filbert(grain.xy*vec2(76.,260.)+grain.z*21.);
  outgoingLight=outgoingLight*(.85+.32*fleck)+diffuseColor.rgb*.38;
  #include <opaque_fragment>`)};class wn{parts=[];put(t,e,n=0,s=0,r=0,o=0){const a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),a.rotateZ(o),a.translate(n,s,r);const l=new Float32Array(a.attributes.position.count*3),c=new oe(e);for(let f=0;f<l.length;f+=3)c.toArray(l,f);a.setAttribute("color",new Mn(l,3)),this.parts.push(a)}oval(t,e,n,s,r,o=r,a=r,l=0){this.put(new Ai(1,14,9).scale(r,o,a),t,e,n,s,l)}stroke(t,e,n,s){const r=new mi(e.map(([o,a])=>new Y(o,a,s)));this.put(new fs(r,Math.max(3,e.length*3),n,6),t)}enamel(t,e,n,s=.018,r=.004){const o=new ec(e.map(a=>new gt(...a)));this.put(new Oo(o,{depth:s,bevelThickness:r,bevelSize:r,bevelSegments:3}),t,0,0,n-s/2)}star(t,e,n,s,r,o=5){this.enamel(t,Array.from({length:o*2},(a,l)=>{const c=l*Math.PI/o,f=l%2?r*.44:r;return[e+Math.sin(c)*f,n+Math.cos(c)*f]}),s,r*.14,r*.046)}mesh(t=Fu){return new ie(Is(this.parts),t)}}function fv(i,t){const e=[],n=[];function o(c,f){const h=Math.cos(c*1.989),u=Math.cos(1.989),d=Math.max(1e-4,(h-u)/(1-u));return new Y(.013-.21*h+.075*d*(1-Math.cos(f)),.212*Math.sin(c*1.989),.065*Math.sin(f)*d**.74)}for(let c=0;c<=92;c++)for(let f=0;f<32;f++){const h=c*32+f,u=c*32+(f+1)%32;e.push(...o(c/92*2-1,f*Me/32).toArray()),c&&n.push(h-32,u-32,h,u-32,u,h)}const a=new Ue;a.setAttribute("position",new se(e,3)),a.setIndex(n),a.computeVertexNormals();const l=new Ln({roughness:.27,transparent:!0,opacity:.87,side:He,depthWrite:!1});l.onBeforeCompile=c=>{c.vertexShader=`varying vec3 moon;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
moon=position;`),c.fragmentShader=`varying vec3 moon;
`+Hn+c.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 arc=vec2(atan(moon.y,.07-moon.x),length(vec2(moon.x-.048,moon.y)));
   float pigment=filbert(arc*vec2(7.,128.))+.45*filbert(arc*vec2(19.,305.));
   float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.4);
   vec3 pearl=mix(vec3(.27,.52,.84),vec3(1.,.78,.32),smoothstep(.141,.249,arc.y+.021*sin(3.*arc.x)));
   outgoingLight=pearl*(.53+.41*pigment+.18*outgoingLight)+edge*vec3(.69,.58,.25)+vec3(.06,.05,.033);
   diffuseColor.a=.77+.18*edge;
   #include <opaque_fragment>`)},i.add(new ie(a,l));for(const c of[0,Math.PI,.52]){const f=Array.from({length:42},(h,u)=>o(u/21-.975,c));t.put(new fs(new mi(f),64,c===.52?.0016:.0034,7),c===Math.PI?hn:an)}t.star(hn,.069,.04,.006,.052,4),t.star(an,.145,-.064,.011,.021,4);for(let c=0;c<11;c++){const f=o(-.69+c*.134,1.14);t.oval(c%2?hn:an,f.x,f.y,f.z,.0038+.0022*Math.cos(c*1.8))}for(let c=0;c<8;c++)t.oval(c%2?Co:hn,.12+.047*Math.sin(c*2.1),.154-c*.036,.032,.002+c%3*.0016)}function Ro(i){const t=new De,e=new wn;if(i===0){e.star(an,0,0,0,.197),e.star(11225891,0,0,.023,.142),e.star(hn,0,0,.038,.111),e.oval(16025397,0,0,.055,.039,.039,.027);for(let n=0;n<5;n++)e.oval(hn,.155*Math.sin(n*Me/5),.155*Math.cos(n*Me/5),.02,.009)}else if(i===1){for(const n of[-1,1])for(let s=0;s<13;s++){const r=s/13,o=-.131+.3*r,a=.035*Math.sin(o*7),l=n*(.031+.068*Math.sin(2.9*r))*(n<0?.82:1)*(s===4?.73:1);e.enamel([6799054,12116690,16768923,15267291][(s+(n+1))%4],[[a,o],[a+l,o+.07-r*.019],[a+.48*l,o+.059],[a,o+.037]],.006*Math.sin(s),.009,.0017)}e.stroke(an,[[-.026,-.219],[-.031,-.124],[.005,.023],[.04,.221]],.006,.017),t.rotation.z=-.23}else if(i===2)fv(t,e);else if(i===3){const n=new ec;n.moveTo(0,-.167),n.bezierCurveTo(-.24,.009,-.143,.216,0,.094),n.bezierCurveTo(.143,.216,.24,.009,0,-.167);for(const[s,r,o]of[[1,0,an],[.88,.023,11805251],[.8,.035,14564683]])e.put(new Oo(n,{depth:.03,bevelSize:.009,bevelThickness:.01,bevelSegments:4,curveSegments:24}).scale(s,s,1),o,0,0,r-.03);e.star(hn,0,0,.051,.05,4),e.stroke(16751485,[[-.1,.042],[-.079,.085],[-.05,.083]],.005,.047)}else if(i===4){for(let n=0;n<6;n++){const s=n*Me/6,r=(o,a=0)=>[Math.sin(s)*o+Math.cos(s)*a,Math.cos(s)*o-Math.sin(s)*a];e.stroke(Co,[[0,0],r(.187)],.009,0);for(const o of[.078,.117])e.stroke(o>.1?hn:Co,[r(o+.036,-.039),r(o),r(o+.036,.039)],.006,.006);e.oval(hn,...r(.18),0,.013)}e.star(an,0,0,.014,.073,6),e.oval(12253951,0,0,.027,.033)}else if(i===5){e.put(new Fr(.345,.229,.026,2,.011),13871224);for(const n of[-1,1])e.enamel(n>0?15849124:15519899,[[n*.167,-.107],[n*.167,.106],[n*.014,-.008]],.015,.004,.0023);e.enamel(16770233,[[-.165,-.107],[.165,-.107],[0,.016]],.022,.005,.002),e.enamel(12289369,[[-.165,.099],[.165,.099],[0,-.042]],.026,.006,.002),e.enamel(16772041,[[-.167,.109],[.167,.109],[.015,-.025],[-.015,-.025]],.031,.006,.0024),e.stroke(13015378,[[-.15,.104],[-.078,.045],[0,-.019],[.078,.045],[.15,.104]],.0014,.036),e.oval(8460327,0,-.018,.04,.043,.041,.012),e.put(new zn(.034,.0039,6,26),12336186,0,-.018,.049),e.star(an,0,-.018,.052,.021,6)}else{const n=[[0,.135],[.027,.134],[.045,.128],[.063,.115],[.075,.102],[.083,.085],[.087,.058],[.092,.028],[.109,-.055],[.146,-.097],[.146,-.116],[.125,-.114],[.084,-.047],[.068,.05],[0,.097]];e.put(new Js(n.map(([s,r])=>new gt(s,r)),48),14258242);for(const[s,r]of[[.138,-.084],[.145,-.11],[.093,.02]])e.put(new zn(s,.006,8,36).rotateX(1.57),hn,0,r);e.oval(12411177,0,-.128,0,.037,.041,.037),e.put(new zn(.039,.006,8,30),an,0,.157),e.star(hn,0,-.014,.103,.032,4);for(let s=0;s<24;s++){const r=Me*s/24;e.put(new Nr(.006).scale(1,1.46,1),s%2?10505759:hn,.114*Math.sin(r),-.062,.114*Math.cos(r))}}return t.add(e.mesh()),t}const ku=new Ln({vertexColors:!0,roughness:.86});ku.onBeforeCompile=i=>{i.vertexShader=`varying vec3 paper;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
paper=position;`),i.fragmentShader=`varying vec3 paper;
`+Hn+i.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  vec2 fiber=paper.xy+paper.z*vec2(.62,.31);
  diffuseColor.rgb*=.96+.17*filbert(fiber*vec2(42.,189.))+.10*filbert(fiber*vec2(125.,498.));
 `)};const dv=new Ln({vertexColors:!0,roughness:.43,metalness:.13});function zu(){const i=new De,t=new wn,e=new wn;t.put(new Fr(.345,.229,.028,2,.011),14991246);for(const o of[-1,1])t.enamel(o>0?16047021:15980969,[[o*.167,-.107],[o*.167,.106],[o*.014,-.008]],.015,.004,.0023);t.enamel(16770749,[[-.164,-.106],[.164,-.106],[0,.018]],.022,.005,.002),t.enamel(12095844,[[-.165,.099],[.165,.099],[.017,-.037],[-.018,-.036]],.026,.006,.002),t.enamel(16772556,[[-.167,.109],[.167,.109],[.017,-.026],[-.019,-.025]],.031,.006,.0024),t.stroke(13345139,[[-.15,.103],[-.082,.045],[-.008,-.021],[.019,-.023],[.081,.044],[.152,.103]],.0012,.036);const n=(o,a)=>Array.from({length:48},(l,c)=>{const f=c*Me/48,h=o*(1+a*(.67*Math.sin(f*5+.8)+.39*Math.cos(f*9)));return[h*Math.cos(f),-.018+.94*h*Math.sin(f)]});e.enamel(4985123,n(.05,.14),.042,.013,.003),e.enamel(8201781,n(.044,.09),.049,.008,.002),e.enamel(5838631,n(.034,.03),.054,.004,.0018);const s=[[-.018,.025],[.003,.025],[.003,.022],[-.004,.0205],[-.004,-.019],[.009,-.019],[.016,-.014],[.02,-.004],[.023,-.005],[.021,-.024],[-.018,-.024],[-.018,-.021],[-.012,-.019],[-.012,.02],[-.018,.022]];e.enamel(12879718,s.map(([o,a])=>[o,a-.018]),.057,.003,8e-4);const r=Array.from({length:10},(o,a)=>{const l=1.48+a*.189;return[.039*Math.cos(l),-.018+.037*Math.sin(l)]});return e.stroke(11227465,r,.0014,.056),i.add(t.mesh(ku),e.mesh(dv)),i}const Os={value:0};function pv(){Os.value=0}function mv(i,t,e){if(!i.name||e)return!1;const n=Math.floor(Os.value*16);return Os.value+=t,n!==Math.floor(Os.value*16)}function Gi(i,t,e="",n=!1){const s=new wu({vertexColors:n,transparent:!0,depthWrite:!1,side:He,shininess:67});return s.customProgramCacheKey=()=>t+e,s.onBeforeCompile=r=>{r.uniforms.minute=Os;const o=`uniform float minute; varying vec3 cellPos;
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
   #include <opaque_fragment>`)},new ie(i,s)}const ur=(i,t=44)=>new Js(i.map(e=>new gt(...e)),t);function Po(i,t){return new fs(new mi(i),i.length*3,t,7)}function gv(i,t,e){const n=new Ue,s=[],r=[];for(let o=0;o<=i;o++)for(let a=0;a<=t;a++){s.push(...e(o/i,a/t).toArray());const l=o*(t+1)+a;o&&a&&r.push(l-t-2,l-t-1,l,l-t-2,l,l-1)}return n.setAttribute("position",new se(s,3)),n.setIndex(r),n.computeVertexNormals(),n}function vv(){const i=new De,t=new wn,e=ze(1125);i.name="A Heart in Snow";const n=(f,h)=>{const u=Math.sin(h),d=Math.cos(h)*(1+.37*u)*(1-.58*Math.min(0,u)**2),p=.145*d*Math.sin(f),v=Math.exp(-((p/.045)**2))*$t.smoothstep(u,.38,1),g=.006+.185*u-.061*v+.081*p*(.4+u);return new Y(p-.012*u+.008*Math.sin(2*h),g,.083*d*Math.cos(f)*(1-.32*v))},s=(f,h)=>{const u=gv(112,f,(p,v)=>h(Me*(p-.5),v)),d=u.attributes.normal;for(let p=0;p<=f;p++){const v=p+112*(f+1),g=new Y().fromBufferAttribute(d,p).add(new Y().fromBufferAttribute(d,v)).normalize();d.setXYZ(p,...g.toArray()),d.setXYZ(v,...g.toArray())}return u},r=Gi(s(58,(f,h)=>n(f,(h-.5)*Math.PI)),`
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
  diffuseColor.a=.49+.38*depth+.52*edge;`);r.renderOrder=1,i.add(r);const o=f=>1.083+.085*Math.sin(f*3+.7)+.053*Math.sin(f*8)+.033*Math.cos(f*21)+.018*Math.sin(f*41),a=s(16,(f,h)=>{const u=Math.max(0,(h-.13)/.87),d=o(f)+(Math.PI*.5-o(f))*u,p=n(f,d),v=$t.smoothstep(h,0,.21),g=.0024+.0024*Math.sin(f*4+.55)*Math.sin(Math.PI*u)+.0011*Math.cos(f*20+3*u)*(1-u);return p.y+=v*g-.002*(1-v),p.x+=.002*v*(1-u)*Math.sin(f),p.z+=.002*v*(1-u)*Math.cos(f),p}),l=new Ln({color:15593203,emissive:4738147,roughness:.96,side:He});i.add(new ie(a,l));for(let f=0;f<170;f++){const h=Me*e(),u=n(h,o(h)-.26*e()**4+.02),d=6e-4+.0029*e()**2;t.put(new Yn(d),f%4?15398143:Co,u.x+.001*Math.sin(h),u.y+.001,u.z+.0016*Math.cos(h))}for(let f=0;f<9;f++){const h=f*.34-1.37,u=n(h,o(h)-.18*e()),d=.003+.005*e();for(let p=0;p<3;p++){const v=d*Math.cos(p*1.047),g=d*Math.sin(p*1.047);t.stroke(14678783,[[u.x-v,u.y-g],[u.x+v,u.y+g]],51e-5,u.z+.0026)}}const c=Gi(ur([[0,-.049],[.006,-.047],[.011,-.042],[.012,-.036],[.011,-.03],[.006,-.02],[.002,-.009],[.0015,.001],[0,.003]]),`
  float t=mod(minute,7.8);
  outgoingLight=vec3(.085,.185,.34)+vec3(.6,.82,1.)*(edge+1.4*windowLight+.86*rimLight+1.3*(1.-smoothstep(-.049,-.041,q.y)));
  diffuseColor.a=(.38+.62*edge+.59*windowLight)*(1.-smoothstep(5.99,6.39,t));`,`
  float t=mod(minute,7.8),grow=smoothstep(.1,5.98,t);
  float detach=smoothstep(5.84,6.09,t);
  float fall=clamp(t-5.9,0.,.5);
  transformed.xz*=sqrt(grow)*(1.-.92*smoothstep(-.027,-.004,position.y)*smoothstep(5.5,5.99,t));
  transformed.y=grow*mix(position.y,-.033+.56*position.y,detach)-.4*fall*fall;`);return c.position.set(.012,-.178,0),i.add(c,t.mesh()),i}function xv(){const i=new De,t=new wn;i.name="The Unfading Light";const e=9986616,n=15117666,s=5059376,r=6832172,o=(v,g,m,y)=>t.put(new zn(v,m,7,44).rotateX(Math.PI/2),y,0,g);t.put(ur([[0,-.161],[.076,-.161],[.083,-.157],[.083,-.15],[.077,-.146],[.073,-.125],[.069,-.119],[.05,-.113],[.04,-.109],[0,-.109]]),e),t.put(ur([[0,-.111],[.043,-.111],[.042,-.102],[.026,-.09],[.026,-.083],[.015,-.08],[0,-.08]]),r);for(const[v,g,m,y]of[[.083,-.151,.003,n],[.076,-.141,.002,s],[.071,-.12,.0023,n],[.066,-.104,.004,r],[.029,-.085,.002,n],[.074,.078,.003,n],[.046,.086,.003,s],[.051,.119,.002,n]])o(v,g,m,y);t.put(new On(.005,.007,.016,10),3416613,0,-.074),t.put(ur([[0,.072],[.075,.072],[.074,.078],[.047,.089],[.042,.091],[.04,.114],[.052,.117],[.051,.122],[.028,.132],[0,.133]]),r);for(let v=0;v<14;v++){const g=Me*v/14;t.put(new Ci(.009,.013,.002).rotateY(g),2694433,...Ie(g,.041,.103).toArray())}for(const v of[-1,1]){const g=(m,y)=>new Y(v*m,y,0);t.put(Po([g(.068,-.133),g(.095,-.106),g(.098,-.035),g(.09,.047),g(.079,.081),g(.045,.098)],.0068),e),t.oval(s,v*.088,.064,0,.011,.012,.01),t.oval(n,v*.088,.064,.009,.006)}const a=Array.from({length:21},(v,g)=>{const m=g*Math.PI/20;return new Y(.095*Math.cos(m),.064+.142*Math.sin(m)**.72,-.026*Math.sin(m))});t.put(Po(a,.0036),e),t.put(new On(.009,.009,.024,14).rotateZ(Math.PI/2),n,.081,-.098,0),t.put(new On(.012,.012,.006,16).rotateZ(Math.PI/2),n,.095,-.098,0);const l=t.mesh(new Ln({vertexColors:!0,metalness:.52,roughness:.38,side:He})),c="float fire=.91+.076*sin(4.7*minute+.77*cos(minute*3.1))+.05*cos(7.9*minute)+.073*sin(2.87*minute);";l.material.onBeforeCompile=v=>{v.uniforms.minute=Os,v.vertexShader=`varying vec3 localP;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localP=position;`),v.fragmentShader=`varying vec3 localP; uniform float minute;
`+Hn+v.fragmentShader.replace("#include <opaque_fragment>",c+`
   float grain=filbert(localP.xy*vec2(82.,480.)+localP.z*50.);
   float coat=.45+.19*sin(localP.x*120.+sin(localP.y*58.))+.3*grain;
   outgoingLight=outgoingLight*(.61+coat*.54)+diffuseColor.rgb*(.18+grain*.24);
   outgoingLight+=vec3(.65,.215,.029)*fire*exp(-112.*dot(localP,localP))*max(.0,1.-abs(normal.z));
   #include <opaque_fragment>`)};const f=[[.052,-.104],[.068,-.09],[.075,-.06],[.073,-.023],[.065,.029],[.061,.074]],h=new tc(f.map(v=>new gt(...v))),u=Gi(new Js(h.getPoints(32),52),c+`
  float drift=.007*sin(2.13*minute);
  float pool=exp(-dot(q.xy-vec2(drift,-.018),q.xy-vec2(drift,-.018))*270.)*fire;
  float pane=exp(-abs(env.x+.76)*22.)*smoothstep(.2,.68,env.z)*(.76+.14*sin(67.*q.y));
  float grain=filbert(q.yx*vec2(53.,415.));
  outgoingLight=vec3(.06,.12,.23)+vec3(1.,.32,.042)*pool*(.88+.15*grain)
   +edge*vec3(.31,.39,.52)+.47*windowLight+.28*rimLight+pane*.64;
  diffuseColor.a=.042+.24*edge+.26*pool+.32*windowLight+.32*pane;`);u.renderOrder=3;const d=Gi(ur([[0,-.071],[.009,-.067],[.016,-.058],[.021,-.046],[.022,-.037],[.019,-.023],[.011,.001],[.007,.018],[.003,.032],[0,.045]],36),c+`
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
   transformed.y+=f*(.009*cos(minute*4.7)+.005*sin(6.3*minute));`),p=Gi(new Ai(1,24,20).scale(.053,.079,.053),c+`
  outgoingLight=vec3(1.,.34,.05);diffuseColor.a=.17*pow(1.-edge,4.)*fire;`);return p.position.y=-.022,p.renderOrder=2,i.add(l,u,d,p),i}function _v(){if(Dr().get("rays")==="8")return yv();const i=new De,t=new ds;i.name="The Guiding Star";const e=(a,l,c)=>new Y(Math.sin(a)*l,Math.cos(a)*l,c),n=[.191,.162,.164,.202,.16,.166],s=(a,l,c,f,h)=>{h===1?t.triangle(a,l,c,new oe(f)):t.triangle(l,a,c,new oe(f))};for(let a=0;a<6;a++){const l=Math.PI*a/3,c=n[a],f=.021*Math.sin(a*3.84+.6),h=e(l,c,f);for(const u of[1,-1]){const d=new Y(0,0,.077*u),p=e(l+.034,.058,.059*u),v=e(l-.017,c*.63,.024*u+f*.56),g=e(l,c-.009,.007*u+f);for(const m of[-1,1]){const y=e(l+m*Math.PI/6,.067,0),x=e(l+m*Math.PI/6,.041,.046*u),_=e(l+m*.237,.099,f*.26),T=e(l+m*.063,c-.018,f*.82),M=_.clone().lerp(v,.47);M.z+=.007*u;const A=(R,w,b,P)=>s(R,w,b,P,m*u);A(d,x,p,16772541),A(x,y,p,m>0?14459760:16768151),A(y,_,M,16772550),A(y,M,p,m>0?16768157:16759909),A(p,M,v,m<0?16773074:16164435),A(M,_,T,m>0?16108177:12879961),A(M,T,v,m>0?16773083:16760932),A(v,T,g,16770220),A(g,T,h,16775391)}}}const r=Gi(t.geometry(),`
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
   transformed.xy*=1.+smoothstep(.04,.16,r)*(.031*sin(1.53*minute+2.*a)+.023*cos(2.02*minute-a));`,!0),o=Gi(new Yn(.036,2),`
  outgoingLight=vec3(2.1,1.42,.52)*(.98+.056*sin(minute*2.26));
  diffuseColor.a=.85-.49*edge;`);return r.renderOrder=1,i.add(o,r),i}function yv(){const i=new De,t=new ds,e=new wn;i.name="The Guiding Star";const n=(a,l,c=0)=>new Y(Math.sin(a*Math.PI/8)*l,Math.cos(a*Math.PI/8)*l,c),s=a=>n(a,a%4?.146:a%8?.214:.263),r=a=>new oe(a);for(let a=0;a<8;a++){const l=a*2,c=s(l),f=n(l-1,.071),h=n(l+1,.071);for(const u of[-1,1]){const d=new Y(0,0,.08*u),p=n(l,.083,.042*u),v=c.clone().lerp(p,.43);v.z+=.012*u;const g=f.clone().lerp(c,.27);t.triangle(f,g,v,r(a%2?14847544:15705434)),t.triangle(g,c,v,r(16772013)),t.triangle(f,v,p,r(16774366)),t.triangle(h,p,v,r(12216613)),t.triangle(h,v,c,r(a%2?5780562:7750180)),t.triangle(f,p,d,r(16774607)),t.triangle(d,p,h,r(15314772))}e.put(Po([f,c],.00135),an),e.put(Po([c,h],.00135),an);for(let u=0;u<3;u++){const d=n(l+.18*u+.24,.095+u*.042+.013*Math.cos(a),.026*Math.sin(a+u));e.oval(u===1?an:hn,...d.toArray(),.002+u*9e-4)}}const o=Gi(t.geometry(),`
  float rayDist=length(q.xy);
  float etch=filbert(vec2(rayDist*42.,atan(q.x,q.y)*18.));
  float arm=floor(atan(q.x,q.y)*1.27324+.5);
  float shimmer=pow(max(0.,sin(minute*(1.41+.17*sin(arm))+.57*sin(minute*.83+arm*1.7)+arm*4.28)),9.);
  float heartGlow=exp(-rayDist*rayDist*1360.)*(1.39+.14*cos(minute*2.1));
  float flash=shimmer*exp(-pow(abs(rayDist-.112-.05*sin(minute*.89+arm))*34.,2.));
  outgoingLight=diffuseColor.rgb*(.31+.23*outgoingLight+.3*etch)+vec3(1.,.71,.34)*heartGlow+edge*.22+windowLight*.48+vec3(1.,.92,.71)*flash;
  diffuseColor.a=.74+.22*edge+.27*heartGlow+.18*flash;`,"",!0);return i.add(o,e.mesh()),i}const or=i=>$t.smoothstep(i,0,1),Ph=new WeakMap;function Mv(i){const t=Ph.get(i);if(t)return t;i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert(),n=new ai,s=new Y;i.traverse(o=>{if(!(o instanceof ie))return;const a=o.geometry.attributes.position,l=e.clone().multiply(o.matrixWorld);for(let c=0;c<a.count;c++)n.expandByPoint(s.fromBufferAttribute(a,c).applyMatrix4(l))});const r=n.getBoundingSphere(new ji);return Ph.set(i,r),r}class wv{constructor(t,e){this.camera=t,this.sparks.visible=!1,this.sparks.frustumCulled=!1,e.add(this.sparks)}camera;sparks=new Fo(new Nr(1),new oi({color:16767880}),17);dot=new Ke;shot;note=document.getElementById("note");t=0;closing=-1;spin=0;snowfall=0;settled=!1;w=0;h=0;clearWidth=0;clearHeight=0;size=0;projected=new Y;point=new Y;pivot=new Y;get active(){return!!this.shot}get leaving(){return this.closing>=0}get item(){return this.shot?.item}get info(){return this.active?{x:this.projected.x,y:this.projected.y,r:this.size,world:this.point.toArray(),leaving:this.leaving}:null}compose(t,e,n){const s=this.camera,r=s.position.clone(),o=s.quaternion.clone(),a=s.zoom,l=Mv(t),[c,f,,h]=lc[n?e:0],u=n?new Y(c,h-.14,f):ps[e].clone(),d=r.clone().sub(u);d.y=0;const p=d.length();p<.01&&d.set(0,0,1),d.normalize();const v=si(u.clone().addScaledVector(d,Math.max(1.66,p-.28*be(p-1.74))));v.y=r.y+(n?-.12:.025);const g=v.clone().sub(u);g.y=0,g.normalize();const m=new Y(-g.z,0,g.x),y=u.clone().addScaledVector(g,n?.4:.62);y.y+=n?e===0?1.13:.99:e===2?.515:.47,y.addScaledVector(m,n?[.248,-.38,-.14][e]:e===2?.344:e===0?.39:.109);const x=new fn().setFromRotationMatrix(new _e().lookAt(v,y,s.up)),_=v.distanceTo(y),T=Math.min(n?.274:.307,_*.184),M=t.parent;M.updateWorldMatrix(!0,!1);const A=M.matrixWorld.clone().invert(),R=M.getWorldQuaternion(new fn).invert().multiply(x);return{item:t,box:n,index:e,p:r,q:o,zoom:a,shell:l,origin:u,goal:y,eye:v,orientation:x,localQ:R,inverse:A,depth:_,radius:T,towards:g}}begin(t,e,n){this.shot=this.compose(t,e,n),this.snowfall=0,pv();const s=!n&&e===3;this.sparks.material.color.setHex(s?14282239:16767880),this.sparks.count=s?13:17,this.spin=0,this.closing=-1,this.t=0,this.settled=!1,document.body.classList.add("unwrapping")}close(){if(!this.shot)return;const{p:t,q:e,zoom:n,item:s}=this.shot,r=this.camera;r.position.copy(t),r.quaternion.copy(e),r.zoom=n,r.clearViewOffset(),r.updateMatrixWorld(),this.sparks.visible=s.visible=!1,this.shot=void 0,this.closing=-1,document.body.classList.remove("unwrapping")}collect(){this.leaving||(this.closing=0)}tick(t,e,n){if(!this.shot)return!1;const s=mv(this.shot.item,t,e);if(n)return!1;const{item:r,box:o,index:a,p:l,q:c,zoom:f,shell:h,origin:u,goal:d,eye:p,orientation:v,localQ:g,inverse:m,depth:y,radius:x,towards:_}=this.shot,T=this.camera,M=innerWidth,A=innerHeight;if(o&&a===0&&!e&&(this.spin+=t*.42),!s&&this.settled&&!this.leaving&&M===this.w&&A===this.h)return!1;this.w=M,this.h=A,this.leaving?this.closing=e?1:be(this.closing+t/.82):this.t=e?6:Math.min(6,this.t+t),this.settled=this.t>=6;const R=this.t,w=or(this.closing),b=or(R/(o?1.62:1.34))*(1-w),P=or((R-(o?.68:0))/(o?.94:1.21)),F=or((6-R)/2)*P,W=M<=740&&A>M;if(!this.leaving){const rt=this.note.getBoundingClientRect();this.clearWidth=W?M:Math.max(.49*M,rt.left),this.clearHeight=W?Math.max(.46*A,rt.top):A}const H=this.clearWidth||M,U=this.clearHeight||A,G=Math.min(H*(W?.196:.18),U*(o?.134:.159),A*.168)*Math.sqrt(y*y-x*x)/x;T.position.lerpVectors(l,p,b),si(T.position),T.quaternion.copy(c).slerp(v,b),T.zoom=$t.lerp(f,$t.clamp(2*G*Math.tan(T.fov*Math.PI/360)/A,.52,4.45),b),T.setViewOffset(M,A,(M*.5-H*.52)*b,(A*.5-U*(o?.332:.405))*b,M,A),T.updateMatrixWorld(),this.point.lerpVectors(u,d,P),o&&this.point.addScaledVector(_,-.23*Math.sin(P*Math.PI)),o||this.point.addScaledVector(_,.23*(1-P)),this.point.y+=.027*Math.sin(R*2.96)*F+.123*w,r.quaternion.copy(g),r.rotateY(.33*Math.sin(this.spin)-.14-.96*(1-P)+.34*Math.sin(R*1.68)*F+w*.84),r.rotateZ(.074*Math.sin(this.spin*.83)),r.rotateZ(!o&&a===1?-.27:-.055+.049*Math.sin(R*2.7)*F);const V=x/h.radius*(.13+.87*P)*(1-or(this.closing*1.49));if(r.visible=V>.002&&(!o||R>.68),r.scale.setScalar(V),r.position.copy(this.point).applyMatrix4(m).sub(this.pivot.copy(h.center).multiplyScalar(V).applyQuaternion(r.quaternion)),this.projected.copy(this.point).project(T),this.projected.set((this.projected.x+1)*M/2,(1-this.projected.y)*A/2,0),this.size=V*h.radius*T.projectionMatrix.elements[5]*A/(2*Math.max(.1,T.position.distanceTo(this.point))),!o&&a===3){if(this.sparks.visible=!e&&P>.01,e)return!0;this.snowfall+=t;for(let rt=0;rt<this.sparks.count;rt++){const yt=(rt*.618+this.snowfall*(.14+.012*(rt%5)))%1,Dt=rt*2.4,Zt=this.dot;Zt.position.set(Math.sin(Dt)*.91+.089*Math.sin(5*yt+Dt),.84-1.83*yt,.55*Math.cos(Dt)),Zt.position.multiplyScalar(x).applyQuaternion(v).add(this.point),Zt.scale.setScalar((.002+.003*(.5+.5*Math.sin(37*rt)))*Math.sin(Math.PI*yt)*P*(1-w)),Zt.updateMatrix(),this.sparks.setMatrixAt(rt,Zt.matrix)}return this.sparks.instanceMatrix.needsUpdate=!0,!0}const tt=this.leaving?this.closing:be((R-(o?.78:.32))/3.3);if(this.sparks.visible=!e&&tt>0&&tt<1,this.sparks.visible){for(let rt=0;rt<this.sparks.count;rt++){const yt=be(tt*1.39-rt%5*.094),Dt=Me*rt*.382+yt*1.16,Zt=x*(this.leaving?.21+yt*1.24:.72+.45*yt),Wt=this.dot;Wt.position.set(Math.sin(Dt)*Zt,Math.cos(Dt)*Zt*.72+x*(yt-.62),Math.sin(Dt*4)*Zt*.39),Wt.position.applyQuaternion(v).add(this.point),Wt.scale.set(.005,.011,.004).multiplyScalar((1+.34*Math.cos(rt*9))*Math.sin(yt*Math.PI)),Wt.updateMatrix(),this.sparks.setMatrixAt(rt,Wt.matrix)}this.sparks.instanceMatrix.needsUpdate=!0}return!0}get finished(){return this.closing===1}}const ki=new Y(8,We(8,17.65)+1.773,17.65),qn={yaw:.89,pitch:.604},Ul=1.014,Sv=$t.degToRad,Ni=i=>$t.smoothstep(i,0,1),Lh=i=>Math.atan2(Math.sin(i),Math.cos(i));function bv(){const i=new De,t=new wn,e=1518918,n=11893305,s=16764535;i.position.copy(ki);function r(l,...c){t.put(new Js(c.map(([f,h])=>new gt(h,f)),48).rotateX(-Math.PI/2),l)}r(e,[-.83,.103],[-.76,.146],[.36,.15],[.46,.178],[.87,.178]),r(791333,[.99,.165],[.85,.15],[.31,.129],[-.77,.128],[-.824,.073],[-.99,.059]),r(n,[.28,.149],[.33,.184],[.79,.191],[.82,.197],[.855,.193]),r(e,[.82,.192],[.839,.209],[.983,.209],[1,.201],[1,.17],[.86,.17]),r(n,[-.959,.085],[-.95,.099],[-.844,.102],[-.827,.121],[-.78,.125],[-.755,.151]),r(1316644,[-.928,.095],[-.988,.11],[-1.009,.097],[-Ul,.082],[-Ul,.064],[-1,.058],[-.962,.06]);for(const[l,c,f]of[[.995,.19,.014],[.863,.209,.006],[.814,.196,.006],[.69,.19,.004],[.657,.19,.002],[.364,.186,.009],[.306,.171,.007],[.068,.151,.011],[-.068,.151,.011],[-.589,.15,.006],[-.627,.15,.004],[-.754,.149,.009],[-.879,.103,.009],[-.977,.11,.004],[-1.012,.076,.005]])t.put(new zn(c,f,7,48),s,0,0,-l);for(let l=0;l<40;l++){const c=l*Math.PI/20;t.put(new Ci(.005,.004,l%5?.021:.048),s,.192*Math.sin(-c),.192*Math.cos(c),-.736,c)}for(const l of[-1,1])t.put(new On(.065,.065,.09,28).rotateZ(Math.PI/2),n,l*.169,0),t.oval(s,l*.222,0,0,.017,.045,.045);const o=new Ln({vertexColors:!0,metalness:.46,roughness:.34,side:He});i.add(t.mesh(o));const a=new wu({color:2049633,emissive:795451,specular:9824511,shininess:74,transparent:!0,opacity:.77});for(const[l,c,f]of[[-.944,.165,-1],[.981,.058,1]]){const h=new ie(new Ai(c,40,14).scale(1,1,.16),a);h.position.z=l,i.add(h);const u=new zo(0,0,.79*c,.78*c,.66,2.27),d=new ie(new fs(new mi(u.getPoints(20).map(p=>new Y(p.x,p.y,l+f*c*.104))),22,.016*c,5),new oi({color:11131620}));i.add(d)}return i.rotation.set(qn.pitch,qn.yaw,0,"YXZ"),i}class Ev{tube=bv();progress=0;back=!1;home;wide=!1;get angles(){return[this.offset.x,this.offset.y]}aim=new gt;offset=new gt;power=1;focus=1;rim={value:0};blink={value:0};aspect={value:1};aperture=new ie(new Qe(2,2),new Ee({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{aspect:this.aspect,rim:this.rim,blink:this.blink},vertexShader:"varying vec2 xy;void main(){xy=position.xy;gl_Position=vec4(xy,0.,1.);}",fragmentShader:`varying vec2 xy;uniform float aspect,rim,blink;
   void main(){
    vec2 p=xy*vec2(aspect,1.)/min(1.,aspect);
    float r=length(p),h=atan(p.y,p.x);
    float edge=smoothstep(.914,.93,r);
    float light=.35+.19*cos(h-1.1)+.1*cos(h*3.);
    float brass=light*(1.-smoothstep(.001,.005,abs(r-.944)))+.18*(1.-smoothstep(.001,.003,abs(r-.955)));
    float a=max(edge,.69*smoothstep(.58,.965,r));
    vec3 ink=mix(vec3(.011,.018,.046),vec3(.044,.068,.119),exp(-8.*abs(r-.95)));
    gl_FragColor=vec4(ink+brass*vec3(1.,.76,.39),max(blink,a*rim));
   }`}));constructor(){this.aperture.renderOrder=100,this.aperture.frustumCulled=!1,this.aperture.visible=!1}get active(){return!!this.home}get viewing(){return this.progress===1&&!this.back}get through(){return this.progress>=.8}get magnification(){return this.focus}begin(t){this.wide=!1,this.reset(),this.progress=0,this.back=!1;const e=t.position.clone(),n=e.x-ki.x,s=e.z-ki.z,r=Lh(Math.atan2(n,s)-qn.yaw),{x:o,y:a}=new Sn().setFromQuaternion(t.quaternion,"YXZ");this.home={p:e,pitch:o,yaw:Lh(a-qn.yaw-r),arc:r,radius:Math.hypot(n,s),fov:t.fov,zoom:t.zoom},this.aperture.visible=!0}reset(){this.aim.set(0,0),this.power=1}leave(){this.back=!0}turn(t,e,n=!1){if(!this.viewing)return;const s=this.wide?1.42:.168,r=this.wide?-.405:-.105,o=this.wide?.81:.105,a=n?this.wide?.78:.65:this.wide?.81:.38;this.aim.x=$t.clamp(this.aim.x+t*a/this.focus,-s,s),this.aim.y=$t.clamp(this.aim.y+e*(a+.04)/this.focus,r,o)}zoom(t){this.power=$t.clamp(this.power+t,.81,1.46)}update(t,e,n){const s=this.home,r=Math.abs(s.arc)*.28,o=this.progress=n?this.back?0:1:be(this.progress+e/(this.back?-1.36-r:2.15+r)),a=Ni(o/.55),l=Ni((o-.55)/.215),c=Ni((o-.77)/.21),f=n?1:1-Math.exp(-e*19);if(this.offset.lerp(this.aim,f),this.offset.distanceToSquared(this.aim)<1e-9&&this.offset.copy(this.aim),this.focus=$t.lerp(this.focus,this.power,f),Math.abs(this.focus-this.power)<1e-5&&(this.focus=this.power),this.tube.rotation.set(qn.pitch+this.offset.y*c,qn.yaw+this.offset.x*c,0,"YXZ"),a<1){const u=qn.yaw+s.arc*(1-a),d=Math.sin(Math.PI*a),p=$t.lerp(s.radius,1.4*Math.cos(qn.pitch),a)+.29*d,v=ki.x+p*Math.sin(u),g=ki.z+p*Math.cos(u),m=Ni((a-.48)/.52),y=$t.lerp(s.p.y,ki.y-1.4*Math.sin(qn.pitch),m)+d*.12;t.position.set(v,Math.max(y,We(v,g)+.62),g),t.rotation.set($t.lerp(s.pitch,qn.pitch,m),u+s.yaw*(1-Ni(o/.39)),0,"YXZ")}else t.position.set(0,0,$t.lerp(1.4,Ul+.099,l)).applyQuaternion(this.tube.quaternion).add(ki),t.quaternion.copy(this.tube.quaternion);const h=2*Math.atan(Math.tan(Sv(10.6))/Math.min(1,t.aspect)/this.focus);t.fov=$t.lerp(s.fov,$t.radToDeg(h),c),t.zoom=$t.lerp(s.zoom,1,a),t.updateProjectionMatrix(),t.updateMatrixWorld(),this.rim.value=Ni((o-.62)/.15),this.aspect.value=t.aspect,this.blink.value=Ni((o-.702)/.08)*(1-Ni((o-.823)/.17)),this.tube.visible=!this.through,!o&&this.back&&(this.home=void 0,this.aperture.visible=!1,this.offset.set(0,0),this.focus=1)}}const Tv=new Y(12.13,1.62,6.71),Av=ki,Cv=new ai(new Y(8.58,0,2.07),new Y(13,3.64,6.05)),Rv=[...rc.map(([i,t,e])=>[i,t,.124*e,e*.87]),...oc.map(([i,t,e])=>[i,t,.136,e]),...Ho.map(([i,t])=>[i,t,.099,1.8]),[-9.95,6,.13,1.45],[-8.01,17.66,.26,1.02],[-8.68,0,.98,7],[7.91,.4,1.03,7]].map(([i,t,e,n])=>({x:i,z:t,r:e,top:We(i,t)+n}));function Pv(i,t){const e=[...ps.map((h,u)=>({p:h.clone().add(new Y(0,-.329,0)),i:u,kind:"sock",r:.41,limit:3.65,label:"拾起圣诞袜"})),...lc.map(([h,u,d,p],v)=>({p:new Y(h,p*.56,u),i:v,kind:"gift",r:d*.594,limit:4.35,label:"打开礼盒"})),{p:new Y(0,6.37,0),i:-2,kind:"star",r:.419,limit:7.7,label:"触碰树顶星"},{p:Tv,i:0,kind:"post",r:.369,limit:3.6,label:"打开信箱"},{p:Av,i:0,kind:"lens",r:.46,limit:3.6,label:"透过望远镜"},...t.map((h,u)=>({p:h,i:u,kind:"ball",r:.147,limit:u>=t.length-4?4.67:4.45,label:"轻拨挂饰"}))],n=new cp,s=new gt,r=new Y,o=new No,a=new Y;let l=!1;function c(h){const u=i.position,d=h.p,p=u.distanceTo(d);if(p>h.limit)return!1;if(h.kind==="star")return Math.hypot(u.x,u.z)<(l?6.35:5.71)&&(l||i.rotation.x>.367);if(h.kind==="ball"&&d.x*u.x+d.z*u.z<.095)return!1;o.set(u,r.subVectors(d,u).normalize());const v=o.intersectBox(Cv,a);if(v&&v.distanceTo(u)<p-.14)return!1;const g=d.x-u.x,m=d.z-u.z,y=Math.max(.01,g*g+m*m);for(const x of Rv){const _=((x.x-u.x)*g+(x.z-u.z)*m)/y;if(!(_<0||_>1||u.y+(d.y-u.y)*_>x.top)&&(u.x+g*_-x.x)**2+(u.z+m*_-x.z)**2<x.r**2)return!1}for(let x=1;x<10;x++){const _=a.lerpVectors(u,d,x*.1);if(We(_.x,_.z)>_.y||_.x*_.x+_.z*_.z<(.86*Math.max(0,1-_.y/6))**2)return!1}return!0}function f(h,u,d=!1,p){n.setFromCamera(s.set(h/innerWidth*2-1,1-u/innerHeight*2),i);let v,g=1/0,m=!1;const y=(innerWidth<700?24:15)*2*Math.tan(i.fov*Math.PI/360)/(i.zoom*innerHeight);for(const x of e){if(p&&!p(x))continue;const _=x.p.distanceTo(i.position);if(d&&_>x.limit)continue;const T=a.copy(x.p).project(i);if(Math.abs(T.x)>.996||Math.abs(T.y)>.992||Math.abs(T.z)>1)continue;if(l&&x.kind==="star"){const R=T.x*innerWidth*.5+innerWidth*.5-h,w=-T.y*innerHeight*.5+innerHeight*.5-u,b=innerWidth<740?38:29;if(c(x)&&(d?Math.abs(T.x)<.59&&Math.abs(T.y)<.67:R*R+w*w<b*b))return{hit:x,far:!1}}const M=d?Math.hypot(T.x,T.y)*.68+(x.kind==="sock"?-.3:0):n.ray.distanceToPoint(x.p)/Math.max(x.r,_*y),A=x.kind==="ball"&&x.i>=t.length-4?.12:0;if(!(M>=1||M+_*.014-A>=g)){if(!c(x)){m=!0;continue}g=M+_*.014-A,v=x}}return{hit:v,far:m}}return{find:f,targets:e,sight:c,get shining(){return l},set shining(h){l=h;const u=e.find(d=>d.kind==="star");u.limit=h?8.2:7.7,u.label=h?"轻触星光":"触碰树顶星"}}}function Lv(i,t){const e={value:0},n=new ie(new Qe(1.9,1.04),new Ee({transparent:!0,depthTest:!1,depthWrite:!1,blending:Zn,uniforms:{clock:t,wind:e},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float clock,wind; varying vec2 p;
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
  }`}));n.position.z=-1.02,n.renderOrder=-.5,i.add(n);const s=new Ue,r=[],o=ze(1925);for(let l=0;l<62;l++)r.push(o(),o(),o());s.setAttribute("position",new se(r,3));const a=new Ar(s,new Ee({transparent:!0,depthTest:!1,depthWrite:!1,blending:Zn,uniforms:{clock:t,wind:e},vertexShader:`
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
  }`}));return a.frustumCulled=!1,a.renderOrder=3,i.add(a),(l,c,f,h)=>{e.value+=c?0:l,n.visible=h&&t.value>9,a.visible=!c&&t.value>17.7,s.setDrawRange(0,f?25:62)}}const yo=.44,Ou=1.03,Iv={stars:[[-.268,.083],[-.114,.062],[.005,-.012],[.167,.109],[.145,.011],[-.135,-.107],[-.172,-.046],[.083,.094],[.011,-.055]],brush:[[[-.268,.083],[-.178,.081],[-.114,.062],[-.053,.032],[.005,-.012]],[[-.268,.083],[-.151,.033],[-.082,-.017],[-.038,-.035]],[[-.23,.061],[-.156,.048],[-.083,.017],[-.038,-.026]],[[.005,-.012],[.035,.034],[.083,.094],[.167,.109]],[[.167,.109],[.119,.076],[.091,.035],[.077,.005]],[[.14,.094],[.096,.076],[.061,.024]],[[.005,-.012],[.076,.004],[.12,.022],[.145,.011],[.181,.004]],[[.181,.004],[.14,-.006],[.075,-.038],[.011,-.055],[-.05,-.064],[-.135,-.107]],[[-.038,-.035],[-.078,-.049],[-.172,-.046],[-.093,-.073],[-.135,-.107]]]},Dv={stars:[[-.274,.081],[-.123,.064],[0,-.029],[.126,.068],[.275,.103],[-.083,-.011],[.086,-.006],[0,-.083]],brush:[[[-.274,.081],[-.206,.085],[-.123,.064],[-.053,.021],[0,-.029]],[[-.274,.081],[-.181,.053],[-.083,-.011],[-.024,-.042]],[[-.217,.068],[-.12,.032],[-.058,-.005]],[[0,-.029],[.058,.031],[.126,.068],[.208,.097],[.275,.103]],[[.275,.103],[.211,.075],[.086,-.006],[.024,-.042]],[[.215,.081],[.131,.032],[.063,.001]],[[-.024,-.042],[0,-.083],[.024,-.042]],[[-.037,-.025],[0,-.048],[.037,-.023]]]};function Uv(i,t){const e=[],n=[],s=[],r=[],o=ze(32446),a=48;i.brush.forEach((f,h)=>{const u=new mi(f.map(([d,p])=>new Y(d,p,0)));for(let d=0;d<4;d++){const p=d===0?0:(o()-.5)*.0095,v=d===0?1:.58,g=11.64+.52*h+.082*d;for(let m=0;m<=a;m++){const y=m/a,x=u.getPointAt(y),_=u.getTangentAt(y),T=Math.sin(Math.PI*y)**.52*(.00186+59e-5*o())*(d===0?1:.44),M=p*Math.sin(Math.PI*y)+44e-5*Math.sin(y*27+d*1.71),A=e.length/3;for(const R of[-1,1])e.push(x.x-_.y*(M+T*R),x.y+_.x*(M+T*R),-1),n.push(y,R),r.push(g,v);m&&s.push(A-2,A-1,A,A-1,A+1,A)}}});const l=new Ue;for(const[f,h]of Object.entries({position:e,uv:n,ink:r}))l.setAttribute(f,new se(h,f==="position"?3:2));l.setIndex(s);const c=new ie(l,new Ee({side:He,depthTest:!1,depthWrite:!1,transparent:!0,forceSinglePass:!0,uniforms:{clock:t},vertexShader:`attribute vec2 ink;varying vec4 mark;void main(){
   mark=vec4(uv,ink);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`uniform float clock;varying vec4 mark;
   void main(){
    float f=(clock-mark.z)*.65-mark.x;
    float edge=1.-smoothstep(.36,1.,abs(mark.y));
    float gap=.79+.16*sin(127.*mark.x+mark.z)+.09*cos(43.*mark.x-mark.z);
    float lead=1.-smoothstep(.0,.23,abs(f));
    gl_FragColor=vec4(mix(vec3(1.,.762,.374),vec3(1.,.97,.741),lead+.27*edge),
       clamp((.46+.51*edge)*mark.w*gap*smoothstep(-.08,.025,f)+lead*.27,0.,1.));
   }`}));return c.renderOrder=1,c}function Nv(i,t){const e=t==="B"?Dv:Iv,n=new De,s={value:-1};n.rotation.set(Ou,yo,0,"YXZ"),n.scale.setScalar(97),i.add(n);const r=Uv(e,s),o=new Fo(new Qe,new Ee({uniforms:{clock:s},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`uniform float clock;varying vec2 v;varying float power,primary;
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
   }`}),e.stars.length);e.stars.forEach(([u,d],p)=>o.setMatrixAt(p,new _e().makeTranslation(u,d,-1))),o.frustumCulled=!1,o.renderOrder=2,n.add(r,o);const a=new ie(new Qe(2,2),new Ee({uniforms:{clock:s},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform float clock;void main(){
   float a=smoothstep(7.,15.,clock)*(.41+.23*(1.-v.y));
   gl_FragColor=vec4(.02,.052,.148,a);
  }`}));a.frustumCulled=!1,a.renderOrder=-1,n.add(a);const l=new Qe(1,1,24,1),c=[];for(let u=0;u<l.attributes.position.count;u++){const d=l.attributes.uv.getX(u);c.push(.86*d*d,.78*d*d,.63*d)}l.setAttribute("color",new se(c,3));const f=[0,1].map(()=>{const u=new ie(l,new oi({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zn}));return u.rotation.z=Math.PI+.51,u.renderOrder=0,n.add(u),u}),h=Lv(n,s);return(u,d,p,v,g)=>{s.value=u,h(d,p,v,g),r.visible=u>11,a.visible=u>=7,f.forEach((m,y)=>{const x=(u-[13.4,17.62][y])/1.8;m.visible=x>0&&x<1,m.visible&&(m.position.set(.458-.882*x,.289-.21*y-.49*x,-.961),m.scale.set(.144,.00145,1),m.material.opacity=.83*Math.sin(x*Math.PI))})}}const fr={angle:0,zoom:0,tilt:0,slide:0},Fv=Object.keys(fr),Be=$t.clamp,Ih=i=>i*i*(3-2*i),ns=(i,t)=>1.64+(We(i-.57,t)+We(i+.57,t)+We(i,t-.57)+We(i,t+.57))*.25,Dh=i=>i===6?6:i<6?i:i===14?4:i===15?0:i>=9?i-8:0;class kv{constructor(t){this.canvas=t,tv(()=>this.stop()),t.tabIndex=0,mr(t,"aria-label","拖动环绕或抬头，滚轮或双指缩放。方向键转动，WASD 漫步，按住 Shift 快走，Home 回广场，回车触碰画面中心的物件。"),t.onpointerdown=n=>{if(this.locked||n.button!==0||this.fingers.size>=2||!Nu(t,n.pointerId))return;this.touching=n.pointerType==="touch",this.fingers.set(n.pointerId,new gt(n.clientX,n.clientY)),this.singleDrag=this.fingers.size===1,this.lookDrag.set(0,0),this.tap=this.fingers.size===1&&!this.stick.lengthSq()?new gt(n.clientX,n.clientY):null,this.touchSlop=this.touching?5:2.5,this.fling.set(0,0),this.lastMove=n.timeStamp;const[s,r]=this.fingers.values();this.gap=r?s.distanceTo(r):0},t.onpointermove=n=>{const s=this.fingers.get(n.pointerId);if(!s||this.locked)return;const r=n.clientX-s.x,o=n.clientY-s.y;if(!(this.tap&&Math.hypot(r,o)<this.touchSlop)){if(this.tap=null,this.interrupt(),s.set(n.clientX,n.clientY),this.fingers.size>1){const[a,l]=this.fingers.values(),c=a.distanceTo(l);this.gap>12&&c>12&&this.zoom(Be(Math.log(c/this.gap),-.5,.5)*(this.optics.active?.67:this.photograph?.8:1.08)),this.gap=c,this.fling.set(0,0)}else{const a=this.sensitivity/this.camera.zoom,l=this.optics.active?84e-5:this.photograph?.00114:this.walking?.00183:.00158,c=Be(400/Math.min(t.clientWidth,t.clientHeight),.66,1.08),f=r*(this.reverseX?-1:1)*a*(this.touching?l*c:-Be((this.walking?1.86:1.48)/t.clientWidth,54e-5,.0031)),h=o*(this.reverseY?-1:1)*a*(this.touching?l*c*.79:Be(1.03/t.clientHeight,63e-5,.0027));this.turn(f,h),this.singleDrag&&(this.lookDrag.x+=f,this.lookDrag.y+=h);const u=Be((n.timeStamp-this.lastMove)*.001,.008,.12);this.fling.lerp(new gt(f/u,h/u).clampLength(0,1.5),1-Math.exp(-u*22))}this.lastMove=n.timeStamp}},t.onpointerup=n=>{if(!this.fingers.has(n.pointerId))return;const s=!this.locked&&!this.stick.lengthSq()&&this.tap&&this.tap.distanceTo(new gt(n.clientX,n.clientY))<this.touchSlop;(this.touching||n.timeStamp-this.lastMove>55||this.fingers.size!==1)&&this.fling.set(0,0),this.fingers.delete(n.pointerId),this.singleDrag&&!this.locked&&this.onLookGesture(this.lookDrag.length()),this.singleDrag=!1,this.lookDrag.set(0,0),this.tap=null,this.gap=0,s&&this.onPick(n.clientX,n.clientY)},t.onpointercancel=()=>this.stop(),t.onlostpointercapture=n=>{this.fingers.has(n.pointerId)&&this.stop()},t.addEventListener("touchstart",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("touchmove",n=>{n.cancelable&&n.preventDefault()},{passive:!1}),t.addEventListener("wheel",n=>{n.ctrlKey||n.metaKey||this.locked||(n.preventDefault(),this.interrupt(),this.zoom(-Be(n.deltaY*(n.deltaMode===1?16:1),-136,136)*94e-5))},{passive:!1}),window.addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey||this.locked||n.target instanceof HTMLInputElement||n.target instanceof HTMLTextAreaElement)return;const s=n.key.toLowerCase();if(!((this.optics.active||this.skyHold)&&!s.startsWith("arrow"))){if(s==="shift"){this.held.add(s);return}if(["w","a","s","d"].includes(s)){if(n.repeat)return;this.walk(),this.held.add(s),n.shiftKey&&this.held.add("shift")}else if(s==="home")this.onHome();else if(s==="enter"&&n.target===t)this.onPick(innerWidth*.5,innerHeight*.5);else if(s.startsWith("arrow")){if(n.repeat)return;this.interrupt(),this.held.add(s);const r=this.walking?-.048:.048;this.turn(s==="arrowleft"?-r:s==="arrowright"?r:0,s==="arrowup"?.052:s==="arrowdown"?-.052:0)}else return;n.preventDefault()}}),window.addEventListener("keyup",n=>this.held.delete(n.key.toLowerCase()));const e=()=>this.stop();window.addEventListener("blur",e),window.addEventListener("pagehide",e),window.addEventListener("pageshow",n=>{n.persisted&&e()}),document.addEventListener("visibilitychange",e)}canvas;optics=new Ev;camera=new Pn(43,1,.06,230);current={...fr};goal={...fr};fingers=new Map;gap=0;tap=null;held=new Set;quick=!1;get pace(){return this.speed.length()*2.73}speed=new gt;fling=new gt;lastMove=0;touchSlop=0;lookDrag=new gt;singleDrag=!1;panKeys=new gt;yaw=0;pitch=0;focus=1;mount;frame(t){this.transition=void 0,this.walking=!0,this.place=t.place,this.yaw=t.yaw,this.pitch=t.pitch,this.focus=1,this.apply(t);const e=this.camera;(e.fov!==t.fov||e.zoom!==1)&&(e.fov=t.fov,e.zoom=1,e.updateProjectionMatrix())}tripod(t){this.mount=t,t&&(this.stop(),this.frame(t(this.camera.aspect)))}transition;place=0;walking=!1;locked=!1;still=!1;stick=new gt;sensitivity=1;reverseX=!1;reverseY=!1;photograph=!1;touching=!1;cancelTap(){this.tap=null,this.fling.set(0,0)}onHome=()=>{};skyHold=!1;onLookGesture=t=>{};onPick=(t,e)=>{};onArrive=()=>{};onControl=()=>{};onStop=()=>{};get traveling(){return!!this.transition}stopStick(){this.stick.set(0,0),this.speed.set(0,0)}stop(){this.held.clear(),this.stopStick(),this.fling.set(0,0),this.panKeys.set(0,0);const t=[...this.fingers.keys()];this.fingers.clear(),this.tap=null,this.gap=0,this.singleDrag=!1,this.lookDrag.set(0,0);for(const e of t)Dl(this.canvas,e);this.onStop()}settle(){this.stop(),this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=this.camera.zoom,Object.assign(this.goal,this.current)}interrupt(){this.transition&&(this.transition=void 0,this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x),this.onControl()}walk(){this.mount=void 0,this.interrupt(),this.walking||(this.walking=!0,this.yaw=this.camera.rotation.y,this.pitch=this.camera.rotation.x,this.focus=1)}turn(t,e){if(this.optics.active)return this.optics.turn(t,e,this.touching);if(this.skyHold){this.yaw=Be(this.yaw+t,yo-.28,yo+.38),this.pitch=Be(this.pitch+e,.42,1.28);return}this.walking?(this.yaw+=t,this.pitch=Be(this.pitch+e,-1.07,1.51)):this.set({angle:this.goal.angle+t,tilt:this.goal.tilt+e})}zoom(t){if(this.optics.active)return this.optics.zoom(t);this.skyHold?this.focus=Be(this.focus+t*.65,.84,1.65):this.walking?this.focus=Be(this.focus+t*.87,1,2.2):this.set({zoom:this.goal.zoom+t})}close(){this.walking?this.focus=this.focus>1.3?1:1.79:this.set({zoom:this.goal.zoom>.72?0:1,tilt:0,slide:0})}get closeUp(){return this.walking?this.focus>1.3:this.goal.zoom>.72}set(t,e=!1){const n=this.goal;Object.assign(n,t),n.angle=Be(n.angle,-1.07,1.07),n.zoom=Be(n.zoom,0,1.18),n.tilt=Be(n.tilt,-.22,1.21),n.slide=Be(n.slide,-1.08,1.08),e&&Object.assign(this.current,n)}squareFov(){const t=this.camera.aspect;return t<.82?Be($t.radToDeg(2*Math.atan(.266/t)),57.5,70):innerHeight<=540?47.5:44.5}resize(t){const e=this.camera,n=e.aspect<.82,s=this.mount?.(t);if(this.mount&&s){const r=s.pitch-this.mount(e.aspect).pitch;this.pitch=Be(this.pitch+r,-1.07,1.51),e.rotation.x=Be(e.rotation.x+r,-1.07,1.51),e.updateMatrixWorld()}if(e.aspect=t,e.fov=s?.fov??(this.walking?t<.82?this.phoneFov():48:this.squareFov()),this.transition&&this.place===0&&(this.transition.to=this.station(0)),n!==t<.82&&this.place===7&&this.walking&&!this.optics.active&&Math.abs(e.position.x)<.04&&Math.abs(e.position.z-(n?6.055:5.12))<.04){const r=this.station(7);this.pitch=r.pitch,this.apply(r)}e.updateProjectionMatrix()}orbit({angle:t,zoom:e,tilt:n,slide:s}){const r=this.camera,o=r.aspect<.82,a=o?Math.max(11.14,2.51/(Math.tan(this.squareFov()*Math.PI/360)*r.aspect)):11.47,l=be(e),c=Math.min(a,21.5,8.96/Math.max(.01,Math.abs(Math.sin(t)))),f=1/((1-l)/c+l/3.69)-Math.max(0,e-1)*3.46,h=s*(1-.58*l)-.194*l*l,u=Math.sin(t),d=Math.cos(t),p=1.94+.55*l+.42*be(1.54-1.7*r.aspect)*(1-l),v=new Y(f*u+d*h,p,f*d-u*h);return(Math.abs(v.x)>4||v.z>12)&&si(v),{p:v,yaw:t,pitch:Math.atan2(3.05+(o?.03:0)*(1-l)-.64*l-p,f)+n}}station(t){if(!t)return this.orbit(fr);if(t===7||t===8){const a=t===7&&this.camera.aspect<.82?6.055:5.12;return{p:new Y(0,ns(0,a),a),yaw:0,pitch:t===7?this.camera.aspect<.82?.131:-.256:.733}}if(t===15){const a=Dr().get("exhibit")==="one",l=a?.65:0,c=a?3.28:5.18;return{p:new Y(l,ns(l,c),c),yaw:a?.026:.019,pitch:a?-.205:.142}}if(t>=9){const a=t===14?new Y(12.13,1.56,6.71):ps[t-9].clone().add(new Y(0,-.24,0)),l=si(new Y(a.x+[.12,-.21,.45,.015,-.14,-.39][t-9],0,a.z+(this.camera.aspect<.8?3.03:2.77)));l.y=ns(l.x,l.z);const c=Math.atan2(a.y-l.y,l.z-a.z);return{p:l,yaw:Math.atan2(l.x-a.x,l.z-a.z),pitch:c+.064}}const e=this.camera.aspect<.82,[n,s,r,o]=[[],[.23,20.36,e?-.211:-.154,-.014],[-9.15,10.83,.145,-.018],[8.69,21.92,.192,.073],e?[10.28,14.19,-.027,.012]:[8.97,13.58,-.194,.038],[-7.47,22.37,e?.042:.111,-.138],[0,24.24,0,.07]][t];return{p:new Y(n,ns(n,s),s),yaw:r,pitch:o}}go(t,e){this.mount=void 0,this.stop();const n=this.camera,s={p:n.position.clone(),yaw:n.rotation.y,pitch:n.rotation.x},r=this.station(t);this.place=t,this.focus=1;const o=new mi(e===0||this.still?[s.p,r.p]:(t===2||t===10?nv:Ns)(s.p,r.p));this.transition={path:o,from:s,to:r,elapsed:0,span:e??Be(1.08+o.getLength()*.165,1.25,5.3)},(e===0||this.still)&&this.finish()}stand(t,e,n){const s=si(this.camera.position.set(t,0,e));s.y=ns(s.x,s.z),this.look(Math.atan2(s.x-n.x,s.z-n.z),Math.atan2(n.y-s.y,Math.hypot(n.x-s.x,n.z-s.z)),!0)}phoneFov(){return this.place===15?Be($t.radToDeg(2*Math.atan(.325/this.camera.aspect)),56,91):this.place===7?Be($t.radToDeg(2*Math.atan(.591/this.camera.aspect)),94,113):56}framePrize(t){if(!this.walking||this.transition)return;const e=this.camera.position,n=Math.atan2(e.x-t.x,e.z-t.z)-this.yaw;this.yaw+=Math.atan2(Math.sin(n),Math.cos(n)),this.pitch=Be(Math.atan2(t.y-e.y,Math.hypot(t.x-e.x,t.z-e.z)),-1.07,1.51);const s=this.camera.aspect<.82;this.pitch-=s?.065:0,this.focus=this.focus>1.56?1:s?1.69:2.12}look(t,e,n=!1){this.walk(),this.yaw=this.camera.rotation.y+Math.atan2(Math.sin(t-this.camera.rotation.y),Math.cos(t-this.camera.rotation.y)),this.pitch=Be(e,-1.07,1.51),n&&this.apply({p:this.camera.position,yaw:this.yaw,pitch:this.pitch})}apply(t){this.camera.position.copy(t.p),this.camera.rotation.set(t.pitch,t.yaw,0,"YXZ"),this.camera.updateMatrixWorld()}finish(){const t=this.transition;t&&(this.transition=void 0,this.walking=this.place!==0,this.set(fr,!0),this.yaw=t.to.yaw,this.pitch=t.to.pitch,this.apply(t.to),this.walking?this.camera.fov=this.camera.aspect<.82?this.phoneFov():48:this.resize(this.camera.aspect),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.onArrive())}ending(t){const e=Ih(be((t-2.26)/9.54)),n=this.camera,s=this.station(0),r=Math.max(43,Math.min(88,$t.radToDeg(2*Math.atan(.357/n.aspect)))),o=$t.lerp(this.squareFov(),r,e);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix()),s.p.y+=3.74*e,s.p.z-=1.6*e,s.pitch=$t.lerp(s.pitch,Ou-Math.atan(.417*Math.tan(r*Math.PI/360)),e),s.yaw=(yo+.061)*e,this.apply(s)}update(t,e){const n=this.camera,s=this.transition;this.still=e;const r=(l,c,f=9.5)=>e||Math.abs(l-c)<21e-5?c:$t.lerp(l,c,1-Math.exp(-t*f));if(!this.locked&&!s){const l=h=>+this.held.has("arrow"+h),c=l("right")-l("left"),f=l("up")-l("down");if(this.panKeys.set(r(this.panKeys.x,c,10),r(this.panKeys.y,f,10)),this.panKeys.lengthSq()&&this.turn(this.panKeys.x*(this.walking?-1:1)*t*.93,this.panKeys.y*t*.72),!this.fingers.size&&this.fling.lengthSq()>4e-4&&!e){const h=Math.exp(-t*15);this.turn(this.fling.x*(1-h)/15,this.fling.y*(1-h)/15),this.fling.multiplyScalar(h)}}if(this.optics.active)return this.optics.update(n,t,e);if(this.skyHold){n.rotation.set(r(n.rotation.x,this.pitch,14),r(n.rotation.y,this.yaw,14),0,"YXZ"),n.zoom=r(n.zoom,this.focus,12),n.fov=Be($t.radToDeg(2*Math.atan(.357/n.aspect)),43,88),n.updateMatrixWorld(),n.updateProjectionMatrix();return}const o=this.mount?n.fov:r(n.fov,(s?this.place!==0:this.walking)?n.aspect<.82?this.phoneFov():48:this.squareFov(),4.8);n.fov!==o&&(n.fov=o,n.updateProjectionMatrix());const a=r(n.zoom,this.focus,this.touching?16:5.4);if(n.zoom!==a&&(n.zoom=a,n.updateProjectionMatrix()),s){const{from:l,to:c,path:f,span:h}=s;if(s.elapsed+=t,e||s.elapsed>=h){this.finish();return}const u=Ih(s.elapsed/h),d=si(f.getPointAt(u),n.position.x,n.position.z),p=c.yaw-l.yaw,v=Math.sin(u*Math.PI)*be(f.getLength()/3);d.y=$t.lerp(l.p.y,c.p.y,u)*(1-v)+(ns(d.x,d.z)+.37)*v,this.apply({p:d,yaw:l.yaw+Math.atan2(Math.sin(p),Math.cos(p))*u,pitch:$t.lerp(l.pitch,c.pitch,u)+v*.028})}else if(this.walking){const l=y=>+(!this.locked&&this.held.has(y)),c=new gt(l("d")-l("a"),l("w")-l("s")).add(this.stick).clampLength(0,1);(l("shift")||this.quick&&this.stick.lengthSq())&&c.multiplyScalar(1.7);const f=this.stick.lengthSq()||c.lengthSq()===0?16:7.2;this.speed.set(r(this.speed.x,c.x,f),r(this.speed.y,c.y,f));const h=this.yaw-n.rotation.y,u=this.touching?this.fingers.size?17:24:9.5,d=r(n.rotation.y,n.rotation.y+Math.atan2(Math.sin(h),Math.cos(h)),u),p=r(n.rotation.x,this.pitch,u),v=Math.cos(d),g=Math.sin(d),m=n.position;if(this.speed.lengthSq()>0){const y=m.x,x=m.z;m.x+=(this.speed.x*v-this.speed.y*g)*t*2.73,m.z-=(this.speed.x*g+this.speed.y*v)*t*2.73;const _=m.x,T=m.z;si(m,y,x),m.x===y&&m.z===x&&this.speed.set(0,0);const M=m.x-_,A=m.z-T;this.speed.lengthSq()&&M*M+A*A>1e-10&&t>0&&(this.speed.x+=(M*v-A*g)/(t*2.73),this.speed.y+=(-M*g-A*v)/(t*2.73),this.speed.clampLength(0,1.7))}this.mount||(m.y=r(m.y,ns(m.x,m.z),4.3)),this.apply({p:m,yaw:d,pitch:p})}else{for(const l of Fv)this.current[l]=r(this.current[l],this.goal[l],this.touching?18:l==="zoom"?5.6:7.8);this.apply(this.orbit(this.current))}}}const zv="致每一位途经冬夜的人",Ov=`见字如晤。

我想送你一场雪，一片星空，还有一棵永远为来客亮着灯的圣诞树。

于是，便有了这个小小的世界。

也许这一年，你有过许多值得珍藏的瞬间，也有一些没能如愿的故事。

有人相逢，有人告别；有些愿望实现了，有些仍在等待春天。

但至少在今夜，不必急着赶路。

你可以去森林里听风，去山丘上看星星，也可以在圣诞树下，为自己许一个小小的愿望。

或者什么也不做，只是安静地看一场我为你下的雪。

愿我们在漫长的岁月里，依然保有对世界的好奇、对美好的期待，以及重新出发的勇气。

愿远方有星光，归途有灯火。

谢谢你来过我的冬夜。`,Bv="L",Ca={title:zv,text:Ov,sender:Bv},Hv={title:"To everyone passing through this winter night",text:`Reading these words, imagine us sitting face to face.

I wanted to give you a snowfall, a sky full of stars, and a Christmas tree that always keeps a light on for visitors.

And so this little world came to be.

Perhaps this year gave you moments you’ll treasure, and stories that didn’t quite turn out as you’d hoped.

Some people met. Others said goodbye. Some wishes came true, and some are still waiting for spring.

Tonight, at least, there’s no need to hurry.

Listen to the wind in the woods. Watch the stars from the hill. Or stand beneath the Christmas tree and make a little wish of your own.

You could also do nothing at all, and simply watch the snow I made fall for you.

May the years leave us curious about the world, hopeful for the good that lies ahead, and brave enough to begin again.

May there be stars in the distance and lights on the road home.

Thank you for spending a little of your night in mine.`};let Nl;za(()=>{Nl&&Bu(Nl)});function Bu(i,t="",e=!1){const n=!e&&i.title===Ca.title&&i.text===Ca.text&&i.sender===Ca.sender;Nl=n?i:void 0;const s=n&&Hs()?{...i,...Hv}:i,r=l=>document.getElementById(l),o=[];for(const[l,c]of s.text.split(/\n{2,}/).entries()){l&&o.push(document.createTextNode(`

`));const f=document.createElement("span");f.textContent=c,o.push(f)}const a=r("dear");if(a.textContent=s.title||(Hs()?"Dear visitor,":"致来访的你，"),s.title==="致每一位途经冬夜的人"){const l=document.createElement("span");l.textContent=s.title.slice(4),a.replaceChildren(s.title.slice(0,4),l)}r("bodyText").replaceChildren(...o),r("valediction").textContent=s.closing||"",r("byline").textContent=s.sender,r("seal").textContent=t}var Vv={text:`见字如晤。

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

December, 2026`};function cc(i){return location.pathname+"?quality="+i+(new URLSearchParams(location.hash.slice(1)).has("winter")?"":location.hash)}function Hu(i,t,e){const n=document.querySelector("#mail");Bu(Vv),document.getElementById("personalView").hidden=!1,n.onclose=e,document.getElementById("fold").onclick=()=>{n.close(),e()};const s=async()=>{n.open||n.showModal(),n.scrollTop=0,e()};return{local:!0,show:s,receive:s,hasLink:()=>!1,hasLetter:()=>!1,hasPublic:()=>!1}}const Gv="/p8c1-preview/assets/noel.mp3",Wv="/p8c1-preview/assets/light.mp3",Xv="/p8c1-preview/assets/sleigh.mp3",qv="/p8c1-preview/assets/time.mp3",Yv="/p8c1-preview/assets/home.mp3",hc={noel:Gv,carol:Wv,sleigh:Xv,time:qv,home:Yv},Fl=Dr().get("encore"),Mi=Fl==="time"||Fl==="home",cs=Fl==="home"?"home":"time",un={first:9,ink:11.64,crest:cs==="home"?20.52:19.98,get name(){return this.crest+.95},get wish(){return this.name+4.2},end:39};function jv(i){if(i<un.ink)return i;const t=17.59;return i>=un.crest?t+i-un.crest:un.ink+(i-un.ink)*(t-un.ink)/(un.crest-un.ink)}const dr=.26;function Zv(i){const t=Math.round(i.sampleRate*dr);for(let e=0;e<i.numberOfChannels;e++){const n=i.getChannelData(e);for(let s=0;s<t;s++){const r=s*Math.PI/(2*(t-1)),o=n.length-t+s;n[o]=n[o]*Math.cos(r)+n[s]*Math.sin(r)}}}function Jv(i){let t;try{t=new BroadcastChannel("winter.preview.L.playback"),t.onmessage=e=>{e.data==="listen"&&i()}}catch{}return()=>t?.postMessage("listen")}class Ir extends Error{constructor(t){super(t),this.reason=t}reason}async function Uh(i,t){const e=new AbortController,n=window.setTimeout(()=>e.abort(),8500);try{const s=await fetch(hc[i],{signal:e.signal,cache:t?"reload":"default"});if(!s.ok)throw Error("HTTP");const r=await s.arrayBuffer();if(!r.byteLength)throw Error("empty response");return r}catch{throw new Ir("network")}finally{clearTimeout(n)}}async function Kv(i,t){let e=0;try{return await Promise.race([i.decodeAudioData(t),new Promise((n,s)=>{e=window.setTimeout(()=>s(new Ir("decode")),4500)})])}catch{throw new Ir("decode")}finally{clearTimeout(e)}}class $v{constructor(t){this.changed=t}changed;buffers=new Map;pending=new Set;failed=new Map;prepared;prepare(t){this.prepared?.clip===t||this.buffers.has(t)||this.pending.has(t)||this.failed.has(t)||(this.prepared={clip:t,bytes:Uh(t,!1).catch(()=>null)})}async load(t,e,n=!1){if(this.buffers.has(e)||this.failed.has(e)||this.pending.has(e))return;const s=this.prepared?.clip===e?this.prepared:void 0;s&&(this.prepared=void 0),this.pending.add(e),this.changed();for(let r=0;r<2;r++)try{let o;if(!r&&!n&&s){const l=await s.bytes;if(!l)throw new Ir("network");o=l}else o=await Uh(e,n||r>0);const a=await Kv(t,o);e==="carol"&&Zv(a),this.buffers.set(e,a),this.failed.delete(e);break}catch(o){if(r===1||t.state==="closed"){this.failed.set(e,o instanceof Ir?o.reason:"decode");break}await new Promise(a=>window.setTimeout(a,330))}this.pending.delete(e),this.changed()}}class Qv{constructor(t,e,n){this.ctx=t,this.changed=n;const s=this.media;s.preload="none",this.gain=t.createGain(),this.gain.gain.value=0,t.createMediaElementSource(s).connect(this.gain).connect(e),s.addEventListener("loadedmetadata",()=>{this.seek(),this.note("metadata")}),s.addEventListener("progress",()=>{const r=this.session;if(!r||!s.buffered.length)return;const o=s.buffered.end(s.buffered.length-1);o>r.buffered+.02&&(r.buffered=o,r.touched=performance.now())}),s.addEventListener("timeupdate",()=>{const r=this.session;r&&s.currentTime!==r.lastTime&&(r.lastTime=s.currentTime,r.touched=performance.now())}),s.addEventListener("waiting",()=>{this.session&&!this.dormant&&!this.failure&&!this.media.paused&&(this.envelope(0,.018),this.status("waiting"))}),s.addEventListener("playing",()=>{const r=this.session;if(!r||this.dormant){s.pause();return}s.paused||s.seeking||s.readyState<2||(!r.started&&s.duration&&Math.abs(s.currentTime-this.target(r))>.35&&this.align(),r.started=!0,r.touched=performance.now(),this.status("playing"))}),s.addEventListener("error",()=>{const r=s.error?.code;r&&this.session&&!this.dormant&&this.fail(r===3?"decode":r===2?"network":"output","media "+r)}),s.addEventListener("ended",()=>{s.ended&&this.end()})}ctx;changed;media=new Audio;gain;session;seeking=!1;targetLevel=0;low=!1;checked=0;runway=0;ticket=0;timer=0;retryTimer=0;dormant=!1;stage="idle";trace=[];failure;loading=!1;onEnd=t=>{};note(t){const e=this.session?.cue.url.split("/").at(-1)??"—";this.trace.push(Math.round(performance.now())+" "+e+" "+t),this.trace.length>14&&this.trace.shift()}status(t,e){t===this.stage&&e===this.failure||(this.stage=t,this.failure=e,this.loading=["request","waiting","retry"].includes(t),this.note(t+(e?" "+e:"")),this.changed())}get cue(){return this.session?.cue}get position(){return this.media.currentTime}get remaining(){return Number.isFinite(this.media.duration)?Math.max(0,this.media.duration-this.position):1/0}prime(){if(this.session||this.dormant||this.media.hasAttribute("src"))return;const t=atob("UklGRiQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQABAAA=");this.media.src="data:audio/wav;base64,"+btoa(t+"".repeat(256)),this.media.play().catch(()=>{})}get playing(){return!this.dormant&&!this.media.paused&&this.stage==="playing"}align(){this.seeking=!0,this.seek()}get diagnostic(){const t=this.media;return[this.stage+" · buffer "+this.ahead().toFixed(2)+"s · context "+this.ctx.state+" · media "+t.readyState+"/"+t.networkState,t.error?"MediaError "+t.error.code:"",...this.trace].filter(Boolean).join(`
`)}target(t){const e=t.cue.inPoint+Math.max(0,t.clock());return t.cue.loop&&Number.isFinite(this.media.duration)?e%this.media.duration:e}seek(){if(!this.seeking||!this.session||!Number.isFinite(this.media.duration))return;this.seeking=!1;const t=Math.min(this.target(this.session),Math.max(0,this.media.duration-.03));if(Math.abs(this.media.currentTime-t)>.09)try{this.media.currentTime=t}catch{}}play(){const t=this.media,e=++this.ticket,n=this.session;if(n){n.touched=performance.now(),this.status("request"),clearInterval(this.timer),this.timer=window.setInterval(()=>{this.session!==n||this.dormant||!this.loading||performance.now()-n.touched>1e4&&this.fail("network","no transfer or playback progress")},1e3);try{t.play().catch(s=>{e!==this.ticket||this.dormant||this.fail(s?.name==="NotAllowedError"?"gesture":s?.name==="NotSupportedError"?"output":"network",String(s?.name??"play"))})}catch{this.fail("output","play threw")}}}start(t,e){this.cue!==t&&(this.clear(),this.session={cue:t,clock:e,attempt:0,touched:performance.now(),started:!1,buffered:0,lastTime:-1},this.load())}load(){const t=this.session;if(!t||this.dormant)return;t.touched=performance.now(),t.buffered=0,t.lastTime=-1,t.started=!1,this.checked=0,this.low=!1,this.runway=0,this.seeking=!0,this.media.loop=!!t.cue.loop;const e=new URL(t.cue.url,document.baseURI);t.attempt&&e.searchParams.set("retry","1"),this.media.src=e.href,this.play()}fail(t,e){const n=this.session;if(!n||this.stage==="retry"||this.stage==="failed")return;if(this.note(e),++this.ticket,this.media.pause(),t==="gesture"||n.attempt>=1){clearInterval(this.timer),this.status("failed",t);return}n.attempt++;const s=this.media.currentTime;n.started&&(!Number.isFinite(n.cue.length)||n.cue.loop)&&(n.clock=()=>Math.max(0,s-n.cue.inPoint)),this.status("retry"),this.retryTimer=window.setTimeout(()=>{this.session===n&&this.load()},420)}retry(){const t=this.session;if(t){if(this.failure==="gesture"){this.play();return}this.failure&&(t.attempt=0,this.load())}}ahead(){const t=this.media,e=t.buffered,n=t.currentTime;for(let s=0;s<e.length;s++)if(e.start(s)<=n+.01&&e.end(s)>=n)return e.end(s)-n;return 0}envelope(t,e){t===this.targetLevel||t>0&&Math.abs(t-this.targetLevel)<8e-4||(this.targetLevel=t,this.gain.gain.setTargetAtTime(t,this.ctx.currentTime,e))}level(t){const e=this.ctx.currentTime;if(!this.playing||this.media.seeking||this.media.readyState<2){this.envelope(0,.02);return}if(e>=this.checked){this.checked=e+.06,this.runway=this.ahead();const n=this.media.buffered.length>0&&this.runway<(this.low?.48:.16)&&this.remaining>this.runway+.12&&this.media.readyState<4;n!==this.low&&(this.note(n?"low buffer":"buffer restored"),this.low=n)}this.envelope(this.low?0:t,this.low?.025:.095)}suspend(){this.dormant=!0,this.silence(),++this.ticket,clearTimeout(this.retryTimer),clearInterval(this.timer),this.media.pause()}resume(){if(!(!this.dormant||(this.dormant=!1,!this.session||this.failure))){if(this.stage==="retry"){this.load();return}this.play()}}end(){const t=this.cue;t&&(this.clear(),this.onEnd(t))}silence(){this.targetLevel=0;const t=this.gain.gain;t.cancelScheduledValues(this.ctx.currentTime),t.setValueAtTime(0,this.ctx.currentTime)}clear(){++this.ticket,clearTimeout(this.retryTimer),clearInterval(this.timer),this.session=void 0,this.media.pause(),this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load()),this.silence(),this.status("idle")}}const tx="/p8c1-preview/assets/piano.mp3",ex="/p8c1-preview/assets/waltz.mp3",nx="/p8c1-preview/assets/cello.mp3",ni={forest:{clip:"noel",at:0,inPoint:.97,length:10.6,level:2.48,fade:1.6,tail:2.3},lighting:{clip:"carol",at:0,inPoint:13.14,length:1/0,level:2.52,fade:5.2,tail:0},watch:{clip:"sleigh",at:3.12,inPoint:.24,length:15.75,level:1.02,fade:2.1,tail:2.54},ending:{clip:cs,at:un.first,inPoint:.04,length:29.35,level:cs==="home"?.52:.56,fade:5.7,tail:8.24}},bi=[{...ni.forest,inPoint:.08,length:25.65,fade:1.85,tail:5.8},{clip:"home",at:0,inPoint:.14,length:29.15,level:.34,fade:5.8,tail:6.4}],ix=5.8,Fi={...bi[0],url:hc.noel},wi=[tx,ex,nx].map(i=>({url:i,inPoint:0,length:1/0,fade:1.25,tail:0,level:1})),Ra=i=>{const t=ni[i];return{...t,inPoint:i==="lighting"?0:t.inPoint,url:hc[t.clip],loop:i==="lighting"}},Nh={lighting:Ra("lighting"),watch:Ra("watch"),ending:Ra("ending")},ti=i=>Math.max(0,Math.min(1,i));function is(i,t,e){const n=i.gain,s=i.context.currentTime;if(n.cancelAndHoldAtTime)n.cancelAndHoldAtTime(s);else{const r=n.value;n.cancelScheduledValues(s),n.setValueAtTime(r,s)}n.linearRampToValueAtTime(t,s+e)}class sx{ctx;master;wind;bed;duck;fx;attenuation=1;voice;outgoing=new Set;cursor=ni.lighting.inPoint;soloIn=30+Math.random()*60;overture=!1;arriving=!1;phrase=0;playedPhrase=!1;forestDone=!1;nearTree=!0;airZone=-1;records=new $v(()=>this.onStatus());clock=0;last=-1;scene="air";rest=0;paused=!1;waiting=0;resumePending=!1;resumeAttempt=0;resumeTimer=0;stream;track=Math.floor(Math.random()*wi.length);forestPosition=0;scoreFade=0;transition=0;changeTrack=!1;atPickup=!1;effect;onStatus=()=>{};tree=!0;enabled=!1;level=.42;get state(){return this.ctx?.state??"off"}get needsGesture(){return this.enabled&&!this.paused&&(this.stream?.failure==="gesture"||this.state!=="running"&&!this.resumePending)}get loading(){return this.enabled&&!this.paused&&(this.resumePending||(this.stream?this.stream.loading:!!this.currentClip&&this.records.pending.has(this.currentClip)))}get failure(){if(!(!this.enabled||this.paused)){if(this.stream)return this.stream.failure==="gesture"?void 0:this.stream.failure;if(this.currentClip)return this.records.failed.get(this.currentClip)}}get resting(){return!!this.stream&&this.scene==="air"&&!this.stream.cue&&!this.overture}get diagnostic(){return(this.enabled?this.level?this.paused?"paused":this.resting?"wind · "+Math.ceil(this.soloIn)+"s":this.overture?"intro":this.scene:"volume 0":"muted")+" · tree "+(this.tree?"on":"off")+`
`+(this.stream?.diagnostic??String(this.state))}get unavailable(){return!!this.failure}get currentClip(){if(!(this.scene==="watch"&&this.clock>=ni.watch.at+ni.watch.length)&&!(this.scene==="ending"&&this.clock>=ni.ending.at+ni.ending.length))return this.scene==="forest"||this.scene==="air"?bi[this.phrase].clip:this.scene==="hush"?cs:ni[this.scene].clip}get info(){const t=this.voice,e=this.stream;return{scene:this.scene,playing:e?.playing??!!t,media:e?.cue?.url.split("/").at(-1),mediaPosition:e?.position,tail:[...this.outgoing][0]?.clip??null,tails:this.outgoing.size,soloIn:this.soloIn,offset:t?.offset,clock:this.clock,failed:[...this.records.failed],ready:[...this.records.buffers.keys()],theme:cs,tree:this.tree,enabled:this.enabled,attenuation:this.attenuation,clip:t?.clip??null,wind:this.wind?.gain.value,head:t?t.source.context.currentTime-t.start:null,gain:t?.gain.gain.value,loop:t?.source.loop||!1}}constructor(){document.addEventListener("visibilitychange",()=>this.visibility(document.hidden)),window.addEventListener("pagehide",e=>{e.persisted?this.visibility(!0):this.ctx?.close().catch(()=>{})}),window.addEventListener("pageshow",()=>this.visibility(document.hidden));const t=e=>{e.target instanceof Element&&e.target.closest("#sound,#music")||this.needsGesture&&(this.resume(),this.stream?.failure==="gesture"&&this.stream.retry())};window.addEventListener("pointerup",t,!0),window.addEventListener("touchend",t,{capture:!0,passive:!0}),window.addEventListener("keydown",t,!0)}visibility(t){this.paused=t;const e=this.ctx;t?(this.stream?.suspend(),++this.resumeAttempt,clearTimeout(this.resumeTimer),this.resumePending=!1,e?.state==="running"&&e.suspend().then(()=>{!this.paused&&this.enabled&&this.resume()},()=>{})):this.enabled&&(this.resume(),this.stream?.resume()),this.onStatus()}resume(){const t=this.ctx;if(!t||this.paused||!this.enabled||this.resumePending||t.state==="running")return;const e=++this.resumeAttempt;this.resumePending=!0;const n=()=>{e===this.resumeAttempt&&(clearTimeout(this.resumeTimer),this.resumePending=!1,this.onStatus())};this.resumeTimer=window.setTimeout(n,1400);try{t.resume().then(n,n)}catch{n()}this.onStatus()}prepare(t){}prepareWatch(){this.stream||!this.enabled||!this.ctx||(this.records.failed.delete("sleigh")?this.records.load(this.ctx,"sleigh",!0):this.warm("sleigh"))}retry(){if(this.resume(),this.stream){this.stream.retry();return}const t=this.currentClip;t&&this.records.failed.delete(t)&&this.ctx&&this.records.load(this.ctx,t,!0)}masterBus(){const t=matchMedia("(pointer:coarse)").matches,e=this.ctx=new AudioContext(t?{latencyHint:"balanced"}:void 0);e.addEventListener("statechange",()=>{e.state==="running"&&(clearTimeout(this.resumeTimer),this.resumePending=!1),this.onStatus()});const n=(l,c=1)=>{const f=e.createGain();return f.gain.value=c,f.connect(l),f};{const l=e.createWaveShaper();l.curve=Float32Array.from({length:4097},(c,f)=>{const h=f/2048-1;return Math.abs(h)<=.82?h:Math.sign(h)*(.82+.14*Math.tanh((Math.abs(h)-.82)/.14))}),l.connect(e.destination),this.master=n(l,0)}this.wind=n(this.master,.045),this.duck=n(this.master),this.bed=n(this.duck),this.stream=new Qv(e,this.duck,()=>this.onStatus()),this.stream.onEnd=l=>{if(l===Fi){this.overture=!1,this.onStatus();return}l===wi[this.track]&&(this.forestPosition=0,wi.length>1&&(this.track=(this.track+1+Math.floor(Math.random()*(wi.length-1)))%wi.length),this.soloIn=60+Math.random()*120,this.onStatus())};const s=e.createBuffer(1,e.sampleRate*5,e.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;const o=e.createBufferSource(),a=e.createBiquadFilter();o.buffer=s,o.loop=!0,a.type="lowpass",a.frequency.value=417,o.connect(a),a.connect(this.wind),o.start()}enter(t,e=!0){if(this.stream){if(this.stream.cue||!this.enabled||!this.level)return;this.scene=t&&this.tree?"lighting":"air",this.scoreFade=0,this.overture=this.scene==="air"&&e,this.overture&&wi.length>1&&(this.track=1+Math.floor(Math.random()*(wi.length-1))),this.scene==="lighting"||this.overture?this.stream.start(this.overture?Fi:Nh.lighting,()=>0):this.stream.prime();return}if(t&&this.tree){this.warm("carol");return}this.voice||this.scene==="forest"||(this.arriving=!0,this.soloIn=0,this.warm(bi[this.phrase].clip))}async warm(t){!this.ctx||this.records.buffers.has(t)||this.records.pending.has(t)||this.records.failed.has(t)||(await this.records.load(this.ctx,t),t==="noel"&&this.enabled&&this.tree&&this.records.buffers.has(t)&&this.prepare(!0))}relight(){if(this.stream){this.chime(2);return}this.tree&&this.nearTree&&this.release(this.scene==="forest"?1.65:.16),this.cursor=ni.lighting.inPoint,this.enabled&&this.tree&&(!this.records.buffers.has("carol")&&this.ctx?.state==="running"&&this.chime(2),this.warm("carol"))}carolPosition(t,e,n){const s=t+e;return s<n?s:dr+(s-dr)%(n-dr)}fadeVoice(t,e){const n=t.source.context.currentTime,s=Math.max(0,Math.min(e,t.stopAt-n));s!==0&&(is(t.gain,0,s),t.stopAt=Math.min(t.stopAt,n+s+.025),t.source.stop(t.stopAt))}release(t=.32,e=!1){if(e)for(const n of this.outgoing)this.fadeVoice(n,t);if(this.voice){const n=this.voice,{source:s,clip:r,start:o,offset:a}=n;this.outgoing.add(n),r==="carol"&&(this.cursor=this.carolPosition(a,s.context.currentTime-o+t,s.buffer.duration)),this.fadeVoice(n,t),this.voice=void 0}this.fx&&(is(this.fx,0,Math.min(.48,t)),this.fx=void 0)}play(t,e,n=!1){const s=this.ctx,r=this.records.buffers.get(t.clip),o=t.clip==="carol",a=o?1/0:Math.min(t.length,(r?.duration??0)-t.inPoint);if(!r||this.records.failed.has(t.clip)||e<0||e>a-.16||this.voice||!n&&this.outgoing.size)return!1;const l=s.createBufferSource(),c=s.createGain(),f=s.currentTime,{fade:h,tail:u,level:d}=t;l.buffer=r,l.connect(c);const p=this.scene==="watch"?s.createBiquadFilter():void 0;if(p?(p.type="lowpass",p.frequency.value=3680,p.Q.value=.36,c.connect(p),p.connect(this.duck)):c.connect(o?this.bed:this.duck),c.gain.setValueAtTime(0,f),o)l.loop=!0,l.loopStart=dr,l.loopEnd=r.duration,c.gain.linearRampToValueAtTime(d*.61,f+.49),c.gain.linearRampToValueAtTime(d,f+h);else{const y=x=>d*Math.min(ti(x/h),ti((a-x)/u));for(const x of[e+.09,h,a-u,a])x>=e+.09&&c.gain.linearRampToValueAtTime(y(x),f+x-e)}const v=o?this.cursor:t.inPoint+e,g=o?1/0:f+a-e,m={source:l,gain:c,clip:t.clip,offset:v,start:f-(o?0:e),stopAt:g};l.onended=()=>{l.disconnect(),c.disconnect(),p?.disconnect(),this.voice===m&&(this.voice=void 0),this.outgoing.delete(m)};try{l.start(f,v),o||l.stop(g)}catch{return l.disconnect(),c.disconnect(),p?.disconnect(),this.records.failed.set(t.clip,"output"),this.onStatus(),!1}return this.voice=m,!0}forest(){bi[this.phrase];const t=bi[this.phrase+1];if(this.voice){const n=this.ctx.currentTime,s=this.voice.stopAt-n;this.clock=n-this.voice.start,t&&s<15&&this.warm(t.clip),t&&s<=ix&&s>.17&&this.records.buffers.has(t.clip)&&(this.release(s),this.phrase++,this.clock=0,this.playedPhrase=this.play({...t,fade:s},0,!0));return}if(this.playedPhrase){if(!t){this.forestDone=!0;return}this.phrase++,this.playedPhrase=!1,this.clock=0}const e=bi[this.phrase];this.records.failed.has(e.clip)&&this.phrase===0&&(this.phrase=1,this.onStatus()),this.warm(bi[this.phrase].clip),this.playedPhrase=this.play(bi[this.phrase],0)}ping(t,e,n,s=0){const r=this.ctx,o=r.currentTime+s;this.fx||(this.fx=r.createGain(),this.fx.connect(this.master));const a=this.fx;for(const l of[1,2.016,3.87]){const c=r.createOscillator(),f=r.createGain();c.frequency.value=t*l,f.gain.setValueAtTime(1e-5,o),f.gain.exponentialRampToValueAtTime(e/l**2.3,o+.021),f.gain.exponentialRampToValueAtTime(1e-5,o+n/Math.sqrt(l)),c.connect(f),f.connect(a),c.start(o),c.stop(o+n+.05),c.onended=()=>{c.disconnect(),f.disconnect()}}}gather(){!this.enabled||this.ctx?.state!=="running"||this.paused||(this.rest=this.ctx.currentTime+1.9,this.ping(587.33,.016,3.6),this.ping(880,.011,3.25,.31),this.ping(1174.66,.007,3.9,.89),this.ping(1760,.0034,2.84,1.48))}chime(t,e=!1){if(this.stream&&this.enabled&&!this.paused&&this.ctx?.state!=="running"){this.effect={id:t,gift:e,until:performance.now()+1100},this.resume();return}if(!this.enabled||this.ctx?.state!=="running"||this.scene==="ending"||this.scene==="hush"||this.scene==="watch"||this.ctx.currentTime<this.rest)return;const n=this.ctx,s=n.currentTime;this.rest=s+.21,this.fx&&(is(this.fx,0,.05),this.fx=void 0),is(this.duck,.45,.09),this.duck.gain.linearRampToValueAtTime(1,s+1.62);const r=[392,440,523.25,587.33,659.26,784,329.63][t%7];this.ping(r,e?.037:.032,1.72),e&&this.ping(r*1.5,.025,2.12,.56)}tick(t,e,n,s,r,o,a,l,c){if(this.paused)return;if(this.stream){this.tickProgressive(this.stream,t,e,n,s,r,o,a,l,c);return}const f=this.enabled&&this.ctx?.state==="running";this.nearTree=o<(this.nearTree?19:15);const h=r&&this.tree&&this.nearTree,u=!t&&!h&&f&&this.level>0;u&&a&&this.scene!=="forest"&&(this.soloIn=Math.max(0,this.soloIn-n)),(t||h||!this.enabled)&&(this.arriving=!1);const d=u&&(this.scene==="forest"?!this.forestDone:(a||this.arriving)&&this.soloIn===0),p=t??(h?"lighting":d?"forest":"air"),v=this.currentClip,g=p!==this.scene||!!t&&e<this.clock-.1;if(g&&(this.scene==="forest"&&(this.soloIn=26+Math.random()*12),p==="forest"&&(this.phrase=0,this.playedPhrase=!1,this.forestDone=!1),p==="air"&&["ending","hush","watch"].includes(this.scene)&&(this.soloIn=Math.max(14,this.soloIn)),this.release(p==="hush"||p==="ending"?4.65:p==="watch"?2.1:p==="lighting"?1.65:1.2,!0),this.scene=p,this.last=-1,this.clock=0,this.onStatus(),this.ctx&&is(this.duck,1,.35)),p==="forest"?this.arriving=!1:this.clock=e,!g&&v!==this.currentClip&&this.onStatus(),!f||!this.ctx)return;const m=this.clock,y=p==="ending"||p==="hush",x=l<5?0:o>17?2:1,T=(y?.021:p==="watch"?.014:[.029,.045,.054][x])*(c>.5&&a?1.06:1);if((g||this.last===-1||this.airZone!==T)&&(is(this.wind,T,y?5.6:1.5),this.airZone=T),p==="air"||p==="hush"){p==="hush"?this.warm(cs):u&&a&&this.soloIn<3&&this.warm(bi[0].clip),this.last=m;return}if(p==="lighting"){const A=ti((o-5)/14),R=1-.94*A*A*(3-2*A);(g||this.last===-1||Math.abs(this.attenuation-R)>.012)&&(this.attenuation=R,this.bed.gain.setTargetAtTime(R,this.ctx.currentTime,.23))}if(p==="forest"){this.forest(),this.last=this.clock;return}const M=ni[p];if(s&&(p==="watch"||p==="ending")||m>=M.at+M.length){this.voice&&this.release(.78),this.last=m;return}if(this.warm(M.clip),p==="watch"){const A=Math.floor((m-2.64)/.63);if(A>=0&&A<25&&this.last<2.64+A*.63&&m-(2.64+A*.63)<.13){const R=.005*Math.sin(Math.PI*(A+1)/26);this.ping(A%2?2215:1976,R,.42),this.ping(2877,R*.36,.27,.046)}}this.play(M,m-M.at),this.last=m}tickProgressive(t,e,n,s,r,o,a,l,c,f){if(!this.enabled)return;const h=this.ctx,u=h.currentTime;this.nearTree=a<(this.nearTree?19:15);const d=o&&this.tree&&this.nearTree;!e&&!d&&this.scene!=="air"&&this.scene!=="forest"&&(this.soloIn=Math.max(this.soloIn,16+Math.random()*14)),!e&&!d&&l&&!this.overture&&u>=this.transition&&h.state==="running"&&this.level>0&&(this.soloIn=Math.max(0,this.soloIn-s));const p=e??(d?"lighting":this.soloIn===0?"forest":"air");if((p!==this.scene||e&&this.last>n+.1)&&(this.scene==="forest"&&t.cue===wi[this.track]&&(this.forestPosition=t.position,this.soloIn=16+Math.random()*14),this.overture=!1,this.scene=p,this.changeTrack=!0,this.atPickup=!1,this.transition=u+(t.cue&&t.playing?p==="ending"||p==="hush"?2.8:p==="watch"?1.1:.82:0),this.scoreFade=0,this.last=-1,this.onStatus()),h.state==="running"&&this.effect){const R=this.effect;this.effect=void 0,R.until>performance.now()&&this.chime(R.id,R.gift)}const g=c<5?0:a>17?2:1,m=(p==="watch"?.014:p==="ending"||p==="hush"?.021:[.029,.045,.054][g])*(f>.5&&l?1.06:1);if(this.airZone!==m&&(this.wind.gain.setTargetAtTime(m,u,.55),this.airZone=m),p==="watch"&&!r&&h.state==="running"){const R=Math.floor((n-2.64)/.63);if(R>=0&&R<25&&this.last<2.64+R*.63&&n-(2.64+R*.63)<.13){const w=.007*Math.sin(Math.PI*(R+1)/26);this.ping(R%2?2215:1976,w,.47),this.ping(2877,w*.36,.31,.046)}}if(this.last=n,u<this.transition){t.level(0);return}if(this.changeTrack&&(t.clear(),this.changeTrack=!1),this.overture){const R=t.position-Fi.inPoint;t.level(Fi.level*Math.min(ti(R/Fi.fade),ti((Fi.length-R)/Fi.tail))),R>=Fi.length&&(this.overture=!1,t.clear());return}const y=p==="forest"?wi[this.track]:p==="hush"||p==="air"?void 0:Nh[p];if(!y)return;const x=p==="watch"||p==="ending",_=x?ni[p].at:0;if(x&&(r||n>=_+y.length)){t.cue&&t.clear();return}t.cue||t.start(y,()=>p==="forest"?this.forestPosition:x?Math.max(0,this.last-_):0),t.playing&&(this.scoreFade+=s);const T=x?n-_:this.scoreFade;x&&T>=0&&!this.atPickup&&(t.align(),this.atPickup=!0);const M=ti((a-5)/14);this.attenuation=p==="lighting"?1-.94*M*M*(3-2*M):1;const A=x?Math.min(ti(T/y.fade),ti((y.length-T)/y.tail)):ti(T/(p==="forest"?1.7:y.fade));t.level(y.level*this.attenuation*A*(p==="forest"?ti(t.remaining/1.5):1))}volume(t){this.level=ti(t),this.ctx&&is(this.master,this.enabled?this.level:0,.145)}toggle(){this.ctx||this.masterBus();const t=this.ctx;clearTimeout(this.waiting),this.enabled=!this.enabled,this.enabled?(this.last=-1,this.records.failed.clear(),this.resume(),this.stream?.resume(),this.level>0&&this.stream?.prime()):(++this.resumeAttempt,clearTimeout(this.resumeTimer),this.resumePending=!1,this.stream&&this.stream.level(0),this.release(.115,!0),this.waiting=window.setTimeout(()=>{this.enabled||(this.stream?.suspend(),t.suspend().then(()=>{this.enabled&&!this.paused&&this.resume()},()=>{}))},220)),this.volume(this.level)}}const Q=i=>document.getElementById(i),rn=i=>document.getElementById(i),jt=(i,t)=>Q(i).hidden=!t,ae=(i,t)=>xn(Q(i),t),je=(i,t)=>document.body.classList.toggle(i,t),Pa=i=>be(i)**2*(3-2*be(i)),Fh="winter.preview.L.stockings.v1",La=["亲爱的你","愿你走过最长的夜，也总有一盏灯为你留着。","一位冬夜来客"],ar=["to","message","from"],Ia={handbook:["冬夜漫游指南","A Winter Companion"],travel:["漫游冬夜","The Winter Walk"],options:["冬夜设置","Christmas Nocturne"],collection:["遗落的圣诞袜","The Lost Stockings"],compose:["写一张玻璃信笺","A Winter Wish"]},rx=["愿每一次出发，都有一条闪着星光的小路。","愿门前的铃声，常常捎来好消息。","愿寄向远方的心意，都有人轻轻拆开。"],vn=Dr();function ox(i,t,e,n,s,r,o,a,l){const c=vn.has("review")&&vn.has("gather")&&!Mi,f=vn.has("review")&&vn.has("sky"),h=new sv,u=new sx,d=document.querySelector("dialog"),p=e.camera,g=new URLSearchParams(location.search).get("soundcheck")==="1"?document.createElement("pre"):void 0;if(g){g.setAttribute("aria-label","Audio diagnostics"),g.style.cssText="position:fixed;z-index:20;top:3.5rem;right:.7rem;max-width:92vw;padding:.75rem;background:#10192e;color:#f0dbb1;font:11px/1.45 monospace;pointer-events:none;white-space:pre-wrap",document.body.append(g);const L=()=>{g.textContent=u.diagnostic};window.setInterval(L,650),L()}const m=new wv(p,i),y=matchMedia("(prefers-reduced-motion: reduce)");let x=y.matches,_=!1,T=!1,M="free",A=0,R=0,w=-1,b=-1,P=-1,F=0,W=0,H="",U=-1;const X=!vn.has("review")&&!vn.has("lit")&&!Mi;function G(L){try{return localStorage.getItem("winter.preview.L."+L)}catch{return null}}function V(L,q){try{localStorage.setItem("winter.preview.L."+L,String(q))}catch{}}let tt=-1,rt=100,yt=!1,Dt=vn.has("lit")||X&&G("lamps")==="true";u.tree=G("carol")!=="false";const Zt=Number(G("volume")??42);Number.isFinite(Zt)&&u.volume(Zt/100),rn("volume").value=String(Math.round(u.level*100));let Wt=G("sound")!=="false";const le=Jv(()=>{u.enabled&&Te(!1)});function it(){Q("withSound").ariaPressed=String(Wt),ae("withSound",Wt?"♪ 声音开":"♪ 静音")}it();function et(){Q("light").ariaPressed=String(Dt),ae("light",Dt?"熄灯":"点亮"),Q("carol").ariaPressed=String(u.tree),ae("carol","圣诞树音乐 · "+(u.tree?"开":"关"));const L=typeof AudioContext>"u",q=!u.enabled||!u.level?"":u.needsGesture?"轻触画面恢复声音。":u.loading?Dt&&u.tree?"树下的音乐正在准备…":"声音正在准备…":u.failure==="network"?"音乐未下载完成，轻触音符重试。":u.failure==="decode"?"音乐解码失败，轻触音符重试。":u.failure==="output"?"声音未能播放，轻触音符重试。":"";jt("soundNotice",!!q&&M!=="opening"&&u.level>0),ae("soundNotice",q),Q("sound").ariaPressed=String(u.enabled),ae("sound",L?"无音频":u.enabled?"♪ 聆听":"♪ 静音"),ae("music",L?"无音频":u.enabled?"静音":"开启声音"),ae("soundStatus",q||(L?"当前浏览器无法播放声音。":u.enabled?u.level===0?"音量已调至零。":u.resting?"此刻只有风声，漫游音乐会稍后响起。":Dt?u.tree?"树下的乐声随脚步渐近、渐远。":"灯火依旧。回到雪地后，风声与乐声会自然交替。":"走进风里，钢琴与弦乐会交替响起。":"声音已关闭，灯光可以独立点亮。"))}u.onStatus=et,et(),Wt&&typeof AudioContext<"u"&&!c&&!Mi&&u.level>0&&u.prepare(Dt),Q("light").onclick=()=>{M==="free"&&(Dt=!Dt,X&&V("lamps",Dt),rt=Dt?0:100,Dt&&u.relight(),Dt&&u.enabled&&u.level&&!u.tree&&ot("灯已点亮。树下音乐已关闭，可在设置中开启。"),It(),et(),o())};const pt=e.optics;let bt=!0,Lt=0,te="",me=-1;const I=Pv(p,n.beacons),ut=[0,1,4,3,2],at=()=>ut.find(L=>!j.includes(L))??-1;let nt=!1,j=[],xt=0;try{const L=JSON.parse(localStorage.getItem(Fh)??"[]");Array.isArray(L)&&(j=ho.map((q,lt)=>lt).filter(q=>L.includes(q)).sort((q,lt)=>L.indexOf(q)-L.indexOf(lt)))}catch{}c&&(j=[0,1,2,3,4]),h.restore(!c&&j.length===5),!c&&j.length===5&&G("reunion")==="true"&&h.invite(j[4]);const ot=(L,q=2.9)=>{ae("toast",L),jt("toast",!0),xt=q};function wt(){if(!(c||Mi||f))try{localStorage.setItem(Fh,JSON.stringify(j))}catch{ot("无法使用本地存储，本次进度仅保留到关闭页面。")}}function Vt(){ae("byFoot",j.length?"继续探索":"自由探索"),ae("album","圣诞袜 "+j.length+"/5"),r(w,W,j),a(j),o()}Vt();const Ot=()=>{e.locked=m.active||t.active||M!=="free"&&M!=="arrival"&&M!=="tour"&&!e.skyHold||d.open||Q("mail").open||!Q("wish").hidden,e.locked&&e.stop()};if(typeof AudioContext>"u"){for(const L of["music","sound"])Q(L).disabled=!0,ae(L,"无音频");rn("volume").disabled=!0,Q("carol").disabled=!0}let C=0;jt("arrivals",!c&&!Mi),jt("withSound",typeof AudioContext<"u");function S(L){je("quietMail",L),e.still=x=L,Q("reduce").ariaPressed=String(L),Q("tour").disabled=L,mr(Q("tour"),"title",L?"请先在设置中关闭减少动态":""),Q("cinema").disabled=L,Q("byFilm").disabled=L||Q("enter").disabled,mr(Q("byFilm"),"title",L?"请先在设置中关闭减少动态":""),L&&M==="tour"&&Yt(),L&&M==="ending"&&(U=un.end)}S(x),y.onchange=()=>S(y.matches),Q("reduce").onclick=()=>S(!x);function z(){const L=m.active;t.close(),m.close(),L&&e.settle(),Ot(),ae("detail","细看"),jt("note",!1),jt("mailAction",!1),w=b=-1,r(-1,0,j),s(-1,0),W=0,o()}function K(){if(!m.active||x)return z();t.close(),m.collect(),jt("note",!1)}Q("dismiss").onclick=K,Q("detail").onclick=()=>{if(m.item){t.active?(t.close(),m.item.visible=!0,ae("detail","细看")):(t.open(m.item),t.animate(1),m.item.visible=!1,ae("detail","回到雪地")),o();return}const L=I.targets.find(q=>q.kind+q.i===H);L&&e.framePrize(L.p.clone().add(w>=0?new Y(w===2?-.089:0,.713,.74):b>=0?new Y(0,.232,.08):new Y))};let ct="";function $(){const L=ct.split("　·　");Q("note").querySelector("em").textContent=Hs()?["Hope","Memory"].includes(L[0])?"The Lost Stockings · "+L[0]:["The Guiding Star","Bells of Joy","Letters in the Snow"].includes(ct)?"A Christmas Gift":ct:ct}za($);function kt(L,q,lt,Gt=!1){const ue=Q("note");ct=L,$(),xn(ue.querySelector("h2"),q),xn(ue.querySelector("p"),lt),jt("detail",m.active||e.walking&&P>=0),jt("note",!0),jt("reply",Gt)}function Mt(){Q("list").replaceChildren(),ut.forEach((L,q)=>{const[lt,Gt,,ue,Xe]=ho[L],In=document.createElement("button");xn(In,j.includes(L)?"✧　"+lt+" · "+Gt:"◇　线索 "+(q+1));const En=document.createElement("span");xn(En,j.includes(L)?ue:"…"),In.append(En),In.onclick=()=>{me=j.includes(L)?-1:L,ae("clue",j.includes(L)?ho[L][2]:Xe)},Q("list").append(In)}),jt("help",at()>=0||h.flying),me=-1,nt=!1,ae("reset","重置进度"),ae("clue",h.flying?"微光正飞往树顶。望远镜旁的山丘也能看见它们。":j.length===5?"五束微光都落在了最高的枝头。走到树下，抬头看看吧。":"点一行读线索。找到挂在雪地里的袜子，轻触它。")}function At(L){L==="travel"&&Ft.map(),L==="collection"&&Mt(),It();for(const q of Object.keys(Ia))jt(q,L===q);d.classList.toggle("crystal",L==="compose"),ae("heading",Ia[L][0]),ae("sub",Ia[L][1]),d.open||d.showModal(),d.scrollTop=0,Ot()}Q("back").onclick=()=>d.close(),d.onclose=Ot,d.onclick=L=>{if(L.target===d){const q=d.getBoundingClientRect();(L.clientX<q.left||L.clientX>q.right||L.clientY<q.top||L.clientY>q.bottom)&&d.close()}},Q("more").onclick=Q("helpReturn").onclick=()=>At("options"),Q("helpBook").onclick=Q("book").onclick=()=>At("handbook"),Q("album").onclick=()=>At("collection"),Q("map").onclick=()=>At("travel"),Q("reset").onclick=()=>{if(!nt){nt=!0,ae("reset","确认清空五只袜子？");return}l.cancel(),V("reunion",!1),j=[],h.restore(!1),z(),wt(),Vt(),Mt(),H=""};function It(){jt("lesson",!1),Lt=0}const vt=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,St=new Set,Ft=$1(vt,()=>{pe(!0),Xt(7)},()=>{ot("可点右上角「指南」重新查看操作。",4.5)});e.onLookGesture=L=>Ft.look(L),Q("practice").onclick=()=>{d.close(),z(),It(),pe(!0),Ft.start(),Jn()};let Ht="",Et=0;function Ct(L,q){!L||St.has(L)||Lt||xt||!Q("note").hidden||(St.add(L),ae("lesson",q),jt("lesson",!0),Lt=4.9)}function N(){(G("encounter")||C===0)&&St.add("fir"),C===0&&!G("encounter")&&Ft.start()}function ft(L){if(Ft.active||h.flying||l.id>=0||!bn()||Lt||xt||!Q("note").hidden||e.stick.lengthSq())return;const q=ln(),lt=e.place,Gt=q?.kind==="post"?"post":lt===7||q?.kind==="gift"?"gift":lt===15?"glass":q?.kind==="lens"||lt===11?"lens":q?.kind==="sock"?"sock":lt===4?"cabin":lt===0?"fir":"";if(Gt!==Ht){Ht=Gt,Et=0;return}if(!Gt||St.has(Gt)||(Et+=L)<1.13)return;const ue={fir:"点「为我引路」，沿星屑走到树下。",gift:"轻触绿色礼盒，读 L 写给大家的信。",glass:"轻触玻璃信封，写一张可以分享的祝福。",post:"木屋信箱暂未开放寄信。树下绿盒里有 L 的公开信。",cabin:"窗边是寄信处，在线寄信暂未开放。",lens:"点「透过望远镜」，拖动看星星，"+(vt?"双指调焦。":"滚轮调焦。"),sock:"轻触圣诞袜收藏礼物，在「圣诞袜」里重读。"};Ct(Gt,ue[Gt])}function mt(L){L=Dh(L),ae("where",(L===5?"秘密角落":Ta[L]?.[0]??"冬夜序曲")+"　·　L")}const Tt=Q("way");let dt;const ht=Tt.querySelector("span"),Bt=L=>L===15?"玻璃信笺":L===14?"木屋信箱":L>=9?"雪地线索":L===8?"树顶星":L===7?"树下礼盒":Ta[L][0];function Xt(L){M!=="free"||pt.active||_||(d.close(),z(),It(),Jn(),xt=0,jt("toast",!1),e.walk(),l.start(L,p.position,e.station(L).p)||ot("往空地走两步，再试一次引路。"))}function xe(L){const q=l.id>=0&&bn()&&Q("note").hidden;if(Tt.hidden===q&&jt("way",q),!q)return;const lt=l.tick(L,p.position,p.rotation.y);if(lt>=0){jt("way",!1),e.place=lt,mt(e.place),je("gifts",lt===7),Ft.active||ot(lt===3&&h.flying?"回望广场，看五束微光汇入树顶。":lt===8?"抬头，轻触树顶的星光。":lt===7?"到树下了，低头看看礼物。":Bt(lt)+" · 环顾四周，轻触物品。");return}if(l.id<0){ot("移到空地，再选一次目的地。");return}const Gt=l.facing,Xe=(Math.abs(Gt)>1.96?"回身 · ":Gt>.62?"向左 · ":Gt<-.62?"向右 · ":p.rotation.x>.38?"低头 · ":"")+Bt(l.id);dt!==Xe&&(dt=Xe,xn(ht,Xe),mr(Tt,"aria-label",Xe+"，取消引路"))}Tt.onclick=()=>{l.cancel(),jt("way",!1)},e.onHome=()=>Xt(0);function ne(L,q){l.cancel(),xt=0,jt("toast",!1),It(),d.close(),z(),P=-1,n.sway(-1,0),e.go(L,q),mt(L)}Ta.forEach(([L,q],lt)=>{const Gt=document.createElement("button"),ue=document.createElement("span");Gt.id="go"+lt,xn(Gt,L),ue.textContent=lt===5?"✧":q,Gt.append(ue),Gt.onclick=()=>Xt(lt),Q("places").append(Gt)}),Q("home").onclick=()=>Xt(0);for(const[L,q]of[["atFir",7],["atPost",14],["atGlass",15]])Q(L).onclick=()=>Xt(q);function pe(L){bt=L,Q("walk").ariaPressed=String(!L&&M!=="tour"),Q("journey").ariaPressed=String(L&&M!=="tour"),Q("cinema").ariaPressed=String(M==="tour"),ae("hint",vt?"摇杆漫步　·　拖动环顾":L?"旅程　·　拖动环顾　·　E 触碰":"探索　·　WASD 移动　·　Shift 快走　·　E 触碰")}pe(!0);for(const L of["reverseX","reverseY"]){const q=lt=>{e[L]=lt,Q(L).ariaPressed=String(lt)};q(G(L)==="true"),Q(L).onclick=()=>{q(!e[L]),V(L,e[L])}}rn("sensitivity").value=G("sensitivity")??(matchMedia("(pointer:coarse)").matches?"74":"100"),e.sensitivity=+rn("sensitivity").value/100,rn("sensitivity").oninput=()=>{e.sensitivity=+rn("sensitivity").value/100,V("sensitivity",+rn("sensitivity").value)},Q("journey").onclick=()=>{pe(!0),Xt(h.flying?3:j.length===5?8:j.length?at()+9:7)},Q("walk").onclick=()=>{Ft.stop(),l.cancel(),pe(!1),d.close(),e.walk(),ot(vt?"拖动环顾　·　左下摇杆漫步":"拖动环顾　·　WASD 漫步")},Q("guide").onclick=()=>At("collection"),Q("help").onclick=()=>{const L=me>=0?me:at();L>=0?Xt(L+9):h.flying&&Xt(3)},Q("cinema").onclick=()=>{d.close(),Q("tour").click()};let nn=0;function Jn(){nn=0,document.body.classList.contains("atRest")&&je("atRest",!1)}for(const L of["pointerdown","pointermove","keydown","focusin","pageshow","resize"])window.addEventListener(L,Jn,{passive:!0});Q("quick").onclick=()=>{e.quick=!e.quick,Q("quick").ariaPressed=String(e.quick),ae("quick",e.quick?"快走中":"快走")};const Oe=Q("pad");let B=0,st=0,zt=29;function qt(L){e.stick.set((L.clientX-B)/zt,(st-L.clientY)/zt).clampLength(0,1);const q=e.stick.length();if(q>.105){const lt=(q-.105)/.895;e.stick.setLength(lt*(.65+.35*lt))}else e.stick.set(0,0);Oe.firstElementChild.setAttribute("style","transform:translate("+e.stick.x*21+"px,"+-e.stick.y*21+"px)")}let ee,we;function Ze(){const L=ee;ee=we=void 0,e.stopStick(),Oe.firstElementChild.removeAttribute("style"),L!==void 0&&Dl(Oe,L)}e.onStop=Ze,Oe.onpointerdown=L=>{if(e.locked||e.optics.active||ee!==void 0||L.button!==0)return;const q=Oe.getBoundingClientRect();if(B=q.left+q.width/2,st=q.top+q.height/2,zt=L.pointerType==="touch"?Math.min(q.width,q.height)*.382:29,L.pointerType==="touch"&&Math.hypot(B-L.clientX,st-L.clientY)<11&&(B=L.clientX,st=L.clientY),!!Nu(Oe,L.pointerId)){if(e.walk(),e.cancelTap(),e.locked||!Oe.hasPointerCapture(L.pointerId)){Dl(Oe,L.pointerId);return}ee=L.pointerId,qt(L)}},Oe.onpointermove=L=>{L.pointerId===ee&&(e.locked||!Oe.hasPointerCapture(L.pointerId)||L.pointerType==="mouse"&&!(L.buttons&1)?Ze():qt(L))};const Ce=L=>{L.pointerId===ee&&Ze()};for(const L of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(L,Ce,!0);Oe.addEventListener("touchstart",L=>{L.cancelable&&L.preventDefault(),ee!==void 0&&we===void 0&&(we=L.changedTouches[0]?.identifier)},{passive:!1}),Oe.addEventListener("touchmove",L=>{L.cancelable&&L.preventDefault()},{passive:!1});const qe=L=>{ee!==void 0&&Array.from(L.changedTouches).some(q=>q.identifier===we)&&Ze()};window.addEventListener("touchend",qe,{capture:!0,passive:!0}),window.addEventListener("touchcancel",qe,{capture:!0,passive:!0}),window.addEventListener("resize",()=>{ee!==void 0&&Ze()});const Ye=Q("stargaze");function dn(){pt.leave(),tt=-1,Cn=!1,jt("again",!1),jt("stargaze",!1),te="—"}Q("again").onclick=()=>{pt.viewing&&(tt=0,pt.wide=!1,pt.reset(),u.prepareWatch())},Q("align").onclick=()=>pt.reset();function li(){const q=tt>=2.24&&tt<6.58?`听说，在冬夜的第一颗流星下许愿，会遇见意想不到的惊喜。
不妨闭上眼睛，许个愿吧。`:pt.wide?"自由观星　·　拖动望远镜，双指或滚轮调焦":tt<1.91?"拖动观星　·　滚轮或双指调焦":"";Ye.textContent!==Oi(q)&&ae("stargaze",q),Ye.hidden===!!q&&jt("stargaze",!!q)}Q("carol").onclick=()=>{u.tree=!u.tree,V("carol",u.tree),et()};async function Te(L=!0){try{u.enabled||le(),u.toggle(),et(),L&&(Wt=u.enabled,V("sound",Wt),it())}catch{ot("声音暂未启动，请轻触右上角音符。")}finally{et()}}Q("music").onclick=()=>{Te()},Q("sound").onclick=()=>{u.needsGesture||u.unavailable?u.retry():Te()},rn("volume").oninput=()=>{u.volume(+rn("volume").value/100),et()},rn("volume").onchange=()=>V("volume",+rn("volume").value);const $e=Il(location.hash);if(window.addEventListener("hashchange",()=>{const L=Il(location.hash);(L.has("message")||L.has("winter"))&&location.reload()}),$e.has("winter")){for(const L of ar)$e.delete(L);history.replaceState(null,"",location.pathname+location.search)}let E=$e.has("message"),k=!1;function J(L=!1){ar.forEach((q,lt)=>{const Gt=rn(q),ue=L?$e.get(q):null;Gt.dataset.defaulted=String(ue===null),Gt.value=(ue??Oi(La[lt])).slice(0,Gt.maxLength)}),jt("address",!1),ae("copied","")}J(E),za(()=>ar.forEach((L,q)=>{const lt=rn(L);lt.dataset.defaulted==="true"&&(lt.value=Oi(La[q]))}));const Z=Hu(L=>{n.personalise(L),o()},L=>{n.shine(L),o()},Ot),O=(L,q=-1)=>{d.close(),z(),It(),L==="receive"?Z.receive():Z.show()};Q("broadcastLink").onclick=()=>O("receive"),Q("mailAction").onclick=()=>O(b===2?"receive":H==="post0"?"sendNote":"publicTree",n.memorySlot(P));const _t=()=>ar.map((L,q)=>rn(L).value.trim()?rn(L).value:Oi(La[q]));function Rt(){const[L,q,lt]=_t();je("miracle",M==="ending"),je("instant",x||U>=un.wish+2),M==="ending"&&(ae("poem",`愿你有勇气奔赴远方，
也有一盏灯，值得你归来。`),ae("translation",`May you find the courage to fly,
and a light to guide you home.`)),Q("recipient").textContent=L,Q("words").textContent=q,Q("signed").textContent="— "+lt,ae("wishTitle",M==="ending"?"午夜奇迹　·　THE MIDNIGHT MIRACLE":"玻璃信笺　·　A WINTER WISH");const Gt=M==="ending";jt("replay",Gt),jt("linger",Gt),jt("relay",!Gt&&E),jt("editWish",!Gt&&!E),jt("sendGlass",!Gt&&!E),ae("receipt",""),jt("backupURL",!1),jt("wish",!0),jt("film",!1),je("silent",!0),Ot()}function Nt(){E&&(E=!1,J()),z(),jt("wish",!1),je("silent",!1),At("compose")}Q("relay").onclick=Q("letter").onclick=Q("editWish").onclick=Q("reply").onclick=Nt,ae("reply","写玻璃信笺");for(const L of ar)rn(L).oninput=()=>{rn(L).dataset.defaulted="false",jt("address",!1),ae("copied","")};Q("default").onclick=()=>J(),Q("read").onclick=()=>{d.close(),Rt()},Q("sendGlass").onclick=Q("copy").onclick=async()=>{const L=!Q("wish").hidden,q=rn(L?"backupURL":"address"),lt=L?"receipt":"copied";let Gt;try{Gt=Z1(_t())}catch{ae(lt,"请检查字数和表情后再复制。");return}try{await navigator.clipboard.writeText(Gt),ae(lt,(location.origin+"/"===Ll?"已复制":"已复制 · 现有公开站兼容版")+" · 请发完整链接，含 # 后的文字。"),q.hidden=!0}catch{q.value=Gt,q.hidden=!1,q.select(),ae(lt,"长按下方文字，复制整条链接。")}};function Pt(L){je("clear",L),L&&jt("toast",!1)}function Kt(L){jt("postcards",L),Q("spots").setAttribute("aria-expanded",String(L))}Q("spots").onclick=()=>{jt("toast",!1),Kt(Q("postcards").hidden)};let Qt=0;for(const[L,q,lt]of ev){const Gt=document.createElement("button");Gt.id="photo"+q,xn(Gt,L),Gt.onclick=()=>{Kt(!1),jt("toast",!1);const ue=()=>{l.cancel(),Ft.framed(),e.tripod(En=>wh(q,lt,En)),mt(e.place),je("gifts",!1),o()};if(x||!Q("splice").animate||!Q("splice").getAnimations){ue();return}const Xe=Q("splice");clearTimeout(Qt),Xe.getAnimations().forEach(En=>En.cancel()),Xe.hidden=!1,Xe.style.opacity="0";const In=Xe.animate([{opacity:0},{opacity:1,offset:.42},{opacity:1,offset:.58},{opacity:0}],550);Qt=window.setTimeout(()=>{_&&M==="free"&&ue()},270),In.onfinish=()=>{Xe.hidden=!0}},Q("postcards").append(Gt)}function Jt(){clearTimeout(Qt),Q("splice").getAnimations?.().forEach(L=>L.cancel()),jt("splice",!1),Kt(!1),e.tripod()}function ce(L){Ft.camera(L),Jt(),It(),e.photograph=_=L,z(),Pt(!1),je("taking",L),jt("camera",L)}Q("photo").onclick=()=>{ce(!0),Ft.active||ot("按 H 或轻触画面可恢复界面")},Q("leave").onclick=()=>ce(!1),Q("hide").onclick=()=>Pt(!0),Q("still").onclick=()=>{T=!0};function Ae(){T=!1,document.querySelector("canvas").toBlob(L=>{if(!L){ot("保存失败，请稍后重试");return}const q=document.createElement("a");q.href=URL.createObjectURL(L),q.download="Christmas-Nocturne-L.png",q.click(),ot("已请求下载 "+q.download+"，请查看浏览器下载列表"),setTimeout(()=>URL.revokeObjectURL(q.href),1e4)})}function ve(L){L!=="free"&&It(),ae("skip",L==="arrival"?"跳过运镜":"跳过"),M=L,jt("title",L==="opening"),je("opening",L==="opening");const q=!["opening","free"].includes(M);je("playing",q),jt("film",q),jt("camera",!q&&_),et(),Ot()}function Re(){l.cancel(),Ft.stop(),d.close(),ce(!1),P=-1,n.sway(-1,0),ve("opening"),e.go(6,0),o()}Q("returnTitle").onclick=Re,c?(ae("enter","聆听微光　→"),ae("openingLine","五份礼物　·　星光汇聚　·　L")):Mi&&(ae("enter","有声试听　·　归鸟　→"),ae("openingLine",(cs==="home"?"Hiraeth":"There Was A Time")+"　·　Scott Buckley")),Q("withSound").onclick=()=>{Wt=!Wt,V("sound",Wt),it(),!Wt&&u.enabled?Te(!1):Wt&&u.level>0&&u.prepare(Dt)},Q("enter").onclick=()=>Se(0),Q("byFoot").onclick=()=>Se(1),Q("byFilm").onclick=()=>Se(2);function Se(L){if(M==="opening"){if(C=L,c){!u.enabled&&!Q("sound").disabled&&Te(),ve("free"),ne(1,0),e.stand(0,23.7,new Y(0,4.97,0)),pe(!0),j.length===5&&!h.ready&&h.invite(0);return}if(Mi){!u.enabled&&!Q("sound").disabled&&Te(),ge();return}if(Wt&&!Q("sound").disabled&&!u.enabled&&(Te(!1),u.enter(Dt,C!==1)),C===2&&!x){k=E,Q("tour").click();return}C===1&&!G("encounter")&&V("encounter",!0),pe(C===0),ve("arrival"),ne(0,C===1?0:5.9)}}function Yt(){const L=M;e.skyHold&&(e.skyHold=!1,e.photograph=!1,jt("lingerTools",!1),e.stop(),p.zoom=1,p.updateProjectionMatrix()),je("miracle",!1),ve("free"),Pt(!1),jt("wish",!1),je("silent",!1),L==="tour"&&(Jt(),mt(e.place),pe(bt),k&&E&&Rt(),k=!1),L==="arrival"&&(N(),E&&Rt()),L==="arrival"&&Z.local&&Z.hasLink()&&queueMicrotask(()=>{M==="free"&&!Q("mail").hasAttribute("open")&&Z.show()}),(L==="ending"||L==="return")&&(U=-1,n.wave.value=-10,e.go(0,0),o()),Ot()}Q("resume").onclick=Q("exit").onclick=()=>{if(M==="arrival"||M==="tour")return e.walk();Yt()};function Ne(L){R+=L;const q=Q("splice");if(R<0){q.style.opacity=String(Pa(1+R/.32));return}if(R>=hr[A].seconds&&(R-=hr[A++].seconds,A===hr.length)){Yt(),ne(0,0);return}const lt=hr[A].seconds;q.style.opacity=String(1-Pa(Math.min(R,lt-R)/.44)),e.frame(wh(A,R/lt,p.aspect))}Q("tour").onclick=()=>{x||(l.cancel(),Ft.stop(),Jt(),e.stop(),Pt(!1),z(),jt("toast",!1),je("gifts",!1),A=0,R=-.32,ve("tour"),pe(bt),jt("splice",!0),Ne(0))};function ge(){!Mi&&!h.ready||M==="return"||M==="ending"&&Q("wish").hidden||(l.cancel(),Ft.stop(),rt=100,U=-1,d.close(),jt("wish",!1),je("silent",!1),ce(!1),ve("return"),p.position.distanceTo(e.station(0).p)<.02||x?ne(0,0):ne(0,3.73))}Q("linger").onclick=()=>{M!=="ending"||Q("wish").hidden||(e.settle(),e.skyHold=e.photograph=!0,jt("wish",!1),jt("lingerTools",!0),Ot())},Q("saveSky").onclick=()=>{T=!0},Q("veilSky").onclick=()=>Pt(!0),Q("backSky").onclick=Yt,Q("replay").onclick=()=>{M==="ending"&&!Q("wish").hidden&&ge()},Q("skip").onclick=()=>{M==="return"||M==="ending"?(e.finish(),U=un.end):M==="tour"?(Yt(),ne(0,0)):e.finish()},e.onArrive=()=>{mt(e.place),je("gifts",e.place===7),M==="arrival"?(Yt(),C===1&&e.walk()):M==="return"&&(ve("ending"),U=x?un.end:0)},e.onControl=()=>{Lt&&It(),(M==="arrival"||M==="tour")&&Yt(),Q("note").hidden||z()},window.addEventListener("keydown",L=>{if(!(Q("mail").hasAttribute("open")||d.open||L.ctrlKey||L.metaKey||L.altKey)){if(e.skyHold&&L.key.toLowerCase()==="h"){Pt(!document.body.classList.contains("clear"));return}if(pt.active){(L.key==="Escape"||L.key.toLowerCase()==="e"&&!L.repeat)&&dn();return}L.key.toLowerCase()==="e"&&!L.repeat&&M==="free"&&!e.locked&&!_&&(Q("interact").hidden?Q("next").hidden||Q("next").click():Q("interact").click()),L.key==="Escape"&&(document.body.classList.contains("clear")?Pt(!1):M!=="opening"&&(M!=="free"||!Q("wish").hidden)?Q("exit").click():_?ce(!1):Ft.active?Ft.stop():e.traveling?e.walk():K()),!m.active&&!t.active&&L.key.toLowerCase()==="h"&&M==="free"&&Q("wish").hidden&&Pt(!document.body.classList.contains("clear"))}});const ln=()=>{const L=innerWidth/2,q=innerHeight/2;if(e.place===15){const lt=I.find(L,q,!0,Gt=>Gt.kind==="ball"&&Gt.i===n.first+3).hit;if(lt)return lt}if((e.place===7||l.id===7)&&Z.local){const lt=I.find(L,q,!0,Gt=>Gt.kind==="gift"&&Gt.i===2).hit;if(lt)return lt}return I.find(L,q,!0).hit},bn=()=>!pt.active&&!_&&M==="free"&&!e.traveling&&!e.locked;let Fe=7,Cn=!1;function ke(){const L=bn()&&Q("note").hidden&&xt<=0,q=L?ln():void 0;let lt="";const Gt=Dh(e.place),ue=at();L&&l.id<0&&h.flying?(Fe=-3,lt="望向树顶"):L&&l.id<0&&(bt||h.ready)&&!h.flying&&(h.ready?Math.hypot(p.position.x,p.position.z)>5.9?(Fe=8,lt="为我引路 · 树下"):q?.kind!=="star"&&(lt="抬头看星光",Fe=-4):!q&&ue>=0?(Fe=Gt>0&&Gt<=5&&e.place<7&&!j.includes(Gt-1)?8+Gt:!j.length&&Gt===0&&e.place!==7?7:9+ue,lt=Fe===7?"为我引路 · 礼盒":"为我引路 · 线索"):q&&q.kind!=="sock"&&ue>=0&&(Fe=9+ue,lt="为我引路 · 线索")),pt.active&&(lt="放下望远镜");const Xe=q?.kind==="ball"&&q.i===n.first+3?"写玻璃信笺":q?.kind==="post"&&Oh?"查看信箱":q?.kind==="gift"&&q.i===2&&Z.local?"打开绿色礼盒":q?.kind==="ball"&&n.memorySlot(q.i)>=0?"读金色回忆":q?.kind==="star"&&h.flying?"":q?.kind==="sock"&&j.includes(q.i)?"重读留言":q?.label??"",In=I.targets.find(En=>En.kind==="lens");L&&q?.kind==="sock"&&q.i===2&&I.sight(In)&&!h.flying&&(lt="透过望远镜",Fe=-2),Xe+lt!==te&&(te=Xe+lt,ae("interact",Xe),jt("interact",!!Xe),ae("next",lt),jt("next",!!lt))}Q("next").onclick=()=>{if(pt.active)return dn();if(bn()){if(Fe===-2){const L=I.targets.find(q=>q.kind==="lens");I.sight(L)&&pn(L);return}if(Fe===-3&&h.flying){Ze(),e.walk(),e.stop(),e.look(Math.atan2(p.position.x,p.position.z),Math.atan2(5.6-p.position.y,Math.hypot(p.position.x,p.position.z))),e.zoom(-3);return}if(Fe===-4){e.look(Math.atan2(p.position.x,p.position.z),.74);return}Fe>=0&&Xt(Fe)}},Q("interact").onclick=()=>{const L=ln();L&&bn()&&pn(L)},e.onPick=(L,q)=>{if(document.body.classList.contains("clear")){Pt(!1);return}if(!bn())return;It();const{hit:lt,far:Gt}=I.find(L,q);lt?pn(lt):(z(),Gt&&ot(vt?"用左下摇杆走近，或点「漫游」前往。":"按 W 走近，或点「漫游」前往。"))};function pn(L){z(),It(),Ft.pick();const{kind:q,i:lt}=L;if((q==="gift"&&l.id===7||q==="ball"&&l.id===15||q==="post"&&l.id===14)&&l.cancel(),H=q+lt,F=0,q==="star"&&h.ready){ge();return}if(q==="star"&&h.flying){ot("还有几缕微光，在回来的路上。");return}(q==="sock"||q==="gift"||q==="lens")&&(Ze(),e.settle());const Gt=q==="sock"&&j.length===4&&!j.includes(lt);if(q!=="lens"&&!Gt&&u.chime(lt+2,q==="sock"||q==="gift"),n.sway(-1,0),P=-1,q==="post"){kt("Letters to the Winter","寄往冬夜","这里是写信给 L 的地方。在线寄信暂未开放，你可以在树下的绿色礼盒读到 L 的公开信。");return}else if(q==="lens")e.stop(),pt.begin(p),Cn=!0,tt=yt?19:0,yt||u.prepareWatch(),je("telescope",!0),jt("align",!0);else if(q==="sock"){w=lt,m.begin(r.prizes[lt],lt,!1),Ot(),j.includes(lt)||(j.push(lt),(l.id===lt+9||Gt)&&l.cancel(),Gt&&(h.invite(lt),V("reunion",!0)),wt(),Vt());const[ue,Xe,In,En]=ho[lt];kt(lt===0?"Hope　·　The Unfading Light":lt===3?"Memory　·　A Heart in Snow":"The Lost Stockings　·　"+Xe,ue+"　"+En,In)}else if(q==="gift"){b=lt,m.begin(s.prizes[lt],lt,!0),Ot();const ue=lt===2;kt(["The Guiding Star","Bells of Joy","Letters in the Snow"][lt],["一枚引路星","一只报喜铃","一封冬夜来信"][lt],ue&&Z.local?"这封来信，写给每一位走进冬夜的人。":rx[lt],!ue||!1),jt("mailAction",ue),ae("mailAction","阅读公开信")}else if(P=lt,q==="star")kt("North Star","树顶的星星","如果你也想许愿，沿灯光找找五只遗落的圣诞袜。",!0);else if(lt>=n.first){if(lt===n.first&&Z.hasLetter(),lt===n.first+3){if(n.memorySlot(lt)>=0){kt("A Winter Wish","玻璃信笺","写一份可分享的祝福，或读枝头获准公开的回忆。",!0),jt("mailAction",!0),ae("mailAction","读金色回忆");return}Nt();return}if(n.memorySlot(lt)>=0){O("publicTree",n.memorySlot(lt));return}kt("Treasures of the Fir",["封存星光","初雪","平安铃","金色回忆"][lt-n.first],["有人把一颗星星留在了松枝间。","这一片雪，过了冬天也不会融化。","铃声响起时，愿远行的人平安。","玻璃里有一封很小的信。"][lt-n.first])}else ot(["雪松的低音","铃铛的回声","琥珀色和弦","玻璃上的月光"][lt%4]);o()}if(c||Mi)Re();else if(f)ve("free"),e.go(0,0),e.set({tilt:.385},!0);else if(vn.has("review")&&vn.has("exhibit"))ve("free"),e.go(15,0);else if(vn.has("review")&&vn.has("hill"))ve("free"),e.go(11,0);else if(vn.has("square")||vn.has("clean")){const L=vn.has("review")&&document.querySelector('meta[name="winter-demo"]')?vn.get("keepsake"):null;ve("free"),e.go(L==="star"?7:L==="heart"?12:L==="lamp"?9:0,0)}else Re();return{gathering:h,preview(L){!vn.has("review")||j.length!==5||(ve("ending"),U=L,jt("wish",!1),e.finish(),o())},get cleanView(){return _||M!=="free"||!Q("wish").hidden},get visitor(){return Cn&&pt.viewing?tt:-1},get lit(){return Dt},get lighting(){return rt},get filming(){return M==="ending"||M==="return"},get reduced(){return x},get snapshot(){return T},save:Ae,say:ot,get data(){return{phase:M,destination:l.id,waypoints:l.path.map(L=>[L.x,L.z]),pending:h.pending,skyHold:e.skyHold,take:M==="tour"?A:-1,shotTime:R,lit:Dt,gather:h.age,crown:h.ready,visitor:Cn?tt:-1,optical:pt.viewing,focus:pt.magnification,audio:u.info,display:t.info,reveal:m.info,cameraZoom:p.zoom,speed:e.pace,quick:e.quick,wide:pt.wide,angles:pt.angles,opening:W,mode:M==="tour"?"Cinema":bt?"Journey":"Explore",place:e.place,traveling:e.traveling||pt.active&&!pt.viewing,walking:e.walking,found:j.length,lastHit:H,memories:n.memoryCount,finalTime:U,reduced:x,music:u.state,volume:u.level}},tick(L,q){xt>0&&(xt-=L)<=0&&(xt=0,jt("toast",!1)),Lt>0&&(Lt-=L)<=0&&It(),M==="tour"?Ne(L):(M!=="ending"||e.skyHold)&&!m.active&&e.update(L,x),!pt.active&&document.body.classList.contains("telescope")&&(je("telescope",!1),jt("align",!1)),Cn&&pt.viewing&&(x||(tt+=q),tt>=16.5&&(yt=!0),pt.wide=tt>=16.5||x,li());const lt=Cn&&!x&&tt>17.5;Q("again").hidden===lt&&jt("again",lt),h.advance(q,x,M==="free"&&!e.locked&&!pt.active&&Q("note").hidden)&&(c||V("reunion",!1),u.gather(),x||ot("五束微光正飞向树顶。山丘上也看得见。")),I.shining!==h.ready&&(I.shining=h.ready),xe(L),ke(),Ft.update(L,e.pace,M==="free"&&!e.traveling&&!e.locked&&!pt.active&&Q("note").hidden&&!document.body.classList.contains("clear"),_,u.enabled),ft(L),!Ft.active&&l.id<0&&bn()&&!h.flying&&Q("note").hidden&&!Lt&&!xt&&!e.stick.lengthSq()?(nn+=L,nn>=5.8&&!document.body.classList.contains("atRest")&&je("atRest",!0)):Jn(),document.body.classList.contains("walking")!==(e.walking&&!e.traveling)&&je("walking",e.walking&&!e.traveling),m.active&&(W!==1&&!m.leaving&&!t.active&&(F+=L,W=x?1:Pa(F/(b>=0?1.54:1.19)),r(w,W,j),s(b,W)),m.tick(L,x,t.active)&&o(),m.finished&&z());let Gt=0;if(P!==-1){F+=L;const En=x?1:be(F/1.68);n.sway(P,En),Gt=Math.sin(Math.PI*En),En>=1&&(n.sway(-1,0),P=-1),o()}const ue=M==="ending";ue&&(U=Math.min(un.end,U+q),n.wave.value=(U-.35)*1.72,e.skyHold||e.ending(U),!e.skyHold&&U>=un.wish&&Q("wish").hidden&&Rt());const Xe=ue&&U>=un.name&&U<un.wish;Q("birdName").hidden===Xe&&jt("birdName",Xe),rt+=q;const In=ue?"ending":M==="return"?"hush":Cn?"watch":null;return u.tick(In,ue?U:Cn?tt:In?0:rt,q,x,Dt,Math.hypot(p.position.x,p.position.z),(bn()||_||M==="tour")&&!h.flying&&Q("note").hidden,Math.hypot(p.position.x-10.8,p.position.z-4.1),e.pace),{pulse:Gt,t:jv(U)}}}}const on=1185834,ax=2367800,Da=6496042,pr=11768169,Ei=14329184,lx=new oi({vertexColors:!0,transparent:!0,depthWrite:!1,side:He,forceSinglePass:!0});function Bs(i){const t=i.mesh(lx);return t.renderOrder=-2,t}function cx(){const i=new wn;for(const t of[-.77,.52])i.stroke(on,[[t,.17],[t+.09,-.07],[t+.26,-.17]],.036,-.06);return i.stroke(on,[[-1.24,.03],[-.98,-.145],[.92,-.154],[1.4,.06],[1.46,.28],[1.29,.24]],.049,.025),i.stroke(Ei,[[-1.21,.005],[-.96,-.181],[.95,-.183],[1.4,.02],[1.49,.25]],.012,.078),i.oval(4793911,-.81,.68,-.18,.409,.574,.24,.2),i.enamel(on,[[-.89,1.19],[-1.15,1.4],[-.948,1.38],[-.754,1.46],[-.76,1.24]],-.17),i.stroke(Ei,[[-1.05,1.2],[-.82,1.18]],.023,.05),i.oval(Da,-.165,.813,0,.433,.551,.264,-.27),i.oval(3942704,.082,1.39,.046,.246,.238,.19),i.oval(6175538,.322,1.374,.074,.067),i.enamel(Da,[[-.2,1.48],[-.36,1.737],[-.668,1.567],[-.432,1.913],[-.21,1.983],[.035,1.93],[.29,1.516]],.008),i.oval(pr,-.66,1.56,.028,.114),i.oval(pr,.02,1.526,.106,.324,.088,.135,-.056),i.oval(on,.218,1.423,.185,.022),i.enamel(pr,[[-.103,1.345],[.136,1.258],[.342,1.32],[.324,1.05],[.18,.884],[.15,.95],[-.082,.877],[-.14,1.182]],.213),i.stroke(Da,[[-.23,.981],[.093,.773],[.408,.83]],.129,.288),i.oval(pr,.395,.837,.284,.066,.149,.111,.22),i.oval(on,.522,.88,.248,.116,.101,.114),i.enamel(3611435,[[-1.385,1.003],[-.978,.83],[-.492,.464],[.76,.442],[1.22,.747],[1.009,.187],[.73,.03],[-.962,.04]],.348),i.stroke(Ei,[[-1.382,1.027],[-1,.858],[-.51,.507],[.647,.479],[1.24,.75]],.038,.398),i.stroke(Ei,[[-.953,.124],[.685,.103],[.99,.236]],.018,.4),i.star(Ei,-.145,.289,.388,.144,6),i.stroke(on,[[.994,.497],[1.072,1.02],[1.252,.964]],.031,.117),i.oval(hn,1.236,.845,.14,.073,.119,.064),Bs(i)}function hx(i){const t=new wn,e=new De;t.oval(on,0,.32,0,.668,.283,.207,.046),t.oval(on,.491,.517,0,.182,.462,.163,-.47),t.oval(on,.786,.943,0,.241,.177,.152,-.254),t.oval(on,.992,.887,.039,.198,.103,.12,-.219),t.oval(i===2?16166242:on,1.161,.852,.029,.049),t.oval(Ei,.866,.99,.147,.023),t.oval(on,.595,1.051,.03,.145,.056,.068,-.59),t.oval(on,-.661,.409,0,.164,.068,.068,-.66),t.stroke(13145956,[[-.565,.473],[-.32,.56],[.058,.605],[.346,.587]],.011,.14),t.stroke(14921061,[[.711,1.059],[.872,1.092],[1.017,1.007]],.009,.113),t.oval(pr,-.681,.362,.026,.102,.036,.052,-.64);for(const s of[-1,1]){const r=s>0?.493:.18,o=.075*s;t.stroke(on,[[.769,1.055],[.665,1.299],[r,1.502],[r-.081,1.75]],.029,o),t.stroke(on,[[r,1.485],[r-.223,1.551],[r-.33,1.681]],.022,o),t.stroke(11434323,[[.663,1.326],[r-.018,1.512],[r-.094,1.744]],.009,o+.023),t.stroke(on,[[r+.138,1.408],[r+.112,1.63]],.024,o)}t.stroke(Ei,[[.376,.75],[.621,.608],[.727,.593]],.035,.162),t.oval(Ei,.718,.494,.165,.064),e.add(Bs(t));const n=[];for(const s of[-1,1])for(const r of[-1,1]){const o=r>0?on:ax,a=new wn,l=new wn;a.oval(o,0,-.155,0,.087,.259,.071),a.stroke(o,[[0,-.232],[.036,-.433]],.045,0),l.stroke(o,[[.036,.042],[.025,-.22],[.081,-.39]],.037,0),l.oval(o,.113,-.416,0,.08,.049,.051,.37);const c=Bs(a),f=Bs(l);c.position.set(s*.413,.325,r*.104),f.position.y=-.434,e.add(c),c.add(f),n.push({front:s,side:r,thigh:c,shin:f})}return{root:e,run(s){const r=s*Me*1.04-i*1.06;e.position.y=.45+i*.155+.128*Math.sin(r*2-.19),e.rotation.z=.056+.073*Math.sin(r*2+.61);for(const{front:o,side:a,thigh:l,shin:c}of n){const f=r+(a<0?Math.PI:0)+o*1.12;l.rotation.z=o*.48+.766*Math.sin(f),c.rotation.z=-o*(.22+.71*Math.max(0,Math.cos(f)))}}}}function ux(i){const t=new De,e=new De;t.rotation.set(qn.pitch,qn.yaw,0,"YXZ"),t.scale.setScalar(64),i.add(t),t.add(e),t.visible=!1;const n=cx(),s=new wn,r=[0,1,2].map(hx);n.scale.set(.94,.87,.94),n.position.x=-3.12,e.add(n),r.forEach(({root:h},u)=>{h.position.x=-.68+1.94*u,e.add(h)});for(const h of[.011,.083])s.stroke(on,[[-2.604,.913+h],[-1.68,.677+h],[-.17,.986+h],[.784,.882+h],[1.78,1.136+h],[2.724,1.04+h],[3.744,1.31+h]],.013,-.25);e.add(Bs(s));const o=ze(831),a=new wn;for(let h=0;h<39;h++){const u=o();a.oval(h%3?Ei:hn,-4.21-2.96*u,-.02-.54*u+(o()-.5)*(.3+.58*u),-.05,.009+o()*.031*(1-u))}const l=Bs(a);e.add(l);const c=[0,1].map(()=>{const h=new Qe(.063,61e-5,24,1),u=[];for(let p=0;p<h.attributes.uv.count;p++){const v=h.attributes.uv.getX(p)**3;u.push(v,.86*v,.64*v)}h.setAttribute("color",new se(u,3));const d=new ie(h,new oi({vertexColors:!0,transparent:!0,blending:Zn,depthWrite:!1}));return d.renderOrder=-2,d.rotation.z=-.47,t.add(d),d});function f(h,u){if(t.visible=h>=0,!t.visible)return;const d=u?.5:be((h-5.95)/10.55),p=d*.598-.299;e.visible=u||d>0&&d<1,e.scale.setScalar(.0079+.00265*Math.sin(Math.PI*d)),e.position.set(p,-.036+.048*d+.019*Math.sin(d*5.65),-1-.65*p*p),e.rotation.y=-.28*p,e.rotation.z=.064+.146*Math.cos(d*5.65),n.rotation.z=.048*Math.sin(h*2.76),l.position.y=.052*Math.sin(h*3.11),r.forEach(v=>v.run(h)),c.forEach((v,g)=>{const m=(h+19-(g?16.21:1.14))%19/1.48;v.visible=!u&&m<1,v.visible&&(v.position.copy(new Y(-.152+g*.054+.296*m,.113-.153*m,-1.05)),v.material.opacity=.83*Math.sin(m*Math.PI))})}return f}const cn=11848682,kh=1656135,Nn=6830642,Rn=2104625,Wn=14261065,uo=12594483,fx=new Ci,dx=new Yn(1,1),px=new Yn(1,0),mx=new On(1,1,1,9),gx=new On(.07,1,1,8),vx=new Y(0,1,0);class kl{pos=[];tints=[];norm=[];indices=[];glow=[];origin=new Y;add(t,e,n,s,r=new fn,o=0){const a=this.pos.length/3,l=new Y,c=new Y,f=new re(e),{position:h,normal:u}=t.attributes;for(let p=0;p<h.count;p++)l.fromBufferAttribute(h,p).multiply(s).applyQuaternion(r).add(n).add(this.origin),c.fromBufferAttribute(u,p).divide(s).applyQuaternion(r).normalize(),this.pos.push(l.x,l.y,l.z),this.norm.push(c.x,c.y,c.z),this.tints.push(f.r,f.g,f.b),this.glow.push(o);const d=t.index;for(let p=0;p<(d?.count??h.count);p++)this.indices.push(a+(d?d.getX(p):p))}block(t,e,n,s,r,o,a,l=0,c=0,f=0){this.add(fx,t,new Y(e,n,s),new Y(r,o,a),new fn().setFromEuler(new Sn(0,f,l,"YXZ")),c)}oval(t,e,n,s,r,o=r,a=r,l=0,c=0){this.add(r<.066?px:dx,t,new Y(e,n,s),new Y(r,o,a),new fn().setFromAxisAngle(new Y(0,0,1),l),c)}line(t,e,n,s,r=!1,o=0){const a=n.clone().sub(e);this.add(r?gx:mx,t,e.clone().lerp(n,.5),new Y(s,a.length(),s),new fn().setFromUnitVectors(vx,a.normalize()),o)}geometry(){const t=new Ue;for(const[e,n]of Object.entries({position:this.pos,color:this.tints,normal:this.norm,ember:this.glow}))t.setAttribute(e,new se(n,e==="ember"?1:3));return t.setIndex(this.indices),t}}function xx(i){const t=new To({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`attribute float ember;varying float flame;varying vec3 local;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
local=position;flame=ember;`),e.fragmentShader=`varying vec3 local;varying float flame;uniform float paint,aurora;uniform vec3 hue;
`+Hn+e.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 u=local.xy+local.z*vec2(.57,.24);
   u.y+=.023*sin(7.*u.x+u.y);
   float wash=filbert(u*vec2(5.7,34.))+.54*filbert(u*vec2(16.,72.));
   outgoingLight*=vec3(.85,.86,.94)+.67*wash*paint+aurora*hue*.21;
   outgoingLight+=diffuseColor.rgb*flame;
   #include <opaque_fragment>`)},t}function _x(i,t){const e=ze(104),n=xx(t),s=new Xn;let r=new kl;function o(){i.add(new ie(r.geometry(),n)),r=new kl}function a(h,u,d,p=1){r.block(Rn,h,u-.22*p,d,.38*p,.064*p,.38*p),r.block(16033603,h,u,d,.259*p,.395*p,.259*p,0,1.42),r.block(Wn,h,u-.17*p,d,.329*p,.026*p,.329*p);for(const v of[-1,1])r.block(Wn,h+v*.066*p,u,d+.134*p,.012*p,.285*p,.012*p,v*.48,.39);for(const v of[-1,1])for(const g of[-1,1])r.block(Wn,h+.14*v*p,u,d+.14*g*p,.032*p,.42*p,.032*p);r.line(Rn,new Y(h,u+.185*p,d),new Y(h,u+.4*p,d),.33*p,!0),r.oval(cn,h,u+.315*p,d,.2*p,.069*p,.2*p),r.oval(Wn,h,u+.4*p,d,.054*p),s.put(new Y(h,u,d).add(r.origin),new Y(1.85*p,1.85*p,1),new re)}function l(h,u,d,p){for(let v=0;v<34;v++){const g=v*Me/34,m=u+Math.cos(g)*p,y=h+Math.sin(g)*p;r.oval(v%2?kh:2253139,y,m,d,p*.234,p*.38,p*.21,g+.54),v%3===0&&r.oval(v%2?uo:Wn,y,m,d+p*.18,p*.105)}for(const v of[-1,1])r.oval(uo,h+v*p*.24,u-p,d+p*.28,p*.32,p*.174,p*.1,v*.4),r.block(uo,h+v*p*.21,u-p*1.33,d+p*.26,p*.16,p*.68,p*.037,v*.31)}r.origin.set(10.8,.38,4.1);for(let h=0;h<23;h++){const u=.098+h*.188,d=4.22-Math.max(0,u-2.47)*2.18;if(r.block([7223088,7618616,8208688,6172202][h%4],0,u,0,d,.179,3.65),h<13)for(const p of[-1,1])r.line(Nn,new Y(p*2,u,-1.96),new Y(p*2,u,1.97),.117),r.oval(10971202,p*2,u,1.967,.095,.095,.021)}r.block(Rn,0,-.035,0,4.42,.41,3.92),r.block(Nn,0,.09,2.034,1.59,.185,.66),r.block(Rn,0,1.09,1.844,1.076,2,.112);for(let h=-3;h<4;h++)r.block(h%2?1130564:1855569,h*.128,1.09,1.91,.122,1.826,.066);r.oval(Wn,.311,.99,1.997,.074),l(0,1.453,1.99,.226);for(const h of[-1,1]){const u=-h*.738;r.block(Rn,1.213*h,3.235,0,3.43,.235,4.658,u),r.block(cn,1.314*h,3.381,0,3.55,.21,4.77,u),r.block(Nn,1.22*h,3.231,2.356,3.45,.175,.125,u);for(let v=0;v<=23;v++){const g=v*.111,m=4.592-.906*g;r.oval(v%4?cn:10665952,h*g,m,2.338,.128+e()*.091,.084+e()*.108,.172,u),v%3===0&&e(),r.oval(16758840,h*g,m-.31,2.436,.029,.036,.029,0,1.74)}const d=ze(h===1?9807:1064),p=h===1?[[.32,.22,2],[.81,.34,3],[1.64,.21,1],[1.97,.44,4],[2.44,.28,2]]:[[.18,.17,1],[.61,.39,3],[1.09,.24,2],[1.83,.49,3],[2.37,.18,1]];for(const[v,g,m]of p){let y=v;for(let x=0;x<m;x++){x&&(y+=.061+d()*.054);const _=x===0?1:(.25+d()*.42)*Math.exp(-x*.12),T=g*_*(.88+.22*d()),M=.008+.072*T+.006*d(),A=4.592-.906*y,R=2.443+.028*d(),w=new Y(h*y,A-.027,R),b=w.clone().add(new Y(T*(h*.028+d()*.095-.06),-T,.028*T));if(r.oval(11783906,w.x,w.y,w.z,M*1.17,M*.96,M*1.34),r.line(x%2?9812949:10472169,w,b,M,!0),T>.15){const P=w.clone().add(new Y(-M*.33,0,M*.87));r.line(15070198,P,P.clone().lerp(b,.71),M*.147,!0,.12)}}}for(let v=0;v<32;v++)r.oval(cn,h*2.53,2.288,-2.27+v*.145,.161,.126+e()*.085,.217)}r.block(6763054,1.44,3.975,-.92,.52,1.798,.61),r.block(Rn,1.44,4.84,-.92,.682,.16,.728),r.oval(cn,1.4,4.951,-.969,.436,.127,.43);function c(h,u,d){r.block(Rn,h,u,1.866,1.06*d,1.255*d,.142),r.block(16756290,h,u,1.94,.934*d,1.096*d,.053,0,1.09);for(const p of[-1,0,1])r.block(Nn,h+p*.452*d,u,1.987,.054*d,1.155*d,.062),r.block(Nn,h,u+p*.54*d,1.988,.956*d,.066*d,.064);r.block(Nn,h,u-.61*d,1.988,1.244*d,.112,.292);for(let p=-4;p<=4;p++)r.oval(cn,h+p*.124*d,u-.553*d,2.063,.151*d,.068+e()*.045,.108);s.put(new Y(h,u,2.17).add(r.origin),new Y(2.49*d,2.49*d,1),new re)}c(1.26,1.255,1),c(-1.26,1.255,1),c(0,3.138,.63),a(.682,1.84,2.05,.79);for(let h=0;h<27;h++){const u=-2.13+h*.162;Math.abs(u)>.87&&r.oval(cn,u,.084,1.915,.286,.11+e()*.168,.238)}o();for(const[h,[u,d]]of Ho.entries()){const p=We(u,d),v=h===1?1.93:1.13+.28*e();r.origin.set(u,p,d),r.block(Rn,0,v*.5-.24,0,.133,v+.41,.133);for(const g of[.21,v-.36])r.block(Wn,0,g,0,.175,.062,.174);h===1&&(r.block(Nn,-.169,1.5,.114,.733,.105,.11),r.oval(cn,-.22,1.563,.114,.362,.053,.085),l(.015,1.292,.12,.146)),a(0,v,0),r.oval(cn,0,.022,0,.38,.161,.39)}r.origin.set(12.13,.38,6.71),r.block(Nn,0,.48,0,.116,1.13,.142),r.block(9314870,0,1.189,0,.531,.498,.301,0,.235),r.block(Rn,0,1.271,.157,.366,.048,.021),r.block(Wn,0,1.325,.158,.396,.022,.047),r.block(16768147,0,1.103,.16,.179,.108,.019);for(const h of[-1,1])r.line(Nn,new Y(h*.091,1.157,.173),new Y(0,1.087,.173),.008),r.block(5580856,h*.16,1.487,0,.358,.06,.443,-h*.327),r.oval(cn,h*.141,1.532,0,.217,.063,.239,-h*.273);r.oval(cn,0,.055,0,.266,.139,.24);for(let h=0;h<29;h++){const u=-1.4-h*.196,d=20.38+.39*Math.sin(u*1.9)+.08*(h%2);r.origin.set(u,We(u,d),d),r.oval(4610178,0,.01,0,.085,.044,.05)}o();for(const[h,u,d]of oc){r.origin.set(h,We(h,u),u);let p=new Y(0,-.21,0);for(let v=1;v<=12;v++){const g=new Y(p.x+(e()-.52)*.191,d*v/12,p.z+(e()-.52)*.137),m=.135-.0077*v;r.line(9939910,p,g,m);for(let y=0;y<4;y++){const x=p.clone().lerp(g,e());r.oval(3027534,x.x+(e()-.5)*m,x.y,x.z+m*.91,m*.72,.012+e()*.015,m*.22)}if(v>=4){const y=v%2?1:-1,x=g.clone().add(new Y(y*(.58+e()*.84),.51+e()*.44,e()-.53));r.line(6186881,g,x,.051,!0);for(let _=0;_<6;_++){const T=g.clone().lerp(x,_/6);r.line(6518939,T,T.clone().add(new Y(y*e()*.51,e()*.51,.16)),.021,!0),r.oval(cn,T.x,T.y+.038,T.z,.196,.046,.087,y*.494)}}p=g}}o(),r.origin.set(-9.95,We(-9.95,6),6),r.block(Nn,0,.773,0,.131,1.96,.136),r.block(Nn,0,1.467,0,1.83,.138,.58),r.block(9515826,0,1.806,0,.78,.68,.55),r.oval(Rn,0,1.87,.285,.131,.131,.034);for(const h of[-1,1])r.block(Rn,h*.26,2.157,0,.68,.092,.75,-h*.49),r.block(cn,h*.289,2.233,0,.68,.089,.78,-h*.49);r.oval(uo,-.397,1.664,.278,.207,.145,.111,0,.43),r.oval(13578292,-.277,1.793,.297,.101,.101,.101,0,.42),r.oval(Rn,-.253,1.814,.392,.023),r.oval(16774082,-.247,1.822,.41,.008,.008,.008,0,.87);for(let h=0;h<5;h++)r.oval(h%2?9251124:12599859,-.44+h*.021,1.604+h*.018,.374,.113,.026,.021,.24,.23);r.line(Wn,new Y(-.206,1.783,.335),new Y(-.099,1.784,.335),.045,!0),r.oval(Rn,-.582,1.655,.32,.184,.065,.052,.352),a(-.684,1.766,.03,.628),r.oval(cn,0,0,0,.524,.181,.42),o(),r.origin.set(8,We(8,17.65),17.65);for(const h of[-1,0,1])r.line(Nn,new Y(h*.67,-.45,h?.36:-.7),new Y(0,1.49,0),.068);r.line(Wn,new Y(-.761,1.376,.116),new Y(.264,1.376,.116),.043);for(const h of[-1,1])r.line(Wn,new Y(.1*h,1.51,0),new Y(.139*h,1.754,-.171*h),.041);r.oval(Wn,0,1.53,0,.167),a(.68,.526,.45,.91),o(),r.origin.set(-8,.38,17.6);for(let h=0;h<50;h++){const u=(h/49-.5)*4.64,d=1.149*Math.sin(u),p=.775+1.149*Math.cos(u);r.oval(h%3?kh:2716779,d,p,0,.186,.28,.161,-u+.94),h%2===0&&r.oval(16759646,d,p,.175,.041,.041,.04,0,1.46),h%3===0&&r.oval(cn,d,p+.11,.07,.244,.083,.144)}r.line(Nn,new Y(.703,1.654,0),new Y(.703,1.35,.386),.041),r.oval(11322588,-.271,.31,.291,.347,.404,.381),r.oval(14804205,-.242,.724,.4,.296,.28,.248);for(const h of[-1,1])r.oval(cn,-.24+h*.147,1.106,.387,.087,.312,.089,-h*.291),r.oval(15638186,-.24+h*.147,1.118,.433,.05,.266,.045,-h*.291),r.oval(Rn,-.24+h*.111,.764,.626,.035),r.oval(16773580,-.248+h*.111,.778,.654,.011,.011,.011,0,1.3),r.oval(11962264,-.24+h*.152,.699,.621,.043,.02,.013),r.oval(cn,-.24+h*.189,.117,.552,.139,.127,.177);r.oval(11150648,-.24,.536,.347,.361,.09,.317,0,.361),r.block(11150648,-.026,.415,.572,.106,.343,.048,.264,.22);for(let h=0;h<4;h++)r.block(15846279,.004+h*.005,.273+h*.019,.602,.108,.008,.015,.264);r.oval(15306872,-.24,.694,.65,.035),a(-.926,.384,.495,.746),o();const f=new Ee({transparent:!0,depthWrite:!1,blending:Zn,vertexShader:`varying vec2 v;void main(){
   v=position.xy;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   p.xy+=position.xy*instanceMatrix[0][0];p.z+=.21;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(1.,.514,.106,.56*pow(max(0.,1.-2.*length(v)),3.));}"});return i.add(s.mesh(new Qe,f)),n}const yx=[[12786984,16115400,13013829],[1142880,15189633,13580077],[5457316,13165307,14460485],[9249852,15970137,16177593],[16764007,12070207,2125920]];function Mx(i,t){const[e,n,s]=yx[i],r=new kl,o=i%2?-1:1,a=[1.14,1,.98,1.13,.92][i],l=new mi([[0,-.125],[.014,-.306],[.003,-.446],[.046,-.545],[.17,-.563],[.262,-.536]].map(([u,d])=>new Y(o*u,d*a,0)));r.add(new fs(l,24,.125+i%3*.008,18,!1),e,new Y,new Y(1,1,.77),void 0,.39);const c=l.getPoint(1);r.oval(s,c.x,c.y,0,.144,.13,.109,o*.27,.24),r.oval(s,-.036*o,-.502*a,0,.136,.139,.103,0,.32),r.line(n,new Y(0,-.166,0),new Y(0,-.03,0),.181,!1,.27);for(let u=0;u<19;u++){const d=u/19*Me;r.oval(n,.152*Math.sin(d),-.105+.012*Math.sin(d*3),.152*Math.cos(d),.047,.083,.042,d*.04,.33)}for(let u=-2;u<=2;u++){const d=Math.sqrt(.019600000000000003-(u*.048)**2)*.8;r.block(n,u*.048,-.283+Math.abs(u)*.016,d,.031,.031,.016,.785,.67)}r.line(n,new Y(-.092,-.119,.124),new Y(-.162,-.263,.125),.01),r.oval(n,-.162,-.263,.125,.048),r.add(new zn(.083,.012,6,18),s,new Y(0,-.015,0),new Y(.66,1,1));const f=t.clone();f.customProgramCacheKey=()=>"knit"+i,f.onBeforeCompile=u=>{u.vertexShader=`varying vec3 weave;attribute float ember;varying float warm;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
weave=position;warm=ember;`),u.fragmentShader=`varying vec3 weave;varying float warm;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
    float v=weave.y+.008*sin(weave.x*167.);
    float ribs=cos(weave.x*273.)*cos(v*302.)*(1.-smoothstep(.002,.01,fwidth(v)));
    float stripe=1.-smoothstep(.011,.02,abs(weave.y+.368+.014*sin(weave.x*${(26+i*19).toFixed(1)})));
    outgoingLight=(outgoingLight+warm*diffuseColor.rgb)*(1.+.169*ribs)+vec3(.66,.49,.27)*stripe;
    #include <opaque_fragment>`)};const h=new ie(r.geometry(),f);return h.position.copy(ps[i]),h}function wx(i,t){const e=ps.map((s,r)=>{const o=Mx(r,t),a=r===0?xv():r===3?vv():Ro(r);return i.add(o,a),{sock:o,gift:a,p:s}});function n(s,r,o){e.forEach(({sock:a,gift:l,p:c},f)=>{const h=f===s?r:0;a.rotation.z=(f%2?1:-1)*(.121+.24*Math.sin(h*Me)),a.scale.set(1+.165*h,1-.106*h,1+.1*h),a.position.z=c.z+.065*h,l.visible=f!==s&&o.includes(f),l.position.copy(c).add(new Y(.045-(f===2?.144*h:0),.06+.365*h,.192+.626*h)),l.scale.setScalar(.34+.92*h),l.rotation.y=h*Me+.18*Math.sin(h*Math.PI)})}return Object.assign(n,{prizes:e.map(s=>s.gift)})}const yr=(i,t)=>new Y(Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)),Sx=`varying vec3 direction;void main(){
 direction=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,bx=`varying vec3 direction;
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
}`,Ex=`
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
}`,Tx=`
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
}`;function Ax(i,t,e){const n=ze(714);function s(r,o,a,l,c,f,h){const u=[];for(let M=0;M<=96;M++){const A=M/96,R=l*(Math.PI*.5+(1-A)*Me*1.21);u.push(new Y(r+a*A*Math.cos(R),o+a*.83*A*Math.sin(R),0))}for(const[M,A]of c)u.push(new Y(M,A,0));const d=new mi(u);d.arcLengthDivisions=600;const p=d.getLength(),v=768,g=new Float32Array(8*v),m=d.getSpacedPoints(v-1).map(M=>yr(M.x,M.y)),y=new Y;for(let M=0;M<v;M++)m[M].toArray(g,M*4),y.subVectors(m[Math.min(v-1,M+1)],m[Math.max(0,M-1)]).normalize().toArray(g,(M+v)*4);const x=new uu(g,v,2,jn,ri);x.needsUpdate=!0;const _={channel:x,span:p,pace:.035+.009*Math.cos(r*4.1+o*9)},T=new Yi(982);for(let M=0;M<f;M++){const A=(M+.5)/f-.5,R=A*2;let w=n()*.022;const b=.52+.47*n(),P=Math.exp(-R*R*10);for(;w<p;){const F=w/p,W=d.getPointAt(F),H=d.getTangentAt(F),U=be(w/.16)*be((p-w)/.36),G=(.28+.72*U)*(.035+.021*Math.sin(6*w+1)+.012*Math.sin(15*w))*(R+.064*Math.sin(M*3.3+w*29)+(n()-.5)*.155)+.006*Math.sin(16*w+R*4),V=W.x-H.y*G,tt=W.y+H.x*G,rt=yr(V,tt),yt=109+1.8*Math.sin(5*w+R),Dt=yr(V+H.x*.001,tt+H.y*.001).sub(rt),Zt=.007+n()**1.5*.022,Wt=.63+.26*Math.cos(w*29+R*3.2)+.19*Math.cos(w*11.4+R*4.7),le=.5+.5*Math.cos(w*12+R*5),it=be((.24+.62*P+.23*le)*b*(.68+.66*n())*h),et=new re(2248848).lerp(new re(7780822),Math.min(1,it*1.24));et.lerp(new re(16775379),be((it-.61)*2.25)),T.stroke(rt.clone().multiplyScalar(yt),Dt,rt.clone().negate(),Zt*yt,(.0016+n()*.0044)*yt,et,{course:[w,G,R,U],bend:(n()-.5)*.87,alpha:(.36+.59*n())*(1-R*R*.9)*U*be(Wt+.27)}),w+=Zt*(.59+n()**1.74*1.38)+(Wt<.27?.019*n():0)}}e.add(T.tiles(65,{segments:2,time:i,flow:_,amount:t,depth:!1},-6))}s(-.331,.258,.121,1,[[-.245,.348],[-.113,.31],[.06,.201],[.164,.176],[.323,.23],[.584,.195],[.882,.42]],28,1),s(.237,.193,.077,-1,[[.33,.135],[.49,.248],[.65,.281],[.78,.367]],16,.74),s(-.994,.402,.215,-1,[[-.82,.25],[-.68,.239],[-.51,.33],[-.36,.49],[.11,.55]],26,.85),s(.968,.328,.188,1,[[1.16,.526],[1.53,.34],[1.65,.25],[1.98,.38]],28,.96),s(.056,.793,.244,-1,[[.24,.635],[.51,.831],[.8,.765],[1.37,.88]],27,1.04),s(-1.63,.665,.185,1,[[-1.37,.829],[-.97,.7],[-.61,.868],[-.31,.72],[.03,.67]],27,.93),s(.68,1.06,.208,1,[[.95,1.26],[1.23,1.16],[1.72,.87]],22,.94),s(2.801,.397,.194,-1,[[3.014,.261],[3.26,.307],[3.45,.424],[3.68,.366],[4.24,.264]],23,1.04),s(-2.582,.658,.211,1,[[-2.33,.744],[-2.03,.501],[-1.76,.447],[-1.46,.288]],22,.91),s(-2.015,.254,.129,-1,[[-1.88,.171],[-1.72,.206],[-1.42,.34]],16,.8),s(1.764,.643,.185,1,[[1.94,.694],[2.26,.48],[2.58,.511],[2.86,.687]],21,.95),s(3.19,1.006,.218,-1,[[3.44,.92],[3.81,1.071],[4.14,1.173]],21,.77)}function Cx(i,t,e){const n=ze(560),s=[[-.499,.245,.0075],[-.261,.157,.006],[-.151,.376,.011],[-.114,.206,.005],[.105,.315,.009],[.352,.335,.0225],[.51,.16,.006],[.58,.255,.006],[-.63,.159,.008],[-.78,.352,.009],[-1.128,.222,.02],[-1.46,.29,.01],[.816,.246,.013],[1.117,.332,.009],[1.47,.29,.018],[.269,.603,.017],[-.289,.626,.008],[-.51,.881,.02],[.584,.942,.011],[.1,1.11,.012],[-.163,.964,.006],[-.741,.65,.007],[.926,.613,.008]];for(let u=0;u<100;u++)s.push([(n()-.5)*5.6,.13+n()*1.29,.0016+n()**3*.006]);s.push([1.626,.452,.017],[1.95,.252,.009],[2.23,.71,.014],[2.38,.327,.021],[2.936,.589,.01],[3.066,.197,.015],[-3.03,.46,.022],[-2.74,.312,.009],[-2.286,.518,.018],[-1.86,.38,.011],[-1.62,.859,.015],[-2.954,.94,.011],[2.523,1.22,.017],[-.865,1.279,.011],[1.06,1.394,.011],[-2.4,1.475,.008],[2.47,.913,.007]);const r=new Fo(new Qe(2,2),new Ee({depthWrite:!1,depthTest:!1,transparent:!0,defines:{BRUSH:i!=="geometry"},uniforms:{time:e},vertexShader:`uniform float time;varying vec2 beat;varying vec2 st;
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
  }`}),s.length),o=new Yi,a=new Ke;s.forEach(([u,d,p],v)=>{const g=yr(u,d),m=new Y(Math.cos(u),0,Math.sin(u)),y=new Y().crossVectors(m,g);if(a.position.copy(g).multiplyScalar(154),a.lookAt(0,0,0),a.scale.setScalar(p*154*3.6),a.updateMatrix(),r.setMatrixAt(v,a.matrix),i==="shader")return;const x=p>.015?720:p>.005?210:25;for(let _=0;_<x;_++){const T=n()*Me,M=n()*2.73,A=p*153,R=Math.cos(T),w=Math.sin(T),b=g.clone().multiplyScalar(153).addScaledVector(m,A*M*R).addScaledVector(y,A*M*w),P=M<.88?n()<.5?16776145:16766567:M<1.36?n()<.6?16772506:16101192:n()<.6?13821901:7913169,F=m.clone().multiplyScalar(-w).addScaledVector(y,R);o.stroke(b,F,g.clone().negate(),(.2+n()*.61)*A,(.058+n()*.127)*A,new re(P),{bend:.26+n()*.48,alpha:(.55+n()*.42)*(1-Math.pow(M/2.73,1.3))})}}),r.renderOrder=-9,t.add(r),o.count&&t.add(o.tiles(91,{segments:2,time:e,halo:!0,depth:!1},-8));const l=[],c=ze(874);for(let u=0;u<2700;u++)l.push(...yr((c()-.5)*Me,c()*1.38).multiplyScalar(159).toArray());const f=new Ue;f.setAttribute("position",new se(l,3));const h=new Ar(f,new fu({size:.19,transparent:!0,opacity:.65,color:16772538,depthWrite:!1}));h.renderOrder=-10,t.add(h)}function Rx(i="hybrid"){const t={value:0},e={value:0},n={value:1},s={value:1},r={value:new Y},o={value:0},a={value:0},l=new De,c=new De,f=new De,h=new De,u=new ie(new Ai(182,96,42),new Ee({uniforms:{time:o,strength:s,drift:a},side:_n,depthWrite:!1,defines:{BARE:i==="geometry"},vertexShader:bx,fragmentShader:Ex}));c.add(u),Cx(i,c,o),i!=="shader"&&Ax(o,n,f);const d=new ie(new Ai(73,96,32),new Ee({side:_n,transparent:!0,blending:Zn,depthWrite:!1,uniforms:{time:t,hue:r,glow:e},vertexShader:Sx,fragmentShader:Tx}));d.renderOrder=-3,h.add(d),l.add(c,f,h);const p=[[.133,.245,.613],[.055,.584,.543],[.139,.673,.392],[.492,.307,.714],[.557,.65,.764]].map(g=>new Y(...g));function v(g){const m=g%160/32,y=Math.floor(m),x=m-y;return r.value.lerpVectors(p[y],p[(y+1)%5],x*x*(3-2*x))}return v(0),{mesh:l,far:c,hue:r,colour:v,time:t,ink:o,drift:a,aurora:e,amount:n,strength:s,update(g){c.position.copy(g),f.position.copy(g).multiplyScalar(.84),h.position.copy(g).multiplyScalar(.67),d.visible=e.value>.001}}}function Ua(i){const t=ze(746),e=new ds;for(let r=0;r<i;r++){const o=r/i,a=r*2.39996+t()*.7,l=(.14+t()*.22)*(1-o*.53),c=new Y(0,o*.88,0),f=Ie(a,l,.13+t()*.19).add(c),h=Ie(a+1.57,(.016+t()*.026)*Math.sqrt(82/i),0),u=new re().setScalar(.35+t()*.78+o*.41);e.point(c.clone().sub(h),u.clone().multiplyScalar(.45)),e.point(c.clone().add(h),u);const d=e.point(f,u.clone().multiplyScalar(1.6));e.indices.push(d-2,d-1,d)}for(let r=0;r<4;r++)e.triangle(Ie(r*1.57,.125,.05),Ie((r+1)*1.57,.125,.05),new Y(0,1,0),new re(.31,.35,.28));const n=e.geometry(),s=[];for(let r=0;r<i+4;r++)s.push(-1,0,1,0,0,1);return n.setAttribute("uv",new se(s,2)),n}function Px(i,t,e){const{light:n,paint:s}=t,r=new Yi,o=ze(6294),a=ze(),l=new Xn,c=new Xn,f=new Xn,h=new Xn,u=new Xn,d=new Xn,p=new Xn,v=new Xn,g=[],m=[],y=[],x=new Y(0,1,0),_=[2183494,1525820,2381129,3630412,2640188,2841427],T=()=>new re(_[Math.floor(a()*_.length)]),M=B=>2.08*Math.max(0,1-B/6.12)**.81+.075;function A(B,st,zt,qt){const ee=st.clone().sub(B),we=ee.length(),Ce=Math.hypot(B.x,B.z)>M(B.y)*.69;if(!Ce&&o()<.38||(l.put(B,new Y(we*zt,we,we*zt),qt,new fn().setFromUnitVectors(x,ee.clone().normalize())),!Ce||o()<.63))return;const qe=new Y(B.x,.35,B.z).normalize(),Ye=new re([4555897,7645359,3434616,7709578,2979178][Math.floor(o()*5)]);Ye.multiplyScalar(.44+.6*Math.max(0,qe.dot(Go))+.24*o());const dn=B.clone().lerp(st,.79).addScaledVector(qe,.029);r.stroke(dn,ee,qe,we*.7,.012+we*.055,Ye,{height:.004,bend:(o()-.5)*1.6})}function R(B,st,zt){const qt=new fn().setFromEuler(new Sn(a()*.32-.16,st,a()*.32-.16,"YXZ"));f.put(B,new Y(zt*(.63+a()*.46),zt*(.22+a()*.27),zt*1.14),new re(10337233).multiplyScalar(.69+a()*.49),qt)}c.rod(new Y,new Y(0,6.04,0),.134,new re(5322795));for(let B=0;B<20;B++){const st=1.01+B*.255,zt=Math.round(13-B*.35);for(let qt=0;qt<zt;qt++){let ee=function(Te){return Ie(we,Ce*Te,qe+Ce*(.145*Te**5-Ze*.61*Te)+.23*Te*st/6)};const we=(qt+a()*.36)*Me/zt+B*2.4,Ze=.18+a()*.42,Ce=M(st-.23)*(.83+a()*.26),qe=st+(a()-.5)*.19,Ye=a()>.56,dn=Math.round(5+Ce*5);for(let Te=0;Te<dn;Te++){const $e=(Te+a()*.45)/dn,E=ee($e),k=Math.min(.38,.12+Ce*.28)*(.75+.46*a());Te%3===0&&c.rod(ee(Te/dn),ee(Math.min(1,(Te+3)/dn)),.008+.024*(1-$e),new re(4469031)),A(E,E.clone().add(Ie(we,k*.65,k*(.3+a()*.6))),1,T());for(const J of[-1,1]){const Z=we+J*(.67+a()*.71),O=k*(1.38-.77*$e),_t=(a()-.39)*O*.79,Rt=E.clone().add(Ie(Z,O,_t));A(E,Rt,.94,T().multiplyScalar(.55+$e*.42));for(let Nt=0;Nt<3;Nt++){const Pt=E.clone().lerp(Rt,.27+Nt*.22),Kt=Pt.clone().add(Ie(Z+(Nt%2?-.72:.65)*J,O*(.36+a()*.42),O*(a()*.65-.18)));A(Pt,Kt,1.03,T())}if(Ye&&$e>.36&&a()<.48)for(let Nt=0;Nt<4;Nt++){const Pt=E.clone().lerp(Rt,.16+Nt*.23);Pt.y+=O*(.36+a()*.1),R(Pt,Z,O*(.54-Nt*.06))}}}const li=ee(1);if(m.push(li),A(ee(.83),li.clone().add(Ie(we,.09,.09)),1.1,T()),B<18&&(qt+B*2)%3===0){const Te=(.077+a()*.056)*(1-B*.014),$e=li.clone().add(Ie(we,.071,-Te-.058));B===0&&$e.x<0&&$e.z>0&&($e.y+=.117);const E=new re([12790313,16166466,11867682,15587236,11413302][Math.floor(a()*5)]);h.put($e,new Y(Te,Te*(1+a()**4*.45),Te),E);const k=h.items.at(-1).elements[5];u.put($e.clone().add(new Y(0,k+.01,0)),new Y(.031,.049,.031),new re(16238201));const J=$e.clone().add(new Y(0,k+.049,0));g.push(J),d.rod(li,J,.004,new re(14003031))}}}for(const[B,st,zt]of[[-.18,2.35,12129577],[.055,3.298,15112504],[-.55,2.95,14005352],[.294,1.34,11084836]]){const qt=Ie(B,M(st)+.39,st);h.put(qt,new Y(.112,.123,.112),new re(zt)),u.put(qt.clone().add(new Y(0,.138,0)),new Y(.03,.045,.03),new re(16107385));const ee=qt.clone().add(new Y(0,.179,0)),we=qt.clone().add(Ie(B,-.14,.26)),Ze=m.filter(Ce=>Ce.y>ee.y+.045&&Math.hypot(Ce.x,Ce.z)<Math.hypot(qt.x,qt.z)).reduce((Ce,qe)=>!Ce||qe.distanceToSquared(we)<Ce.distanceToSquared(we)?qe:Ce,void 0);if(Ze){ee.y=qt.y+.174;const Ce=ee.clone().add(new Y(0,.145,0)),qe=Ze.clone().lerp(Ce,.58).add(new Y(-.029,.046,0));c.rod(Ze,qe,.021,new re(4469031)),c.rod(qe,Ce,.014,new re(5322795));for(let Ye=0;Ye<8;Ye++){const dn=Ye<3?Ze.clone().lerp(qe,(Ye+1)/4):qe.clone().lerp(Ce,(Ye-3)/4),li=new Y(Ye%2?.72:-.91,.27+Math.sin(Ye*3.7)*.35,.58).normalize(),Te=.25-.015*Ye;l.put(dn,new Y(Te,Te,Te),new re(_[Ye%_.length]),new fn().setFromUnitVectors(x,li))}d.rod(ee,Ce,.006,new re(14724446)),d.rod(Ce.clone().add(new Y(-.012,-.012,0)),Ce.clone().add(new Y(.012,.012,0)),.008,new re(12355393))}else d.rod(ee,we,.004,new re(14724446));g.push(ee)}let w;for(let B=0;B<=920;B++){const st=B/920,zt=st*Me*7.25-1.7,qt=.81+st*4.97+.125*Math.sin(4*zt+st*7),ee=Ie(zt,M(qt)*1.04+.053*Math.sin(zt*7),qt);w&&d.rod(w,ee,.007,new re(9925186)),B%2===0&&p.put(ee,new Y(.016,.016,.016),new re(16760153)),B%4===0&&y.push(ee),w=ee}for(let B=0;B<235;B++){const st=.77+a()*5.12;y.push(Ie(a()*Me,M(st)*(.66+a()*.42),st))}for(const B of y){const st=.015+a()*.016;v.put(B,new Y(st,st*1.22,st),new re(16767875))}const b=new Map,P=B=>Math.floor(B.x*2)+Math.floor(B.y*2)*32+Math.floor(B.z*2)*1024;for(const B of y){const st=P(B);b.has(st)||b.set(st,[]),b.get(st).push(B)}const F=[];for(let B=-1;B<=1;B++)for(let st=-1;st<=1;st++)for(let zt=-1;zt<=1;zt++)F.push(B*1024+st*32+zt);function W(B){const st=new Float32Array(B.items.length),zt=new Y;return B.items.forEach((qt,ee)=>{zt.set(0,.42,0).applyMatrix4(qt);let we=0;const Ze=P(zt);for(const Ce of F){const qe=b.get(Ze+Ce);if(qe)for(const Ye of qe){const dn=zt.distanceToSquared(Ye);dn<.22&&(we+=.021/(dn+.009)-.09)}}st[ee]=Math.min(1.6,we)*(.82-.53*be((zt.y-2.35)/3.2))}),new Ys(st,1)}const H=W(l),U=[Ua(9),Ua(15),Ua(46)];for(const B of U)B.setAttribute("warmth",H);const X=l.mesh(U[1],new Ee({side:He,uniforms:t,vertexColors:!0,vertexShader:`attribute float warmth;uniform float light,paint,aurora;uniform vec3 hue;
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
   }`})),G={value:0},V=r.batch({amount:G,segments:2});V.renderOrder=3,i.add(X,V);const tt=new Yn(1,0),rt=new Yn(1,1),yt=rt.attributes.position;for(let B=0;B<yt.count;B++){const st=new Y().fromBufferAttribute(yt,B);st.multiplyScalar(1+.12*Math.sin(9*st.x+3*st.y)*Math.sin(7*st.z)),yt.setXYZ(B,st.x,st.y,st.z)}const Dt=W(f);rt.setAttribute("warmth",Dt),tt.setAttribute("warmth",Dt);const Zt=new To;Zt.onBeforeCompile=B=>{Object.assign(B.uniforms,t),B.vertexShader=`attribute float warmth;varying float heat;varying vec3 offset;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
heat=warmth;offset=position;`),B.fragmentShader=`varying float heat;varying vec3 offset;uniform float light,paint,aurora;uniform vec3 hue;
`+B.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=vec3(.84,.88,1.)+hue*.23*aurora+.067*paint*sin(22.*offset.z+6.*offset.x+offset.y*4.);
   outgoingLight+=heat*light*vec3(.623,.262,.067);
   #include <opaque_fragment>`)};const Wt=f.mesh(tt,Zt);i.add(Wt);const le=new Ln({metalness:.58,roughness:.29}),it=new Ln({metalness:.62,roughness:.21});it.onBeforeCompile=B=>{B.uniforms.lit=n,B.uniforms.scenery={value:e},B.uniforms.polarWash=t.aurora,B.uniforms.hue=t.hue,B.fragmentShader=`uniform float lit,polarWash;uniform vec3 hue;uniform samplerCube scenery;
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
  #include <opaque_fragment>`)};const et=h.mesh(new Ai(1,26,18),it),pt=h.items.map(B=>new Y().setFromMatrixPosition(B)),bt=pt.length-4;et.count=bt;const Lt=new wn;Lt.put(new On(.82,1,1,16),an),Lt.put(new zn(.91,.086,5,16).rotateX(Math.PI/2),hn,0,.31),Lt.put(new zn(.545,.091,6,16).scale(1,.72,1),an,0,.864);const te=u.mesh(Lt.mesh().geometry,new Ln({vertexColors:!0,roughness:.27,metalness:.54}));te.count=bt;const me=new Ee({uniforms:{scenery:{value:e},lit:n,hue:t.hue},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 N,P;void main(){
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
   }`}),I=new Ai(.12,44,28),ut=new wn;ut.put(new zn(.089,.0017,6,42).rotateX(Math.PI/2),an,0,-.081),ut.oval(15267327,0,-.085,0,.082,.021,.082),ut.put(new On(.026,.032,.027,24),11428649,0,.128);for(const B of[.116,.14])ut.put(new zn(B>.13?.026:.032,.0021,6,28).rotateX(1.57),an,0,B);for(let B=0;B<16;B++){const st=B*Me/16;ut.put(new Nr(.004).scale(1,3.6,1),B%2?an:hn,.029*Math.cos(st),.125,.029*Math.sin(st))}ut.put(new zn(.016,.0025,7,28),an,0,.159);const at=ut.mesh(),nt=pt.slice(bt).map((B,st)=>{const zt=new De,qt=new ie(I,me);zt.position.copy(B),qt.renderOrder=2;const ee=st===3&&Oh?zu():Ro([0,4,6,5][st]);return ee.scale.setScalar(.386),ee.position.y=.009,st===3&&ee.rotation.set(-.09,-.27,.09),zt.add(qt,at.clone(),ee),i.add(zt),{anchor:zt,inset:ee}}),j=[3,1,2],xt=j.map((B,st)=>{const{anchor:zt}=nt[B],qt=st===0?nt[3].inset:nt[3].inset.clone();return st&&(qt.visible=!1,qt.rotation.z=st===1?.098:-.108,zt.add(qt)),qt});let ot=0;function wt(B){ot=B;for(let st=1;st<j.length;st++)xt[st].visible=B>st,nt[j[st]].inset.visible=B<=st}function Vt(B){const st=j.indexOf(B-bt);return st<ot?st:-1}const Ot=j.map(B=>pt[bt+B]),C=new _e,S=new _e,z=new re,K=new re(16763760);function ct(B,st){const{x:zt,y:qt}=g[B],ee=Math.cos(st),we=Math.sin(st);return C.makeRotationZ(st).setPosition(zt-ee*zt+we*qt,qt-we*zt-ee*qt,0)}function $(B,st){const{anchor:zt}=nt[B-bt];zt.position.copy(pt[B]).applyMatrix4(ct(B,st)),zt.rotation.z=st}function kt(B,st){const zt=st.position.length();for(let qt=0;qt<4;qt++){if(bt+qt===pe)continue;const ee=(1-$t.smoothstep(zt,4,8))*.031*Math.sin(B*1.18+qt*1.71);$(bt+qt,ee)}}function Mt(B){const{inset:st}=nt[0];st.userData.decor!==B&&(st.userData.decor=B,st.traverse(zt=>{zt instanceof ie&&zt.geometry.dispose()}),st.clear(),st.add(Ro(B)))}i.add(c.mesh(new On(.36,1,1,5,1,!0),new Ln({roughness:.96})),d.mesh(new On(1,1,1,3,1,!0),new To),et,te,p.mesh(new Yn(1,0),le));const At=new Ln({emissive:16759890,roughness:.42}),It=new Yn(1,0),vt=new Yn(1,1),St=v.mesh(It,At);i.add(St);const Ft=new ds,Ht=new Y(0,6.37,0);function Et(B){const st=B*Me/10,zt=B%2?.137:.32;return Ht.clone().add(new Y(zt*Math.sin(st),zt*Math.cos(st),0))}for(let B=0;B<10;B++)for(const st of[-.098,.098])Ft.triangle(Et(B),Et(B+1),Ht.clone().add(new Y(0,0,st)),new re(B%2?16624693:16774839));const Ct=new Ln({vertexColors:!0,emissive:16757044,metalness:.46,side:He}),N=new ie(Ft.geometry().translate(0,-6.37,0),Ct);N.position.copy(Ht),i.add(N);const ft={value:-10},mt={value:8};At.onBeforeCompile=B=>{B.uniforms.wave=ft,B.uniforms.rise=mt,B.vertexShader=`varying float cord;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cord=instanceMatrix[3].y;`),B.fragmentShader=`uniform float wave,rise;varying float cord;
`+B.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=smoothstep(cord-.41,cord+.24,rise)*(1.+3.*exp(-abs(wave-cord)*2.)+.64*exp(-abs(rise-cord)*3.));diffuseColor.rgb*=.16+.84*smoothstep(cord-.41,cord+.24,rise);`)};const Tt=document.createElement("canvas");Tt.width=Tt.height=96;const dt=Tt.getContext("2d"),ht=dt.createRadialGradient(48,48,0,48,48,48);["#ffe4a7ed","#ffac3f8a","#ff881835","#ff720f0c","#ff730000"].forEach((B,st)=>ht.addColorStop([0,.12,.31,.65,1][st],B)),dt.fillStyle=ht,dt.fillRect(0,0,96,96);const Bt=new oi({map:new Td(Tt),transparent:!0,blending:Zn,depthWrite:!1}),Xt=new Xn;for(const B of y){const st=.27+a()*.18;Xt.put(B.clone().add(new Y(0,0,.026)),new Y(st,st,1),new re)}Xt.put(Ht.clone().add(new Y(0,0,.11)),new Y(1.48,1.48,1),new re),Bt.onBeforeCompile=B=>{B.uniforms.rise=mt,B.vertexShader=`uniform float rise;
`+B.vertexShader.replace("#include <project_vertex>",`
   vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   float h=instanceMatrix[3].y;
   mvPosition.xy+=position.xy*instanceMatrix[0][0]*smoothstep(h-.32,h+.29,rise);
   mvPosition.z+=.02;
   gl_Position=projectionMatrix*mvPosition;`)},i.add(Xt.mesh(new Qe,Bt));const xe=new wn;for(let B=0;B<6;B++){const st=B*2.4,zt=.37+.041*B;xe.star(16770721,zt*Math.cos(st),zt*Math.sin(st),0,.018+.012*(B%3),4)}const ne=xe.mesh(new oi({vertexColors:!0,transparent:!0,depthWrite:!1}));i.add(ne);let pe=-1;function nn(B,st){if(st=Number.isFinite(st)?be(st):1,(st>=1||B>=g.length)&&(B=-1),pe>=0&&pe!==B){if(pe>=bt){const qt=nt[pe-bt].anchor;qt.position.copy(pt[pe]),qt.rotation.z=0}else et.setMatrixAt(pe,h.items[pe]),et.setColorAt(pe,h.colors[pe]),et.instanceMatrix.needsUpdate=!0,et.instanceColor.needsUpdate=!0;pe<bt&&(te.setMatrixAt(pe,u.items[pe]),te.instanceMatrix.needsUpdate=!0)}if(pe=B,N.rotation.y=B===-2?Me*st:0,N.scale.setScalar(B===-2?1+.24*Math.sin(st*Math.PI):1),B<0)return;const zt=.194*Math.sin(st*Me*2.05)*Math.sin(Math.PI*st)**.57*(1-.61*st);if(B>=bt){$(B,zt);return}ct(B,zt),te.setMatrixAt(B,S.multiplyMatrices(C,u.items[B])),te.instanceMatrix.needsUpdate=!0,et.setMatrixAt(B,S.multiplyMatrices(C,h.items[B])),et.setColorAt(B,z.copy(h.colors[B]).lerp(K,.63*Math.sin(st*Math.PI))),et.instanceMatrix.needsUpdate=!0,et.instanceColor.needsUpdate=!0}function Jn(B){const st=g[B],zt=pt[B],qt=st.clone();if(B>=bt){const ee=nt[B-bt].anchor;qt.sub(zt).applyEuler(ee.rotation).add(ee.position)}else qt.applyMatrix4(h.items[B].clone().invert()),et.getMatrixAt(B,S),qt.applyMatrix4(S);return qt.distanceTo(st)}function Oe(B){X.geometry=U[B],V.visible=s.value>.01,St.geometry=B===2?vt:It,Wt.geometry=B===2?rt:tt,G.value=s.value*(B===2?.58:.92),Bt.opacity=n.value*.88,At.emissiveIntensity=n.value*3.9;const st=$t.smoothstep(mt.value,6.07,6.72);if(Ct.emissiveIntensity=.012+n.value*st*.63,Ct.color.setScalar(.31+.69*st),ne.visible=mt.value>6.13&&mt.value<7.96,ne.visible){const zt=(mt.value-6.13)/1.83;ne.position.set(0,6.37+zt*.33,.086),ne.scale.setScalar(.91+.59*zt),ne.material.opacity=.84*Math.sin(Math.PI*zt)}it.emissive.setRGB(.016,.001,6e-4).multiplyScalar(n.value)}return{beacons:pt,sway:nn,ornamentError:Jn,wave:ft,rise:mt,update:Oe,personalise:Mt,first:bt,shine:wt,drift:kt,memorySlot:Vt,memoryCenters:Ot,get memoryCount(){return ot}}}const zh=new URLSearchParams(location.search);function Vu(i){const t=Math.min(i.getParameter(i.MAX_TEXTURE_SIZE),i.getParameter(i.MAX_RENDERBUFFER_SIZE)),e=i.getParameter(i.MAX_SAMPLES),n=navigator.hardwareConcurrency||4,s=n<=3||t<4096||e<2;let r=zh.get("quality")==="low"?"low":zh.get("quality")==="high"?"high":"auto";return{get tier(){return r},get budget(){return r==="low"||r==="auto"&&s},ceiling:t,samples:e,threads:n,change(){r=r==="auto"?"low":r==="low"?"high":"auto"}}}function Na(i){document.getElementById("broadcastLink");const t=document.getElementById("mail"),e=document.getElementById("broadcastLink");document.body.className="fallback",document.body.innerHTML='<main><div class="language" role="group" aria-label="中文 / English"></div><h1>Christmas <i>Nocturne</i></h1><p></p><div>冬夜之灵　·　L</div><p id="fallbackText"></p><div id="pictures"></div></main>',Wh();const n=Il(location.hash);if(n.has("message")?document.querySelector("main p").textContent=[n.get("to")?.slice(0,24),n.get("message")?.slice(0,96)||"愿每一盏灯，都照亮回家的路。",n.get("from")?.slice(0,24)].filter(Boolean).join("　"):xn(document.querySelector("main p"),"愿每一盏灯，都照亮回家的路。"),xn(document.getElementById("fallbackText"),i+" · 静态画廊"),t&&e&&document.querySelector('meta[name="winter-mail"]')){document.body.append(t),document.querySelector("main").append(e);const r=Hu(()=>{},()=>{},()=>{});e.onclick=()=>{r.receive()}}const s=[["广场","winter"],["小径","path"],["木屋","cabin"]];try{const r=JSON.parse(localStorage.getItem("winter.preview.L.stockings.v1")??"[]");Array.isArray(r)&&[0,1,2,3,4].every(o=>r.includes(o))&&s.push(["归鸟","wing"])}catch{}for(const[r,o]of[...s,["重试三维",""]]){const a=document.createElement("button");xn(a,r),a.onclick=()=>{if(!o){location.replace(cc("low"));return}document.body.style.backgroundImage="url(/p8c1-preview/"+o+".jpg)"},document.getElementById("pictures").append(a)}}function Lx(i,t){let e=0;const n=document.getElementById("loading");t.addEventListener("webglcontextlost",s=>{s.preventDefault(),n.hidden=!1,xn(n,"正在恢复画面…"),e=window.setTimeout(()=>{i.isContextLost()&&location.replace(cc("light"))},6500)}),t.addEventListener("webglcontextrestored",()=>{clearTimeout(e),n.hidden=!0})}function Ix(i,t){const e=si(new D(i.x,0,i.z)),n=si(new D(t.x,0,t.z));return Ns(e,n,!0)}function Dx(i,t,e){const n=ze(1723+t),s=new D,r=i.reduce((l,c,f)=>l+(f?c.distanceTo(i[f-1]):0),0);let o=0,a=.12;for(let l=1;l<i.length;l++){const c=i[l-1],f=i[l],h=c.distanceTo(f);for(;a<o+h;a+=.33+n()*.32){const u=(a-o)/h;for(let d=0;d<3;d++){const p=c.x+(f.x-c.x)*u,v=c.z+(f.z-c.z)*u,g=d?(n()-.5)*.4:0,m=d?(n()-.5)*.4:0;if(si(s.set(p+g,0,v+m)),(s.x-p-g)**2+(s.z-v-m)**2>1e-9)continue;const y=.14+n()**3*.27+.14*Math.sin(a*1.8)**2+.28*Math.max(0,1-(r-a)/1.5);e(s.x,We(s.x,s.z)+y,s.z,d===0?.85+n()*.15:n()*.66,a)}}o+=h}}class Ux{constructor(t){this.paint=t}paint;id=-1;path=[];origin=new D;elapsed=0;walked=0;facing=0;vertex=1;distance=0;checked=new D;sample=0;replans=0;maxPlanMs=0;start(t,e,n){const s=performance.now(),r=Ix(e,n);return!r.length&&t===this.id?(this.elapsed=0,!1):(t===this.id&&this.replans++,this.path=r,this.sample=this.elapsed=this.walked=this.distance=0,this.origin.set(e.x,0,e.z),this.checked.copy(this.origin),this.vertex=1,this.id=this.path.length?t:-1,this.paint(this.path,this.id),this.maxPlanMs=Math.max(this.maxPlanMs,performance.now()-s),this.id>=0)}cancel(){this.id!==-1&&(this.id=-1,this.path=[],this.paint([],this.id))}tick(t,e,n){if(this.id<0)return-1;const s=this.path[this.path.length-1],r=this.id;if(Math.hypot(e.x-s.x,e.z-s.z)<(r===16?1.3:r===7||r===15?.57:.71))return this.cancel(),r;this.elapsed+=t,this.origin.set(e.x,0,e.z);let a=this.path[this.vertex-1],l=this.path[this.vertex];l!==s&&this.origin.distanceTo(l)<.8&&Lr(this.origin,this.path[this.vertex+1])&&(this.distance+=a.distanceTo(l),a=l,l=this.path[++this.vertex]);const c=l.x-a.x,f=l.z-a.z,h=Math.hypot(c,f),u=Math.min(1,Math.max(0,((e.x-a.x)*c+(e.z-a.z)*f)/(h*h||1)));this.walked=this.distance+h*u;const d=Math.atan2(e.x-l.x,e.z-l.z)-n;return this.facing=Math.atan2(Math.sin(d),Math.cos(d)),this.sample+=t,this.sample>=.2&&this.elapsed>.82&&this.origin.distanceToSquared(this.checked)>.04&&(this.sample=0,this.checked.copy(this.origin),(Math.hypot(e.x-a.x-u*c,e.z-a.z-u*f)>1.65||!Lr(this.origin,l))&&this.start(r,e,s)),-1}}const zl=`
 uniform sampler2D sceneDepth;
 bool hidden(){
  float d=texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).r;
  return gl_FragCoord.z>d+.000002;
 }`;function Nx(i,t){const n=[],s=[],r=ze(427);for(const f of t)for(let h=0;h<16;h++)n.push(...f.toArray()),s.push(h*2.4,r(),r());const o=new Ue;o.setAttribute("position",new se(n,3)),o.setAttribute("grain",new se(s,3));const a={value:0},l={value:0},c=new Ar(o,new Ee({transparent:!0,blending:Zn,depthWrite:!1,depthTest:!1,uniforms:{time:a,size:l,sceneDepth:{value:i}},vertexShader:`attribute vec3 grain;uniform float time,size;varying float opacity;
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
  }`,fragmentShader:zl+`varying float opacity;
   void main(){
    if(opacity<.01||hidden())discard;
    vec2 p=gl_PointCoord-.5;
    float d=dot(p,p);
    float light=.29*exp(-19.*d)+1.5*exp(-177.*d);
    gl_FragColor=vec4(1.,.707,.284,light*opacity);
   }`}));return c.renderOrder=10,c.visible=!1,c.frustumCulled=!1,{mesh:c,update(f,h,u,d){c.visible=d>0&&f.position.length()<16,c.visible&&(o.setDrawRange(0,Math.min(3,d)*16),l.value=h*f.zoom/(2*Math.tan(f.fov*Math.PI/360)),a.value=u)}}}function Fx(i,t){const e={value:0},n={value:1},s={value:i},r=ze(679),o=new Ue,a=[],l=[],c=12400;for(let P=0;P<c;P++)P%3===0?a.push((r()-.5)*30,r()*16,r()*36-6):a.push((r()-.5)*55,r()*16,r()*61-18),l.push(r(),r(),r());o.setAttribute("position",new se(a,3)),o.setAttribute("grain",new se(l,3));const f=new Ee({uniforms:{time:e,size:n,sceneDepth:s},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`attribute vec3 grain;uniform float time,size;varying float alpha;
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
  }`,fragmentShader:zl+`
   varying float alpha;
   void main(){
    if(alpha<.01||hidden())discard;
    vec2 q=gl_PointCoord-.5;
    gl_FragColor=vec4(.892,.927,1.,alpha*(1.-smoothstep(.025,.25,dot(q,q))));
   }`}),h=new Ar(o,f);h.frustumCulled=!1,h.renderOrder=12;const u=new Ue,d=new Float32Array(768*3),p=new Float32Array(768),v=new Float32Array(768),g={value:0},m={value:0},y={value:1},x={value:0};u.setAttribute("offsetM",new Mn(v,1)),u.setAttribute("position",new Mn(d,3)),u.setAttribute("seed",new Mn(p,1));const _=new Ar(u,new Ee({uniforms:{sceneDepth:s,time:e,hue:t,size:n,alpha:g,walked:m,mixPath:y,oldWalk:x},transparent:!0,depthTest:!1,depthWrite:!1,blending:Zn,vertexShader:`attribute float seed,offsetM;uniform float time,size,alpha,walked,mixPath,oldWalk;varying float a;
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
  }`,fragmentShader:zl+`
   uniform vec3 hue;varying float a;
   void main(){
    if(a<.01||hidden())discard;
    float d=length(gl_PointCoord-.5);
    vec3 gold=mix(vec3(1.,.648,.2),hue,.18);
    gl_FragColor=vec4(gold,a*(1.16*exp(-150.*d*d)+.43*exp(-15.*d*d)));
   }`}));_.renderOrder=11,_.frustumCulled=!1,_.visible=!1;let T=0,M=0,A=[];const R=(P,F,W=!1)=>{const H=W&&g.value>.02?M-T:0;if(H>0){d.copyWithin(384*3,T*3,M*3),p.copyWithin(384,T,M);for(let G=0;G<H;G++)v[384+G]=-2-v[T+G];x.value=m.value}y.value=H>0?0:1;let U=0;const X=ze(813);A.length&&ps.forEach((G,V)=>{if(!A.includes(V))for(let tt=0;tt<8;tt++){const rt=tt*2.4+V;d.set([G.x+Math.sin(rt)*.286,G.y-.42+tt*.081,G.z+.12+.13*Math.cos(rt)],3*U),v[U]=-1,p[U++]=.55+.41*X()}}),T=U,Dx(P,F,(G,V,tt,rt,yt)=>{U>=384||(d.set([G,V,tt],3*U),v[U]=yt,p[U++]=rt)}),M=U,H>0&&(d.copyWithin(U*3,384*3,(384+H)*3),v.copyWithin(U,384,384+H),p.copyWithin(U,384,384+H)),u.setDrawRange(0,U+H);for(const G of Object.values(u.attributes))G.needsUpdate=!0;_.visible=U+H>0},w=new Ux((P,F)=>{F>=0&&R(P,F,!0)});function b(P){A=P,R(w.path,w.id)}return{mesh:h,trail:_,guide:b,way:w,time:e,configure(P,F,W,H,U){m.value=w.walked,y.value<1&&(y.value=U?1:Math.min(1,y.value+H/.54),y.value===1&&u.setDrawRange(0,M));const X=w.id>=0?1:0;g.value=U?X:$t.damp(g.value,X,3.5,H),X===0&&g.value<.01&&(u.setDrawRange(0,T),_.visible=T>0),n.value=P*F.zoom/(2*Math.tan(F.fov*Math.PI/360)),o.setDrawRange(0,W?4900:c)}}}function Fa(i,t,e){const n=new Ln({color:i,roughness:t?.34:.79,metalness:t?.38:.06,side:He});return n.customProgramCacheKey=()=>t?"woven":"paper",n.onBeforeCompile=s=>{s.uniforms.art=e,s.vertexShader=`varying vec3 paper;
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
  `)},n}function kx(i,t){const e=[];for(const[s,r,o,a,l,c]of lc){let f=function(w,b,P,F,W,H,U){w.push(new Fr(b,P,F,1,.004).translate(W,H,U))};const h=new De;h.position.set(s,-.021,r),h.rotation.y=l,i.add(h);const u=Fa(c,!1,t),d=Fa(s===-.28?9971505:16761698,!0,t),p=[],v=[],g=[],m=[],y=[],x=o*.82,_=.027,T=a*.934;f(g,o,.044,x,0,.022,0),f(y,o-_*2,.016,x-_*2,0,.052,0),f(p,o+.054,.033,x+.054,0,a+.014,0);for(const w of[-1,1])f(g,o,T,_,0,T/2,w*(x-_)/2),f(g,_,T,x-2*_,w*(o-_)/2,T/2,0),f(y,o-2*_,T-.07,.004,0,T/2+.03,w*(x/2-_)),f(y,.004,T-.07,x-_*2,w*(o/2-_),T/2+.03,0),f(m,o*.135,T,.009,0,T/2,w*(x/2+.002)),f(m,.009,T,o*.135,w*(o/2+.002),T/2,0),f(p,o+.054,a*.17,.018,0,a*.917,w*(x/2+.018)),f(p,.018,a*.17,x+.018,w*(o/2+.018),a*.917,0),f(v,o*.135,a*.17,.009,0,a*.917,w*(x/2+.029)),f(v,.009,a*.17,o*.135,w*(o/2+.029),a*.917,0);f(v,o+.059,.009,o*.135,0,a+.033,0),f(v,o*.135,.009,x+.059,0,a+.034,0);for(const w of[-1,1])for(const b of[!0,!1]){const P=new mi((b?[[0,0,0],[.18,.16,-.03],[.282,.137,.025],[.235,.041,.084],[0,0,0]]:[[0,.01,0],[.112,.049,.16],[.18,.008,.32],[.209,0,.417],[.234,-.162,.479]]).map(([H,U,X])=>new Y(H*w*o,a+.044+U*o,X*o))),F=new Qe(1,1,4,24),W=F.attributes.position;for(let H=0;H<W.count;H++){const U=Math.floor(H/5)/24,X=H%5/4-.5,G=P.getPoint(U),V=b?new Y(.024,.43*Math.sin(U*5),1):new Y(1,.032,.06);G.addScaledVector(V,o*X*.11),G.y+=.009*Math.sin(X*Math.PI*2),!b&&U===1&&(G.y+=(.5-Math.abs(X))*.06),W.setXYZ(H,G.x,G.y,G.z)}F.computeVertexNormals(),v.push(F.toNonIndexed())}f(v,.105,.078,.096,0,a+.064,0),h.add(new ie(Is(g),u),new ie(Is(m),d),new ie(Is(y),Fa(12554088,!1,t)));const M=new De,A=new De;A.add(new ie(Is(p),u),new ie(Is(v),d)),A.position.set(0,-a,x/2),M.add(A);const R=e.length===0?_v():e.length===1?Ro(6):zu();h.add(M,R),e.push({lid:M,prize:R,h:a,w:o})}return Object.assign((s,r)=>e.forEach(({lid:o,prize:a,h:l,w:c},f)=>{const h=s===f?r:0,u=$t.smoothstep(h,.4,1);o.position.set(0,l+Math.min(1,h*6)*.085,-c*.41),o.rotation.x=-2.37*$t.smoothstep(h,.08,.97),a.visible=h>0&&u<.44,a.position.set(0,.13+u*(l+.096),.048*u),a.scale.setScalar(.52+u*c*.84),a.rotation.set(-.53,.32*Math.sin(u*6.28),-.11)}),{prizes:e.map(s=>s.prize)})}Wh();const ei=Dr(),Ve=document.createElement("canvas"),Gu=ei.get("quality")==="light",fo=Gu?null:Ve.getContext("webgl2",{antialias:!1,alpha:!1});if(!fo)Na(Gu?"轻量欣赏":"此浏览器未启用 WebGL 2");else if(Vu(fo).ceiling<1536)Na("可用画幅较小");else{Lx(fo,Ve);try{zx(fo)}catch(i){console.error(i),Na("三维画面初始化失败")}}function zx(i){const t=Vu(i),e=new q1({canvas:Ve,context:i}),n=matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0,s=()=>n&&t.tier==="auto",r=()=>t.budget?0:Math.min(s()?2:4,t.samples);e.info.autoReset=!1,e.setClearAlpha(0),document.body.append(Ve);const o=new kv(Ve),a=o.camera,l=Ct=>document.getElementById(Ct),c={value:0},f={value:ei.get("style")==="A"?0:1},h=Rx(),u={light:c,paint:f,aurora:h.aurora,hue:h.hue},d=new zs,p=new zs;d.fog=new Jl(6979762,.025);const v=new Ao(12247039,2.08);v.position.set(6,9,-4);const g=new Ao(9026298,1.14);g.position.set(-6,4,3);const m=new jc(16757069,6,5),y=new jc(16760933,4,6);m.position.set(.1,1.1,2.85),y.position.set(-1.6,3.8,2.4),d.add(v,g,m,y,new Su(13098239,4342122,1.16));let x=+(ei.get("aurora")!=="0"),_=0,T=0;h.aurora.value=x;const M=ei.has("review"),A=Nv(h.far,M&&ei.get("bird")==="B"?"B":"A");document.body.classList.toggle("alternate",M&&ei.get("type")==="B");const R=ux(h.far);d.add(o.optics.tube),p.add(o.optics.aperture);const w=new De;w.add(h.mesh),p.add(w);const b=new $l(1,1,Xi),P=Fx(b,h.hue),F=rv(b);p.add(F.mesh);const W=ei.get("sky"),H=W==="still"?0:W==="expressive"?1.68:1;M&&ei.has("sky")&&(P.mesh.visible=!1,l("snow").ariaPressed="false");const U=new qi(1,1,{samples:r(),depthTexture:b});U.texture.colorSpace=kn;const X=new ie(new Qe(2,2),new Ee({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{picture:{value:U.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D picture;varying vec2 st;
  void main(){vec4 c=texture2D(picture,st);gl_FragColor=sRGBTransferOETF(vec4(c.rgb/max(.001,c.a),c.a));}`}));X.renderOrder=5,X.frustumCulled=!1,p.add(X,P.mesh,P.trail);const G=new hu(128,{generateMipmaps:!0,minFilter:Bi}),V=J1(U.texture,G.texture),tt=new lu(.1,230,G);tt.position.set(0,2.74,0);const rt=new zs,yt=uv(d,u),Dt=kx(rt,f),Zt=wx(d,_x(d,u));Zt(-1,0,[]);const Wt=Px(rt,u,G.texture),le=Nx(b,Wt.memoryCenters);p.add(le.mesh),Dt(-1,0),d.add(rt);let it=-1/0,et=!1,pt=!0,bt=!1,Lt=0,te=0;const me=new K1(Ve),I=ox(d,me,o,Wt,Dt,Zt,()=>{pt=!0},P.guide,P.way);c.value=Number(I.lit);const ut=new _e;let at=0,nt=0,j=-2,xt=-1,ot=0;function wt(Ct=!1){rt.visible=!1;const N=P.trail.visible;if(P.trail.visible=!1,F.mesh.visible=!1,h.update(tt.position),X.visible=P.mesh.visible=!1,le.mesh.visible=!1,Ct){tt.coordinateSystem!==e.coordinateSystem&&(tt.coordinateSystem=e.coordinateSystem,tt.updateCoordinateSystem()),tt.updateMatrixWorld();const ft=tt.children[ot];G.texture.generateMipmaps=!1,e.setRenderTarget(G,ot),e.render(p,ft),e.autoClear=!1,G.texture.generateMipmaps=ot===5,e.render(d,ft),e.setRenderTarget(null),++ot===6&&(G.texture.needsPMREMUpdate=!0)}else tt.update(e,p),e.autoClear=!1,tt.update(e,d);e.autoClear=!0,X.visible=rt.visible=!0,P.mesh.visible=l("snow").ariaPressed==="true",P.trail.visible=N,bt=!Ct||ot===6,bt&&(pt=!0)}let Vt=1,Ot=16,C=0,S=0,z=ei.has("redraw"),K=0,ct=0,$=!0;const kt=[1,.91,.82,.73],Mt=ei.has("fixed");function At(){const Ct=Ve.clientWidth,N=Ve.clientHeight;if(!Ct||!N)return;a.aspect!==Ct/N&&o.resize(Ct/N);const ft=Math.min(devicePixelRatio,t.budget?1:a.aspect<1?1.6:1.25,Math.min(t.ceiling,t.budget?1280:2560)/Math.max(Ct,N));Ve.width===Math.floor(Ct*ft*Vt)&&Ve.height===Math.floor(N*ft*Vt)&&U.width===Ve.width&&U.height===Ve.height||(e.setDrawingBufferSize(Ct,N,ft*Vt),U.setSize(Ve.width,Ve.height),pt=!0)}function It(Ct,N,ft){if(!(Mt||t.tier==="high")){if(s()&&!t.budget){if($||ft||!bt){$=!1;return}if(!N){C=0,K=0;return}ct+=Ct,Ot=Ot*.9+Ct*100,C=Ot>18.5?C+1:Math.max(0,C-1),K=Ot<14?K+Ct:0;const mt=kt.indexOf(Vt),Tt=C>=10&&ct>.65?Math.min(3,mt+1):K>4&&ct>4?Math.max(0,mt-1):mt;Tt!==mt&&(Vt=kt[Tt],C=K=ct=0,Ot=16,At(),$=!0);return}if(ft&&(!N||Vt<1)){S=0,C=0;return}if(!N){S+=Ct,C=0,S>.61&&Vt!==1&&(Vt=1,At());return}S=0,Ot=Ot*.89+Ct*110,C=Ot>20?C+1:Math.max(0,C-1),C>=10&&Vt>.74&&(Vt=Vt===1?.81:.72,At(),C=0,Ot=16)}}function vt(){xn(l("quality"),"画质 · "+{auto:"自动",low:"轻盈",high:"精细"}[t.tier]),Vt=1,Ot=16,C=K=ct=0,$=!0;const Ct=r();Ct!==U.samples&&(U.dispose(),U.samples=Ct),At()}l("quality").onclick=()=>{t.change(),vt()},l("lite").onclick=()=>location.assign(cc("light")),vt(),window.addEventListener("resize",At),window.visualViewport?.addEventListener("resize",At),window.addEventListener("pageshow",At);function St(Ct,N,ft){const mt=l(Ct),Tt=String(N);mt.ariaPressed!==Tt&&(mt.ariaPressed=Tt),ft&&xn(mt,ft)}function Ft(Ct){f.value=Ct,h.amount.value=Ct?1:.77,h.strength.value=Ct?1:.68,St("style",!!Ct,Ct?"画境 B":"光影 A"),pt=!0}Ft(f.value),l("style").onclick=()=>Ft(1-f.value),l("sky").onclick=()=>{x=1-x,St("sky",!!x)},l("snow").onclick=()=>St("snow",P.mesh.visible=!P.mesh.visible),l("zoom").onclick=()=>o.close(),St("sky",!!x),document.body.classList.toggle("clear",ei.has("clean"));function Ht(Ct){if(document.hidden||i.isContextLost())return;const N=Math.max(0,Math.min((Ct-T)*.001,1)),ft=Math.min(N,o.walking&&!o.traveling?.05:.1);T=Ct,I.reduced||(_+=ft),P.time.value=h.time.value=_;const mt=I.reduced||t.budget?0:H;h.ink.value+=ft*mt,h.drift.value=1;const{pulse:Tt,t:dt}=I.tick(ft,N);St("zoom",o.closeUp,o.closeUp?"全景":"近看");const ht=(B,st,zt)=>I.reduced||Math.abs(B-st)<.002?st:$t.lerp(B,st,1-Math.exp(-ft*zt)),Bt=I.lit,Xt=dt>=0||I.reduced?8:Bt?Math.min(8,I.lighting*1.26):0;Wt.rise.value!==Xt&&(Wt.rise.value=Xt,et=!0);const xe=dt<0?Number(Bt)*(.21+.79*$t.smoothstep(Xt,0,6.7)+.29*Tt):1+.43*Math.sin(Math.min(1,dt/7)*Math.PI)+.085*Math.sin(Math.min(dt,8)*2.356),ne=dt<0?x:x*(1+.54*$t.smoothstep(dt,4,15));c.value!==xe&&(et=!0),(dt<12&&(h.aurora.value!==ne||xt!==dt)||xt<12&&dt>=12)&&(pt=!0),xt=dt,c.value=ht(c.value,xe,6),h.aurora.value=ht(h.aurora.value,ne,3),m.intensity=c.value*7.4,y.intensity=c.value*3.3;const pe=!a.matrixWorld.equals(ut)||at!==a.zoom||nt!==a.fov;if(at=a.zoom,nt=a.fov,It(ft,pe||Tt>0,I.filming),I.snapshot){const B=t.budget?1600:a.aspect<1?2160:2560,st=t.budget?155e4:a.aspect<1?254e4:41e5,zt=Ve.clientWidth,qt=Ve.clientHeight;e.setPixelRatio(Math.min(t.ceiling/Math.max(zt,qt),B/Math.max(zt,qt),Math.sqrt(st/(zt*qt)))),U.setSize(Ve.width,Ve.height),pt=!0}x&&_-j>1.6&&(j=_,pt=!0),h.colour(_),dt>=0&&h.hue.value.lerp(new D(.221,.691,.618),$t.smoothstep(dt,4,14)*.82),A(dt,ft,I.reduced,t.budget,!!x),R(I.visitor,I.reduced),P.configure(Ve.height,a,t.budget,ft,I.reduced),le.update(a,Ve.height,_,o.optics.through||I.filming?0:Wt.memoryCount),F.update(I.gathering,_,a,Ve.height,t.budget||Vt<1,I.reduced,o.optics.through||I.filming),h.update(a.position),e.info.reset(),et&&(!n||dt>=0||Ct-it>=1e3/60-.8)&&(pt=!0);const nn=!o.optics.through&&(pt||pe||z);if(X.visible=!o.optics.through,nn){const B=t.budget||a.position.length()>12.45||Vt<1?0:o.current.zoom>.71?2:1;Wt.drift(I.reduced?0:_,a),Wt.update(B);for(const st of yt)st.children[2].visible=st.position.distanceToSquared(a.position)<(Vt<1?163:488);e.setRenderTarget(U),e.render(d,a),e.info.render.calls,e.info.render.triangles,e.setRenderTarget(null),ut.copy(a.matrixWorld),pt=!1,it=Ct,et=!1}const Jn=P.mesh.visible;o.optics.through&&(P.mesh.visible=!1);const Oe=P.trail.visible;(o.optics.through||I.filming||I.cleanView)&&(P.trail.visible=!1),e.render(p,a),P.trail.visible=Oe,P.mesh.visible=Jn,me.draw(e,Ve),V(e,_),I.snapshot&&(I.save(),At()),Lt&&n&&!bt&&wt(!0),Lt||(Lt=performance.now(),xn(l("loading"),"拾起星光…"),n||requestAnimationFrame(()=>requestAnimationFrame(()=>wt()))),(bt||n)&&!te&&(te=performance.now(),l("enter").disabled=l("byFoot").disabled=!1,l("byFilm").disabled=I.reduced,l("withSound").disabled=typeof AudioContext>"u",l("loading").hidden=!0)}Ve.addEventListener("webglcontextrestored",()=>{pt=!0,ot=0,bt=!1,n||wt()});const Et=()=>{T=performance.now(),$=!0,Ot=16,C=K=0,document.hidden||(pt=!0,At())};document.addEventListener("visibilitychange",Et),window.addEventListener("pageshow",Et),e.setAnimationLoop(Ht)}
