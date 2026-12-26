/* 12 tenses = 4 forms x 3 times. Ids: s/c/p/x (simple, continuous, perfect, perfect continuous) + 1/2/3 (past, present, future). */
window.LEARN = window.LEARN || {};
LEARN.forms = [
 {id:"s",ar:"البسيط",en:"Simple",q:"يحدث فقط",use:"شيء يحدث: عادة، أو حقيقة، أو حدث انتهى في وقته.",rule:"الفعل وحده"},
 {id:"c",ar:"المستمر",en:"Continuous",q:"جارٍ في هذه اللحظة",use:"الحدث جارٍ في اللحظة التي تتحدث عنها.",rule:"be + فعل ينتهي بـ ing"},
 {id:"p",ar:"التام",en:"Perfect",q:"انتهى قبل وقت معيّن",use:"شيء حدث قبل وقت معيّن، وأثره ما زال مهمًا في ذلك الوقت.",rule:"have + التصريف الثالث"},
 {id:"x",ar:"التام المستمر",en:"Perfect continuous",q:"مستمر منذ فترة",use:"حدث استمر فترة حتى وقت معيّن. المهم هنا المدة.",rule:"have been + فعل ينتهي بـ ing"}
];
LEARN.times = [{id:"1",ar:"الماضي",en:"Past"},{id:"2",ar:"الحاضر",en:"Present"},{id:"3",ar:"المستقبل",en:"Future"}];
/* f = formula, k = words that point to it, neg / ask = how to negate and ask, bad / good / why = the usual mistake */
LEARN.tense = {
 s2:{f:"I study · He studies",use:"عادة أو حقيقة ثابتة.",k:["every day","usually","always","on Sundays"],neg:"I don't study on Fridays.",ask:"Do you study every day?",bad:"He study every day.",good:"He studies every day.",why:"مع he وshe وit يجب أن ينتهي الفعل بـ s. هذا أكثر الأخطاء انتشارًا."},
 s1:{f:"studied",use:"حدث بدأ وانتهى في وقت معروف في الماضي.",k:["yesterday","last week","in 2020","two days ago"],neg:"I didn't study yesterday.",ask:"Did you study yesterday?",bad:"I didn't studied.",good:"I didn't study.",why:"بعد did وdidn't يعود الفعل إلى أصله، لأن did تدل على الماضي."},
 s3:{f:"will + study",use:"وعد أو توقّع أو قرار الآن. أما الخطة المتفق عليها من قبل فالأشهر أن تقول: I'm going to study.",k:["tomorrow","next week","soon","I think"],neg:"I won't study tonight.",ask:"Will you study tomorrow?",bad:"I will to study.",good:"I will study.",why:"بعد will يأتي الفعل مباشرة بدون to."},
 c2:{f:"am / is / are + studying",use:"جارٍ الآن، أو في هذه الفترة.",k:["now","right now","at the moment","this week"],neg:"I'm not studying now.",ask:"Are you studying now?",bad:"I studying now.",good:"I am studying now.",why:"في العربية نقول «أنا أدرس» بدون فعل مساعد. في الإنجليزية لا يمكن حذف am أو is أو are."},
 c1:{f:"was / were + studying",use:"كان جاريًا في لحظة في الماضي، وغالبًا قطعه حدث آخر.",k:["when you called","while","at 8 last night"],neg:"I wasn't studying when you called.",ask:"Were you studying when I called?",bad:"I was study.",good:"I was studying.",why:"بعد was وwere يجب أن ينتهي الفعل بـ ing."},
 c3:{f:"will be + studying",use:"سيكون جاريًا في لحظة قادمة.",k:["at 8 tonight","this time tomorrow"],neg:"I won't be studying at eight.",ask:"Will you be studying at eight?",bad:"I will studying.",good:"I will be studying.",why:"لا تحذف be: قل will be وبعدها ing."},
 p2:{f:"have / has + studied",use:"حدث قبل الآن وأثره موجود الآن. لا نذكر متى بالضبط.",k:["already","just","ever","never","yet"],neg:"I haven't studied yet.",ask:"Have you studied yet?",bad:"I have studied yesterday.",good:"I studied yesterday.",why:"إذا ذكرت الوقت بالضبط مثل yesterday، فاستخدم الماضي البسيط."},
 p1:{f:"had + studied",use:"شيء انتهى قبل شيء آخر في الماضي. هو «ماضي الماضي».",k:["before","already","by the time"],neg:"I hadn't studied before the exam.",ask:"Had you studied before the exam?",bad:"When I arrived, the class started already.",good:"When I arrived, the class had already started.",why:"بدأت الحصة أولًا ثم وصلت أنا. had توضّح أيهما حدث أولًا."},
 p3:{f:"will have + studied",use:"سيكون قد انتهى قبل وقت قادم.",k:["by tomorrow","by 10 o'clock","by the end of the year"],neg:"I won't have finished by ten.",ask:"Will you have finished by ten?",bad:"He will has finished.",good:"He will have finished.",why:"بعد will تأتي have دائمًا، حتى مع he وshe."},
 x2:{f:"have / has been + studying",use:"بدأ منذ فترة وما زال مستمرًا، أو انتهى للتو.",k:["for two hours","since morning","all day"],neg:"I haven't been studying long.",ask:"How long have you been studying?",bad:"I am studying since two hours.",good:"I have been studying for two hours.",why:"«منذ ساعتين» تحتاج إلى have been. وfor مع المدة، وsince مع نقطة البداية: since 8 o'clock."},
 x1:{f:"had been + studying",use:"كان مستمرًا منذ فترة قبل شيء آخر في الماضي.",k:["for two hours when","before"],neg:"I hadn't been studying long when you called.",ask:"Had you been studying long when I called?",bad:"I was studying for two hours when he came.",good:"I had been studying for two hours when he came.",why:"إذا كنت تحسب المدة حتى لحظة في الماضي، فاستخدم had been."},
 x3:{f:"will have been + studying",use:"سيكون مستمرًا منذ فترة عند وقت قادم. نادر، ويكفي أن تفهمه عندما تسمعه.",k:["by 10 o'clock","for ... by"],neg:"I won't have been working here long by June.",ask:"How long will you have been studying by ten?",bad:"I will been studying.",good:"I will have been studying.",why:"الترتيب ثابت: will ثم have ثم been ثم ing."}
};
/* verbs for the table. o = object. ar: [يفعل, فعل, سيفعل] for I, he, they */
LEARN.verbs = [
 {b:"study",s:"studies",d:"studied",n:"studied",g:"studying",o:"the lesson",ar:{o:"الدرس",i:["أدرس","درست","سأدرس"],h:["يدرس","درس","سيدرس"],t:["يدرسون","درسوا","سيدرسون"]}},
 {b:"write",s:"writes",d:"wrote",n:"written",g:"writing",o:"the report",ar:{o:"التقرير",i:["أكتب","كتبت","سأكتب"],h:["يكتب","كتب","سيكتب"],t:["يكتبون","كتبوا","سيكتبون"]}},
 {b:"teach",s:"teaches",d:"taught",n:"taught",g:"teaching",o:"the class",ar:{o:"الفصل",i:["أدرّس","درّست","سأدرّس"],h:["يدرّس","درّس","سيدرّس"],t:["يدرّسون","درّسوا","سيدرّسون"]}},
 {b:"read",s:"reads",d:"read",n:"read",g:"reading",o:"the story",ar:{o:"القصة",i:["أقرأ","قرأت","سأقرأ"],h:["يقرأ","قرأ","سيقرأ"],t:["يقرؤون","قرؤوا","سيقرؤون"]},note:"read في الماضي تُكتب مثل الحاضر، لكنها تُنطق قصيرة مثل اللون red."},
 {b:"cook",s:"cooks",d:"cooked",n:"cooked",g:"cooking",o:"dinner",ar:{o:"العشاء",i:["أطبخ","طبخت","سأطبخ"],h:["يطبخ","طبخ","سيطبخ"],t:["يطبخون","طبخوا","سيطبخون"]}}
];
/* build the sentence of one cell. who: i | h | t. Returns {en, aux, main, ar} */
LEARN.cell = function (v, id, who) {
 const f = id[0], t = +id[1], S = {i:"I",h:"He",t:"They"}[who], h = who === "h", a = v.ar[who], o = v.ar.o, i = t - 1;
 const be = [who === "t" ? "were" : "was", {i:"am",h:"is",t:"are"}[who], "will be"][i], hv = ["had", h ? "has" : "have", "will have"][i];
 const already = {p1:"had already", p2:hv + " already"}[id];
 const aux = {s:t === 3 ? "will" : "", c:be, p:already || hv, x:hv + " been"}[f];
 const main = {s:[v.d, h ? v.s : v.b, v.b][i], c:v.g, p:v.n, x:v.g}[f];
 const tail = {s1:"yesterday",s2:"every day",s3:"tomorrow",c1:"when you called",c2:"now",c3:"at eight tonight",p1:"before you called",p2:"",p3:"by ten o'clock",x1:"for an hour when you called",x2:"for two hours",x3:"for three hours by ten o'clock"}[id];
 const was = {i:"كنت",h:"كان",t:"كانوا"}[who], wb = {i:"سأكون",h:"سيكون",t:"سيكونون"}[who], me = {i:"أنا",h:"هو",t:"هم"}[who];
 const ar = {s1:`${a[1]} ${o} أمس`,s2:`${a[0]} ${o} كل يوم`,s3:`${a[2]} ${o} غدًا`,
  c1:`${was} ${a[0]} ${o} عندما اتصلت`,c2:`${a[0]} ${o} الآن`,c3:`${wb} ${a[0]} ${o} في الثامنة مساءً`,
  p1:`${was} قد ${a[1]} ${o} قبل أن تتصل`,p2:`قد ${a[1]} ${o} بالفعل`,p3:`${wb} قد ${a[1]} ${o} قبل العاشرة`,
  x1:`${was} ${a[0]} ${o} منذ ساعة عندما اتصلت`,x2:`${a[0]} ${o} منذ ساعتين`,x3:`${wb} ${a[0]} ${o} منذ ثلاث ساعات عند العاشرة`}[id];
 return {en:[S, aux, main, v.o, tail].filter(Boolean).join(" ") + ".", s:S, aux, main, rest:" " + [v.o, tail].filter(Boolean).join(" ") + ".", ar:`${me} ${ar}.`};
};
/* extra translation sentences, two or three for every tense: [level, topic, arabic, english, hint, tense] */
LEARN.tr = [
 ["A2","daily","أصلّي الفجر ثم أقرأ نصف ساعة كل يوم.","I pray Fajr and then read for half an hour every day.","حاضر بسيط: عادة","s2"],
 ["A2","teach","ابني يذهب إلى المدرسة بالحافلة.","My son goes to school by bus.","حاضر بسيط: goes مع he","s2"],
 ["A2","daily","اشترينا سيارة جديدة الشهر الماضي.","We bought a new car last month.","ماضي بسيط: buy → bought","s1"],
 ["A2","work","لم أحضر الاجتماع أمس.","I didn't attend the meeting yesterday.","didn't + الفعل في أصله","s1"],
 ["A2","work","سأتصل بك غدًا صباحًا.","I will call you tomorrow morning.","will + الفعل","s3"],
 ["A2","daily","أعتقد أن الجو سيكون حارًا غدًا.","I think it will be hot tomorrow.","will be","s3"],
 ["A2","teach","الطلاب يكتبون الإجابات الآن.","The students are writing the answers now.","are + ing","c2"],
 ["A2","work","أنا أبحث عن وظيفة جديدة هذه الأيام.","I am looking for a new job these days.","am looking for","c2"],
 ["A2","daily","كنت أقود السيارة عندما اتصلت بي.","I was driving when you called me.","was + ing","c1"],
 ["B1","teach","كان الأطفال يلعبون بينما كنت أشرح.","The children were playing while I was explaining.","were / was + ing مع while","c1"],
 ["B1","work","في مثل هذا الوقت غدًا سأكون مسافرًا إلى دبي.","This time tomorrow, I will be travelling to Dubai.","will be + ing","c3"],
 ["B1","interview","سأكون في انتظار ردّكم الأسبوع القادم.","I will be waiting for your reply next week.","will be waiting for","c3"],
 ["A2","daily","لقد أنهيت واجبي بالفعل.","I have already finished my homework.","have already + تصريف ثالث","p2"],
 ["B1","interview","لم أعمل في مدرسة دولية من قبل.","I have never worked in an international school.","have never + تصريف ثالث","p2"],
 ["B1","work","كان المدير قد غادر عندما وصلت.","The manager had left when I arrived.","had + تصريف ثالث","p1"],
 ["B1","teach","كنت قد حضّرت الدرس قبل أن يدخل الطلاب.","I had prepared the lesson before the students came in.","had prepared ... before","p1"],
 ["B1","work","سأكون قد أنهيت التقرير بحلول يوم الخميس.","I will have finished the report by Thursday.","will have + تصريف ثالث ... by","p3"],
 ["B1","daily","سيكون القطار قد غادر قبل أن نصل.","The train will have left before we arrive.","will have left","p3"],
 ["A2","daily","أنا أنتظرك منذ ساعة.","I have been waiting for you for an hour.","have been + ing ... for","x2"],
 ["B1","interview","أنا أتعلم الإنجليزية منذ يناير.","I have been learning English since January.","have been + ing ... since","x2"],
 ["B1","work","كنا نعمل منذ ثلاث ساعات عندما انقطعت الكهرباء.","We had been working for three hours when the power went out.","had been + ing","x1"],
 ["B1","teach","كان يدرّس منذ عشر سنوات قبل أن ينتقل إلى دبي.","He had been teaching for ten years before he moved to Dubai.","had been teaching","x1"],
 ["B2","work","بنهاية هذا العام سأكون قد عملت هنا خمس سنوات.","By the end of this year, I will have been working here for five years.","will have been + ing","x3"],
 ["B2","teach","بحلول شهر يونيو سيكون الطلاب يدرسون معي منذ سنة.","By June, the students will have been studying with me for a year.","will have been + ing","x3"]
];
