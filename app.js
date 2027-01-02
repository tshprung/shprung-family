const $=q=>document.querySelector(q), book=$('#book'),show=$('#show'),viewer=$('#viewer');
const en=new URLSearchParams(location.search).get('lang')==='en'?1:0;
const t=(h,e)=>en?e:h, lang=t('he','en');
document.documentElement.dir=t('rtl','ltr');
document.documentElement.lang=lang;
const family=t('משפחת שפרונג','The Shprung Family'),place=t('מפוטוק גורני לבית יהושע','From Potok Górny to Beit Yehoshua');
document.title=family+' | '+place;
const nav=t('הסיפור','The story'), tree=t('עץ המשפחה','Family tree'),refs=t('מקורות','Sources'),watch=t('לצפייה','Watch'),read=t('לקריאה','Read'),again=t('לצפייה חוזרת','Replay'),shut=t('סגירה','Close');
const num=i=>String(i+1).padStart(2,'0');
const sources=[
['https://www.szukajwarchiwach.gov.pl/jednostka/-/jednostka/10490832','ארכיון המדינה בזמושץ׳ · טרנוגרוד, לידה 51 משנת 1877, סריקה 29','State Archives in Zamość · Tarnogród, birth 51 of 1877, scan 29'],
['https://www.szukajwarchiwach.gov.pl/jednostka/-/jednostka/10503757','ארכיון המדינה בזמושץ׳ · פוטוק, נישואים 10 משנת 1884, סריקה 130','State Archives in Zamość · Potok, marriage 10 of 1884, scan 130'],
['https://jewishgen.org/yizkor/tarnogrod/tar524.html','משה שפרונג על החיים בפוטוק גורני · ספר הזיכרון לטרנוגרוד, עמ׳ 524–527','Moshe Sprung on village life · Tarnogród memorial book, pp. 524–527'],
['https://www.polska1926.pl/uploads/volumes/016/0109.jpg','בית הספר בפוטוק גורני, 1926 · כרך 16, עמ׳ 109, הטור האמצעי','Potok Górny school, 1926 · volume 16, p. 109, middle column'],
['https://jewishgen.org/yizkor/tarnogrod/tar585.html','הקדשת האחים לזכר המשפחה · ספר הזיכרון לטרנוגרוד, עמ׳ 586–587','The brothers’ dedication · Tarnogród memorial book, pp. 586–587'],
['https://collections.yadvashem.org/he/righteous/4034604','יד ושם · יאן וקטרז׳ינה גרום, חסידי אומות העולם, תיק 6401','Yad Vashem · Jan and Katarzyna Grum, Righteous Among the Nations, file 6401'],
['https://www.beit-yehoshua.co.il/אירנה-ושלמה-שפרונג/','אירנה ושלמה שפרונג · זיכרונות המשפחה באתר בית יהושע','Irena and Shlomo Shprung · Family recollections, Beit Yehoshua'],
['https://www.ancestry.com/last-name-meaning/sprung','מילון שמות המשפחה האמריקניים · הערך Sprung','Dictionary of American Family Names · Sprung'],
['https://encyclopedia.yivo.org/article.aspx/names_and_naming','אנציקלופדיית ייווא · שמות משפחה אצל יהודי מזרח אירופה','YIVO Encyclopedia · Names and Naming']
];
const illustration=i=>chapters[i].image.startsWith('art/');
const citations=c=>c.links?'<span class="citations">'+c.links.map(s=>'<a href="'+s[0]+'" target="_blank" rel="noopener noreferrer">'+s[1+en]+' ↗</a>').join(' · ')+'</span>':'';
const picture=i=>{let c=chapters[i],img='<img src="'+c.image+'" alt="'+c.cap[en]+'" loading="lazy">';return '<figure>'+(illustration(i)?img:'<button class="zoom" data-image="'+i+'" aria-label="'+t('הגדלה','Enlarge')+' · '+c.cap[en]+'">'+img+'<span>＋</span></button>')+'<figcaption>'+c.cap[en]+citations(c)+'</figcaption></figure>'};
const txt=(h,e)=>'<p>'+t(h,e)+'</p>';
const details='<details><summary>'+t('מה פירוש השם שפרונג?','What does Shprung mean?')+'</summary>'+txt('בגרמנית וביידיש פירוש המילה שפרונג הוא קפיצה או דילוג. ייתכן שהשם נבחר ככינוי או כשם משפחה חדש.','The German and Yiddish word means a jump or leap. The surname may have begun as a nickname or a newly chosen family name.')+txt('כשיוזף השני חייב את יהודי ממלכתו לאמץ שמות משפחה קבועים ב־1787, טרנוגרוד הייתה תחת שלטון אוסטרי. ייתכן שהשם נבחר באזור הזה. עדיין לא ידוע מתי משפחתנו החלה להשתמש בו או אם חיה אי פעם בגרמניה.','Tarnogród was under Austrian rule when Joseph II required Jews in his empire to adopt fixed surnames in 1787. The family could have taken the name locally. We do not yet know when they adopted it or whether they ever lived in Germany.')+'</details>';
const pair=(a,b)=>'<div class="pair"><b>'+a+'</b><span>'+b+'</span></div>';
const branch=(a,b,c)=>'<div class="branch"><div class="parents">'+a+b+'</div><div class="child">'+c+'</div></div>';
const left=branch(pair(t('יצחק שלמה שפרונג','Icek Szlema Szprung'),t('ביילה בסוביץ׳','Bajla Basowicz')),pair(t('מתתיהו אלטפלד','Matys Altfeld')+' *',t('ביילה ליפינר','Bajla Lipiner')),pair(t('ישראל שפרונג','Srul Szprung'),t('רייזל אלטפלד','Rajzla Altfeld')));
const right=branch(pair(t('יאן גרום','Jan Grum'),t('אווה צ׳וויקלה','Ewa Ćwikła')),pair(t('יוזף קרוק','Józef Kruk'),t('מריאנה ולודה','Marianna Waluda')),pair(t('יאן גרום','Jan Grum'),t('קטרז׳ינה קרוק','Katarzyna Kruk')));
const mainTitle=t('שלמה שפרונג ואירנה גרום','Shlomo Shprung and Irena Grum');
const header='<header><a class="brand" href="#home"><img src="mark.svg" alt="">'+family+'</a><nav><a href="#story">'+nav+'</a><a href="#tree">'+tree+'</a><a href="#refs">'+refs+'</a></nav><a class="language" href="'+t('?lang=en','?lang=he')+(['#discoveries','#ch9','#ch10','#ch11'].includes(location.hash)?location.hash:'')+'">'+t('English','עברית')+'</a></header>';
const hero='<section id="home"><div class="intro"><small>'+place+'</small><h1>'+family+'</h1>'+txt('שלמה שפרונג ואירנה גרום גדלו בשכנות בכפר קטן בפולין. זה הסיפור על שתי המשפחות שלהם ועל הבית שהקימו יחד בארץ.','Shlomo Shprung and Irena Grum grew up as neighbours in a Polish village. This is the story of their two families and the home they made together in Israel.')+'<div class="actions"><button id="watch"><i></i>'+watch+'<span dir="ltr">2:33</span></button><a href="#story">'+read+' ↓</a></div><a class="discover" href="#tree">'+t('לכל ענפי עץ המשפחה','Explore the extended family tree')+' ↓</a></div></section>';
const chapter=(c,i)=>'<section '+(i===0?'id="story"':i===7?'id="discoveries"':'id="ch'+(i+1)+'"')+' class="chapter '+(c.dark?'dark':'')+'"><div class="spread"><article><small><bdi>'+num(i)+'</bdi> &nbsp; / &nbsp; '+c.date[en]+'</small><h2>'+c.title[en]+'</h2>'+c.text[en].map(p=>'<p>'+p+'</p>').join('')+(i===4?details:'')+'</article><div>'+picture(i)+(i===0?'<img class="signature" src="records/signature.png" alt="יצחק שלמה שפרונג">':'')+'</div></div></section>';
book.innerHTML=header+'<main>'+hero+chapters.map(chapter).join('')+
'<section id="tree"><small>'+t('שלושה דורות · תקציר','Three generations · overview')+'</small><h2>'+tree+'</h2><div class="branches">'+left+right+'</div><div class="union">'+mainTitle+'<span>'+t('נישאו בוורוצלב, 25 באפריל 1946','Married in Wrocław, 25 April 1946')+'</span></div><p class="note">'+t('* זהות הוריה של רייזל נתמכת בכמה רשומות. באחד הפנקסים שמה הפרטי שונה, ולכן הזיהוי עדיין אינו ודאי.','* Several records support the identification of Rajzla’s parents. A different first name in one register leaves some uncertainty.')+'</p><p class="note"><a href="https://tshprung.github.io/shprung-family/?lang='+lang+'#tree">'+t('לעץ המשפחה המלא באתר ↗','Open the extended family tree online ↗')+'</a></p></section>'+
'<section id="refs"><div><h2>'+refs+'</h2>'+txt('הקטעים המצולמים לקוחים ממסמכים היסטוריים. הנופים והאונייה הם איורים שנוצרו עבור הסיפור.','The reproductions are excerpts from historical records. The landscapes and ship are illustrations created for this story.')+
'<ol>'+sources.map(s=>'<li><a target="_blank" rel="noopener noreferrer" href="'+s[0]+'">'+s[1+en]+' ↗</a></li>').join('')+
'<li>'+t('בית המשפט בבילגוריי, תיק Zg. 10/46. ארכיון לובלין, שלוחת קרשניק, דף 137א.','Biłgoraj court, Zg. 10/46. Lublin State Archives, Kraśnik branch, p. 137A.')+'</li><li>'+t('רישום הנישואים של שלמה ואירנה ורשימת נוסעי ״גלילה״, ארכיון המשפחה.','Shlomo and Irena’s marriage record and the Galila passenger list, family archive.')+'</li><li>'+t('המכון ההיסטורי היהודי בוורשה, כרטיס רישום 303/V/425 Sz bn 2370 ואישורי הגירה 303/XIV/271, דפים 37 ו־135.','Jewish Historical Institute, Warsaw. Registration card 303/V/425 Sz bn 2370 and emigration certificates 303/XIV/271, folios 37 and 135.')+'</li></ol><div class="actions"><a href="family-'+lang+'.pdf?v=6" download>'+t('הורדת הסיפור','Download story')+' · PDF</a><a href="#home">'+t('להתחלה','Back to top')+' ↑</a></div></div></section></main>';
const closeBtn='<button class="x" aria-label="'+shut+'">×</button>';
document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{let c=chapters[b.dataset.image];viewer.innerHTML=closeBtn+'<figure><img src="'+c.image+'" alt="'+c.cap[en]+'"><figcaption>'+c.cap[en]+'</figcaption></figure>';viewer.showModal();viewer.querySelector('.x').onclick=()=>viewer.close()});
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
const slides=chapters.map((c,i)=>({src:c.image,title:c.title[en],line:c.short[en],date:c.date[en]}));
slides[0].src='records/signature.png';
slides.splice(4,0,{src:'art/night.svg',title:t('לזכרם','In remembrance'),date:t('משפחת שפרונג','The Shprung family'),line:t('מבין ששת הילדים שרדו שלמה ומשה. הוריהם ישראל ורייזל, רבקה, שמעון מאיר, מתתיהו ולאה נרצחו בשואה.','Shlomo and Moshe survived. Their parents Srul and Rajzla and their siblings Rivka, Shimon Meir, Matityahu and Leah were murdered in the Holocaust.')});
slides.splice(6,0,{src:'records/birth-1877.jpg',title:t('שפרונג','Shprung'),date:'Sprung · Szprung · Shprung',line:t('פירוש השם בגרמנית וביידיש הוא קפיצה או דילוג. מתי בחרה המשפחה בשם הזה? השאלה הזו עדיין פתוחה.','In German and Yiddish the word means a jump or a leap. When the family adopted it remains an open question.')});
const times=[11,10,12,15,12,12,10,11,12,12,12,12,12];
let pos=0,elapsed=0,playing=false,stamp=0,frame=0;
show.innerHTML='<div class="stage"><div class="top">'+closeBtn+'<span></span></div><div class="screen"></div><div class="control"><progress max="153"></progress><div><button id="prev">'+t('הקודם','Previous')+'</button><button id="pause"></button><button id="next">'+t('הבא','Next')+'</button></div></div></div>';
function redraw(){const s=slides[pos];show.querySelector('.screen').innerHTML='<div class="frame"><img src="'+s.src+'" alt=""></div><section><small>'+s.date+'</small><h2>'+s.title+'</h2><p>'+s.line+'</p></section>';show.querySelector('.top span').textContent=family+'   ·   '+(pos+1)+' / '+slides.length;$('#prev').disabled=!pos;$('#next').textContent=pos===slides.length-1?shut:t('הבא','Next');setProgress()}
function setProgress(){show.querySelector('progress').value=times.slice(0,pos).reduce((a,b)=>a+b,0)+elapsed}
function move(step){if(pos+step>=slides.length){show.close();return}pos=Math.max(0,pos+step);elapsed=0;stamp=performance.now();redraw();buttonText()}
function buttonText(){$('#pause').textContent=playing?t('השהיה','Pause'):elapsed>=times[pos]?again:t('המשך','Play')}
function play(value){playing=value;stamp=performance.now();cancelAnimationFrame(frame);buttonText();if(value)frame=requestAnimationFrame(tick)}
function tick(now){if(!playing)return;elapsed+=Math.max(0,now-stamp)/1000;stamp=now;if(elapsed>=times[pos]){if(pos===slides.length-1){elapsed=times[pos];setProgress();play(false);return}move(1)}setProgress();frame=requestAnimationFrame(tick)}
$('#watch').onclick=()=>{pos=elapsed=0;redraw();show.showModal();play(true)};
$('#pause').onclick=()=>{if(elapsed>=times[pos])move(-pos);play(!playing)};
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
show.querySelector('.x').onclick=()=>show.close();show.onclose=()=>play(false);
show.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key===t('ArrowLeft','ArrowRight')?1:-1)}else if(e.key===' '&&e.target===show){e.preventDefault();$('#pause').click()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&show.open)play(false)});
let previouslyOpen=false;window.onbeforeprint=()=>{previouslyOpen=$('details').open;$('details').open=true};window.onafterprint=()=>{$('details').open=previouslyOpen};
