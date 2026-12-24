/* 12 tenses = 4 forms x 3 times. Ids: s/c/p/x (simple, continuous, perfect, perfect continuous) + 1/2/3 (past, present, future). */
window.LEARN = window.LEARN || {};
LEARN.forms = [
 {id:"s",ar:"البسيط",en:"Simple",q:"بيحصل وبس",use:"حاجة بتحصل وخلاص: عادة، أو حقيقة، أو حدث خلص في وقته.",rule:"الفعل لوحده"},
 {id:"c",ar:"المستمر",en:"Continuous",q:"شغّال في اللحظة دي",use:"الحاجة شغّالة في نفس اللحظة اللي بتتكلم عنها.",rule:"be + فعل بـ ing"},
 {id:"p",ar:"التام",en:"Perfect",q:"خلص قبل وقت معيّن",use:"حاجة حصلت قبل وقت معيّن، وأثرها لسه مهم في الوقت ده.",rule:"have + التصريف التالت"},
 {id:"x",ar:"التام المستمر",en:"Perfect continuous",q:"بقاله فترة شغّال",use:"بقالك فترة بتعمل الحاجة لحد وقت معيّن. المهم هنا المدة.",rule:"have been + فعل بـ ing"}
];
LEARN.times = [{id:"1",ar:"الماضي",en:"Past"},{id:"2",ar:"الحاضر",en:"Present"},{id:"3",ar:"المستقبل",en:"Future"}];
/* f = formula, k = words that point to it, neg / ask = how to negate and ask, bad / good / why = the usual mistake */
LEARN.tense = {
 s2:{f:"I study · He studies",use:"عادة أو حقيقة ثابتة.",k:["every day","usually","always","on Sundays"],neg:"I don't study on Fridays.",ask:"Do you study every day?",bad:"He study every day.",good:"He studies every day.",why:"مع he وshe وit لازم s في آخر الفعل. دي أكتر غلطة منتشرة."},
 s1:{f:"studied",use:"حدث بدأ وخلص في وقت معروف في الماضي.",k:["yesterday","last week","in 2020","two days ago"],neg:"I didn't study yesterday.",ask:"Did you study yesterday?",bad:"I didn't studied.",good:"I didn't study.",why:"بعد did وdidn't الفعل بيرجع لأصله، لأن did شالت الماضي."},
 s3:{f:"will + study",use:"وعد أو توقع أو قرار دلوقتي. ولو خطة متفق عليها من قبل، الأشهر تقول: I'm going to study.",k:["tomorrow","next week","soon","I think"],neg:"I won't study tonight.",ask:"Will you study tomorrow?",bad:"I will to study.",good:"I will study.",why:"بعد will الفعل ييجي على طول من غير to."},
 c2:{f:"am / is / are + studying",use:"شغّال دلوقتي، أو الفترة دي.",k:["now","right now","at the moment","this week"],neg:"I'm not studying now.",ask:"Are you studying now?",bad:"I studying now.",good:"I am studying now.",why:"في العربي بنقول «أنا بذاكر» من غير فعل مساعد. في الإنجليزي am أو is أو are ما ينفعش تتشال."},
 c1:{f:"was / were + studying",use:"كان شغّال في لحظة في الماضي، غالبًا وحاجة تانية قطعته.",k:["when you called","while","at 8 last night"],neg:"I wasn't studying when you called.",ask:"Were you studying when I called?",bad:"I was study.",good:"I was studying.",why:"بعد was وwere لازم ing."},
 c3:{f:"will be + studying",use:"هيبقى شغّال في لحظة جاية.",k:["at 8 tonight","this time tomorrow"],neg:"I won't be studying at eight.",ask:"Will you be studying at eight?",bad:"I will studying.",good:"I will be studying.",why:"be ما بتتشالش: will be وبعدها ing."},
 p2:{f:"have / has + studied",use:"حصل قبل دلوقتي وأثره موجود دلوقتي. ما بنقولش إمتى بالظبط.",k:["already","just","ever","never","yet"],neg:"I haven't studied yet.",ask:"Have you studied yet?",bad:"I have studied yesterday.",good:"I studied yesterday.",why:"لو قلت الوقت بالظبط زي yesterday، استخدم الماضي البسيط."},
 p1:{f:"had + studied",use:"حاجة خلصت قبل حاجة تانية في الماضي. «الماضي بتاع الماضي».",k:["before","already","by the time"],neg:"I hadn't studied before the exam.",ask:"Had you studied before the exam?",bad:"When I arrived, the class started already.",good:"When I arrived, the class had already started.",why:"الحصة بدأت الأول وبعدين أنا وصلت. had بتوضّح مين حصل الأول."},
 p3:{f:"will have + studied",use:"هيكون خلص قبل وقت جاي.",k:["by tomorrow","by 10 o'clock","by the end of the year"],neg:"I won't have finished by ten.",ask:"Will you have finished by ten?",bad:"He will has finished.",good:"He will have finished.",why:"بعد will دايمًا have، حتى مع he وshe."},
 x2:{f:"have / has been + studying",use:"بدأ من فترة ولسه شغّال، أو لسه مخلّص حالًا.",k:["for two hours","since morning","all day"],neg:"I haven't been studying long.",ask:"How long have you been studying?",bad:"I am studying since two hours.",good:"I have been studying for two hours.",why:"«بقالي ساعتين» محتاجة have been. وfor مع المدة، وsince مع نقطة البداية: since 8 o'clock."},
 x1:{f:"had been + studying",use:"كان بقاله فترة شغّال قبل حاجة تانية في الماضي.",k:["for two hours when","before"],neg:"I hadn't been studying long when you called.",ask:"Had you been studying long when I called?",bad:"I was studying for two hours when he came.",good:"I had been studying for two hours when he came.",why:"لو بتحسب المدة لحد لحظة في الماضي، استخدم had been."},
 x3:{f:"will have been + studying",use:"هيبقى بقاله فترة لحد وقت جاي. نادر، يكفي تفهمه لما تسمعه.",k:["by 10 o'clock","for ... by"],neg:"I won't have been working here long by June.",ask:"How long will you have been studying by ten?",bad:"I will been studying.",good:"I will have been studying.",why:"الترتيب ثابت: will ثم have ثم been ثم ing."}
};
/* verbs for the table. o = object. ar: [بيعمل, عمل, هيعمل] for I, he, they */
LEARN.verbs = [
 {b:"study",s:"studies",d:"studied",n:"studied",g:"studying",o:"the lesson",ar:{o:"الدرس",i:["بذاكر","ذاكرت","هذاكر"],h:["بيذاكر","ذاكر","هيذاكر"],t:["بيذاكروا","ذاكروا","هيذاكروا"]}},
 {b:"write",s:"writes",d:"wrote",n:"written",g:"writing",o:"the report",ar:{o:"التقرير",i:["بكتب","كتبت","هكتب"],h:["بيكتب","كتب","هيكتب"],t:["بيكتبوا","كتبوا","هيكتبوا"]}},
 {b:"teach",s:"teaches",d:"taught",n:"taught",g:"teaching",o:"the class",ar:{o:"للفصل",i:["بدرّس","درّست","هدرّس"],h:["بيدرّس","درّس","هيدرّس"],t:["بيدرّسوا","درّسوا","هيدرّسوا"]}},
 {b:"read",s:"reads",d:"read",n:"read",g:"reading",o:"the story",ar:{o:"القصة",i:["بقرا","قريت","هقرا"],h:["بيقرا","قرا","هيقرا"],t:["بيقروا","قروا","هيقروا"]},note:"read في الماضي بتتكتب زي الحاضر، بس بتتنطق «ريد» قصيرة زي اللون red."},
 {b:"cook",s:"cooks",d:"cooked",n:"cooked",g:"cooking",o:"dinner",ar:{o:"العشا",i:["بطبخ","طبخت","هطبخ"],h:["بيطبخ","طبخ","هيطبخ"],t:["بيطبخوا","طبخوا","هيطبخوا"]}}
];
/* build the sentence of one cell. who: i | h | t. Returns {en, aux, main, ar} */
LEARN.cell = function (v, id, who) {
 const f = id[0], t = +id[1], S = {i:"I",h:"He",t:"They"}[who], h = who === "h", a = v.ar[who], o = v.ar.o, i = t - 1;
 const be = [who === "t" ? "were" : "was", {i:"am",h:"is",t:"are"}[who], "will be"][i], hv = ["had", h ? "has" : "have", "will have"][i];
 const already = {p1:"had already", p2:hv + " already"}[id];
 const aux = {s:t === 3 ? "will" : "", c:be, p:already || hv, x:hv + " been"}[f];
 const main = {s:[v.d, h ? v.s : v.b, v.b][i], c:v.g, p:v.n, x:v.g}[f];
 const tail = {s1:"yesterday",s2:"every day",s3:"tomorrow",c1:"when you called",c2:"now",c3:"at eight tonight",p1:"before you called",p2:"",p3:"by ten o'clock",x1:"for an hour when you called",x2:"for two hours",x3:"for three hours by ten o'clock"}[id];
 const was = {i:"كنت",h:"كان",t:"كانوا"}[who], wb = {i:"هكون",h:"هيكون",t:"هيكونوا"}[who], bq = {i:"بقالي",h:"بقاله",t:"بقالهم"}[who], me = {i:"أنا",h:"هو",t:"هما"}[who];
 const ar = {s1:`${a[1]} ${o} امبارح`,s2:`${a[0]} ${o} كل يوم`,s3:`${a[2]} ${o} بكرة`,
  c1:`${was} ${a[0]} ${o} لما اتصلت`,c2:`${a[0]} ${o} دلوقتي`,c3:`${wb} ${a[0]} ${o} الساعة تمانية بالليل`,
  p1:`${was} ${a[1]} ${o} خلاص قبل ما تتصل`,p2:`${a[1]} ${o} خلاص`,p3:`${wb} ${a[1]} ${o} قبل الساعة عشرة`,
  x1:`كان ${bq} ساعة ${a[0]} ${o} لما اتصلت`,x2:`${bq} ساعتين ${a[0]} ${o}`,x3:`على الساعة عشرة هيكون ${bq} تلات ساعات ${a[0]} ${o}`}[id];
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
 ["A2","daily","لقد أنهيت واجبي بالفعل.","I have already finished my homework.","have already + تصريف تالت","p2"],
 ["B1","interview","لم أعمل في مدرسة دولية من قبل.","I have never worked in an international school.","have never + تصريف تالت","p2"],
 ["B1","work","كان المدير قد غادر عندما وصلت.","The manager had left when I arrived.","had + تصريف تالت","p1"],
 ["B1","teach","كنت قد حضّرت الدرس قبل أن يدخل الطلاب.","I had prepared the lesson before the students came in.","had prepared ... before","p1"],
 ["B1","work","سأكون قد أنهيت التقرير بحلول يوم الخميس.","I will have finished the report by Thursday.","will have + تصريف تالت ... by","p3"],
 ["B1","daily","سيكون القطار قد غادر قبل أن نصل.","The train will have left before we arrive.","will have left","p3"],
 ["A2","daily","أنا أنتظرك منذ ساعة.","I have been waiting for you for an hour.","have been + ing ... for","x2"],
 ["B1","interview","أنا أتعلم الإنجليزية منذ يناير.","I have been learning English since January.","have been + ing ... since","x2"],
 ["B1","work","كنا نعمل منذ ثلاث ساعات عندما انقطعت الكهرباء.","We had been working for three hours when the power went out.","had been + ing","x1"],
 ["B1","teach","كان يدرّس منذ عشر سنوات قبل أن ينتقل إلى دبي.","He had been teaching for ten years before he moved to Dubai.","had been teaching","x1"],
 ["B2","work","بنهاية هذا العام سأكون قد عملت هنا خمس سنوات.","By the end of this year, I will have been working here for five years.","will have been + ing","x3"],
 ["B2","teach","بحلول شهر يونيو سيكون الطلاب يدرسون معي منذ سنة.","By June, the students will have been studying with me for a year.","will have been + ing","x3"]
];
