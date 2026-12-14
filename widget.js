// فهد القناعي • ويدجت مواقيت الصلاة وآية اليوم (Scriptable)
// يشتغل على الشاشة الرئيسية (صغير / متوسط) وشاشة القفل (مستطيل / دائري / سطر)
// شاشة القفل (مستطيل): آية أو ذكر أو دعاء يتبدّل كل ساعة
// المدينة: الكويت • طريقة الأوقاف الكويتية (فجر 18° • عشاء 17.5°)

const CITY = { name: "الكويت", lat: 29.3759, lng: 47.9774, tz: 3 };
const METHOD = { fajr: 18, isha: 17.5 };
const ADJ = { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
// تعديل بدون لصق: اضغط مطوّل على الويدجت ← Edit Widget ← Parameter واكتب الدقائق بالترتيب
// فجر,ظهر,عصر,مغرب,عشاء   مثال: 0,-1,0,0,0
try { const p = String(args.widgetParameter || "").split(/[,،\s]+/).filter(x => x !== "" && !isNaN(Number(x))).map(Number);
  ["fajr","dhuhr","asr","maghrib","isha"].forEach((k, i) => { if (Number.isFinite(p[i])) ADJ[k] = p[i]; }); } catch (e) {}

const NAMES = { fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء" };
const FARD = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
const VERSES = [
  ["أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", "الرعد ٢٨"],
  ["فَإِنَّ مَعَ الْعُسْرِ يُسْرًا، إِنَّ مَعَ الْعُسْرِ يُسْرًا", "الشرح ٥–٦"],
  ["وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ", "الطلاق ٣"],
  ["لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", "البقرة ٢٨٦"],
  ["وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ", "البقرة ١٨٦"],
  ["فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ", "البقرة ١٥٢"],
  ["وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ", "النحل ١٢٧"],
  ["لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ", "إبراهيم ٧"],
  ["قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَى أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ", "الزمر ٥٣"],
  ["وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَى", "الضحى ٥"],
  ["إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", "البقرة ١٥٣"],
  ["رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي", "طه ٢٥–٢٦"],
  ["وَقُل رَّبِّ زِدْنِي عِلْمًا", "طه ١١٤"],
  ["حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "آل عمران ١٧٣"],
  ["وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ", "الحديد ٤"],
  ["إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِّنَ الْمُحْسِنِينَ", "الأعراف ٥٦"],
  ["وَعَسَى أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ", "البقرة ٢١٦"],
  ["رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", "البقرة ٢٠١"],
  ["لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا", "التوبة ٤٠"],
  ["وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ", "هود ٨٨"],
  ["الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ", "الرعد ٢٨"],
  ["هُوَ الَّذِي أَنزَلَ السَّكِينَةَ فِي قُلُوبِ الْمُؤْمِنِينَ", "الفتح ٤"],
  ["وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ", "ق ١٦"],
  ["وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا", "الطور ٤٨"],
  ["اللَّهُ لَطِيفٌ بِعِبَادِهِ", "الشورى ١٩"],
  ["إِنَّ رَبِّي لَطِيفٌ لِّمَا يَشَاءُ", "يوسف ١٠٠"],
  ["وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ", "البقرة ٢١٦"],
  ["فَفِرُّوا إِلَى اللَّهِ", "الذاريات ٥٠"],
  ["لَا تَخَافَا إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَى", "طه ٤٦"],
  ["إِنَّ الصَّلَاةَ تَنْهَى عَنِ الْفَحْشَاءِ وَالْمُنكَرِ", "العنكبوت ٤٥"],
  ["وَاعْبُدْ رَبَّكَ حَتَّى يَأْتِيَكَ الْيَقِينُ", "الحجر ٩٩"],
  ["سَيَجْعَلُ اللَّهُ بَعْدَ عُسْرٍ يُسْرًا", "الطلاق ٧"],
  ["وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا", "الطلاق ٢"],
  ["وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ", "الطلاق ٣"],
  ["وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مِنْ أَمْرِهِ يُسْرًا", "الطلاق ٤"],
  ["وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ", "الأعراف ١٥٦"],
  ["إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا", "الزمر ٥٣"],
  ["وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ", "يوسف ٨٧"],
  ["مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَى", "الضحى ٣"],
  ["وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَى", "الضحى ٤"],
  ["إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ", "هود ١١٤"],
  ["أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", "الشرح ١"],
  ["وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ", "آل عمران ١٣٩"],
  ["وَالْعَاقِبَةُ لِلْمُتَّقِينَ", "الأعراف ١٢٨"],
  ["إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ", "الزمر ١٠"],
  ["فَاصْبِرْ صَبْرًا جَمِيلًا", "المعارج ٥"],
  ["وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ", "البقرة ٤٥"],
  ["وَبَشِّرِ الصَّابِرِينَ", "البقرة ١٥٥"],
  ["فَاصْبِرْ إِنَّ وَعْدَ اللَّهِ حَقٌّ", "الروم ٦٠"],
  ["وَاللَّهُ يُحِبُّ الصَّابِرِينَ", "آل عمران ١٤٦"],
  ["فَصَبْرٌ جَمِيلٌ وَاللَّهُ الْمُسْتَعَانُ", "يوسف ١٨"],
  ["وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ", "الفرقان ٥٨"],
  ["وَتَوَكَّلْ عَلَى اللَّهِ وَكَفَى بِاللَّهِ وَكِيلًا", "الأحزاب ٣"],
  ["إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ", "آل عمران ١٥٩"],
  ["قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا", "التوبة ٥١"],
  ["وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ إِنَّ اللَّهَ بَصِيرٌ بِالْعِبَادِ", "غافر ٤٤"],
  ["أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ", "الزمر ٣٦"],
  ["كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ", "الشعراء ٦٢"],
  ["وَإِن تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا", "النحل ١٨"],
  ["فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ", "الرحمن ١٣"],
  ["وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ", "الضحى ١١"],
  ["وَاشْكُرُوا لِلَّهِ إِن كُنتُمْ إِيَّاهُ تَعْبُدُونَ", "البقرة ١٧٢"],
  ["رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ", "النمل ١٩"],
  ["رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ", "البقرة ١٢٧"],
  ["رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ", "القصص ٢٤"],
  ["رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", "الإسراء ٢٤"],
  ["رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ", "الفرقان ٧٤"],
  ["رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي", "إبراهيم ٤٠"],
  ["رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ", "الإسراء ٨٠"],
  ["رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا", "الكهف ١٠"],
  ["رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ", "الأنبياء ٨٩"],
  ["أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ", "الأنبياء ٨٣"],
  ["رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", "الأعراف ٢٣"],
  ["ادْعُونِي أَسْتَجِبْ لَكُمْ", "غافر ٦٠"],
  ["رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ", "الشعراء ٨٣"]
];

// أذكار وأدعية قصيرة تتناوب مع الآيات على شاشة القفل
const ADHKAR = [
  ["اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ", "ذكر • مسلم"],
  ["لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "ذكر • مسلم"],
  ["اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ", "ذكر • أبو داود"],
  ["بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", "ذكر • أبو داود والترمذي"],
  ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", "ذكر • مسلم"],
  ["يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", "ذكر • النسائي والحاكم"],
  ["أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", "ذكر • البخاري"],
  ["اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ", "دعاء • البخاري"],
  ["لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", "دعاء • الأنبياء ٨٧"],
  ["اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا", "دعاء • ابن حبان"],
  ["اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ", "دعاء • الترمذي"],
  ["اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا", "دعاء • ابن ماجه"],
  ["بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", "ذكر • البخاري"],
  ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ", "دعاء • ابن ماجه"],
  ["اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", "دعاء • الترمذي"],
  ["يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ", "دعاء • الترمذي"],
  ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى", "دعاء • مسلم"],
  ["إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى", "حديث • البخاري ومسلم"],
  ["مَنْ قَالَ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، فِي يَوْمٍ مِائَةَ مَرَّةٍ، حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ", "حديث • البخاري ومسلم"],
  ["مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا", "حديث • مسلم"],
  ["أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ", "حديث • البخاري ومسلم"],
  ["خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", "حديث • البخاري"],
  ["مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ", "حديث • البخاري ومسلم"],
  ["لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ", "حديث • البخاري ومسلم"],
  ["الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ", "حديث • البخاري ومسلم"],
  ["لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ", "حديث • البخاري ومسلم"],
  ["يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا", "حديث • البخاري ومسلم"],
  ["الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ", "حديث • البخاري ومسلم"],
  ["مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ", "حديث • مسلم"],
  ["مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ", "حديث • مسلم"],
  ["اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ", "حديث • الترمذي"],
  ["تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ", "حديث • الترمذي"],
  ["أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ", "ذكر • مسلم"],
  ["اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ", "ذكر • الترمذي"],
  ["رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا", "ذكر • أبو داود"],
  ["حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", "ذكر • أبو داود"],
  ["اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ", "ذكر • أبو داود"],
  ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", "ذكر • مسلم"],
  ["أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", "ذكر • مسلم"],
  ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ", "ذكر • أبو داود وابن ماجه"],
  ["اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ", "ذكر • الطبراني"],
  ["اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ", "ذكر • أبو داود"],
  ["الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", "ذكر • البخاري"],
  ["أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ", "ذكر • أبو داود والترمذي"],
  ["رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ", "ذكر • أبو داود والترمذي"],
  ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", "ذكر • مسلم"],
  ["اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ", "ذكر • مسلم"],
  ["لَا إِلَهَ إِلَّا اللَّهُ", "ذكر • الترمذي"],
  ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ", "ذكر • البخاري ومسلم"],
  ["لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "ذكر • البخاري ومسلم"],
  ["سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ", "ذكر • مسلم"],
  ["اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ", "ذكر • البخاري"],
  ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ، وَأَعُوذُ بِكَ مِنَ النَّارِ", "دعاء • أبو داود"],
  ["اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا", "دعاء • مسلم"],
  ["اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ", "دعاء • مسلم"],
  ["اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ", "دعاء • مسلم"],
  ["اللَّهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَعَافِنِي، وَارْزُقْنِي", "دعاء • مسلم"],
  ["رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ", "دعاء • البقرة ١٢٧"],
  ["رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي، رَبَّنَا وَتَقَبَّلْ دُعَاءِ", "دعاء • إبراهيم ٤٠"],
  ["رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ", "دعاء • إبراهيم ٤١"],
  ["رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", "دعاء • الإسراء 24"],
  ["رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ، وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا", "دعاء • الفرقان ٧٤"],
  ["اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ", "دعاء • أبو داود"],
  ["اللَّهُ اللَّهُ رَبِّي لَا أُشْرِكُ بِهِ شَيْئًا", "دعاء • أبو داود"],
  ["حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "دعاء • آل عمران ١٧٣"],
  ["رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ", "دعاء • القصص ٢٤"],
  ["اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ", "دعاء • البخاري ومسلم"],
  ["الطُّهُورُ شَطْرُ الْإِيمَانِ", "حديث • مسلم"],
  ["مَنْ لَا يَرْحَمِ النَّاسَ لَا يَرْحَمْهُ اللَّهُ", "حديث • مسلم"],
  ["إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ", "حديث • مسلم"],
  ["الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ", "حديث • مسلم"],
  ["احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجَزْ", "حديث • مسلم"],
  ["عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ", "حديث • مسلم"],
  ["مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ", "حديث • البخاري ومسلم"],
  ["أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ، فَأَكْثِرُوا الدُّعَاءَ", "حديث • مسلم"],
  ["الدُّعَاءُ هُوَ الْعِبَادَةُ", "حديث • أبو داود والترمذي"],
  ["مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا، نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ", "حديث • مسلم"],
  ["وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ", "حديث • مسلم"],
  ["إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الْأَمْرِ كُلِّهِ", "حديث • البخاري ومسلم"],
  ["أَحَبُّ الْكَلَامِ إِلَى اللَّهِ أَرْبَعٌ: سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ", "حديث • مسلم"],
  ["الْبِرُّ حُسْنُ الْخُلُقِ", "حديث • مسلم"]
];
// أدعية للمريض: تطلع على شاشة القفل والخلفية لمدة شهر (من ٦ ديسمبر ٢٠٢٦ إلى نهاية ٦ يناير ٢٠٢٧)، وبعدها يرجع الطبيعي بروحه
const SICK_UNTIL = Date.UTC(2027, 0, 6, 21, 0); // نهاية ٦ يناير بتوقيت الكويت
// أدعية الشفاء بنصها الصحيح كما وردت، بدون أسماء. نفس القائمة على كل التلفونات.
let IS_ME = false; try { IS_ME = Keychain.contains("fahad_is_me"); } catch (e) {}
const SICK_ME = [
  ["بِسْمِ اللَّهِ، أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ", "بسم الله ٣ ثم ٧ مرات • مسلم", false],
  ["اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ", "أبو داود", false],
  ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ", "ابن ماجه", false],
  ["وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ", "الشعراء ٨٠", true],
  ["أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ", "الأنبياء ٨٣", true],
  ["وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ", "الإسراء ٨٢", true]
];
const SICK_OTHERS = [
  ["اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا", "البخاري ومسلم", false],
  ["أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ", "٧ مرات • أبو داود والترمذي", false],
  ["بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ", "مسلم", false],
  ["لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ", "البخاري", false],
  ["بِسْمِ اللَّهِ، أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ", "بسم الله ٣ ثم ٧ مرات • مسلم", false],
  ["اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ", "أبو داود", false],
  ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ", "ابن ماجه", false],
  ["وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ", "الشعراء ٨٠", true],
  ["أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ", "الأنبياء ٨٣", true],
  ["وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ", "الإسراء ٨٢", true]
];
// على تلفون المريض نفسه (إذا تحدد من القائمة) يطلع بس اللي بصيغة «أنا»
const SICK = IS_ME ? SICK_ME : SICK_OTHERS;
// يتناوب: آية، ذكر، آية، ذكر... ويتغيّر كل ساعة
const ROTATION = [];
for (let i = 0; i < Math.max(VERSES.length, ADHKAR.length); i++) {
  if (VERSES[i]) ROTATION.push([VERSES[i][0], VERSES[i][1], true]);
  if (ADHKAR[i]) ROTATION.push([ADHKAR[i][0], ADHKAR[i][1], false]);
}

// ---------- حساب المواقيت ----------
const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const sin = d => Math.sin(d * D2R), cos = d => Math.cos(d * D2R), tan = d => Math.tan(d * D2R);
const asin = x => R2D * Math.asin(x), acos = x => R2D * Math.acos(Math.max(-1, Math.min(1, x)));
const atan2 = (y, x) => R2D * Math.atan2(y, x), acot = x => R2D * Math.atan(1 / x);
const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
function julian(y, m, d) { if (m <= 2) { y -= 1; m += 12; } const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5; }
function sunPos(jd) { const D = jd - 2451545; const g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360); const L = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360); const e = 23.439 - 0.00000036 * D; const RA = atan2(cos(e) * sin(L), cos(L)) / 15; return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - fix(RA, 24) }; }

// يرجّع مواقيت يوم معيّن كـ Date
function timesFor(offsetDays) {
  const now = new Date(Date.now() + CITY.tz * 3600e3);
  const base = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + offsetDays);
  const b = new Date(base), y = b.getUTCFullYear(), m = b.getUTCMonth() + 1, d = b.getUTCDate();
  const { lat, lng, tz } = CITY, jd = julian(y, m, d) - lng / (15 * 24);
  const mid = t => fix(12 - sunPos(jd + t).eqt, 24);
  const aT = (a, t, ccw) => { const { decl } = sunPos(jd + t); const T = acos((-sin(a) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat))) / 15; return mid(t) + (ccw ? -T : T); };
  const asT = t => { const { decl } = sunPos(jd + t); return aT(-acot(1 + tan(Math.abs(lat - decl))), t); };
  const h = { fajr: aT(METHOD.fajr, 5 / 24, true), sunrise: aT(0.833, 6 / 24, true), dhuhr: mid(.5), asr: asT(13 / 24), maghrib: aT(0.833, .75), isha: aT(METHOD.isha, .75) };
  const out = {};
  for (const k in h) { const min = Math.round((h[k] - lng / 15) * 60) + (ADJ[k] || 0); out[k] = new Date(base + min * 60e3); }
  return out;
}
const fmt = d => { const k = new Date(d.getTime() + CITY.tz * 3600e3); let h = k.getUTCHours(), m = k.getUTCMinutes(); const ap = h < 12 ? "ص" : "م"; h = h % 12 || 12; return `${h}:${String(m).padStart(2, "0")} ${ap}`; };

const now = new Date();
const today = timesFor(0);
let nextKey = FARD.find(k => today[k] > now), nextAt;
if (nextKey) nextAt = today[nextKey]; else { nextKey = "fajr"; nextAt = timesFor(1).fajr; }
// الإقامة (بالدقائق بعد الأذان، مثل أغلب مساجد الكويت): بعد الأذان نعد تنازلي للإقامة، وبعدها للأذان الجاي
const IQAMA = { fajr: 25, dhuhr: 20, asr: 20, maghrib: 10, isha: 20 };
let iqKey = null, iqAt = null;
for (const k of FARD) { const a = today[k], q = new Date(a.getTime() + IQAMA[k] * 60e3); if (now >= a && now < q) { iqKey = k; iqAt = q; } }
const tgtAt = iqAt || nextAt;
const tgtLabel = iqKey ? `إقامة ${NAMES[iqKey]}` : NAMES[nextKey];
const dayIndex = Math.floor((now.getTime() + CITY.tz * 3600e3) / 864e5);
const hourIndex = Math.floor((now.getTime() + CITY.tz * 3600e3) / 3600e3);
const SICK_ON = Date.now() < SICK_UNTIL;
// خلال الشهر: نخلط أدعية المريض مع الآيات والأذكار العادية، تطلع تقريباً مرة كل مرتين
const POOL = SICK_ON ? ROTATION.flatMap((x, i) => [x, SICK[i % SICK.length]]) : ROTATION;
const item = POOL[hourIndex % POOL.length];
const verse = item;

// ---------- ألوان ----------
const INK = new Color("#0E1822"), INK2 = new Color("#22305E");
const SAND = new Color("#ECE7DC"), MUTED = new Color("#93A3AF"), BRASS = new Color("#D6B26A"), TEAL = new Color("#4DB6AA");


// ---------- أوضاع إضافية: خلفية شاشة القفل (من الاختصارات) والقبلة ----------
const MODE = String(args.shortcutParameter || (args.queryParameters && args.queryParameters.mode) || "").trim();
// ---------- زخارف الخلفية (نفس الرسم في البرنامج والودجت) ----------
const WALL_PALETTES = [
  ["night", "ليل", "#0B1530", "#22305E", "#F2E6C8", "#D6B26A"],
  ["sky", "سماء", "#0E3A66", "#4F93CF", "#FFFFFF", "#FFF2B3"],
  ["dawn", "فجر", "#2B3A6B", "#D08A70", "#FFF4E6", "#FFE0B8"],
  ["sunset", "غروب", "#3B1F4A", "#D9724A", "#FFF3E8", "#FFD59E"],
  ["tile", "فيروزي", "#0D3B3C", "#1E7A74", "#F1FBF8", "#BFE7DE"],
  ["ocean", "بحري", "#04202E", "#0F5E73", "#E8F8FA", "#8FD3D9"],
  ["gold", "ذهبي", "#1C1606", "#5A4513", "#FFF6DA", "#E8C463"],
  ["forest", "زيتوني", "#101B16", "#2D4A3A", "#EEF3E8", "#C9B27A"],
  ["plum", "عنابي", "#1A1420", "#4A2C3F", "#F6E9EF", "#E3B98F"],
  ["rose", "وردي", "#3A1E2A", "#A85E72", "#FFF0F3", "#F7C9A8"],
  ["lavender", "خزامى", "#2A2350", "#7C6DBA", "#F7F4FF", "#E2D7FF"],
  ["desert", "صحراء", "#4A2E17", "#C98E55", "#FFF8EC", "#FFE2B0"],
  ["ink", "حبري", "#05070C", "#1B2333", "#E9EEF5", "#9FB3C8"],
  ["sand", "رملي", "#E9DCC3", "#C9A979", "#3A2A16", "#7A5524"],
  ["pearl", "لؤلؤي", "#F4F1EA", "#D9D2C3", "#2A2A2A", "#8C6E3C"],
  ["mint", "نعناعي", "#E6F2EC", "#A9D3BE", "#183A2C", "#2F7A5A"]
];
const WALL_DECORS = [["glow", "هالة نور"], ["stars", "نجوم وهلال"], ["mosque", "مسجد"], ["sunrise", "شروق"], ["geo", "زخرفة إسلامية"], ["dunes", "كثبان"], ["arch", "محراب"], ["lanterns", "فوانيس"], ["rays", "أشعة"]];
function wallMix(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
function wallDecor(d, W, H, s, seed) {
  const ops = [], k = W / 393;
  let a = (seed >>> 0) || 7;
  const R = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const C = (x, y, r, c, al) => ops.push(["c", x, y, r, c, al]);
  const P = (sg, c, al, mode, lw) => ops.push(["p", sg, c, al, mode || "f", lw || 0]);
  const rect = (x, y, w, h) => [["M", x, y], ["L", x + w, y], ["L", x + w, y + h], ["L", x, y + h], ["Z"]];
  const bgAt = y => wallMix(s[0], s[1], Math.max(0, Math.min(1, y / H)));
  const name = (WALL_DECORS[d] || WALL_DECORS[0])[0];
  if (name === "glow") {
    for (let i = 0; i < 12; i++) C(W / 2, H * 0.62, W * (0.95 - i * 0.07), s[3], 0.022);
  } else if (name === "stars") {
    for (let i = 0; i < 110; i++) C(R() * W, R() * H * 0.8, (R() * 1.5 + 0.4) * k, s[2], 0.2 + R() * 0.55);
    const cx = W * 0.76, cy = H * 0.36, r = 30 * k;
    for (let i = 0; i < 6; i++) C(cx, cy, r * (1.4 + i * 0.5), s[3], 0.035);
    C(cx, cy, r, s[3], 0.95); C(cx + r * 0.42, cy - r * 0.22, r * 0.88, bgAt(cy), 1);
  } else if (name === "mosque") {
    const col = s[3], al = 0.26, g = H * 0.93, cx = W / 2;
    const dome = (x, base, r) => { P([["M", x - r, base], ["Q", x - r, base - r * 1.25, x, base - r * 1.6], ["Q", x + r, base - r * 1.25, x + r, base], ["Z"]], col, al); P(rect(x - r * 1.05, base, r * 2.1, g - base), col, al); P(rect(x - 1.2 * k, base - r * 1.6 - 14 * k, 2.4 * k, 14 * k), col, al); C(x, base - r * 1.6 - 17 * k, 3.5 * k, col, al); };
    dome(cx, H * 0.895, W * 0.12); dome(cx - W * 0.25, H * 0.91, W * 0.065); dome(cx + W * 0.25, H * 0.91, W * 0.065);
    for (const mx of [cx - W * 0.4, cx + W * 0.4]) { const mw = W * 0.034, top = H * 0.77; P(rect(mx - mw / 2, top, mw, g - top), col, al); P(rect(mx - mw * 0.85, top + 22 * k, mw * 1.7, 5 * k), col, al); P([["M", mx - mw / 2, top], ["L", mx, top - 30 * k], ["L", mx + mw / 2, top], ["Z"]], col, al); }
    P(rect(0, g, W, H - g), col, al);
  } else if (name === "sunrise") {
    const cy = H * 0.9;
    for (let i = 0; i < 12; i++) C(W / 2, cy, W * (0.16 + i * 0.075), s[3], 0.045);
    C(W / 2, cy, W * 0.12, s[3], 0.6);
    P(rect(0, cy, W, H - cy), wallMix(s[1], s[0], 0.55), 1);
    P(rect(0, cy, W, 2 * k), s[3], 0.5);
  } else if (name === "geo") {
    const sp = 50 * k, h2 = 12 * k, lw = 0.9 * k;
    for (let y = 0, row = 0; y < H + sp; y += sp, row++) for (let x = (row % 2) * sp / 2; x < W + sp; x += sp) {
      P([["M", x - h2, y - h2], ["L", x + h2, y - h2], ["L", x + h2, y + h2], ["L", x - h2, y + h2], ["Z"]], s[2], 0.08, "s", lw);
      const q = h2 * Math.SQRT2; P([["M", x, y - q], ["L", x + q, y], ["L", x, y + q], ["L", x - q, y], ["Z"]], s[2], 0.08, "s", lw);
    }
  } else if (name === "dunes") {
    for (let j = 0; j < 3; j++) { const y = H * (0.83 + j * 0.05), amp = (24 - j * 5) * k, sh = R() * 0.2; P([["M", 0, y], ["Q", W * (0.25 + sh), y - amp * 2, W * (0.55 + sh / 2), y], ["Q", W * 0.82, y + amp, W, y - amp * 0.8], ["L", W, H], ["L", 0, H], ["Z"]], s[3], 0.12 + j * 0.09); }
  } else if (name === "arch") {
    const draw = (inset, al, lw) => { const x1 = W * 0.1 + inset, x2 = W * 0.9 - inset, yb = H * 0.9, ys = H * 0.47 + inset * 0.5, ap = H * 0.36 + inset; P([["M", x1, yb], ["L", x1, ys], ["Q", x1, ys - (ys - ap) * 0.95, W / 2, ap], ["Q", x2, ys - (ys - ap) * 0.95, x2, ys], ["L", x2, yb]], s[3], al, "s", lw); };
    draw(0, 0.6, 2.2 * k); draw(9 * k, 0.25, 1 * k);
    C(W / 2, H * 0.36 - 14 * k, 4 * k, s[3], 0.8);
  } else if (name === "lanterns") {
    for (const [fx, fy] of [[0.13, 0.31], [0.87, 0.35], [0.26, 0.22], [0.74, 0.25]]) {
      const x = W * fx, y = H * fy, u = (fy > 0.3 ? 1.15 : 0.9) * k;
      P([["M", x, 0], ["L", x, y - 22 * u]], s[3], 0.45, "s", 1 * k);
      for (let i = 0; i < 4; i++) C(x, y, (16 + i * 9) * u, s[3], 0.05);
      P([["M", x - 5 * u, y - 22 * u], ["L", x + 5 * u, y - 22 * u], ["L", x + 9 * u, y - 15 * u], ["L", x - 9 * u, y - 15 * u], ["Z"]], s[3], 0.85);
      P([["M", x - 9 * u, y - 15 * u], ["L", x + 9 * u, y - 15 * u], ["L", x + 12 * u, y], ["L", x + 9 * u, y + 15 * u], ["L", x - 9 * u, y + 15 * u], ["L", x - 12 * u, y], ["Z"]], s[3], 0.7);
      C(x, y, 5 * u, s[2], 0.95);
      P([["M", x - 4 * u, y + 15 * u], ["L", x + 4 * u, y + 15 * u], ["L", x, y + 22 * u], ["Z"]], s[3], 0.85);
    }
  } else if (name === "rays") {
    for (let i = -7; i <= 7; i++) { const a0 = i * 0.11, w = 0.025; P([["M", W / 2, -40 * k], ["L", W / 2 + Math.tan(a0 - w) * H * 1.2, H * 1.1], ["L", W / 2 + Math.tan(a0 + w) * H * 1.2, H * 1.1], ["Z"]], s[2], 0.04); }
    C(W / 2, -20 * k, 90 * k, s[3], 0.12);
  }
  return ops;
}
const WALL_STYLES = WALL_PALETTES.map(p => p.slice(2));
function mix(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const A = p(a), B = p(b);
  return new Color("#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""));
}
// يحسب مقاس الخط والسطور بحيث كل سطر يدخل في العمود الآمن (يستخدمه الفحص بعد)
function wallLayout(text, W, H) {
  const k = W / 393, cw = W * 0.64, x0 = (W - cw) / 2;
  const len = t => t.replace(/[\u064B-\u0652\u0670]/g, "").length;
  const CHAR = 0.7; // عرض الحرف التقريبي بالنسبة لحجم الخط (محسوب بزيادة عشان الأمان)
  let fs = 21 * k, rows = [];
  for (;;) {
    const maxChars = Math.max(6, Math.floor(cw / (fs * CHAR)));
    rows = []; let cur = "";
    for (const wd of text.split(/\s+/).filter(Boolean)) { const t = cur ? cur + " " + wd : wd; if (cur && len(t) > maxChars) { rows.push(cur); cur = wd; } else cur = t; }
    if (cur) rows.push(cur);
    const widest = Math.max(...rows.map(len)) * fs * CHAR;
    if ((rows.length <= 4 && widest <= cw) || fs <= 13 * k) break;
    fs -= k;
  }
  fs = Math.round(fs);
  const lh = Math.round(fs * 1.85), blockH = rows.length * lh;
  const top = Math.max(H * 0.40, Math.min(H * 0.52 - blockH / 2, H * 0.78 - blockH));
  return { fs, rows, lh, top, blockH, x0, cw, k, widest: Math.max(...rows.map(len)) * fs * CHAR };
}
function makeWallpaper() {
  const slot = Math.floor((now.getTime() + CITY.tz * 3600e3) / 7200e3); // يتغيّر كل ساعتين
  // كل مرة تنضغط الخلفية تطلع آية/ذكر/دعاء جديد (مو نفس اللي قبل)، ولون مختلف
  let last = -1, lastSt = -1, lastD = -1;
  try { if (Keychain.contains("fahad_wall_last")) { const v = Keychain.get("fahad_wall_last").split(","); last = +v[0]; lastSt = +v[1]; lastD = v.length > 2 ? +v[2] : -1; } } catch (e) {}
  let pick = Math.floor(Math.random() * POOL.length);
  if (POOL.length > 1) while (pick === last || (POOL[last] && POOL[pick][0] === POOL[last][0])) pick = Math.floor(Math.random() * POOL.length);
  let sPick = Math.floor(Math.random() * WALL_STYLES.length);
  if (WALL_STYLES.length > 1) while (sPick === lastSt) sPick = Math.floor(Math.random() * WALL_STYLES.length);
  let dPick = Math.floor(Math.random() * WALL_DECORS.length);
  while (dPick === lastD) dPick = Math.floor(Math.random() * WALL_DECORS.length);
  let seed = Math.floor(Math.random() * 1e9);
  try { Keychain.set("fahad_wall_last", pick + "," + sPick + "," + dPick); } catch (e) {}
  let it = POOL[pick];
  let st = WALL_STYLES[sPick];
  // إذا اخترت خلفية من داخل البرنامج، البرنامج ينسخها (FAHADWALL:...) ونرسمها هي بالضبط
  // والوضع: fixed = تظل ثابتة حتى مع الأتمتة، auto = تتغير كل مرة
  try {
    const fromInput = [String(args.shortcutParameter || "")].concat(args.plainTexts || []).find(x => typeof x === "string" && x.startsWith("FAHADWALL:"));
    let pb = fromInput || null;
    if (!pb) { try { pb = Pasteboard.paste(); } catch (e) {} }
    if (pb && pb.startsWith("FAHADWALL:")) {
      const o = JSON.parse(pb.slice(10));
      Pasteboard.copy("");
      if (o && o.mode) Keychain.set("fahad_wall_mode", JSON.stringify(o));
      if (o && o.t) { it = [o.t, o.r || "", !!o.q]; if (Array.isArray(o.s) && o.s.length === 4) st = o.s; if (typeof o.d === "number") { dPick = o.d; seed = o.sd || 7; } }
    } else if (Keychain.contains("fahad_wall_mode")) {
      const o = JSON.parse(Keychain.get("fahad_wall_mode"));
      if (o && o.mode === "fixed" && o.t) { it = [o.t, o.r || "", !!o.q]; if (Array.isArray(o.s) && o.s.length === 4) st = o.s; if (typeof o.d === "number") { dPick = o.d; seed = o.sd || 7; } }
    }
  } catch (e) {}
  // نرسم بالبكسل بنفس دقة شاشة الآيفون بالضبط (مثلاً 1179×2556)
  let W = 1179, H = 2556;
  try { const z = Device.screenResolution(); if (z && z.width > 500) { W = Math.round(Math.min(z.width, z.height)); H = Math.round(Math.max(z.width, z.height)); } } catch (e) {}
  const k = W / 393;
  const ctx = new DrawContext(); ctx.size = new Size(W, H); ctx.opaque = true; ctx.respectScreenScale = false;
  const bands = 90;
  for (let i = 0; i < bands; i++) { ctx.setFillColor(mix(st[0], st[1], i / (bands - 1))); ctx.fillRect(new Rect(0, Math.floor(i * H / bands), W, Math.ceil(H / bands) + 1)); }
  for (const o of wallDecor(dPick, W, H, st, seed)) {
    if (o[0] === "c") { ctx.setFillColor(new Color(o[4], o[5])); ctx.fillEllipse(new Rect(o[1] - o[3], o[2] - o[3], o[3] * 2, o[3] * 2)); continue; }
    const pth = new Path();
    for (const g of o[1]) { if (g[0] === "M") pth.move(new Point(g[1], g[2])); else if (g[0] === "L") pth.addLine(new Point(g[1], g[2])); else if (g[0] === "Q") pth.addQuadCurve(new Point(g[3], g[4]), new Point(g[1], g[2])); else pth.closeSubpath(); }
    ctx.addPath(pth);
    if (o[4] === "s") { ctx.setStrokeColor(new Color(o[2], o[3])); ctx.setLineWidth(o[5]); ctx.strokePath(); } else { ctx.setFillColor(new Color(o[2], o[3])); ctx.fillPath(); }
  }
  const text = it[2] ? `﴿${it[0]}﴾` : it[0];
  // التخطيط الآمن: النص داخل عمود 64% من العرض (18% هامش كل جهة)، يصغر الخط لين ما يطلع ولا سطر برا،
  // وبعيد عن الساعة فوق. حتى لو الآيفون كبّر الصورة شوي، النص يظل داخل الشاشة.
  const lay = wallLayout(text, W, H);
  const { fs, rows, lh, top, blockH, x0, cw } = lay;
  ctx.setTextAlignedCenter();
  ctx.setFont(new Font("GeezaPro-Bold", Math.round(12 * k))); ctx.setTextColor(new Color(st[3]));
  ctx.drawTextInRect("✦", new Rect(x0, top - 24 * k, cw, 18 * k));
  ctx.setFont(new Font("GeezaPro-Bold", fs)); ctx.setTextColor(new Color(st[2]));
  rows.forEach((r, n) => ctx.drawTextInRect(r, new Rect(x0, top + n * lh, cw, lh)));
  ctx.setFont(new Font("GeezaPro", Math.round(13 * k))); ctx.setTextColor(new Color(st[3]));
  ctx.drawTextInRect(it[1], new Rect(x0, top + blockH + 6 * k, cw, 24 * k));
  return ctx.getImage();
}
function qiblaBearing(lat, lng) {
  const dl = 39.8262 - lng;
  return fix(atan2(sin(dl), cos(lat) * tan(21.4225) - sin(lat) * cos(dl)), 360);
}
async function showQibla() {
  let lat = CITY.lat, lng = CITY.lng, where = CITY.name;
  try { Location.setAccuracyToHundredMeters(); const l = await Location.current(); lat = l.latitude; lng = l.longitude; where = "موقعك الحالي"; } catch (e) {}
  const q = qiblaBearing(lat, lng);
  const html = `<!doctype html><html dir="rtl"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>
  body{margin:0;background:#0E1822;color:#EEE9DE;font-family:-apple-system,"Geeza Pro";display:grid;justify-items:center;gap:18px;padding:40px 16px;text-align:center}
  h1{font-size:30px;margin:0}.deg{font-size:20px;color:#D9B66E}#st{font-size:26px;font-weight:700;min-height:36px}
  #dial{width:300px;height:300px;transition:transform .15s linear}
  button{font:inherit;font-size:22px;padding:14px 26px;border-radius:14px;border:0;background:#4FBBAE;color:#05201D;font-weight:700}
  .ok{color:#7FE0B0}</style></head><body>
  <h1>اتجاه القبلة</h1><div class="deg">${where} • ${q.toFixed(1)}°</div>
  <svg id="dial" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#152330" stroke="#26394A" stroke-width="2"/>
  <text x="100" y="30" text-anchor="middle" font-size="16" fill="#EEE9DE" font-weight="700">N</text>
  <g transform="rotate(${q} 100 100)"><path d="M100 22 L112 100 L100 90 L88 100 Z" fill="#4FBBAE"/><rect x="91" y="8" width="18" height="18" rx="3" fill="#D9B66E"/></g>
  <circle cx="100" cy="100" r="6" fill="#D9B66E"/></svg>
  <div id="st">اضغط ابدأ ولف التلفون</div><button id="go">ابدأ</button>
  <p style="color:#9AAAB5;font-size:16px">خل التلفون مسطّح بيدك. لما يصير السهم الفيروزي فوق، أنت على القبلة.</p>
  <script>
  const Q=${q.toFixed(2)};const dial=document.getElementById('dial'),st=document.getElementById('st');
  function on(e){const h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(360-(e.alpha||0));dial.style.transform='rotate('+(-h)+'deg)';
    let d=Math.abs(((Q-h)%360+540)%360-180);st.textContent=d<5?'✓ أنت على القبلة':'لف '+(((Q-h+360)%360)<180?'يمين':'يسار')+' '+Math.round(d)+'°';st.className=d<5?'ok':''}
  document.getElementById('go').onclick=async()=>{try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission){const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted'){st.textContent='ما سمحت للبوصلة';return}}
    window.addEventListener('deviceorientation',on);document.getElementById('go').style.display='none'}catch(err){st.textContent='البوصلة ما اشتغلت هنا. استخدم تطبيق البوصلة على ${q.toFixed(0)}°'}};
  </script></body></html>`;
  const wv = new WebView(); await wv.loadHTML(html); await wv.present(true);
}
if (MODE === "خلفية" || MODE === "wallpaper" || (args.plainTexts || []).join(" ").includes("خلفية") || (!config.runsInApp && !config.runsInWidget)) {
  const img = makeWallpaper();
  if (config.runsInApp) { await QuickLook.present(img); }
  else {
    const data = Data.fromJPEG(img);
    try { const fi = FileManager.iCloud(); fi.write(fi.joinPath(fi.documentsDirectory(), "fahad-wallpaper.jpg"), data); } catch (e) {}
    Script.setShortcutOutput(data.toBase64String()); // الاختصار يفك الترميز ويحطها خلفية
  }
  Script.complete(); return;
}
if (MODE === "قبلة" || MODE === "qibla") { Safari.open("https://qiblafinder.withgoogle.com/"); Script.complete(); return; }
if (config.runsInApp && !config.runsInWidget) {
  const a = new Alert(); a.title = "فهد القناعي"; a.message = "اختر";
  a.addAction("🧭 القبلة"); a.addAction("🖼️ معاينة الخلفية"); a.addAction("الويدجت"); a.addAction(IS_ME ? "✓ هذا تلفون فهد (اضغط للإلغاء)" : "👤 هذا تلفون فهد"); a.addCancelAction("إلغاء");
  const c = await a.presentSheet();
  if (c === 0) { Safari.open("https://qiblafinder.withgoogle.com/"); Script.complete(); return; }
  if (c === 1) { await QuickLook.present(makeWallpaper()); Script.complete(); return; }
  if (c === 3) {
    try { if (IS_ME) Keychain.remove("fahad_is_me"); else Keychain.set("fahad_is_me", "1"); } catch (e) {}
    const n = new Alert(); n.title = "تم"; n.message = IS_ME ? "رجعت كل أدعية الشفاء تطلع على هالتلفون." : "صار يطلع على هالتلفون بس الأدعية اللي يقولها المريض بنفسه."; n.addAction("تمام"); await n.present();
    Script.complete(); return;
  }
  if (c === -1) { Script.complete(); return; }
}

const fam = config.widgetFamily || "medium";
const w = new ListWidget();
const nextHour = new Date(Math.ceil(now.getTime() / 3600e3) * 3600e3 + 5e3);
// نطلب تحديث على وقت الأذان بالضبط، عشان العداد ما يكمّل تصاعدي بعد الأذان
w.refreshAfterDate = new Date(Math.min(tgtAt.getTime() + 2e3, nextHour.getTime()));

if (fam.startsWith("accessory")) {
  // شاشة القفل
  if (fam === "accessoryInline") {
    const t = w.addText(`${NAMES[nextKey]} ${fmt(nextAt)}`);
  } else if (fam === "accessoryCircular") {
    w.addSpacer();
    const n = w.addText(iqKey ? "إقامة" : NAMES[nextKey]); n.font = Font.boldSystemFont(12); n.centerAlignText(); n.minimumScaleFactor = .6;
    const d = w.addDate(tgtAt); d.applyTimerStyle(); d.font = Font.systemFont(11); d.centerAlignText(); d.minimumScaleFactor = .5;
    w.addSpacer();
  } else if (/صلا|صلاة|prayer/i.test(String(args.widgetParameter || ""))) {
    // المستطيل (Parameter فيه «صلاة»): الصلاة الجاية ووقتها وكم باقي
    const top = w.addStack(); top.layoutHorizontally(); top.centerAlignContent();
    const n = top.addText(tgtLabel); n.font = new Font("Geeza Pro-Bold", iqKey ? 17 : 22); n.minimumScaleFactor = .5; n.lineLimit = 1;
    top.addSpacer(8);
    const t = top.addText(fmt(tgtAt).replace(" ص", "").replace(" م", "")); t.font = Font.semiboldSystemFont(iqKey ? 16 : 18); t.minimumScaleFactor = .6; t.lineLimit = 1;
    const row = w.addStack(); row.layoutHorizontally(); row.centerAlignContent();
    const l = row.addText("باقي "); l.font = new Font("Geeza Pro", 16); l.textOpacity = .85;
    const d = row.addDate(tgtAt); d.applyTimerStyle(); d.font = Font.boldMonospacedSystemFont(20);
    w.setPadding(0, 4, 0, 4);
  } else {
    // المستطيل: آية أو ذكر يتغيّر كل ساعة
    const v = w.addText(item[2] ? `﴿${item[0]}﴾` : item[0]);
    // خط كبير يملأ الويدجت، ويصغر بروحه بس إذا كان النص طويل
    v.font = new Font("Geeza Pro-Bold", item[0].length > 45 ? 17 : 21); v.lineLimit = 3; v.minimumScaleFactor = .55; v.centerAlignText();
    w.setPadding(0, 2, 0, 2);
  }
} else {
  const g = new LinearGradient(); g.colors = [INK2, INK]; g.locations = [0, 1]; w.backgroundGradient = g;
  w.setPadding(14, 16, 14, 16);

  const head = w.addStack(); head.layoutHorizontally(); head.centerAlignContent();
  const lbl = head.addText("الصلاة القادمة"); lbl.font = Font.systemFont(11); lbl.textColor = MUTED;
  head.addSpacer();
  const city = head.addText(CITY.name); city.font = Font.systemFont(11); city.textColor = MUTED;

  const nm = w.addText(tgtLabel); nm.font = Font.boldSystemFont(fam === "small" ? 24 : 26); nm.textColor = SAND;
  const row = w.addStack(); row.layoutHorizontally(); row.centerAlignContent();
  const at = row.addText(fmt(tgtAt)); at.font = Font.mediumSystemFont(13); at.textColor = BRASS;
  row.addSpacer(8);
  const cd = row.addDate(tgtAt); cd.applyTimerStyle(); cd.font = Font.mediumMonospacedSystemFont(13); cd.textColor = TEAL;

  if (fam === "small") {
    w.addSpacer();
    const v = w.addText(verse[0]); v.font = Font.systemFont(11); v.textColor = SAND; v.lineLimit = 2; v.minimumScaleFactor = .7;
  } else {
    w.addSpacer(8);
    const list = w.addStack(); list.layoutHorizontally();
    FARD.forEach((k, i) => {
      if (i) list.addSpacer();
      const col = list.addStack(); col.layoutVertically(); col.centerAlignContent();
      const a = col.addText(NAMES[k]); a.font = Font.systemFont(11); a.textColor = k === nextKey ? TEAL : MUTED;
      const b = col.addText(fmt(today[k]).replace(" ص", "").replace(" م", "")); b.font = Font.mediumSystemFont(13); b.textColor = k === nextKey ? TEAL : SAND;
    });
    if (fam === "large") {
      w.addSpacer(14);
      const v = w.addText(item[2] ? `﴿${item[0]}﴾` : item[0]); v.font = new Font("Geeza Pro", 18); v.textColor = SAND; v.centerAlignText();
      const r = w.addText(verse[1]); r.font = Font.systemFont(11); r.textColor = BRASS; r.centerAlignText();
    }
    w.addSpacer();
  }
}

// الضغط على الويدجت يفتح قسم الأذكار في تطبيق فهد القناعي بدل صفحة السكربت
w.url = "https://fahadtime.github.io/fahadtime/app/#adhkar";

if (config.runsInWidget) Script.setWidget(w);
else await w.presentMedium();
Script.complete();
