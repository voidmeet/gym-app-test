// Every phrase of the app: English | Hindi | Gujarati.
// # is a number and {} is a name or another phrase. $1, $2 put them back in the order they came.
self.WORDS = `
lat pulldown|लैट पुलडाउन|લેટ પુલડાઉન
pull up|पुल-अप|પુલ-અપ
squat|स्क्वाट|સ્ક્વોટ
deadlift|डेडलिफ्ट|ડેડલિફ્ટ
romanian deadlift|रोमानियन डेडलिफ्ट|રોમાનિયન ડેડલિફ્ટ
push-up|पुश-अप|પુશ-અપ
bench press|बेंच प्रेस|બેન્ચ પ્રેસ
shoulder press|शोल्डर प्रेस|શોલ્ડર પ્રેસ
bicep curl|बाइसेप कर्ल|બાઇસેપ કર્લ
lateral raise|लेटरल रेज़|લેટરલ રેઝ
front raise|फ्रंट रेज़|ફ્રન્ટ રેઝ
tricep pushdown|ट्राइसेप पुशडाउन|ટ્રાઇસેપ પુશડાઉન
tricep dips|ट्राइसेप डिप्स|ટ્રાઇસેપ ડિપ્સ
leg extension|लेग एक्सटेंशन|લેગ એક્સટેન્શન
leg raises|लेग रेज़|લેગ રેઝ
hip thrust|हिप थ्रस्ट|હિપ થ્રસ્ટ
t bar row|टी-बार रो|ટી-બાર રો
bent over row|बेंट ओवर रो|બેન્ટ ઓવર રો
chest fly machine|चेस्ट फ्लाई मशीन|ચેસ્ટ ફ્લાય મશીન
overhead tricep extension|ओवरहेड ट्राइसेप एक्सटेंशन|ઓવરહેડ ટ્રાઇસેપ એક્સટેન્શન
side bend|साइड बेंड|સાઇડ બેન્ડ
russian twist|रशियन ट्विस्ट|રશિયન ટ્વિસ્ટ
sit-up|सिट-अप|સિટ-અપ
jumping jack|जंपिंग जैक|જમ્પિંગ જેક
plank|प्लैंक|પ્લેન્ક
something else|कुछ और|બીજું કંઈક
lats|लैट्स|લેટ્સ
biceps|बाइसेप्स|બાઇસેપ્સ
triceps|ट्राइसेप्स|ટ્રાઇસેપ્સ
rear shoulders|कंधे (पीछे)|ખભા (પાછળ)
front shoulders|कंधे (आगे)|ખભા (આગળ)
upper back|ऊपरी पीठ|ઉપરની પીઠ
lower back|निचली पीठ|નીચલી પીઠ
quads|जांघ (आगे)|જાંઘ (આગળ)
hamstrings|जांघ (पीछे)|જાંઘ (પાછળ)
glutes|ग्लूट्स|ગ્લુટ્સ
chest|छाती|છાતી
abs|एब्स|એબ્સ
obliques|साइड एब्स|સાઇડ એબ્સ
forearms|फोरआर्म|ફોરઆર્મ
calves|पिंडलियां|પિંડી
inner thighs|भीतरी जांघ|અંદરની જાંઘ
mon|सोम|સોમ
tue|मंगल|મંગળ
wed|बुध|બુધ
thu|गुरु|ગુરુ
fri|शुक्र|શુક્ર
sat|शनि|શનિ
sun|रवि|રવિ
today|आज|આજે
yesterday|कल|ગઈકાલે
tomorrow|कल|આવતીકાલે
now|अभी|હમણાં
#w|$1 हफ़्ते|$1 અઠ.
# weeks ago|$1 हफ़्ते पहले|$1 અઠવાડિયા પહેલાં
# days ago|$1 दिन पहले|$1 દિવસ પહેલાં
in # days|$1 दिन में|$1 દિવસમાં
# days late|$1 दिन देर|$1 દિવસ મોડું
# day|$1 दिन|$1 દિવસ
# days|$1 दिन|$1 દિવસ
days|दिन|દિવસ
# day left|$1 दिन बाकी|$1 દિવસ બાકી
# days left|$1 दिन बाकी|$1 દિવસ બાકી
last day|आखिरी दिन|છેલ્લો દિવસ
# weeks|$1 हफ़्ते|$1 અઠવાડિયાં
# set|$1 सेट|$1 સેટ
# sets|$1 सेट|$1 સેટ
sets|सेट|સેટ
set|सेट|સેટ
# rep|$1 रेप|$1 રેપ
# reps|$1 रेप|$1 રેપ
rep|रेप|રેપ
reps|रेप|રેપ
seconds|सेकंड|સેકન્ડ
# seconds|$1 सेकंड|$1 સેકન્ડ
# s|$1 से.|$1 સે.
s|से.|સે.
min|मिनट|મિનિટ
# min|$1 मिनट|$1 મિનિટ
kg|किलो|કિલો
# kg|$1 किलो|$1 કિલો
t|टन|ટન
# t|$1 टन|$1 ટન
cm|सेमी|સેમી
# cm|$1 सेमी|$1 સેમી
kcal|kcal|kcal
am|am|am
pm|pm|pm
# am|$1 am|$1 am
# pm|$1 pm|$1 pm
a minute|हर मिनट|દર મિનિટે
points|अंक|પોઇન્ટ
# points|$1 अंक|$1 પોઇન્ટ
+# points|+$1 अंक|+$1 પોઇન્ટ
season points|सीज़न अंक|સીઝન પોઇન્ટ
# season points|$1 सीज़न अंक|$1 સીઝન પોઇન્ટ
+# season|+$1 सीज़न|+$1 સીઝન
form|फॉर्म|ફોર્મ
form #|फॉर्म $1|ફોર્મ $1
form # over {}|फॉर्म $1, $2|ફોર્મ $1, $2
exercise|एक्सरसाइज़|કસરત
exercises|एक्सरसाइज़|કસરતો
tournament|टूर्नामेंट|ટુર્નામેન્ટ
rest|आराम|આરામ
yes|हां|હા
no|नहीं|ના
never|कभी नहीं|ક્યારેય નહીં
less|कम|ઓછું
more|और|વધુ
cancel|रद्द करें|રદ કરો
save|सेव करें|સેવ કરો
done|हो गया|થઈ ગયું
undo|वापस लें|પાછું લો
change|बदलें|બદલો
close|बंद करें|બંધ કરો
copied|कॉपी हो गया|કૉપી થઈ ગયું
select and copy the text above|ऊपर का टेक्स्ट चुनकर कॉपी करें|ઉપરનું લખાણ પસંદ કરીને કૉપી કરો
#st|नंबर $1|નંબર $1
#nd|नंबर $1|નંબર $1
#rd|नंबर $1|નંબર $1
#th|नंबर $1|નંબર $1

choose your language|अपनी भाषा चुनें|તમારી ભાષા પસંદ કરો
you can change it any time.|आप इसे कभी भी बदल सकते हैं।|તમે તેને ગમે ત્યારે બદલી શકો છો.
language|भाषा|ભાષા
app and voice coach|ऐप और वॉइस कोच|એપ અને વૉઇસ કોચ
gym app|जिम ऐप|જિમ એપ
every rep, seen and scored.|हर रेप पर नज़र, हर रेप का स्कोर।|દરેક રેપ પર નજર, દરેક રેપનો સ્કોર.
sign in|साइन इन करें|સાઇન ઇન કરો
use the email your gym has on file.|वही ईमेल डालें जो आपके जिम के पास है।|તમારા જિમ પાસે જે ઇમેઇલ છે તે જ નાખો.
email|ईमेल|ઇમેઇલ
password|पासवर्ड|પાસવર્ડ
test logins|टेस्ट लॉगिन|ટેસ્ટ લૉગિન
tap one to go straight in. sample data, kept only on this device.|सीधे अंदर जाने के लिए किसी एक पर टैप करें। यह नमूना डेटा है और सिर्फ़ इसी डिवाइस पर रहता है।|સીધા અંદર જવા માટે કોઈ એક પર ટેપ કરો. આ નમૂનાનો ડેટા છે અને ફક્ત આ ડિવાઇસ પર રહે છે.
tap one to go straight in. sample data, kept only on this device. this browser is not saving, so it resets when you close the page.|सीधे अंदर जाने के लिए किसी एक पर टैप करें। यह ब्राउज़र डेटा सेव नहीं कर रहा, इसलिए पेज बंद करने पर सब मिट जाएगा।|સીધા અંદર જવા માટે કોઈ એક પર ટેપ કરો. આ બ્રાઉઝર ડેટા સેવ નથી કરતું, એટલે પેજ બંધ કરતાં બધું ભૂંસાઈ જશે.
super admin|सुपर एडमिन|સુપર એડમિન
platform admin|प्लेटफ़ॉर्म एडमिन|પ્લેટફોર્મ એડમિન
all gyms|सभी जिम|બધાં જિમ
gym owner|जिम मालिक|જિમ માલિક
member|मेंबर|મેમ્બર
trainer plan|ट्रेनर प्लान|ટ્રેનર પ્લાન
trainer|ट्रेनर|ટ્રેનર
trainer + tournament|ट्रेनर + टूर्नामेंट|ટ્રેનર + ટુર્નામેન્ટ
reset the test data|टेस्ट डेटा रीसेट करें|ટેસ્ટ ડેટા રીસેટ કરો
this clears every gym, member and set you added on this device.|इस डिवाइस पर जोड़े गए सभी जिम, मेंबर और सेट मिट जाएंगे।|આ ડિવાઇસ પર ઉમેરેલાં બધાં જિમ, મેમ્બર અને સેટ ભૂંસાઈ જશે.
no active gym has added this email. ask your gym to add you.|किसी चालू जिम ने यह ईमेल नहीं जोड़ा है। अपने जिम से जोड़ने को कहें।|કોઈ ચાલુ જિમે આ ઇમેઇલ ઉમેર્યો નથી. તમારા જિમને ઉમેરવા કહો.
that password does not match this email.|यह पासवर्ड इस ईमेल से मेल नहीं खाता।|આ પાસવર્ડ આ ઇમેઇલ સાથે મેળ ખાતો નથી.
your gym is not active in the app right now.|आपका जिम अभी ऐप में चालू नहीं है।|તમારું જિમ હાલ એપમાં ચાલુ નથી.
main|मुख्य|મુખ્ય
progress|प्रगति|પ્રગતિ
start|शुरू|શરૂ
overview|ओवरव्यू|ઓવરવ્યૂ
members|मेंबर|મેમ્બર્સ
account|अकाउंट|એકાઉન્ટ
gyms|जिम|જિમ
gym|जिम|જિમ
you|आप|તમે
your profile|आपकी प्रोफ़ाइल|તમારી પ્રોફાઇલ
sign out|साइन आउट करें|સાઇન આઉટ કરો

welcome, {}|स्वागत है, $1|સ્વાગત છે, $1
weight and height|वज़न और लंबाई|વજન અને ઊંચાઈ
used for energy and to size your movement.|कैलोरी और आपकी मूवमेंट नापने के काम आता है।|કૅલરી અને તમારી મૂવમેન્ટ માપવા માટે વપરાય છે.
two numbers and you are ready to lift. change them any time.|बस दो नंबर और आप तैयार हैं। इन्हें कभी भी बदल सकते हैं।|બસ બે નંબર અને તમે તૈયાર. ગમે ત્યારે બદલી શકો છો.
weight|वज़न|વજન
height|लंबाई|ઊંચાઈ
what {} can see|$1 क्या देख सकता है|$1 શું જોઈ શકે છે
name, email, plan|नाम, ईमेल, प्लान|નામ, ઇમેઇલ, પ્લાન
training days and times|ट्रेनिंग के दिन और समय|ટ્રેનિંગના દિવસ અને સમય
tournament points|टूर्नामेंट अंक|ટુર્નામેન્ટ પોઇન્ટ
yes, other members too|हां, दूसरे मेंबर भी|હા, બીજા મેમ્બર પણ
weight, height, form, videos|वज़न, लंबाई, फॉर्म, वीडियो|વજન, ઊંચાઈ, ફોર્મ, વીડિયો
agree and continue|सहमत हूं, आगे बढ़ें|સંમત છું, આગળ વધો

good morning, {}|सुप्रभात, $1|સુપ્રભાત, $1
good afternoon, {}|नमस्ते, $1|નમસ્તે, $1
good evening, {}|शुभ संध्या, $1|શુભ સાંજ, $1
of #|/ $1|/ $1
training days this week|इस हफ़्ते ट्रेनिंग के दिन|આ અઠવાડિયે ટ્રેનિંગના દિવસ
weekly goal done. anything more is a bonus.|हफ़्ते का लक्ष्य पूरा। अब जो भी करें, बोनस है।|અઠવાડિયાનું લક્ષ્ય પૂરું. હવે જે કરો તે બોનસ.
# more day to reach your goal.|लक्ष्य से $1 दिन दूर।|લક્ષ્યથી $1 દિવસ દૂર.
# more days to reach your goal.|लक्ष्य से $1 दिन दूर।|લક્ષ્યથી $1 દિવસ દૂર.
# weeks in a row.|लगातार $1 हफ़्ते।|સતત $1 અઠવાડિયાં.
start a set|सेट शुरू करें|સેટ શરૂ કરો
form this week|इस हफ़्ते का फॉर्म|આ અઠવાડિયાનું ફોર્મ
weight moved|उठाया गया वज़न|ઉપાડેલું વજન
time under load|मेहनत का समय|મહેનતનો સમય
about # kcal|करीब $1 kcal|આશરે $1 kcal
first numbers coming in|पहले नंबर आ रहे हैं|પહેલા આંકડા આવી રહ્યા છે
same as this time last week|पिछले हफ़्ते इस समय जितना ही|ગયા અઠવાડિયે આ સમય જેટલું જ
same as the weeks before|पिछले हफ़्तों जितना ही|અગાઉનાં અઠવાડિયાં જેટલું જ
same as the # weeks before|पिछले $1 हफ़्तों जितना ही|અગાઉનાં $1 અઠવાડિયાં જેટલું જ
# more than this time last week|पिछले हफ़्ते से $1 ज़्यादा|ગયા અઠવાડિયા કરતાં $1 વધુ
# less than this time last week|पिछले हफ़्ते से $1 कम|ગયા અઠવાડિયા કરતાં $1 ઓછું
# kg more than this time last week|पिछले हफ़्ते से $1 किलो ज़्यादा|ગયા અઠવાડિયા કરતાં $1 કિલો વધુ
# kg less than this time last week|पिछले हफ़्ते से $1 किलो कम|ગયા અઠવાડિયા કરતાં $1 કિલો ઓછું
# more than the weeks before|पिछले हफ़्तों से $1 ज़्यादा|અગાઉનાં અઠવાડિયાં કરતાં $1 વધુ
# less than the weeks before|पिछले हफ़्तों से $1 कम|અગાઉનાં અઠવાડિયાં કરતાં $1 ઓછું
# t more than the weeks before|पिछले हफ़्तों से $1 टन ज़्यादा|અગાઉનાં અઠવાડિયાં કરતાં $1 ટન વધુ
# t less than the weeks before|पिछले हफ़्तों से $1 टन कम|અગાઉનાં અઠવાડિયાં કરતાં $1 ટન ઓછું
# more than the # weeks before|उससे पहले के $2 हफ़्तों से $1 ज़्यादा|તે પહેલાંનાં $2 અઠવાડિયાં કરતાં $1 વધુ
# less than the # weeks before|उससे पहले के $2 हफ़्तों से $1 कम|તે પહેલાંનાં $2 અઠવાડિયાં કરતાં $1 ઓછું
{} tournament|$1 टूर्नामेंट|$1 ટુર્નામેન્ટ
# points to pass {}|$2 से आगे निकलने में $1 अंक|$2 થી આગળ નીકળવા $1 પોઇન્ટ
# points ahead of {}|$2 से $1 अंक आगे|$2 થી $1 પોઇન્ટ આગળ
you are in front|आप सबसे आगे हैं|તમે સૌથી આગળ છો
see the board|बोर्ड देखें|બોર્ડ જુઓ
good for next time|अगली बार के लिए|આગલી વખત માટે
{} had # set this week|इस हफ़्ते $1 के $2 सेट|આ અઠવાડિયે $1 ના $2 સેટ
{} had # sets this week|इस हफ़्ते $1 के $2 सेट|આ અઠવાડિયે $1 ના $2 સેટ
{} had no work this week|इस हफ़्ते $1 पर काम नहीं हुआ|આ અઠવાડિયે $1 પર કામ નથી થયું
muscles, last # days|मांसपेशियां, पिछले $1 दिन|સ્નાયુ, છેલ્લા $1 દિવસ
muscles trained in the last # days|पिछले $1 दिनों में ट्रेन हुई मांसपेशियां|છેલ્લા $1 દિવસમાં ટ્રેન થયેલા સ્નાયુ
no sets yet|अभी कोई सेट नहीं|હજી કોઈ સેટ નથી
last session|पिछला सेशन|છેલ્લું સેશન
all sets|सभी सेट|બધા સેટ
your first set|आपका पहला सेट|તમારો પહેલો સેટ
tap start, stand the phone up and lift. the app names the exercise, counts and scores every rep.|शुरू पर टैप करें, फ़ोन खड़ा करें और एक्सरसाइज़ करें। ऐप एक्सरसाइज़ पहचानकर हर रेप गिनेगा और स्कोर देगा।|શરૂ પર ટેપ કરો, ફોન ઊભો રાખો અને કસરત કરો. એપ કસરત ઓળખીને દરેક રેપ ગણશે અને સ્કોર આપશે.
sets on each day this week|इस हफ़्ते हर दिन के सेट|આ અઠવાડિયે દરેક દિવસના સેટ

new set|नया सेट|નવો સેટ
what is this set for|यह सेट किसके लिए है|આ સેટ શેના માટે છે
coaching and progress|कोचिंग और प्रगति|કોચિંગ અને પ્રગતિ
clean reps earn points|सही रेप पर अंक मिलते हैं|સાચા રેપ પર પોઇન્ટ મળે છે
not in your plan|आपके प्लान में नहीं|તમારા પ્લાનમાં નથી
all exercises|सभी एक्सरसाइज़|બધી કસરતો
find it for me|खुद पहचानो|જાતે ઓળખો
the camera counts {} only. this is the most accurate way.|कैमरा सिर्फ़ $1 गिनेगा। यह सबसे सटीक तरीका है।|કૅમેરા ફક્ત $1 ગણશે. આ સૌથી સચોટ રીત છે.
the camera works it out after two or three reps. choose it yourself for the most accurate count.|कैमरा दो-तीन रेप के बाद पहचान लेता है। सबसे सटीक गिनती के लिए एक्सरसाइज़ खुद चुनें।|કૅમેરા બે-ત્રણ રેપ પછી ઓળખી લે છે. સૌથી સચોટ ગણતરી માટે કસરત જાતે પસંદ કરો.
if you allowed the camera, tap start camera once more.|अगर आपने कैमरे की अनुमति दे दी है, तो कैमरा शुरू करें पर एक बार फिर टैप करें।|જો તમે કૅમેરાની મંજૂરી આપી હોય, તો કૅમેરા શરૂ કરો પર ફરી એક વાર ટેપ કરો.
loading|लोड हो रहा है|લોડ થાય છે
loading the camera coach|कैमरा कोच लोड हो रहा है|કૅમેરા કોચ લોડ થાય છે
start camera|कैमरा शुरू करें|કૅમેરા શરૂ કરો
try loading again|फिर से लोड करें|ફરી લોડ કરો
the first load is about # mb. after that it opens fast.|पहली बार करीब $1 MB लोड होगा। उसके बाद जल्दी खुलेगा।|પહેલી વાર આશરે $1 MB લોડ થશે. પછી ઝડપથી ખૂલશે.
record a set and check it|सेट रिकॉर्ड करके जांचें|સેટ રેકોર્ડ કરીને તપાસો
check a video from your gallery|गैलरी का वीडियो जांचें|ગૅલેરીનો વીડિયો તપાસો
where to put the phone|फ़ोन कहां रखें|ફોન ક્યાં મૂકવો
phone at hip height, two to three metres from you|फ़ोन कमर की ऊंचाई पर, आपसे दो-तीन मीटर दूर|ફોન કમરની ઊંચાઈએ, તમારાથી બે-ત્રણ મીટર દૂર
# to # metres|$1 से $2 मीटर|$1 થી $2 મીટર
whole body in the picture, from the side or at an angle|पूरा शरीर दिखे, बगल से या तिरछे कोण से|આખું શરીર દેખાય, બાજુથી અથવા ત્રાંસા ખૂણેથી
phone upright, leaning on something steady|फ़ोन सीधा खड़ा, किसी मज़बूत चीज़ के सहारे|ફોન સીધો ઊભો, કોઈ મજબૂત વસ્તુના ટેકે
people can walk past. if it follows the wrong person, tap yourself|लोग सामने से गुज़र सकते हैं। अगर ऐप गलत व्यक्ति को देखे, तो स्क्रीन पर खुद पर टैप करें|લોકો સામેથી પસાર થઈ શકે છે. જો એપ ખોટી વ્યક્તિને જુએ, તો સ્ક્રીન પર પોતાના પર ટેપ કરો
this month: {}|इस महीने: $1|આ મહિને: $1
no exercise chosen yet|अभी कोई एक्सरसाइज़ नहीं चुनी|હજી કોઈ કસરત પસંદ નથી કરી
form # or more earns # points, # to # earns #. up to # a day in each exercise|फॉर्म $1 या ज़्यादा पर $2 अंक, $3 से $4 पर $5। हर एक्सरसाइज़ में दिन के $6 तक|ફોર્મ $1 કે વધુ પર $2 પોઇન્ટ, $3 થી $4 પર $5. દરેક કસરતમાં દિવસના $6 સુધી
sound on. it counts out loud and tells you what to fix|आवाज़ चालू रखें। ऐप ज़ोर से गिनता है और बताता है क्या सुधारना है|અવાજ ચાલુ રાખો. એપ મોટેથી ગણે છે અને શું સુધારવું તે કહે છે
the camera coach did not load. check your connection and try again.|कैमरा कोच लोड नहीं हुआ। इंटरनेट देखकर फिर कोशिश करें।|કૅમેરા કોચ લોડ ન થયો. ઇન્ટરનેટ તપાસીને ફરી પ્રયાસ કરો.
no camera was found on this device.|इस डिवाइस पर कैमरा नहीं मिला।|આ ડિવાઇસ પર કૅમેરા મળ્યો નહીં.
the camera is not open to this page yet. if you just allowed it, tap start camera again. if not, allow the camera for this site in your browser settings.|इस पेज को अभी कैमरे की अनुमति नहीं है। अगर आपने अभी अनुमति दी है, तो फिर से कैमरा शुरू करें। नहीं तो ब्राउज़र की सेटिंग में इस साइट के लिए कैमरा चालू करें।|આ પેજને હજી કૅમેરાની મંજૂરી નથી. જો તમે હમણાં મંજૂરી આપી હોય, તો ફરી કૅમેરા શરૂ કરો. નહીં તો બ્રાઉઝરના સેટિંગમાં આ સાઇટ માટે કૅમેરા ચાલુ કરો.
this video could not be played. try an mp4 or mov from your gallery.|यह वीडियो नहीं चल पाया। गैलरी से MP4 या MOV आज़माएं।|આ વીડિયો ચાલી શક્યો નહીં. ગૅલેરીમાંથી MP4 કે MOV અજમાવો.

live set|लाइव सेट|લાઇવ સેટ
show me a rep|एक रेप करके दिखाएं|એક રેપ કરી બતાવો
working it out|पहचान रहा हूं|ઓળખી રહ્યો છું
how sure|कितना पक्का|કેટલું પાકું
you chose it|आपने चुना|તમે પસંદ કર્યું
starting|शुरू हो रहा है|શરૂ થાય છે
full|पूरा|પૂરું
which one is this?|यह कौन सी है?|આ કઈ છે?
which exercise is it?|यह कौन सी एक्सरसाइज़ है?|આ કઈ કસરત છે?
choose the exercise|एक्सरसाइज़ चुनें|કસરત પસંદ કરો
elbow range|कोहनी की रेंज|કોણીની રેન્જ
knee range|घुटने की रेंज|ઘૂંટણની રેન્જ
hip range|कूल्हे की रेंज|થાપાની રેન્જ
shoulder range|कंधे की रेंज|ખભાની રેન્જ
elbow #°|कोहनी $1°|કોણી $1°
knee #°|घुटना $1°|ઘૂંટણ $1°
hip #°|कूल्हा $1°|થાપો $1°
shoulder #°|कंधा $1°|ખભો $1°
lift, lower|ऊपर, नीचे|ઉપર, નીચે
left and right|बायां-दायां|ડાબું-જમણું
pace|रफ़्तार|ગતિ
torso moves|धड़ का हिलना|ધડનું હલવું
under load|मेहनत में|મહેનતમાં
energy|कैलोरी|કૅલરી
voice on|आवाज़ चालू|અવાજ ચાલુ
voice off|आवाज़ बंद|અવાજ બંધ
flip|कैमरा बदलें|કૅમેરા બદલો
end set|सेट खत्म|સેટ પૂરો
ready|तैयार|તૈયાર
hold|रुकें|રોકો
lift|ऊपर|ઉપર
lower|नीचे|નીચે
step back, i need to see your arms|पीछे जाएं, मुझे आपके हाथ दिखने चाहिए|પાછળ જાઓ, મને તમારા હાથ દેખાવા જોઈએ
step back, i need to see your legs|पीछे जाएं, मुझे आपके पैर दिखने चाहिए|પાછળ જાઓ, મને તમારા પગ દેખાવા જોઈએ
step back, i can’t see all of you|पीछे जाएं, आप पूरे नहीं दिख रहे|પાછળ જાઓ, તમે આખા દેખાતા નથી
step back, i need to see all of you|पीछे जाएं, मुझे आप पूरे दिखने चाहिए|પાછળ જાઓ, મને તમે આખા દેખાવા જોઈએ
looking for you|आपको ढूंढ रहा हूं|તમને શોધી રહ્યો છું
you are covered, counting paused|कोई आपके आगे है, गिनती रुकी है|કોઈ તમારી આગળ છે, ગણતરી અટકી છે
keep going, one more to be sure|करते रहें, पक्का करने के लिए एक और|ચાલુ રાખો, ખાતરી માટે એક વધુ
ready. i count once i see real reps|तैयार। असली रेप दिखते ही गिनूंगा|તૈયાર. સાચા રેપ દેખાતાં જ ગણીશ
resting {}|आराम $1|આરામ $1
following you, ignoring #|सिर्फ़ आपको देख रहा हूं, $1 को छोड़कर|ફક્ત તમને જોઉં છું, $1 ને છોડીને
following you|आपको देख रहा हूं|તમને જોઈ રહ્યો છું
{}, not in this month’s tournament|$1, इस महीने के टूर्नामेंट में नहीं है|$1, આ મહિનાની ટુર્નામેન્ટમાં નથી
great rep|बेहतरीन रेप|શાનદાર રેપ
good rep|अच्छा रेप|સારો રેપ
fix this one|इसे सुधारें|આને સુધારો
four great reps in a row|लगातार चार बेहतरीन रेप|સતત ચાર શાનદાર રેપ
same pace, same range|यही रफ़्तार, यही रेंज|આ જ ગતિ, આ જ રેન્જ

go through the full movement|पूरी मूवमेंट करें|પૂરી મૂવમેન્ટ કરો
that rep was shorter than a full one|वह रेप पूरा नहीं था|એ રેપ પૂરો નહોતો
slow the lowering down|धीरे-धीरे नीचे लाएं|ધીમે ધીમે નીચે લાવો
count to two on the way back|वापस आते हुए दो तक गिनें|પાછા આવતાં બે સુધી ગણો
keep your body still|शरीर स्थिर रखें|શરીર સ્થિર રાખો
let the working muscle do it|काम उसी मांसपेशी को करने दें|કામ એ જ સ્નાયુને કરવા દો
lowered in # seconds, aim for #|$1 सेकंड में नीचे आया, $2 सेकंड लें|$1 સેકન્ડમાં નીચે આવ્યું, $2 સેકન્ડ લો
your body moved #°|शरीर $1° हिला|શરીર $1° હલ્યું
shorter than your earlier reps|पहले वाले रेप से छोटा|અગાઉના રેપ કરતાં ટૂંકો
slow the return|वापसी धीमी करें|પાછા આવવાનું ધીમું કરો
return took # seconds|वापसी में $1 सेकंड लगे|પાછા આવતાં $1 સેકન્ડ લાગી
stand still, no swinging|सीधे खड़े रहें, झूलें नहीं|સ્થિર ઊભા રહો, ઝૂલો નહીં
back moved #°|पीठ $1° हिली|પીઠ $1° હલી
keep your elbows by your sides|कोहनियां शरीर के पास रखें|કોણી શરીરની પાસે રાખો
elbows drifted forward|कोहनियां आगे चली गईं|કોણી આગળ જતી રહી
pin your elbows to your sides|कोहनियां शरीर से सटाकर रखें|કોણી શરીરને અડાડીને રાખો
elbows moved|कोहनियां हिलीं|કોણી હલી
keep your back still|पीठ स्थिर रखें|પીઠ સ્થિર રાખો
keep your upper arms still|ऊपरी बाजू स्थिर रखें|ઉપરના હાથ સ્થિર રાખો
elbows moved forward|कोहनियां आगे गईं|કોણી આગળ ગઈ
sit tall, stop leaning back|सीधे बैठें, पीछे न झुकें|સીધા બેસો, પાછળ ન ઝૂકો
go a little lower|थोड़ा और नीचे जाएं|થોડું વધુ નીચે જાઓ
knee reached #°|घुटना $1° तक गया|ઘૂંટણ $1° સુધી ગયો
chest up|छाती ऊपर रखें|છાતી ઉપર રાખો
leaning far forward|बहुत आगे झुक रहे हैं|બહુ આગળ ઝૂકો છો
lower your chest|छाती और नीचे लाएं|છાતી વધુ નીચે લાવો
elbow reached #°|कोहनी $1° तक गई|કોણી $1° સુધી ગઈ
straight line, lift your hips|शरीर सीधा रखें, कूल्हे उठाएं|શરીર સીધું રાખો, થાપા ઊંચા કરો
hips out of line|कूल्हे सीध में नहीं हैं|થાપા સીધી લાઇનમાં નથી
press all the way up|पूरा ऊपर तक धकेलें|પૂરું ઉપર સુધી ધકેલો
arms not straight at the top|ऊपर हाथ सीधे नहीं हुए|ઉપર હાથ સીધા ન થયા
pull to your waist|कमर तक खींचें|કમર સુધી ખેંચો
straighten your arms|हाथ सीधे करें|હાથ સીધા કરો
bend a little further|थोड़ा और झुकें|થોડું વધુ વળો
pull a little lower|थोड़ा और नीचे खींचें|થોડું વધુ નીચે ખેંચો
pull a little higher|थोड़ा और ऊपर खींचें|થોડું વધુ ઉપર ખેંચો
bring the bar lower|बार और नीचे लाएं|બાર વધુ નીચે લાવો
curl all the way up|पूरा ऊपर तक मोड़ें|પૂરું ઉપર સુધી વાળો
straighten your legs|पैर सीधे करें|પગ સીધા કરો
`;
self.WORDS += `
getting ready to read your video. this is only slow the first time|आपका वीडियो देखने की तैयारी हो रही है। इसमें समय सिर्फ़ पहली बार लगता है|તમારો વીડિયો જોવાની તૈયારી થઈ રહી છે. વાર ફક્ત પહેલી વખત લાગે છે
which exercise was it?|यह कौन सी एक्सरसाइज़ थी?|આ કઈ કસરત હતી?
i counted your reps but i am not sure enough of the name|मैंने आपके रेप गिन लिए, पर नाम को लेकर पक्का नहीं हूं|મેં તમારા રેપ ગણી લીધા, પણ નામ વિશે ખાતરી નથી
tap the right one and your set is saved|सही वाली पर टैप करें, आपका सेट सेव हो जाएगा|સાચી કસરત પર ટૅપ કરો, તમારો સેટ સેવ થઈ જશે
count it as this|इसी नाम से गिनें|આ નામથી ગણો
choose the exercise|एक्सरसाइज़ चुनें|કસરત પસંદ કરો
no full reps found|पूरे रेप नहीं मिले|પૂરા રેપ મળ્યા નહીં
i looked for {} and could not see two full reps|मैंने $1 देखा, पर दो पूरे रेप नहीं दिखे|મેં $1 જોયું, પણ બે પૂરા રેપ દેખાયા નહીં
pick another exercise, or film it again with your body in the picture|दूसरी एक्सरसाइज़ चुनें, या पूरा शरीर दिखाते हुए फिर से वीडियो बनाएं|બીજી કસરત પસંદ કરો, અથવા આખું શરીર દેખાય તે રીતે ફરી વીડિયો લો
wrong exercise? it was|ग़लत एक्सरसाइज़? यह थी|ખોટી કસરત? આ હતી
no exercise found|कोई एक्सरसाइज़ नहीं मिली|કોઈ કસરત મળી નહીં
it needs two or three full, matching reps with your body in the picture. everyday movement is ignored on purpose. nothing was saved.|दो-तीन पूरे और एक जैसे रेप चाहिए, और शरीर कैमरे में दिखना चाहिए। रोज़मर्रा की हलचल जानबूझकर नहीं गिनी जाती। कुछ सेव नहीं हुआ।|બે-ત્રણ પૂરા અને એકસરખા રેપ જોઈએ, અને શરીર કૅમેરામાં દેખાવું જોઈએ. રોજિંદી હલચલ જાણીજોઈને ગણાતી નથી. કંઈ સેવ થયું નથી.
try again|फिर कोशिश करें|ફરી પ્રયાસ કરો
choose the exercise myself|एक्सरसाइज़ खुद चुनूंगा|કસરત જાતે પસંદ કરીશ
from a video|वीडियो से|વીડિયોમાંથી
#% sure of the exercise|एक्सरसाइज़ $1% पक्की|કસરત $1% પાકી
personal best: {}|अब तक का सबसे अच्छा: $1|અત્યાર સુધીનું શ્રેષ્ઠ: $1
best form|फॉर्म|ફોર્મ
most reps|सबसे ज़्यादा रेप|સૌથી વધુ રેપ
heaviest|सबसे भारी|સૌથી ભારે
great reps|बेहतरीन रेप|શાનદાર રેપ
# great rep|$1 बेहतरीन रेप|$1 શાનદાર રેપ
# great reps|$1 बेहतरीन रेप|$1 શાનદાર રેપ
same|बराबर|સરખું
form on last time|पिछली बार से फॉर्म|ગઈ વખત કરતાં ફોર્મ
great|बेहतरीन|શાનદાર
good|अच्छा|સારું
needs a fix|सुधार चाहिए|સુધારો જોઈએ
great, # or more|बेहतरीन, $1 या ज़्यादा|શાનદાર, $1 કે વધુ
good, # to #|अच्छा, $1 से $2|સારું, $1 થી $2
rep #: #, {}|रेप $1: $2, $3|રેપ $1: $2, $3
rep #: #°|रेप $1: $2°|રેપ $1: $2°
rep #: lift # s, lower # s|रेप $1: ऊपर $2 से., नीचे $3 से.|રેપ $1: ઉપર $2 સે., નીચે $3 સે.
{}: lift # s, lower # s|$1: ऊपर $2 से., नीचे $3 से.|$1: ઉપર $2 સે., નીચે $3 સે.
{} is not in this month’s tournament, so it earns no points.|$1 इस महीने के टूर्नामेंट में नहीं है, इसलिए इस पर अंक नहीं मिलेंगे।|$1 આ મહિનાની ટુર્નામેન્ટમાં નથી, એટલે તેના પોઇન્ટ નહીં મળે.
you are #{} with # points. # of # earned today.|आप $3 अंकों के साथ नंबर $1 पर हैं। आज $5 में से $4 अंक मिले।|તમે $3 પોઇન્ટ સાથે નંબર $1 પર છો. આજે $5 માંથી $4 પોઇન્ટ મળ્યા.
reps with form # or more earn points.|फॉर्म $1 या ज़्यादा वाले रेप पर अंक मिलते हैं।|ફોર્મ $1 કે વધુ હોય એવા રેપ પર પોઇન્ટ મળે છે.
do this next|अब यह करें|હવે આ કરો
take every rep through the full movement. some were shorter than your best ones.|हर रेप पूरी मूवमेंट में करें। कुछ रेप आपके सबसे अच्छे रेप से छोटे थे।|દરેક રેપ પૂરી મૂવમેન્ટમાં કરો. કેટલાક રેપ તમારા શ્રેષ્ઠ રેપ કરતાં ટૂંકા હતા.
slow the lowering down. aim for about two seconds.|धीरे-धीरे नीचे लाएं। करीब दो सेकंड लें।|ધીમે ધીમે નીચે લાવો. આશરે બે સેકન્ડ લો.
keep your body still and let the working muscle do the job.|शरीर स्थिर रखें और काम उसी मांसपेशी को करने दें।|શરીર સ્થિર રાખો અને કામ એ જ સ્નાયુને કરવા દો.
one side moves #% less than the other. start the next set with the weaker side in mind.|एक तरफ़ दूसरी से $1% कम हिलती है। अगले सेट में कमज़ोर तरफ़ पर ध्यान दें।|એક બાજુ બીજી કરતાં $1% ઓછી હલે છે. આગલા સેટમાં નબળી બાજુ પર ધ્યાન આપો.
clean set. add a little weight or two more reps next time.|बढ़िया सेट। अगली बार थोड़ा वज़न या दो रेप बढ़ाएं।|સરસ સેટ. આગલી વખતે થોડું વજન કે બે રેપ વધારો.
keep the same pace and range.|यही रफ़्तार और रेंज बनाए रखें।|આ જ ગતિ અને રેન્જ જાળવી રાખો.
weight you used|आपने कितना वज़न लिया|તમે કેટલું વજન લીધું
# kg moved|कुल $1 किलो उठाया|કુલ $1 કિલો ઉપાડ્યું
# t moved|कुल $1 टन उठाया|કુલ $1 ટન ઉપાડ્યું
about # kg for one rep|एक रेप में करीब $1 किलो|એક રેપમાં આશરે $1 કિલો
adds weight moved and strength to your charts|इससे चार्ट में उठाया वज़न और ताकत जुड़ती है|આનાથી ચાર્ટમાં ઉપાડેલું વજન અને તાકાત ઉમેરાય છે
what the score is made of|स्कोर कैसे बनता है|સ્કોર કેવી રીતે બને છે
full movement, steady pace, still body.|पूरी मूवमेंट, एक सी रफ़्तार, स्थिर शरीर।|પૂરી મૂવમેન્ટ, એકસરખી ગતિ, સ્થિર શરીર.
range|रेंज|રેન્જ
tempo|टेम्पो|ટેમ્પો
steadiness|स्थिरता|સ્થિરતા
movement|मूवमेंट|મૂવમેન્ટ
left and right match|बाएं-दाएं का मेल|ડાબા-જમણાનો મેળ
torso movement|धड़ का हिलना|ધડનું હલવું
each rep|हर रेप|દરેક રેપ
range of each rep|हर रेप की रेंज|દરેક રેપની રેન્જ
degrees your joint moved. the line is your deepest rep.|जोड़ कितने डिग्री हिला। लाइन आपका सबसे गहरा रेप है।|સાંધો કેટલા ડિગ્રી હલ્યો. લાઇન તમારો સૌથી ઊંડો રેપ છે.
tempo of each rep|हर रेप का टेम्पो|દરેક રેપનો ટેમ્પો
lowering slower than lifting builds more control.|नीचे लाना ऊपर उठाने से धीमा हो, तो कंट्रोल बढ़ता है।|નીચે લાવવું ઉપર ઉઠાવવા કરતાં ધીમું હોય તો કંટ્રોલ વધે છે.
your {} so far|अब तक आपका $1|અત્યાર સુધીનું તમારું $1
form score|फॉर्म स्कोर|ફોર્મ સ્કોર
{}: form #, # reps|$1: फॉर्म $2, $3 रेप|$1: ફોર્મ $2, $3 રેપ
muscles this set trained|इस सेट ने किन मांसपेशियों पर काम किया|આ સેટે કયા સ્નાયુ પર કામ કર્યું
muscles trained by {}|$1 से ट्रेन होने वाली मांसपेशियां|$1 થી ટ્રેન થતા સ્નાયુ
helps|मदद|મદદ
next set|अगला सेट|આગલો સેટ
did it get it right?|क्या ऐप ने सही पहचाना?|શું એપે સાચું ઓળખ્યું?
correct it here and your numbers stay true. the note helps us make it better.|यहां ठीक कर दें ताकि आपके नंबर सही रहें। आपका नोट हमें इसे बेहतर बनाने में मदद करता है।|અહીં સુધારી દો જેથી તમારા આંકડા સાચા રહે. તમારી નોંધ અમને આને સુધારવામાં મદદ કરે છે.
correct this set|यह सेट ठीक करें|આ સેટ સુધારો
copy a note for us|हमारे लिए नोट कॉपी करें|અમારા માટે નોંધ કૉપી કરો
delete this set|यह सेट मिटाएं|આ સેટ કાઢી નાખો
this set and its numbers are removed.|यह सेट और इसके नंबर मिट जाएंगे।|આ સેટ અને તેના આંકડા ભૂંસાઈ જશે.

finish your first set and your form, reps and training days build up here.|पहला सेट पूरा करें, फिर आपका फॉर्म, रेप और ट्रेनिंग के दिन यहां दिखेंगे।|પહેલો સેટ પૂરો કરો, પછી તમારું ફોર્મ, રેપ અને ટ્રેનિંગના દિવસ અહીં દેખાશે.
body|शरीर|શરીર
{}, best # kg|$1, सबसे ज़्यादा $2 किलो|$1, સૌથી વધુ $2 કિલો
{}, best # reps|$1, सबसे ज़्यादा $2 रेप|$1, સૌથી વધુ $2 રેપ
{}, best form #|$1, सबसे अच्छा फॉर्म $2|$1, શ્રેષ્ઠ ફોર્મ $2
all # exercises and how to do them|सभी $1 एक्सरसाइज़ और उन्हें करने का तरीका|બધી $1 કસરતો અને તે કરવાની રીત
body weight|शरीर का वज़न|શરીરનું વજન
only you see this.|यह सिर्फ़ आपको दिखता है।|આ ફક્ત તમને દેખાય છે.
add your weight now and again to see the line.|लाइन देखने के लिए बीच-बीच में अपना वज़न डालें।|લાઇન જોવા માટે સમયાંતરે તમારું વજન નાખો.
two training days are needed to draw this.|इसके लिए ट्रेनिंग के दो दिन चाहिए।|આ માટે ટ્રેનિંગના બે દિવસ જોઈએ.
sets for each muscle|हर मांसपेशी के सेट|દરેક સ્નાયુના સેટ
sets a week over the last # weeks. helping muscles count half.|पिछले $1 हफ़्तों में हर हफ़्ते के सेट। मदद करने वाली मांसपेशियां आधी गिनी जाती हैं।|છેલ્લાં $1 અઠવાડિયામાં દર અઠવાડિયાના સેટ. મદદ કરતા સ્નાયુ અડધા ગણાય છે.
muscles trained|ट्रेन हुई मांसपेशियां|ટ્રેન થયેલા સ્નાયુ
could use more work|इन पर और काम करें|આના પર વધુ કામ કરો
{}: under # sets a week|$1: हफ़्ते में $2 से कम सेट|$1: અઠવાડિયે $2 થી ઓછા સેટ
training days|ट्रेनिंग के दिन|ટ્રેનિંગના દિવસ
# week at goal|$1 हफ़्ता लक्ष्य पर|$1 અઠવાડિયું લક્ષ્ય પર
# weeks at goal|$1 हफ़्ते लक्ष्य पर|$1 અઠવાડિયાં લક્ષ્ય પર
form by day|दिन के हिसाब से फॉर्म|દિવસ પ્રમાણે ફોર્મ
# and up is great. touch the line for a day.|$1 से ऊपर बेहतरीन है। किसी दिन के लिए लाइन को छुएं।|$1 થી ઉપર શાનદાર છે. કોઈ દિવસ જોવા લાઇનને અડો.
what changed|क्या बदला|શું બદલાયું
{} form is up # points on the three weeks before|$1 का फॉर्म पिछले तीन हफ़्तों से $2 अंक बेहतर|$1 નું ફોર્મ અગાઉનાં ત્રણ અઠવાડિયાં કરતાં $2 પોઇન્ટ સારું
{} form is down # points on the three weeks before|$1 का फॉर्म पिछले तीन हफ़्तों से $2 अंक कम|$1 નું ફોર્મ અગાઉનાં ત્રણ અઠવાડિયાં કરતાં $2 પોઇન્ટ ઓછું
you move through #° more in {}|$2 में आपकी मूवमेंट $1° बढ़ी|$2 માં તમારી મૂવમેન્ટ $1° વધી
you move through #° less in {}|$2 में आपकी मूवमेंट $1° घटी|$2 માં તમારી મૂવમેન્ટ $1° ઘટી
{} went up # kg on average|$1 में वज़न औसतन $2 किलो बढ़ा|$1 માં વજન સરેરાશ $2 કિલો વધ્યું
your sides do not match in {}. one side moves #% less|$1 में दोनों तरफ़ बराबर नहीं। एक तरफ़ $2% कम हिलती है|$1 માં બંને બાજુ સરખી નથી. એક બાજુ $2% ઓછી હલે છે
reps each week|हर हफ़्ते के रेप|દર અઠવાડિયાના રેપ
weight moved each week|हर हफ़्ते उठाया वज़न|દર અઠવાડિયે ઉપાડેલું વજન
kilograms each week|हर हफ़्ते किलो|દર અઠવાડિયે કિલો
one square is one day.|एक खाना यानी एक दिन।|એક ખાનું એટલે એક દિવસ.
what the coach says most|कोच सबसे ज़्यादा क्या कहता है|કોચ સૌથી વધુ શું કહે છે
fix the top one first.|सबसे ऊपर वाला पहले सुधारें।|સૌથી ઉપરનું પહેલાં સુધારો.
personal bests|आपका सबसे अच्छा प्रदर्शन|તમારું શ્રેષ્ઠ પ્રદર્શન
range by exercise|एक्सरसाइज़ के हिसाब से रेंज|કસરત પ્રમાણે રેન્જ
how far the working joint moves, on average.|काम करने वाला जोड़ औसतन कितना हिलता है।|કામ કરતો સાંધો સરેરાશ કેટલો હલે છે.
all your sets|आपके सभी सेट|તમારા બધા સેટ
no sets yet. every set you do is kept here with its reps and form.|अभी कोई सेट नहीं। आपका हर सेट रेप और फॉर्म के साथ यहां रहेगा।|હજી કોઈ સેટ નથી. તમારો દરેક સેટ રેપ અને ફોર્મ સાથે અહીં રહેશે.

all|सभी|બધા
push|पुश|પુશ
pull|पुल|પુલ
legs|पैर|પગ
core|कोर|કોર
the camera knows these #. tap one to see how it is done.|कैमरा ये $1 एक्सरसाइज़ पहचानता है। तरीका देखने के लिए किसी पर टैप करें।|કૅમેરા આ $1 કસરતો ઓળખે છે. રીત જોવા માટે કોઈ પર ટેપ કરો.
how to do a {}|$1 कैसे करें|$1 કેવી રીતે કરવું
set up|तैयारी|તૈયારી
return|वापसी|પાછા
start {}|$1 शुरू करें|$1 શરૂ કરો
your best|आपका सबसे अच्छा|તમારું શ્રેષ્ઠ
reps in a set|एक सेट में रेप|એક સેટમાં રેપ
one rep, estimated|एक रेप, अनुमान|એક રેપ, અંદાજ
reps in all|कुल रेप|કુલ રેપ
watch for|इनका ध्यान रखें|આનું ધ્યાન રાખો
camera: {}.|कैमरा: $1।|કૅમેરા: $1.
{}: # kg for #|$1: $2 किलो, $3 रेप|$1: $2 કિલો, $3 રેપ
weight used|लिया गया वज़न|લીધેલું વજન
range of movement|मूवमेंट की रेंज|મૂવમેન્ટની રેન્જ
seconds a rep|हर रेप के सेकंड|દરેક રેપની સેકન્ડ
seconds for each rep|हर रेप के सेकंड|દરેક રેપની સેકન્ડ
form of each rep|हर रेप का फॉर्म|દરેક રેપનું ફોર્મ
degrees moved in each rep|हर रेप में डिग्री|દરેક રેપમાં ડિગ્રી
what the coach told you|कोच ने आपसे क्या कहा|કોચે તમને શું કહ્યું
muscles|मांसपेशियां|સ્નાયુ
recent sets|हाल के सेट|તાજેતરના સેટ

pull the bar to your upper chest|बार को छाती के ऊपरी हिस्से तक खींचें|બારને છાતીના ઉપરના ભાગ સુધી ખેંચો
let it rise slowly, arms long|धीरे-धीरे ऊपर जाने दें, हाथ लंबे|ધીમે ધીમે ઉપર જવા દો, હાથ લાંબા
sit tall with your thighs under the pad.|सीधे बैठें, जांघें पैड के नीचे।|સીધા બેસો, જાંઘ પેડની નીચે.
lead with your elbows|कोहनियों से शुरू करें|કોણીથી શરૂ કરો
chest up, no leaning back|छाती ऊपर, पीछे न झुकें|છાતી ઉપર, પાછળ ન ઝૂકો
two seconds on the way up|ऊपर जाते हुए दो सेकंड|ઉપર જતાં બે સેકન્ડ
from the side, phone at chest height|बगल से, फ़ोन छाती की ऊंचाई पर|બાજુથી, ફોન છાતીની ઊંચાઈએ
pull until your chin passes the bar|ठुड्डी बार के ऊपर आने तक खींचें|દાઢી બારની ઉપર આવે ત્યાં સુધી ખેંચો
lower until your arms are straight|हाथ सीधे होने तक नीचे आएं|હાથ સીધા થાય ત્યાં સુધી નીચે આવો
hang with your hands just wider than your shoulders.|कंधों से थोड़ी चौड़ी पकड़ से लटकें।|ખભા કરતાં થોડી પહોળી પકડથી લટકો.
no swinging|झूलें नहीं|ઝૂલો નહીં
chin over the bar|ठुड्डी बार के ऊपर|દાઢી બારની ઉપર
full hang at the bottom|नीचे पूरा लटकें|નીચે પૂરા લટકો
from the front or back, whole body in view|आगे या पीछे से, पूरा शरीर दिखे|આગળ કે પાછળથી, આખું શરીર દેખાય
drive the floor away|ज़मीन को पैरों से धकेलें|જમીનને પગથી ધકેલો
sit down until your thighs are level|जांघें ज़मीन के बराबर होने तक बैठें|જાંઘ જમીનને સમાંતર થાય ત્યાં સુધી બેસો
feet shoulder width, toes slightly out.|पैर कंधों जितने चौड़े, पंजे थोड़े बाहर।|પગ ખભા જેટલા પહોળા, પંજા થોડા બહાર.
hips back first|पहले कूल्हे पीछे|પહેલાં થાપા પાછળ
knees follow your toes|घुटने पंजों की दिशा में|ઘૂંટણ પંજાની દિશામાં
from the side, phone at hip height|बगल से, फ़ोन कमर की ऊंचाई पर|બાજુથી, ફોન કમરની ઊંચાઈએ
push the floor, stand tall|ज़मीन को धकेलें, सीधे खड़े हों|જમીનને ધકેલો, સીધા ઊભા થાઓ
hips back, bar close to your legs|कूल्हे पीछे, बार पैरों के पास|થાપા પાછળ, બાર પગની નજીક
bar over the middle of your feet, back flat.|बार पैरों के बीचों-बीच, पीठ सीधी।|બાર પગની વચ્ચોવચ, પીઠ સીધી.
back flat all the way|पूरे समय पीठ सीधी|આખો સમય પીઠ સીધી
bar touches your legs|बार पैरों को छूता रहे|બાર પગને અડતો રહે
finish tall, no leaning back|सीधे खड़े होकर खत्म करें, पीछे न झुकें|સીધા ઊભા રહીને પૂરું કરો, પાછળ ન ઝૂકો
squeeze your glutes to stand|ग्लूट्स कसकर खड़े हों|ગ્લુટ્સ કસીને ઊભા થાઓ
push your hips back, soft knees|कूल्हे पीछे ले जाएं, घुटने हल्के मुड़े|થાપા પાછળ લઈ જાઓ, ઘૂંટણ સહેજ વાળેલા
stand tall with the bar at your thighs.|सीधे खड़े हों, बार जांघों पर।|સીધા ઊભા રહો, બાર જાંઘ પાસે.
knees stay almost still|घुटने लगभग स्थिर रहें|ઘૂંટણ લગભગ સ્થિર રહે
feel the stretch behind your legs|पैरों के पीछे खिंचाव महसूस करें|પગની પાછળ ખેંચાણ અનુભવો
back flat|पीठ सीधी|પીઠ સીધી
press the floor away|ज़मीन को हाथों से धकेलें|જમીનને હાથથી ધકેલો
lower your chest under control|छाती को धीरे-धीरे नीचे लाएं|છાતીને ધીમે ધીમે નીચે લાવો
hands under your shoulders, body in one line.|हाथ कंधों के नीचे, शरीर एक सीध में।|હાથ ખભાની નીચે, શરીર એક લાઇનમાં.
hips level with your shoulders|कूल्हे कंधों के बराबर|થાપા ખભાની સમાન ઊંચાઈએ
chest close to the floor|छाती ज़मीन के पास|છાતી જમીનની નજીક
elbows not flared|कोहनियां ज़्यादा बाहर नहीं|કોણી બહુ બહાર નહીં
from the side, phone low on the floor|बगल से, फ़ोन ज़मीन के पास|બાજુથી, ફોન જમીનની નજીક
press up and slightly back|ऊपर और थोड़ा पीछे धकेलें|ઉપર અને થોડું પાછળ ધકેલો
bring the bar to your chest|बार को छाती तक लाएं|બારને છાતી સુધી લાવો
eyes under the bar, feet flat.|आंखें बार के नीचे, पैर ज़मीन पर।|આંખો બારની નીચે, પગ જમીન પર.
touch the chest, no bounce|छाती को छुएं, उछालें नहीं|છાતીને અડો, ઉછાળો નહીં
wrists straight|कलाइयां सीधी|કાંડાં સીધાં
shoulder blades squeezed|कंधे पीछे कसे हुए|ખભા પાછળ કસેલા
from the side, phone at bench height|बगल से, फ़ोन बेंच की ऊंचाई पर|બાજુથી, ફોન બેન્ચની ઊંચાઈએ
press until your arms are straight|हाथ सीधे होने तक धकेलें|હાથ સીધા થાય ત્યાં સુધી ધકેલો
lower to ear height|कान की ऊंचाई तक नीचे लाएं|કાનની ઊંચાઈ સુધી નીચે લાવો
weights at your ears, ribs down.|वज़न कानों के पास, पसलियां नीचे।|વજન કાન પાસે, પાંસળી નીચે.
do not arch your back|पीठ पीछे न मोड़ें|પીઠ પાછળ ન વાળો
lock out at the top|ऊपर हाथ पूरे सीधे करें|ઉપર હાથ પૂરા સીધા કરો
even on both sides|दोनों तरफ़ बराबर|બંને બાજુ સરખું
from the front, upper body in view|सामने से, ऊपरी शरीर दिखे|સામેથી, શરીરનો ઉપરનો ભાગ દેખાય
lower for two seconds|दो सेकंड में नीचे लाएं|બે સેકન્ડમાં નીચે લાવો
stand tall, elbows by your sides.|सीधे खड़े हों, कोहनियां शरीर के पास।|સીધા ઊભા રહો, કોણી શરીરની પાસે.
elbows stay still|कोहनियां स्थिर रहें|કોણી સ્થિર રહે
arms straight at the bottom|नीचे हाथ सीधे|નીચે હાથ સીધા
from the side or at an angle|बगल से या तिरछे कोण से|બાજુથી અથવા ત્રાંસા ખૂણેથી
raise to shoulder height|कंधे की ऊंचाई तक उठाएं|ખભાની ઊંચાઈ સુધી ઉઠાવો
lower slowly, keep the tension|धीरे-धीरे नीचे लाएं, कसाव बनाए रखें|ધીમે ધીમે નીચે લાવો, કસાવ જાળવો
stand tall, soft elbows.|सीधे खड़े हों, कोहनियां हल्की मुड़ी।|સીધા ઊભા રહો, કોણી સહેજ વાળેલી.
stop at shoulder height|कंधे की ऊंचाई पर रुकें|ખભાની ઊંચાઈએ રોકાઓ
no shrugging|कंधे न उचकाएं|ખભા ન ઉછાળો
raise to eye height|आंखों की ऊंचाई तक उठाएं|આંખની ઊંચાઈ સુધી ઉઠાવો
lower slowly|धीरे-धीरे नीचे लाएं|ધીમે ધીમે નીચે લાવો
stand tall, arms long in front of you.|सीधे खड़े हों, हाथ सामने लंबे।|સીધા ઊભા રહો, હાથ આગળ લાંબા.
no leaning back|पीछे न झुकें|પાછળ ન ઝૂકો
stop at eye height|आंखों की ऊंचाई पर रुकें|આંખની ઊંચાઈએ રોકાઓ
slow on the way down|नीचे आते हुए धीमे|નીચે આવતાં ધીમે
from the side|बगल से|બાજુથી
straighten your arms fully|हाथ पूरे सीधे करें|હાથ પૂરા સીધા કરો
let the bar rise to chest height|बार को छाती की ऊंचाई तक आने दें|બારને છાતીની ઊંચાઈ સુધી આવવા દો
elbows pinned to your sides.|कोहनियां शरीर से सटी हुई।|કોણી શરીરને અડેલી.
only your forearms move|सिर्फ़ फोरआर्म हिलें|ફક્ત ફોરઆર્મ હલે
squeeze at the bottom|नीचे कसें|નીચે કસો
lean in slightly|थोड़ा आगे झुकें|થોડા આગળ ઝૂકો
lower until your elbows are square|कोहनियां 90° होने तक नीचे आएं|કોણી 90° થાય ત્યાં સુધી નીચે આવો
shoulders down, body tight.|कंधे नीचे, शरीर कसा हुआ।|ખભા નીચે, શરીર કસેલું.
elbows point back|कोहनियां पीछे की ओर|કોણી પાછળની તરફ
stop when elbows reach #°|कोहनियां $1° होने पर रुकें|કોણી $1° થાય ત્યારે રોકાઓ
from the side, whole body in view|बगल से, पूरा शरीर दिखे|બાજુથી, આખું શરીર દેખાય
back against the pad, knees at the edge.|पीठ पैड से लगी, घुटने किनारे पर।|પીઠ પેડને અડેલી, ઘૂંટણ કિનારી પર.
pause at the top|ऊपर थोड़ा रुकें|ઉપર થોડું રોકાઓ
hips stay down|कूल्हे नीचे रहें|થાપા નીચે રહે
slow return|धीमी वापसी|ધીમે પાછા
from the side, legs in view|बगल से, पैर दिखें|બાજુથી, પગ દેખાય
lift your legs to straight up|पैर सीधे ऊपर तक उठाएं|પગ સીધા ઉપર સુધી ઉઠાવો
lower without touching the floor|ज़मीन छुए बिना नीचे लाएं|જમીનને અડ્યા વિના નીચે લાવો
lie flat, lower back pressed down.|सीधे लेटें, निचली पीठ ज़मीन से लगी।|સીધા સૂઓ, નીચલી પીઠ જમીનને અડેલી.
lower back stays down|निचली पीठ ज़मीन पर रहे|નીચલી પીઠ જમીન પર રહે
legs straight|पैर सीधे|પગ સીધા
from the side, phone low|बगल से, फ़ोन नीचे|બાજુથી, ફોન નીચે
push through your heels|एड़ियों से धकेलें|એડીથી ધકેલો
lower until you almost sit|लगभग बैठने तक नीचे आएं|લગભગ બેસી જાઓ ત્યાં સુધી નીચે આવો
upper back on the bench, bar over your hips.|ऊपरी पीठ बेंच पर, बार कूल्हों के ऊपर।|ઉપરની પીઠ બેન્ચ પર, બાર થાપાની ઉપર.
chin tucked|ठुड्डी अंदर|દાઢી અંદર
shins upright at the top|ऊपर पहुंचने पर पिंडलियां सीधी|ઉપર પહોંચતાં પિંડી સીધી
squeeze for one second|एक सेकंड कसें|એક સેકન્ડ કસો
pull to your stomach|पेट तक खींचें|પેટ સુધી ખેંચો
let your arms go long|हाथ पूरे लंबे होने दें|હાથ પૂરા લાંબા થવા દો
hinge forward, back flat.|कमर से आगे झुकें, पीठ सीधी।|કમરથી આગળ ઝૂકો, પીઠ સીધી.
torso stays still|धड़ स्थिर रहे|ધડ સ્થિર રહે
elbows close to your body|कोहनियां शरीर के पास|કોણી શરીરની નજીક
squeeze your shoulder blades|कंधों को पीछे कसें|ખભાને પાછળ કસો
row to your hips|कूल्हों तक खींचें|થાપા સુધી ખેંચો
hinge forward with a flat back.|सीधी पीठ के साथ कमर से आगे झुकें।|સીધી પીઠ સાથે કમરથી આગળ ઝૂકો.
no jerking|झटका न दें|ઝટકો ન મારો
bring your hands together|दोनों हाथ पास लाएं|બંને હાથ નજીક લાવો
open until you feel the stretch|खिंचाव महसूस होने तक खोलें|ખેંચાણ અનુભવાય ત્યાં સુધી ખોલો
back flat on the pad, elbows soft.|पीठ पैड पर सीधी, कोहनियां हल्की मुड़ी।|પીઠ પેડ પર સીધી, કોણી સહેજ વાળેલી.
same bend in the elbows|कोहनियों का मोड़ एक जैसा|કોણીનો વળાંક એકસરખો
squeeze in the middle|बीच में कसें|વચ્ચે કસો
slow opening|धीरे-धीरे खोलें|ધીમે ધીમે ખોલો
from the front|सामने से|સામેથી
straighten your arms overhead|हाथ सिर के ऊपर सीधे करें|હાથ માથા ઉપર સીધા કરો
lower behind your head|सिर के पीछे नीचे लाएं|માથાની પાછળ નીચે લાવો
hold the weight overhead with both hands.|दोनों हाथों से वज़न सिर के ऊपर पकड़ें।|બંને હાથે વજન માથા ઉપર પકડો.
elbows point forward|कोहनियां आगे की ओर|કોણી આગળની તરફ
upper arms stay still|ऊपरी बाजू स्थिर रहें|ઉપરના હાથ સ્થિર રહે
ribs down|पसलियां नीचे|પાંસળી નીચે
stand back up tall|वापस सीधे खड़े हों|પાછા સીધા ઊભા થાઓ
bend sideways, not forward|बगल में झुकें, आगे नहीं|બાજુમાં વળો, આગળ નહીં
stand tall, weight by your side.|सीधे खड़े हों, वज़न बगल में।|સીધા ઊભા રહો, વજન બાજુમાં.
move only sideways|सिर्फ़ बगल में हिलें|ફક્ત બાજુમાં હલો
hips stay still|कूल्हे स्थिर रहें|થાપા સ્થિર રહે
slow both ways|दोनों तरफ़ धीमे|બંને તરફ ધીમે
turn your chest to the side|छाती को बगल में घुमाएं|છાતીને બાજુમાં ફેરવો
turn through the middle|बीच से होकर घूमें|વચ્ચેથી થઈને ફરો
lean back with your feet light on the floor.|पीछे झुकें, पैर ज़मीन पर हल्के।|પાછળ ઝૂકો, પગ જમીન પર હળવા.
turn your chest, not only your arms|सिर्फ़ हाथ नहीं, छाती भी घुमाएं|ફક્ત હાથ નહીં, છાતી પણ ફેરવો
back long|पीठ लंबी|પીઠ લાંબી
curl up, chest to your knees|ऊपर उठें, छाती घुटनों तक|ઉપર ઊઠો, છાતી ઘૂંટણ સુધી
roll down slowly|धीरे-धीरे नीचे जाएं|ધીમે ધીમે નીચે જાઓ
knees bent, feet flat.|घुटने मुड़े, पैर ज़मीन पर।|ઘૂંટણ વાળેલા, પગ જમીન પર.
do not pull your neck|गर्दन न खींचें|ગરદન ન ખેંચો
roll up, do not jerk|आराम से उठें, झटका नहीं|આરામથી ઊઠો, ઝટકો નહીં
jump out, hands over your head|कूदकर पैर खोलें, हाथ सिर के ऊपर|કૂદીને પગ ખોલો, હાથ માથા ઉપર
jump in, arms down|कूदकर पैर मिलाएं, हाथ नीचे|કૂદીને પગ ભેગા કરો, હાથ નીચે
stand tall with space on both sides.|सीधे खड़े हों, दोनों तरफ़ जगह रखें।|સીધા ઊભા રહો, બંને બાજુ જગ્યા રાખો.
hands meet at the top|ऊपर हाथ मिलें|ઉપર હાથ ભેગા થાય
land softly|हल्के से उतरें|હળવેથી ઊતરો
keep the rhythm|लय बनाए रखें|લય જાળવો
from the front, whole body in view|सामने से, पूरा शरीर दिखे|સામેથી, આખું શરીર દેખાય
hold one straight line|शरीर एक सीध में रोकें|શરીર એક સીધી લાઇનમાં રાખો
forearms on the floor, elbows under your shoulders.|फोरआर्म ज़मीन पर, कोहनियां कंधों के नीचे।|ફોરઆર્મ જમીન પર, કોણી ખભાની નીચે.
hips level|कूल्हे सीध में|થાપા સમાન ઊંચાઈએ
breathe|सांस लेते रहें|શ્વાસ લેતા રહો
look at the floor|ज़मीन की ओर देखें|જમીન તરફ જુઓ
`;
self.WORDS += `
make your clean reps count|आपके सही रेप, आपकी जीत|તમારા સાચા રેપ, તમારી જીત
the tournament is not in your plan yet. ask at the front desk and it opens here at once.|टूर्नामेंट अभी आपके प्लान में नहीं है। रिसेप्शन पर कहें, यहां तुरंत खुल जाएगा।|ટુર્નામેન્ટ હજી તમારા પ્લાનમાં નથી. રિસેપ્શન પર કહો, અહીં તરત ખૂલી જશે.
your gym has not opened a tournament yet.|आपके जिम ने अभी टूर्नामेंट शुरू नहीं किया है।|તમારા જિમે હજી ટુર્નામેન્ટ શરૂ કરી નથી.
a board for every exercise|हर एक्सरसाइज़ का अपना बोर्ड|દરેક કસરતનું પોતાનું બોર્ડ
your clean reps against everyone in your gym. form counts, not how heavy you lift.|आपके सही रेप, पूरे जिम के मुकाबले। फॉर्म गिना जाता है, वज़न नहीं।|તમારા સાચા રેપ, આખા જિમની સામે. ફોર્મ ગણાય છે, વજન નહીં.
top three every month|हर महीने के टॉप तीन|દર મહિનાના ટોપ ત્રણ
#, # and # season points, and # for everyone who trains # days.|$1, $2 और $3 सीज़न अंक, और $5 दिन ट्रेनिंग करने वाले सभी को $4।|$1, $2 અને $3 સીઝન પોઇન્ટ, અને $5 દિવસ ટ્રેનિંગ કરનાર બધાને $4.
year-end rewards|साल के अंत के इनाम|વર્ષના અંતના ઇનામ
chosen and given by your gym|आपका जिम चुनता और देता है|તમારું જિમ પસંદ કરે અને આપે છે
shaker bottle|शेकर बोतल|શેકર બોટલ
gym t-shirt|जिम टी-शर्ट|જિમ ટી-શર્ટ
#% off next year|अगले साल $1% छूट|આવતા વર્ષે $1% છૂટ
the month so far|अब तक का महीना|અત્યાર સુધીનો મહિનો
points through the month|महीने भर के अंक|મહિનાભરના પોઇન્ટ
closed, season points awarded, # on the board|बंद, सीज़न अंक दिए जा चुके, बोर्ड पर $1 मेंबर|બંધ, સીઝન પોઇન્ટ અપાઈ ગયા, બોર્ડ પર $1 મેમ્બર
your gym is paused in the app. contact us to turn it back on.|आपका जिम ऐप में रुका हुआ है। इसे फिर चालू कराने के लिए हमसे संपर्क करें।|તમારું જિમ એપમાં અટકાવેલું છે. તેને ફરી ચાલુ કરાવવા અમારો સંપર્ક કરો.
ask at the front desk.|फ्रंट डेस्क पर पूछें।|ફ્રન્ટ ડેસ્ક પર પૂછો.
no board yet|अभी कोई बोर्ड नहीं|હજી કોઈ બોર્ડ નથી
your gym has not picked this month’s exercises.|आपके जिम ने इस महीने की एक्सरसाइज़ नहीं चुनी है।|તમારા જિમે આ મહિનાની કસરતો પસંદ કરી નથી.
{}, # on the board|$1, बोर्ड पर $2 मेंबर|$1, બોર્ડ પર $2 મેમ્બર
closed, season points awarded|बंद, सीज़न अंक दिए जा चुके|બંધ, સીઝન પોઇન્ટ અપાઈ ગયા
closed, season points awarded.|बंद, सीज़न अंक दिए जा चुके।|બંધ, સીઝન પોઇન્ટ અપાઈ ગયા.
rewards|इनाम|ઇનામ
# of # points|$2 में से $1 अंक|$2 માંથી $1 પોઇન્ટ
# more points pass {}. that is # great rep.|$1 और अंक से आप $2 से आगे। यानी $3 बेहतरीन रेप।|$1 વધુ પોઇન્ટથી તમે $2 થી આગળ. એટલે કે $3 શાનદાર રેપ.
# more points pass {}. that is # great reps.|$1 और अंक से आप $2 से आगे। यानी $3 बेहतरीन रेप।|$1 વધુ પોઇન્ટથી તમે $2 થી આગળ. એટલે કે $3 શાનદાર રેપ.
you lead. keep adding clean reps.|आप सबसे आगे हैं। सही रेप करते रहें।|તમે સૌથી આગળ છો. સાચા રેપ કરતા રહો.
your first clean set puts you on the board.|पहला सही सेट आपको बोर्ड पर ले आएगा।|પહેલો સાચો સેટ તમને બોર્ડ પર લાવશે.
start a {} set|$1 का सेट शुरू करें|$1 નો સેટ શરૂ કરો
start a tournament set|टूर्नामेंट सेट शुरू करें|ટુર્નામેન્ટ સેટ શરૂ કરો
everyone|सभी मेंबर|બધા મેમ્બર
form #, # day|फॉर्म $1, $2 दिन|ફોર્મ $1, $2 દિવસ
form #, # days|फॉर्म $1, $2 दिन|ફોર્મ $1, $2 દિવસ
how points work|अंक कैसे मिलते हैं|પોઇન્ટ કેવી રીતે મળે છે
form # or more: # points a rep. # to #: # point|फॉर्म $1 या ज़्यादा: हर रेप पर $2 अंक। $3 से $4: $5 अंक|ફોર્મ $1 કે વધુ: દરેક રેપ પર $2 પોઇન્ટ. $3 થી $4: $5 પોઇન્ટ
up to # points a day in each exercise|हर एक्सरसाइज़ में दिन के $1 अंक तक|દરેક કસરતમાં દિવસના $1 પોઇન્ટ સુધી
your best # days of the month count|महीने के आपके सबसे अच्छे $1 दिन गिने जाते हैं|મહિનાના તમારા શ્રેષ્ઠ $1 દિવસ ગણાય છે
heavier weight earns nothing extra|ज़्यादा वज़न पर अलग से अंक नहीं|વધુ વજનના અલગ પોઇન્ટ નહીં
ties go to the better form|बराबरी पर बेहतर फॉर्म वाला आगे|સરખા હોય તો સારા ફોર્મવાળા આગળ
no points yet this month. the first clean set takes the lead.|इस महीने अभी कोई अंक नहीं। पहला सही सेट सबसे आगे होगा।|આ મહિને હજી કોઈ પોઇન્ટ નથી. પહેલો સાચો સેટ સૌથી આગળ હશે.
# to go|$1 बाकी|$1 બાકી
all rewards reached|सभी इनाम मिल गए|બધાં ઇનામ મળી ગયાં
next: {}|अगला: $1|આગળ: $1
a reward from your gym|आपके जिम से इनाम|તમારા જિમ તરફથી ઇનામ
see the front desk.|रिसेप्शन पर मिलें।|રિસેપ્શન પર મળો.
rewards in #|$1 के इनाम|$1 નાં ઇનામ
to be announced|जल्द बताया जाएगा|જલદી જણાવાશે
reached|मिल गया|મળી ગયું
points each month|हर महीने के अंक|દર મહિનાના પોઇન્ટ
season points each month|हर महीने के सीज़न अंक|દર મહિનાના સીઝન પોઇન્ટ
how you earned them|ये अंक कैसे मिले|આ પોઇન્ટ કેવી રીતે મળ્યા
#{} in {}|$3 में नंबर $1|$3 માં નંબર $1
trained # days or more|$1 या ज़्यादा दिन ट्रेनिंग की|$1 કે વધુ દિવસ ટ્રેનિંગ કરી
rewards are given by {}. points have no cash value. apple is not a sponsor of this tournament.|इनाम $1 देता है। अंकों के बदले नकद नहीं मिलता। Apple इस टूर्नामेंट का प्रायोजक नहीं है।|ઇનામ $1 આપે છે. પોઇન્ટના બદલે રોકડ મળતી નથી. Apple આ ટુર્નામેન્ટનું પ્રાયોજક નથી.

days trained|ट्रेनिंग के दिन|ટ્રેનિંગના દિવસ
since {}|$1 से|$1 થી
start today|आज शुरू करें|આજે શરૂ કરો
reps counted|गिने गए रेप|ગણેલા રેપ
best set|सबसे अच्छा सेट|શ્રેષ્ઠ સેટ
your plan|आपका प्लान|તમારો પ્લાન
plan|प्लान|પ્લાન
renews|रिन्यू|રિન્યૂ
weekly goal|हफ़्ते का लक्ष्य|અઠવાડિયાનું લક્ષ્ય
training days a week|हफ़्ते में ट्रेनिंग के दिन|અઠવાડિયામાં ટ્રેનિંગના દિવસ
coach|कोच|કોચ
voice|आवाज़|અવાજ
counts out loud and says what to fix.|ज़ोर से गिनता है और बताता है क्या सुधारना है।|મોટેથી ગણે છે અને શું સુધારવું તે કહે છે.
share my form with my gym|मेरा फॉर्म जिम को दिखाएं|મારું ફોર્મ જિમને બતાવો
your trainer then sees your form scores. never your weight, height or videos.|तब ट्रेनर आपके फॉर्म स्कोर देख सकेगा। वज़न, लंबाई या वीडियो कभी नहीं।|પછી ટ્રેનર તમારા ફોર્મ સ્કોર જોઈ શકશે. વજન, ઊંચાઈ કે વીડિયો ક્યારેય નહીં.
delete my training data|मेरा ट्रेनिंग डेटा मिटाएं|મારો ટ્રેનિંગ ડેટા કાઢી નાખો
this deletes every set, score and point you have. it cannot be undone.|आपके सभी सेट, स्कोर और अंक मिट जाएंगे। इसे वापस नहीं लाया जा सकता।|તમારા બધા સેટ, સ્કોર અને પોઇન્ટ ભૂંસાઈ જશે. તે પાછા લાવી શકાશે નહીં.

add member|मेंबर जोड़ें|મેમ્બર ઉમેરો
trained this week|इस हफ़्ते ट्रेनिंग की|આ અઠવાડિયે ટ્રેનિંગ કરી
#% of # members|$2 मेंबर में से $1%|$2 મેમ્બરમાંથી $1%
visits in # weeks|$1 हफ़्तों में विज़िट|$1 અઠવાડિયામાં વિઝિટ
in the tournament|टूर्नामेंट में|ટુર્નામેન્ટમાં
#% of members|$1% मेंबर|$1% મેમ્બર
app plans a month|ऐप प्लान, हर महीने|એપ પ્લાન, દર મહિને
# new member in # days|$2 दिन में $1 नया मेंबर|$2 દિવસમાં $1 નવો મેમ્બર
# new members in # days|$2 दिन में $1 नए मेंबर|$2 દિવસમાં $1 નવા મેમ્બર
members training each day|हर दिन ट्रेनिंग करने वाले मेंबर|દરરોજ ટ્રેનિંગ કરતા મેમ્બર
members who trained each day|हर दिन ट्रेनिंग करने वाले मेंबर|દરરોજ ટ્રેનિંગ કરતા મેમ્બર
# member so far today. weekends are lighter.|आज अब तक $1 मेंबर। शनिवार-रविवार को कम आते हैं।|આજે અત્યાર સુધી $1 મેમ્બર. શનિ-રવિમાં ઓછા આવે છે.
# members so far today. weekends are lighter.|आज अब तक $1 मेंबर। शनिवार-रविवार को कम आते हैं।|આજે અત્યાર સુધી $1 મેમ્બર. શનિ-રવિમાં ઓછા આવે છે.
# member|$1 मेंबर|$1 મેમ્બર
# members|$1 मेंबर|$1 મેમ્બર
needs a call|इन्हें कॉल करें|આમને કૉલ કરો
needs a call #|कॉल करें $1|કૉલ કરો $1
used to come, now does not. a message often brings them back.|पहले आते थे, अब नहीं आते। एक मैसेज अक्सर उन्हें वापस ले आता है।|પહેલાં આવતા હતા, હવે નથી આવતા. એક મેસેજ ઘણી વાર તેમને પાછા લાવે છે.
everyone is training as usual.|सभी पहले की तरह ट्रेनिंग कर रहे हैं।|બધા પહેલાંની જેમ ટ્રેનિંગ કરે છે.
all #|सभी $1|બધા $1
added # days ago, no training yet|$1 दिन पहले जोड़ा, अभी ट्रेनिंग नहीं की|$1 દિવસ પહેલાં ઉમેર્યા, હજી ટ્રેનિંગ નથી કરી
no training for # days|$1 दिन से ट्रेनिंग नहीं|$1 દિવસથી ટ્રેનિંગ નહીં
down from # to # visits in two weeks|दो हफ़्तों में विज़िट $1 से घटकर $2|બે અઠવાડિયામાં વિઝિટ $1 થી ઘટીને $2
a quick message or call may help.|एक मैसेज या कॉल से मदद मिल सकती है।|એક મેસેજ કે કૉલથી મદદ મળી શકે.
when your gym is busy|आपके जिम में भीड़ कब होती है|તમારા જિમમાં ભીડ ક્યારે હોય છે
busiest around # am. visits in the last # weeks.|सबसे ज़्यादा भीड़ $1 am के आसपास। पिछले $2 हफ़्तों की विज़िट।|સૌથી વધુ ભીડ $1 am આસપાસ. છેલ્લાં $2 અઠવાડિયાની વિઝિટ.
busiest around # pm. visits in the last # weeks.|सबसे ज़्यादा भीड़ $1 pm के आसपास। पिछले $2 हफ़्तों की विज़िट।|સૌથી વધુ ભીડ $1 pm આસપાસ. છેલ્લાં $2 અઠવાડિયાની વિઝિટ.
visits by weekday and hour|दिन और घंटे के हिसाब से विज़िट|દિવસ અને કલાક પ્રમાણે વિઝિટ
{} # am: # visit|$1 $2 am: $3 विज़िट|$1 $2 am: $3 વિઝિટ
{} # am: # visits|$1 $2 am: $3 विज़िट|$1 $2 am: $3 વિઝિટ
{} # pm: # visit|$1 $2 pm: $3 विज़िट|$1 $2 pm: $3 વિઝિટ
{} # pm: # visits|$1 $2 pm: $3 विज़िट|$1 $2 pm: $3 વિઝિટ
renewals|रिन्यूअल|રિન્યૂઅલ
₹# due in the next # days.|अगले $2 दिनों में ₹$1 मिलने हैं।|આગામી $2 દિવસમાં ₹$1 મળવાના છે.
nobody renews in the next two weeks.|अगले दो हफ़्तों में कोई रिन्यूअल नहीं।|આગામી બે અઠવાડિયામાં કોઈ રિન્યૂઅલ નથી.
what they train|मेंबर क्या ट्रेन करते हैं|મેમ્બર શું ટ્રેન કરે છે
sets in the last # weeks, the whole gym together.|पिछले $1 हफ़्तों के सेट, पूरा जिम मिलाकर।|છેલ્લાં $1 અઠવાડિયાના સેટ, આખું જિમ મળીને.
{} leads with #|$1 $2 अंक के साथ सबसे आगे|$1 $2 પોઇન્ટ સાથે સૌથી આગળ
no points yet|अभी कोई अंक नहीं|હજી કોઈ પોઇન્ટ નથી
# in|$1 शामिल|$1 સામેલ
see the winners|विजेता देखें|વિજેતા જુઓ
check the winners|विजेता जांचें|વિજેતા તપાસો
message on everyone’s today screen|सभी मेंबर की आज स्क्रीन पर मैसेज|બધા મેમ્બરની આજે સ્ક્રીન પર મેસેજ
new message|नया मैसेज|નવો મેસેજ
holiday hours, a new machine, a class|छुट्टी का समय, नई मशीन, कोई क्लास|રજાનો સમય, નવું મશીન, કોઈ ક્લાસ
post|पोस्ट करें|પોસ્ટ કરો
remove it|हटाएं|હટાવો
# of # places used|$2 में से $1 जगह भरी|$2 માંથી $1 જગ્યા ભરાઈ
download list|लिस्ट डाउनलोड|લિસ્ટ ડાઉનલોડ
find a member|मेंबर खोजें|મેમ્બર શોધો
sort by|क्रम|ક્રમ
name|नाम|નામ
last training|पिछली ट्रेनिंग|છેલ્લી ટ્રેનિંગ
days this month|इस महीने के दिन|આ મહિનાના દિવસ
renewal|रिन्यूअल|રિન્યૂઅલ
tournament #|टूर्नामेंट $1|ટુર્નામેન્ટ $1
trainer #|ट्रेनर $1|ટ્રેનર $1
renews soon #|जल्द रिन्यू $1|જલદી રિન્યૂ $1
new #|नए $1|નવા $1
last # days|पिछले $1 दिन|છેલ્લા $1 દિવસ
trained on # of the last # days|पिछले $2 में से $1 दिन ट्रेनिंग|છેલ્લા $2 માંથી $1 દિવસ ટ્રેનિંગ
trained {}|पिछली ट्रेनिंग: $1|છેલ્લી ટ્રેનિંગ: $1
signed in, no sets yet|साइन इन किया, अभी कोई सेट नहीं|સાઇન ઇન કર્યું, હજી કોઈ સેટ નથી
has not signed in yet|अभी साइन इन नहीं किया|હજી સાઇન ઇન નથી કર્યું
nobody matches.|कोई मेंबर नहीं मिला।|કોઈ મેમ્બર મળ્યો નહીં.
camera coach, form and progress|कैमरा कोच, फॉर्म और प्रगति|કૅમેરા કોચ, ફોર્મ અને પ્રગતિ
everything in trainer, plus the monthly board|ट्रेनर की हर चीज़, साथ में महीने का बोर्ड|ટ્રેનરનું બધું, સાથે મહિનાનું બોર્ડ
your gym’s tournament is switched off|आपके जिम का टूर्नामेंट बंद है|તમારા જિમની ટુર્નામેન્ટ બંધ છે
{} is added|$1 जुड़ गए|$1 ઉમેરાઈ ગયા
{} can sign in now|$1 अब साइन इन कर सकते हैं|$1 હવે સાઇન ઇન કરી શકે છે
copy the login|लॉगिन कॉपी करें|લૉગિન કૉપી કરો
in the finished app they get this as an email invite and choose their own password.|पूरी ऐप में उन्हें ईमेल से न्योता मिलेगा और वे अपना पासवर्ड खुद चुनेंगे।|પૂરી એપમાં તેમને ઇમેઇલથી આમંત્રણ મળશે અને તેઓ પોતાનો પાસવર્ડ જાતે પસંદ કરશે.
add another|एक और जोड़ें|બીજો ઉમેરો
see all members|सभी मेंबर देखें|બધા મેમ્બર જુઓ
add a member|मेंबर जोड़ें|મેમ્બર ઉમેરો
their email decides what opens. # places left in your plan.|उनके ईमेल से तय होता है कि क्या खुलेगा। आपके प्लान में $1 जगह बाकी।|તેમના ઇમેઇલથી નક્કી થાય છે કે શું ખૂલશે. તમારા પ્લાનમાં $1 જગ્યા બાકી.
plan, a month|प्लान, हर महीने|પ્લાન, દર મહિને
they pay you at your desk, not inside the app. you can change the plan any time.|वे आपके रिसेप्शन पर पैसे देते हैं, ऐप में नहीं। प्लान कभी भी बदल सकते हैं।|તેઓ તમારા રિસેપ્શન પર પૈસા આપે છે, એપમાં નહીં. પ્લાન ગમે ત્યારે બદલી શકાય.
enter the member’s name.|मेंबर का नाम डालें।|મેમ્બરનું નામ નાખો.
enter the member’s full email address.|मेंबर का पूरा ईमेल डालें।|મેમ્બરનો પૂરો ઇમેઇલ નાખો.
this email already has a login. use another one.|इस ईमेल का लॉगिन पहले से है। दूसरा ईमेल डालें।|આ ઇમેઇલનું લૉગિન પહેલેથી છે. બીજો ઇમેઇલ નાખો.
your {} plan holds # members. move up a plan to add more.|आपके $1 प्लान में $2 मेंबर की जगह है। और जोड़ने के लिए बड़ा प्लान लें।|તમારા $1 પ્લાનમાં $2 મેમ્બરની જગ્યા છે. વધુ ઉમેરવા મોટો પ્લાન લો.
the old password no longer works.|पुराना पासवर्ड अब काम नहीं करेगा।|જૂનો પાસવર્ડ હવે કામ નહીં કરે.
days in {}|$1 में दिन|$1 માં દિવસ
visits a week|हफ़्ते में विज़िट|અઠવાડિયે વિઝિટ
usual time|आने का समय|આવવાનો સમય
training days, # weeks|ट्रेनिंग के दिन, $1 हफ़्ते|ટ્રેનિંગના દિવસ, $1 અઠવાડિયાં
training days in the last # weeks|पिछले $1 हफ़्तों में ट्रेनिंग के दिन|છેલ્લાં $1 અઠવાડિયામાં ટ્રેનિંગના દિવસ
days each week|हर हफ़्ते के दिन|દર અઠવાડિયાના દિવસ
training days each week|हर हफ़्ते ट्रेनिंग के दिन|દર અઠવાડિયે ટ્રેનિંગના દિવસ
{} points|$1 के अंक|$1 ના પોઇન્ટ
none yet|अभी नहीं|હજી નહીં
# points, #{}|$1 अंक, नंबर $2|$1 પોઇન્ટ, નંબર $2
shared by {}|$1 ने शेयर किया|$1 એ શેર કર્યું
private to {}|सिर्फ़ $1 के लिए|ફક્ત $1 માટે
average over the last # sets. weight, height and videos stay private.|पिछले $1 सेट का औसत। वज़न, लंबाई और वीडियो निजी रहते हैं।|છેલ્લા $1 સેટની સરેરાશ. વજન, ઊંચાઈ અને વીડિયો ખાનગી રહે છે.
weight, height, form scores and videos. you see form only if they share it.|वज़न, लंबाई, फॉर्म स्कोर और वीडियो। फॉर्म तभी दिखेगा जब वे शेयर करें।|વજન, ઊંચાઈ, ફોર્મ સ્કોર અને વીડિયો. ફોર્મ ત્યારે જ દેખાશે જ્યારે તેઓ શેર કરે.
member since|मेंबर कब से|મેમ્બર ક્યારથી
renewed, add a month|रिन्यू हुआ, एक महीना जोड़ें|રિન્યૂ થયું, એક મહિનો ઉમેરો
access|एक्सेस|એક્સેસ
give a new password|नया पासवर्ड दें|નવો પાસવર્ડ આપો
remove access|एक्सेस हटाएं|એક્સેસ હટાવો
{} can no longer sign in, and their training data is deleted.|$1 अब साइन इन नहीं कर पाएंगे और उनका ट्रेनिंग डेटा मिट जाएगा।|$1 હવે સાઇન ઇન નહીં કરી શકે અને તેમનો ટ્રેનિંગ ડેટા ભૂંસાઈ જશે.

tournament is off|टूर्नामेंट बंद है|ટુર્નામેન્ટ બંધ છે
it is not part of your gym’s setup yet. contact us to switch it on.|यह अभी आपके जिम के सेटअप में नहीं है। चालू करने के लिए हमसे संपर्क करें।|આ હજી તમારા જિમના સેટઅપમાં નથી. ચાલુ કરવા અમારો સંપર્ક કરો.
close {}|$1 बंद करें|$1 બંધ કરો
members in|शामिल मेंबर|સામેલ મેમ્બર
scored this month|इस महीने अंक पाए|આ મહિને પોઇન્ટ મેળવ્યા
#% of them|इनमें से $1%|આમાંથી $1%
reps for points|अंक वाले रेप|પોઇન્ટવાળા રેપ
tournament plans a month|टूर्नामेंट प्लान, हर महीने|ટુર્નામેન્ટ પ્લાન, દર મહિને
the board|बोर्ड|બોર્ડ
# day, # reps|$1 दिन, $2 रेप|$1 દિવસ, $2 રેપ
# days, # reps|$1 दिन, $2 रेप|$1 દિવસ, $2 રેપ
exercises this month|इस महीने की एक्सरसाइज़|આ મહિનાની કસરતો
three or four at a time keeps the boards full.|एक बार में तीन-चार रखें, तो बोर्ड भरे रहते हैं।|એક સમયે ત્રણ-ચાર રાખો, તો બોર્ડ ભરેલાં રહે છે.
gift or discount you will give|आप जो गिफ्ट या छूट देंगे|તમે જે ગિફ્ટ કે છૂટ આપશો
you choose and pay for the rewards. points cannot be swapped for cash.|इनाम आप चुनते हैं और खर्च भी आपका। अंकों के बदले नकद नहीं।|ઇનામ તમે પસંદ કરો છો અને ખર્ચ પણ તમારો. પોઇન્ટના બદલે રોકડ નહીં.
likely to join|जो शामिल हो सकते हैं|જે જોડાઈ શકે છે
# training days this month|इस महीने $1 दिन ट्रेनिंग|આ મહિને $1 દિવસ ટ્રેનિંગ
nobody on the trainer plan has trained # days this month yet.|ट्रेनर प्लान वाले किसी मेंबर ने इस महीने अभी $1 दिन ट्रेनिंग नहीं की।|ટ્રેનર પ્લાનવાળા કોઈ મેમ્બરે આ મહિને હજી $1 દિવસ ટ્રેનિંગ કરી નથી.
regulars on the trainer plan. each one adds ₹# a month.|ट्रेनर प्लान के नियमित मेंबर। हर एक से महीने के ₹$1 बढ़ेंगे।|ટ્રેનર પ્લાનના નિયમિત મેમ્બર. દરેકથી મહિને ₹$1 વધશે.
{} is closed|$1 बंद हो गया|$1 બંધ થઈ ગયો
winners and the # members who trained # days or more have their season points.|विजेताओं और $2 या ज़्यादा दिन ट्रेनिंग करने वाले $1 मेंबर को सीज़न अंक मिल गए।|વિજેતાઓ અને $2 કે વધુ દિવસ ટ્રેનિંગ કરનાર $1 મેમ્બરને સીઝન પોઇન્ટ મળી ગયા.
# members trained # days or more and get # each.|$1 मेंबर ने $2 या ज़्यादा दिन ट्रेनिंग की, हर एक को $3 अंक।|$1 મેમ્બરે $2 કે વધુ દિવસ ટ્રેનિંગ કરી, દરેકને $3 પોઇન્ટ.
the month is still running.|महीना अभी चल रहा है।|મહિનો હજી ચાલે છે.
for this test you can close it now and undo it.|इस टेस्ट में आप इसे अभी बंद करके वापस खोल सकते हैं।|આ ટેસ્ટમાં તમે તેને હમણાં બંધ કરીને પાછો ખોલી શકો છો.
nobody has points yet.|अभी किसी के अंक नहीं हैं।|હજી કોઈના પોઇન્ટ નથી.
award season points|सीज़न अंक दें|સીઝન પોઇન્ટ આપો

your plan with us|हमारे साथ आपका प्लान|અમારી સાથે તમારો પ્લાન
starter|स्टार्टर|સ્ટાર્ટર
growth|ग्रोथ|ગ્રોથ
pro|प्रो|પ્રો
price|कीमत|કિંમત
₹# a month + gst|₹$1 हर महीने + GST|₹$1 દર મહિને + GST
next payment|अगला भुगतान|આગલી ચુકવણી
member places|मेंबर की जगह|મેમ્બરની જગ્યા
# of #|$2 में से $1|$2 માંથી $1
what members pay you|मेंबर आपको कितना देते हैं|મેમ્બર તમને કેટલું આપે છે
used for the money numbers on your screens. they pay at your desk.|आपकी स्क्रीन पर कमाई के आंकड़ों के लिए। वे रिसेप्शन पर पैसे देते हैं।|તમારી સ્ક્રીન પરની કમાણીના આંકડા માટે. તેઓ રિસેપ્શન પર પૈસા આપે છે.
trainer, a month|ट्रेनर, हर महीने|ટ્રેનર, દર મહિને
tournament, a month|टूर्नामेंट, हर महीने|ટુર્નામેન્ટ, દર મહિને
what you can see|आप क्या देख सकते हैं|તમે શું જોઈ શકો છો
names, emails, plans|नाम, ईमेल, प्लान|નામ, ઇમેઇલ, પ્લાન
form scores|फॉर्म स्कोर|ફોર્મ સ્કોર
if they share them|अगर वे शेयर करें|જો તેઓ શેર કરે
weight, height, videos|वज़न, लंबाई, वीडियो|વજન, ઊંચાઈ, વીડિયો
can open|क्या खोल सकते हैं|શું ખોલી શકો
gyms, plans, counts|जिम, प्लान, गिनती|જિમ, પ્લાન, ગણતરી
cannot open|क्या नहीं खोल सकते|શું ન ખોલી શકો
any member’s data|किसी मेंबर का डेटा|કોઈ પણ મેમ્બરનો ડેટા
signed in on this device|इस डिवाइस पर साइन इन|આ ડિવાઇસ પર સાઇન ઇન

active|चालू|ચાલુ
trial|ट्रायल|ટ્રાયલ
paused|रुका हुआ|અટકાવેલું
your platform|आपका प्लेटफ़ॉर्म|તમારું પ્લેટફોર્મ
add a gym|जिम जोड़ें|જિમ ઉમેરો
a month, before gst|हर महीने, GST से पहले|દર મહિને, GST પહેલાં
₹# a year at this rate|इस हिसाब से साल के ₹$1|આ હિસાબે વર્ષે ₹$1
paying gyms|पैसे देने वाले जिम|પૈસા આપતાં જિમ
# trial, # paused|$1 ट्रायल, $2 रुके हुए|$1 ટ્રાયલ, $2 અટકાવેલાં
# trials, # paused|$1 ट्रायल, $2 रुके हुए|$1 ટ્રાયલ, $2 અટકાવેલાં
members with access|एक्सेस वाले मेंबर|એક્સેસવાળા મેમ્બર
# a gym|हर जिम में $1|દરેક જિમમાં $1
monthly income|हर महीने की कमाई|દર મહિનાની કમાણી
plan prices of paying gyms.|पैसे देने वाले जिम के प्लान की कीमत।|પૈસા આપતાં જિમના પ્લાનની કિંમત.
members training each week|हर हफ़्ते ट्रेनिंग करने वाले मेंबर|દર અઠવાડિયે ટ્રેનિંગ કરતા મેમ્બર
look at these|इन पर ध्यान दें|આના પર ધ્યાન આપો
falling use, or close to a full plan.|इस्तेमाल घट रहा है, या प्लान लगभग भर गया है।|વપરાશ ઘટે છે, અથવા પ્લાન લગભગ ભરાઈ ગયો છે.
#% of its places are full|$1% जगह भर चुकी है|$1% જગ્યા ભરાઈ ગઈ છે
# fewer members training than a month ago|एक महीने पहले से $1 कम मेंबर ट्रेनिंग कर रहे हैं|એક મહિના પહેલાં કરતાં $1 ઓછા મેમ્બર ટ્રેનિંગ કરે છે
only #% trained this week|इस हफ़्ते सिर्फ़ $1% ने ट्रेनिंग की|આ અઠવાડિયે ફક્ત $1% એ ટ્રેનિંગ કરી
all gyms look healthy.|सभी जिम अच्छे चल रहे हैं।|બધાં જિમ સારાં ચાલે છે.
payments and trials|भुगतान और ट्रायल|ચુકવણી અને ટ્રાયલ
trial ends|ट्रायल खत्म|ટ્રાયલ પૂરો
share of members training|ट्रेनिंग करने वाले मेंबर का हिस्सा|ટ્રેનિંગ કરતા મેમ્બરનો હિસ્સો
members who trained this week, by gym.|इस हफ़्ते ट्रेनिंग करने वाले मेंबर, जिम के हिसाब से।|આ અઠવાડિયે ટ્રેનિંગ કરનાર મેમ્બર, જિમ પ્રમાણે.
income by plan|प्लान के हिसाब से कमाई|પ્લાન પ્રમાણે કમાણી
# gym|$1 जिम|$1 જિમ
# gyms|$1 जिम|$1 જિમ
only gyms on this list work in the app. gym names here are samples.|ऐप में सिर्फ़ इस लिस्ट के जिम चलते हैं। यहां जिम के नाम नमूने हैं।|એપમાં ફક્ત આ લિસ્ટનાં જિમ ચાલે છે. અહીં જિમનાં નામ નમૂના છે.
find a gym or city|जिम या शहर खोजें|જિમ કે શહેર શોધો
active #|चालू $1|ચાલુ $1
trial #|ट्रायल $1|ટ્રાયલ $1
paused #|रुके हुए $1|અટકાવેલાં $1
training, # weeks|ट्रेनिंग, $1 हफ़्ते|ટ્રેનિંગ, $1 અઠવાડિયાં
a month|हर महीने|દર મહિને
status|स्थिति|સ્થિતિ
{}, since {}|$1, $2 से|$1, $2 થી
{}, customer since {}|$1, $2 से ग्राहक|$1, $2 થી ગ્રાહક
no gym matches.|कोई जिम नहीं मिला।|કોઈ જિમ મળ્યું નહીં.
up to # members|$1 मेंबर तक|$1 મેમ્બર સુધી
{} is live|$1 चालू हो गया|$1 ચાલુ થઈ ગયું
the owner|मालिक|માલિક
sign out and use this login to see the gym from the owner’s side.|मालिक की तरफ़ से जिम देखने के लिए साइन आउट करके यह लॉगिन डालें।|માલિકની બાજુથી જિમ જોવા માટે સાઇન આઉટ કરીને આ લૉગિન નાખો.
add another gym|एक और जिम जोड़ें|બીજું જિમ ઉમેરો
see all gyms|सभी जिम देखें|બધાં જિમ જુઓ
the owner gets a login and can then add their own members.|मालिक को लॉगिन मिलता है, फिर वे अपने मेंबर जोड़ सकते हैं।|માલિકને લૉગિન મળે છે, પછી તેઓ પોતાના મેમ્બર ઉમેરી શકે છે.
the gym|जिम|જિમ
gym name|जिम का नाम|જિમનું નામ
city|शहर|શહેર
owner’s name|मालिक का नाम|માલિકનું નામ
owner’s email|मालिक का ईमेल|માલિકનો ઇમેઇલ
plan, a month + gst|प्लान, हर महीने + GST|પ્લાન, દર મહિને + GST
the gym still chooses which members get it.|किन मेंबर को मिलेगा, यह जिम ही चुनता है।|કયા મેમ્બરને મળશે, તે જિમ જ પસંદ કરે છે.
start with a #-day trial|$1 दिन के ट्रायल से शुरू करें|$1 દિવસના ટ્રાયલથી શરૂ કરો
start with a trial|ट्रायल से शुरू करें|ટ્રાયલથી શરૂ કરો
first payment {}.|पहला भुगतान $1।|પહેલી ચુકવણી $1.
add gym|जिम जोड़ें|જિમ ઉમેરો
fill in the gym name and the owner’s name.|जिम का नाम और मालिक का नाम भरें।|જિમનું નામ અને માલિકનું નામ ભરો.
enter the owner’s full email address.|मालिक का पूरा ईमेल डालें।|માલિકનો પૂરો ઇમેઇલ નાખો.
nobody from this gym can sign in while it is paused. nothing is deleted.|जब तक यह रुका है, इस जिम से कोई साइन इन नहीं कर सकता। कुछ मिटाया नहीं गया है।|જ્યાં સુધી આ અટકાવેલું છે, આ જિમમાંથી કોઈ સાઇન ઇન નહીં કરી શકે. કંઈ ભૂંસાયું નથી.
#% of the plan|प्लान का $1%|પ્લાનના $1%
# more than a month ago|एक महीने पहले से $1 ज़्यादा|એક મહિના પહેલાં કરતાં $1 વધુ
# fewer than a month ago|एक महीने पहले से $1 कम|એક મહિના પહેલાં કરતાં $1 ઓછા
counts only. members’ names and numbers never appear here.|सिर्फ़ गिनती। मेंबर के नाम और आंकड़े यहां कभी नहीं दिखते।|ફક્ત ગણતરી. મેમ્બરનાં નામ અને આંકડા અહીં ક્યારેય દેખાતાં નથી.
owner|मालिक|માલિક
last signed in|पिछला साइन इन|છેલ્લું સાઇન ઇન
not yet|अभी नहीं|હજી નહીં
tournament members|टूर्नामेंट मेंबर|ટુર્નામેન્ટ મેમ્બર
give the owner a new password|मालिक को नया पासवर्ड दें|માલિકને નવો પાસવર્ડ આપો
switches|स्विच|સ્વિચ
off closes the board for members.|बंद करने पर मेंबर के लिए बोर्ड बंद हो जाता है।|બંધ કરતાં મેમ્બર માટે બોર્ડ બંધ થઈ જાય છે.
turn this gym back on|यह जिम फिर चालू करें|આ જિમ ફરી ચાલુ કરો
trial done, make it active|ट्रायल पूरा, चालू करें|ટ્રાયલ પૂરો, ચાલુ કરો
pause this gym|यह जिम रोकें|આ જિમ અટકાવો
the owner and every member of {} are signed out until you turn it back on.|$1 के मालिक और सभी मेंबर साइन आउट हो जाएंगे, जब तक आप इसे फिर चालू न करें।|$1 ના માલિક અને બધા મેમ્બર સાઇન આઉટ થઈ જશે, જ્યાં સુધી તમે તેને ફરી ચાલુ ન કરો.
`;
self.WORDS += `
mon #|सोम $1|સોમ $1
tue #|मंगल $1|મંગળ $1
wed #|बुध $1|બુધ $1
thu #|गुरु $1|ગુરુ $1
fri #|शुक्र $1|શુક્ર $1
sat #|शनि $1|શનિ $1
sun #|रवि $1|રવિ $1
now #|अभी $1|હમણાં $1
now #t|अभी $1 टन|હમણાં $1 ટન
#w #|$1 हफ़्ते $2|$1 અઠ. $2
#w #t|$1 हफ़्ते $2 टन|$1 અઠ. $2 ટન
#w: #|$1 हफ़्ते: $2|$1 અઠ.: $2
{} from # to #|$1: $2 से $3|$1: $2 થી $3
{} from #° to #°|$1: $2° से $3°|$1: $2° થી $3°
{} from # kg to # kg|$1: $2 किलो से $3 किलो|$1: $2 કિલો થી $3 કિલો
any side works, keep your whole body in view|कोई भी कोण चलेगा, पूरा शरीर दिखे|કોઈ પણ બાજુ ચાલશે, આખું શરીર દેખાય
front squat|फ्रंट स्क्वाट|ફ્રન્ટ સ્ક્વોટ
bar on the front of your shoulders, elbows high.|बार कंधों के आगे, कोहनियां ऊंची।|બાર ખભાની આગળ, કોણી ઊંચી.
drive up, elbows high|कोहनियां ऊंची रखकर उठें|કોણી ઊંચી રાખી ઊઠો
sit straight down|सीधे नीचे बैठें|સીધા નીચે બેસો
goblet squat|गॉब्लेट स्क्वाट|ગોબ્લેટ સ્ક્વોટ
hold one weight close to your chest.|एक वज़न छाती के पास पकड़ें।|એક વજન છાતી પાસે પકડો.
stand up tall|सीधे खड़े हों|સીધા ઊભા થાઓ
sit down between your knees|घुटनों के बीच नीचे बैठें|ઘૂંટણ વચ્ચે નીચે બેસો
sumo squat|सूमो स्क्वाट|સુમો સ્ક્વોટ
feet very wide, toes turned out.|पैर बहुत चौड़े, पंजे बाहर की ओर।|પગ ખૂબ પહોળા, પંજા બહાર તરફ.
push the floor away|ज़मीन को धकेलें|જમીનને ધકેલો
lower straight down|सीधे नीचे जाएं|સીધા નીચે જાઓ
jump squat|जंप स्क्वाट|જમ્પ સ્ક્વોટ
feet shoulder width, arms back.|पैर कंधों जितने चौड़े, हाथ पीछे।|પગ ખભા જેટલા પહોળા, હાથ પાછળ.
jump as high as you can|जितना हो सके ऊंचा कूदें|બને એટલું ઊંચું કૂદો
land and sit down|उतरें और नीचे बैठें|ઊતરો અને નીચે બેસો
overhead squat|ओवरहेड स्क्वाट|ઓવરહેડ સ્ક્વોટ
bar over your head, arms wide and straight.|बार सिर के ऊपर, हाथ चौड़े और सीधे।|બાર માથા ઉપર, હાથ પહોળા અને સીધા.
stand up, bar stays overhead|उठें, बार ऊपर ही रहे|ઊઠો, બાર ઉપર જ રહે
sit down under the bar|बार के नीचे बैठें|બારની નીચે બેસો
pistol squat|पिस्टल स्क्वाट|પિસ્ટલ સ્ક્વોટ
stand on one leg, the other out in front.|एक पैर पर खड़े हों, दूसरा आगे।|એક પગ પર ઊભા રહો, બીજો આગળ.
push through your heel|एड़ी से ज़ोर लगाएं|એડીથી જોર લગાવો
lower on one leg|एक पैर पर नीचे जाएं|એક પગ પર નીચે જાઓ
wall sit|वॉल सिट|વોલ સિટ
back flat on the wall, thighs level.|पीठ दीवार से लगी, जांघें सीध में।|પીઠ દીવાલને અડેલી, જાંઘ સીધી.
hold, thighs level|जांघें सीध में रोकें|જાંઘ સીધી રાખી રોકો
lunge|लंज|લંજ
stand tall, feet under your hips.|सीधे खड़े हों, पैर कूल्हों के नीचे।|સીધા ઊભા રહો, પગ થાપા નીચે.
push back up to standing|धकेलकर वापस खड़े हों|ધકેલીને પાછા ઊભા થાઓ
step and drop your back knee|कदम लें, पिछला घुटना नीचे|પગલું ભરો, પાછળનો ઘૂંટણ નીચે
side lunge|साइड लंज|સાઇડ લંજ
stand tall, hands at your chest.|सीधे खड़े हों, हाथ छाती पर।|સીધા ઊભા રહો, હાથ છાતી પાસે.
push back to the middle|वापस बीच में आएं|પાછા વચ્ચે આવો
step wide and sit to that side|चौड़ा कदम लें, उसी ओर बैठें|પહોળું પગલું ભરો, તે બાજુ બેસો
curtsy lunge|कर्ट्सी लंज|કર્ટસી લંજ
push back to standing|वापस खड़े हों|પાછા ઊભા થાઓ
step behind and across|पीछे से तिरछा कदम लें|પાછળથી ત્રાંસું પગલું ભરો
split squat|स्प्लिट स्क्वाट|સ્પ્લિટ સ્ક્વોટ
one foot behind you on a bench.|एक पैर पीछे बेंच पर।|એક પગ પાછળ બેન્ચ પર.
push through your front heel|अगली एड़ी से ज़ोर लगाएं|આગળની એડીથી જોર લગાવો
drop your back knee|पिछला घुटना नीचे लाएं|પાછળનો ઘૂંટણ નીચે લાવો
step-up|स्टेप-अप|સ્ટેપ-અપ
one whole foot on the box.|एक पूरा पैर बॉक्स पर।|એક આખો પગ બોક્સ પર.
stand up on the box|बॉक्स पर खड़े हों|બોક્સ પર ઊભા થાઓ
step down slowly|धीरे नीचे उतरें|ધીમે નીચે ઊતરો
box jump|बॉक्स जंप|બોક્સ જમ્પ
stand one step away from the box.|बॉक्स से एक कदम दूर खड़े हों।|બોક્સથી એક પગલું દૂર ઊભા રહો.
jump and land softly on top|कूदें, ऊपर हल्के से उतरें|કૂદો, ઉપર હળવેથી ઊતરો
step back down|वापस नीचे उतरें|પાછા નીચે ઊતરો
leg press|लेग प्रेस|લેગ પ્રેસ
back and hips flat on the pad.|पीठ और कूल्हे पैड पर सीधे।|પીઠ અને થાપા પેડ પર સીધા.
push the plate away|प्लेट को दूर धकेलें|પ્લેટને દૂર ધકેલો
bring your knees in slowly|घुटने धीरे-धीरे अंदर लाएं|ઘૂંટણ ધીમે ધીમે અંદર લાવો
lying leg curl|लाइंग लेग कर्ल|લાઇંગ લેગ કર્લ
lie face down, pad above your heels.|पेट के बल लेटें, पैड एड़ी के ऊपर।|ઊંધા સૂઓ, પેડ એડીની ઉપર.
pull your heels to your hips|एड़ियां कूल्हों की ओर खींचें|એડી થાપા તરફ ખેંચો
standing leg curl|स्टैंडिंग लेग कर्ल|સ્ટેન્ડિંગ લેગ કર્લ
hold something steady, stand tall.|किसी स्थिर चीज़ को पकड़कर सीधे खड़े हों।|સ્થિર વસ્તુ પકડી સીધા ઊભા રહો.
pull your heel to your hip|एड़ी कूल्हे की ओर खींचें|એડી થાપા તરફ ખેંચો
calf raise|काफ़ रेज़|કાફ રેઝ
rise onto your toes|पंजों पर उठें|પંજા પર ઊંચા થાઓ
lower your heels slowly|एड़ियां धीरे नीचे लाएं|એડી ધીમે નીચે લાવો
seated calf raise|सीटेड काफ़ रेज़|સીટેડ કાફ રેઝ
sit with the weight on your knees.|वज़न घुटनों पर रखकर बैठें।|વજન ઘૂંટણ પર રાખી બેસો.
lift your heels|एड़ियां उठाएं|એડી ઊંચી કરો
good morning|गुड मॉर्निंग|ગુડ મોર્નિંગ
bar on your upper back, soft knees.|बार ऊपरी पीठ पर, घुटने हल्के मुड़े।|બાર ઉપલી પીઠ પર, ઘૂંટણ સહેજ વાળેલા.
single leg deadlift|सिंगल लेग डेडलिफ्ट|સિંગલ લેગ ડેડલિફ્ટ
stand on one leg, soft knee.|एक पैर पर खड़े हों, घुटना हल्का मुड़ा।|એક પગ પર ઊભા રહો, ઘૂંટણ સહેજ વાળેલો.
tip forward, back leg up|आगे झुकें, पिछला पैर ऊपर|આગળ નમો, પાછળનો પગ ઊંચો
sumo deadlift|सूमो डेडलिफ्ट|સુમો ડેડલિફ્ટ
feet very wide, hands inside your knees.|पैर बहुत चौड़े, हाथ घुटनों के अंदर।|પગ ખૂબ પહોળા, હાથ ઘૂંટણની અંદર.
bar down close to your legs|बार पैरों के पास से नीचे|બાર પગની નજીકથી નીચે
kettlebell swing|केटलबेल स्विंग|કેટલબેલ સ્વિંગ
feet wide, both hands on the kettlebell.|पैर चौड़े, दोनों हाथ केटलबेल पर।|પગ પહોળા, બંને હાથ કેટલબેલ પર.
snap your hips forward|कूल्हे तेज़ी से आगे लाएं|થાપા ઝડપથી આગળ લાવો
let it swing between your legs|उसे पैरों के बीच जाने दें|તેને પગ વચ્ચે જવા દો
glute bridge|ग्लूट ब्रिज|ગ્લુટ બ્રિજ
lie on your back, knees bent, feet flat.|पीठ के बल लेटें, घुटने मुड़े, पैर ज़मीन पर।|ચત્તા સૂઓ, ઘૂંટણ વાળેલા, પગ જમીન પર.
lift your hips high|कूल्हे ऊंचे उठाएं|થાપા ઊંચા કરો
lower your hips slowly|कूल्हे धीरे नीचे लाएं|થાપા ધીમે નીચે લાવો
single leg glute bridge|सिंगल लेग ग्लूट ब्रिज|સિંગલ લેગ ગ્લુટ બ્રિજ
lie on your back, one leg straight.|पीठ के बल लेटें, एक पैर सीधा।|ચત્તા સૂઓ, એક પગ સીધો.
donkey kick|डॉन्की किक|ડોન્કી કિક
on your hands and knees, back flat.|हाथ और घुटनों पर, पीठ सीधी।|હાથ અને ઘૂંટણ પર, પીઠ સીધી.
push one heel to the ceiling|एक एड़ी छत की ओर धकेलें|એક એડી છત તરફ ધકેલો
bring your knee back down|घुटना वापस नीचे लाएं|ઘૂંટણ પાછો નીચે લાવો
fire hydrant|फ़ायर हाइड्रेंट|ફાયર હાઇડ્રન્ટ
lift your knee out to the side|घुटना बगल में उठाएं|ઘૂંટણ બાજુમાં ઊંચો કરો
standing kickback|स्टैंडिंग किकबैक|સ્ટેન્ડિંગ કિકબેક
hold something steady, lean in a little.|किसी स्थिर चीज़ को पकड़ें, थोड़ा झुकें।|સ્થિર વસ્તુ પકડો, થોડા નમો.
push your leg straight back|पैर सीधा पीछे धकेलें|પગ સીધો પાછળ ધકેલો
bring it back slowly|धीरे वापस लाएं|ધીમે પાછો લાવો
standing side leg raise|स्टैंडिंग साइड लेग रेज़|સ્ટેન્ડિંગ સાઇડ લેગ રેઝ
stand tall, hands on your hips.|सीधे खड़े हों, हाथ कमर पर।|સીધા ઊભા રહો, હાથ કમર પર.
lift one leg out to the side|एक पैर बगल में उठाएं|એક પગ બાજુમાં ઊંચો કરો
lower it slowly|इसे धीरे नीचे लाएं|તેને ધીમે નીચે લાવો
lying side leg raise|लाइंग साइड लेग रेज़|લાઇંગ સાઇડ લેગ રેઝ
lie on your side, legs straight.|करवट पर लेटें, पैर सीधे।|પડખે સૂઓ, પગ સીધા.
lift your top leg|ऊपर वाला पैर उठाएं|ઉપરનો પગ ઊંચો કરો
clamshell|क्लैमशेल|ક્લેમશેલ
lie on your side, knees bent, feet together.|करवट पर लेटें, घुटने मुड़े, पैर साथ।|પડખે સૂઓ, ઘૂંટણ વાળેલા, પગ સાથે.
open your top knee|ऊपर वाला घुटना खोलें|ઉપરનો ઘૂંટણ ખોલો
close it slowly|धीरे बंद करें|ધીમે બંધ કરો
hip abduction machine|हिप एबडक्शन मशीन|હિપ એબ્ડક્શન મશીન
sit tall, knees against the pads.|सीधे बैठें, घुटने पैड से लगे।|સીધા બેસો, ઘૂંટણ પેડને અડેલા.
push your knees apart|घुटने बाहर धकेलें|ઘૂંટણ બહાર ધકેલો
let them close slowly|धीरे पास आने दें|ધીમે પાસે આવવા દો
chin up|चिन-अप|ચિન-અપ
hang with your palms facing you.|हथेलियां अपनी ओर रखकर लटकें।|હથેળી તમારી તરફ રાખી લટકો.
inverted row|इनवर्टेड रो|ઇન્વર્ટેડ રો
hang under the bar, body in one line.|बार के नीचे लटकें, शरीर एक सीध में।|બારની નીચે લટકો, શરીર એક લીટીમાં.
pull your chest to the bar|छाती बार तक खींचें|છાતી બાર સુધી ખેંચો
seated cable row|सीटेड केबल रो|સીટેડ કેબલ રો
sit tall, knees a little bent.|सीधे बैठें, घुटने थोड़े मुड़े।|સીધા બેસો, ઘૂંટણ થોડા વાળેલા.
one-arm row|वन-आर्म रो|વન-આર્મ રો
one hand and knee on the bench, back flat.|एक हाथ और घुटना बेंच पर, पीठ सीधी।|એક હાથ અને ઘૂંટણ બેન્ચ પર, પીઠ સીધી.
pull the weight to your hip|वज़न कूल्हे की ओर खींचें|વજન થાપા તરફ ખેંચો
let your arm go long|हाथ लंबा होने दें|હાથ લાંબો થવા દો
straight-arm pulldown|स्ट्रेट-आर्म पुलडाउन|સ્ટ્રેટ-આર્મ પુલડાઉન
stand back from the cable, arms long.|केबल से पीछे खड़े हों, हाथ लंबे।|કેબલથી પાછળ ઊભા રહો, હાથ લાંબા.
sweep the bar to your thighs|बार को जांघों तक लाएं|બારને જાંઘ સુધી લાવો
let it rise slowly|धीरे ऊपर जाने दें|ધીમે ઉપર જવા દો
face pull|फ़ेस पुल|ફેસ પુલ
rope at face height, arms long.|रस्सी चेहरे की ऊंचाई पर, हाथ लंबे।|દોરડું ચહેરાની ઊંચાઈએ, હાથ લાંબા.
pull to your face, elbows wide|चेहरे तक खींचें, कोहनियां चौड़ी|ચહેરા સુધી ખેંચો, કોણી પહોળી
upright row|अपराइट रो|અપરાઇટ રો
stand tall, weight at your thighs.|सीधे खड़े हों, वज़न जांघों पर।|સીધા ઊભા રહો, વજન જાંઘ પાસે.
pull up, elbows lead|ऊपर खींचें, कोहनियां आगे|ઉપર ખેંચો, કોણી આગળ
shrug|श्रग|શ્રગ
stand tall, arms long.|सीधे खड़े हों, हाथ लंबे।|સીધા ઊભા રહો, હાથ લાંબા.
lift your shoulders to your ears|कंधे कानों तक उठाएं|ખભા કાન સુધી ઊંચા કરો
back extension|बैक एक्सटेंशन|બેક એક્સટેન્શન
hips on the pad, arms crossed.|कूल्हे पैड पर, हाथ बांधे।|થાપા પેડ પર, હાથ વાળેલા.
lift until your body is one line|शरीर एक सीध में आने तक उठें|શરીર એક લીટીમાં આવે ત્યાં સુધી ઊઠો
lower your chest slowly|छाती धीरे नीचे लाएं|છાતી ધીમે નીચે લાવો
superman|सुपरमैन|સુપરમેન
lie face down, arms out in front.|पेट के बल लेटें, हाथ आगे।|ઊંધા સૂઓ, હાથ આગળ.
lift your arms and legs|हाथ और पैर उठाएं|હાથ અને પગ ઊંચા કરો
dumbbell pullover|डंबल पुलओवर|ડમ્બેલ પુલઓવર
lie on the bench, weight over your chest.|बेंच पर लेटें, वज़न छाती के ऊपर।|બેન્ચ પર સૂઓ, વજન છાતી ઉપર.
bring the weight over your chest|वज़न छाती के ऊपर लाएं|વજન છાતી ઉપર લાવો
lower it behind your head|सिर के पीछे नीचे लाएं|માથા પાછળ નીચે લાવો
reverse fly|रिवर्स फ्लाई|રિવર્સ ફ્લાય
open your arms wide|हाथ चौड़े खोलें|હાથ પહોળા ખોલો
incline bench press|इनक्लाइन बेंच प्रेस|ઇન્ક્લાઇન બેન્ચ પ્રેસ
bench tilted up, feet flat.|बेंच ऊपर को झुकी, पैर ज़मीन पर।|બેન્ચ ઉપર તરફ નમેલી, પગ જમીન પર.
press straight up|सीधे ऊपर धकेलें|સીધું ઉપર ધકેલો
lower to your upper chest|ऊपरी छाती तक लाएं|ઉપલી છાતી સુધી લાવો
decline bench press|डिक्लाइन बेंच प्रेस|ડિક્લાઇન બેન્ચ પ્રેસ
feet hooked, head lower than your hips.|पैर अटके हुए, सिर कूल्हों से नीचे।|પગ ભરાવેલા, માથું થાપાથી નીચે.
lower to your lower chest|निचली छाती तक लाएं|નીચલી છાતી સુધી લાવો
dumbbell fly|डंबल फ्लाई|ડમ્બેલ ફ્લાય
lie on the bench, weights over your chest.|बेंच पर लेटें, वज़न छाती के ऊपर।|બેન્ચ પર સૂઓ, વજન છાતી ઉપર.
cable crossover|केबल क्रॉसओवर|કેબલ ક્રોસઓવર
stand between the cables, arms open.|केबल के बीच खड़े हों, हाथ खुले।|કેબલ વચ્ચે ઊભા રહો, હાથ ખુલ્લા.
chest press machine|चेस्ट प्रेस मशीन|ચેસ્ટ પ્રેસ મશીન
back flat, handles at chest height.|पीठ सीधी, हैंडल छाती की ऊंचाई पर।|પીઠ સીધી, હેન્ડલ છાતીની ઊંચાઈએ.
push the handles away|हैंडल दूर धकेलें|હેન્ડલ દૂર ધકેલો
let them come back slowly|धीरे वापस आने दें|ધીમે પાછા આવવા દો
pike push-up|पाइक पुश-अप|પાઇક પુશ-અપ
hips high, body like a tent.|कूल्हे ऊंचे, शरीर तंबू जैसा।|થાપા ઊંચા, શરીર તંબુ જેવું.
lower your head to the floor|सिर ज़मीन की ओर लाएं|માથું જમીન તરફ લાવો
knee push-up|नी पुश-अप|ની પુશ-અપ
knees on the floor, hands under your shoulders.|घुटने ज़मीन पर, हाथ कंधों के नीचे।|ઘૂંટણ જમીન પર, હાથ ખભા નીચે.
incline push-up|इनक्लाइन पुश-अप|ઇન્ક્લાઇન પુશ-અપ
hands on a bench, body in one line.|हाथ बेंच पर, शरीर एक सीध में।|હાથ બેન્ચ પર, શરીર એક લીટીમાં.
push the bench away|बेंच को दूर धकेलें|બેન્ચને દૂર ધકેલો
lower your chest to the bench|छाती बेंच तक लाएं|છાતી બેન્ચ સુધી લાવો
arnold press|अर्नोल्ड प्रेस|આર્નોલ્ડ પ્રેસ
weights in front of your chin, palms to you.|वज़न ठोड़ी के आगे, हथेलियां अपनी ओर।|વજન દાઢી આગળ, હથેળી તમારી તરફ.
turn your hands and press up|हाथ घुमाकर ऊपर धकेलें|હાથ ફેરવી ઉપર ધકેલો
turn back and lower|वापस घुमाकर नीचे लाएं|પાછા ફેરવી નીચે લાવો
arm circles|आर्म सर्कल|આર્મ સર્કલ
stand tall, arms out to the sides.|सीधे खड़े हों, हाथ बगल में फैले।|સીધા ઊભા રહો, હાથ બાજુમાં ફેલાવેલા.
draw circles with your hands|हाथों से गोले बनाएं|હાથથી ગોળ ફેરવો
preacher curl|प्रीचर कर्ल|પ્રીચર કર્લ
upper arms flat on the pad.|ऊपरी बांहें पैड पर सीधी।|ઉપલા હાથ પેડ પર સીધા.
concentration curl|कंसंट्रेशन कर्ल|કોન્સન્ટ્રેશન કર્લ
sit, elbow against your inner thigh.|बैठें, कोहनी जांघ के अंदर टिकी।|બેસો, કોણી જાંઘની અંદર ટેકવેલી.
tricep kickback|ट्राइसेप किकबैक|ટ્રાઇસેપ કિકબેક
hinge forward, elbows high at your sides.|आगे झुकें, कोहनियां बगल में ऊंची।|આગળ નમો, કોણી બાજુમાં ઊંચી.
straighten your arms back|हाथ पीछे सीधे करें|હાથ પાછળ સીધા કરો
bend slowly|धीरे मोड़ें|ધીમે વાળો
skull crusher|स्कल क्रशर|સ્કલ ક્રશર
lie on the bench, arms straight up.|बेंच पर लेटें, हाथ सीधे ऊपर।|બેન્ચ પર સૂઓ, હાથ સીધા ઉપર.
bend, bar towards your forehead|मोड़ें, बार माथे की ओर|વાળો, બાર કપાળ તરફ
bench dip|बेंच डिप|બેન્ચ ડિપ
hands on the bench behind you, legs out.|हाथ पीछे बेंच पर, पैर आगे।|હાથ પાછળ બેન્ચ પર, પગ આગળ.
close push-up|क्लोज़ पुश-अप|ક્લોઝ પુશ-અપ
hands together under your chest.|हाथ छाती के नीचे साथ में।|હાથ છાતી નીચે સાથે.
crunch|क्रंच|ક્રંચ
lie on your back, knees bent.|पीठ के बल लेटें, घुटने मुड़े।|ચત્તા સૂઓ, ઘૂંટણ વાળેલા.
lift your shoulders off the floor|कंधे ज़मीन से उठाएं|ખભા જમીનથી ઊંચા કરો
bicycle crunch|बाइसिकल क्रंच|બાઇસિકલ ક્રંચ
lie on your back, hands by your head.|पीठ के बल लेटें, हाथ सिर के पास।|ચત્તા સૂઓ, હાથ માથા પાસે.
elbow to the other knee|कोहनी दूसरे घुटने की ओर|કોણી બીજા ઘૂંટણ તરફ
switch sides|दूसरी ओर करें|બીજી બાજુ કરો
reverse crunch|रिवर्स क्रंच|રિવર્સ ક્રંચ
lie on your back, knees over your hips.|पीठ के बल लेटें, घुटने कूल्हों के ऊपर।|ચત્તા સૂઓ, ઘૂંટણ થાપા ઉપર.
curl your hips off the floor|कूल्हे ज़मीन से उठाएं|થાપા જમીનથી ઊંચા કરો
flutter kicks|फ्लटर किक|ફ્લટર કિક
lie on your back, legs just off the floor.|पीठ के बल लेटें, पैर ज़मीन से थोड़े ऊपर।|ચત્તા સૂઓ, પગ જમીનથી થોડા ઊંચા.
kick up and down, small and quick|छोटी, तेज़ किक ऊपर-नीचे करें|નાની, ઝડપી કિક ઉપર-નીચે કરો
v-up|वी-अप|વી-અપ
lie flat, arms behind your head.|सीधे लेटें, हाथ सिर के पीछे।|સીધા સૂઓ, હાથ માથા પાછળ.
lift your legs and chest together|पैर और छाती साथ उठाएं|પગ અને છાતી સાથે ઊંચા કરો
lower both slowly|दोनों धीरे नीचे लाएं|બંને ધીમે નીચે લાવો
toe touches|टो टच|ટો ટચ
lie on your back, legs straight up.|पीठ के बल लेटें, पैर सीधे ऊपर।|ચત્તા સૂઓ, પગ સીધા ઉપર.
reach for your toes|पंजों की ओर हाथ बढ़ाएं|પંજા તરફ હાથ લંબાવો
side plank|साइड प्लैंक|સાઇડ પ્લેન્ક
on one forearm, body in one line.|एक बांह के सहारे, शरीर एक सीध में।|એક હાથના ટેકે, શરીર એક લીટીમાં.
hold, hips high|कूल्हे ऊंचे रखकर रोकें|થાપા ઊંચા રાખી રોકો
mountain climber|माउंटेन क्लाइंबर|માઉન્ટેન ક્લાઇમ્બર
top of a push-up, hands under your shoulders.|पुश-अप की ऊपरी स्थिति, हाथ कंधों के नीचे।|પુશ-અપની ઉપલી સ્થિતિ, હાથ ખભા નીચે.
drive one knee to your chest|एक घुटना छाती की ओर लाएं|એક ઘૂંટણ છાતી તરફ લાવો
switch legs fast|जल्दी पैर बदलें|ઝડપથી પગ બદલો
dead bug|डेड बग|ડેડ બગ
lie on your back, arms and knees up.|पीठ के बल लेटें, हाथ और घुटने ऊपर।|ચત્તા સૂઓ, હાથ અને ઘૂંટણ ઉપર.
reach one arm and the other leg away|एक हाथ और दूसरा पैर दूर ले जाएं|એક હાથ અને બીજો પગ દૂર લઈ જાઓ
come back to the middle|वापस बीच में आएं|પાછા વચ્ચે આવો
bird dog|बर्ड डॉग|બર્ડ ડોગ
reach one arm and the other leg out|एक हाथ और दूसरा पैर सीधा फैलाएं|એક હાથ અને બીજો પગ સીધો ફેલાવો
bring them back in|वापस अंदर लाएं|પાછા અંદર લાવો
hanging leg raise|हैंगिंग लेग रेज़|હેંગિંગ લેગ રેઝ
hang from the bar, legs together.|बार से लटकें, पैर साथ।|બારથી લટકો, પગ સાથે.
lift your legs level|पैर सीध में उठाएं|પગ સીધી લીટીમાં ઊંચા કરો
lower without swinging|बिना झूले नीचे लाएं|ઝૂલ્યા વગર નીચે લાવો
hanging knee raise|हैंगिंग नी रेज़|હેંગિંગ ની રેઝ
lift your knees to your chest|घुटने छाती तक उठाएं|ઘૂંટણ છાતી સુધી ઊંચા કરો
ab wheel rollout|एब व्हील रोलआउट|એબ વ્હીલ રોલઆઉટ
on your knees, wheel under your shoulders.|घुटनों पर, व्हील कंधों के नीचे।|ઘૂંટણ પર, વ્હીલ ખભા નીચે.
pull back with your stomach|पेट के बल से वापस खींचें|પેટના જોરે પાછા ખેંચો
roll out slowly|धीरे-धीरे आगे जाएं|ધીમે ધીમે આગળ જાઓ
cable crunch|केबल क्रंच|કેબલ ક્રંચ
kneel, rope beside your head.|घुटनों पर, रस्सी सिर के पास।|ઘૂંટણ પર, દોરડું માથા પાસે.
curl your elbows to your knees|कोहनियां घुटनों की ओर लाएं|કોણી ઘૂંટણ તરફ લાવો
rise slowly|धीरे ऊपर आएं|ધીમે ઉપર આવો
wood chop|वुड चॉप|વુડ ચોપ
stand wide, both hands high on one side.|पैर चौड़े, दोनों हाथ एक ओर ऊंचे।|પગ પહોળા, બંને હાથ એક બાજુ ઊંચા.
pull down across your body|शरीर के आगे से तिरछा नीचे खींचें|શરીર આગળથી ત્રાંસું નીચે ખેંચો
go back up slowly|धीरे ऊपर लौटें|ધીમે ઉપર પાછા જાઓ
heel taps|हील टैप|હીલ ટેપ
lie on your back, shoulders a little up.|पीठ के बल लेटें, कंधे थोड़े ऊपर।|ચત્તા સૂઓ, ખભા થોડા ઊંચા.
reach for one heel|एक एड़ी की ओर हाथ बढ़ाएं|એક એડી તરફ હાથ લંબાવો
reach for the other heel|दूसरी एड़ी की ओर हाथ बढ़ाएं|બીજી એડી તરફ હાથ લંબાવો
plank shoulder taps|प्लैंक शोल्डर टैप|પ્લેન્ક શોલ્ડર ટેપ
top of a push-up, feet wide.|पुश-अप की ऊपरी स्थिति, पैर चौड़े।|પુશ-અપની ઉપલી સ્થિતિ, પગ પહોળા.
touch the other shoulder|दूसरा कंधा छुएं|બીજો ખભો અડો
hand back to the floor|हाथ वापस ज़मीन पर|હાથ પાછો જમીન પર
plank jack|प्लैंक जैक|પ્લેન્ક જેક
top of a push-up, feet together.|पुश-अप की ऊपरी स्थिति, पैर साथ।|પુશ-અપની ઉપલી સ્થિતિ, પગ સાથે.
jump your feet wide|पैर चौड़े कूदें|પગ પહોળા કૂદો
jump your feet together|पैर साथ कूदें|પગ સાથે કૂદો
knee tuck|नी टक|ની ટક
sit back on your hands, legs out.|हाथों के सहारे पीछे झुकें, पैर आगे।|હાથના ટેકે પાછળ નમો, પગ આગળ.
pull your knees to your chest|घुटने छाती की ओर खींचें|ઘૂંટણ છાતી તરફ ખેંચો
stretch your legs out|पैर सीधे फैलाएं|પગ સીધા ફેલાવો
standing knee crunch|स्टैंडिंग नी क्रंच|સ્ટેન્ડિંગ ની ક્રંચ
stand tall, hands by your head.|सीधे खड़े हों, हाथ सिर के पास।|સીધા ઊભા રહો, હાથ માથા પાસે.
knee up to the other elbow|घुटना दूसरी कोहनी तक|ઘૂંટણ બીજી કોણી સુધી
foot back to the floor|पैर वापस ज़मीन पर|પગ પાછો જમીન પર
burpee|बर्पी|બર્પી
stand tall with space in front of you.|सीधे खड़े हों, आगे जगह रखें।|સીધા ઊભા રહો, આગળ જગ્યા રાખો.
jump up, hands over your head|ऊपर कूदें, हाथ सिर के ऊपर|ઉપર કૂદો, હાથ માથા ઉપર
hands down, feet back|हाथ नीचे, पैर पीछे|હાથ નીચે, પગ પાછળ
high knees|हाई नीज़|હાઇ નીઝ
stand tall, elbows bent.|सीधे खड़े हों, कोहनियां मुड़ी।|સીધા ઊભા રહો, કોણી વાળેલી.
knees up to your hips|घुटने कमर तक|ઘૂંટણ કમર સુધી
butt kicks|बट किक्स|બટ કિક્સ
heels up to your hips|एड़ियां कूल्हों तक|એડી થાપા સુધી
jump rope|रस्सी कूद|દોરડા કૂદ
elbows close, turn from your wrists.|कोहनियां पास, कलाई से घुमाएं।|કોણી નજીક, કાંડાથી ફેરવો.
small jumps on your toes|पंजों पर छोटी कूद|પંજા પર નાના કૂદકા
battle ropes|बैटल रोप्स|બેટલ રોપ્સ
sit back a little, one rope in each hand.|थोड़ा नीचे बैठें, हर हाथ में एक रस्सी।|થોડા નીચે બેસો, દરેક હાથમાં એક દોરડું.
whip the ropes up and down|रस्सियां ऊपर-नीचे झटकें|દોરડાં ઉપર-નીચે ઝાટકો
thruster|थ्रस्टर|થ્રસ્ટર
weight at your shoulders, feet shoulder width.|वज़न कंधों पर, पैर कंधों जितने चौड़े।|વજન ખભા પર, પગ ખભા જેટલા પહોળા.
stand up and press overhead|उठें और सिर के ऊपर धकेलें|ઊઠો અને માથા ઉપર ધકેલો
back to your shoulders, sit down|वापस कंधों पर, नीचे बैठें|પાછું ખભા પર, નીચે બેસો
power clean|पावर क्लीन|પાવર ક્લીન
pull and catch at your shoulders|खींचें और कंधों पर थामें|ખેંચો અને ખભા પર ઝીલો
bar back to the floor|बार वापस ज़मीन पर|બાર પાછો જમીન પર
snatch|स्नैच|સ્નેચ
hands wide on the bar, back flat.|बार पर हाथ चौड़े, पीठ सीधी।|બાર પર હાથ પહોળા, પીઠ સીધી.
pull and catch over your head|खींचें और सिर के ऊपर थामें|ખેંચો અને માથા ઉપર ઝીલો
ball slam|बॉल स्लैम|બોલ સ્લેમ
ball over your head, feet wide.|गेंद सिर के ऊपर, पैर चौड़े।|બોલ માથા ઉપર, પગ પહોળા.
reach up tall|पूरा ऊपर उठें|પૂરા ઉપર ઊઠો
throw it down hard|ज़ोर से नीचे फेंकें|જોરથી નીચે ફેંકો
skater jump|स्केटर जंप|સ્કેટર જમ્પ
stand on one leg, knee bent.|एक पैर पर खड़े हों, घुटना मुड़ा।|એક પગ પર ઊભા રહો, ઘૂંટણ વાળેલો.
jump to the other side|दूसरी ओर कूदें|બીજી બાજુ કૂદો
land on one leg, sit back|एक पैर पर उतरें, पीछे बैठें|એક પગ પર ઊતરો, પાછળ બેસો
punches|पंच|પંચ
hands up at your chin, one foot forward.|हाथ ठोड़ी पर, एक पैर आगे।|હાથ દાઢી પાસે, એક પગ આગળ.
punch straight, turn your hips|सीधा पंच, कूल्हे घुमाएं|સીધો પંચ, થાપા ફેરવો
hand back to your chin|हाथ वापस ठोड़ी पर|હાથ પાછો દાઢી પાસે
running|दौड़|દોડ
stand tall, look ahead.|सीधे खड़े हों, सामने देखें।|સીધા ઊભા રહો, સામે જુઓ.
light, quick steps|हल्के, तेज़ कदम|હળવા, ઝડપી પગલાં
rowing machine|रोइंग मशीन|રોઇંગ મશીન
feet strapped in, arms long.|पैर पट्टे में, हाथ लंबे।|પગ પટ્ટામાં, હાથ લાંબા.
push your legs, then pull|पैरों से धकेलें, फिर खींचें|પગથી ધકેલો, પછી ખેંચો
arms first, then bend your knees|पहले हाथ, फिर घुटने मोड़ें|પહેલાં હાથ, પછી ઘૂંટણ વાળો
exercise bike|एक्सरसाइज़ बाइक|એક્સરસાઇઝ બાઇક
seat at hip height, back long.|सीट कमर की ऊंचाई पर, पीठ लंबी।|સીટ કમરની ઊંચાઈએ, પીઠ લાંબી.
push down, one leg at a time|एक-एक पैर से नीचे धकेलें|એક પછી એક પગથી નીચે ધકેલો
inchworm|इंचवर्म|ઇંચવર્મ
stand tall, legs straight.|सीधे खड़े हों, पैर सीधे।|સીધા ઊભા રહો, પગ સીધા.
walk your hands back and stand|हाथों से वापस चलें, खड़े हों|હાથથી પાછા ચાલો, ઊભા થાઓ
walk your hands out|हाथों से आगे चलें|હાથથી આગળ ચાલો
tuck jump|टक जंप|ટક જમ્પ
feet under your hips, arms back.|पैर कूल्हों के नीचे, हाथ पीछे।|પગ થાપા નીચે, હાથ પાછળ.
jump, knees to your chest|कूदें, घुटने छाती तक|કૂદો, ઘૂંટણ છાતી સુધી
search exercises|एक्सरसाइज़ खोजें|કસરત શોધો
no exercise with that name. try a shorter word.|इस नाम की कोई एक्सरसाइज़ नहीं। छोटा शब्द लिखें।|આ નામની કોઈ કસરત નથી. ટૂંકો શબ્દ લખો.
only me|सिर्फ़ मैं|ફક્ત હું
your picture and the count|आपकी तस्वीर और गिनती|તમારી તસવીર અને ગણતરી
clear|साफ़|સાફ
thin lines and one tip at a time|पतली रेखाएं और एक बार में एक सलाह|પાતળી રેખાઓ અને એક સમયે એક સલાહ
all numbers|सारे आंकड़े|બધા આંકડા
angles, graphs and scores on top|ऊपर कोण, ग्राफ़ और स्कोर|ઉપર ખૂણા, ગ્રાફ અને સ્કોર
view|दृश्य|દેખાવ
what to show while you train|ट्रेनिंग के दौरान क्या दिखे|કસરત દરમિયાન શું દેખાય
left and right together count as one rep.|बायां और दायां मिलकर एक रेप।|ડાબું અને જમણું મળીને એક રેપ.
the camera coach stopped. tap start camera to go on.|कैमरा कोच रुक गया। जारी रखने के लिए कैमरा शुरू करें दबाएं।|કૅમેરા કોચ અટકી ગયો. ચાલુ રાખવા કૅમેરા શરૂ કરો દબાવો.
the camera was closed. tap start camera to go on.|कैमरा बंद हो गया था। जारी रखने के लिए कैमरा शुरू करें दबाएं।|કૅમેરા બંધ થઈ ગયો હતો. ચાલુ રાખવા કૅમેરા શરૂ કરો દબાવો.
`;
