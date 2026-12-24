/* The 44 sounds. Each: id, label (most common spelling), ipa, group, spellings, words, tip.
   In spellings and words, the letters that make the sound are in (brackets).
   Accent is American, the same as the recorded voice, so vowels before r are their own sounds. */
window.LEARN = window.LEARN || {};
LEARN.sounds = [
 // 1
 {id:"s",l:"s",ipa:"s",g:"c",w:["(s)un","(s)it","bu(s)","(c)ity"],sp:["s","ss","c"],tip:"زي س. وحرف c بيتقري كده لو بعده e أو i أو y، زي city."},
 {id:"a",l:"a",ipa:"æ",g:"v",w:["c(a)t","h(a)t","m(a)p","(a)pple"],sp:["a"],tip:"فتحة واسعة: افتح بقك أكتر من فتحة «باب» العادية وابتسم شوية. دي مش e اللي في bed."},
 {id:"t",l:"t",ipa:"t",g:"c",w:["(t)en","(t)ap","ca(t)","bu(tt)er"],sp:["t","tt"],tip:"زي ت، بس في أول الكلمة بيطلع معاها نفخة هوا. وفي نص كلمة زي butter الأمريكان بيخففوها لحد ما تقرب من د."},
 {id:"p",l:"p",ipa:"p",g:"c",w:["(p)en","(p)ark","ma(p)","ha(pp)y"],sp:["p","pp"],tip:"مش موجود في العربي. نفس مكان ب، بس من غير صوت في الزور ومعاه نفخة. حط ورقة قدام بقك: لازم تتحرك."},
 // 2
 {id:"i",l:"i",ipa:"ɪ",g:"v",w:["s(i)t","p(i)n","f(i)sh","g(y)m"],sp:["i","y"],tip:"كسرة قصيرة ومرتخية. لو طوّلتها، ship هتبقى sheep."},
 {id:"n",l:"n",ipa:"n",g:"c",w:["(n)et","(n)ose","su(n)","(kn)ow"],sp:["n","nn","kn"],tip:"زي ن. وفي kn حرف الـ k ساكت: know بتتقري «نو»."},
 {id:"m",l:"m",ipa:"m",g:"c",w:["(m)an","(m)ap","ja(m)","su(mm)er"],sp:["m","mm"],tip:"زي م بالظبط."},
 {id:"d",l:"d",ipa:"d",g:"c",w:["(d)og","(d)ad","be(d)","a(dd)"],sp:["d","dd"],tip:"زي د. انطقها واضحة في آخر الكلمة: bed مش bet."},
 // 3
 {id:"g",l:"g",ipa:"ɡ",g:"c",w:["(g)o","(g)et","ba(g)","e(gg)"],sp:["g","gg"],tip:"زي الجيم المصري في «جمل»."},
 {id:"o",l:"o",ipa:"ɑ",g:"v",w:["h(o)t","d(o)g","b(o)x","w(a)tch"],sp:["o","a"],tip:"افتح بقك لتحت زي عند الدكتور: «آه» قصيرة. ما تقولهاش «أو». وكلمة dog فيه ناس بتقولها أقرب لـ aw."},
 {id:"k",l:"c / k",ipa:"k",g:"c",w:["(c)at","(k)ey","ba(ck)","s(ch)ool"],sp:["c","k","ck","ch"],tip:"زي ك. نفس الصوت بيتكتب بأربع طرق، حتى ch في school."},
 {id:"e",l:"e",ipa:"ɛ",g:"v",w:["b(e)d","t(e)n","r(e)d","h(ea)d"],sp:["e","ea"],tip:"زي أول «إيه» بس قصيرة. الفرق بينها وبين i بيغيّر المعنى: ten عشرة، وtin صفيح."},
 // 4
 {id:"u",l:"u",ipa:"ʌ",g:"v",w:["s(u)n","c(u)p","r(u)n","m(o)ney"],sp:["u","o"],tip:"فتحة قصيرة جدًا والبق شبه مقفول. مش «أو» ومش «يو»."},
 {id:"r",l:"r",ipa:"ɹ",g:"c",w:["(r)ed","(r)un","ca(rr)y","(wr)ite"],sp:["r","rr","wr"],tip:"مش ر العربي. اللسان بيرجع لورا وما بيلمسش سقف البق ولا بيرعش. وفي wr حرف الـ w ساكت."},
 {id:"h",l:"h",ipa:"h",g:"c",w:["(h)at","(h)ot","(h)ouse","(wh)o"],sp:["h","wh"],tip:"زي هـ، نفَس خفيف. مش ح."},
 {id:"b",l:"b",ipa:"b",g:"c",w:["(b)us","(b)ed","ca(b)","ra(bb)it"],sp:["b","bb"],tip:"زي ب، وفيها صوت في الزور. قارنها بـ p: bat وpat."},
 // 5
 {id:"f",l:"f",ipa:"f",g:"c",w:["(f)ish","(f)un","(ph)one","lau(gh)"],sp:["f","ff","ph","gh"],tip:"زي ف. وph دايمًا تقريبًا بتتقري f."},
 {id:"v",l:"v",ipa:"v",g:"c",w:["(v)an","(v)ery","fi(ve)","lo(ve)"],sp:["v","ve"],tip:"مش موجود في العربي. اعمل ف وشغّل صوتك: هتحس برعشة في شفتك. van عربية، وfan مروحة."},
 {id:"l",l:"l",ipa:"l",g:"c",w:["(l)eg","(l)ion","be(ll)","a(ll)"],sp:["l","ll"],tip:"زي ل خفيفة في أول الكلمة، وفي آخرها أتقل زي لام «الله» المفخمة."},
 {id:"z",l:"z",ipa:"z",g:"c",w:["(z)oo","(z)ip","no(se)","i(s)"],sp:["z","zz","s","se"],tip:"زي ز. وحرف s كتير بيتقري z في آخر الكلمة: is, his, dogs."},
 // 6
 {id:"j",l:"j",ipa:"dʒ",g:"c",w:["(j)am","(j)ob","a(ge)","bri(dge)"],sp:["j","g","ge","dge"],tip:"زي ج الفصحى، يعني د + ج معطشة. وحرف g كتير بيتقري كده قبل e وi وy."},
 {id:"w",l:"w",ipa:"w",g:"c",w:["(w)et","(w)indow","(wh)ite","(o)ne"],sp:["w","wh"],tip:"زي و في «ولد»: دوّر شفايفك. ما تلمسش سنانك عشان ما تبقاش v."},
 {id:"y",l:"y",ipa:"j",g:"c",w:["(y)es","(y)ellow","(y)ou","(y)ear"],sp:["y"],tip:"زي ي في «يوم»."},
 {id:"sh",l:"sh",ipa:"ʃ",g:"c",w:["(sh)ip","fi(sh)","(s)ugar","na(ti)on"],sp:["sh","s","ti","ci"],tip:"زي ش. حرفين بيعملوا صوت واحد. وفي كلمات زي nation الـ ti بتتقري sh."},
 // 7
 {id:"ch",l:"ch",ipa:"tʃ",g:"c",w:["(ch)air","mu(ch)","wa(tch)","pic(t)ure"],sp:["ch","tch","t"],tip:"ت + ش لازقين في بعض. لو قلتها ش بس، chair هتبقى share."},
 {id:"th",l:"th",ipa:"θ",g:"c",w:["(th)ink","(th)ree","ba(th)","mon(th)"],sp:["th"],tip:"زي ث الفصحى: طرف لسانك بين سنانك. مش س: think يفكر، وsink يغرق."},
 {id:"dh",l:"th",ipa:"ð",g:"c",w:["(th)is","(th)e","mo(th)er","brea(the)"],sp:["th","the"],tip:"زي ذ الفصحى: طرف اللسان بين السنان مع صوت. مش ز ومش د."},
 {id:"ng",l:"ng",ipa:"ŋ",g:"c",w:["si(ng)","ki(ng)","lo(ng)","thi(n)k"],sp:["ng","n"],tip:"نون من ورا زي نون «منك». الـ g ما بتتنطقش لوحدها: king مش «كينج». ده صوت آخر -ing في الزمن المستمر."},
 // 8
 {id:"ee",l:"ee",ipa:"iː",g:"v",w:["s(ee)","tr(ee)","t(ea)","m(e)"],sp:["ee","ea","e","y","ie"],tip:"زي «ي» الطويلة في «فيل». طوّلها: sheep خروف، وship سفينة."},
 {id:"ai",l:"ai / a_e",ipa:"eɪ",g:"v",w:["r(ai)n","d(ay)","c(a)ke","(eigh)t"],sp:["ai","ay","a_e","eigh"],tip:"صوت بيتحرك من «إيه» لـ «ي». ده كمان اسم حرف A في الأبجدية."},
 {id:"ie",l:"igh / i_e",ipa:"aɪ",g:"v",w:["n(igh)t","t(i)me","m(y)","p(ie)"],sp:["igh","i_e","y","ie"],tip:"زي «آي». ده كمان اسم حرف I. وgh هنا ساكتة: night."},
 {id:"oa",l:"oa / o_e",ipa:"oʊ",g:"v",w:["b(oa)t","g(o)","h(o)me","sn(ow)"],sp:["oa","o","o_e","ow"],tip:"ابدأ بـ «أو» واقفل شفايفك في الآخر. ده كمان اسم حرف O."},
 // 9
 {id:"oo",l:"oo",ipa:"uː",g:"v",w:["m(oo)n","f(oo)d","bl(ue)","d(o)"],sp:["oo","ue","u_e","ew","o"],tip:"زي «و» الطويلة في «فول». دوّر شفايفك وطوّل."},
 {id:"uu",l:"oo / u",ipa:"ʊ",g:"v",w:["b(oo)k","g(oo)d","p(u)t","c(oul)d"],sp:["oo","u","oul"],tip:"ضمة قصيرة ومرتخية. نفس كتابة oo بس أقصر: book غير moon."},
 {id:"aw",l:"aw",ipa:"ɔː",g:"v",w:["s(aw)","dr(aw)","t(al)k","d(augh)ter"],sp:["aw","al","au","augh"],tip:"«أو» مفتوحة وطويلة والشفايف مدوّرة. في talk وwalk حرف الـ l ساكت. وناس كتير في أمريكا بتقربها من صوت o في hot."},
 {id:"zh",l:"s / ge",ipa:"ʒ",g:"c",w:["vi(s)ion","u(s)ually","mea(s)ure","gara(ge)"],sp:["s","ge"],tip:"زي ج المعطشة الخفيفة في «بيجامة» أو «جيب» الشامي. أقل صوت بتقابله في الإنجليزي."},
 // 10
 {id:"ow",l:"ow / ou",ipa:"aʊ",g:"v",w:["c(ow)","n(ow)","h(ou)se","(ou)t"],sp:["ow","ou"],tip:"زي «آو». خد بالك: ow ليها صوتين، cow غير snow."},
 {id:"oy",l:"oy / oi",ipa:"ɔɪ",g:"v",w:["b(oy)","t(oy)","c(oi)n","p(oi)nt"],sp:["oy","oi"],tip:"زي «أوي» المصرية في «حلو أوي»، بس لازقة في بعض."},
 {id:"er",l:"er / ir / ur",ipa:"ɝ",g:"v",w:["h(er)","b(ir)d","n(ur)se","w(or)k"],sp:["er","ir","ur","or"],tip:"أربع كتابات وصوت واحد: اللسان راجع لورا زي r طويلة. work مش «وورك» وbird مش «بيرد»."},
 {id:"uh",l:"schwa",ipa:"ə",g:"v",w:["(a)bout","sof(a)","teach(er)","probl(e)m"],sp:["a","e","o","er"],tip:"أكتر صوت في الإنجليزي: صوت كسلان وقصير في الجزء الضعيف من الكلمة. أي حرف متحرك ممكن يتنطق كده، وده سبب إن الكلام السريع بيبان ملزوق."},
 // 11
 {id:"ar",l:"ar",ipa:"ɑr",g:"v",w:["c(ar)","st(ar)","f(ar)m","h(ear)t"],sp:["ar","ear"],tip:"«آ» طويلة وبعدها r باللسان راجع لورا."},
 {id:"or",l:"or",ipa:"ɔr",g:"v",w:["f(or)","d(oor)","m(ore)","f(our)"],sp:["or","oor","ore","our"],tip:"«أو» وبعدها r. الأربع كلمات دي ليهم نفس النهاية بأربع كتابات."},
 {id:"air",l:"air",ipa:"ɛr",g:"v",w:["h(air)","b(ear)","c(are)","th(ere)"],sp:["air","ear","are","ere"],tip:"«إ» قصيرة وبعدها r. bear دب، مش «بير»."},
 {id:"ear",l:"ear",ipa:"ɪr",g:"v",w:["(ear)","h(ear)","ch(eer)","h(ere)"],sp:["ear","eer","ere"],tip:"«إي» قصيرة وبعدها r. hear وhere نفس الصوت بالظبط."}
];
/* 11 lessons of 4 sounds. read = words built only from sounds met so far, split into sounds; line = one sentence to read. */
LEARN.lessons = [
 {t:"أول أربع أصوات",read:["s-a-t","t-a-p","p-a-t","p-a-s-t"],line:"Pat sat.",ar:"بات قعد."},
 {t:"أول كلمات حقيقية",read:["p-i-n","m-a-n","s-i-t","s-a-n-d"],line:"The man sat in the sand.",ar:"الراجل قعد في الرمل."},
 {t:"صوت واحد بأربع كتابات",read:["g-e-t","k:c-a-t","d-o-g","d-e-s-k"],line:"Get the dog and the cat.",ar:"هات الكلب والقطة."},
 {t:"الراء اللي مش راء",read:["r-u-n","h-o-t","b-u-s","h-a-n-d"],line:"Run and get the red bus.",ar:"اجري والحق الأتوبيس الأحمر."},
 {t:"صوت v الجديد",read:["f-u-n","v-a-n","l-e-g","z-i-p"],line:"The van is red and fast.",ar:"العربية الفان حمرا وسريعة."},
 {t:"حرفين بصوت واحد",read:["j-o-b","w-e-t","y-e-s","sh-i-p"],line:"Yes, I am wet. I fell off the ship.",ar:"أيوه أنا مبلول. وقعت من السفينة."},
 {t:"أصوات اللسان والسنان",read:["ch-i-n","th-i-n","dh:th-i-s","s-i-ng"],line:"I think this is my chair.",ar:"أظن ده الكرسي بتاعي."},
 {t:"لما الحرف يقول اسمه",read:["s-ee","r-ai-n","n-ie:igh-t","b-oa-t"],line:"We go home late on rainy nights.",ar:"بنروح البيت متأخر في الليالي الممطرة."},
 {t:"صوتين لـ oo",read:["m-oo-n","b-uu:oo-k","s-aw","g-uu:oo-d"],line:"I saw a good book about the moon.",ar:"شفت كتاب حلو عن القمر."},
 {t:"الصوت الكسلان",read:["k:c-ow","b-oy","h-er","n-ow"],line:"The girl and the boy work in town now.",ar:"البنت والولد بيشتغلوا في المدينة دلوقتي."},
 {t:"المتحرك قبل r",read:["k:c-ar","f-or","h-air","h-ear"],line:"I hear four cars near the farm.",ar:"سامع أربع عربيات جنب المزرعة."}
];
LEARN.lessons.forEach((x,i)=>{x.s=LEARN.sounds.slice(i*4,i*4+4).map(s=>s.id)});
/* pairs Arabic speakers mix up: [sound a, word a, meaning, sound b, word b, meaning] */
LEARN.pairs = [
 ["p","pen","قلم","b","Ben","اسم بن"],["p","pack","يحزم","b","back","ظهر"],["p","park","حديقة","b","bark","ينبح"],["p","pie","فطيرة","b","buy","يشتري"],
 ["v","van","عربية فان","f","fan","مروحة"],["v","leave","يغادر","f","leaf","ورقة شجر"],["v","very","جدًا","f","ferry","عبّارة"],
 ["i","ship","سفينة","ee","sheep","خروف"],["i","sit","يقعد","ee","seat","مقعد"],["i","live","يعيش","ee","leave","يغادر"],["i","fill","يملا","ee","feel","يحس"],
 ["e","ten","عشرة","i","tin","صفيح"],["e","desk","مكتب","i","disk","قرص"],["e","pen","قلم","i","pin","دبوس"],
 ["a","man","راجل","e","men","رجالة"],["a","bad","وحش","e","bed","سرير"],["a","cat","قطة","u","cut","يقطع"],["a","cap","كاب","u","cup","كوباية"],
 ["th","think","يفكر","s","sink","يغرق"],["th","mouth","بق","s","mouse","فار"],["th","three","تلاتة","t","tree","شجرة"],
 ["dh","then","بعدين","d","den","عرين"],["dh","they","هم","d","day","يوم"],
 ["ch","chair","كرسي","sh","share","يشارك"],["ch","watch","ساعة","sh","wash","يغسل"],["ch","cheap","رخيص","sh","sheep","خروف"],
 ["oo","pool","حمام سباحة","uu","pull","يشد"],["ng","sing","يغني","n","sin","ذنب"],["oa","boat","مركب","aw","bought","اشترى"]
];
/* reading rules that explain most surprises */
LEARN.rules = [
 {t:"الـ e الساكتة في آخر الكلمة",x:"الـ e مش بتتنطق، بس بتخلّي المتحرك اللي قبلها يقول اسمه.",w:["cap","cape","kit","kite","hop","hope"]},
 {t:"c وg بيتغيروا قبل e وi وy",x:"c بتبقى s دايمًا تقريبًا. وg بتبقى j في أغلب الكلمات، وفيه استثناءات مشهورة زي get وgive.",w:["cat","city","go","gym"]},
 {t:"حروف مكتوبة وما بتتنطقش",x:"k في know، وw في write، وgh في night، وl في talk، وt في listen.",w:["know","write","night","talk","listen"]},
 {t:"‎-ed في الماضي ليها تلات أصوات",x:"بعد صوت مهموس بتبقى t، وبعد صوت مجهور بتبقى d، وبعد t أو d بتبقى مقطع زيادة: id. ما تقولش «وورك إد».",w:["worked","played","wanted"]},
 {t:"‎-s في الآخر ليها تلات أصوات",x:"s بعد المهموس، وz بعد المجهور، وiz بعد s وsh وch وz وj.",w:["books","dogs","watches"]}
];
