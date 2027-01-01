// الترجمة: كل سطر «عربي|هولندي|إنجليزي». {} تعني جزءًا متغيرًا. البرنامج نفسه مكتوب بالعربية، وهذا الملف يبدّل النص على الشاشة.
{
const UI = `
سبّاق|Sabbaaq|Sabbaq
اللغة|Taal|Language
كتم الصوت|Geluid uit|Mute
تشغيل الصوت|Geluid aan|Sound on
حيوانات تتسابق على مضمار|Dieren rennen op een renbaan|Animals racing on a track
جمل|Kameel|Camel
أرنب|Konijn|Rabbit
ثعلب|Vos|Fox
سلحفاة|Schildpad|Turtle
صقر|Valk|Falcon
فيل|Olifant|Elephant
غزال|Gazelle|Gazelle
قط|Kat|Cat
نجمة|Ster|Star
هلال|Halve maan|Crescent
قطرة|Druppel|Drop
ورقة|Blad|Leaf
سؤال واحد|1 vraag|1 question
سؤالان|2 vragen|2 questions
لاعب واحد|1 speler|1 player
لاعبان|2 spelers|2 players
مسابقة واحدة|1 quiz|1 quiz
مسابقتان|2 quizzen|2 quizzes
أحسنت!|Goed gedaan!|Well done!
ما شاء الله!|Ma sha Allah!|Ma sha Allah!
ممتاز!|Uitstekend!|Excellent!
رائع!|Geweldig!|Amazing!
بارك الله فيك!|Barak Allahu fiek!|Barak Allahu feek!
إجابة موفقة!|Knap antwoord!|Great answer!
لا بأس، القادم أفضل|Geeft niet, de volgende gaat beter|No problem, the next one will go better
محاولة طيبة، واصل|Goed geprobeerd, ga zo door|Good try, keep going
ركّز، ستصيب في القادم|Let goed op, de volgende heb je|Focus, you will get the next one
مسجد|Moskee|Mosque
بوصلة|Kompas|Compass
سجادة ونعال|Gebedskleed en sandalen|Prayer rug and sandals
وقت الفجر|Tijd van Fajr|Fajr time
القيام|Staan (qiyaam)|Standing (qiyam)
مصحف|Koran|Quran
الركوع|Buigen (roekoe)|Bowing (ruku)
المحراب|Gebedsnis (mihraab)|Prayer niche (mihrab)
السجود|Knielen (soedjoed)|Prostration (sujud)
سجادة وسبحة|Gebedskleed en gebedskralen|Prayer rug and beads
صديقان يتكلمان|Twee pratende vrienden|Two friends talking
الجلوس|Zitten|Sitting
الكعبة|De Kaaba|The Kaaba
ماء الوضوء|Water voor woedoe|Water for wudu
الكرة الأرضية|Wereldbol|Globe
كوكب|Planeet|Planet
أضف سؤالًا واحدًا على الأقل.|Voeg minstens één vraag toe.|Add at least one question.
نص السؤال فارغ|de vraag is leeg|the question is empty
يحتاج إلى خيارين على الأقل|er zijn minstens twee antwoorden nodig|at least two answers are needed
حدّد الإجابة الصحيحة|kies het goede antwoord|mark the correct answer
اضغط مرة أخرى للتأكيد|Druk nog een keer om te bevestigen|Press again to confirm
أنت داخل مسابقة.|Je zit in een quiz.|You are in a quiz.
خروج|Verlaten|Leave
انضم إلى مسابقة|Doe mee met een quiz|Join a quiz
رمز المسابقة|Quizcode|Quiz code
اسمك الأول|Je voornaam|Your first name
رقمك السري (لمن عنده حساب)|Je geheime nummer (als je een account hebt)|Your secret number (if you have an account)
اختر متسابقك|Kies je dier|Choose your animal
ادخل|Meedoen|Join
المسابقات|Quizzen|Quizzes
حسابات الطلاب|Leerlingaccounts|Student accounts
مسابقة جديدة|Nieuwe quiz|New quiz
تُحفظ مسابقاتك في هذا المتصفح. لنقلها إلى جهاز آخر استخدم «نسخ الأسئلة كنص».|Je quizzen worden in deze browser bewaard. Gebruik ‘Vragen als tekst kopiëren’ om ze naar een ander apparaat over te zetten.|Your quizzes are saved in this browser. Use “Copy questions as text” to move them to another device.
تسجيل الخروج|Uitloggen|Sign out
دخول المعلم|Inloggen voor de leraar|Teacher sign-in
أهلًا بك في السباق|Welkom bij de race|Welcome to the race
ادخل المسابقة|Doe mee met de quiz|Join the quiz
الرمز ستة أرقام.|De code heeft zes cijfers.|The code has six digits.
اكتب اسمك أولًا.|Vul eerst je naam in.|Enter your name first.
لديك مسابقة لم تنتهِ|Je hebt een quiz die nog niet klaar is|You have an unfinished quiz
تابعها|Ga verder|Continue
بلا عنوان|Zonder titel|Untitled
ابدأ|Start|Start
تعديل|Bewerken|Edit
نسخ وتعديل|Kopiëren en bewerken|Copy and edit
حذف|Verwijderen|Delete
حُذفت المسابقة.|Quiz verwijderd.|Quiz deleted.
تراجع|Ongedaan maken|Undo
رجوع|Terug|Back
يُحفظ تلقائيًا|Wordt automatisch bewaard|Saved automatically
عنوان المسابقة|Titel van de quiz|Quiz title
أضف سؤالًا|Vraag toevoegen|Add question
لصق أسئلة كنص|Vragen als tekst plakken|Paste questions as text
نسخ الأسئلة كنص|Vragen als tekst kopiëren|Copy questions as text
السؤال في سطر، وتحته الخيارات. ضع * قبل الإجابة الصحيحة، واترك سطرًا فارغًا بين الأسئلة.|Zet de vraag op één regel met de antwoorden eronder. Zet een * voor het goede antwoord en laat een lege regel tussen de vragen.|Put the question on one line with the answers below it. Put * before the correct answer and leave an empty line between questions.
ما عاصمة المغرب؟\\nالدار البيضاء\\n*الرباط\\nفاس|Wat is de hoofdstad van Marokko?\\nCasablanca\\n*Rabat\\nFes|What is the capital of Morocco?\\nCasablanca\\n*Rabat\\nFez
أضفها|Toevoegen|Add them
لم أجد أسئلة. تأكد من السطر الفارغ بين كل سؤالين.|Geen vragen gevonden. Controleer de lege regel tussen de vragen.|No questions found. Check the empty line between questions.
نُسخت الأسئلة.|Vragen gekopieerd.|Questions copied.
انسخ النص من المربع.|Kopieer de tekst uit het vak.|Copy the text from the box.
الوقت|Tijd|Time
الصورة|Afbeelding|Picture
بلا صورة|Geen afbeelding|No picture
اكتب السؤال|Typ de vraag|Type the question
خيار|Antwoord|Answer
خيار إضافي|Extra antwoord|Extra answer
صحيح|Goed|Correct
صح أو خطأ|Waar of niet waar|True or false
للأعلى|Omhoog|Up
للأسفل|Omlaag|Down
تكرار|Dupliceren|Duplicate
حُذف السؤال.|Vraag verwijderd.|Question deleted.
كل لاعب من جهازه|Iedereen op een eigen apparaat|Everyone on their own device
يمسح اللاعب رمز QR أو يفتح الرابط، يكتب اسمه، ويلعب. لا يحتاج إلى حساب.|De speler scant de QR-code of opent de link, vult een naam in en speelt mee. Een account is niet nodig.|Players scan the QR code or open the link, enter a name and play. No account needed.
افتح غرفة برمز|Open een kamer met code|Open a room with a code
شاشة واحدة للجميع|Eén scherm voor iedereen|One screen for everyone
فرق تجيب باللمس على الشاشة نفسها، أو يسجّل المقدّم إجاباتها. فريق واحد يعني لعبًا فرديًا.|Teams antwoorden door het scherm aan te raken, of de leraar voert hun antwoorden in. Met één team speel je alleen.|Teams answer by touching the screen, or the teacher enters their answers. One team means playing solo.
أضف فريقًا|Team toevoegen|Add team
ابدأ هنا|Start hier|Start here
اخلط ترتيب الأسئلة والخيارات|Vragen en antwoorden husselen|Shuffle questions and answers
غيّر المتسابق|Ander dier kiezen|Change animal
جارٍ فتح الغرفة…|Kamer openen…|Opening the room…
لا توجد مسابقة بهذا الرمز. تأكد من الأرقام.|Er is geen quiz met deze code. Controleer de cijfers.|There is no quiz with this code. Check the digits.
انتهى تسجيل الدخول. ادخل من جديد.|Je bent uitgelogd. Log opnieuw in.|You have been signed out. Sign in again.
هذه المسابقة مفتوحة على جهاز آخر. أنهها هناك، ثم انتظر دقيقة.|Deze quiz staat open op een ander apparaat. Stop hem daar en wacht een minuut.|This quiz is open on another device. End it there, then wait a minute.
اكتمل عدد اللاعبين في هذه الغرفة.|Deze kamer is vol.|This room is full.
تعذّر الاتصال. تحقق من الإنترنت وجرّب مرة أخرى.|Geen verbinding. Controleer het internet en probeer het opnieuw.|Could not connect. Check your internet and try again.
اسم المستخدم|Gebruikersnaam|Username
كلمة السر|Wachtwoord|Password
دخول|Inloggen|Sign in
أنا طالب، أريد اللعب|Ik ben leerling, ik wil spelen|I am a student, I want to play
محاولات كثيرة. انتظر عشر دقائق.|Te veel pogingen. Wacht tien minuten.|Too many attempts. Wait ten minutes.
الاسم أو كلمة السر غير صحيحة.|Naam of wachtwoord klopt niet.|Wrong name or password.
تعذّر الاتصال. جرّب مرة أخرى.|Geen verbinding. Probeer het opnieuw.|Could not connect. Try again.
نسخ القائمة|Lijst kopiëren|Copy list
لكل طالب اسم ورقم سري من أربعة أرقام يكتبهما عند الدخول. تُحفظ إجاباته ونقاطه من كل مسابقة. كل شيء محفوظ في هذا المتصفح فقط، وليس على الإنترنت، فاحفظ نسخة من وقت لآخر.|Elke leerling heeft een naam en een geheim nummer van vier cijfers om mee te doen. De antwoorden en punten van elke quiz worden bewaard. Alles staat alleen in deze browser, niet op internet, dus maak af en toe een back-up.|Each student has a name and a four-digit secret number to join with. Answers and points from every quiz are saved. Everything is kept only in this browser, not on the internet, so save a backup now and then.
جدول النتائج|Resultaten (Excel)|Results table
حفظ نسخة|Back-up maken|Save backup
استرجاع نسخة|Back-up terugzetten|Restore backup
الإجابات والدرجات|Antwoorden en scores|Answers and scores
مجموع النقاط|Totaal punten|Total points
عدد المسابقات|Aantal quizzen|Number of quizzes
إجابات صحيحة|Goede antwoorden|Correct answers
لم يُجب|Niet beantwoord|No answer
الصواب:|Goed was:|Correct:
لا توجد نتائج بعد.|Nog geen resultaten.|No results yet.
لا توجد نتائج بعد. تظهر هنا بعد أول مسابقة يلعبها بحسابه.|Nog geen resultaten. Ze verschijnen hier na de eerste quiz met dit account.|No results yet. They appear here after the first quiz played with this account.
حُفظت النسخة في مجلد التنزيلات.|Back-up opgeslagen in je map Downloads.|Backup saved in your Downloads folder.
هذا الملف ليس نسخة من البرنامج.|Dit bestand is geen back-up van dit programma.|This file is not a backup from this program.
سيستبدل الملف القائمة والنتائج الحالية.|Het bestand vervangt de huidige lijst en resultaten.|The file will replace the current list and results.
استبدل|Vervangen|Replace
تم الاسترجاع.|Teruggezet.|Restored.
اسمح بالدخول للطلاب المسجلين فقط|Laat alleen leerlingen met een account toe|Only let registered students in
اسم الطالب|Naam van de leerling|Student name
أضف الطالب|Leerling toevoegen|Add student
الرقم السري|Geheim nummer|Secret number
رقم جديد|Nieuw nummer|New number
الخصوصية|Privacy|Privacy
لتغيير رقم طالب، اضغط على رقمه واكتب الرقم الجديد.|Wil je een nummer wijzigen? Tik op het nummer van de leerling en typ het nieuwe nummer.|To change a student’s number, tap it and type the new one.
أرقام جديدة للجميع|Nieuwe nummers voor iedereen|New numbers for everyone
حُفظ الرقم الجديد.|Nieuw nummer bewaard.|New number saved.
الرقم السري أربعة أرقام. بقي الرقم القديم.|Een geheim nummer heeft vier cijfers. Het oude nummer blijft staan.|The secret number has four digits. The old number was kept.
صار لكل طالب رقم جديد. انسخ القائمة وأرسل لكل طالب رقمه.|Elke leerling heeft een nieuw nummer. Kopieer de lijst en geef elke leerling zijn nummer.|Every student has a new number. Copy the list and give each student their number.
اختر الإجابة|Kies het antwoord|Pick the answer
اختر الإجابة الصحيحة بسرعة.|Kies snel het goede antwoord.|Pick the right answer, fast.
صح أم خطأ؟|Waar of niet waar?|True or false?
هل الجملة صحيحة؟|Klopt deze zin?|Is the sentence true?
خمّن الرقم|Raad het getal|Guess the number
حرّك الشريط. كلما اقتربت زادت نقاطك.|Verschuif de balk. Hoe dichterbij, hoe meer punten.|Move the slider. The closer you get, the more points.
رتّب|Op volgorde|Put in order
اضغط الإجابات بالترتيب من الأول إلى الأخير.|Tik de antwoorden aan, van eerste naar laatste.|Tap the answers from first to last.
الصورة المخفية|De verborgen foto|Hidden picture
تنكشف الصورة شيئًا فشيئًا. من يعرفها أولًا؟|De foto komt stukje bij beetje tevoorschijn. Wie ziet het als eerste?|The picture appears bit by bit. Who spots it first?
نقاط مضاعفة|Dubbele punten|Double points
أقل|Minder|Less
أكثر|Meer|More
إجابتك|Jouw antwoord|Your answer
أرسل إجابتي|Verstuur mijn antwoord|Send my answer
تم|Klaar|Done
نوع السؤال|Soort vraag|Question type
الإجابة|Antwoord|Answer
أصغر رقم|Laagste getal|Lowest number
أكبر رقم|Hoogste getal|Highest number
الوحدة|Eenheid|Unit
الرقم الدقيق فقط يُحسب صحيحًا|Alleen het exacte getal telt als goed|Only the exact number counts as correct
الخطوة 1|Stap 1|Step 1
الخطوة 2|Stap 2|Step 2
الخطوة 3|Stap 3|Step 3
الخطوة 4|Stap 4|Step 4
اكتب الخطوات بترتيبها الصحيح. يخلطها البرنامج على هواتف الطلاب.|Typ de stappen in de goede volgorde. Op de telefoons staan ze door elkaar.|Type the steps in the right order. They are shuffled on the students’ phones.
اكتب إجابة بين أصغر رقم وأكبر رقم|het antwoord moet tussen het laagste en hoogste getal liggen|the answer must be between the lowest and highest number
يحتاج إلى ثلاث خطوات على الأقل|er zijn minstens drie stappen nodig|at least three steps are needed
اختر الصورة المخفية|kies de verborgen foto|choose the hidden picture
اقتربت!|Bijna!|So close!
اقتربتم كثيرًا!|Jullie zaten er dichtbij!|You were all so close!
؟|?|?
أبطال الصف|Kampioenen van de klas|Class champions
رابط الطلاب|Link voor leerlingen|Student link
نُسخ رابط الطلاب.|Link voor leerlingen gekopieerd.|Student link copied.
ابدأ من الصفر، أو انسخ واحدة جاهزة وعدّلها.|Begin met een lege quiz of kopieer een voorbeeld en pas het aan.|Start from scratch, or copy a ready-made one and edit it.
امسح الرمز بكاميرا الهاتف، أو افتح العنوان|Scan de code met je telefoon, of ga naar|Scan the code with your phone, or go to
واكتب الرمز|en vul de code in|and enter the code
إرسال عبر واتساب|Delen via WhatsApp|Share on WhatsApp
انضم إلى المسابقة|Doe mee met de quiz|Join the quiz
المركز|Plaats|Place
طباعة الشهادات|Certificaten afdrukken|Print certificates
شهادة تقدير|Certificaat|Certificate
تُمنح هذه الشهادة إلى|Dit certificaat is voor|This certificate is awarded to
للمشاركة في مسابقة|voor deelname aan de quiz|for taking part in the quiz
توقيع المعلم|Handtekening leraar|Teacher’s signature
جارٍ الحفظ في حسابك…|Wordt bewaard in je account…|Saving to your account…
محفوظ في حسابك|Bewaard in je account|Saved to your account
تعذّر تحميل حسابك. تعمل الآن بالنسخة المحفوظة في هذا المتصفح.|Je account kon niet worden geladen. Je werkt nu met de kopie in deze browser.|Your account could not be loaded. You are now using the copy in this browser.
لم يُحفظ آخر تعديل بعد. تحقق من الإنترنت ثم جرّب مرة أخرى.|Je laatste wijziging is nog niet bewaard. Controleer je internet en probeer het opnieuw.|Your last change is not saved yet. Check your internet and try again.
اكتب عنوان إيميل صحيحًا.|Vul een geldig e-mailadres in.|Enter a valid email address.
كلمة السر ثمانية أحرف على الأقل.|Het wachtwoord heeft minstens acht tekens.|The password needs at least eight characters.
كلمة السر الحالية غير صحيحة.|Het huidige wachtwoord klopt niet.|The current password is wrong.
كلمة السر غير صحيحة.|Het wachtwoord klopt niet.|The password is wrong.
انتهى هذا الرابط أو استُعمل من قبل. اطلب رابطًا جديدًا.|Deze link is verlopen of al gebruikt. Vraag een nieuwe aan.|This link has expired or was already used. Ask for a new one.
لهذا الإيميل حساب من قبل. سجّل الدخول.|Er is al een account met dit e-mailadres. Log in.|There is already an account with this email. Sign in.
محاولات كثيرة. انتظر قليلًا ثم جرّب.|Te veel pogingen. Wacht even en probeer het opnieuw.|Too many attempts. Wait a while and try again.
إظهار|Tonen|Show
إخفاء|Verbergen|Hide
حسابي|Mijn account|My account
الإيميل|E-mailadres|Email
مسابقاتك وطلابك ونتائجهم محفوظة في هذا الحساب، وتجدها على أي جهاز تدخل منه.|Je quizzen, leerlingen en hun resultaten staan in dit account. Je vindt ze terug op elk apparaat waarop je inlogt.|Your quizzes, students and their results are saved in this account. You will find them on any device you sign in on.
تغيير كلمة السر|Wachtwoord wijzigen|Change password
كلمة السر الحالية|Huidig wachtwoord|Current password
كلمة السر الجديدة|Nieuw wachtwoord|New password
غيّرها|Wijzigen|Change it
حذف الحساب|Account verwijderen|Delete account
يُحذف الحساب وكل ما فيه نهائيًا: المسابقات والطلاب والنتائج. لا يمكن التراجع.|Je account en alles erin wordt voorgoed verwijderd: quizzen, leerlingen en resultaten. Dit kan niet ongedaan worden gemaakt.|The account and everything in it is deleted for good: quizzes, students and results. This cannot be undone.
احذف حسابي|Verwijder mijn account|Delete my account
تغيّرت كلمة السر. خرج حسابك من الأجهزة الأخرى.|Wachtwoord gewijzigd. Je bent op andere apparaten uitgelogd.|Password changed. You are signed out on other devices.
حُذف حسابك وكل بياناته.|Je account en alle gegevens zijn verwijderd.|Your account and all its data are deleted.
حسابات المعلمين|Lerarenaccounts|Teacher accounts
من نسي كلمة السر، انسخ له رابطًا وأرسله. يعمل الرابط مرة واحدة ولمدة يوم.|Is iemand het wachtwoord vergeten? Kopieer een link en stuur die op. De link werkt één keer en is een dag geldig.|If someone forgot their password, copy a link and send it to them. It works once and lasts one day.
رابط كلمة سر جديدة|Link voor nieuw wachtwoord|New password link
لم ينشئ أحد حسابًا بعد.|Er zijn nog geen accounts.|No accounts yet.
نُسخ الرابط. أرسله لصاحب الحساب فقط.|Link gekopieerd. Stuur hem alleen naar de eigenaar van het account.|Link copied. Send it only to the account owner.
كلمة سر جديدة|Nieuw wachtwoord|New password
احفظها وادخل|Opslaan en inloggen|Save and sign in
حساب جديد|Nieuw account|New account
إنشاء حساب|Account maken|Create account
أنشئ حسابي|Maak mijn account|Create my account
الإيميل أو اسم المستخدم|E-mailadres of gebruikersnaam|Email or username
ثمانية أحرف على الأقل. لا تستعمل كلمة سر إيميلك.|Minstens acht tekens. Gebruik niet het wachtwoord van je e-mail.|At least eight characters. Do not use your email password.
الحساب للمعلمين والأهل. الطلاب يلعبون بلا حساب.|Accounts zijn voor leraren en ouders. Leerlingen spelen zonder account.|Accounts are for teachers and parents. Students play without one.
نسيت كلمة السر؟ اطلب رابطًا جديدًا من مدير الموقع.|Wachtwoord vergeten? Vraag de beheerder om een nieuwe link.|Forgot your password? Ask the site admin for a new link.
لكل طالب اسم ورقم سري من أربعة أرقام يكتبهما عند الدخول. تُحفظ إجاباته ونقاطه من كل مسابقة. كل شيء محفوظ في حسابك.|Elke leerling heeft een naam en een geheim nummer van vier cijfers om mee in te loggen. Antwoorden en punten van elke quiz worden bewaard. Alles staat in je account.|Each student has a name and a four-digit secret number to sign in with. Answers and points from every quiz are kept. Everything is saved in your account.
إن دخل المعلم بحساب إيميل، تُحفظ قائمة الطلاب وإجاباتهم ونتائجهم في حسابه. وإلا فتبقى في متصفحه فقط. ويستطيع حذفها متى شاء.|Logt de leraar in met een e-mailaccount, dan staan de leerlingenlijst, antwoorden en resultaten in dat account. Anders blijven ze alleen in de browser. De leraar kan ze altijd verwijderen.|If the teacher signs in with an email account, the student list, answers and results are kept in that account. Otherwise they stay only in the browser. The teacher can delete them at any time.
حساب المعلم|Account van de leraar|Teacher account
نحفظ الإيميل وبصمة مشفّرة لكلمة السر، لا كلمة السر نفسها. يرى مدير الموقع قائمة الإيميلات ليساعد من نسي كلمة السر.|We bewaren het e-mailadres en een versleutelde afdruk van het wachtwoord, niet het wachtwoord zelf. De beheerder ziet de lijst met e-mailadressen om te helpen bij een vergeten wachtwoord.|We store the email address and a one-way hash of the password, never the password itself. The site admin can see the list of emails to help with forgotten passwords.
يستطيع المعلم حذف حسابه وكل ما فيه بنفسه من صفحة «حسابي».|De leraar kan het account en alles erin zelf verwijderen via ‘Mijn account’.|Teachers can delete their account and everything in it themselves from “My account”.
صفحة الطلاب|Pagina voor leerlingen|Student page
رقمك السري|Je geheime nummer|Your secret number
إن كان لك حساب|als je een account hebt|if you have an account
مجاني، بلا إعلانات ولا تتبّع.|Gratis, zonder advertenties of tracking.|Free, with no ads or tracking.
أهلًا بك|Welkom|Welcome
اختر مسابقة وابدأ، أو اصنع واحدة جديدة.|Kies een quiz en start, of maak een nieuwe.|Pick a quiz and start, or make a new one.
الطلاب|Leerlingen|Students
مسابقات مسجّلة|Gespeelde quizzen|Quizzes played
الأعلى نقاطًا|Meeste punten|Top scorer
مسابقاتك|Jouw quizzen|Your quizzes
مسابقات جاهزة|Kant-en-klare quizzen|Ready-made quizzes
لم تصنع مسابقة بعد. ابدأ من الصفر، أو انسخ واحدة جاهزة وعدّلها.|Je hebt nog geen quiz gemaakt. Begin met een lege quiz of kopieer een voorbeeld en pas het aan.|You have not made a quiz yet. Start from scratch, or copy a ready-made one and edit it.
ماذا يكتب الطالب؟|Wat vult een leerling in?|What does a student enter?
اسمه الأول، ورقمه السري إن كان له حساب. لا نطلب بريدًا ولا هاتفًا ولا صورة.|Een voornaam, en een geheim nummer als er een account is. We vragen geen e-mailadres, telefoonnummer of foto.|A first name, and a secret number if they have an account. We do not ask for an email, phone number or photo.
أين تذهب البيانات؟|Waar gaan de gegevens heen?|Where does the data go?
يمرّ الاسم والإجابات عبر الخادم إلى شاشة المعلم أثناء المسابقة فقط، ولا يحفظها الخادم.|Naam en antwoorden gaan alleen tijdens de quiz via de server naar het scherm van de leraar. De server bewaart ze niet.|The name and answers pass through the server to the teacher’s screen only during the quiz. The server does not store them.
يحفظ متصفح المعلم قائمة الطلاب ونتائجهم على جهازه، ويستطيع حذفها متى شاء.|De browser van de leraar bewaart de leerlingenlijst en resultaten op het eigen apparaat. De leraar kan die altijd verwijderen.|The teacher’s browser keeps the student list and results on their own device. The teacher can delete them at any time.
من يرى الاسم؟|Wie ziet de naam?|Who sees the name?
يظهر الاسم والترتيب على شاشة المعلم، فيراهما من يشاهد تلك الشاشة.|Naam en plaats staan op het scherm van de leraar. Iedereen die dat scherm ziet, ziet ze ook.|The name and ranking appear on the teacher’s screen, so anyone watching that screen can see them.
الإعلانات والتتبع|Advertenties en tracking|Ads and tracking
لا إعلانات ولا أدوات تتبّع. ملف تعريف الارتباط الوحيد هو لدخول المعلم.|Geen advertenties en geen tracking. De enige cookie is voor het inloggen van de leraar.|No ads and no tracking. The only cookie is for the teacher sign-in.
تستضيف الموقع شركة Render، وقد تسجّل عناوين الإنترنت لأسباب تقنية.|De site draait bij Render, dat om technische redenen IP-adressen kan vastleggen.|The site is hosted by Render, which may log IP addresses for technical reasons.
أضف|Toevoegen|Add
اسم الطالب، أو عدة أسماء: كل اسم في سطر|Naam van de leerling, of meer namen: één per regel|Student name, or several names: one per line
رقم سري واحد للجميع|Eén geheim nummer voor iedereen|One secret number for everyone
طبّقه على الجميع|Voor iedereen instellen|Apply to everyone
رقم مختلف لكل طالب|Ander nummer per leerling|Different number per student
اكتب أربعة أرقام.|Vul vier cijfers in.|Enter four digits.
صار الرقم واحدًا لكل الطلاب.|Alle leerlingen hebben nu hetzelfde nummer.|All students now have the same number.
بعض الأسماء موجودة من قبل. أضف حرفًا أو لقبًا للتمييز.|Sommige namen bestaan al. Voeg een letter of achternaam toe.|Some names already exist. Add a letter or last name.
لم تضف أي طالب بعد.|Je hebt nog geen leerlingen toegevoegd.|You have not added any students yet.
أضف الطلاب أولًا، وإلا فلن يستطيع أحد الدخول.|Voeg eerst leerlingen toe, anders kan niemand meedoen.|Add students first, otherwise nobody can join.
هذا الاسم موجود. أضف حرفًا أو لقبًا للتمييز.|Deze naam bestaat al. Voeg een letter of achternaam toe.|This name already exists. Add a letter or last name.
حُذف الحساب.|Account verwijderd.|Account deleted.
نُسخت الأسماء والأرقام.|Namen en nummers gekopieerd.|Names and numbers copied.
تعذّر النسخ.|Kopiëren lukte niet.|Could not copy.
انقطع الاتصال بالغرفة.|De verbinding met de kamer is verbroken.|The connection to the room was lost.
بانتظار أول متسابق…|Wachten op de eerste speler…|Waiting for the first player…
الرمز|Code|Code
ملء الشاشة|Volledig scherm|Full screen
إنهاء|Stoppen|End
ملء الشاشة غير متاح هنا.|Volledig scherm werkt hier niet.|Full screen is not available here.
افتح الرابط واكتب الرمز|Open de link en vul de code in|Open the link and enter the code
نسخ رابط الدخول|Link kopiëren|Copy join link
ابدأ السباق|Start de race|Start the race
اضغط على لاعب لإخراجه.|Druk op een speler om hem te verwijderen.|Press a player to remove them.
نُسخ الرابط.|Link gekopieerd.|Link copied.
دعاء الاستفتاح|Openingssmeekbede (doe'a al-istiftaah)|Opening supplication (du'a al-istiftah)
ثانية|seconden|seconds
اكشف الإجابة الآن|Toon het antwoord nu|Show the answer now
سُجّلت الإجابة|Antwoord ontvangen|Answer saved
انتهى الوقت|De tijd is om|Time is up
سؤال صعب! ركّزوا في القادم|Moeilijke vraag! Let goed op bij de volgende|Hard question! Focus on the next one
الترتيب|Tussenstand|Standings
ترتيب السباق|Stand van de race|Race standings
النتيجة النهائية|Einduitslag|Final result
السؤال التالي|Volgende vraag|Next question
منصة الفائزين|Winnaarspodium|Winners’ podium
انتهت المسابقة|De quiz is klaar|The quiz is over
بقية المتسابقين|De andere spelers|The other players
نسبة الإصابة في كل سؤال|Percentage goed per vraag|Percentage correct per question
العبوا مرة أخرى|Nog een keer spelen|Play again
الرئيسية|Startpagina|Home
جارٍ الدخول…|Bezig met meedoen…|Joining…
بانتظار المعلم|Wachten op de leraar|Waiting for the teacher
ستدخل تلقائيًا عندما يفتح المسابقة.|Je doet vanzelf mee zodra de quiz opengaat.|You will join automatically when the quiz opens.
العب وحدي الآن|Nu alleen spelen|Play alone now
انقطع اتصال المضيف|De leraar is de verbinding kwijt|The teacher lost connection
لا توجد مسابقة بهذا الرمز|Er is geen quiz met deze code|There is no quiz with this code
ستعود تلقائيًا إن رجع.|Het gaat vanzelf verder als de leraar terug is.|It continues automatically when the teacher is back.
تأكد من الرمز، أو انتظر حتى يفتح المضيف الغرفة.|Controleer de code of wacht tot de leraar de kamer opent.|Check the code, or wait until the teacher opens the room.
انقطع الاتصال|Verbinding verbroken|Connection lost
أعد فتح الصفحة للمتابعة.|Open de pagina opnieuw om verder te gaan.|Reopen the page to continue.
أخرجك المضيف من المسابقة.|De leraar heeft je uit de quiz gehaald.|The teacher removed you from the quiz.
الاسم أو الرقم السري غير صحيح. اسأل المعلم.|Naam of geheim nummer klopt niet. Vraag het de leraar.|Wrong name or secret number. Ask the teacher.
أنت على خط الانطلاق|Je staat aan de start|You are at the starting line
استعد…|Maak je klaar…|Get ready…
لم تصل إجابتك. تحقق من الاتصال.|Je antwoord is niet aangekomen. Controleer de verbinding.|Your answer did not arrive. Check your connection.
أُرسلت إجابتك|Antwoord verstuurd|Answer sent
السباق جارٍ|De race is bezig|The race is on
ستشارك في السؤال التالي.|Je doet mee vanaf de volgende vraag.|You will join from the next question.
إجابتان متتاليتان|2 goede antwoorden op rij|2 correct answers in a row
الإجابة الصحيحة:|Het goede antwoord:|The correct answer:
فزت بالسباق!|Je hebt de race gewonnen!|You won the race!
سؤال {} من {}|Vraag {1} van {2}|Question {1} of {2}
السؤال {}: {}.|Vraag {1}: {2}.|Question {1}: {2}.
السؤال {}|Vraag {1}|Question {1}
نص السؤال {}|Tekst van vraag {1}|Text of question {1}
الخيار {}|Antwoord {1}|Answer {1}
اسم الفريق {}|Naam van team {1}|Name of team {1}
{} ثانية|{1} seconden|{1} seconds
أجاب {} من {}|{1} van {2} beantwoord|{1} of {2} answered
أصاب {} من {} · الأقرب: {}|{1} van {2} goed · Dichtstbij: {3}|{1} of {2} correct · Closest: {3}
ما شاء الله، أصاب الجميع! · الأقرب: {}|Ma sha Allah, iedereen goed! · Dichtstbij: {1}|Ma sha Allah, everyone got it! · Closest: {1}
أصاب {} من {} · الأسرع: {}|{1} van {2} goed · Snelste: {3}|{1} of {2} correct · Fastest: {3}
ما شاء الله، أصاب الجميع! · الأسرع: {}|Ma sha Allah, iedereen goed! · Snelste: {1}|Ma sha Allah, everyone got it! · Fastest: {1}
وخلفهم {} آخرون|En nog {1} anderen|And {1} more behind them
رصيدك {} · ترتيبك {}|Score {1} · Plaats {2}|Score {1} · Place {2}
رصيدك {}|Score {1}|Score {1}
ترتيبك {}|Je staat op plaats {1}|You are in place {1}
أحسنت! أنهيت السباق في المركز {}|Goed gedaan! Je eindigde op plaats {1}|Well done! You finished in place {1}
{} نقطة · {}|{1} punten · {2}|{1} points · {2}
{} نقطة|{1} punten|{1} points
{} · مثال جاهز|{1} · voorbeeld|{1} · example
أُضيف {}، منها {} بلا إجابة صحيحة محددة.|{1} toegevoegd, waarvan {2} zonder goed antwoord.|{1} added, {2} without a correct answer.
أُضيف {}.|{1} toegevoegd.|{1} added.
{} أسئلة|{1} vragen|{1} questions
{} سؤالًا|{1} vragen|{1} questions
{} لاعبين|{1} spelers|{1} players
{} لاعبًا|{1} spelers|{1} players
{} مسابقات|{1} quizzen|{1} quizzes
{} مسابقة|{1} quizzen|{1} quizzes
{} إجابات متتالية|{1} goede antwoorden op rij|{1} correct answers in a row
{} إجابة متتالية|{1} goede antwoorden op rij|{1} correct answers in a row
إخراج {}|{1} verwijderen|Remove {1}
{} من {}|{1} van {2}|{1} of {2}
{} +{}|{1} +{2}|{1} +{2}
، {}|, {1}|, {1}
{}: {}|{1}: {2}|{1}: {2}`;
// نصوص المسابقات الجاهزة وأسماء الفرق
const QZ = `
صح|Waar|True
خطأ|Niet waar|False
لاعب|Speler|Player
الفريق الأول|Team 1|Team 1
الفريق الثاني|Team 2|Team 2
فريق جمل|Team Kameel|Team Camel
فريق أرنب|Team Konijn|Team Rabbit
فريق ثعلب|Team Vos|Team Fox
فريق سلحفاة|Team Schildpad|Team Turtle
فريق صقر|Team Valk|Team Falcon
فريق فيل|Team Olifant|Team Elephant
فريق غزال|Team Gazelle|Team Gazelle
فريق قط|Team Kat|Team Cat
فقه الصلاة|Het gebed (fiqh)|The prayer (fiqh)
كم صلاة فرضها الله علينا في اليوم والليلة؟|Hoeveel gebeden heeft Allah ons per dag verplicht gesteld?|How many prayers a day has Allah made obligatory for us?
ثلاث|Drie|Three
أربع|Vier|Four
خمس|Vijf|Five
ست|Zes|Six
إلى أين نتجه عندما نصلي؟|Waar richten wij ons naartoe als we bidden?|Which way do we face when we pray?
إلى الكعبة|Naar de Kaaba|Towards the Kaaba
إلى المدينة المنورة|Naar Medina|Towards Madinah
إلى المسجد الأقصى|Naar de Aqsa-moskee|Towards Al-Aqsa Mosque
إلى أي جهة نريد|Waarheen we maar willen|Any direction we like
ماذا نفعل قبل الصلاة لنكون على طهارة؟|Wat doen we voor het gebed om rein te zijn?|What do we do before prayer to be in a state of purity?
نأكل|We eten|We eat
نتوضأ|We verrichten de woedoe|We make wudu
ننام|We slapen|We sleep
نقرأ قصة|We lezen een verhaal|We read a story
كم ركعة في صلاة الفجر المفروضة؟|Hoeveel rak'aat heeft het verplichte Fajr-gebed?|How many rak'ahs are in the obligatory Fajr prayer?
أربع ركعات|Vier rak'aat|Four rak'ahs
ثلاث ركعات|Drie rak'aat|Three rak'ahs
ركعة واحدة|Eén rak'a|One rak'ah
ركعتان|Twee rak'aat|Two rak'ahs
بماذا نبدأ الصلاة؟|Waarmee beginnen we het gebed?|How do we begin the prayer?
بالسجود|Met de soedjoed|With sujud
بالتسليم|Met de tasliem (de groet)|With the taslim (the greeting)
بقول «الله أكبر»|Door ‘Allahoe akbar’ te zeggen|By saying “Allahu akbar”
بالتشهد|Met de tasjahhoed|With the tashahhud
ما السورة التي نقرؤها في كل ركعة؟|Welke soera lezen we in elke rak'a?|Which surah do we recite in every rak'ah?
الإخلاص|Al-Ichlaas|Al-Ikhlas
الفاتحة|Al-Faatiha|Al-Fatihah
الناس|An-Naas|An-Nas
الكوثر|Al-Kauthar|Al-Kawthar
ماذا نقول في الركوع؟|Wat zeggen we in de roekoe (buiging)?|What do we say in ruku (bowing)?
سبحان ربي العظيم|Soebhaana Rabbiyal-'Adhiem|Subhana Rabbiyal-'Adhim
سبحان ربي الأعلى|Soebhaana Rabbiyal-A'laa|Subhana Rabbiyal-A'la
السلام عليكم ورحمة الله|As-salaamoe 'alaykoem wa rahmatoellaah|As-salamu 'alaykum wa rahmatullah
سمع الله لمن حمده|Sami'a Allaahoe liman hamidah|Sami'a Allahu liman hamidah
ماذا يقول الإمام عندما يرفع من الركوع؟|Wat zegt de imam als hij omhoogkomt uit de roekoe?|What does the imam say when rising from ruku?
ماذا نقول في السجود؟|Wat zeggen we in de soedjoed?|What do we say in sujud?
كم مرة نسجد في الركعة الواحدة؟|Hoe vaak doen we soedjoed in één rak'a?|How many times do we prostrate in one rak'ah?
مرة واحدة|Eén keer|Once
مرتين|Twee keer|Twice
ثلاث مرات|Drie keer|Three times
أربع مرات|Vier keer|Four times
يجوز أن نتكلم مع أصدقائنا أثناء الصلاة.|We mogen tijdens het gebed met onze vrienden praten.|We may talk with our friends during prayer.
بماذا ننهي الصلاة؟|Waarmee sluiten we het gebed af?|How do we end the prayer?
بالركوع|Met de roekoe|With ruku
بتكبيرة الإحرام|Met de openingstakbier|With the opening takbir
بقراءة الفاتحة|Met het lezen van Al-Faatiha|By reciting Al-Fatihah
حول العالم|Rond de wereld|Around the world
ما أكبر محيط في العالم؟|Wat is de grootste oceaan ter wereld?|What is the largest ocean in the world?
المحيط الأطلسي|Atlantische Oceaan|Atlantic Ocean
المحيط الهادئ|Stille Oceaan|Pacific Ocean
المحيط الهندي|Indische Oceaan|Indian Ocean
المحيط المتجمد الشمالي|Noordelijke IJszee|Arctic Ocean
ما عاصمة اليابان؟|Wat is de hoofdstad van Japan?|What is the capital of Japan?
كيوتو|Kyoto|Kyoto
سيول|Seoel|Seoul
أوساكا|Osaka|Osaka
طوكيو|Tokio|Tokyo
في أي قارة تقع مصر في معظمها؟|In welk werelddeel ligt het grootste deel van Egypte?|On which continent is most of Egypt?
أفريقيا|Afrika|Africa
آسيا|Azië|Asia
أوروبا|Europa|Europe
أمريكا الجنوبية|Zuid-Amerika|South America
ما أعلى جبل في العالم فوق سطح البحر؟|Wat is de hoogste berg ter wereld boven zeeniveau?|What is the highest mountain in the world above sea level?
كليمنجارو|Kilimanjaro|Kilimanjaro
إيفرست|Mount Everest|Mount Everest
أرارات|Ararat|Ararat
مون بلان|Mont Blanc|Mont Blanc
أمستردام هي عاصمة هولندا.|Amsterdam is de hoofdstad van Nederland.|Amsterdam is the capital of the Netherlands.
ما أكبر دولة في العالم مساحةً؟|Wat is het grootste land ter wereld qua oppervlakte?|What is the largest country in the world by area?
كندا|Canada|Canada
الصين|China|China
روسيا|Rusland|Russia
البرازيل|Brazilië|Brazil
أي مدينة تقع على قارتين؟|Welke stad ligt in twee werelddelen?|Which city lies on two continents?
إسطنبول|Istanbul|Istanbul
روما|Rome|Rome
دمشق|Damascus|Damascus
مدريد|Madrid|Madrid
علوم وطبيعة|Natuur en wetenschap|Science and nature
أي كوكب هو الأقرب إلى الشمس؟|Welke planeet staat het dichtst bij de zon?|Which planet is closest to the sun?
الزهرة|Venus|Venus
المريخ|Mars|Mars
عطارد|Mercurius|Mercury
الأرض|De aarde|Earth
ما أسرع حيوان على اليابسة؟|Wat is het snelste landdier?|What is the fastest land animal?
الأسد|De leeuw|The lion
الفهد الصياد|Het jachtluipaard|The cheetah
الحصان|Het paard|The horse
الغزال|De gazelle|The gazelle
كم قلبًا للأخطبوط؟|Hoeveel harten heeft een octopus?|How many hearts does an octopus have?
قلب واحد|Eén hart|One heart
قلبان|Twee harten|Two hearts
ثلاثة قلوب|Drie harten|Three hearts
أربعة قلوب|Vier harten|Four hearts
رتّب أعمال الوضوء.|Zet de stappen van de woedoe op volgorde.|Put the steps of wudu in order.
غسل الوجه|Het gezicht wassen|Washing the face
غسل اليدين إلى المرفقين|De armen tot de ellebogen wassen|Washing the arms to the elbows
مسح الرأس|Over het hoofd vegen|Wiping the head
غسل القدمين|De voeten wassen|Washing the feet
ماذا ترى في الصورة؟|Wat zie je op de foto?|What do you see in the picture?
المسجد النبوي|De moskee van de Profeet|The Prophet’s Mosque
مسجد قباء|De Quba-moskee|Quba Mosque
كم ركعة مفروضة نصلي في اليوم والليلة؟|Hoeveel verplichte rak‘aat bidden we per dag en nacht?|How many obligatory rak‘ahs do we pray each day and night?
صلاة المغرب ثلاث ركعات.|Het maghrib-gebed heeft drie rak‘aat.|The Maghrib prayer has three rak‘ahs.
رتّب الصلوات من أول النهار.|Zet de gebeden op volgorde, vanaf het begin van de dag.|Put the prayers in order from the start of the day.
الفجر|Fajr|Fajr
الظهر|Dhohr|Dhuhr
العصر|Asr|Asr
المغرب|Maghrib|Maghrib
كم بالمئة من سطح الأرض يغطيه الماء؟|Hoeveel procent van het aardoppervlak is water?|What percentage of the Earth’s surface is water?
رتّب من الأصغر إلى الأكبر.|Zet op volgorde van klein naar groot.|Put in order from smallest to largest.
مدينة|Stad|City
دولة|Land|Country
قارة|Werelddeel|Continent
أي كوكب يختبئ في الصورة؟|Welke planeet zit verstopt in de foto?|Which planet is hiding in the picture?
زحل|Saturnus|Saturn
كم بالمئة تقريبًا من جسم الإنسان البالغ ماء؟|Hoeveel procent van een volwassen lichaam is ongeveer water?|About what percentage of an adult’s body is water?
رتّب مراحل حياة الفراشة.|Zet het leven van de vlinder op volgorde.|Put the stages of a butterfly’s life in order.
بيضة|Ei|Egg
يرقة|Rups|Caterpillar
شرنقة|Pop|Chrysalis
فراشة|Vlinder|Butterfly
الكعبة|De Kaaba|The Kaaba
المسجد الأقصى|De Al-Aqsa-moskee|Al-Aqsa Mosque
الكرة الأرضية|De aarde|The Earth
فقه الصلاة: المستوى الثاني|Het gebed (fiqh): niveau 2|The prayer (fiqh): level 2
ما معنى كلمة «الفقه»؟|Wat betekent het woord ‘fiqh’?|What does the word “fiqh” mean?
الفهم|Begrijpen|Understanding
السفر|Reizen|Travelling
الكتابة|Schrijven|Writing
النوم|Slapen|Sleeping
رتّب كما تعلّمنا مع عبدالله.|Zet op volgorde, zoals we met Abdullah leerden.|Put in order, as we learned with Abdullah.
أتعلّم|Ik leer|I learn
أعمل بما تعلّمت|Ik doe wat ik leerde|I do what I learned
أعلّم غيري|Ik leer het anderen|I teach others
يجوز أن نتوضأ بماء البحر.|Je mag woedoe doen met zeewater.|You may make wudu with sea water.
لم أجد ماءً أتوضأ به. ماذا أفعل؟|Ik vind geen water voor woedoe. Wat doe ik?|I cannot find water for wudu. What do I do?
أترك الصلاة|Ik sla het gebed over|I skip the prayer
أتيمم|Ik doe tayammoem|I make tayammum
أصلي بلا طهارة|Ik bid zonder reiniging|I pray without purification
أنتظر إلى الغد|Ik wacht tot morgen|I wait until tomorrow
بعد النية والتسمية، ما أول ما أغسله في الوضوء؟|Na de intentie en ‘bismillah’: wat was ik als eerste bij woedoe?|After the intention and “bismillah”, what do I wash first in wudu?
الوجه|Het gezicht|The face
القدمان|De voeten|The feet
الكفان|De handen|The hands
الذراعان|De armen|The arms
كم عقدة يعقدها الشيطان على رأس النائم؟|Hoeveel knopen legt de duivel op het hoofd van wie slaapt?|How many knots does the devil tie on a sleeper’s head?
رتّب ما يحلّ عُقد الشيطان في الصباح.|Wat maakt ’s ochtends de knopen van de duivel los? Zet op volgorde.|What unties the devil’s knots in the morning? Put in order.
ذكر الله|Allah gedenken|Remembering Allah
الوضوء|Woedoe|Wudu
الصلاة|Het gebed|The prayer
ما الذي ينقض الوضوء؟|Wat verbreekt de woedoe?|What breaks wudu?
أكل لحم الغنم|Schapenvlees eten|Eating lamb
النعاس الخفيف|Een beetje slaperig zijn|Feeling a little sleepy
النوم العميق|Diep slapen|Deep sleep
الابتسامة|Glimlachen|Smiling
إذا شككتُ هل انتقض وضوئي، أترك صلاتي فورًا.|Als ik twijfel of mijn woedoe verbroken is, stop ik meteen met bidden.|If I am unsure whether my wudu broke, I stop praying at once.
سمع النبي ﷺ صوت نعليه في الجنة. من هو؟|De Profeet ﷺ hoorde zijn sandalen in het paradijs. Wie is hij?|The Prophet ﷺ heard his sandals in Paradise. Who is he?
عثمان بن عفان|Oethman ibn Affan|Uthman ibn Affan
أبو هريرة|Aboe Hoerayra|Abu Hurayrah
عبدالله بن مسعود|Abdullah ibn Mas‘oed|Abdullah ibn Mas‘ud
بلال بن رباح|Bilal ibn Rabah|Bilal ibn Rabah
في أي رحلة فُرضت الصلاة؟|Op welke reis werd het gebed verplicht?|On which journey did prayer become obligatory?
الهجرة إلى المدينة|De hidjra naar Medina|The Hijrah to Madinah
الإسراء والمعراج|Al-Israa en al-Mi‘raadj|Al-Isra and al-Mi‘raj
رحلة الحج|De hadj-reis|The Hajj journey
رحلة الشتاء والصيف|De winter- en zomerreis|The winter and summer journey
كم صلاة فُرضت أول مرة، قبل أن تصير خمسًا؟|Hoeveel gebeden waren er eerst verplicht, voordat het er vijf werden?|How many prayers were first made obligatory, before they became five?
في أي صلاتين يقرأ الإمام سرًّا؟|Bij welke twee gebeden leest de imam zachtjes?|In which two prayers does the imam recite silently?
الفجر والمغرب|Fajr en maghrib|Fajr and Maghrib
المغرب والعشاء|Maghrib en isha|Maghrib and Isha
الظهر والعصر|Dhohr en asr|Dhuhr and Asr
العشاء والفجر|Isha en fajr|Isha and Fajr
رتّب من الأقل ركعات إلى الأكثر.|Zet op volgorde: van weinig naar veel rak‘aat.|Put in order from fewest to most rak‘ahs.
العشاء|Isha|Isha
أين تكون نية الصلاة؟|Waar is de intentie voor het gebed?|Where is the intention for prayer?
في القلب|In het hart|In the heart
على اللسان|Op de tong|On the tongue
في اليدين|In de handen|In the hands
على ورقة|Op papier|On paper
أي حركة من الصلاة تختبئ في الصورة؟|Welke houding van het gebed zit verstopt in de foto?|Which prayer position is hiding in the picture?
السجود|Soedjoed|Sujud
التشهد|Tashahhoed|Tashahhud
الركوع|Roekoe|Ruku
التسليم|Tasliem|Taslim
على كم عضو نسجد؟|Op hoeveel lichaamsdelen doen we soedjoed?|On how many body parts do we make sujud?
إذا ابتسمتُ في صلاتي بلا صوت، بطلت صلاتي.|Als ik stil glimlach tijdens het bidden, is mijn gebed ongeldig.|If I smile silently while praying, my prayer is invalid.
رتّب خطوات الصلاة.|Zet de stappen van het gebed op volgorde.|Put the steps of the prayer in order.
تكبيرة الإحرام|De openingstakbier|The opening takbir
قراءة الفاتحة|Al-Faatiha lezen|Reciting al-Fatihah
صلّى رجل مستعجلًا، فقال له النبي ﷺ: «ارجع فصلِّ». ماذا كان ينقص صلاته؟|Een man bad gehaast. De Profeet ﷺ zei: ‘Ga terug en bid.’ Wat ontbrak er?|A man prayed in a hurry. The Prophet ﷺ said: “Go back and pray.” What was missing?
الأذان|De adhaan|The adhan
الطمأنينة|Rust in elke houding|Calmness in each position
السلام|De salaam|The salam
الخفاش من الطيور.|Een vleermuis is een vogel.|A bat is a bird.
ما الغاز الذي تمتصه النباتات من الهواء لصنع غذائها؟|Welk gas halen planten uit de lucht om hun voedsel te maken?|Which gas do plants take from the air to make their food?
الأكسجين|Zuurstof|Oxygen
النيتروجين|Stikstof|Nitrogen
الهيليوم|Helium|Helium
ثاني أكسيد الكربون|Koolstofdioxide|Carbon dioxide
كم عظمة تقريبًا في جسم الإنسان البالغ؟|Hoeveel botten heeft een volwassen mens ongeveer?|About how many bones does an adult human have?
{} أو {}|{1} of {2}|{1} or {2}
{} · {}|{1} · {2}|{1} · {2}`;
const DUA = {nl: ['Soebhaanaka Allaahoemma wa bihamdika, wa tabaarakasmoeka, wa ta\'aalaa djaddoeka, wa laa ilaaha ghayroek.', 'Glorie aan U, o Allah, en alle lof is voor U. Gezegend is Uw Naam, verheven is Uw majesteit, en er is geen god dan U.'],
  en: ['Subhanaka Allahumma wa bihamdika, wa tabarakasmuka, wa ta\'ala jadduka, wa la ilaha ghayruk.', 'Glory and praise be to You, O Allah. Blessed is Your Name, exalted is Your majesty, and there is no god but You.']};

const AR = /[\u0600-\u06ff]/, I = {nl: 1, en: 2};
const load = t => { const exact = new Map, pats = []; for (const l of t.trim().split('\n')) { const r = l.split('|').map(x => x.replace(/\\n/g, '\n')); if (r[0].includes('{}')) pats.push([new RegExp('^' + r[0].replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\}/g, '([^]+?)') + '$'), r]); else exact.set(r[0], r); } return {exact, pats}; };
const D = {ui: load(UI), qz: load(QZ)};
let lang = 'ar'; try { lang = localStorage.getItem('sabbaq.lang') || 'ar'; } catch {} if (!I[lang]) lang = 'ar';
const tr = (s, kinds) => {
  if (lang === 'ar' || !AR.test(s)) return s; const k = s.trim(), at = s.indexOf(k), wrap = x => s.slice(0, at) + x + s.slice(at + k.length);
  for (const d of kinds) { const r = D[d].exact.get(k); if (r) return wrap(r[I[lang]]); }
  for (const d of kinds) for (const [re, r] of D[d].pats) { const m = re.exec(k); if (!m) continue; const g = m.map((x, i) => i ? tr(x, kinds) : x); return wrap(r[I[lang]].replace(/\{(\d)\}/g, (_, i) => g[i])); }
  return s;
};
// أسماء الأولاد والأسئلة التي كتبها المعلم (dir=auto) لا تُترجم إلا إن كانت من المسابقات الجاهزة
const kinds = e => { const a = e.closest('[dir=auto]'); return !a ? ['ui', 'qz'] : a.matches('.mid>p') ? ['ui', 'qz'] : ['qz']; };
const texts = new WeakMap, attrs = new WeakMap, NAMES = ['aria-label', 'placeholder', 'title'];
const text = n => { const e = n.parentElement; if (!e || /^(SCRIPT|STYLE)$/.test(e.tagName)) return; const o = texts.get(n), src = o && o.out === n.data ? o.src : n.data; if (!o && !AR.test(src)) return; const out = tr(src, kinds(e)); texts.set(n, {src, out}); if (n.data !== out) n.data = out; };
const attr = (e, a) => { const v = e.getAttribute(a); if (v === null) return; const all = attrs.get(e) || {}, o = all[a], src = o && o.out === v ? o.src : v; if (!o && !AR.test(src)) return; const out = tr(src, ['ui', 'qz']); all[a] = {src, out}; attrs.set(e, all); if (v !== out) e.setAttribute(a, out); };
const walk = r => { if (r.nodeType === 3) return text(r); if (r.nodeType !== 1) return; const w = document.createTreeWalker(r, 5); for (let n = r; n; n = w.nextNode()) n.nodeType === 3 ? text(n) : NAMES.forEach(a => n.hasAttribute(a) && attr(n, a)); };
const dua = () => document.querySelectorAll('.dua').forEach(e => { let x = e.nextElementSibling; if (!x?.matches('.dt')) { x = document.createElement('div'); x.className = 'dt'; x.append(document.createElement('p'), document.createElement('p')); e.after(x); } x.hidden = lang === 'ar'; if (lang !== 'ar') DUA[lang].forEach((t, i) => { if (x.children[i].textContent !== t) x.children[i].textContent = t; }); });
const set = l => { lang = l; try { localStorage.setItem('sabbaq.lang', l); } catch {} const h = document.documentElement; h.lang = l; h.dir = l === 'ar' ? 'rtl' : 'ltr'; document.title = {ar: 'سبّاق المسابقات', nl: 'Sabbaaq quiz', en: 'Sabbaq quiz'}[l]; document.querySelectorAll('#lg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l)); walk(document.body); dua(); };

const css = document.createElement('style'); css.textContent = `
#lg{display:flex;background:#fff6;border-radius:10px;padding:2px}#lg button{min-height:34px;min-width:38px;padding:2px 9px;border-radius:8px;background:none;font-size:14px}#lg button[aria-pressed=true]{background:var(--ink);color:#fff}
.dua{direction:rtl}.dt{max-width:44em}.dt p{margin:0 0 8px}.dt p:first-child{font-weight:600;font-size:clamp(16px,2vw,22px)}
html[dir=ltr] .run svg{transform:scaleX(-1)}html[dir=ltr] .road{background-position:right top}html[dir=ltr] .tag,html[dir=ltr] #jp,html[dir=ltr] .lobby .num{text-align:left!important}html[dir=ltr] .pts small{text-align:right}
@media(max-width:560px){html[dir=ltr] .lobby .num{text-align:center!important}}@media(max-width:400px){#lg button{min-width:32px;padding:2px 6px}}`; document.head.append(css);
const lg = document.createElement('span'); lg.id = 'lg'; lg.setAttribute('role', 'group'); lg.setAttribute('aria-label', 'اللغة');
for (const [l, t, n] of [['ar', 'ع', 'العربية'], ['nl', 'NL', 'Nederlands'], ['en', 'EN', 'English']]) { const b = document.createElement('button'); b.type = 'button'; b.dataset.l = l; b.textContent = t; b.lang = l; b.setAttribute('aria-label', n); b.onclick = () => set(l); lg.append(b); }
document.querySelector('#mute').before(lg);
new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') text(m.target); else if (m.type === 'attributes') attr(m.target, m.attributeName); else m.addedNodes.forEach(walk); } dua(); }).observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: NAMES});
const cx = s => tr(String(s ?? ''), ['qz']);
self.LX = {cx, ui: s => tr(s, ['ui']), quiz: z => ({...z, t: cx(z.t), qs: z.qs.map(x => ({...x, q: cx(x.q), o: x.o.map(cx)}))})};
set(lang);
}
