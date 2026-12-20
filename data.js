/* Shared Telugu cinema data for all games: 150 cards, the film list, photos and helpers. */
(function(){
const ROLES={
  hero:{label:'Hero',c:'#c8102e'},
  heroine:{label:'Heroine',c:'#c2185b'},
  comedian:{label:'Comedian',c:'#d98a00'},
  villain:{label:'Villain',c:'#1f3a3d'},
  director:{label:'Director',c:'#1d4ed8'},
  music:{label:'Music director',c:'#6d28d9'}
};
const PEOPLE_RAW=`
chiru|Chiranjeevi|hero
balayya|Balakrishna|hero
nag|Nagarjuna|hero
venky|Venkatesh|hero
pspk|Pawan Kalyan|hero
mahesh|Mahesh Babu|hero
ntr|Jr. NTR|hero
prabhas|Prabhas|hero
bunny|Allu Arjun|hero
charan|Ram Charan|hero
raviteja|Ravi Teja|hero
nani|Nani|hero
vijayd|Vijay Deverakonda|hero
ram|Ram Pothineni|hero
chay|Naga Chaitanya|hero
rana|Rana Daggubati|hero
nithiin|Nithiin|hero
gopichand|Gopichand|hero
sharwa|Sharwanand|hero
varun|Varun Tej|hero
sdt|Sai Dharam Tej|hero
shaurya|Naga Shaurya|hero
sesh|Adivi Sesh|hero
siddhu|Siddhu Jonnalagadda|hero
vishwak|Vishwak Sen|hero
sundeep|Sundeep Kishan|hero
nikhil|Nikhil Siddhartha|hero
akhil|Akhil Akkineni|hero
kalyanram|Kalyan Ram|hero
teja|Teja Sajja|hero
naveen|Naveen Polishetty|hero
satyadev|Satyadev|hero
naresh|Allari Naresh|hero
siddharth|Siddharth|hero
vaishnav|Vaishnav Tej|hero
rajtarun|Raj Tarun|hero
bellamkonda|Bellamkonda Sreenivas|hero
srikanth|Srikanth|hero
dulquer|Dulquer Salmaan|hero
sudheer|Sudheer Babu|hero
navdeep|Navdeep|hero
sreevishnu|Sree Vishnu|hero
sumanth|Sumanth|hero
varunsandesh|Varun Sandesh|hero
vishnu|Vishnu Manchu|hero
sushanth|Sushanth|hero
karthikeya|Kartikeya Gummakonda|hero
sam|Samantha|heroine
kajal|Kajal Aggarwal|heroine
anushka|Anushka Shetty|heroine
tamannaah|Tamannaah|heroine
shruti|Shruti Haasan|heroine
rashmika|Rashmika Mandanna|heroine
pooja|Pooja Hegde|heroine
keerthy|Keerthy Suresh|heroine
saipallavi|Sai Pallavi|heroine
rakul|Rakul Preet Singh|heroine
ileana|Ileana D'Cruz|heroine
trisha|Trisha|heroine
shriya|Shriya Saran|heroine
genelia|Genelia|heroine
hansika|Hansika Motwani|heroine
nayan|Nayanthara|heroine
nithya|Nithya Menen|heroine
sreeleela|Sreeleela|heroine
krithi|Krithi Shetty|heroine
mrunal|Mrunal Thakur|heroine
raashii|Raashii Khanna|heroine
anupama|Anupama Parameswaran|heroine
lavanya|Lavanya Tripathi|heroine
regina|Regina Cassandra|heroine
meenakshi|Meenakshi Chaudhary|heroine
mehreen|Mehreen Pirzada|heroine
taapsee|Taapsee Pannu|heroine
amala|Amala Paul|heroine
charmme|Charmme Kaur|heroine
nivetha|Nivetha Thomas|heroine
rituvarma|Ritu Varma|heroine
anjali|Anjali|heroine
catherine|Catherine Tresa|heroine
priyamani|Priyamani|heroine
kiara|Kiara Advani|heroine
pragya|Pragya Jaiswal|heroine
nidhhi|Nidhhi Agerwal|heroine
nabha|Nabha Natesh|heroine
samyuktha|Samyuktha|heroine
brahmi|Brahmanandam|comedian
ali|Ali|comedian
sunil|Sunil|comedian
vennela|Vennela Kishore|comedian
priyadarshi|Priyadarshi|comedian
satya|Satya|comedian
rahul|Rahul Ramakrishna|comedian
saptagiri|Saptagiri|comedian
srinivasreddy|Srinivasa Reddy|comedian
posani|Posani Krishna Murali|comedian
harsha|Viva Harsha|comedian
brahmaji|Brahmaji|comedian
rajendra|Rajendra Prasad|comedian
msn|M. S. Narayana|comedian
venumadhav|Venu Madhav|comedian
prudhvi|Prudhvi Raj|comedian
getup|Getup Srinu|comedian
prakashraj|Prakash Raj|villain
jagapathi|Jagapathi Babu|villain
raoramesh|Rao Ramesh|villain
kota|Kota Srinivasa Rao|villain
murali|Murali Sharma|villain
sonusood|Sonu Sood|villain
ashish|Ashish Vidyarthi|villain
sampath|Sampath Raj|villain
subbaraju|Subbaraju|villain
pradeeprawat|Pradeep Rawat|villain
fahadh|Fahadh Faasil|villain
samuthirakani|Samuthirakani|villain
varalaxmi|Varalaxmi Sarathkumar|villain
sudeep|Kichcha Sudeep|villain
naveenchandra|Naveen Chandra|villain
vijaysethupathi|Vijay Sethupathi|villain
upendra|Upendra|villain
srihari|Srihari|villain
aadhi|Aadhi Pinisetty|villain
ravikishan|Ravi Kishan|villain
shaam|Shaam|villain
ashutoshrana|Ashutosh Rana|villain
jisshu|Jisshu Sengupta|villain
arvind|Arvind Swamy|villain
supreeth|Supreeth Reddy|villain
rajamouli|S. S. Rajamouli|director
trivikram|Trivikram Srinivas|director
sukumar|Sukumar|director
puri|Puri Jagannadh|director
koratala|Koratala Siva|director
boyapati|Boyapati Srinu|director
vaitla|Sreenu Vaitla|director
anil|Anil Ravipudi|director
harish|Harish Shankar|director
vamshi|Vamshi Paidipally|director
sekhar|Sekhar Kammula|director
vinayak|V. V. Vinayak|director
dsp|Devi Sri Prasad|music
thaman|S. Thaman|music
keeravani|M. M. Keeravani|music
manisharma|Mani Sharma|music
mickey|Mickey J. Meyer|music
gopisundar|Gopi Sundar|music
anirudh|Anirudh Ravichander|music
anup|Anup Rubens|music
chakri|Chakri|music
bheems|Bheems Ceciroleo|music
`;
/* Title|year|people|aliases  (people limited to the 150 cards) */
const FILMS_RAW=`
Athadu|2005|mahesh trisha trivikram manisharma brahmi sonusood prakashraj kota sunil
Pokiri|2006|mahesh ileana puri manisharma prakashraj ali brahmi ashish subbaraju
Athidhi|2007|mahesh murali manisharma
Khaleja|2010|mahesh anushka trivikram manisharma prakashraj ali sunil|Mahesh Khaleja
Dookudu|2011|mahesh sam vaitla thaman brahmi prakashraj sonusood
Businessman|2012|mahesh kajal puri thaman prakashraj
Seethamma Vakitlo Sirimalle Chettu|2013|venky mahesh sam prakashraj raoramesh mickey addala|SVSC
1: Nenokkadine|2014|mahesh sukumar dsp|1 Nenokkadine;One;Nenokkadine
Aagadu|2014|mahesh tamannaah vaitla thaman sonusood brahmi
Srimanthudu|2015|mahesh shruti koratala dsp jagapathi rajendra sampath
Brahmotsavam|2016|mahesh sam kajal mickey raoramesh addala
Spyder|2017|mahesh rakul harris
Bharat Ane Nenu|2018|mahesh koratala dsp prakashraj raoramesh posani|BAN
Maharshi|2019|mahesh pooja naresh vamshi dsp jagapathi prakashraj vennela
Sarileru Neekevvaru|2020|mahesh rashmika anil dsp prakashraj rajendra raoramesh tamannaah
Sarkaru Vaari Paata|2022|mahesh keerthy parasuram thaman vennela samuthirakani|SVP
Guntur Kaaram|2024|mahesh sreeleela meenakshi trivikram thaman prakashraj jagapathi raoramesh
Stalin|2006|chiru trisha manisharma
Shankar Dada Zindabad|2007|chiru srikanth dsp
Magadheera|2009|charan kajal rajamouli keeravani chiru sunil raoramesh
Khaidi No. 150|2017|chiru kajal vinayak dsp ali brahmi|Khaidi 150;Khaidi No 150
Sye Raa Narasimha Reddy|2019|chiru nayan tamannaah jagapathi surender anushka brahmi sudeep vijaysethupathi|Sye Raa;Syeraa
Acharya|2022|chiru charan pooja koratala manisharma sonusood regina
Godfather|2022|chiru nayan satyadev thaman puri|God Father
Waltair Veerayya|2023|chiru raviteja shruti bobby dsp prakashraj rajendra vennela
Bhola Shankar|2023|chiru tamannaah keerthy mahati
Simha|2010|balayya boyapati nayan chakri
Sri Rama Rajyam|2011|balayya nayan srikanth ilaiyaraaja
Legend|2014|balayya boyapati jagapathi dsp
Gautamiputra Satakarni|2017|balayya krish shriya|GPSK
Paisa Vasool|2017|balayya puri shriya anup
NTR: Kathanayakudu|2019|balayya krish rana kalyanram keeravani rakul nithya|NTR Kathanayakudu;Kathanayakudu
Akhanda|2021|balayya boyapati thaman srikanth jagapathi
Veera Simha Reddy|2023|balayya malineni shruti thaman varalaxmi|VSR
Bhagavanth Kesari|2023|balayya anil kajal sreeleela thaman
Daaku Maharaaj|2025|balayya bobby thaman|Daku Maharaj
Super|2005|nag anushka puri sonusood
Don|2007|nag anushka
King|2008|nag trisha vaitla dsp brahmi
Dhamarukam|2012|nag anushka prakashraj dsp|Damarukam
Manam|2014|nag chay sam shriya akhil brahmi vikramk anup
Soggade Chinni Nayana|2016|nag lavanya anup|SCN
Oopiri|2016|nag tamannaah vamshi gopisundar ali
Devadas|2018|nag nani rashmika manisharma vennela
Manmadhudu 2|2019|nag rakul vennela
Bangarraju|2022|nag chay krithi anup
Naa Saami Ranga|2024|nag naresh rajtarun keeravani
Kuberaa|2025|nag rashmika sekhar dsp|Kubera
Lakshmi|2006|venky nayan charmme vinayak
Tulasi|2007|venky nayan boyapati dsp
Adavari Matalaku Ardhale Verule|2007|venky trisha yuvan|AMAV
Namo Venkatesa|2010|venky trisha vaitla dsp brahmi
Bodyguard|2012|venky trisha thaman
Shadow|2013|venky taapsee thaman
Masala|2013|venky ram thaman
Drushyam|2014|venky|Drishyam
Gopala Gopala|2015|venky pspk shriya anup
Babu Bangaram|2016|venky nayan maruthi ghibran
F2: Fun and Frustration|2019|venky varun tamannaah mehreen anil dsp rajendra prakashraj|F2
Venky Mama|2019|venky chay raashii bobby thaman
Narappa|2021|venky manisharma addala
F3: Fun and Frustration|2022|venky varun tamannaah mehreen anil dsp rajendra sunil|F3
Sankranthiki Vasthunam|2025|venky anil meenakshi bheems|Sankranthiki Vastunnam
Jalsa|2008|pspk ileana trivikram dsp brahmi prakashraj ali
Gabbar Singh|2012|pspk shruti harish dsp kota
Cameraman Gangatho Rambabu|2012|pspk tamannaah puri prakashraj manisharma|CGR
Attarintiki Daredi|2013|pspk sam trivikram dsp brahmi|AD;Atharintiki Daaredhi
Sardaar Gabbar Singh|2016|pspk kajal dsp
Katamarayudu|2017|pspk shruti
Agnyaathavaasi|2018|pspk keerthy trivikram anirudh raoramesh|Agnathavasi;Agnyathavasi
Vakeel Saab|2021|pspk nivetha prakashraj thaman shruti
Bheemla Nayak|2022|pspk rana nithya thaman trivikram
Bro|2023|pspk sdt thaman trivikram brahmi samuthirakani
Hari Hara Veera Mallu|2025|pspk keeravani|HHVM
They Call Him OG|2025|pspk thaman sujeeth|OG
Ashok|2006|ntr surender manisharma
Rakhi|2006|ntr ileana charmme dsp
Yamadonga|2007|ntr rajamouli keeravani brahmi ali
Kantri|2008|ntr hansika manisharma
Adhurs|2010|ntr nayan vinayak dsp brahmi|Adurs
Brindavanam|2010|ntr kajal sam vamshi thaman prakashraj kota
Oosaravelli|2011|ntr tamannaah surender dsp
Dammu|2012|ntr trisha boyapati keeravani
Baadshah|2013|ntr kajal vaitla thaman brahmi|Badshah
Ramayya Vasthavayya|2013|ntr sam shruti harish thaman
Rabhasa|2014|ntr sam thaman
Temper|2015|ntr kajal puri prakashraj posani anup
Nannaku Prematho|2016|ntr rakul sukumar dsp jagapathi rajendra
Janatha Garage|2016|ntr sam nithya koratala dsp kajal|JG
Jai Lava Kusa|2017|ntr raashii nivetha bobby dsp|JLK
Aravinda Sametha Veera Raghava|2018|ntr pooja trivikram thaman jagapathi sunil naveenchandra|Aravinda Sametha;ASVR
RRR|2022|ntr charan rajamouli keeravani shriya samuthirakani rahul
Devara: Part 1|2024|ntr koratala anirudh prakashraj srikanth|Devara
Chatrapathi|2005|prabhas shriya rajamouli keeravani|Chatrapati
Pournami|2006|prabhas trisha charmme dsp
Yogi|2007|prabhas nayan vinayak
Munna|2007|prabhas ileana vamshi prakashraj harris
Bujjigadu|2008|prabhas trisha puri chakri
Billa|2009|prabhas anushka manisharma
Ek Niranjan|2009|prabhas puri sonusood
Darling|2010|prabhas kajal gvprakash
Mr. Perfect|2011|prabhas kajal taapsee dsp prakashraj|Mr Perfect
Rebel|2012|prabhas tamannaah
Mirchi|2013|prabhas anushka koratala dsp sampath
Baahubali: The Beginning|2015|prabhas rana anushka tamannaah rajamouli keeravani subbaraju sesh sudeep|Baahubali;Baahubali 1;Bahubali 1
Baahubali 2: The Conclusion|2017|prabhas rana anushka tamannaah rajamouli keeravani subbaraju|Baahubali;Baahubali 2;Bahubali 2
Saaho|2019|prabhas sujeeth ghibran
Radhe Shyam|2022|prabhas pooja jagapathi priyadarshi thaman
Salaar: Part 1 – Ceasefire|2023|prabhas shruti jagapathi|Salaar
Kalki 2898 AD|2024|prabhas nagashwin rajendra brahmi dulquer vijayd rajamouli mrunal|Kalki
Bunny|2005|bunny vinayak dsp prakashraj
Happy|2006|bunny genelia brahmi yuvan
Desamuduru|2007|bunny hansika puri ali chakri
Parugu|2008|bunny manisharma prakashraj sunil
Arya 2|2009|bunny kajal sukumar dsp
Vedam|2010|bunny anushka krish keeravani
Badrinath|2011|bunny tamannaah vinayak keeravani
Julayi|2012|bunny ileana trivikram dsp sonusood rajendra
Iddarammayilatho|2013|bunny amala puri dsp
Race Gurram|2014|bunny shruti surender thaman brahmi prakashraj ali
S/O Satyamurthy|2015|bunny sam nithya trivikram dsp prakashraj rajendra ali raoramesh upendra|Son of Satyamurthy;SO Satyamurthy
Rudhramadevi|2015|anushka bunny rana prakashraj nithya ilaiyaraaja|Rudramadevi
Sarrainodu|2016|bunny rakul boyapati thaman srikanth
Duvvada Jagannadham|2017|bunny pooja harish dsp raoramesh murali|DJ
Naa Peru Surya|2018|bunny
Ala Vaikunthapurramuloo|2020|bunny pooja trivikram thaman murali sunil rajendra brahmi samuthirakani|AVPL;Ala Vaikuntapuramlo;Ala Vaikunthapuramulo
Pushpa: The Rise|2021|bunny rashmika fahadh sunil sukumar dsp raoramesh sam|Pushpa;Pushpa 1
Pushpa 2: The Rule|2024|bunny rashmika fahadh sunil sukumar dsp raoramesh jagapathi sreeleela brahmaji|Pushpa;Pushpa 2
Chirutha|2007|charan puri manisharma prakashraj ali ashish
Orange|2010|charan genelia prakashraj brahmi harris
Racha|2012|charan tamannaah manisharma
Naayak|2013|charan kajal amala vinayak thaman brahmi pradeeprawat|Nayak
Yevadu|2014|charan shruti amala kajal bunny vamshi dsp
Govindudu Andarivadele|2014|charan kajal srikanth prakashraj yuvan
Bruce Lee: The Fighter|2015|charan rakul vaitla thaman brahmi chiru|Bruce Lee
Dhruva|2016|charan rakul surender
Rangasthalam|2018|charan sam jagapathi prakashraj sukumar dsp pooja
Vinaya Vidheya Rama|2019|charan boyapati dsp|VVR
Game Changer|2025|charan srikanth thaman sunil
Bhadra|2005|raviteja boyapati dsp prakashraj
Shock|2006|raviteja harish
Vikramarkudu|2006|raviteja anushka rajamouli keeravani
Dubai Seenu|2007|raviteja nayan vaitla dsp
Krishna|2008|raviteja trisha vinayak brahmi chakri
Kick|2009|raviteja ileana surender thaman brahmi
Don Seenu|2010|raviteja malineni manisharma
Maryada Ramanna|2010|sunil rajamouli keeravani raviteja
Mirapakaay|2011|raviteja harish thaman|Mirapakay
Veera|2011|raviteja kajal taapsee thaman
Devudu Chesina Manushulu|2012|raviteja ileana puri
Sarocharu|2012|raviteja kajal parasuram dsp
Balupu|2013|raviteja shruti malineni thaman brahmi
Power|2014|raviteja hansika regina bobby thaman
Kick 2|2015|raviteja rakul surender thaman
Bengal Tiger|2015|raviteja tamannaah raashii bheems
Raja the Great|2017|raviteja mehreen anil
Krack|2021|raviteja shruti malineni thaman samuthirakani varalaxmi
Dhamaka|2022|raviteja sreeleela bheems
Mr. Bachchan|2024|raviteja harish mickey|Mr Bachchan
Ala Modalaindi|2011|nani nithya
Eega|2012|nani sam rajamouli keeravani sudeep|Makkhi
Yeto Vellipoyindhi Manasu|2012|nani sam ilaiyaraaja|YVM
Yevade Subramanyam|2015|nani vijayd nagashwin
Bhale Bhale Magadivoy|2015|nani lavanya maruthi gopisundar murali vennela|BBM
Krishna Gaadi Veera Prema Gaadha|2016|nani mehreen hanu vishal|KGVPG;KVPG
Gentleman|2016|nani nivetha manisharma
Nenu Local|2017|nani keerthy dsp posani naveenchandra
Ninnu Kori|2017|nani nivetha gopisundar murali shivanirvana
MCA: Middle Class Abbayi|2017|nani saipallavi dsp|MCA
Jersey|2019|nani anirudh
Nani's Gang Leader|2019|nani anirudh vennela vikramk|Gang Leader
V|2020|nani nivetha thaman
Tuck Jagadish|2021|nani thaman jagapathi rituvarma shivanirvana
Shyam Singha Roy|2021|nani saipallavi krithi mickey rahul|SSR
Ante Sundaraniki|2022|nani harsha vivek
Dasara|2023|nani keerthy samuthirakani
Hi Nanna|2023|nani mrunal shruti priyadarshi
Saripodhaa Sanivaaram|2024|nani murali jakes|Saripoda Sanivaram
HIT: The First Case|2020|vishwak brahmaji|HIT
HIT: The Second Case|2022|sesh meenakshi nani|HIT 2
HIT: The Third Case|2025|nani mickey|HIT 3
Mahanati|2018|keerthy dulquer sam vijayd nagashwin mickey prakashraj rajendra chay krish
Pelli Choopulu|2016|vijayd rituvarma priyadarshi vivek
Arjun Reddy|2017|vijayd rahul
Geetha Govindam|2018|vijayd rashmika parasuram gopisundar vennela rahul|Geetha Govindham
Dear Comrade|2019|vijayd rashmika
World Famous Lover|2020|vijayd raashii gopisundar
Liger|2022|vijayd puri
Kushi|2023|vijayd sam murali vennela rahul shivanirvana
Family Star|2024|vijayd mrunal parasuram gopisundar|The Family Star
Kingdom|2025|vijayd anirudh satyadev
Devadasu|2006|ram ileana chakri
Jagadam|2007|ram sukumar dsp
Ready|2008|ram genelia vaitla dsp brahmi
Kandireega|2011|ram hansika thaman sonusood
Endukante... Premanta!|2012|ram tamannaah gvprakash|Endukante Premanta
Pandaga Chesko|2015|ram rakul malineni thaman
Nenu Sailaja|2016|ram keerthy dsp kishore
Hyper|2016|ram raashii ghibran
Vunnadi Okkate Zindagi|2017|ram anupama lavanya dsp kishore|Vunnadhi Okate Zindagi;VOZ
Hello Guru Prema Kosame|2018|ram anupama dsp prakashraj
iSmart Shankar|2019|ram puri manisharma satyadev|Ismart Shankar
Red|2021|ram manisharma kishore
The Warriorr|2022|ram krithi dsp|Warrior
Skanda|2023|ram sreeleela boyapati thaman srikanth
Double iSmart|2024|ram puri manisharma ali|Double Ismart
Ye Maaya Chesave|2010|chay sam|YMC
100% Love|2011|chay tamannaah sukumar dsp|100 Percent Love
Tadakha|2013|chay sunil tamannaah thaman
Autonagar Surya|2014|chay sam
Oka Laila Kosam|2014|chay pooja anup
Premam|2016|chay shruti anupama gopisundar nag venky chandoo
Rarandoi Veduka Chudham|2017|chay rakul dsp jagapathi sampath vennela|Rarandoi Veduka Chuddam
Savyasachi|2018|chay keeravani chandoo
Majili|2019|chay sam gopisundar thaman raoramesh posani shivanirvana
Love Story|2021|chay saipallavi sekhar raoramesh
Thank You|2022|chay raashii thaman vikramk
Custody|2023|chay krithi ilaiyaraaja yuvan
Thandel|2025|chay saipallavi dsp chandoo
Leader|2010|rana sekhar mickey kota
Krishnam Vande Jagadgurum|2012|rana nayan krish manisharma brahmi|KVJ
Ghazi|2017|rana taapsee|The Ghazi Attack
Nene Raju Nene Mantri|2017|rana kajal anup|NRNM
Virata Parvam|2022|rana saipallavi
Ishq|2012|nithiin nithya vikramk anup
Gunde Jaari Gallanthayyinde|2013|nithiin nithya anup|GJG
Heart Attack|2014|nithiin puri anup
A Aa|2016|nithiin sam anupama trivikram mickey raoramesh|A..Aa;AAa
Srinivasa Kalyanam|2018|nithiin raashii mickey prakashraj
Bheeshma|2020|nithiin rashmika venkyk vennela brahmaji mahati
Rang De|2021|nithiin keerthy venkyatluri dsp vennela brahmaji
Maestro|2021|nithiin tamannaah mahati
Macherla Niyojakavargam|2022|nithiin krithi mahati
Extra Ordinary Man|2023|nithiin sreeleela harris|Extra
Robinhood|2025|nithiin sreeleela venkyk rajendra gvprakash
Lakshyam|2007|gopichand anushka jagapathi manisharma
Souryam|2008|gopichand anushka manisharma
Golimaar|2010|gopichand puri chakri
Loukyam|2014|gopichand rakul brahmi anup
Jil|2015|gopichand raashii ghibran
Goutham Nanda|2017|gopichand hansika thaman
Seetimaarr|2021|gopichand tamannaah manisharma|Seetimaar
Pakka Commercial|2022|gopichand raashii maruthi raoramesh jakes
Ramabanam|2023|gopichand jagapathi mickey
Gamyam|2008|sharwa naresh krish
Prasthanam|2010|sharwa sundeep
Run Raja Run|2014|sharwa sesh sampath sujeeth ghibran
Malli Malli Idi Rani Roju|2015|sharwa nithya gopisundar
Express Raja|2016|sharwa saptagiri
Shatamanam Bhavati|2017|sharwa anupama prakashraj mickey
Mahanubhavudu|2017|sharwa mehreen maruthi thaman vennela
Padi Padi Leche Manasu|2018|sharwa saipallavi hanu vishal sunil priyadarshi|PPLM
Ranarangam|2019|sharwa kajal
Jaanu|2020|sharwa sam
Sreekaram|2021|sharwa mickey
Maha Samudram|2021|sharwa siddharth jagapathi raoramesh
Aadavallu Meeku Johaarlu|2022|sharwa rashmika dsp kishore
Oke Oka Jeevitham|2022|sharwa priyadarshi vennela rituvarma
Mukunda|2014|varun pooja mickey prakashraj addala
Kanche|2015|varun krish
Loafer|2015|varun puri
Fidaa|2017|varun saipallavi sekhar
Mister|2017|varun lavanya vaitla mickey
Tholi Prema|2018|varun raashii venkyatluri thaman priyadarshi|Tholiprema
Antariksham 9000 KMPH|2018|varun lavanya|Antariksham
Gaddalakonda Ganesh|2019|varun pooja harish mickey|Valmiki
Ghani|2022|varun jagapathi thaman upendra naveenchandra
Matka|2024|varun meenakshi gvprakash
Pilla Nuvvu Leni Jeevitham|2014|sdt regina jagapathi anup
Subramanyam For Sale|2015|sdt regina harish mickey
Supreme|2016|sdt raashii anil rajendra
Winner|2017|sdt rakul malineni thaman jagapathi
Chitralahari|2019|sdt dsp posani sunil kishore
Prati Roju Pandage|2019|sdt raashii maruthi thaman raoramesh|Prathi Roju Pandaage
Solo Brathuke So Better|2020|sdt thaman
Republic|2021|sdt manisharma jagapathi
Virupaksha|2023|sdt sukumar sunil brahmaji
Oohalu Gusagusalade|2014|shaurya raashii
Jyo Achyutananda|2016|shaurya regina
Chalo|2018|shaurya rashmika vennela venkyk mahati
Oh! Baby|2019|sam shaurya rajendra teja mickey raoramesh|Oh Baby
Varudu Kaavalenu|2021|shaurya rituvarma thaman vishal
Kshanam|2016|sesh vennela sricharan
Goodachari|2018|sesh prakashraj jagapathi vennela sricharan|Gudachari
Evaru|2019|sesh regina murali naveenchandra sricharan
Major|2022|sesh prakashraj murali sricharan
DJ Tillu|2022|siddhu thaman
Tillu Square|2024|siddhu anupama bheems
Jack|2025|siddhu prakashraj
Telusu Kada|2025|siddhu raashii thaman
Ori Devuda|2022|vishwak venky rahul
Das Ka Dhamki|2023|vishwak raoramesh
Mechanic Rocky|2024|vishwak meenakshi jakes
Venkatadri Express|2013|sundeep rakul brahmi saptagiri
Ninu Veedani Needanu Nene|2019|sundeep thaman
A1 Express|2021|sundeep lavanya
Ooru Peru Bhairavakona|2024|sundeep vennela shekar
Mazaka|2025|sundeep raoramesh rituvarma
Happy Days|2007|nikhil tamannaah sekhar mickey
Swamy Ra Ra|2013|nikhil satya
Karthikeya|2014|nikhil chandoo shekar
Ekkadiki Pothavu Chinnavada|2016|nikhil vennela shekar
Arjun Suravaram|2019|nikhil lavanya vennela
Karthikeya 2|2022|nikhil anupama chandoo srinivasreddy harsha
18 Pages|2022|nikhil anupama sukumar gopisundar
Akhil|2015|akhil vinayak thaman anup
Hello|2017|akhil jagapathi vikramk anup
Mr. Majnu|2019|akhil venkyatluri thaman|Mr Majnu
Most Eligible Bachelor|2021|akhil pooja gopisundar murali vennela|MEB
Agent|2023|akhil surender
Athanokkade|2005|kalyanram surender manisharma ashish
Pataas|2015|kalyanram anil
Ism|2016|kalyanram puri jagapathi anup
Naa Nuvve|2018|kalyanram tamannaah
118|2019|kalyanram nivetha shekar
Entha Manchivaadavuraa|2020|kalyanram mehreen gopisundar
Bimbisara|2022|kalyanram keeravani
Arjun Son Of Vyjayanthi|2025|kalyanram srikanth|Arjun S/O Vyjayanthi
Zombie Reddy|2021|teja prashanthvarma
HanuMan|2024|teja prashanthvarma satya raviteja varalaxmi samuthirakani|Hanuman
Mirai|2025|teja jagapathi shriya
Awe|2018|nithya kajal regina prashanthvarma priyadarshi murali|Awe!
Jathi Ratnalu|2021|naveen priyadarshi rahul brahmi murali
Miss Shetty Mr Polishetty|2023|naveen anushka
Jyothi Lakshmi|2015|charmme satyadev puri
Brochevarevarura|2019|nivetha satyadev priyadarshi rahul vivek
Gurthunda Seethakalam|2022|satyadev tamannaah
Zebra|2024|satyadev satya
Sudigadu|2012|naresh brahmi
Naandhi|2021|naresh priyadarshi varalaxmi sricharan
Itlu Maredumilli Prajaneekam|2022|naresh vennela
Nuvvostanante Nenoddantana|2005|siddharth trisha dsp|NNN
Chukkallo Chandrudu|2006|siddharth charmme chakri
Bommarillu|2006|siddharth genelia prakashraj dsp kota sunil
Aata|2007|siddharth ileana dsp sunil
Konchem Ishtam Konchem Kashtam|2009|siddharth tamannaah prakashraj brahmi|KIKK
Baava|2010|siddharth rajendra
Oh My Friend|2011|siddharth shruti hansika
Love Failure|2012|siddharth amala thaman
Jabardasth|2013|siddharth sam nithya thaman
Uppena|2021|vaishnav krithi dsp vijaysethupathi
Konda Polam|2021|vaishnav rakul krish keeravani kota|Kondapolam
Aadikeshava|2023|vaishnav sreeleela gvprakash
Kumari 21F|2015|rajtarun dsp sukumar
Eedo Rakam Aado Rakam|2016|rajtarun rajendra
Alludu Seenu|2014|bellamkonda sam prakashraj pradeeprawat vinayak dsp brahmi tamannaah
Speedunnodu|2016|bellamkonda tamannaah
Jaya Janaki Nayaka|2017|bellamkonda rakul boyapati dsp jagapathi|JJN
Saakshyam|2018|bellamkonda pooja jagapathi
Kavacham|2018|bellamkonda kajal mehreen thaman
Sita|2019|bellamkonda kajal sonusood anup
Rakshasudu|2019|bellamkonda anupama ghibran
Sita Ramam|2022|dulquer mrunal rashmika hanu vishal vennela murali
Lucky Baskhar|2024|dulquer meenakshi venkyatluri gvprakash
Arundhati|2009|anushka sonusood
Size Zero|2015|anushka keeravani
Bhaagamathie|2018|anushka murali thaman
Ghaati|2025|anushka krish
Dhee|2007|genelia vaitla brahmi chakri
Pelli SandaD|2021|sreeleela keeravani
Anando Brahma|2017|taapsee srinivasreddy vennela
Jhummandi Naadam|2010|taapsee keeravani
Anukokunda Oka Roju|2005|charmme jagapathi keeravani
Yashoda|2022|sam raoramesh murali varalaxmi
Shaakuntalam|2023|sam manisharma
Andala Rakshasi|2012|lavanya hanu naveenchandra
Geethanjali|2014|srinivasreddy brahmi
Kotha Bangaru Lokam|2008|addala mickey prakashraj
Prema Katha Chitram|2013|saptagiri maruthi
Colour Photo|2020|sunil harsha
Aa Ammayi Gurinchi Meeku Cheppali|2022|sudheer krithi
Chandamama|2007|kajal navdeep
Om Bheem Bush|2024|sreevishnu priyadarshi rahul
Godavari|2006|sumanth sekhar
Denikaina Ready|2012|vishnu hansika
Doosukeltha|2013|vishnu lavanya manisharma
Ravanasura|2023|raviteja sushanth
RX 100|2018|karthikeya raoramesh
Gangs of Godavari|2024|vishwak anjali
Disco Raja|2020|raviteja nabha thaman
Devil|2023|kalyanram samyuktha
`;

const EXTRA_RAW=`
sudheer|Prema Katha Chitram;V
navdeep|Arya 2;Baadshah;Ala Vaikunthapurramuloo;Dhruva
sreevishnu|Brochevarevarura;Vunnadi Okkate Zindagi
sumanth|NTR: Kathanayakudu;Sita Ramam
varunsandesh|Happy Days;Kotha Bangaru Lokam
vishnu|Dhee;Eedo Rakam Aado Rakam
sushanth|Ala Vaikunthapurramuloo;Bhola Shankar
karthikeya|Nani's Gang Leader
anjali|Seethamma Vakitlo Sirimalle Chettu;Balupu;Geethanjali;Vakeel Saab;Game Changer;Masala
catherine|Iddarammayilatho;Sarrainodu;Rudhramadevi;Nene Raju Nene Mantri;Waltair Veerayya;Bimbisara;Macherla Niyojakavargam;Goutham Nanda;World Famous Lover
priyamani|Yamadonga;Golimaar;Narappa;Virata Parvam;Custody
kiara|Bharat Ane Nenu;Vinaya Vidheya Rama;Game Changer
pragya|Kanche;Akhanda;Daaku Maharaaj;Jaya Janaki Nayaka
nidhhi|Savyasachi;Mr. Majnu;iSmart Shankar;Hari Hara Veera Mallu
nabha|iSmart Shankar;Solo Brathuke So Better;Maestro
samyuktha|Bheemla Nayak;Bimbisara;Virupaksha
msn|Dookudu;Baadshah
venumadhav|Chatrapathi;Lakshmi
prudhvi|Loukyam
getup|HanuMan
srihari|Magadheera;Brindavanam;King;Nuvvostanante Nenoddantana;Don Seenu;Dhee;Jabardasth
aadhi|Sarrainodu;Rangasthalam;Ninnu Kori;The Warriorr
ravikishan|Race Gurram;Supreme
shaam|Kick;Race Gurram
ashutoshrana|Pataas;Saakshyam
jisshu|Acharya;Bheeshma
arvind|Dhruva;Custody
supreeth|Chatrapathi;Maryada Ramanna
`;
/* Free-licensed photos from Wikimedia Commons: [thumbnail, file page, licence, author] */
const PHOTOS={"chiru": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Chiranjeevi_at_ANR_Awards_2024_%28cropped%29.jpg/330px-Chiranjeevi_at_ANR_Awards_2024_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Chiranjeevi_at_ANR_Awards_2024_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "balayya": ["https://upload.wikimedia.org/wikipedia/commons/6/65/Padma_Bhushan_Award_to_Shri_Nandamuri_Balakrishna_at_the_Rashtrapati_Bhavan_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Padma_Bhushan_Award_to_Shri_Nandamuri_Balakrishna_at_the_Rashtrapati_Bhavan_(cropped).jpg", "GODL-India", "President's Secretariat"], "nag": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Nagarjuna_Akkineni_at_ANR_Awards.jpg/330px-Nagarjuna_Akkineni_at_ANR_Awards.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Nagarjuna_Akkineni_at_ANR_Awards.jpg", "CC BY 3.0", "Bollywood Hungama"], "venky": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Venkatesh_Daggubati_at_ANR_Awards.jpg/330px-Venkatesh_Daggubati_at_ANR_Awards.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Venkatesh_Daggubati_at_ANR_Awards.jpg", "CC BY 3.0", "Bollywood Hungama"], "pspk": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Prime_Minister_of_Bharat%2C_Shri_Narendra_Damodardas_Modi_with_CM_Shri_Nara_Chandrababu_Naidu_%26_Deputy_CM_Shri_Pawan_Kalyan_%28cropped%29.jpg/330px-Prime_Minister_of_Bharat%2C_Shri_Narendra_Damodardas_Modi_with_CM_Shri_Nara_Chandrababu_Naidu_%26_Deputy_CM_Shri_Pawan_Kalyan_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Prime_Minister_of_Bharat,_Shri_Narendra_Damodardas_Modi_with_CM_Shri_Nara_Chandrababu_Naidu_%26_Deputy_CM_Shri_Pawan_Kalyan_(cropped).jpg", "GODL-India", "Prime Minister's Office"], "mahesh": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Mahesh_Babu_in_Spyder_%28cropped%29.jpg/330px-Mahesh_Babu_in_Spyder_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Mahesh_Babu_in_Spyder_(cropped).jpg", "CC BY-SA 4.0", "http://www.princemahesh.com/ http://www.princemahesh.com/new/wp-content/gallery/"], "ntr": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/NTR_Jr._%282026%29.jpg/330px-NTR_Jr._%282026%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:NTR_Jr._(2026).jpg", "CC BY 4.0", "Wikisorter"], "prabhas": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Prabhas_by_Gage_Skidmore.jpg/330px-Prabhas_by_Gage_Skidmore.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Prabhas_by_Gage_Skidmore.jpg", "CC BY-SA 3.0", "Gage Skidmore"], "bunny": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/AA_New_%28cropped%29.jpg/330px-AA_New_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:AA_New_(cropped).jpg", "CC BY-SA 4.0", "Itsmerath"], "charan": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Ram_Charan_at_Game_Changer_trailer_launch.jpg/330px-Ram_Charan_at_Game_Changer_trailer_launch.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Ram_Charan_at_Game_Changer_trailer_launch.jpg", "CC BY 3.0", "Bollywood Hungama"], "raviteja": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Ravi_Teja_in_Dhamaka_promotions_2022_%28cropped%29.png/330px-Ravi_Teja_in_Dhamaka_promotions_2022_%28cropped%29.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Ravi_Teja_in_Dhamaka_promotions_2022_(cropped).png", "CC BY 3.0", "People Media Factory"], "nani": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Nani_at_an_interview_for_film_companion_%28cropped%29.png/330px-Nani_at_an_interview_for_film_companion_%28cropped%29.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Nani_at_an_interview_for_film_companion_(cropped).png", "CC BY 3.0", "Film Companion South"], "vijayd": ["https://upload.wikimedia.org/wikipedia/commons/8/84/Vijay_Devarakonda_snapped_during_Liger_promotions.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Vijay_Devarakonda_snapped_during_Liger_promotions.jpg", "CC BY 3.0", "Bollywood Hungama"], "ram": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Ram_Pothineni_%28cropped%29.jpg/330px-Ram_Pothineni_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Ram_Pothineni_(cropped).jpg", "CC BY-SA 4.0", "Eshaangirri"], "chay": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Naga_Chaitanya_%28cropped%29.jpg/330px-Naga_Chaitanya_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Naga_Chaitanya_(cropped).jpg", "CC BY 4.0", "Winman Emotions"], "rana": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Rana_Daggubati_by_Gage_Skidmore.jpg/330px-Rana_Daggubati_by_Gage_Skidmore.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Rana_Daggubati_by_Gage_Skidmore.jpg", "CC BY-SA 3.0", "Gage Skidmore"], "nithiin": ["https://upload.wikimedia.org/wikipedia/commons/0/04/Actor_Nithiin.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Actor_Nithiin.png", "CC BY 3.0", "Sakshi TV"], "gopichand": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Gopichand.png/330px-Gopichand.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Gopichand.png", "CC BY 3.0", "Fata Fut News"], "sharwa": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Sharwanand_Myneni.jpg/330px-Sharwanand_Myneni.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Sharwanand_Myneni.jpg", "CC BY-SA 3.0", "Saibaba2012"], "varun": ["https://upload.wikimedia.org/wikipedia/commons/e/e0/Varun_Tej_snapped_promoting_Operation-Valentine.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Varun_Tej_snapped_promoting_Operation-Valentine.jpg", "CC BY 3.0", "Bollywood Hungama"], "sdt": ["https://upload.wikimedia.org/wikipedia/commons/4/4c/Sai_6.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Sai_6.jpg", "CC BY-SA 4.0", "Eelelectric25"], "shaurya": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Naga_Shaurya_promoting_Krishna_Vrinda_Vihari_in_September_2022.jpg/330px-Naga_Shaurya_promoting_Krishna_Vrinda_Vihari_in_September_2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Naga_Shaurya_promoting_Krishna_Vrinda_Vihari_in_September_2022.jpg", "CC BY 3.0", "Desiplaza TV USA on YouTube"], "sesh": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Adivi_Sesh.png/330px-Adivi_Sesh.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Adivi_Sesh.png", "CC BY 3.0", "Sreeni Media"], "siddhu": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Siddhu_Jonnalagadda_in_2022.jpg/330px-Siddhu_Jonnalagadda_in_2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Siddhu_Jonnalagadda_in_2022.jpg", "CC BY 3.0", "Super Macha"], "vishwak": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Vishwak_Sen_%28cropped%29_%28cropped%29.jpg/330px-Vishwak_Sen_%28cropped%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Vishwak_Sen_(cropped)_(cropped).jpg", "CC BY-SA 4.0", "Arif Minhaz"], "sundeep": ["https://upload.wikimedia.org/wikipedia/commons/b/b0/Sundeep_Kishan_at_%27Shor_in_the_City%27_screening_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Sundeep_Kishan_at_%27Shor_in_the_City%27_screening_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "akhil": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Akkineni_Akhil.jpg/330px-Akkineni_Akhil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Akkineni_Akhil.jpg", "CC BY 3.0", "Telugu Mirchi"], "kalyanram": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Kalyan_Ram.png/330px-Kalyan_Ram.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Kalyan_Ram.png", "CC BY 3.0", "https://www.youtube.com/channel/UCnq8_H00sbQH6NoGJ-8ftJQ"], "teja": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Teja_Sajja_at_IIFA_Utsavam_%28cropped%29.jpg/330px-Teja_Sajja_at_IIFA_Utsavam_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Teja_Sajja_at_IIFA_Utsavam_(cropped).jpg", "CC BY-SA 4.0", "Championdaku"], "satyadev": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Satyadev_%28cropped%29.jpg/330px-Satyadev_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Satyadev_(cropped).jpg", "CC BY-SA 4.0", "Aytas ved"], "naresh": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Allari_Naresh_at_Ugram_pressmeet.jpg/330px-Allari_Naresh_at_Ugram_pressmeet.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Allari_Naresh_at_Ugram_pressmeet.jpg", "CC BY 3.0", "SkyVideos Telugu"], "siddharth": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/SiddharthNarayan.jpg/330px-SiddharthNarayan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:SiddharthNarayan.jpg", "CC BY 3.0", "Bollywood Hungama"], "vaishnav": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Panja_Vaishnav_Tej.png/330px-Panja_Vaishnav_Tej.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Panja_Vaishnav_Tej.png", "CC BY 3.0", "https://www.youtube.com/channel/UCnq8_H00sbQH6NoGJ-8ftJQ"], "bellamkonda": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Bellamkonda_Sai_Srinivas_%28cropped%29.jpg/330px-Bellamkonda_Sai_Srinivas_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Bellamkonda_Sai_Srinivas_(cropped).jpg", "CC0", "Manjur Alam Khan"], "srikanth": ["https://upload.wikimedia.org/wikipedia/commons/8/8b/Meka_Srikanth_CCL.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Meka_Srikanth_CCL.jpg", "CC BY 3.0", "Bollywood Hungama"], "dulquer": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Dulquer_promoting_Zoya_Factor_cropped.jpg/330px-Dulquer_promoting_Zoya_Factor_cropped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Dulquer_promoting_Zoya_Factor_cropped.jpg", "CC BY 3.0", "Bollywood Hungama"], "sudheer": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Sudheer_Babu_at_Saina_Nehwal%27s_wedding_reception_%28cropped%29.jpg/330px-Sudheer_Babu_at_Saina_Nehwal%27s_wedding_reception_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Sudheer_Babu_at_Saina_Nehwal%27s_wedding_reception_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "navdeep": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Navdeep_Pallapollu_TeachAIDS.jpg/330px-Navdeep_Pallapollu_TeachAIDS.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Navdeep_Pallapollu_TeachAIDS.jpg", "CC BY-SA 2.0", "TeachAIDS (http://TeachAIDS.org)"], "sreevishnu": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Actor_Sree_Vishnu.png/330px-Actor_Sree_Vishnu.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Actor_Sree_Vishnu.png", "CC BY 3.0", "Madhuram Videos"], "varunsandesh": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Varun_Sandesh_speech_in_Micheal_movie%27s_trailer_lunch_event.jpg/330px-Varun_Sandesh_speech_in_Micheal_movie%27s_trailer_lunch_event.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Varun_Sandesh_speech_in_Micheal_movie%27s_trailer_lunch_event.jpg", "CC BY 3.0", "J Media Factory on YouTube"], "vishnu": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vishnu_Manchu_photoshoot_2014.jpg/330px-Vishnu_Manchu_photoshoot_2014.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Vishnu_Manchu_photoshoot_2014.jpg", "CC BY-SA 3.0", "Pravbv"], "sushanth": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Sushanth_%28telugu_hero%29.png/330px-Sushanth_%28telugu_hero%29.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Sushanth_(telugu_hero).png", "CC BY 3.0", "https://www.youtube.com/etvnews"], "karthikeya": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Actor_Karthikeya.png/330px-Actor_Karthikeya.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Actor_Karthikeya.png", "CC BY 3.0", "Film Jalsa"], "sam": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Samantha_at_Kushi_Musical_concert_%282%29_%28cropped%29.jpg/330px-Samantha_at_Kushi_Musical_concert_%282%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Samantha_at_Kushi_Musical_concert_(2)_(cropped).jpg", "CC BY-SA 4.0", "Verghese TK"], "kajal": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Kajal_Aggarwal_at_Bhagavanth_Kesari_Trailer_Launch_%281%29.jpg/330px-Kajal_Aggarwal_at_Bhagavanth_Kesari_Trailer_Launch_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Kajal_Aggarwal_at_Bhagavanth_Kesari_Trailer_Launch_(1).jpg", "CC BY-SA 4.0", "Verghese TK"], "anushka": ["https://upload.wikimedia.org/wikipedia/commons/6/6f/Anushka_Shetty_first_look_Baahubali_2_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Anushka_Shetty_first_look_Baahubali_2_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "tamannaah": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Tamannaah_Bhatia_at_a_song_launch_from_the_film_Vedaa_%28cropped%29.jpg/330px-Tamannaah_Bhatia_at_a_song_launch_from_the_film_Vedaa_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Tamannaah_Bhatia_at_a_song_launch_from_the_film_Vedaa_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "shruti": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Shruti_Haasan_at_the_special_screening_of_the_short_film_Devi_%2832%29.jpg/330px-Shruti_Haasan_at_the_special_screening_of_the_short_film_Devi_%2832%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Shruti_Haasan_at_the_special_screening_of_the_short_film_Devi_(32).jpg", "CC BY 3.0", "Bollywood Hungama"], "rashmika": ["https://upload.wikimedia.org/wikipedia/commons/4/4b/Rashmika-Mandanna_at_the_music_launch_of_Chhaava_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Rashmika-Mandanna_at_the_music_launch_of_Chhaava_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "pooja": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Retro_audio_launch_-_Pooja_Hegde.jpg/330px-Retro_audio_launch_-_Pooja_Hegde.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Retro_audio_launch_-_Pooja_Hegde.jpg", "CC BY-SA 4.0", "Shiva CK"], "keerthy": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Keerthy_Suresh_at_Bhola_Shankar_pre_release_event_%28cropped%29.jpg/330px-Keerthy_Suresh_at_Bhola_Shankar_pre_release_event_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Keerthy_Suresh_at_Bhola_Shankar_pre_release_event_(cropped).jpg", "CC BY-SA 4.0", "Verghese TK"], "saipallavi": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Sai_Pallavi_at_Ramayana_special_event_in_September_2026_%28cropped%29.jpg/330px-Sai_Pallavi_at_Ramayana_special_event_in_September_2026_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Sai_Pallavi_at_Ramayana_special_event_in_September_2026_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "rakul": ["https://upload.wikimedia.org/wikipedia/commons/c/cd/Rakul_Preet_Singh_grace_the_Lokmat_Most_Stylish_Awards_2023_%282%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Rakul_Preet_Singh_grace_the_Lokmat_Most_Stylish_Awards_2023_(2)_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "ileana": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Ileana_D%27Cruz_grace_the_trailer_launch_of_Raid_%2816%29.jpg/330px-Ileana_D%27Cruz_grace_the_trailer_launch_of_Raid_%2816%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Ileana_D%27Cruz_grace_the_trailer_launch_of_Raid_(16).jpg", "CC BY 3.0", "Bollywood Hungama"], "trisha": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Trisha_Krishnan_at_PS1_pre_release_event_%283%29_%28cropped%29.jpg/330px-Trisha_Krishnan_at_PS1_pre_release_event_%283%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Trisha_Krishnan_at_PS1_pre_release_event_(3)_(cropped).jpg", "CC BY-SA 4.0", "Verghese TK"], "shriya": ["https://upload.wikimedia.org/wikipedia/commons/7/7d/Shriya_Saran_at_walk_the_ramp_for_Lakshmi_Manchu%E2%80%99s_Teach_for_Change_9th_Annual_Fundraiser_Fashion_Show_2_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Shriya_Saran_at_walk_the_ramp_for_Lakshmi_Manchu%E2%80%99s_Teach_for_Change_9th_Annual_Fundraiser_Fashion_Show_2_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "genelia": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Genelia_at_HDIL_India_Couture_Week.jpg/330px-Genelia_at_HDIL_India_Couture_Week.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Genelia_at_HDIL_India_Couture_Week.jpg", "CC BY 3.0", "Bollywood Hungama"], "hansika": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Hansika_Motwani_at_HELLO%21_Hall_of_Fame_Awards_2023_%281%29_%28cropped%29.jpg/330px-Hansika_Motwani_at_HELLO%21_Hall_of_Fame_Awards_2023_%281%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Hansika_Motwani_at_HELLO!_Hall_of_Fame_Awards_2023_(1)_(cropped).jpg", "CC BY-SA 4.0", "Verghese TK"], "nayan": ["https://upload.wikimedia.org/wikipedia/commons/f/fb/Nayanthara_in_2023_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Nayanthara_in_2023_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "nithya": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Nithya_Menen_2023_Alt.jpg/330px-Nithya_Menen_2023_Alt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Nithya_Menen_2023_Alt.jpg", "CC BY-SA 4.0", "Mydreamsparrow"], "sreeleela": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Sreeleela_in_2026.png/330px-Sreeleela_in_2026.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Sreeleela_in_2026.png", "CC BY 3.0", "Bollywood Hungama"], "krithi": ["https://upload.wikimedia.org/wikipedia/commons/f/fa/Krithi_Shetty_in_2024_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Krithi_Shetty_in_2024_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "mrunal": ["https://upload.wikimedia.org/wikipedia/commons/d/d1/Mrunal_Thakur_snapped_at_the_grand_celebration_of_Maddock_Films%E2%80%99_remarkable_journey_in_cinema_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Mrunal_Thakur_snapped_at_the_grand_celebration_of_Maddock_Films%E2%80%99_remarkable_journey_in_cinema_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "raashii": ["https://upload.wikimedia.org/wikipedia/commons/4/4c/Raashi_Khanna_at_the_premiere_of_film_12th_Fail_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Raashi_Khanna_at_the_premiere_of_film_12th_Fail_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "anupama": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/AnupamaParameswaran_%28cropped%29.jpg/330px-AnupamaParameswaran_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:AnupamaParameswaran_(cropped).jpg", "CC BY-SA 4.0", "Avinashrint2"], "lavanya": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Lavanya_tripati_from_the_sets_of_mister.png/330px-Lavanya_tripati_from_the_sets_of_mister.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Lavanya_tripati_from_the_sets_of_mister.png", "CC BY 3.0", "madhuram videos"], "regina": ["https://upload.wikimedia.org/wikipedia/commons/8/85/Regina_Cassandra_at_the_teaser_launch_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Regina_Cassandra_at_the_teaser_launch_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "meenakshi": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Meenakshi_in_an_interview.png/330px-Meenakshi_in_an_interview.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Meenakshi_in_an_interview.png", "CC BY 3.0", "https://www.youtube.com/@CineHome"], "mehreen": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Mehreen_Pirzada_grace_the_media_meet_of_Phillauri.jpg/330px-Mehreen_Pirzada_grace_the_media_meet_of_Phillauri.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Mehreen_Pirzada_grace_the_media_meet_of_Phillauri.jpg", "CC BY 3.0", "Bollywood Hungama"], "taapsee": ["https://upload.wikimedia.org/wikipedia/commons/1/15/Taapsee_Pannu_in_March_2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Taapsee_Pannu_in_March_2022.jpg", "CC BY 3.0", ""], "amala": ["https://upload.wikimedia.org/wikipedia/commons/1/1e/Amala_Paul_at_60th_South_Filmfare_Awards_2013_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Amala_Paul_at_60th_South_Filmfare_Awards_2013_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "charmme": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Charmi_Kaur_CCL_updates.jpg/330px-Charmi_Kaur_CCL_updates.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Charmi_Kaur_CCL_updates.jpg", "CC BY 3.0", "Bollywood Hungama"], "nivetha": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Nivetha_Thomas.png/330px-Nivetha_Thomas.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Nivetha_Thomas.png", "CC BY 3.0", "https://www.youtube.com/channel/UCnq8_H00sbQH6NoGJ-8ftJQ"], "rituvarma": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Ritu_Varma_%28cropped%29.jpg/330px-Ritu_Varma_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Ritu_Varma_(cropped).jpg", "CC BY-SA 4.0", "Lakumen"], "anjali": ["https://upload.wikimedia.org/wikipedia/commons/d/d6/Anjali_at_60th_South_Filmfare_Awards_2013.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Anjali_at_60th_South_Filmfare_Awards_2013.jpg", "CC BY 3.0", "Bollywood Hungama"], "catherine": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Catherine_Tresa_at_the_Kalakalappu_2_Press_Meet_%28cropped%29.jpg/330px-Catherine_Tresa_at_the_Kalakalappu_2_Press_Meet_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Catherine_Tresa_at_the_Kalakalappu_2_Press_Meet_(cropped).jpg", "CC BY-SA 3.0", "Sriram Narasimhan Silverscreen Media Inc. (https://silverscreen.in)"], "priyamani": ["https://upload.wikimedia.org/wikipedia/commons/2/20/Priyamani_at_Filmfare_Awards_South_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Priyamani_at_Filmfare_Awards_South_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "kiara": ["https://upload.wikimedia.org/wikipedia/commons/8/82/Kiara_Advani_snapped_at_Parachute_launch_event_%285%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Kiara_Advani_snapped_at_Parachute_launch_event_(5)_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "pragya": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Pragya_Jaiswal_at_Michael_Kors_x_Esquire_India_Diwali_Soir%C3%A9e.jpg/330px-Pragya_Jaiswal_at_Michael_Kors_x_Esquire_India_Diwali_Soir%C3%A9e.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Pragya_Jaiswal_at_Michael_Kors_x_Esquire_India_Diwali_Soir%C3%A9e.jpg", "CC0", "Praveen Mahate"], "nidhhi": ["https://upload.wikimedia.org/wikipedia/commons/7/79/Nidhhi_Agerwal_grace_the_GQ_Best_Dressed_Awards_2018_%2810%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Nidhhi_Agerwal_grace_the_GQ_Best_Dressed_Awards_2018_(10)_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "nabha": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Nabha_Natesh_at_Maestro_prerelease_event_in_2021.jpg/330px-Nabha_Natesh_at_Maestro_prerelease_event_in_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Nabha_Natesh_at_Maestro_prerelease_event_in_2021.jpg", "CC BY 3.0", "Star Frames"], "samyuktha": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Samyuktha_Menon.jpg/330px-Samyuktha_Menon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Samyuktha_Menon.jpg", "CC BY-SA 4.0", "Chennai Passangai"], "brahmi": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Brahmanandam_at_ANR_Awards.png/330px-Brahmanandam_at_ANR_Awards.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Brahmanandam_at_ANR_Awards.png", "CC BY 3.0", "Bollywood Hungama"], "ali": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Ali_Telugu_actor.jpg/330px-Ali_Telugu_actor.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Ali_Telugu_actor.jpg", "CC BY 3.0", "ETV Telugu India"], "sunil": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Sunil_Telugu_Film_Actor.jpg/330px-Sunil_Telugu_Film_Actor.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Sunil_Telugu_Film_Actor.jpg", "CC BY-SA 3.0", "Samratgi"], "vennela": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Vennela_Kishore.jpg/330px-Vennela_Kishore.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Vennela_Kishore.jpg", "CC BY-SA 3.0", "Francesc Fort"], "priyadarshi": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Priyadarshi.jpg/330px-Priyadarshi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Priyadarshi.jpg", "CC BY-SA 4.0", "Batthini Vinay Kumar Goud"], "posani": ["https://upload.wikimedia.org/wikipedia/commons/d/dd/Posani_Krishna_Murali.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Posani_Krishna_Murali.jpg", "CC BY-SA 3.0", "Durgapradeep"], "harsha": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Harsha_Chemudu.jpg/330px-Harsha_Chemudu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Harsha_Chemudu.jpg", "CC BY 3.0", "People Media Factory on YouTube"], "brahmaji": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Brahmaji_Indian_actor.jpg/330px-Brahmaji_Indian_actor.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Brahmaji_Indian_actor.jpg", "CC BY 4.0", "Krishnam Bhaje"], "rajendra": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Rajendra_Prasad.png/330px-Rajendra_Prasad.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Rajendra_Prasad.png", "CC BY 3.0", "https://www.youtube.com/channel/UCnq8_H00sbQH6NoGJ-8ftJQ"], "getup": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Getup_Seenu.png/330px-Getup_Seenu.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Getup_Seenu.png", "CC BY 3.0", "etvteluguindia"], "prakashraj": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Prakash_Raj_at_KLF_18_kozhikode_%28cropped%29.jpg/330px-Prakash_Raj_at_KLF_18_kozhikode_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Prakash_Raj_at_KLF_18_kozhikode_(cropped).jpg", "CC BY-SA 4.0", "Sreejithkoiloth"], "jagapathi": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Jagapathi_Babu_at_62nd_Filmfare_awards_south.jpg/330px-Jagapathi_Babu_at_62nd_Filmfare_awards_south.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Jagapathi_Babu_at_62nd_Filmfare_awards_south.jpg", "CC BY 3.0", "Bollywood Hungama"], "raoramesh": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Rao_Ramesh_at_Mukunda_success_meet.jpg/330px-Rao_Ramesh_at_Mukunda_success_meet.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Rao_Ramesh_at_Mukunda_success_meet.jpg", "CC BY 3.0", "Telugu Full Screen"], "kota": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Kota_Srinivasa_Rao_2016.JPG/330px-Kota_Srinivasa_Rao_2016.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Kota_Srinivasa_Rao_2016.JPG", "CC BY-SA 4.0", "Rishabh Tatiraju"], "murali": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/MuraliSharma.jpg/330px-MuraliSharma.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:MuraliSharma.jpg", "CC BY 3.0", "Bollywood Hungama"], "sonusood": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Sonu_sood_colors_indian_telly_awards.jpg/330px-Sonu_sood_colors_indian_telly_awards.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Sonu_sood_colors_indian_telly_awards.jpg", "CC BY 3.0", "Bollywood Hungama"], "ashish": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Aashish_Vidyarthi.jpg/330px-Aashish_Vidyarthi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Aashish_Vidyarthi.jpg", "CC BY 3.0", "Bollywood Hungama"], "subbaraju": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Subbarajuactor.jpg/330px-Subbarajuactor.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Subbarajuactor.jpg", "CC BY-SA 4.0", "Kaly5746"], "pradeeprawat": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Rawatman.jpg/330px-Rawatman.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Rawatman.jpg", "CC BY 3.0", "Bollywood Hungama"], "fahadh": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Fahadh_Faasil_2019.jpg/330px-Fahadh_Faasil_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Fahadh_Faasil_2019.jpg", "CC BY 3.0", "Asianet"], "samuthirakani": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Samuthirakani_at_Sandamarudham_Audio_Launch.jpg/330px-Samuthirakani_at_Sandamarudham_Audio_Launch.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Samuthirakani_at_Sandamarudham_Audio_Launch.jpg", "CC BY-SA 3.0", "https://silverscreen.in"], "varalaxmi": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Varalaxmy_Sarathkumar_%28cropped%29.jpg/330px-Varalaxmy_Sarathkumar_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Varalaxmy_Sarathkumar_(cropped).jpg", "CC BY-SA 4.0", "DayanKamal"], "sudeep": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Sudeep_interview_TeachAIDS.jpg/330px-Sudeep_interview_TeachAIDS.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Sudeep_interview_TeachAIDS.jpg", "CC BY-SA 2.0", "TeachAIDS"], "naveenchandra": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Actor_Naveen_Chandra.JPG/330px-Actor_Naveen_Chandra.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Actor_Naveen_Chandra.JPG", "CC BY-SA 3.0", "MjrPraveen"], "vijaysethupathi": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Vijay_Sethupathi_at_the_premiere_of_Merry_Christmas_2_%28cropped%29.jpg/330px-Vijay_Sethupathi_at_the_premiere_of_Merry_Christmas_2_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Vijay_Sethupathi_at_the_premiere_of_Merry_Christmas_2_(cropped).jpg", "CC BY 3.0", "Bollywood Hungama"], "upendra": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Upendra_at_KLE_Society%27s_Law-College%2C_Bangalore_2.jpg/330px-Upendra_at_KLE_Society%27s_Law-College%2C_Bangalore_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Upendra_at_KLE_Society%27s_Law-College,_Bangalore_2.jpg", "CC BY 3.0", "Upendra at Youtube"], "aadhi": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Aadhi_Pinisetty_at_Maragatha_Naanayam_audio_launch_%28cropped%29.jpg/330px-Aadhi_Pinisetty_at_Maragatha_Naanayam_audio_launch_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Aadhi_Pinisetty_at_Maragatha_Naanayam_audio_launch_(cropped).jpg", "CC BY-SA 3.0", "Sriram Narasimhan, silverscreen.in"], "ravikishan": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Ravi_Kissen_at_the_launch_of_T_P_Aggarwal%27s_trade_magazine_%27Blockbuster%27_20.jpg/330px-Ravi_Kissen_at_the_launch_of_T_P_Aggarwal%27s_trade_magazine_%27Blockbuster%27_20.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Ravi_Kissen_at_the_launch_of_T_P_Aggarwal%27s_trade_magazine_%27Blockbuster%27_20.jpg", "CC BY 3.0", "Bollywood Hungama"], "ashutoshrana": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Ashutosh_Rana_2.jpg/330px-Ashutosh_Rana_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Ashutosh_Rana_2.jpg", "CC BY 3.0", "Bollywood Hungama"], "jisshu": ["https://upload.wikimedia.org/wikipedia/commons/9/9b/Jisshu_Sengupta_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Jisshu_Sengupta_(cropped).jpg", "CC BY-SA 3.0", "Bollywood Hungama"], "arvind": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Aravind_Swamy_at_63rd_Filmfare_Awards_2016_%28South%29_Press_Meet.jpg/330px-Aravind_Swamy_at_63rd_Filmfare_Awards_2016_%28South%29_Press_Meet.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Aravind_Swamy_at_63rd_Filmfare_Awards_2016_(South)_Press_Meet.jpg", "CC BY-SA 3.0", "https://silverscreen.in"], "rajamouli": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/SS_Rajamouli%2C_2021.jpg/330px-SS_Rajamouli%2C_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:SS_Rajamouli,_2021.jpg", "CC BY-SA 3.0", "Dani Charles Silverscreen Media Inc. (https://silverscreen.in)"], "trivikram": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Trivikram-srinivas-director.jpg/330px-Trivikram-srinivas-director.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Trivikram-srinivas-director.jpg", "CC BY-SA 4.0", "Dhanunjaya Naidu"], "sukumar": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Sukku-one.jpg/330px-Sukku-one.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Sukku-one.jpg", "CC BY-SA 3.0", "Mkt1988"], "puri": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Puri_Jagannadh_at_Ek_Niranjan_audio_release_event_%28cropped%29.jpg/330px-Puri_Jagannadh_at_Ek_Niranjan_audio_release_event_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Puri_Jagannadh_at_Ek_Niranjan_audio_release_event_(cropped).jpg", "Public domain", "Dammiadejonwo"], "koratala": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Koratala_Siva_%28cropped%29.jpg/330px-Koratala_Siva_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Koratala_Siva_(cropped).jpg", "CC BY 3.0", "Film Companion South"], "boyapati": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Boyapati_Srinu.jpg/330px-Boyapati_Srinu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Boyapati_Srinu.jpg", "CC BY-SA 4.0", "Batthini Vinay Kumar Goud"], "anil": ["https://upload.wikimedia.org/wikipedia/commons/5/56/Anil_Ravipudi_at_71st_National_Film_Awards_%28cropped%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://commons.wikimedia.org/wiki/File:Anil_Ravipudi_at_71st_National_Film_Awards_(cropped)_(cropped).jpg", "GODL-India", "President's Secretariat"], "harish": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Harish_Shankar.jpg/330px-Harish_Shankar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Harish_Shankar.jpg", "CC BY 3.0", "Desiplaza TV USA"], "vamshi": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Vamsi_Paidipally.jpg/330px-Vamsi_Paidipally.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Vamsi_Paidipally.jpg", "CC BY 3.0", "Desiplaza TV USA"], "sekhar": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Shekhar_Kammula.jpg/330px-Shekhar_Kammula.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Shekhar_Kammula.jpg", "CC BY-SA 4.0", "Batthini Vinay Kumar Goud"], "vinayak": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/V._V._Vinayak.jpg/330px-V._V._Vinayak.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:V._V._Vinayak.jpg", "CC BY 3.0", "Desiplaza TV USA"], "dsp": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Devi_sri_prasad.jpg/330px-Devi_sri_prasad.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Devi_sri_prasad.jpg", "CC BY-SA 3.0", "Wurlover"], "thaman": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/S._Thaman_at_Damaal_Dumeel_Audio_Launch.jpg/330px-S._Thaman_at_Damaal_Dumeel_Audio_Launch.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:S._Thaman_at_Damaal_Dumeel_Audio_Launch.jpg", "CC BY-SA 3.0", "Gowrishanker Siva, Silverscreen Media Inc. (https://silverscreen.in)"], "keeravani": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/M._M._Keeravani_at_Inji_Iduppazhagi_Audio_Launch_%28cropped%29.jpg/330px-M._M._Keeravani_at_Inji_Iduppazhagi_Audio_Launch_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:M._M._Keeravani_at_Inji_Iduppazhagi_Audio_Launch_(cropped).jpg", "CC BY-SA 3.0", "Silverscreen Media Inc. (https://silverscreen.in)"], "manisharma": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Manisharma.jpg/330px-Manisharma.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Manisharma.jpg", "CC BY-SA 4.0", "Malliklal"], "mickey": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Mickeyjmeyer.jpg/330px-Mickeyjmeyer.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Mickeyjmeyer.jpg", "CC BY-SA 4.0", "Quietbirdentertainments"], "anirudh": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Anirudh_Ravichander_at_Audi_Ritz_Style_Awards_2017_%28cropped%29.jpg/330px-Anirudh_Ravichander_at_Audi_Ritz_Style_Awards_2017_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Anirudh_Ravichander_at_Audi_Ritz_Style_Awards_2017_(cropped).jpg", "CC BY-SA 3.0", "https://silverscreen.in"], "anup": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Anup_Rubens.jpg/330px-Anup_Rubens.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Anup_Rubens.jpg", "CC BY 3.0", "Telugu Mirchi"], "chakri": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Chakri_%28music_director%29.jpg/330px-Chakri_%28music_director%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Chakri_(music_director).jpg", "CC BY-SA 4.0", "Pranayraj1985"], "bheems": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Bheems_Ceciroleo.jpg/330px-Bheems_Ceciroleo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://commons.wikimedia.org/wiki/File:Bheems_Ceciroleo.jpg", "CC BY-SA 4.0", "MeherKilaru"]};
const P={};
PEOPLE_RAW.trim().split('\n').forEach(l=>{const[id,name,role]=l.split('|').map(s=>s.trim());if(id)P[id]={id,name,role}});
const IDS=Object.keys(P);
const norm=s=>String(s).toLowerCase().replace(/^\s*the\s+/,'').replace(/[^a-z0-9]/g,'')
  .replace(/aa/g,'a').replace(/ee/g,'i').replace(/oo/g,'u').replace(/([bdgkpts])h/g,'$1')
  .replace(/w/g,'v').replace(/y/g,'i').replace(/z/g,'j').replace(/(.)\1+/g,'$1');
const EXTRA={};EXTRA_RAW.trim().split('\n').forEach(l=>{const[id,ts]=l.split('|');ts.split(';').forEach(t=>(EXTRA[t.trim()]=EXTRA[t.trim()]||[]).push(id.trim()))});
const FILMS=FILMS_RAW.trim().split('\n').map(l=>{
  const[t,y,c,a]=l.split('|');
  const ids=[...c.trim().split(/\s+/),...(EXTRA[t.trim()]||[])];delete EXTRA[t.trim()];
  const f={t:t.trim(),y:+y,c:[...new Set(ids)].filter(id=>P[id]),a:a?a.split(';').map(s=>s.trim()):[]};
  const keys=[f.t,...f.a];const pre=f.t.split(':')[0];if(pre!==f.t&&norm(pre).length>=2)keys.push(pre);
  f.k=[...new Set(keys.map(norm))];return f;
}).filter(f=>f.c.length>=2);
if(Object.keys(EXTRA).length)console.warn('unmatched extra titles',Object.keys(EXTRA));
const BY={};IDS.forEach(id=>BY[id]=[]);
FILMS.forEach((f,i)=>f.c.forEach(id=>BY[id].push(i)));
const shares=(a,b)=>BY[a].filter(i=>FILMS[i].c.includes(b));
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[n]}
function findFilms(text){
  const n=norm(text);if(!n)return[];
  const ex=FILMS.map((f,i)=>f.k.includes(n)?i:-1).filter(i=>i>=0);
  if(ex.length)return ex;
  const tol=n.length>=9?2:n.length>=5?1:0;if(!tol)return[];
  return FILMS.map((f,i)=>f.k.some(k=>lev(k,n)<=tol)?i:-1).filter(i=>i>=0);
}
function resolve(text,a,b){
  const c=findFilms(text);if(!c.length)return null;
  const both=c.filter(i=>FILMS[i].c.includes(a)&&FILMS[i].c.includes(b));
  return both.length?{i:both[0],ok:true}:{i:c[0],ok:false};
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
/* the one film a typed title most likely means, or -1 */
function matchFilm(text,want){const c=findFilms(text);if(!c.length)return -1;return want!=null&&c.includes(want)?want:c[0]}
function nmClass(n){return n.length>15?'xs':n.length>10?'s':''}
function card(id,o={}){
  const p=P[id];if(!p)return"";const r=ROLES[p.role];
  const tag=o.btn?'button':'div';
  const attrs=o.btn?` data-act="${o.act||'card'}" data-id="${id}" aria-pressed="${!!o.sel}" aria-label="${esc(p.name)}, ${r.label}"`:'';
  const ph=PHOTOS[id];
  const pic=ph?`<span class="ph"><img src="${esc(ph[0])}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('.card').classList.add('nophoto')"></span><span class="strip">${esc(p.name)}</span>`:'';
  return`<${tag} class="card ${ph?'hasph':''} ${o.size||''} ${o.cls||''}" style="--rc:${r.c};${o.style||''}"${attrs}><span class="rb">${o.label?esc(o.label):r.label}</span>${pic}<span class="art"><span class="nm ${nmClass(p.name)}">${esc(p.name)}</span></span><span class="ft">${o.foot?esc(o.foot):BY[id].length+(BY[id].length===1?' film':' films')+' in the deck'}</span></${tag}>`;
}
/* people graph: shortest chain of films between two people */
const ADJ={};IDS.forEach(a=>ADJ[a]=new Set());FILMS.forEach(f=>f.c.forEach(a=>f.c.forEach(b=>{if(a!==b)ADJ[a].add(b)})));
function path(a,b){if(a===b)return[a];const prev={[a]:null},q=[a];while(q.length){const x=q.shift();for(const y of ADJ[x]){if(y in prev)continue;prev[y]=x;if(y===b){const out=[b];let z=b;while(prev[z]!=null){z=prev[z];out.unshift(z)}return out}q.push(y)}}return null}

/* typed star name -> card id (full names, first/last names and common nicknames) */
const NICK={chiru:'chiranjeevi megastar boss',balayya:'balayya nbk balakrishna',nag:'nag king nagarjuna',venky:'venky victory venkatesh',pspk:'pspk powerstar pawan',mahesh:'mahesh superstar prince',ntr:'ntr tarak jrntr youngtiger',prabhas:'darling rebelstar',bunny:'bunny alluarjun icon',charan:'charan cherry ramcharan',raviteja:'raviteja massmaharaja',nani:'naturalstar',vijayd:'vd rowdy vijay',ram:'ram rapo energeticstar',chay:'chay chaitanya',rana:'rana',sdt:'saitej saidharamtej supremehero',sesh:'sesh adivisesh',siddhu:'tillu',vishwak:'vishwak',sundeep:'sundeep',nikhil:'nikhil',akhil:'akhil',kalyanram:'kalyanram',teja:'teja tejasajja',naveen:'naveen',naresh:'allarinaresh',bellamkonda:'bellamkonda saisreenivas',sam:'sam samantha',kajal:'kajal',anushka:'anushka sweety',tamannaah:'tammu tamanna milky',shruti:'shruti',rashmika:'rashmika',pooja:'pooja',keerthy:'keerthy',saipallavi:'saipallavi',rakul:'rakul',ileana:'ileana',trisha:'trisha',shriya:'shriya',genelia:'genelia',hansika:'hansika',nayan:'nayan nayantara ladysuperstar',nithya:'nithya',sreeleela:'srileela',krithi:'krithishetty krithi',mrunal:'mrunal',raashii:'rashikhanna raashi',anupama:'anupama',regina:'regina',brahmi:'brahmi brahmanandam',ali:'ali',sunil:'sunil',vennela:'vennela vennelakishore',priyadarshi:'darshi priyadarshi',satya:'satya',rahul:'rahulramakrishna',posani:'posani',rajendra:'rajendraprasad natakireeti',prakashraj:'prakashraj',jagapathi:'jagapathi jaggubhai',raoramesh:'raoramesh',kota:'kota',sonusood:'sonusood',rajamouli:'jakkanna ssr rajamouli',trivikram:'guruji trivikram',sukumar:'sukumar sukku',puri:'puri',koratala:'koratala',boyapati:'boyapati',vaitla:'vaitla sreenuvaitla',anil:'anilravipudi',harish:'harishshankar',vamshi:'vamshi',sekhar:'sekharkammula',vinayak:'vinayak vvvinayak',dsp:'dsp devisriprasad rockstar',thaman:'thaman ss thaman',keeravani:'keeravani mmk mmkeeravani',manisharma:'manisharma melodybrahma',mickey:'mickey',anirudh:'anirudh',anup:'anup',chakri:'chakri',bheems:'bheems',fahadh:'fafa fahadh',sudeep:'sudeep kichcha',srihari:'srihari realstar'};
const PKEYS={};IDS.forEach(id=>{const n=P[id].name.toLowerCase().replace(/[^a-z ]/g,' ');const parts=n.split(/\s+/).filter(Boolean);
  PKEYS[id]=new Set([norm(n),...(NICK[id]||'').split(' ').filter(Boolean).map(norm)]);PKEYS[id].parts=parts.filter(w=>w.length>=3).map(norm)});
function findPerson(text){
  const n=norm(text);if(n.length<2)return null;
  let hit=IDS.filter(id=>PKEYS[id].has(n));if(hit.length===1)return hit[0];
  hit=IDS.filter(id=>PKEYS[id].parts.includes(n));if(hit.length===1)return hit[0];
  const tol=n.length>=8?2:n.length>=5?1:0;if(!tol)return null;
  hit=IDS.filter(id=>[...PKEYS[id]].some(k=>lev(k,n)<=tol));return hit.length===1?hit[0]:null;
}
window.TFI={ROLES,P,IDS,FILMS,BY,PHOTOS,norm,lev,findFilms,resolve,matchFilm,shares,esc,shuffle,pick,card,ADJ,path,findPerson};
})();
