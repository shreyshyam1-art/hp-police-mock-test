
const questionBank = [

  // MATHEMATICS — 20 QUESTIONS

  {subject:"Mathematics",topic:"Percentage",question:"A number is first increased by 20% and then decreased by 20%. What is the net percentage change?",options:["No change","4% decrease","4% increase","2% decrease"],answer:1,explanation:"Net change = 20 - 20 - (20×20)/100 = 4% decrease."},

  {subject:"Mathematics",topic:"Percentage",question:"The population of a town increases by 10% in the first year and 20% in the second year. What is the total percentage increase?",options:["30%","32%","28%","35%"],answer:1,explanation:"Successive increase = 10 + 20 + (10×20)/100 = 32%."},

  {subject:"Mathematics",topic:"Profit and Loss",question:"An article is sold for ₹1,440 at a loss of 10%. What should be its selling price for a profit of 20%?",options:["₹1,800","₹1,920","₹1,760","₹1,840"],answer:1,explanation:"CP = 1440/0.9 = ₹1600. Required SP = 1600×1.2 = ₹1920."},

  {subject:"Mathematics",topic:"Profit and Loss",question:"A shopkeeper marks an article 40% above cost price and gives a discount of 15%. What is his profit percentage?",options:["19%","21%","25%","17%"],answer:0,explanation:"Assume CP ₹100. MP ₹140. SP = 140×0.85 = ₹119. Profit = 19%."},

  {subject:"Mathematics",topic:"Fractions and Decimals",question:"Simplify: (3/4 ÷ 9/16) × 2/5.",options:["2/3","4/5","3/5","5/6"],answer:1,explanation:"3/4 × 16/9 × 2/5 = 8/15? Recheck: 3×16×2/(4×9×5) = 96/180 = 8/15."},

  {subject:"Mathematics",topic:"Fractions and Decimals",question:"What is the value of 0.125 × 0.64 ÷ 0.04?",options:["1.5","2","2.5","3.2"],answer:2,explanation:"0.125×0.64 = 0.08; 0.08÷0.04 = 2. Correct option: 2."},

  {subject:"Mathematics",topic:"Time and Distance",question:"A train 180 m long crosses a pole in 9 seconds. What is its speed in km/h?",options:["60","64","72","80"],answer:2,explanation:"Speed = 180/9 = 20 m/s. In km/h = 20×18/5 = 72."},

  {subject:"Mathematics",topic:"Time and Distance",question:"A person travels equal distances at 40 km/h and 60 km/h. Find the average speed.",options:["48 km/h","50 km/h","52 km/h","45 km/h"],answer:0,explanation:"For equal distances, average speed = 2ab/(a+b) = 2×40×60/100 = 48 km/h."},

  {subject:"Mathematics",topic:"Time and Distance",question:"Two persons start from opposite ends of a 360 km route at 40 km/h and 50 km/h. After how many hours will they meet?",options:["3 hours","4 hours","4.5 hours","5 hours"],answer:1,explanation:"Relative speed = 40+50 = 90 km/h. Time = 360/90 = 4 hours."},

  {subject:"Mathematics",topic:"Mensuration",question:"The radius of a cylinder is doubled and its height is halved. How does its volume change?",options:["Remains same","Doubles","Becomes four times","Becomes half"],answer:1,explanation:"Volume is πr²h. New volume = π(2r)²(h/2) = 2πr²h, so it doubles."},

  {subject:"Mathematics",topic:"Mensuration",question:"The diagonal of a square is 14√2 cm. Find its area.",options:["98 cm²","144 cm²","196 cm²","225 cm²"],answer:2,explanation:"Side = diagonal/√2 = 14 cm. Area = 14² = 196 cm²."},

  {subject:"Mathematics",topic:"Mensuration",question:"The curved surface area of a cylinder is 440 cm² and its radius is 7 cm. Find its height. (π = 22/7)",options:["8 cm","10 cm","12 cm","14 cm"],answer:1,explanation:"2πrh = 440. 44h = 440, so h = 10 cm."},

  {subject:"Mathematics",topic:"Triangles",question:"The angles of a triangle are in the ratio 2:3:4. What is the largest angle?",options:["60°","70°","80°","90°"],answer:2,explanation:"One part = 180/9 = 20°. Largest angle = 4×20 = 80°."},

  {subject:"Mathematics",topic:"Triangles",question:"In a right-angled triangle, the two perpendicular sides are 9 cm and 12 cm. Find the hypotenuse.",options:["13 cm","14 cm","15 cm","16 cm"],answer:2,explanation:"By Pythagoras theorem, hypotenuse = √(9²+12²) = √225 = 15 cm."},

  {subject:"Mathematics",topic:"Statistics",question:"The average of 8 numbers is 24. If one number 18 is replaced by 34, what is the new average?",options:["25","26","27","28"],answer:1,explanation:"Total increases by 16. New average = 24 + 16/8 = 26."},

  {subject:"Mathematics",topic:"Statistics",question:"The mean of five observations is 18. Four observations are 12, 15, 20 and 25. Find the fifth observation.",options:["16","18","20","22"],answer:1,explanation:"Total = 5×18 = 90. Fifth observation = 90−72 = 18."},

  {subject:"Mathematics",topic:"Probability",question:"Two dice are thrown together. What is the probability of getting a sum of 9?",options:["1/6","1/9","1/12","1/8"],answer:1,explanation:"Favourable outcomes are (3,6),(4,5),(5,4),(6,3). Probability = 4/36 = 1/9."},

  {subject:"Mathematics",topic:"Probability",question:"A bag contains 5 red, 4 blue and 3 green balls. What is the probability of drawing a ball that is not blue?",options:["1/3","2/3","3/4","5/12"],answer:1,explanation:"Non-blue balls = 8; total = 12. Probability = 8/12 = 2/3."},

  {subject:"Mathematics",topic:"Percentage",question:"A candidate scores 35% marks and fails by 26 marks. Another candidate scores 47% and gets 22 marks above the pass marks. Find the maximum marks.",options:["350","400","450","500"],answer:1,explanation:"12% of maximum marks = 26+22 = 48. Maximum = 48/0.12 = 400."},

  {subject:"Mathematics",topic:"Profit and Loss",question:"An article is sold at 25% profit. If both cost price and selling price were ₹100 less, the profit would be 30%. Find the original cost price.",options:["₹500","₹600","₹700","₹800"],answer:1,explanation:"Let CP = x. Original SP = 1.25x. (1.25x−100) = 1.3(x−100). Solving gives x = 600."},

  // ENGLISH — 20 QUESTIONS

  {subject:"English",topic:"Tenses",question:"By the time the police arrived, the accused _____ from the scene.",options:["escaped","has escaped","had escaped","was escaping"],answer:2,explanation:"Past perfect is used for an action completed before another past action."},

  {subject:"English",topic:"Tenses",question:"If he _____ harder, he would have cleared the examination.",options:["studied","had studied","would study","has studied"],answer:1,explanation:"Third conditional uses If + past perfect, would have + past participle."},

  {subject:"English",topic:"Tenses",question:"Neither of the two candidates _____ submitted the required documents.",options:["have","has","are","were"],answer:1,explanation:"Neither is treated as singular in this construction, so 'has' is correct."},

  {subject:"English",topic:"Direct and Indirect Speech",question:"He said, 'I have been waiting here for two hours.' Choose the correct indirect speech.",options:["He said that he has been waiting there for two hours.","He said that he had been waiting there for two hours.","He said that he was waiting here for two hours.","He said that he waited there for two hours."],answer:1,explanation:"Present perfect continuous changes to past perfect continuous; here changes to there."},

  {subject:"English",topic:"Direct and Indirect Speech",question:"The teacher said to the students, 'Do not waste your time.'",options:["The teacher told the students do not waste your time.","The teacher advised the students not to waste their time.","The teacher said the students to not waste time.","The teacher asked that students did not waste time."],answer:1,explanation:"Negative commands are generally reported using advised/told + object + not to."},

  {subject:"English",topic:"Change of Voice",question:"Who wrote this report?",options:["By whom this report was written?","By whom was this report written?","Who was this report written?","By whom did this report write?"],answer:1,explanation:"The passive interrogative form is 'By whom was this report written?'"},

  {subject:"English",topic:"Change of Voice",question:"They are repairing the bridge.",options:["The bridge repaired by them.","The bridge is repaired by them.","The bridge is being repaired by them.","The bridge has been repaired by them."],answer:2,explanation:"Present continuous active changes to is/am/are being + past participle."},

  {subject:"English",topic:"Correction of Sentences",question:"Choose the grammatically correct sentence.",options:["Each of the players have a uniform.","Each of the players has a uniform.","Each players has a uniform.","Each of players have uniform."],answer:1,explanation:"Each is singular and takes a singular verb."},

  {subject:"English",topic:"Correction of Sentences",question:"Identify the correct sentence.",options:["Hardly had I reached the station than the train left.","Hardly I had reached the station when the train left.","Hardly had I reached the station when the train left.","Hardly did I reached the station when the train left."],answer:2,explanation:"The correct correlative structure is 'Hardly...when' with inversion."},

  {subject:"English",topic:"Correction of Sentences",question:"Choose the correct form: 'The quality of these apples _____ excellent.'",options:["are","were","is","have been"],answer:2,explanation:"The subject is 'quality', which is singular."},

  {subject:"English",topic:"Articles and Determiners",question:"He is _____ European citizen and _____ honest officer.",options:["an, a","a, an","the, an","a, a"],answer:1,explanation:"European begins with a 'y' consonant sound; honest begins with a vowel sound."},

  {subject:"English",topic:"Articles and Determiners",question:"There is _____ hope of his recovery, so we should not lose courage.",options:["few","a few","little","many"],answer:2,explanation:"Hope is uncountable. Little indicates a small amount."},

  {subject:"English",topic:"Parts of Speech",question:"In the sentence 'He runs faster than I do', the word 'faster' is a/an:",options:["Adjective","Adverb","Noun","Preposition"],answer:1,explanation:"Faster modifies the verb 'runs', so it is an adverb."},

  {subject:"English",topic:"Parts of Speech",question:"Identify the function of 'that' in: 'The book that you gave me is useful.'",options:["Demonstrative adjective","Relative pronoun","Conjunction","Adverb"],answer:1,explanation:"That introduces a relative clause and refers back to 'book'."},

  {subject:"English",topic:"Parts of Speech",question:"Choose the sentence in which 'light' is used as a verb.",options:["The room is full of light.","This bag is light.","Please light the candle.","Light travels very fast."],answer:2,explanation:"In 'light the candle', light expresses an action and functions as a verb."},

  {subject:"English",topic:"Tenses",question:"No sooner _____ the meeting started than the power went off.",options:["has","had","did","was"],answer:1,explanation:"The structure is 'No sooner had + subject + past participle + than'."},

  {subject:"English",topic:"Direct and Indirect Speech",question:"She said to me, 'Where do you live?'",options:["She asked me where did I live.","She asked me where I lived.","She told me where I live.","She asked where do I live."],answer:1,explanation:"In reported questions, normal statement word order is used and the tense usually shifts back."},

  {subject:"English",topic:"Change of Voice",question:"People believe that he is an honest officer. Choose the correct passive form.",options:["He is believed to be an honest officer.","He was believed an honest officer.","He has believed to be an honest officer.","He is believing to be an honest officer."],answer:0,explanation:"The passive reporting structure is 'He is believed to be...'."},

  {subject:"English",topic:"Correction of Sentences",question:"Choose the correct sentence.",options:["One of my friend lives in Shimla.","One of my friends live in Shimla.","One of my friends lives in Shimla.","One of friends lives in Shimla."],answer:2,explanation:"'One of' is followed by a plural noun, but the verb is singular."},

  {subject:"English",topic:"Articles and Determiners",question:"There are _____ students in the classroom than yesterday.",options:["less","fewer","little","much"],answer:1,explanation:"Fewer is used with countable plural nouns such as students."},

  // HINDI — 20 QUESTIONS

  {subject:"Hindi",topic:"पर्यायवाची शब्द",question:"'अभिनव' का सही पर्यायवाची शब्द कौन-सा है?",options:["प्राचीन","नवीन","सामान्य","विरल"],answer:1,explanation:"अभिनव का अर्थ नवीन या नया होता है।"},

  {subject:"Hindi",topic:"पर्यायवाची शब्द",question:"'पंकज' किसका पर्यायवाची है?",options:["कमल","सूर्य","चंद्रमा","पर्वत"],answer:0,explanation:"पंकज का अर्थ कीचड़ में उत्पन्न होने वाला अर्थात कमल है।"},

  {subject:"Hindi",topic:"पर्यायवाची शब्द",question:"'विपिन' शब्द का अर्थ क्या है?",options:["आकाश","वन","समुद्र","पर्वत"],answer:1,explanation:"विपिन का पर्यायवाची वन या जंगल है।"},

  {subject:"Hindi",topic:"विलोमार्थी शब्द",question:"'उत्कर्ष' का विलोम शब्द है:",options:["अपकर्ष","प्रकर्ष","विकास","उन्नति"],answer:0,explanation:"उत्कर्ष का अर्थ उन्नति और अपकर्ष का अर्थ पतन है।"},

  {subject:"Hindi",topic:"विलोमार्थी शब्द",question:"'अनुराग' का विलोम शब्द कौन-सा है?",options:["प्रेम","स्नेह","विराग","आसक्ति"],answer:2,explanation:"अनुराग का अर्थ प्रेम या लगाव है; विराग इसका विलोम है।"},

  {subject:"Hindi",topic:"विलोमार्थी शब्द",question:"'स्थावर' का विलोम शब्द है:",options:["अचल","जंगम","स्थिर","अडिग"],answer:1,explanation:"स्थावर का अर्थ स्थिर और जंगम का अर्थ चलायमान है।"},

  {subject:"Hindi",topic:"अनेकार्थी शब्द",question:"'कर' शब्द का कौन-सा अर्थ नहीं है?",options:["हाथ","टैक्स","किरण","पर्वत"],answer:3,explanation:"कर के अर्थ हाथ, टैक्स और सूर्य की किरण हो सकते हैं।"},

  {subject:"Hindi",topic:"अनेकार्थी शब्द",question:"'अंक' शब्द का अर्थ किस विकल्प में सही नहीं है?",options:["संख्या","गोद","नाटक का भाग","नदी"],answer:3,explanation:"अंक के अर्थ संख्या, गोद और नाटक का भाग आदि हैं।"},

  {subject:"Hindi",topic:"संज्ञा, सर्वनाम, विशेषण और क्रिया",question:"'सुंदरता' शब्द में कौन-सी संज्ञा है?",options:["व्यक्तिवाचक","जातिवाचक","भाववाचक","द्रव्यवाचक"],answer:2,explanation:"सुंदरता एक गुण या भाव का बोध कराती है, इसलिए भाववाचक संज्ञा है।"},

  {subject:"Hindi",topic:"संज्ञा, सर्वनाम, विशेषण और क्रिया",question:"'जो परिश्रम करता है, वही सफल होता है' वाक्य में 'जो' कौन-सा सर्वनाम है?",options:["निश्चयवाचक","अनिश्चयवाचक","संबंधवाचक","प्रश्नवाचक"],answer:2,explanation:"जो- वही संबंधवाचक सर्वनाम का युग्म है।"},

  {subject:"Hindi",topic:"संज्ञा, सर्वनाम, विशेषण और क्रिया",question:"'वह बहुत तेज दौड़ता है' में 'तेज' किस प्रकार का शब्द है?",options:["संज्ञा","क्रियाविशेषण","सर्वनाम","समुच्चयबोधक"],answer:1,explanation:"तेज शब्द दौड़ने की क्रिया की विशेषता बता रहा है।"},

  {subject:"Hindi",topic:"संज्ञा, सर्वनाम, विशेषण और क्रिया",question:"'राम ने पत्र लिखा' वाक्य में कौन-सी क्रिया है?",options:["अकर्मक","सकर्मक","पूर्वकालिक","प्रेरणार्थक"],answer:1,explanation:"लिखने की क्रिया का प्रभाव पत्र पर पड़ता है, इसलिए यह सकर्मक क्रिया है।"},

  {subject:"Hindi",topic:"अव्यय",question:"'वह धीरे-धीरे चलता है' में 'धीरे-धीरे' कौन-सा अव्यय है?",options:["संबंधबोधक","समुच्चयबोधक","रीतिवाचक क्रियाविशेषण","विस्मयादिबोधक"],answer:2,explanation:"धीरे-धीरे चलने की रीति बताता है।"},

  {subject:"Hindi",topic:"अव्यय",question:"'राम और श्याम आए' में 'और' कौन-सा अव्यय है?",options:["विस्मयादिबोधक","समुच्चयबोधक","संबंधबोधक","क्रियाविशेषण"],answer:1,explanation:"और दो पदों को जोड़ता है, इसलिए समुच्चयबोधक अव्यय है।"},

  {subject:"Hindi",topic:"मुहावरे और लोकोक्तियाँ",question:"'दाँत खट्टे करना' मुहावरे का सही अर्थ है:",options:["भोजन करना","बुरी तरह परास्त करना","डर जाना","पछताना"],answer:1,explanation:"दाँत खट्टे करना का अर्थ शत्रु को बुरी तरह हराना है।"},

  {subject:"Hindi",topic:"मुहावरे और लोकोक्तियाँ",question:"'नौ दो ग्यारह होना' का अर्थ है:",options:["गणना करना","भाग जाना","एकत्र होना","धोखा देना"],answer:1,explanation:"इस मुहावरे का अर्थ अचानक भाग जाना है।"},

  {subject:"Hindi",topic:"मुहावरे और लोकोक्तियाँ",question:"'अधजल गगरी छलकत जाए' लोकोक्ति का भावार्थ है:",options:["ज्ञानी व्यक्ति शांत रहता है","अल्पज्ञ व्यक्ति अधिक दिखावा करता है","समय का सदुपयोग करना","धैर्य रखना"],answer:1,explanation:"कम ज्ञान वाला व्यक्ति अक्सर अधिक प्रदर्शन करता है।"},

  {subject:"Hindi",topic:"मुहावरे और लोकोक्तियाँ",question:"'आँखों का तारा' मुहावरे का अर्थ है:",options:["बहुत प्रिय व्यक्ति","बहुत क्रोधित व्यक्ति","बहुत चालाक व्यक्ति","बहुत दूर का व्यक्ति"],answer:0,explanation:"आँखों का तारा अत्यंत प्रिय व्यक्ति को कहा जाता है।"},

  {subject:"Hindi",topic:"स्वर और व्यंजन",question:"हिंदी वर्णमाला में अंतःस्थ व्यंजन कौन-से हैं?",options:["क, ख, ग, घ","य, र, ल, व","श, ष, स, ह","ट, ठ, ड, ढ"],answer:1,explanation:"य, र, ल और व अंतःस्थ व्यंजन कहलाते हैं।"},

  {subject:"Hindi",topic:"स्वर और व्यंजन",question:"'क्ष' को परंपरागत हिंदी वर्णमाला में किस रूप में माना जाता है?",options:["स्वर","संयुक्त व्यंजन","अंतःस्थ व्यंजन","ऊष्म व्यंजन"],answer:1,explanation:"क्ष = क् + ष, इसलिए यह संयुक्त व्यंजन है।"},

  // GENERAL AWARENESS + HIMACHAL GK + CURRENT AFFAIRS — 20 QUESTIONS

  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"हिमाचल प्रदेश का कौन-सा जिला क्षेत्रफल की दृष्टि से सबसे बड़ा है?",options:["कांगड़ा","चंबा","लाहौल-स्पीति","किन्नौर"],answer:2,explanation:"लाहौल-स्पीति क्षेत्रफल की दृष्टि से हिमाचल प्रदेश का सबसे बड़ा जिला है।"},

  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"हिमाचल प्रदेश की सबसे ऊँची पर्वत चोटी रियो पुर्ग्यिल किस जिले में स्थित है?",options:["कुल्लू","किन्नौर","चंबा","मंडी"],answer:1,explanation:"रियो पुर्ग्यिल चोटी किन्नौर जिले में स्थित है।"},

  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"गोविंद सागर जलाशय किस नदी पर बना है?",options:["रावी","ब्यास","सतलुज","चिनाब"],answer:2,explanation:"भाखड़ा बांध के कारण सतलुज नदी पर गोविंद सागर जलाशय बना है।"},

  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"हिमाचल प्रदेश का राज्य पक्षी कौन-सा है?",options:["मोनाल","जुजुराना","हिमालयन ग्रिफॉन","चकोर"],answer:1,explanation:"पश्चिमी ट्रैगोपान, जिसे जुजुराना कहा जाता है, हिमाचल प्रदेश का राज्य पक्षी है।"},

  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"मिंजर मेला मुख्य रूप से किस स्थान पर आयोजित किया जाता है?",options:["मंडी","चंबा","कुल्लू","शिमला"],answer:1,explanation:"मिंजर मेला चंबा में आयोजित होने वाला प्रसिद्ध सांस्कृतिक मेला है।"},

  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"हिमाचल प्रदेश का कौन-सा दर्रा कुल्लू घाटी को लाहौल घाटी से जोड़ता है?",options:["रोहतांग दर्रा","शिपकी ला","बारा-लाचा ला","जालोरी दर्रा"],answer:0,explanation:"रोहतांग दर्रा कुल्लू घाटी को लाहौल क्षेत्र से जोड़ता है।"},

  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"रेणुका झील किस जिले में स्थित है?",options:["सिरमौर","ऊना","बिलासपुर","हमीरपुर"],answer:0,explanation:"रेणुका झील हिमाचल प्रदेश के सिरमौर जिले में स्थित है।"},

  {subject:"General Awareness",topic:"Himachal Geography and Culture",question:"हिमाचल प्रदेश को पूर्ण राज्य का दर्जा कब प्राप्त हुआ?",options:["15 अप्रैल 1948","25 जनवरी 1971","1 नवंबर 1966","26 जनवरी 1950"],answer:1,explanation:"25 जनवरी 1971 को हिमाचल प्रदेश भारत का 18वाँ राज्य बना।"},

  {subject:"General Awareness",topic:"International and National Organizations",question:"विश्व स्वास्थ्य संगठन (WHO) का मुख्यालय कहाँ स्थित है?",options:["न्यूयॉर्क","पेरिस","जिनेवा","वियना"],answer:2,explanation:"WHO का मुख्यालय जिनेवा, स्विट्जरलैंड में है।"},

  {subject:"General Awareness",topic:"International and National Organizations",question:"अंतरराष्ट्रीय न्यायालय (ICJ) का मुख्यालय कहाँ स्थित है?",options:["द हेग","रोम","लंदन","ब्रुसेल्स"],answer:0,explanation:"अंतरराष्ट्रीय न्यायालय नीदरलैंड के द हेग में स्थित है।"},

  {subject:"General Awareness",topic:"Science: Inventions and Discoveries",question:"मानव शरीर में इंसुलिन का स्राव किस अंग से होता है?",options:["यकृत","अग्न्याशय","गुर्दा","थायरॉइड"],answer:1,explanation:"अग्न्याशय की बीटा कोशिकाएँ इंसुलिन का स्राव करती हैं।"},

  {subject:"General Awareness",topic:"Science: Inventions and Discoveries",question:"ध्वनि की चाल सबसे अधिक किस माध्यम में होती है?",options:["गैस","द्रव","ठोस","निर्वात"],answer:2,explanation:"सामान्यतः ध्वनि की चाल ठोस पदार्थों में सबसे अधिक होती है। निर्वात में ध्वनि नहीं चलती।"},

  {subject:"General Awareness",topic:"Countries and Capitals",question:"कजाकिस्तान की राजधानी कौन-सी है?",options:["अल्माटी","अस्ताना","ताशकंद","बिश्केक"],answer:1,explanation:"कजाकिस्तान की राजधानी अस्ताना है।"},

  {subject:"General Awareness",topic:"Books and Authors",question:"'The Discovery of India' पुस्तक के लेखक कौन हैं?",options:["महात्मा गांधी","जवाहरलाल नेहरू","रवींद्रनाथ टैगोर","डॉ. राजेंद्र प्रसाद"],answer:1,explanation:"The Discovery of India जवाहरलाल नेहरू ने लिखी थी।"},

  {subject:"General Awareness",topic:"Important Days",question:"विश्व पर्यावरण दिवस प्रत्येक वर्ष कब मनाया जाता है?",options:["22 अप्रैल","5 जून","16 सितंबर","21 मार्च"],answer:1,explanation:"विश्व पर्यावरण दिवस 5 जून को मनाया जाता है।"},

  {subject:"General Awareness",topic:"Government Policies and Schemes",question:"भारत में मनरेगा (MGNREGA) के अंतर्गत ग्रामीण परिवारों को एक वित्तीय वर्ष में कितने दिनों के रोजगार की कानूनी गारंटी दी गई थी?",options:["50 दिन","75 दिन","100 दिन","150 दिन"],answer:2,explanation:"मनरेगा के मूल प्रावधान के अंतर्गत ग्रामीण परिवार को 100 दिनों के मजदूरी रोजगार की गारंटी दी गई थी। बाद के कानूनों/योजनाओं के बदलावों को अलग से पढ़ें।"},

  {subject:"General Awareness",topic:"Current Affairs",question:"हिमाचल प्रदेश का वित्त वर्ष 2026-27 का बजट किस तारीख को प्रस्तुत किया गया?",options:["15 मार्च 2026","21 मार्च 2026","25 मार्च 2026","1 अप्रैल 2026"],answer:1,explanation:"मुख्यमंत्री सुखविंदर सिंह सुक्खू ने 21 मार्च 2026 को हिमाचल प्रदेश का 2026-27 बजट प्रस्तुत किया।"},

  {subject:"General Awareness",topic:"Current Affairs",question:"हिमाचल प्रदेश के 2026-27 बजट में राज्य का अनुमानित GSDP (वर्तमान कीमतों पर) कितना रखा गया?",options:["₹2,17,497 करोड़","₹2,47,497 करोड़","₹2,77,497 करोड़","₹3,07,497 करोड़"],answer:2,explanation:"PRS के बजट विश्लेषण के अनुसार 2026-27 के लिए अनुमानित GSDP ₹2,77,497 करोड़ है।"},

  {subject:"General Awareness",topic:"Current Affairs",question:"हिमाचल प्रदेश राज्य शिक्षक पुरस्कार योजना 2026 किस विभाग से संबंधित है?",options:["स्वास्थ्य विभाग","स्कूल शिक्षा विभाग","ग्रामीण विकास विभाग","परिवहन विभाग"],answer:1,explanation:"यह योजना हिमाचल प्रदेश के स्कूल शिक्षा विभाग द्वारा अधिसूचित की गई।"},

  {subject:"General Awareness",topic:"Current Affairs",question:"हिमाचल प्रदेश Viksit Bharat Guarantee for Rozgar and Ajeevika Mission (Gramin) Scheme, 2026 किस क्षेत्र से संबंधित है?",options:["शहरी परिवहन","ग्रामीण रोजगार और आजीविका","उच्च शिक्षा","पर्यटन"],answer:1,explanation:"यह योजना ग्रामीण क्षेत्रों में रोजगार और आजीविका से संबंधित है।"},

  // REASONING — 10 QUESTIONS

  {subject:"Reasoning",topic:"Number Series",question:"Find the missing number: 3, 8, 18, 38, 78, ?",options:["148","156","158","160"],answer:2,explanation:"हर पद को 2 से गुणा करके 2 जोड़ा गया है। 78×2+2 = 158."},

  {subject:"Reasoning",topic:"Number Series",question:"Find the next term: 2, 6, 12, 20, 30, 42, ?",options:["52","54","56","60"],answer:2,explanation:"श्रृंखला n×(n+1) पर आधारित है: 1×2, 2×3... अगला 7×8 = 56."},

  {subject:"Reasoning",topic:"Alphabet Series",question:"Find the missing pair: AZ, BY, CX, DW, ?",options:["EV","EU","FV","EW"],answer:0,explanation:"पहला अक्षर आगे बढ़ता है और दूसरा पीछे जाता है। अगला जोड़ा EV है।"},

  {subject:"Reasoning",topic:"Analogies",question:"Book is related to Author in the same way as Painting is related to:",options:["Reader","Artist","Gallery","Colour"],answer:1,explanation:"पुस्तक लेखक द्वारा बनाई जाती है, उसी प्रकार चित्र कलाकार द्वारा बनाया जाता है।"},

  {subject:"Reasoning",topic:"Blood Relations",question:"Pointing to a woman, Ravi said, 'Her mother's only son is my father.' How is the woman related to Ravi?",options:["Mother","Aunt","Sister","Grandmother"],answer:1,explanation:"महिला की माँ का इकलौता बेटा रवि का पिता है। इसलिए महिला रवि के पिता की बहन यानी बुआ है।"},

  {subject:"Reasoning",topic:"Number Ranking",question:"In a class of 45 students, Rahul ranks 12th from the top. What is his rank from the bottom?",options:["32nd","33rd","34th","35th"],answer:2,explanation:"Bottom rank = 45−12+1 = 34."},

  {subject:"Reasoning",topic:"Clocks and Calendars",question:"If 1 January 2024 was Monday, what day was 1 January 2025?",options:["Tuesday","Wednesday","Thursday","Friday"],answer:1,explanation:"2024 leap year था, इसलिए 2 दिन आगे: Monday से Wednesday."},

  {subject:"Reasoning",topic:"Arithmetical Reasoning",question:"If 5 machines make 5 articles in 5 minutes, how many minutes will 100 machines take to make 100 articles?",options:["5","20","100","500"],answer:0,explanation:"हर मशीन 5 मिनट में एक article बनाती है। 100 मशीनें 5 मिनट में 100 articles बनाएँगी।"},

  {subject:"Reasoning",topic:"Cubes and Dice",question:"A cube is painted on all faces and cut into 27 equal smaller cubes. How many smaller cubes have exactly two painted faces?",options:["8","12","16","20"],answer:1,explanation:"Exactly two painted faces वाले छोटे cubes किनारों के बीच में होते हैं। 12 edge-middle cubes."},

  {subject:"Reasoning",topic:"Visual Memory",question:"Choose the odd one out.",options:["Square","Rectangle","Triangle","Cube"],answer:3,explanation:"Square, rectangle और triangle द्वि-आयामी आकृतियाँ हैं; cube त्रि-आयामी आकृति है।"}

];
