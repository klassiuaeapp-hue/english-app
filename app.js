/* never run inside another site's frame (GitHub Pages cannot send X-Frame-Options) */
if(window.top!==window.self){document.documentElement.classList.add("framed");throw new Error("framed")}
{
const DAYS=[
{t:"تحديد المستوى",h:"أين أنا الآن؟",g:"اعرف مستواك وسجّل أول إجابة لك عن نفسك.",k:["أجرِ اختبار تحديد المستوى (تبويب اختبار المستوى)","أجب عن Tell me about yourself في تبويب تحدّث، واحفظ الدرجة","راجع أول 15 بطاقة مفردات","اقرأ العبارات أدناه بصوت عالٍ 3 مرات"],p:["Let me introduce myself.","I have experience in...","I'm currently working as...","What I enjoy most about my work is...","I'm looking to improve my..."],q:[0,1]},
{t:"التعارف",h:"تعريف بالنفس وحديث ودّي",g:"تحدّث بسلاسة عن نفسك وابدأ حديثًا مع زميل.",k:["محادثة «حديث ودّي» 10 دقائق على الأقل","أجب عن سؤالين في تبويب تحدّث","استمع لكل عبارة وكرّرها","راجع البطاقات المستحقة اليوم"],p:["Nice to meet you. I've heard a lot about you.","How long have you been working here?","What do you do in your free time?","That sounds interesting! Tell me more.","It was great talking to you."],q:[2,3]},
{t:"الاجتماعات",h:"المشاركة في اجتماع عمل",g:"اطرح رأيك، اطلب التوضيح، واقترح حلولًا.",k:["محادثة «اجتماع عمل» 15 دقيقة","أجب عن سؤال الاجتماعات في تبويب تحدّث","راجع البطاقات","شاهد 10 دقائق من فيديو اجتماع بالإنجليزية ودوّن 5 عبارات"],p:["Could you clarify what you mean by that?","I'd like to add something here.","From my point of view,...","What if we tried a different approach?","Let's move on to the next item on the agenda."],q:[4,5]},
{t:"الكتابة المهنية",h:"البريد الإلكتروني والطلبات المهذبة",g:"اكتب رسالة عمل واضحة ومهذّبة.",k:["اكتب بريدًا لمديرك تطلب فيه اجتماعًا (تبويب تحدّث)","اكتب ردًّا على شكوى وليّ أمر","راجع البطاقات","حوّل 5 جمل مباشرة إلى صيغة مهذّبة بـ Could you / Would you mind"],p:["I hope this email finds you well.","I'm writing to ask about...","Would you mind sending me...?","Please let me know if you have any questions.","I look forward to hearing from you."],q:[6,7]},
{t:"المكالمات",h:"المكالمات ومقابلات الفيديو",g:"تعامل مع المكالمات وسوء الاتصال بثقة.",k:["محادثة «مقابلة عمل عامة» 10 دقائق","أجب عن سؤالين في تبويب تحدّث","تدرّب على العبارات حتى تقولها دون نظر","راجع البطاقات"],p:["Sorry, you're breaking up. Could you repeat that?","Can you hear me clearly?","Let me just check that I understood correctly.","I'll get back to you on that.","Thank you for your time today."],q:[8,9]},
{t:"الرأي والنقاش",h:"التعبير عن الرأي والاتفاق والاختلاف",g:"اختلف بأدب ودافع عن رأيك بأدلة.",k:["محادثة «اجتماع عمل» واختلف مع رأي واحد بأدب","أجب عن سؤالين في تبويب تحدّث","راجع البطاقات","اكتب فقرة من 100 كلمة عن رأيك في التعليم الإلكتروني"],p:["I see your point, but...","I completely agree with you.","I'm not sure I agree, because...","That's a fair point.","The main reason I think so is..."],q:[10,11]},
{t:"القصص والإنجازات",h:"رواية تجربة: الماضي وأسلوب STAR",g:"احكِ إنجازًا بتسلسل واضح وأزمنة صحيحة.",k:["أجب عن سؤال الإنجاز بأسلوب STAR","أجب عن سؤال التحدّي","محادثة «مقابلة عمل عامة» 10 دقائق","راجع البطاقات"],p:["The situation was...","My task was to...","So I decided to...","As a result,...","What I learned from this was..."],q:[12,13]},
{t:"مراجعة",h:"مراجعة الأسبوع الأول وقياس الطلاقة",g:"اجمع كل ما تعلّمته في محادثات أطول.",k:["أعِد Tell me about yourself وقارن الدرجة باليوم الأول","محادثتان مختلفتان، 10 دقائق لكل منهما","راجع كل البطاقات المستحقة","اكتب أكثر 5 أخطاء تكرّرت معك وصحّحها"],p:["Looking back,...","I've noticed that I...","One thing I'd like to improve is...","On the whole,...","To sum up,..."],q:[0,14]},
{t:"المقابلة 1",h:"أسئلة المقابلة الأساسية",g:"إجابات جاهزة وطبيعية لأشهر الأسئلة.",k:["أجب عن Why do you want this job? و Why should we hire you?","محادثة «مقابلة: معلّم تربية إسلامية» 15 دقيقة","احفظ إجابة قصيرة (60 ثانية) لكل سؤال","راجع البطاقات"],p:["I'm particularly interested in this role because...","I believe I'd be a great fit because...","My background in ... has prepared me to...","I'm a quick learner and...","I'd welcome the opportunity to..."],q:[15,16]},
{t:"المقابلة 2",h:"نقاط القوة والضعف والضغط",g:"أجب عن الأسئلة الصعبة بصدق واحتراف.",k:["أجب عن سؤالي نقاط القوة والضعف","أجب عن سؤال الضغط والمواعيد","محادثة مقابلة 15 دقيقة","راجع البطاقات"],p:["One of my key strengths is...","I'm working on improving my...","To give you an example,...","I handle pressure by...","I'm open to feedback."],q:[17,18,19]},
{t:"لغة التدريس",h:"فلسفتك في التدريس ولغة الصف",g:"صف أسلوبك في التدريس وإدارة الصف.",k:["أجب عن سؤال فلسفة التدريس","أجب عن سؤال إدارة الصف","راجع مجموعة «التدريس» في البطاقات","محادثة «مقابلة: معلّم تربية إسلامية» 10 دقائق"],p:["My teaching philosophy is based on...","I make sure every student feels...","I use a variety of activities, such as...","I set clear expectations from day one.","Today's lesson objective is..."],q:[20,21]},
{t:"المصطلحات الإسلامية",h:"مصطلحات التربية الإسلامية بالإنجليزية",g:"اشرح المفاهيم الأساسية بإنجليزية بسيطة.",k:["راجع مجموعة «مصطلحات إسلامية» كاملة","اشرح أركان الإسلام في تبويب تحدّث","اشرح قيمة أخلاقية لطلاب في سن 10 سنوات","راجع البطاقات المستحقة"],p:["The five pillars of Islam are...","Muslims believe that...","In simple terms, this means...","This value teaches us to...","Let me give you an example from the Seerah."],q:[22,23]},
{t:"التواصل",h:"أولياء الأمور وغير الناطقين بالعربية",g:"تواصل بلطف ووضوح مع الأهل والطلاب.",k:["محادثة «لقاء مع وليّ أمر» 15 دقيقة","أجب عن سؤال الطالب غير المسلم","اكتب تقريرًا قصيرًا عن تقدّم طالب","راجع البطاقات"],p:["Thank you for coming in today.","I'd like to share some positive news about...","One area we can work on together is...","I'd suggest that at home you...","Please feel free to contact me anytime."],q:[24,25]},
{t:"المقابلة الكاملة",h:"مقابلة تجريبية كاملة",g:"محاكاة مقابلة حقيقية من البداية للنهاية.",k:["مقابلة «معلّم تربية إسلامية» كاملة 25 دقيقة دون توقف","اطرح سؤالين على المقابِل في النهاية","أجب عن Do you have any questions for us?","راجع ملاحظات التصحيح وصحّح أخطاءك"],p:["Could you tell me more about the team?","What does a typical day look like?","How do you measure success in this role?","What are the next steps in the process?","Thank you, I really enjoyed our conversation."],q:[26,15]},
{t:"إعادة التقييم",h:"اختبار نهائي وقياس التقدّم",g:"قارن مستواك اليوم بمستواك في اليوم الأول.",k:["أعِد اختبار تحديد المستوى","أعِد Tell me about yourself وقارن الدرجة","مقابلة قصيرة 10 دقائق","اكتب خطتك للشهر القادم"],p:["I've made real progress in...","I feel more confident when...","My next goal is to...","I'm proud that I...","Thank you for your support."],q:[0,22]}
];
DAYS.forEach(d=>d.k.push("استمع واقرأ: نص اليوم مع الأسئلة + 5 جمل إملاء (تبويب استمع واقرأ)"));
const QS=["Tell me about yourself.","What do you do, and what do you enjoy about it?","How would you introduce yourself to a new colleague?","What do you usually do on the weekend?","How do you prepare for an important meeting?","Your manager suggests a plan you disagree with. What do you say?","Write a short email to your manager asking for a meeting next week.","Write a polite reply to a parent who is unhappy with their child's grade.","How do you handle a bad internet connection during a video interview?","Describe your current or last job in detail.","Do you prefer working alone or in a team? Why?","Is online learning as effective as classroom learning?","Describe an achievement you are proud of. (Use STAR)","Tell me about a challenge you faced at work and how you dealt with it.","What are your goals for the next five years?","Why do you want to work as an Islamic Education teacher here?","Why should we hire you?","What are your greatest strengths?","What is your biggest weakness?","How do you handle pressure and tight deadlines?","What is your teaching philosophy?","How do you manage a noisy or difficult class?","Explain the five pillars of Islam to students who are new to English.","How would you teach the value of honesty to 10-year-old students?","A non-Muslim student asks why Muslims fast in Ramadan. How do you answer?","How would you tell a parent that their child needs to improve?","Do you have any questions for us?"];
const V=[
["work","follow up","يتابع","I'll follow up with an email tomorrow."],["work","deadline","موعد نهائي","We need to meet the deadline on Friday."],["work","clarify","يوضّح","Could you clarify the next steps?"],["work","collaborate","يتعاون","I enjoy collaborating with my colleagues."],["work","feedback","ملاحظات / تقييم","Thank you for your feedback."],["work","priority","أولوية","Student safety is our top priority."],["work","propose","يقترح","I'd like to propose a new schedule."],["work","agenda","جدول أعمال","What's on the agenda today?"],["work","reliable","موثوق / يُعتمد عليه","I'm known for being reliable."],["work","handle","يتعامل مع","I can handle difficult situations calmly."],["work","outcome","نتيجة","The outcome was very positive."],["work","attend","يحضر","I attended a training course last year."],["work","workload","عبء العمل","I organise my workload with a weekly plan."],["work","get back to","يعود إليك بالرد","I'll get back to you by Monday."],
["int","background","خلفية (علمية/مهنية)","My background is in Islamic studies."],["int","strength","نقطة قوة","My main strength is patience."],["int","weakness","نقطة ضعف","My weakness is that I sometimes over-prepare."],["int","achievement","إنجاز","My biggest achievement was..."],["int","challenge","تحدٍّ","It was a real challenge, but I learned a lot."],["int","motivated","متحفّز","I'm highly motivated to learn."],["int","qualified","مؤهَّل","I'm qualified to teach grades 1 to 9."],["int","responsibility","مسؤولية","I took responsibility for the project."],["int","adapt","يتكيّف","I adapt quickly to new environments."],["int","take the initiative","يبادر","I took the initiative to start a reading club."],["int","accomplish","يُنجز","We accomplished our goal ahead of time."],["int","passionate","شغوف","I'm passionate about teaching."],["int","team player","يعمل بروح الفريق","I'm a team player."],["int","fit","مناسب للوظيفة","I believe I'm a good fit for this role."],
["teach","lesson plan","خطة الدرس","I prepare a lesson plan every week."],["teach","curriculum","المنهج","I know the national curriculum well."],["teach","assessment","التقييم","I use different types of assessment."],["teach","classroom management","إدارة الصف","Classroom management starts with clear rules."],["teach","engage","يُشرك / يجذب الانتباه","Stories help engage young learners."],["teach","learning objective","هدف الدرس","The learning objective is written on the board."],["teach","differentiate","يُراعي الفروق الفردية","I differentiate tasks for different levels."],["teach","encourage","يشجّع","I always encourage students to ask questions."],["teach","behaviour","السلوك","Good behaviour is rewarded in my class."],["teach","progress report","تقرير التقدّم","I send a progress report every term."],["teach","role model","قدوة","A teacher should be a role model."],
["isl","prayer (Salah)","الصلاة","Muslims pray five times a day."],["isl","fasting (Sawm)","الصيام","Fasting teaches self-control."],["isl","almsgiving (Zakat)","الزكاة","Zakat is giving part of your wealth to the poor."],["isl","pilgrimage (Hajj)","الحج","Hajj takes place in Makkah once a year."],["isl","declaration of faith (Shahada)","الشهادة","The Shahada is the first pillar of Islam."],["isl","revelation","الوحي","The Quran was revealed to the Prophet ﷺ."],["isl","the Prophet's tradition (Sunnah)","السنّة","We follow the Sunnah of the Prophet ﷺ."],["isl","faith (Iman)","الإيمان","Iman means believing with the heart."],["isl","good character (Akhlaq)","الأخلاق","Islam places great value on good character."],["isl","mercy","الرحمة","Mercy is one of Allah's attributes."],["isl","honesty","الصدق","Honesty builds trust."],["isl","worship","العبادة","Worship includes good deeds, not only prayer."],["isl","ablution (Wudu)","الوضوء","We perform wudu before prayer."],["isl","the Prophet's biography (Seerah)","السيرة النبوية","The Seerah is full of lessons for children."],["isl","pillars of Islam","أركان الإسلام","There are five pillars of Islam."]
];
const GN={all:"كل الكلمات",work:"لغة العمل",int:"المقابلات",teach:"التدريس",isl:"مصطلحات إسلامية"};
Object.assign(GN,{daily:"الحياة اليومية",social:"العلاقات",email:"الرسائل",phone:"المكالمات",opinion:"الرأي والنقاش",travel:"السفر",feel:"المشاعر",char:"الصفات",phr:"أفعال مركّبة",idiom:"تعابير",adv:"كلمات متقدّمة"});
const BANKW=[["daily", "wake up", "يستيقظ", "I usually wake up at six o'clock.", "A2", 1], ["daily", "commute", "التنقّل للعمل", "My commute takes about thirty minutes.", "A2", 1], ["daily", "grocery shopping", "التسوّق للبقالة", "I do the grocery shopping on Fridays.", "A2", 1], ["daily", "neighbour", "جار", "Our neighbour is very friendly.", "A2", 1], ["daily", "appointment", "موعد", "I have a doctor's appointment at ten.", "A2", 1], ["daily", "busy", "مشغول", "Sorry, I'm a bit busy right now.", "A2", 1], ["daily", "tired", "متعب", "I was tired after a long day.", "A2", 1], ["daily", "weekend", "عطلة نهاية الأسبوع", "What are your plans for the weekend?", "A2", 1], ["daily", "routine", "روتين", "Exercise is part of my daily routine.", "B1", 1], ["daily", "habit", "عادة", "Reading before bed is a good habit.", "B1", 1], ["daily", "household", "المنزل وشؤونه", "We share the household chores.", "B1", 1], ["daily", "run out of", "ينفد منه", "We've run out of milk.", "B1", 1], ["daily", "look forward to", "يتطلّع إلى", "I look forward to the holidays.", "B1", 1], ["daily", "take care of", "يعتني بـ", "I take care of my parents.", "B1", 1], ["daily", "get along with", "يتفاهم مع", "I get along well with my brothers.", "B1", 1], ["daily", "afford", "يستطيع تحمّل التكلفة", "We can't afford a new car this year.", "B1", 1], ["social", "invite", "يدعو", "They invited us to dinner.", "A2", 1], ["social", "introduce", "يعرّف", "Let me introduce my friend Ali.", "A2", 1], ["social", "catch up", "يتبادل الأخبار", "Let's meet for coffee and catch up.", "B1", 1], ["social", "small talk", "حديث خفيف", "Small talk helps break the ice.", "B1", 1], ["social", "break the ice", "يكسر الحاجز", "A joke can break the ice.", "B1", 1], ["social", "hang out", "يقضي الوقت مع", "We hang out after work sometimes.", "B1", 1], ["social", "keep in touch", "يبقى على تواصل", "Let's keep in touch.", "B1", 1], ["social", "acquaintance", "معرفة (شخص تعرفه قليلًا)", "He's an acquaintance from university.", "B2", 1], ["social", "hospitality", "كرم الضيافة", "Arab hospitality is famous.", "B2", 1], ["social", "awkward", "محرج", "There was an awkward silence.", "B2", 1], ["work", "colleague", "زميل", "My colleague helped me with the report.", "A2", 1], ["work", "manager", "مدير", "I'll ask my manager.", "A2", 1], ["work", "task", "مهمة", "I finished all my tasks today.", "A2", 1], ["work", "meeting room", "غرفة الاجتماعات", "The meeting is in room 3.", "B1", 1], ["work", "schedule", "جدول / يحدّد موعدًا", "Can we schedule a call for Monday?", "B1", 1], ["work", "postpone", "يؤجّل", "They postponed the meeting.", "B1", 1], ["work", "in charge of", "مسؤول عن", "I'm in charge of the school trip.", "B1", 1], ["work", "overtime", "ساعات إضافية", "I worked overtime last week.", "B1", 1], ["work", "team", "فريق", "Our team is very supportive.", "B1", 1], ["work", "goal", "هدف", "Our goal is to improve results.", "B1", 1], ["work", "delegate", "يفوّض", "A good leader delegates tasks.", "B2", 1], ["work", "efficient", "كفء / فعّال", "This method is more efficient.", "B2", 1], ["work", "stakeholder", "صاحب مصلحة", "Parents are important stakeholders.", "B2", 1], ["work", "implement", "ينفّذ", "We implemented a new system.", "B2", 1], ["work", "benchmark", "معيار مقارنة", "We use last year's results as a benchmark.", "B2", 1], ["work", "streamline", "يبسّط ويُحسّن", "We streamlined the process.", "B2", 1], ["work", "accountable", "مسؤول ومُحاسَب", "Teachers are accountable for results.", "C1", 1], ["work", "bottleneck", "عنق الزجاجة / عائق", "Marking is the main bottleneck.", "C1", 1], ["email", "attach", "يرفق", "I've attached the file.", "A2", 1], ["email", "reply", "يرد", "Please reply by Thursday.", "B1", 1], ["email", "forward", "يعيد التوجيه", "I'll forward you the email.", "B1", 1], ["email", "regarding", "بخصوص", "I'm writing regarding the meeting.", "B1", 1], ["email", "reminder", "تذكير", "This is a friendly reminder.", "B1", 1], ["email", "confirm", "يؤكّد", "Could you confirm the time?", "B1", 1], ["email", "apologise for the inconvenience", "يعتذر عن الإزعاج", "We apologise for any inconvenience.", "B2", 1], ["email", "at your earliest convenience", "في أقرب وقت يناسبك", "Please reply at your earliest convenience.", "B2", 1], ["email", "as discussed", "كما اتفقنا", "As discussed, here is the plan.", "B2", 1], ["email", "kindly", "من فضلك (رسمي)", "Kindly find the report attached.", "B2", 1], ["email", "enquiry", "استفسار", "Thank you for your enquiry.", "B2", 1], ["email", "clarification", "توضيح", "I'd appreciate some clarification.", "C1", 1], ["phone", "call back", "يعاود الاتصال", "Can I call you back later?", "A2", 1], ["phone", "hold on", "انتظر قليلًا", "Hold on, please.", "B1", 1], ["phone", "hang up", "يغلق الخط", "Don't hang up!", "B1", 1], ["phone", "put through", "يحوّل المكالمة", "I'll put you through to the principal.", "B1", 1], ["phone", "speak up", "يرفع صوته", "Could you speak up a little?", "B1", 1], ["phone", "bad connection", "اتصال ضعيف", "Sorry, it's a bad connection.", "B2", 1], ["phone", "follow-up call", "مكالمة متابعة", "Let's arrange a follow-up call.", "B2", 1], ["opinion", "in my opinion", "في رأيي", "In my opinion, reading is essential.", "B1", 1], ["opinion", "agree", "يوافق", "I totally agree.", "B1", 1], ["opinion", "disagree", "يختلف", "I'm afraid I disagree.", "B1", 1], ["opinion", "advantage", "ميزة", "One advantage is flexibility.", "B1", 1], ["opinion", "disadvantage", "عيب", "The main disadvantage is cost.", "B1", 1], ["opinion", "on the other hand", "من ناحية أخرى", "On the other hand, it's expensive.", "B2", 1], ["opinion", "convince", "يقنع", "She convinced me to try.", "B2", 1], ["opinion", "argue", "يجادل / يرى أن", "Some people argue that homework is useless.", "B2", 1], ["opinion", "evidence", "دليل", "Is there any evidence for that?", "B2", 1], ["opinion", "point of view", "وجهة نظر", "I understand your point of view.", "B2", 1], ["opinion", "compromise", "حل وسط", "We reached a compromise.", "B2", 1], ["opinion", "controversial", "مثير للجدل", "It's a controversial topic.", "C1", 1], ["opinion", "nuanced", "دقيق ومتوازن", "She gave a nuanced answer.", "C1", 1], ["opinion", "play devil's advocate", "يتبنّى الرأي المعاكس للنقاش", "Let me play devil's advocate.", "C1", 1], ["int", "apply for", "يتقدّم لـ", "I'm applying for a teaching job.", "B1", 1], ["int", "candidate", "مرشّح", "There are five candidates.", "B1", 1], ["int", "CV", "السيرة الذاتية", "I sent my CV last week.", "B1", 1], ["int", "salary", "راتب", "What's the starting salary?", "B1", 1], ["int", "interviewer", "المُقابِل", "The interviewer was friendly.", "B1", 1], ["int", "shortlist", "القائمة المختصرة", "I've been shortlisted!", "B2", 1], ["int", "reference", "توصية / مرجع", "My old principal is my reference.", "B2", 1], ["int", "career path", "المسار المهني", "Teaching is my chosen career path.", "B2", 1], ["int", "job offer", "عرض عمل", "I accepted the job offer.", "B2", 1], ["int", "probation period", "فترة التجربة", "The probation period is three months.", "B2", 1], ["int", "transferable skills", "مهارات قابلة للنقل", "Communication is a transferable skill.", "B2", 1], ["int", "track record", "سجل إنجازات", "I have a strong track record.", "C1", 1], ["int", "align with", "يتوافق مع", "My values align with your school's mission.", "C1", 1], ["int", "demonstrate", "يُثبت / يُظهر", "Let me demonstrate with an example.", "C1", 1], ["teach", "homework", "واجب منزلي", "Homework is due on Sunday.", "A2", 1], ["teach", "exam", "امتحان", "The exam is next week.", "A2", 1], ["teach", "whiteboard", "السبورة", "Write it on the whiteboard.", "A2", 1], ["teach", "attendance", "الحضور", "Attendance is important.", "B1", 1], ["teach", "syllabus", "خطة المادة", "The syllabus covers ten units.", "B1", 1], ["teach", "mark", "يصحّح / درجة", "I mark the tests on Thursday.", "B1", 1], ["teach", "term", "فصل دراسي", "The new term starts in January.", "B1", 1], ["teach", "worksheet", "ورقة عمل", "Please complete the worksheet.", "B1", 1], ["teach", "group work", "عمل جماعي", "Group work builds teamwork.", "B1", 1], ["teach", "feedback session", "جلسة تقييم", "We had a feedback session.", "B2", 1], ["teach", "scaffolding", "الدعم التدريجي", "Scaffolding helps weaker students.", "B2", 1], ["teach", "formative assessment", "تقييم تكويني", "Quizzes are a formative assessment.", "B2", 1], ["teach", "mixed-ability class", "صف متفاوت المستويات", "I teach a mixed-ability class.", "B2", 1], ["teach", "critical thinking", "التفكير النقدي", "This activity builds critical thinking.", "B2", 1], ["teach", "rubric", "معايير التقييم", "Here's the rubric for the project.", "B2", 1], ["teach", "pedagogy", "علم أصول التدريس", "Modern pedagogy is student-centred.", "C1", 1], ["teach", "inclusive", "شامل لكل الطلاب", "An inclusive classroom welcomes everyone.", "C1", 1], ["isl", "Ramadan", "رمضان", "Muslims fast during Ramadan.", "B1", 1], ["isl", "Eid", "العيد", "Eid Mubarak to you and your family!", "B1", 1], ["isl", "mosque", "المسجد", "The mosque is near the school.", "B1", 1], ["isl", "charity", "الصدقة", "Charity purifies wealth.", "B1", 1], ["isl", "forgiveness", "المغفرة / العفو", "Forgiveness is a noble quality.", "B1", 1], ["isl", "patience (Sabr)", "الصبر", "Patience is half of faith.", "B1", 1], ["isl", "gratitude (Shukr)", "الشكر", "Gratitude brings blessings.", "B1", 1], ["isl", "the Day of Judgement", "يوم القيامة", "Muslims believe in the Day of Judgement.", "B2", 1], ["isl", "the Hereafter (Akhirah)", "الآخرة", "We work for this life and the Hereafter.", "B2", 1], ["isl", "recitation (Tilawah)", "التلاوة", "His recitation is beautiful.", "B2", 1], ["isl", "memorisation (Hifz)", "الحفظ", "She completed Hifz at twelve.", "B2", 1], ["isl", "supplication (Dua)", "الدعاء", "Make dua for your parents.", "B2", 1], ["isl", "the Companions (Sahabah)", "الصحابة", "The Companions loved the Prophet ﷺ.", "B2", 1], ["isl", "lawful (Halal)", "حلال", "This food is halal.", "B2", 1], ["isl", "forbidden (Haram)", "حرام", "Lying is haram.", "B2", 1], ["isl", "sincerity (Ikhlas)", "الإخلاص", "Sincerity makes actions accepted.", "B2", 1], ["isl", "monotheism (Tawhid)", "التوحيد", "Tawhid is the core of Islam.", "C1", 1], ["isl", "jurisprudence (Fiqh)", "الفقه", "Fiqh explains how to practise Islam.", "C1", 1], ["isl", "interpretation (Tafsir)", "التفسير", "We read the tafsir of this surah.", "C1", 1], ["isl", "the Prophet's sayings (Hadith)", "الحديث", "This hadith is about kindness.", "C1", 1], ["travel", "ticket", "تذكرة", "I booked my ticket online.", "A2", 1], ["travel", "passport", "جواز السفر", "Don't forget your passport.", "A2", 1], ["travel", "luggage", "الأمتعة", "My luggage is too heavy.", "A2", 1], ["travel", "check in", "يسجّل الوصول", "We check in at two o'clock.", "B1", 1], ["travel", "boarding pass", "بطاقة الصعود", "Here's my boarding pass.", "B1", 1], ["travel", "delayed", "متأخر", "The flight is delayed.", "B1", 1], ["travel", "directions", "الاتجاهات", "Can you give me directions to the station?", "B1", 1], ["travel", "reservation", "حجز", "I have a reservation for two.", "B1", 1], ["travel", "itinerary", "برنامج الرحلة", "Here's our itinerary.", "B2", 1], ["travel", "jet lag", "إرهاق السفر", "I'm still jet-lagged.", "B2", 1], ["travel", "accommodation", "السكن", "The school helps with accommodation.", "B2", 1], ["feel", "happy", "سعيد", "I'm happy to be here.", "A2", 1], ["feel", "worried", "قلق", "Don't be worried.", "A2", 1], ["feel", "confident", "واثق", "I feel more confident now.", "B1", 1], ["feel", "nervous", "متوتّر", "I was nervous before the interview.", "B1", 1], ["feel", "proud", "فخور", "I'm proud of my students.", "B1", 1], ["feel", "disappointed", "محبط", "I was disappointed with the result.", "B1", 1], ["feel", "grateful", "ممتن", "I'm grateful for your help.", "B1", 1], ["feel", "frustrated", "محبَط / منزعج", "He felt frustrated by the delay.", "B2", 1], ["feel", "overwhelmed", "مُثقَل / غارق", "I felt overwhelmed at first.", "B2", 1], ["feel", "relieved", "مرتاح بعد قلق", "I was relieved when it ended.", "B2", 1], ["feel", "enthusiastic", "متحمّس", "She's enthusiastic about teaching.", "B2", 1], ["feel", "resilient", "صلب يتعافى بسرعة", "Children are surprisingly resilient.", "C1", 1], ["char", "patient", "صبور", "A teacher must be patient.", "B1", 1], ["char", "polite", "مهذّب", "Always be polite to parents.", "B1", 1], ["char", "hard-working", "مجتهد", "He's very hard-working.", "B1", 1], ["char", "honest", "صادق", "Be honest with your students.", "B1", 1], ["char", "punctual", "ملتزم بالمواعيد", "I'm always punctual.", "B2", 1], ["char", "approachable", "سهل التواصل معه", "Students find me approachable.", "B2", 1], ["char", "organised", "منظّم", "You need to be organised.", "B2", 1], ["char", "open-minded", "منفتح", "I'm open-minded about new ideas.", "B2", 1], ["char", "conscientious", "حريص ومتقن", "She is conscientious in her work.", "C1", 1], ["char", "empathetic", "متعاطف", "Good teachers are empathetic.", "C1", 1], ["phr", "find out", "يكتشف", "I'll find out the answer.", "B1", 1], ["phr", "set up", "يُنشئ / يجهّز", "We set up a reading club.", "B1", 1], ["phr", "carry on", "يستمر", "Carry on, please.", "B1", 1], ["phr", "give up", "يستسلم", "Never give up.", "B1", 1], ["phr", "point out", "يشير إلى", "She pointed out a mistake.", "B1", 1], ["phr", "deal with", "يتعامل مع", "I can deal with difficult parents.", "B1", 1], ["phr", "come up with", "يبتكر / يأتي بـ", "We came up with a new idea.", "B2", 1], ["phr", "bring up", "يطرح موضوعًا", "He brought up an important point.", "B2", 1], ["phr", "figure out", "يفهم / يحلّ", "I figured out the problem.", "B2", 1], ["phr", "go over", "يراجع", "Let's go over the plan.", "B2", 1], ["phr", "put forward", "يقدّم اقتراحًا", "She put forward a proposal.", "B2", 1], ["phr", "take on", "يتولّى", "I'm ready to take on new challenges.", "B2", 1], ["phr", "look into", "يبحث في", "I'll look into it.", "B2", 1], ["phr", "iron out", "يحلّ المشكلات الصغيرة", "We need to iron out a few details.", "C1", 1], ["idiom", "on the same page", "متفقون", "Let's make sure we're on the same page.", "B2", 1], ["idiom", "a piece of cake", "سهل جدًا", "The test was a piece of cake.", "B2", 1], ["idiom", "in a nutshell", "باختصار", "In a nutshell, it went well.", "B2", 1], ["idiom", "get the hang of", "يتقن بعد تجربة", "You'll get the hang of it.", "B2", 1], ["idiom", "keep an eye on", "يراقب", "Keep an eye on the time.", "B2", 1], ["idiom", "learn the ropes", "يتعلّم أساسيات العمل", "New teachers need time to learn the ropes.", "B2", 1], ["idiom", "the bottom line", "الخلاصة", "The bottom line is that students improved.", "C1", 1], ["idiom", "think outside the box", "يفكّر بطريقة مبتكرة", "We need to think outside the box.", "C1", 1], ["idiom", "go the extra mile", "يبذل جهدًا إضافيًا", "She always goes the extra mile.", "C1", 1], ["adv", "consequently", "وبالتالي", "Consequently, results improved.", "C1", 1], ["adv", "furthermore", "علاوة على ذلك", "Furthermore, it saves time.", "C1", 1], ["adv", "nevertheless", "ومع ذلك", "It was hard; nevertheless, we finished.", "C1", 1], ["adv", "whereas", "بينما", "Some prefer tests, whereas others prefer projects.", "C1", 1], ["adv", "in terms of", "من حيث", "In terms of cost, it's cheaper.", "C1", 1], ["adv", "to a large extent", "إلى حدٍّ كبير", "I agree to a large extent.", "C1", 1], ["adv", "notwithstanding", "على الرغم من", "Notwithstanding the challenges, we succeeded.", "C2", 1], ["adv", "albeit", "وإن كان", "It worked, albeit slowly.", "C2", 1]];
BANKW.forEach(b=>{if(!V.some(v=>v[1].toLowerCase()===b[1].toLowerCase()))V.push(b)});
const GRAM=[
["Present simple vs present continuous","المضارع البسيط للعادات والحقائق (I teach every day)، والمستمر لما يحدث الآن أو هذه الفترة (I'm teaching Year 5 this term).",["I teach Islamic Education.","I'm preparing a new lesson this week."],[["She usually ___ at 7.",["arrives","is arriving","arrive"],0],["Listen! The students ___.",["talk","are talking","talks"],1]]],
["Past simple: regular and irregular","الماضي البسيط لحدث انتهى في وقت محدد. الأفعال المنتظمة تأخذ ed، وغير المنتظمة تُحفظ (go→went, teach→taught).",["I taught for five years in Cairo.","We visited the museum last week."],[["Yesterday I ___ a great lesson.",["teach","taught","teached"],1],["They ___ the meeting on Monday.",["finish","finished","finishing"],1]]],
["Present perfect: experience and results","have/has + التصريف الثالث: لتجربة في حياتك بدون وقت محدد، أو حدث له أثر الآن. لا نستخدمه مع yesterday أو last year.",["I have worked with children of all ages.","She has just finished the report."],[["I ___ in a school for ten years.",["work","have worked","worked yesterday"],1],["___ you ever taught online?",["Did","Have","Are"],1]]],
["Present perfect vs past simple","Past simple مع وقت محدد منتهٍ (in 2019, last week). Present perfect بدون وقت أو مع وقت مستمر (this year, so far, since).",["I graduated in 2015.","I've taught three classes so far this week."],[["I ___ my degree in 2015.",["have finished","finished","finish"],1],["We ___ two meetings so far today.",["had","have had","have"],1]]],
["for, since, ago","for + مدة (for 5 years)، since + نقطة بداية (since 2019)، ago مع الماضي البسيط (3 years ago).",["I've lived here for six years.","I moved here three years ago."],[["I've been a teacher ___ 2018.",["for","since","ago"],1],["I started this job two years ___.",["ago","since","for"],0]]],
["Future: will, going to, present continuous","will للقرار اللحظي والتوقع، going to للنية المخطط لها، والمضارع المستمر للمواعيد المرتبة.",["I'll help you with that.","I'm meeting the principal tomorrow at 10."],[["The phone's ringing. I ___ get it.",["will","am going to","going"],0],["I ___ apply for the job next month. I've decided.",["will","am going to","going"],1]]],
["Polite requests: Could you / Would you mind","Could you + فعل، Would you mind + فعل ing. أكثر تهذيبًا من Can you أو الأمر المباشر.",["Could you send me the file, please?","Would you mind repeating that?"],[["Would you mind ___ the window?",["open","opening","to open"],1],["___ you help me, please?",["Could","Must","Should"],0]]],
["Questions and word order","في السؤال: (Question word) + auxiliary + subject + verb. Where do you work? لا تقل Where you work?",["What do you teach?","How long have you been here?"],[["Where ___ you work?",["do","are","does"],0],["What ___ she say?",["did","does said","was"],0]]],
["Indirect questions","أكثر تهذيبًا: Could you tell me + where + subject + verb. لاحظ عدم قلب الترتيب.",["Could you tell me where the office is?","Do you know what time the meeting starts?"],[["Could you tell me where ___?",["is the office","the office is","does the office"],1],["Do you know when ___?",["the class starts","does the class start","starts the class"],0]]],
["Modals of advice and obligation","should للنصيحة، must/have to للإلزام، don't have to = غير ضروري، mustn't = ممنوع.",["You should arrive early.","Students mustn't use phones in class."],[["You ___ wear a uniform; it's optional.",["mustn't","don't have to","shouldn't"],1],["You look tired. You ___ rest.",["should","mustn't","have"],0]]],
["Comparatives and superlatives","صفات قصيرة: -er / -est (bigger, the biggest). صفات طويلة: more / the most. شاذة: good→better→the best.",["This method is more effective.","She's the best teacher in the school."],[["This class is ___ than last year's.",["more quiet","quieter","quietest"],1],["It was the ___ day of my life.",["happiest","most happy","happier"],0]]],
["Countable and uncountable nouns","المعدود: many, a few. غير المعدود (advice, information, homework, equipment): much, a little، ولا يُجمع.",["Can I give you some advice?","We don't have much time."],[["I need some ___.",["informations","information","an information"],1],["How ___ students are there?",["much","many","a lot"],1]]],
["Articles: a, an, the, no article","a/an لشيء غير محدد أول مرة، the لشيء معروف، وبدون أداة للعموم (Children need love).",["I have an idea.","The idea you shared was great."],[["She is ___ English teacher.",["a","an","the"],1],["___ education is important.",["The","A","—"],2]]],
["Gerunds and infinitives","بعض الأفعال يتبعها ing (enjoy, avoid, finish, suggest) وبعضها to (want, decide, hope, plan).",["I enjoy working with children.","I decided to apply."],[["I enjoy ___ stories.",["tell","telling","to tell"],1],["We hope ___ soon.",["finishing","to finish","finish"],1]]],
["Past continuous","was/were + ing لحدث كان مستمرًا في الماضي، غالبًا مع when و while.",["I was teaching when the alarm rang.","While they were working, I prepared the test."],[["I ___ dinner when you called.",["cooked","was cooking","am cooking"],1],["They ___ when the principal came in.",["were talking","talked","talk"],0]]],
["Used to","used to + فعل لعادة في الماضي لم تعد موجودة.",["I used to live in Egypt.","Did you use to play football?"],[["I ___ be shy, but now I'm confident.",["use to","used to","was used"],1],["Did you ___ walk to school?",["used to","use to","using"],1]]],
["First conditional","If + مضارع، will + فعل: لموقف محتمل في المستقبل.",["If you study, you'll pass.","If it rains, we'll stay inside."],[["If he ___ late, we'll start without him.",["is","will be","was"],0],["If you practise, you ___ improve.",["would","will","are"],1]]],
["Second conditional","If + ماضي، would + فعل: لموقف خيالي أو غير محتمل الآن.",["If I had more time, I would learn Spanish.","If I were you, I'd accept the offer."],[["If I ___ the principal, I'd change the timetable.",["am","were","will be"],1],["If she had a car, she ___ drive.",["will","would","is"],1]]],
["Third conditional","If + had + تصريف ثالث، would have + تصريف ثالث: لندم أو تخيّل في الماضي.",["If I had known, I would have come.","We would have won if we had trained more."],[["If I ___ earlier, I'd have caught the bus.",["left","had left","have left"],1],["She ___ passed if she had studied.",["would","would have","will have"],1]]],
["Relative clauses","who للأشخاص، which للأشياء، that للاثنين، where للأماكن، whose للملكية.",["The teacher who helped me was kind.","This is the school where I work."],[["He's the student ___ won the prize.",["which","who","where"],1],["That's the room ___ we meet.",["which","where","who"],1]]],
["Passive voice","be + التصريف الثالث: عندما يهم الحدث أكثر من الفاعل. The report was written by the principal.",["English is spoken here.","The results will be announced tomorrow."],[["The lesson ___ by Mr Ali yesterday.",["taught","was taught","is teaching"],1],["New rules ___ next term.",["will introduce","will be introduced","introduced"],1]]],
["Reported speech","عند النقل نرجع الزمن خطوة: \"I am tired\" → He said he was tired. و tell + شخص، say بدون شخص.",["She said she was busy.","He told me he would call."],[["He said he ___ busy.",["is","was","be"],1],["She ___ me she liked the lesson.",["said","told","say"],1]]],
["Linking words: contrast","although + جملة، despite/in spite of + اسم أو ing، however في بداية جملة جديدة.",["Although it was hard, we finished.","Despite the rain, we went out."],[["___ being tired, she kept working.",["Although","Despite","However"],1],["It was expensive. ___, we bought it.",["Despite","However","Although"],1]]],
["Linking words: cause and result","because + جملة، because of + اسم، so للنتيجة، therefore أكثر رسمية.",["I was late because of the traffic.","It was late, so we went home."],[["We cancelled ___ the weather.",["because","because of","so"],1],["He studied hard; ___, he passed.",["because","therefore","despite"],1]]],
["Present perfect continuous","have been + ing: لنشاط بدأ في الماضي ومستمر حتى الآن، ويركّز على المدة.",["I've been learning English for years.","She's been working here since May."],[["I ___ for you for an hour!",["have waited","have been waiting","wait"],1],["How long ___ you been teaching?",["have","did","are"],0]]],
["Past perfect","had + تصريف ثالث: لحدث وقع قبل حدث آخر في الماضي.",["When I arrived, the class had started.","She had never seen snow before."],[["By the time I got there, they ___ left.",["have","had","has"],1],["I ___ never taught adults before 2020.",["had","have","was"],0]]],
["Modals of deduction","must = متأكد أنه صحيح، might/could = ممكن، can't = متأكد أنه غير صحيح.",["He must be tired after that trip.","She can't be at home; I saw her at school."],[["The lights are off. They ___ be out.",["must","can't","should"],0],["That ___ be true! It's impossible.",["must","can't","might"],1]]],
["Wish and if only","wish + ماضي للحاضر (I wish I had more time)، wish + had + تصريف ثالث للندم على الماضي.",["I wish I spoke French.","I wish I had studied harder."],[["I wish I ___ more time now.",["have","had","will have"],1],["I wish I ___ that mistake yesterday.",["didn't make","hadn't made","don't make"],1]]],
["Phrasal verbs in the workplace","أفعال من كلمتين يتغير معناها: set up, carry out, follow up, come up with. استخدمها لتبدو طبيعيًا.",["We need to follow up on this.","She came up with a brilliant idea."],[["Let's ___ a meeting for Monday.",["set up","set on","set off"],0],["We ___ a survey last month.",["carried out","carried on","carried in"],0]]],
["Collocations: make vs do","make للإنتاج والقرارات (make a decision, make progress)، do للمهام والعمل (do homework, do your best).",["We made a lot of progress.","Please do your homework."],[["I need to ___ a decision.",["do","make","take on"],1],["She always ___ her best.",["makes","does","gets"],1]]],
["Prepositions of time","at للساعات (at 9)، on للأيام والتواريخ (on Monday)، in للشهور والسنين والفترات (in May, in the morning).",["The meeting is on Tuesday at 10.","I was born in 1990."],[["The exam is ___ Monday.",["in","on","at"],1],["Class starts ___ 8 o'clock.",["at","on","in"],0]]],
["Dependent prepositions","كلمات تتبعها حروف جر ثابتة: interested in, good at, responsible for, depend on, apply for.",["I'm interested in teaching abroad.","It depends on the budget."],[["I'm responsible ___ Year 6.",["of","for","to"],1],["She's very good ___ explaining.",["in","at","on"],1]]],
["Softening language","للتهذيب في العمل: I'm afraid..., It might be better to..., I was wondering if...، بدل الرفض المباشر.",["I'm afraid I can't make it.","I was wondering if we could meet earlier."],[["___ I disagree with that.",["I'm afraid","I'm sure","Of course"],0],["I was ___ if you could help me.",["wonder","wondering","wondered if"],1]]],
["Emphasis with do and cleft sentences","do للتأكيد (I do understand)، وجمل What I need is... أو It was ... who ... للتركيز.",["I do appreciate your help.","What I love about teaching is seeing progress."],[["___ I need is more practice.",["That","What","Which"],1],["I ___ understand your concern.",["do","am","have"],0]]],
["Inversion for formal emphasis","في الأسلوب الرسمي: Not only... but also، Never have I...، Rarely do we... (قلب الفعل المساعد).",["Not only is he kind, but he is also patient.","Never have I seen such progress."],[["Not only ___ hard-working, but she's also creative.",["she is","is she","she"],1],["Rarely ___ such dedication.",["we see","do we see","we do see"],1]]],
["Participle clauses","لاختصار الجمل: Having finished the lesson, I... / Feeling tired, she...",["Having finished the report, I went home.","Walking into the class, I noticed..."],[["___ the test, the students left.",["Finished","Having finished","Have finished"],1],["___ nervous, he took a deep breath.",["Felt","Feeling","Feels"],1]]],
["Hedging in professional talk","للحذر في الكلام: It seems that, tend to, likely, arguably، بدل الأحكام القاطعة.",["Students tend to learn better in groups.","It seems that the new plan works."],[["Children ___ remember stories better than lists.",["tend to","are tend","tending"],0],["It ___ that the results are improving.",["seems","looks like that","is seem"],0]]],
["Mixed conditionals","تخلط الماضي بالحاضر: If I had studied English earlier, I would be fluent now.",["If I had taken that job, I would live in London now.","If I were more organised, I wouldn't have missed it."],[["If I had practised more, I ___ more confident now.",["would be","would have been","am"],0],["If she ___ shy, she would have spoken up.",["weren't","hadn't","isn't"],0]]]
];
const RDS=[
{t:"A Coffee Break Conversation",x:"It was Hussein's first week at the new school, and he was a little nervous in the staff room. A friendly colleague called Maha walked over and introduced herself. \"How are you finding it so far?\" she asked. Hussein smiled and said that everyone had been very welcoming. They chatted about their weekends, their families and the best place to get coffee near the school. Maha suggested that they catch up again on Thursday. By the end of the break, the awkward feeling had gone. Small talk, Hussein realised, is not about big ideas; it's about showing people that you are friendly and interested in them.",n:["«How are you finding it?» = كيف تجد المكان/العمل؟ سؤال لطيف جدًا لشخص جديد.","catch up = نتبادل الأخبار. عبارة تستخدم كثيرًا مع الزملاء.","لاحظ reported speech: he said that everyone had been welcoming (الزمن رجع خطوة للخلف).","نصيحة: في الحديث الخفيف اسأل أسئلة مفتوحة تبدأ بـ How/What بدل أسئلة إجابتها yes/no."]},
{t:"The Monday Meeting",x:"Every Monday at nine, the Islamic Studies team meets to plan the week. This week, the head of department put forward a proposal to start a reading club for Year 7. Some teachers were enthusiastic, but one colleague pointed out that the timetable was already very full. After a short discussion, they came up with a compromise: the club would run during lunch twice a week. Hussein offered to set it up and agreed to follow up with an email to parents. Before the meeting ended, the head went over the action points to make sure everyone was on the same page.",n:["put forward a proposal = يقدّم اقتراحًا (رسمي ومناسب للاجتماعات).","point out = يلفت الانتباه إلى. come up with = يبتكر حلًا.","action points = المهام المتفق عليها في نهاية الاجتماع.","on the same page = متفقون على نفس الفهم. تعبير شائع جدًا في العمل."]},
{t:"An Email to a Parent",x:"Dear Mrs Ahmed, I hope this email finds you well. I am writing regarding Omar's progress in Islamic Studies this term. Omar is a polite and hard-working student, and his recitation has improved a great deal. However, he has not handed in his last two homework tasks. Could you kindly remind him to check the class page each evening? I have attached a copy of the worksheet. If you would like to discuss this further, I would be happy to arrange a short call at your earliest convenience. Thank you for your support. Kind regards, Hussein Ali, Islamic Studies Teacher.",n:["افتتاحية رسمية: I hope this email finds you well.","regarding = بخصوص. أفضل من about في الرسائل الرسمية.","ابدأ بالإيجابي ثم المشكلة باستخدام However، وهذا أسلوب مهذّب مع الأهل.","at your earliest convenience = في أقرب وقت يناسبك (رسمي جدًا)."]},
{t:"A Video Call That Went Wrong",x:"Ten minutes before his online interview, Hussein checked his camera and microphone. Everything seemed fine. But halfway through the call, the connection became very bad. \"Sorry, you're breaking up,\" said the interviewer. Instead of panicking, Hussein stayed calm. He politely asked if they could hang up and call back, and he switched to his phone's internet. Two minutes later they were connected again. The interviewer said she was impressed by how he handled the problem. Sometimes, the way you deal with a small crisis says more about you than any answer you prepare.",n:["you're breaking up = صوتك يتقطّع. hang up = يغلق الخط. call back = يعاود الاتصال.","halfway through = في منتصف.","لاحظ الماضي المستمر والماضي البسيط في القصة: checked, seemed, became.","الفكرة: الهدوء والتعامل مع المشكلة مهارة يبحث عنها المقابِل."]},
{t:"Should Homework Be Banned?",x:"Some educators argue that homework should be banned in primary schools. In their opinion, children need time to play, rest and spend with their families. On the other hand, many parents believe that homework helps children develop good habits and take responsibility for their learning. The evidence is mixed. Research suggests that small amounts of homework can be useful for older students, whereas long tasks for young children tend to cause stress. Perhaps the bottom line is not whether homework exists, but whether it is meaningful. A short, interesting task is far more valuable than an hour of copying.",n:["أدوات الرأي: argue that, in their opinion, believe that.","أدوات المقارنة: On the other hand, whereas.","hedging: Research suggests, tend to, perhaps، تجعل كلامك متوازنًا ومحترفًا.","the bottom line = الخلاصة الأهم."]},
{t:"My Proudest Moment as a Teacher",x:"A few years ago, I taught a boy who never spoke in class. He was clearly intelligent, but he was very shy. My task was to help him participate without putting pressure on him. So I gave him a small role in a group project: he was responsible for presenting one slide. We practised together during break, and I encouraged him every time he improved. On the day of the presentation, he spoke clearly and confidently. His classmates applauded, and he smiled for the first time that term. As a result, he began to join discussions more often. That experience taught me that patience is a teacher's most powerful tool.",n:["هذه القصة مبنية على أسلوب STAR: Situation, Task, Action, Result.","روابط القصة: A few years ago, So, On the day, As a result.","responsible for = مسؤول عن (حرف الجر for ثابت).","استخدم قصة مثل هذه في المقابلة عند سؤال: Tell me about an achievement."]},
{t:"Preparing for the Big Interview",x:"Before any interview, successful candidates do their homework. They research the school's mission and values, and they think about how their own experience aligns with them. They prepare short stories that demonstrate their strengths, such as patience, organisation and teamwork. They also prepare a few questions to ask at the end, because this shows genuine interest. On the day, they arrive early, dress professionally and greet everyone politely, from the receptionist to the principal. Most importantly, they remember that an interview is a conversation, not an exam. The interviewers want to see a real person who would be a good fit for their team.",n:["do their homework هنا معناها: يستعدّون جيدًا (تعبير مجازي).","align with = يتوافق مع. demonstrate = يُثبت بالأمثلة.","a good fit = شخص مناسب للفريق. كلمة أساسية في المقابلات.","نصيحة: جهّز دائمًا سؤالين لتسألهما في نهاية المقابلة."]},
{t:"Answering the Weakness Question",x:"\"What is your greatest weakness?\" is one of the most difficult interview questions. A good answer is honest but also shows that you are working on the problem. For example, one teacher answered: \"In the past, I found it hard to delegate tasks, because I wanted everything to be perfect. However, I've learned that sharing responsibility helps the whole team. Last year I started giving my teaching assistant more responsibility, and it gave me more time to plan creative lessons.\" This answer works because it is real, it shows reflection, and it ends with a positive result. Avoid clichés like \"I'm a perfectionist\" without an example.",n:["البنية الناجحة: الضعف الحقيقي ← ما فعلته لتحسينه ← النتيجة الإيجابية.","لاحظ: In the past, I found it hard to... / However, I've learned that...","delegate = يفوّض المهام. reflection = التأمل ومراجعة النفس.","cliché = عبارة مستهلكة. تجنّب الإجابات المحفوظة بدون أمثلة."]},
{t:"Inside a Student-Centred Classroom",x:"In a student-centred classroom, the teacher is a guide rather than a lecturer. At the start of the lesson, the learning objective is written clearly on the board. Students work in small groups, discussing questions and sharing ideas, while the teacher moves around, listening and asking follow-up questions. Tasks are differentiated so that every student is challenged at the right level. Short quizzes and exit tickets act as formative assessment, showing the teacher what students have understood. Clear routines and positive praise make classroom management easier. Most importantly, students feel safe to make mistakes, because mistakes are seen as part of learning.",n:["rather than = بدلًا من.","differentiated = مُكيّفة حسب المستويات. formative assessment = تقييم أثناء التعلّم.","exit ticket = سؤال قصير في نهاية الحصة لقياس الفهم.","لاحظ المبني للمجهول: is written, are differentiated, are seen. شائع في وصف الأنظمة."]},
{t:"Explaining Ramadan to a Curious Class",x:"\"Why don't you eat during the day?\" a student asked during Ramadan. The teacher smiled and explained that fasting is one of the five pillars of Islam. During Ramadan, Muslims do not eat or drink from dawn until sunset. It is not only about food, he said; it is also about patience, gratitude and self-control. Fasting reminds people of those who are hungry, so many Muslims give extra charity during this month. In the evening, families break their fast together with dates and water, following the Sunnah of the Prophet ﷺ. At the end of the month, Muslims celebrate Eid with prayer, new clothes and visits to relatives.",n:["from dawn until sunset = من الفجر حتى الغروب.","break their fast = يفطرون. لاحظ: fast هنا اسم بمعنى الصيام.","شرح بسيط: ابدأ بالمعنى العام ثم القيم (patience, gratitude) ثم العادات.","not only about... it is also about = أسلوب ممتاز لشرح المفاهيم."]},
{t:"A Difficult Conversation with a Parent",x:"Mr Johnson arrived at the meeting looking worried. His daughter's grades had dropped, and he was frustrated. The teacher thanked him for coming and listened carefully without interrupting. Then she shared some positive news: his daughter was kind, creative and always helpful to others. After that, she explained the problem calmly, using examples from recent work. Together they agreed on a simple plan. The teacher would send a short weekly update, and Mr Johnson would check homework each evening. By the end of the meeting, he looked relieved. \"Thank you,\" he said. \"I feel that we're working as a team now.\"",n:["الترتيب الذهبي مع الأهل: الشكر ← الاستماع ← الإيجابي ← المشكلة بأمثلة ← خطة مشتركة.","frustrated = منزعج ومحبَط. relieved = ارتاح بعد قلق.","لاحظ: The teacher would send... (would للخطة المتفق عليها في الماضي).","working as a team = نعمل كفريق. أجمل جملة تختم بها لقاء ولي الأمر."]},
{t:"The Final Interview",x:"The final interview lasted almost an hour. The panel asked Hussein about his teaching philosophy, how he would support students with different abilities, and how he would explain Islamic values to students who were new to the faith. He answered clearly, giving examples from his own classroom. When they asked about his weaknesses, he spoke honestly and showed how he had improved. At the end, he asked two thoughtful questions about professional development and the school's community. A week later, he received a phone call. \"We'd like to offer you the position,\" the principal said. All the hard work had paid off.",n:["panel = لجنة المقابلة. position = الوظيفة.","professional development = التطوير المهني. سؤال ممتاز تسأله في النهاية.","We'd like to offer you the position = نود أن نعرض عليك الوظيفة","paid off = أثمر. All the hard work had paid off = تعبك جاب نتيجة (past perfect)."]}];

const MCQ=[
["I ___ English for three years now.",["study","am studying","have been studying","studied"],2],
["If I ___ more time, I would take another course.",["have","had","will have","would have"],1],
["Could you ___ me know by Friday?",["let","make","allow","tell"],0],
["She is responsible ___ the new curriculum.",["of","about","for","to"],2],
["I'm looking forward to ___ from you.",["hear","hearing","heard","be heard"],1],
["The meeting has been ___ until next week.",["put off","put out","put up","put on"],0],
["By the time I arrived, the class ___.",["started","has started","had started","starts"],2],
["Which word means 'مؤهَّل'?",["qualified","quality","quantity","qualify"],0],
["He suggested ___ a short break.",["to take","taking","take","took"],1],
["Neither the teacher ___ the students were late.",["or","and","nor","but"],2],
["I'd rather you ___ the report today.",["finish","finished","will finish","finishing"],1],
["'I'll get back to you' means:",["I'll return later","I'll reply later","I'll go back home","I'll call you back immediately"],1]
];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const dayNum=s=>{const[a,b,c]=s.split("-").map(Number);return Math.round(new Date(a,b-1,c)/864e5)};
const KEY="eng15-v1";
/* line icon from the sprite in index.html, and a button label made of an icon and text */
const I=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`,lab=(b,n,t)=>{b.innerHTML=I(n)+esc(t||"")};
/* the key box sits in الإعدادات on phones and in تقدّمي on wide screens */
const PHONE=matchMedia("(max-width:899px)"),WHERE=PHONE.matches?"«الإعدادات»":"«تقدّمي»";
const NOAI="هذه الميزة تحتاج مفتاح الذكاء الاصطناعي. أضفه من "+WHERE+"، قسم «المدرّب الذكي».";
let S={start:today(),tasks:{},cards:{},scores:[],tests:[]};
/* Saved progress is not trusted: it can come from a backup file, and other pages on the same github.io address can write it.
   A field of the wrong kind is dropped; inside a list or a map only the bad entries are dropped, so one odd entry never costs the rest.
   strict (imports): a field of the wrong kind rejects the whole file. */
const isObj=x=>!!x&&typeof x==="object"&&!Array.isArray(x),isNum=x=>typeof x==="number"&&isFinite(x),isStr=x=>typeof x==="string",isDay=x=>isStr(x)&&/^\d{4}-\d\d-\d\d$/.test(x);
const one=f=>v=>f(v)?v:undefined,list=f=>v=>Array.isArray(v)?v.filter(f):undefined,map=f=>v=>isObj(v)?Object.fromEntries(Object.entries(v).filter(([k,x])=>k!=="__proto__"&&f(x))):undefined;
const dated=(...k)=>x=>isObj(x)&&isStr(x.d)&&k.every(n=>isNum(x[n])),rows=v=>Array.isArray(v)?v.filter(r=>Array.isArray(r)&&r.length).map(r=>r.map(x=>x==null?"":String(x))):undefined,num=one(isNum),strs=list(isStr);
const SHAPE={start:one(isDay),plen:one(x=>[15,30,45,60,75,90,120,180].includes(x)),tasks:map(x=>Array.isArray(x)&&x.every(isNum)),cards:map(c=>isObj(c)&&isNum(c.b)&&isNum(c.due)),scores:list(dated("s")),tests:list(dated("s")),
 xp:num,days:map(isNum),badges:strs,goal:num,rush:num,sessions:num,chats:num,calls:num,dict:num,lr:list(dated("s","n")),reads:list(dated("s")),lvTests:list(dated("s","n")),lvPass:strs,
 myWords:rows,dHist:strs,voice:map(isStr),acc:map(a=>isObj(a)&&isNum(a.c)&&isNum(a.n)),dayRead:map(r=>isObj(r)&&isStr(r.x)),tr:one(x=>isObj(x)&&isNum(x.n)&&isNum(x.sum)),trHist:list(dated("s")),trRev:rows,trAI:rows,trSeen:strs,trDir:one(x=>x==="ae"||x==="ea"),
 hw:list(isObj),lastBackup:one(isStr),kid:one(k=>isObj(k)&&isNum(k.stars)&&isObj(k.let)&&isObj(k.w)),snd:one(s=>isObj(s)&&isObj(s.done)),st:one(isObj),tns:one(t=>isObj(t)&&isObj(t.seen))};
function cleanState(d,strict){const o={};if(!isObj(d))return o;
 for(const k of Object.keys(d)){if(k==="__proto__")continue;const v=Object.hasOwn(SHAPE,k)?SHAPE[k](d[k]):d[k];if(v===undefined){if(strict)throw new Error("bad field "+k);continue}o[k]=v}return o}
try{S=Object.assign(S,cleanState(JSON.parse(localStorage.getItem(KEY))))}catch(e){}
function save(){S.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const curDay=()=>Math.min(S.plen||15,Math.max(1,dayNum(today())-dayNum(S.start)+1));
let sel=curDay();

/* ===== standalone capabilities: AI (optional API key) + browser speech recognition ===== */
const AK="eng15-apikey";
const b64img=b=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok({type:"image",source:{type:"base64",media_type:b.type||"image/jpeg",data:String(f.result).split(",")[1]}});f.onerror=no;f.readAsDataURL(b)});
function getKey(){let k="";try{k=sessionStorage.getItem(AK)||localStorage.getItem(AK)||""}catch(e){}return k}
function keyKind(k){return /^sk-ant-/.test(k)?"claude":"gemini"}
async function aiFail(r,gem){let msg="";try{msg=await r.text()}catch(_){}
 let det=msg;try{const j=JSON.parse(msg);det=(j.error&&(j.error.status?j.error.status+": ":"")+(j.error.message||""))||msg}catch(_){}
 if(r.status===429){const e=new Error("rate");e.code="rate_limited";e.detail=String(det).slice(0,300);throw e}
 const bad=r.status===401||r.status===403||(gem&&r.status===400&&/API[_ ]?key/i.test(msg));
 const e=new Error("http "+r.status);e.code=bad?"bad_key":"http";e.detail="HTTP "+r.status+" "+String(det).slice(0,300);throw e}
/* Request limit on this device, so a bug or a stuck button cannot burn the key's quota or money. */
const AI_MIN=20,AI_DAY=400,AI_USE="eng15-ai-use";let aiTimes=[];
function aiAllow(){const now=Date.now();aiTimes=aiTimes.filter(t=>now-t<6e4);let u=null;try{u=JSON.parse(localStorage.getItem(AI_USE))}catch(e){}
 if(!u||u.d!==today()||!isNum(u.n))u={d:today(),n:0};
 const stop=(code,detail)=>{const e=new Error(code);e.code=code;e.detail=detail;throw e};
 if(u.n>=AI_DAY)stop("day_limit","الحد اليومي في التطبيق: "+AI_DAY+" طلب.");
 if(aiTimes.length>=AI_MIN)stop("rate_limited","الحد في التطبيق: "+AI_MIN+" طلب في الدقيقة.");
 aiTimes.push(now);u.n++;try{localStorage.setItem(AI_USE,JSON.stringify(u))}catch(e){}}
function mkSample(){const k=getKey();if(!k)return null;
 return{json:async(prompt,o)=>{o=o||{};aiAllow();const P=prompt+"\n\nRespond with the JSON object only, no other text.";
  const imgs=o.images?await Promise.all(o.images.map(b64img)):[];let t="";
  if(keyKind(k)==="gemini"){
   const body=JSON.stringify({contents:[{role:"user",parts:[...imgs.map(i=>({inline_data:{mime_type:i.source.media_type,data:i.source.data}})),{text:P}]}],generationConfig:{responseMimeType:"application/json",maxOutputTokens:o.modelTier==="quick"?2048:16384,thinkingConfig:{thinkingLevel:o.modelTier==="quick"?"minimal":"low"}}});
   const G="https://generativelanguage.googleapis.com/v1beta/models/";let r;
   for(const m of o.modelTier==="quick"?["gemini-3.1-flash-lite","gemini-flash-latest"]:["gemini-flash-latest","gemini-3.1-flash-lite"]){r=await fetch(G+m+":generateContent",{method:"POST",headers:{"content-type":"application/json","x-goog-api-key":k},body});
    if(r.status===401||r.status===403)r=await fetch(G+m+":generateContent?key="+encodeURIComponent(k),{method:"POST",headers:{"content-type":"application/json"},body});
    if(r.status!==404)break}
   if(!r.ok)await aiFail(r,true);
   const d=await r.json(),c0=(d.candidates||[])[0]||{};t=((c0.content||{}).parts||[]).filter(p=>!p.thought).map(p=>p.text||"").join("");
   if(!t.trim()){const e=new Error("empty");e.code="http";e.detail="رد Gemini فارغ ("+(c0.finishReason||(d.promptFeedback&&d.promptFeedback.blockReason)||"?")+")";throw e}
  }else{
   const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":k,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
    body:JSON.stringify({model:o.modelTier==="quick"?"claude-haiku-5-5":"claude-sonnet-5-5",max_tokens:o.images?4096:2048,messages:[{role:"user",content:o.images?[...imgs,{type:"text",text:P}]:P}]})});
   if(!r.ok)await aiFail(r,false);
   const d=await r.json();t=(d.content||[]).map(c=>c.text||"").join("")}
  const m=t.match(/\{[\s\S]*\}/);return JSON.parse(m?m[0]:t)}}}
let sample=mkSample(),dict=null;
const tts=null;
let micT=null;
(function(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;let rec=null,stopRes=null,want=false,lastF="",tries=0;
 function open(res,rej,again){rec=new SR();rec.lang="en-US";rec.interimResults=true;rec.continuous=true;try{rec.maxAlternatives=5}catch(e){}lastF="";
  let started=again;
  rec.onresult=e=>{let p="";for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal){let t=r[0].transcript.trim();const lf=lastF.toLowerCase();if(lf&&t.toLowerCase().startsWith(lf))t=t.slice(lf.length).trim();if(r[0].transcript.trim())lastF=r[0].transcript.trim();if(t&&micT)micT.final(t,{conf:r[0].confidence||0,alts:Array.from(r).map(a=>a.transcript.trim())})}else p+=r[0].transcript}if(micT)micT.partial(p.trim())};
  rec.onstart=()=>{tries=0;if(!again){started=true;if(micT)micT.state("listening");res()}};
  rec.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed")want=false;if(!started){const x=new Error(e.error);x.code=(e.error==="not-allowed"||e.error==="service-not-allowed")?"not_granted":e.error;rej(x)}};
  rec.onend=()=>{rec=null;if(want&&started&&tries<20){tries++;setTimeout(()=>{if(!want){if(micT)micT.state("idle");return}try{open(()=>{},()=>{},true)}catch(e){want=false;if(micT)micT.state("idle")}},150);return}
   want=false;if(started&&micT)micT.state("idle");if(stopRes){stopRes();stopRes=null}};
  rec.start()}
 dict={start:()=>new Promise((res,rej)=>{try{if(rec){want=false;try{rec.abort()}catch(e){}}want=true;tries=0;open(res,rej,false)}catch(e){want=false;rej(e)}}),
  stop:()=>new Promise(res=>{want=false;if(!rec){if(micT)micT.state("idle");return res()}stopRes=res;try{rec.stop()}catch(e){res()}})}})();

/* speech out */
async function say(t){if(window.LX&&LX.trySay(t))return;try{const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}

/* ===== plan engine ===== */
const PLENS=[[15,"نصف شهر"],[30,"شهر"],[45,"شهر ونصف"],[60,"شهران"],[75,"شهران ونصف"],[90,"3 أشهر"],[120,"4 أشهر"],[180,"6 أشهر"]];
const THEMES=[1,2,3,4,5,6,8,9,10,11,12,13].map(i=>DAYS[i]);
const TGRP=[["social","daily","feel"],["work","opinion","phr"],["email","work"],["phone","travel","daily"],["opinion","adv"],["feel","char","phr"],["int","char"],["int","idiom"],["teach"],["isl"],["teach","feel","char"],["int","idiom","adv"]];
const LVO={A2:0,B1:1,B2:2,C1:3,C2:4};
const plen=()=>S.plen||15;
let PC=null;
function buildPlan(){const N=plen(),key=N+":"+V.length+":"+S.start;if(PC&&PC.key===key)return PC.days;
 const type=i=>i===1?"start":i===N?"final":i%7===0?"review":"learn";
 const learnN=[...Array(N)].filter((_,i)=>["start","learn"].includes(type(i+1))).length;
 const pool=V.filter(v=>v[0]!=="mine").slice().sort((a,b)=>(LVO[a[4]||"B1"]-LVO[b[4]||"B1"]));
 const per=Math.max(3,Math.min(10,Math.ceil(pool.length/learnN)));const used=new Set();let gi=0;const days=[];
 for(let i=1;i<=N;i++){const ty=type(i),ti=Math.min(11,Math.floor((i-1)/N*12)),th=THEMES[ti];let words=[],rule=null;
  if(ty==="start"||ty==="learn"){const want=TGRP[ti];
   for(const v of pool)if(words.length<per&&!used.has(v[1])&&want.includes(v[0])){words.push(v);used.add(v[1])}
   for(const v of pool)if(words.length<per&&!used.has(v[1])){words.push(v);used.add(v[1])}
   rule={g:GRAM[gi%GRAM.length],rev:gi>=GRAM.length,n:gi%GRAM.length};gi++}
  else if(ty==="review"){words=days.slice(-6).flatMap(d=>d.words)}
  else{words=days.filter(d=>d.ty==="learn").slice(-3).flatMap(d=>d.words)}
  const d=dayNum(S.start)+i-1;
  let k;
  if(ty==="start")k=[["اختبار تحديد المستوى (ابدأ بـ A2)","levels"],["أجب عن Tell me about yourself بصوتك","speak"],["تعلّم كلمات اليوم واسمع نطقها","words"],["اقرأ قاعدة اليوم وحلّ التمرين","rule"],["اقرأ نص اليوم مع الملاحظات","read"],["مكالمة 5 دقائق مع مها: تعارف","call"]];
  else if(ty==="final")k=[["اختبار المستوى: هل تقدّمت؟","levels"],["مكالمة 10 دقائق مع مها","call"],["اقرأ قصة لمها وقارن نتيجتك بالأيام الأولى","readaloud"],["العب جلسة مراجعة بكلمات آخر الأيام","quiz"],["اكتب فقرة: ماذا تعلّمت وما خطتك القادمة","speak"]];
  else if(ty==="review")k=[["جلسة مراجعة بكل كلمات الأسبوع","quiz"],["راجع قواعد الأسبوع وحلّ تمارينها","rules"],["اختبر مستواك في شاشة المستويات","levels"],["مكالمة 5 دقائق مع مها عن موضوع من الأسبوع","call"],["سباق الكلمات: حطّم رقمك","rush"]];
  else k=[["تعلّم "+words.length+" كلمات اليوم واسمع نطقها","words"],["اقرأ قاعدة اليوم وحلّ التمرين","rule"],["اقرأ نص اليوم مع الملاحظات","read"],["العب جلسة بكلمات اليوم","quiz"],["مكالمة 5 دقائق مع مها عن: "+th.h,"call"],i%2?["اقرأ قصة لمها بصوت عالٍ","readaloud"]:["أجب عن سؤال اليوم بصوتك واحصل على تصحيح","speak"]];
  days.push({i,ty,ti,th,words,rule,d,k,rd:RDS[ti],h:ty==="start"?"البداية: "+th.h:ty==="final"?"اليوم الأخير: قِس تقدّمك":ty==="review"?"يوم مراجعة الأسبوع":th.h,t:ty==="review"?"مراجعة":ty==="final"?"الختام":th.t,g:ty==="review"?"ثبّت كلمات وقواعد الأسبوع بالألعاب والمكالمة.":ty==="final"?"قارن مستواك اليوم بأول يوم واحتفل بإنجازك.":th.g})}
 PC={key,days};return days}
const planDay=i=>buildPlan()[Math.min(plen(),Math.max(1,i))-1];
const fmtD=n=>{const z=new Date(n*864e5);return z.getDate()+"/"+(z.getMonth()+1)};
const AR_M=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const fmtL=n=>{const z=new Date(n*864e5);return z.getDate()+" "+AR_M[z.getMonth()]};
const introduced=v=>v[5]!==1||!!S.cards[v[1]];
function introduce(ws){const t=dayNum(today());let c=0;ws.forEach(v=>{if(!S.cards[v[1]]){S.cards[v[1]]={b:0,due:t};c++}});if(c)save()}
let POOL=null;
function dayDone(i){const p=planDay(i);return (S.tasks[i]||[]).length>=p.k.length}

/* today */
function renderDays(){const c=curDay(),N=plen();
 $("days").innerHTML=buildPlan().map(p=>{const dn=dayDone(p.i);return `<button data-d="${p.i}" class="${dn?"done":""} ${p.i===sel?"sel":""} ${p.i===c?"today":""} ${p.ty==="review"?"rev":""}" aria-label="اليوم ${p.i}"><b>${p.i}</b><small>${fmtD(p.d)}</small></button>`}).join("");
 const done=buildPlan().filter(p=>dayDone(p.i)).length;
 $("dCount").textContent=`اليوم ${c} من ${N}${done?` · أيام مكتملة: ${done}`:""} · تنتهي ${fmtL(dayNum(S.start)+N-1)}`;
 const b=$("days").querySelector(".sel");if(b)b.scrollIntoView({block:"nearest",inline:"center"})}
/* small button naming the tense of a built-in sentence; opens its lesson */
const TN_AR={1:"ماضي",2:"حاضر",3:"مستقبل"},TF_AR={s:"بسيط",c:"مستمر",p:"تام",x:"تام مستمر"};
const tnName=k=>TN_AR[k[1]]+" "+TF_AR[k[0]];
const tnChip=t=>{const k=LEARN.tags[t];return k?`<button class="tnc" data-tn="${k}">${tnName(k)}</button>`:""};
function wordCard(v){const inC=!!S.cards[v[1]];return `<div class="wc"><div class="row" style="justify-content:space-between;gap:4px"><b class="en" style="font-size:18px">${esc(v[1])}</b><span><span class="lvl">${esc(v[4]||"B1")}</span><button class="spk" data-say="${esc(v[1]+". "+v[3])}" aria-label="استمع">${I("vol")}</button></span></div><div class="ar2" style="font-size:17px;margin:2px 0">${esc(v[2])}</div><div class="en mut" style="font-size:14px">${esc(v[3])}</div>${tnChip(v[3])}</div>`}
function ruleHTML(r,i,id){const g=r.g;return `<div class="rule"><b class="en" style="font-size:18px">${r.rev?"مراجعة: ":""}${esc(g[0])}</b><p style="margin:6px 0">${esc(g[1])}</p>${g[2].map(x=>`<div class="en ex">${esc(x)} <button class="spk" data-say="${esc(x)}" aria-label="استمع">${I("vol")}</button></div>`).join("")}
 <p class="mut" style="margin:10px 0 4px">تمرين سريع:</p>${g[3].map((q,qi)=>`<div class="rq" data-r="${id}-${qi}"><p class="en" style="margin:6px 0;font-weight:700">${esc(q[0])}</p><div class="row">${q[1].map((o,oi)=>`<button class="chip2 en" data-ro="${oi}" data-ra="${q[2]}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div>`}
function readHTML(rd,i){const ai=(S.dayRead||{})[plen()+":"+i];const r=ai||rd;
 return `<div class="readBox" style="margin-top:0"><div class="row" style="justify-content:space-between"><b class="en" style="font-size:18px">${esc(r.t)}</b><span><button class="spk" data-say="${esc(r.x)}" aria-label="استمع للنص">${I("vol")}</button></span></div>
 <p class="en" style="font-size:17px;line-height:1.9;margin:8px 0">${hl(r.x,planDay(i).words)}</p>
 <details open><summary><b>ملاحظات على النص</b></summary><ul>${(r.n||[]).map(n=>`<li>${esc(n)}</li>`).join("")}</ul></details>
 ${r.q?`<p class="mut" style="margin:8px 0 4px">أسئلة فهم:</p>${r.q.map((q,qi)=>`<div class="rq"><p class="en" style="margin:6px 0;font-weight:700">${esc(q.q)}</p><div class="row">${(q.o||[]).map((o,oi)=>`<button class="chip2 en" data-ro="${oi}" data-ra="${+q.a}">${esc(o)}</button>`).join("")}</div></div>`).join("")}`:""}
 <div class="row" style="margin-top:10px"><button class="ghost" id="aiRead">${ai?"نص جديد آخر":"نص جديد بكلمات اليوم بالضبط"}</button><button class="ghost" data-go2="read" id="toRA">اقرأه لمها</button></div></div>`}
function hl(x,ws){let h=esc(x);ws.forEach(v=>{const w=v[1].split(" (")[0];if(w.length<3)return;const re=new RegExp("\\b("+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi");h=h.replace(re,'<mark>$1</mark>')});return h}
function renderToday(){const p=planDay(sel),done=S.tasks[sel]||[];
 if(sel<=curDay())introduce(p.words);
 $("dTitle").textContent="اليوم "+sel+": "+p.t;$("dTag").textContent="اليوم "+sel+" · "+fmtL(p.d)+(sel===curDay()?" · اليوم":"");$("dHead").textContent=p.h;$("dGoal").textContent=p.g;
 $("dProg").style.width=(done.length/p.k.length*100)+"%";
 $("dTasks").innerHTML=p.k.map(([t,a],i)=>`<li class="${done.includes(i)?"ck":""}"><input type="checkbox" id="t${i}" data-i="${i}" ${done.includes(i)?"checked":""}><label for="t${i}" style="flex:1"><span>${esc(t)}</span></label><button class="go" data-act="${a}" aria-label="ابدأ: ${esc(t)}"><span>ابدأ</span>${I("fwd")}</button></li>`).join("");
 $("dWTitle").textContent=p.ty==="learn"||p.ty==="start"?`كلمات اليوم (${p.words.length})`:`كلمات للمراجعة (${p.words.length})`;
 $("dWords").innerHTML=p.words.length?p.words.map(wordCard).join(""):`<p class="mut">أنهيت كل كلمات البنك. اليوم للمراجعة ولكلماتك الخاصة.</p>`;
 const rules=p.rule?[p.rule]:buildPlan().slice(Math.max(0,sel-7),sel-1).filter(d=>d.rule).map(d=>d.rule);
 $("dRuleT").textContent=p.rule?"قاعدة اليوم":"قواعد الأسبوع للمراجعة";
 $("dRule").innerHTML=rules.map((r,ri)=>ruleHTML(r,sel,sel+"_"+ri)).join("")||`<p class="mut">لا توجد قواعد للمراجعة.</p>`;
 $("dRead").innerHTML=readHTML(p.rd,sel);$("aiRead").onclick=()=>aiDayRead(sel);
 $("toRA").onclick=()=>{const r=(S.dayRead||{})[plen()+":"+sel]||p.rd;SL.push({lv:"اليوم "+sel,t:r.t,x:r.x});fillStories();$("story").value=SL.length-1;loadStory(SL.length-1);location.hash="read"};
 $("dPhr").innerHTML=p.th.p.map(x=>`<div><button class="spk" data-say="${esc(x)}" aria-label="استمع">${I("vol")}</button><span class="en">${esc(x)}</span></div>`).join("");
 $("dPrompts").innerHTML=p.th.q.map(q=>`<button class="ghost en" data-q="${q}" style="text-align:left">${esc(QS[q])}</button>`).join("");
 const nx=p.k.findIndex((_,i)=>!done.includes(i));
 $("dNow").innerHTML=nx>=0?`<button class="acc" data-now="${nx}"><small>${done.length?"المهمة التالية":"ابدأ بهذه المهمة"}</small>${esc(p.k[nx][0])}</button>`:`<p><b>أنهيت مهام اليوم ${sel}.</b> ${sel<curDay()?"اليوم التالي ينتظرك.":sel<plen()?"الخطوة التالية: راجع الكلمات التي حان موعدها.":"أكملت الخطة."}</p>`+(sel<curDay()?`<button class="acc" data-nextday>افتح اليوم ${sel+1}</button>`:`<button class="acc" data-to="cards">راجع كلماتك</button>`);
 if(window.LX)LX.today(sel);renderDays()}
$("dNow").onclick=e=>{const b=e.target.closest("[data-now]");if(b)return $("dTasks").querySelectorAll(".go")[+b.dataset.now].click();if(e.target.closest("[data-nextday]")){sel++;renderToday();scrollTo(0,0)}};
function tickTask(i){let a=S.tasks[sel]||[];if(!a.includes(i)){a=[...a,i];S.tasks[sel]=a;save();addXP(15,"مهمة");if(dayDone(sel)){toast("أنهيت اليوم "+sel);confetti()}renderToday()}}
$("days").onclick=e=>{const b=e.target.closest("button");if(b){sel=+b.dataset.d;renderToday();$("dTitle").scrollIntoView({behavior:"smooth"})}};
$("dTasks").onchange=e=>{const i=+e.target.dataset.i;let a=S.tasks[sel]||[];if(e.target.checked){tickTask(i);return}a=a.filter(x=>x!==i);S.tasks[sel]=a;save();renderToday()};
$("dTasks").onclick=e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act,p=planDay(sel);
 const go={levels:"levels",speak:"speak",call:"call",readaloud:"read",rush:null,quiz:null,words:"#dWTitle",rule:"#dRuleT",rules:"#dRuleT",read:"#dReadT"}[a];
 if(a==="quiz"){startSession(p.words.length>=4?p.words:null);return}if(a==="rush"){startRush();return}
 if(go&&go[0]==="#"){const g=document.querySelector(go).closest("details");if(g)g.open=true;document.querySelector(go).scrollIntoView({behavior:"smooth"});return}if(go)location.hash=go};
$("v-today").addEventListener("click",e=>{const b=e.target.closest("[data-ro]");if(!b||b.disabled)return;const box=b.parentNode,ok=+b.dataset.ro===+b.dataset.ra;
 box.querySelectorAll("[data-ro]").forEach(x=>{x.disabled=true;if(+x.dataset.ro===+x.dataset.ra)x.classList.add("r")});if(!ok)b.classList.add("w");tone(ok);if(ok)addXP(5)});
$("dWQuiz").onclick=()=>{const p=planDay(sel);startSession(p.words.length>=4?p.words:null)};
async function aiDayRead(i){const p=planDay(i);if(!sample){toast("النصوص الجديدة تحتاج المدرّب الذكي");return}$("aiRead").disabled=true;$("aiRead").textContent="جارٍ كتابة نص بكلمات اليوم...";
 try{const r=await sample.json(`Write a reading text for an adult Arabic speaker learning professional English (he wants to teach Islamic Education in English). Topic: "${p.h}". It MUST naturally use ALL of these words/phrases: ${p.words.map(v=>v[1].split(" (")[0]).join(", ")}.${p.rule?` Also use the grammar point "${p.rule.g[0]}" several times.`:""} 140-200 words, engaging (a story, dialogue, email or article), level ${(p.words[0]||[])[4]||"B1"}-B2.
Return ONLY JSON: {"t": title, "x": the text (plain, no line breaks), "n": 4-6 notes in Arabic: explain key words in context, point out where the grammar point is used, and give one practical tip, "q": 3 comprehension questions as [{"q": question, "o": [3 options], "a": correct index}]}`,{modelTier:"default",cache:false});
  if(r&&r.x){S.dayRead=S.dayRead||{};S.dayRead[plen()+":"+i]=r;save()}}catch(e){toast("تعذّر كتابة النص الآن")}renderToday()}
function renderPlanPick(){$("plens").innerHTML=PLENS.map(([n,l])=>`<button class="chip2 ${plen()===n?"on":""}" data-pl="${n}">${l}<small style="display:block;font-size:14px;opacity:.8">${n} يومًا</small></button>`).join("");$("pStart").value=S.start}
$("planBtn").onclick=()=>{$("planPick").classList.toggle("hide");renderPlanPick()};
$("plens").onclick=e=>{const b=e.target.closest("[data-pl]");if(!b)return;S.plen=+b.dataset.pl;PC=null;save();sel=curDay();renderPlanPick();renderToday();toast("خطتك الآن "+b.textContent.replace(/\d+ يومًا$/,"").trim())};
$("pStart").onchange=e=>{if(e.target.value){S.start=e.target.value;PC=null;save();sel=curDay();renderToday()}};
document.addEventListener("click",e=>{const s=e.target.closest("[data-say]");if(s)say(s.dataset.say);const q=e.target.closest("[data-q]");if(q){$("sq").value=q.dataset.q;showQ();location.hash="speak"}});

/* ===== word bank ===== */
let bankN=60;
function renderBank(){const q=$("bq").value.trim().toLowerCase(),g=$("bg").value,l=$("bl").value;const dayOf={};buildPlan().forEach(p=>{if(p.ty==="learn"||p.ty==="start")p.words.forEach(v=>dayOf[v[1]]=dayOf[v[1]]||p.i)});
 const list=V.filter(v=>(g==="all"||v[0]===g)&&(l==="all"||(v[4]||"B1")===l)&&(!q||v[1].toLowerCase().includes(q)||v[2].includes(q)||v[3].toLowerCase().includes(q)));
 $("bCount").textContent=(list.length?`عدد الكلمات: ${list.length} · `:"")+`في بطاقاتك: ${V.filter(v=>S.cards[v[1]]).length||"لا يوجد بعد"}`;
 $("bList").innerHTML=list.slice(0,bankN).map(v=>`<div class="wc"><div class="row" style="justify-content:space-between;gap:4px"><b class="en" style="font-size:18px">${esc(v[1])}</b><span><span class="lvl">${esc(v[4]||"B1")}</span><button class="spk" data-say="${esc(v[1]+". "+v[3])}" aria-label="استمع">${I("vol")}</button></span></div><div style="font-size:17px;font-weight:700">${esc(v[2])}</div><div class="en mut" style="font-size:14px">${esc(v[3])}</div>${tnChip(v[3])}
 <div class="row" style="justify-content:space-between;margin-top:6px"><small class="mut">${esc(GN[v[0]]||"")}${dayOf[v[1]]?" · اليوم "+dayOf[v[1]]:""}</small>${S.cards[v[1]]?`<small style="color:var(--ok);font-weight:700">${I("ok")}في بطاقاتك</small>`:`<button class="chip2" data-badd="${esc(v[1])}">أضفها لبطاقاتي</button>`}</div></div>`).join("")||`<p class="mut">لا توجد نتائج. ابحث عنها في القاموس.</p><button class="chip2" data-godict>ابحث في القاموس</button>`;
 $("bMore").classList.toggle("hide",list.length<=bankN)}
$("bg").innerHTML=Object.entries(GN).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
["bq","bg","bl"].forEach(id=>$(id).addEventListener("input",()=>{bankN=60;renderBank()}));
$("bMore").onclick=()=>{bankN+=60;renderBank()};
$("bList").onclick=e=>{if(e.target.closest("[data-godict]")){const q=$("bq").value.trim();location.hash="dict";if(q)dSearch(q);return}const b=e.target.closest("[data-badd]");if(!b)return;const v=V.find(x=>x[1]===b.dataset.badd);if(v){introduce([v]);addXP(2);renderBank()}};

/* speak */
$("sq").innerHTML=QS.map((q,i)=>`<option value="${i}">${esc(q)}</option>`).join("");
function showQ(){$("sqText").textContent=QS[$("sq").value];$("fb").className="fb"}
$("sq").onchange=showQ;showQ();
$("clr").onclick=()=>{$("ans").value="";$("fb").className="fb"};
function aiErr(e,d){return e&&e.code==="rate_limited"?"طلبات كثيرة، انتظر دقيقة ثم حاول.":e&&e.code==="day_limit"?"وصلت إلى الحد اليومي للطلبات في التطبيق. أكمل غدًا.":e&&e.code==="bad_key"?"مفتاح الذكاء الاصطناعي غير صحيح. راجعه في "+WHERE+".":d}
function fbHTML(r){return `<div class="row" style="justify-content:space-between"><div><span class="score">${esc(r.score)}/10</span> <span class="mut">${esc(r.level||"")}</span></div></div>
<h3>إجابتك بعد التصحيح</h3><div class="en">${esc(r.corrected||"")}</div>
<h3>نسخة احترافية <button class="spk" data-say="${esc(r.better||"")}" aria-label="استمع">${I("vol")}</button></h3><div class="en">${esc(r.better||"")}</div>
<h3>ملاحظات</h3><ul>${(r.notes_ar||[]).map(n=>`<li>${esc(n)}</li>`).join("")}</ul>
${r.phrase?`<h3>عبارة تحفظها</h3><div class="en">${esc(r.phrase)}</div>`:""}${r.pron_ar?`<h3>النطق</h3><p>${esc(r.pron_ar)}</p>`:""}`}
$("check").onclick=async()=>{const a=$("ans").value.trim(),q=QS[$("sq").value],fb=$("fb");
 if(a.split(/\s+/).length<4){fb.className="fb on";fb.textContent="اكتب أو قل جملتين على الأقل حتى أستطيع التقييم.";return}
 if(!sample){fb.className="fb on";fb.textContent="التصحيح الذكي "+NOAI;return}
 $("check").disabled=true;fb.className="fb on";fb.textContent="جارٍ التصحيح...";
 try{const r=await sample.json(`You are a friendly, precise English coach. The learner is an adult Arabic speaker (good level, aiming for professional fluency) preparing for job interviews, especially for a role teaching Islamic Education in English.
Question: "${q}"
Learner's answer (may come from speech-to-text, so ignore missing punctuation and capitals):
"""${a}"""
Return ONLY JSON: {"score": integer 1-10 for fluency, grammar, vocabulary and how well it answers, "level": CEFR estimate like "B1+", "corrected": the learner's answer with only the errors fixed, "better": a natural, professional model answer of 60-120 words that keeps the learner's ideas, "notes_ar": array of 2-4 short notes written in Arabic explaining the most important mistakes or tips (quote the English words), "phrase": one useful English phrase from the better answer, "pron_ar": if some words in the answer look like speech-recognition mistakes (a sign of unclear pronunciation), one short Arabic tip naming those English words to practise saying, otherwise ""}`,{modelTier:"default"});
  fb.innerHTML=fbHTML(r);S.scores.push({d:today(),s:+r.score||0,q:+$("sq").value});S.scores=S.scores.slice(-60);save();addXP(10+(+r.score||0)*3,"تحدّث");
 }catch(e){fb.textContent=aiErr(e,"تعذّر التصحيح الآن. حاول مرة أخرى.")}
 $("check").disabled=false};

/* recordings */
$("rec").onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),t=new Date().toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"});
 const d=document.createElement("div");d.className="row";d.style.margin="6px 0";const s=document.createElement("span");s.className="mut";s.textContent=t+" · "+QS[$("sq").value].slice(0,40);const a=document.createElement("audio");a.controls=true;a.src=u;a.style.width="100%";d.append(s,a);$("recs").prepend(d);e.target.value=""};

/* listening: dictation */
const SENT=[...DAYS.flatMap(d=>d.p),...V.map(v=>v[3])].filter(x=>!x.endsWith("...")&&!x.endsWith(",..."));
let dS="";const nextD=()=>{dS=SENT[Math.floor(Math.random()*SENT.length)];$("dIn").value="";$("dRes").innerHTML=""};nextD();
$("dPlay").onclick=()=>say(dS);
$("dSlow").onclick=()=>{try{const u=new SpeechSynthesisUtterance(dS);u.lang="en-US";u.rate=.6;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
$("dNext").onclick=nextD;
const norm=w=>w.toLowerCase().replace(/[^a-z0-9']/g,"");
$("dChk").onclick=()=>{const t=dS.split(/\s+/),u=$("dIn").value.split(/\s+/).map(norm);let ok=0;
 $("dRes").innerHTML=t.map((w,i)=>{const g=norm(w)===u[i]||u.includes(norm(w));if(g)ok++;return `<span style="color:${g?"var(--ok)":"var(--acc)"};font-weight:700">${esc(w)}</span>`}).join(" ")+`<div class="mut" style="font-size:15px;direction:rtl;text-align:right">${ok} من ${t.length} كلمات صحيحة. الكلمات البرتقالية فاتتك، استمع مرة أخرى.</div>`;
 S.dict=(S.dict||0)+1;save();addXP(ok*2,"إملاء")};
$("dIn").onkeydown=e=>{if(e.key==="Enter")$("dChk").click()};

/* listening/reading passage */
const TRB=[
["A2","daily","أنا أعمل معلّمًا منذ خمس سنوات.","I have been working as a teacher for five years.","have been working ... for"],
["A2","daily","هل يمكنك أن تتحدث ببطء من فضلك؟","Could you speak more slowly, please?","Could you ... more slowly"],
["A2","daily","استيقظت مبكرًا اليوم لأنني كنت متحمسًا.","I woke up early today because I was excited.","woke up / excited"],
["A2","work","سأرسل لك البريد الإلكتروني بعد الظهر.","I will send you the email this afternoon.","this afternoon"],
["A2","work","آسف على التأخير، كان الطريق مزدحمًا.","Sorry for being late; the traffic was heavy.","Sorry for being late / heavy traffic"],
["A2","teach","افتحوا كتبكم على صفحة عشرين.","Open your books to page twenty.","Open ... to page"],
["A2","teach","من يستطيع أن يجيب عن هذا السؤال؟","Who can answer this question?","Who can ..."],
["A2","interview","اسمي حسين وأنا من الإمارات.","My name is Hussein, and I am from the UAE.","the UAE"],
["B1","interview","أحب العمل مع الأطفال لأنهم يتعلمون بسرعة.","I enjoy working with children because they learn quickly.","enjoy + -ing"],
["B1","interview","نقطة قوتي هي أنني منظّم جدًا.","My greatest strength is that I am very organised.","strength / organised"],
["B1","interview","أبحث عن فرصة أطوّر فيها مهاراتي.","I am looking for an opportunity to develop my skills.","an opportunity to develop"],
["B1","interview","لماذا تريد أن تعمل في مدرستنا؟","Why do you want to work at our school?","work at"],
["B1","interview","أنا مستعد للبدء من الشهر القادم.","I am ready to start next month.","next month (بدون from)"],
["B1","work","هل يمكننا تأجيل الاجتماع إلى الخميس؟","Can we postpone the meeting until Thursday?","postpone ... until / put off"],
["B1","work","أنا لا أتفق معك تمامًا في هذه النقطة.","I don't completely agree with you on this point.","agree with you on"],
["B1","work","شكرًا لك على مساعدتي في هذا المشروع.","Thank you for helping me with this project.","Thank you for + -ing / help with"],
["B1","work","سأتصل بك فور وصولي.","I will call you as soon as I arrive.","as soon as + present"],
["B1","work","لم أفهم ما قصدته، هل يمكنك التوضيح؟","I didn't understand what you meant. Could you clarify?","what you meant / clarify"],
["B1","teach","اعملوا في مجموعات من أربعة طلاب.","Work in groups of four.","in groups of"],
["B1","teach","الصيام هو الامتناع عن الطعام والشراب من الفجر إلى المغرب.","Fasting means not eating or drinking from dawn until sunset.","from dawn until sunset"],
["B1","teach","الصلاة هي الركن الثاني من أركان الإسلام.","Prayer is the second pillar of Islam.","pillar"],
["B1","teach","أحسنت! هذه إجابة ممتازة.","Well done! That's an excellent answer.","Well done"],
["B1","daily","لو كان عندي وقت أكثر لتعلمت لغة جديدة.","If I had more time, I would learn a new language.","If + past, would"],
["B1","daily","تعودت على الطقس الحار.","I've got used to the hot weather.","get used to + noun"],
["B2","interview","في وظيفتي السابقة كنت مسؤولًا عن تخطيط المناهج.","In my previous job, I was responsible for curriculum planning.","responsible for"],
["B2","interview","أعتقد أن أهم صفة في المعلم هي الصبر.","I believe the most important quality in a teacher is patience.","quality / patience"],
["B2","interview","واجهت تحديًا كبيرًا عندما انتقلت إلى بلد جديد.","I faced a big challenge when I moved to a new country.","faced a challenge"],
["B2","interview","أنا أتعامل مع الضغط بتنظيم وقتي جيدًا.","I deal with pressure by managing my time well.","deal with ... by + -ing"],
["B2","interview","أين ترى نفسك بعد خمس سنوات؟","Where do you see yourself in five years?","in five years"],
["B2","work","كان من المفترض أن ننهي التقرير أمس.","We were supposed to finish the report yesterday.","were supposed to"],
["B2","work","سأتابع الموضوع وأعود إليك.","I'll look into it and get back to you.","look into / get back to"],
["B2","work","أقدّر ملاحظاتك، وسآخذها بعين الاعتبار.","I appreciate your feedback, and I'll take it into account.","take into account"],
["B2","work","يجب أن نتأكد أن كل الطلاب يستفيدون من البرنامج.","We need to make sure that all students benefit from the programme.","make sure / benefit from"],
["B2","teach","ابنك مؤدب جدًا، لكنه يحتاج إلى التركيز أكثر في الحصة.","Your son is very polite, but he needs to focus more in class.","focus more"],
["B2","teach","الزكاة تعلّمنا أن نشارك ما نملك مع المحتاجين.","Zakat teaches us to share what we have with people in need.","people in need"],
["B2","teach","أريد أن يفهم الطلاب المعنى، لا أن يحفظوه فقط.","I want students to understand the meaning, not just memorise it.","want someone to / not just"],
["B2","teach","سنبدأ الحصة بمراجعة سريعة لما تعلمناه الأسبوع الماضي.","We'll start the lesson with a quick review of what we learned last week.","start with a quick review"],
["B2","daily","لم أكن أتوقع أن تكون اللغة الإنجليزية ممتعة إلى هذا الحد.","I didn't expect English to be this enjoyable.","expect ... to be / this enjoyable"],
["B2","daily","كان عليّ أن أذاكر أكثر قبل الامتحان.","I should have studied more before the exam.","should have + V3"],
["C1","interview","ما يميّزني هو قدرتي على تبسيط المفاهيم المعقدة.","What sets me apart is my ability to simplify complex concepts.","What sets me apart"],
["C1","interview","لو لم أصبح معلمًا، لكنت عملت في مجال الترجمة.","If I hadn't become a teacher, I would have worked in translation.","third conditional"],
["C1","work","بغض النظر عن النتيجة، فقد تعلمنا الكثير من التجربة.","Regardless of the outcome, we learned a great deal from the experience.","Regardless of"],
["C1","work","نادرًا ما رأيت فريقًا متعاونًا بهذا الشكل.","Rarely have I seen such a cooperative team.","Rarely have I (inversion)"],
["C1","teach","يجب أن نوازن بين الحزم والرحمة في إدارة الفصل.","We need to strike a balance between firmness and compassion in classroom management.","strike a balance"],
["C1","teach","القيم التي نغرسها في الطلاب أهم من الدرجات.","The values we instil in students matter more than grades.","instil / matter more"],
["C1","daily","كلما مارست أكثر، أصبحت أكثر طلاقة.","The more you practise, the more fluent you become.","The more ..., the more ..."]];
LEARN.tr.forEach(x=>TRB.push(x));
const TRT={daily:"حياة يومية",work:"عمل ومكتب",teach:"تدريس",interview:"مقابلات"};
const LB=[
{title:"A New Teacher's First Week",text:"Ahmed started his new job as an Islamic Education teacher at an international school last Sunday. On his first day, he met the principal and his new colleagues, who were very welcoming. He was a little nervous because all of his lessons are taught in English. However, he had prepared carefully. He wrote a clear lesson plan for every class and practised explaining key terms, such as prayer, fasting and charity, in simple English. By Wednesday, he felt much more confident. His students enjoyed the stories he told from the Seerah, and several parents sent emails to thank him. At the end of the week, the principal gave him some positive feedback and one suggestion: to use more group activities. Ahmed decided to try this the following week.",questions:[{q:"Why was Ahmed nervous?",options:["He didn't like his colleagues","His lessons are in English","He was late","He had no lesson plan"],a:1,why:"كان متوترًا لأن كل حصصه بالإنجليزية.",ev:"all of his lessons are taught in English"},{q:"When did he start to feel more confident?",options:["On Sunday","By Wednesday","At the end of the month","After the principal's visit"],a:1,why:"By Wednesday يعني بحلول يوم الأربعاء.",ev:"By Wednesday, he felt much more confident"},{q:"What did the students enjoy?",options:["Group games","Stories from the Seerah","Homework","Tests"],a:1,why:"الطلاب استمتعوا بقصص السيرة.",ev:"His students enjoyed the stories he told from the Seerah"},{q:"What did the principal suggest?",options:["More homework","Shorter lessons","More group activities","More emails to parents"],a:2,why:"الاقتراح الوحيد كان استخدام أنشطة جماعية أكثر.",ev:"to use more group activities"}],words:[{en:"welcoming",ar:"مرحِّب"},{en:"confident",ar:"واثق"},{en:"suggestion",ar:"اقتراح"}]},
{title:"The Job Interview",text:"Sara had an interview for a teaching position at nine o'clock, so she left home at eight to avoid the traffic. When she arrived, the receptionist asked her to wait for ten minutes. The interview panel had three people: the principal, the head of department and a parent representative. They asked her why she wanted the job, how she dealt with difficult students and how she used technology in class. Sara gave clear examples from her previous school. At the end, she asked them two questions about training opportunities and class sizes. The principal smiled and said that they would contact her by Friday. On Thursday afternoon, Sara received an email offering her the job.",questions:[{q:"Why did Sara leave home early?",options:["She wanted breakfast","To avoid the traffic","The receptionist called her","She forgot the time"],a:1,why:"خرجت مبكرًا لتتفادى الازدحام.",ev:"to avoid the traffic"},{q:"How many people were on the interview panel?",options:["Two","Three","Four","Five"],a:1,why:"كانوا ثلاثة: المدير ورئيس القسم وممثل أولياء الأمور.",ev:"The interview panel had three people"},{q:"What did Sara ask about?",options:["Salary and holidays","Training and class sizes","Uniform and parking","Exams and homework"],a:1,why:"سألت عن فرص التدريب وعدد الطلاب في الفصل.",ev:"training opportunities and class sizes"},{q:"When did she get the job offer?",options:["On Friday morning","On Thursday afternoon","During the interview","The next week"],a:1,why:"وصلتها الرسالة عصر الخميس، قبل الموعد الذي ذكروه.",ev:"On Thursday afternoon, Sara received an email"}],words:[{en:"panel",ar:"لجنة"},{en:"avoid",ar:"يتفادى"},{en:"previous",ar:"سابق"}]},
{title:"A Message from the Principal",text:"Dear staff, I would like to remind you that next Tuesday is our Parents' Evening. It will start at four o'clock and finish at seven. Each teacher will have a table in the main hall, and every meeting should last no longer than ten minutes. Please prepare a short report for each student, including one strength and one area for improvement. If a parent needs more time, please book a separate meeting for the following week. Light refreshments will be served in the staff room from three thirty. Finally, please remember that this is a chance to build good relationships with families, so try to start every conversation with something positive. Thank you for your hard work.",questions:[{q:"How long should each meeting be?",options:["Five minutes","No more than ten minutes","Half an hour","One hour"],a:1,why:"no longer than ten minutes = لا يزيد على 10 دقائق.",ev:"no longer than ten minutes"},{q:"What should the report include?",options:["Only the exam marks","One strength and one area for improvement","The student's attendance","A list of homework"],a:1,why:"في التقرير نقطة قوة ونقطة تحتاج إلى تحسين.",ev:"one strength and one area for improvement"},{q:"What should a teacher do if a parent needs more time?",options:["Continue the meeting","Ask the principal","Book another meeting next week","Send an email"],a:2,why:"يحجز اجتماعًا منفصلًا في الأسبوع التالي.",ev:"book a separate meeting for the following week"},{q:"How should teachers start each conversation?",options:["With the problems","With the marks","With something positive","With a question"],a:2,why:"طلب المدير البدء بشيء إيجابي.",ev:"start every conversation with something positive"}],words:[{en:"remind",ar:"يذكّر"},{en:"refreshments",ar:"مشروبات ووجبات خفيفة"},{en:"improvement",ar:"تحسين"}]},
{title:"Explaining Ramadan to a Class",text:"Ms Amal teaches a class of eight-year-olds from many different countries. Before Ramadan, she wanted all her students to understand what it means. She started by showing a picture of the moon and asked the children what they noticed. Then she explained that Muslims fast from dawn until sunset, which means no food or drink during the day. One boy asked if children also have to fast. Ms Amal explained that young children do not have to, but some like to try for a few hours. She also talked about kindness and giving to people in need, because Ramadan is not only about food. At the end, the class made a big poster called 'Ways to Be Kind', and every student added one idea.",questions:[{q:"How did Ms Amal start the lesson?",options:["With a video","With a picture of the moon","With a story","With a quiz"],a:1,why:"بدأت بصورة القمر وسألتهم عمّا لاحظوه.",ev:"showing a picture of the moon"},{q:"What did the boy ask?",options:["Why Muslims pray","If children have to fast","When Eid is","What sunset means"],a:1,why:"سأل هل يجب على الأطفال أن يصوموا.",ev:"if children also have to fast"},{q:"According to the text, Ramadan is also about…",options:["Sleeping late","Kindness and giving","Travelling","Shopping"],a:1,why:"قالت المعلمة إن رمضان ليس عن الطعام فقط، بل عن الرحمة والعطاء.",ev:"kindness and giving to people in need"},{q:"What did the class make at the end?",options:["A cake","A poster","A video","A letter"],a:1,why:"صنعوا ملصقًا كبيرًا اسمه Ways to Be Kind.",ev:"made a big poster"}],words:[{en:"dawn",ar:"الفجر"},{en:"sunset",ar:"المغرب / غروب الشمس"},{en:"in need",ar:"محتاج"}]},
{title:"Working from a Café",text:"Omar is a freelance translator. Last year he worked from home, but he often felt lonely and found it hard to concentrate. So this year he decided to work from a small café near his flat three mornings a week. He says the background noise actually helps him focus, and he has met other freelancers there. However, there are some disadvantages. The Wi-Fi is sometimes slow, and he spends more money on coffee than he expected. To solve the first problem, he now downloads the files he needs before he leaves home. He still works at home in the afternoons, when he needs complete silence for phone calls with clients.",questions:[{q:"Why did Omar stop working only from home?",options:["His flat was too small","He felt lonely and couldn't concentrate","His internet stopped","His clients asked him"],a:1,why:"كان يشعر بالوحدة ويصعب عليه التركيز.",ev:"he often felt lonely and found it hard to concentrate"},{q:"How often does he work at the café?",options:["Every day","Three mornings a week","At weekends","Once a month"],a:1,why:"ثلاثة أيام صباحًا في الأسبوع.",ev:"three mornings a week"},{q:"How does he deal with the slow Wi-Fi?",options:["He changes café","He downloads files before leaving home","He uses his phone","He complains to the owner"],a:1,why:"يحمّل الملفات قبل أن يغادر البيت.",ev:"downloads the files he needs before he leaves home"},{q:"Why does he work at home in the afternoons?",options:["The café closes","He needs silence for calls","He is tired","It is cheaper"],a:1,why:"يحتاج إلى هدوء تام لمكالمات العملاء.",ev:"he needs complete silence for phone calls"}],words:[{en:"freelance",ar:"عمل حر"},{en:"concentrate",ar:"يركّز"},{en:"disadvantages",ar:"عيوب"}]},
{title:"A Phone Call about a Course",text:"Receptionist: Good morning, City Language Centre. How can I help? Hassan: Hi, I'm calling about the evening English course for professionals. Receptionist: Of course. The next course starts on the fifth of March and runs for ten weeks. Classes are on Mondays and Wednesdays from six to eight. Hassan: That sounds good. Is there a placement test? Receptionist: Yes, it's online and takes about forty minutes. You can do it any time before the first of March. Hassan: And how much does it cost? Receptionist: It's nine hundred dirhams, but there's a ten per cent discount if you register this week. Hassan: Great, I'll register today then.",questions:[{q:"When does the course start?",options:["The first of March","The fifth of March","The tenth of March","Next Monday"],a:1,why:"تبدأ الدورة في 5 مارس. أما أول مارس فهو آخر موعد لاختبار تحديد المستوى.",ev:"starts on the fifth of March"},{q:"How many hours of class are there each week?",options:["Two","Four","Six","Ten"],a:1,why:"يومان في الأسبوع × ساعتين (من 6 إلى 8) = 4 ساعات.",ev:"Mondays and Wednesdays from six to eight"},{q:"How long is the placement test?",options:["Ten minutes","About forty minutes","Two hours","One week"],a:1,why:"الاختبار على الإنترنت ويستغرق نحو 40 دقيقة.",ev:"takes about forty minutes"},{q:"Why will Hassan register today?",options:["The course is full","To get a discount","The test is today","His boss asked him"],a:1,why:"هناك خصم 10% إذا سجّل هذا الأسبوع.",ev:"ten per cent discount if you register this week"}],words:[{en:"placement test",ar:"اختبار تحديد مستوى"},{en:"register",ar:"يسجّل"},{en:"discount",ar:"خصم"}]}];
const trNoAI=()=>NOAI;const trErr=(e,m)=>aiErr(e,m);
const FALL={title:"A New Teacher's First Week",text:"Ahmed started his new job as an Islamic Education teacher at an international school last Sunday. On his first day, he met the principal and his new colleagues, who were very welcoming. He was a little nervous because all of his lessons are taught in English. However, he had prepared carefully. He wrote a clear lesson plan for every class and practised explaining key terms, such as prayer, fasting and charity, in simple English. By Wednesday, he felt much more confident. His students enjoyed the stories he told from the Seerah, and several parents sent emails to thank him. At the end of the week, the principal gave him some positive feedback and one suggestion: to use more group activities. Ahmed decided to try this the following week.",questions:[{q:"Why was Ahmed nervous?",options:["He didn't like his colleagues","His lessons are in English","He was late","He had no lesson plan"],a:1},{q:"What did the students enjoy?",options:["Group games","Stories from the Seerah","Homework","Tests"],a:1},{q:"What did the principal suggest?",options:["More homework","Shorter lessons","More group activities","More emails to parents"],a:2}],words:[{en:"welcoming",ar:"مرحِّب"},{en:"confident",ar:"واثق"},{en:"suggestion",ar:"اقتراح"}]};
let L=null,lAns=0,lOk=0,lPlays=0,lSi=0,lIdx=0,lPeek=false;
const lSents=t=>(String(t).match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g)||[t]).map(s=>s.trim()).filter(Boolean);
function lInfo(){const n=lSents(L?L.text:"").length;$("lInfo").textContent=lAns===(L&&L.questions||[]).length&&lAns?"":`${lPlays?`مرات الاستماع: ${lPlays}`:"لم تستمع إلى النص بعد"}. حاول ألا تفتح النص قبل أن تنهي الأسئلة.`;$("lLine").textContent=`جملة جملة (${Math.min(lSi+1,n)} من ${n})`}
function showL(x){L=x;lAns=0;lOk=0;lPlays=0;lSi=0;lPeek=false;$("lTitle").textContent=x.title||"";$("lText").textContent=x.text||"";$("lText").classList.add("hide");$("lShow").textContent="أظهر النص";$("lScore").textContent="";
 $("lWords").innerHTML=(x.words||[]).map(w=>`<span class="tag" style="background:var(--pri2);color:var(--ink);margin:2px"><span class="en" style="display:inline">${esc(w.en)}</span> = ${esc(w.ar)}</span>`).join("");
 $("lQs").innerHTML=(x.questions||[]).map((q,i)=>`<p class="en" style="font-weight:700;margin:14px 0 4px">${i+1}. ${esc(q.q)}</p>`+(q.options||[]).map((o,j)=>`<button data-l="${i}" data-j="${j}">${esc(o)}</button>`).join("")+`<div id="lx${i}" style="direction:rtl;text-align:right;margin:2px 0 6px"></div>`).join("");lInfo()}
showL(LB[0]);
$("lShow").onclick=()=>{const h=$("lText").classList.toggle("hide");$("lShow").textContent=h?"أظهر النص":"أخفِ النص";if(!h&&L&&lAns<L.questions.length)lPeek=true};
$("lPlay").onclick=()=>{if(!L)return;lPlays++;lInfo();say(L.text)};
$("lSlow").onclick=async()=>{if(!L)return;lPlays++;lInfo();const t=L.text;try{if(tts){await tts.speak(t,{language:"en",rate:.7});return}}catch(e){}try{const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.7;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
$("lLine").onclick=()=>{if(!L)return;const s=lSents(L.text);if(lSi>=s.length)lSi=0;say(s[lSi]);lSi=(lSi+1)%s.length;lInfo()};
function lMarked(){let h=esc(L.text);(L.questions||[]).forEach(q=>{if(q.ev){const e=esc(q.ev),k=h.indexOf(e);if(k>=0)h=h.slice(0,k)+"<mark>"+e+"</mark>"+h.slice(k+e.length)}});return h}
$("lQs").onclick=e=>{const b=e.target.closest("[data-l]");if(!b||b.disabled)return;const i=+b.dataset.l,q=L.questions[i],ok=+b.dataset.j===q.a;
 $("lQs").querySelectorAll(`[data-l="${i}"]`).forEach(x=>{x.disabled=true;if(+x.dataset.j===q.a)x.classList.add("r")});
 if(ok){lOk++;addXP(10,"فهم")}else b.classList.add("w");lAns++;
 $("lx"+i).innerHTML=`<b class="${ok?"tOk":"tNo"}">${ok?I("ok")+"صحيح":I("x")+"الإجابة الصحيحة: "+esc((q.options||[])[q.a]||"")}</b>${q.why?" · "+esc(q.why):""}${q.ev?`<div class="en mut" dir="ltr" style="text-align:left;font-size:14px">“${esc(q.ev)}” <button class="spk" data-say="${esc(q.ev)}" aria-label="استمع">${I("vol")}</button></div>`:""}`;
 if(lAns===L.questions.length){const pc=Math.round(lOk/lAns*100);let m=`النتيجة: ${lOk} من ${lAns} (${pc}%)`;
  if(!lPeek&&lOk===lAns){m+=" · فهمت النص كله بالسمع وحده: +15";addXP(15,"استماع ممتاز")}else if(pc<60)m+=" · استمع إلى النص مرة ثانية «جملة جملة» وركّز على المواضع المظلّلة.";
  $("lScore").textContent=m;$("lText").innerHTML=lMarked();$("lText").classList.remove("hide");$("lShow").textContent="أخفِ النص";lInfo();
  S.lr=S.lr||[];S.lr.push({d:today(),s:lOk,n:lAns,p:lPlays,peek:lPeek?1:0});S.lr=S.lr.slice(-60);save()}};
$("lNew").onclick=async()=>{const bank=()=>{lIdx=(lIdx+1)%LB.length;showL(LB[lIdx]);$("lScore").textContent=`نص من بنك النصوص (${lIdx+1} من ${LB.length}).`+(sample?"":" للنصوص الجديدة بلا حدود: "+trNoAI())};
 if(!sample){bank();return}
 const d=planDay(curDay());$("lNew").disabled=true;$("lScore").textContent="جارٍ تجهيز نص جديد...";
 try{const x=await sample.json(`Write a short English text for LISTENING comprehension practice for an adult Arabic (Egyptian) speaker with a good (B1-B2) level who wants professional fluency and plans to teach Islamic Education in English. Today's topic: "${d.h}" (${d.g}). Vary the format (a dialogue, a voicemail, an announcement, an email read aloud, a short story). 140-190 words, natural, with specific details (times, numbers, reasons, names) that a careful listener must catch.
Write 5 comprehension questions that test real understanding, not just word matching: 2 detail questions, 1 about a reason (why), 1 inference (what can we understand / what will probably happen), 1 about the main idea or the speaker's attitude. Each has 4 plausible options and exactly one correct answer; vary the correct index.
For each question add "why": a short explanation in simple Modern Standard Arabic (no dialect) of why the answer is correct (mention any trap), and "ev": the exact short phrase copied word-for-word from the text that proves the answer.
Return ONLY JSON: {"title": string, "text": string, "questions": [{"q": string, "options": [4 strings], "a": 0-3, "why": string, "ev": string}], "words": [4 useful words from the text, each {"en": string, "ar": Arabic meaning}]}`,{modelTier:"default",cache:false});
  if(x&&x.text&&Array.isArray(x.questions)&&x.questions.length)showL(x);else bank();
 }catch(e){bank();$("lScore").textContent=trErr(e,"تعذّر تجهيز نص جديد، وهذا نص من البنك.")}$("lNew").disabled=false};

/* dictation helper */
function hookMic(btn,target,isArea){let on=false,base="";
 btn.onclick=()=>{if(!dict){toast("متصفحك لا يدعم التعرّف على الصوت. جرّب Chrome أو Edge، أو اكتب بيدك.");return}if(on){dict.stop().catch(()=>{});return}
  base=target.value?target.value.trim()+" ":"";
  micT={partial:t=>{target.value=base+t},final:t=>{base+=t+" ";target.value=base},state:st=>{on=st==="listening";lab(btn,on?"stop":"mic",on?(isArea?"إيقاف":""):isArea?"تحدّث":"");btn.classList.toggle("acc",on)}};
  dict.start().catch(e=>{if(e&&e.code==="not_granted"){btn.classList.add("hide");toast("اسمح بالميكروفون من إعدادات المتصفح، أو اكتب بيدك.")}else toast("تعذّر تشغيل الميكروفون، حاول مرة أخرى أو اكتب بيدك.")})}}

/* chat */
const MODES={story:"the narrator and all the characters of an interactive story. The learner is the hero: an Arabic-speaking teacher who has just arrived in London to start a job teaching Islamic Education at an international school. Each turn, describe the scene in 2-3 vivid sentences (airport, taxi, finding a flat, meeting the principal, first lesson, a parent, a staff party...), have a character speak to the learner, and end with a situation the learner must respond to in English. Move the story forward each turn, adding small surprises.",interview:"a school principal interviewing the learner for a job as an Islamic Education teacher at an international school where lessons are taught in English. Ask one realistic interview question at a time, including follow-ups, teaching scenarios and questions about explaining Islamic concepts to students.",general:"an HR manager interviewing the learner for a professional job. Ask one common interview question at a time with natural follow-ups.",small:"a friendly new colleague chatting at work during a coffee break. Keep it casual and ask about the learner.",meeting:"a team leader running a short work meeting about planning a school event. Ask the learner for opinions and updates, and sometimes disagree politely.",parent:"a parent meeting the learner, who is their child's Islamic Education teacher, to discuss the child's progress and some concerns."};
let conv=[];
function renderChat(){$("startChat").textContent=conv.length?"ابدأ من جديد":"ابدأ المحادثة";$("chat").innerHTML=conv.map(m=>m.r==="ai"?`<div class="msg ai"><div class="en">${esc(m.t)}</div><button class="spk" data-say="${esc(m.t)}" aria-label="استمع">${I("vol")}</button>${m.fix?`<div class="fix">${esc(m.note||"")}${m.fixed?`<div class="en">${esc(m.fixed)}</div>`:""}</div>`:""}</div>`:`<div class="msg me en">${esc(m.t)}</div>`).join("")||`<p class="mut">لا توجد رسائل بعد. اضغط «ابدأ المحادثة» لتظهر هنا.</p>`;$("chat").scrollTop=1e6}
async function turn(){if(!sample){conv.push({r:"ai",t:"AI chat needs an AI key (free Gemini or Claude). Add it in "+WHERE+", المدرّب الذكي."});renderChat();return}
 $("csend").disabled=true;$("startChat").disabled=true;conv.push({r:"ai",t:"..."});renderChat();
 const tr=conv.slice(0,-1).map(m=>(m.r==="ai"?"Coach: ":"Learner: ")+m.t).join("\n");
 try{const r=await sample.json(`Role-play for English practice. You play ${MODES[$("mode").value]}
The learner is an adult Arabic speaker with a good level who wants professional fluency. Speak naturally at a B2-C1 level, 1-3 sentences, and end with a question so the conversation continues.
Transcript so far:
${tr||"(none, start the conversation with a greeting and your first question)"}
Return ONLY JSON: {"reply": your next line in English, "fixed": if the learner's LAST message had mistakes or sounded unnatural, the corrected natural version, otherwise "", "note_ar": if fixed is not empty, one short explanation in Arabic, otherwise a short encouraging word in Arabic or ""}`,{modelTier:"quick",cache:false});
  conv[conv.length-1]={r:"ai",t:r.reply||"",fix:!!(r.fixed||r.note_ar),fixed:r.fixed||"",note:r.note_ar||""};
 }catch(e){conv[conv.length-1]={r:"ai",t:e&&e.code==="rate_limited"?"(Too many requests. Wait a minute.)":e&&e.code==="day_limit"?"(Daily limit reached. Try again tomorrow.)":e&&e.code==="bad_key"?"(Invalid API key. Check it in the «تقدّمي» tab.)":"(Connection problem. Try again.)"}}
 renderChat();$("csend").disabled=false;$("startChat").disabled=false;$("cin").focus()}
$("startChat").onclick=()=>{conv=[];turn()};
function send(){const t=$("cin").value.trim();if(!t||$("csend").disabled)return;conv.push({r:"me",t});$("cin").value="";S.chats=(S.chats||0)+1;addXP(8+Math.min(12,t.split(" ").length),"محادثة");turn()}
$("csend").onclick=send;$("cin").onkeydown=e=>{if(e.key==="Enter")send()};
renderChat();

/* cards */
const IV=[0,1,3,7,14];
$("grp").innerHTML=Object.entries(GN).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
let cur=null;
function dueList(){const t=dayNum(today()),g=$("grp").value;return V.filter(v=>(g==="all"||v[0]===g)&&introduced(v)).filter(v=>{const c=S.cards[v[1]];return !c||c.due<=t})}
function nextCard(){const l=dueList();$("card").classList.remove("flip");$("due").textContent="المستحق اليوم: "+l.length;
 if(!l.length){cur=null;$("cw").textContent="";$("ca").textContent="";$("ce").textContent="";$("cdone").textContent="أنهيت مراجعة اليوم في هذه المجموعة. الكلمات تعود غدًا.";return}
 $("cdone").textContent="";cur=l[Math.floor(Math.random()*Math.min(l.length,5))];$("cw").textContent=cur[1];$("ca").textContent=cur[2];$("ce").textContent=cur[3]}
const flip=()=>{if(cur)$("card").classList.toggle("flip")};
$("card").onclick=flip;$("card").onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();flip()}};
$("grp").onchange=nextCard;
$("csay").onclick=()=>{if(cur)say(cur[1]+". "+cur[3])};
function grade(ok){if(!cur)return;const c=S.cards[cur[1]]||{b:0},t=dayNum(today());c.b=ok?Math.min(4,c.b+1):0;c.due=t+(ok?IV[c.b]:0);if(!ok)c.due=t;S.cards[cur[1]]=c;save();addXP(ok?4:2);nextCard()}
$("yes").onclick=()=>grade(true);$("no").onclick=()=>grade(false);

/* test */
let ti=0,tc=0;
function renderTest(){const m=$("mcq");
 if(ti>=MCQ.length){const lv=tc>=11?"C1":tc>=9?"B2":tc>=6?"B1":"A2";S.tests.push({d:today(),s:tc});save();addXP(tc*5,"اختبار");
  m.innerHTML=`<div class="lesson"><span class="score">${tc}/${MCQ.length}</span><p>مستواك التقريبي في القواعد: <b class="en" style="display:inline">${lv}</b></p><p class="mut">هذا اختبار سريع للقواعد والمفردات فقط. التحدّث يُقاس في شاشة «تحدّث واكتب».</p><button id="again">أعِد الاختبار</button></div>`;
  $("again").onclick=()=>{ti=0;tc=0;renderTest()};return}
 const[q,o]=MCQ[ti];m.innerHTML=`<p class="mut">سؤال ${ti+1} من ${MCQ.length}</p><p class="q en">${esc(q)}</p>`+o.map((x,i)=>`<button data-o="${i}">${esc(x)}</button>`).join("")}
$("mcq").onclick=e=>{const b=e.target.closest("[data-o]");if(!b||b.disabled)return;const a=MCQ[ti][2],i=+b.dataset.o;
 $("mcq").querySelectorAll("[data-o]").forEach(x=>{x.disabled=true;if(+x.dataset.o===a)x.classList.add("r")});if(i===a)tc++;else b.classList.add("w");
 setTimeout(()=>{ti++;renderTest()},900)};
renderTest();

/* progress */
function renderProgress(){const dd=buildPlan().filter(p=>dayDone(p.i)).length;
 const known=Object.values(S.cards).filter(c=>c.b>=3).length,sc=S.scores,avg=sc.length?(sc.reduce((a,b)=>a+b.s,0)/sc.length).toFixed(1):"",lt=S.tests[S.tests.length-1];
 $("stats").innerHTML=[["أيام مكتملة",dd?dd+"/"+plen():""],["كلمات ثابتة",known?known+"/"+V.length:""],["متوسط التحدّث",avg],["آخر اختبار",lt?lt.s+"/12":""],["فهم المسموع والمقروء",S.lr&&S.lr.length?Math.round(100*S.lr.reduce((a,b)=>a+b.s,0)/S.lr.reduce((a,b)=>a+b.n,0))+"%":""],["جمل إملاء",S.dict||""]].map(([a,b])=>`<div>${a}${b?`<b>${esc(b)}</b>`:`<b class="nil">لا يوجد بعد</b>`}</div>`).join("");
 $("bars").innerHTML=sc.length?sc.slice(-10).map(s=>`<div class="bar"><span class="en">${esc(s.d.slice(5))}</span><i style="width:${s.s*9}%"></i><b>${esc(s.s)}</b></div>`).join(""):`<p class="mut">لا توجد درجات بعد. أجب عن سؤال بصوتك لتظهر درجاتك هنا.</p><button class="ghost" data-to="speak">أجب عن سؤال</button>`;
 $("start").value=S.start;apiShow();bkShow()}
$("start").onchange=e=>{if(e.target.value){S.start=e.target.value;PC=null;save();sel=curDay();renderToday()}};
let rs=0;$("reset").onclick=()=>{if(!rs){rs=1;$("reset").textContent="اضغط مرة أخرى للتأكيد";setTimeout(()=>{rs=0;$("reset").textContent="إعادة ضبط التقدّم"},4000);return}
 S={start:today(),tasks:{},cards:{},scores:[],tests:[],xp:0,days:{},badges:[]};hud();save();rs=0;$("reset").textContent="إعادة ضبط التقدّم";sel=1;renderToday();renderProgress();nextCard()};
function apiShow(){const k=getKey();let kept=false;try{kept=!!localStorage.getItem(AK)}catch(e){}if(k)$("apiRemember").checked=kept;$("apiState").textContent=k?"مفتاح "+(keyKind(k)==="gemini"?"Gemini (مجاني)":"Claude")+" ينتهي بـ "+k.slice(-4)+(kept?"، محفوظ على هذا الجهاز.":"، حتى تغلق التطبيق.")+" المدرّب الذكي مفعّل.":"لا يوجد مفتاح. الميزات الذكية متوقفة، وكل الباقي يعمل.";
 $("aiNote").innerHTML=sample?"":`<span>التصحيح الذكي يحتاج مفتاح الذكاء الاصطناعي.</span> <button class="ghost" data-to="${PHONE.matches?"settings":"progress"}">أضف المفتاح</button>`}
$("apiSave").onclick=()=>{const k=$("apiKey").value.trim();if(!k)return;try{sessionStorage.setItem(AK,k);if($("apiRemember").checked)localStorage.setItem(AK,k);else localStorage.removeItem(AK)}catch(e){}$("apiKey").value="";sample=mkSample();apiShow();toast("تم حفظ المفتاح")};
$("apiDel").onclick=()=>{try{localStorage.removeItem(AK);sessionStorage.removeItem(AK)}catch(e){}sample=null;apiShow()};
$("apiTest").onclick=async()=>{const o=$("apiTestOut"),b=$("apiTest");sample=mkSample();if(!sample){o.textContent="لا يوجد مفتاح محفوظ. الصقه في الخانة ثم اضغط «حفظ» أولًا.";return}
 b.disabled=true;o.textContent="جارٍ تجربة المفتاح…";const t0=Date.now();
 try{const r=await sample.json('Reply with exactly this JSON: {"ok":true,"word":"مرحبا"}');o.textContent="المفتاح يعمل ("+((Date.now()-t0)/1000).toFixed(1)+" ثانية). المدرّب الذكي جاهز."}
 catch(e){o.textContent=(e&&e.code==="bad_key"?"رفضت Google المفتاح.":e&&e.code==="rate_limited"?"وصلت إلى الحد المجاني مؤقتًا.":e&&e.code==="day_limit"?"وصلت إلى الحد اليومي.":"حدث خطأ.")+"\nالتفاصيل: "+((e&&(e.detail||e.message))||e)}
 b.disabled=false};
$("apiRemember").onchange=e=>{const k=getKey();if(!k)return;try{if(e.target.checked)localStorage.setItem(AK,k);else{localStorage.removeItem(AK);sessionStorage.setItem(AK,k)}}catch(_){}apiShow()};
/* ===== backup ===== */
function bkShow(){$("bkState").textContent=S.lastBackup?"آخر نسخة احتياطية: "+S.lastBackup:"لا توجد نسخة احتياطية بعد."}
$("bkOut").onclick=()=>{S.lastBackup=today();save();const b=new Blob([JSON.stringify({app:"eng15",v:1,at:new Date().toISOString(),data:S})],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="english-progress-"+today()+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);bkShow();toast("حُفظت النسخة الاحتياطية")};
$("bkIn").onclick=()=>$("bkFile").click();
$("bkFile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
 try{if(f.size>5e6)throw 0;const raw=await f.text();if(/<\s*[a-z!\/]/i.test(raw))throw 0;const x=JSON.parse(raw);const d=x&&x.app==="eng15"?x.data:x;
  if(!isObj(d)||!isDay(d.start))throw 0;const ok=cleanState(d,true);
  if(!confirm("سيُستبدل تقدّمك الحالي بهذه النسخة. هل أنت متأكد؟"))return;localStorage.setItem(KEY,JSON.stringify(ok));location.reload()}
 catch(_){toast("هذا الملف ليس نسخة احتياطية صالحة")}};
/* ===== install as app (PWA) ===== */
let instEv=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();instEv=e;$("installBtn").classList.remove("hide")});
$("installBtn").onclick=async()=>{if(!instEv)return;instEv.prompt();try{await instEv.userChoice}catch(_){}instEv=null;$("installBtn").classList.add("hide")};
window.addEventListener("appinstalled",()=>{$("installBtn").classList.add("hide");toast("ثُبّت التطبيق")});
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

/* ===== gamification ===== */
const TITLES=["مبتدئ واعد","متعلّم نشيط","متحدّث واثق","محاور ماهر","محترف صاعد","محترف","خبير","أسطورة"];
const lvlOf=x=>Math.floor(Math.sqrt((x||0)/60))+1, lvlXP=n=>60*(n-1)*(n-1);
const PRAISE=["ممتاز!","رائع!","أحسنت!","Perfect!","Great job!","هكذا يفعل المحترفون","Nice one!"];
const BADGES=[["first","sprout","أول جلسة",s=>(s.sessions||0)>=1],["s3","flame","3 أيام متتالية",s=>streak()>=3],["s7","cup","أسبوع كامل",s=>streak()>=7],["x500","star","500 نقطة",s=>(s.xp||0)>=500],["x2000","gem","2000 نقطة",s=>(s.xp||0)>=2000],["perfect","target","جلسة بلا أخطاء",s=>s.perfect],["rush20","zap","20 في السباق",s=>(s.rush||0)>=20],["w30","books","30 كلمة ثابتة",s=>Object.values(s.cards).filter(c=>c.b>=3).length>=30],["talk","mic","أول مقابلة",s=>(s.chats||0)>=5],["s15","crown","15 يومًا",s=>Object.keys(s.days||{}).length>=15]];
let actx=null;
function tone(ok){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime;(ok?[660,880]:[220,180]).forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.type=ok?"sine":"triangle";g.gain.setValueAtTime(.12,t+i*.09);g.gain.exponentialRampToValueAtTime(.001,t+i*.09+.18);o.connect(g).connect(actx.destination);o.start(t+i*.09);o.stop(t+i*.09+.2)})}catch(e){}}
function toast(t){const d=document.createElement("div");d.className="toast";d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2700)}
function confetti(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=["#8a5a12","#c8963e","#dfb264","#0b5563","#83c5cf"];for(let i=0;i<50;i++){const e=document.createElement("i");e.className="conf";e.style.left=Math.random()*100+"vw";e.style.background=c[i%5];e.style.animationDelay=Math.random()*.6+"s";document.body.append(e);setTimeout(()=>e.remove(),2600)}}
function streak(){const d=S.days||{},g=S.goal||100;let n=0,t=dayNum(today());const k=x=>{const z=new Date(x*864e5);return z.getFullYear()+"-"+String(z.getMonth()+1).padStart(2,"0")+"-"+String(z.getDate()).padStart(2,"0")};
 if(!((d[k(t)]||0)>=g))t--;while((d[k(t)]||0)>=g){n++;t--}return n}
function addXP(n,why){if(!n)return;n=Math.round(n);const before=lvlOf(S.xp),g=S.goal||100,td=today();S.days=S.days||{};const was=S.days[td]||0;
 S.xp=(S.xp||0)+n;S.days[td]=was+n;save();hud();
 if(was<g&&S.days[td]>=g){toast("حققت هدف اليوم. أيام متتالية: "+streak());confetti()}
 else if(lvlOf(S.xp)>before){toast("مستوى جديد: "+TITLES[Math.min(TITLES.length-1,lvlOf(S.xp)-1)]);confetti()}
 else if(why)toast("+"+n+" نقطة · "+why);
 checkBadges()}
function checkBadges(){S.badges=S.badges||[];BADGES.forEach(([id,ic,nm,f])=>{if(!S.badges.includes(id)&&f(S)){S.badges.push(id);save();setTimeout(()=>{toast("وسام جديد: "+nm);confetti()},900)}})}
function hud(){const x=S.xp||0,l=lvlOf(x),g=S.goal||100,td=(S.days||{})[today()]||0,st=streak();
 $("hud").innerHTML=`<span>${I("flame")}${st}</span><span>${I("star")}${esc(x)}</span><span>المستوى ${l}</span>`;
 if(!$("ring"))return;$("ring").style.setProperty("--p",Math.min(100,td/g*100));$("gNum").textContent=td;$("gOf").textContent="/"+g+" نقطة اليوم";
 $("lvlName").textContent="المستوى "+l+": "+TITLES[Math.min(TITLES.length-1,l-1)];
 const a=lvlXP(l),b=lvlXP(l+1);$("xpFill").style.width=((x-a)/(b-a)*100)+"%";$("xpTxt").textContent=(b-x)+" نقطة للمستوى التالي";
 $("greet").textContent=st?`أيام متتالية: ${st}`:"لا توجد أيام متتالية بعد";
 $("rushBest").textContent=S.rush?"أفضل نتيجة: "+S.rush:"";
 const cd=curDay();$("tDay").textContent=cd;$("tTitle").textContent=planDay(cd).h;
 $("badges").innerHTML=BADGES.map(([id,ic,nm])=>`<div class="${(S.badges||[]).includes(id)?"got":""}"><b>${I(ic)}</b>${nm}</div>`).join("")}
document.addEventListener("click",e=>{const b=e.target.closest("[data-to]");if(b)location.hash=b.dataset.to});
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{if(b.dataset.m){$("mode").value=b.dataset.m;location.hash="talk";conv=[];turn()}else location.hash=b.dataset.go});

/* extra grammar for sessions */
const GR=[...MCQ,["We ___ a meeting every Monday.",["have","are having","had","having"],0],["She asked me where I ___.",["work","worked","am working","works"],1],["This is the ___ lesson I've ever taught.",["good","better","best","well"],2],["I'm interested ___ teaching abroad.",["on","in","at","for"],1],["He's been teaching ___ 2015.",["for","since","from","ago"],1],["Students should ___ their phones off.",["turn","to turn","turning","turned"],0],["Could you tell me what time it ___?",["is","does","be","was it"],0],["I wish I ___ more confident.",["am","were","will be","be"],1],["The report ___ by the principal yesterday.",["wrote","was written","has written","is writing"],1],["Despite ___ tired, she finished the lesson.",["be","she was","being","to be"],2]];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
function pickWord(){const t=dayNum(today()),src=POOL||V.filter(introduced),sc=src.map(v=>{const c=S.cards[v[1]];return[v,(!c?2:c.due<=t?3:0)+(c?(4-c.b)*.5:1)+Math.random()*2]});sc.sort((a,b)=>b[1]-a[1]);return pick(sc.slice(0,8))[0]}
function others(v,k,n){return shuf(V.filter(x=>x[k]!==v[k]&&(x[0]===v[0]||Math.random()<.3))).slice(0,n).map(x=>x[k])}
function acc(t){const a=(S.acc||{})[t];return a&&a.n?a.c/a.n:.6}
function mkItem(type){if(type==="sound"||type==="tense")return LX.item(type);const lv=lvlOf(S.xp),maxW=Math.min(12,6+lv);
 if(type==="meaning"){const v=pickWord();return{type,v,q:v[1],en:1,say:v[1],hint:"ما معنى هذه الكلمة؟",opts:shuf([v[2],...others(v,2,3)]),a:v[2]}}
 if(type==="reverse"){const v=pickWord();return{type,v,q:v[2],hint:"اختر الكلمة الإنجليزية",opts:shuf([v[1],...others(v,1,3)]),a:v[1],en:0,oen:1}}
 if(type==="gap"){const c=V.filter(v=>v[3].toLowerCase().includes(v[1].split(" (")[0].toLowerCase()));const v=pick(c),w=v[1].split(" (")[0];
  return{type,v,q:v[3].replace(new RegExp(w,"i"),"_____"),en:1,hint:"أكمل الجملة",opts:shuf([w,...shuf(c.filter(x=>x!==v)).slice(0,3).map(x=>x[1].split(" (")[0])]),a:w,oen:1,say:v[3]}}
 if(type==="grammar"){const g=pick(GR);return{type,q:g[0],en:1,hint:"اختر الإجابة الصحيحة",opts:shuf(g[1]),a:g[1][g[2]],oen:1}}
 const pool=SENT.filter(s=>{const n=s.split(" ").length;return n>=4&&n<=maxW});
 if(type==="listen"){const s=pick(pool),n=s.split(" ").length,o=shuf(pool.filter(x=>x!==s&&Math.abs(x.split(" ").length-n)<=3)).slice(0,3);return{type,s,hint:"استمع واختر ما سمعته",opts:shuf([s,...o]),a:s,oen:1,say:s,listen:1}}
 if(type==="order"){const s=pick(pool);return{type,s,hint:"رتّب الكلمات لتكوّن الجملة",a:s,words:shuf(s.split(" ")),say:s}}
 if(type==="speak"){const s=pick(pool.filter(x=>x.split(" ").length<=8));return{type,s,hint:"اضغط الميكروفون وقل الجملة بصوت واضح",a:s,say:s}}}
function buildSession(){const types=["meaning","reverse","gap","grammar","listen","order"].concat(window.LX?["sound","tense"]:[],dict?["speak"]:[]);const out=[];let last="";
 for(let i=0;i<10;i++){const w=types.map(t=>t===last?0:1+(1-acc(t))*2.5);let r=Math.random()*w.reduce((a,b)=>a+b,0),k=0;while(r>w[k]){r-=w[k];k++}last=types[k];out.push(mkItem(last))}return out}
let G=null;
function startSession(ws){POOL=Array.isArray(ws)&&ws.length>=4?ws:null;const its=buildSession();POOL=null;G={items:its,i:0,ok:0,combo:0,best:0,xp:0,wrong:0,kind:"s"};location.hash="game";showItem()}
$("goSession").onclick=startSession;
$("gQuit").onclick=()=>{clearInterval(G&&G.tm);G=null;location.hash="play"};
function opts(it){return `<div class="opts">${it.opts.map((o,i)=>`<button data-k="${i}" class="${it.oen?"en":""}">${esc(o)}</button>`).join("")}</div>`}
function showItem(){const it=G.items[G.i];$("gFb").className="gfb";$("gProg").style.width=(G.i/G.items.length*100)+"%";$("gCombo").textContent=G.combo>=2?"×"+G.combo:"";
 let h=`<p class="mut">${it.hint}</p>`;
 if(it.listen)h+=`<div class="row" style="margin:14px 0"><button id="rp" class="big" style="width:auto;padding:18px 26px;margin:0">${I("vol")}</button><button id="rs" class="ghost" aria-label="أبطأ">${I("slow")}</button></div>`+opts(it);
 else if(it.type==="order")h+=`<div class="row" style="margin-bottom:10px"><button class="spk" data-say="${esc(it.s)}" aria-label="استمع">${I("vol")}</button></div><div class="chips ansl" id="ansl"></div><div class="chips" id="pool">${it.words.map((w,i)=>`<button data-w="${i}">${esc(w)}</button>`).join("")}</div><button id="ordOk" class="acc" style="margin-top:14px;width:100%">تحقّق</button>`;
 else if(it.type==="speak")h+=`<p class="gq en">${esc(it.s)} <button class="spk" data-say="${esc(it.s)}" aria-label="استمع">${I("vol")}</button></p><div class="row"><button id="sMic" class="big" style="width:auto;margin:0;padding:16px 28px">${I("mic")}تحدّث</button><button id="sSkip" class="ghost">لا أستطيع الآن</button></div><p id="heard" class="en mut" style="margin-top:12px"></p>`;
 else h+=`<p class="gq ${it.en?"en":"ar"}">${esc(it.q)} ${it.say&&it.type==="meaning"?`<button class="spk" data-say="${esc(it.say)}" aria-label="استمع">${I("vol")}</button>`:""}</p>`+opts(it);
 $("gBody").innerHTML=h;$("gBody").classList.remove("pop","shake");
 if(it.listen){say(it.s);$("rp").onclick=()=>say(it.s);$("rs").onclick=()=>{try{const u=new SpeechSynthesisUtterance(it.s);u.lang="en-US";u.rate=.6;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}}
 if(it.type==="meaning")say(it.v[1]);
 if(it.type==="order"){const ans=[];const draw=()=>{$("ansl").innerHTML=ans.map((w,i)=>`<button data-a="${i}">${esc(it.words[w])}</button>`).join("");$("pool").querySelectorAll("[data-w]").forEach(b=>b.style.visibility=ans.includes(+b.dataset.w)?"hidden":"")};
  $("pool").onclick=e=>{const b=e.target.closest("[data-w]");if(b&&!ans.includes(+b.dataset.w)){ans.push(+b.dataset.w);draw()}};
  $("ansl").onclick=e=>{const b=e.target.closest("[data-a]");if(b){ans.splice(+b.dataset.a,1);draw()}};
  $("ordOk").onclick=()=>{if(!ans.length)return;const u=ans.map(i=>it.words[i]).join(" ");answer(u===it.s,it.s)}}
 if(it.type==="speak"){let heard="",sOn=false;const sUns=new Set();$("sSkip").onclick=()=>{G.i++;next()};
  $("sMic").onclick=()=>{if(!dict){answer(false,it.s);return}
   micT={partial:t=>{$("heard").textContent=heard+t},final:(t,x)=>{heard+=t+" ";unsureSet(t,x).forEach(w=>sUns.add(w));$("heard").textContent=heard},state:s=>{sOn=s==="listening";lab($("sMic"),sOn?"stop":"mic",sOn?"انتهيت":"تحدّث");if(s==="idle"&&heard){const a=it.s.split(" ").map(norm).filter(Boolean),u=heard.split(/\s+/).map(norm);const ok=a.filter(w=>u.includes(w)&&!sUns.has(w)).length/a.length,un=a.filter(w=>u.includes(w)&&sUns.has(w));answer(ok>=.7,it.s,Math.round(ok*100)+"% من الكلمات واضحة · سمعت: «"+heard.trim()+"»"+(un.length?" · كلمات غير مؤكدة: "+un.join(", "):""))}}};
   if(sOn){dict.stop().catch(()=>{});return}
   dict.start().catch(()=>{$("heard").textContent="لم أستطع تشغيل الميكروفون، اضغط «لا أستطيع الآن»."})}}}
$("gBody").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(!b||b.disabled||!G)return;const it=G.items[G.i];
 $("gBody").querySelectorAll("[data-k]").forEach(x=>{x.disabled=true;if(x.textContent===it.a)x.classList.add("r")});
 const ok=b.textContent===it.a;if(!ok)b.classList.add("w");answer(ok,it.a)});
function answer(ok,a,extra){const it=G.items[G.i];S.acc=S.acc||{};const r=S.acc[it.type]||{c:0,n:0};r.n++;if(ok)r.c++;if(r.n>30){r.c*=.9;r.n*=.9}S.acc[it.type]=r;
 if(it.v){const c=S.cards[it.v[1]];if(!ok)S.cards[it.v[1]]={b:0,due:dayNum(today())};else if(!c)S.cards[it.v[1]]={b:1,due:dayNum(today())+1}}
 tone(ok);
 if(ok){G.ok++;G.combo++;G.best=Math.max(G.best,G.combo);const p=10+Math.min(10,(G.combo-1)*2);G.xp+=p;$("gBody").classList.add("pop")}
 else{G.combo=0;G.wrong++;$("gBody").classList.add("shake");if(!it.retry&&G.items.length<16)G.items.push(Object.assign({},it,{retry:1}))}
 const f=$("gFb");f.className="gfb on "+(ok?"ok":"no");
 f.innerHTML=`<p>${ok?pick(PRAISE)+(G.combo>=3?" · صحيحة على التوالي: "+G.combo:""):"الإجابة الصحيحة:"}</p>${ok?"":`<p class="en" style="font-weight:600">${esc(a)}</p>`}${extra?`<p style="font-weight:400;font-size:15px">${esc(extra)}</p>`:""}<button id="gNext">متابعة</button>`;
 if(!ok&&it.say)say(it.say);if(ok&&it.type==="order")say(it.s);
 $("gNext").onclick=()=>{G.i++;next()};$("gNext").focus();save()}
function next(){if(G.i<G.items.length){showItem();return}
 const perfect=G.wrong===0,bonus=30+(perfect?20:0);G.xp+=bonus;S.sessions=(S.sessions||0)+1;if(perfect)S.perfect=1;
 $("gProg").style.width="100%";$("gCombo").textContent="";$("gFb").className="gfb";
 const n=G.items.length;$("gBody").innerHTML=`<div class="gfin">${I(perfect?"cup":"done")}<h2>${perfect?"جلسة بلا أخطاء":"أنهيت الجلسة"}</h2>
 <div class="stats"><div>النقاط<b>+${G.xp}</b></div><div>الدقة<b>${Math.round(G.ok/n*100)}%</b></div><div>أطول سلسلة<b>${G.best}</b></div></div>
 <p class="mut">${G.wrong?"عادت إليك الأسئلة التي أخطأت فيها في الجلسة نفسها، وأُضيفت كلماتها إلى مراجعة اليوم.":"لم تخطئ في أي سؤال."}</p>
 <div class="row" style="justify-content:center"><button id="again2" class="acc">جلسة أخرى</button><button id="home2" class="ghost">الرئيسية</button></div></div>`;
 confetti();const x=G.xp;G=null;addXP(x,"");$("again2").onclick=startSession;$("home2").onclick=()=>location.hash="play"}

/* word rush */
function startRush(){G={kind:"r",sc:0,combo:0,t:60};location.hash="game";$("gFb").className="gfb";rushQ();
 G.tm=setInterval(()=>{if(!G)return;G.t--;$("gProg").style.width=(G.t/60*100)+"%";if(G.t<=0){clearInterval(G.tm);rushEnd()}},1000)}
function rushQ(){const v=pick(V),it={v,a:v[2],opts:shuf([v[2],...others(v,2,3)])};G.cur=it;$("gCombo").textContent=G.combo>=3?"×"+G.combo:"";
 $("gBody").innerHTML=`<p class="mut">${G.sc?`إجابات صحيحة: ${G.sc}`:"لا إجابات صحيحة بعد"} · ${G.t} ثانية</p><p class="gq en">${esc(v[1])}</p>`+opts(it);
 $("gBody").querySelectorAll("[data-k]").forEach(b=>b.onclick=e=>{e.stopPropagation();if(!G)return;const ok=b.textContent===it.a;tone(ok);
  if(ok){G.sc++;G.combo++}else{G.combo=0;G.t=Math.max(1,G.t-3);S.cards[v[1]]={b:0,due:dayNum(today())}}
  b.classList.add(ok?"r":"w");setTimeout(()=>G&&G.t>0&&rushQ(),ok?250:700)})}
function rushEnd(){const sc=G.sc,best=S.rush||0;if(sc>best)S.rush=sc;G=null;$("gProg").style.width="0";
 $("gBody").innerHTML=`<div class="gfin">${I("zap")}<h2>${sc?`كلمات صحيحة في دقيقة: ${sc}`:"لا توجد كلمات صحيحة هذه المرة"}</h2><p class="mut">${sc>best?"رقم قياسي جديد":"أفضل نتيجة لك: "+best}</p><div class="row" style="justify-content:center"><button id="r2" class="acc">مرة أخرى</button><button id="h2" class="ghost">الرئيسية</button></div></div>`;
 if(sc>best)confetti();addXP(sc*5,"سباق الكلمات");$("r2").onclick=startRush;$("h2").onclick=()=>location.hash="play"}
$("goRush").onclick=startRush;

/* ===== voice call ===== */
const PEOPLE=[
{id:"maha",f:1,n:"Maha",ar:"مها",i:"M",c:"#0b5563",role:"زميلة بريطانية ودودة",p:"Maha, a warm, cheerful British-Arab teacher in her thirties, born and raised in London, who works at an international school in London. You love chatting, you are curious about the learner's life and culture, and you laugh easily."},
{id:"james",n:"James",ar:"جيمس",i:"J",c:"#7a3fb0",role:"مدير مدرسة يُجري المقابلات",p:"James, a calm, professional British school principal in his fifties. You are polite and encouraging but you ask probing follow-up questions like a real interviewer."},
{id:"emma",f:1,n:"Emma",ar:"إيما",i:"E",c:"#c2410c",role:"صديقة أمريكية للمحادثة اليومية",p:"Emma, a friendly, relaxed American in her twenties. You speak casually with everyday expressions and keep things fun and light."},
{id:"omar",n:"Omar",ar:"عمر",i:"O",c:"#1f7a4f",role:"مسؤول توظيف في شركة دولية",p:"Omar, an HR recruiter at an international company in Dubai who grew up in Canada. You are friendly, direct and businesslike."}];
const TOPICS=[["chat","دردشة عامة: تعارف وحياة يومية","a relaxed getting-to-know-you chat about everyday life, hobbies, family, food and plans"],["work","الحياة في العمل","everyday work life: colleagues, schedules, problems at work, meetings and plans"],["interview","مقابلة عمل عامة","a realistic job interview for a professional role, one question at a time with follow-ups"],["teach","مقابلة: معلّم تربية إسلامية","a realistic job interview for an Islamic Education teacher at an international school where lessons are in English, including classroom scenarios and explaining Islamic concepts simply"],["travel","السفر والمواقف اليومية","travel and daily situations: airport, hotel, restaurant, asking for directions, small problems"],["opinion","نقاش وآراء","friendly debate about everyday topics such as technology, education and social media, asking for the learner's opinion and reasons"]];
$("who").innerHTML=PEOPLE.map(p=>`<option value="${p.id}">${p.ar} · ${p.role}</option>`).join("");
$("topic").innerHTML=TOPICS.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join("");
const P=()=>PEOPLE.find(p=>p.id===$("who").value),T=()=>TOPICS.find(t=>t[0]===$("topic").value);
function showWho(){const p=P();$("ava").style.setProperty("--c",p.c);$("avaI").textContent=p.i;$("whoName").textContent=p.ar+" ("+p.n+")";$("whoRole").textContent=p.role}
$("who").onchange=()=>{showWho();fillVoice()};showWho();setTimeout(fillVoice,600);
$("voice").onchange=()=>{S.voice=S.voice||{};S.voice[P().id]=$("voice").value;save()};
$("vTest").onclick=()=>speakAs("Hi Hussein, I'm "+P().n+". Is my voice okay for you?");
let CL=[],inCall=false,busy=false,heard="",micOn=false;
function cstate(t,cls){$("cState").textContent=t;$("ava").className="ava"+(cls?" "+cls:"")}
function drawLog(){$("cLog").innerHTML=CL.map(m=>m.r==="ai"?`<div class="msg ai"><b>${esc(P().ar)}</b><div class="en">${esc(m.t)}</div><button class="spk" data-say="${esc(m.t)}" aria-label="استمع">${I("vol")}</button></div>`:
 `<div class="msg me"><div class="en">${esc(m.t)}</div>${m.fixed||m.note?`<div class="fix" style="color:#e6f4f6">${esc(m.note||"")}${m.fixed?`<div class="en" style="background:rgba(255,255,255,.15);border-radius:8px;padding:6px 8px;margin-top:4px;color:#fff">${esc(m.fixed)}</div>`:""}</div>`:m.ok?`<div class="fix" style="color:#e6f4f6">${I("ok")}${esc(m.ok)}</div>`:""}</div>`).join("");$("cLog").scrollTop=1e6}
const FEM=/female|woman|samantha|karen|serena|moira|tessa|victoria|fiona|zira|libby|sonia|jenny|aria|hazel|susan|kate|amy|joanna|salli|kendra|kimberly|allison|natasha|clara|michelle|martha|catherine|shelley|sandy|flo|grandma|ava|emma|olivia|maisie|mia/i;
const MAL=/\bmale|daniel|alex\b|fred|oliver|george|ryan|guy|david|mark|james|thomas|arthur|rishi|aaron|tom\b|brian|matthew|joey|justin|eddy|reed|rocko|grandpa|ralph|albert|gordon|lee\b/i;
let VOX=[];function loadVox(){try{VOX=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang))}catch(e){VOX=[]}}
try{loadVox();speechSynthesis.onvoiceschanged=()=>{loadVox();fillVoice()}}catch(e){}
const gOf=v=>FEM.test(v.name)?"f":MAL.test(v.name)?"m":"";
function bestDev(f){const w=f?"f":"m",l=VOX.filter(v=>gOf(v)===w);return (l.find(v=>/en-GB/i.test(v.lang))||l.find(v=>/en-US/i.test(v.lang))||l[0]||null)}
function voiceKey(p){S.voice=S.voice||{};if(S.voice[p.id]&&S.voice[p.id].startsWith("d:"))return S.voice[p.id];const d=bestDev(p.f);return d?"d:"+d.name:"d:"}
function fillVoice(){if(!$("voice"))return;const p=P(),k=voiceKey(p),w=p.f?"f":"m";
 const all=[...VOX].sort((a,b)=>(gOf(b)===w)-(gOf(a)===w)).map(v=>[`d:${v.name}`,v.name.replace(/Microsoft |Google |\(.*?\)/g,"").trim()+" · "+v.lang+(gOf(v)==="f"?" (امرأة)":gOf(v)==="m"?" (رجل)":"")]);
 if(!all.length)all.push(["d:","الصوت الافتراضي للجهاز"]);
 $("voice").innerHTML=all.map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join("");$("voice").value=all.some(a=>a[0]===k)?k:all[0][0]}
function stopAll(){try{speechSynthesis.cancel()}catch(e){}}
let spkId=0;
async function speakAs(t,pp){if(!t||micOn||rOn)return;const my=++spkId,p=pp||P(),k=voiceKey(p),rate=$("slow").checked?.8:1;stopAll();
 cstate(p.ar+(p.f?" تتحدث...":" يتحدث..."),"speak");
 await new Promise(res=>{try{const u=new SpeechSynthesisUtterance(t),v=VOX.find(x=>x.name===k.slice(2));u.lang=v?v.lang:"en-GB";if(v)u.voice=v;else u.pitch=p.f?1.25:.85;u.rate=rate*.95;
  let done=false;const fin=()=>{if(!done){done=true;clearInterval(iv);res()}};u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);
  const iv=setInterval(()=>{if(!speechSynthesis.speaking&&!speechSynthesis.pending)fin()},400);setTimeout(fin,t.length*150+3000)}catch(e){res()}});
 if(my===spkId&&!micOn)cstate("دورك: اضغط الميكروفون وتحدّث","")}
async function aiTurn(){if(!sample){cstate("المكالمة تحتاج مفتاح الذكاء الاصطناعي، أضفه من "+WHERE,"");return}
 busy=true;$("talkBtn").disabled=true;cstate(P().ar+(P().f?" تفكّر...":" يفكّر..."),"think");
 const p=P(),t=T(),tr=CL.map(m=>(m.r==="ai"?p.n+": ":"Learner: ")+m.t).join("\n");
 try{const r=await sample.json(`You are on a VOICE call, speaking English with a learner. You are ${p.p}
Conversation topic: ${t[2]}.
The learner is an adult Arabic speaker with a good level who wants to sound professional and fluent; he hopes to teach Islamic Education in English. His words come from speech-to-text, so ignore punctuation and capital letters, and if a word looks misheard, guess what he meant.
Speak like a real person on a phone call: natural, warm, short (1-3 sentences, under 45 words), contractions, no lists, no emojis, no stage directions. React to what he said, share a little about yourself sometimes, and usually end with one question. This practice call must last at least 5 minutes (${Math.floor(callSecs()/60)} min so far). Never wrap up, say goodbye or end the call; when a topic runs dry, move naturally to a related new question or a short story about yourself. Never correct him inside your spoken reply; corrections go in separate fields.
Transcript so far:
${tr||"(the call just connected: greet him by name, Hussein, introduce yourself in one line and ask your first question)"}
Return ONLY JSON: {"reply": what you say next, "fixed": if his LAST line had grammar or word-choice mistakes or sounded unnatural, the corrected natural version, otherwise "", "note_ar": if fixed is not empty, a very short explanation in Arabic quoting the English words, otherwise "", "ok_ar": if his last line was good, a 2-4 word Arabic praise, otherwise ""}`,{modelTier:"quick",cache:false});
  const last=CL[CL.length-1];if(last&&last.r==="me"){last.fixed=r.fixed||"";last.note=r.note_ar||"";last.ok=r.ok_ar||""}
  CL.push({r:"ai",t:r.reply||""});drawLog();busy=false;$("talkBtn").disabled=false;await speakAs(r.reply);
 }catch(e){busy=false;$("talkBtn").disabled=false;cstate(aiErr(e,"انقطع الاتصال، حاول مرة أخرى"),"")}}
function userSays(t){t=t.trim();if(!t||busy)return;CL.push({r:"me",t});drawLog();S.chats=(S.chats||0)+1;addXP(8+Math.min(12,t.split(/\s+/).length));aiTurn()}
$("callGo").onclick=()=>{CL=[];inCall=true;$("cSum").className="fb";startTimer();["talkBtn","callEnd"].forEach(x=>$(x).classList.remove("hide"));$("callGo").classList.add("hide");if(!dict){$("talkBtn").classList.add("hide");$("callHelp").textContent="الميكروفون غير متاح في هذا المتصفح (يعمل في Chrome و Edge و Safari). اكتب ردك في الأسفل، وسيرد عليك بصوت مسموع."}
 $("who").disabled=$("topic").disabled=true;tone(true);aiTurn()};
$("talkBtn").onclick=()=>{if(!dict||busy)return;
 if(micOn){dict.stop().catch(()=>{});return}
 try{speechSynthesis.cancel()}catch(e){}
 heard="";$("live").textContent="";
 micT={partial:t=>{$("live").textContent=heard+t},final:t=>{heard+=t+" ";$("live").textContent=heard},
  state:s=>{micOn=s==="listening";$("talkBtn").classList.toggle("on",micOn);lab($("talkBtn"),micOn?"stop":"mic");
   if(micOn)cstate("أسمعك... اضغط زر الإيقاف عندما تنتهي","listen");else{const h=heard.trim()||$("live").textContent.trim();$("live").textContent="";heard="";if(h)userSays(h);else if(!busy)cstate("لم أسمعك. اضغط الميكروفون وحاول مرة أخرى","")}}};
 dict.start().catch(e=>{cstate(e&&e.code==="not_granted"?"اسمح بالميكروفون، أو اكتب ردك في الأسفل":"تعذّر تشغيل الميكروفون","")})};
$("cTxtGo").onclick=()=>{if(!inCall){$("callGo").click();return}userSays($("cTxt").value);$("cTxt").value=""};
$("cTxt").onkeydown=e=>{if(e.key==="Enter")$("cTxtGo").click()};
const CALLMIN=300;let cT0=0,cIv=null,endArm=0,got5=false;
const mmss=x=>String(Math.floor(x/60)).padStart(2,"0")+":"+String(x%60).padStart(2,"0");
function callSecs(){return cT0?Math.floor((Date.now()-cT0)/1000):0}
function startTimer(){cT0=Date.now();got5=false;endArm=0;$("cTimer").classList.remove("hide","done");clearInterval(cIv);
 cIv=setInterval(()=>{const x=callSecs();$("cTimer").textContent=mmss(x)+(x<CALLMIN?" / 05:00":"");
  if(x>=CALLMIN&&!got5){got5=true;$("cTimer").classList.add("done");toast("أكملت 5 دقائق مع "+P().ar+". يمكنك أن تواصل");addXP(40);confetti()}},1000)}
$("callEnd").onclick=async()=>{const left=CALLMIN-callSecs();
 if(inCall&&left>0&&Date.now()-endArm>5000){endArm=Date.now();cstate("باقي "+mmss(left)+" من 5 دقائق. واصل، أو اضغط زر الإنهاء مرة ثانية","");return}
 clearInterval(cIv);inCall=false;try{speechSynthesis.cancel()}catch(e){}if(micOn)dict.stop().catch(()=>{});
 ["talkBtn","callEnd"].forEach(x=>$(x).classList.add("hide"));$("callGo").classList.remove("hide");lab($("callGo"),"phone","مكالمة جديدة");$("who").disabled=$("topic").disabled=false;cstate("انتهت المكالمة","");
 const mine=CL.filter(m=>m.r==="me");if(mine.length<2||!sample)return;const f=$("cSum");f.className="fb on";f.textContent="جارٍ تجهيز ملخّص مكالمتك...";
 try{const r=await sample.json(`Here is a voice-call practice transcript between an English coach character and an Arabic-speaking learner (speech-to-text, ignore punctuation).
${CL.map(m=>(m.r==="ai"?"Coach: ":"Learner: ")+m.t).join("\n")}
Return ONLY JSON: {"score": integer 1-10 for the learner's English in this call, "level": CEFR estimate, "good_ar": one sentence in Arabic on what he did well, "fixes": up to 5 of his most important mistakes as [{"wrong": his words, "right": natural correction}], "phrases": 3 useful natural English phrases he could have used in this conversation, "next_ar": one short Arabic tip for the next call}`,{modelTier:"default"});
  f.innerHTML=`<span class="score">${esc(r.score)}/10</span> <span class="mut en" style="display:inline">${esc(r.level||"")}</span><p>${esc(r.good_ar||"")}</p>
  ${(r.fixes||[]).length?`<h3>صحّح هذه</h3>`+r.fixes.map(x=>`<div class="en"><s class="tNo">${esc(x.wrong)}</s><br>${esc(x.right)} <button class="spk" data-say="${esc(x.right)}" aria-label="استمع">${I("vol")}</button></div>`).join(""):""}
  <h3>عبارات تستخدمها المرة القادمة</h3>${(r.phrases||[]).map(x=>`<div class="en">${esc(x)} <button class="spk" data-say="${esc(x)}" aria-label="استمع">${I("vol")}</button></div>`).join("")}
  <p>${esc(r.next_ar||"")}</p>`;
  S.calls=(S.calls||0)+1;S.scores.push({d:today(),s:+r.score||0,q:-1});save();addXP(30+(+r.score||0)*3,"مكالمة");
 }catch(e){f.textContent="تعذّر تجهيز الملخّص."}};

/* ===== read aloud ===== */
const STORIES=[
["B1","My First Day at School","Ahmed woke up early on his first day at the new school. He was a little nervous, but he was also excited. When he arrived, the principal welcomed him with a big smile and showed him his classroom. The students were curious about their new teacher. Ahmed introduced himself and asked each student to say their name and one thing they liked. By the end of the day, he knew everyone's name, and he felt that he had made the right decision."],
["B1","The Honest Girl","A long time ago in Madinah, a mother asked her daughter to mix water with the milk they were going to sell. The girl refused and said that the leader had told people not to do this. Her mother answered that the leader could not see them. The girl replied, \"The leader cannot see us, but Allah can.\" The leader, Umar, was walking past and heard her words. He was so impressed by her honesty that he later chose her as a wife for his son."],
["B2","The Job Interview","Hussein sat in the waiting room and went over his notes one last time. When his name was called, he took a deep breath and walked in confidently. The interviewer asked him why he wanted to teach Islamic Education in English. He explained that he wanted to help young people understand their faith in a language they use every day. He gave a clear example from his experience and answered each follow-up question calmly. As he left, the interviewer shook his hand and said they would be in touch very soon."],
["B2","A Meeting with a Parent","Mrs Johnson came to school because she was worried about her son, Adam. He had stopped doing his homework and seemed unhappy in class. The teacher listened carefully and thanked her for coming. He explained that Adam was a kind and intelligent boy, but that he needed more encouragement. Together they agreed on a simple plan: the teacher would send a short message every Thursday, and Adam's mother would check his homework each evening. Two weeks later, Adam's grades had already started to improve."],
["B2","Ramadan in London","Ramadan in London can be very different from Ramadan at home. In summer, the days are long, so people may fast for more than seventeen hours. Many mosques organise free iftar meals, and they often invite neighbours of other faiths to join them. Some schools also give Muslim students a quiet room where they can rest or pray. For many families, the month is a chance to build friendships, share food, and explain the meaning of fasting to people who are curious about it."],
["C1","Learning a Language as an Adult","Many adults believe they are too old to become fluent in a new language, but research suggests otherwise. Although children often develop a more natural accent, adults usually learn grammar and vocabulary faster because they can use strategies and make connections. The real secret is consistent practice. Short daily sessions, especially ones that involve speaking and listening, are far more effective than occasional long ones. Most importantly, successful learners are not afraid of making mistakes; they see every error as a step forward."]];
let SL=STORIES.map(x=>({lv:x[0],t:x[1],x:x[2]}));
const toks=x=>x.split(/\s+/).filter(Boolean);
let RW=[],RK=[],RS=[],rHeard="",rOn=false,rH=[];
const rk=w=>w.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9']/g,"");
function lev(a,b){if(Math.abs(a.length-b.length)>1)return 9;const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
const NUM={one:"1",two:"2",three:"3",four:"4",five:"5",six:"6",seven:"7",eight:"8",nine:"9",ten:"10",seventeen:"17"};
function same(w,h){if(!w||!h)return false;const a=w.replace(/'/g,""),b=h.replace(/'/g,"");if(a===b)return true;if(NUM[w]===h||NUM[h]===w)return true;
 if(w.includes("'")&&h===w.split("'")[0])return true;if(a.replace(/s$/,"")===b.replace(/s$/,"")&&a.length>3)return true;return a.length>=5&&lev(a,b)<=1}
/* stricter pronunciation check: unsure words (yellow) + single-word test */
const FILL=/^(um+|uh+|ah+|er+|hmm+)$/;
function htoks(text,u){return toks(text).map(rk).filter(h=>h&&!FILL.test(h)).map(h=>({h,u:!!(u&&u.has(h))}))}
function unsureSet(top,x){const s=new Set();if(!x)return s;const T=toks(top).map(rk).filter(Boolean);
 if(x.conf>0&&x.conf<.6)T.forEach(h=>{if(h.length>=4)s.add(h)});
 (x.alts||[]).slice(1).map(a=>toks(a).map(rk).filter(Boolean)).filter(a=>a.length&&Math.abs(a.length-T.length)<=2).forEach(a=>{const A=new Set(a);T.forEach(h=>{if(h.length>=4&&!A.has(h))s.add(h)})});return s}
let WT={w:"",ok:0},wtOn=false;
function wordTest(word){word=String(word).replace(/[^A-Za-z0-9'’-]/g,"");if(!word)return;if(WT.w!==word)WT={w:word,ok:0};
 let P=$("wtP");if(!P){P=document.createElement("div");P.id="wtP";document.body.appendChild(P)}
 P.innerHTML=`<div class="row" style="justify-content:space-between"><b>اختبار الكلمة وحدها</b><button class="ghost" id="wtX" aria-label="إغلاق">${I("x")}</button></div>
 <div class="w"></div><p class="mut" style="margin:4px 0 8px;font-size:14px">بدون جملة حولها لا يستطيع التطبيق تخمين الكلمة، لذلك هذا اختبار أدق لنطقك.</p>
 <div class="row" style="justify-content:center;gap:10px"><button class="ghost" id="wtS">${I("vol")}استمع</button><button class="acc" id="wtM">${I("mic")}انطقها</button></div><div class="res" id="wtR"></div>`;
 P.querySelector(".w").textContent=word;
 $("wtX").onclick=()=>{try{if(dict)dict.stop().catch(()=>{})}catch(e){}P.remove()};
 $("wtS").onclick=()=>say(word);
 $("wtM").onclick=()=>{const R=$("wtR");if(!dict){R.textContent="الميكروفون غير متاح في هذا المتصفح.";return}
  if(wtOn){dict.stop().catch(()=>{});return}
  try{stopAll(1)}catch(e){}
  let got="",info=null,live="",done=false;R.textContent="انطق الكلمة مرة واحدة بوضوح...";
  const judge=()=>{if(done)return;done=true;const heard=(got||live).trim();
   if(!heard){R.textContent="لم أسمع شيئًا. اضغط «انطقها» وقل الكلمة.";return}
   const H=toks(heard).map(rk).filter(h=>h&&!FILL.test(h)),t=rk(word),hit=H.join("")===t||(H.length<=2&&H.includes(t));
   const conf=info&&info.conf>0?Math.round(info.conf*100):0,alts=info?[...new Set((info.alts||[]).slice(1).filter(a=>rk(a.replace(/\s+/g,""))!==rk(heard.replace(/\s+/g,""))))].slice(0,3):[];
   const unsure=hit&&info&&((conf&&conf<70)||alts.length&&!alts.every(a=>toks(a).map(rk).includes(t)));
   const q=x=>`«<span class="en">${esc(x)}</span>»`;
   let m;if(hit&&!unsure){WT.ok++;m=`سمعت ${q(heard)}${conf?` (ثقة ${conf}%)`:""}. نطق واضح.${WT.ok>=2?` محاولات ناجحة متتالية: ${WT.ok}`:" انطقها مرة أخرى للتأكيد."}`}
   else if(hit){WT.ok=0;m=`سمعت ${q(heard)} لكن بغير تأكد${conf?` (ثقة ${conf}%)`:""}${alts.length?`، وربما تكون: ${alts.map(q).join("، ")}`:""}. استمع إليها ثم انطقها أبطأ.`}
   else{WT.ok=0;m=`سمعت ${q(heard)} لا ${q(word)}. استمع إليها وقلّد النطق ثم حاول مرة أخرى.`}
   R.innerHTML=m};
  micT={partial:t=>{live=t;if(t)R.innerHTML=`<span class="en">${esc(t)}</span>`},
   final:(t,x)=>{got+=" "+t;info=x||null;dict.stop().catch(()=>{})},
   state:st=>{wtOn=st==="listening";const b=$("wtM");if(b)lab(b,wtOn?"stop":"mic",wtOn?"إيقاف":"انطقها");if(st==="idle")judge()}};
  dict.start().catch(e=>{R.textContent=e&&e.code==="not_granted"?"اسمح باستخدام الميكروفون أولًا.":"تعذّر تشغيل الميكروفون."})};
 say(word)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-wt]");if(b){e.preventDefault();e.stopPropagation();wordTest(b.dataset.wt)}},true);
function fillStories(){$("story").innerHTML=SL.map((s,i)=>`<option value="${i}">${esc(s.lv)} · ${esc(s.t)}</option>`).join("")}
function loadStory(i){const s=SL[i];$("stTitle").textContent=s.t;RW=toks(s.x);RK=RW.map(rk);RS=RW.map(()=>"");rHeard="";rH=[];
 $("stText").innerHTML=RW.map((w,i)=>`<span data-w="${i}">${esc(w)}</span>`).join(" ");$("rFb").className="fb";$("rLive").textContent="";$("rState").textContent="اضغط الميكروفون وابدأ القراءة";paint(0)}
function align(H){const st=RW.map(()=>"");let p=0,miss=0;
 for(let k=0;k<H.length;k++){const h=H[k].h;if(p>=RW.length)break;let f=-1;
  for(let j=p;j<Math.min(RW.length,p+4);j++)if(same(RK[j],h)){f=j;break}
  if(f<0)for(let j=p+4;j<Math.min(RW.length-1,p+25);j++)if(same(RK[j],h)&&(k+1>=H.length||same(RK[j+1],H[k+1].h))){f=j;break}
  if(f>=0){for(let j=p;j<f;j++)st[j]="r";st[f]=H[k].u?"y":"g";p=f+1;miss=0}else{miss++;if(miss>=2){st[p]="r";p++;miss=0}}}
 return{st,p}}
function paint(p){$("stText").querySelectorAll("span").forEach((s,i)=>{s.className=(RS[i]||"")+(i===p&&rOn?" cur":"")})}
function rUpdate(partial){const a=align(rH.concat(htoks(partial||"")));RS=a.st;paint(a.p);$("rLive").textContent=partial||"";
 const g=RS.filter(x=>x==="g").length,y=RS.filter(x=>x==="y").length;if(rOn)$("rState").textContent=`أسمعك... ${g} من ${RW.length} كلمة صحيحة${y?` · غير مؤكدة: ${y}`:""}`;return a.p}
$("story").onchange=()=>loadStory(+$("story").value);
$("stText").onclick=e=>{const s=e.target.closest("[data-w]");if(s&&!rOn)say(RW[+s.dataset.w].replace(/[^A-Za-z0-9'’ -]/g,""))};
$("rAgain").onclick=()=>{if(rOn)dict.stop().catch(()=>{});loadStory(+$("story").value)};
$("rMic").onclick=()=>{if(!dict){$("rState").textContent="الميكروفون غير متاح في هذا المتصفح. افتح الموقع في Chrome أو Edge أو Safari.";return}
 if(rOn){dict.stop().catch(()=>{});return}stopAll();
 micT={partial:t=>rUpdate(t),final:(t,x)=>{rHeard+=" "+t;rH.push(...htoks(t,unsureSet(t,x)));const p=rUpdate("");if(p>=RW.length)dict.stop().catch(()=>{})},
  state:s=>{rOn=s==="listening";$("rMic").classList.toggle("on",rOn);lab($("rMic"),rOn?"stop":"mic");if(!rOn){rUpdate("");$("rState").textContent=rHeard.trim()?"توقفت. اضغط الميكروفون لتكمل، أو «انتهيت» للتقييم":"اضغط الميكروفون وابدأ القراءة"}}};
 dict.start().catch(e=>{$("rState").textContent=e&&e.code==="not_granted"?"اسمح بالميكروفون لتستخدم اختبار القراءة":"تعذّر تشغيل الميكروفون"})};
$("rDone").onclick=async()=>{if(rOn){await dict.stop().catch(()=>{})}const a=align(rH);RS=a.st;
 for(let j=a.p;j<RW.length;j++)RS[j]="r";paint(-1);
 const cl=w=>w.replace(/[^A-Za-z0-9'’-]/g,""),g=RS.filter(x=>x==="g").length,yl=RS.filter(x=>x==="y").length,n=RW.length,pc=Math.round(g/n*100),bad=[...new Set(RW.filter((w,i)=>RS[i]==="r").map(cl).filter(Boolean))],uns=[...new Set(RW.filter((w,i)=>RS[i]==="y").map(cl).filter(Boolean))],hard=[...new Set(RW.filter((w,i)=>RS[i]==="g"&&cl(w).length>=7).map(cl))].filter(w=>!uns.includes(w)).slice(0,12);
 if(!rHeard.trim()){$("rState").textContent="لم أسمع قراءة بعد. اضغط الميكروفون واقرأ القصة.";loadStory(+$("story").value);return}
 const f=$("rFb");f.className="fb on";
 const chips=(L,c)=>L.map(w=>`<button class="rw ${c}" data-wt="${esc(w)}">${esc(w)}</button>`).join("");
 f.innerHTML=`<span class="score">${pc}%</span> <span class="mut">${g} من ${n} كلمة صحيحة${yl?` · غير مؤكدة: ${yl}`:""}</span>
 <h3>ما سمعه التطبيق</h3><div class="heardBox en">${esc(rHeard.trim())}</div>
 <p class="warn">تنبيه: التعرّف على الصوت يخمّن الكلمة من الجملة، فقد يكتبها صحيحة مع أن نطقك غير دقيق. لذلك اختبر الكلمات المهمة وحدها: اضغط أي كلمة.</p>
 ${bad.length?`<h3>كلمات خاطئة أو متروكة</h3><div>${chips(bad.slice(0,20),"")}</div>`:"<p>لا توجد كلمات خاطئة.</p>"}
 ${uns.length?`<h3>كلمات غير مؤكدة</h3><div>${chips(uns.slice(0,20),"y")}</div>`:""}
 ${hard.length?`<h3>كلمات صعبة قرأتها صحيحة: اختبرها وحدها</h3><div>${chips(hard,"g2")}</div>`:""}<div id="mahaFb"><p class="mut">مها تكتب لك ملاحظاتها...</p></div>`;
 S.reads=(S.reads||[]);S.reads.push({d:today(),s:pc});S.reads=S.reads.slice(-60);save();addXP(20+Math.round(pc/4),"قراءة");if(pc>=95)confetti();
 const maha=PEOPLE[0];if(!sample){$("mahaFb").innerHTML="";return}
 try{const r=await sample.json(`You are Maha, a warm British-Arab English teacher. Your student Hussein (Arabic speaker, good level) just read this text aloud:
"""${SL[+$("story").value].x}"""
Speech recognition heard:
"""${rHeard.trim()}"""
Words marked wrong or skipped: ${bad.join(", ")||"none"}. Words the recogniser was unsure about: ${uns.join(", ")||"none"}. Accuracy ${pc}%. Note: speech recognition is imperfect, so treat a few red words as possible recognition errors, but repeated or similar mistakes are likely pronunciation problems typical of Arabic speakers (p/b, v/f, short vowels, silent letters, -ed endings, consonant clusters).
Return ONLY JSON: {"spoken": what you say to him out loud, 2-3 short warm sentences in simple English with one specific pronunciation tip, "tips_ar": 2-4 short Arabic tips, each naming the English word and how to say it (e.g. with a simple Arabic-letter guide), "focus": up to 5 English words to practise}`,{modelTier:"default"});
  $("mahaFb").innerHTML=`<h3>ملاحظات مها <button class="spk" data-say="${esc(r.spoken||"")}" aria-label="استمع">${I("vol")}</button></h3><div class="en">${esc(r.spoken||"")}</div><ul>${(r.tips_ar||[]).map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`;
  speakAs(r.spoken||"",maha);
 }catch(e){$("mahaFb").innerHTML=""}};
$("newStory").onclick=async()=>{if(!sample){$("rState").textContent="القصص الجديدة: "+NOAI;return}$("newStory").disabled=true;$("rState").textContent="مها تكتب لك قصة جديدة...";
 const lv=lvlOf(S.xp)<=2?"B1":lvlOf(S.xp)<=4?"B2":"C1";
 try{const r=await sample.json(`Write a new short story (90-130 words) for an adult Arabic speaker to read aloud for English pronunciation practice, level ${lv}. Topics can be work, teaching, school life, travel, everyday life, or a short story with a moral from Islamic tradition (respectful and accurate). Use natural sentences with a range of common sounds. Plain text, no quotes or dialogue marks, no line breaks. Return ONLY JSON: {"title": string, "text": string}`,{modelTier:"quick",cache:false});
  if(r&&r.text){SL.push({lv,t:r.title||"New story",x:r.text});fillStories();$("story").value=SL.length-1;loadStory(SL.length-1)}}catch(e){$("rState").textContent=aiErr(e,"تعذّر تجهيز قصة الآن.")}$("newStory").disabled=false};
fillStories();loadStory(0);

/* ===== back button ===== */
const HIST=[];let goingBack=false;
function backGo(){HIST.pop();const prev=HIST.pop()||"play";goingBack=true;location.hash=prev;if(location.hash.slice(1)===prev){goingBack=false;route()}}
$("backBtn").onclick=backGo;$("gBack").onclick=()=>{if(G&&G.kind==="s"&&G.i>0&&!$("gFb").classList.contains("on")){G.i--;showItem()}else backGo()};

/* ===== my words ===== */
GN.mine="كلماتي";
function syncMine(){(S.myWords||[]).forEach(w=>{if(!V.some(v=>v[1].toLowerCase()===w[0].toLowerCase()))V.push(["mine",w[0],w[1],w[2]||""])});
 if(!$("grp").querySelector('[value=mine]'))$("grp").insertAdjacentHTML("beforeend",'<option value="mine">كلماتي</option>')}
syncMine();

/* ===== dictionary ===== */
const isAr=t=>/[؀-ۿ]/.test(t);
function dRender(r,q){const words=r.entries||[];if(!words.length){$("dOut").innerHTML=`<p class="mut">لم أجد نتيجة لـ «${esc(q)}».</p>`;return}
 $("dOut").innerHTML=words.map((e,i)=>`<div class="dcard" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><div><span class="w en" style="display:inline">${esc(e.en)}</span> <button class="spk" data-say="${esc(e.en)}" aria-label="استمع">${I("vol")}</button></div><span class="pos">${esc(e.pos||"")}${e.ipa?` · <span class="en" style="display:inline">${esc(e.ipa)}</span>`:""}</span></div>
 <div class="ar2">${esc(e.ar||"")}</div>${e.say_ar?`<p class="mut" style="margin:0">النطق: ${esc(e.say_ar)}</p>`:""}
 ${(e.examples||[]).map(x=>`<div class="en" style="margin-top:8px">• ${esc(x)} <button class="spk" data-say="${esc(x)}" aria-label="استمع">${I("vol")}</button></div>`).join("")}
 ${e.note_ar?`<p style="margin:8px 0 0">${esc(e.note_ar)}</p>`:""}
 <div class="row" style="margin-top:10px"><button class="ghost" data-save="${i}">${I("star")}احفظها في بطاقاتي</button></div></div>`).join("");
 $("dOut").querySelectorAll("[data-save]").forEach(b=>b.onclick=()=>{const e=words[+b.dataset.save];S.myWords=S.myWords||[];
  if(!S.myWords.some(w=>w[0].toLowerCase()===e.en.toLowerCase())){S.myWords.push([e.en,e.ar||"",(e.examples||[])[0]||""]);syncMine();save();addXP(3)}
  lab(b,"ok","محفوظة في «كلماتي»");b.disabled=true})}
async function dSearch(q){q=(q||$("dq").value).trim();if(!q)return;$("dq").value=q;
 S.dHist=[q,...(S.dHist||[]).filter(x=>x!==q)].slice(0,12);save();drawDH();
 const loc=V.filter(v=>isAr(q)?v[2].includes(q):v[1].toLowerCase()===q.toLowerCase());
 if(loc.length)dRender({entries:loc.map(v=>({en:v[1],ar:v[2],examples:[v[3]].filter(Boolean)}))},q);
 if(!sample){if(!loc.length)$("dOut").innerHTML=`<p class="mut">لم أجدها في الكلمات المحفوظة. القاموس الكامل: ${NOAI}</p>`;return}
 if(!loc.length)$("dOut").innerHTML=`<p class="mut">جارٍ البحث...</p>`;$("dGo").disabled=true;
 try{const r=await sample.json(`You are an English-Arabic dictionary for an Arabic-speaking adult learning professional English. Query: "${q}" (${isAr(q)?"Arabic: give the best English equivalents":"English: explain it"}).
Return ONLY JSON: {"entries": [1-3 entries, most useful first, each {"en": English word or phrase, "pos": part of speech in Arabic (اسم/فعل/صفة/عبارة...), "ipa": IPA, "say_ar": pronunciation written in Arabic letters, "ar": Arabic meaning(s), short, "examples": 2 natural example sentences (work, school or daily life), "note_ar": optional short Arabic usage note or common mistake, or ""}]}. If the query is misspelled, use the intended word.`,{modelTier:"quick"});
  dRender(r,q)}catch(e){if(!loc.length)$("dOut").innerHTML=`<p class="mut">${esc(aiErr(e,"تعذّر البحث الآن، حاول مرة أخرى."))}</p>`}$("dGo").disabled=false}
function drawDH(){$("dHist").innerHTML=(S.dHist||[]).map(h=>`<button class="chip2" data-dh="${esc(h)}">${esc(h)}</button>`).join("")||`<span class="mut">لا يوجد بعد. الكلمات التي تبحث عنها تظهر هنا.</span>`}
$("dHist").onclick=e=>{const b=e.target.closest("[data-dh]");if(b)dSearch(b.dataset.dh)};
$("dGo").onclick=()=>dSearch();$("dq").onkeydown=e=>{if(e.key==="Enter")dSearch()};drawDH();

/* ===== levels ===== */
const LV=[["A2","أساسي","جمل يومية بسيطة، المضارع والماضي"],["B1","متوسط","تتحدث عن عملك وخبراتك بوضوح"],["B2","فوق المتوسط","تناقش، تقنع، وتنجح في المقابلة"],["C1","متقدّم","طلاقة مهنية ودقة عالية"],["C2","محترف","تقريبًا مثل المتحدّث الأصلي"]];
const LVFALL={A2:[["She ___ to work every day.",["go","goes","going","gone"],1],["I ___ in Cairo last year.",["live","lived","living","lives"],1],["There ___ many students in my class.",["is","are","be","am"],1],["'Teacher' in Arabic is:",["طالب","معلّم","مدير","كتاب"],1],["What time ___ the lesson start?",["do","does","is","are"],1]],
 B1:[...MCQ.slice(0,6)],B2:[...MCQ.slice(4,12)],C1:[["Hardly ___ the meeting started when the fire alarm went off.",["had","has","did","was"],0],["Had I known, I ___ earlier.",["would come","would have come","will come","came"],1],["The new policy was met ___ widespread criticism.",["by","with","for","from"],1],["She is ___ to be promoted this year.",["likely","probable","possibly","chance"],0],["'To go the extra mile' means:",["to travel far","to do more than expected","to be late","to give up"],1]],
 C2:[["Not until the results were published ___ the scale of the problem.",["we realised","did we realise","we did realise","realised we"],1],["His explanation was so ___ that nobody could follow it.",["convoluted","concise","candid","coherent"],0],["'To pay lip service' means:",["to support in words only","to speak clearly","to apologise","to kiss"],0],["The proposal, ___ merits are obvious, was rejected.",["which","whose","that","whom"],1],["She took the criticism in her ___.",["step","stride","walk","pace"],1]]};
let LT=null;
function curLv(){const p=S.lvPass||[];let i=0;while(i<LV.length&&p.includes(LV[i][0]))i++;return i}
function drawLadder(){const c=curLv(),best=k=>{const l=(S.lvTests||[]).filter(t=>t.lv===k);return l.length?Math.max(...l.map(t=>Math.round(t.s/t.n*100)))+"%":""};
 $("ladder").innerHTML=LV.map(([k,n,d],i)=>{const pass=(S.lvPass||[]).includes(k),cur=i===c,lock=i>c;
  return `<div class="step ${pass?"pass":""} ${cur?"cur":""}"><span class="lvB">${pass?I("ok"):lock?I("lock"):k}</span><div><b>${k} · ${n}</b><p>${d}${best(k)?" · أفضل نتيجة "+best(k):""}</p></div><button class="${cur?"acc":"ghost"}" data-lv="${i}" ${lock?"disabled":""}>${pass?"أعِد":"اختبر"}</button></div>`}).join("");
 drawHist()}
$("ladder").onclick=e=>{const b=e.target.closest("[data-lv]");if(b&&!b.disabled)startLv(+b.dataset.lv)};
async function startLv(i){const k=LV[i][0],box=$("lvTest");box.classList.remove("hide");box.innerHTML=`<p>جارٍ تجهيز اختبار ${k}...</p>`;box.scrollIntoView({behavior:"smooth"});
 let qs=null;
 if(sample){try{const r=await sample.json(`Create a 15-question English level test strictly at CEFR ${k} for an adult Arabic speaker aiming at professional English (work, interviews, teaching). Mix: 5 grammar, 4 vocabulary (meaning in context, collocations), 3 reading (give a short passage of 40-70 words in "passage" and ask about it), 3 listening (put a sentence the learner will HEAR in "audio"; the question is about what was said). Each question has exactly ONE correct answer and 4 plausible options. Vary which option index is correct.
Return ONLY JSON: {"questions":[{"type":"grammar|vocab|reading|listening","q": question text in English,"passage": optional,"audio": optional sentence to be spoken,"options":[4 strings],"a": correct index 0-3}]}`,{modelTier:"default",cache:false});
  if(r&&Array.isArray(r.questions)&&r.questions.length>=8)qs=r.questions.filter(q=>Array.isArray(q.options)&&q.options.length>=2&&q.a>=0&&q.a<q.options.length)}catch(e){}}
 if(!qs)qs=LVFALL[k].map(([q,o,a])=>({type:"grammar",q,options:o,a}));
 LT={k,i,qs,n:0,ok:0,by:{}};showLv()}
function showLv(){const box=$("lvTest"),q=LT.qs[LT.n];
 box.innerHTML=`<div class="row" style="justify-content:space-between"><b>اختبار ${LT.k}</b><span class="mut">سؤال ${LT.n+1} من ${LT.qs.length}</span></div><div class="pbar" style="margin:8px 0"><i style="width:${LT.n/LT.qs.length*100}%"></i></div>
 ${q.passage?`<div class="en" style="background:var(--bg);border-radius:12px;padding:12px;margin:8px 0">${esc(q.passage)}</div>`:""}
 ${q.audio?`<button class="ghost" id="lvA">${I("vol")}استمع</button>`:""}<p class="q en">${esc(q.q)}</p><div class="mcq">${q.options.map((o,j)=>`<button data-o="${j}">${esc(o)}</button>`).join("")}</div>`;
 if(q.audio){$("lvA").onclick=()=>say(q.audio);say(q.audio)}
 box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{box.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true;if(+x.dataset.o===q.a)x.classList.add("r")});
  const ok=+b.dataset.o===q.a;if(!ok)b.classList.add("w");else LT.ok++;tone(ok);const t=q.type||"grammar";LT.by[t]=LT.by[t]||[0,0];LT.by[t][1]++;if(ok)LT.by[t][0]++;
  setTimeout(()=>{LT.n++;LT.n<LT.qs.length?showLv():endLv()},900)})}
function endLv(){const pc=Math.round(LT.ok/LT.qs.length*100),pass=pc>=80,k=LT.k;S.lvTests=S.lvTests||[];S.lvTests.push({d:today(),lv:k,s:LT.ok,n:LT.qs.length});
 if(pass){S.lvPass=[...new Set([...(S.lvPass||[]),k])]}save();addXP(LT.ok*4+(pass?50:0),"اختبار "+k);if(pass)confetti();
 const NM={grammar:"القواعد",vocab:"المفردات",reading:"القراءة",listening:"الاستماع"};
 $("lvTest").innerHTML=`<div class="gfin">${pass?I("cup"):""}<h2>${pass?"نجحت في مستوى "+k:"لم تنجح في "+k+" بعد. النجاح من 80%"}</h2></div><p style="text-align:center"><span class="score">${pc}%</span></p>
 ${Object.entries(LT.by).map(([t,[a,b]])=>`<div class="bar"><span>${NM[t]||t}</span><i style="width:${a/b*80}%"></i><b>${a}/${b}</b></div>`).join("")}
 <p class="mut">${pass?"المستوى التالي أصبح مفتوحًا.":"ركّز على المهارة الأقل، ثم أعد الاختبار بعد يومين أو ثلاثة."}</p><button id="lvClose" class="ghost">إغلاق</button>`;
 $("lvClose").onclick=()=>$("lvTest").classList.add("hide");LT=null;drawLadder()}
function lineChart(el,pts,max,label){if(!pts.length){el.innerHTML=`<p class="mut">${label}: لا يوجد بعد.</p>`;return}
 const W=el.clientWidth||340,H=170,pad=28,x=i=>pts.length===1?W/2:pad+i*(W-2*pad)/(pts.length-1),y=v=>H-24-(v/max)*(H-48);
 el.innerHTML=`<p style="margin:0 0 4px;font-weight:700">${label}</p><svg class="chart" viewBox="0 0 ${W} ${H}" style="direction:ltr"><line x1="${pad}" x2="${W-pad}" y1="${y(max*.8)}" y2="${y(max*.8)}" stroke="var(--line)" stroke-dasharray="4"/>
 <polyline fill="none" stroke="var(--acc)" stroke-width="3" points="${pts.map((p,i)=>x(i)+","+y(p.v)).join(" ")}"/>${pts.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.v)}" r="5" fill="var(--acc)"/><text x="${x(i)}" y="${y(p.v)-10}" text-anchor="middle" font-size="12" fill="currentColor">${esc(p.t)}</text><text x="${x(i)}" y="${H-6}" text-anchor="middle" font-size="11" fill="var(--mut)">${esc(p.d.slice(5))}</text>`).join("")}</svg>`}
function drawHist(){const t=(S.lvTests||[]).slice(-12);$("lvHist").innerHTML=t.length?"":`<p class="mut">لم تجرِ أي اختبار مستوى بعد. ابدأ بـ A2.</p>`;
 if(t.length){const d=document.createElement("div");$("lvHist").append(d);lineChart(d,t.map(x=>({v:Math.round(x.s/x.n*100),t:x.lv,d:x.d})),100,"نتائجك (%)")}}
function progCharts(){const box=$("pCharts");if(!box)return;box.innerHTML='<div id="pc1"></div><div id="pc2" style="margin-top:14px"></div><div id="pc3" style="margin-top:14px"></div>';
 const byDay=(arr,f)=>{const m={};arr.forEach(a=>{(m[a.d]=m[a.d]||[]).push(f(a))});return Object.entries(m).sort().slice(-10).map(([d,v])=>({d,v:v.reduce((a,b)=>a+b,0)/v.length}))};
 lineChart($("pc1"),byDay(S.scores||[],a=>a.s).map(p=>({...p,v:p.v,t:p.v.toFixed(1)})),10,"درجة التحدّث (من 10)");
 lineChart($("pc2"),byDay(S.reads||[],a=>a.s).map(p=>({...p,t:Math.round(p.v)+"%"})),100,"دقّة القراءة بصوت عالٍ");
 lineChart($("pc3"),Object.entries(S.days||{}).sort().slice(-10).map(([d,v])=>({d,v,t:v})),Math.max(100,...Object.values(S.days||{1:0})),"نقاطك اليومية")}

/* ===== translation drill (AR <-> EN) ===== */
let trDir=S.trDir||"ae",trCur=null,trQ=[],trRevNow=false;
const trKey=it=>it[3];
function trPool(){const tn=$("trTn").value,lv=$("trLv").value,tp=$("trTp").value;return TRB.concat(S.trAI||[]).filter(x=>(lv==="all"||x[0]===lv)&&(tp==="all"||x[1]===tp)&&(tn==="all"||LEARN.tags[x[3]]===tn))}
function trNext(){const tn=$("trTn").value,rev=(S.trRev||[]).filter(x=>tn==="all"||LEARN.tags[x[3]]===tn);let it=null;trRevNow=false;
 if(trQ.length)it=trQ.shift();else if(rev.length&&Math.random()<.3){it=pick(rev);trRevNow=true}
 else{const p=trPool(),seen=new Set(S.trSeen||[]);let c=p.filter(x=>!seen.has(trKey(x))&&(!trCur||trKey(x)!==trKey(trCur)));if(!c.length){S.trSeen=[];c=p.filter(x=>!trCur||trKey(x)!==trKey(trCur))}it=pick(c.length?c:TRB)}
 trCur=it;trRender()}
function trRender(){const ae=trDir==="ae",it=trCur;if(!it)return;
 $("trAE").className=ae?"acc":"ghost";$("trEA").className=ae?"ghost":"acc";
 $("trTag").textContent=`${it[0]} · ${TRT[it[1]]||it[1]}`+(trRevNow?" · مراجعة لجملة أخطأت فيها":"");
 const src=ae?it[2]:it[3];
 $("trSrc").innerHTML=ae?`<span dir="rtl">${esc(src)}</span>`:`<span class="en" dir="ltr" style="display:inline">${esc(src)}</span> <button class="spk" data-say="${esc(src)}" aria-label="استمع">${I("vol")}</button>`;
 $("trSrc").style.textAlign=ae?"right":"left";if(ae)$("trSrc").removeAttribute("data-notr");else $("trSrc").setAttribute("data-notr","1");
 const i=$("trIn");i.value="";i.dir=ae?"ltr":"rtl";i.lang=ae?"en":"ar";i.style.fontFamily=ae?"Manrope":"";i.placeholder=ae?"Write your English translation...":"اكتب الترجمة بالعربية...";
 $("trMic").classList.toggle("hide",!(ae&&dict&&$("trMic").dataset.ok));$("trRes").innerHTML="";$("trHint").disabled=false;$("trChk").disabled=false;
 $("trAsk").textContent=ae?"ترجم هذه الجملة إلى الإنجليزية:":"ترجم هذه الجملة إلى العربية:"}
function trSetDir(d){trDir=d;S.trDir=d;save();trRender()}
$("trAE").onclick=()=>trSetDir("ae");$("trEA").onclick=()=>trSetDir("ea");
$("trTn").innerHTML='<option value="all">كل الأزمنة</option>'+["s2","s1","s3","c2","c1","c3","p2","p1","p3","x2","x1","x3"].map(k=>`<option value="${k}">${tnName(k)}</option>`).join("");
/* every tense has sentences, but not at every level and topic, so choosing one opens the other two filters, and the other way round */
$("trTn").onchange=()=>{if($("trTn").value!=="all")$("trLv").value=$("trTp").value="all";trQ=[];trNext()};
$("trLv").onchange=$("trTp").onchange=()=>{if(!trPool().length)$("trTn").value="all";trQ=[];trNext()};
$("trSkip").onclick=trNext;
$("trHint").onclick=()=>{if(!trCur)return;$("trHint").disabled=true;const h=trCur[4]||"";$("trRes").innerHTML=`<p class="mut">تلميح: <span class="en" dir="ltr" style="display:inline">${esc(h||"—")}</span></p>`};
const arNorm=s=>String(s).replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^\u0621-\u064Aa-z0-9\s]/gi," ");
const trStop=new Set(["a","an","the","to","of","in","on","at","is","am","are","and","i","you","it","be","في","من","على","الى","ان","و","هو","هي"]);
function trLocal(ans,ref,ae){const tk=s=>(ae?s.toLowerCase().split(/\s+/).map(norm):arNorm(s).split(/\s+/).map(w=>w.replace(/^(و|ف|ب|ال|وال|بال)(?=\S{3,})/,""))).filter(w=>w&&!trStop.has(w));
 const r=tk(ref),u=tk(ans);if(!r.length)return{score:0};const hit=r.filter(w=>u.includes(w)).length/r.length,sc=Math.round(Math.min(1,hit*1.1)*10);
 return{score:sc,verdict:sc>=8?"قريبة جدًا من الإجابة النموذجية":sc>=5?"فيها جزء صحيح. قارنها بالإجابة النموذجية.":"بعيدة عن الإجابة النموذجية. اقرأها ثم حاول مرة أخرى.",natural:ref,local:1}}
function trShow(r,ref,ae){const er=Array.isArray(r.errors)?r.errors:[],L2=ae?'class="en" dir="ltr" style="text-align:left"':'dir="rtl"',sp=t=>ae?` <button class="spk" data-say="${esc(t)}" aria-label="استمع">${I("vol")}</button>`:"";
 const sc=Math.max(0,Math.min(10,Math.round(+r.score||0)));
 $("trRes").innerHTML=`<div class="fb" style="display:block"><div class="row" style="justify-content:space-between;align-items:center"><b>${esc(r.verdict||"")}</b><span class="score">${sc}/10</span></div>
 ${er.length?`<p style="margin:12px 0 4px;font-weight:700">الأخطاء (${er.length})</p>`+er.map(e=>`<div style="border-bottom:1px dashed var(--line);padding:8px 0"><span ${L2}><s class="tNo">${esc(e.wrong||"")}</s> → <b class="tOk">${esc(e.right||"")}</b></span><br><span>${esc(e.why||"")}</span></div>`).join(""):(r.local?"":'<p class="mut">لا توجد أخطاء</p>')}
 ${r.corrected&&!r.local?`<p style="margin:12px 0 4px;font-weight:700">ترجمتك بعد التصحيح</p><div ${L2}>${esc(r.corrected)}${sp(r.corrected)}</div>`:""}
 <p style="margin:12px 0 4px;font-weight:700">${r.local?"الإجابة النموذجية":"أطبع صيغة يقولها أهل اللغة"}</p><div ${L2}>${esc(r.natural||ref)}${sp(r.natural||ref)}</div>
 ${Array.isArray(r.alt)&&r.alt.length?`<p style="margin:12px 0 4px;font-weight:700">صيغ أخرى صحيحة</p>`+r.alt.map(a=>`<div ${L2}>• ${esc(a)}${sp(a)}</div>`).join(""):""}
 ${LEARN.tags[trCur[3]]?`<p style="margin:12px 0 0">زمن الجملة: ${tnChip(trCur[3])}</p>`:""}
 ${r.tip?`<p style="margin:12px 0 0">${esc(r.tip)}</p>`:""}
 ${r.local?`<p class="note" style="margin-top:10px">هذا تصحيح تقريبي بالمقارنة مع الإجابة النموذجية. للتصحيح الذكي الذي يشرح كل خطأ: ${esc(trNoAI())}</p>`:""}
 <div class="row" style="margin-top:12px"><button class="acc" id="trGo">الجملة التالية</button><button class="ghost" id="trAgain">حاول مرة أخرى</button></div></div>`;
 $("trGo").onclick=trNext;$("trAgain").onclick=()=>{$("trRes").innerHTML="";$("trIn").focus()};$("trSrc").removeAttribute("data-notr")}
async function trCheck(){const it=trCur,ans=$("trIn").value.trim();if(!it)return;if(!ans){toast("اكتب ترجمتك أولًا");return}
 const ae=trDir==="ae",src=ae?it[2]:it[3],ref=ae?it[3]:it[2];$("trChk").disabled=true;$("trRes").innerHTML='<p class="mut">جارٍ تصحيح ترجمتك...</p>';let r=null;
 if(sample){try{r=await sample.json(`You are a kind but precise English teacher correcting a TRANSLATION exercise for an adult Egyptian learner (B1-B2, aiming at professional fluency for work, job interviews and teaching Islamic Education in English).
Direction: ${ae?"Arabic → English (the learner writes English)":"English → Arabic (the learner writes Arabic; you are checking whether he UNDERSTOOD the English correctly)"}.
Source sentence: ${JSON.stringify(src)}
Reference translation (one possible answer): ${JSON.stringify(ref)}
Learner's translation: ${JSON.stringify(ans)}
Judge meaning accuracy first, then grammar, word choice and naturalness. Accept ANY correct, natural translation, not only the reference; do not penalise valid alternatives or small stylistic differences.${ae?"":" Ignore Arabic spelling, hamza and diacritics; focus on whether the meaning of every English part was understood."}
Return ONLY JSON: {"score": integer 0-10, "verdict": one short encouraging sentence in simple Modern Standard Arabic (no dialect), "errors": [each real mistake: {"wrong": exact part of the learner's text, "right": the fix, "why": short clear reason in simple Modern Standard Arabic (no dialect)}] (empty if none), "corrected": the learner's own translation with minimal corrections (${ae?"English":"Arabic"}), "natural": the most natural way a native speaker would say it (${ae?"English":"Arabic"}), "alt": [1-2 other correct versions in ${ae?"English":"Arabic"}], "tip": one useful tip in simple Modern Standard Arabic (no dialect) about a word or structure in this sentence}`,{modelTier:"default",cache:false})}catch(e){r=null}}
 if(!r||typeof r.score!=="number"&&isNaN(+r.score))r=trLocal(ans,ref,ae);
 trShow(r,ref,ae);if(PHONE.matches)$("trRes").scrollIntoView({behavior:"smooth"});const sc=Math.max(0,Math.min(10,Math.round(+r.score||0)));
 S.tr=S.tr||{n:0,sum:0};S.tr.n++;S.tr.sum+=sc;S.trHist=(S.trHist||[]);S.trHist.push({d:today(),dir:trDir,src,ans,s:sc,fix:r.natural||ref});S.trHist=S.trHist.slice(-40);
 S.trSeen=(S.trSeen||[]).concat(trKey(it)).slice(-200);S.trRev=(S.trRev||[]).filter(x=>trKey(x)!==trKey(it));if(sc<7)S.trRev.push(it);S.trRev=S.trRev.slice(-40);
 save();addXP(sc*2+(sc>=9?5:0),"ترجمة");trStats();$("trChk").disabled=false}
$("trChk").onclick=trCheck;$("trIn").onkeydown=e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey))trCheck()};
function trStats(){const t=S.tr||{n:0,sum:0},rv=(S.trRev||[]).length,h=(S.trHist||[]).slice(-10).reverse();
 $("trStats").textContent=t.n?`جمل ترجمتها: ${t.n} · متوسطك ${(t.sum/t.n).toFixed(1)}/10${rv?` · جمل للمراجعة: ${rv}`:""}`:"لا توجد ترجمات بعد. ترجم الجملة وستظهر نتائجك هنا.";
 $("trHist").innerHTML=h.map(x=>`<details style="border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin-bottom:6px"><summary style="cursor:pointer"><b>${esc(x.s)}/10</b> · ${x.dir==="ae"?"عربي ← إنجليزي":"إنجليزي ← عربي"} · <span ${x.dir==="ae"?"":'class="en" dir="ltr"'}>${esc(String(x.src).slice(0,45))}…</span></summary><div style="margin-top:6px"><span ${x.dir==="ae"?'class="en" dir="ltr"':""}>${esc(x.ans)}</span><br><span ${x.dir==="ae"?'class="en" dir="ltr"':""}>${esc(x.fix)}</span></div></details>`).join("")}
$("trAI").onclick=async()=>{if(!sample){toast("الجمل الجديدة: "+trNoAI());return}
 const d=planDay(curDay()),lv=$("trLv").value==="all"?"B1-B2":$("trLv").value,tp=$("trTp").value;$("trAI").disabled=true;$("trAI").textContent="جارٍ تجهيز جمل جديدة...";
 try{const x=await sample.json(`Create 8 sentences for an Arabic⇄English translation drill for an adult Egyptian learner (level ${lv}) preparing for work in English, job interviews and teaching Islamic Education to English speakers. Theme of today's lesson: "${d.h}" (${d.g})${tp!=="all"?`; context: ${TRT[tp]}`:""}. Each sentence should practise a useful structure or expression (phrasal verbs, collocations, tenses, polite phrases), 6-16 words, realistic and varied. Arabic must be clear Modern Standard Arabic.
Return ONLY JSON: {"items":[{"lv":"A2|B1|B2|C1","tp":"daily|work|teach|interview","ar": Arabic sentence,"en": natural English translation,"hint": the key English structure or phrase to use}]}`,{modelTier:"default",cache:false});
  const it=(x&&Array.isArray(x.items)?x.items:[]).filter(o=>o&&o.ar&&o.en).map(o=>[o.lv||"B1",TRT[o.tp]?o.tp:"work",o.ar,o.en,o.hint||""]);
  if(it.length){S.trAI=(S.trAI||[]).concat(it).slice(-80);save();trQ=it.slice(1);trCur=it[0];trRevNow=false;trRender();toast(`جمل جديدة عن موضوع اليوم: ${it.length}`)}else toast("تعذّر تجهيز الجمل، حاول مرة أخرى")
 }catch(e){toast(trErr(e,"تعذّر تجهيز الجمل، حاول مرة أخرى"))}$("trAI").disabled=false;$("trAI").textContent="جمل جديدة بموضوع اليوم"};
/* routing */
const VIEWS=["play","game","call","read","bank","levels","dict","today","speak","listen","talk","cards","test","progress","hw","tr","sounds","tenses","stories","kids","plan","skills","words","settings"];
function route(){const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):"play";if(v==="game"&&!G){location.hash="play";return}if(v!=="game"&&G){clearInterval(G.tm);G=null}if(v!=="call"&&v!=="read"){try{speechSynthesis.cancel()}catch(e){}}
 VIEWS.forEach(x=>$("v-"+x).classList.toggle("on",x===v));document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.dataset.v===v));
 if(!goingBack&&HIST[HIST.length-1]!==v)HIST.push(v);goingBack=false;$("backBtn").classList.toggle("hide",v==="play");if(v==="play"){hud();$("hLv").textContent=(LV[Math.min(curLv(),LV.length-1)]||LV[0])[0]}if(v==="levels")drawLadder();if(v==="bank")renderBank();if(v==="hw"){drawQR();hwList()}if(v==="tr"){if(!trCur)trNext();trStats()}if(v==="today")renderToday();if(v==="dict"){drawDH();setTimeout(()=>$("dq").focus(),50)}if(v==="cards")syncMine();if(v==="progress"||v==="settings")renderProgress();if(v==="progress")progCharts();document.querySelector("header").classList.toggle("hide",v==="game");if(v==="cards")nextCard();if(window.LX)LX.view(v);if(window.LY)LY.view(v)}
/* ===== handwriting upload + QR ===== */
const HW_URL="https://klassiuaeapp-hue.github.io/english-app/#hw";
function drawQR(){const box=$("hwQr");if(!box||box.dataset.done)return;try{const q=qrcode(0,"M");q.addData(HW_URL);q.make();box.innerHTML=q.createSvgTag({cellSize:5,margin:2,scalable:false});box.dataset.done=1}catch(e){box.textContent=""}
 $("hwQrTip").innerHTML="افتح كاميرا الهاتف ووجّهها إلى الرمز لتفتح صفحة الرفع مباشرة. في المرة الأولى على الهاتف أضف مفتاح الذكاء الاصطناعي من «الإعدادات» ليعمل التصحيح."+`<br><span class="en" dir="ltr" style="font-size:14px;word-break:break-all">${esc(HW_URL)}</span>`}
function hwShrink(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const M=1600,s=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?ok(b):no(new Error("img")),"image/jpeg",.85)};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error("img"))};im.src=u})}
function hwView(r,box){const er=Array.isArray(r.errors)?r.errors:[];
 box.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center"><b>النتيجة</b><span class="score">${esc(r.score??"-")}/10</span></div>
 ${r.legibility?`<p class="mut" style="margin:6px 0">${esc(r.legibility)}</p>`:""}
 <p style="margin:12px 0 4px;font-weight:700">النص المقروء من ورقتك</p><div class="en" dir="ltr" style="background:var(--bg);border-radius:12px;padding:10px;white-space:pre-wrap">${esc(r.transcript||"")}</div>
 <p style="margin:12px 0 4px;font-weight:700">الأخطاء (${er.length})</p>${er.length?er.map((e,i)=>`<div style="border-bottom:1px dashed var(--line);padding:8px 0"><span class="en" dir="ltr"><s class="tNo">${esc(e.wrong||"")}</s> → <b class="tOk">${esc(e.right||"")}</b></span> <span class="mut">${esc(e.type||"")}</span><br><span>${esc(e.why||"")}</span></div>`).join(""):'<p class="mut">لا توجد أخطاء</p>'}
 <p style="margin:12px 0 4px;font-weight:700">النص بعد التصحيح</p><div class="en" dir="ltr" style="background:var(--bg);border-radius:12px;padding:10px;white-space:pre-wrap">${esc(r.corrected||"")}</div>
 ${r.better?`<p style="margin:12px 0 4px;font-weight:700">نسخة احترافية <button class="ghost" data-say="1" style="padding:4px 10px">${I("vol")}</button></p><div class="en" dir="ltr" style="background:var(--bg);border-radius:12px;padding:10px;white-space:pre-wrap">${esc(r.better)}</div>`:""}
 ${Array.isArray(r.tips)&&r.tips.length?`<p style="margin:12px 0 4px;font-weight:700">نصائح</p><ul style="margin:0">${r.tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}`;
 const b=box.querySelector("[data-say]");if(b)b.onclick=()=>say(r.better)}
function hwList(){const l=$("hwList");if(!l)return;const a=(S.hw||[]).slice().reverse();
 l.innerHTML=a.length?a.map((r,i)=>`<details style="border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin-bottom:8px"><summary style="cursor:pointer"><b>${esc(r.score??"-")}/10</b> · ${esc(r.d||"")} · <span class="en" dir="ltr">${esc((r.transcript||"").slice(0,50))}…</span> · ${(r.errors||[]).length?`أخطاء: ${r.errors.length}`:"بلا أخطاء"}</summary><div data-i="${i}"></div></details>`).join(""):'<p class="mut">لا توجد تصحيحات بعد. صوّر ورقتك وسيظهر تصحيحها هنا.</p>';
 l.querySelectorAll("details").forEach((d,i)=>d.addEventListener("toggle",()=>{const x=d.querySelector("[data-i]");if(d.open&&!x.innerHTML)hwView(a[i],x)}))}
const HW_TYPES=["image/jpeg","image/png","image/webp","image/heic","image/heif"],HW_MAX=25e6;
async function hwRun(file){if(!file)return;const fb=$("hwFb");fb.className="fb on";
 if(file.type&&!HW_TYPES.includes(file.type)){fb.textContent="هذا النوع غير مدعوم. ارفع صورة JPG أو PNG أو WebP أو HEIC.";return}
 if(file.size>HW_MAX){fb.textContent="الصورة أكبر من 25 ميجابايت. صوّرها مرة أخرى بحجم أصغر.";return}
 if(!sample){fb.textContent="التصحيح الذكي "+NOAI;return}
 let blob;try{blob=await hwShrink(file)}catch(e){fb.textContent="تعذّر فتح الصورة، جرّب صورة أخرى.";return}
 const im=$("hwImg");im.src=URL.createObjectURL(blob);im.classList.remove("hide");
 fb.textContent="جارٍ قراءة خطك وتصحيحه... (قد يستغرق نصف دقيقة)";
 const task=$("hwTask").value.trim();
 try{const r=await sample.json(`You are a precise, encouraging English writing coach. The image is a photo of HANDWRITTEN English by an adult Arabic speaker (good level, aiming for professional fluency; preparing to teach Islamic Education in English).${task?` The task/topic he wrote about: "${task}".`:""}
1) Transcribe EXACTLY what is written, keeping his spelling, grammar and punctuation mistakes (do not fix them in the transcript). Mark unreadable words as [?].
2) Find EVERY mistake: spelling, grammar, word choice, punctuation, capitalisation, word order, missing words. Also note letters that are written unclearly.
3) Give the corrected text (minimal changes), and a more natural professional version.
Explanations ("why", "legibility", "tips") must be in simple Modern Standard Arabic (no dialect).
Return ONLY JSON: {"transcript":string,"errors":[{"wrong":string,"right":string,"type":"spelling|grammar|vocabulary|punctuation|capitalisation|word order|handwriting","why":string}],"corrected":string,"better":string,"score":number 0-10,"legibility":string,"tips":[2-3 short strings]}
If the image has no English handwriting, return {"transcript":"","errors":[],"corrected":"","better":"","score":0,"legibility":"الصورة غير واضحة أو ليس فيها كتابة إنجليزية. صوّرها مرة أخرى في إضاءة جيدة","tips":[]}`,{images:[blob],modelTier:"default",cache:false});
  if(!r||typeof r!=="object")throw new Error("bad");
  const rec={d:today()+" "+new Date().toTimeString().slice(0,5),task,transcript:String(r.transcript||""),errors:(Array.isArray(r.errors)?r.errors:[]).slice(0,40).map(e=>({wrong:String(e.wrong||""),right:String(e.right||""),type:String(e.type||""),why:String(e.why||"")})),corrected:String(r.corrected||""),better:String(r.better||""),score:Math.max(0,Math.min(10,+r.score||0)),legibility:String(r.legibility||""),tips:(Array.isArray(r.tips)?r.tips:[]).slice(0,4).map(String)};
  hwView(rec,fb);
  if(rec.transcript){S.hw=(S.hw||[]).concat([rec]).slice(-20);S.scores=S.scores||[];S.scores.push({d:today(),s:rec.score});save();addXP(15+rec.score*2,"تصحيح الكتابة");hwList()}
 }catch(e){fb.textContent=e&&e.code==="rate_limited"?"وصلت إلى الحد مؤقتًا، حاول بعد قليل.":e&&e.code==="day_limit"?aiErr(e):e&&e.code==="not_granted"?"التصحيح بالصور يحتاج إذنًا، اسمح به ثم حاول مرة أخرى.":"تعذّر التصحيح الآن، حاول مرة أخرى."}}
$("hwCam").onchange=e=>{hwRun(e.target.files[0]);e.target.value=""};
$("hwPick").onchange=e=>{hwRun(e.target.files[0]);e.target.value=""};

addEventListener("hashchange",route);

/* mic buttons (browser speech recognition) */
if(dict){$("mic").classList.remove("hide");$("dMic").classList.remove("hide");$("cmic").classList.remove("hide");hookMic($("dMic"),$("dq"),false);hookMic($("mic"),$("ans"),true);hookMic($("cmic"),$("cin"),false);$("trMic").dataset.ok=1;hookMic($("trMic"),$("trIn"),true)}
apiShow();
renderToday();hud();route();
/* ===== bridge for learn/learn.js (sounds, tenses, stories, kids) ===== */
window.EA={get S(){return S},
 /* read-only facts for the phone layout (layout.js) */
 ui:{today,curDay,planDay,plen,streak,back:backGo,current:()=>HIST[HIST.length-1]||"play",level:()=>(LV[Math.min(curLv(),LV.length-1)]||LV[0])[0],planEnd:()=>fmtL(dayNum(S.start)+plen()-1),
  due:()=>{const t=dayNum(today());return V.filter(v=>introduced(v)&&(!S.cards[v[1]]||S.cards[v[1]].due<=t)).length}},
 save,addXP,tone,esc,shuf,pick,aiErr,where:WHERE,sample:()=>sample,dict:()=>dict,
 /* listen once; resolves to what was heard (best guess first), or [] for silence */
 hear:()=>new Promise((ok,no)=>{let end=0;const old=micT,fin=v=>{if(end)return;end=1;clearTimeout(tm);micT=old;dict.stop().catch(()=>{});ok(v)},tm=setTimeout(()=>fin([]),7000);
  micT={partial:()=>{},final:(t,x)=>fin([t,...((x&&x.alts)||[])]),state:s=>{if(s==="idle")fin([])}};dict.start().catch(e=>{end=1;clearTimeout(tm);micT=old;no(e)})}),
 ready:()=>{const v=location.hash.slice(1);LX.today(sel);if(["sounds","tenses","stories","kids"].includes(v))LX.view(v)}};
/* ===== tap-to-translate: اضغط على أي كلمة إنجليزية لترى معناها (والتعبير كامل) ===== */
(function(){
const LAT=/[A-Za-z]/,WCH=/[A-Za-z'’\-]/,CACHE=new Map();let pop=null,hi=null,lastSel="",req=0;
const SKIP="button,input,textarea,select,a,label,.trPop,[data-notr],[contenteditable=''],[contenteditable=true],nav,header";
function close(){if(pop){pop.remove();pop=null}if(hi){try{const p=hi.parentNode;while(hi.firstChild)p.insertBefore(hi.firstChild,hi);hi.remove();p.normalize()}catch(e){}hi=null}req++}
function caretAt(x,y){if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);return p&&{node:p.offsetNode,off:p.offset}}
 if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(x,y);return r&&{node:r.startContainer,off:r.startOffset}}return null}
function blockOf(n){let e=n.nodeType===3?n.parentElement:n;return e.closest("p,li,td,blockquote,h1,h2,h3,h4,.card,section,div")||e}
function sentenceAround(block,node,start,len){
 let pre="";try{const r=document.createRange();r.setStart(block,0);r.setEnd(node,start);pre=r.toString()}catch(e){}
 const all=block.textContent||"",i=pre.length,a=Math.max(pre.slice(0,i).search(/[^.!?؟\n]*$/),0);
 let b=all.slice(i+len).search(/[.!?؟\n]/);b=b<0?all.length:i+len+b+1;
 let s=all.slice(a,b).replace(/\s+/g," ").trim();if(s.length>400){const k=Math.max(0,i-a-180);s=s.slice(k,k+380)}return s}
function wordAt(x,y){const c=caretAt(x,y);if(!c||!c.node||c.node.nodeType!==3)return null;const t=c.node.data;let s=c.off,e=c.off;
 if(s>=t.length||!WCH.test(t[s]||""))if(s>0&&WCH.test(t[s-1]))s=e=s-1;else return null;
 while(s>0&&WCH.test(t[s-1]))s--;while(e<t.length&&WCH.test(t[e]))e++;
 let w=t.slice(s,e).replace(/^['’\-]+|['’\-]+$/g,"");if(!LAT.test(w))return null;
 const r=document.createRange();r.setStart(c.node,s);r.setEnd(c.node,e);const box=r.getBoundingClientRect();
 if(x<box.left-4||x>box.right+4||y<box.top-4||y>box.bottom+4)return null;
 return{w,node:c.node,s,e,rect:box,ctx:sentenceAround(blockOf(c.node),c.node,s,e-s)}}
function place(rect){const W=Math.min(340,innerWidth-20);let l=rect.left+rect.width/2-W/2;l=Math.max(10,Math.min(l,innerWidth-W-10));
 pop.style.left=l+"px";const h=pop.offsetHeight||160;let t=rect.bottom+8;if(t+h>innerHeight-8)t=Math.max(8,rect.top-h-8);pop.style.top=t+"px"}
function local(w){const k=w.toLowerCase().replace(/’/g,"'"),g=LEARN.words[k]||LEARN.words[k.replace(/'s$/,"")],v=V.find(v=>v[1].toLowerCase()===k)||(!g&&V.find(v=>v[1].toLowerCase()===k.replace(/(es|s|ed|ing)$/,"")));if(!v&&g)return{ar:g,word:k,ex:""};return v?{ar:v[2],word:v[1],ex:v[3]}:null}
function render(q,d,rect){const L=local(q.w),sAr=window.LX?LX.sentAr(q.ctx||""):"";
 let h=`<div class="trHd"><span class="trW">${esc(d&&d.lemma&&d.lemma.toLowerCase()!==q.w.toLowerCase()?q.w+" ← "+d.lemma:q.w)}</span>
  <button class="trSp" data-trsay="${esc(q.w)}" aria-label="استمع">${I("vol")}</button>${d&&d.ipa?`<span class="trIpa">${esc(d.ipa)}</span>`:""}${d&&d.say_ar?`<span class="trIpa" style="direction:rtl">«${esc(d.say_ar)}»</span>`:""}
  <button class="trX" aria-label="إغلاق">${I("x")}</button></div>`;
 if(d==="load")h+=`<p class="trAr" style="color:var(--mut);font-weight:600">${L?esc(L.ar)+" · ":""}جارٍ الترجمة في سياق الجملة...</p>`;
 else if(d&&d.ar){h+=`<div class="trAr">${esc(d.ar)}${d.pos_ar?` <span class="mut" style="font-size:14px;font-weight:600">(${esc(d.pos_ar)})</span>`:""}</div>`;
  if(d.expr&&d.expr.en)h+=`<div class="trEx"><span class="mut" style="font-size:14px">هنا جزء من تعبير كامل:</span><b class="en">${esc(d.expr.en)} <button class="trSp" data-trsay="${esc(d.expr.en)}" aria-label="استمع">${I("vol")}</button></b><div style="font-weight:700">${esc(d.expr.ar||"")}</div>${d.expr.note_ar?`<div class="mut" style="font-size:14px">${esc(d.expr.note_ar)}</div>`:""}</div>`;
  if(d.note_ar)h+=`<div class="mut" style="font-size:14px">${esc(d.note_ar)}</div>`;
  if(q.ctx&&q.ctx.trim().toLowerCase()!==q.w.trim().toLowerCase())h+=`<div class="trSn hide" id="trSn"><span class="mut" style="font-size:14px">ترجمة الجملة:</span><br><span id="trSnT">${d.sentence_ar?esc(d.sentence_ar):"جارٍ ترجمة الجملة..."}</span></div>`}
 else if(L)h+=`<div class="trAr">${esc(L.ar)}</div>${sAr?`<div class="trSn"><span class="mut" style="font-size:14px">ترجمة الجملة:</span><br>${esc(sAr)}</div>`:d==="off"?`<div class="mut" style="font-size:14px">${sample?"":"الترجمة في سياق الجملة والتعابير تعمل عند تفعيل الذكاء الاصطناعي."}</div>`:""}`;
 else h+=`<p class="mut">${d==="off"?(sample?"":"الترجمة الفورية تحتاج مفتاح ذكاء اصطناعي. أضفه من "+WHERE+"، قسم «المدرّب الذكي» (مفتاح Gemini مجاني)."):"تعذّرت الترجمة الآن، اضغط مرة أخرى."}</p>`;
 const sv=d&&d.ar?(d.expr&&d.expr.en?[d.expr.en,d.expr.ar]:[d.lemma||q.w,d.ar]):L?[L.word,L.ar]:null;
 h+=`<div class="trBar">${d&&d.ar&&q.ctx&&q.ctx.trim().toLowerCase()!==q.w.trim().toLowerCase()?`<button data-trsn>ترجمة الجملة كلها</button>`:""}${sv?`<button data-trsave>${I("star")}احفظ${d&&d.expr&&d.expr.en?" التعبير":""} في كلماتي</button>`:""}</div>`;
 if(!pop){pop=document.createElement("div");pop.className="trPop";pop.setAttribute("role","dialog");document.body.append(pop)}
 pop.innerHTML=h;place(rect);
 pop.onclick=e=>{const b=e.target;if(b.closest(".trX"))return close();const s=b.closest("[data-trsay]");if(s)return say(s.dataset.trsay);
  if(b.closest("[data-trsn]")){const n=pop.querySelector("#trSn");if(!n)return;n.classList.toggle("hide");place(rect);
   if(!d.sentence_ar&&!n.dataset.busy&&sample){n.dataset.busy=1;sample.json(`Translate this English sentence into natural, clear Arabic that an Egyptian adult understands: "${q.ctx}"\nReturn ONLY JSON: {"ar": the Arabic translation}`,{modelTier:"quick"})
    .then(r=>{if(r&&r.ar){d.sentence_ar=String(r.ar);const k=(q.w+"|"+q.ctx).toLowerCase();trKeep(k,d);const t=pop&&pop.querySelector("#trSnT");if(t){t.textContent=d.sentence_ar;place(rect)}}else throw 0})
    .catch(()=>{const t=pop&&pop.querySelector("#trSnT");if(t)t.textContent="تعذّرت ترجمة الجملة، اضغط مرة أخرى.";delete n.dataset.busy})}
   return}
  if(b.closest("[data-trsave]")&&sv){S.myWords=S.myWords||[];if(!S.myWords.some(w=>w[0].toLowerCase()===sv[0].toLowerCase())){S.myWords.push([sv[0],sv[1]||"",q.ctx||""]);syncMine();save();addXP(2)}
   const bb=b.closest("[data-trsave]");lab(bb,"ok","محفوظة في «كلماتي»");bb.disabled=true}}}
let TRC={};try{TRC=JSON.parse(localStorage.getItem("eng15-tr")||"{}")||{}}catch(_){TRC={}}
function trKeep(k,d){TRC[k]=d;const ks=Object.keys(TRC);if(ks.length>400)ks.slice(0,ks.length-400).forEach(x=>delete TRC[x]);try{localStorage.setItem("eng15-tr",JSON.stringify(TRC))}catch(_){}}
async function lookup(q,rect){close();sy=scrollY;
 if(q.node&&q.e>q.s){try{const r=document.createRange();r.setStart(q.node,q.s);r.setEnd(q.node,q.e);hi=document.createElement("span");hi.className="trHi";r.surroundContents(hi)}catch(e){hi=null}}
 const key=(q.w+"|"+q.ctx).toLowerCase();if(CACHE.has(key))return render(q,CACHE.get(key),rect);
 if(TRC[key]){CACHE.set(key,TRC[key]);return render(q,TRC[key],rect)}
 if(!sample)return render(q,"off",rect);
 render(q,"load",rect);const my=++req;
 try{const d=await sample.json(`You are a pocket English→Arabic translator for an Egyptian adult learning English. He tapped: "${q.w}"
Context sentence: "${q.ctx||q.w}"
Translate the tapped text AS USED IN THIS CONTEXT. If the tapped word is part of a multi-word unit in this sentence (phrasal verb, idiom, collocation, fixed expression, e.g. "give up", "by the way", "make sense", "look forward to") whose meaning differs from word-by-word, return that whole unit exactly as it appears in the sentence.
Return ONLY JSON: {"lemma": base form (e.g. "went"→"go"), "pos_ar": part of speech in Arabic (اسم/فعل/صفة/ظرف/حرف جر/عبارة...), "ipa": IPA, "say_ar": pronunciation in Arabic letters, "ar": short Arabic meaning in this context (1-4 words, clear Arabic that an Egyptian understands), "expr": null or {"en": the whole expression, "ar": its Arabic meaning, "note_ar": very short Arabic note or ""}, "note_ar": optional very short Arabic usage note or ""}`,{modelTier:"quick"});
  if(!d||!d.ar)throw 0;CACHE.set(key,d);trKeep(key,d);if(my===req&&pop)render(q,d,rect)}
 catch(e){if(my===req&&pop)render(q,null,rect)}}
function onTap(e){if(e.button)return;const t=e.target;if(!(t instanceof Element))return;
 if(t.closest(".trPop"))return;
 const sel=getSelection&&getSelection(),st=sel?String(sel).trim():"";
 if(st&&st!==lastSel&&LAT.test(st)&&st.split(/\s+/).length<=14&&!t.closest("input,textarea")){lastSel=st;const r=sel.getRangeAt(0),rect=r.getBoundingClientRect();
  let ctx=st;try{const n=r.startContainer;ctx=sentenceAround(blockOf(n),n,r.startOffset,st.length)}catch(_){}
  return lookup({w:st.replace(/\s+/g," "),ctx},rect)}
 if(st&&st===lastSel)return;lastSel=st;
 if(t.closest(SKIP)||(typeof rOn!=="undefined"&&rOn&&t.closest("#stText"))){if(pop&&!t.closest(".trPop"))close();return}
 const q=wordAt(e.clientX,e.clientY);if(!q){if(pop)close();return}
 if(pop&&hi&&hi.contains(q.node))return close();
 lookup(q,q.rect)}
document.addEventListener("click",onTap);
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
let sy=0;addEventListener("scroll",()=>{if(pop&&Math.abs(scrollY-sy)>60)close()},{passive:true});
let selT=null;document.addEventListener("selectionchange",()=>{clearTimeout(selT);selT=setTimeout(()=>{const sel=getSelection(),st=sel?String(sel).trim():"";if(!st){lastSel="";return}if(st===lastSel||!LAT.test(st)||st.split(/\s+/).length>14||!sel.rangeCount)return;const a=sel.anchorNode&&(sel.anchorNode.nodeType===3?sel.anchorNode.parentElement:sel.anchorNode);if(!a||a.closest("input,textarea,.trPop,[contenteditable]"))return;lastSel=st;const r=sel.getRangeAt(0);let ctx=st;try{ctx=sentenceAround(blockOf(r.startContainer),r.startContainer,r.startOffset,st.length)}catch(_){}lookup({w:st.replace(/\s+/g," "),ctx},r.getBoundingClientRect())},650)});
addEventListener("hashchange",close);
setTimeout(()=>{try{if(!S.trTip){S.trTip=1;save();toast("اضغط أي كلمة إنجليزية لترى معناها")}}catch(e){}},1500);
})();

}
