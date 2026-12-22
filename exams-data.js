/* قسم الامتحانات — أولى إعدادي، الترم الأول
   الأسئلة من كتاب المراجعة النهائية (Model EXAM 1-15). الإجابات والشرح محلولة هنا. */
window.P1E = {
  models: [
{
  id:"g01", n:1, kind:"g", minutes:40,
  script:"Hi everyone! My name is Tarek, and I always start my morning by checking my phone. At breakfast, I often use my tablet to search for news about animals and space. Before bedtime, I read ebooks using night mode so the screen doesn't hurt my eyes.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Tarek always starts his morning by checking his ______.", a:["phone","his phone"], why:"السكريبت: «I always start my morning by checking my phone»."},
      {q:"At breakfast, Tarek uses his ______ to search for news.", a:["tablet","his tablet"], why:"«At breakfast, I often use my tablet to search for news»."},
      {q:"Tarek's favorite app shows him interesting facts about animals and ______.", a:["space"], why:"هو بيقرأ أخبار عن الحيوانات والفضاء (animals and space)."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"A/An ______ is a darker screen setting to protect your eyes in low light.", o:["smartboard","night mode","ebook","website"], a:1, why:"الـ night mode إضاءة الشاشة أغمق بتحمي العين بالليل."},
      {q:"The word \"clear\" in \"set a clear goal\" has the same meaning as ______.", o:["obvious","unclear","confusing","uncertain"], a:0, why:"clear = obvious = واضح."},
      {q:"You need to develop your skills to be ______.", o:["alone","free","confident","nervous"], a:2, why:"تنمية المهارات بتخليك واثق (confident)."},
      {q:"To make the opposite of the word \"afraid\", we add the prefix \"______\".", o:["in-","un-","il-","ness"], a:1, why:"un + afraid = unafraid (عكس afraid)."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["projects","plants","per","class","decorations"],
     text:"At school, we sometimes use the smartboard in our science class. Our teacher shows us amazing videos about {1} and animals. We also use computers in our computer {2} twice a week. I'm learning to type faster—I can type 25 words {3} minute now! After school, I usually search for information on my laptop when I need help with my {4}.",
     items:[
      {a:["plants"], why:"فيديوهات عن النباتات (plants) والحيوانات."},
      {a:["class"], why:"computer class = حصة الكمبيوتر."},
      {a:["per"], why:"words per minute = كلمة في الدقيقة."},
      {a:["projects"], why:"بيساعد في المشروعات (projects)."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Everyone has dreams and hopes for the future. Some people want to become doctors, engineers, or artists. Others dream of starting a business or helping their community. To discover your future, you need to think about your talents and what you enjoy doing. Unlike people who wait without a plan, successful learners set a clear goal and make a good step-by-step schedule. When you work hard and believe in yourself, you can achieve it well. Your future begins today—so take the first step and start building the life you want!",
     mcq:[
      {q:"The underlined pronoun \"it\" refers to the ______.", o:["building","community","goal","step"], a:2, why:"«achieve it» راجعة على الهدف (goal) اللي حدده."},
      {q:"The underlined word \"achieve\" means to ______.", o:["reach or succeed in","forget about","give up on","waste"], a:0, why:"achieve = reach or succeed in = يوصل/ينجح في."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about how to discover your future: think about your talents, set a clear goal, make a step-by-step plan, work hard and believe in yourself to achieve it.", why:"الفكرة العامة عن التخطيط للمستقبل والوصول للهدف."},
      {q:"What do some people want to become in the future?", model:"Some people want to become doctors, engineers or artists, and others dream of starting a business or helping their community.", why:"إجابة من أول سطرين في القطعة."},
      {q:"How are successful learners different from people who wait without a plan?", model:"Successful learners set a clear goal and make a good step-by-step schedule, but people who wait have no plan at all.", why:"المقارنة مذكورة في القطعة: goal + schedule مقابل بدون خطة."},
      {q:"Why do you think believing in yourself is important for achieving your goals?", model:"Because believing in yourself gives you confidence and makes you work hard without giving up, so you can achieve your goal.", why:"سؤال رأي: الثقة بالنفس بتديك إصرار واستمرار."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What was Mr. Adam's advice to the children before entering the Magic Classroom?", model:"He told them that to succeed in the Magic Classroom they must show responsibility and work together.", why:"الفصل الأول: مستر آدم قال لهم إن النجاح محتاج مسئولية وتعاون."},
      {q:"How did the children manage to solve the first challenge?", model:"The first challenge was a locked box, and they opened it by sharing their ideas and working together as a team.", why:"الفصل الأول: الصندوق المقفول اتفتح بتبادل الأفكار (teamwork)."},
      {q:"(Critical Thinking) Why do you think sharing ideas is useful when facing a difficult problem?", model:"Because each student has a different idea, so when they share these ideas the group finds the best solution faster than one person working alone.", why:"سؤال تفكير: الأفكار المتعددة بتوصل لحل أحسن وأسرع."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"Ali doesn't play online games at all. (never)", model:"Ali never plays online games.", why:"never بتتحط قبل الفعل الأساسي وبتمنع استخدام not."},
      {q:"Emad is able to repair his computer alone. (can)", model:"Emad can repair his computer alone.", why:"be able to = can، وبعد can الفعل مصدر."},
      {q:"Hany never went to the club on Monday. (didn't)", model:"Hany didn't go to the club on Monday.", why:"مع didn't الفعل بيرجع للمصدر go."},
      {q:"It's important to wash your hands before meals. (should)", model:"You should wash your hands before meals.", why:"should + مصدر للتعبير عن النصيحة."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Adam is asking Nader about his father's job.",
     lines:[["Adam","What's your father's job, Nader?"],["Nader","He's a teacher."],["Adam","{1}"],["Nader","He works in Alexandria Prep School."],["Adam","{2}"],["Nader","He teaches English."],["Adam","Do his pupils like him?"],["Nader","{3}"]],
     items:[
      {model:"Where does he work?", why:"الرد بيتكلم عن المكان، يبقى السؤال عن مكان العمل."},
      {model:"What does he teach?", why:"الرد «He teaches English» يبقى السؤال عن المادة اللي بيدرّسها."},
      {model:"Yes, they do. / Yes, they love him.", why:"سؤال بـ Do بيتجاوب بـ Yes, they do."}
    ]},
    {t:"writing", title:"Write an Email of NINETY (90) words on: “A Day in Your Digital Life”", prompt:"اكتب إيميل ٩٠ كلمة عن يومك مع التكنولوجيا: تبدأ بصبحك، تستخدم إيه، وبعدها رأيك.",
     to:"adel@moe.com", from:"amgad@moe.com",
     model:"To: adel@moe.com\nFrom: amgad@moe.com\nSubject: A Day in My Digital Life\n\nDear Adel,\nI want to tell you about a day in my digital life. I wake up and check my phone for the time and the weather. At breakfast, I use my tablet to read the news and watch a short video about animals. At school, we use the smartboard in our science class and I search for information on the internet to finish my projects. In the evening, I play online games with my friends, but I turn off my phone before bedtime. I think technology makes my day easier and more fun, but I try not to use screens too much.\nBest wishes,\nAmgad",
     why:"الإيميل لازم يبقى فيه: To/From + تحية + المتن (٩٠ كلمة) + خاتمة، وفعل مضارع لأن اليوم روتين."}
  ]
},
{
  id:"g02", n:2, kind:"g", minutes:40,
  script:"To improve my English, I use different learning styles at home and at school. In English class, I try to sit at the front to see the board clearly. To practice writing, I write three to five sentences each day about what I did. I also watch videos because I learn better when I listen and see at the same time.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"The speaker sits at the ______ in English class to see clearly.", a:["front","the front"], why:"«I try to sit at the front to see the board clearly»."},
      {q:"To practice ______, the speaker writes 3-5 sentences each day.", a:["writing"], why:"«To practice writing, I write three to five sentences each day»."},
      {q:"Watching ______ helps the speaker listen and see at the same time.", a:["videos"], why:"«I also watch videos because I learn better when I listen and see»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"______ learners often make maps and charts to organize information.", o:["Auditory","Kinesthetic","Visual","Physical"], a:2, why:"الخرائط والجداول بتناسب المتعلم البصري (visual)."},
      {q:"The synonym of the word \"decision\" is ______.", o:["choice","risk","cause","question"], a:0, why:"decision = choice = قرار/اختيار."},
      {q:"We can learn cooperation and ______ from working in teams.", o:["leadership","distraction","failure","accident"], a:0, why:"العمل الجماعي بيعلم التعاون والقيادة (leadership)."},
      {q:"To change the verb \"develop\" into a noun, we add the suffix \"______\".", o:["-ful","-ment","-ist","-ness"], a:1, why:"develop + ment = development (اسم)."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["make","solve","advise","devices","creative"],
     text:"Teamwork teaches students cooperation and leadership; it also helps them to be {1} thinkers. Learning with others helps students to {2} new friends because they spend much time together doing projects and helping to {3} problems. Using modern digital {4} also creates powerful learning experiences.",
     items:[
      {a:["creative"], why:"creative thinkers = مفكرين مبدعين."},
      {a:["make"], why:"بنقول make friends = يكوّنوا صداقات."},
      {a:["solve"], why:"solve problems = يحلوا المشاكل."},
      {a:["devices"], why:"digital devices = أجهزة رقمية."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Ahmed is a university student who loves planting trees. One day, he heard that a park near his house needed more trees, but the city didn't have enough money. Ahmed decided to use social media to spread the word. He posted a message: \"Let's make our city greener! Join me to raise money and help plant trees.\" His friends shared the post with others. Unlike people who ignore community problems, Ahmed took action. Soon, many neighbors donated money and helped plant fifty trees, making Ahmed feel proud.",
     mcq:[
      {q:"The underlined word \"raise\" has the same meaning as ______.", o:["collect","connect","damage","spoil"], a:0, why:"raise money = collect money = يجمع فلوس."},
      {q:"The underlined pronoun \"He\" refers to ______.", o:["Ahmed's friend","Ahmed","the city","a neighbor"], a:1, why:"الضمير راجع على أحمد صاحب الفكرة."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about Ahmed, a student who used social media to collect money and plant trees in his city, and it shows that taking action helps the community.", why:"الفكرة العامة: طالب استخدم السوشيال ميديا لخدمة مجتمعه."},
      {q:"Why couldn't the city plant more trees in the park?", model:"Because the city didn't have enough money to buy the trees.", why:"السبب مذكور صريح: مفيش فلوس كفاية."},
      {q:"What happened after Ahmed's friends shared his post?", model:"Many neighbours donated money and helped plant fifty trees in the park.", why:"بعد المشاركة: تبرعات وزراعة ٥٠ شجرة."},
      {q:"Do you think Ahmed is a good citizen? Why?", model:"Yes, I think so, because he cared about his community and took action to make his city greener instead of ignoring the problem.", why:"سؤال رأي: المواطن الصالح بيساعد مجتمعه ويتصرف."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What did the glowing sign in front of the invisible bridge read?", model:"It said that only those with respect, ambition and courage can cross the bridge.", why:"الفصل الثاني: اللافتة المضيئة عند الكوبري غير المرئي."},
      {q:"How did the children manage to open the golden door at the end of the bridge?", model:"After many ideas failed and hours passed, Omar suggested that they sing together, and when they sang, the golden door opened. On the door were the words \"Determination opens every door. Never give up.\"", why:"الفصل الثاني: عمر اقترح الغنا الجماعي والوحدة كانت المفتاح، وعلى الباب مكتوب إن الإصرار بيفتح كل باب."},
      {q:"(Critical Thinking) Why do you think respect is important in teamwork?", model:"Because when everyone listens to each other and cares for each other, all the team members take part and the work becomes easier and better.", why:"الاحترام بيخلي كل واحد في الفريق يشارك ويسمع التاني."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"My brother cleans his room every Friday. (now)", model:"My brother is cleaning his room now.", why:"مع now بنستخدم المضارع المستمر is + v-ing."},
      {q:"She doesn't have the ability to make her own food. (can't)", model:"She can't make her own food.", why:"doesn't have the ability = can't، وبعدها الفعل مصدر."},
      {q:"Eat healthy food to feel strong. (If)", model:"If you eat healthy food, you will feel strong.", why:"If + مضارع، والنتيجة will + مصدر."},
      {q:"My plan is to study medicine in the future. (I am going)", model:"I am going to study medicine in the future.", why:"الخطة المستقبلية: am/is/are going to + مصدر."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Amgad is asking Omar about his favorite sport.",
     lines:[["Amgad","Do you like sport, Omar?"],["Omar","Yes, I do."],["Amgad","{1}"],["Omar","My favorite sport is handball."],["Amgad","{2}"],["Omar","I play handball at the club."],["Amgad","How often do you play it?"],["Omar","{3}"]],
     items:[
      {model:"What is your favorite sport?", why:"الرد بيقول رياضته المفضلة، يبقى السؤال عن الرياضة المفضلة."},
      {model:"Where do you play handball?", why:"الرد «at the club» يبقى السؤال عن المكان."},
      {model:"I play it twice a week. / I play it every Friday.", why:"سؤال How often بيتجاوب بتكرار (مرتين في الأسبوع…)."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “Your Favorite Learning Style”", prompt:"اكتب ٩٠ كلمة عن أسلوب تعلمك المفضل: هو إيه، بتعمل إيه بالظبط، وليه بيساعدك.",
     model:"My favorite learning style is the visual style. I learn best when I can see things, so I make mind maps and charts for every unit to organize the information. In class, I like to sit at the front and look at the board, and I use colored pens to underline the important words. At home, I watch short videos about the lesson before I read it. I think this style is useful for me because I remember pictures faster than words, and my marks in English are better now. Everyone should know his learning style to study in the right way.",
     why:"لازم تذكر: الأسلوب + أمثلة عملية + ليه مفيد ليك، في حدود ٩٠ كلمة."}
  ]
},
{
  id:"g03", n:3, kind:"g", minutes:40,
  script:"The monorail will improve the daily life of Egyptian citizens in many ways. First, it will reduce travel time, making it faster for people to move between different parts of the city. Second, it will help reduce pollution because it uses electricity instead of fuel, and it runs on a single rail so it never gets stuck in traffic.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"The monorail will reduce ______ time in big cities.", a:["travel"], why:"«it will reduce travel time»."},
      {q:"It helps reduce pollution because it uses ______ instead of fuel.", a:["electricity"], why:"«it uses electricity instead of fuel»."},
      {q:"The monorail runs above the ground on a single ______.", a:["rail"], why:"«it runs on a single rail»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"A/An ______ is success in reaching a goal after hard work.", o:["achievement","difficulty","accident","mistake"], a:0, why:"achievement = إنجاز/نجاح في الوصول لهدف."},
      {q:"Dr. Gamal Hemdan ______ the State Appreciation Award in 1986.", o:["lost","wasted","won","missed"], a:2, why:"won = كسب/حصل على الجايزة."},
      {q:"Mr. Nader is a wise man. The antonym of \"wise\" is ______.", o:["foolish","sensible","clever","polite"], a:0, why:"عكس wise (حكيم) هو foolish (أحمق)."},
      {q:"To give the opposite of the word \"regular\", we add the prefix \"______\".", o:["un-","ir-","dis-","in-"], a:1, why:"ir + regular = irregular."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["thinker","England","geography","politics","history"],
     text:"Dr. Gamal Hemdan was a famous Egyptian geographer and writer. He was born in Egypt in 1928. He studied {1} at Cairo University and later got his PhD from a university in {2}. He wasn't only a scientist, but also a deep {3}. He combined geography, history, and {4} to explain why Egypt is special.",
     items:[
      {a:["geography"], why:"درس الجغرافيا (geography) في جامعة القاهرة."},
      {a:["England"], why:"الدكتوراه كانت من جامعة في إنجلترا (England)."},
      {a:["thinker"], why:"deep thinker = مفكر عميق."},
      {a:["politics"], why:"دمج الجغرافيا والتاريخ والسياسة (politics)."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"People use many digital devices every day to help them with different tasks. One of the most important devices is the computer, which is used for work, school, and entertainment. Computers help us write documents and search the internet. Another useful device is the tablet; unlike heavy desktop computers, tablets are easy to carry and great for reading ebooks and watching videos. Headphones are also helpful because they allow us to listen to music and make calls quietly without disturbing others.",
     mcq:[
      {q:"Tablets are especially useful for ______.", o:["reading ebooks","watching videos","printing papers","both a & b"], a:3, why:"التابلت مفيد لقراءة الكتب الإلكترونية والفيديوهات (both a & b)."},
      {q:"The underlined word \"disturbing\" means ______.", o:["bothering","helping","teaching","thanking"], a:0, why:"disturbing = bothering = إزعاج."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about the digital devices we use every day, such as computers, tablets and headphones, and what each one is useful for.", why:"الفكرة العامة: الأجهزة الرقمية وفائدتها."},
      {q:"How are tablets different from desktop computers?", model:"Tablets are light and easy to carry, while desktop computers are heavy.", why:"المقارنة واضحة في القطعة: خفيف وسهل الحمل."},
      {q:"What do we use headphones for according to the text?", model:"We use them to listen to music and make calls quietly without disturbing others.", why:"مذكور صريح في آخر القطعة."},
      {q:"Which digital device do you think is most important for students? Why?", model:"I think the computer is the most important, because students use it to write documents, search the internet and do their school projects.", why:"سؤال رأي: اختار جهاز واذكر سبب من القطعة."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What did the children find inside the final room of the Magic Classroom?", model:"They found a glowing book resting on a crystal stand, and Mr. Adam was waiting for them there.", why:"الفصل الثالث: الكتاب المضيء على حامل كريستال."},
      {q:"What values appeared on the glowing book?", model:"Responsibility, curiosity, teamwork, respect, perseverance and courage.", why:"الفصل الثالث: ست قيم ظهرت على الكتاب."},
      {q:"(Critical Thinking) What lesson did the children learn from Mr. Adam in Chapter 3?", model:"They learnt that the real magic is not in the puzzles, but in the values they showed while solving them.", why:"الفصل الثالث: «السين الحقيقي في القيم مش في الألعاب»."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"She had the ability to make her own food. (was)", model:"She was able to make her own food.", why:"had the ability to = was able to."},
      {q:"My brother cleaned his room last week. (ago)", model:"My brother cleaned his room a week ago.", why:"last week = a week ago."},
      {q:"When I was young, I used to play football in the club. (played)", model:"When I was young, I played football in the club.", why:"used to + مصدر = الماضي البسيط."},
      {q:"She has an intention to be a graphic designer. (going)", model:"She is going to be a graphic designer.", why:"has an intention to = is going to."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Rawan and Malak are discussing their favorite apps.",
     lines:[["Rawan","Did you try any new apps recently, Malak?"],["Malak","Yes, I started using a fitness app."],["Rawan","{1}"],["Malak","It helps me follow my healthy diet. What about you?"],["Rawan","I am using a language learning app. How {2}"],["Malak","I use my fitness app every day. Why do you use your language app?"],["Rawan","{3}"]],
     items:[
      {model:"What does it help you with?", why:"الرد «It helps me follow my healthy diet» يبقى السؤال عن الفايدة."},
      {model:"often do you use it?", why:"الرد «every day» يبقى السؤال How often…?"},
      {model:"I use it to improve my English. / Because I want to learn English.", why:"سؤال Why بيتجاوب بـ to + مصدر أو Because."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “A Famous Egyptian Person You Admire (Dr. Samira Moussa)”", prompt:"اكتب ٩٠ كلمة عن الدكتورة سميرة موسى: مين هي، درست إيه، عملت إيه، وليه بتعجبك.",
     model:"Dr. Samira Moussa is a famous Egyptian scientist who was born in Egypt in 1917. She showed a great love for science from a young age and studied hard until she became one of the first Egyptian women to get a PhD in atomic radiation. She believed that science should be used for peace and to improve people's lives, and she taught students at Cairo University. I admire her because she worked hard, she was brave and she helped her country. She is a real role model for every Egyptian girl who loves science.",
     why:"لازم تغطي: مين هي + تعليمها + إنجازاتها + ليه بتعجبك، في حدود ٩٠ كلمة."}
  ]
},
{
  id:"g04", n:4, kind:"g", minutes:40,
  script:"Every day, we make many decisions. Some are small, like choosing clothes, while others are big and can affect our future. Making smart choices is important because all choices have consequences. To make smart choices, consider all your options and focus on what is most important for you.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Big decisions can affect our ______.", a:["future"], why:"«others are big and can affect our future»."},
      {q:"Making smart choices is important because all choices have ______.", a:["consequences"], why:"«all choices have consequences»."},
      {q:"To make smart choices, you should consider all your ______.", a:["options"], why:"«consider all your options»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"______ means to act with care and think of how your actions affect others.", o:["Careless","Responsible","Nervous","Shy"], a:1, why:"responsible = مسؤول وبيتصرف باهتمام بالآخرين."},
      {q:"To stop doing something when it becomes difficult is to ______ up.", o:["give","take","make","keep"], a:0, why:"give up = يستسلم ويبطل."},
      {q:"Climbing a high mountain without preparation is a big ______.", o:["benefit","risk","prize","reward"], a:1, why:"بدون تحضير = مجازفة كبيرة (risk)."},
      {q:"His project has a positive impact on us. The antonym of \"positive\" is ______.", o:["helpful","negative","fair","careful"], a:1, why:"عكس positive هو negative."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["impact","injury","make","take","injured"],
     text:"Last holiday, I had to {1} a big decision. I wanted to {2} part in a running competition. I asked my mother's advice, which had a great {3} on my choice. Before I started training, I had a bad {4}, so I decided to rest and recover fully.",
     items:[
      {a:["make"], why:"make a decision = تاخد قرار."},
      {a:["take"], why:"take part in = تشارك في."},
      {a:["impact"], why:"had a great impact on = كان ليه تأثير كبير على."},
      {a:["injury"], why:"bad injury = إصابة (اسم)."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Dr. Bassim is a kind doctor who works in a small hospital in a quiet village. He lives with his family in a cozy house with a lovely garden where his wife grows colorful flowers and green plants. Every morning, Dr. Bassim drives carefully to the hospital to examine sick patients. All his patients love and respect him because he is patient and helpful. Unlike busy city doctors who rush all day, Dr. Bassim always takes time to listen to everyone. In the evening, he enjoys relaxing with his family.",
     mcq:[
      {q:"Dr. Bassim works in a small ______ in a village.", o:["hospital","school","theater","company"], a:0, why:"هو دكتور بيشتغل في مستشفى صغير (hospital)."},
      {q:"The underlined word \"friendly\" in similar descriptions means ______.", o:["kind","bad","cruel","angry"], a:0, why:"friendly = kind = ودود وطيب."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about Dr. Bassim, a kind village doctor who loves his family, cares for his patients and always takes time to listen to them.", why:"الفكرة العامة: دكتور طيب في قرية وبيهتم بمرضاه."},
      {q:"Why do all patients love and respect Dr. Bassim?", model:"Because he is patient and helpful, and he always takes time to listen to everyone.", why:"السبب مذكور في القطعة: صبور ومتعاون وبيسمع الكل."},
      {q:"How is Dr. Bassim different from busy city doctors?", model:"Busy city doctors rush all day, but Dr. Bassim always takes time to listen to every patient.", why:"المقارنة صريحة في القطعة (Unlike busy city doctors)."},
      {q:"What lesson can we learn from Dr. Bassim's behavior?", model:"We learn that we should be kind, patient and helpful, and give people our time and attention.", why:"سؤال استنتاج: الطيبة والصبر والاهتمام بالناس."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What project did the children decide to build for the annual invention fair?", model:"They decided to build a water-saving machine.", why:"قصة The Dream Team، الفصل الأول: المشروع جهاز لتوفير المياه."},
      {q:"Why did Lily feel left out at the beginning of their first meeting?", model:"Because Omar wanted to take the lead and finish quickly, and her ideas were ignored.", why:"الفصل الأول: عمر سيطر على الاجتماع وأفكار ليلي اتأجلت."},
      {q:"(Critical Thinking) Why do you think honesty and fairness are important when working in a team?", model:"Because when everyone is fair and honest, every member's ideas matter and nobody feels left out, so the team works together and finishes the work.", why:"الصدق والعدل بيخلوا كل عضو له دور ومحدش يحس إنه مستبعد."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"You should eat less sugar to be healthy. (If)", model:"If you eat less sugar, you will be healthy.", why:"If + مضارع، والنتيجة will + مصدر."},
      {q:"I advise you not to waste your time. (shouldn't)", model:"You shouldn't waste your time.", why:"advise you not to = shouldn't."},
      {q:"I always go to school early. (never)", model:"I never go to school late.", why:"always + early = never + late (نفس المعنى)."},
      {q:"They have decided to join the football team. (are going)", model:"They are going to join the football team.", why:"have decided to = are going to."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Maged and Fares are talking about healthy food.",
     lines:[["Maged","What types of food should we eat to keep healthy, Fares?"],["Fares","We should eat dairy products, fruits, and vegetables."],["Maged","{1}"],["Fares","Because dairy products help us have strong bones."],["Maged","Do you like eating a lot of sugar?"],["Fares","{2}"],["Maged","What else should we do to stay fit?"],["Fares","{3}"]],
     items:[
      {model:"Why should we eat dairy products?", why:"الرد بيبدأ بـ Because يبقى السؤال بـ Why."},
      {model:"No, I don't. / No, I try to eat less sugar.", why:"سؤال بـ Do بيتجاوب بـ No, I don't."},
      {model:"We should exercise every day and drink a lot of water.", why:"نصيحة عن اللياقة: should + مصدر."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “A Smart Decision You Made”", prompt:"اكتب ٩٠ كلمة عن قرار ذكي أخدته: القرار إيه، فكرت فيه إزاي، ونتيجته إيه.",
     model:"Last year, I made a smart decision. I was spending a lot of time playing games on my phone, and my marks in English were not good. I thought about the positive and negative sides of my choice, and I decided to study for one hour every day before I played. I also asked my teacher for advice, and she told me to read a short story every week. At first it was difficult, but after two months my marks became much better. This decision taught me that thinking carefully before choosing gives you a better future.",
     why:"لازم تذكر: القرار + التفكير (positive/negative) + النتيجة + الدرس."}
  ]
},
{
  id:"g05", n:5, kind:"g", minutes:40,
  script:"Hoda and her family visited Hurghada last year and stayed in a fantastic resort on the beach. The sea was clear and warm, so they went swimming every day. They saw lots of colorful fish in the water and were very happy to meet friendly tourists from around the world.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Hoda and her family went ______ every day in Hurghada.", a:["swimming"], why:"«they went swimming every day»."},
      {q:"They saw lots of colorful ______ in the clear sea.", a:["fish"], why:"«They saw lots of colorful fish in the water»."},
      {q:"They were happy to meet friendly ______ there.", a:["tourists"], why:"«meet friendly tourists from around the world»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"My friend has a strong ______ for painting and drawing.", o:["passion","difficulty","accident","mistake"], a:0, why:"passion for = شغف بـ."},
      {q:"The synonym of the word \"ambition\" is ______.", o:["goal","risk","cause","problem"], a:0, why:"ambition = goal = طموح/هدف."},
      {q:"Dr. Farouk El-Baz helped Apollo ______ select safe landing sites on the moon.", o:["astronauts","doctors","farmers","bakers"], a:0, why:"رواد الفضاء (astronauts) هم اللي نزلوا على القمر."},
      {q:"To make the noun for a person from the verb \"design\", we add the suffix \"______\".", o:["-er","-ful","-ment","-ist"], a:0, why:"design + er = designer (اسم شخص)."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["confidence","confident","designer","art","talent"],
     text:"My dream is to become a graphic {1}. I enjoy drawing and using modern technology. Last summer, I joined a free {2} program in my city. It was hard work, but I learned a lot. My teacher said I have a real {3}, and that made me feel very {4}.",
     items:[
      {a:["designer"], why:"graphic designer = مصمم جرافيك."},
      {a:["art"], why:"art program = برنامج فني."},
      {a:["talent"], why:"real talent = موهبة حقيقية."},
      {a:["confident"], why:"بعد feel بنستخدم صفة: confident."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Saving electricity is important for both our families and the environment. One simple way to save power is by turning off lights and unplugging phone chargers when we leave a room. Unlike wasting energy with old lamps, using energy-efficient bulbs and natural sunlight during the day saves a lot of electricity. In summer, we can set the air conditioner to 24°C and use fans to cool down. By following these easy habits, we protect our planet and save money.",
     mcq:[
      {q:"To save electricity, we should ______ when leaving a room.", o:["turn on lamps","turn off lights","leave chargers plugged in","use heaters"], a:1, why:"نطفي الأنوار ونفصل الشواحن (turn off lights)."},
      {q:"The text suggests using ______ instead of lamps during the day.", o:["fans","natural sunlight","candles","heaters"], a:1, why:"ضوء الشمس الطبيعي (natural sunlight) بدل اللمبات."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about simple ways to save electricity at home, such as turning off lights, using natural sunlight and setting the air conditioner to 24°C, to protect the planet and save money.", why:"الفكرة العامة: طرق توفير الكهرباء وفايدتها."},
      {q:"How should we use the air conditioner in summer to save energy?", model:"We should set it to 24°C and use fans to cool down.", why:"مذكور صريح في القطعة."},
      {q:"Why is natural sunlight better than lamps during the day?", model:"Because it is free and it saves a lot of electricity, so we protect the planet and save money.", why:"ضوء النهار بيوفر كهرباء وفلوس."},
      {q:"What other habit can you do at home to save energy?", model:"I can turn off the TV and the computer when I am not using them, and I can take a short shower instead of a long one.", why:"سؤال رأي: أي عادة توفير مناسبة."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"How did the team react when Karim made a mistake while building the machine?", model:"Nobody blamed him. They helped him fix the mistake and carried on with the work.", why:"The Dream Team، الفصل الثاني: محدش لامه، ساعدوه وكمّلوا."},
      {q:"How did the water-saving machine work when it was finished?", model:"It used rainwater: it watered the plants and cleaned the small paths, and at last the machine was ready.", why:"الفصل الثاني: الجهاز استخدم مياه الأمطار وكان بيروي الزرع وينضف الممرات الصغيرة."},
      {q:"(Critical Thinking) Why do you think the team felt proud even before the competition started?", model:"Because they had built the machine themselves, worked as a team, respected each other's ideas and never gave up, and that is a real achievement.", why:"الفصل الثالث: الفخر كان في الشغل الجماعي نفسه مش في الجايزة."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"I think it will rain as there are dark clouds. (going)", model:"It is going to rain as there are dark clouds.", why:"توقع مبني على دليل (dark clouds) = be going to."},
      {q:"I intend to travel abroad next week. (I am)", model:"I am going to travel abroad next week.", why:"intend to = am going to."},
      {q:"He has decided to buy a new mobile. (going)", model:"He is going to buy a new mobile.", why:"has decided to = is going to."},
      {q:"Usually, my sister walks to school. (always)", model:"My sister always walks to school.", why:"usually = always تقريبًا، والظرف قبل الفعل الأساسي."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Karim and Adel are talking about their hobbies and free time.",
     lines:[["Karim","Hi Adel! I like playing sports. What about you?"],["Adel","I like painting and drawing."],["Karim","That's cool! {1}"],["Adel","Yes, I play basketball at the club."],["Karim","I also like watching films. {2}"],["Adel","I like action and adventure films."],["Karim","How often do you watch films?"],["Adel","{3}"]],
     items:[
      {model:"Do you play any sports?", why:"الرد «Yes, I play basketball» يبقى السؤال بـ Do you play…?"},
      {model:"What kind of films do you like?", why:"الرد بيتكلم عن نوع الأفلام (action and adventure)."},
      {model:"I watch films twice a week.", why:"سؤال How often بيتجاوب بتكرار."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “My Dream Job”", prompt:"اكتب ٩٠ كلمة عن وظيفة أحلامك: هي إيه، ليه بتحبها، ومحتاج تتعلم إيه.",
     model:"My dream job is to be an engineer. I love machines and buildings, and I always watch videos about how they are made. I am good at maths and science, and I enjoy solving problems with my friends. To achieve my dream, I must study hard at school and join the engineering faculty after the secondary certificate. I also need to learn English well, because most of the new books about engineering are in English. I know it is not easy, but I will work hard and never give up until my dream comes true.",
     why:"لازم تذكر: الوظيفة + السبب + اللي محتاج تتعلمه + إصرار."}
  ]
},
{
  id:"g06", n:6, kind:"g", minutes:40,
  script:"Adel learned about global citizenship in his English class. He was astonished to find out that small actions could make a big difference. Adel joined a clean-up event at the park and started using less plastic at home. He now encourages his friends to take care of the world.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Adel learned about global citizenship in his ______ class.", a:["English"], why:"«in his English class»."},
      {q:"Adel joined a clean-up event at the ______.", a:["park"], why:"«joined a clean-up event at the park»."},
      {q:"He started using less ______ at home to protect the environment.", a:["plastic"], why:"«started using less plastic at home»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"______ means to do your duty and take care of something.", o:["Responsibility","Difficulty","Simplicity","Distraction"], a:0, why:"responsibility = مسؤولية: تعمل واجبك وتهتم."},
      {q:"We can ______ in beach clean-ups to save the oceans.", o:["participate","waste","pollute","ignore"], a:0, why:"participate in = نشارك في."},
      {q:"A ______ gives his time and effort to help others for free.", o:["volunteer","mechanic","pilot","baker"], a:0, why:"volunteer = متطوع بيساعد ببلاش."},
      {q:"The antonym of the word \"waste\" is \"______\".", o:["save","destroy","lose","throw"], a:0, why:"عكس waste (يهدر) هو save (يوفر)."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["kept","keep","diversity","part","waste"],
     text:"Oceans connect people from many cultures and countries, showing the beauty of {1} around us. We all share the sea, so it is our duty to {2} it safe. We can take {3} in clean-ups, teach others about saving oceans, and reduce {4} at home and at school.",
     items:[
      {a:["diversity"], why:"beauty of diversity = جمال التنوع."},
      {a:["keep"], why:"بعد to بنستخدم المصدر: keep it safe."},
      {a:["part"], why:"take part in = نشارك في."},
      {a:["waste"], why:"reduce waste = نقلل الهدر/المخلفات."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Driving normal cars that burn petrol is harmful to our environment because they produce carbon emissions. Using clean transportation is a smart solution to protect our planet. Electric vehicles are modern cars that connect to an electricity supply at a charging station to get power. Unlike normal cars, electric cars are quiet and do not pollute the air. By 2030, there will be many more electric vehicles on the roads, helping cities become cleaner and healthier.",
     mcq:[
      {q:"Clean transportation produces less carbon ______ than normal cars.", o:["emissions","metals","water","soil"], a:0, why:"carbon emissions = انبعاثات كربون."},
      {q:"The underlined word \"normal\" is the opposite of ______.", o:["unusual","simple","fast","small"], a:0, why:"عكس normal هو unusual (غير عادي)."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about electric vehicles as clean transportation that protects the environment, because they are quiet and do not pollute the air.", why:"الفكرة العامة: العربيات الكهربائية كوسيلة نقل نظيفة."},
      {q:"How do electric vehicles get the power they need to move?", model:"They connect to an electricity supply at a charging station to get power.", why:"مذكور صريح: محطة شحن وكهرباء."},
      {q:"How are electric vehicles better than normal cars?", model:"They are quiet and they do not pollute the air, and they produce less carbon emissions.", why:"المقارنة في القطعة: هادية ومش بتلوث الهوا."},
      {q:"Why do you think countries encourage using electric cars by 2030?", model:"To reduce pollution and carbon emissions, so cities become cleaner and healthier for people.", why:"سؤال استنتاج: تقليل التلوث وتنضيف المدن."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"How did Sara and her team present their project at the Invention Fair?", model:"They explained their Water-Saving Machine clearly and confidently, and Sara said they wanted to create something with a purpose to help their village.", why:"The Dream Team، الفصل الثالث: العرض كان بثقة وسبب المشروع مساعدة القرية."},
      {q:"Why did the teacher call Sara and her team \"the real winners\" even though another team won first prize?", model:"Because they showed honesty, cooperation and teamwork, and the teacher said these values are more important than any trophy.", why:"الفصل الثالث: المدرس قال إن القيم أهم من الكأس."},
      {q:"(Critical Thinking) Do you agree that good values are more important than winning a trophy? Why?", model:"Yes, I agree, because a trophy is only a prize for one day, but honesty, respect and teamwork stay with you and help you all your life.", why:"سؤال رأي: القيم بتفضل مع الإنسان أكتر من الجايزة."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"It isn't allowed for visitors to smoke in hospitals. (mustn't)", model:"Visitors mustn't smoke in hospitals.", why:"isn't allowed = mustn't (ممنوع)."},
      {q:"It is necessary to obey the school rules. (must)", model:"You must obey the school rules.", why:"it is necessary = must (ضروري)."},
      {q:"He goes to school by bus at all times. (always)", model:"He always goes to school by bus.", why:"at all times = always، والظرف قبل الفعل الأساسي."},
      {q:"Come early or you will be punished. (If)", model:"If you don't come early, you will be punished.", why:"or = If you don't…"}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Mona and Amina are talking about last weekend.",
     lines:[["Mona","Where did you go last Friday, Amina?"],["Amina","We went to Alexandria."],["Mona","{1}"],["Amina","We stayed in a nice hotel near the sea."],["Mona","{2}"],["Amina","We traveled by car."],["Mona","Did you enjoy your time there?"],["Amina","{3}"]],
     items:[
      {model:"Where did you stay?", why:"الرد بيتكلم عن مكان الإقامة (a nice hotel)."},
      {model:"How did you travel?", why:"الرد «by car» يبقى السؤال عن وسيلة السفر."},
      {model:"Yes, we did. / Yes, we enjoyed it a lot.", why:"سؤال بـ Did بيتجاوب بـ Yes, we did."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “Being a Good Global Citizen”", prompt:"اكتب ٩٠ كلمة عن المواطن العالمي الصالح: بيعمل إيه، وإزاي ده بيساعد العالم.",
     model:"A good global citizen cares about the whole world, not only his own country. He keeps his school and his street clean and saves water and electricity at home. He takes part in clean-up events and uses less plastic to protect the oceans. He also respects people from different cultures and helps anyone who needs help. I try to be a good global citizen by turning off the lights, recycling paper and encouraging my friends to take care of our planet. If everyone does small good actions, the world will become a better place for all of us.",
     why:"لازم تذكر: صفات المواطن العالمي + أمثلة عملية + أثرها على العالم."}
  ]
},
{
  id:"g07", n:7, kind:"g", minutes:40,
  script:"Egypt has launched its first hybrid bus in Aswan. It runs on both electricity and diesel, helping reduce pollution and protect the environment. The bus was made by an Egyptian company and includes modern technology like smart navigation and quiet engines.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Egypt launched its first hybrid bus in ______.", a:["Aswan"], why:"«its first hybrid bus in Aswan»."},
      {q:"The hybrid bus runs on both ______ and diesel.", a:["electricity"], why:"«runs on both electricity and diesel»."},
      {q:"It helps reduce ______ and protect the environment.", a:["pollution"], why:"«helping reduce pollution»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"A ______ is an interactive board used in classrooms for teaching lessons.", o:["smartboard","webcam","printer","speaker"], a:0, why:"السبورة الذكية (smartboard) لوح تفاعلي في الفصل."},
      {q:"______ is related to hands-on activities and physical action.", o:["Visual","Auditory","Kinesthetic","Digital"], a:2, why:"kinesthetic = حركي/بالأنشطة العملية."},
      {q:"To make the opposite of the word \"honest\", we add the prefix \"______\".", o:["dis-","un-","ir-","im-"], a:0, why:"dis + honest = dishonest."},
      {q:"Working hard helps students ______ their goals.", o:["achieve","miss","lose","waste"], a:0, why:"achieve goals = يحققوا أهدافهم."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["keyboard","smartboard","technology","microphone","printer"],
     text:"I use many digital devices to complete my school tasks every day. Sometimes, I have to record a presentation for class, so I use the {1}. At school, my teacher uses a {2} to show us pictures and videos. At home, I type my assignments using the {3} and print them with the {4}.",
     items:[
      {a:["microphone"], why:"تسجيل عرض صوتي = ميكروفون."},
      {a:["smartboard"], why:"عرض الصور والفيديوهات في الفصل = سبورة ذكية."},
      {a:["keyboard"], why:"بنكتب بالكيبورد."},
      {a:["printer"], why:"بنطبع بالطابعة."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"New Alamein is a marvelous fourth-generation city on the North Coast of Egypt. Designed with advanced technology and smart urban planning, the city has a strong positive impact on tourism and the economy. It has sandy beaches, luxury resorts, international restaurants, and cultural centers that show Egypt's rich history. Unlike crowded old cities, New Alamein offers wide green areas, modern universities, and clean energy, making it a symbol of progress for Egypt.",
     mcq:[
      {q:"New Alamein City is located on the ______ Coast of Egypt.", o:["Red","North","East","South"], a:1, why:"العلمين الجديدة على الساحل الشمالي (North Coast)."},
      {q:"The underlined word \"marvelous\" means ______.", o:["wonderful","boring","dirty","small"], a:0, why:"marvelous = wonderful = رائع."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about New Alamein, a modern fourth-generation city on the North Coast that has advanced technology, tourism and clean energy, and it is a symbol of progress for Egypt.", why:"الفكرة العامة: العلمين الجديدة مدينة حديثة ورمز للتقدم."},
      {q:"What do the cultural centers in New Alamein show?", model:"They show Egypt's rich history.", why:"مذكور صريح في القطعة."},
      {q:"How is New Alamein different from crowded old cities?", model:"It offers wide green areas, modern universities and clean energy.", why:"المقارنة صريحة (Unlike crowded old cities)."},
      {q:"Why do you think New Alamein attracts thousands of tourists every year?", model:"Because it has sandy beaches, luxury resorts, international restaurants and cultural centers, and it is a clean modern city.", why:"سؤال استنتاج من مميزات المدينة في القطعة."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"Where did the children walk through at the beginning of \"The Magic Classroom\"?", model:"They walked through a glowing door into the Magic Classroom, a room full of floating puzzles and shining books.", why:"The Magic Classroom، الفصل الأول: الباب المضيء."},
      {q:"How did Zain encourage Omar when Omar felt nervous?", model:"Zain and the other friends cheered him on and reminded him that he was not alone, so Omar took a deep breath and stepped onto the bridge.", why:"الفصل الثاني: صحابه شجعوه وفكروه إنه مش لوحده، فخد نفس ودخل الكوبري."},
      {q:"(Critical Thinking) What happens when friends encourage each other during hard tasks?", model:"They become braver, they do not give up, and they finish the task together, even when it looks impossible.", why:"سؤال تفكير: التشجيع بيدي شجاعة واستمرار."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"Do you go on the internet to find information? (online)", model:"Do you go online to find information?", why:"on the internet = online."},
      {q:"We do experiments in the lab right now. (are)", model:"We are doing experiments in the lab right now.", why:"right now = مضارع مستمر are + v-ing."},
      {q:"Where did your father spend his last weekend? (was)", model:"Where was your father last weekend?", why:"spend the weekend = يكون في المكان، فبنستخدم was."},
      {q:"People aren't allowed to smoke in hospitals. (mustn't)", model:"People mustn't smoke in hospitals.", why:"aren't allowed = mustn't."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Nabil and Nasser are talking about their summer vacation.",
     lines:[["Nasser","How are you, Nabil? Nice to see you again."],["Nabil","I am fine, thank you."],["Nasser","{1}"],["Nabil","I helped out at a local community project."],["Nasser","{2}"],["Nabil","We cleaned up litter in the park. What about you?"],["Nasser","{3}"]],
     items:[
      {model:"What did you do in the summer vacation?", why:"الرد بيتكلم عن نشاط عمله في الأجازة."},
      {model:"What did you do in the project?", why:"الرد «We cleaned up litter» يبقى السؤال عن تفاصيل الشغل."},
      {model:"I visited my grandparents and read some books.", why:"إجابة حرة عن أجازته (What about you?)."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “How Teamwork Develops Your Skills”", prompt:"اكتب ٩٠ كلمة عن إزاي العمل الجماعي بينمّي مهاراتك.",
     model:"Teamwork is very important for students because it develops many skills. When we work in a group, we learn to listen to other ideas and to respect everyone in the team. We also learn leadership when we organize the work and divide the tasks between us. Teamwork makes us more confident, because we speak in front of our friends and share our opinions. It also teaches us how to solve problems together when an idea fails. I think students who work in teams become better learners and better people in the future.",
     why:"لازم تذكر: مهارات محددة (سمع، قيادة، ثقة، حل مشاكل) + أثرها عليك."}
  ]
},
{
  id:"g08", n:8, kind:"g", minutes:40,
  script:"Hi, I'm Ahmed, a twelve-year-old student. I've learned how to study better this year. First, I organize my notes in folders so I can find them easily. I study in a quiet room and turn off my phone to avoid distractions. When it is hard to focus, I take short breaks to relax.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Ahmed organizes his notes in ______ to find them easily.", a:["folders"], why:"«I organize my notes in folders»."},
      {q:"He turns off his ______ while studying to avoid distractions.", a:["phone"], why:"«turn off my phone to avoid distractions»."},
      {q:"Ahmed takes short ______ to relax when studying is hard.", a:["breaks"], why:"«I take short breaks to relax»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"______ are visual tools used to organize information clearly.", o:["Mind maps","Speakers","Headphones","Webcams"], a:0, why:"الخرائط الذهنية (mind maps) أداة بصرية لتنظيم المعلومات."},
      {q:"The word \"consequence\" has the same meaning as \"______\".", o:["result","cause","question","rule"], a:0, why:"consequence = result = نتيجة."},
      {q:"To ______ means to give your time to help others without being paid.", o:["volunteer","compete","ignore","blame"], a:0, why:"volunteer = يتطوع بدون أجر."},
      {q:"To make the opposite of the word \"responsible\", we add the prefix \"______\".", o:["ir-","un-","dis-","in-"], a:0, why:"ir + responsible = irresponsible."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["memorize","learning","regularly","skills","techniques"],
     text:"Learning how to learn is one of the most important {1} for students. Every person has a different {2} style. Good learners don't just {3} information; they understand it. They ask questions, take notes, and review {4} to succeed.",
     items:[
      {a:["skills"], why:"أهم المهارات (skills) للطلاب."},
      {a:["learning"], why:"learning style = أسلوب التعلم."},
      {a:["memorize"], why:"مش بس يحفظوا (memorize) المعلومات."},
      {a:["regularly"], why:"review regularly = يراجعوا بانتظام."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Farida Osman is a famous Egyptian swimmer who was born in Cairo in 1995. She started swimming when she was only five years old and practiced every day to become faster. In 2017, Farida won a bronze medal at the World Championships, becoming the first Egyptian woman to win a swimming medal at that level. Unlike people who give up after a loss, Farida worked harder and won many international medals. She loves Egypt and inspires young athletes to believe in themselves.",
     mcq:[
      {q:"Farida Osman started swimming when she was ______ years old.", o:["five","ten","fifteen","seventeen"], a:0, why:"بدأت السباحة وعمرها خمس سنين."},
      {q:"The underlined word \"tournaments\" in sports means ______.", o:["competitions","holidays","schools","hospitals"], a:0, why:"tournaments = competitions = بطولات/مسابقات."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about Farida Osman, the famous Egyptian swimmer who worked hard, won international medals and inspires young athletes.", why:"الفكرة العامة: فريدة عثمان قدوة في السباحة."},
      {q:"What special achievement did Farida make in 2017?", model:"She won a bronze medal at the World Championships and became the first Egyptian woman to win a swimming medal at that level.", why:"مذكور صريح: ميدالية برونزية ٢٠١٧ وأول مصرية."},
      {q:"How does Farida react when facing challenges?", model:"She works harder and never gives up after a loss.", why:"Unlike people who give up, she worked harder."},
      {q:"Why do you think Farida Osman is a great role model for young athletes?", model:"Because she started young, worked hard every day, won international medals and believes in herself, and she still loves Egypt and encourages young people.", why:"سؤال رأي مبني على صفاتها في القطعة."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What message was written on the golden door in Chapter 2 of \"The Magic Classroom\"?", model:"On the door were written the words: \"Determination opens every door, and never give up.\"", why:"الفصل الثاني: الكلمات المكتوبة على الباب الدهبي."},
      {q:"What made the invisible bridge appear beneath the children's feet?", model:"Their kind words and brave steps as they walked holding hands and encouraging each other, so the bridge appeared slowly under their feet.", why:"الفصل الثاني: الكلام الطيب والخطوات الجريئة هم اللي بنوا الكوبري."},
      {q:"(Critical Thinking) How can determination help you in your school life?", model:"It helps me keep studying when a lesson is difficult, try again after a low mark and never give up until I understand the subject.", why:"سؤال تفكير: الإصرار في المذاكرة والمحاولة تاني."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"I start my day by checking my phone. (always)", model:"I always start my day by checking my phone.", why:"always بتتحط قبل الفعل الأساسي."},
      {q:"Listen to the coach to avoid injury. (should)", model:"You should listen to the coach to avoid injury.", why:"الأمر بالنصيحة = should + مصدر."},
      {q:"She is going to travel to Paris next month. (intends)", model:"She intends to travel to Paris next month.", why:"is going to = intends to."},
      {q:"Although I was tired, I kept working. (but)", model:"I was tired, but I kept working.", why:"Although + جملة = جملة + but + جملة."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Joury and Talia are talking about the digital devices they use.",
     lines:[["Joury","Hi Talia! What digital device do you use to write assignments?"],["Talia","I use the keyboard on my computer."],["Joury","{1}"],["Talia","I use my headphones when I listen to music."],["Joury","{2}"],["Talia","I use the webcam to make video calls with my friends."],["Joury","Do you have a printer at home?"],["Talia","{3}"]],
     items:[
      {model:"What do you use your headphones for?", why:"الرد بيتكلم عن استخدام السماعات."},
      {model:"What do you use the webcam for?", why:"الرد «to make video calls» يبقى السؤال عن استخدام الكاميرا."},
      {model:"Yes, I do. / No, I don't.", why:"سؤال بـ Do بيتجاوب بـ Yes/No."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “Our Responsibility Towards the Environment”", prompt:"اكتب ٩٠ كلمة عن مسؤوليتنا ناحية البيئة: المشاكل وإيه اللي نعمله.",
     model:"We all share one planet, so protecting the environment is our responsibility. There are many problems around us, like pollution, rubbish in the streets and too much plastic in the sea. We can help by keeping our school and our street clean, saving water and electricity, and using less plastic. We should also plant trees and take part in clean-up events with our friends. Small actions from everyone make a big difference. If we all do our part, our country will be cleaner and healthier for the next generation.",
     why:"لازم تذكر: المشكلة + أفعال عملية (save, reduce, plant) + النتيجة."}
  ]
},
{
  id:"g09", n:9, kind:"g", minutes:40,
  script:"My role model is my mother. She works very hard every day and always helps others. Even when she is tired, she smiles and takes care of our family. She inspires me to work hard at school and never give up when things are difficult.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"The speaker's role model is her ______.", a:["mother"], why:"«My role model is my mother»."},
      {q:"Her mother always smiles and takes care of their ______.", a:["family"], why:"«takes care of our family»."},
      {q:"Her mother inspires her to work hard at ______.", a:["school"], why:"«work hard at school»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"A ______ is someone you admire and try to be like.", o:["role model","tourist","stranger","beginner"], a:0, why:"role model = قدوة بتعجبك وتحب تبقى زيه."},
      {q:"To ______ means not to listen or give attention to someone.", o:["ignore","respect","encourage","support"], a:0, why:"ignore = يتجاهل."},
      {q:"We use the collocation \"______ goals\" when talking about future plans.", o:["achieve","eat","drink","sleep"], a:0, why:"achieve goals = تحقيق الأهداف."},
      {q:"To make the opposite of the word \"tidy\", we add the prefix \"______\".", o:["un-","ir-","dis-","im-"], a:0, why:"un + tidy = untidy."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["hero","kidney","strengths","inspires","healthier"],
     text:"Dr. Mohamed Ghoniem is a famous Egyptian doctor and a {1} to many people. He is a {2} doctor who worked hard to help patients with diseases. He developed new methods for transplants and {3} many young doctors to make communities stronger and {4}.",
     items:[
      {a:["hero"], why:"a hero to many people = بطل/قدوة لناس كتير."},
      {a:["kidney"], why:"kidney doctor = دكتور كلى (زراعة الكلى)."},
      {a:["inspires"], why:"inspires young doctors = يلهم الأطباء الشباب."},
      {a:["healthier"], why:"stronger and healthier = أقوى وأصح."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Sara had to decide between joining a beach clean-up with her classmates or staying home to relax. It was a difficult decision because she was tired after a long school week. However, Sara knew that plastic trash harms sea turtles and fish. Unlike people who only think about their comfort, Sara wanted to be a responsible citizen. She joined the clean-up, collected three bags of plastic, and made new friends. At the end of the day, Sara felt proud of her positive impact.",
     mcq:[
      {q:"Sara had to choose between cleaning the beach and ______.", o:["going shopping","staying home to relax","studying math","visiting a museum"], a:1, why:"الاختيار كان بين التنضيف والراحة في البيت."},
      {q:"The underlined word \"harms\" means ______.", o:["hurts or damages","protects","feeds","cleans"], a:0, why:"harms = hurts or damages = بيأذي."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about Sara, who chose to join a beach clean-up instead of relaxing at home because she wanted to be a responsible citizen and protect the sea animals.", why:"الفكرة العامة: قرار سارة والمسؤولية ناحية البيئة."},
      {q:"Why did Sara decide to join the beach clean-up?", model:"Because she knew that plastic trash harms sea turtles and fish, and she wanted to be a responsible citizen.", why:"السبب مذكور: البلاستيك بيأذي السلاحف والسمك."},
      {q:"How is Sara different from people who only think about their comfort?", model:"She thought about the environment and the sea animals, not only about her own rest, and she took action and joined the clean-up.", why:"المقارنة صريحة في القطعة."},
      {q:"What lesson can we learn from Sara's story?", model:"We learn that we should be responsible citizens and help protect the environment, even when it is difficult or when we are tired.", why:"الدرس: المسؤولية والعمل للبيئة."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What role did Zain and Omar have while building the water-saving machine?", model:"Zain designed the model of the machine, and Omar fixed the pipes.", why:"The Dream Team، الفصل الأول: دور كل عضو في الفريق."},
      {q:"What was Sara and her team's main purpose for joining the Invention Fair?", model:"Their purpose was not just to win the competition, but to create something useful that helps their village.", why:"الفصل الثاني والثالث: الهدف مساعدة القرية مش الجايزة."},
      {q:"(Critical Thinking) How does dividing tasks among team members help a project succeed?", model:"Because every member has a clear role, the work is finished faster, everyone feels important and nobody is left out, so the team succeeds.", why:"تقسيم المهام بيخلي كل واحد له دور والإنهاء أسرع."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"They went fishing yesterday. (didn't)", model:"They didn't go fishing yesterday.", why:"مع didn't الفعل بيرجع للمصدر."},
      {q:"Don't waste time on computer games. (shouldn't)", model:"You shouldn't waste time on computer games.", why:"Don't = shouldn't (نصيحة بعدم)."},
      {q:"He is going to buy a car next month. (decided)", model:"He has decided to buy a car next month.", why:"is going to = has decided to."},
      {q:"He stayed home because he had a fever. (so)", model:"He had a fever, so he stayed home.", why:"because + سبب = سبب + so + نتيجة."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Amira and Ghada are talking about their future dream jobs.",
     lines:[["Amira","I want to become a vet one day, Ghada."],["Ghada","Really? {1}"],["Amira","Because I love animals and want to help them. What about you?"],["Ghada","{2}"],["Amira","Being an engineer is great! How are you going to achieve your goal?"],["Ghada","{3}"]],
     items:[
      {model:"Why do you want to become a vet?", why:"الرد بيبدأ بـ Because يبقى السؤال بـ Why."},
      {model:"I want to be an engineer.", why:"إجابة حرة عن وظيفة أحلامها (What about you?)."},
      {model:"I am going to study hard and join the engineering faculty.", why:"خطة مستقبلية: be going to + مصدر."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “A Great Egyptian Thinker (Dr. Gamal Hemdan)”", prompt:"اكتب ٩٠ كلمة عن الدكتور جمال حمدان: مين هو، درس إيه، كتب إيه، وليه مهم.",
     model:"Dr. Gamal Hemdan was a great Egyptian geographer and thinker. He was born in Egypt in 1928 and studied geography at Cairo University, then got his PhD from a university in England. He wrote many books about Egypt and explained why its location and history make it special. He combined geography, history and politics in his work, and he won the State Appreciation Award in 1986. I admire him because he was a deep thinker who loved his country and taught us to understand it better.",
     why:"لازم تذكر: مين هو + تعليمه + أعماله + ليه مهم/بتعجبك."}
  ]
},
{
  id:"g10", n:10, kind:"g", minutes:40,
  script:"Yesterday, I had to make a smart choice. My friends wanted to go to the park, but I had an important science test today. I remembered my teacher's advice: \"Think about tomorrow, not just today.\" I stayed home and studied, and today I passed my test with a high score!",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"The speaker's friends wanted to go to the ______ yesterday.", a:["park"], why:"«My friends wanted to go to the park»."},
      {q:"The speaker stayed home to study for an important ______ test.", a:["science"], why:"«I had an important science test»."},
      {q:"Today, the speaker passed the test with a high ______.", a:["score"], why:"«passed my test with a high score»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"______ learners learn best by hearing explanations and discussing topics.", o:["Auditory","Visual","Kinesthetic","Silent"], a:0, why:"المتعلم السمعي بيتعلم بالسمع والمناقشة."},
      {q:"The antonym of the word \"careless\" is \"______\".", o:["responsible","foolish","lazy","weak"], a:0, why:"عكس careless (مستهتر) هو responsible (مسؤول)."},
      {q:"______ means the variety of different cultures and people around the world.", o:["Diversity","Pollution","Injury","Mistake"], a:0, why:"diversity = التنوع."},
      {q:"To change the verb \"teach\" into a noun for a person, we add the suffix \"______\".", o:["-er","-ful","-ment","-ist"], a:0, why:"teach + er = teacher."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["solve","improve","improving","actions","safe"],
     text:"In our schools, we learn to {1} problems together and think about how we can {2} our world. We also learn about protecting our environment in different ways. We must remember that even small {3} can make a big difference to keep our community {4} and clean.",
     items:[
      {a:["solve"], why:"solve problems = نحل المشاكل."},
      {a:["improve"], why:"بعد can بنستخدم المصدر: improve."},
      {a:["actions"], why:"small actions = أفعال صغيرة."},
      {a:["safe"], why:"keep our community safe and clean."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Our oceans are in danger because of plastic pollution, and we must act now to protect them. Every year, tons of plastic bags and bottles end up in the sea, harming fish, turtles, and seabirds. Instead of throwing rubbish on the beach, responsible citizens use reusable bags and bottles. Many students also participate in beach clean-ups to keep the water clean. Working together to reduce waste protects sea creatures and keeps our beaches beautiful for future generations.",
     mcq:[
      {q:"Plastic bags and bottles in the sea ______ sea animals.", o:["harm","feed","protect","clean"], a:0, why:"البلاستيك بيأذي (harm) الحيوانات البحرية."},
      {q:"The underlined word \"reusable\" means things that can be ______.", o:["used again","thrown away","burned","broken"], a:0, why:"reusable = used again = تُستخدم تاني."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about plastic pollution in the oceans and what responsible citizens and students can do to protect the sea and its creatures.", why:"الفكرة العامة: تلوث المحيطات بالبلاستيك وطرق الحماية."},
      {q:"What can responsible citizens use instead of single-use plastic bags?", model:"They can use reusable bags and bottles.", why:"مذكور صريح في القطعة."},
      {q:"How do students help keep beaches clean?", model:"They participate in beach clean-ups to keep the water and the beach clean.", why:"مذكور صريح: beach clean-ups."},
      {q:"Why do you think protecting oceans is a global responsibility?", model:"Because the oceans are shared by all countries, and plastic there harms sea creatures and pollutes the beaches of the whole world for future generations.", why:"سؤال استنتاج: المحيطات مشتركة والتلوث بيأثر على الكل."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What did Mr. Adam say \"honesty\" means in Chapter 3 of \"The Magic Classroom\"?", model:"He said that honesty means doing the right thing even when no one is watching you.", why:"الفصل الثالث: مستر آدم قال «الصدق هو إنك تعمل الصح حتى لو محدش شايفك»."},
      {q:"How did the children feel when they returned to their classroom?", model:"They returned to their classroom with hearts full of pride and happiness, and they promised to use these values at school, at home and online.", why:"الفصل الثالث: رجعوا فخورين وسعداء ووعدوا يستخدموا القيم دي في المدرسة والبيت وعلى النت."},
      {q:"(Critical Thinking) How can you practice honesty at school and online?", model:"At school I do my homework myself and tell the truth if I make a mistake, and online I never pretend to be someone else or share false news.", why:"سؤال رأي: أمثلة عملية للصدق في المدرسة وعلى النت."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"Yes, she enjoyed the party yesterday. (Did)", model:"Did she enjoy the party yesterday?", why:"السؤال في الماضي: Did + فاعل + مصدر."},
      {q:"She organizes her ideas using charts right now. (is)", model:"She is organizing her ideas using charts right now.", why:"right now = مضارع مستمر."},
      {q:"If she doesn't eat healthy food, she won't feel strong. (eats)", model:"If she eats healthy food, she will feel strong.", why:"نفي الشرط بيقلب النتيجة للإثبات."},
      {q:"It is necessary to respect different cultures. (must)", model:"You must respect different cultures.", why:"it is necessary = must."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Mona and Ali are discussing how to improve their English.",
     lines:[["Mona","How do you improve your English, Ali?"],["Ali","I follow a daily learning plan."],["Mona","{1}"],["Ali","At home, I write five sentences every day and record my voice."],["Mona","Why do you record your voice?"],["Ali","{2}"],["Mona","{3}"],["Ali","Yes, I watch English videos because they help me listen and see."]],
     items:[
      {model:"What do you do at home?", why:"الرد بيتكلم عن نشاطه في البيت."},
      {model:"Because it helps me check my pronunciation.", why:"سؤال Why بيتجاوب بـ Because."},
      {model:"Do you watch English videos?", why:"الرد «Yes, I watch…» يبقى السؤال بـ Do you…?"}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “My Future Career Plan”", prompt:"اكتب ٩٠ كلمة عن خطة وظيفتك المستقبلية: الوظيفة، ليه، وخطواتك.",
     model:"My future career plan is to become a computer engineer. I love computers and I enjoy learning how programs and websites are made. To reach my goal, I am going to study hard in maths, science and English, because English helps me read new books about programming. After the secondary certificate, I want to join the faculty of engineering. In my free time, I watch videos and practise simple programming at home. I know the road is long, but I have a clear goal and I will never give up.",
     why:"لازم تذكر: الوظيفة + السبب + خطوات واضحة + إصرار."}
  ]
},
{
  id:"g11", n:11, kind:"g", minutes:40,
  script:"Planning your future career starts with knowing your talents and interests. It's okay to try different things and learn from failure. Education and training help you build the skills you need, and making smart choices now can help create a better future.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Planning your future career starts with knowing your ______ and interests.", a:["talents"], why:"«knowing your talents and interests»."},
      {q:"It is okay to try different things and learn from ______.", a:["failure"], why:"«learn from failure»."},
      {q:"Education and ______ help you build the skills you need.", a:["training"], why:"«Education and training help you build the skills»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"An ______ is an electronic book you can read on a tablet or computer.", o:["ebook","email","experiment","award"], a:0, why:"ebook = كتاب إلكتروني."},
      {q:"To ______ means to arrange things in a neat and clear order.", o:["organize","ignore","waste","pollute"], a:0, why:"organize = ينظم ويرتب."},
      {q:"Dr. Samira Moussa became one of the first Egyptian women to get a PhD in ______.", o:["Atomic Radiation","Geography","History","Art"], a:0, why:"الدكتورة سميرة موسى اخدت الدكتوراه في الإشعاع الذري."},
      {q:"The synonym of the word \"brave\" is \"______\".", o:["courageous","scared","nervous","shy"], a:0, why:"brave = courageous = شجاع."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["challenges","determination","goals","develop","path"],
     text:"Choosing your dream job is an important step in your life. It helps you plan your future and {1} your skills. To reach your goal, you must stay focused on your {2}. When you believe in yourself, you can overcome {3} and achieve success with effort and {4}.",
     items:[
      {a:["develop"], why:"develop your skills = تنمّي مهاراتك."},
      {a:["goals"], why:"focused on your goals = تركز على أهدافك."},
      {a:["challenges"], why:"overcome challenges = تتغلب على التحديات."},
      {a:["determination"], why:"effort and determination = مجهود وإصرار."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Today we interviewed Omar, a young student, about a difficult choice he faced last week. Omar had to choose between helping his younger brother with his school project or finishing his own homework before a math test. He asked his parents for advice and planned his time carefully. Omar decided to help his brother for an hour first, and then he studied hard for his test. The next day, he got full marks on his test and felt happy that he helped his brother.",
     mcq:[
      {q:"Omar had an important ______ test the next day.", o:["math","science","Arabic","history"], a:0, why:"القطعة بتقول math test."},
      {q:"The underlined word \"interviewed\" means ______.", o:["asked questions in a meeting","ignored","punished","played with"], a:0, why:"interviewed = asked questions = عمل مقابلة/سأل أسئلة."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about Omar, who planned his time well, helped his younger brother with his project and still studied hard and got full marks in his math test.", why:"الفكرة العامة: تنظيم الوقت والمساعدة مع النجاح."},
      {q:"Who did Omar ask for advice before making his decision?", model:"He asked his parents for advice.", why:"مذكور صريح في القطعة."},
      {q:"What was the result of Omar's careful time planning?", model:"He helped his brother and still got full marks on his math test, and he felt happy.", why:"النتيجة: درجات كاملة وسعادة."},
      {q:"Do you think Omar is a responsible brother? Why?", model:"Yes, because he helped his younger brother with his project and he also planned his time so that he did well in his test.", why:"سؤال رأي: ساعد أخوه ونظّم وقته."}
    ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What was the first challenge the children faced in \"The Magic Classroom\"?", model:"The first challenge was a locked box, and they had to open it by sharing their ideas and working together.", why:"الفصل الأول: الصندوق المقفول أول تحدّي."},
      {q:"Why did Omar feel nervous when entering the Magic Classroom?", model:"Because he was afraid of the strange room and its challenges, and he was the child who had been afraid since the beginning of the story.", why:"عمر كان خايف من أول القصة."},
      {q:"(Critical Thinking) How can friends help a shy teammate feel comfortable?", model:"They can listen to his ideas, ask for his opinion and encourage him, so he feels that he is an important part of the team.", why:"سؤال رأي: السماع والتشجيع بيخلي الخجول يرتاح."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"I look for information on the internet. (search)", model:"I search for information on the internet.", why:"look for = search for."},
      {q:"My father is organizing his work at this moment. (every day)", model:"My father organizes his work every day.", why:"every day = مضارع بسيط."},
      {q:"They weren't at school yesterday. (absent)", model:"They were absent from school yesterday.", why:"weren't at school = were absent from school."},
      {q:"Her plan is to study engineering at university. (going)", model:"She is going to study engineering at university.", why:"her plan is to = she is going to."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Hana and Nada are talking about their morning routine.",
     lines:[["Hana","Good morning, Nada! What time do you usually wake up?"],["Nada","I usually wake up at 6:30 a.m."],["Hana","{1}"],["Nada","I have cereal, eggs, and juice for breakfast."],["Hana","{2}"],["Nada","I go to school by bus."],["Hana","Do you have English class today?"],["Nada","{3}"]],
     items:[
      {model:"What do you have for breakfast?", why:"الرد بيتكلم عن الفطار."},
      {model:"How do you go to school?", why:"الرد «by bus» يبقى السؤال عن وسيلة المواصلات."},
      {model:"Yes, I do. / No, I don't.", why:"سؤال بـ Do بيتجاوب بـ Yes/No."}
    ]},
    {t:"writing", title:"Write an Email of NINETY (90) words on: “Asking Your Teacher for Help”", prompt:"اكتب إيميل ٩٠ كلمة لمستر آدم تطلب فيه مساعدة في حاجة صعبة عليك.",
     to:"mr.adam@moe.com", from:"ali@moe.com",
     model:"To: mr.adam@moe.com\nFrom: ali@moe.com\nSubject: I need your help, please\n\nDear Mr. Adam,\nI am writing to ask you for help with Unit 2 in our English book. I understand the new words, but I find the reading passage difficult, and I do not know how to answer the questions about the main idea. Can you please explain this part again in class, or give me one extra exercise to practise at home? I am ready to come to school early any day this week. Thank you very much for your help.\nBest regards,\nAli",
     why:"الإيميل لازم يبقى فيه: To/From + تحية + سبب الرسالة + الطلب + شكر + خاتمة."}
  ]
},
{
  id:"g12", n:12, kind:"g", minutes:40,
  script:"Mariam and Ziad are planning a school project about global citizenship. They are going to clean the local park and plant colorful flowers on Saturday morning. They will also make bright posters about keeping public places clean and working together kindly.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Mariam and Ziad are planning to clean the local ______.", a:["park"], why:"«clean the local park»."},
      {q:"They are going to do their project on ______ morning.", a:["Saturday"], why:"«on Saturday morning»."},
      {q:"They will make bright ______ about keeping places clean.", a:["posters"], why:"«make bright posters about keeping public places clean»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"______ is online platforms where people connect and share content.", o:["Social media","Screen time","Night mode","Hardware"], a:0, why:"social media = منصات التواصل الاجتماعي."},
      {q:"To ______ means to look at something again to remember it well.", o:["review","forget","ignore","skip"], a:0, why:"review = يراجع تاني."},
      {q:"The antonym of the word \"positive\" is \"______\".", o:["negative","helpful","great","bright"], a:0, why:"عكس positive هو negative."},
      {q:"To make the opposite of the word \"fair\", we add the prefix \"______\".", o:["un-","ir-","dis-","in-"], a:0, why:"un + fair = unfair."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["respect","clapped","clearly","excited","excitement"],
     text:"On the day of the fair, teams presented their projects with {1}. Sara and her team explained their machine {2}. The judges were impressed by the teamwork and {3} the team showed. Although another team won first prize, their teacher {4} proudly for them.",
     items:[
      {a:["excitement"], why:"بعد with محتاجين اسم: excitement."},
      {a:["clearly"], why:"explained clearly = شرحوا بوضوح."},
      {a:["respect"], why:"teamwork and respect = التعاون والاحترام."},
      {a:["clapped"], why:"المدرس صفّق (clapped) بفخر."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Reading books is one of the best habits a student can develop. Unlike spending hours scrolling on social media, reading improves your vocabulary, focus, and imagination. Whether you read printed books from the library or ebooks on a tablet, stories take you to new worlds and teach valuable lessons. Many successful scientists and leaders read every day to learn new ideas. Setting aside just twenty minutes before bedtime to read can make a big difference in your school performance.",
     mcq:[
      {q:"Reading books helps improve your ______ and imagination.", o:["vocabulary","screen time","pollution","stress"], a:0, why:"القراءة بتحسن المفردات (vocabulary) والخيال."},
      {q:"The underlined phrase \"setting aside\" means ______.", o:["saving or dedicating","throwing away","forgetting","breaking"], a:0, why:"setting aside time = تخصص/توفر وقت."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about reading as one of the best habits for students, because it improves vocabulary, focus and imagination and helps school performance.", why:"الفكرة العامة: فوائد القراءة للطالب."},
      {q:"How is reading better than spending hours on social media?", model:"Reading improves your vocabulary, focus and imagination, while spending hours scrolling on social media does not.", why:"المقارنة واضحة في القطعة."},
      {q:"Why do successful scientists and leaders read every day?", model:"To learn new ideas.", why:"مذكور صريح: يتعلموا أفكار جديدة."},
      {q:"How much time does the text suggest reading before bedtime?", model:"Twenty minutes.", why:"«just twenty minutes before bedtime»."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What qualities did the sign on the invisible bridge require in Chapter 2?", model:"It required respect, ambition and courage.", why:"الفصل الثاني: اللافتة طلبت احترام وطموح وشجاعة."},
      {q:"How did the children cross the invisible bridge safely?", model:"They held hands, spoke kindly to each other and encouraged one another, so the bridge appeared slowly under their brave steps.", why:"الفصل الثاني: إيد في إيد وكلام طيب وخطوات شجاعة."},
      {q:"(Critical Thinking) What does \"unity is the key\" mean in your own words?", model:"It means that when people are joined as one team and act together, they can open doors that nobody can open alone.", why:"الوحدة = إن الناس تبقى إيد واحدة، وساعتها تعمل اللي محدش يقدر يعمله لوحده."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"I stop playing online games after one hour. (usually)", model:"I usually stop playing online games after one hour.", why:"الظرف usually قبل الفعل الأساسي."},
      {q:"She cannot pronounce the word correctly. (able)", model:"She isn't able to pronounce the word correctly.", why:"cannot = isn't able to."},
      {q:"Study hard or you won't pass the exam. (If)", model:"If you don't study hard, you won't pass the exam.", why:"or = If you don't…"},
      {q:"We mustn't throw rubbish on the ground. (allowed)", model:"We aren't allowed to throw rubbish on the ground.", why:"mustn't = aren't allowed to."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Hend and Waleed are talking about a community project.",
     lines:[["Hend","I heard about the \"Help the Planet\" project. Are you going to join?"],["Waleed","Yes, I am! It's a great chance to volunteer."],["Hend","{1}"],["Waleed","We are going to clean beaches and protect endangered animals."],["Hend","When are we going to start?"],["Waleed","{2}"],["Hend","Can I bring my brother with me?"],["Waleed","{3}"]],
     items:[
      {model:"What are we going to do in the project?", why:"الرد بيتكلم عن شغل المشروع."},
      {model:"We are going to start next Friday.", why:"سؤال When بيتجاوب بوقت مستقبلي."},
      {model:"Yes, of course. / Yes, you can.", why:"سؤال بـ Can بيتجاوب بـ Yes, you can."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “The Qualities of a Good Citizen”", prompt:"اكتب ٩٠ كلمة عن صفات المواطن الصالح.",
     model:"A good citizen has many important qualities. First, he is responsible, so he does his duty and keeps his school and his street clean. He respects other people, listens to them and helps anyone who needs help. He is honest, so he never tells lies or cheats. He also takes part in community work, like clean-ups and voluntary projects, and he saves water and electricity. I try to have these qualities, because a good citizen makes his country better and stronger for everybody.",
     why:"لازم تذكر: ٤ صفات على الأقل + مثال لكل صفة + أثرها على البلد."}
  ]
},
{
  id:"g13", n:13, kind:"g", minutes:40,
  script:"Dr. Farouk El-Baz is a famous Egyptian scientist. He studied geology and chemistry at Ain Shams University in Cairo, and then got his PhD in the United States. He worked with NASA during the Apollo missions and helped astronauts select safe landing sites on the Moon.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Dr. Farouk El-Baz studied ______ and chemistry at Ain Shams University.", a:["geology"], why:"«He studied geology and chemistry»."},
      {q:"He worked with ______ during the Apollo missions.", a:["NASA"], why:"«He worked with NASA»."},
      {q:"He helped astronauts select safe landing sites on the ______.", a:["Moon"], why:"«on the Moon»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"A ______ is a device used for printing text or images on paper.", o:["printer","speaker","mouse","microphone"], a:0, why:"printer = الطابعة."},
      {q:"______ means not caring about your actions or making silly mistakes.", o:["Careless","Responsible","Wise","Careful"], a:0, why:"careless = مستهتر/غير مهتم."},
      {q:"We use the collocation \"______ a decision\" when choosing between options.", o:["make","do","play","eat"], a:0, why:"بنقول make a decision."},
      {q:"To make the opposite of the word \"correct\", we add the prefix \"______\".", o:["in-","un-","ir-","dis-"], a:0, why:"in + correct = incorrect."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["opinion","responsible","decision","choice","answer"],
     text:"Ayman was excited about his school project and planned to work with his classmates. One day, another student who was not very {1} asked to join the group. Ayman thought about the positive and negative sides of each {2}. In the end, he made a fair {3}, and his friends respected his {4}.",
     items:[
      {a:["responsible"], why:"صفة للطالب: responsible (مسؤول)."},
      {a:["choice"], why:"positive and negative sides of each choice."},
      {a:["decision"], why:"made a fair decision = خد قرار عادل."},
      {a:["opinion"], why:"respect his opinion = احترموا رأيه."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Fatima was excited about a class trip to the science museum, and she had to decide who could join. Most of her classmates had finished their homework and behaved well, but two students had been careless. Fatima thought carefully about the consequences. If she invited everyone, the group might be hard to manage. In the end, she invited the responsible students and politely explained her choice. The other two students understood and promised to improve their behavior.",
     mcq:[
      {q:"Fatima's class was going on a trip to the ______ museum.", o:["science","art","history","railway"], a:0, why:"science museum = متحف العلوم."},
      {q:"The underlined word \"manage\" means ______.", o:["control or organize","forget","cancel","ignore"], a:0, why:"manage = control or organize = يتحكم وينظم."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about Fatima, who thought about the consequences and chose the responsible students for the class trip, then explained her choice politely.", why:"الفكرة العامة: قرار فاطمة العادل بعد تفكير."},
      {q:"Why didn't Fatima invite the two careless students?", model:"Because they had been careless, and she thought the group might be hard to manage if she invited everyone.", why:"السبب: تصرفهم كان مستهتر والمجموعة ممكن تبقى صعبة."},
      {q:"How did the two students react when Fatima explained her choice?", model:"They understood and promised to improve their behaviour.", why:"مذكور صريح في آخر القطعة."},
      {q:"Do you think Fatima handled the situation wisely? Why?", model:"Yes, because she thought about the consequences before deciding and she explained her choice politely, so the other students understood her.", why:"سؤال رأي: فكرت في النتايج وشرحت بلطف."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What happened when the children solved the first challenge in \"The Magic Classroom\"?", model:"As the box clicked open, a bright light appeared and a new challenge was waiting for them, so they smiled and got ready for whatever came next.", why:"الفصل الأول: بعد ما الصندوق اتفتح ظهر نور ساطع وكان في تحدّي جديد مستنيهم."},
      {q:"Who suggested singing together to open the golden door in Chapter 2?", model:"Omar suggested it. He whispered that they should sing together, and that maybe unity is the key.", why:"الفصل الثاني: عمر هو اللي اقترح الغنا الجماعي."},
      {q:"(Critical Thinking) Why do you think the Magic Classroom tested values rather than school subjects?", model:"Because the real magic is in the values - responsibility, curiosity, teamwork, respect, perseverance and courage - and these values help you in life more than any school subject.", why:"الفصل الثالث: السحر الحقيقي في القيم مش في المواد."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"Do you use your tablet? (often)", model:"Do you often use your tablet?", why:"الظرف often بعد الفاعل في السؤال."},
      {q:"She improves her skills right now. (is)", model:"She is improving her skills right now.", why:"right now = مضارع مستمر."},
      {q:"Was Ali absent last week? (ago)", model:"Was Ali absent a week ago?", why:"last week = a week ago."},
      {q:"I advise you to have a balanced diet. (should)", model:"You should have a balanced diet.", why:"advise you to = should."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Amgad is asking Ahmed about his favorite Egyptian scientist.",
     lines:[["Amgad","Hi Ahmed! Who is your favorite Egyptian scientist?"],["Ahmed","My favorite scientist is Dr. Farouk El-Baz."],["Amgad","{1}"],["Ahmed","He studied geology and chemistry."],["Amgad","{2}"],["Ahmed","He helped NASA astronauts select safe landing sites on the Moon."],["Amgad","Do you want to be a scientist like him?"],["Ahmed","{3}"]],
     items:[
      {model:"What did he study?", why:"الرد بيتكلم عن دراسته (geology and chemistry)."},
      {model:"What did he do?", why:"الرد بيتكلم عن عمله مع NASA."},
      {model:"Yes, I do. / Yes, I want to be a scientist like him.", why:"سؤال بـ Do بيتجاوب بـ Yes, I do."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “Modern Technology Makes Learning Enjoyable”", prompt:"اكتب ٩٠ كلمة عن إزاي التكنولوجيا الحديثة بتخلي التعلم ممتع.",
     model:"Modern technology makes learning enjoyable and easy for students. In class, our teacher uses the smartboard to show us videos and pictures, so the lesson becomes clear and interesting. At home, I can search for information on the internet and watch short videos about any subject I do not understand. I also read ebooks on my tablet and play learning games with my friends. Technology makes learning fun because we listen, watch and practise at the same time, and we never feel bored in the lesson.",
     why:"لازم تذكر: أمثلة تكنولوجيا + إزاي بتخلي التعلم ممتع + رأيك."}
  ]
},
{
  id:"g14", n:14, kind:"g", minutes:40,
  script:"Dr. Samira Moussa was born in Egypt in 1917 and showed a great love for science from a young age. She believed that science should be used for peace and to improve people's lives. She worked hard in research and taught students at Cairo University.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Dr. Samira Moussa was born in Egypt in ______.", a:["1917"], why:"«born in Egypt in 1917»."},
      {q:"She believed that science should be used for ______.", a:["peace"], why:"«science should be used for peace»."},
      {q:"She worked hard in research and taught at ______ University.", a:["Cairo"], why:"«taught students at Cairo University»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"A ______ is a page on the internet that gives information or lets you do things online.", o:["website","keyboard","printer","screen"], a:0, why:"website = موقع على الإنترنت."},
      {q:"To ______ means to motivate or give someone confidence to do something.", o:["inspire","blame","ignore","discourage"], a:0, why:"inspire = يلهم ويشجع."},
      {q:"We use the collocation \"______ part in\" when joining a competition or event.", o:["take","make","do","go"], a:0, why:"take part in = يشارك في."},
      {q:"To make the opposite of the word \"agree\", we add the prefix \"______\".", o:["dis-","un-","ir-","in-"], a:0, why:"dis + agree = disagree."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["research","improve","peace","cheap","expensive"],
     text:"Dr. Samira Moussa was kind and wanted to help her community. She believed that science should be used for {1} and to {2} people's lives. She often said, \"My wish for cancer treatment is to be as {3} as aspirin.\" She worked hard in {4} at Cairo University.",
     items:[
      {a:["peace"], why:"for peace = للسلام."},
      {a:["improve"], why:"improve people's lives = تحسن حياة الناس."},
      {a:["cheap"], why:"as cheap as aspirin = رخيص زي الأسبرين."},
      {a:["research"], why:"worked hard in research = بحث علمي."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Youssef was excited about his birthday and planned a small party at home. He invited eight close friends who had been responsible in class. A day before the party, two other classmates asked to join, even though one of them had been careless in class. Youssef thought carefully about the positive and negative sides of his decision. In the end, he politely explained that the party was only for close friends and encouraged them to be more responsible. They respected his honesty, and the party was a great success.",
     mcq:[
      {q:"Youssef invited ______ close friends to his birthday party.", o:["eight","two","ten","five"], a:0, why:"«He invited eight close friends»."},
      {q:"The underlined word \"encouraged\" means ______.", o:["gave hope and support to","laughed at","punished","ignored"], a:0, why:"encouraged = gave hope and support = شجع ودعم."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about Youssef, who thought carefully and politely explained to two classmates why they were not invited to his party, and they respected his honesty.", why:"الفكرة العامة: قرار يوسف وشرحه بأدب وصدق."},
      {q:"What problem did Youssef face a day before his party?", model:"Two other classmates asked to join the party, although one of them had been careless in class.", why:"المشكلة: طالبين طلبوا ييجوا وأحدهم كان مستهتر."},
      {q:"How did the two classmates react to Youssef's explanation?", model:"They respected his honesty, and the party was a great success.", why:"مذكور صريح: احترموا صدقه."},
      {q:"What lesson did Youssef share at the end of the story?", model:"He encouraged the two classmates to be more responsible, so the lesson is that we should be responsible if we want people to trust us.", why:"يوسف شجعهم يبقوا مسؤولين أكتر."}
     ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What problem did the Dream Team face while building their Water-Saving Machine in Chapter 2?", model:"The machine worked, but not perfectly, and some members of the team felt discouraged.", why:"الفصل الثاني: الجهاز اشتغل بس مش تمام والفريق اتثبط."},
      {q:"How did Lily help improve the machine in Chapter 2?", model:"Lily found her voice and said that they could make the machine better if they tested it again and again.", why:"الفصل الثاني: ليلي اقترحت الاختبار المتكرر."},
      {q:"(Critical Thinking) Why is it important not to feel discouraged when your first try isn't perfect?", model:"Because a first try is only a test: you can find the mistakes, fix them and improve, and that is exactly how the Dream Team made their machine work better.", why:"سؤال تفكير: أول محاولة اختبار، والتحسين بييجي بعد كذا تجربة."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"I go to the local park from time to time. (sometimes)", model:"I sometimes go to the local park.", why:"from time to time = sometimes."},
      {q:"He has the ability to repair his devices. (can)", model:"He can repair his devices.", why:"has the ability to = can."},
      {q:"He came late last night. (didn't)", model:"He didn't come early last night.", why:"came late = didn't come early."},
      {q:"He has intended to join a gym next month. (going)", model:"He is going to join a gym next month.", why:"has intended to = is going to."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Sara and Ali are talking about being responsible citizens at school.",
     lines:[["Sara","How can we be good citizens at school, Ali?"],["Ali","We must follow school rules and respect our teachers."],["Sara","{1}"],["Ali","We can keep our school clean by putting trash in bins."],["Sara","Should we save water and electricity at school, too?"],["Ali","{2}"],["Sara","What else can we do to help the environment?"],["Ali","{3}"]],
     items:[
      {model:"How can we keep our school clean?", why:"الرد بيتكلم عن تنضيف المدرسة."},
      {model:"Yes, we should. / Yes, of course.", why:"سؤال بـ Should بيتجاوب بـ Yes, we should."},
      {model:"We can plant trees and use less paper.", why:"اقتراح إضافي: should/can + مصدر."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “How to Keep Healthy”", prompt:"اكتب ٩٠ كلمة عن إزاي تحافظ على صحتك.",
     model:"To keep healthy, we should follow some simple habits every day. First, we must eat healthy food like fruit, vegetables and milk, and drink a lot of water. We should not eat too much sugar or fast food. Second, exercise is very important, so I play football with my friends twice a week. Third, we must sleep early, because our bodies need rest. Finally, we should keep our bodies and our food clean and wash our hands before meals. If we do these things, we will feel strong and happy.",
     why:"لازم تذكر: أكل + رياضة + نوم + نظافة + النتيجة."}
  ]
},
{
  id:"g15", n:15, kind:"g", minutes:40,
  script:"Ayman was excited about his school project and planned to work with four hardworking classmates. When another student asked to join, Ayman thought about the positive and negative sides of each choice. In the end, he made a fair and polite decision, and the group worked successfully together.",
  sections:[
    {t:"listen", title:"Listen and complete", items:[
      {q:"Ayman planned to work on his school project with ______ classmates.", a:["four"], why:"«with four hardworking classmates»."},
      {q:"He thought about the positive and ______ sides of each choice.", a:["negative"], why:"«the positive and negative sides of each choice»."},
      {q:"In the end, Ayman made a fair and ______ decision.", a:["polite"], why:"«a fair and polite decision»."}
    ]},
    {t:"mcq", title:"Choose the correct answer from a, b, c or d", items:[
      {q:"______ is the time you spend using devices like phones or computers.", o:["Screen time","Bedtime","Break time","Free time"], a:0, why:"screen time = الوقت قدام الشاشات."},
      {q:"To ______ means to work together with another person or group.", o:["collaborate","hesitate","ignore","fail"], a:0, why:"collaborate = يتعاون."},
      {q:"An ______ is someone who travels into space.", o:["astronaut","architect","artist","athlete"], a:0, why:"astronaut = رائد فضاء."},
      {q:"To change the noun \"thank\" into an adjective, we add the suffix \"______\".", o:["-ful","-ment","-er","-is"], a:0, why:"thank + ful = thankful."}
    ]},
    {t:"box", title:"Read and complete the text with the words in the box",
     box:["steps","dividing","fix","respected","respect"],
     text:"The team worked late, supporting each other. They {1} every idea, and organized the work when {2} tasks and sharing {3} along the way. When Karim made a mistake, no one blamed him; instead, they helped him {4} it.",
     items:[
      {a:["respected"], why:"respected every idea = احترموا كل فكرة."},
      {a:["dividing"], why:"dividing tasks = تقسيم المهام."},
      {a:["steps"], why:"sharing steps = مشاركة الخطوات."},
      {a:["fix"], why:"help him fix it = يساعدوه يصلحه."}
    ]},
    {t:"passage", title:"Read the following text, then answer the questions",
     text:"Today we talked to Adam, a young athlete, about a wise decision he made last year. Before a big running race, Adam injured his foot during training. He had to choose between taking a risk and running the race, or resting and missing it. Adam asked his coach for advice and thought carefully about the consequences. He decided not to run so his foot could heal. Thanks to this smart choice, Adam recovered fully and won a gold medal in the next race.",
     mcq:[
      {q:"Adam injured his ______ during training before a big race.", o:["foot","hand","arm","back"], a:0, why:"«Adam injured his foot»."},
      {q:"The underlined word \"heal\" means to ______.", o:["get better","get worse","break","hurt"], a:0, why:"heal = get better = يشفى."}
     ],
     open:[
      {q:"What is the main idea of the passage?", model:"The passage is about Adam, who chose to rest instead of running with an injured foot, and that wise decision helped him recover and win a gold medal later.", why:"الفكرة العامة: قرار حكيم بالراحة والنتيجة النجاح."},
      {q:"Who did Adam ask for advice before making his choice?", model:"He asked his coach for advice.", why:"مذكور صريح: his coach."},
      {q:"What was the positive consequence of Adam's decision?", model:"He recovered fully and won a gold medal in the next race.", why:"النتيجة الإيجابية: شفي وكسب ميدالية دهب."},
      {q:"What advice would you give to a friend who wants to take a dangerous risk?", model:"I would tell him to think about the consequences first, ask someone he trusts, and never risk his health for one race or one game.", why:"سؤال رأي: فكر في النتايج واسأل حد تثق فيه."}
    ]},
    {t:"open", title:"Story — Answer the following questions", items:[
      {q:"What happened when the children returned to their school after completing the Magic Classroom?", model:"They went back to their ordinary classroom and understood that the real magic is not in the puzzles but in the values they showed.", why:"الفصل الثالث: رجعوا الفصل العادي والدرس: السحر الحقيقي في القيم."},
      {q:"Why did the villagers call Sara and her friends \"The Dream Team\" at the end of the story?", model:"Because they did not just dream of winning: they dreamed of helping their community, and they showed integrity, fairness and teamwork, so the name was perfect for them.", why:"الفصل الثالث: الاسم مناسب لأنهم حلموا بمساعدة مجتمعهم مش بس الفوز."},
      {q:"(Critical Thinking) Which character do you admire most in \"The Dream Team\"? Why?", model:"I admire Sara most, because she kept the team together, reminded them to be fair and reminded them of their purpose when they lost hope.", why:"سؤال رأي: اختار شخصية واذكر سبب من القصة."}
    ]},
    {t:"rewrite", title:"Rewrite the following sentences using the word(s) in brackets to give the same meaning", items:[
      {q:"Are you late for school yesterday? (Were)", model:"Were you late for school yesterday?", why:"الماضي: Were + فاعل + …؟"},
      {q:"She doesn't understand difficult lessons. (can't)", model:"She can't understand difficult lessons.", why:"doesn't understand = can't understand."},
      {q:"You should study hard to succeed. (If)", model:"If you study hard, you will succeed.", why:"should + النتيجة = If + مضارع + will."},
      {q:"It's my brother's habit to get up early. (usually)", model:"My brother usually gets up early.", why:"it's his habit = usually."}
    ]},
    {t:"dialogue", title:"Complete the following dialogue", intro:"Dena and Reham are talking about their morning technology habits.",
     lines:[["Dena","What do you always do first in the morning, Reham?"],["Reham","I always check my phone first."],["Dena","{1}"],["Reham","Yes, I usually get messages from my school friends."],["Dena","{2}"],["Reham","At breakfast, I often read news on my tablet."],["Dena","Is it good to eat while looking at a screen?"],["Reham","{3}"]],
     items:[
      {model:"Do you get messages on your phone?", why:"الرد «Yes, I usually get messages» يبقى السؤال بـ Do you…?"},
      {model:"What do you do at breakfast?", why:"الرد بيتكلم عن وقت الفطار."},
      {model:"No, it isn't. We shouldn't look at screens while eating.", why:"سؤال بـ Is it بيتجاوب بـ No, it isn't + سبب."}
    ]},
    {t:"writing", title:"Write a Paragraph of NINETY (90) words on: “My Dream Holiday”", prompt:"اكتب ٩٠ كلمة عن أجازة أحلامك: فين، مع مين، هتعمل إيه، وليه.",
     model:"My dream holiday is a trip to Luxor and Aswan with my family. I want to see the old temples and the beautiful Nile, and I would like to take a boat trip between the two cities. In the morning, we will visit the museums and take photos, and in the evening we will walk beside the river and eat Egyptian food. I want this holiday because I love history, and I think seeing these places will teach me more than reading about them in books.",
     why:"لازم تذكر: المكان + مع مين + أنشطة + ليه بتتمناها."}
  ]
}
  ]
};
