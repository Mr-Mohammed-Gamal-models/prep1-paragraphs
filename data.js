/* محتوى موقع البراجرافات — أولى إعدادي
   النصوص الإنجليزية والترجمات منقولة كما هي من الورق. */
window.P1 = {
  brand: "Mr. Mohammed Gamal",
  grade: "الصف الأول الإعدادي",

  units: [
    { id: "all", label: "الكل" },
    { id: "u1", label: "الوحدة ١" },
    { id: "u2", label: "الوحدة ٢" },
    { id: "u3", label: "الوحدة ٣" },
    { id: "u4", label: "الوحدة ٤" },
    { id: "u5", label: "الوحدة ٥" },
    { id: "u6", label: "الوحدة ٦" },
    { id: "email", label: "الإيميل" },
    { id: "bio", label: "السيرة والسوشيال" }
  ],

  topics: [
    {
      id: "p01", n: 1, unit: "u1", kind: "paragraph",
      ar: "يومي الرقمي / الروتين اليومي",
      en: "My digital day / My daily routine",
      hints: [
        { h: "use technology", s: "I use technology every day.", k: "technology" },
        { h: "check phone", s: "In the morning, I check my phone and read messages from my friends.", k: "phone" },
        { h: "smartboard", s: "At school, we use the smartboard in class and sometimes use tablets to learn.", k: "smartboard" },
        { h: "search for information", s: "I often search for information on my laptop to help with my homework.", k: "search" },
        { h: "eBooks", s: "Before bed, I read eBooks on my tablet.", k: "ebooks" },
        { h: "not healthy", s: "I like technology, but I try not to use screens too much because it is not healthy for me.", k: "healthy" }
      ],
      model: "I use technology every day. In the morning, I check my phone and read messages from my friends. At school, we use the smartboard in class and sometimes use tablets to learn. I often search for information on my laptop to help with my homework. In the evening, I play online games with my friends. Sometimes, I watch TV with my family. Before bed, I read eBooks on my tablet. I like technology, but I try not to use screens too much because it is not healthy for me.",
      arText: "أستخدم التكنولوجيا يوميًا. في الصباح أتحقق من هاتفي وأقرأ رسائل أصدقائي. في المدرسة نستخدم السبورة الذكية والأجهزة اللوحية للتعلم. أبحث غالبًا عن معلومات على اللابتوب للمساعدة في الواجب. في المساء ألعب ألعابًا أولانين مع أصدقائي وأحيانًا أشاهد التلفاز مع عائلتي. قبل النوم أقرأ كتبًا إلكترونية على التابلت. أحب التكنولوجيا، لكنني أحاول عدم الإكثار من الشاشات لأن ذلك غير صحي."
    },
    {
      id: "p02", n: 2, unit: "u1", kind: "paragraph",
      ar: "التكنولوجيا الحديثة / الهواتف الذكية",
      en: "Modern technology & Smartphones",
      hints: [
        { h: "modern technology", s: "We all agree that modern technology is very important for all of us.", k: "modern technology" },
        { h: "useful", s: "The smartphone is very useful and important these days.", k: "useful" },
        { h: "make calls", s: "We use it to make calls.", k: "calls" },
        { h: "send messages", s: "We use it to send messages, too.", k: "messages" },
        { h: "surf the internet", s: "It helps us to surf the internet, watch videos on YouTube and play games online.", k: "internet" },
        { h: "great invention", s: "Really, it is a great invention.", k: "invention" }
      ],
      model: "We all agree that modern technology is very important for all of us. We use it every day. We use computers, smartphones, laptops ... etc. everywhere. They help us at home, at schools and in our daily work. They make work easy. The Smartphone is very useful. It is also important these days. We use it to make calls. We use it to send messages, too. It helps us to surf the internet. We can watch videos on YouTube. We can download programs or play games online. We can take pictures with it. Really, it is a great invention.",
      arText: "نتفق جميعًا أن التكنولوجيا الحديثة مهمة جدًا لنا جميعًا. نستخدمها يوميًا في كل مكان. نستخدم الحواسيب والهواتف الذكية واللابتوبات… إلخ. تساعدنا في المنزل والمدرسة والعمل اليومي وتجعله سهلًا. الهاتف الذكي مفيد جدًا ومهم هذه الأيام؛ نستخدمه لإجراء المكالمات وإرسال الرسائل ونشر عبر الإنترنت. نشاهد فيديوهات يوتيوب وننزل البرامج ونلعب الألعاب ونلتقط الصور. حقًا إنه اختراع رائع."
    },
    {
      id: "p03", n: 3, unit: "u1", kind: "paragraph",
      ar: "كيف تكون آمنًا على الإنترنت",
      en: "How you stay safe online",
      hints: [
        { h: "stay safe", s: "We can stay safe online if we are careful.", k: "safe" },
        { h: "password secret", s: "Keep your password secret.", k: "password" },
        { h: "personal information", s: "Don't tell people your personal information or send photos to people you don't know.", k: "personal information" },
        { h: "tell a parent/teacher", s: "Tell a parent or teacher if you are worried about something.", k: "parent" },
        { h: "be careful", s: "To conclude, we should be careful on the internet.", k: "careful" }
      ],
      model: "We all use the internet. Using the internet is very important, but it is sometimes dangerous. We can stay safe online if we are careful. Keep your password secret. Don't make friends with people you don't know online. Don't tell people your personal information. Don't send photos to people you don't know. Don't answer a phone call or a video call from someone you don't know. Tell a parent or teacher if you are worried about something. To conclude, we should be careful on the internet.",
      arText: "جميعنا نستخدم الإنترنت. استخدامه مهم جدًا لكنه خطير أحيانًا. يمكننا البقاء آمنين إذا كنا حذرين: حافظ على سرية كلمة مرورك. لا تصادق غرباء أونلاين. لا تخبر أحدًا بمعلوماتك الشخصية. لا ترسل صورًا لغرّباء. لا ترد على مكالمات أو فيديو من أشخاص لا تعرفهم. أخبر والديك أو معلمك إذا قلقت من شيء. في الختام، يجب أن نكون حذرين."
    },
    {
      id: "p04", n: 4, unit: "u2", kind: "paragraph",
      ar: "الطرق المختلفة لتعلم الأشخاص / أسلوب التعلم",
      en: "Different Ways People Learn / Learning Style",
      hints: [
        { h: "learning style", s: "People learn in different ways depending on their learning style.", k: "learning style" },
        { h: "visual", s: "Some people are visual learners; they understand better when they see pictures, charts, or diagrams.", k: "visual" },
        { h: "auditory", s: "Others are auditory learners who learn best by listening to explanations, music, or discussions.", k: "auditory" },
        { h: "hands-on activities", s: "Physical or kinesthetic learners prefer hands-on activities to understand ideas.", k: "hands-on" },
        { h: "reading & writing", s: "Some people learn best by reading and writing.", k: "reading" },
        { h: "diagrams", s: "For me, I like visual learning because I learn best by seeing pictures and drawing diagrams.", k: "diagrams" }
      ],
      model: "People learn in different ways depending on their learning style. Some people are visual learners; they understand better when they see pictures, charts, or diagrams. Others are auditory learners who learn best by listening to explanations, music, or discussions. Physical or kinesthetic learners prefer hands-on activities to understand ideas. Some people learn best by reading and writing. Everyone has a different way of learning. For me, I like visual learning because I learn best by seeing pictures and drawing diagrams.",
      arText: "يتعلم الناس بطرق مختلفة حسب أسلوب تعلمهم. بعضهم متعلمون بصريون يفهمون بشكل أفضل برؤية الصور والرسوم البيانية. وآخرون سمعيون يتعلمون بالاستماع للشرح والمناقشات. والمتعلمون الحركيون يفضلون الأنشطة العملية. وبعضهم يتعلم بالقراءة والكتابة. بالنسبة لي، أحب التعلم البصري لأني أفهم أفضل برؤية الصور ورسم المخططات."
    },
    {
      id: "p05", n: 5, unit: "u2", kind: "paragraph",
      ar: "معلمي المفضل",
      en: "My Favorite Teacher",
      hints: [
        { h: "kind & patient", s: "My favorite teacher is Mr. Mohamed. He is kind, patient and helpful.", k: "kind" },
        { h: "explains easily", s: "He explains lessons in an easy way to help us understand.", k: "explains" },
        { h: "encourages", s: "He encourages us to ask questions and think for ourselves.", k: "encourages" },
        { h: "never gets angry", s: "When someone makes a mistake, he never gets angry; instead, he teaches us how to improve.", k: "angry" },
        { h: "inspires me", s: "He inspires me to work hard and believe in myself.", k: "inspires" },
        { h: "lucky", s: "I am lucky to be his student.", k: "lucky" }
      ],
      model: "My favorite teacher is Mr. Mohamed. He is kind, patient and helpful. He is always ready to help his students. He explains lessons in an easy way to help us understand. He encourages us to ask questions and think for ourselves. He smiles a lot and makes the classroom a happy place. When someone makes a mistake, he never gets angry; instead, he teaches us how to improve. He inspires me to work hard and believe in myself. I am lucky to be his student.",
      arText: "معلمي المفضل هو الأستاذ محمد. هو طيب وصبور ومتعاون، ودائمًا مستعد لمساعدة طلابه. يشرح الدروس بطريقة سهلة ليفهم الجميع. يشجعنا على طرح الأسئلة والتفكير بأنفسنا. يبتسم كثيرًا ويجعل الفصل مكانًا سعيدًا. عندما يخطئ أحد لا يغضب أبدًا بل يعلمنا كيف نتحسن. يلهمني لأجتهد وأثق بنفسي. أنا محظوظ لكوني طالبه."
    },
    {
      id: "p06", n: 6, unit: "u2", kind: "paragraph",
      ar: "العمل الجماعي / التعلم في مجموعات",
      en: "Teamwork / Learning in Groups",
      hints: [
        { h: "achieve a goal", s: "Teamwork is working together to achieve a goal.", k: "goal" },
        { h: "share ideas", s: "It teaches us how to share ideas, solve problems, and support each other.", k: "share ideas" },
        { h: "cooperation", s: "When we work in teams, we learn important skills like cooperation, communication, and leadership.", k: "cooperation" },
        { h: "communication", s: "Teamwork also teaches us communication, because we talk and listen to each other.", k: "communication" },
        { h: "confident", s: "Teamwork also helps us become more confident and creative.", k: "confident" },
        { h: "stronger together", s: "Teamwork shows us that we are stronger together.", k: "stronger" }
      ],
      model: "Teamwork is working together to achieve a goal. It teaches us how to share ideas, solve problems, and support each other. When we work in teams, we learn important skills like cooperation, communication, and leadership. Teamwork also helps us become more confident and creative. In school, students can do projects together and learn from each other. It makes learning fun and builds strong friendships. When everyone helps, success becomes easier. Teamwork shows us that we are stronger together. We should always work together.",
      arText: "العمل الجماعي هو العمل معًا لتحقيق هدف. يعلمنا مشاركة الأفكار وحل المشكلات ودعم بعضنا. عندما نعمل في فرق نتعلم مهارات مهمة كالتعاون والتواصل والقيادة. كما يساعدنا لنصبح أكثر ثقة وإبداعًا. في المدرسة ينجز الطلاب المشاريع معًا، مما يجعل التعلم ممتعًا ويبني صداقات قوية. النجاح أسهل عندما يساعد الجميع؛ فنحن أقوى معًا."
    },
    {
      id: "p07", n: 7, unit: "u2", kind: "paragraph",
      ar: "كيف تصبح متعلمًا جيدًا",
      en: "How to be a good learner",
      hints: [
        { h: "stay curious", s: "To become a better learner, you should stay curious and ask questions.", k: "curious" },
        { h: "take clear notes", s: "Focus during lessons and take clear notes to help you remember.", k: "notes" },
        { h: "practice regularly", s: "Practice what you learn regularly, and don't be afraid to make mistakes.", k: "practice" },
        { h: "learning goals", s: "Set learning goals and use a journal to track your progress.", k: "goals" },
        { h: "stay organized", s: "Work with classmates, stay organized, and always believe in yourself.", k: "organized" },
        { h: "positive attitude", s: "With effort and a positive attitude, you can achieve great success.", k: "positive" }
      ],
      model: "To become a better learner, you should stay curious and ask questions. Focus during lessons and take clear notes to help you remember. Practice what you learn regularly, and don't be afraid to make mistakes—they help you improve. Set learning goals and use a journal to track your progress. Try different study methods to find what works best for you. Work with classmates, stay organized, and always believe in yourself. With effort and a positive attitude, you can achieve great success.",
      arText: "لتصبح متعلمًا أفضل، يجب أن تبقى فضوليًا وتطرح الأسئلة. ركز أثناء الدروس ودون ملاحظات واضحة لمساعدتك على التذكر. تدرب على ما تتعلمه بانتظام ولا تخف من ارتكاب الأخطاء فهي تساعدك على التحسن. ضع أهدافًا للتعلم واستخدم مفكرة لمتابعة تقدمك. جرب طرق مذاكرة مختلفة لتجد الأنسب لك. تعاون مع زملائك وكن منظمًا وآمن بنفسك دائمًا. لتحقق نجاحًا عظيمًا."
    },
    {
      id: "p08", n: 8, unit: "u2", kind: "paragraph",
      ar: "التكنولوجيا الحديثة تجعل التعلم ممتعًا",
      en: "Modern Technology Makes Learning Enjoyable",
      hints: [
        { h: "enjoyable & interesting", s: "Modern technology makes learning enjoyable and interesting.", k: "enjoyable" },
        { h: "educational games", s: "Students can use computers, tablets, and smartphones to watch videos, play educational games, and explore new ideas.", k: "games" },
        { h: "online lessons", s: "Online lessons and apps help learners study in a fun way.", k: "online" },
        { h: "at their own speed", s: "With apps and online lessons, every learner can study at their own speed.", k: "speed" },
        { h: "smartboards", s: "Teachers also use smartboards and digital tools to make lessons enjoyable and exciting.", k: "smartboards" },
        { h: "creativity", s: "With modern technology, learning is no longer boring—it is full of creativity, discovery, and new chances every day.", k: "creativity" }
      ],
      model: "Modern technology makes learning enjoyable and interesting. Students can use computers, tablets, and smartphones to watch videos, play educational games, and explore new ideas. Online lessons and apps help learners study at their own speed and in a fun way. Teachers also use smartboards and digital tools to make lessons enjoyable and exciting. With modern technology, learning is no longer boring—it is full of creativity, discovery, and new chances every day. We should always use technology in our schools.",
      arText: "التكنولوجيا الحديثة تجعل التعلم ممتعًا ومشوقًا. يمكن للطلاب استخدام الحواسيب والأجهزة اللوحية والهواتف لمشاهدة الفيديوهات ولعب الألعاب التعليمية واستكشاف أفكار جديدة. تساعد الدروس والتطبيقات عبر الإنترنت المتعلمين على الدراسة بسرعتهم الخاصة وبطريقة ممتعة. كما يستخدم المعلمون السبورات الذكية والأدوات الرقمية لجعل الدروس ممتعة ومثيرة. لم يعد التعلم مملًا، بل مليئًا بالإبداع والاكتشاف والفرص الجديدة. علينا استخدام التكنولوجيا في المدارس دائمًا."
    },
    {
      id: "p09", n: 9, unit: "u3", kind: "paragraph",
      ar: "قدوتي في الحياة / الشخص الذي أعجب به أكثر",
      en: "My role model in life / The person I admire most",
      hints: [
        { h: "role model", s: "My role model is Dr. Mohamed Ghoniem.", k: "role model" },
        { h: "kidney diseases", s: "He is a famous Egyptian doctor who helps people with kidney diseases.", k: "kidney" },
        { h: "Mansoura", s: "He was born in Mansoura.", k: "mansoura" },
        { h: "determined & kind", s: "I admire him because he is determined, kind, and caring about his work.", k: "determined" },
        { h: "save lives", s: "He developed new methods to save lives and worked in many countries.", k: "lives" },
        { h: "never give up", s: "He teaches me to work hard and never give up.", k: "give up" }
      ],
      model: "My role model is Dr. Mohamed Ghoniem. He is a famous Egyptian doctor who helps people with kidney diseases. He was born in Mansoura. I admire him because he is determined, kind, and caring about his work. He developed new methods to save lives and worked in many countries. Dr. Ghoniem is also a great teacher who inspires young doctors. I want to be like him one day and make a difference in my community. He teaches me to work hard and never give up.",
      arText: "قدوتي هو الدكتور محمد غنيم. هو طبيب مصري مشهور يساعد مرضى الكلى. وُلد في المنصورة. أعجب به لأنه مثابر وطيب ومهتم بعمله. طور طرقًا جديدة لإنقاذ الأرواح وعمل في دول عديدة. الدكتور غنيم أيضًا معلم رائع يلهم الأطباء الشباب. أريد أن أصبح مثله يومًا ما وأصنع فرقًا في مجتمعي. هو يعلمني أن أجتهد وألا أستسلم أبدًا."
    },
    {
      id: "p10", n: 10, unit: "u3", kind: "paragraph",
      ar: "بطلي: سميرة موسى / عالمة مصرية مشهورة",
      en: "My Hero: Samira Moussa / A Famous Egyptian Scientist",
      hints: [
        { h: "Egyptian scientist", s: "Samira Moussa was a great Egyptian scientist.", k: "scientist" },
        { h: "1917", s: "She was born in Egypt in 1917.", k: "1917" },
        { h: "nuclear physics", s: "She became the first Egyptian woman to work in nuclear physics.", k: "nuclear" },
        { h: "atomic energy for peace", s: "She wanted to use atomic energy for peace.", k: "atomic" },
        { h: "treat cancer", s: "She wanted to help treat cancer, and she said that medicine should be cheap and help everyone.", k: "cancer" },
        { h: "courage & intelligence", s: "Many people admire her courage and intelligence.", k: "courage" }
      ],
      model: "Samira Moussa was a great Egyptian scientist. She was born in Egypt in 1917. She became the first Egyptian woman to work in nuclear physics. She wanted to use atomic energy for peace and to help treat cancer. She said that medicine should be cheap and help everyone. Samira worked hard and gave talks about science around the world. Many people admire her courage and intelligence. Sadly, she died in a car accident in 1952, but her work still inspires others.",
      arText: "كانت سميرة موسى عالمة مصرية عظيمة. وُلدت في مصر عام 1917 وأصبحت أول امرأة مصرية تعمل في الفيزياء النووية. أرادت استخدام الطاقة الذرية للسلام وللمساعدة في علاج السرطان. قالت إن الدواء يجب أن يكون رخيصًا ويساعد الجميع. عملت بجد وألقت محاضرات علمية حول العالم. يعجب الكثيرون بشجاعتها وذكائها. للأسف توفيت في حادث سيارة عام 1952، لكن عملها لا يزال يلهم الآخرين."
    },
    {
      id: "p11", n: 11, unit: "u4", kind: "paragraph",
      ar: "كيف تتخذ القرار الصحيح",
      en: "How to make the right decision",
      hints: [
        { h: "careful thinking", s: "Making the right decision takes time and careful thinking.", k: "careful thinking" },
        { h: "options", s: "First, you should understand the problem and think about all your options.", k: "options" },
        { h: "consequences", s: "Then, consider the possible consequences of each choice.", k: "consequences" },
        { h: "ask for advice", s: "It's also helpful to ask for advice from someone you trust, like a parent or teacher.", k: "advice" },
        { h: "stay calm", s: "If you stay calm and think clearly, you will make the right decision.", k: "calm" },
        { h: "listen to values", s: "Listen to your values and think about what is most important for your future.", k: "values" }
      ],
      model: "Making the right decision takes time and careful thinking. First, you should understand the problem and think about all your options. Then, consider the possible consequences of each choice. It's also helpful to ask for advice from someone you trust, like a parent or teacher. Think about what is most important and what will help you in the future. If you stay calm, think clearly, and listen to your values, you will make the right decision.",
      arText: "اتخاذ القرار الصحيح يحتاج وقتًا وتفكيرًا جيدًا. أولًا، يجب فهم المشكلة والتفكير في جميع الخيارات. ثم دراسة العواقب المحتملة لكل اختيار. من المفيد أيضًا طلب النصيحة من شخص تثق به كالوالدين أو المعلم. فكر فيما هو أهم وسيساعدك مستقبلًا. إذا بقيت هادئًا وفكرت بوضوح واتبعت قيمك فستتخذ القرار الصحيح."
    },
    {
      id: "p12", n: 12, unit: "u4", kind: "paragraph",
      ar: "مشكلة واجهتها ونصائح لها",
      en: "A problem you faced",
      hints: [
        { h: "plan well", s: "Last year, I had a big problem with time because I didn't plan well before my exams.", k: "plan well" },
        { h: "nervous & stressed", s: "I felt very nervous and stressed.", k: "nervous" },
        { h: "make a plan", s: "My advice is: make a plan and follow it.", k: "make a plan" },
        { h: "sleep well", s: "Also, sleep well before your exams.", k: "sleep" },
        { h: "healthy food", s: "Good sleep and healthy food give you more energy for studying.", k: "food" },
        { h: "manage time", s: "If you manage your time, you will feel better and do better in school.", k: "time" }
      ],
      model: "Last year, I had a big problem with time. I didn't plan well before my exams, so I felt very nervous and stressed. I spent too much time on my phone and didn't study enough. Some of my marks were not good. I learned an important lesson. My advice is: make a plan and follow it. Spend time on studying, not on your phone. Also, sleep well and eat healthy food. If you manage your time, you will feel better and do better in school.",
      arText: "العام الماضي واجهت مشكلة كبيرة مع الوقت. لم أخطط جيدًا قبل الامتحانات فشعرت بالتوتر والقلق. قضيت وقتًا طويلًا على هاتفي ولم أذاكر بما يكفي، فكانت بعض درجاتي غير جيدة. تعلمت درسًا مهمًا. نصيحتي: ضع خطة والتزم بها، وذاكر بدلًا من الهاتف، ونم جيدًا وتناول طعامًا صحيًا. تنظيم الوقت يجعلك تشعر وتؤدي أفضل."
    },
    {
      id: "p13", n: 13, unit: "u4", kind: "paragraph",
      ar: "قرار ذكي اتخذته",
      en: "A Smart Decision / Choice",
      hints: [
        { h: "smart choice", s: "Last year, I made a smart choice to study a little every day instead of waiting until the exam week.", k: "smart choice" },
        { h: "study every day", s: "Now I study a little every day instead of studying at the last minute.", k: "every day" },
        { h: "study plan", s: "This time, I made a study plan and followed it.", k: "plan" },
        { h: "ask teacher", s: "I also asked my teacher for help when I didn't understand something.", k: "teacher" },
        { h: "more confident", s: "I felt more confident and got better marks in my exams.", k: "confident" },
        { h: "stay organized", s: "My advice is to start early and stay organized.", k: "organized" }
      ],
      model: "Last year, I made a smart choice to study a little every day instead of waiting until the exam week. Before that, I used to study at the last minute and feel very stressed. This time, I made a study plan and followed it. I also asked my teacher for help when I didn't understand something. I felt more confident and got better marks in my exams. My advice is to start early and stay organized. It really helps and makes studying easier and less stressful.",
      arText: "العام الماضي اتخذت قرارًا ذكيًا بالمذاكرة قليلًا كل يوم بدلًا من الانتظار لأسبوع الامتحانات. قبل ذلك كنت أذاكر في اللحظة الأخيرة وأشعر بتوتر شديد. هذه المرة وضعت خطة والتزمت بها وطلبت مساعدة معلمي. شعرت بثقة أكبر وحصلت على درجات أفضل. نصيحتي أن تبدأ مبكرًا وتبقى منظمًا. فالمذاكرة تصبح أسهل وأقل توترًا."
    },
    {
      id: "p14", n: 14, unit: "u5", kind: "paragraph",
      ar: "هدفي الذي أحلم به / خططي المستقبلية",
      en: "My Dream Goal / My Future Plans",
      hints: [
        { h: "be a doctor", s: "I want to be a doctor, but I need a lot of skills to do that.", k: "doctor" },
        { h: "take a course", s: "Next summer, I'm going to take a course in English.", k: "course" },
        { h: "voluntary work", s: "Before I leave school, I'm going to do voluntary work.", k: "voluntary" },
        { h: "children's hospital", s: "I'm going to do this voluntary work at a children's hospital.", k: "hospital" },
        { h: "good university", s: "In a few years' time, I want to go to a good university.", k: "university" }
      ],
      model: "I want to be a doctor, but I need a lot of skills to do that. Tomorrow, I'm going to visit my uncle. He's a doctor, so he can give me some advice. Next summer, I'm going to take a course in English. You need to speak good English to be a doctor. Before I leave school, I'm going to do voluntary work at a children's hospital. In a few years' time, I want to go to a good university. Then, in about ten years' time, I think I'll be a doctor in a good hospital.",
      arText: "أريد أن أصبح طبيبًا، لكنني أحتاج الكثير من المهارات لتحقيق ذلك. غدًا سأزور عمي الطبيب لينصحني. الصيف القادم سآخذ دورة في اللغة الإنجليزية، لأنك تحتاج إتقانها لتصبح طبيبًا. قبل تخرجي سأقوم بعمل تطوعي في مستشفى للأطفال. بعد بضع سنوات أريد الالتحاق بجامعة جيدة، وخلال عشر سنوات أتوقع أن أكون طبيبًا في مستشفى مرموق."
    },
    {
      id: "p15", n: 15, unit: "u5", kind: "paragraph",
      ar: "عطلتي التي أحلم بها",
      en: "My Dream Holiday",
      hints: [
        { h: "peaceful beach", s: "My dream holiday is to travel to a peaceful beach with clear blue water and soft sand.", k: "beach" },
        { h: "clear blue water", s: "I love swimming in clear blue water.", k: "water" },
        { h: "small hotel", s: "I would like to stay in a small hotel near the sea, where I can hear the waves every morning.", k: "hotel" },
        { h: "swimming & relaxing", s: "I want to spend my days swimming, taking photos, and relaxing under the sun.", k: "swimming" },
        { h: "watch the sunset", s: "In the evenings, I would enjoy delicious food and watch the sunset with my family.", k: "sunset" },
        { h: "memories", s: "This holiday would help me rest, have fun, and make wonderful memories.", k: "memories" }
      ],
      model: "My dream holiday is to travel to a peaceful beach with clear blue water and soft sand. I would like to stay in a small hotel near the sea, where I can hear the waves every morning. I want to spend my days swimming, taking photos, and relaxing under the sun. In the evenings, I would enjoy delicious food and watch the sunset with my family. This holiday would help me rest, have fun, and make wonderful memories. It is the perfect holiday I always dream about.",
      arText: "عطلتي التي أحلم بها هي السفر إلى شاطئ هادئ بمياه زرقاء صافية ورمال ناعمة. أرغب في الإقامة بفندق صغير قرب البحر لأسمع صوت الأمواج كل صباح. أريد قضاء أيامي في السباحة والتصوير والاسترخاء تحت الشمس. في المساء أستمتع بطعام لذيذ ومشاهدة الغروب مع عائلتي. هذه العطلة تساعدني على الراحة وصنع ذكريات رائعة."
    },
    {
      id: "p16", n: 16, unit: "u5", kind: "paragraph",
      ar: "الحياة في الريف",
      en: "Life in the Countryside",
      hints: [
        { h: "calm & peaceful", s: "Life in the countryside is calm and peaceful.", k: "peaceful" },
        { h: "green fields", s: "People live in nature with green fields, trees, and fresh air.", k: "fields" },
        { h: "fresh air", s: "There is fresh air and less noise in the countryside.", k: "fresh air" },
        { h: "friendly neighbours", s: "Most people know each other, and neighbours are friendly and helpful.", k: "neighbours" },
        { h: "grow fruits", s: "Children can play safely outside, and families often grow their own fruits and vegetables.", k: "fruits" },
        { h: "simple & healthy", s: "Life there feels simple, healthy, and comfortable.", k: "healthy" }
      ],
      model: "Life in the countryside is calm and peaceful. People live in nature with green fields, trees, and fresh air. There is less noise and traffic, so it is easy to relax and enjoy quiet moments. Most people know each other, and neighbours are friendly and helpful. Children can play safely outside, and families often grow their own fruits and vegetables. Although the countryside does not have many shops or entertainment places, life there feels simple, healthy, and comfortable. Many people enjoy the countryside because it offers a slower and happier way of living.",
      arText: "الحياة في الريف هادئة ومسالمة. يعيش الناس وسط الطبيعة مع الحقول الخضراء والأشجار والهواء النقي. الضوضاء والمرور أقل مما يسهل الاسترخاء. الجيران ودودون ومتعاونون، والأطفال يلعبون بأمان في الخارج، وتزرع العائلات خضرواتها وفواكهها. رغم قلة المتاجر تبدو الحياة بسيطة وصحية ومريحة، ويفضلها الكثيرون لأنها أبطأ وأسعد."
    },
    {
      id: "p17", n: 17, unit: "u6", kind: "paragraph",
      ar: "صفات المواطن الجيد / الصالح",
      en: "The Qualities of a Good Citizen / A Global Citizen",
      hints: [
        { h: "follow rules & laws", s: "A good citizen follows rules and laws.", k: "rules" },
        { h: "respect others", s: "They respect others and help people in need.", k: "respect" },
        { h: "honest & responsible", s: "A good citizen is honest, responsible, and kind.", k: "honest" },
        { h: "protect public property", s: "They keep their environment clean and protect public property.", k: "public property" },
        { h: "community activities", s: "They also participate in community activities and make smart decisions.", k: "community" }
      ],
      model: "A good citizen is someone who cares about their community and works to make it better. They follow rules and laws, respect others, and help people in need. A good citizen is honest, responsible, and kind. They keep their environment clean, protect public property, and participate in community activities. They also try to learn new things and make smart decisions. Most importantly, a good citizen thinks about others, not just themselves. When people have these qualities, their community becomes safer, stronger, and a better place for everyone to live.",
      arText: "المواطن الصالح هو شخص يهتم بمجتمعه ويعمل على تحسينه. يتبع القواعد والقوانين، ويحترم الآخرين، ويساعد المحتاجين. هو أمين ومسؤول وطيب، يحافظ على نظافة البيئة والممتلكات العامة ويشارك في الأنشطة المجتمعية. كما يتعلم أشياء جديدة ويتخذ قرارات ذكية، ويفكر في الآخرين لا في نفسه فقط. بهذه الصفات يصبح المجتمع أكثر أمانًا وقوة."
    },
    {
      id: "p18", n: 18, unit: "u6", kind: "paragraph",
      ar: "كيف توفر الطاقة / كيف تحل مشكلة التلوث",
      en: "How to Save Energy / How to Solve the Problem of Pollution",
      hints: [
        { h: "eco-friendly", s: "I do many things to be eco-friendly.", k: "eco-friendly" },
        { h: "by bike", s: "I stopped going to school by bus and I started going to school by bike.", k: "bike" },
        { h: "recycle plastic & paper", s: "I try to recycle old plastic and paper.", k: "recycle" },
        { h: "short showers", s: "At home, I take short showers not long showers.", k: "showers" },
        { h: "turn off lights", s: "I turn off the lights when I leave the room.", k: "lights" },
        { h: "better Earth", s: "If we all do things like these, the Earth will be better.", k: "earth" }
      ],
      model: "Helping the environment where we live is very important these days. I do many things to be eco-friendly. I stopped going to school by bus and I started going to school by bike because it is eco-friendly. I don't throw rubbish in the street. I try to recycle old plastic and paper. At home, I take short showers not long showers. I turn off the lights when I leave the room. I don't turn on the devices for a long time. If we all do things like these, the Earth will be better.",
      arText: "مساعدة البيئة التي نعيش فيها مهمة جدًا هذه الأيام. أقوم بأشياء عديدة لأكون صديقًا للبيئة: توقفت عن الذهاب للمدرسة بالحافلة وبدأت بالدراجة. لا ألقي القمامة في الشارع وأحاول إعادة تدوير البلاستيك والورق القديم. في المنزل آخذ حمامًا قصيرًا وأطفئ الأنوار عند مغادرة الغرفة ولا أترك الأجهزة تعمل طويلًا. إذا فعلنا جميعًا ذلك فستصبح الأرض أفضل."
    },

    {
      id: "e01", n: 1, unit: "email", kind: "email",
      ar: "مشكلة في دراسة الإنجليزية",
      en: "Difficulty in Studying English",
      header: { to: "teacher@gmail.com", from: "mohamed@yahoo.com", subject: "Difficulty in Studying English" },
      hints: [
        { h: "Greeting", s: "Dear Teacher, How are you? I hope you are well.", k: "dear" },
        { h: "Why I'm writing", s: "I am writing to tell you about a difficulty I have while studying English.", k: "writing to tell" },
        { h: "The problem", s: "I find it hard to understand long reading texts.", k: "hard" },
        { h: "More details", s: "Sometimes the new vocabulary and the length of the passages make me confused, and I cannot answer the questions easily.", k: "vocabulary" },
        { h: "Ask for advice", s: "Could you please give me some advice on how to improve my reading skills and learn new words better?", k: "advice" },
        { h: "Closing & sign-off", s: "Thank you for your help. Best regards, Mohamed", k: "regards" }
      ],
      model: "Dear Teacher,\nHow are you? I hope you are well. I am writing to tell you about a difficulty I have while studying English. I find it hard to understand long reading texts. Sometimes the new vocabulary and the length of the passages make me confused, and I cannot answer the questions easily. Could you please give me some advice on how to improve my reading skills and learn new words better? I really want to do well in English. Thank you for your help.\nBest regards,\nMohamed",
      arText: ""
    },
    {
      id: "e02", n: 2, unit: "email", kind: "email",
      ar: "أهمية القواعد في حياتنا",
      en: "The importance of rules in our life",
      header: { to: "nabil@gmail.com", from: "mohamed@yahoo.com", subject: "The importance of rules in our life" },
      hints: [
        { h: "Greeting", s: "Hi Nabil, How are you and how is your family?", k: "hi nabil" },
        { h: "Why I'm writing", s: "I want to tell you about the importance of rules in our life.", k: "importance" },
        { h: "Why rules matter", s: "Rules are very important because they help us live safely and peacefully.", k: "safely" },
        { h: "At home", s: "At home, rules help family members respect each other.", k: "at home" },
        { h: "At school", s: "At school, rules keep students organized and make learning easier for everyone.", k: "at school" },
        { h: "In the community", s: "In the community, rules and laws protect people and prevent problems.", k: "community" },
        { h: "Conclusion", s: "Without rules, there would be confusion and danger. Rules also teach us discipline and responsibility.", k: "confusion" },
        { h: "Closing & sign-off", s: "When we follow the rules, we create a fair and safe environment where everyone can live, work, and learn happily. TTYL, Mohamed", k: "ttyl" }
      ],
      model: "Hi Nabil,\nHow are you and how is your family? I want to tell you about the importance of rules in our life. Rules are very important because they help us live safely and peacefully. They teach us what is right and what is wrong. At home, rules help family members respect each other. At school, rules keep students organized and make learning easier for everyone. In the community, rules and laws protect people and prevent problems. Without rules, there would be confusion and danger. Rules also teach us discipline and responsibility. When we follow the rules, we create a fair and safe environment where everyone can live, work, and learn happily.\nTTYL,\nMohamed",
      arText: ""
    },

    {
      id: "b01", n: 1, unit: "bio", kind: "bio",
      ar: "كتابة السيرة الذاتية — د. جمال حمدان",
      en: "Writing a Biography — Dr. Gamal Hemdan",
      keyWords: ["hero", "inspire", "brave", "determined", "admire", "community"],
      hints: [
        { h: "who he was", s: "Dr. Gamal Hemdan was a famous Egyptian writer and geographer.", k: "writer" },
        { h: "born & studied", s: "He was born in 1928 and studied in Egypt and England.", k: "1928" },
        { h: "what he loved", s: "He loved geography and wrote many books about Egypt.", k: "geography" },
        { h: "his famous book", s: "His most famous book is The Personality of Egypt, which shows how Egypt's history, land, and people are all connected.", k: "personality" },
        { h: "his qualities", s: "He was very smart and worked hard to teach people about their country.", k: "smart" },
        { h: "why people admire him", s: "Many students and teachers admire him.", k: "admire" },
        { h: "death & legacy", s: "He died in 1993, but his books are still very important.", k: "1993" }
      ],
      model: "Dr. Gamal Hemdan was a famous Egyptian writer and geographer. He was born in 1928 and studied in Egypt and England. He loved geography and wrote many books about Egypt. His most famous book is The Personality of Egypt, which shows how Egypt's history, land, and people are all connected. He was very smart and worked hard to teach people about their country. Many students and teachers admire him. He died in 1993, but his books are still very important.",
      arText: "كان الدكتور جمال حمدان كاتبًا وجغرافيًا مصريًا مشهورًا. وُلد عام 1928 ودرس في مصر وإنجلترا. أحب الجغرافيا وألّف كتبًا كثيرة عن مصر، أشهرها «شخصية مصر» الذي يوضح ترابط تاريخها وأرضها وشعبها. كان ذكيًا ومجتهدًا، ويعجب به الكثير من الطلاب والمعلمين. توفي عام 1993 لكن كتبه لا تزال مهمة جدًا."
    },
    {
      id: "b02", n: 2, unit: "bio", kind: "bio",
      ar: "كتابة منشور على وسائل التواصل — How to Save Oceans",
      en: "Social Media Post — How to Save Oceans",
      keyWords: ["planet", "environment", "care", "respect", "difference", "community"],
      hints: [
        { h: "catchy opening", s: "To save our oceans 🌊, we must keep them clean ✨ and protect sea life 🐢.", k: "oceans" },
        { h: "clear short sentences", s: "We should never throw rubbish 🗑️ into the sea or leave plastic 🚫 on beaches.", k: "rubbish" },
        { h: "a simple solution", s: "Using reusable bags and bottles helps reduce waste ♻️.", k: "reusable" },
        { h: "respect the ocean", s: "We must respect the oceans 💧 and avoid polluting the water.", k: "respect" },
        { h: "join in", s: "People should join clean-up events to remove trash from beaches.", k: "clean-up" },
        { h: "why it matters", s: "Protecting sea animals and plants is important for a healthy environment 🌿.", k: "environment" },
        { h: "positive ending", s: "By working together and making small changes we can keep our oceans beautiful 🌊 and safe for future generations 🌍💙.", k: "together" }
      ],
      model: "To save our oceans 🌊, we must keep them clean ✨ and protect sea life 🐢. We should never throw rubbish 🗑️ into the sea or leave plastic 🚫 on beaches. Using reusable bags and bottles helps reduce waste ♻️. We must respect the oceans 💧 and avoid polluting the water. People should join clean-up events to remove trash from beaches. Protecting sea animals and plants is important for a healthy environment 🌿. By working together and making small changes we can keep our oceans beautiful 🌊 and safe for future generations 🌍💙.",
      arText: "لإنقاذ محيطاتنا 🌊، يجب الحفاظ على نظافتها ✨ وحماية الحياة البحرية 🐢. لا نلقي القمامة 🗑️ في البحر أو البلاستيك 🚫 على الشواطئ. استخدام الحقائب والزجاجات القابلة لإعادة الاستخدام يقلل النفايات ♻️. يجب احترام المحيطات 💧 وتجنب تلوث المياه. والمشاركة في حملات التنظيف لتحماية البيئة للأجيال القادمة 🌿."
    }
  ],

  /* خريطة السؤال — ٤ خطوات */
  questionMap: [
    {
      n: 1,
      title: "اقرأ السؤال وحدد المطلوب",
      body: "اعرف موضوع البراجراف، والزمن المطلوب (Present / Past / Future)، وعدد الكلمات، ولو فيه كلمات لازم تستخدمها علم عليها بقلم.",
      tip: "مثال: My digital day ← زمنه Present، وفيه ٦ كلمات مطلوبة."
    },
    {
      n: 2,
      title: "حوّل الـ hints لنقط",
      body: "اكتب كل hint في سطر لوحده كفكرة، ورتبهم: البداية، ثم الأفكار المهمة، ثم الخاتمة. متكتبش جملة كاملة هنا، كلمة أو اتنين تكفي.",
      tip: "٦ hints = ٦ أفكار = ٦ جمل تقريبًا."
    },
    {
      n: 3,
      title: "اعمل من كل فكرة جملة كاملة",
      body: "كل جملة لازم يكون فيها فاعل + فعل + تكملة، ومتنساش علامات الترقيم (نقطة في الآخر، وحرف كبير في الأول). استخدم زمن السؤال في كل جملة.",
      tip: "hint: smartboard ← We use the smartboard in class."
    },
    {
      n: 4,
      title: "اربط وابدأ واختم وراجع",
      body: "ابدأ بجملة مقدمة عن الموضوع، واربط الجمل بـ and / but / because / also / finally، واختم بجملة رأي أو نصيحة. بعدها راجع: الزمن، الـ s في الجمع، الكلمات المطلوبة، وعدد الكلمات.",
      tip: "To conclude, ... / I think ... / We should ... — خاتمة سريعة وقوية."
    }
  ],

  connectors: ["and", "but", "because", "so", "also", "then", "first", "finally", "however", "although", "in addition", "for example", "to conclude", "I think"],

  emailGuide: [
    "نكتب To ثم المرسل إليه، ثم From ثم المرسل، ثم Subject ثم الموضوع.",
    "نبدأ بـ Hello أو Hi أو Dear، ثم مقدمة مثل: How are you? I'm writing to tell you about...",
    "نستخدم الاختصارات مثل: We're بدلًا من We are.",
    "نختم بـ ...Please write me soon. وقبل التوقيع نكتب: Yours / Love / Bye / Best regards."
  ]
};
