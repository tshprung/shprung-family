(()=>{
// People occur once. Only initials are stored for recent generations.
// Rows contain a key, Hebrew and English labels, and an optional year or life span.
const register = `
a|שלמה יצחק שפרונג|Shlomo Yitzhak Shprung|1919–2002
b|אירנה גרום|Irena Grum|1927–2015
c|י׳ · בן|I. · son
d|ש׳ · בת|S. · daughter
e|ש׳ · בן|S. · son
f|ט׳ · נכד|T. · grandson
sr|ישראל שפרונג|Srul Szprung
ra|רייזל אלטפלד|Rajzla Altfeld|1889
ri|רבקה שפרונג|Rywka Szprung|1915
za|שלמה זלצמן|Shlomo Zaltzman
dr|דרזל זלצמן|Drezl Zaltzman
mo|משה אפרים שפרונג|Moshe Efraim Shprung|1921
si|שמעון מאיר שפרונג|Shimon Meir Shprung|1924
ma|מתתיהו שפרונג|Matityahu Shprung|1928
le|לאה שפרונג|Leah Shprung
ic|יצחק שלמה שפרונג|Icek Szlema Szprung|≈1857
ba|ביילה בסוביץ׳|Bajla Basowicz|≈1857
sj|שמואל יענקל שפרונג|Szmul Jankiel Szprung|1877
md|מרדכי שפרונג|Mordko Szprung|≈1884
br|בריינה רבקה פרוסט|Brana Rywka Frost|≈1886
lz|לזר|Lazar
bf|בלימה פרוסט|Blima Frost
am|אברהם משה שפרונג|Abram Moszko Szprung|1907
mb|מריה בלימה שפרונג|Marja Blima Szprung|1911
sz|שמאי שפרונג|Szama Szprung|1912
mk|מלכה שפרונג|Malka Szprung|1916
se|שבע שפרונג|Szejwa Szprung|1917
rk|רבקה שפרונג|Rywka Szprung|1886
jp|יענקל פרסברג|Jankiel Presberg|≈1880
ij|יצחק פרסברג|Icek Presberg
hj|חיה שפרונג|Chaja Szprung
pm|משה פרסברג|Moszko Presberg|1909
pl|אברהם לייב פרסברג|Abram Lejba Presberg|1910
ps|שלמה פרסברג|Szloma Presberg|1915
pd|מרדכי פרסברג|Mordko Presberg|1919
pc|חנה פרסברג|Chana Presberg|1921
pp|פ׳|P.
jo|יוסף שפרונג|Józef Szprung|≈1888
fa|פייגה בלוטמן|Fajga Blutman
wo|וולף בלוטמן|Wolf Blutman
bl|בלימה פרלה צוקר|Blima Perla Cukier
jr|רבקה שפרונג|Rywka Szprung
bi|ביילה שפרונג|Bila Szprung
to|ט׳ · בת|T. · daughter
cp|חנה פסיה שפרונג|Chana Pesia Szprung|≈1896–1900
mt|מתתיהו אלטפלד|Matys Altfeld
bp|ביילה ליפינר|Bajla Lipiner|≈1866
ry|ריקל אלטפלד|Rykla Altfeld
ge|גדליה רדל|Gedalia Redel
rc|רחל רדל|Rachel Redel
gm|מיכאל רדל|Mekhael Redel
gr|רחל|Rakhel
yc|יונה חיים אלטפלד|Jojna Chaim Altfeld|≈1898
tb|טויבה ברויט|Tauba Brojt
hm|הרשקו מיילך אלטפלד|Herszko Majlech Altfeld|≈1907–1923
sy|שמעון אלטפלד|Szymon Altfeld|≈1822–1896
mf|מינדלה פרידמן|Mindla Fridman
mn|מניס אלטפלד|Manys Altfeld
dw|דבורה רבקה קרופט|Dwojra Rywka Kruft
me|מיילך פרידמן|Mejlech Fridman
ch|חיה|Chaja
el|אליה חיים אלטפלד|Ela Chaim Altfeld|≈1876
es|אסתר לאקס|Estera Laks|≈1874–1910
sl|שלמה לאקס|Szlema Laks
cl|חיה למר|Chaja Lemer
mj|מאיר ליפינר|Majer Lipiner
fr|פריידלה שניס|Frajdla Sznys
jg|יאן גרום|Jan Grum|1901–1946
kk|קטרז׳ינה קרוק|Katarzyna Kruk|1903
mi|מ׳ · בן|M. · son
lk|ל׳ · בת|L. · daughter
ja|יאן גרום|Jan Grum|≈1861
ew|אווה צ׳וויקלה|Ewa Ćwikła|≈1865
st|שצ׳פן גרום|Szczepan Grum
mz|מריאנה בזן|Marianna Bazan
tc|תומאש צ׳וויקלה|Tomasz Ćwikła
ag|אגניישקה קרוק|Agnieszka Kruk
jg2|יוזף גרום|Józef Grum|≈1870
ad|אנה דוב|Anna Dub
mg|מריאנה גרום|Marianna Grum|1903
jk|יוזף קרוק|Józef Kruk|≈1863
mw|מריאנה ולודה|Marianna Waluda|≈1866
mg2|מריאנה גרום|Marianna Grum|1897–1974
wg|ואווז׳ינייץ גרום|Wawrzyniec Grum|≈1867
rd|רוזליה דוב|Rozalia Dub|≈1865
jd|יאן דוב|Jan Dub
zg|זופיה גרום|Zofia Grum|1886
eg|אווה גרום|Ewa Grum|1894
kw|מריאנה קרוק|Marianna Kruk|1891
wk|וויצ׳ך קרוק|Wojciech Kruk|1895
jk2|יוזף קרוק|Józef Kruk|1898
ak|אנה קרוק|Anna Kruk|1896
kz|קז׳ימייז׳ קרוק|Kazimierz Kruk|1900
mr|משה רובין שפרונג|Moszko Rubin Szprung|≈1834
rp|רבקה פך|Rywka Pech
su|שרה מינדלה שפרונג|Sura Mindla Szprung|≈1867
sa|שמשון לייטר|Samson Lajter
jl|יענקל לייטר|Jankiel Lajter|1893
sm|שמואל שפרונג|Szmul Szprung
kn|מינדלה קנוכן|Mindla Knochen
zu|שרה זילברצווייג|Sura Zilbercwajg
sh|שמואל שפרונג|Szmul Szprung|≈1883
ru|רוחלה אקסט|Ruchla Akst
pi|פנחס אקסט|Pinkwas Akst
cf|חיה אסנה פפר|Chaja Asna Fefer
ab|אברהם שפרונג|Abram Szprung|1906
gt|גיטל|Gitl
yo|י׳ · בן|Y. · son
ms|משה שפרונג|Moszko Szprung|1912–1912
rr|רבקה שפרונג|Rywka Szprung
we|וולי שפרונג|Welie Szprung
ei|אייזיג שפרונג|Eisig Szprung
cr|חנה רוזנפלד|Chana Rozenfeld
ta|ט׳|T.
ha|חיים שפרונג|Chaim Szprung|1889
re|רבקה פרסברג|Rywka Presberg|≈1885
ip|יצחק פרסברג|Icek Presberg
hc|חנה שפרונג|Chana Szprung
mp|מינדלה פרסברג|Mindla Presberg|≈1870
az|אברהם זלוטניק|Abram Zlotnik
ml|משה לייטר|Moszek Lajter
cs|חיה שמירר|Chaja Szmirer
zu1|אברהם זילברצווייג|Abram Zilbercwajg
zu2|חיה קון|Chaja Kon
az1|לייב הרשקו זלוטניק|Lejba Herszko Zlotnik
az2|שרה פריידה פליישר|Sura Frajda Flejszer
sf|שרה רייזל פלדמן|Sura Rajzla Feldman
`.trim().split('\n').map(line=>line.split('|'));


// Parents, children, description and supporting records. A ? marks a tentative link.
const homes = [
['a b','c d e','וורוצלב · 1946','Wrocław · 1946','שלמה ואירנה נישאו ב־25 באפריל. שני ילדים הפליגו איתם ב״גלילה״ ב־1950. בנם הצעיר נולד בישראל.','Shlomo and Irena married on 25 April. Two children travelled with them on the Galila in 1950. Their younger son was born in Israel.','story family'],
['e','f','בישראל','In Israel','ענף אחד של הדור הבא. הפרטים כאן מבוססים על עדות המשפחה.','One line of the next generation, as told by the family.','family'],
['sr ra','ri a mo si ma le','פוטוק גורני · שישה ילדים','Potok Górny · Six children','שלמה ומשה שרדו את השואה. בהקדשה משותפת הם הנציחו את הוריהם, אחיהם ואחיותיהם. שנת הלידה של ישראל שונה ממסמך למסמך.','Shlomo and Moshe survived the Holocaust. Together they commemorated their parents and siblings. The records disagree about Srul’s birth year.','mem family'],
['ri za','dr','בתה של רבקה','Rywka’s daughter','האחים זכרו את דרזל כאחייניתם. ברשימה אחרת בספר היא מופיעה לצד ילדי ישראל ורייזל. שם משפחתו של בעלה של רבקה נכתב אחרת באחד הסיפורים.','The brothers remembered Drezl as their niece. Another list places her among Srul and Rajzla’s children. One account gives a different surname for Rywka’s husband.','mem roll'],
['ic ba','sj md rk jo sr cp?','פוטוק · 1877','Potok · 1877','שמות ההורים מופיעים בלידות ובנישואים ובתיק בית המשפט של ישראל. ברישום הפטירה של חנה פסיה חסר שם הנעורים של האם.','Births, marriages and Srul’s court file name the parents. Chana Pesia’s death record lacks her mother’s maiden name.','b1 b23 b24 b30 b33 court'],
['md br','am mb? sz mk? se','טרנוגרוד · 1907','Tarnogród · 1907','ברישום לידת אברהם משה נכתב פאס. בנישואים מופיעים גם פרוסט וגם פאס. מלכה מזכירה בהקדשה מפריז את משה, שמאי, בלומה ובת שבע. ברשימת בעלי מלאכה מטרנוגרוד מ־1942 מופיעים משה, שמאי ושבע. בשני המקורות חסרים שמות ההורים.','Abram Moszko’s birth entry uses Fas. The marriage gives Frost and Fass. In a dedication from Paris, Malka remembers Moshe, Shamai, Blume and Bat-Sheva. A 1942 list of craftspeople in Tarnogród includes Moszko, Szama and Szejwa. Neither source identifies their parents.','b30 b35 b37 paris roll trades occ1 occ2 occ3 idx'],
['lz bf','br','שיפרקי · גליציה','Szyperki · Galicia','רישום הנישואים של בריינה רבקה מציין את הוריה ואת מקום הולדתה בגליציה.','Brana Rywka’s marriage record names her parents and her birthplace in Galicia.','b30'],
['rk jp','pm pl ps pd pc pp?','מטרנוגרוד לקולנו','From Tarnogród to Kulno','שתי הלידות הראשונות שתועדו היו בטרנוגרוד. בשנת 1920 הסביר יענקל ששירות בצבא עיכב את רישום שלמה, ומחלה של התינוק עיכבה את רישום מרדכי. הילדה האחרונה מופיעה במפתח בלבד.','The first two documented births were in Tarnogród. In 1920 Jankiel said military service delayed Szloma’s registration and illness delayed Mordko’s. The last child appears in an index only.','b30 b32 b33 b38 b39 idx'],
['ij hj','jp','קולנו · 1907','Kulno · 1907','ברישום הנישואים של יענקל שם האם נראה כמו חיה. אצל רבקה פרסברג מופיע השם חנה. טרם הוכח שהיו אחים.','Jankiel’s marriage appears to give Chaja for his mother. Rywka Presberg’s gives Chana. It is unclear whether they were siblings.','b30 b33'],
['jo fa','jr bi to','טרנוגרוד · 1910','Tarnogród · 1910','בתם מסרה דפי עד לזכר הוריה ואחיותיה. שנת לידתה של רבקה בדף העד שונה מזו שבתעודת הלידה.','Their daughter submitted testimony for her parents and sisters. The year she gave for Rywka differs from the birth register.','b33 b37 josef bila'],
['wo bl','fa','משפחת בלוטמן','The Blutman family','רישום הנישואים מסביר מדוע מופיעים במשפחה השמות בלוטמן וצוקר.','Fajga’s marriage entry helps explain the two surnames Blutman and Cukier in the family.','b33'],
['mt bp','ra? yc? ry? hm?','אובשה · 1889','Obsza · 1889','תאריך הלידה ושמות ההורים מתאימים לרייזל. ברישום הבית מופיעים שם פרטי ומקום לידה אחרים. שמות ההורים של הילדים האחרים מתאימים, אך לא בכל הרשומות נכתב שם הנעורים של ביילה.','Rajzla’s birth date and parents match the household book, which gives a different first name and birthplace. The other children’s records agree on the parents’ given names, but some omit Bajla’s maiden name.','b11 b13 b40 idx'],
['ry ge','rc','משפחת רדל באובשה','The Redel family of Obsza','יונה הזכיר בדפי עד את אחותו ריקל, את בעלה ואת בתם. שנות הלידה שונות מאלו שבמפתח.','Yona remembered his sister Rikel, her husband and their daughter in testimony. The birth years differ from the index.','rikel gedalia rachel idx'],
['gm gr','ge','הוריו של גדליה','Gedalia’s parents','שמות ההורים נמסרו בדף עד של גיסו יונה.','Yona named Gedalia’s parents in a Page of Testimony for his brother-in-law.','gedalia'],
['yc tb','','טרנוגרוד · 1922','Tarnogród · 1922','ביום 2 במרץ נישא יונה חיים לטויבה. ייתכן שהוא יונה שמסר את דפי העד על משפחת רדל.','Jojna Chaim married Tauba on 2 March. He may be the Yona who gave testimony about the Redel family.','b40 rikel'],
['sy mf','mt? el','טרנוגרוד ובביצה','Tarnogród and Babice','במפתח הנישואים משנת 1888 נכתב משה. בכתב היד נראה שהשם הוא מתתיהו. בפטירת שמעון צוינו חמישה ילדים ללא שמות.','The 1888 marriage index gives Moszko. The handwritten name looks closer to Matys. Szymon’s death record mentions five children without naming them.','b11 b17 b19 idx'],
['mn dw','sy','הוריו של שמעון','Szymon’s parents','בינואר 1896 נרשמה פטירת שמעון בגיל 74. מכאן שנת הלידה המשוערת. שם המשפחה קרופט מופיע במפתח.','Szymon’s death at 74 in January 1896 suggests his approximate birth year. The spelling Kruft comes from the index.','b19 idx'],
['me ch','mf?','טרנוגרוד · 1909','Tarnogród · 1909','מינדלה אלטפלד נפטרה בגיל 70. שמות הוריה נרשמו, אך שם בעלה חסר. ייתכן שזו אשתו של שמעון.','Mindla Altfeld died aged 70. The entry names her parents but omits her husband. She may be Szymon’s wife.','b32'],
['el es','','טרנוגרוד · 1894','Tarnogród · 1894','אליה חיים היה בן 18 ואסתר בת 20 כשנישאו ב־10 באוגוסט. ברישום פטירת אסתר ב־1910 נזכרים בעלה והוריה.','Ela Chaim was 18 and Estera 20 when they married on 10 August. Estera’s 1910 death record confirms her husband and both parents.','b17 b33'],
['sl cl','es','משפחת לאקס','The Laks family','שמות ההורים נרשמו בנישואי אסתר.','Estera’s marriage entry names her parents.','b17'],
['mj fr','bp','טרנוגרוד · 1888','Tarnogród · 1888','כשהתחתנה ביילה אביה כבר לא היה בחיים. אמה פריידלה מוזכרת במתן ההסכמה. לא נמצא קשר מוכח לפייבה ליפינר משנת 1823.','Majer had died by Bajla’s wedding. Her mother Frajdla appears in the consent statement. No proven link reaches Fayba Lipiner in 1823.','b11'],

['jg kk','mi b lk','פוטוק גורני · משפחת גרום','Potok Górny · The Grum family','יד ושם מתאר משפחה עם שישה ילדים. כרגע יש בידינו שמות של שלושה. בשנת 1994 הוכרו יאן וקטרז׳ינה כחסידי אומות העולם.','Yad Vashem describes a family of six children. Three have been identified so far. Jan and Katarzyna were recognised as Righteous Among the Nations in 1994.','grum family'],
['ja ew','zg eg mg2 jg','פוטוק ודומברובקה · 1884','Potok and Dąbrówka · 1884','יאן נולד בפוטוק ואווה בדומברובקה. לפני בנם יאן נולדו זופיה, אווה ומריאנה. במפתח מופיע השם מריאנה וברישום הטבילה מריה.','Jan came from Potok and Ewa from Dąbrówka. Their daughters Zofia, Ewa and Marianna were born before Jan. The index says Marianna, the baptism text Marya.','g84 g86 g94 g97 g01'],
['st mz','ja wg? jg2?','שלושה חתנים מפוטוק','Three grooms from Potok','בנובמבר 1893 נרשמו נישואיהם של יוזף ושל ואווז׳ינייץ בעמודים סמוכים. שניהם מסרו את אותם שמות הורים שמסר יאן בנישואיו ב־1884. כנראה היו אלה שלושה אחים.','Two Grum weddings appear on facing pages in November 1893. Józef and Wawrzyniec named the same parents as Jan at his wedding in 1884. The three were likely brothers.','g84 g93'],
['tc ag','ew','דומברובקה · 1884','Dąbrówka · 1884','הוריה של אווה נכחו בנישואיה. עדיין לא ידוע אם אגניישקה ויוזף קרוק היו קרובי משפחה.','Ewa’s parents attended her wedding. Whether Agnieszka was related to Józef Kruk remains unknown.','g84'],
['jg2 ad','mg','פוטוק · 1893','Potok · 1893','מריאנה נולדה ב־8 בדצמבר 1903. ככל הנראה הייתה בת דודה של יאן, אביה של אירנה.','Marianna was born on 8 December 1903. She was probably a first cousin of Jan, Irena’s father.','g93 g03'],
['jk mw','kw wk ak jk2 kz kk','פוטוק · 1891–1903','Potok · 1891–1903','שש רשומות לידה בפוטוק מציינות את שמות ההורים. מריאנה, שנולדה ב־1891, מופיעה במפתח בשם מריה. אחותה קטרז׳ינה, אמה של אירנה, נולדה כעבור 12 שנה.','Six Potok birth records name the same parents. Marianna, born in 1891, appears as Maria in the index. Her sister Katarzyna, Irena’s mother, was born twelve years later.','g91 g95 g96 g98 g00 g03'],
['mr rp','ic? su','האם זה אותו יצחק שלמה?','Is this the same Icek Szlema?','תעודת פטירה משנת 1913 מתאימה בשמו, בגילו ובכפר מגוריו של יצחק שלמה. היא אינה מציינת אישה או ילדים. הקשר למשפחתנו עדיין בגדר השערה.','A 1913 death record matches Icek Szlema’s name, age and village. It gives no wife or children. The connection to our family remains a hypothesis.','b36 b11'],
['sm kn','mr','טרנוגרוד · 1891','Tarnogród · 1891','ברישום נישואיו השניים של משה רובין נמסרו שמות הוריו. במפתח שם האב הוא שמואל.','Moszko Rubin’s second marriage gives his parents. The index reads his father’s name as Szmul.','b14'],
['su sa','jl','פוטוק · 1888','Potok · 1888','לידת יענקל ב־1893 נרשמה כעבור שלוש שנים. שם המשפחה נקרא גם ליישר במפתח.','Jankiel’s 1893 birth was registered three years later. The index also reads the surname as Lajszer.','b11 b19'],
['mr zu','sh ha','הנישואים השניים · 1891','Second marriage · 1891','בחתונתם הכירו משה רובין ושרה בבנם חיים, שנולד לפני הנישואים. ברישומי הנישואים של שמואל וחיים מופיעים אותם הורים. הקשר ליצחק שלמה דורש אימות.','At their wedding, Moszko Rubin and Sura acknowledged Chaim, born before the marriage. Szmul and Chaim’s marriages name the same parents. The connection to Icek Szlema needs confirmation.','b14 b26 b33'],
['sh ru','ab ms? rr','פוטוק · 1903','Potok · 1903','שמואל זה היה בעלה של רוחלה אקסט. הוא ושמואל יענקל, שנולד ב־1877, היו בנים להורים שונים. ב־1912 נרשמו לידה ופטירה של בן בשם משה. הגיל בפטירה אינו תואם בדיוק.','This Szmul married Ruchla Akst. His parents differ from those of Szmul Jankiel, born in 1877. Moszko’s 1912 birth and a death that year name the same parents, though the age differs.','b26 b29 b35 idx'],
['pi cf','ru','משפחת אקסט','The Akst family','שמות ההורים מופיעים בנישואי רוחלה ב־1903.','Ruchla’s 1903 marriage gives her parents’ names.','b26'],
['ab gt','yo','אולנוב וסיביר','Ulanów and Siberia','בצוואתו משנת 1942 מזכיר שמואל את בנו אברהם, את כלתו גיטל ואת נכדו בסיביר.','In his 1942 testament Shmuel mentions his son Abraham, his daughter-in-law Gitl and their child in Siberia.','will b29'],
['we rr','ta?','סייניאווה ופוטוק · 1936','Sieniawa and Potok · 1936','שני בני הזוג נשאו את השם שפרונג עוד לפני הנישואים. שמות ההורים במפתח הלידה משנת 1938 מתאימים. אין בידינו תעודת הלידה עצמה.','Both partners had the surname Szprung before their wedding. Their names match a 1938 birth index. We have yet to see that birth record.','idx'],
['ei cr','we','סייניאווה','Sieniawa','שמות ההורים על פי מפתח הנישואים משנת 1936.','Parents as listed in the 1936 marriage index.','idx'],
['ha re','','מקולנו לניו יורק?','From Kulno to New York?','חיים ורבקה נישאו ב־1910. השמות והכתובת קושרים אותם ככל הנראה להיימן ורבקה ספרונג בברונקס. תאריכי הלידה של חיים שונים בשתי המדינות.','Chaim and Rywka married in 1910. Names and an address point to Hyman and Rebecca Sprung in the Bronx. The Polish and American birth dates differ.','b33 will bk ny'],
['ip hc','re mp?','שתי כלות מבית פרסברג','Two Presberg brides','בנישואי מינדלה ורבקה נרשמו אותם שמות הורים. אין די מידע כדי לחבר אליהן את יענקל פרסברג.','Mindla and Rywka’s marriages name the same parents. The evidence does not yet connect Jankiel Presberg to these sisters.','b27 b33'],
['mp az','','טרנוגרוד · 1904','Tarnogród · 1904','מינדלה ואברהם נישאו ב־10 בנובמבר 1904.','Mindla and Abram married on 10 November 1904.','b27'],
['ml cs','sa','טרנוגרוד · 1888','Tarnogród · 1888','מפתח הנישואים מציין את שמות הוריו של שמשון. שם המשפחה שלו מופיע גם בכתיב אחר.','The 1888 marriage index gives Samson’s parents. The spelling of his surname varies.','b11 idx'],
['zu1 zu2','zu','בישצ׳ה · 1891','Biszcza · 1891','שמות ההורים מופיעים בנישואי שרה לאלמן משה רובין.','The names appear in Sura’s marriage to the widower Moszko Rubin.','b14 idx'],
['az1 az2','az','טרנוגרוד · 1904','Tarnogród · 1904','שמות ההורים על פי רישום נישואי אברהם ומינדלה.','Abram and Mindla’s marriage entry gives these names.','b27 idx'],
['sf','tb','טרנוגרוד · 1922','Tarnogród · 1922','מפתח הנישואים מציין את שם אמה של טויבה. שמו הפרטי של האב אינו ברור.','Tauba’s marriage index names her mother. Her father’s given name is unclear.','b40 idx'],
['wg rd','','פוטוק · נישואים מספר 47','Potok · Marriage 47','ואווז׳ינייץ היה חייל בחופשה, בן 26. רוזליה הייתה בת 28, אלמנתו של יאן דוב. שם נעוריה עדיין אינו ברור.','Wawrzyniec was a soldier on leave, aged 26. Rozalia, 28, was the widow of Jan Dub. Her maiden name remains unclear.','g93'],
['jd rd','','נישואיה הראשונים של רוזליה','Rozalia’s earlier marriage','ברישום נישואיה ב־1893 נזכר בעלה המנוח יאן דוב.','Rozalia’s 1893 marriage entry names her late husband Jan Dub.','g93']
];

const units = {
 b1:[10490832,1877,51], b11:[10505586,1888,'9, 24'], b13:[10505641,1890,14], b14:[10506018,1891,'3, 39'], b17:[10490840,1894,20], b19:[10505646,1896,'3, 21'], b23:[10490842,1900,30], b24:[10490843,1901,10], b26:[10500891,1903,4], b27:[10505648,1904,26], b29:[10500894,1906,2], b30:[10505695,1907,'12, 36, 90'], b32:[10436882,1909,'17, 37'], b33:[10505702,1910,'9, 11, 23, 28'], b35:[10493544,1912,'7, 10, 30'], b36:[10507701,1913,12], b37:[38525044,1917,'31, 41'], b38:[38525046,1920,'44, 45'], b39:[38525047,1921,21], b40:[39892840,1922,9],
 g84:[10503757,1884,10],g86:[10503759,1886,63],g91:[10504951,1891,192],g93:[10507306,1893,'46, 47'],g94:[10503762,1894,38],g95:[10503763,1895,95],g96:[10503764,1896,120],g97:[10503765,1897,28],g98:[10503766,1898,63],g00:[10503808,1900,42],g01:[10503809,1901,90],g03:[10503811,1903,'213, 224']
};
const citationsTree={
 story:['#ch5','החתונה','The wedding'],
 family:['','מסמכי המשפחה ועדותה','Family records and recollections'],
 court:['','בית המשפט בבילגוריי · Zg. 10/46','Biłgoraj court · Zg. 10/46'],
 idx:['','מפתח רישומי טרנוגרוד','Tarnogród register index'],
 mem:['https://www.jewishgen.org/yizkor/Tarnogrod/tar585.html','ספר הזיכרון · 586–588','Memorial book · 586–588'],
 roll:['https://www.jewishgen.org/yizkor/Tarnogrod/tar556.html','ספר הזיכרון · 564','Memorial book · 564'],
 paris:['https://www.jewishgen.org/yizkor/Tarnogrod/tar589.html','הקדשה מפריז · 589','Paris dedication · 589'],
 will:['https://www.jewishgen.org/yizkor/Tarnogrod/tar350.html','צוואת שמואל · 353','Shmuel’s testament · 353'],
 grum:['https://collections.yadvashem.org/he/righteous/4034604','יד ושם · משפחת גרום','Yad Vashem · Grum'],
 ny:['#ch10','הסיפור מניו יורק','The New York story'],
 trades:['https://collections.yadvashem.org/en/documents/8816766','בעלי מלאכה · 1942','Craftspeople · 1942'],
 bk:['https://archive.org/details/14thcensusofpopu1173unit/page/n360/mode/1up','מפקד ברוקלין · 1920','Brooklyn census · 1920']
};
for(const [k,id] of Object.entries({occ1:15096446,occ2:15099147,occ3:15099169,josef:14984897,bila:14753652,rikel:16963769,gedalia:16963324,rachel:2027998}))citationsTree[k]=['https://collections.yadvashem.org/'+lang+'/names/'+id,'יד ושם · '+id,'Yad Vashem · '+id];
for(const [key,[id,year,acts]] of Object.entries(units)){
 const title = ' · '+year+' / '+acts;
 citationsTree[key]=['https://www.szukajwarchiwach.gov.pl/jednostka/-/jednostka/'+id,(key[0]==='b'?'טרנוגרוד':'פוטוק')+title,(key[0]==='b'?'Tarnogród':'Potok')+title];
}


// Branches are addressable, so a link opens the same family in either language.
const people = new Map(register.map(([id,h,e,date])=>[id,{id,h,e,date}]));
const stripMark=id=>id.replace('?','');
const branches=homes.map(([pair,kids,h,e,nh,ne,refs],index)=>({
 index, pair:pair.split(' '), kids:kids?kids.split(' '):[], title:t(h,e), note:t(nh,ne), refs:refs.split(' ')
}));
const nameOf=id=>{const p=people.get(stripMark(id));return t(p.h,p.e)};
const linkOf=i=>i?'#tree-'+i:'#tree';
const prior=id=>branches.find(b=>b.kids.some(k=>stripMark(k)===id));
const next=id=>branches.filter(b=>b.pair.includes(stripMark(id)));
const names=b=>b.pair.map(nameOf).join(' · ');
const label=(id,uncertain=false)=>{
 const p=people.get(stripMark(id));
 return '<bdi>'+nameOf(id)+'</bdi>'+(p.date?' <time dir="ltr">'+p.date+'</time>':'')+((uncertain||id.endsWith('?'))?'<em>'+t('קשר משוער','Tentative link')+'</em>':'');
};
function citation(key){
 const item=citationsTree[key], text='<bdi>'+item[1+en]+'</bdi>';
 return item[0]?'<a href="'+item[0]+'" '+(item[0][0]==='#'?'':'target="_blank" rel="noopener noreferrer"')+'>'+text+(item[0][0]==='#'?'':' ↗')+'</a>':'<span>'+text+'</span>';
}
function branchView(b){
 const head=b.pair.map(id=>{
  const parent=prior(id);
  const maybe=parent&&parent.kids.includes(id+'?');
  return '<div class="limb">'+(parent?'<a class="ancestor'+(maybe?' unsure':'')+'" href="'+linkOf(parent.index)+'"><span>'+t('הורים','Parents')+' ↑</span>'+parent.pair.map(x=>'<bdi>'+nameOf(x)+'</bdi>').join('')+(maybe?'<em>'+t('קשר משוער','Tentative link')+'</em>':'')+'</a>':'<div class="unknown">'+t('שמות ההורים טרם זוהו','Parents unidentified')+'</div>')+'<div class="trunk">'+label(id)+'</div></div>';
 }).join('');
 const leaves=b.kids.map(id=>{
  const dest=next(id)[0];
  return '<li>'+(dest?'<a href="'+linkOf(dest.index)+'">'+label(id)+'<span>'+t('לענף המשפחתי','View branch')+' ↓</span></a>':'<div>'+label(id)+'</div>')+'</li>';
 }).join('');
 const others=b.pair.flatMap(next).filter(x=>x!==b);
 return '<div class="kinhead">'+head+'</div>'+(leaves?'<div class="klbl">'+t('הילדים הידועים לנו','Known children')+'</div><ul class="kinchildren" style="--kids:'+b.kids.length+'">'+leaves+'</ul>':'')+
 others.map(o=>'<a class="other" href="'+linkOf(o.index)+'">'+t('ענף נוסף','Related branch')+' · '+names(o)+' ↗</a>').join('')+
 '<article class="kinrecord"><h3>'+b.title+'</h3><p>'+b.note+'</p><div>'+b.refs.map(citation).join(' · ')+'</div></article>';
}
const explorer=document.createElement('div');
explorer.id='kin';
const printTree=document.createElement('div');
const holder=$('#tree');
printTree.className='briefTree';
while(holder.firstChild)printTree.appendChild(holder.firstChild);
holder.append(printTree,explorer);
const treeLanguage=()=>'<a class="language" href="?lang='+t('en','he')+linkOf(currentBranch())+'">'+t('English','עברית')+'</a>';
const currentBranch=()=>{const m=location.hash.match(/^#tree-(\d+)$/);return m&&branches[+m[1]]?+m[1]:0};
const normal=str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ł/g,'l').replace(/shprung|sprung/g,'szprung').trim();
const indexWords=branches.map(b=>normal([b.title,b.note,...[...b.pair,...b.kids].map(id=>{const p=people.get(stripMark(id));return [p.h,p.e,p.date].join(' ')})].join(' ')));
function pedigree(){
 function draw(id,path=new Set()){
  const b=prior(id);
  if(!b||path.has(id))return '<li><span>'+label(id)+'</span></li>';
  const trail=new Set(path).add(id);
  return '<li><a href="'+linkOf(b.index)+'">'+label(id)+' ↑</a><ul class="'+(b.kids.includes(id+'?')?'maybe':'')+'">'+
  (b.kids.includes(id+'?')?'<li class="provisional">'+t('קשר משוער','Tentative link')+'</li>':'')+
  b.pair.map(parent=>draw(parent,trail)).join('')+'</ul></li>';
 }
 return '<div class="pedigree">'+['a','b'].map(id=>'<ul>'+draw(id)+'</ul>').join('')+'</div>';
}
function openTree(){
 const i=currentBranch();
 const b=branches[i];
 explorer.innerHTML='<div class="kinbar"><a href="#home">↑ '+family+'</a>'+treeLanguage()+'</div><h2 tabindex="-1">'+tree+'</h2>'+
 '<p class="guide">'+t('בחרו הורים או ילדים כדי לעבור בין הדורות. קרובים החיים כיום מוצגים בראשי תיבות.','Select parents or children to move between generations. Living relatives appear by initial.')+'</p>'+
 '<div class="ktools"><a class="rootlink" href="#tree">'+t('שלמה ואירנה','Shlomo & Irena')+'</a><button type="button" aria-expanded="false" aria-controls="directory" id="browse">'+t('כל הענפים','All branches')+' ('+branches.length+') ⌄</button></div>'+
 '<div id="directory" hidden><input type="search" dir="auto" aria-label="'+t('חיפוש בעץ','Search family tree')+'" placeholder="'+t('חיפוש שם, מקום או שנה…','Find a name, place or year…')+'"><div id="results"></div></div>'+
 '<div class="familygraph">'+branchView(b)+'</div><details id="ped"><summary>'+t('כל אבות המשפחה ואימותיה בתרשים אחד','See both ancestral lines together')+'</summary>'+pedigree()+'</details><div class="kinlegend">'+t('מספר יחיד מציין שנת לידה. הסימן ≈ מציין הערכה. לצד קשרים שעדיין נבדקים מופיעה הערה.','A single year indicates birth. ≈ means approximate. Uncertain connections are labelled.')+'</div>';
 const input=$('#directory input'), dir=$('#directory');
 function results(){
  const q=normal(input.value);
  $('#results').innerHTML=branches.filter(x=>indexWords[x.index].includes(q)).map(x=>'<a href="'+linkOf(x.index)+'" '+(i===x.index?'aria-current="true"':'')+'><strong>'+names(x)+'</strong><span>'+x.title+'</span><div>'+x.kids.map(id=>nameOf(id)+(id.endsWith('?')?' (?)':'')).join(' · ')+'</div></a>').join('')||'<p>'+t('לא נמצאו תוצאות','No matches')+'</p>';
 }
 input.oninput=results;
 $('#browse').onclick=()=>{dir.hidden=!dir.hidden;$('#browse').setAttribute('aria-expanded',String(!dir.hidden));if(!dir.hidden){results();input.focus({preventScroll:true})}};
 dir.onkeydown=e=>{if(e.key==='Escape')$('#browse').click()};
 explorer.querySelectorAll('a[href="'+linkOf(i)+'"]').forEach(a=>a.onclick=()=>{if(!dir.hidden)$('#browse').click();if(a.closest('#ped')){holder.scrollIntoView({behavior:'instant'})}});
 dir.onclick=e=>{if(e.target.closest('a')?.hash===linkOf(i))$('#browse').click()};
}
function follow(){
 const atTree=/^#tree(-\d+)?$/.test(location.hash);
 $('header .language').href='?lang='+t('en','he')+(/^#(?:tree(-\d+)?|home|story|ch\d+|refs|discoveries)$/.test(location.hash)?location.hash:'');
 if(atTree){openTree();holder.scrollIntoView({behavior:'instant'});$('#kin h2').focus({preventScroll:true})}
}
openTree();
window.addEventListener('hashchange',follow);
window.addEventListener('load',follow);

})();
