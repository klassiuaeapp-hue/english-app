/* The 44 sounds. Each: id, label (most common spelling), ipa, group, spellings, words, tip.
   In spellings and words, the letters that make the sound are in (brackets).
   Accent is American, the same as the recorded voice, so vowels before r are their own sounds. */
window.LEARN = window.LEARN || {};
LEARN.sounds = [
 // 1
 {id:"s",l:"s",ipa:"s",g:"c",w:["(s)un","(s)it","bu(s)","(c)ity"],sp:["s","ss","c"],tip:"مثل س. وحرف c يُقرأ هكذا إذا جاء بعده e أو i أو y، مثل city."},
 {id:"a",l:"a",ipa:"æ",g:"v",w:["c(a)t","h(a)t","m(a)p","(a)pple"],sp:["a"],tip:"فتحة واسعة: افتح فمك أكثر من فتحة «باب» المعتادة وابتسم قليلًا. ليست e التي في bed."},
 {id:"t",l:"t",ipa:"t",g:"c",w:["(t)en","(t)ap","ca(t)","bu(tt)er"],sp:["t","tt"],tip:"مثل ت، لكن تخرج معها نفخة هواء في أول الكلمة. وفي وسط كلمة مثل butter يخففها الأمريكيون حتى تقترب من د."},
 {id:"p",l:"p",ipa:"p",g:"c",w:["(p)en","(p)ark","ma(p)","ha(pp)y"],sp:["p","pp"],tip:"غير موجود في العربية. من مكان ب نفسه، لكن بلا صوت في الحلق ومع نفخة. ضع ورقة أمام فمك: يجب أن تتحرك."},
 // 2
 {id:"i",l:"i",ipa:"ɪ",g:"v",w:["s(i)t","p(i)n","f(i)sh","g(y)m"],sp:["i","y"],tip:"كسرة قصيرة ومرتخية. إذا أطلتها صارت ship مثل sheep."},
 {id:"n",l:"n",ipa:"n",g:"c",w:["(n)et","(n)ose","su(n)","(kn)ow"],sp:["n","nn","kn"],tip:"مثل ن. وفي kn حرف k لا يُنطق: know تُقرأ «نو»."},
 {id:"m",l:"m",ipa:"m",g:"c",w:["(m)an","(m)ap","ja(m)","su(mm)er"],sp:["m","mm"],tip:"مثل م تمامًا."},
 {id:"d",l:"d",ipa:"d",g:"c",w:["(d)og","(d)ad","be(d)","a(dd)"],sp:["d","dd"],tip:"مثل د. انطقها واضحة في آخر الكلمة: bed لا bet."},
 // 3
 {id:"g",l:"g",ipa:"ɡ",g:"c",w:["(g)o","(g)et","ba(g)","e(gg)"],sp:["g","gg"],tip:"مثل الجيم المصرية في «جمل»."},
 {id:"o",l:"o",ipa:"ɑ",g:"v",w:["h(o)t","d(o)g","b(o)x","w(a)tch"],sp:["o","a"],tip:"افتح فمك إلى أسفل كما عند الطبيب: «آه» قصيرة. لا تقلها «أو». وبعض الناس ينطقون dog أقرب إلى aw."},
 {id:"k",l:"c / k",ipa:"k",g:"c",w:["(c)at","(k)ey","ba(ck)","s(ch)ool"],sp:["c","k","ck","ch"],tip:"مثل ك. الصوت نفسه يُكتب بأربع طرق، حتى ch في school."},
 {id:"e",l:"e",ipa:"ɛ",g:"v",w:["b(e)d","t(e)n","r(e)d","h(ea)d"],sp:["e","ea"],tip:"كسرة مائلة وقصيرة، بين الكسرة والفتحة. الفرق بينها وبين i يغيّر المعنى: ten عشرة، وtin صفيح."},
 // 4
 {id:"u",l:"u",ipa:"ʌ",g:"v",w:["s(u)n","c(u)p","r(u)n","m(o)ney"],sp:["u","o"],tip:"فتحة قصيرة جدًا والفم شبه مغلق. ليست «أو» ولا «يو»."},
 {id:"r",l:"r",ipa:"ɹ",g:"c",w:["(r)ed","(r)un","ca(rr)y","(wr)ite"],sp:["r","rr","wr"],tip:"ليست الراء العربية. يرجع اللسان إلى الخلف ولا يلمس سقف الفم ولا يهتز. وفي wr حرف w لا يُنطق."},
 {id:"h",l:"h",ipa:"h",g:"c",w:["(h)at","(h)ot","(h)ouse","(wh)o"],sp:["h","wh"],tip:"مثل هـ، نفَس خفيف. ليست ح."},
 {id:"b",l:"b",ipa:"b",g:"c",w:["(b)us","(b)ed","ca(b)","ra(bb)it"],sp:["b","bb"],tip:"مثل ب، مع صوت في الحلق. قارنها بـ p: bat وpat."},
 // 5
 {id:"f",l:"f",ipa:"f",g:"c",w:["(f)ish","(f)un","(ph)one","lau(gh)"],sp:["f","ff","ph","gh"],tip:"مثل ف. وph تُقرأ f في أغلب الكلمات."},
 {id:"v",l:"v",ipa:"v",g:"c",w:["(v)an","(v)ery","fi(ve)","lo(ve)"],sp:["v","ve"],tip:"غير موجود في العربية. انطق ف مع تشغيل صوتك: ستشعر باهتزاز في شفتك. van شاحنة صغيرة، وfan مروحة."},
 {id:"l",l:"l",ipa:"l",g:"c",w:["(l)eg","(l)ion","be(ll)","a(ll)"],sp:["l","ll"],tip:"مثل ل خفيفة في أول الكلمة، وفي آخرها أثقل مثل لام «الله» المفخمة."},
 {id:"z",l:"z",ipa:"z",g:"c",w:["(z)oo","(z)ip","no(se)","i(s)"],sp:["z","zz","s","se"],tip:"مثل ز. وحرف s يُقرأ z كثيرًا في آخر الكلمة: is, his, dogs."},
 // 6
 {id:"j",l:"j",ipa:"dʒ",g:"c",w:["(j)am","(j)ob","a(ge)","bri(dge)"],sp:["j","g","ge","dge"],tip:"مثل الجيم الفصحى، أي د + ج معطّشة. وحرف g يُقرأ هكذا كثيرًا قبل e وi وy."},
 {id:"w",l:"w",ipa:"w",g:"c",w:["(w)et","(w)indow","(wh)ite","(o)ne"],sp:["w","wh"],tip:"مثل و في «ولد»: دوّر شفتيك. لا تلمس أسنانك حتى لا تصير v."},
 {id:"y",l:"y",ipa:"j",g:"c",w:["(y)es","(y)ellow","(y)ou","(y)ear"],sp:["y"],tip:"مثل ي في «يوم»."},
 {id:"sh",l:"sh",ipa:"ʃ",g:"c",w:["(sh)ip","fi(sh)","(s)ugar","na(ti)on"],sp:["sh","s","ti","ci"],tip:"مثل ش. حرفان يصنعان صوتًا واحدًا. وفي كلمات مثل nation تُقرأ ti مثل sh."},
 // 7
 {id:"ch",l:"ch",ipa:"tʃ",g:"c",w:["(ch)air","mu(ch)","wa(tch)","pic(t)ure"],sp:["ch","tch","t"],tip:"ت + ش متصلتان. إذا قلتها ش فقط صارت chair مثل share."},
 {id:"th",l:"th",ipa:"θ",g:"c",w:["(th)ink","(th)ree","ba(th)","mon(th)"],sp:["th"],tip:"مثل ث: طرف لسانك بين أسنانك. ليست س: think يفكر، وsink يغرق."},
 {id:"dh",l:"th",ipa:"ð",g:"c",w:["(th)is","(th)e","mo(th)er","brea(the)"],sp:["th","the"],tip:"مثل ذ: طرف اللسان بين الأسنان مع صوت. ليست ز ولا د."},
 {id:"ng",l:"ng",ipa:"ŋ",g:"c",w:["si(ng)","ki(ng)","lo(ng)","thi(n)k"],sp:["ng","n"],tip:"نون من مؤخرة الفم مثل نون «منك». لا تُنطق g وحدها: king ليست «كينج». وهو صوت آخر -ing في الزمن المستمر."},
 // 8
 {id:"ee",l:"ee",ipa:"iː",g:"v",w:["s(ee)","tr(ee)","t(ea)","m(e)"],sp:["ee","ea","e","y","ie"],tip:"مثل «ي» الطويلة في «فيل». أطِلها: sheep خروف، وship سفينة."},
 {id:"ai",l:"ai / a_e",ipa:"eɪ",g:"v",w:["r(ai)n","d(ay)","c(a)ke","(eigh)t"],sp:["ai","ay","a_e","eigh"],tip:"صوت يتحرك من كسرة مائلة إلى «ي». وهو أيضًا اسم حرف A في الأبجدية."},
 {id:"ie",l:"igh / i_e",ipa:"aɪ",g:"v",w:["n(igh)t","t(i)me","m(y)","p(ie)"],sp:["igh","i_e","y","ie"],tip:"مثل «آي». وهو أيضًا اسم حرف I. وgh هنا لا تُنطق: night."},
 {id:"oa",l:"oa / o_e",ipa:"oʊ",g:"v",w:["b(oa)t","g(o)","h(o)me","sn(ow)"],sp:["oa","o","o_e","ow"],tip:"ابدأ بـ «أو» وضمّ شفتيك في النهاية. وهو أيضًا اسم حرف O."},
 // 9
 {id:"oo",l:"oo",ipa:"uː",g:"v",w:["m(oo)n","f(oo)d","bl(ue)","d(o)"],sp:["oo","ue","u_e","ew","o"],tip:"مثل «و» الطويلة في «فول». دوّر شفتيك وأطِل الصوت."},
 {id:"uu",l:"oo / u",ipa:"ʊ",g:"v",w:["b(oo)k","g(oo)d","p(u)t","c(oul)d"],sp:["oo","u","oul"],tip:"ضمة قصيرة ومرتخية. تُكتب oo أيضًا لكنها أقصر: book غير moon."},
 {id:"aw",l:"aw",ipa:"ɔː",g:"v",w:["s(aw)","dr(aw)","t(al)k","d(augh)ter"],sp:["aw","al","au","augh"],tip:"«أو» مفتوحة وطويلة والشفتان مدوّرتان. في talk وwalk حرف l لا يُنطق. وكثير من الأمريكيين يقرّبونها من صوت o في hot."},
 {id:"zh",l:"s / ge",ipa:"ʒ",g:"c",w:["vi(s)ion","u(s)ually","mea(s)ure","gara(ge)"],sp:["s","ge"],tip:"مثل الجيم الشامية الخفيفة في «جيب». أقل الأصوات ورودًا في الإنجليزية."},
 // 10
 {id:"ow",l:"ow / ou",ipa:"aʊ",g:"v",w:["c(ow)","n(ow)","h(ou)se","(ou)t"],sp:["ow","ou"],tip:"مثل «آو». انتبه: لـ ow صوتان، cow غير snow."},
 {id:"oy",l:"oy / oi",ipa:"ɔɪ",g:"v",w:["b(oy)","t(oy)","c(oi)n","p(oi)nt"],sp:["oy","oi"],tip:"مثل «أوي» في صوت واحد متصل."},
 {id:"er",l:"er / ir / ur",ipa:"ɝ",g:"v",w:["h(er)","b(ir)d","n(ur)se","w(or)k"],sp:["er","ir","ur","or"],tip:"أربع كتابات وصوت واحد: اللسان إلى الخلف مثل r طويلة. work ليست «وورك» وbird ليست «بيرد»."},
 {id:"uh",l:"schwa",ipa:"ə",g:"v",w:["(a)bout","sof(a)","teach(er)","probl(e)m"],sp:["a","e","o","er"],tip:"أكثر الأصوات ورودًا في الإنجليزية: صوت مرتخٍ وقصير في الجزء الضعيف من الكلمة. أي حرف متحرك قد يُنطق هكذا، ولهذا يبدو الكلام السريع متصلًا."},
 // 11
 {id:"ar",l:"ar",ipa:"ɑr",g:"v",w:["c(ar)","st(ar)","f(ar)m","h(ear)t"],sp:["ar","ear"],tip:"«آ» طويلة وبعدها r واللسان إلى الخلف."},
 {id:"or",l:"or",ipa:"ɔr",g:"v",w:["f(or)","d(oor)","m(ore)","f(our)"],sp:["or","oor","ore","our"],tip:"«أو» وبعدها r. لهذه الكلمات الأربع النهاية نفسها بأربع كتابات."},
 {id:"air",l:"air",ipa:"ɛr",g:"v",w:["h(air)","b(ear)","c(are)","th(ere)"],sp:["air","ear","are","ere"],tip:"«إ» قصيرة وبعدها r. bear دب، وليست «بير»."},
 {id:"ear",l:"ear",ipa:"ɪr",g:"v",w:["(ear)","h(ear)","ch(eer)","h(ere)"],sp:["ear","eer","ere"],tip:"«إي» قصيرة وبعدها r. hear وhere لهما الصوت نفسه تمامًا."}
];
/* 11 lessons of 4 sounds. read = words built only from sounds met so far, split into sounds; line = one sentence to read. */
LEARN.lessons = [
 {t:"أول أربعة أصوات",read:["s-a-t","t-a-p","p-a-t","p-a-s-t"],line:"Pat sat.",ar:"جلس بات."},
 {t:"أول كلمات حقيقية",read:["p-i-n","m-a-n","s-i-t","s-a-n-d"],line:"The man sat in the sand.",ar:"جلس الرجل في الرمل."},
 {t:"صوت واحد بأربع كتابات",read:["g-e-t","k:c-a-t","d-o-g","d-e-s-k"],line:"Get the dog and the cat.",ar:"أحضر الكلب والقطة."},
 {t:"الراء المختلفة",read:["r-u-n","h-o-t","b-u-s","h-a-n-d"],line:"Run and get the red bus.",ar:"اركض والحق بالحافلة الحمراء."},
 {t:"صوت v الجديد",read:["f-u-n","v-a-n","l-e-g","z-i-p"],line:"The van is red and fast.",ar:"الشاحنة الصغيرة حمراء وسريعة."},
 {t:"حرفان بصوت واحد",read:["j-o-b","w-e-t","y-e-s","sh-i-p"],line:"Yes, I am wet. I fell off the ship.",ar:"نعم، أنا مبلل. سقطت من السفينة."},
 {t:"أصوات اللسان والأسنان",read:["ch-i-n","th-i-n","dh:th-i-s","s-i-ng"],line:"I think this is my chair.",ar:"أظن أن هذا كرسيّي."},
 {t:"عندما يقول الحرف اسمه",read:["s-ee","r-ai-n","n-ie:igh-t","b-oa-t"],line:"We go home late on rainy nights.",ar:"نعود إلى البيت متأخرين في الليالي الممطرة."},
 {t:"صوتان لـ oo",read:["m-oo-n","b-uu:oo-k","s-aw","g-uu:oo-d"],line:"I saw a good book about the moon.",ar:"رأيت كتابًا جميلًا عن القمر."},
 {t:"الصوت المرتخي",read:["k:c-ow","b-oy","h-er","n-ow"],line:"The girl and the boy work in town now.",ar:"البنت والولد يعملان في المدينة الآن."},
 {t:"المتحرك قبل r",read:["k:c-ar","f-or","h-air","h-ear"],line:"I hear four cars near the farm.",ar:"أسمع أربع سيارات قرب المزرعة."}
];
LEARN.lessons.forEach((x,i)=>{x.s=LEARN.sounds.slice(i*4,i*4+4).map(s=>s.id)});
/* pairs Arabic speakers mix up: [sound a, word a, meaning, sound b, word b, meaning] */
LEARN.pairs = [
 ["p","pen","قلم","b","Ben","اسم بن"],["p","pack","يحزم","b","back","ظهر"],["p","park","حديقة","b","bark","ينبح"],["p","pie","فطيرة","b","buy","يشتري"],
 ["v","van","شاحنة صغيرة","f","fan","مروحة"],["v","leave","يغادر","f","leaf","ورقة شجر"],["v","very","جدًا","f","ferry","عبّارة"],
 ["i","ship","سفينة","ee","sheep","خروف"],["i","sit","يجلس","ee","seat","مقعد"],["i","live","يعيش","ee","leave","يغادر"],["i","fill","يملأ","ee","feel","يشعر"],
 ["e","ten","عشرة","i","tin","صفيح"],["e","desk","مكتب","i","disk","قرص"],["e","pen","قلم","i","pin","دبوس"],
 ["a","man","رجل","e","men","رجال"],["a","bad","وحش","e","bed","سرير"],["a","cat","قطة","u","cut","يقطع"],["a","cap","قبعة","u","cup","كوب"],
 ["th","think","يفكر","s","sink","يغرق"],["th","mouth","فم","s","mouse","فأر"],["th","three","ثلاثة","t","tree","شجرة"],
 ["dh","then","ثم","d","den","عرين"],["dh","they","هم","d","day","يوم"],
 ["ch","chair","كرسي","sh","share","يشارك"],["ch","watch","ساعة","sh","wash","يغسل"],["ch","cheap","رخيص","sh","sheep","خروف"],
 ["oo","pool","حمام سباحة","uu","pull","يشد"],["ng","sing","يغني","n","sin","ذنب"],["oa","boat","مركب","aw","bought","اشترى"]
];
/* reading rules that explain most surprises */
LEARN.rules = [
 {t:"الـ e الساكتة في آخر الكلمة",x:"حرف e لا يُنطق، لكنه يجعل المتحرك الذي قبله يقول اسمه.",w:["cap","cape","kit","kite","hop","hope"]},
 {t:"c وg يتغيّران قبل e وi وy",x:"c تصبح s في أغلب الكلمات. وg تصبح j كثيرًا، ولها استثناءات مشهورة مثل get وgive.",w:["cat","city","go","gym"]},
 {t:"حروف مكتوبة لا تُنطق",x:"k في know، وw في write، وgh في night، وl في talk، وt في listen.",w:["know","write","night","talk","listen"]},
 {t:"‎-ed في الماضي لها ثلاثة أصوات",x:"بعد صوت مهموس تصبح t، وبعد صوت مجهور تصبح d، وبعد t أو d تصبح مقطعًا زائدًا: id. لا تقل «وورك إد».",w:["worked","played","wanted"]},
 {t:"‎-s في الآخر لها ثلاثة أصوات",x:"s بعد المهموس، وz بعد المجهور، وiz بعد s وsh وch وz وj.",w:["books","dogs","watches"]}
];
