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
      {q:"How did the children manage to open the golden door at the end of the bridge?", model:"They opened it by singing together, after many failed ideas and long hours of trying.", why:"الفصل الثاني: الباب الدهبي اتفتح بالغنا الجماعي بعد محاولات كتير."},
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
      {q:"What values appeared on the glowing book?", model:"Responsibility, curiosity, teamwork, respect, determination and courage.", why:"الفصل الثالث: ست قيم ظهرت على الكتاب."},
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
      {q:"How did the water-saving machine work when it was finished?", model:"It worked and it helped the team save water for their village, and they presented it at the Invention Fair.", why:"الفصل الثاني والثالث: الجهاز اشتغل بعد اختبارات كتير ووفر مياه للقرية."},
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
}
  ]
};
