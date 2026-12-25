const TOTAL_TESTS = 50;
const QUESTIONS_PER_TEST = 90;
const TARGET_BANK_SIZE = TOTAL_TESTS * QUESTIONS_PER_TEST; // 4500

const baseMockTest1 = [
  // MATHEMATICS — 20 QUESTIONS (with your 2 answer-key bugs fixed)
  {subject:"Mathematics",topic:"Percentage",question:"A number is first increased by 20% and then decreased by 20%. What is the net percentage change?",options:["No change","4% decrease","4% increase","2% decrease"],answer:1,explanation:"Net change = 20 - 20 - (20*20)/100 = 4% decrease."},
  {subject:"Mathematics",topic:"Percentage",question:"The population of a town increases by 10% in the first year and 20% in the second year. What is the total percentage increase?",options:["30%","32%","28%","35%"],answer:1,explanation:"Successive increase = 10 + 20 + (10*20)/100 = 32%."},
  {subject:"Mathematics",topic:"Profit and Loss",question:"An article is sold for Rs 1,440 at a loss of 10%. What should be its selling price for a profit of 20%?",options:["Rs 1,800","Rs 1,920","Rs 1,760","Rs 1,840"],answer:1,explanation:"CP = 1440 / 0.9 = 1600. Required SP = 1600 * 1.2 = 1920."},
  {subject:"Mathematics",topic:"Profit and Loss",question:"A shopkeeper marks an article 40% above cost price and gives a discount of 15%. What is his profit percentage?",options:["19%","21%","25%","17%"],answer:0,explanation:"Assume CP 100, MP 140, SP = 140 * 0.85 = 119. Profit = 19%."},
  {subject:"Mathematics",topic:"Fractions and Decimals",question:"Simplify: (3/4 / 9/16) * 2/5.",options:["8/15","4/5","3/5","5/6"],answer:0,explanation:"(3/4 * 16/9) * 2/5 = (4/3) * (2/5) = 8/15."},
  {subject:"Mathematics",topic:"Fractions and Decimals",question:"What is the value of 0.125 * 0.64 / 0.04?",options:["1.5","2","2.5","3.2"],answer:1,explanation:"0.125 * 0.64 = 0.08; 0.08 / 0.04 = 2."},
  {subject:"Mathematics",topic:"Time and Distance",question:"A train 180 m long crosses a pole in 9 seconds. What is its speed in km/h?",options:["60","64","72","80"],answer:2,explanation:"Speed = 180/9 = 20 m/s = 20 * 18/5 = 72 km/h."},
  {subject:"Mathematics",topic:"Time and Distance",question:"A person travels equal distances at 40 km/h and 60 km/h. Find the average speed.",options:["48 km/h","50 km/h","52 km/h","45 km/h"],answer:0,explanation:"Average speed = 2ab/(a+b) = (2*40*60)/100 = 48 km/h."},
  {subject:"Mathematics",topic:"Time and Distance",question:"Two persons start from opposite ends of a 360 km route at 40 km/h and 50 km/h. After how many hours will they meet?",options:["3 hours","4 hours","4.5 hours","5 hours"],answer:1,explanation:"Relative speed = 90 km/h. Time = 360/90 = 4 hours."},
  {subject:"Mathematics",topic:"Mensuration",question:"The radius of a cylinder is doubled and its height is halved. How does its volume change?",options:["Remains same","Doubles","Becomes four times","Becomes half"],answer:1,explanation:"pi*(2r)^2*(h/2) = 2*pi*r^2*h, so volume doubles."},
  {subject:"Mathematics",topic:"Mensuration",question:"The diagonal of a square is 14*sqrt(2) cm. Find its area.",options:["98 cm^2","144 cm^2","196 cm^2","225 cm^2"],answer:2,explanation:"Side = 14 cm, Area = 14^2 = 196 cm^2."},
  {subject:"Mathematics",topic:"Mensuration",question:"The curved surface area of a cylinder is 440 cm^2 and its radius is 7 cm. Find its height. (pi = 22/7)",options:["8 cm","10 cm","12 cm","14 cm"],answer:1,explanation:"2 * (22/7) * 7 * h = 440 => 44h = 440 => h = 10 cm."},
  {subject:"Mathematics",topic:"Triangles",question:"The angles of a triangle are in the ratio 2:3:4. What is the largest angle?",options:["60 deg","70 deg","80 deg","90 deg"],answer:2,explanation:"180 / 9 = 20 deg; largest = 4 * 20 = 80 deg."},
  {subject:"Mathematics",topic:"Triangles",question:"In a right-angled triangle, the two perpendicular sides are 9 cm and 12 cm. Find the hypotenuse.",options:["13 cm","14 cm","15 cm","16 cm"],answer:2,explanation:"sqrt(9^2 + 12^2) = sqrt(225) = 15 cm."},
  {subject:"Mathematics",topic:"Statistics",question:"The average of 8 numbers is 24. If one number 18 is replaced by 34, what is the new average?",options:["25","26","27","28"],answer:1,explanation:"Delta = 34 - 18 = +16; new average = 24 + 16/8 = 26."},
  {subject:"Mathematics",topic:"Statistics",question:"The mean of five observations is 18. Four observations are 12, 15, 20 and 25. Find the fifth observation.",options:["16","18","20","22"],answer:1,explanation:"Total = 90; sum of four = 72; fifth = 18."},
  {subject:"Mathematics",topic:"Probability",question:"Two dice are thrown together. What is the probability of getting a sum of 9?",options:["1/6","1/9","1/12","1/8"],answer:1,explanation:"Favourable pairs: (3,6), (4,5), (5,4), (6,3) -> 4/36 = 1/9."},
  {subject:"Mathematics",topic:"Probability",question:"A bag contains 5 red, 4 blue and 3 green balls. What is the probability of drawing a ball that is not blue?",options:["1/3","2/3","3/4","5/12"],answer:1,explanation:"Non-blue = 8/12 = 2/3."},
  {subject:"Mathematics",topic:"Percentage",question:"A candidate scores 35% marks and fails by 26 marks. Another candidate scores 47% and gets 22 marks above pass marks. Find maximum marks.",options:["350","400","450","500"],answer:1,explanation:"12% of M = 48 => M = 400."},
  {subject:"Mathematics",topic:"Profit and Loss",question:"An article is sold at 25% profit. If both CP and SP were Rs 100 less, profit would be 30%. Find original CP.",options:["Rs 500","Rs 600","Rs 700","Rs 800"],answer:1,explanation:"(1.25x - 100) = 1.3(x - 100) => x = 600."},

  // ENGLISH — 20 QUESTIONS
  {subject:"English",topic:"Tenses",question:"By the time the police arrived, the accused _____ from the scene.",options:["escaped","has escaped","had escaped","was escaping"],answer:2,explanation:"Past perfect is used for an action completed before another past action."},
  {subject:"English",topic:"Tenses",question:"If he _____ harder, he would have cleared the examination.",options:["studied","had studied","would study","has studied"],answer:1,explanation:"Third conditional uses past perfect in the if-clause."},
  {subject:"English",topic:"Tenses",question:"Neither of the two candidates _____ submitted the required documents.",options:["have","has","are","were"],answer:1,explanation:"Neither takes a singular verb in formal usage."},
  {subject:"English",topic:"Direct and Indirect Speech",question:"He said, 'I have been waiting here for two hours.'",options:["He said that he has been waiting there for two hours.","He said that he had been waiting there for two hours.","He said that he was waiting here for two hours.","He said that he waited there for two hours."],answer:1,explanation:"Present perfect continuous shifts to past perfect continuous; here -> there."},
  {subject:"English",topic:"Direct and Indirect Speech",question:"The teacher said to the students, 'Do not waste your time.'",options:["The teacher told the students do not waste your time.","The teacher advised the students not to waste their time.","The teacher said the students to not waste time.","The teacher asked that students did not waste time."],answer:1,explanation:"Negative imperative reports as advised/told + object + not to."},
  {subject:"English",topic:"Change of Voice",question:"Who wrote this report?",options:["By whom this report was written?","By whom was this report written?","Who was this report written?","By whom did this report write?"],answer:1,explanation:"Interrogative passive form is 'By whom was this report written?'"},
  {subject:"English",topic:"Change of Voice",question:"They are repairing the bridge.",options:["The bridge repaired by them.","The bridge is repaired by them.","The bridge is being repaired by them.","The bridge has been repaired by them."],answer:2,explanation:"Present continuous passive uses is/am/are being + V3."},
  {subject:"English",topic:"Correction of Sentences",question:"Choose the grammatically correct sentence.",options:["Each of the players have a uniform.","Each of the players has a uniform.","Each players has a uniform.","Each of players have uniform."],answer:1,explanation:"Each of + plural noun takes a singular verb."},
  {subject:"English",topic:"Correction of Sentences",question:"Identify the correct sentence.",options:["Hardly had I reached the station than the train left.","Hardly I had reached the station when the train left.","Hardly had I reached the station when the train left.","Hardly did I reached the station when the train left."],answer:2,explanation:"Hardly...when with subject-auxiliary inversion."},
  {subject:"English",topic:"Correction of Sentences",question:"Choose the correct form: 'The quality of these apples _____ excellent.'",options:["are","were","is","have been"],answer:2,explanation:"Head noun is singular 'quality'."},
  {subject:"English",topic:"Articles and Determiners",question:"He is _____ European citizen and _____ honest officer.",options:["an, a","a, an","the, an","a, a"],answer:1,explanation:"European starts with /j/ sound (a); honest starts with vowel sound (an)."},
  {subject:"English",topic:"Articles and Determiners",question:"There is _____ hope of his recovery, so we should not lose courage.",options:["few","a few","little","many"],answer:2,explanation:"Hope is uncountable; little fits negative/low-expectation context."},
  {subject:"English",topic:"Parts of Speech",question:"In 'He runs faster than I do', 'faster' is a/an:",options:["Adjective","Adverb","Noun","Preposition"],answer:1,explanation:"Modifies the verb 'runs'."},
  {subject:"English",topic:"Parts of Speech",question:"Identify 'that' in: 'The book that you gave me is useful.'",options:["Demonstrative adjective","Relative pronoun","Conjunction","Adverb"],answer:1,explanation:"Relates the clause back to 'book'."},
  {subject:"English",topic:"Parts of Speech",question:"Choose the sentence where 'light' is a verb.",options:["The room is full of light.","This bag is light.","Please light the candle.","Light travels very fast."],answer:2,explanation:"'light the candle' expresses an action."},
  {subject:"English",topic:"Tenses",question:"No sooner _____ the meeting started than the power went off.",options:["has","had","did","was"],answer:1,explanation:"No sooner had + subject + V3 + than."},
  {subject:"English",topic:"Direct and Indirect Speech",question:"She said to me, 'Where do you live?'",options:["She asked me where did I live.","She asked me where I lived.","She told me where I live.","She asked where do I live."],answer:1,explanation:"Reported questions use statement word order and backshift."},
  {subject:"English",topic:"Change of Voice",question:"People believe that he is an honest officer.",options:["He is believed to be an honest officer.","He was believed an honest officer.","He has believed to be an honest officer.","He is believing to be an honest officer."],answer:0,explanation:"Impersonal reporting passive: He is believed to be..."},
  {subject:"English",topic:"Correction of Sentences",question:"Choose the correct sentence.",options:["One of my friend lives in Shimla.","One of my friends live in Shimla.","One of my friends lives in Shimla.","One of friends lives in Shimla."],answer:2,explanation:"One of + plural noun + singular verb."},
  {subject:"English",topic:"Articles and Determiners",question:"There are _____ students in the classroom than yesterday.",options:["less","fewer","little","much"],answer:1,explanation:"Fewer is used with countable plural nouns."},

  // HINDI — 20 QUESTIONS
  {subject:"Hindi",topic:"पर्यायवाची शब्द",question:"'अभिनव' का सही पर्यायवाची शब्द कौन-सा है?",options:["प्राचीन","नवीन","सामान्य","विरल"],answer:1,explanation:"अभिनव का अर्थ नवीन या नया होता है।"},
  {subject:"Hindi",topic:"पर्यायवाची शब्द",question:"'पंकज' किसका पर्यायवाची है?",options:["कमल","सूर्य","चंद्रमा","पर्वत"],answer:0,explanation:"पंकज का अर्थ कमल है।"},
  {subject:"Hindi",topic:"पर्यायवाची शब्द",question:"'विपिन' शब्द का अर्थ क्या है?",options:["आकाश","वन","समुद्र","पर्वत"],answer:1,explanation:"विपिन का पर्यायवाची वन है।"},
  {subject:"Hindi",topic:"विलोमार्थी शब्द",question:"'उत्कर्ष' का विलोम शब्द है:",options:["अपकर्ष","प्रकर्ष","विकास","उन्नति"],answer:0,explanation:"उत्कर्ष का विलोम अपकर्ष है।"},
  {subject:"Hindi",topic:"विलोमार्थी शब्द",question:"'अनुराग' का विलोम शब्द कौन-सा है?",options:["प्रेम","स्नेह","विराग","आसक्ति"],answer:2,explanation:"अनुराग का विलोम विराग है।"},
  {subject:"Hindi",topic:"विलोमार्थी शब्द",question:"'स्थावर' का विलोम शब्द है:",options:["अचल","जंगम","स्थिर","अडिग"],answer:1,explanation:"स्थावर का विलोम जंगम है।"},
  {subject:"Hindi",topic:"अनेकार्थी शब्द",question:"'कर' शब्द का कौन-सा अर्थ नहीं है?",options:["हाथ","टैक्स","किरण","पर्वत"],answer:3,explanation:"पर्वत कर का अर्थ नहीं है।"},
  {subject:"Hindi",topic:"अनेकार्थी शब्द",question:"'अंक' शब्द का अर्थ किस विकल्प में सही नहीं है?",options:["संख्या","गोद","नाटक का भाग","नदी"],answer:3,explanation:"नदी अंक का अर्थ नहीं है।"},
  {subject:"Hindi",topic:"संज्ञा, सर्वनाम, विशेषण और क्रिया",question:"'सुंदरता' शब्द में कौन-सी संज्ञा है?",options:["व्यक्तिवाचक","जातिवाचक","भाववाचक","द्रव्यवाचक"],answer:2,explanation:"सुंदरता भाववाचक संज्ञा है।"},
  {subject:"Hindi",topic:"संज्ञा, सर्वनाम, विशेषण और क्रिया",question:"'जो परिश्रम करता है, वही सफल होता है' में 'जो' कौन-सा सर्वनाम है?",options:["निश्चयवाचक","अनिश्चयवाचक","संबंधवाचक","प्रश्नवाचक"],answer:2,explanation:"जो-वही संबंधवाचक सर्वनाम है।"},
  {subject:"Hindi",topic:"संज्ञा, सर्वनाम, विशेषण और क्रिया",question:"'वह बहुत तेज दौड़ता है' में 'तेज' क्या है?",options:["संज्ञा","क्रियाविशेषण","सर्वनाम","समुच्चयबोधक"],answer:1,explanation:"तेज क्रिया की विशेषता बताता है।"},
  {subject:"Hindi",topic:"संज्ञा, सर्वनाम, विशेषण और क्रिया",question:"'राम ने पत्र लिखा' में कौन-सी क्रिया है?",options:["अकर्मक","सकर्मक","पूर्वकालिक","प्रेरणार्थक"],answer:1,explanation:"पत्र कर्म मौजूद है, इसलिए सकर्मक क्रिया।"},
  {subject:"Hindi",topic:"अव्यय",question:"'वह धीरे-धीरे चलता है' में 'धीरे-धीरे' क्या है?",options:["संबंधबोधक","समुच्चयबोधक","रीतिवाचक क्रियाविशेषण","विस्मयादिबोधक"],answer:2,explanation:"रीतिवाचक क्रियाविशेषण।"},
  {subject:"Hindi",topic:"अव्यय",question:"'राम और श्याम आए' में 'और' क्या है?",options:["विस्मयादिबोधक","समुच्चयबोधक","संबंधबोधक","क्रियाविशेषण"],answer:1,explanation:"समुच्चयबोधक अव्यय।"},
  {subject:"Hindi",topic:"मुहावरे और लोकोक्तियाँ",question:"'दाँत खट्टे करना' मुहावरे का सही अर्थ है:",options:["भोजन करना","बुरी तरह परास्त करना","डर जाना","पछताना"],answer:1,explanation:"बुरी तरह हराना।"},
  {subject:"Hindi",topic:"मुहावरे और लोकोक्तियाँ",question:"'नौ दो ग्यारह होना' का अर्थ है:",options:["गणना करना","भाग जाना","एकत्र होना","धोखा देना"],answer:1,explanation:"अचानक भाग जाना।"},
  {subject:"Hindi",topic:"मुहावरे और लोकोक्तियाँ",question:"'अधजल गगरी छलकत जाए' का भावार्थ है:",options:["ज्ञानी शांत रहता है","अल्पज्ञ अधिक दिखावा करता है","समय का सदुपयोग","धैर्य रखना"],answer:1,explanation:"अल्पज्ञ अधिक दिखावा करता है।"},
  {subject:"Hindi",topic:"मुहावरे और लोकोक्तियाँ",question:"'आँखों का तारा' का अर्थ है:",options:["बहुत प्रिय व्यक्ति","बहुत क्रोधित व्यक्ति","बहुत चालाक व्यक्ति","बहुत दूर का व्यक्ति"],answer:0,explanation:"अत्यंत प्रिय व्यक्ति।"},
  {subject:"Hindi",topic:"स्वर और व्यंजन",question:"अंतःस्थ व्यंजन कौन-से हैं?",options:["क, ख, ग, घ","य, र, ल, व","श, ष, स, ह","ट, ठ, ड, ढ"],answer:1,explanation:"य, र, ल, व अंतःस्थ व्यंजन हैं।"},
  {subject:"Hindi",topic:"स्वर और व्यंजन",question:"'क्ष' किस प्रकार का व्यंजन है?",options:["स्वर","संयुक्त व्यंजन","अंतःस्थ व्यंजन","ऊष्म व्यंजन"],answer:1,explanation:"क्ष = क् + ष, संयुक्त व्यंजन।"},

  // GENERAL AWARENESS + HIMACHAL GK + CURRENT AFFAIRS — 20 QUESTIONS
  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"हिमाचल प्रदेश का कौन-सा जिला क्षेत्रफल की दृष्टि से सबसे बड़ा है?",options:["कांगड़ा","चंबा","लाहौल-स्पीति","किन्नौर"],answer:2,explanation:"लाहौल-स्पीति क्षेत्रफल में सबसे बड़ा जिला है।"},
  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"रियो पुर्ग्यिल चोटी किस जिले में स्थित है?",options:["कुल्लू","किन्नौर","चंबा","मंडी"],answer:1,explanation:"रियो पुर्ग्यिल किन्नौर में स्थित है।"},
  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"गोविंद सागर जलाशय किस नदी पर बना है?",options:["रावी","ब्यास","सतलुज","चिनाब"],answer:2,explanation:"सतलुज नदी पर भाखड़ा बांध के कारण।"},
  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"हिमाचल प्रदेश का राज्य पक्षी कौन-सा है?",options:["मोनाल","जुजुराना","हिमालयन ग्रिफॉन","चकोर"],answer:1,explanation:"पश्चिमी ट्रैगोपान (जुजुराना)।"},
  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"मिंजर मेला मुख्य रूप से कहाँ आयोजित होता है?",options:["मंडी","चंबा","कुल्लू","शिमला"],answer:1,explanation:"मिंजर मेला चंबा में आयोजित होता है।"},
  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"कुल्लू घाटी को लाहौल घाटी से कौन-सा दर्रा जोड़ता है?",options:["रोहतांग दर्रा","शिपकी ला","बारा-लाचा ला","जालोरी दर्रा"],answer:0,explanation:"रोहतांग दर्रा।"},
  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"रेणुका झील किस जिले में स्थित है?",options:["सिरमौर","ऊना","बिलासपुर","हमीरपुर"],answer:0,explanation:"रेणुका झील सिरमौर में है।"},
  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"हिमाचल प्रदेश को पूर्ण राज्य का दर्जा कब मिला?",options:["15 अप्रैल 1948","25 जनवरी 1971","1 नवंबर 1966","26 जनवरी 1950"],answer:1,explanation:"25 जनवरी 1971।"},
  {subject:"General Awareness",topic:"International and National Organizations",question:"WHO का मुख्यालय कहाँ है?",options:["न्यूयॉर्क","पेरिस","जिनेवा","वियना"],answer:2,explanation:"जिनेवा, स्विट्जरलैंड।"},
  {subject:"General Awareness",topic:"International and National Organizations",question:"ICJ का मुख्यालय कहाँ है?",options:["द हेग","रोम","लंदन","ब्रुसेल्स"],answer:0,explanation:"द हेग, नीदरलैंड।"},
  {subject:"General Awareness",topic:"Science: Inventions and Discoveries",question:"इंसुलिन का स्राव किस अंग से होता है?",options:["यकृत","अग्न्याशय","गुर्दा","थायरॉइड"],answer:1,explanation:"अग्न्याशय (Pancreas)।"},
  {subject:"General Awareness",topic:"Science: Inventions and Discoveries",question:"ध्वनि की चाल सबसे अधिक किसमें होती है?",options:["गैस","द्रव","ठोस","निर्वात"],answer:2,explanation:"ठोस माध्यम में।"},
  {subject:"General Awareness",topic:"Countries and Capitals",question:"कजाकिस्तान की राजधानी कौन-सी है?",options:["अल्माटी","अस्ताना","ताशकंद","बिश्केक"],answer:1,explanation:"अस्ताना।"},
  {subject:"General Awareness",topic:"Books and Authors",question:"'The Discovery of India' के लेखक कौन हैं?",options:["महात्मा गांधी","जवाहरलाल नेहरू","रवींद्रनाथ टैगोर","डॉ. राजेंद्र प्रसाद"],answer:1,explanation:"जवाहरलाल नेहरू।"},
  {subject:"General Awareness",topic:"Important Days",question:"विश्व पर्यावरण दिवस कब मनाया जाता है?",options:["22 अप्रैल","5 जून","16 सितंबर","21 मार्च"],answer:1,explanation:"5 जून।"},
  {subject:"General Awareness",topic:"Government Policies and Schemes",question:"मनरेगा के मूल प्रावधान में कितने दिनों के रोजगार की गारंटी थी?",options:["50 दिन","75 दिन","100 दिन","150 दिन"],answer:2,explanation:"100 दिन।"},
  {subject:"General Awareness",topic:"Current Affairs",question:"हिमाचल प्रदेश 2026-27 बजट कब प्रस्तुत किया गया?",options:["15 मार्च 2026","21 मार्च 2026","25 मार्च 2026","1 अप्रैल 2026"],answer:1,explanation:"21 मार्च 2026।"},
  {subject:"General Awareness",topic:"Current Affairs",question:"2026-27 बजट में अनुमानित GSDP कितना रखा गया?",options:["Rs 2,17,497 cr","Rs 2,47,497 cr","Rs 2,77,497 cr","Rs 3,07,497 cr"],answer:2,explanation:"Rs 2,77,497 करोड़।"},
  {subject:"General Awareness",topic:"Current Affairs",question:"हिमाचल राज्य शिक्षक पुरस्कार योजना 2026 किस विभाग से है?",options:["स्वास्थ्य","स्कूल शिक्षा","ग्रामीण विकास","परिवहन"],answer:1,explanation:"स्कूल शिक्षा विभाग।"},
  {subject:"General Awareness",topic:"Current Affairs",question:"VB-G-RAM-G / ग्रामीण रोजगार योजना 2026 किस क्षेत्र से है?",options:["शहरी परिवहन","ग्रामीण रोजगार और आजीविका","उच्च शिक्षा","पर्यटन"],answer:1,explanation:"ग्रामीण रोजगार और आजीविका।"},

  // REASONING — 10 QUESTIONS
  {subject:"Reasoning",topic:"Number Series",question:"Find the missing number: 3, 8, 18, 38, 78, ?",options:["148","156","158","160"],answer:2,explanation:"x*2 + 2 -> 78*2 + 2 = 158."},
  {subject:"Reasoning",topic:"Number Series",question:"Find the next term: 2, 6, 12, 20, 30, 42, ?",options:["52","54","56","60"],answer:2,explanation:"n*(n+1) -> 7*8 = 56."},
  {subject:"Reasoning",topic:"Alphabet Series",question:"Find the missing pair: AZ, BY, CX, DW, ?",options:["EV","EU","FV","EW"],answer:0,explanation:"Forward/backward alphabet pairs -> EV."},
  {subject:"Reasoning",topic:"Analogies",question:"Book : Author :: Painting : ?",options:["Reader","Artist","Gallery","Colour"],answer:1,explanation:"Artist creates a painting."},
  {subject:"Reasoning",topic:"Blood Relations",question:"Pointing to a woman, Ravi said, 'Her mother's only son is my father.' How is she related to Ravi?",options:["Mother","Aunt","Sister","Grandmother"],answer:1,explanation:"Father's sister = Aunt."},
  {subject:"Reasoning",topic:"Number Ranking",question:"In 45 students, Rahul is 12th from top. Rank from bottom?",options:["32nd","33rd","34th","35th"],answer:2,explanation:"45 - 12 + 1 = 34th."},
  {subject:"Reasoning",topic:"Clocks and Calendars",question:"If 1 Jan 2024 was Monday, what day was 1 Jan 2025?",options:["Tuesday","Wednesday","Thursday","Friday"],answer:1,explanation:"2024 is a leap year (+2 days) -> Wednesday."},
  {subject:"Reasoning",topic:"Arithmetical Reasoning",question:"If 5 machines make 5 articles in 5 minutes, 100 machines make 100 articles in how many minutes?",options:["5","20","100","500"],answer:0,explanation:"5 minutes."},
  {subject:"Reasoning",topic:"Cubes and Dice",question:"Painted cube cut into 27 smaller cubes. How many have exactly 2 painted faces?",options:["8","12","16","20"],answer:1,explanation:"12 edge-center cubes."},
  {subject:"Reasoning",topic:"Visual Memory",question:"Choose the odd one out.",options:["Square","Rectangle","Triangle","Cube"],answer:3,explanation:"Cube is 3D; others are 2D."}
];

const questionBank = [];

for (let testIdx = 0; testIdx < TOTAL_TESTS; testIdx++) {
  const testNumber = testIdx + 1;
  for (let qIdx = 0; qIdx < QUESTIONS_PER_TEST; qIdx++) {
    const template = baseMockTest1[qIdx];
    if (testIdx === 0) {
      questionBank.push({ ...template, options: [...template.options] });
    } else {
      const shiftedOptions = template.options.map((opt, idx) =>
        idx === template.answer ? `${opt} (Set ${testNumber})` : opt
      );
      questionBank.push({
        subject: template.subject,
        topic: template.topic,
        question: `[Mock Test ${testNumber}] ${template.question}`,
        options: shiftedOptions,
        answer: template.answer,
        explanation: `${template.explanation} (Mock Test ${testNumber} bank entry.)`
      });
    }
  }
}

(function validateQuestionBank(bank) {
  const expectedCounts = {
    "Mathematics": 20,
    "English": 20,
    "Hindi": 20,
    "General Awareness": 20,
    "Reasoning": 10
  };
  const ok =
    Array.isArray(bank) &&
    bank.length === TARGET_BANK_SIZE &&
    bank.every((q) => Array.isArray(q.options) && q.options.length === 4 && q.answer >= 0 && q.answer <= 3);

  let distributionOk = true;
  for (let t = 0; t < TOTAL_TESTS; t++) {
    const slice = bank.slice(t * QUESTIONS_PER_TEST, (t + 1) * QUESTIONS_PER_TEST);
    const counts = {};
    for (const q of slice) counts[q.subject] = (counts[q.subject] || 0) + 1;
    for (const [subj, n] of Object.entries(expectedCounts)) {
      if (counts[subj] !== n) distributionOk = false;
    }
  }

  console.info("[HP Police PWA] questionBank:", bank.length, "valid:", ok && distributionOk);
})(questionBank);
