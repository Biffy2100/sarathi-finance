import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

export type Language = 'en' | 'hi' | 'mr';

const translations: Record<Exclude<Language, 'en'>, Record<string, string>> = {
  hi: {
    'Home': 'होम',
    'Services': 'सेवाएं',
    'Approach': 'दृष्टिकोण',
    'About': 'हमारे बारे में',
    'Our Approach': 'हमारा दृष्टिकोण',
    'About Us': 'हमारे बारे में',
    'Blogs': 'ब्लॉग',
    'Contact': 'संपर्क',
    'Testimonials': 'प्रशंसापत्र',
    'Client testimonials': 'ग्राहकों के प्रशंसापत्र',
    'Client Testimonials': 'ग्राहकों के प्रशंसापत्र',
    'What clients value most.': 'ग्राहक किस बात को सबसे अधिक महत्व देते हैं।',
    'Clear guidance, long-term thinking, and a plan that feels relevant to real life.': 'स्पष्ट मार्गदर्शन, दीर्घकालीन सोच और वास्तविक जीवन से जुड़ी योजना।',
    'Built on trust. Backed by experience.': 'विश्वास पर आधारित। अनुभव से समर्थित।',
    "Discover how our clients describe their journey, their experience, and the value they've found in working with us.": 'जानिए हमारे ग्राहक अपने अनुभव, यात्रा और हमारे साथ काम करने से मिले मूल्य को कैसे बताते हैं।',
    'Client testimonial': 'ग्राहक प्रशंसापत्र',
    'I have had a very positive experience working with Sujit as my Financial Advisor. His professional approach, sound financial knowledge and ability to understand individual financial needs make him a dependable advisor. He is approachable, patient and takes the time to explain various investment options, ensuring that decisions are well-informed.': 'सुजित के साथ अपने वित्तीय सलाहकार के रूप में काम करने का मेरा अनुभव बहुत सकारात्मक रहा है। उनका पेशेवर दृष्टिकोण, मजबूत वित्तीय ज्ञान और व्यक्तिगत वित्तीय आवश्यकताओं को समझने की क्षमता उन्हें एक विश्वसनीय सलाहकार बनाती है। वह मिलनसार और धैर्यवान हैं और विभिन्न निवेश विकल्पों को समझाने के लिए समय देते हैं, जिससे निर्णय सही जानकारी के साथ लिए जा सकें।',
    'Before working with Sujit, my investments were scattered across random schemes, and some of the plans were overlapping. We reviewed everything. Sujit helped me exit underperforming schemes in a tax-efficient way and consolidated my portfolio into a clean, easy-to-track allocation. Periodic reviews and having a clear roadmap have made investing stress-free and disciplined.': 'सुजित के साथ काम शुरू करने से पहले मेरे निवेश कई अलग-अलग योजनाओं में बिखरे हुए थे और कुछ योजनाएं आपस में ओवरलैप हो रही थीं। हमने सब कुछ पुनर्विचार किया। सुजित ने मुझे कम प्रदर्शन वाली योजनाओं से कर-कुशल तरीके से बाहर निकलने में मदद की और मेरे पोर्टफोलियो को एक साफ, आसान ट्रैकिंग योग्य आवंटन में समेकित किया। समय-समय पर समीक्षा और स्पष्ट रोडमैप ने निवेश को तनाव-मुक्त और अनुशासित बना दिया है।',
    'Working together on future investments, understanding the benefits, and exploring a futuristic vision has really helped me gain clarity and confidence in making the right financial decisions. Sujit is not just my mentor but also a wonderful advisor who genuinely guides me towards making the best choices for my future.': 'भविष्य के निवेशों पर मिलकर काम करना, उनके लाभ समझना और दूरदर्शी योजना पर विचार करना वास्तव से मेरे लिए सही वित्तीय निर्णय लेने में स्पष्टता और आत्मविश्वास लेकर आया है। सुजित केवल मेरे मार्गदर्शक नहीं, बल्कि एक उत्कृष्ट सलाहकार भी हैं जो ईमानदारी से मेरे भविष्य के लिए सर्वोत्तम विकल्प चुनने में मार्गदर्शन करते हैं।',
    'It has been a great experience working with Sujit. I truly appreciate his professionalism, dedication, and prompt support. He understands requirements well, provides valuable guidance, and consistently ensures a smooth and positive experience. I’m happy to recommend his services!': 'सुजित के साथ काम करने का अनुभव बहुत अच्छा रहा है। मैं उनकी पेशेवर क्षमता, समर्पण और त्वरित सहायता की सराहना करता हूँ। वह आवश्यकताओं को अच्छी तरह समझते हैं, मूल्यवान मार्गदर्शन देते हैं और लगातार सुगम तथा सकारात्मक अनुभव सुनिश्चित करते हैं। मुझे उनकी सेवाओं की अनुशंसा करने में खुशी है!',
    'Sujit comes from a technocrat, i.e., engineering, background and brings meticulousness and a systematic way of working to his client advisory. He discusses with the client to understand the client’s investment objective, client’s income profile and client’s risk profile and then, after a thorough analysis, suggests multiple options/schemes to the client. Rather than pushing through a select few schemes, he gives a wide variety of choices of schemes as per the client’s investment objective.': 'सुजित का पृष्ठभूमि इंजीनियरिंग से संबंधित है और वह अपने ग्राहक सलाहकार कार्य में सूक्ष्मता और व्यवस्थित कार्यपद्धति लेकर आते हैं। वह ग्राहक से चर्चा करके उनकी निवेश उद्देश्य, आय प्रोफ़ाइल और जोखिम प्रोफ़ाइल समझते हैं और गहन विश्लेषण के बाद कई विकल्प/योजनाएँ सुझाते हैं। चुनिंदा योजनाओं को आगे बढ़ाने के बजाय, वे ग्राहक के निवेश उद्देश्य के अनुरूप योजनाओं के विविध विकल्प देते हैं।',
    'Ex Vice President - NSDL / CDSL': 'पूर्व उपाध्यक्ष - NSDL / CDSL',
    'Chat with us': 'हमसे चैट करें',
    'Guide for financial freedom': 'आर्थिक स्वतंत्रता की दिशा',
    'Talk to Sujit': 'सुजित से बात करें',
    'Explore services': 'सेवाएं देखें',
    'Plan today for a more': 'आज योजना बनाएं',
    'secure tomorrow.': 'एक सुरक्षित कल के लिए।',
    'Guide for Financial Freedom': 'आर्थिक स्वतंत्रता का मार्गदर्शक',
    'helps individuals improve financial literacy, make sound decisions, and build a secure financial future through expert guidance and personalised financial planning.': 'विशेषज्ञ मार्गदर्शन और व्यक्तिगत वित्तीय योजना के माध्यम से लोगों को वित्तीय साक्षरता बेहतर बनाने, सही निर्णय लेने और सुरक्षित वित्तीय भविष्य बनाने में मदद करता है।',
    'Goal-based': 'लक्ष्य-आधारित',
    'Planning': 'योजना',
    'Smart Selection of': 'समझदारी से चयन',
    'Mutual Fund': 'म्यूचुअल फंड',
    'Wealth': 'संपत्ति',
    'Protection': 'सुरक्षा',
    'Mutual Funds': 'म्यूचुअल फंड',
    'Financial Freedom': 'आर्थिक स्वतंत्रता',
    'aligns goals to specific life milestones rather than chasing market returns and tracking them periodically till Goal is reached': 'लक्ष्यों को जीवन के विशिष्ट पड़ावों से जोड़ता है, न कि बाज़ार के रिटर्न के पीछे भागता है, और लक्ष्य प्राप्त होने तक समय-समय पर उनकी प्रगति पर नज़र रखता है।',
    'selects Mutual Fund Schemes matching your Financial Goals, Time Horizon and Risk Tolerance using a structured method of matching Risk Ratio and Rolling Returns': 'आपके वित्तीय लक्ष्यों, निवेश अवधि और जोखिम सहनशीलता से मेल खाने वाली म्यूचुअल फंड योजनाओं का चयन जोखिम अनुपात और रोलिंग रिटर्न के मिलान की संरचित पद्धति से करता है।',
    'helps to identify risks and assists in protecting your savings from sudden financial shocks': 'जोखिमों की पहचान करने और आपकी बचत को अचानक आने वाले वित्तीय झटकों से सुरक्षित रखने में मदद करता है।',
    'About us': 'हमारे बारे में',
    'A financial guide built around clarity and long-term confidence.': 'स्पष्टता और दीर्घकालीन विश्वास पर आधारित एक आर्थिक मार्गदर्शक।',
    'Sujit brings 22+ years of corporate experience and more than 4 years in personal finance. At': 'सुजित के पास कॉर्पोरेट क्षेत्र का 22+ वर्षों और व्यक्तिगत वित्त का 4+ वर्षों का अनुभव है।',
    ', he is committed to helping individuals understand money better, plan for their goals, and work towards financial freedom.': ' में वे लोगों को पैसे की बेहतर समझ, लक्ष्य-आधारित योजना और आर्थिक स्वतंत्रता की दिशा में मार्गदर्शन करने के लिए प्रतिबद्ध हैं।',
    'He is an AMFI-registered mutual fund distributor and AMFI-registered SIF distributor, serving clients without boundaries.': 'वे AMFI-पंजीकृत म्यूचुअल फंड वितरक और AMFI-पंजीकृत SIF वितरक हैं, और सीमा-विहीन सेवा देते हैं।',
    'Start a conversation': 'बातचीत शुरू करें',
    'Why': 'क्यों',
    'Financial guidance that is clear, personal, and ongoing.': 'साफ़, व्यक्तिगत और निरंतर आर्थिक मार्गदर्शन।',
    'The objective is simple: improve financial literacy, provide expert guidance, and empower individuals to make sound financial decisions.': 'उद्देश्य सरल है: आर्थिक साक्षरता बढ़ाना, विशेषज्ञ मार्गदर्शन देना और लोगों को सही वित्तीय निर्णय लेने में सक्षम बनाना।',
    'Financial literacy': 'आर्थिक साक्षरता',
    'Personalised plans': 'व्यक्तिगत योजनाएं',
    'Ongoing support': 'निरंतर सहायता',
    'What': 'क्या',
    'offers': 'प्रस्तावित है',
    'Practical guidance for every stage of your financial journey.': 'आपकी आर्थिक यात्रा के हर चरण के लिए व्यावहारिक मार्गदर्शन।',
    'Specialised Investment Funds': 'विशेषीकृत निवेश फंड',
    'Health Insurance': 'स्वास्थ्य बीमा',
    'Term Insurance': 'टर्म बीमा',
    'Bonds, NCDs & Principal Protected Market-Linked Debentures': 'बॉन्ड, NCD और मूलधन-सुरक्षित बाजार-जुड़े डिबेंचर',
    'PMS, AIFs & Gift City Funds': 'PMS, AIF और गिफ्ट सिटी फंड',
    'Corporate Deposits': 'कॉर्पोरेट जमा',
    'National Pension System': 'राष्ट्रीय पेंशन प्रणाली',
    'Let’s talk': 'आइए बात करें',
    'Start with a conversation about your financial goals.': 'अपने आर्थिक लक्ष्यों के बारे में बातचीत से शुरुआत करें।',
    'WhatsApp': 'व्हाट्सऐप',
    'Explore': 'देखें',
    'Mumbai and beyond': 'मुंबई और उससे आगे',
    'Blog': 'ब्लॉग',
    'Read article': 'लेख पढ़ें',
  },
  mr: {
    'Home': 'मुख्यपृष्ठ',
    'Services': 'सेवा',
    'Approach': 'दृष्टिकोन',
    'About': 'आमच्याबद्दल',
    'Our Approach': 'आमचा दृष्टिकोन',
    'About Us': 'आमच्याबद्दल',
    'Blogs': 'ब्लॉग',
    'Contact': 'संपर्क',
    'Testimonials': 'अभिप्राय',
    'Client testimonials': 'ग्राहकांचे अभिप्राय',
    'Client Testimonials': 'ग्राहकांचे अभिप्राय',
    'What clients value most.': 'ग्राहक कोणत्या गोष्टीला सर्वाधिक महत्व देतात.',
    'Clear guidance, long-term thinking, and a plan that feels relevant to real life.': 'स्पष्ट मार्गदर्शन, दीर्घकालीन विचार आणि प्रत्यक्ष जीवनाशी संबंधित योजना.',
    'Built on trust. Backed by experience.': 'विश्वासावर उभे. अनुभवानुसार आधारलेले.',
    "Discover how our clients describe their journey, their experience, and the value they've found in working with us.": 'आमचे ग्राहक त्यांचा प्रवास, अनुभव आणि आमच्यासोबत काम करून मिळालेले मूल्य कसे सांगतात ते जाणून घ्या.',
    'Client testimonial': 'ग्राहक अभिप्राय',
    'I have had a very positive experience working with Sujit as my Financial Advisor. His professional approach, sound financial knowledge and ability to understand individual financial needs make him a dependable advisor. He is approachable, patient and takes the time to explain various investment options, ensuring that decisions are well-informed.': 'आर्थिक सल्लागार म्हणून सुजितांसोबत काम करण्याचा माझा अनुभव अत्यंत सकारात्मक आहे. त्यांचा व्यावसायिक दृष्टिकोन, मजबूत आर्थिक ज्ञान आणि वैयक्तिक आर्थिक गरजा समजून घेण्याची क्षमता त्यांना विश्वासार्ह सल्लागार बनवते. ते मित्रत्वपूर्ण आणि धीरवान आहेत आणि विविध गुंतवणूक पर्याय समजावून सांगण्यासाठी वेळ देतात, ज्यामुळे निर्णय योग्य माहितीच्या आधारे घेतले जातात.',
    'Before working with Sujit, my investments were scattered across random schemes, and some of the plans were overlapping. We reviewed everything. Sujit helped me exit underperforming schemes in a tax-efficient way and consolidated my portfolio into a clean, easy-to-track allocation. Periodic reviews and having a clear roadmap have made investing stress-free and disciplined.': 'सुजितांसोबत काम सुरू करण्यापूर्वी माझी गुंतवणूक विविध योजनांमध्ये विखुरलेली होती आणि काही योजना एकमेकांशी जुळत होत्या. आम्ही सर्व गोष्टींचा पुनर्विलोकन केला. सुजितांनी कमी कामगिरी करणाऱ्या योजनांमधून कर-कुशल पद्धतीने बाहेर पडण्यास मदत केली आणि माझे पोर्टफोलिओ एक स्पष्ट, सहजपणे नोंद ठेवता येणाऱ्या आवंटनात एकत्र केले. नियतकालिक पुनरावलोकन आणि स्पष्ट मार्गदर्शक आराखडा या गुंतवणूकांना तणावमुक्त आणि शिस्तबद्ध बनवतात.',
    'Working together on future investments, understanding the benefits, and exploring a futuristic vision has really helped me gain clarity and confidence in making the right financial decisions. Sujit is not just my mentor but also a wonderful advisor who genuinely guides me towards making the best choices for my future.': 'भविष्यातील गुंतवणुकीवर एकत्र काम करून, त्यांचे फायदे समजून घेऊन आणि दूरदर्शी कल्पनांचा विचार करून मला योग्य आर्थिक निर्णय घेण्यासाठी स्पष्टता आणि आत्मविश्वास मिळाला आहे. सुजित फक्त माझे मार्गदर्शक नाहीत, तर उत्कृष्ट सल्लागारही आहेत, जे माझ्या भविष्यासाठी सर्वोत्तम पर्याय निवडण्यास प्रामाणिकपणे मार्गदर्शन करतात.',
    'It has been a great experience working with Sujit. I truly appreciate his professionalism, dedication, and prompt support. He understands requirements well, provides valuable guidance, and consistently ensures a smooth and positive experience. I’m happy to recommend his services!': 'सुजितांसोबत काम करण्याचा अनुभव अतिशय चांगला राहिला आहे. मी त्यांची व्यावसायिकता, निष्ठा आणि त्वरित मदतीचे कौतुक करतो. ते गरजा चांगल्या प्रकारे समजून घेतात, मौल्यवान मार्गदर्शन करतात आणि नेहमीच सुरळीत व सकारात्मक अनुभव सुनिश्चित करतात. मी त्यांच्या सेवांची शिफारस करण्यास आनंदी आहे!',
    'Sujit comes from a technocrat, i.e., engineering, background and brings meticulousness and a systematic way of working to his client advisory. He discusses with the client to understand the client’s investment objective, client’s income profile and client’s risk profile and then, after a thorough analysis, suggests multiple options/schemes to the client. Rather than pushing through a select few schemes, he gives a wide variety of choices of schemes as per the client’s investment objective.': 'सुजित यांचा पृष्ठभाग अभियांत्रिकी या तंत्रज्ञानाधारित क्षेत्रातील आहे आणि ते त्यांच्या ग्राहक-सल्लागार सेवेत सूक्ष्मता आणि पद्धतशीर कार्यपद्धती आणतात. ग्राहकाच्या गुंतवणूक उद्दिष्ट, उत्पन्नाचे स्वरूप आणि जोखीम सहनशीलता समजून घेण्यासाठी ते ग्राहकांशी चर्चा करतात आणि सखोल विश्लेषणानंतर अनेक पर्याय/योजना सुचवतात. निवडक काही योजनांवर भर देण्याऐवजी, ते ग्राहकाच्या गुंतवणूक उद्दिष्टानुसार विविध योजनांचे पर्याय देतात.',
    'Ex Vice President - NSDL / CDSL': 'माजी उपाध्यक्ष - NSDL / CDSL',
    'Chat with us': 'आमच्याशी चॅट करा',
    'Guide for financial freedom': 'आर्थिक स्वातंत्र्याचा मार्गदर्शक',
    'Talk to Sujit': 'सुजितशी बोला',
    'Explore services': 'सेवा पहा',
    'Plan today for a more': 'आजच योजना करा',
    'secure tomorrow.': 'एक सुरक्षित उद्याच्या दिशेने.',
    'Guide for Financial Freedom': 'आर्थिक स्वातंत्र्याचा मार्गदर्शक',
    'helps individuals improve financial literacy, make sound decisions, and build a secure financial future through expert guidance and personalised financial planning.': 'तज्ञ मार्गदर्शन आणि वैयक्तिक आर्थिक नियोजनाच्या माध्यमातून लोकांना आर्थिक साक्षरता सुधारण्यास, योग्य निर्णय घेण्यास आणि सुरक्षित आर्थिक भवितव्य घडवण्यास मदत करते.',
    'Goal-based': 'ध्येयाधारित',
    'Planning': 'योजना',
    'Smart Selection of': 'हुशार निवड',
    'Mutual Fund': 'म्युच्युअल फंड',
    'Wealth': 'संपत्ती',
    'Protection': 'संरक्षण',
    'Mutual Funds': 'म्युच्युअल फंड',
    'Financial Freedom': 'आर्थिक स्वातंत्र्य',
    'aligns goals to specific life milestones rather than chasing market returns and tracking them periodically till Goal is reached': 'बाजारातील परताव्याच्या मागे न लागता उद्दिष्टे जीवनातील विशिष्ट टप्प्यांशी जोडते आणि उद्दिष्ट साध्य होईपर्यंत त्यांचा वेळोवेळी आढावा घेते.',
    'selects Mutual Fund Schemes matching your Financial Goals, Time Horizon and Risk Tolerance using a structured method of matching Risk Ratio and Rolling Returns': 'तुमची आर्थिक उद्दिष्टे, गुंतवणुकीचा कालावधी आणि जोखीम सहनशीलता यांच्याशी जुळणाऱ्या म्युच्युअल फंड योजनांची निवड जोखीम गुणोत्तर आणि रोलिंग परताव्यांच्या जुळवणीच्या संरचित पद्धतीने करते.',
    'helps to identify risks and assists in protecting your savings from sudden financial shocks': 'जोखीम ओळखण्यास आणि अचानक उद्भवणाऱ्या आर्थिक धक्क्यांपासून तुमची बचत सुरक्षित ठेवण्यास मदत करते.',
    'About us': 'आमच्याबद्दल',
    'A financial guide built around clarity and long-term confidence.': 'स्पष्टता आणि दीर्घकालीन विश्वासावर आधारित आर्थिक मार्गदर्शक.',
    'Sujit brings 22+ years of corporate experience and more than 4 years in personal finance. At': 'सुजित यांना कॉर्पोरेट क्षेत्राचा 22+ वर्षांचा आणि वैयक्तिक वित्तातील 4+ वर्षांचा अनुभव आहे.',
    ', he is committed to helping individuals understand money better, plan for their goals, and work towards financial freedom.': ' मध्ये ते लोकांना पैसे समजून घेणे, लक्ष्यांची योजना आणि आर्थिक स्वातंत्र्याच्या दिशेने मार्गदर्शन करण्यासाठी वचनबद्ध आहेत.',
    'He is an AMFI-registered mutual fund distributor and AMFI-registered SIF distributor, serving clients without boundaries.': 'ते AMFI-नोंदणीकृत म्युच्युअल फंड वितरक आणि AMFI-नोंदणीकृत SIF वितरक आहेत आणि सीमा न पाळता सेवा देतात.',
    'Start a conversation': 'संवाद सुरू करा',
    'Why': 'का',
    'Financial guidance that is clear, personal, and ongoing.': 'स्पष्ट, वैयक्तिक आणि सतत आर्थिक मार्गदर्शन.',
    'The objective is simple: improve financial literacy, provide expert guidance, and empower individuals to make sound financial decisions.': 'उद्देश सोपा आहे: आर्थिक साक्षरता वाढवणे, तज्ज्ञ मार्गदर्शन देणे आणि लोकांना योग्य आर्थिक निर्णय घेण्यास सक्षम करणे.',
    'Financial literacy': 'आर्थिक साक्षरता',
    'Personalised plans': 'वैयक्तिक योजना',
    'Ongoing support': 'सतत मदत',
    'What': 'काय',
    'offers': 'देते',
    'Practical guidance for every stage of your financial journey.': 'तुमच्या आर्थिक प्रवासातील प्रत्येक टप्प्यासाठी व्यावहारिक मार्गदर्शन.',
    'Specialised Investment Funds': 'विशेषीकृत गुंतवणूक फंड',
    'Health Insurance': 'आरोग्य विमा',
    'Term Insurance': 'मुदत विमा',
    'Bonds, NCDs & Principal Protected Market-Linked Debentures': 'बॉन्ड, NCD आणि मुळ भांडवल संरक्षित बाजार-संबंधित डिबेंचर्स',
    'PMS, AIFs & Gift City Funds': 'PMS, AIF आणि गिफ्ट सिटी फंड',
    'Corporate Deposits': 'कॉर्पोरेट डिपॉझिट',
    'National Pension System': 'राष्ट्रीय पेन्शन प्रणाली',
    'Let’s talk': 'चला चर्चा करूया',
    'Start with a conversation about your financial goals.': 'आपल्या आर्थिक ध्येयांबद्दल संवादापासून सुरुवात करा.',
    'WhatsApp': 'व्हॉट्सअॅप',
    'Explore': 'पहा',
    'Mumbai and beyond': 'मुंबई आणि पुढे',
    'Blog': 'ब्लॉग',
    'Read article': 'लेख वाचा',
  },
};

@Injectable({ providedIn: 'root' })
export class TranslationService {
  readonly language = signal<Language>('en');
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('sarathi-language');
      if (saved === 'hi' || saved === 'mr' || saved === 'en') {
        this.language.set(saved);
        document.documentElement.lang = saved;
      }
    }
  }

  setLanguage(language: Language): void {
    this.language.set(language);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('sarathi-language', language);
      document.documentElement.lang = language;
    }
  }

  translate(text: string): string {
    const language = this.language();
    if (language === 'en') return text;
    return translations[language][text] ?? text;
  }
}
