
'use strict';
const $ = id => document.getElementById(id);
const I = {
  ar:{heroEyebrow:'خدمات النقل الداخلي',heroTitle:'سجّل خط سيرك',heroLede:'اختار الخط، حدّد محطة الركوب والميعاد، وأكّد بياناتك في صفحة واحدة.',heroStatus:'الخدمة متاحة · تسجيل في خط سير',row1t:'تسجيل في خط سير',row1s:'للموظفين الجدد على الخط',row2s:'لو عندك تسجيل موجود',secRide:'بيانات الركوب',secEmp:'بيانات الموظف',title:'خطوط سير العربيات',subtitle:'السويدي إيجيتك — تسجيل الموظفين في خطوط النقل',regTitle:'تسجيل في خط سير',regHint:'اختار الخط ومحطة الركوب واكتب بياناتك. هتظهر في قايمة الخط فورًا.',fType:'نوع الراكب',tEmp:'موظف بالسويدي',tExt:'من خارج الشركة',fLine:'خط السير',fStop:'محطة الركوب',stopPh:'اكتب محطة الركوب',fTime:'ميعاد الركوب',fName:'الاسم',fCode:'الكود',fCodeOpt:'الكود (اختياري)',fCompany:'الشركة',fDept:'القسم',deptPh:'اكتب القسم',companyNote:'الشركة: السويدي (تلقائي)',companyEmp:'السويدي',badgeExt:'خارجي',fKind:'الحالة',companiesTitle:'شركات السويدي التابعة',compAdd:'إضافة',compPh:'اسم الشركة الجديدة',confirmCompDel:'تمسح الشركة دي من القايمة؟',kFixed:'ثابت',kFlex:'متغير',kindNote:'ثابت: بتنزل وردية أولى ثابتة كل يوم.\nمتغير: بتنزل ورديات مختلفة (ورادي).',shift2:'الوردية التانية',shift3:'الوردية التالتة',errStop2:'اكتب محطة الركوب في الوردية التانية',errTime2:'اختار ميعاد الركوب في الوردية التانية',errStop3:'اكتب محطة الركوب في الوردية التالتة',errTime3:'اختار ميعاد الركوب في الوردية التالتة',errLine2:'اختار خط الوردية التانية',errLine3:'اختار خط الوردية التالتة',colLine2:'خط الوردية التانية',colStop2:'محطة الوردية التانية',colTime2:'ميعاد الوردية التانية',colLine3:'خط الوردية التالتة',colStop3:'محطة الوردية التالتة',colTime3:'ميعاد الوردية التالتة',submit:'تسجيل',done:'تم التسجيل ✔',again:'تسجيل موظف تاني',adminLogin:'دخول المسؤول',adminSub:'متابعة الخطوط وتسجيل الحضور',qrDl:'تحميل الكود',loginTitle:'دخول المسؤول',loginHint:'المنطقة دي لمسؤول النقل بس',fRole:'نوع الحساب',roleAdmin:'مسؤول',roleViewer:'متابع',fUser:'اسم المستخدم',fPass:'كلمة السر',loginBtn:'دخول',loginErr:'بيانات الدخول غير صحيحة',back:'رجوع للتسجيل',sLines:'خط نشط',sRiders:'موظف مسجل',sToday:'سجل النهارده',expAll:'تنزيل Excel كل الخطوط',logout:'خروج',foot:'ELSEWEDY ELECTRIC — Egytech Transport Lines',qrHint:'امسح الكود تفتح الموقع على موبايلك',searchPh:'ابحث عن الخط…',empSearchPh:'ابحث عن موظف بالاسم أو الكود…',stopLabel:'المحطة',stopSearchPh:'ابحث عن محطة أو اختار من القائمة…',stopsAll:'كل المحطات',stopNone:'مفيش موظفين على محطة بالاسم ده',selfTitle:'عدّل محطة ركوبك',selfLocked:'محطتك اتعدلت مرة واحدة ومقفولة. لو محتاج تغيير تاني كلم مسؤول النقل.',selfLockedHead:'تم تعديل المحطة',unlockBtn:'فتح التعديل للموظف',lockedBadge:'مقفول بعد تعديل الموظف',selfQueryLbl:'كودك أو اسمك الثلاثي',stopOther:'مش لاقي نقطتي - هكتبها',stopWarn:'النقطة دي مش في نقط الخط الرسمية. هتتسجل عادي وهنبلّغ مسؤول النقل يراجعها.',selfSavedWarn:'تم الحفظ. النقطة دي مش في نقط الخط الرسمية، هيراجعها مسؤول النقل.',selfHint:'اكتب كودك أو اسمك الثلاثي — واحد منهم يكفي.',selfMultiName:'الاسم ده مطابق لأكتر من تسجيل. اكتب كودك بدل الاسم.',selfNeedBoth:'البيانات دي مطابقة لأكتر من تسجيل. اكتب الكود والاسم الثلاثي مع بعض.',selfContactAdmin:'محتاج مسؤول النقل يساعدك في الحالة دي — كلم مسؤول النقل.',selfNeedOne:'اكتب الكود أو اسمك الثلاثي.',selfBtn:'اعرض تسجيلي',selfNotFound:'مفيش تسجيل مطابق. راجع الكود أو اكتب اسمك الثلاثي زي ما سجلت.',selfMulti:'البيانات دي مطابقة لأكتر من تسجيل. راجع الكود بتاعك.',selfCurrent:'محطتك الحالية',selfPick:'اختار محطتك الصح من نقط الخط',selfSave:'حفظ المحطة',selfSaved:'تم تحديث محطتك ✔',selfNoStops:'الخط ده مش محددله نقط لسه. كلم مسؤول النقل.',selfSame:'محطتك مطابقة لنقط الخط ✔',selfSaving:'بيتحفظ…',noMatch:'لا يوجد خط بهذا الاسم',pickLine:'— اختار الخط —',pickCompany:'اختار الشركة',pickStop:'— اختار المحطة —',fillAll:'املأ البيانات المطلوبة واختار الخط والمحطة',dup:'الكود ده مسجل قبل كده في خط: ',time:'الميعاد',stop:'المحطة',line:'الخط',active:'شغال',suspended:'موقوف',riders:'موظف',noRiders:'لسه مفيش موظفين مسجلين في الخط ده',expOne:'Excel',del:'مسح',suspend:'إيقاف',activate:'تشغيل',confirmDel:'تمسح الموظف ده؟',colCode:'الكود',colName:'الاسم',colCompany:'الشركة',colDept:'القسم',colStop:'محطة الركوب بالتحديد',colTime:'ميعاد الركوب',hStop:'المحطة',hTime:'الميعاد',hName:'الاسم',hCode:'الكود',hComp:'الشركة',hDept:'القسم',hKind:'الحالة',hL2:'خط 2',hS2:'محطة ٢',hT2:'ميعاد ٢',hL3:'خط 3',hS3:'محطة ٣',hT3:'ميعاد ٣',colKind:'الحالة',errName:'اكتب اسم صحيح (٣ حروف على الأقل)',errCode:'اكتب كود صحيح (أرقام بس، رقمين على الأقل)',errCompany:'اكتب اسم الشركة',errStop:'اكتب محطة الركوب',errStopPick:'اختار محطتك من القايمة',mmBtn:'نقط مش مطابقة',mmTitle:'محطات مش من نقط الخط',mmEmpty:'كل المحطات مطابقة',mmHint:'دول موظفين محطة نزولهم مش موجودة في نقط خطهم اللي في الشيت. افتح تعديل الموظف واختارله محطة من القايمة.',lineStopsBtn:'نقط الخط',lineStopsTitle:'النقط اللي الموظف يختار منها (إجباري)',lineStopsEmpty:'مفيش نقط محددة — الموظف بيكتب محطته بنفسه',confirmStopDel:'تحذف النقطة دي من قايمة اختيار الموظفين؟ بيانات الموظفين نفسها مش هتتغير.',stopRenamePh:'اسم النقطة الجديد',errTime:'اختار ميعاد الركوب',errDept:'اكتب القسم',errLine:'اختار خط السير',timePh:'مثال: 07:30 أو 7',pwTitle:'تغيير كلمة السر',pwNewPh:'كلمة السر الجديدة (٦ حروف أو أكتر)',pwBtn:'تغيير',pwShort:'كلمة السر لازم تكون ٦ حروف أو أكتر',pwDone:'اتغيرت كلمة السر ✔',pwErr:'حصل خطأ، جرب تاني',errRate:'محاولات كتير من الجهاز ده، استنى شوية وجرب تاني',errTimeBad:'الميعاد مش صحيح: الساعة من 0 لـ 23 والدقايق من 0 لـ 59',errNameTriple:'اكتب اسمك ثلاثي',fWorkplace:'شغال في شركة إيه؟',workplacePh:'اكتب اسم الشركة اللي شغال فيها',errWorkplace:'اكتب اسم الشركة اللي شغال فيها',edit:'تعديل',save:'حفظ',editTitle:'تعديل بيانات الموظف',dupWarn:'تنبيه: نفس الكود مسجل أكتر من مرة',printSheet:'طباعة كشف',searchResults:'نتايج البحث عن الموظفين',srTitle:'نتيجة البحث',srShowRiders:'عرض الموظفين',srBack:'كل النتايج',regAt:'اتسجل',mClose:'✕',mEmpty:'مفيش بيانات للعرض',mStopsCount:'محطة',mRidersCount:'موظف',dlApp:'تحميل التطبيق',apkNote:'لو عندك التطبيق القديم متثبت على الموبايل، امسحه الأول وبعدين نزّل النسخة دي.',dlPC:'تحميل على الكمبيوتر',pcHint:'من Chrome أو Edge على الكمبيوتر: دوس على أيقونة التثبيت الصغيرة في شريط العنوان (جنب النجمة) واختار «تثبيت»',iosNote:'للآيفون: افتح الموقع في Safari واختار «إضافة إلى الشاشة الرئيسية»',trashBtn:'سلة المحذوفات',logBtn:'سجل العمليات',trashTitle:'سلة المحذوفات',trashEmpty:'السلة فاضية',restore:'استرجاع',purge:'حذف نهائي',confirmPurge:'حذف نهائي: مش هتقدر ترجعه أبدًا. متأكد؟',deletedAt:'اتمسح',logTitle:'سجل العمليات',logEmpty:'مفيش عمليات مسجلة لسه',expLog:'تنزيل CSV',statsTitle:'الإحصائيات',stAvg:'متوسط المسجلين في الخط',stDonut:'توزيع الموظفين حسب الشركة',stTop10:'أكثر ١٠ خطوط تسجيلًا',stPerCompany:'حسب الشركة',stBusiest:'حسب الخط (الأكثر تسجيلًا أولًا)',stAll:'الكل',stSortN:'الأكثر تسجيلًا ▾',stSortAZ:'أبجدي ▾',stLineH:'الخط',stRidersH:'مسجل',cap:'السعة',mapTitle:'خريطة المحطات',mapGm:'خرائط جوجل',mapFix:'حدد المكان',mapClear:'شيل التحديد',mapPick:'دوس على الخريطة في مكان المحطة',mapGuess:'مكان تقريبي متخمّن من الاسم',mapManual:'مكان محدد بالإيد',mapNoLoc:'محطات من غير مكان',mapNAuto:'تقريبي',mapNMan:'بالإيد',mapNNone:'من غير مكان',mapWorking:'بدوّر على الأماكن…',mapAutoBtn:'بحث تقريبي عن ٢٠ محطة من غير مكان',mapAutoAsk:'هيبعت أسماء المحطات بس (من غير أسماء موظفين أو أكواد أو خطوط) لخدمة OpenStreetMap عشان يخمّن مكانها. أقصى حاجة ٢٠ محطة في المرة. تكمل؟',edLineFull:'الخط ده ممتلئ حسب السعة. هتقدر تنقل الموظف برضه، بس السعة هتتعدى.',mapOffline:'الخريطة مش متاحة (مفيش اتصال بخدمة الخرائط)',mapLegendAuto:'مكان تقريبي (تخمين من الاسم)',mapLegendManual:'مكان محدد بالإيد',editLine:'تعديل الخط',lineNameLbl:'اسم الخط',lineEditHint:'تعديل اسم الخط بيفضل كل الموظفين المسجلين عليه. المحطات من زر «محطات الخط».',lineEditSave:'حفظ التعديل',lineEditCancel:'إلغاء',capSeats:'كرسي',capPh:'عدد الكراسي (اتركه فاضي لو مفيش حد)',capSave:'حفظ السعة',capFull:'ممتلئ',capNear:'قرب يمتلئ',addLineTitle:'إضافة خط جديد',lineNameLbl:'اسم الخط',lineNamePh:'مثال: العاشر الأندلس 2',stopsLbl:'المحطات (اختياري)',stopsOptHint:'لو سبتها فاضية، الموظف هيكتب محطته بنفسه عند التسجيل وبتتضاف للخط تلقائيًا',stopPh2:'اسم المحطة',addStop:'+ إضافة محطة',addLineBtn:'إضافة الخط',errLineName:'اكتب اسم الخط',errLineDup:'فيه خط بنفس الاسم',errNeedStop:'أضف محطة واحدة على الأقل',delLine:'حذف الخط',confirmDelLine:'تمسح الخط ده نهائي؟ مينفعش ترجعه.',errHasRiders:'الخط فيه موظفين مسجلين (أو في السلة)، امسحهم الأول'},
  en:{heroEyebrow:'Internal transport services',heroTitle:'Register your route',heroLede:'Pick your line, set the boarding stop and time, and confirm your details on one page.',heroStatus:'Service available · register or edit your stop',row1t:'Register on a line',row1s:'For employees new to the line',row2s:'If you already registered',secRide:'Ride details',secEmp:'Employee details',title:'Bus Line Registration',subtitle:'Elsewedy Egytech — employee transport lines',regTitle:'Register on a line',regHint:'Pick the line and boarding stop and enter your details. You appear on the line roster immediately.',fType:'Rider type',tEmp:'Elsewedy employee',tExt:'From outside',fLine:'Line',fStop:'Boarding stop',stopPh:'Type your boarding stop',fTime:'Boarding time',fName:'Name',fCode:'Code',fCodeOpt:'Code (optional)',fCompany:'Company',fDept:'Department',deptPh:'Type the department',companyNote:'Company: Elsewedy (automatic)',companyEmp:'Elsewedy',badgeExt:'external',fKind:'Status',companiesTitle:'Affiliated Elsewedy companies',compAdd:'Add',compPh:'New company name',confirmCompDel:'Remove this company from the list?',kFixed:'Fixed',kFlex:'Variable',kindNote:'Fixed: you ride the fixed first shift every day.\nVariable: you ride different shifts (rotating).',shift2:'Second shift',shift3:'Third shift',errStop2:'Enter the boarding stop for the second shift',errTime2:'Pick the boarding time for the second shift',errStop3:'Enter the boarding stop for the third shift',errTime3:'Pick the boarding time for the third shift',errLine2:'Pick the second-shift line',errLine3:'Pick the third-shift line',colLine2:'Shift-2 line',colStop2:'Shift-2 stop',colTime2:'Shift-2 time',colLine3:'Shift-3 line',colStop3:'Shift-3 stop',colTime3:'Shift-3 time',submit:'Register',done:'Registered ✔',again:'Register another employee',adminLogin:'Admin sign in',adminSub:'Manage lines and attendance',qrDl:'Download the code',loginTitle:'Admin sign in',loginHint:'This area is for the transport office only',fRole:'Account type',roleAdmin:'Admin',roleViewer:'Viewer',fUser:'Username',fPass:'Password',loginBtn:'Sign in',loginErr:'Wrong username or password',back:'Back to registration',sLines:'active lines',sRiders:'registered employees',sToday:'registered today',expAll:'Download all lines (Excel)',logout:'Sign out',foot:'ELSEWEDY ELECTRIC — Egytech Transport Lines',qrHint:'Scan the code to open the site on your phone',searchPh:'Search lines…',empSearchPh:'Search an employee by name or code…',stopLabel:'Stop',stopSearchPh:'Search a stop or pick from the list…',stopsAll:'All stops',stopNone:'No employees on a stop with that name',selfTitle:'Fix my boarding stop',selfLocked:'Your stop was already changed once and is now locked. Contact the transport office if you need another change.',selfLockedHead:'Stop already changed',unlockBtn:'Allow the employee to edit again',lockedBadge:'Locked after the employee edit',selfQueryLbl:'Your code or your triple name',stopOther:'My stop is not listed - I will type it',stopWarn:'This stop is not on the official line list. It will be saved and the transport office will review it.',selfSavedWarn:'Saved. This stop is not on the official line list; the transport office will review it.',selfHint:'Enter your code or your full triple name - one of them is enough.',selfMultiName:'This name matches more than one registration. Enter your code instead of the name.',selfNeedBoth:'These details match more than one registration. Enter the code and the triple name together.',selfContactAdmin:'This needs the transport office - please contact the transport office.',selfNeedOne:'Enter your code or your triple name.',selfBtn:'Show my registration',selfNotFound:'No matching registration. Check the code, or type your full triple name as you registered it.',selfMulti:'These details match more than one registration. Check your code.',selfCurrent:'Your current stop',selfPick:'Pick your correct stop from the line stops',selfSave:'Save stop',selfSaved:'Your stop was updated ✔',selfNoStops:'This line has no stops set yet. Contact the transport office.',selfSame:'Your stop already matches the line stops ✔',selfSaving:'Saving...',noMatch:'No line matches this name',pickLine:'— pick a line —',pickCompany:'Pick the company',pickStop:'— pick a stop —',fillAll:'Fill the required fields and pick the line and stop',dup:'This code is already registered on line: ',time:'Time',stop:'Stop',line:'Line',active:'active',suspended:'suspended',riders:'employees',noRiders:'No employees registered on this line yet',expOne:'Excel',del:'Delete',suspend:'Suspend',activate:'Activate',confirmDel:'Delete this employee?',colCode:'Code',colName:'Name',colCompany:'Company',colDept:'Department',colStop:'Exact boarding stop',colTime:'Boarding time',hStop:'Stop',hTime:'Time',hName:'Name',hCode:'Code',hComp:'Company',hDept:'Dept',hKind:'Status',hL2:'Line 2',hS2:'Stop 2',hT2:'Time 2',hL3:'Line 3',hS3:'Stop 3',hT3:'Time 3',colKind:'Status',errName:'Enter a valid name (3+ letters)',errCode:'Enter a valid code (digits only, 2+ digits)',errCompany:'Enter the company name',errStop:'Enter the boarding stop',errStopPick:'Pick your stop from the list',mmBtn:'Mismatched stops',mmTitle:'Stops not on the line list',mmEmpty:'All stops match',mmHint:'These riders have a boarding stop that is not one of the stops on their line in the sheet. Open the rider and pick a stop from the list.',lineStopsBtn:'Line stops',lineStopsTitle:'Stops employees pick from (mandatory)',lineStopsEmpty:'No stops set - employees type their stop',confirmStopDel:'Remove this stop from the picker? Rider data itself is not changed.',stopRenamePh:'New stop name',errTime:'Pick the boarding time',errDept:'Enter the department',errLine:'Pick the line',timePh:'e.g. 07:30 or 7',pwTitle:'Change password',pwNewPh:'New password (6+ characters)',pwBtn:'Change',pwShort:'Password must be at least 6 characters',pwDone:'Password changed ✔',pwErr:'Something went wrong, try again',errRate:'Too many attempts from this device, wait a bit and retry',errTimeBad:'Invalid time: hour 0-23, minute 0-59',errNameTriple:'Enter the full triple name (3 words, each 2+ letters)',fWorkplace:'Which company do you work for?',workplacePh:'Type the company you work for',errWorkplace:'Enter the company you work for',edit:'Edit',save:'Save',editTitle:'Edit employee',dupWarn:'Warning: the same code is registered more than once',printSheet:'Print sheet',searchResults:'Employee search results',srTitle:'Search results',srShowRiders:'Show employees',srBack:'All results',regAt:'Registered',mClose:'✕',mEmpty:'Nothing to show',mStopsCount:'stops',mRidersCount:'employees',dlApp:'Download the app',apkNote:'If the old app is already on your phone, delete it first, then download this one.',dlPC:'Download for PC',pcHint:'In Chrome or Edge on your computer: click the small install icon in the address bar (next to the star) and choose Install',iosNote:'On iPhone: open the site in Safari and choose "Add to Home Screen"',trashBtn:'Trash',logBtn:'Activity log',trashTitle:'Trash',trashEmpty:'Trash is empty',restore:'Restore',purge:'Delete forever',confirmPurge:'Delete forever? This cannot be undone.',deletedAt:'deleted',logTitle:'Admin activity log',logEmpty:'No actions recorded yet',expLog:'Download CSV',statsTitle:'Statistics',stAvg:'Avg per line',stDonut:'Employees by company',stTop10:'Top 10 lines',stPerCompany:'By company',stBusiest:'By line (busiest first)',stAll:'All',stSortN:'Most registered ▾',stSortAZ:'A-Z ▾',stLineH:'Line',stRidersH:'Registered',cap:'Capacity',mapTitle:'Stops map',mapGm:'Google Maps',mapFix:'Set location',mapClear:'Clear pin',mapPick:'Tap the map where the stop is',mapGuess:'Approximate, guessed from the name',mapManual:'Set by hand',mapNoLoc:'Stops without a location',mapNAuto:'approximate',mapNMan:'by hand',mapNNone:'no location',mapWorking:'looking up places…',mapAutoBtn:'Approximate lookup for 20 stops without a location',mapAutoAsk:'This sends only the stop names (no employee names, codes or lines) to OpenStreetMap to guess a location. At most 20 stops per click. Continue?',edLineFull:'This line is full by capacity. You can still move the employee, but it will go over capacity.',mapOffline:'Map unavailable (no connection to the map service)',mapLegendAuto:'Approximate (guessed from the name)',mapLegendManual:'Set by hand',editLine:'Edit line',lineNameLbl:'Line name',lineEditHint:'Renaming keeps all registered employees on the line. Edit stops with the line stops button.',lineEditSave:'Save changes',lineEditCancel:'Cancel',capSeats:'seats',capPh:'Seat count (empty = no limit)',capSave:'Save capacity',capFull:'Full',capNear:'Almost full',addLineTitle:'Add a new line',lineNameLbl:'Line name',lineNamePh:'e.g. 10th Andalus 2',stopsLbl:'Stops (optional)',stopsOptHint:'If left empty, the employee types the stop when registering and it is added to the line automatically',stopPh2:'Stop name',addStop:'+ Add stop',addLineBtn:'Add the line',errLineName:'Enter the line name',errLineDup:'A line with this name already exists',errNeedStop:'Add at least one stop',delLine:'Delete line',confirmDelLine:'Delete this line forever? This cannot be undone.',errHasRiders:'The line has registered employees (or in trash), remove them first'}
};
let lang = localStorage.getItem('els-lang') || 'ar';
const t = k => (I[lang] && I[lang][k]) || I.ar[k] || k;
/* مفاتيح الفورم المحسّن: تحقق شامل + تلميحات الميعاد */
Object.assign(I.ar, {
  errKind: 'اختار الحالة: ثابت أو متغير',
  errStartShift: 'اختار ورديتك الحالية عشان تكمل التسجيل',
  timeFormats: 'الصيغ المقبولة: 07:30 أو 7:30 أو 7 — الساعة من 0 لـ 23 والدقايق من 0 لـ 59',
  errSumTitle: 'فيه {n} حاجة محتاجة تتظبط قبل التسجيل',
  errSumOne: 'فيه حاجة واحدة محتاجة تتظبط قبل التسجيل'
});
Object.assign(I.en, {
  errKind: 'Choose your status: fixed or variable',
  errStartShift: 'Pick your current shift to finish registering',
  timeFormats: 'Accepted: 07:30, 7:30 or 7 - hour 0-23, minutes 0-59',
  errSumTitle: 'Fix {n} things before registering',
  errSumOne: 'Fix one thing before registering'
});
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
  dd1.setField(); dd2.setField(); dd3.setField();
  if (LINES.length) { dd1.fill($('lineSearch').value); dd2.fill($('line2Search').value); dd3.fill($('line3Search').value); }
  if (ADMIN_DATA) { renderAdmin(); renderEmpSearch(); }
}
function applyTheme(){
  const th = document.documentElement.dataset.theme;
  $('themeBtn').textContent = th === 'dark' ? '☀' : '🌙';
}
$('langBtn').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('els-lang', lang); applyLang();  if (typeof syncCodeRow === 'function') syncCodeRow(); };
$('themeBtn').onclick = () => { const th = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = th; localStorage.setItem('els-theme', th); applyTheme(); };

async function api(p, body){
  const r = await fetch(p, body !== undefined ? { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) } : undefined);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || 'err'); e.payload = j; e.status = r.status; throw e; }
  return j;
}

/* ---------- registration ---------- */
let LINES = [], kind = null;
let COMPANIES = [];
async function loadPublic(){
  const j = await api('/api/public/lines');
  LINES = j.lines;
  COMPANIES = j.companies || [];
  fillCompanySel();
  dd1.fill(''); dd2.fill(''); dd3.fill('');
}
function fillCompanySel(){
  const s = $('companySel'); s.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = ''; ph.textContent = t('pickCompany'); ph.disabled = true; ph.selected = true;
  s.appendChild(ph);
  COMPANIES.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; s.appendChild(o); });
  fillWorkplaceSel();
}
function fillWorkplaceSel(){
  const s = $('workplaceSel'); if (!s) return;
  const cur = s.value;
  s.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = ''; ph.textContent = t('pickCompany'); ph.disabled = true; ph.selected = true;
  s.appendChild(ph);
  COMPANIES.filter(c => c !== 'بروفيشنال').forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; s.appendChild(o); });
  if (cur && [...s.options].some(o => o.value === cur)) s.value = cur;
}
/* شكل: لما القايمة تفتح — نضبط السكرول ونبين مؤشر «فيه المزيد» (شكل بس) */
function ddOpenFX(field, panel, list){
  if (!field || !panel || !list) return;
  if (!list.__fxScroll){
    list.__fxScroll = 1;
    list.addEventListener('scroll', function(){
      panel.classList.toggle('has-more', list.scrollHeight - list.scrollTop - list.clientHeight > 8);
    }, { passive: true });
  }
  var r = field.getBoundingClientRect();
  if (r.top < 96) window.scrollBy(0, r.top - 96);
  var pr = panel.getBoundingClientRect();
  var room = window.innerHeight - pr.top - 12;
  if (pr.height > room){
    var maxUp = Math.max(0, field.getBoundingClientRect().top - 96);
    var d = Math.min(pr.height - room, maxUp);
    if (d > 0) window.scrollBy(0, d);
  }
  list.scrollTop = 0;
  panel.classList.toggle('has-more', list.scrollHeight > list.clientHeight + 8);
}
function makeLineDD(p){
  const DD = $('line' + p + 'DD'), field = $('line' + p + 'Field'), panel = $('line' + p + 'Panel'), search = $('line' + p + 'Search'), list = $('line' + p + 'List'), val = $('line' + p + 'FieldVal');
  const st = { id: null };
  function setField(){
    const l = LINES.find(x => x.id === st.id);
    val.textContent = l ? l.name : t('pickLine');
    field.classList.toggle('has-val', !!l);
  }
  function open(o){
    panel.hidden = !o;
    field.classList.toggle('open', o);
    if (o){ fill(search.value); ddOpenFX(field, panel, list); setTimeout(() => search.focus(), 60); }
    else panel.classList.remove('has-more');
  }
  function fill(q){
    list.innerHTML = '';
    const qq = (q || '').trim();
    const items = LINES.filter(l => !qq || l.name.includes(qq));
    if (!items.length){ const em = document.createElement('div'); em.className = 'line-empty'; em.textContent = t('noMatch'); list.appendChild(em); return; }
    items.forEach(l => {
      const d = document.createElement('div');
      d.className = 'line-opt' + (l.id === st.id ? ' on' : '');
      var _m = l.shared ? t('lShared') : [l.carType, l.tripStatus].filter(Boolean).join(' · ');
      d.textContent = l.name + (_m ? ' — ' + _m : '');
      d.setAttribute('role','option');
      d.onclick = () => { st.id = l.id; setField(); field.classList.remove('field-err'); open(false); syncStopPickers(); };
      list.appendChild(d);
    });
  }
  field.addEventListener('click', () => open(panel.hidden));
  field.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(panel.hidden); } });
  document.addEventListener('click', e => { if (!e.target.closest('#' + DD.id)) open(false); });
  search.addEventListener('input', e => fill(e.target.value));
  return { getId: () => st.id, setId: v => { st.id = v; setField(); syncStopPickers(); }, fill, setField, open };
}
const dd1 = makeLineDD('');
const dd2 = makeLineDD('2');
const dd3 = makeLineDD('3');
function curLine(){ return LINES.find(l => l.id === dd1.getId()) || null; }
/* stop picker: when a line has official stops (from Ibrahim's sheet) the free-text stop
   becomes a mandatory select of exactly those stops; lines without a sheet list keep free text. */
function fillStopPicker(selId, inpId, line){
  const sel = $(selId), inp = $(inpId);
  if (!sel || !inp) return;
  const off = (line && Array.isArray(line.officialStops)) ? line.officialStops : [];
  /* manual entry: the select stays hidden; the text box gets the official stops as optional suggestions
     and a soft (non-blocking) warning when the typed stop is not on the official list. */
  sel.classList.add('hidden'); sel.classList.remove('field-err'); sel.innerHTML = '';
  inp.classList.remove('hidden');
  let dl = $(selId + 'DL');
  if (!dl) { dl = document.createElement('datalist'); dl.id = selId + 'DL'; inp.parentNode.insertBefore(dl, inp.nextSibling); }
  dl.innerHTML = off.map(x => '<option value="' + esc(x) + '"></option>').join('');
  if (off.length) inp.setAttribute('list', dl.id); else inp.removeAttribute('list');
  let note = $(selId + 'Note');
  if (!note) { note = document.createElement('div'); note.id = selId + 'Note'; note.className = 'mut hidden'; note.style.cssText = 'color:#e0a252;font-size:12px;margin-top:4px'; inp.parentNode.insertBefore(note, dl.nextSibling); }
  note.textContent = t('stopWarn');
  const chk = () => { const v = inp.value.trim(); note.classList.toggle('hidden', !(off.length && v.length >= 2 && !off.some(x => normQ(x) === normQ(v)))); };
  inp.oninput = chk; inp.onchange = chk; chk();
}
const OTHER = '__other__';
function stopPickerOn(selId){ const s = $(selId); return !!s && !s.classList.contains('hidden'); }
function stopValue(selId, inpId){ return (stopPickerOn(selId) && $(selId).value !== OTHER ? $(selId).value : $(inpId).value).trim(); }
function syncStopPickers(){
  fillStopPicker('stopSel', 'stopIn', curLine());
  fillStopPicker('stop2Sel', 'stop2In', LINES.find(l => l.id === dd2.getId()) || null);
  fillStopPicker('stop3Sel', 'stop3In', LINES.find(l => l.id === dd3.getId()) || null);
}

let STAT_MODE = '', STAT_LINE = null;
function riderRow(r, lineName){
  return `<div class="mrow"><div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span></div>` +
    `<div class="t2">${esc(r.company || '')}${r.department ? ' • ' + esc(r.department) : ''}<br>` +
    `${t('line')}: ${esc(lineName)} • ${t('stop')}: ${esc(r.stop || '')} • ${t('time')}: ${esc((r.time || ''))} • ${r.kind === 'flex' ? t('kFlex') : t('kFixed')}${r.stop2 ? '<br>' + t('shift2') + ': ' + esc(r.line2 || '') + ' • ' + esc(r.stop2) + ' • ' + esc((r.time2 || '')) + '<br>' + t('shift3') + ': ' + esc(r.line3 || '') + ' • ' + esc(r.stop3 || '') + ' • ' + esc((r.time3 || '')) : ''}</div></div>`;
}
function renderStatList(){
  const q = ($('statSearch').value || '').trim();
  const list = $('statList'); list.innerHTML = '';
  const today = new Date().toDateString();
  let html = '';
  if (STAT_MODE === 'linelist') {
    const nq2 = normQ(q);
    const ls = ADMIN_DATA.lines.filter(l => !isCarLine(l) && (!nq2 || normQ(l.name).includes(nq2)));
    html = ls.map((l, i) => {
      const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
      return `<div class="mrow ll-row" data-li="${i}"><div class="t1">${esc(l.name)} ${badge}</div>` +
        `<div class="t2">${l.time ? esc(String(l.time).slice(0, 5)) + ' \u2022 ' : ''}${l.stops.length} ${t('mStopsCount')} \u2022 ${l.riders.length} ${t('mRidersCount')}</div></div>`;
    }).join('');
    list.innerHTML = html || `<div class="mut" style="text-align:center;padding:18px">${t('noMatch')}</div>`;
    list.querySelectorAll('.ll-row').forEach(row => {
      row.style.cursor = 'pointer';
      row.onclick = () => openStatModal('line', ls[+row.dataset.li]);
    });
    return;
  }
  if (STAT_MODE === 'lines') {
    const ls = ADMIN_DATA.lines.filter(l => l.active && (!q || l.name.includes(q)));
    html = ls.map(l => `<div class="mrow"><div class="t1">${esc(l.name)}</div>` +
      `<div class="t2">${l.stops.length} ${t('mStopsCount')} • ${l.riders.length} ${t('mRidersCount')}</div></div>`).join('');
  } else {
    let rows = [];
    if (STAT_MODE === 'line' && STAT_LINE) {
      STAT_LINE.riders.forEach(r => rows.push({ r, lineName: STAT_LINE.name }));
    } else {
      ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => {
        if (STAT_MODE === 'today' && new Date(r.createdAt).toDateString() !== today) return;
        rows.push({ r, lineName: l.name });
      }));
    }
    rows.sort((a, b) => b.r.createdAt.localeCompare(a.r.createdAt));
    if (q) rows = rows.filter(x => x.r.name.includes(q) || (x.r.code || '').includes(q) || (x.r.company || '').includes(q) || x.lineName.includes(q));
    html = rows.map(x => riderRow(x.r, x.lineName)).join('');
  }
  list.innerHTML = html || `<div class="mut" style="text-align:center;padding:18px">${t('mEmpty')}</div>`;
}
function openStatModal(mode, line){
  const fromList = mode === 'line' && STAT_MODE === 'linelist';
  STAT_MODE = mode; STAT_LINE = line || null;
  $('statTitle').textContent = mode === 'line' && STAT_LINE ? STAT_LINE.name : mode === 'linelist' ? 'قائمة الخطوط' : t(mode === 'lines' ? 'sLines' : mode === 'today' ? 'sToday' : 'sRiders');
  const bk = $('statBack'); if (bk) bk.classList.toggle('hidden', !fromList);
  $('statSearch').value = '';
  renderStatList();
  $('statModal').classList.remove('hidden');
  if (mode === 'linelist') setTimeout(() => { try { $('statSearch').focus(); } catch (e) {} }, 80);
}
function closeStatModal(){ $('statModal').classList.add('hidden'); }
$('cardLines').onclick = () => openStatModal('lines');
$('cardRiders').onclick = () => openStatModal('riders');
$('cardToday').onclick = () => openStatModal('today');
$('statClose').onclick = closeStatModal;
if ($('statBack')) $('statBack').onclick = () => openStatModal('linelist');
$('statModal').addEventListener('click', e => { if (e.target === $('statModal')) closeStatModal(); });
$('statSearch').addEventListener('input', renderStatList);
const AR_D = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9'};
function validTripleName(v){
  const words = String(v || '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 3) return false;
  return words.every(w => (w.match(/[\u0600-\u06FFa-zA-Z]/g) || []).length >= 2);
}
function normTime(v){
  v = String(v || '').replace(/[٠-٩۰-۹]/g, d => AR_D[d]).trim();
  const m = v.match(/^(\d{1,2})\s*[:：.\-]?\s*(\d{2})\s*(?:ص|am|AM|a\.m\.)?$/i) || v.match(/^(\d{1,2})\s*[:：.\-]\s*(\d{2})\s*(?:م|pm|PM|p\.m\.)$/i);
  if (!m) return '';
  let h = +m[1]; const mi = +m[2];
  if (/(?:م|pm)/i.test(v) && h < 12) h += 12;
  if (h > 23 || mi > 59) return '';
  return String(h).padStart(2,'0') + ':' + String(mi).padStart(2,'0');
}
function fmtTimeDigits(v){
  const d = String(v || '').replace(/[٠-٩۰-۹]/g, x => AR_D[x]).replace(/\D/g, '').slice(0, 4);
  if (d.length <= 2) return d;
  if (d.length === 3) return d[0] + ':' + d.slice(1);
  return d.slice(0, 2) + ':' + d.slice(2);
}
function timeLiveCheck(forceBad, inId, hintId){
  const el = $(inId || 'timeIn'), hint = $(hintId || 'timeHint'), d = el.value.replace(/\D/g, '');
  let bad = !!forceBad;
  if (d.length === 4 && (+d.slice(0, 2) > 23 || +d.slice(2) > 59)) bad = true;
  hint.classList.toggle('hidden', !(bad && d.length));
  el.classList.toggle('field-err', bad && !!d.length);
}
['timeIn', 'time2In', 'time3In'].forEach(id => $(id).addEventListener('blur', () => { const el = $(id); const n = normTime(el.value); if (n) el.value = n; }));
function clearFieldErrs(){ document.querySelectorAll('.field-err').forEach(x => x.classList.remove('field-err')); }
['stopIn','timeIn','nameIn','codeIn','deptIn','companySel','workplaceSel','stop2In','time2In','stop3In','time3In'].forEach(id => $(id).addEventListener('input', e => e.target.classList.remove('field-err')));
['stopSel','stop2Sel','stop3Sel'].forEach(id => $(id).addEventListener('change', e => e.target.classList.remove('field-err')));
function syncCodeRow(){
  const prof = $('companySel').value === 'بروفيشنال';
  $('codeLbl').textContent = prof ? t('fWorkplace') : t('fCode');
  $('codeIn').classList.toggle('hidden', prof);
  $('workplaceSel').classList.toggle('hidden', !prof);
  if (prof) fillWorkplaceSel();
  $('codeIn').inputMode = 'numeric';
  $('codeIn').placeholder = '';
  $('codeIn').value = ''; $('codeIn').classList.remove('field-err');
  $('workplaceSel').classList.remove('field-err');
}
$('companySel').addEventListener('change', syncCodeRow);
$('codeIn').addEventListener('input', e => { const el = e.target; if ($('companySel').value === 'بروفيشنال') return; el.value = el.value.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0)).replace(/[^0-9]/g, ''); });
/* ---- تحقق شامل: كل الأخطاء مرة واحدة، وكل خطأ جنب حقله ---- */
function regMsgSlot(fieldId){
  if (fieldId === 'startShiftRow') return $('startShiftErr');
  if (fieldId === 'kindRow') return $('kindErr');
  const el = $(fieldId);
  if (!el) return null;
  const anchor = el.classList.contains('dd-field') ? el.closest('.dd') : el;
  if (!anchor || !anchor.parentNode) return null;
  let box = anchor.nextElementSibling;
  if (!box || !box.classList.contains('fld-msg') || box.dataset.for !== fieldId) {
    box = document.createElement('div');
    box.className = 'fld-msg';
    box.dataset.for = fieldId;
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }
  return box;
}
function regFieldErr(fieldId, msg){
  const el = $(fieldId);
  if (el) el.classList.add('field-err');
  const box = regMsgSlot(fieldId);
  if (box) { box.textContent = msg; box.classList.remove('hidden'); }
}
function clearRegErrs(){
  clearFieldErrs();
  document.querySelectorAll('#regFormCard .fld-msg[data-for]').forEach(x => x.remove());
  ['timeBad','time2Bad','time3Bad','kindErr','startShiftErr'].forEach(id => { const el = $(id); if (el) el.classList.add('hidden'); });
  const box = $('regErr'); if (box) { box.classList.add('hidden'); box.innerHTML = ''; }
}
function timeLooksOk(v){
  const x = String(v || '').replace(/[٠-٩۰-۹]/g, d => AR_D[d]).trim();
  if (!x) return false;
  if (normTime(x)) return true;
  return /^\d{1,2}$/.test(x);
}
function collectRegErrs(){
  const out = [];
  const add = (f, m) => out.push({ f: f, m: m });
  const l = curLine();
  const stopName = stopValue('stopSel','stopIn');
  const rawTime = $('timeIn').value.trim();
  const name = $('nameIn').value.trim();
  const company = $('companySel').value;
  const prof = company === 'بروفيشنال';
  const code = prof ? $('workplaceSel').value : $('codeIn').value.trim();
  const department = $('deptIn').value.trim();
  const flex = kind === 'flex';
  const stopFieldId = (stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn';
  const l2id = flex ? dd2.getId() : null;
  const l3id = flex ? dd3.getId() : null;
  const stop2 = flex ? stopValue('stop2Sel','stop2In') : '';
  const raw2 = flex ? $('time2In').value.trim() : '';
  const stop3 = flex ? stopValue('stop3Sel','stop3In') : '';
  const raw3 = flex ? $('time3In').value.trim() : '';
  if (!l) add('lineField', t('errLine'));
  if (!stopName) add(stopFieldId, t('errStop'));
  if (!rawTime) add('timeIn', t('errTime')); else if (!timeLooksOk(rawTime)) add('timeIn', t('errTimeBad'));
  if (!validTripleName(name)) add('nameIn', t('errNameTriple'));
  if (!company) add('companySel', t('errCompany'));
  if (!code) add(prof ? 'workplaceSel' : 'codeIn', prof ? t('errWorkplace') : t('errCode'));
  if (!department) add('deptIn', t('errDept'));
  if (!kind) add('kindRow', t('errKind'));
  if (flex) {
    const ss = (typeof window.__elsStartShift === 'function') ? window.__elsStartShift() : 0;
    if (!(ss === 1 || ss === 2 || ss === 3)) add('startShiftRow', t('errStartShift'));
    if (!l2id) add('line2Field', t('errLine2'));
    if (!stop2) add((stopPickerOn('stop2Sel') && $('stop2Sel').value !== OTHER) ? 'stop2Sel' : 'stop2In', t('errStop2'));
    if (!raw2) add('time2In', t('errTime2')); else if (!timeLooksOk(raw2)) add('time2In', t('errTimeBad'));
    if (!l3id) add('line3Field', t('errLine3'));
    if (!stop3) add((stopPickerOn('stop3Sel') && $('stop3Sel').value !== OTHER) ? 'stop3Sel' : 'stop3In', t('errStop3'));
    if (!raw3) add('time3In', t('errTime3')); else if (!timeLooksOk(raw3)) add('time3In', t('errTimeBad'));
  }
  return { errs: out, l: l, stopName: stopName, btime: normTime(rawTime) || rawTime, name: name, company: company, code: code, department: department, flex: flex, l2id: l2id, l3id: l3id, stop2: stop2, btime2: normTime(raw2) || raw2, stop3: stop3, btime3: normTime(raw3) || raw3, prof: prof };
}
$('kindFixed').onclick = () => { kind = 'fixed'; $('kindFixed').classList.add('on'); $('kindFlex').classList.remove('on'); $('flex2').classList.add('hidden'); clearRegErrs(); };
$('kindFlex').onclick = () => { kind = 'flex'; $('kindFlex').classList.add('on'); $('kindFixed').classList.remove('on'); $('flex2').classList.remove('hidden'); clearRegErrs(); };
$('regBtn').onclick = async () => {
  clearRegErrs();
  const v = collectRegErrs();
  if (v.errs.length) {
    v.errs.forEach(e => regFieldErr(e.f, e.m));
    const box = $('regErr');
    const head = v.errs.length === 1 ? t('errSumOne') : t('errSumTitle').replace('{n}', String(v.errs.length));
    box.innerHTML = '<div class="rs-t">' + esc(head) + '</div><ul>' + v.errs.map(e => '<li>' + esc(e.m) + '</li>').join('') + '</ul>';
    box.classList.remove('hidden');
    const first = $(v.errs[0].f);
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const l = v.l, stopName = v.stopName, btime = v.btime, name = v.name, code = v.code, company = v.company, department = v.department, flex = v.flex, l2id = v.l2id, l3id = v.l3id, stop2 = v.stop2, btime2 = v.btime2, stop3 = v.stop3, btime3 = v.btime3, prof = v.prof;
  const err = $('regErr');
  if (btime) $('timeIn').value = btime;
  if (btime2) $('time2In').value = btime2;
  if (btime3) $('time3In').value = btime3;
  $('regBtn').disabled = true;
  try {
    const j = await api('/api/public/register', { lineId: l.id, stopName, time: btime, name, code, company, department, kind, line2Id: l2id, stop2, time2: btime2, line3Id: l3id, stop3, time3: btime3 });
    $('doneInfo').innerHTML = `<div>${t('line')}: <b>${esc(j.line)}</b></div><div>${t('stop')}: <b>${esc(j.stop)}</b></div>` +
      (j.time ? `<div>${t('time')}: <b>${esc(j.time)}</b></div>` : '') +
      (j.time2 ? `<div>${t('shift2')}: <b>${esc(j.line2)} • ${esc(j.stop2)} • ${esc(String(j.time2))}</b></div>` : '') +
      (j.time3 ? `<div>${t('shift3')}: <b>${esc(j.line3)} • ${esc(j.stop3)} • ${esc(String(j.time3))}</b></div>` : '');
    if(window.__elsRememberCode) window.__elsRememberCode(code);
    if(window.__elsBadge) window.__elsBadge(kind==='flex'?'flex':'fixed');
    $('doneCard').classList.remove('hidden');
    $('regBtn').closest('.card').classList.add('hidden');
    $('nameIn').value = ''; $('codeIn').value = ''; $('deptIn').value = ''; $('stopIn').value = ''; $('timeIn').value = ''; $('stop2In').value = ''; $('time2In').value = ''; $('stop3In').value = ''; $('time3In').value = ''; $('workplaceSel').selectedIndex = 0; dd2.setId(null); dd3.setId(null); ['stopSel','stop2Sel','stop3Sel'].forEach(id => { const s = $(id); if (s && s.options.length) s.selectedIndex = 0; });
  } catch (e) {
    const code = e.payload && e.payload.error;
    err.textContent = e.status === 409 ? t('dup') + (e.payload.line || '')
      : code === 'name' ? t('errNameTriple')
      : code === 'code' ? t('errCode')
      : code === 'rate' ? t('errRate')
      : code === 'company' ? t('errCompany')
      : code === 'stop' ? t('errStop')
      : code === 'stopPick' ? t('errStopPick')
      : code === 'stopPick2' ? t('errStopPick')
      : code === 'stopPick3' ? t('errStopPick')
      : code === 'time' ? t('errTime')
      : code === 'department' ? t('errDept')
      : code === 'line' ? t('errLine')
      : code === 'line2' ? t('errLine2')
      : code === 'line3' ? t('errLine3')
      : code === 'stop2' ? t('errStop2')
      : code === 'time2' ? t('errTime2')
      : code === 'stop3' ? t('errStop3')
      : code === 'time3' ? t('errTime3')
      : t('fillAll');
    err.classList.remove('hidden');
    const fid = { name:'nameIn', code:'codeIn', company:'companySel', stop: ((stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn'), stopPick: ((stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn'), stopPick2: ((stopPickerOn('stop2Sel') && $('stop2Sel').value !== OTHER) ? 'stop2Sel' : 'stop2In'), stopPick3: ((stopPickerOn('stop3Sel') && $('stop3Sel').value !== OTHER) ? 'stop3Sel' : 'stop3In'), time:'timeIn', department:'deptIn', line:'lineField', line2:'line2Field', line3:'line3Field', stop2:'stop2In', time2:'time2In', stop3:'stop3In', time3:'time3In' }[code];
    if (fid) { const el = $(fid); el.classList.add('field-err'); regMsgSlot(fid); regFieldErr(fid, err.textContent); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  } finally { $('regBtn').disabled = false; }
};
$('againBtn').onclick = () => { $('doneCard').classList.add('hidden'); $('regBtn').closest('.card').classList.remove('hidden'); };
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------- views ---------- */
function show(v){
  $('regView').classList.toggle('hidden', v !== 'reg');
  $('loginView').classList.toggle('hidden', v !== 'login');
  $('adminView').classList.toggle('hidden', v !== 'admin');
  $('lineView').classList.toggle('hidden', v !== 'line');
  if (v === 'line') { if (window.LV_TH === undefined) window.LV_TH = document.documentElement.getAttribute('data-theme') || 'light'; document.documentElement.setAttribute('data-theme', 'dark'); }
  else if (window.LV_TH) { document.documentElement.setAttribute('data-theme', window.LV_TH); window.LV_TH = undefined; }
}
$('goLogin').onclick = () => show('login');
$('lvBack').onclick = () => show('admin');
$('backToReg').onclick = () => show('reg');

/* ---------- login ---------- */
/* ---- employee self-service: my registration / my stop ---- */
(function(){
  const head = $('selfHead'), body = $('selfBody');
  if (!head || !body) return;
  head.onclick = () => body.classList.toggle('hidden');
  const showErr = (msg) => { const e = $('selfErr'); if (!msg) { e.classList.add('hidden'); e.textContent=''; return; } e.textContent = msg; e.classList.remove('hidden'); };
  const row = (k, v) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><b>${k}:</b> ${v || '\u2014'}</div>`;
  let cur = null;
  let curQuery = '';
  function render(d){
    cur = d;
    const inList = d.stops.some(x => normQ(x) === normQ(d.stop));
    const sel = (inList ? '' : `<option value="" selected>${t('pickStop')}</option>`)
      + d.stops.map(x => `<option value="${esc(x)}"${inList && normQ(x) === normQ(d.stop) ? ' selected' : ''}>${esc(x)}</option>`).join('');
    $('selfRes').innerHTML = `<div class="card" style="margin-top:10px"><div class="line-head"><span class="nm">${esc(d.line)}</span> <span class="badge" style="margin-inline-start:6px">${t('line')}</span></div>`
      + (d.locked
        ? `<div class="mut" style="margin-top:6px;color:#e0a252">${t('selfLocked')}</div>`
        : `<label style="margin-top:4px">${t('selfPick')}</label><input id="selfStopInp" list="selfStopDL" autocomplete="off" placeholder="${esc(t('stopPh'))}"><datalist id="selfStopDL">${d.stops.map(x => `<option value="${esc(x)}"></option>`).join('')}</datalist><div class="mut hidden" id="selfStopNote" style="color:#e0a252;font-size:12px;margin-top:4px">${t('stopWarn')}</div>`
          + `<div style="margin-top:12px"><button class="btn" id="selfSaveBtn" style="width:100%">${t('selfSave')}</button></div>`)
      + row(t('colName'), esc(d.name)) + row(t('colCode'), esc(d.code))
      + row(t('selfCurrent'), esc(d.stop)) + row(t('colTime'), esc(d.time))
      + `<div class="ok-box hidden" id="selfOkBox" style="margin-top:10px"><div id="selfOkMsg"></div></div></div>`;
    const b = $('selfSaveBtn');
    if (b) b.onclick = save;
    const si = $('selfStopInp');
    if (si) si.oninput = () => { const v = si.value.trim(); $('selfStopNote').classList.toggle('hidden', !(d.stops.length && v.length >= 2 && !d.stops.some(x => normQ(x) === normQ(v)))); };
  }
  async function find(){
    showErr('');
    $('selfRes').innerHTML = '';
    const q = ($('selfQuery').value || '').trim();
    if (!q) { showErr(t('selfNeedOne')); return; }
    const isCode = /^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(q);
    const nameWords = q.split(/\s+/).filter(Boolean);
    if (!isCode && nameWords.length < 3) { showErr(t('errNameTriple')); return; }
    const body = isCode ? { code: q } : { name: q };
    curQuery = q;
    const btn = $('selfFindBtn'); btn.disabled = true;
    try {
      const r = await fetch('/api/public/my-line', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const d = await r.json();
      if (r.status === 429) { showErr(t('errRate')); return; }
      if (!d.found) { showErr(d.multi ? (d.code ? t('selfContactAdmin') : t('selfMultiName')) : t('selfNotFound')); return; }
      if (window.__elsRememberCode) window.__elsRememberCode(d.code);
      if (window.__elsBadge) window.__elsBadge(d.kind);
      render(d);
    } catch (e) { showErr(t('selfNotFound')); }
    finally { btn.disabled = false; }
  }
  async function save(){
    if (!cur) return;
    let stop = $('selfStopInp') ? $('selfStopInp').value.trim() : '';
    if (!stop || stop.length < 2) { showErr(t('pickStop')); return; }
    showErr('');
    const btn = $('selfSaveBtn'); btn.disabled = true; btn.textContent = t('selfSaving');
    try {
      const isCodeQ = /^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      const idBody = isCodeQ ? { code: curQuery } : { name: curQuery };
      idBody.stop = stop;
      const r = await fetch('/api/public/my-stop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(idBody) });
      const d = await r.json();
      if (r.status === 429) { showErr(t('errRate')); return; }
      if (!d.ok) { if (d.error === 'locked') { cur.locked = true; render(cur); showErr(t('selfLocked')); return; } showErr(t('selfNotFound')); return; }
      cur.stop = d.stop; cur.warn = d.official === false;
      const box = $('selfOkBox'); if (box) box.classList.remove('hidden');
      const msg = $('selfOkMsg'); if (msg) msg.textContent = d.unchanged ? t('selfSame') : t('selfSaved') + ' ' + d.stop;
      cur.locked = true;
      render(cur);
      const box2 = $('selfOkBox'); if (box2) box2.classList.remove('hidden');
      const msg2 = $('selfOkMsg'); if (msg2) msg2.textContent = (d.official === false ? t('selfSavedWarn') : t('selfSaved')) + ' ' + d.stop;
    } catch (e) { showErr(t('selfNotFound')); }
    finally { const b2 = $('selfSaveBtn'); if (b2) { b2.disabled = false; b2.textContent = t('selfSave'); } }
  }
  $('selfFindBtn').onclick = find;
  $('selfQuery').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); find(); } });
})();

$('loginBtn').onclick = async () => {
  $('loginErr').classList.add('hidden');
  try {
    const lr = await api('/api/login', { username: $('loginUser').value.trim(), password: $('loginPass').value, role: ($('loginRole') || {}).value || '' });
    document.body.classList.toggle('is-viewer', !!(lr && lr.role === 'viewer'));
    await bootAdmin();
  } catch (e) { $('loginErr').classList.remove('hidden'); }
};
$('loginPass').addEventListener('keydown', e => { if (e.key === 'Enter') $('loginBtn').click(); });
$('refreshBtn').onclick = async () => {
  const btn = $('refreshBtn'); if (btn.classList.contains('spin')) return;
  btn.classList.add('spin');
  try {
    if (!$('adminView').classList.contains('hidden')) await loadAdmin();
    else if (!$('regView').classList.contains('hidden')) await loadPublic();
  } catch (e) { if (e && e.status === 401) { ADMIN_DATA = null; show('login'); } }
  setTimeout(() => btn.classList.remove('spin'), 600);
};
$('logoutBtn').onclick = async () => { await api('/api/logout', {}); ADMIN_DATA = null; show('reg'); };
$('pwBtn').onclick = async () => {
  const msg = $('pwMsg');
  const show = (txt, ok) => { msg.textContent = txt; msg.style.color = ok ? '#4caf50' : '#e53935'; msg.classList.remove('hidden'); };
  const next = $('pwNew').value;
  if (next.length < 6) { show(t('pwShort'), false); return; }
  try {
    await api('/api/admin/password', { next });
    $('pwNew').value = '';
    show(t('pwDone'), true);
  } catch (e) { show(t('pwErr'), false); }
};


/* ---------- line details: 3D seat view ---------- */
Object.assign(I.ar, {
  lvDetails:'تفاصيل الخط', lvSeats:'مقاعد العربية', lvRegList:'المسجلين في الخط', lCar:'نوع العربية', lTrip:'الحالة', lTripNone:'—', lShared:'شركة مشتركة', lSharedYes:'أيوه — شركة مشتركة', lSharedNo:'لأ — خط عادي',
  lvStopW:'محطة', lvNoTime:'الميعاد مش مسجل', lvCapUnset:'السعة مش محددة',
  lvCapUnsetHint:'النسبة والزيادة مش بيتحسبوا لأن عدد كراسي العربية مش متسجل على الخط ده.',
  lvCapHint:'عدد كراسي العربية بيتسجل من الخانة اللي تحت.',
  lvCapSave:'حفظ السعة', lvCapEdit:'تعديل السعة', lvSeatW:'كرسي', lvRiderW:'راكب',
  lvEmptySeat:'مقعد فاضي', lvSeatedRider:'راكب مسجل', lvStandingW:'واقف',
  lvOver:'زيادة {n} عن السعة', lvPct:'{n}% من السعة', lvSecTitle:'راكبين الخط ده في ورديات تانية',
  lvScrollHint:'في مسجلين تانيين تحت، مرّر جوه القائمة',
  lvShift2:'وردية تانية', lvShift3:'وردية تالتة', lvPrimaryW:'أساسي', lvBack:'رجوع',
  lvNoRidersW:'لسه مفيش موظفين مسجلين في الخط ده', lvSaved:'اتحفظت السعة ✔', lvBadCap:'اكتب عدد كراسي صحيح',
  lvFirstSeats:'الرسم بيوضح أول {n} كرسي'
});
Object.assign(I.en, {
  lvDetails:'Line details', lvSeats:'Bus seats', lvRegList:'Registered on the line', lCar:'Vehicle type', lTrip:'Status', lTripNone:'—', lShared:'Shared company', lSharedYes:'Yes — shared company', lSharedNo:'No — normal line',
  lvStopW:'stops', lvNoTime:'No time set', lvCapUnset:'Capacity not set',
  lvCapUnsetHint:'This line has no seat count yet, so over-capacity cannot be worked out. Enter the seat count here and it is saved on the line; the seat view appears as soon as it is saved.',
  lvCapHint:'Enter the bus seat count to see the seats and any over-capacity.',
  lvCapSave:'Save capacity', lvCapEdit:'Edit capacity', lvSeatW:'seats', lvRiderW:'riders',
  lvEmptySeat:'Empty seat', lvSeatedRider:'Registered rider', lvStandingW:'standing',
  lvOver:'{n} over capacity', lvPct:'{n}% of capacity', lvSecTitle:'Riders using this line on other shifts',
  lvScrollHint:'More riders below, scroll inside the list',
  lvShift2:'Shift 2', lvShift3:'Shift 3', lvPrimaryW:'Primary', lvBack:'Back',
  lvNoRidersW:'No employees registered on this line yet', lvSaved:'Capacity saved ✔', lvBadCap:'Enter a valid seat count',
  lvFirstSeats:'The drawing shows the first {n} seats'
});

let LV_ID = null;
function lvLine(id){ const L = (ADMIN_DATA && ADMIN_DATA.lines) || []; for (let i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
function lvAll(){ const out = []; ((ADMIN_DATA && ADMIN_DATA.lines) || []).forEach(l => (l.riders || []).forEach(r => out.push(r))); return out; }
function lvHHMM(v){ const m = String(v == null ? '' : v).match(/^(\d{1,2}):(\d{2})/); return m ? (('0' + m[1]).slice(-2) + ':' + m[2]) : ''; }
function lvRep(k, n){ return String(t(k)).replace('{n}', n); }

function lvPerson(px, py, sc){
  return '<g transform="translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ') scale(' + sc.toFixed(3) + ')">' +
    '<ellipse cx="0" cy="2" rx="24" ry="8" fill="rgba(0,0,0,.5)"/>' +
    '<path d="M-19,3 C-19,-21 -12,-32 0,-32 C12,-32 19,-21 19,3 Z" fill="url(#lvBody)" stroke="rgba(195,220,255,.5)" stroke-width="1"/>' +
    '<circle cx="0" cy="-43" r="13" fill="url(#lvHead)"/>' +
    '<circle cx="-4.2" cy="-47" r="3.8" fill="rgba(255,255,255,.85)"/></g>';
}

function lvScene(cap, seatIds, standIds){
  const filled = (seatIds || []).length, over = (standIds || []).length;
  const W = 1000, H = 620, HOR = 208, F = 1180;
  const HW = 1.25, CEIL = 2.05, PITCH = 0.95, SWID = 0.42, SDEEP = 0.44, SH = 0.45, BHT = 0.86, HRT = 0.98;
  const MAXDRAW = 60, MAXSTAND = 10;
  const rows = Math.max(1, Math.ceil(Math.min(cap, MAXDRAW) / 4));
  const camX = 0.30, camY = (rows - 1) * PITCH + 2.70, camZ = 1.56;
  const yFront = -0.95, yBack = camY - 0.55;
  const seatX = [-1.00, -0.53, 0.53, 1.00];
  const items = [];
  const fY = (x0, x1, y, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  const fZ = (x0, x1, y0, y1, z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
  const fX = (x, y0, y1, z0, z1) => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]];
  const depthOf = p => camY - p[1];
  function add(pts, fill, stroke, sw, bias, dash, attrs){
    let d = 0;
    for (let i = 0; i < pts.length; i++) { const dd = depthOf(pts[i]); if (dd < 0.35) return; d += dd; }
    items.push({ kind: 'p', pts: pts, fill: fill, stroke: stroke, sw: sw || 1, dash: dash || '', attrs: attrs || '', depth: d / pts.length - (bias || 0) });
  }
  function dot(c, r, fill, stroke, sw, bias, attrs){
    const d = depthOf(c); if (d < 0.35) return;
    items.push({ kind: 'c', c: c, r: r, fill: fill, stroke: stroke, sw: sw || 1, attrs: attrs || '', depth: d - (bias || 0) });
  }

  /* ---- shell: floor / ceiling / walls / windows, split per row ---- */
  const edges = [];
  for (let i = 0; i <= rows + 2; i++) edges.push(i * PITCH - 0.80);
  edges.push(yBack);
  for (let i = 0; i < edges.length - 1; i++) {
    const a = Math.max(edges[i], yFront), b = Math.min(edges[i + 1], yBack);
    if (b - a < 0.02) continue;
    add(fZ(-HW, HW, a, b, 0), 'url(#lvFloor)', 'none', 0);
    add(fZ(-0.32, 0.32, a, b, 0.004), 'rgba(96,146,236,.17)', 'none', 0);
    add(fZ(-0.10, 0.10, a, b, 0.006), 'rgba(150,190,255,.10)', 'none', 0);
    add(fZ(-HW, HW, a, b, CEIL), 'url(#lvCeil)', 'none', 0);
    add(fX(-HW, a, b, 0, CEIL), 'url(#lvWallL)', 'rgba(120,160,240,.16)', 1);
    add(fX(HW, a, b, 0, CEIL), 'url(#lvWallR)', 'rgba(120,160,240,.16)', 1);
    if (i < rows + 1) {
      add(fX(-HW + 0.012, a + 0.20, b - 0.20, 0.98, 1.70), 'url(#lvGlassL)', 'rgba(150,190,255,.38)', 1.2, -0.02);
      add(fX(HW - 0.012, a + 0.20, b - 0.20, 0.98, 1.70), 'url(#lvGlassR)', 'rgba(150,190,255,.38)', 1.2, -0.02);
      add(fX(-HW + 0.010, a + 0.20, b - 0.20, 1.24, 1.42), 'rgba(150,196,246,.34)', 'none', 0, -0.03);
      add(fX(HW - 0.010, a + 0.20, b - 0.20, 1.24, 1.42), 'rgba(150,196,246,.34)', 'none', 0, -0.03);
      add(fX(-HW + 0.008, a + 0.20, b - 0.20, 0.955, 0.995), 'rgba(190,214,250,.30)', 'none', 0, -0.035);
      add(fX(HW - 0.008, a + 0.20, b - 0.20, 0.955, 0.995), 'rgba(190,214,250,.30)', 'none', 0, -0.035);
      add(fX(-HW + 0.008, a + 0.20, b - 0.20, 1.685, 1.715), 'rgba(190,214,250,.26)', 'none', 0, -0.035);
      add(fX(HW - 0.008, a + 0.20, b - 0.20, 1.685, 1.715), 'rgba(190,214,250,.26)', 'none', 0, -0.035);
    }
  }
  add(fZ(-0.46, -0.24, yFront, yBack, CEIL - 0.020), 'rgba(255,206,140,.13)', 'none', 0, -0.5);
  add(fZ(0.24, 0.46, yFront, yBack, CEIL - 0.020), 'rgba(255,206,140,.13)', 'none', 0, -0.5);
  add(fZ(-0.40, -0.30, yFront, yBack, CEIL - 0.022), 'rgba(255,222,166,.42)', 'none', 0, -0.5);
  add(fZ(0.30, 0.40, yFront, yBack, CEIL - 0.022), 'rgba(255,222,166,.42)', 'none', 0, -0.5);

  /* ---- front: windshield, driver ---- */
  add(fY(-HW, HW, yFront, 0.06, 1.02), 'url(#lvWindLow)', 'none', 0);
  add(fY(-HW, HW, yFront, 1.02, CEIL - 0.06), 'url(#lvWindSky)', 'rgba(170,205,255,.45)', 1.8);
  add(fY(-HW, HW, yFront - 0.002, 1.02, 1.34), 'url(#lvWindRoad)', 'none', 0, -0.01);
  add(fY(-HW, HW, yFront - 0.004, 1.335, 1.345), 'rgba(214,234,255,.5)', 'none', 0, -0.02);
  add(fY(-HW, HW, yFront - 0.006, CEIL - 0.20, CEIL - 0.06), 'rgba(9,15,26,.92)', 'none', 0, -0.03);
  add(fX(-0.98, yFront - 0.006, yFront - 0.004, 1.02, CEIL - 0.06), 'rgba(8,13,24,.9)', 'none', 0, -0.05);
  add(fX(0.98, yFront - 0.006, yFront - 0.004, 1.02, CEIL - 0.06), 'rgba(8,13,24,.9)', 'none', 0, -0.05);
  add(fY(-1.04, -0.44, yFront + 0.82, 0.52, 1.02), 'url(#lvBody)', 'rgba(190,215,255,.32)', 1, 0.25);
  dot([-0.74, yFront + 0.80, 1.16], 0.11, 'url(#lvHead)', 'none', 0, 0.3);
  dot([-0.74, yFront + 0.62, 0.98], 0.18, 'none', 'rgba(200,222,255,.55)', 2.4, 0.35);

  /* ---- seats + riders ---- */
  const total = Math.min(cap, MAXDRAW);
  let idx = 0;
  for (let rr = 0; rr < rows; rr++) {
    const r = rr;
    const yb = r * PITCH, rear = yb + SDEEP, front = yb + 0.04;
    for (let c = 0; c < 4; c++) {
      if (r * 4 + c >= total) continue;
      const cx = seatX[c], on = idx < filled;
      const rid = on ? seatIds[idx] : -1;
      const RA = rid >= 0 ? ' data-ri="' + rid + '"' : '';
      const vx = (((idx * 37) % 11) - 5) / 220, vz = (((idx * 53) % 7) - 3) / 95, vr = 0.089 + ((idx * 29) % 5) / 520;
      idx++;
      const sFill = on ? 'url(#lvSeatB)' : 'url(#lvSeatE)';
      const sEdge = on ? 'rgba(150,190,255,.34)' : 'rgba(140,180,255,.30)';
      /* cushion + its front lip */
      add(fZ(cx - SWID / 2, cx + SWID / 2, front, rear, SH), on ? 'url(#lvSeatC)' : 'rgba(40,58,92,.95)', on ? 'rgba(150,190,255,.28)' : 'rgba(150,195,255,.42)', on ? 1 : 1.4, 0, on ? '' : '7 5');
      add(fY(cx - SWID / 2, cx + SWID / 2, front, SH - 0.10, SH), 'rgba(52,84,140,.65)', 'none', 0, 0.01);
      /* backrest box: rear face, top, two sides */
      add(fY(cx - SWID / 2, cx + SWID / 2, rear, SH, BHT), sFill, sEdge, 1.1, 0.02, on ? '' : '6 5', RA);
      add(fZ(cx - SWID / 2, cx + SWID / 2, rear - 0.09, rear, BHT), 'rgba(176,208,255,.42)', 'none', 0, 0.03);
      add(fX(cx - SWID / 2, rear - 0.09, rear, SH, BHT), 'rgba(24,38,64,.95)', sEdge, 0.8, 0.04);
      add(fX(cx + SWID / 2, rear - 0.09, rear, SH, BHT), 'rgba(30,46,76,.95)', sEdge, 0.8, 0.04);
      /* headrest */
      add(fY(cx - 0.13, cx + 0.13, rear, BHT, HRT), sFill, sEdge, 1, 0.05);
      add(fZ(cx - 0.13, cx + 0.13, rear - 0.08, rear, HRT), 'rgba(186,214,255,.5)', 'none', 0, 0.06);
      if (on) {
        add([[cx - 0.215 + vx, rear - 0.15, 0.80], [cx + 0.215 + vx, rear - 0.15, 0.80], [cx + 0.180 + vx, rear - 0.15, 1.170], [cx + 0.105 + vx, rear - 0.15, 1.245], [cx - 0.105 + vx, rear - 0.15, 1.245], [cx - 0.180 + vx, rear - 0.15, 1.170]], 'url(#lvShirt)', 'rgba(150,190,255,.28)', 0.9, -0.06, '', RA);
        add([[cx - 0.070 + vx, rear - 0.15, 1.225], [cx + 0.070 + vx, rear - 0.15, 1.225], [cx + 0.060 + vx, rear - 0.15, 1.315], [cx - 0.060 + vx, rear - 0.15, 1.315]], 'rgba(52,84,140,.9)', 'none', 0, -0.05);
        dot([cx + vx, rear - 0.15, 1.412 + vz], vr, 'url(#lvHead)', 'rgba(255,255,255,.16)', 0.5, 0.24, RA);
      } else {
        add(fY(cx - 0.13, cx + 0.13, rear - 0.02, SH + 0.02, SH + 0.08), 'rgba(120,160,240,.20)', 'none', 0, 0.1);
      }
    }
  }
  /* ---- standing riders when over capacity ---- */
  for (let k = 0; k < Math.min(over, MAXSTAND); k++) {
    const sy = Math.max(yFront + 0.9, yBack - 1.95 - k * 0.50);
    const sx = (k % 2 ? 0.13 : -0.13);
    add(fZ(sx - 0.21, sx + 0.21, sy - 0.15, sy + 0.15, 0.006), 'rgba(226,36,63,.34)', 'none', 0, 0.3);
    const sid = standIds && standIds[k] !== undefined ? standIds[k] : -1;
    const SA = sid >= 0 ? ' data-ri="' + sid + '"' : '';
    add(fY(sx - 0.185, sx + 0.185, sy, 0.70, 1.36), 'url(#lvShirt)', 'rgba(226,130,150,.45)', 1, 0.12, '', SA);
    dot([sx, sy, 1.50], 0.105, 'url(#lvHead)', 'rgba(226,130,150,.4)', 0.8, 0.16, SA);
  }

  items.sort((a, b) => b.depth - a.depth);
  const f1 = n => n.toFixed(1);
  const pr = p => { const d = camY - p[1]; return [W / 2 + F * (p[0] - camX) / d, HOR + F * (camZ - p[2]) / d]; };
  let s = '<svg class="lv-scene" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img">';
  s += '<defs>' +
    '<linearGradient id="lvFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1428"/><stop offset="1" stop-color="#17253f"/></linearGradient>' +
    '<linearGradient id="lvCeil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1b31"/><stop offset="1" stop-color="#1c2a44"/></linearGradient>' +
    '<linearGradient id="lvWallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f1a30"/><stop offset="1" stop-color="#1a2a46"/></linearGradient>' +
    '<linearGradient id="lvWallR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0f1a30"/><stop offset="1" stop-color="#1a2a46"/></linearGradient>' +
    '<linearGradient id="lvGlassL" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stop-color="#31507f"/><stop offset="0.6" stop-color="#1b2f52"/><stop offset="1" stop-color="#27405f"/></linearGradient>' +
    '<linearGradient id="lvGlassR" x1="1" y1="0" x2="0" y2="0.4"><stop offset="0" stop-color="#31507f"/><stop offset="0.6" stop-color="#1b2f52"/><stop offset="1" stop-color="#27405f"/></linearGradient>' +
    '<linearGradient id="lvWind" x1="0" y1="0" x2="0.15" y2="1"><stop offset="0" stop-color="#3c5c88"/><stop offset="0.45" stop-color="#24405f"/><stop offset="1" stop-color="#17263f"/></linearGradient>' +
    '<linearGradient id="lvWindSky" x1="0" y1="0" x2="0.08" y2="1"><stop offset="0" stop-color="#24405f"/><stop offset="0.45" stop-color="#3a5f88"/><stop offset="0.80" stop-color="#5b83ab"/><stop offset="1" stop-color="#6d93b6"/></linearGradient>' +
    '<linearGradient id="lvWindRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26313d"/><stop offset="0.5" stop-color="#1a222c"/><stop offset="1" stop-color="#10161f"/></linearGradient>' +
    '<linearGradient id="lvWindLow" x1="0" y1="0" x2="0.1" y2="1"><stop offset="0" stop-color="#1a2c46"/><stop offset="1" stop-color="#0c1524"/></linearGradient>' +
    '<linearGradient id="lvShirt" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stop-color="#40679f"/><stop offset="0.5" stop-color="#24405f"/><stop offset="1" stop-color="#16263f"/></linearGradient>' +
    '<linearGradient id="lvBody" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#93b4ff"/><stop offset="0.45" stop-color="#3f6ce4"/><stop offset="1" stop-color="#1b3480"/></linearGradient>' +
    '<linearGradient id="lvSeatB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a5a8e"/><stop offset="1" stop-color="#1e2f4e"/></linearGradient>' +
    '<linearGradient id="lvSeatC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#44639a"/><stop offset="1" stop-color="#24334f"/></linearGradient>' +
    '<linearGradient id="lvSeatE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a5c"/><stop offset="1" stop-color="#1a2540"/></linearGradient>' +
    '<radialGradient id="lvHead" cx="0.36" cy="0.28" r="0.82"><stop offset="0" stop-color="#fff6ec"/><stop offset="0.55" stop-color="#eccfb4"/><stop offset="1" stop-color="#bd9a78"/></radialGradient>' +
    '<radialGradient id="lvVig" cx="0.5" cy="0.5" r="0.78"><stop offset="0.42" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></radialGradient>' +
    '</defs>';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0a1324" pointer-events="none"/>';
  items.forEach(it => {
    if (it.kind === 'c') {
      const p = pr(it.c), d = camY - it.c[1], r = Math.max(1.2, Math.min(34, F * it.r / d));
      s += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + f1(r) + '" fill="' + it.fill + '"' + (it.stroke !== 'none' ? ' stroke="' + it.stroke + '" stroke-width="' + it.sw + '"' : '') + (it.attrs || '') + '/>';
    } else {
      const pts = it.pts.map(pr);
      s += '<polygon points="' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ') + '" fill="' + it.fill + '"' + (it.stroke && it.stroke !== 'none' ? ' stroke="' + it.stroke + '" stroke-width="' + it.sw + '" stroke-linejoin="round"' : '') + (it.dash ? ' stroke-dasharray="' + it.dash + '"' : '') + (it.attrs || '') + '/>';
    }
  });
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="url(#lvVig)" pointer-events="none"/>';
  s += '</svg>';
  return { svg: s, drawn: total, rows: rows };
}
function lvRowHtml(r, shift, ri){
  const nm = String(r.name || '');
  const ini = nm.trim().charAt(0) || '•';
  const stop = shift === 2 ? (r.stop2 || '') : shift === 3 ? (r.stop3 || '') : (r.stop || '');
  const tm = shift === 2 ? lvHHMM(r.time2) : shift === 3 ? lvHHMM(r.time3) : lvHHMM(r.time);
  const chip = shift ? '<span class="lv-chip ' + (shift === 2 ? 's2' : 's3') + '">' + esc(t(shift === 2 ? 'lvShift2' : 'lvShift3')) + '</span>' : '';
  return '<div class="lv-r" data-ri="' + (ri === undefined ? -1 : ri) + '" data-sh="' + (shift || 0) + '"><div class="lv-av">' + esc(ini) + '</div>' +
    '<div class="lv-nm">' + esc(nm) + (r.code ? '<span>#' + esc(r.code) + '</span>' : '') + '</div>' +
    '<div class="lv-st">' + (stop ? esc(stop) : '—') + (chip ? ' ' + chip : '') + '</div>' +
    '<div class="lv-tm">' + (tm || '—') + '</div></div>';
}

let LV_RIDERS = [], LV_SEL = -1;
function lvMark(i){
  const all = document.querySelectorAll('#lvScene .lv-hi');
  for (let k = 0; k < all.length; k++) all[k].classList.remove('lv-hi');
  if (i < 0) return;
  const els = document.querySelectorAll('#lvScene [data-ri="' + i + '"]');
  for (let k = 0; k < els.length; k++) els[k].classList.add('lv-hi');
}
function lvPopClose(){ const c = document.getElementById('lvPop'); if (c) c.parentNode.removeChild(c); }
function lvSelect(i){
  LV_SEL = i;
  lvMark(i);
  const rows = document.querySelectorAll('#lvRiders .lv-r.sel');
  for (let k = 0; k < rows.length; k++) rows[k].classList.remove('sel');
  const row = document.querySelector('#lvRiders .lv-r[data-ri="' + i + '"]');
  if (row) row.classList.add('sel');
  const r = LV_RIDERS[i];
  const host = document.getElementById('lvScene');
  if (!r || !host) { lvPopClose(); return; }
  const card0 = host.closest('.lv-card') || host.parentNode;
  let card = document.getElementById('lvPop');
  if (!card) { card = document.createElement('div'); card.id = 'lvPop'; card.className = 'lv-pop'; }
  if (card.parentNode !== card0) card0.insertBefore(card, host.nextSibling);
  const cap = +(lvLine(LV_ID) || {}).capacity || 0;
  const standing = cap > 0 && i >= cap;
  card.innerHTML = '<b>' + esc(String(r.name || '')) + '</b>' +
    '<div class="k">#' + esc(String(r.code || '—')) + '</div>' +
    '<div><span class="k">' + esc(t('lvStopW')) + ':</span> ' + esc(String(r.stop || '—')) + '</div>' +
    '<div><span class="k">' + esc(t('time')) + ':</span> ' + (lvHHMM(r.time) || '—') + '</div>' +
    (standing ? '<div class="st">' + esc(t('lvStandingW')) + '</div>' : '');
}
function lvBindScene(riders){
  const host = document.getElementById('lvScene');
  if (!host) return;
  lvPopClose();
  host.onclick = ev => {
    const tgt = ev.target.closest ? ev.target.closest('[data-ri]') : null;
    if (!tgt) { LV_SEL = -1; lvMark(-1); lvPopClose(); return; }
    lvSelect(+tgt.getAttribute('data-ri'));
  };
  host.onmouseover = ev => {
    const tgt = ev.target.closest ? ev.target.closest('[data-ri]') : null;
    if (tgt) lvMark(+tgt.getAttribute('data-ri'));
  };
  host.onmouseleave = () => lvMark(LV_SEL);
  const box = document.getElementById('lvRiders');
  if (!box) return;
  box.onmouseover = ev => {
    const row = ev.target.closest ? ev.target.closest('.lv-r') : null;
    if (!row) return;
    const ri = +row.getAttribute('data-ri');
    if (ri >= 0) lvMark(ri);
  };
  box.onmouseleave = () => lvMark(LV_SEL);
  box.onclick = ev => {
    const row = ev.target.closest ? ev.target.closest('.lv-r') : null;
    if (!row) return;
    const ri = +row.getAttribute('data-ri');
    if (ri >= 0) lvSelect(ri);
  };
}

function renderLineView(){
  const l = lvLine(LV_ID);
  if (!l) { show('admin'); return; }
  const cap = +l.capacity || 0;
  const riders = (l.riders || []).slice();
  const all = lvAll();
  const s2 = all.filter(r => r.line2Id === l.id);
  const s3 = all.filter(r => r.line3Id === l.id);
  const stOf = (r, sh) => String((sh === 2 ? r.stop2 : sh === 3 ? r.stop3 : r.stop) || '').trim();
  const byStop = (a, b, sh) => {
    const x = stOf(a, sh), y = stOf(b, sh);
    if (!x !== !y) return x ? -1 : 1;
    const c = x.localeCompare(y, 'ar');
    return c !== 0 ? c : String(a.name || '').localeCompare(String(b.name || ''), 'ar');
  };
  riders.sort((a, b) => byStop(a, b, 0));
  s2.sort((a, b) => byStop(a, b, 2));
  s3.sort((a, b) => byStop(a, b, 3));
  const stopsN = (l.officialStops && l.officialStops.length) ? l.officialStops.length : (l.stops || []).length;
  const time = lvHHMM(l.time);
  $('lvName').textContent = l.name;
  const _lv = lvLine(LV_ID) || {};
  $('lvSub').textContent = stopsN + ' ' + t('lvStopW') + ' · ' + (time ? t('time') + ' ' + time : t('lvNoTime'))
    + (_lv.carType ? ' · ' + _lv.carType : '') + (_lv.tripStatus ? ' · ' + _lv.tripStatus : '');
  const st = $('lvStatus');
  st.textContent = l.active ? t('active') : t('suspended');
  st.className = 'badge ' + (l.active ? 'on' : 'off');
  $('lvExport').setAttribute('href', '/api/admin/export.xlsx?line=' + encodeURIComponent(l.id));
  $('lvPrint').setAttribute('href', '/api/admin/line/sheet?id=' + encodeURIComponent(l.id));
  const over = cap > 0 ? Math.max(0, riders.length - cap) : 0;
  const head = $('lvCapHead');
  if (cap > 0) {
    head.className = 'lv-cap' + (over > 0 ? ' over' : '');
    head.innerHTML = '<b>' + riders.length + '</b><span>/ ' + cap + ' ' + esc(t('lvRiderW')) + '</span>' + (over > 0 ? '<span class="lv-warn">' + esc(lvRep('lvOver', over)) + '</span>' : '');
  } else {
    head.className = 'lv-cap';
    head.innerHTML = '<b>' + riders.length + '</b><span>' + esc(t('lvRiderW')) + '</span>';
  }
  $('lvChips').innerHTML = '<span class="lv-chip"><b>' + riders.length + '</b> ' + esc(t('lvPrimaryW')) + '</span>' +
    '<span class="lv-chip s2"><b>' + s2.length + '</b> ' + esc(t('lvShift2')) + '</span>' +
    '<span class="lv-chip s3"><b>' + s3.length + '</b> ' + esc(t('lvShift3')) + '</span>';
  const sceneBox = $('lvScene');
  const seated = riders.length;
  const drawN = cap > 0 ? Math.max(cap, seated) : seated;
  if (drawN > 0) {
    const seatIds = riders.map((r, i) => i);
    LV_RIDERS = riders;
    const out = lvScene(drawN, seatIds, []);
    sceneBox.innerHTML = out.svg;
    lvBindScene(riders);
    let leg = '<span class="lv-lg1"><i></i>' + esc(t('lvSeatedRider')) + '</span>';
    if (drawN > seated) leg += '<span class="lv-lg2"><i></i>' + esc(t('lvEmptySeat')) + ' ' + (drawN - seated) + '</span>';
    if (over > 0) leg += '<span class="lv-lg3"><i></i>' + esc(lvRep('lvOver', over)) + '</span>';
    if (cap > 0) leg += '<span>' + esc(lvRep('lvPct', Math.round(riders.length * 100 / cap))) + '</span>';
    if (drawN > 60) leg += '<span>' + esc(lvRep('lvFirstSeats', 60)) + '</span>';
    $('lvLegend').innerHTML = leg;
  } else {
    sceneBox.innerHTML = '<div class="lv-empty">' + esc(t('lvNoRidersW')) + '</div>';
    $('lvLegend').innerHTML = '';
  }
  $('lvCapBox').innerHTML = '<input id="lvCapIn" inputmode="numeric" autocomplete="off" placeholder="' + esc(t('lvSeatW')) + '" value="' + (cap || '') + '">' +
    '<button class="btn small" id="lvCapSave" type="button">' + esc(t('lvCapSave')) + '</button>' +
    '<span class="mut" id="lvCapMsg" style="font-size:11.5px"></span>';
  $('lvCapSave').onclick = async () => {
    let v = ($('lvCapIn').value || '').replace(/[^0-9]/g, '');
    if (v === '0') v = '';
    const msg = $('lvCapMsg');
    if (v && (+v < 1 || +v > 500)) { msg.textContent = t('lvBadCap'); msg.style.color = '#e66'; return; }
    try {
      await api('/api/admin/line/update', { id: l.id, capacity: v || '0' });
      await loadAdmin();
      renderLineView();
      const m2 = $('lvCapMsg');
      if (m2) { m2.textContent = t('lvSaved'); m2.style.color = '#4caf50'; }
    } catch (e) { msg.textContent = t('pwErr'); msg.style.color = '#e66'; }
  };
  const note = $('lvNote');
  if (cap > 0) { note.className = 'lv-note hidden'; note.innerHTML = ''; }
  else { note.className = 'lv-note'; note.innerHTML = '<b>' + esc(t('lvCapUnset')) + '</b> — ' + esc(t('lvCapUnsetHint')); }
  const box = $('lvRiders');
  if (!riders.length && !s2.length && !s3.length) { box.innerHTML = '<div class="lv-empty">' + esc(t('lvNoRidersW')) + '</div>'; return; }
  let html = '';
  riders.forEach((r, i) => { html += lvRowHtml(r, 0, i); });
  if (s2.length || s3.length) {
    html += '<div class="lv-sec"><h4>' + esc(t('lvSecTitle')) + '</h4>';
    s2.forEach(r => { html += lvRowHtml(r, 2, -1); });
    s3.forEach(r => { html += lvRowHtml(r, 3, -1); });
    html += '</div>';
  }
  box.innerHTML = html;
  setTimeout(() => {
    const more = $('lvMore');
    if (!more) return;
    const can = box.scrollHeight > box.clientHeight + 6;
    more.classList.toggle('hidden', !can);
    more.textContent = can ? t('lvScrollHint') : '';
    box.classList.toggle('has-more', can);
  }, 0);
}

function openLine(id){
  LV_ID = id;
  renderLineView();
  show('line');
  window.scrollTo(0, 0);
}

/* ---------- admin ---------- */
let ADMIN_DATA = null;
let MM_DATA = null;
async function loadMismatch(){
  try { MM_DATA = await api('/api/admin/stops/mismatch'); } catch (e) { MM_DATA = null; }
  const badge = $('mmCount');
  if (!badge) return;
  if (MM_DATA && MM_DATA.count) { badge.textContent = MM_DATA.count; badge.classList.remove('hidden'); }
  else { badge.textContent = ''; badge.classList.add('hidden'); }
}
function renderMismatch(){
  const box = $('mmList');
  if (!box) return;
  const rows = (MM_DATA && MM_DATA.rows) || [];
  if (!rows.length) { box.innerHTML = '<div class="mut">' + esc(t('mmEmpty')) + '</div>'; return; }
  box.innerHTML = '';
  rows.forEach(r => {
    const d = document.createElement('div');
    d.className = 'mrow';
    d.style.marginBottom = '8px';
    d.innerHTML = '<div class="t1">' + esc(r.name) + ' <span class="mut">' + (r.code ? '• ' + esc(r.code) : '') + '</span></div>' +
      '<div class="t2">' + esc(r.line) + '<br>' + esc(t('stop')) + ': <b>' + esc(r.stop || '—') + '</b></div>' +
      '<div style="margin-top:6px"><button class="btn small ghost" data-edit="' + esc(r.id) + '">' + esc(t('edit')) + '</button></div>';
    box.appendChild(d);
  });
  box.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => {
    const rid = b.dataset.edit;
    let found = null;
    (ADMIN_DATA.lines || []).forEach(l => l.riders.forEach(rr => { if (rr.id === rid) found = rr; }));
    if (found) { $('mmModal').classList.add('hidden'); openEdit(found); }
  });
}
async function bootAdmin(){ show('admin'); await loadAdmin(); }
async function loadAdmin(){
  ADMIN_DATA = await api('/api/admin/lines');
  renderAdmin();
  renderCompanies();
  renderEmpSearch();
  await loadMismatch();
}
function renderCompanies(){
  const list = (ADMIN_DATA && ADMIN_DATA.companies) || [];
  $('compCount').textContent = list.length;
  const box = $('compChips'); box.innerHTML = '';
  list.forEach(c => {
    const chip = document.createElement('span');
    chip.className = 'st';
    chip.innerHTML = `${esc(c)} <b style="cursor:pointer;color:#d33" data-comdel="${esc(c)}">✕</b>`;
    box.appendChild(chip);
  });
  box.querySelectorAll('[data-comdel]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmCompDel'))) return;
    await api('/api/admin/companies', { remove: b.dataset.comdel });
    await loadAdmin();
  });
}
$('compHead').onclick = () => $('compBody').classList.toggle('hidden');
$('compAddBtn').onclick = async () => {
  const v = $('compNew').value.trim();
  if (v.length < 2) return;
  await api('/api/admin/companies', { add: v });
  $('compNew').value = '';
  await loadAdmin();
};
function normQ(s){
  return String(s || '').toLowerCase()
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0))
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
}
function empHits(){
  const q = ($('empSearch').value || '').trim();
  const nq = normQ(q);
  const hits = [];
  if (nq) ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (normQ(r.name).includes(nq) || (r.code && normQ(r.code).includes(nq))) hits.push({ r, l }); }));
  return { nq, hits };
}
function empFullCard(h){
  const r = h.r, l = h.l;
  const row = (k, v) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><b>${k}:</b> ${v || '\u2014'}</div>`;
  const shifts = r.kind === 'flex' ? row(t('shift2'), `${esc(r.line2)} \u2022 ${esc(r.stop2)} \u2022 ${esc(r.time2)}`) + row(t('shift3'), `${esc(r.line3)} \u2022 ${esc(r.stop3)} \u2022 ${esc(r.time3)}`) : '';
  const when = r.createdAt ? new Date(r.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long' }) : '';
  return `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${esc(r.name)}</span></div>`
    + row(t('colCode'), esc(r.code))
    + row(t('colCompany'), esc(r.company))
    + row(t('colDept'), esc(r.department))
    + row(t('line'), esc(l.name))
    + row(t('colStop'), esc(r.stop) + (r.stop ? ' <a class="btn small ghost" style="margin-inline-start:6px" target="_blank" rel="noopener" href="' + gmapsUrl(r.stop, normQ(r.stop)) + '">' + t('mapGm') + '</a>' : '') + (r.selfLocked ? ' <span class="badge" style="margin-inline-start:6px">' + t('lockedBadge') + '</span>' : ''))
    + row(t('colTime'), esc(r.time))
    + row(t('colKind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'))
    + shifts
    + row(t('regAt'), when)
    + (r.selfLocked ? `<div style="margin-top:10px"><button class="btn small ghost" data-unlock="${r.id}">${t('unlockBtn')}</button></div>` : '')
    + `<div style="display:flex;gap:6px;margin-top:10px"><button class="btn small" data-edit="${r.id}">${t('edit')}</button><button class="btn small danger" data-del="${r.id}">${t('del')}</button></div></div>`;
}
function wireEmpButtons(sr, hits){
  sr.querySelectorAll('[data-unlock]').forEach(b => b.onclick = async () => { await api('/api/admin/rider/unlock', { id: b.dataset.unlock }); await loadAdmin(); renderEmpCard(); });
  sr.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('confirmDel'))) return; await api('/api/admin/rider/delete', { id: b.dataset.del }); $('empSearch').value = ''; await loadAdmin(); });
  sr.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const h = hits.find(x => x.r.id === b.dataset.edit); if (h) openEdit(h.r); });
}
let GEO = {};
function gmapsUrl(name, key){
  const g = key && GEO[key];
  const q = g && g.found && !g.auto ? g.lat + ',' + g.lon : name + ' \u0645\u0635\u0631';
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
}
function stopCard(nq, exact){
  if (!nq) return '';
  const groups = {};
  const add = (stop, r, line, time) => {
    const k = normQ(stop || ''); if (!k || (exact ? k !== nq : !k.includes(nq))) return;
    const g = groups[k] = groups[k] || { names: {}, lines: {} };
    g.names[stop] = (g.names[stop] || 0) + 1;
    const lg = g.lines[line] = g.lines[line] || { n: 0, riders: [] };
    lg.n++; lg.riders.push({ id: r.id, txt: r.name + (time ? ' (' + time + ')' : '') });
  };
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => {
    add(r.stop, r, l.name, r.time);
    if (r.kind === 'flex') { add(r.stop2, r, r.line2 || l.name, r.time2); add(r.stop3, r, r.line3 || l.name, r.time3); }
  }));
  const keys = Object.keys(groups);
  if (!keys.length) return '';
  return keys.map(k => {
    const g = groups[k];
    const nm = Object.keys(g.names).sort((a, b) => g.names[b] - g.names[a])[0];
    const total = Object.keys(g.lines).reduce((n, x) => n + g.lines[x].n, 0);
    const rows = Object.keys(g.lines).map(x => `<div style="padding:6px 0;border-bottom:1px solid var(--line)"><b>${esc(x)}</b> <span class="badge" style="margin-inline-start:6px">${g.lines[x].n} ${t('riders')}</span><div style="margin-top:4px">${g.lines[x].riders.map(z => `<button type="button" class="btn small ghost" data-stoprider="${esc(z.id)}" style="margin:3px 0;display:block;width:100%;text-align:start">${esc(z.txt)}</button>`).join('')}</div></div>`).join('');
    return `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${t('stopLabel')}: ${esc(nm)}</span><span style="display:flex;gap:6px;align-items:center"><a class="btn small ghost" target="_blank" rel="noopener" href="${gmapsUrl(nm, k)}">${t('mapGm')}</a><span class="badge">${total} ${t('riders')}</span></span></div>${rows}</div>`;
  }).join('');
}
function renderEmpCard(){
  const sr = $('searchRes');
  const { nq, hits } = empHits();
  if (!nq) { sr.innerHTML = ''; return; }
  if (!hits.length) { sr.innerHTML = `<div class="card mut" style="margin-bottom:12px">${t('mEmpty')}</div>`; return; }
  let one = hits.length === 1 ? hits[0] : null;
  if (!one) {
    const exact = hits.filter(h => (h.r.code && normQ(h.r.code) === nq) || normQ(h.r.name) === nq);
    if (exact.length === 1) one = exact[0];
  }
  if (!one) { renderEmpSearch(); return; }
  sr.innerHTML = empFullCard(one);
  wireEmpButtons(sr, hits);
}
function renderEmpSearch(){
  const q = ($('empSearch').value || '').trim();
  const sr = $('searchRes');
  if (!q) { sr.innerHTML = ''; return; }
  const nq = normQ(q);
  const hits = [];
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (normQ(r.name).includes(nq) || (r.code && normQ(r.code).includes(nq))) hits.push({ r, l }); }));
  sr.innerHTML = hits.length ? `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${t('searchResults')} (${hits.length})</span></div>` + hits.map(h => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><span><b>${esc(h.r.name)}</b>${h.r.code ? ' \u2022 ' + esc(h.r.code) : ''} \u2022 ${esc(h.l.name)} \u2022 ${esc(h.r.stop)} \u2022 ${esc(h.r.time || '')}</span><span style="display:flex;gap:6px"><button class="btn small" data-edit="${h.r.id}">${t('edit')}</button><button class="btn small danger" data-del="${h.r.id}">${t('del')}</button></span></div>`).join('') + '</div>' : `<div class="card mut" style="margin-bottom:12px">${t('mEmpty')}</div>`;
  sr.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('confirmDel'))) return; await api('/api/admin/rider/delete', { id: b.dataset.del }); await loadAdmin(); });
  sr.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const h = hits.find(x => x.r.id === b.dataset.edit); if (h) openEdit(h.r); });
}
let OPEN_STOPS = null;
function renderLineSearch(box, lines){
  const panel = document.createElement('div');
  panel.className = 'card sr-panel';
  const showList = () => {
    panel.innerHTML = `<div class="sr-head"><span class="sr-title">${t('srTitle')}</span><span class="sr-count">${lines.length}</span></div>` +
      (lines.length ? lines.map((l, i) => {
        const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
        return `<div class="sr-row" data-i="${i}"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="nm">${esc(l.name)}</span>${badge}</div>` +
          `<div class="mut" style="margin-top:4px">${l.time ? esc(l.time.slice(0, 5)) + ' \u2022 ' : ''}${l.stops.length} ${t('stop')} \u2022 ${l.riders.length} ${t('riders')}</div></div>`;
      }).join('') : `<div class="sr-empty">${t('noMatch')}</div>`);
    panel.querySelectorAll('.sr-row').forEach(row => row.onclick = () => showDetail(lines[+row.dataset.i], true));
  };
  const showDetail = (l, withBack) => {
    const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
    const cap = +l.capacity || 0;
    const comp = {};
    l.riders.forEach(r => { const c = r.company || '\u2014'; comp[c] = (comp[c] || 0) + 1; });
    const compHtml = Object.keys(comp).length ? `<div class="sr-comp">${Object.keys(comp).map(c => `<span class="sr-chip">${esc(c)} <b>${comp[c]}</b></span>`).join('')}</div>` : '';
    panel.innerHTML = `<div class="sr-head">${withBack ? `<button class="btn small ghost" data-back type="button">\u2039 ${t('srBack')}</button>` : ''}<span class="sr-title">${t('srTitle')}</span></div>` +
      `<div class="sr-dname">${esc(l.name)} ${badge}</div>` +
      `<div class="sr-grid">` +
        `<div class="sr-item"><span class="k">${t('time')}</span><span class="v">${esc(l.time ? l.time.slice(0, 5) : '\u2014')}</span></div>` +
        `<div class="sr-item"><span class="k">${t('stop')}</span><span class="v">${l.stops.length}</span></div>` +
        `<div class="sr-item"><span class="k">${t('riders')}</span><span class="v">${l.riders.length}${cap ? ' / ' + cap : ''}</span></div>` +
      `</div>${compHtml}` +
      `<button class="btn sr-go" type="button">${t('srShowRiders')} (${l.riders.length})</button>`;
    if (withBack) panel.querySelector('[data-back]').onclick = showList;
    panel.querySelector('.sr-go').onclick = () => openStatModal('line', l);
  };
  if (lines.length === 1) showDetail(lines[0], false); else showList();
  box.appendChild(panel);
}
let CAT = null; /* null = home, or a category key */
const CAT_ORDER = { 'بقاء': 0, 'ورادى': 1, '': 2 };
function catOf(l){ if (l.shared) return 'shared'; return l.carType || 'none'; }
function isCarLine(l){ return catOf(l) === 'ملاكى'; }
function busTotal(){ return ADMIN_DATA.lines.filter(l => !isCarLine(l)); }
function catCounts(){
  const m = {};
  ['ميكروباص','ميني باص','ملاكى','shared','none'].forEach(k => m[k] = {b:0,w:0,n:0});
  ADMIN_DATA.lines.forEach(l => { const c = catOf(l); const e = m[c] || (m[c] = {b:0,w:0,n:0}); e.n++; if (l.tripStatus === 'بقاء') e.b++; else if (l.tripStatus === 'ورادى') e.w++; });
  return m;
}
function renderCatHome(){
  const home = $('catHome'); if (!home) return;
  home.classList.remove('hidden');
  const m = catCounts();
  const ic = k => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + k + '</svg>';
  const van = '<rect x="3" y="8" width="14" height="7" rx="1.6"/><path d="M17 10.5h3l2 3.2V15h-5z"/><circle cx="7" cy="16.6" r="1.7"/><circle cx="16" cy="16.6" r="1.7"/>';
  const bus = '<rect x="4" y="5" width="16" height="11" rx="2.2"/><path d="M4 11.2h16"/><circle cx="8" cy="17.6" r="1.7"/><circle cx="16" cy="17.6" r="1.7"/>';
  const car = '<path d="M3 15.2l1.7-4.4a2 2 0 0 1 1.9-1.3h10.8a2 2 0 0 1 1.9 1.3L21 15.2"/><path d="M3 15.2h18V18h-2.2"/><path d="M5.2 18H3v-2.8"/><circle cx="7.6" cy="18" r="1.6"/><circle cx="16.4" cy="18" r="1.6"/>';
  const two = '<circle cx="9.2" cy="12" r="4.2"/><circle cx="14.8" cy="12" r="4.2"/>';
  const row = (key, title, icon) => {
    const e = m[key] || {b:0,w:0,n:0};
    const sub = key === 'shared' ? 'النوع والحالة مش محددين' : (e.b + ' بقاء · ' + e.w + ' ورداى');
    return '<button class="cat-row" type="button" data-cat="' + key + '">' +
      '<span class="cat-ic">' + icon + '</span>' +
      '<span class="cat-t"><b>' + title + '</b><small>' + sub + '</small></span>' +
      '<span class="cat-n">' + e.n + ' خط</span><span class="cat-ch">&#8249;</span></button>';
  };
  const bt = busTotal();
  home.innerHTML = '<div class="cat-tot">' +
      '<div class="ct"><b>' + bt.length + '</b><span>إجمالي الخطوط</span></div>' +
      '<button class="ct ct-car" type="button" data-cat="ملاكى"><b>' + ((m['ملاكى'] || { n: 0 }).n) + '</b><span>الملاكي</span><i class="ct-ch">&#8249;</i></button>' +
    '</div>' +
    '<div class="cat-title">أقسام الخطوط</div>' +
    row('ميكروباص', 'ميكروباص', ic(van)) + row('ميني باص', 'ميني باص', ic(bus)) +
    row('shared', 'شركة مشتركة', ic(two)) +
    ((m['none'] && m['none'].n) ? ('<button class="cat-row" type="button" data-cat="none"><span class="cat-ic">' + ic('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.2v.2"/>') + '</span><span class="cat-t"><b>بدون تصنيف</b><small>من غير نوع عربية أو حالة</small></span><span class="cat-n">' + m['none'].n + ' خط</span><span class="cat-ch">&#8249;</span></button>') : '') +
    '<button class="cat-all" type="button" data-cat="all">عرض كل الخطوط (' + bt.length + ')</button>';
  home.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { if (b.dataset.cat === 'all') { openStatModal('linelist'); return; } CAT = b.dataset.cat; renderAdmin(); window.scrollTo(0, 0); });
}
function renderCatHead(){
  const head = $('catHead'); if (!head) return;
  const key = CAT;
  if (!key || key === 'all') { head.classList.add('hidden'); return; }
  const m = catCounts(); const e = m[key] || {b:0,w:0,n:0};
  const title = key === 'shared' ? 'شركة مشتركة' : (key === 'none' ? 'بدون تصنيف' : (key === 'ملاكى' ? 'الملاكي' : key));
  const stats = key === 'shared'
    ? '<span class="cat-chip"><b>&mdash;</b><span>بقاء</span></span><span class="cat-chip"><b>&mdash;</b><span>ورادى</span></span>'
    : '<span class="cat-chip"><b>' + e.b + '</b><span>بقاء</span></span><span class="cat-chip"><b>' + e.w + '</b><span>ورادى</span></span>';
  head.classList.remove('hidden');
  head.innerHTML = '<div class="cat-head-top"><button class="cat-back" type="button" id="catBack">&#8249; رجوع</button>' +
    '<span class="cat-head-t">' + title + '</span></div>' +
    '<div class="cat-chips"><span class="cat-chip hi"><b>' + e.n + '</b><span>خط</span></span>' + stats + '</div>';
  const back = head.querySelector('#catBack');
  if (back) back.onclick = () => { CAT = null; renderAdmin(); window.scrollTo(0, 0); };
}
function renderAdmin(){
  const q = ($('admSearch').value || '').trim();
  const nq = normQ(q);
  const catLines = ADMIN_DATA.lines.filter(l => CAT ? (CAT === 'all' ? !isCarLine(l) : catOf(l) === CAT) : true);
  const lines = catLines.filter(l => !nq || normQ(l.name).includes(nq));
  const counts = {};
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (r.code && r.company !== 'بروفيشنال') (counts[r.code] = counts[r.code] || []).push(r.name); }));
  $('dupWarn').innerHTML = Object.keys(counts).filter(c => counts[c].length > 1).map(c => `<div class="dup-warn">\u26a0 ${t('dupWarn')}: \u00ab${esc(c)}\u00bb ${counts[c].map(esc).join(', ')}</div>`).join('');
  const today = new Date().toDateString();
  $('stLines').textContent = busTotal().filter(l => l.active).length;
  $('stRiders').textContent = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.length, 0);
  $('stToday').textContent = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.filter(r => new Date(r.createdAt).toDateString() === today).length, 0);
  renderStats();
  const box = $('linesList'); box.innerHTML = '';
  if (!nq && CAT === null) { ['companiesCard','addLineHead','statsHead','pwNew'].forEach(function(id){ const el = $(id); const card = el && el.closest('.card'); if (card) card.classList.remove('hidden'); });
    var _tr = document.querySelector('.tools-row'), _tp = document.getElementById('toolPanel');
    if (_tr) _tr.classList.remove('hidden'); if (_tp) _tp.classList.remove('hidden'); renderCatHome(); const h0 = $('catHead'); if (h0) h0.classList.add('hidden'); return; }
  const homeEl = $('catHome'); if (homeEl) homeEl.classList.add('hidden');
  if (!nq) renderCatHead();
  if (nq) { renderLineSearch(box, lines); return; }
  ['companiesCard','addLineHead','statsHead','pwNew'].forEach(function(id){ const el = $(id); const card = el && el.closest('.card'); if (card) card.classList.toggle('hidden', !!CAT); });
  var _tr = document.querySelector('.tools-row'), _tp = document.getElementById('toolPanel');
  if (_tr) _tr.classList.toggle('hidden', !!CAT); if (_tp) _tp.classList.toggle('hidden', !!CAT);
  if (CAT && CAT !== 'all') lines.sort((a,b) => (CAT_ORDER[a.tripStatus || ''] || 0) - (CAT_ORDER[b.tripStatus || ''] || 0) || String(a.name).localeCompare(String(b.name), 'ar'));
  let curG = null, _rk = 0;
  window.LS_MAX = Math.max(1, lines.reduce((m,x)=>Math.max(m,x.riders.length),0));
  lines.forEach(l => {
    if (CAT && CAT !== 'all') {
      const gk = l.tripStatus === 'ورادى' ? 'ورادى' : (l.tripStatus === 'بقاء' ? 'بقاء' : 'بدون حالة');
      if (gk !== curG) { curG = gk; const h = document.createElement('div'); h.className = 'cat-g';
        const nn = lines.filter(x => (x.tripStatus === 'ورادى' ? 'ورادى' : (x.tripStatus === 'بقاء' ? 'بقاء' : 'بدون حالة')) === gk).length;
        h.innerHTML = '<span>' + gk + '</span><b>' + nn + ' خط</b>'; box.appendChild(h); }
    }
    const card = document.createElement('div'); card.className = 'card lcard';
    const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
    const cap = +l.capacity || 0;
    let warn = '', pillTxt = `${l.riders.length} ${t('riders')}`;
    if (cap > 0) {
      pillTxt = `${l.riders.length}/${cap} ${t('capSeats')}`;
      if (l.riders.length >= cap) warn = ` <span class="badge off">${t('capFull')}</span>`;
      else if (l.riders.length >= cap * 0.8) warn = ` <span class="badge warn">${t('capNear')}</span>`;
    }
    const _cols = Object.keys(l.riders.reduce(function(m,r){var c=r.company||'—';m[c]=(m[c]||0)+1;return m;},{})).length;
    const _mix = (function(){var m={};l.riders.forEach(function(r){var c=r.company||'—';m[c]=(m[c]||0)+1;});return Object.keys(m).map(function(k){return [k,m[k]];}).sort(function(a,b){return b[1]-a[1];});})();
    const _dots = _mix.slice(0,3).map(function(c){return '<i style="background:'+(LS_COL[c[0]]||'#8fa0b8')+'"></i>';}).join('') + (_mix.length>3?'<em dir="ltr">+'+(_mix.length-3)+'</em>':'');
    const _w = Math.min(1, l.riders.length / (window.LS_MAX||1));
    card.innerHTML = `<button class="lc-main" type="button" aria-label="${esc(l.name)}">
        <span class="lc-top"><span class="lc-rk num">${(++_rk<10?'0':'')+_rk}</span><span class="lc-name">${esc(l.name)}</span>${badge}${warn}</span>
        <span class="lc-mid"><span class="lc-stw"><b class="num">${l.stops.length}</b><span>${t('stop')}</span></span>${l.tripStatus?'<span class="lc-tag">'+esc(l.tripStatus)+'</span>':''}<span class="lc-dots">${_dots}</span></span>
        <span class="lc-bot"><span class="lc-cnt num"><b>${l.riders.length}</b><span>${t('riders')}</span></span><span class="lc-bar"><i style="--w:${_w.toFixed(4)}"></i></span></span>
        <span class="lc-chev"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></span>
      </button>
      <div class="lc-foot"><button class="btn small ghost" data-tools type="button">أدوات الخط</button>${cap>0?'<span class="lc-cap-pill">'+pillTxt+'</span>':''}</div>
      <div class="lc-tools hidden">
        <button class="btn small" data-editline type="button">${t('editLine')}</button>
        <button class="btn small ghost" data-cap type="button">${t('cap')}</button>
        <a class="btn small ghost" href="/api/admin/export.xlsx?line=${l.id}">${t('expOne')}</a>
        <a class="btn small ghost" href="/api/admin/line/sheet?id=${l.id}" target="_blank">${t('printSheet')}</a>
        <button class="btn small ghost" data-stops type="button">${t('lineStopsBtn')}</button>
        <button class="btn small ${l.active ? 'danger' : ''}" data-tg type="button">${l.active ? t('suspend') : t('activate')}</button>
      </div>
      <div class="cap-box hidden" style="margin-top:10px;display:flex;gap:8px;align-items:center">
        <input class="cap-in" inputmode="numeric" placeholder="${t('capPh')}" style="flex:1" value="${cap || ''}">
        <button class="btn small" data-capsave type="button">${t('capSave')}</button>
        <button class="btn small danger" data-delline type="button">${t('delLine')}</button>
      </div>
      <div class="line-edit hidden" style="margin-top:10px;display:flex;flex-direction:column;gap:8px">
        <label style="font-weight:700">${t('lineNameLbl')}</label>
        <input class="le-name" maxlength="120" value="${esc(l.name)}">
        <label style="font-weight:700">${t('cap')}</label>
        <input class="le-cap" inputmode="numeric" placeholder="${t('capPh')}" value="${cap || ''}">
        <label style="font-weight:700">${t('lCar')}</label>
        <select class="le-car">
          <option value=""${l.carType ? '' : ' selected'}>${t('lTripNone')}</option>
          <option value="ميكروباص"${l.carType === 'ميكروباص' ? ' selected' : ''}>ميكروباص</option>
          <option value="ميني باص"${l.carType === 'ميني باص' ? ' selected' : ''}>ميني باص</option>
          <option value="ملاكى"${l.carType === 'ملاكى' ? ' selected' : ''}>ملاكى</option>
        </select>
        <label style="font-weight:700">${t('lTrip')}</label>
        <select class="le-trip">
          <option value=""${l.tripStatus ? '' : ' selected'}>${t('lTripNone')}</option>
          <option value="بقاء"${l.tripStatus === 'بقاء' ? ' selected' : ''}>بقاء</option>
          <option value="ورادى"${l.tripStatus === 'ورادى' ? ' selected' : ''}>ورادى</option>
        </select>
        <label style="font-weight:700">${t('lShared')}</label>
        <select class="le-shared">
          <option value=""${l.shared ? '' : ' selected'}>${t('lSharedNo')}</option>
          <option value="1"${l.shared ? ' selected' : ''}>${t('lSharedYes')}</option>
        </select>
        <div class="mut" style="font-size:12px">${t('lineEditHint')}</div>
        <div class="le-err hidden" style="color:#e66;font-weight:700"></div>
        <div style="display:flex;gap:8px"><button class="btn small" data-lesave type="button">${t('lineEditSave')}</button><button class="btn small ghost" data-lecancel type="button">${t('lineEditCancel')}</button></div>
      </div>
      <div class="stops-box${OPEN_STOPS === l.id ? '' : ' hidden'}" style="margin-top:10px">
        <div class="mut" style="font-weight:700;margin-bottom:6px">${t('lineStopsTitle')} (${(l.officialStops || []).length})</div>
        <div class="stop-list">${(l.officialStops || []).map(s => `<span class="st">${esc(s)} <b data-stren="${esc(s)}" style="cursor:pointer;color:#d33">\u270E</b> <b data-strem="${esc(s)}" style="cursor:pointer;color:#d33">\u2715</b></span>`).join('')}</div>
        ${(l.officialStops || []).length ? '' : `<div class="mut" style="font-size:12px">${t('lineStopsEmpty')}</div>`}
        <div style="display:flex;gap:8px;margin-top:10px"><input data-stnew placeholder="${t('stopPh2')}" style="flex:1"><button class="btn small" data-stadd type="button">${t('compAdd')}</button></div>
      </div>
      <div class="riders-box hidden"></div>`;
    const ridersBox = card.querySelector('.riders-box');
    card.querySelector('.lc-main').addEventListener('click', () => openLineSheet(l));
    card.querySelector('[data-tools]').addEventListener('click', () => card.querySelector('.lc-tools').classList.toggle('hidden'));
    card.querySelector('[data-tg]').onclick = async () => { await api('/api/admin/line/toggle', { id: l.id }); await loadAdmin(); };
    (function(){
      const eb = card.querySelector('.line-edit');
      const er = m => { const e = eb.querySelector('.le-err'); e.textContent = m; e.classList.remove('hidden'); };
      card.querySelector('[data-editline]').onclick = () => eb.classList.toggle('hidden');
      eb.querySelector('[data-lecancel]').onclick = () => eb.classList.add('hidden');
      eb.querySelector('[data-lesave]').onclick = async () => {
        eb.querySelector('.le-err').classList.add('hidden');
        const name = eb.querySelector('.le-name').value.trim();
        if (name.length < 2) return er(t('errLineName'));
        if (ADMIN_DATA.lines.some(x => x.id !== l.id && normQ(x.name) === normQ(name))) return er(t('errLineDup'));
        const body = { id: l.id, name, capacity: eb.querySelector('.le-cap').value.trim(), carType: eb.querySelector('.le-car').value, tripStatus: eb.querySelector('.le-trip').value, shared: eb.querySelector('.le-shared').value === '1' };
        try { await api('/api/admin/line/update', body); await loadAdmin(); }
        catch (e) { er(t('pwErr')); }
      };
    })();
    card.querySelector('[data-cap]').onclick = () => card.querySelector('.cap-box').classList.toggle('hidden');
    card.querySelector('[data-stops]').onclick = () => { const sb = card.querySelector('.stops-box'); sb.classList.toggle('hidden'); OPEN_STOPS = sb.classList.contains('hidden') ? null : l.id; };
    (function(){
      const sb = card.querySelector('.stops-box');
      if (!sb) return;
      sb.querySelector('[data-stadd]').onclick = async () => {
        const inp = sb.querySelector('[data-stnew]');
        const v = inp.value.trim();
        if (v.length < 2) return;
        try { await api('/api/admin/line/stops', { lineId: l.id, op: 'add', name: v }); OPEN_STOPS = l.id; await loadAdmin(); }
        catch (e) { alert(t('pwErr')); }
      };
      sb.querySelectorAll('[data-strem]').forEach(bt => bt.onclick = async () => {
        if (!confirm(t('confirmStopDel'))) return;
        await api('/api/admin/line/stops', { lineId: l.id, op: 'remove', name: bt.dataset.strem });
        OPEN_STOPS = l.id; await loadAdmin();
      });
      sb.querySelectorAll('[data-stren]').forEach(bt => bt.onclick = async () => {
        const cur = bt.dataset.stren;
        const v = prompt(t('stopRenamePh'), cur);
        if (v === null) return;
        const nm = v.trim();
        if (nm.length < 2 || nm === cur) return;
        await api('/api/admin/line/stops', { lineId: l.id, op: 'rename', from: cur, to: nm });
        OPEN_STOPS = l.id; await loadAdmin();
      });
    })();
    const det = document.createElement('button');
    det.type = 'button'; det.className = 'btn small ghost'; det.setAttribute('data-detail', ''); det.textContent = t('lvDetails');
    det.onclick = ev => { ev.stopPropagation(); openLine(l.id); };
    (card.querySelector('.lc-foot') || card).appendChild(det);
    card.querySelector('[data-capsave]').onclick = async () => { await api('/api/admin/line/update', { id: l.id, capacity: card.querySelector('.cap-in').value.trim() }); await loadAdmin(); };
    card.querySelector('[data-delline]').onclick = async () => {
      if (!confirm(t('confirmDelLine'))) return;
      try { await api('/api/admin/line/delete', { id: l.id }); await loadAdmin(); }
      catch (e) { alert(e.payload && e.payload.error === 'hasriders' ? t('errHasRiders') : t('pwErr')); }
    };
    box.appendChild(card);
  });
}
function fitRiderTable(box){ if (!box) return; box.classList.toggle('narrow', box.clientWidth < 760); }
window.addEventListener('resize', () => document.querySelectorAll('.riders-box:not(.hidden)').forEach(fitRiderTable));
function renderRiders(box, l){
  if (!l.riders.length) { box.innerHTML = `<div class="mut">${t('noRiders')}</div>`; return; }
  const kindTxt = r => r.kind === 'flex' ? t('kFlex') : t('kFixed');
  let html = `<table><colgroup><col class="c-stop"><col class="c-time"><col class="c-name"><col class="c-code"><col class="c-comp"><col class="c-dept"><col class="c-kind"><col class="c-line2"><col class="c-stop2"><col class="c-time2"><col class="c-line3"><col class="c-stop3"><col class="c-time3"><col class="c-del"></colgroup><tr><th>${t('hStop')}</th><th>${t('hTime')}</th><th>${t('hName')}</th><th>${t('hCode')}</th><th>${t('hComp')}</th><th>${t('hDept')}</th><th>${t('hKind')}</th><th>${t('hL2')}</th><th>${t('hS2')}</th><th>${t('hT2')}</th><th>${t('hL3')}</th><th>${t('hS3')}</th><th>${t('hT3')}</th><th></th></tr>`;
  l.riders.forEach(r => {
    html += `<tr><td>${esc(r.stop)}</td><td>${esc((r.time || ''))}</td><td>${esc(r.name)}</td><td>${esc(r.code) || '—'}</td><td>${esc(r.company||'')}</td><td>${esc(r.department||'')}</td><td>${kindTxt(r)}</td><td>${esc(r.line2||'')}</td><td>${esc(r.stop2||'')}</td><td>${esc((r.time2||''))}</td><td>${esc(r.line3||'')}</td><td>${esc(r.stop3||'')}</td><td>${esc((r.time3||''))}</td>
      <td style="white-space:nowrap"><button class="btn small" data-edit="${r.id}">${t('edit')}</button> <button class="btn small danger" data-del="${r.id}">${t('del')}</button></td></tr>`;
  });
  html += '</table><div class="rider-cards">';
  l.riders.forEach(r => {
    html += `<div class="rider-card">
      <div class="rc-name">${esc(r.name)}</div>
      <div class="rc-row"><span class="k">${t('colStop')}</span><span class="v">${esc(r.stop)}</span></div>
      <div class="rc-row"><span class="k">${t('colTime')}</span><span class="v">${esc((r.time || ''))}</span></div>
      <div class="rc-row"><span class="k">${t('colCode')}</span><span class="v">${esc(r.code) || '—'}</span></div>
      <div class="rc-row"><span class="k">${t('colCompany')}</span><span class="v">${esc(r.company||'')}</span></div>
      ${r.department ? `<div class="rc-row"><span class="k">${t('colDept')}</span><span class="v">${esc(r.department)}</span></div>` : ''}
      <div class="rc-row"><span class="k">${t('colKind')}</span><span class="v">${kindTxt(r)}</span></div>
      ${r.stop2 ? `<div class="rc-row"><span class="k">${t('shift2')}</span><span class="v">${esc(r.line2||'')} • ${esc(r.stop2)} • ${esc((r.time2||''))}</span></div>` : ''}
      ${r.stop3 ? `<div class="rc-row"><span class="k">${t('shift3')}</span><span class="v">${esc(r.line3||'')} • ${esc(r.stop3)} • ${esc((r.time3||''))}</span></div>` : ''}
      <div class="rc-foot"><button class="btn small" data-edit="${r.id}">${t('edit')}</button><button class="btn small danger" data-del="${r.id}">${t('del')}</button></div>
    </div>`;
  });
  html += '</div>';
  box.innerHTML = html;
  fitRiderTable(box);
  box.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmDel'))) return;
    await api('/api/admin/rider/delete', { id: b.dataset.del });
    await loadAdmin();
  });
  box.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const r = l.riders.find(x => x.id === b.dataset.edit); if (r) openEdit(r); });
}
/* ---------- stats / trash / log ---------- */
let stCompany = 'ALL', stSortMode = 'n';
const DB_COLORS = ['#16294d', '#c8102e', '#E8A632', '#2f6b5d', '#4a6fa5', '#8a5a2b', '#7a4a8a', '#5a7a94', '#a83a5a', '#3a6a8a'];
function drawDonut(comp, total){
  const C = 2 * Math.PI * 44;
  const keys = Object.keys(comp).sort((a, b) => comp[b] - comp[a]);
  let acc = 0, rings = '';
  keys.forEach((k, i) => {
    const frac = total ? comp[k] / total : 0;
    const dash = Math.max(0, frac * C - 1.5);
    rings += `<circle cx="60" cy="60" r="44" fill="none" stroke="${DB_COLORS[i % DB_COLORS.length]}" stroke-width="16" stroke-dasharray="${dash} ${C - dash}" stroke-dashoffset="${-acc}"/>`;
    acc += frac * C;
  });
  $('dbDonut').innerHTML = `<circle cx="60" cy="60" r="44" fill="none" stroke="#e9edf4" stroke-width="16"/>` +
    (total ? `<g transform="rotate(-90 60 60)">${rings}</g>` : '') +
    `<text x="60" y="57" text-anchor="middle" font-size="17" font-weight="800" fill="#16294d">${total}</text>` +
    `<text x="60" y="72" text-anchor="middle" font-size="9" fill="#5a6a86">${t('riders')}</text>`;
  $('dbLegend').innerHTML = keys.map((k, i) => `<div class="lg"><span class="dot" style="background:${DB_COLORS[i % DB_COLORS.length]}"></span><span>${esc(k)}</span><span class="cnt">${comp[k]}</span></div>`).join('') || `<span class="mut">${t('mEmpty')}</span>`;
}
function renderStats(){
  const comp = {};
  let total = 0;
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { const c = r.company || '\u2014'; comp[c] = (comp[c] || 0) + 1; total++; }));
  $('statsTotal').textContent = `${total} ${t('riders')}`;
  const activeLines = busTotal().filter(l => l.active).length;
  const today = new Date().toDateString();
  const todayN = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.filter(r => new Date(r.createdAt).toDateString() === today).length, 0);
  const busN = busTotal().length;
  const avg = busN ? Math.round(total / busN * 10) / 10 : 0;
  $('dbKpis').innerHTML = [[activeLines, t('sLines')], [total, t('sRiders')], [todayN, t('sToday')], [avg, t('stAvg')]]
    .map(x => `<div class="db-kpi"><div class="n">${x[0]}</div><div class="l">${x[1]}</div></div>`).join('');
  drawDonut(comp, total);
  const tabs = $('stCompTabs');
  tabs.innerHTML = '';
  const mkTab = (label, n, key) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'st2-tab' + (stCompany === key ? ' on' : '');
    el.innerHTML = `${esc(label)} <span class="st2-n">${n}</span>`;
    el.onclick = () => { stCompany = key; renderStats(); };
    tabs.appendChild(el);
  };
  if (total) { mkTab(t('stAll'), total, 'ALL'); Object.keys(comp).sort((a, b) => comp[b] - comp[a]).forEach(c => mkTab(c, comp[c], c)); }
  else tabs.innerHTML = `<span class="mut">${t('mEmpty')}</span>`;
  const rows = ADMIN_DATA.lines.map(l => ({ name: l.name, n: stCompany === 'ALL' ? l.riders.length : l.riders.filter(r => (r.company || '\u2014') === stCompany).length })).filter(x => x.n > 0);
  const max = rows.reduce((m, x) => Math.max(m, x.n), 0) || 1;
  rows.sort((a, b) => stSortMode === 'n' ? (b.n - a.n) || a.name.localeCompare(b.name, 'ar') : a.name.localeCompare(b.name, 'ar'));
  $('dbTop10').innerHTML = rows.slice(0, 10).map(x =>
    `<div class="db-br"><span class="db-bn">${esc(x.name)}</span><span class="db-bw"><span class="db-b" style="width:${Math.max(4, Math.round(x.n / max * 100))}%"></span></span><b>${x.n}</b></div>`).join('')
    || `<div class="mut" style="text-align:center;padding:14px">${t('mEmpty')}</div>`;
  const q = normQ(($('stLineQ').value || '').trim());
  const shown = rows.filter(x => !q || normQ(x.name).includes(q));
  $('stLineRows').innerHTML = shown.map((x, i) =>
    `<div class="db-br db-rk"><span class="db-rn">${i + 1}</span><span class="db-bn">${esc(x.name)}</span><span class="db-bw"><span class="db-b" style="width:${Math.max(4, Math.round(x.n / max * 100))}%"></span></span><b>${x.n}</b></div>`).join('')
    || `<div class="mut" style="text-align:center;padding:14px">${t('mEmpty')}</div>`;
}
$('statsHead').onclick = () => $('statsBody').classList.toggle('hidden');
$('stLineQ').addEventListener('input', renderStats);
$('stSort').onclick = () => { stSortMode = stSortMode === 'n' ? 'az' : 'n'; $('stSort').textContent = t(stSortMode === 'n' ? 'stSortN' : 'stSortAZ'); renderStats(); };
function fmtAt(at){
  const d = new Date(at);
  if (isNaN(d)) return '';
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
async function renderTrash(){
  const j = await api('/api/admin/trash');
  const box = $('trashList'); box.innerHTML = '';
  if (!j.items.length) { box.innerHTML = `<div class="mut" style="text-align:center;padding:18px">${t('trashEmpty')}</div>`; return; }
  j.items.forEach(r => {
    const d = document.createElement('div'); d.className = 'mrow';
    d.innerHTML = `<div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span></div>` +
      `<div class="t2">${esc(r.line)} • ${esc(r.stop)} • ${esc((r.time || ''))} • ${t('deletedAt')}: ${fmtAt(r.deletedAt)}</div>` +
      `<div style="margin-top:8px;display:flex;gap:6px"><button class="btn small" type="button" data-restore>${t('restore')}</button><button class="btn small danger" type="button" data-purge>${t('purge')}</button></div>`;
    d.querySelector('[data-restore]').onclick = async () => { await api('/api/admin/rider/restore', { id: r.id }); await renderTrash(); await loadAdmin(); };
    d.querySelector('[data-purge]').onclick = async () => { if (!confirm(t('confirmPurge'))) return; await api('/api/admin/rider/purge', { id: r.id }); await renderTrash(); await loadAdmin(); };
    box.appendChild(d);
  });
}
$('trashBtn').onclick = () => { $('trashModal').classList.remove('hidden'); renderTrash(); };
$('trashClose').onclick = () => $('trashModal').classList.add('hidden');
$('mmBtn').onclick = async () => { $('mmModal').classList.remove('hidden'); $('mmList').innerHTML = '<div class="mut">…</div>'; await loadMismatch(); renderMismatch(); };
$('mmClose').onclick = () => $('mmModal').classList.add('hidden');
$('mmModal').addEventListener('click', e => { if (e.target === $('mmModal')) $('mmModal').classList.add('hidden'); });
$('trashModal').addEventListener('click', e => { if (e.target === $('trashModal')) $('trashModal').classList.add('hidden'); });
async function openLog(){
  $('logModal').classList.remove('hidden');
  const box = $('logList'); box.innerHTML = '';
  const j = await api('/api/admin/log');
  if (!j.items.length) { box.innerHTML = `<div class="mut" style="text-align:center;padding:18px">${t('logEmpty')}</div>`; return; }
  j.items.forEach(e => {
    const d = document.createElement('div'); d.className = 'mrow';
    d.innerHTML = `<div class="t1">${esc(e.action)}${e.riderName ? ': ' + esc(e.riderName) : ''} <span class="mut">${e.code ? '• ' + esc(e.code) : ''}</span></div>` +
      `<div class="t2">${fmtAt(e.at)} • ${esc(e.line)}${e.details ? '<br>' + esc(e.details) : ''}</div>`;
    box.appendChild(d);
  });
}
$('logBtn').onclick = openLog;
$('logClose').onclick = () => $('logModal').classList.add('hidden');
$('logModal').addEventListener('click', e => { if (e.target === $('logModal')) $('logModal').classList.add('hidden'); });

/* ---------- shifts: ثابت (written once, never moves) + ورادي (rotates weekly) ---------- */
let SHIFT_FILTER = 'all';   // all | fixed | flex | picked | not
function shiftLabA(n){ return n === 1 ? 'الوردية الأولى' : n === 2 ? 'الوردية التانية' : n === 3 ? 'الوردية التالتة' : '—'; }
function shiftNumA(n){ return n === 1 ? '١' : n === 2 ? '٢' : n === 3 ? '٣' : '—'; }
function shiftKindA(r){ return (r && r.kind === 'flex') ? 'ورادي' : 'ثابت'; }
function shiftRows(){
  const out = [];
  ((ADMIN_DATA && ADMIN_DATA.lines) || []).forEach(l => (l.riders || []).forEach(r => {
    out.push(Object.assign({ lineName: l.name }, r));
  }));
  return out;
}
/* same rule as shift.js on the server: a rotating pick belongs to the week it was made in
   and moves one step every Saturday 00:00 Cairo; a fixed pick never moves */
const SHIFT_WEEK_MS = 7 * 24 * 3600 * 1000;
const SHIFT_CAIRO_MS = 2 * 3600 * 1000;
function shiftWeekStart(ts){
  const local = ts + SHIFT_CAIRO_MS, day = 24 * 3600 * 1000;
  const back = (new Date(local).getUTCDay() + 1) % 7;
  return Math.floor(local / day) * day - back * day - SHIFT_CAIRO_MS;
}
function shiftStep(picked, steps){ return ((picked - 1 + steps) % 3 + 3) % 3 + 1; }
function shiftInfo(r){
  const picked = (r && r.shift >= 1 && r.shift <= 3) ? r.shift : 0;
  const fixed = !!(r && r.kind !== 'flex');
  if (!picked) return { picked: 0, now: 0, next: 0, fixed: fixed };
  const at = r.shiftPickedAt ? Date.parse(r.shiftPickedAt) : NaN;
  const base = isNaN(at) ? shiftWeekStart(Date.now()) : shiftWeekStart(at);
  const steps = fixed ? 0 : Math.round((shiftWeekStart(Date.now()) - base) / SHIFT_WEEK_MS);
  return { picked: picked, now: shiftStep(picked, steps), next: shiftStep(picked, steps + (fixed ? 0 : 1)), fixed: fixed };
}
const SHIFT_PCT = (n, tot) => tot ? (Math.round(n / tot * 1000) / 10) + '%' : '—';
const SHIFT_CARD = 'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.10);border-radius:14px';
function shiftKpi(n, label, color){
  return '<div style="' + SHIFT_CARD + ';padding:12px 8px;text-align:center">'
    + '<div style="font-size:24px;font-weight:800;color:' + (color || '#F2F4F8') + '">' + n + '</div>'
    + '<div style="font-size:11.5px;color:#9AA6B9;margin-top:2px">' + label + '</div></div>';
}
function shiftTrack(n, tot){
  return '<span style="flex:1;height:8px;border-radius:4px;background:rgba(255,255,255,.09);overflow:hidden;display:block">'
    + '<span style="display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#F2455A,#B3182B);width:' + (tot ? Math.max(3, Math.round(n / tot * 100)) : 0) + '%"></span></span>';
}
function shiftStatsHtml(rows){
  const fixedRows = rows.filter(r => r.kind !== 'flex');
  const flexRows = rows.filter(r => r.kind === 'flex');
  const pFixed = fixedRows.filter(r => shiftInfo(r).picked);
  const pFlex = flexRows.filter(r => shiftInfo(r).picked);
  const cur = [0, 0, 0], nxt = [0, 0, 0], fxd = [0, 0, 0];
  pFlex.forEach(r => { const s = shiftInfo(r); cur[s.now - 1]++; nxt[s.next - 1]++; });
  pFixed.forEach(r => { const s = shiftInfo(r); fxd[s.now - 1]++; });
  const totPicked = pFixed.length + pFlex.length;
  const byLine = {};
  pFlex.forEach(r => {
    const b = byLine[r.lineName] = byLine[r.lineName] || { n: 0, s: [0, 0, 0] };
    b.n++; b.s[shiftInfo(r).now - 1]++;
  });
  const lines = Object.keys(byLine).map(k => ({ name: k, n: byLine[k].n, s: byLine[k].s }))
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name, 'ar')).slice(0, 8);
  const max = lines.reduce((m, x) => Math.max(m, x.n), 0) || 1;
  const weekCard = (title, arr, tot, sub) => '<div style="' + SHIFT_CARD + ';padding:10px 12px;flex:1 1 240px;min-width:0">'
    + '<div style="font-size:12px;color:#9AA6B9;margin-bottom:8px">' + title + '</div>'
    + [1, 2, 3].map(n => '<div style="display:flex;align-items:center;gap:8px;margin:6px 0">'
      + '<span style="width:80px;flex:0 0 auto;font-size:12px;color:#C9D2E0">' + shiftLabA(n) + '</span>'
      + shiftTrack(arr[n - 1], tot)
      + '<b style="font-size:12.5px;min-width:24px;text-align:left;color:#F2F4F8">' + arr[n - 1] + '</b>'
      + '<span style="font-size:11px;color:#9AA6B9;min-width:44px;text-align:left">' + SHIFT_PCT(arr[n - 1], tot) + '</span>'
      + '</div>').join('')
    + (sub ? '<div style="font-size:11px;color:#7d8aa0;margin-top:6px">' + sub + '</div>' : '')
    + '</div>';
  return '<div class="shift-kpis">'
      + shiftKpi(rows.length, 'كل المسجلين')
      + shiftKpi(fixedRows.length, 'ثابت', '#E8A632')
      + shiftKpi(flexRows.length, 'ورادي', '#7fb2ff')
      + shiftKpi(totPicked, 'اختاروا', '#4ade80')
      + shiftKpi(rows.length - totPicked, 'لسه ما اختاروش', '#e0a252')
      + '</div>'
    + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">'
      + weekCard('الورادي — توزيع الأسبوع ده', cur, pFlex.length, pFlex.length + ' ورادي اختاروا')
      + weekCard('الورادي — توزيع الأسبوع الجاي', nxt, pFlex.length, 'بعد حركة السبت')
      + weekCard('الثابت — توزيع الورديات', fxd, pFixed.length, pFixed.length + ' ثابت كتبوا ورديتهم')
      + '</div>'
    + '<div style="' + SHIFT_CARD + ';padding:10px 12px;margin-bottom:12px">'
      + '<div style="font-size:12px;color:#9AA6B9;margin-bottom:8px">أعلى الخطوط بالورادي (وردية الأسبوع ده)</div>'
      + (lines.length ? lines.map(x => '<div style="display:flex;align-items:center;gap:8px;margin:6px 0">'
          + '<span style="font-size:12px;color:#C9D2E0;min-width:120px;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(x.name) + '</span>'
          + shiftTrack(x.n, max)
          + '<b style="font-size:12.5px;min-width:24px;text-align:left;color:#F2F4F8">' + x.n + '</b>'
          + '<span style="display:flex;gap:4px">' + [1, 2, 3].map(n => '<span style="font-size:10.5px;white-space:nowrap;padding:1px 6px;border:1px solid rgba(255,255,255,.10);border-radius:999px;color:#C9D2E0">' + shiftNumA(n) + ' ' + x.s[n - 1] + '</span>').join(' ') + '</span>'
          + '</div>').join('') : '<div style="text-align:center;padding:10px;color:#9AA6B9">لسه محدش اختار — التقسيم هيظهر أول ما الناس تختار</div>')
      + '</div>'
    + (totPicked ? '' : '<div style="font-size:12px;margin-bottom:10px;color:#e0a252">الأرقام فوق صفر لأن محدش اختار ورديته لسه — اللي ما اختارش مش محسوب في أي وردية.</div>');
}
async function renderShifts(){
  const box = $('shiftList');
  if (!box) return;
  let j = null;
  try { j = await api('/api/admin/shifts'); } catch (e) { j = null; }
  const rows = shiftRows();
  const stats = $('shiftStats');
  if (stats) stats.innerHTML = shiftStatsHtml(rows);
  const q = normQ(($('shiftQ').value || '').trim());
  let list = rows.filter(r => {
    const p = !!shiftInfo(r).picked;
    const flex = r.kind === 'flex';
    if (SHIFT_FILTER === 'fixed' && flex) return false;
    if (SHIFT_FILTER === 'flex' && !flex) return false;
    if (SHIFT_FILTER === 'picked' && !p) return false;
    if (SHIFT_FILTER === 'not' && p) return false;
    if (!q) return true;
    return normQ(r.name).includes(q) || normQ(r.code).includes(q) || normQ(r.lineName).includes(q);
  });
  list.sort((a, b) => (shiftInfo(a).picked ? 1 : 0) - (shiftInfo(b).picked ? 1 : 0) || String(a.name).localeCompare(String(b.name), 'ar'));
  const shown = list.slice(0, 300);
  box.innerHTML = shown.map(r => {
    const s = shiftInfo(r);
    const on = !!s.picked;
    const btns = [1, 2, 3, 0].map(n => {
      const lbl = n === 0 ? '—' : shiftNumA(n);
      const act = (n === 0 && !on) || (n === r.shift);
      return `<button class="btn small ${act ? '' : 'ghost'}" type="button" data-sset="${n}" data-rid="${esc(r.id)}" style="min-width:34px;padding:5px 7px">${lbl}</button>`;
    }).join('');
    const cell = (lab, v) => `<span style="font-size:11px;border:1px solid rgba(255,255,255,.10);border-radius:999px;padding:2px 8px;color:${v ? '#4ade80' : '#8b97aa'}">${lab}: ${v ? shiftLabA(v) : '—'}</span>`;
    const kindTag = `<span style="font-size:10.5px;padding:1px 8px;border-radius:999px;border:1px solid ${r.kind === 'flex' ? 'rgba(127,178,255,.45)' : 'rgba(232,166,50,.45)'};background:${r.kind === 'flex' ? 'rgba(127,178,255,.12)' : 'rgba(232,166,50,.12)'};color:${r.kind === 'flex' ? '#7fb2ff' : '#E8A632'}">${shiftKindA(r)}</span>`;
    const pills = !on ? ''
      : (r.kind === 'flex'
        ? cell('الأسبوع ده', s.now) + cell('الأسبوع الجاي', s.next)
        : cell('ورديته الثابتة', s.now));
    return `<div class="mrow" style="display:flex;gap:12px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap"><div style="min-width:0;flex:1 1 240px"><div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span> ${kindTag}${on ? '' : ' <span class="badge" style="color:#e0a252">لسه ما اختارش</span>'}</div>`
      + `<div class="t2">${esc(r.lineName)}${r.shiftPickedAt ? ' • اختار ' + fmtAt(r.shiftPickedAt) : ''}</div>`
      + (pills ? `<div style="margin-top:7px;display:flex;gap:6px;flex-wrap:wrap">${pills}</div>` : '')
      + `</div><div style="display:flex;gap:6px;flex:none;align-self:center">${btns}</div></div>`;
  }).join('') || `<div class="mut" style="text-align:center;padding:18px">مفيش نتايج</div>`;
  if (list.length > shown.length) box.innerHTML += `<div class="mut" style="text-align:center;padding:10px">معروض ${shown.length} من ${list.length} — ابحث لتضييق النتايج</div>`;
  box.querySelectorAll('[data-sset]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { await api('/api/admin/shift/set', { riderId: b.dataset.rid, shift: +b.dataset.sset }); } catch (e) { }
    await loadAdmin(); await renderShifts();
  });
}
(function(){
  const bar = $('logBtn') && $('logBtn').parentNode;
  if (!bar || document.getElementById('shiftBtn')) return;
  if (!document.getElementById('shiftStatsStyle')) {
    const st = document.createElement('style'); st.id = 'shiftStatsStyle';
    st.textContent = '#shiftStats .shift-kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:10px}'
      + '@media(max-width:700px){#shiftStats .shift-kpis{grid-template-columns:repeat(2,1fr)}}'
      + '#shiftModal .modal-card{max-width:820px;width:min(820px,96vw)}'
      + '#shiftStats *{min-width:0;box-sizing:border-box}';
    document.head.appendChild(st);
  }
  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'shiftBtn'; btn.className = 'btn small ghost'; btn.textContent = 'الورديات';
  bar.insertBefore(btn, $('logBtn').nextSibling);
  const bg = document.createElement('div');
  bg.className = 'modal-bg hidden'; bg.id = 'shiftModal';
  bg.innerHTML = '<div class="modal-card">'
    + '<div class="modal-head"><h2>الورديات — كل الموظفين</h2><button class="icon-btn" id="shiftClose" type="button">✕</button></div>'
    + '<div id="shiftStats" style="padding:0 2px 12px"></div>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;padding:0 2px 10px">'
    + '<button class="btn small ghost" type="button" id="shiftFAll">الكل</button>'
    + '<button class="btn small ghost" type="button" id="shiftFFixed">ثابت</button>'
    + '<button class="btn small ghost" type="button" id="shiftFFlex">ورادي</button>'
    + '<button class="btn small ghost" type="button" id="shiftFPicked">اختاروا</button>'
    + '<button class="btn small ghost" type="button" id="shiftFNot">لسه ما اختاروش</button>'
    + '<input class="search" id="shiftQ" style="flex:1;margin:0" placeholder="ابحث باسم أو كود أو خط…">'
    + '</div>'
    + '<div class="modal-list" id="shiftList"></div>'
    + '</div>';
  document.body.appendChild(bg);
  btn.onclick = () => { bg.classList.remove('hidden'); renderShifts(); };
  $('shiftClose').onclick = () => bg.classList.add('hidden');
  bg.addEventListener('click', e => { if (e.target === bg) bg.classList.add('hidden'); });
  $('shiftFAll').onclick = () => { SHIFT_FILTER = 'all'; renderShifts(); };
  $('shiftFFixed').onclick = () => { SHIFT_FILTER = 'fixed'; renderShifts(); };
  $('shiftFFlex').onclick = () => { SHIFT_FILTER = 'flex'; renderShifts(); };
  $('shiftFPicked').onclick = () => { SHIFT_FILTER = 'picked'; renderShifts(); };
  $('shiftFNot').onclick = () => { SHIFT_FILTER = 'not'; renderShifts(); };
  $('shiftQ').addEventListener('input', () => renderShifts());
})();

/* ---------- add line ---------- */
function nlStopRow(v){
  const d = document.createElement('div');
  d.style.cssText = 'display:flex;gap:8px;margin-bottom:8px';
  d.innerHTML = `<input class="nl-stop" placeholder="${t('stopPh2')}" style="flex:1" value="${esc(v || '')}"><button class="btn small danger" type="button">✕</button>`;
  d.querySelector('button').onclick = () => d.remove();
  return d;
}
/* replaced by preview line modal */
$('nlAddStop').onclick = () => $('nlStops').appendChild(nlStopRow());
$('nlStops').appendChild(nlStopRow());
$('nlSave').onclick = async () => {
  const err = m => { const e = $('nlErr'); e.textContent = m; e.classList.remove('hidden'); };
  $('nlErr').classList.add('hidden');
  const name = $('nlName').value.trim();
  const stops = [...document.querySelectorAll('.nl-stop')].map(x => x.value.trim()).filter(x => x.length >= 2);
  if (name.length < 2) return err(t('errLineName'));
  if (ADMIN_DATA && ADMIN_DATA.lines.some(l => normQ(l.name) === normQ(name))) return err(t('errLineDup'));
  try {
    await api('/api/admin/line/add', { name, stops });
    $('nlName').value = '';
    $('nlStops').innerHTML = ''; $('nlStops').appendChild(nlStopRow());
    await loadAdmin();
  } catch (e) {
    err(e.payload && e.payload.error === 'dup' ? t('errLineDup') : e.payload && e.payload.error === 'stops' ? t('errNeedStop') : t('pwErr'));
  }
};

/* ---------- edit rider ---------- */
let EDIT_R = null;
function openEdit(r){
  EDIT_R = r;
  $('edName').value = r.name || '';
  $('edCode').value = r.code || '';
  $('edCompany').innerHTML = (ADMIN_DATA.companies || []).map(c => `<option ${c === r.company ? 'selected' : ''}>${esc(c)}</option>`).join('');
  syncEdProf(r.company === 'بروفيشنال', r.code || '');
  $('edDept').value = r.department || '';
  $('edStop').value = r.stop || '';
  fillEdLine(r);
  fillEdStops(r.lineId, r.stop);
  $('edTime').value = (r.time || '');
  openEditRest(r);
}
function fillEdLine(r){
  const sel = $('edLine');
  sel.innerHTML = (ADMIN_DATA.lines || []).map(l => { const cap = +l.capacity || 0, n = l.riders.length; const tag = cap ? ` (${n}/${cap}${n >= cap ? ' - ' + t('capFull') : ''})` : ` (${n})`; return `<option value="${esc(l.id)}"${l.id === r.lineId ? ' selected' : ''}>${esc(l.name)}${tag}</option>`; }).join('');
  const warn = () => {
    const l = (ADMIN_DATA.lines || []).find(x => x.id === sel.value) || {}; const cap = +l.capacity || 0;
    const full = sel.value !== r.lineId && cap > 0 && l.riders.length >= cap;
    const w = $('edLineWarn'); w.textContent = full ? t('edLineFull') : ''; w.classList.toggle('hidden', !full);
  };
  sel.onchange = () => { warn(); fillEdStops(sel.value, sel.value === r.lineId ? r.stop : ''); };
  warn();
}
function fillEdStops(lineId, curStop){
  const r = { stop: curStop };
  (function(){
    const ln = (ADMIN_DATA && ADMIN_DATA.lines || []).find(l => l.id === lineId) || {};
    const off = Array.isArray(ln.officialStops) ? ln.officialStops : [];
    const sel = $('edStopSel'), inp = $('edStop');
    if (off.length) {
      const cur = String(r.stop || '').trim();
      const extra = (cur && !off.includes(cur)) ? '<option value="' + esc(cur) + '" selected>' + esc(cur) + '</option>' : '';
      sel.innerHTML = off.map(s => '<option value="' + esc(s) + '"' + (s === cur ? ' selected' : '') + '>' + esc(s) + '</option>').join('') + extra + '<option value="__other__">' + esc(t('stopOther')) + '</option>';
      sel.classList.remove('hidden'); inp.classList.add('hidden'); inp.value = '';
      sel.onchange = () => { inp.classList.toggle('hidden', sel.value !== '__other__'); if (sel.value === '__other__') inp.focus(); };
    } else { sel.classList.add('hidden'); sel.innerHTML = ''; inp.classList.remove('hidden'); inp.value = r.stop || ''; }
  })();
}
function openEditRest(r){
  $('edKind').value = r.kind === 'flex' ? 'flex' : 'fixed';
  $('edStop2').value = r.stop2 || ''; $('edTime2').value = (r.time2 || '');
  $('edStop3').value = r.stop3 || ''; $('edTime3').value = (r.time3 || '');
  $('edShifts').style.display = r.kind === 'flex' ? 'flex' : 'none';
  $('edErr').classList.add('hidden');
  $('editModal').classList.remove('hidden');
}
function syncEdProf(prof, cur){
  $('edCodeLbl').textContent = prof ? t('fWorkplace') : t('fCode');
  $('edCode').classList.toggle('hidden', prof);
  $('edWorkplace').classList.toggle('hidden', !prof);
  if (prof) {
    const list = (ADMIN_DATA.companies || []).filter(c => c !== 'بروفيشنال');
    const extra = cur && !list.includes(cur) ? `<option selected>${esc(cur)}</option>` : '';
    $('edWorkplace').innerHTML = list.map(c => `<option ${c === cur ? 'selected' : ''}>${esc(c)}</option>`).join('') + extra;
  }
}
$('edCompany').addEventListener('change', () => syncEdProf($('edCompany').value === 'بروفيشنال', ''));
function closeEdit(){ $('editModal').classList.add('hidden'); EDIT_R = null; }
$('editClose').onclick = closeEdit;
$('editModal').addEventListener('click', e => { if (e.target === $('editModal')) closeEdit(); });
$('edKind').onchange = () => { $('edShifts').style.display = $('edKind').value === 'flex' ? 'flex' : 'none'; };
$('edCode').addEventListener('input', e => { const el = e.target; if ($('edCompany').value === 'بروفيشنال') return; el.value = el.value.replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x6F0)).replace(/[^0-9]/g, ''); });
['edTime', 'edTime2', 'edTime3'].forEach(id => $(id).addEventListener('blur', () => { const el = $(id); const n = normTime(el.value); if (n) el.value = n; }));
$('edSave').onclick = async () => {
  if (!EDIT_R) return;
  const err = m => { const e = $('edErr'); e.textContent = m; e.classList.remove('hidden'); };
  const edProf = $('edCompany').value === 'بروفيشنال';
  const payload = { id: EDIT_R.id, name: $('edName').value.trim(), code: edProf ? $('edWorkplace').value : $('edCode').value.trim(), company: $('edCompany').value, department: $('edDept').value.trim(), stopName: ($('edStopSel').classList.contains('hidden') || $('edStopSel').value === '__other__' ? $('edStop').value : $('edStopSel').value || '').trim(), time: normTime($('edTime').value) || $('edTime').value.trim(), kind: $('edKind').value, lineId: $('edLine').value, stop2: $('edStop2').value.trim(), time2: normTime($('edTime2').value) || $('edTime2').value.trim(), stop3: $('edStop3').value.trim(), time3: normTime($('edTime3').value) || $('edTime3').value.trim() };
  if (!validTripleName(payload.name)) return err(t('errNameTriple'));
  if (payload.company === 'بروفيشنال' ? payload.code.length < 2 : !payload.code) return err(payload.company === 'بروفيشنال' ? t('errWorkplace') : t('errCode'));
  if (!payload.time) return err(t('errTime'));
  if (payload.stopName.length < 2) return err(t('errStop'));
  if (payload.kind === 'flex') {
    if (payload.stop2.length < 2 || !payload.time2) return err(t('errStop2'));
    if (payload.stop3.length < 2 || !payload.time3) return err(t('errStop3'));
  }
  await api('/api/admin/rider/update', payload);
  closeEdit(); await loadAdmin();
};
$('admSearch').addEventListener('input', renderAdmin);
$('empSearch').addEventListener('input', renderEmpSearch);
function allStops(){
  const g = {};
  const add = stop => { const k = normQ(stop || ''); if (!k) return; const e = g[k] = g[k] || { k, names: {}, n: 0 }; e.names[stop] = (e.names[stop] || 0) + 1; e.n++; };
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { add(r.stop); if (r.kind === 'flex') { add(r.stop2); add(r.stop3); } }));
  return Object.values(g).map(e => ({ k: e.k, name: Object.keys(e.names).sort((a, b) => e.names[b] - e.names[a])[0], n: e.n })).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}
let STOP_EXACT = null;
/* ---------- stop map (Leaflet + OpenStreetMap, no keys) ---------- */
let LMAP = null, LLAYER = null, MAP_PICK = null, MAP_BUSY = false;
function loadLeaflet(){
  if (window.L) return Promise.resolve();
  return new Promise((ok, bad) => {
    const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(c);
    const j = document.createElement('script'); j.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; j.onload = ok; j.onerror = bad; document.head.appendChild(j);
  });
}
function mapStatusTxt(){
  const st = allStops(); let a = 0, m = 0, n = 0;
  st.forEach(x => { const g = GEO[x.k]; if (g && g.found) { if (g.auto) a++; else m++; } else n++; });
  $('mapCount').textContent = st.length;
  $('mapStatus').textContent = MAP_PICK ? t('mapPick') + ': ' + MAP_PICK.name : `${a} ${t('mapNAuto')} \u2022 ${m} ${t('mapNMan')} \u2022 ${n} ${t('mapNNone')}` + (MAP_BUSY ? ' \u2022 ' + t('mapWorking') : '');
}
function renderMap(fit){
  if (!LMAP) return;
  LLAYER.clearLayers();
  const pts = [];
  const miss = [];
  allStops().forEach(x => {
    const g = GEO[x.k];
    if (!g || !g.found) { miss.push(x); return; }
    const col = g.auto ? '#f2a33a' : '#2e9e6b';
    const mk = L.circleMarker([g.lat, g.lon], { radius: 6 + Math.min(x.n, 10), color: '#fff', weight: 2, fillColor: col, fillOpacity: .85 });
    const wrap = document.createElement('div'); wrap.style.cssText = 'direction:rtl;text-align:start;min-width:170px';
    wrap.innerHTML = `<b>${esc(x.name)}</b><div>${x.n} ${t('riders')}</div><div style="font-size:12px;color:#666;margin:4px 0">${g.auto ? esc(t('mapGuess')) + (g.place ? ': ' + esc(g.place) : '') : esc(t('mapManual'))}</div>`
      + `<div style="display:flex;gap:6px;flex-wrap:wrap"><a target="_blank" rel="noopener" href="${gmapsUrl(x.name, x.k)}">${t('mapGm')}</a><a href="#" data-fix>${t('mapFix')}</a>${g.auto ? '' : `<a href="#" data-clr>${t('mapClear')}</a>`}</div>`;
    wrap.querySelector('[data-fix]').onclick = e => { e.preventDefault(); mapStartPick(x); };
    const c = wrap.querySelector('[data-clr]'); if (c) c.onclick = async e => { e.preventDefault(); const r = await api('/api/admin/stopgeo/set', { key: x.k, clear: true }); GEO = r.geo || {}; renderMap(); };
    mk.bindPopup(wrap); mk.on('click', () => showMapStop(x)); mk.addTo(LLAYER); pts.push([g.lat, g.lon]);
  });
  if (fit && pts.length) LMAP.fitBounds(pts, { padding: [20, 20], maxZoom: 12 });
  $('mapMissing').innerHTML = miss.length ? `<div class="mut" style="font-weight:700;margin-bottom:6px">${t('mapNoLoc')} (${miss.length})</div>` + miss.map(x => `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid var(--line)"><span>${esc(x.name)} <span class="badge">${x.n}</span></span><span style="display:flex;gap:6px"><a class="btn small ghost" target="_blank" rel="noopener" href="${gmapsUrl(x.name, x.k)}">${t('mapGm')}</a><button class="btn small ghost" type="button" data-pickk="${esc(x.k)}">${t('mapFix')}</button></span></div>`).join('') : '';
  $('mapMissing').querySelectorAll('[data-pickk]').forEach(b => b.onclick = () => { const x = miss.find(y => y.k === b.dataset.pickk); if (x) mapStartPick(x); });
  mapStatusTxt();
}
function showMapStop(x){
  const p = $('mapStopPanel');
  p.innerHTML = '<div id="mapStopDetail"></div>' + stopCard(x.k, true);
  p.querySelectorAll('[data-stoprider]').forEach(b => b.onclick = () => {
    let h = null;
    ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (!h && r.id === b.dataset.stoprider) h = { r, l }; }));
    if (!h) return;
    const d = $('mapStopDetail');
    d.innerHTML = empFullCard(h);
    wireEmpButtons(d, [h]);
    d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
function mapStartPick(x){
  MAP_PICK = x; mapStatusTxt(); LMAP.closePopup();
  $('stopMap').scrollIntoView({ block: 'center' });
}
async function mapResolveLoop(limit){
  if (MAP_BUSY) return; MAP_BUSY = true; let stuck = 0, done = 0;
  try {
    while (!$('mapBody').classList.contains('hidden')) {
      const pend = allStops().filter(x => !GEO[x.k]).slice(0, Math.min(4, limit - done));
      if (!pend.length || done >= limit) break;
      done += pend.length;
      const before = Object.keys(GEO).length;
      const r = await api('/api/admin/stopgeo/resolve', { items: pend.map(x => ({ key: x.k, name: x.name })) });
      GEO = r.geo || GEO; renderMap();
      if (Object.keys(GEO).length === before) { if (++stuck >= 3) break; await new Promise(z => setTimeout(z, 3000)); } else stuck = 0;
    }
  } catch (e) {}
  MAP_BUSY = false; mapStatusTxt();
}
if ($('mapHead')) $('mapHead').onclick = async () => {
  const b = $('mapBody'); b.classList.toggle('hidden');
  if (b.classList.contains('hidden')) return;
  try { await loadLeaflet(); } catch (e) { $('mapStatus').textContent = t('mapOffline'); return; }
  if (!LMAP) {
    LMAP = L.map('stopMap').setView([30.3, 31.6], 8);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(LMAP);
    LLAYER = L.layerGroup().addTo(LMAP);
    LMAP.on('click', async e => {
      if (!MAP_PICK) return;
      const x = MAP_PICK; MAP_PICK = null;
      const r = await api('/api/admin/stopgeo/set', { key: x.k, name: x.name, lat: e.latlng.lat, lon: e.latlng.lng });
      GEO = r.geo || GEO; renderMap();
    });
  }
  setTimeout(() => LMAP.invalidateSize(), 150);
  try { GEO = (await api('/api/admin/stopgeo')).geo || {}; } catch (e) {}
  renderMap(true);
  $('mapAutoBtn').onclick = () => { if (!MAP_BUSY && confirm(t('mapAutoAsk'))) mapResolveLoop(20); };
};
function renderStopPick(open){
  const pk = $('stopPick');
  if (!open) { pk.classList.add('hidden'); return; }
  const nq = normQ(($('stopSearch').value || '').trim());
  const list = allStops().filter(x => !nq || x.k.includes(nq));
  pk.innerHTML = `<div class="mut" style="padding:6px 10px;font-size:12px">${t('stopsAll')} (${list.length})</div>` + (list.map(x => `<button type="button" class="btn small ghost" data-pickstop="${esc(x.k)}" data-pickname="${esc(x.name)}" style="display:flex;justify-content:space-between;width:100%;margin:2px 0;text-align:start"><span>${esc(x.name)}</span><span class="badge">${x.n}</span></button>`).join('') || `<div class="mut" style="padding:8px 10px">${t('stopNone')}</div>`);
  pk.classList.remove('hidden');
  pk.querySelectorAll('[data-pickstop]').forEach(b => b.onclick = () => { $('stopSearch').value = b.dataset.pickname; STOP_EXACT = b.dataset.pickstop; renderStopPick(false); renderStopSearch(); });
}
function renderStopSearch(){
  const nq = normQ(($('stopSearch').value || '').trim());
  const box = $('stopRes');
  box.innerHTML = nq ? ('<div id="stopDetail"></div>' + (stopCard(nq, STOP_EXACT === nq) || `<div class="card mut" style="margin-bottom:12px">${t('stopNone')}</div>`)) : '';
  box.querySelectorAll('[data-stoprider]').forEach(b => b.onclick = () => {
    let h = null;
    ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (!h && r.id === b.dataset.stoprider) h = { r, l }; }));
    if (!h) return;
    const d = $('stopDetail');
    d.innerHTML = empFullCard(h);
    wireEmpButtons(d, [h]);
    d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
$('stopSearch').addEventListener('input', () => { STOP_EXACT = null; renderStopPick(true); renderStopSearch(); });
$('stopSearch').addEventListener('focus', () => renderStopPick(true));
$('stopSearch').addEventListener('click', () => renderStopPick(true));
document.addEventListener('click', e => { if (e.target !== $('stopSearch') && !$('stopPick').contains(e.target)) renderStopPick(false); });
$('empSearch').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); renderEmpCard(); } });

/* ---------- boot ---------- */
(async () => {
  applyLang(); applyTheme();
  try {
    const me = await api('/api/me');
    if (me.user) { document.body.classList.toggle('is-viewer', me.user.role === 'viewer'); await bootAdmin(); return; }
  } catch (e) {}
  show('reg');
  document.addEventListener('click', function(ev){
    var t = ev.target && ev.target.closest ? ev.target.closest('#mdGoReg') : null;
    if (t && !LINES.length) loadPublic().catch(function(){});
  }, true);
  if (!document.getElementById('regFormCard').classList.contains('hidden')) loadPublic().catch(function(){});
})();
/* PWA: register the install-only service worker (no caching, network always) */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
window.addEventListener('appinstalled', () => { deferredInstall = null; const b = $('dlPC'); if (b) b.classList.add('hidden'); });
if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) { const b = $('dlPC'); if (b) b.classList.add('hidden'); }
$('dlPC').onclick = async () => {
  if (deferredInstall) {
    deferredInstall.prompt();
    try { await deferredInstall.userChoice; } catch (e) {}
    deferredInstall = null;
  } else {
    $('pcHint').classList.toggle('hidden');
  }
};

/* زرار التطبيق بينزّل ملف APK جديد متوقّع على السيرفر الحالي */

;

(function(){
 function proc(){
  const names={};((typeof ADMIN_DATA!=='undefined'&&ADMIN_DATA&&ADMIN_DATA.lines)||[]).forEach(l=>names[l.name]=l);
  document.querySelectorAll('#linesList > .card').forEach(card=>{
   const nm=card.querySelector('.nm');const l=nm&&names[nm.textContent.trim()];
   const mut=card.querySelector('.line-head .mut');
   if(l&&mut&&!mut.dataset.t){mut.dataset.t=1;mut.innerHTML=(l.time?'<span class="ltime">'+l.time.slice(0,5)+'</span> • ':'')+mut.innerHTML;}
   const g=card.querySelector('.line-head > div:last-child');
   if(!g||g.dataset.m)return;g.dataset.m=1;
   const d=document.createElement('details');d.className='lmore';
   const s=document.createElement('summary');s.textContent='⋮';
   const b=document.createElement('div');b.className='lmore-b';
   [...g.querySelectorAll('button,a')].forEach(x=>b.appendChild(x));
   d.append(s,b);
   d.addEventListener('click',e=>e.stopPropagation());
   d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('details.lmore[open]').forEach(o=>{if(o!==d)o.open=false;});});
   b.addEventListener('click',e=>{if(e.target.closest('button,a'))d.open=false;});
   g.appendChild(d);
  });
 }
 const box=document.getElementById('linesList');
 new MutationObserver(proc).observe(box,{childList:true});
 const closeOpen=()=>{const o=document.querySelector('details.lmore[open]');if(o)o.open=false;};
 document.addEventListener('click',e=>{const o=document.querySelector('details.lmore[open]');if(o&&!o.contains(e.target))o.open=false;},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOpen();});
 window.addEventListener('scroll',closeOpen,{capture:true,passive:true});
 proc();
})();

;

(function(){
 try{document.documentElement.dataset.theme='light';localStorage.setItem('els-theme','light');}catch(e){}
 const av=document.getElementById('adminView');
 const cards=[['companiesCard','الشركات'],['addLineHead','إضافة خط'],['statsHead','الإحصائيات'],['pwNew','كلمة السر']].map(([id,l])=>{const el=document.getElementById(id);return {el:el&&el.closest('.card'),id,l};}).filter(x=>x.el);
 const row=document.createElement('div');row.className='tools-row';
 const panel=document.createElement('div');panel.id='toolPanel';
 const anchor=document.getElementById('dupWarn');
 av.insertBefore(row,anchor);av.insertBefore(panel,anchor);
 const openers={companiesCard:'compBody',addLineHead:'addLineBody',statsHead:'statsBody'};
 const heads={companiesCard:'compHead',addLineHead:'addLineHead',statsHead:'statsHead'};
 cards.forEach(c=>{
  c.el.classList.add('hidden');panel.appendChild(c.el);
  const b=document.createElement('button');b.type='button';b.className='tchip';b.textContent=c.l;
  b.onclick=()=>{
   const was=!c.el.classList.contains('hidden');
   cards.forEach(o=>o.el.classList.add('hidden'));row.querySelectorAll('.tchip').forEach(x=>x.classList.remove('on'));
   if(!was){c.el.classList.remove('hidden');b.classList.add('on');
    const body=openers[c.id];if(body&&document.getElementById(body).classList.contains('hidden'))document.getElementById(heads[c.id]).click();}
   upd();
  };
  row.appendChild(b);
 });
 function upd(){
  const adm=!av.classList.contains('hidden');
  const t=adm?document.getElementById('stopSearch'):document.querySelector('header.brand');
  if(!t)return;const r=t.getBoundingClientRect();
  document.body.style.setProperty('--bandH',Math.round(r.bottom+window.scrollY+(adm?14:40))+'px');
 }
 window.addEventListener('resize',upd);
 new ResizeObserver(upd).observe(document.body);
 const prev=window.__after;window.__after=function(){if(prev)prev();upd();};
 setInterval(upd,700);
})();

;

(function(){
  var map={regView:'reg',loginView:'login',adminView:'admin',lineView:'line'};
  function sync(){
    for(var id in map){var el=document.getElementById(id);if(el&&!el.classList.contains('hidden')){document.documentElement.setAttribute('data-view',map[id]);return;}}
  }
  try{
    var obs=new MutationObserver(sync);
    Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)obs.observe(el,{attributes:true,attributeFilter:['class']});});
  }catch(e){}
  sync();
  var tb=document.getElementById('themeBtn');if(tb)tb.style.display='none';
  var go=document.getElementById('mdGoReg');
  if(go)go.addEventListener('click',function(){var f=document.getElementById('regFormCard');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});});
})();

;

(function(){
  /* الفلاج الوحيد: كارت 02 القديم بيظهر تاني لو اتحول لـ true */
  var SHOW_SELF=false;

  var root=document.documentElement, reg=document.getElementById('regView'),
      go=document.getElementById('mdGoReg'), f=document.getElementById('regFormCard'),
      body=document.getElementById('selfBody');
  if(!go||!f||!reg) return;
  if(SHOW_SELF) root.classList.add('show-self');

  if(!go.querySelector('.dd-arrow')){
    var ar=document.createElement('span');ar.className='dd-arrow';ar.textContent='\u25BE';go.appendChild(ar);
  }

  var NEWSTATUS='الخدمة متاحة · تسجيل في خط سير';
  try{ if(typeof I!=='undefined'&&I.ar) I.ar.heroStatus=NEWSTATUS; }catch(e){}
  var stEl=document.querySelector('[data-i18n="heroStatus"]');
  if(stEl) stEl.textContent=NEWSTATUS;

  /* ---------- صفحة تعديل الخط ---------- */
  var ev=document.createElement('div');ev.id='editView';ev.className='hidden';
  ev.innerHTML=''
   +'<div class="ed-top"><button type="button" class="ed-back" id="edBack">→ رجوع للتسجيل</button></div>'
   +'<div class="card">'
   +'<h2>تعديل خط السير</h2>'
   +'<div class="mut">اكتب كودك أو اسمك الثلاثي، وشوف تسجيلك وغيّر خط السير ومحطة الركوب.</div>'
   +'<div class="md-sec"><em>01</em><b>تأكيد هويتك</b><s></s></div>'
   +'<label for="edQuery">كودك أو اسمك الثلاثي</label>'
   +'<input id="edQuery" autocomplete="off" placeholder="مثال: 1533 أو أحمد محمد علي">'
   +'<div style="margin-top:12px"><button type="button" class="btn" id="edFindBtn" style="width:100%">اعرض تسجيلي</button></div>'
   +'<div class="err hidden" id="edErr"></div>'
   +'</div>'
   +'<div class="card hidden" id="edCard">'
   +'<div class="md-sec"><em>02</em><b>خط السير ومحطة الركوب</b><s></s></div>'
   +'<label>خط السير</label>'
   +'<div class="dd" id="lineEDD">'
   +'<div class="dd-field has-val" id="lineEField" role="button" tabindex="0" aria-haspopup="listbox"><span id="lineEFieldVal">— اختار الخط —</span><span class="dd-arrow">▾</span></div>'
   +'<div class="dd-panel" id="lineEPanel" hidden><input class="search" id="lineESearch" placeholder="ابحث عن الخط…"><div class="line-list" id="lineEList" role="listbox"></div></div>'
   +'</div>'
   +'<label for="edStop">محطة الركوب</label>'
   +'<input id="edStop" autocomplete="off" placeholder="اختار محطتك من القايمة">'
   +'<select id="edStopSel" class="hidden"></select>'
   +'<div class="ed-stops-hint hidden" id="edStopsHint"></div>'
   +'<label>ميعاد الركوب</label><div class="ed-ro"><span id="edTime">—</span></div>'
   +'<div class="md-sec"><em>03</em><b>بيانات الموظف</b><s></s></div>'
   +'<label>الاسم</label><div class="ed-ro"><span id="edName">—</span></div>'
   +'<label>الكود</label><div class="ed-ro"><span id="edCode">—</span></div>'
   +'<label>الحالة</label><div class="ed-ro"><span id="edKind">—</span></div>'
   +'<div class="ed-note">بتغيّر خط السير ومحطة الركوب من هنا. الميعاد وبياناتك بتتغيّر من مسؤول النقل.</div>'
   +'<div class="ok-box hidden" id="edOk" style="margin-top:12px"><div class="big" id="edOkBig">تم الحفظ ✔</div><div id="edOkMsg"></div></div>'
   +'<div class="ed-warn hidden" id="edPending"></div>'
   +'<div class="ed-warn hidden" id="edLocked">عدّلت تسجيلك مرة واحدة. أي تعديل جديد بيتبعت كطلب لمسؤول النقل يوافق عليه.</div>'
   +'<div id="edShift"></div>'
   +'<div style="margin-top:14px" id="edSaveWrap"><button type="button" class="btn" id="edSaveBtn" style="width:100%">حفظ التعديل</button></div>'
   +'</div>';
  reg.appendChild(ev);

  var link=document.createElement('button');
  link.id='editCard';link.type='button';link.className='md-row on';
  link.innerHTML='<span class="md-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></span>'
    +'<span class="md-t"><b>تعديل خط السير</b><small>لو مسجل قبل كده وعايز تغيّر خطك</small></span>'
    +'<em>02</em>';
  f.parentNode.insertBefore(link,f.nextSibling);

  /* ---------- لافتة الورادي على الصفحة الرئيسية ---------- */
  var shiftBanner=go.cloneNode(true);
  shiftBanner.id='shiftBanner';
  shiftBanner.removeAttribute('data-i18n');
  var sbIc=shiftBanner.querySelector('.md-ic');
  if(sbIc){ sbIc.innerHTML='<b style="font-size:15px;font-weight:800">و</b>'; }
  var sbT=shiftBanner.querySelector('.md-t b'); if(sbT) sbT.textContent='الورادي: اختار ورديتك من هنا';
  var sbS=shiftBanner.querySelector('.md-t small'); if(sbS) sbS.textContent='ورديتك بتتغير كل سبت — اختارها مرة واحدة بس';
  var sbE=shiftBanner.querySelector('em'); if(sbE) sbE.textContent='و';
  var sbAr=shiftBanner.querySelector('.dd-arrow'); if(sbAr) sbAr.remove();
  var sbSlot=document.getElementById('dxShiftSlot');
  if(sbSlot){ sbSlot.appendChild(shiftBanner); } else { go.parentNode.insertBefore(shiftBanner,go); }
  shiftBanner.onclick=function(){ openEdit(); setTimeout(function(){ if(edQ&&!cur) edQ.focus(); },180); };

  /* البادج بيظهر بس للموظف الورادي — الثابت ملهوش دعوة بالوردية */
  window.__elsBadge=function(kind){
    try{
      if(kind) localStorage.setItem('els-kind',kind);
      if(!shiftBanner) return;
      if(kind==='flex') shiftBanner.classList.add('flexon'); else shiftBanner.classList.remove('flexon');
    }catch(e){}
  };
  try{ if(localStorage.getItem('els-kind')==='flex') shiftBanner.classList.add('flexon'); }catch(e){}
  /* لو الجهاز حافظ كود الموظف، اسأل السيرفر عن نوعه بس واظهر البادج للورادي من أول دخول */
  window.__elsRememberCode=function(c){
    try{ var k=String(c==null?'':c).replace(/[^0-9]/g,''); if(k) localStorage.setItem('els-code',k); }catch(e){}
  };
  try{
    var savedCode=localStorage.getItem('els-code');
    if(savedCode){
      fetch('/api/public/kind',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:savedCode})})
        .then(function(r){ return r.json(); })
        .then(function(j){ if(j && j.found) window.__elsBadge(j.kind); })
        .catch(function(){});
    }
  }catch(e){}

  var $=function(id){return document.getElementById(id);};
  var edQ=$('edQuery'), edStop=$('edStop'), edCard=$('edCard'), edErr=$('edErr'),
      edFind=$('edFindBtn'), edSave=$('edSaveBtn'), edOk=$('edOk'), edOkMsg=$('edOkMsg'),
      field=$('lineEField'), panel=$('lineEPanel'), search=$('lineESearch'), list=$('lineEList');
  var cur=null, curQuery='', edLineId=null, curLineId='';

  function showErr(m){ if(!m){edErr.classList.add('hidden');edErr.textContent='';return;} edErr.textContent=m;edErr.classList.remove('hidden'); }
  function allLines(){ try{ return (typeof LINES!=='undefined'&&LINES)?LINES:[]; }catch(e){ return []; } }
  function lineById(id){ return allLines().filter(function(l){return l.id===id;})[0]||null; }

  function stopsHint(l){
    var h=$('edStopsHint');
    if(!l){ h.classList.add('hidden'); return; }
    var off=(l.officialStops||[]);
    if(off.length){
      var show=off.slice(0,6).join(' · ')+(off.length>6?' …':'');
      h.innerHTML='<b>نقط الخط ('+off.length+'):</b> '+show;
    } else {
      h.innerHTML='الخط ده مش محددله نقط — اكتب محطتك بنفسك.';
    }
    h.classList.remove('hidden');
  }
  function setLine(id,clearStop){
    var l=lineById(id);
    edLineId=l?l.id:null;
    $('lineEFieldVal').textContent=l?l.name:'— اختار الخط —';
    field.classList.toggle('has-val',!!l);
    if(clearStop) edStop.value='';
    try{ if(typeof fillStopPicker==='function') fillStopPicker('edStopSel','edStop',l); }catch(e){}
    try{ edStop.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    stopsHint(l);
  }
  function fillList(q){
    var qq=(q||'').trim(); list.innerHTML='';
    var items=allLines().filter(function(l){return !qq||l.name.indexOf(qq)>=0;});
    if(!items.length){ var em=document.createElement('div');em.className='line-empty';em.textContent='لا يوجد خط بهذا الاسم';list.appendChild(em);return; }
    items.forEach(function(l){
      var d=document.createElement('div');
      d.className='line-opt'+(l.id===edLineId?' on':'');
      d.setAttribute('role','option');
      d.appendChild(document.createTextNode(l.name));
      if(l.id===curLineId){ var b=document.createElement('span');b.className='ed-cur';b.textContent='الحالي';d.appendChild(b); }
      d.onclick=function(){ var changed=(l.id!==edLineId); setLine(l.id,changed); openPanel(false); };
      list.appendChild(d);
    });
  }
  function openPanel(o){
    panel.hidden=!o; field.classList.toggle('open',o);
    if(o){ fillList(search.value); ddOpenFX(field, panel, list); setTimeout(function(){search.focus();},60); }
    else panel.classList.remove('has-more');
  }
  field.addEventListener('click',function(){ openPanel(panel.hidden); });
  field.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();openPanel(panel.hidden);} });
  search.addEventListener('input',function(e){ fillList(e.target.value); });
  document.addEventListener('click',function(e){ if(!e.target.closest('#lineEDD')) openPanel(false); });

  function openEdit(){
    root.classList.add('edit-mode'); ev.classList.remove('hidden');
    window.scrollTo({top:0,behavior:'auto'});
    setTimeout(function(){ if(edQ && !cur) edQ.focus(); },120);
  }
  function closeEdit(){
    root.classList.remove('edit-mode'); ev.classList.add('hidden');
    window.scrollTo({top:0,behavior:'auto'});
  }
  link.addEventListener('click',function(e){e.preventDefault();openEdit();});
  $('edBack').addEventListener('click',function(e){e.preventDefault();closeEdit();});

  function render(d){
    cur=d;
    $('edTime').textContent=d.time||'—';
    $('edName').textContent=d.name||'—';
    $('edCode').textContent=d.code||'—';
    $('edKind').textContent=d.kind==='flex'?'متغير':'ثابت';
    var cl=allLines().filter(function(l){return l.name===d.line;})[0]||null;
    curLineId=cl?cl.id:'';
    edCard.classList.remove('hidden');
    setLine(curLineId,false);
    edStop.value=d.stop||'';
    try{ edStop.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    var locked=!!d.locked;
    edSave.textContent=locked?'إرسال طلب تعديل':'حفظ التعديل';
    $('edLocked').classList.toggle('hidden',!locked);
    var pend=d.pending||null;
    var pb=$('edPending');
    if(pend){ pb.innerHTML='طلبك المعلّق: <b>'+pend.toLine+'</b> · '+pend.toStop+' — مستني موافقة مسؤول النقل.'; pb.classList.remove('hidden'); }
    else pb.classList.add('hidden');
    edCard.scrollIntoView({behavior:'smooth',block:'start'});
    renderShift(d);
  }

  /* ---------- ورديتك: الموظف الورادي يختار ورديته الحالية مرة واحدة ---------- */
  function shiftLab(n){ return n===1?'الوردية الأولى':n===2?'الوردية التانية':'الوردية التالتة'; }
  function shiftNum(n){ return n===1?'١':n===2?'٢':'٣'; }
  function shiftCardHtml(d){
    var s=d.shift||{}, picked=(s.picked===1||s.picked===2||s.picked===3)?s.picked:0;
    var head='<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">'
      +'<span style="width:26px;height:26px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(180deg,#E2213A,#9E1024);color:#fff;font-weight:700;font-size:13px">و</span>'
      +'<b style="font-size:15px">ورديتك</b>'
      +'<span style="font-size:11px;opacity:.75;border:1px solid var(--line);border-radius:999px;padding:2px 8px">ورادي — بتتغير كل سبت</span>'
      +(picked?'':'<span style="font-size:11px;color:#e0a252;border:1px solid rgba(224,162,82,.4);border-radius:999px;padding:2px 8px">لسه ما اختارش</span>')+'</div>';
    if(picked){
      return '<div class="card" id="edShiftCard" style="margin-top:14px;border-color:rgba(74,222,128,.35)">'+head
        +'<div style="font-size:12.5px;opacity:.8;line-height:1.8">ورديتك اتسجلت واتقفلت. لو فيها غلط كلّم المسؤول وهو بيعدّلها.</div>'
        +'<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">'
        +'<div style="flex:1 1 130px;border:1px solid var(--line);border-radius:12px;padding:9px 11px"><div style="font-size:11.5px;opacity:.7">ورديتك دلوقتي</div><div style="font-size:16px;font-weight:700;margin-top:3px;color:#4ade80">'+shiftLab(s.now||picked)+'</div></div>'
        +'<div style="flex:1 1 130px;border:1px solid var(--line);border-radius:12px;padding:9px 11px"><div style="font-size:11.5px;opacity:.7">الأسبوع الجاي</div><div style="font-size:16px;font-weight:700;margin-top:3px">'+shiftLab(s.next||((picked%3)+1))+'</div></div>'
        +'</div>'
        +'<div style="font-size:11.5px;opacity:.7;margin-top:8px">الدورة: ١ ← ٢ ← ٣ ← ١، وبتتقدم خطوة كل يوم سبت.</div>'
        +'</div>';
    }
    return '<div class="card" id="edShiftCard" style="margin-top:14px">'+head
      +'<div style="font-size:12.5px;line-height:1.8;margin-bottom:10px">أنت مسجل <b>ورادي</b>، فورديتك بتتغير كل يوم سبت. اختار ورديتك الحالية مرة واحدة بس: لو اخترت <b>التانية</b>، يبقى الأسبوع الجاي <b>التالتة</b>، واللي بعده <b>الأولى</b>، وهكذا.</div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap" id="edShiftBtns">'
      +[1,2,3].map(function(n){return '<button type="button" class="btn ed-sh-btn" data-n="'+n+'" style="flex:1 1 90px;padding:12px 6px;font-weight:700">'+shiftNum(n)+' · '+shiftLab(n)+'</button>';}).join('')
      +'</div>'
      +'<div id="edShiftPrev" style="font-size:12px;opacity:.75;margin-top:9px;min-height:18px"></div>'
      +'<div style="margin-top:10px"><button type="button" class="btn" id="edShiftSave" disabled style="width:100%">تأكيد ورديتي</button></div>'
      +'<div style="font-size:11px;opacity:.7;margin-top:7px">تقدر تختار مرة واحدة بس — بعد التأكيد مش هتقدر تغيرها لوحدك.</div>'
      +'</div>';
  }
  function renderShift(d){
    if(window.__elsRememberCode && d && d.code) window.__elsRememberCode(d.code);
    if(window.__elsBadge) window.__elsBadge(d && d.kind);
    var box=$('edShift'); if(!box) return;
    if(!d || d.kind!=='flex'){ box.innerHTML=''; return; }
    box.innerHTML=shiftCardHtml(d);
    var save=$('edShiftSave');
    if(!save) return; /* already picked and locked */
    var chosen=0, prev=$('edShiftPrev'), wrap=$('edShiftBtns');
    wrap.querySelectorAll('.ed-sh-btn').forEach(function(b){
      b.onclick=function(){
        chosen=+b.dataset.n;
        wrap.querySelectorAll('.ed-sh-btn').forEach(function(x){ x.style.outline=''; x.style.background=''; });
        b.style.outline='2px solid #E2213A'; b.style.background='rgba(226,33,58,.18)';
        var nx=(chosen%3)+1;
        if(prev) prev.innerHTML='لو أكدت: ورديتك دلوقتي <b>'+shiftLab(chosen)+'</b> — والأسبوع الجاي <b>'+shiftLab(nx)+'</b>';
        save.disabled=false;
      };
    });
    save.onclick=function(){
      if(!chosen) return;
      save.disabled=true; save.textContent='بيتحفظ…';
      var isCodeQ=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      var body=isCodeQ?{code:curQuery}:{name:curQuery};
      body.shift=chosen;
      fetch('/api/public/my-shift',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
        .then(function(r){return r.json();})
        .then(function(j){
          if(j && j.ok){ cur.shift=j.shift; renderShift(cur); }
          else { save.disabled=false; save.textContent='تأكيد ورديتي';
            if(j && j.error==='locked' && j.shift){ cur.shift=j.shift; renderShift(cur); }
            else showErr('مش عارفين نسجل ورديتك دلوقتي. جرب تاني أو كلّم مسؤول النقل.'); }
        })
        .catch(function(){ save.disabled=false; save.textContent='تأكيد ورديتي'; showErr('حصل خطأ، جرب تاني.'); });
    };
  }

  async function find(){
    showErr(''); edCard.classList.add('hidden'); edOk.classList.add('hidden');
    var q=(edQ.value||'').trim();
    if(!q){showErr('اكتب الكود أو اسمك الثلاثي.');return;}
    var isCode=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(q);
    if(!isCode && q.split(/\s+/).filter(Boolean).length<3){showErr('اكتب اسمك ثلاثي.');return;}
    edFind.disabled=true; edFind.textContent='بيدوّر…';
    try{
      var r=await fetch('/api/public/my-line',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(isCode?{code:q}:{name:q})});
      var d=await r.json();
      if(r.status===429){showErr('محاولات كتير من الجهاز ده، استنى شوية وجرب تاني.');return;}
      if(!d.found){showErr(d.multi?'البيانات دي مطابقة لأكتر من تسجيل. اكتب الكود.':'مفيش تسجيل مطابق. راجع الكود أو اسمك الثلاثي.');return;}
      curQuery=q; render(d);
    }catch(e){showErr('حصل خطأ، جرب تاني.');}
    finally{ edFind.disabled=false; edFind.textContent='اعرض تسجيلي'; }
  }

  async function save(){
    if(!cur) return;
    var stop=(edStop.value||'').trim();
    if(!edLineId){showErr('اختار خط السير');return;}
    if(!stop||stop.length<2){showErr('اختار محطتك من نقط الخط');return;}
    var l=lineById(edLineId), off=(l&&l.officialStops)||[];
    if(edLineId!==curLineId && off.length && !off.some(function(x){return x.trim()===stop;})){
      showErr('الخط الجديد ليه نقط — اختار محطتك من نقط الخط الجديد'); return;
    }
    showErr('');
    var isReq=!!cur.locked;
    edSave.disabled=true; edSave.textContent=isReq?'بيتبعت…':'بيتحفظ…';
    try{
      var isCodeQ=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      var body=isCodeQ?{code:curQuery}:{name:curQuery};
      body.lineId=edLineId; body.stop=stop;
      var r=await fetch(isReq?'/api/public/my-request':'/api/public/my-stop',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      var d=await r.json();
      if(r.status===429){showErr('محاولات كتير من الجهاز ده، استنى شوية وجرب تاني.');return;}
      if(!d.ok){
        if(d.error==='locked'){ cur.locked=true; render(cur); showErr('تسجيلك اتعدل مرة واحدة، التعديل الجديد بيتبعت كطلب للمسؤول.'); return; }
        if(d.error==='line'){ showErr('الخط ده مش متاح، اختار خط تاني.'); return; }
        if(d.error==='stopPick'){ showErr('اختار محطة من نقط الخط.'); return; }
        showErr('مفيش تسجيل مطابق. راجع الكود.'); return;
      }
      if(isReq){
        cur.pending={toLine:d.toLine||'',toStop:d.toStop||''};
        render(cur);
        $('edOkBig').textContent='تم إرسال الطلب ✔';
        edOkMsg.textContent='الخط: '+(d.toLine||'')+' · المحطة: '+d.toStop+' — مستني موافقة مسؤول النقل.';
        edOk.classList.remove('hidden');
        setTimeout(function(){edOk.scrollIntoView({behavior:'smooth',block:'center'});},120);
        return;
      }
      cur.stop=d.stop; cur.line=d.line||cur.line; if(!d.unchanged) cur.locked=true;
      render(cur);
      $('edOkBig').textContent='تم الحفظ ✔';
      if(d.unchanged){ edOkMsg.textContent='تسجيلك زي ما هو ✔'; }
      else if(d.official===false){ edOkMsg.textContent='تم الحفظ على خط «'+(d.line||'')+'». النقطة دي مش في نقط الخط الرسمية، هيراجعها مسؤول النقل.'; }
      else { edOkMsg.textContent='خط السير: '+(d.line||'')+' · المحطة: '+d.stop; }
      edOk.classList.remove('hidden');
      setTimeout(function(){edOk.scrollIntoView({behavior:'smooth',block:'center'});},120);
    }catch(e){showErr('حصل خطأ، جرب تاني.');}
    finally{ edSave.disabled=false; edSave.textContent=cur&&cur.locked?'إرسال طلب تعديل':'حفظ التعديل'; }
  }

  edFind.addEventListener('click',find);
  edQ.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();find();}});
  edSave.addEventListener('click',save);

  function formOpen(){return root.classList.contains('form-open');}
  document.addEventListener('click',function(e){
    if(e.target.closest('#mdGoReg')){
      e.preventDefault(); e.stopPropagation();
      if(formOpen()){ root.classList.remove('form-open'); return; }
      root.classList.add('form-open');
      if(body) body.classList.add('hidden');
      setTimeout(function(){var t=f.getBoundingClientRect().top+window.pageYOffset-200;window.scrollTo({top:t,behavior:'smooth'});},30);
    }
  },true);

  /* ---------- لوحة المسؤول: طلبات تعديل الخطوط ---------- */
  var mmBtn=document.getElementById('mmBtn'), adminView=document.getElementById('adminView');
  if(mmBtn&&adminView){
    var rqBtn=document.createElement('button');
    rqBtn.type='button';rqBtn.id='rqBtn';rqBtn.className='btn small ghost';
    rqBtn.innerHTML='<span>طلبات التعديل</span> <span class="badge hidden" id="rqCount"></span>';
    mmBtn.parentNode.insertBefore(rqBtn,mmBtn.nextSibling);
    var mb=document.createElement('div');mb.className='modal-bg hidden';mb.id='rqModal';
    mb.innerHTML='<div class="modal-card"><div class="modal-head"><h2>طلبات تعديل الخطوط</h2>'
      +'<button class="icon-btn" id="rqClose" type="button">✕</button></div>'
      +'<div class="mut" style="margin-bottom:8px;font-size:12.5px">الطلبات اللي الموظفين بعتوها بعد ما استخدموا تعديلهم الواحد.</div>'
      +'<div class="modal-list" id="rqList"></div></div>';
    document.body.appendChild(mb);
    var rqList=document.getElementById('rqList'), rqCount=document.getElementById('rqCount');
    function escH(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
    function whenH(iso){ try{ var d=new Date(iso); return d.toLocaleDateString('ar-EG')+' '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}); }catch(e){ return ''; } }
    async function loadRequests(){
      try{
        var r=await fetch('/api/admin/requests'); if(!r.ok) return;
        var d=await r.json(); var items=d.items||[];
        if(items.length){ rqCount.textContent=items.length; rqCount.classList.remove('hidden'); }
        else rqCount.classList.add('hidden');
        if(!items.length){ rqList.innerHTML='<div class="mut" style="text-align:center;padding:14px">مفيش طلبات معلّقة</div>'; return; }
        rqList.innerHTML=items.map(function(q){
          return '<div class="card" style="margin:0">'
            +'<div class="line-head"><span class="nm">'+escH(q.name)+'</span><span class="badge">'+escH(q.code||'—')+'</span></div>'
            +'<div style="margin-top:8px;font-size:12.5px;line-height:1.95">'
            +'<div>من: <b>'+escH(q.fromLine||'—')+'</b> · '+escH(q.fromStop||'—')+'</div>'
            +'<div>إلى: <b>'+escH(q.toLine||'—')+'</b> · '+escH(q.toStop||'—')+'</div>'
            +'<div class="mut" style="font-size:11px">'+escH(whenH(q.at))+'</div></div>'
            +'<div style="display:flex;gap:8px;margin-top:10px">'
            +'<button class="btn small" type="button" data-acc="'+escH(q.id)+'">قبول</button>'
            +'<button class="btn small ghost" type="button" data-rej="'+escH(q.id)+'">رفض</button>'
            +'</div></div>';
        }).join('');
      }catch(e){}
    }
    async function decide(id,acc){
      try{
        await fetch(acc?'/api/admin/request/accept':'/api/admin/request/reject',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id})});
        await loadRequests();
        if(acc && typeof loadAdmin==='function'){ try{ await loadAdmin(); }catch(e){} }
      }catch(e){}
    }
    rqList.addEventListener('click',function(e){
      var a=e.target.closest('[data-acc]'), j=e.target.closest('[data-rej]');
      if(a){ e.preventDefault(); a.disabled=true; decide(a.getAttribute('data-acc'),true); }
      if(j){ e.preventDefault(); j.disabled=true; decide(j.getAttribute('data-rej'),false); }
    });
    rqBtn.addEventListener('click',function(){ mb.classList.remove('hidden'); rqList.innerHTML='<div class="mut">…</div>'; loadRequests(); });
    document.getElementById('rqClose').addEventListener('click',function(){ mb.classList.add('hidden'); });
    mb.addEventListener('click',function(e){ if(e.target===mb) mb.classList.add('hidden'); });
    new MutationObserver(function(){ if(!adminView.classList.contains('hidden')) loadRequests(); })
      .observe(adminView,{attributes:true,attributeFilter:['class']});
    /* polling متوقّف لما التاب يبقى مخفي: التاب المخفي ميكلّفش سيرفر */
    var rqTimer = null, rqLast = 0;
    function rqVisible(){ return !adminView.classList.contains('hidden') && !document.hidden; }
    function rqTick(){
      if(!rqVisible()) return;
      var now = Date.now();
      if(now - rqLast < 60000) return;
      rqLast = now;
      loadRequests();
    }
    function rqStart(){ if(rqTimer) return; rqTimer = setInterval(rqTick, 120000); }
    function rqStop(){ if(rqTimer){ clearInterval(rqTimer); rqTimer = null; } }
    document.addEventListener('visibilitychange', function(){
      if(document.hidden){ rqStop(); return; }
      if(rqVisible()){ rqLast = 0; loadRequests(); rqStart(); }
    });
    if(!document.hidden) rqStart();
    window.__loadRequests=loadRequests;
  }
})();


;

/* ===== preview additions: per-line share link, full line editor, add/delete with rider move ===== */
(function(){
  'use strict';
  var BASE = (location.protocol === 'file:') ? 'https://elsewedy-lines-c5qw.onrender.com' : location.origin;
  function E(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function toast(msg){
    var t = document.getElementById('pvToast');
    if(!t){ t=document.createElement('div'); t.id='pvToast'; t.className='pv-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove('on'); }, 2800);
  }
  function shareUrl(line){ return BASE + '/?line=' + line.id; }
  function copyText(txt){
    return new Promise(function(res){
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){res(true);}, function(){res(false);}); }
      else res(false);
    }).then(function(ok){
      if(ok) return true;
      try{ var ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); return true; }catch(e){ return false; }
    });
  }
  function shell(title){
    var bg = document.createElement('div'); bg.className='modal-bg pv-modal';
    bg.innerHTML = '<div class="modal-card"><div class="modal-head"><h2>'+E(title)+'</h2><button class="icon-btn pv-x" type="button">\u2715</button></div><div class="modal-list pv-body"></div></div>';
    bg.addEventListener('click', function(e){ if(e.target===bg) bg.remove(); });
    bg.querySelector('.pv-x').onclick = function(){ bg.remove(); };
    document.body.appendChild(bg);
    return { bg: bg, body: bg.querySelector('.pv-body') };
  }

  /* ---------- full line editor (edit + add) ---------- */
  function openLineModal(line){
    var isNew = !line;
    var stops = line ? (line.officialStops || []).slice() : [];
    var m = shell(isNew ? 'إضافة خط جديد' : 'تعديل الخط');
    m.body.innerHTML =
      '<div class="pv-grid">'+
        '<label class="pv-lbl">اسم الخط</label>'+
        '<input class="pv-name" maxlength="120" value="'+E(line?line.name:'')+'" placeholder="مثال: العاشر الإدارية - بقاء">'+
        '<div class="pv-2">'+
          '<div><label class="pv-lbl">ميعاد القيام</label><input class="pv-time" inputmode="numeric" value="'+E(line?(line.time||'').slice(0,5):'')+'" placeholder="06:10"></div>'+
          '<div><label class="pv-lbl">السعة (كراسي)</label><input class="pv-cap" inputmode="numeric" value="'+E(line&&line.capacity?line.capacity:'')+'" placeholder="0 = بدون حد"></div>'+
        '</div>'+
        '<label class="pv-lbl">اسم السائق</label>'+
        '<input class="pv-drv" maxlength="120" value="'+E(line?line.driver||'':'')+'" placeholder="اسم السائق (اختياري)">'+
        '<label class="pv-lbl">المحطات (<span class="pv-sc">'+stops.length+'</span>)</label>'+
        '<div class="pv-chips"></div>'+
        '<div class="pv-add"><input class="pv-stnew" placeholder="اسم المحطة الجديدة"><button class="btn small pv-stadd" type="button">إضافة</button></div>'+
        '<div class="pv-err hidden"></div>'+
        '<div class="pv-actions"><button class="btn pv-save" type="button">'+(isNew?'إنشاء الخط':'حفظ التعديلات')+'</button><button class="btn small ghost pv-cancel" type="button">إلغاء</button></div>'+
        (isNew ? '' : '<div class="pv-sep"></div><div class="pv-danger"><div class="pv-dn">منطقة الخطر</div><button class="btn pv-delbtn" type="button">\u062d\u0630\u0641 \u0627\u0644\u062e\u0637</button><div class="pv-dh">هيسألك تأكيد، ولو عليه موظفين هيسألك تنقلهم على أنهي خط الأول.</div></div>')+
      '</div>';
    var chips = m.body.querySelector('.pv-chips'), sc = m.body.querySelector('.pv-sc');
    function drawChips(){
      chips.innerHTML = stops.length ? stops.map(function(s,i){ return '<span class="pv-chip">'+E(s)+' <b data-i="'+i+'">\u2715</b></span>'; }).join('')
        : '<span class="pv-note">مفيش محطات — أضف محطة واحدة على الأقل.</span>';
      sc.textContent = stops.length;
      chips.querySelectorAll('b[data-i]').forEach(function(b){ b.onclick = function(){ stops.splice(+b.dataset.i,1); drawChips(); }; });
    }
    drawChips();
    m.body.querySelector('.pv-stadd').onclick = function(){
      var inp = m.body.querySelector('.pv-stnew'), v = inp.value.trim();
      if(v.length < 2) return;
      if(!stops.some(function(x){ return x === v; })) stops.push(v);
      inp.value=''; drawChips();
    };
    m.body.querySelector('.pv-stnew').addEventListener('keydown', function(e){ if(e.key==='Enter'){ e.preventDefault(); m.body.querySelector('.pv-stadd').click(); } });
    m.body.querySelector('.pv-cancel').onclick = function(){ m.bg.remove(); };
    var delBtn = m.body.querySelector('.pv-delbtn');
    if(delBtn){
      var S = function(k,v){ delBtn.style.setProperty(k,v,'important'); };
      S('background','transparent'); S('background-image','none'); S('box-shadow','none');
      S('border','1.5px solid rgba(200,16,46,.85)'); S('color','#FF8A95');
      S('font-weight','800'); S('border-radius','12px'); S('padding','11px'); S('width','100%'); S('font-size','14px');
      delBtn.onclick = function(){ m.bg.remove(); openDeleteModal(line); };
    }
    m.body.querySelector('.pv-save').onclick = async function(){
      var err = m.body.querySelector('.pv-err'); err.classList.add('hidden');
      var name = m.body.querySelector('.pv-name').value.trim();
      var time = m.body.querySelector('.pv-time').value.trim();
      var cap  = m.body.querySelector('.pv-cap').value.trim();
      var drv  = m.body.querySelector('.pv-drv').value.trim();
      var show = function(msg){ err.textContent = msg; err.classList.remove('hidden'); };
      if(name.length < 2) return show('اسم الخط لازم يكون حرفين على الأقل.');
      if(ADMIN_DATA.lines.some(function(x){ return (!line || x.id!==line.id) && String(x.name).trim()===name; })) return show('فيه خط بنفس الاسم بالفعل.');
      if(isNew && stops.length < 1) return show('أضف محطة واحدة على الأقل.');
      if(time && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(time)) return show('الميعاد لازم يكون بالشكل 06:10.');
      this.disabled = true;
      try{
        if(isNew){
          var j = await api('/api/admin/line/add', { name: name, stops: stops });
          if(j && j.id) await api('/api/admin/line/update', { id: j.id, time: time, capacity: cap, driver: drv });
        } else {
          await api('/api/admin/line/update', { id: line.id, name: name, time: time, capacity: cap, driver: drv });
          var cur = line.officialStops || [];
          var jobs = [];
          cur.forEach(function(s){ if(stops.indexOf(s) < 0) jobs.push(api('/api/admin/line/stops', { lineId: line.id, op:'remove', name: s })); });
          stops.forEach(function(s){ if(cur.indexOf(s) < 0) jobs.push(api('/api/admin/line/stops', { lineId: line.id, op:'add', name: s })); });
          await Promise.all(jobs);
        }
        m.bg.remove();
        await loadAdmin();
        toast(isNew ? 'تم إنشاء الخط' : 'تم حفظ التعديلات');
      }catch(e){ this.disabled = false; show('مش عارف أحفظ التعديل — جرّب تاني.'); }
    };
  }

  /* ---------- delete with rider move ---------- */
  function openDeleteModal(line){
    var n = line.riders.length;
    var others = ADMIN_DATA.lines.filter(function(l){ return l.id !== line.id; });
    var m = shell('حذف الخط');
    var opts = others.map(function(l){ return '<option value="'+E(l.id)+'">'+E(l.name)+' ('+l.riders.length+')</option>'; }).join('');
    m.body.innerHTML =
      '<div class="pv-grid">'+
        '<div class="pv-warn">هتحذف الخط \u00ab'+E(line.name)+'\u00bb نهائيًا.</div>'+
        (n ? '<div class="pv-count"><b>'+n+'</b> موظف مسجل على الخط ده.</div>'+
             '<label class="pv-lbl">هينقلوا على أنهي خط؟</label>'+
             '<select class="pv-target">'+opts+'</select>'+
             '<div class="pv-note">هيتنقلوا بنفس بياناتهم (الاسم والكود والشركة) على أول محطة في الخط الجديد، وبعدها الخط يتحذف. العملية تتسجل في سجل العمليات.</div>'
           : '<div class="pv-count">مفيش موظفين على الخط، ينفع يتحذف على طول.</div>')+
        '<div class="pv-actions">'+
          '<button class="btn pv-del pv-go" type="button">'+(n ? 'انقل '+n+' موظف واحذف الخط' : 'تأكيد الحذف')+'</button>'+
          '<button class="btn small ghost pv-cancel" type="button">إلغاء</button>'+
        '</div>'+
        '<div class="pv-err hidden"></div>'+
      '</div>';
    m.body.querySelector('.pv-cancel').onclick = function(){ m.bg.remove(); };
    m.body.querySelector('.pv-go').onclick = async function(){
      var btn = this; btn.disabled = true;
      var err = m.body.querySelector('.pv-err');
      try{
        if(n){
          var target = m.body.querySelector('.pv-target').value;
          for(var i=0;i<line.riders.length;i++){
            await api('/api/admin/rider/update', { id: line.riders[i].id, lineId: target });
          }
        }
        await api('/api/admin/line/delete', { id: line.id });
        m.bg.remove(); await loadAdmin();
        toast('تم حذف الخط' + (n ? ' ونقل '+n+' موظف' : ''));
      }catch(e){ btn.disabled = false; err.textContent = 'حصلت مشكلة أثناء الحذف — مفيش تغيير اتحفظ، جرّب تاني.'; err.classList.remove('hidden'); }
    };
  }

  /* ---------- card decoration: share link + editor buttons ---------- */
  function decorateCards(){
    var box = document.getElementById('linesList'); if(!box || typeof ADMIN_DATA === 'undefined' || !ADMIN_DATA) return;
    box.querySelectorAll('.card').forEach(function(card){
      if(card.getAttribute('data-pv') === '1') return;
      var nmEl = card.querySelector('.nm'); if(!nmEl) return;
      var line = (ADMIN_DATA.lines||[]).filter(function(l){ return l.name === nmEl.textContent; })[0];
      if(!line) return;
      card.setAttribute('data-pv','1');
      var row = card.querySelector('.line-head > div:last-child') || card.querySelector('.line-head');
      var eb = card.querySelector('[data-editline]');
      if(eb){ eb.textContent = 'تعديل الخط'; eb.onclick = function(ev){ ev.stopPropagation(); openLineModal(line); }; }
      var db = card.querySelector('[data-delline]');
      if(db){ db.onclick = function(ev){ ev.stopPropagation(); openDeleteModal(line); }; }
      var tg = card.querySelector('[data-tg]');
      if(tg && !card.querySelector('[data-pvdel]')){
        var kb = document.createElement('button');
        kb.type='button'; kb.className='btn small ghost'; kb.setAttribute('data-pvdel','');
        kb.textContent = '\u062d\u0630\u0641 \u0627\u0644\u062e\u0637';
        var K = function(k,v){ kb.style.setProperty(k,v,'important'); };
        K('background','transparent'); K('background-image','none'); K('box-shadow','none');
        K('border','1.5px solid rgba(200,16,46,.75)'); K('color','#FF8A95'); K('font-weight','800');
        kb.onclick = function(ev){ ev.stopPropagation(); openDeleteModal(line); };
        tg.parentNode.insertBefore(kb, tg.nextSibling);
      }
      var sb = document.createElement('button');
      sb.type='button'; sb.className='btn small ghost'; sb.setAttribute('data-share',''); sb.textContent='نسخ لينك التسجيل';
      sb.onclick = function(ev){
        ev.stopPropagation();
        var url = shareUrl(line);
        copyText(url).then(function(){ toast('اتنسخ: ' + url); });
      };
      if(row) row.appendChild(sb);
      var bar = document.createElement('div');
      bar.className = 'pv-sharebar hidden';
      bar.innerHTML = '<code>'+E(shareUrl(line))+'</code><button class="btn small" type="button">نسخ</button>';
      bar.querySelector('button').onclick = function(ev){ ev.stopPropagation(); copyText(shareUrl(line)).then(function(){ toast('اتنسخ: ' + shareUrl(line)); }); };
      var head = card.querySelector('.line-head');
      if(head) head.parentNode.insertBefore(bar, head.nextSibling);
      sb.addEventListener('dblclick', function(){ bar.classList.toggle('hidden'); });
    });
  }
  var _renderAdmin = renderAdmin;
  renderAdmin = function(){ _renderAdmin.apply(this, arguments); try{ decorateCards(); }catch(e){} };

  /* ---------- add-line card in the toolbar opens the full editor ---------- */
  function hookAdd(){
    var ah = document.getElementById('addLineHead');
    if(ah && !ah.getAttribute('data-pvaddline')){
      ah.setAttribute('data-pvaddline','1');
      ah.onclick = function(ev){ ev.stopPropagation(); openLineModal(null); };
    }
  }
  setTimeout(hookAdd, 60);
  document.addEventListener('DOMContentLoaded', hookAdd);

  /* ---------- add-line button in the toolbar ---------- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-pvaddline]');
    if(b){ e.preventDefault(); openLineModal(null); }
  }, true);

  /* ---------- deep link: ?line=<id> preselects the line on the registration form ---------- */
  function deepLink(){
    var id = null;
    try{ id = new URLSearchParams(location.search).get('line'); }catch(e){}
    if(!id || !LINES || !LINES.length) return;
    var l = LINES.filter(function(x){ return x.id === id; })[0];
    if(!l) return;
    try{ dd1.setId(l.id); }catch(e){}
    document.documentElement.classList.add('form-open');
    setTimeout(function(){
      var f = document.getElementById('regFormCard');
      if(f) f.scrollIntoView({ block:'start' });
      toast('الخط متحدد: ' + l.name);
    }, 200);
  }
  var _loadPublic = loadPublic;
  loadPublic = async function(){ var r = await _loadPublic.apply(this, arguments); deepLink(); return r; };
  var tries = 0;
  var t = setInterval(function(){ if(LINES && LINES.length){ clearInterval(t); deepLink(); } else if(++tries > 40){ clearInterval(t); } }, 250);
})();

;

/* ===== seating panel: «الممر» (flat seat chart, selected rider marked in place) ===== */
(function(){
  var V = 'B';
  var NS='http://www.w3.org/2000/svg';
  function el(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
  function txt(x,y,s,size,fill,anchor,weight){
    var t=el('text',{x:x,y:y,'text-anchor':anchor||'middle','font-size':size,fill:fill,
      'font-family':"'Noto Kufi Arabic','Segoe UI',Tahoma,sans-serif",'font-weight':weight||400});
    t.textContent=s; return t;
  }
  function fig(cx, cy, s, cls, ri){
    var g = el('g', {'class':'seatfig '+cls, 'data-ri': (ri===undefined||ri<0?'':ri)});
    g.appendChild(el('circle',{cx:cx, cy:cy-s*0.60, r:s*0.40,'class':'fig-head'}));
    var w=s*0.74, top=cy-s*0.12, h=s*0.66, r=s*0.28;
    g.appendChild(el('path',{'d':'M '+(cx-w)+' '+(top+h)+' L '+(cx-w)+' '+(top+r)+' Q '+(cx-w)+' '+top+' '+(cx-w+r)+' '+top+
      ' L '+(cx+w-r)+' '+top+' Q '+(cx+w)+' '+top+' '+(cx+w)+' '+(top+r)+' L '+(cx+w)+' '+(top+h)+' Z','class':'fig-body'}));
    return g;
  }
  function nameOf(rid){
    try { if (rid>=0 && typeof LV_RIDERS!=='undefined' && LV_RIDERS[rid]) return String(LV_RIDERS[rid].name||''); } catch(e){}
    return '';
  }
  window.lvScene = function(cap, seatIds, standIds){
    var W=1000;
    var filled=(seatIds||[]).length;
    var total=Math.max(Math.min(cap||0,60), Math.ceil(filled/4)*4, 8);
    var rows=Math.max(2, Math.ceil(total/4));
    var pitch = V==='C' ? 96 : 88;
    var H = 150 + rows*pitch + 56;
    var svg=el('svg',{'class':'lv-scene bm-'+V,'viewBox':'0 0 '+W+' '+H,'xmlns':NS,'role':'img'});
    // shell
    svg.appendChild(el('rect',{x:24,y:18,width:W-48,height:H-36,rx:34,fill:'rgba(255,255,255,.015)',stroke:'rgba(255,255,255,.10)','stroke-width':2}));
    svg.appendChild(el('path',{'d':'M 120 20 L 880 20 L 830 92 L 170 92 Z',fill:'rgba(150,190,255,.05)',stroke:'rgba(255,255,255,.09)','stroke-width':1.4}));
    svg.appendChild(fig(110, 66, 40, 'fig-driver', -1));
    svg.appendChild(txt(880, 62, 'مقدمة الأتوبيس', 15, 'rgba(255,255,255,.28)', 'end'));
    // aisle (centre)
    var aisleX = W/2, aisleW = V==='C' ? 150 : 190;
    svg.appendChild(el('rect',{x:aisleX-aisleW/2,y:112,width:aisleW,height:H-152,rx:16,fill:'rgba(255,255,255,.012)',stroke:'rgba(255,255,255,.05)','stroke-width':1}));
    var colX = V==='C' ? [190, 380, 620, 810] : [236, 392, 608, 764];
    var y0=132, sW = V==='C' ? 182 : 138, sH= V==='C' ? 84 : 68;
    for (var r=0;r<rows;r++){
      for (var c=0;c<4;c++){
        var idx=r*4+c; if(idx>=total) continue;
        var cx=colX[c], cy=y0+r*pitch+sH/2;
        var on=idx<filled, rid = on ? (seatIds[idx]!==undefined?seatIds[idx]:-1) : -1;
        var g = el('g',{'class':'seat'+(on?' on':' empty')});
        g.appendChild(el('rect',{'class':'seat-tile',x:cx-sW/2,y:cy-sH/2,width:sW,height:sH,rx:14,
          fill: on?'rgba(104,148,232,.22)':'rgba(255,255,255,.038)',
          stroke: on?'rgba(150,192,255,.62)':'rgba(150,182,236,.32)','stroke-width': on?1.8:1.6,
          'stroke-dasharray': on?'':'7 5'}));
        if(on){
          if (V==='C'){
            g.appendChild(fig(cx, cy-12, 34, 'fig-on', rid));
            var nm = nameOf(rid);
            var short = nm.length>14 ? nm.slice(0,14)+'…' : nm;
            var nmEl=txt(cx, cy+26, short, 19, 'rgba(238,243,255,.94)', 'middle', 700); nmEl.setAttribute('textLength', String(sW-18)); nmEl.setAttribute('lengthAdjust','spacingAndGlyphs'); g.appendChild(nmEl);
          } else {
            g.appendChild(fig(cx, cy+2, 38, 'fig-on', rid));
          }
        }
        svg.appendChild(g);
      }
    }
    return {svg: new XMLSerializer().serializeToString(svg), drawn: total, rows: rows};
  };
})();

;

/* ===== rider detail: A = full-page profile, B = organised sheet ===== */
(function(){
  function L(ar, en){ try { return (lang === 'en') ? en : ar; } catch(e){ return ar; } }
  var SAVE_Y = 0, R_EL = null, PAGE = null, SHEET = null;

  function variant(){
    try { var p = new URLSearchParams(location.search).get('rdv'); return (p === 'A' || p === 'a') ? 'A' : 'B'; } catch(e){ return 'B'; }
  }
  function initials(n){
    var s = String(n || '').trim();
    if(!s) return '•';
    var parts = s.split(/\s+/);
    return (parts[0].charAt(0) + (parts[1] ? parts[1].charAt(0) : '')).slice(0,2);
  }
  function val(v, mono){
    var empty = (v === undefined || v === null || String(v).trim() === '');
    return '<span class="v' + (empty ? ' empty' : '') + (mono ? ' mono' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(v))) + '</span>';
  }
  function pRow(k, v, mono){
    return '<div class="rdp-row"><span class="k">' + esc(k) + '</span>' + val(v, mono) + '</div>';
  }
  function sCell(k, v, mono, wide){
    var empty = (v === undefined || v === null || String(v).trim() === '');
    return '<div class="rds-cell' + (wide ? ' wide' : '') + '"><span>' + esc(k) + '</span><b class="'
      + (empty ? 'empty' : '') + (mono ? ' mono' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(v))) + '</b></div>';
  }
  function lineOf(r){ try { return lvLine(r.lineId) || {}; } catch(e){ return {}; } }
  function timeOf(v){ return lvHHMM(v) || v; }

  /* ---------- shared actions ---------- */
  function doEdit(){
    var r = R_EL; close(); if(r) openEdit(r);
  }
  function doDelete(){
    var r = R_EL; if(!r) return;
    if(!confirm(t('confirmDel'))) return;
    api('/api/admin/rider/delete', { id: r.id }).then(function(){ close(); return loadAdmin(); }).catch(function(){});
  }

  /* ---------- A: full page ---------- */
  function buildPage(){
    if(PAGE) return;
    PAGE = document.createElement('div');
    PAGE.className = 'rdp hidden';
    PAGE.id = 'rdPage';
    PAGE.innerHTML = '<div class="rdp-bar">'
      + '<button class="rdp-back" type="button" id="rdpBack">\u203A</button>'
      + '<h2>' + L('بيانات الموظف','Employee details') + '</h2></div>'
      + '<div class="rdp-body" id="rdpBody"></div>'
      + '<div class="rdp-actions">'
      + '<button class="btn rd-edit" type="button" id="rdpEdit">' + L('تعديل','Edit') + '</button>'
      + '<button class="btn rd-del" type="button" id="rdpDel">' + L('مسح','Delete') + '</button></div>';
    document.body.appendChild(PAGE);
    document.getElementById('rdpBack').onclick = close;
    document.getElementById('rdpEdit').onclick = doEdit;
    document.getElementById('rdpDel').onclick = doDelete;
  }
  function renderPage(r){
    buildPage();
    var line = lineOf(r);
    var h = '<div class="rdp-hero"><div class="rdp-av">' + esc(initials(r.name)) + '</div>'
      + '<div class="rdp-id"><h1>' + (r.name ? esc(r.name) : L('من غير اسم','no name')) + '</h1>'
      + '<div class="sub"><b>#' + (r.code ? esc(r.code) : '—') + '</b>'
      + (r.company ? ' • ' + esc(r.company) : '') + '</div></div></div>';

    h += '<div class="rdp-card"><h3>' + L('بيانات أساسية','Basics') + '</h3>';
    h += pRow(L('الاسم','Name'), r.name);
    h += pRow(L('الكود','Code'), r.code, true);
    h += pRow(L('الشركة','Company'), r.company);
    h += pRow(L('القسم','Department'), r.department);
    h += pRow(L('نوع الراكب','Rider type'), r.rtype === 'external' ? L('من خارج الشركة','external') : L('موظف بالسويدي','Elsewedy employee'));
    h += pRow(L('نوع التسجيل','Registration kind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'));
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('الخط','Line') + '</h3>';
    h += pRow(L('الخط','Line'), line.name || '');
    h += pRow(L('محطة الركوب','Boarding stop'), r.stop);
    h += pRow(L('ميعاد الركوب','Boarding time'), timeOf(r.time));
    h += pRow(L('ترتيب المحطة في الخط','Stop position'), (r.stopPos !== undefined && r.stopPos !== null && +r.stopPos !== 999) ? r.stopPos : '');
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('الورديات','Shifts') + '</h3>';
    h += pRow(L('الوردية التانية — الخط','Second shift — line'), r.line2);
    h += pRow(L('الوردية التانية — المحطة','Second shift — stop'), r.stop2);
    h += pRow(L('الوردية التانية — الميعاد','Second shift — time'), timeOf(r.time2));
    h += pRow(L('الوردية التالتة — الخط','Third shift — line'), r.line3);
    h += pRow(L('الوردية التالتة — المحطة','Third shift — stop'), r.stop3);
    h += pRow(L('الوردية التالتة — الميعاد','Third shift — time'), timeOf(r.time3));
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('بيانات التسجيل','Record') + '</h3>';
    h += pRow(L('تاريخ التسجيل','Registered at'), r.createdAt ? fmtAt(r.createdAt) : '');
    h += pRow(L('رقم التسجيل','Record id'), r.id, true);
    h += pRow(L('مقفول بعد تعديل الموظف','Locked after employee edit'), r.selfLocked ? L('أيوه','yes') : L('لأ','no'));
    h += pRow(L('تاريخ تعديل الموظف','Employee edit date'), r.selfEditedAt ? fmtAt(r.selfEditedAt) : '');
    h += '</div>';
    document.getElementById('rdpBody').innerHTML = h;
    PAGE.classList.remove('hidden');
    PAGE.scrollTop = 0;
  }

  /* ---------- B: organised sheet ---------- */
  function buildSheet(){
    if(SHEET) return;
    SHEET = document.createElement('div');
    SHEET.className = 'modal-bg hidden';
    SHEET.id = 'rdsModal';
    SHEET.innerHTML = '<div class="modal-card rds-card">'
      + '<div class="modal-head"><h2>' + L('بيانات الموظف','Employee details') + '</h2>'
      + '<button class="icon-btn" type="button" id="rdsClose">\u2715</button></div>'
      + '<div class="modal-list" id="rdsBody"></div>'
      + '<div class="rds-actions">'
      + '<button class="btn rd-edit" type="button" id="rdsEdit">' + L('تعديل','Edit') + '</button>'
      + '<button class="btn rd-del" type="button" id="rdsDel">' + L('مسح','Delete') + '</button></div></div>';
    document.body.appendChild(SHEET);
    SHEET.addEventListener('click', function(e){ if(e.target === SHEET) close(); });
    document.getElementById('rdsClose').onclick = close;
    document.getElementById('rdsEdit').onclick = doEdit;
    document.getElementById('rdsDel').onclick = doDelete;
  }
  function chip(txt, mut){
    var empty = (txt === undefined || txt === null || String(txt).trim() === '');
    return '<span class="rds-chip' + (empty || mut ? ' mut' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(txt))) + '</span>';
  }
  function renderSheet(r){
    buildSheet();
    var line = lineOf(r);
    var h = '<div class="rds-sum"><div class="rds-av">' + esc(initials(r.name)) + '</div>'
      + '<div class="rds-id"><b>' + (r.name ? esc(r.name) : L('من غير اسم','no name')) + '</b>'
      + '<span>#' + (r.code ? esc(r.code) : '—') + (r.company ? ' • ' + esc(r.company) : '') + '</span></div></div>';

    h += '<div class="rds-chips">'
      + chip(line.name || L('الخط مش مسجل','line not recorded'))
      + chip(r.stop) + chip(timeOf(r.time)) + '</div>';

    h += '<div class="rds-sec">' + L('بيانات أساسية','Basics') + '</div><div class="rds-grid">';
    h += sCell(L('الشركة','Company'), r.company);
    h += sCell(L('القسم','Department'), r.department);
    h += sCell(L('نوع الراكب','Rider type'), r.rtype === 'external' ? L('من خارج الشركة','external') : L('موظف بالسويدي','Elsewedy employee'));
    h += sCell(L('نوع التسجيل','Kind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'));
    h += '</div>';

    h += '<div class="rds-sec">' + L('الخط','Line') + '</div><div class="rds-grid">';
    h += sCell(L('الخط','Line'), line.name || '', false, true);
    h += sCell(L('محطة الركوب','Boarding stop'), r.stop);
    h += sCell(L('ميعاد الركوب','Boarding time'), timeOf(r.time));
    h += sCell(L('ترتيب المحطة في الخط','Stop position'), (r.stopPos !== undefined && r.stopPos !== null && +r.stopPos !== 999) ? r.stopPos : '', false, true);
    h += '</div>';

    h += '<div class="rds-sec">' + L('الورديات','Shifts') + '</div><div class="rds-grid">';
    h += sCell(L('الوردية التانية — الخط','Shift 2 line'), r.line2);
    h += sCell(L('الوردية التانية — المحطة','Shift 2 stop'), r.stop2);
    h += sCell(L('الوردية التانية — الميعاد','Shift 2 time'), timeOf(r.time2));
    h += sCell(L('الوردية التالتة — الخط','Shift 3 line'), r.line3);
    h += sCell(L('الوردية التالتة — المحطة','Shift 3 stop'), r.stop3);
    h += sCell(L('الوردية التالتة — الميعاد','Shift 3 time'), timeOf(r.time3));
    h += '</div>';

    h += '<div class="rds-sec">' + L('بيانات التسجيل','Record') + '</div><div class="rds-grid">';
    h += sCell(L('تاريخ التسجيل','Registered at'), r.createdAt ? fmtAt(r.createdAt) : '');
    h += sCell(L('رقم التسجيل','Record id'), r.id, true);
    h += sCell(L('مقفول بعد تعديل الموظف','Locked'), r.selfLocked ? L('أيوه','yes') : L('لأ','no'));
    h += sCell(L('تاريخ تعديل الموظف','Employee edit date'), r.selfEditedAt ? fmtAt(r.selfEditedAt) : '');
    h += '</div>';

    document.getElementById('rdsBody').innerHTML = h;
    SHEET.classList.remove('hidden');
    document.getElementById('rdsBody').scrollTop = 0;
  }

  function open(r){
    R_EL = r;
    if(variant() === 'B') renderSheet(r); else renderPage(r);
  }
  function close(){
    var was = false;
    if(PAGE && !PAGE.classList.contains('hidden')){ PAGE.classList.add('hidden'); was = true; }
    if(SHEET && !SHEET.classList.contains('hidden')){ SHEET.classList.add('hidden'); was = true; }
    R_EL = null;
    if(was){ try { window.scrollTo(0, SAVE_Y); } catch(e){} }
  }

  var _lvBindScene = lvBindScene;
  lvBindScene = function(riders){
    _lvBindScene.apply(this, arguments);
    var box = document.getElementById('lvRiders');
    if(!box) return;
    box.onclick = function(ev){
      var el = ev.target && ev.target.closest ? ev.target.closest('.lv-r') : null;
      if(!el) return;
      var ri = +el.getAttribute('data-ri');
      if(!(ri >= 0)) return;
      var r = (typeof LV_RIDERS !== 'undefined' && LV_RIDERS[ri]) ? LV_RIDERS[ri] : null;
      if(!r) return;
      try { lvSelect(ri); } catch(e){}
      SAVE_Y = window.scrollY || window.pageYOffset || 0;
      open(r);
    };
  };
})();

/* ---------- line cards: sheet (2026-12-14) ---------- */
var LS_COL={'إيجيتك':'#4d7fd6','الألمونيوم':'#e0526b','بروفيشنال':'#E8A632','العربيه الكابلات':'#3f9c86',
 'الاسلاك':'#5f8ed0','المتحدة للصناعات':'#b07a3c','الهندسية':'#a273b5','بيدي وير':'#7fa3c0','العالمية':'#3f9fa8'};
function lsHH(v){ var m=String(v==null?'':v).match(/^(\d{1,2}):(\d{2})/); return m?(('0'+m[1]).slice(-2)+':'+m[2]):''; }
function lsBuild(){
  if (document.getElementById('lsSheet')) return;
  var d=document.createElement('div'); d.id='lsSheet';
  d.innerHTML='<div class="ls-scrim" data-ls-close></div>'+
    '<div class="ls-panel" role="dialog" aria-modal="true">'+
      '<div class="ls-hd">'+
        '<button class="ls-back" type="button" data-ls-close aria-label="رجوع"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>'+
        '<div class="ls-t"><h2 id="lsName"></h2><div class="ls-meta" id="lsMeta"></div></div>'+
        '<span class="ls-adm">الإدارة</span>'+
      '</div>'+
      '<div class="ls-body" id="lsBody"></div>'+
    '</div>';
  document.body.appendChild(d);
  d.addEventListener('click',function(e){ if(e.target.closest('[data-ls-close]')) lsClose(); });
}
function lsDetailHTML(l){
  var rs=l.riders||[], g={}, order=[];
  rs.forEach(function(r){ var s=r.stop||'بدون محطة'; if(!g[s]){g[s]=[];order.push(s);} g[s].push(r); });
  var cm={}; rs.forEach(function(r){var c=r.company||'—'; cm[c]=(cm[c]||0)+1;});
  var cs=Object.keys(cm).map(function(k){return [k,cm[k]];}).sort(function(a,b){return b[1]-a[1];});
  var h='<div class="ls-stats">'+
    '<div><b class="num">'+rs.length+'</b><span>مسجل</span></div>'+
    '<div><b class="num">'+l.stops.length+'</b><span>محطة على الخط</span></div>'+
    '<div><b class="num">'+order.length+'</b><span>محطة فيها مسجلين</span></div>'+
    '<div><b class="num">'+(lsHH(l.time)||'—')+'</b><span>ميعاد الخط</span></div>'+
    '</div>';
  if(cs.length) h+='<div class="ls-comps">'+cs.map(function(c){
    return '<div><i style="background:'+(LS_COL[c[0]]||'#8fa0b8')+'"></i>'+esc(c[0])+'<b class="num">'+c[1]+'</b></div>';}).join('')+'</div>';
  h+='<div class="ls-pl"><div class="ls-plh"><span>المسجلين على الخط</span><b class="num">'+rs.length+'</b></div>';
  if(!rs.length) h+='<div class="ls-empty">'+t('noRiders')+'</div>';
  var j=0;
  order.forEach(function(s){
    h+='<div class="ls-grp"><span>'+esc(s)+'</span><b class="num">'+g[s].length+'</b></div>';
    h+=g[s].map(function(r){
      var times=[r.time,r.time2,r.time3].map(lsHH).filter(Boolean), uniq=[];
      times.forEach(function(x){ if(uniq.indexOf(x)<0) uniq.push(x); });
      var sub=[r.department||'', r.kind==='flex'?t('kFlex'):t('kFixed')].filter(Boolean).join(' · ');
      return '<div class="ls-per" style="--j:'+(j>18?18:j++)+'">'+
        '<span class="ls-code num">'+(r.code?esc(r.code):'—')+'</span>'+
        '<span class="ls-pn">'+esc(r.name)+'</span>'+
        '<span class="ls-pc"><i style="background:'+(LS_COL[r.company]||'#8fa0b8')+'"></i>'+esc(r.company||'—')+'</span>'+
        '<span class="ls-ps">'+esc(sub)+'</span>'+
        '<span class="ls-tm num">'+(uniq.length?uniq.join(' · '):'—')+'</span>'+
        '</div>';
    }).join('');
  });
  h+='</div>';
  h+='<div class="ls-foot"><button class="btn small" type="button" id="lsFull">الجدول الكامل والتعديل</button></div>';
  return h;
}
function openLineSheet(l){
  lsBuild();
  var sh=document.getElementById('lsSheet');
  document.getElementById('lsName').textContent=l.name;
  document.getElementById('lsMeta').textContent=[l.stops.length+' محطة', l.time?('ميعاد '+lsHH(l.time)):'', l.carType||'', l.tripStatus||''].filter(Boolean).join(' · ');
  document.getElementById('lsBody').innerHTML=lsDetailHTML(l);
  sh.classList.add('on'); document.body.style.overflow='hidden';
  document.getElementById('lsBody').scrollTop=0;
  var b=document.getElementById('lsFull');
  if(b) b.onclick=function(){ var id=l.id; lsClose(); openLine(id); };
}
function lsClose(){
  var sh=document.getElementById('lsSheet'); if(!sh) return;
  sh.classList.remove('on'); document.body.style.overflow='';
}
document.addEventListener('keydown',function(e){ if(e.key==='Escape') lsClose(); });

/* ===== شكل فقط: شريط الفورم (رجوع + كود QR) ونافذة QR كبيرة ===== */
(function(){
  if(document.getElementById('qrModal')) return;
  var img=document.querySelector('.dlcard-qr img');
  var src=img?img.getAttribute('src'):'/qr.png';
  var host=location.host;

  var m=document.createElement('div');
  m.id='qrModal'; m.className='qr-modal hidden';
  m.innerHTML='<div class="qr-box" role="dialog" aria-modal="true" aria-label="كود QR">'
    +'<div class="qr-head"><b>امسح الكود تفتح الموقع على موبايلك</b>'
    +'<button type="button" class="qr-close" id="qrClose" aria-label="إغلاق">\u2715</button></div>'
    +'<div class="qr-img"><img src="'+src+'" alt="QR — '+host+'"></div>'
    +'<div class="qr-host">'+host+'</div>'
    +'<div class="qr-acts"><a class="qr-dl" id="qrDownload" href="'+src+'" download="elsewedy-lines-qr.png">تحميل الكود</a>'
    +'<button type="button" class="qr-cancel" id="qrCancel">إغلاق</button></div>'
    +'</div>';
  document.body.appendChild(m);

  function closeQr(){ m.classList.add('hidden'); }
  function openQr(){ m.classList.remove('hidden'); }
  m.addEventListener('click',function(e){ if(e.target===m) closeQr(); });
  var qc=document.getElementById('qrClose'); if(qc) qc.addEventListener('click',closeQr);
  var qx=document.getElementById('qrCancel'); if(qx) qx.addEventListener('click',closeQr);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeQr(); });

  function qrBtn(id){
    var b=document.createElement('button');
    b.type='button'; b.id=id; b.className='qr-open';
    b.innerHTML='<span class="qr-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;display:block"><rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><path d="M14 14h3v3h-3zM20.5 14v2M14 20.5h2M20.5 19.5v1"/></svg></span><span>كود QR</span>';
    b.addEventListener('click',openQr);
    return b;
  }

  var f=document.getElementById('regFormCard');
  if(f&&!document.getElementById('regTopBar')){
    var bar=document.createElement('div'); bar.className='reg-topbar'; bar.id='regTopBar';
    var back=document.createElement('button');
    back.type='button'; back.id='regBackBtn'; back.className='reg-back';
    back.innerHTML='<span class="ar" aria-hidden="true">\u2192</span><span>رجوع للقايمة</span>';
    back.addEventListener('click',function(){
      var g=document.getElementById('mdGoReg'); if(g) g.click();
      var sb=document.getElementById('selfBody'); if(sb) sb.classList.remove('hidden');
    });
    bar.appendChild(back);
    bar.appendChild(qrBtn('qrOpenReg'));
    f.insertBefore(bar,f.firstChild);
  }

  var et=document.querySelector('#editView .ed-top');
  if(et&&!document.getElementById('qrOpenEdit')) et.appendChild(qrBtn('qrOpenEdit'));
})();

'use strict';
const $ = id => document.getElementById(id);
const I = {
  ar:{heroEyebrow:'خدمات النقل الداخلي',heroTitle:'سجّل خط سيرك',heroLede:'اختار الخط، حدّد محطة الركوب والميعاد، وأكّد بياناتك في صفحة واحدة.',heroStatus:'الخدمة متاحة · تسجيل في خط سير',row1t:'تسجيل في خط سير',row1s:'للموظفين الجدد على الخط',row2s:'لو عندك تسجيل موجود',secRide:'بيانات الركوب',secEmp:'بيانات الموظف',title:'خطوط سير العربيات',subtitle:'السويدي إيجيتك — تسجيل الموظفين في خطوط النقل',regTitle:'تسجيل في خط سير',regHint:'اختار الخط ومحطة الركوب واكتب بياناتك. هتظهر في قايمة الخط فورًا.',fType:'نوع الراكب',tEmp:'موظف بالسويدي',tExt:'من خارج الشركة',fLine:'خط السير',fStop:'محطة الركوب',stopPh:'اكتب محطة الركوب',fTime:'ميعاد الركوب',fName:'الاسم',fCode:'الكود',fCodeOpt:'الكود (اختياري)',fCompany:'الشركة',fDept:'القسم',deptPh:'اكتب القسم',companyNote:'الشركة: السويدي (تلقائي)',companyEmp:'السويدي',badgeExt:'خارجي',fKind:'الحالة',companiesTitle:'شركات السويدي التابعة',compAdd:'إضافة',compPh:'اسم الشركة الجديدة',confirmCompDel:'تمسح الشركة دي من القايمة؟',kFixed:'ثابت',kFlex:'متغير',kindNote:'ثابت: بتنزل وردية أولى ثابتة كل يوم.\nمتغير: بتنزل ورديات مختلفة (ورادي).',shift2:'الوردية التانية',shift3:'الوردية التالتة',errStop2:'اكتب محطة الركوب في الوردية التانية',errTime2:'اختار ميعاد الركوب في الوردية التانية',errStop3:'اكتب محطة الركوب في الوردية التالتة',errTime3:'اختار ميعاد الركوب في الوردية التالتة',errLine2:'اختار خط الوردية التانية',errLine3:'اختار خط الوردية التالتة',colLine2:'خط الوردية التانية',colStop2:'محطة الوردية التانية',colTime2:'ميعاد الوردية التانية',colLine3:'خط الوردية التالتة',colStop3:'محطة الوردية التالتة',colTime3:'ميعاد الوردية التالتة',submit:'تسجيل',done:'تم التسجيل ✔',again:'تسجيل موظف تاني',adminLogin:'دخول المسؤول',adminSub:'متابعة الخطوط وتسجيل الحضور',qrDl:'تحميل الكود',loginTitle:'دخول المسؤول',loginHint:'المنطقة دي لمسؤول النقل بس',fRole:'نوع الحساب',roleAdmin:'مسؤول',roleViewer:'متابع',fUser:'اسم المستخدم',fPass:'كلمة السر',loginBtn:'دخول',loginErr:'بيانات الدخول غير صحيحة',back:'رجوع للتسجيل',sLines:'خط نشط',sRiders:'موظف مسجل',sToday:'سجل النهارده',expAll:'تنزيل Excel كل الخطوط',logout:'خروج',foot:'ELSEWEDY ELECTRIC — Egytech Transport Lines',qrHint:'امسح الكود تفتح الموقع على موبايلك',searchPh:'ابحث عن الخط…',empSearchPh:'ابحث عن موظف بالاسم أو الكود…',stopLabel:'المحطة',stopSearchPh:'ابحث عن محطة أو اختار من القائمة…',stopsAll:'كل المحطات',stopNone:'مفيش موظفين على محطة بالاسم ده',selfTitle:'عدّل محطة ركوبك',selfLocked:'محطتك اتعدلت مرة واحدة ومقفولة. لو محتاج تغيير تاني كلم مسؤول النقل.',selfLockedHead:'تم تعديل المحطة',unlockBtn:'فتح التعديل للموظف',lockedBadge:'مقفول بعد تعديل الموظف',selfQueryLbl:'كودك أو اسمك الثلاثي',stopOther:'مش لاقي نقطتي - هكتبها',stopWarn:'النقطة دي مش في نقط الخط الرسمية. هتتسجل عادي وهنبلّغ مسؤول النقل يراجعها.',selfSavedWarn:'تم الحفظ. النقطة دي مش في نقط الخط الرسمية، هيراجعها مسؤول النقل.',selfHint:'اكتب كودك أو اسمك الثلاثي — واحد منهم يكفي.',selfMultiName:'الاسم ده مطابق لأكتر من تسجيل. اكتب كودك بدل الاسم.',selfNeedBoth:'البيانات دي مطابقة لأكتر من تسجيل. اكتب الكود والاسم الثلاثي مع بعض.',selfContactAdmin:'محتاج مسؤول النقل يساعدك في الحالة دي — كلم مسؤول النقل.',selfNeedOne:'اكتب الكود أو اسمك الثلاثي.',selfBtn:'اعرض تسجيلي',selfNotFound:'مفيش تسجيل مطابق. راجع الكود أو اكتب اسمك الثلاثي زي ما سجلت.',selfMulti:'البيانات دي مطابقة لأكتر من تسجيل. راجع الكود بتاعك.',selfCurrent:'محطتك الحالية',selfPick:'اختار محطتك الصح من نقط الخط',selfSave:'حفظ المحطة',selfSaved:'تم تحديث محطتك ✔',selfNoStops:'الخط ده مش محددله نقط لسه. كلم مسؤول النقل.',selfSame:'محطتك مطابقة لنقط الخط ✔',selfSaving:'بيتحفظ…',noMatch:'لا يوجد خط بهذا الاسم',pickLine:'— اختار الخط —',pickCompany:'اختار الشركة',pickStop:'— اختار المحطة —',fillAll:'املأ البيانات المطلوبة واختار الخط والمحطة',dup:'الكود ده مسجل قبل كده في خط: ',time:'الميعاد',stop:'المحطة',line:'الخط',active:'شغال',suspended:'موقوف',riders:'موظف',noRiders:'لسه مفيش موظفين مسجلين في الخط ده',expOne:'Excel',del:'مسح',suspend:'إيقاف',activate:'تشغيل',confirmDel:'تمسح الموظف ده؟',colCode:'الكود',colName:'الاسم',colCompany:'الشركة',colDept:'القسم',colStop:'محطة الركوب بالتحديد',colTime:'ميعاد الركوب',hStop:'المحطة',hTime:'الميعاد',hName:'الاسم',hCode:'الكود',hComp:'الشركة',hDept:'القسم',hKind:'الحالة',hL2:'خط 2',hS2:'محطة ٢',hT2:'ميعاد ٢',hL3:'خط 3',hS3:'محطة ٣',hT3:'ميعاد ٣',colKind:'الحالة',errName:'اكتب اسم صحيح (٣ حروف على الأقل)',errCode:'اكتب كود صحيح (أرقام بس، رقمين على الأقل)',errCompany:'اكتب اسم الشركة',errStop:'اكتب محطة الركوب',errStopPick:'اختار محطتك من القايمة',mmBtn:'نقط مش مطابقة',mmTitle:'محطات مش من نقط الخط',mmEmpty:'كل المحطات مطابقة',mmHint:'دول موظفين محطة نزولهم مش موجودة في نقط خطهم اللي في الشيت. افتح تعديل الموظف واختارله محطة من القايمة.',lineStopsBtn:'نقط الخط',lineStopsTitle:'النقط اللي الموظف يختار منها (إجباري)',lineStopsEmpty:'مفيش نقط محددة — الموظف بيكتب محطته بنفسه',confirmStopDel:'تحذف النقطة دي من قايمة اختيار الموظفين؟ بيانات الموظفين نفسها مش هتتغير.',stopRenamePh:'اسم النقطة الجديد',errTime:'اختار ميعاد الركوب',errDept:'اكتب القسم',errLine:'اختار خط السير',timePh:'مثال: 07:30 أو 7',pwTitle:'تغيير كلمة السر',pwNewPh:'كلمة السر الجديدة (٦ حروف أو أكتر)',pwBtn:'تغيير',pwShort:'كلمة السر لازم تكون ٦ حروف أو أكتر',pwDone:'اتغيرت كلمة السر ✔',pwErr:'حصل خطأ، جرب تاني',errRate:'محاولات كتير من الجهاز ده، استنى شوية وجرب تاني',errTimeBad:'الميعاد مش صحيح: الساعة من 0 لـ 23 والدقايق من 0 لـ 59',errNameTriple:'اكتب اسمك ثلاثي',fWorkplace:'شغال في شركة إيه؟',workplacePh:'اكتب اسم الشركة اللي شغال فيها',errWorkplace:'اكتب اسم الشركة اللي شغال فيها',edit:'تعديل',save:'حفظ',editTitle:'تعديل بيانات الموظف',dupWarn:'تنبيه: نفس الكود مسجل أكتر من مرة',printSheet:'طباعة كشف',searchResults:'نتايج البحث عن الموظفين',srTitle:'نتيجة البحث',srShowRiders:'عرض الموظفين',srBack:'كل النتايج',regAt:'اتسجل',mClose:'✕',mEmpty:'مفيش بيانات للعرض',mStopsCount:'محطة',mRidersCount:'موظف',dlApp:'تحميل التطبيق',apkNote:'لو عندك التطبيق القديم متثبت على الموبايل، امسحه الأول وبعدين نزّل النسخة دي.',dlPC:'تحميل على الكمبيوتر',pcHint:'من Chrome أو Edge على الكمبيوتر: دوس على أيقونة التثبيت الصغيرة في شريط العنوان (جنب النجمة) واختار «تثبيت»',iosNote:'للآيفون: افتح الموقع في Safari واختار «إضافة إلى الشاشة الرئيسية»',trashBtn:'سلة المحذوفات',logBtn:'سجل العمليات',trashTitle:'سلة المحذوفات',trashEmpty:'السلة فاضية',restore:'استرجاع',purge:'حذف نهائي',confirmPurge:'حذف نهائي: مش هتقدر ترجعه أبدًا. متأكد؟',deletedAt:'اتمسح',logTitle:'سجل العمليات',logEmpty:'مفيش عمليات مسجلة لسه',expLog:'تنزيل CSV',statsTitle:'الإحصائيات',stAvg:'متوسط المسجلين في الخط',stDonut:'توزيع الموظفين حسب الشركة',stTop10:'أكثر ١٠ خطوط تسجيلًا',stPerCompany:'حسب الشركة',stBusiest:'حسب الخط (الأكثر تسجيلًا أولًا)',stAll:'الكل',stSortN:'الأكثر تسجيلًا ▾',stSortAZ:'أبجدي ▾',stLineH:'الخط',stRidersH:'مسجل',cap:'السعة',mapTitle:'خريطة المحطات',mapGm:'خرائط جوجل',mapFix:'حدد المكان',mapClear:'شيل التحديد',mapPick:'دوس على الخريطة في مكان المحطة',mapGuess:'مكان تقريبي متخمّن من الاسم',mapManual:'مكان محدد بالإيد',mapNoLoc:'محطات من غير مكان',mapNAuto:'تقريبي',mapNMan:'بالإيد',mapNNone:'من غير مكان',mapWorking:'بدوّر على الأماكن…',mapAutoBtn:'بحث تقريبي عن ٢٠ محطة من غير مكان',mapAutoAsk:'هيبعت أسماء المحطات بس (من غير أسماء موظفين أو أكواد أو خطوط) لخدمة OpenStreetMap عشان يخمّن مكانها. أقصى حاجة ٢٠ محطة في المرة. تكمل؟',edLineFull:'الخط ده ممتلئ حسب السعة. هتقدر تنقل الموظف برضه، بس السعة هتتعدى.',mapOffline:'الخريطة مش متاحة (مفيش اتصال بخدمة الخرائط)',mapLegendAuto:'مكان تقريبي (تخمين من الاسم)',mapLegendManual:'مكان محدد بالإيد',editLine:'تعديل الخط',lineNameLbl:'اسم الخط',lineEditHint:'تعديل اسم الخط بيفضل كل الموظفين المسجلين عليه. المحطات من زر «محطات الخط».',lineEditSave:'حفظ التعديل',lineEditCancel:'إلغاء',capSeats:'كرسي',capPh:'عدد الكراسي (اتركه فاضي لو مفيش حد)',capSave:'حفظ السعة',capFull:'ممتلئ',capNear:'قرب يمتلئ',addLineTitle:'إضافة خط جديد',lineNameLbl:'اسم الخط',lineNamePh:'مثال: العاشر الأندلس 2',stopsLbl:'المحطات (اختياري)',stopsOptHint:'لو سبتها فاضية، الموظف هيكتب محطته بنفسه عند التسجيل وبتتضاف للخط تلقائيًا',stopPh2:'اسم المحطة',addStop:'+ إضافة محطة',addLineBtn:'إضافة الخط',errLineName:'اكتب اسم الخط',errLineDup:'فيه خط بنفس الاسم',errNeedStop:'أضف محطة واحدة على الأقل',delLine:'حذف الخط',confirmDelLine:'تمسح الخط ده نهائي؟ مينفعش ترجعه.',errHasRiders:'الخط فيه موظفين مسجلين (أو في السلة)، امسحهم الأول'},
  en:{heroEyebrow:'Internal transport services',heroTitle:'Register your route',heroLede:'Pick your line, set the boarding stop and time, and confirm your details on one page.',heroStatus:'Service available · register or edit your stop',row1t:'Register on a line',row1s:'For employees new to the line',row2s:'If you already registered',secRide:'Ride details',secEmp:'Employee details',title:'Bus Line Registration',subtitle:'Elsewedy Egytech — employee transport lines',regTitle:'Register on a line',regHint:'Pick the line and boarding stop and enter your details. You appear on the line roster immediately.',fType:'Rider type',tEmp:'Elsewedy employee',tExt:'From outside',fLine:'Line',fStop:'Boarding stop',stopPh:'Type your boarding stop',fTime:'Boarding time',fName:'Name',fCode:'Code',fCodeOpt:'Code (optional)',fCompany:'Company',fDept:'Department',deptPh:'Type the department',companyNote:'Company: Elsewedy (automatic)',companyEmp:'Elsewedy',badgeExt:'external',fKind:'Status',companiesTitle:'Affiliated Elsewedy companies',compAdd:'Add',compPh:'New company name',confirmCompDel:'Remove this company from the list?',kFixed:'Fixed',kFlex:'Variable',kindNote:'Fixed: you ride the fixed first shift every day.\nVariable: you ride different shifts (rotating).',shift2:'Second shift',shift3:'Third shift',errStop2:'Enter the boarding stop for the second shift',errTime2:'Pick the boarding time for the second shift',errStop3:'Enter the boarding stop for the third shift',errTime3:'Pick the boarding time for the third shift',errLine2:'Pick the second-shift line',errLine3:'Pick the third-shift line',colLine2:'Shift-2 line',colStop2:'Shift-2 stop',colTime2:'Shift-2 time',colLine3:'Shift-3 line',colStop3:'Shift-3 stop',colTime3:'Shift-3 time',submit:'Register',done:'Registered ✔',again:'Register another employee',adminLogin:'Admin sign in',adminSub:'Manage lines and attendance',qrDl:'Download the code',loginTitle:'Admin sign in',loginHint:'This area is for the transport office only',fRole:'Account type',roleAdmin:'Admin',roleViewer:'Viewer',fUser:'Username',fPass:'Password',loginBtn:'Sign in',loginErr:'Wrong username or password',back:'Back to registration',sLines:'active lines',sRiders:'registered employees',sToday:'registered today',expAll:'Download all lines (Excel)',logout:'Sign out',foot:'ELSEWEDY ELECTRIC — Egytech Transport Lines',qrHint:'Scan the code to open the site on your phone',searchPh:'Search lines…',empSearchPh:'Search an employee by name or code…',stopLabel:'Stop',stopSearchPh:'Search a stop or pick from the list…',stopsAll:'All stops',stopNone:'No employees on a stop with that name',selfTitle:'Fix my boarding stop',selfLocked:'Your stop was already changed once and is now locked. Contact the transport office if you need another change.',selfLockedHead:'Stop already changed',unlockBtn:'Allow the employee to edit again',lockedBadge:'Locked after the employee edit',selfQueryLbl:'Your code or your triple name',stopOther:'My stop is not listed - I will type it',stopWarn:'This stop is not on the official line list. It will be saved and the transport office will review it.',selfSavedWarn:'Saved. This stop is not on the official line list; the transport office will review it.',selfHint:'Enter your code or your full triple name - one of them is enough.',selfMultiName:'This name matches more than one registration. Enter your code instead of the name.',selfNeedBoth:'These details match more than one registration. Enter the code and the triple name together.',selfContactAdmin:'This needs the transport office - please contact the transport office.',selfNeedOne:'Enter your code or your triple name.',selfBtn:'Show my registration',selfNotFound:'No matching registration. Check the code, or type your full triple name as you registered it.',selfMulti:'These details match more than one registration. Check your code.',selfCurrent:'Your current stop',selfPick:'Pick your correct stop from the line stops',selfSave:'Save stop',selfSaved:'Your stop was updated ✔',selfNoStops:'This line has no stops set yet. Contact the transport office.',selfSame:'Your stop already matches the line stops ✔',selfSaving:'Saving...',noMatch:'No line matches this name',pickLine:'— pick a line —',pickCompany:'Pick the company',pickStop:'— pick a stop —',fillAll:'Fill the required fields and pick the line and stop',dup:'This code is already registered on line: ',time:'Time',stop:'Stop',line:'Line',active:'active',suspended:'suspended',riders:'employees',noRiders:'No employees registered on this line yet',expOne:'Excel',del:'Delete',suspend:'Suspend',activate:'Activate',confirmDel:'Delete this employee?',colCode:'Code',colName:'Name',colCompany:'Company',colDept:'Department',colStop:'Exact boarding stop',colTime:'Boarding time',hStop:'Stop',hTime:'Time',hName:'Name',hCode:'Code',hComp:'Company',hDept:'Dept',hKind:'Status',hL2:'Line 2',hS2:'Stop 2',hT2:'Time 2',hL3:'Line 3',hS3:'Stop 3',hT3:'Time 3',colKind:'Status',errName:'Enter a valid name (3+ letters)',errCode:'Enter a valid code (digits only, 2+ digits)',errCompany:'Enter the company name',errStop:'Enter the boarding stop',errStopPick:'Pick your stop from the list',mmBtn:'Mismatched stops',mmTitle:'Stops not on the line list',mmEmpty:'All stops match',mmHint:'These riders have a boarding stop that is not one of the stops on their line in the sheet. Open the rider and pick a stop from the list.',lineStopsBtn:'Line stops',lineStopsTitle:'Stops employees pick from (mandatory)',lineStopsEmpty:'No stops set - employees type their stop',confirmStopDel:'Remove this stop from the picker? Rider data itself is not changed.',stopRenamePh:'New stop name',errTime:'Pick the boarding time',errDept:'Enter the department',errLine:'Pick the line',timePh:'e.g. 07:30 or 7',pwTitle:'Change password',pwNewPh:'New password (6+ characters)',pwBtn:'Change',pwShort:'Password must be at least 6 characters',pwDone:'Password changed ✔',pwErr:'Something went wrong, try again',errRate:'Too many attempts from this device, wait a bit and retry',errTimeBad:'Invalid time: hour 0-23, minute 0-59',errNameTriple:'Enter the full triple name (3 words, each 2+ letters)',fWorkplace:'Which company do you work for?',workplacePh:'Type the company you work for',errWorkplace:'Enter the company you work for',edit:'Edit',save:'Save',editTitle:'Edit employee',dupWarn:'Warning: the same code is registered more than once',printSheet:'Print sheet',searchResults:'Employee search results',srTitle:'Search results',srShowRiders:'Show employees',srBack:'All results',regAt:'Registered',mClose:'✕',mEmpty:'Nothing to show',mStopsCount:'stops',mRidersCount:'employees',dlApp:'Download the app',apkNote:'If the old app is already on your phone, delete it first, then download this one.',dlPC:'Download for PC',pcHint:'In Chrome or Edge on your computer: click the small install icon in the address bar (next to the star) and choose Install',iosNote:'On iPhone: open the site in Safari and choose "Add to Home Screen"',trashBtn:'Trash',logBtn:'Activity log',trashTitle:'Trash',trashEmpty:'Trash is empty',restore:'Restore',purge:'Delete forever',confirmPurge:'Delete forever? This cannot be undone.',deletedAt:'deleted',logTitle:'Admin activity log',logEmpty:'No actions recorded yet',expLog:'Download CSV',statsTitle:'Statistics',stAvg:'Avg per line',stDonut:'Employees by company',stTop10:'Top 10 lines',stPerCompany:'By company',stBusiest:'By line (busiest first)',stAll:'All',stSortN:'Most registered ▾',stSortAZ:'A-Z ▾',stLineH:'Line',stRidersH:'Registered',cap:'Capacity',mapTitle:'Stops map',mapGm:'Google Maps',mapFix:'Set location',mapClear:'Clear pin',mapPick:'Tap the map where the stop is',mapGuess:'Approximate, guessed from the name',mapManual:'Set by hand',mapNoLoc:'Stops without a location',mapNAuto:'approximate',mapNMan:'by hand',mapNNone:'no location',mapWorking:'looking up places…',mapAutoBtn:'Approximate lookup for 20 stops without a location',mapAutoAsk:'This sends only the stop names (no employee names, codes or lines) to OpenStreetMap to guess a location. At most 20 stops per click. Continue?',edLineFull:'This line is full by capacity. You can still move the employee, but it will go over capacity.',mapOffline:'Map unavailable (no connection to the map service)',mapLegendAuto:'Approximate (guessed from the name)',mapLegendManual:'Set by hand',editLine:'Edit line',lineNameLbl:'Line name',lineEditHint:'Renaming keeps all registered employees on the line. Edit stops with the line stops button.',lineEditSave:'Save changes',lineEditCancel:'Cancel',capSeats:'seats',capPh:'Seat count (empty = no limit)',capSave:'Save capacity',capFull:'Full',capNear:'Almost full',addLineTitle:'Add a new line',lineNameLbl:'Line name',lineNamePh:'e.g. 10th Andalus 2',stopsLbl:'Stops (optional)',stopsOptHint:'If left empty, the employee types the stop when registering and it is added to the line automatically',stopPh2:'Stop name',addStop:'+ Add stop',addLineBtn:'Add the line',errLineName:'Enter the line name',errLineDup:'A line with this name already exists',errNeedStop:'Add at least one stop',delLine:'Delete line',confirmDelLine:'Delete this line forever? This cannot be undone.',errHasRiders:'The line has registered employees (or in trash), remove them first'}
};
let lang = localStorage.getItem('els-lang') || 'ar';
const t = k => (I[lang] && I[lang][k]) || I.ar[k] || k;
/* مفاتيح الفورم المحسّن: تحقق شامل + تلميحات الميعاد */
Object.assign(I.ar, {
  errKind: 'اختار الحالة: ثابت أو متغير',
  errStartShift: 'اختار ورديتك الحالية عشان تكمل التسجيل',
  timeFormats: 'الصيغ المقبولة: 07:30 أو 7:30 أو 7 — الساعة من 0 لـ 23 والدقايق من 0 لـ 59',
  errSumTitle: 'فيه {n} حاجة محتاجة تتظبط قبل التسجيل',
  errSumOne: 'فيه حاجة واحدة محتاجة تتظبط قبل التسجيل'
});
Object.assign(I.en, {
  errKind: 'Choose your status: fixed or variable',
  errStartShift: 'Pick your current shift to finish registering',
  timeFormats: 'Accepted: 07:30, 7:30 or 7 - hour 0-23, minutes 0-59',
  errSumTitle: 'Fix {n} things before registering',
  errSumOne: 'Fix one thing before registering'
});
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
  dd1.setField(); dd2.setField(); dd3.setField();
  if (LINES.length) { dd1.fill($('lineSearch').value); dd2.fill($('line2Search').value); dd3.fill($('line3Search').value); }
  if (ADMIN_DATA) { renderAdmin(); renderEmpSearch(); }
}
function applyTheme(){
  const th = document.documentElement.dataset.theme;
  $('themeBtn').textContent = th === 'dark' ? '☀' : '🌙';
}
$('langBtn').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('els-lang', lang); applyLang();  if (typeof syncCodeRow === 'function') syncCodeRow(); };
$('themeBtn').onclick = () => { const th = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = th; localStorage.setItem('els-theme', th); applyTheme(); };

async function api(p, body){
  const r = await fetch(p, body !== undefined ? { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) } : undefined);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || 'err'); e.payload = j; e.status = r.status; throw e; }
  return j;
}

/* ---------- registration ---------- */
let LINES = [], kind = null;
let COMPANIES = [];
async function loadPublic(){
  const j = await api('/api/public/lines');
  LINES = j.lines;
  COMPANIES = j.companies || [];
  fillCompanySel();
  dd1.fill(''); dd2.fill(''); dd3.fill('');
}
function fillCompanySel(){
  const s = $('companySel'); s.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = ''; ph.textContent = t('pickCompany'); ph.disabled = true; ph.selected = true;
  s.appendChild(ph);
  COMPANIES.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; s.appendChild(o); });
  fillWorkplaceSel();
}
function fillWorkplaceSel(){
  const s = $('workplaceSel'); if (!s) return;
  const cur = s.value;
  s.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = ''; ph.textContent = t('pickCompany'); ph.disabled = true; ph.selected = true;
  s.appendChild(ph);
  COMPANIES.filter(c => c !== 'بروفيشنال').forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; s.appendChild(o); });
  if (cur && [...s.options].some(o => o.value === cur)) s.value = cur;
}
/* شكل: لما القايمة تفتح — نضبط السكرول ونبين مؤشر «فيه المزيد» (شكل بس) */
function ddOpenFX(field, panel, list){
  if (!field || !panel || !list) return;
  if (!list.__fxScroll){
    list.__fxScroll = 1;
    list.addEventListener('scroll', function(){
      panel.classList.toggle('has-more', list.scrollHeight - list.scrollTop - list.clientHeight > 8);
    }, { passive: true });
  }
  var r = field.getBoundingClientRect();
  if (r.top < 96) window.scrollBy(0, r.top - 96);
  var pr = panel.getBoundingClientRect();
  var room = window.innerHeight - pr.top - 12;
  if (pr.height > room){
    var maxUp = Math.max(0, field.getBoundingClientRect().top - 96);
    var d = Math.min(pr.height - room, maxUp);
    if (d > 0) window.scrollBy(0, d);
  }
  list.scrollTop = 0;
  panel.classList.toggle('has-more', list.scrollHeight > list.clientHeight + 8);
}
function makeLineDD(p){
  const DD = $('line' + p + 'DD'), field = $('line' + p + 'Field'), panel = $('line' + p + 'Panel'), search = $('line' + p + 'Search'), list = $('line' + p + 'List'), val = $('line' + p + 'FieldVal');
  const st = { id: null };
  function setField(){
    const l = LINES.find(x => x.id === st.id);
    val.textContent = l ? l.name : t('pickLine');
    field.classList.toggle('has-val', !!l);
  }
  function open(o){
    panel.hidden = !o;
    field.classList.toggle('open', o);
    if (o){ fill(search.value); ddOpenFX(field, panel, list); setTimeout(() => search.focus(), 60); }
    else panel.classList.remove('has-more');
  }
  function fill(q){
    list.innerHTML = '';
    const qq = (q || '').trim();
    const items = LINES.filter(l => !qq || l.name.includes(qq));
    if (!items.length){ const em = document.createElement('div'); em.className = 'line-empty'; em.textContent = t('noMatch'); list.appendChild(em); return; }
    items.forEach(l => {
      const d = document.createElement('div');
      d.className = 'line-opt' + (l.id === st.id ? ' on' : '');
      var _m = l.shared ? t('lShared') : [l.carType, l.tripStatus].filter(Boolean).join(' · ');
      d.textContent = l.name + (_m ? ' — ' + _m : '');
      d.setAttribute('role','option');
      d.onclick = () => { st.id = l.id; setField(); field.classList.remove('field-err'); open(false); syncStopPickers(); };
      list.appendChild(d);
    });
  }
  field.addEventListener('click', () => open(panel.hidden));
  field.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(panel.hidden); } });
  document.addEventListener('click', e => { if (!e.target.closest('#' + DD.id)) open(false); });
  search.addEventListener('input', e => fill(e.target.value));
  return { getId: () => st.id, setId: v => { st.id = v; setField(); syncStopPickers(); }, fill, setField, open };
}
const dd1 = makeLineDD('');
const dd2 = makeLineDD('2');
const dd3 = makeLineDD('3');
function curLine(){ return LINES.find(l => l.id === dd1.getId()) || null; }
/* stop picker: when a line has official stops (from Ibrahim's sheet) the free-text stop
   becomes a mandatory select of exactly those stops; lines without a sheet list keep free text. */
function fillStopPicker(selId, inpId, line){
  const sel = $(selId), inp = $(inpId);
  if (!sel || !inp) return;
  const off = (line && Array.isArray(line.officialStops)) ? line.officialStops : [];
  /* manual entry: the select stays hidden; the text box gets the official stops as optional suggestions
     and a soft (non-blocking) warning when the typed stop is not on the official list. */
  sel.classList.add('hidden'); sel.classList.remove('field-err'); sel.innerHTML = '';
  inp.classList.remove('hidden');
  let dl = $(selId + 'DL');
  if (!dl) { dl = document.createElement('datalist'); dl.id = selId + 'DL'; inp.parentNode.insertBefore(dl, inp.nextSibling); }
  dl.innerHTML = off.map(x => '<option value="' + esc(x) + '"></option>').join('');
  if (off.length) inp.setAttribute('list', dl.id); else inp.removeAttribute('list');
  let note = $(selId + 'Note');
  if (!note) { note = document.createElement('div'); note.id = selId + 'Note'; note.className = 'mut hidden'; note.style.cssText = 'color:#e0a252;font-size:12px;margin-top:4px'; inp.parentNode.insertBefore(note, dl.nextSibling); }
  note.textContent = t('stopWarn');
  const chk = () => { const v = inp.value.trim(); note.classList.toggle('hidden', !(off.length && v.length >= 2 && !off.some(x => normQ(x) === normQ(v)))); };
  inp.oninput = chk; inp.onchange = chk; chk();
}
const OTHER = '__other__';
function stopPickerOn(selId){ const s = $(selId); return !!s && !s.classList.contains('hidden'); }
function stopValue(selId, inpId){ return (stopPickerOn(selId) && $(selId).value !== OTHER ? $(selId).value : $(inpId).value).trim(); }
function syncStopPickers(){
  fillStopPicker('stopSel', 'stopIn', curLine());
  fillStopPicker('stop2Sel', 'stop2In', LINES.find(l => l.id === dd2.getId()) || null);
  fillStopPicker('stop3Sel', 'stop3In', LINES.find(l => l.id === dd3.getId()) || null);
}

let STAT_MODE = '', STAT_LINE = null;
function riderRow(r, lineName){
  return `<div class="mrow"><div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span></div>` +
    `<div class="t2">${esc(r.company || '')}${r.department ? ' • ' + esc(r.department) : ''}<br>` +
    `${t('line')}: ${esc(lineName)} • ${t('stop')}: ${esc(r.stop || '')} • ${t('time')}: ${esc((r.time || ''))} • ${r.kind === 'flex' ? t('kFlex') : t('kFixed')}${r.stop2 ? '<br>' + t('shift2') + ': ' + esc(r.line2 || '') + ' • ' + esc(r.stop2) + ' • ' + esc((r.time2 || '')) + '<br>' + t('shift3') + ': ' + esc(r.line3 || '') + ' • ' + esc(r.stop3 || '') + ' • ' + esc((r.time3 || '')) : ''}</div></div>`;
}
function renderStatList(){
  const q = ($('statSearch').value || '').trim();
  const list = $('statList'); list.innerHTML = '';
  const today = new Date().toDateString();
  let html = '';
  if (STAT_MODE === 'linelist') {
    const nq2 = normQ(q);
    const ls = ADMIN_DATA.lines.filter(l => !isCarLine(l) && (!nq2 || normQ(l.name).includes(nq2)));
    html = ls.map((l, i) => {
      const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
      return `<div class="mrow ll-row" data-li="${i}"><div class="t1">${esc(l.name)} ${badge}</div>` +
        `<div class="t2">${l.time ? esc(String(l.time).slice(0, 5)) + ' \u2022 ' : ''}${l.stops.length} ${t('mStopsCount')} \u2022 ${l.riders.length} ${t('mRidersCount')}</div></div>`;
    }).join('');
    list.innerHTML = html || `<div class="mut" style="text-align:center;padding:18px">${t('noMatch')}</div>`;
    list.querySelectorAll('.ll-row').forEach(row => {
      row.style.cursor = 'pointer';
      row.onclick = () => openStatModal('line', ls[+row.dataset.li]);
    });
    return;
  }
  if (STAT_MODE === 'lines') {
    const ls = ADMIN_DATA.lines.filter(l => l.active && (!q || l.name.includes(q)));
    html = ls.map(l => `<div class="mrow"><div class="t1">${esc(l.name)}</div>` +
      `<div class="t2">${l.stops.length} ${t('mStopsCount')} • ${l.riders.length} ${t('mRidersCount')}</div></div>`).join('');
  } else {
    let rows = [];
    if (STAT_MODE === 'line' && STAT_LINE) {
      STAT_LINE.riders.forEach(r => rows.push({ r, lineName: STAT_LINE.name }));
    } else {
      ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => {
        if (STAT_MODE === 'today' && new Date(r.createdAt).toDateString() !== today) return;
        rows.push({ r, lineName: l.name });
      }));
    }
    rows.sort((a, b) => b.r.createdAt.localeCompare(a.r.createdAt));
    if (q) rows = rows.filter(x => x.r.name.includes(q) || (x.r.code || '').includes(q) || (x.r.company || '').includes(q) || x.lineName.includes(q));
    html = rows.map(x => riderRow(x.r, x.lineName)).join('');
  }
  list.innerHTML = html || `<div class="mut" style="text-align:center;padding:18px">${t('mEmpty')}</div>`;
}
function openStatModal(mode, line){
  const fromList = mode === 'line' && STAT_MODE === 'linelist';
  STAT_MODE = mode; STAT_LINE = line || null;
  $('statTitle').textContent = mode === 'line' && STAT_LINE ? STAT_LINE.name : mode === 'linelist' ? 'قائمة الخطوط' : t(mode === 'lines' ? 'sLines' : mode === 'today' ? 'sToday' : 'sRiders');
  const bk = $('statBack'); if (bk) bk.classList.toggle('hidden', !fromList);
  $('statSearch').value = '';
  renderStatList();
  $('statModal').classList.remove('hidden');
  if (mode === 'linelist') setTimeout(() => { try { $('statSearch').focus(); } catch (e) {} }, 80);
}
function closeStatModal(){ $('statModal').classList.add('hidden'); }
$('cardLines').onclick = () => openStatModal('lines');
$('cardRiders').onclick = () => openStatModal('riders');
$('cardToday').onclick = () => openStatModal('today');
$('statClose').onclick = closeStatModal;
if ($('statBack')) $('statBack').onclick = () => openStatModal('linelist');
$('statModal').addEventListener('click', e => { if (e.target === $('statModal')) closeStatModal(); });
$('statSearch').addEventListener('input', renderStatList);
const AR_D = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9'};
function validTripleName(v){
  const words = String(v || '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 3) return false;
  return words.every(w => (w.match(/[\u0600-\u06FFa-zA-Z]/g) || []).length >= 2);
}
function normTime(v){
  v = String(v || '').replace(/[٠-٩۰-۹]/g, d => AR_D[d]).trim();
  const m = v.match(/^(\d{1,2})\s*[:：.\-]?\s*(\d{2})\s*(?:ص|am|AM|a\.m\.)?$/i) || v.match(/^(\d{1,2})\s*[:：.\-]\s*(\d{2})\s*(?:م|pm|PM|p\.m\.)$/i);
  if (!m) return '';
  let h = +m[1]; const mi = +m[2];
  if (/(?:م|pm)/i.test(v) && h < 12) h += 12;
  if (h > 23 || mi > 59) return '';
  return String(h).padStart(2,'0') + ':' + String(mi).padStart(2,'0');
}
function fmtTimeDigits(v){
  const d = String(v || '').replace(/[٠-٩۰-۹]/g, x => AR_D[x]).replace(/\D/g, '').slice(0, 4);
  if (d.length <= 2) return d;
  if (d.length === 3) return d[0] + ':' + d.slice(1);
  return d.slice(0, 2) + ':' + d.slice(2);
}
function timeLiveCheck(forceBad, inId, hintId){
  const el = $(inId || 'timeIn'), hint = $(hintId || 'timeHint'), d = el.value.replace(/\D/g, '');
  let bad = !!forceBad;
  if (d.length === 4 && (+d.slice(0, 2) > 23 || +d.slice(2) > 59)) bad = true;
  hint.classList.toggle('hidden', !(bad && d.length));
  el.classList.toggle('field-err', bad && !!d.length);
}
['timeIn', 'time2In', 'time3In'].forEach(id => $(id).addEventListener('blur', () => { const el = $(id); const n = normTime(el.value); if (n) el.value = n; }));
function clearFieldErrs(){ document.querySelectorAll('.field-err').forEach(x => x.classList.remove('field-err')); }
['stopIn','timeIn','nameIn','codeIn','deptIn','companySel','workplaceSel','stop2In','time2In','stop3In','time3In'].forEach(id => $(id).addEventListener('input', e => e.target.classList.remove('field-err')));
['stopSel','stop2Sel','stop3Sel'].forEach(id => $(id).addEventListener('change', e => e.target.classList.remove('field-err')));
function syncCodeRow(){
  const prof = $('companySel').value === 'بروفيشنال';
  $('codeLbl').textContent = prof ? t('fWorkplace') : t('fCode');
  $('codeIn').classList.toggle('hidden', prof);
  $('workplaceSel').classList.toggle('hidden', !prof);
  if (prof) fillWorkplaceSel();
  $('codeIn').inputMode = 'numeric';
  $('codeIn').placeholder = '';
  $('codeIn').value = ''; $('codeIn').classList.remove('field-err');
  $('workplaceSel').classList.remove('field-err');
}
$('companySel').addEventListener('change', syncCodeRow);
$('codeIn').addEventListener('input', e => { const el = e.target; if ($('companySel').value === 'بروفيشنال') return; el.value = el.value.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0)).replace(/[^0-9]/g, ''); });
/* ---- تحقق شامل: كل الأخطاء مرة واحدة، وكل خطأ جنب حقله ---- */
function regMsgSlot(fieldId){
  if (fieldId === 'startShiftRow') return $('startShiftErr');
  if (fieldId === 'kindRow') return $('kindErr');
  const el = $(fieldId);
  if (!el) return null;
  const anchor = el.classList.contains('dd-field') ? el.closest('.dd') : el;
  if (!anchor || !anchor.parentNode) return null;
  let box = anchor.nextElementSibling;
  if (!box || !box.classList.contains('fld-msg') || box.dataset.for !== fieldId) {
    box = document.createElement('div');
    box.className = 'fld-msg';
    box.dataset.for = fieldId;
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }
  return box;
}
function regFieldErr(fieldId, msg){
  const el = $(fieldId);
  if (el) el.classList.add('field-err');
  const box = regMsgSlot(fieldId);
  if (box) { box.textContent = msg; box.classList.remove('hidden'); }
}
function clearRegErrs(){
  clearFieldErrs();
  document.querySelectorAll('#regFormCard .fld-msg[data-for]').forEach(x => x.remove());
  ['timeBad','time2Bad','time3Bad','kindErr','startShiftErr'].forEach(id => { const el = $(id); if (el) el.classList.add('hidden'); });
  const box = $('regErr'); if (box) { box.classList.add('hidden'); box.innerHTML = ''; }
}
function timeLooksOk(v){
  const x = String(v || '').replace(/[٠-٩۰-۹]/g, d => AR_D[d]).trim();
  if (!x) return false;
  if (normTime(x)) return true;
  return /^\d{1,2}$/.test(x);
}
function collectRegErrs(){
  const out = [];
  const add = (f, m) => out.push({ f: f, m: m });
  const l = curLine();
  const stopName = stopValue('stopSel','stopIn');
  const rawTime = $('timeIn').value.trim();
  const name = $('nameIn').value.trim();
  const company = $('companySel').value;
  const prof = company === 'بروفيشنال';
  const code = prof ? $('workplaceSel').value : $('codeIn').value.trim();
  const department = $('deptIn').value.trim();
  const flex = kind === 'flex';
  const stopFieldId = (stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn';
  const l2id = flex ? dd2.getId() : null;
  const l3id = flex ? dd3.getId() : null;
  const stop2 = flex ? stopValue('stop2Sel','stop2In') : '';
  const raw2 = flex ? $('time2In').value.trim() : '';
  const stop3 = flex ? stopValue('stop3Sel','stop3In') : '';
  const raw3 = flex ? $('time3In').value.trim() : '';
  if (!l) add('lineField', t('errLine'));
  if (!stopName) add(stopFieldId, t('errStop'));
  if (!rawTime) add('timeIn', t('errTime')); else if (!timeLooksOk(rawTime)) add('timeIn', t('errTimeBad'));
  if (!validTripleName(name)) add('nameIn', t('errNameTriple'));
  if (!company) add('companySel', t('errCompany'));
  if (!code) add(prof ? 'workplaceSel' : 'codeIn', prof ? t('errWorkplace') : t('errCode'));
  if (!department) add('deptIn', t('errDept'));
  if (!kind) add('kindRow', t('errKind'));
  if (flex) {
    const ss = (typeof window.__elsStartShift === 'function') ? window.__elsStartShift() : 0;
    if (!(ss === 1 || ss === 2 || ss === 3)) add('startShiftRow', t('errStartShift'));
    if (!l2id) add('line2Field', t('errLine2'));
    if (!stop2) add((stopPickerOn('stop2Sel') && $('stop2Sel').value !== OTHER) ? 'stop2Sel' : 'stop2In', t('errStop2'));
    if (!raw2) add('time2In', t('errTime2')); else if (!timeLooksOk(raw2)) add('time2In', t('errTimeBad'));
    if (!l3id) add('line3Field', t('errLine3'));
    if (!stop3) add((stopPickerOn('stop3Sel') && $('stop3Sel').value !== OTHER) ? 'stop3Sel' : 'stop3In', t('errStop3'));
    if (!raw3) add('time3In', t('errTime3')); else if (!timeLooksOk(raw3)) add('time3In', t('errTimeBad'));
  }
  return { errs: out, l: l, stopName: stopName, btime: normTime(rawTime) || rawTime, name: name, company: company, code: code, department: department, flex: flex, l2id: l2id, l3id: l3id, stop2: stop2, btime2: normTime(raw2) || raw2, stop3: stop3, btime3: normTime(raw3) || raw3, prof: prof };
}
$('kindFixed').onclick = () => { kind = 'fixed'; $('kindFixed').classList.add('on'); $('kindFlex').classList.remove('on'); $('flex2').classList.add('hidden'); clearRegErrs(); };
$('kindFlex').onclick = () => { kind = 'flex'; $('kindFlex').classList.add('on'); $('kindFixed').classList.remove('on'); $('flex2').classList.remove('hidden'); clearRegErrs(); };
$('regBtn').onclick = async () => {
  clearRegErrs();
  const v = collectRegErrs();
  if (v.errs.length) {
    v.errs.forEach(e => regFieldErr(e.f, e.m));
    const box = $('regErr');
    const head = v.errs.length === 1 ? t('errSumOne') : t('errSumTitle').replace('{n}', String(v.errs.length));
    box.innerHTML = '<div class="rs-t">' + esc(head) + '</div><ul>' + v.errs.map(e => '<li>' + esc(e.m) + '</li>').join('') + '</ul>';
    box.classList.remove('hidden');
    const first = $(v.errs[0].f);
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const l = v.l, stopName = v.stopName, btime = v.btime, name = v.name, code = v.code, company = v.company, department = v.department, flex = v.flex, l2id = v.l2id, l3id = v.l3id, stop2 = v.stop2, btime2 = v.btime2, stop3 = v.stop3, btime3 = v.btime3, prof = v.prof;
  const err = $('regErr');
  if (btime) $('timeIn').value = btime;
  if (btime2) $('time2In').value = btime2;
  if (btime3) $('time3In').value = btime3;
  $('regBtn').disabled = true;
  try {
    const j = await api('/api/public/register', { lineId: l.id, stopName, time: btime, name, code, company, department, kind, line2Id: l2id, stop2, time2: btime2, line3Id: l3id, stop3, time3: btime3 });
    $('doneInfo').innerHTML = `<div>${t('line')}: <b>${esc(j.line)}</b></div><div>${t('stop')}: <b>${esc(j.stop)}</b></div>` +
      (j.time ? `<div>${t('time')}: <b>${esc(j.time)}</b></div>` : '') +
      (j.time2 ? `<div>${t('shift2')}: <b>${esc(j.line2)} • ${esc(j.stop2)} • ${esc(String(j.time2))}</b></div>` : '') +
      (j.time3 ? `<div>${t('shift3')}: <b>${esc(j.line3)} • ${esc(j.stop3)} • ${esc(String(j.time3))}</b></div>` : '');
    if(window.__elsRememberCode) window.__elsRememberCode(code);
    if(window.__elsBadge) window.__elsBadge(kind==='flex'?'flex':'fixed');
    $('doneCard').classList.remove('hidden');
    $('regBtn').closest('.card').classList.add('hidden');
    $('nameIn').value = ''; $('codeIn').value = ''; $('deptIn').value = ''; $('stopIn').value = ''; $('timeIn').value = ''; $('stop2In').value = ''; $('time2In').value = ''; $('stop3In').value = ''; $('time3In').value = ''; $('workplaceSel').selectedIndex = 0; dd2.setId(null); dd3.setId(null); ['stopSel','stop2Sel','stop3Sel'].forEach(id => { const s = $(id); if (s && s.options.length) s.selectedIndex = 0; });
  } catch (e) {
    const code = e.payload && e.payload.error;
    err.textContent = e.status === 409 ? t('dup') + (e.payload.line || '')
      : code === 'name' ? t('errNameTriple')
      : code === 'code' ? t('errCode')
      : code === 'rate' ? t('errRate')
      : code === 'company' ? t('errCompany')
      : code === 'stop' ? t('errStop')
      : code === 'stopPick' ? t('errStopPick')
      : code === 'stopPick2' ? t('errStopPick')
      : code === 'stopPick3' ? t('errStopPick')
      : code === 'time' ? t('errTime')
      : code === 'department' ? t('errDept')
      : code === 'line' ? t('errLine')
      : code === 'line2' ? t('errLine2')
      : code === 'line3' ? t('errLine3')
      : code === 'stop2' ? t('errStop2')
      : code === 'time2' ? t('errTime2')
      : code === 'stop3' ? t('errStop3')
      : code === 'time3' ? t('errTime3')
      : t('fillAll');
    err.classList.remove('hidden');
    const fid = { name:'nameIn', code:'codeIn', company:'companySel', stop: ((stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn'), stopPick: ((stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn'), stopPick2: ((stopPickerOn('stop2Sel') && $('stop2Sel').value !== OTHER) ? 'stop2Sel' : 'stop2In'), stopPick3: ((stopPickerOn('stop3Sel') && $('stop3Sel').value !== OTHER) ? 'stop3Sel' : 'stop3In'), time:'timeIn', department:'deptIn', line:'lineField', line2:'line2Field', line3:'line3Field', stop2:'stop2In', time2:'time2In', stop3:'stop3In', time3:'time3In' }[code];
    if (fid) { const el = $(fid); el.classList.add('field-err'); regMsgSlot(fid); regFieldErr(fid, err.textContent); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  } finally { $('regBtn').disabled = false; }
};
$('againBtn').onclick = () => { $('doneCard').classList.add('hidden'); $('regBtn').closest('.card').classList.remove('hidden'); };
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------- views ---------- */
function show(v){
  $('regView').classList.toggle('hidden', v !== 'reg');
  $('loginView').classList.toggle('hidden', v !== 'login');
  $('adminView').classList.toggle('hidden', v !== 'admin');
  $('lineView').classList.toggle('hidden', v !== 'line');
  if (v === 'line') { if (window.LV_TH === undefined) window.LV_TH = document.documentElement.getAttribute('data-theme') || 'light'; document.documentElement.setAttribute('data-theme', 'dark'); }
  else if (window.LV_TH) { document.documentElement.setAttribute('data-theme', window.LV_TH); window.LV_TH = undefined; }
}
$('goLogin').onclick = () => show('login');
$('lvBack').onclick = () => show('admin');
$('backToReg').onclick = () => show('reg');

/* ---------- login ---------- */
/* ---- employee self-service: my registration / my stop ---- */
(function(){
  const head = $('selfHead'), body = $('selfBody');
  if (!head || !body) return;
  head.onclick = () => body.classList.toggle('hidden');
  const showErr = (msg) => { const e = $('selfErr'); if (!msg) { e.classList.add('hidden'); e.textContent=''; return; } e.textContent = msg; e.classList.remove('hidden'); };
  const row = (k, v) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><b>${k}:</b> ${v || '\u2014'}</div>`;
  let cur = null;
  let curQuery = '';
  function render(d){
    cur = d;
    const inList = d.stops.some(x => normQ(x) === normQ(d.stop));
    const sel = (inList ? '' : `<option value="" selected>${t('pickStop')}</option>`)
      + d.stops.map(x => `<option value="${esc(x)}"${inList && normQ(x) === normQ(d.stop) ? ' selected' : ''}>${esc(x)}</option>`).join('');
    $('selfRes').innerHTML = `<div class="card" style="margin-top:10px"><div class="line-head"><span class="nm">${esc(d.line)}</span> <span class="badge" style="margin-inline-start:6px">${t('line')}</span></div>`
      + (d.locked
        ? `<div class="mut" style="margin-top:6px;color:#e0a252">${t('selfLocked')}</div>`
        : `<label style="margin-top:4px">${t('selfPick')}</label><input id="selfStopInp" list="selfStopDL" autocomplete="off" placeholder="${esc(t('stopPh'))}"><datalist id="selfStopDL">${d.stops.map(x => `<option value="${esc(x)}"></option>`).join('')}</datalist><div class="mut hidden" id="selfStopNote" style="color:#e0a252;font-size:12px;margin-top:4px">${t('stopWarn')}</div>`
          + `<div style="margin-top:12px"><button class="btn" id="selfSaveBtn" style="width:100%">${t('selfSave')}</button></div>`)
      + row(t('colName'), esc(d.name)) + row(t('colCode'), esc(d.code))
      + row(t('selfCurrent'), esc(d.stop)) + row(t('colTime'), esc(d.time))
      + `<div class="ok-box hidden" id="selfOkBox" style="margin-top:10px"><div id="selfOkMsg"></div></div></div>`;
    const b = $('selfSaveBtn');
    if (b) b.onclick = save;
    const si = $('selfStopInp');
    if (si) si.oninput = () => { const v = si.value.trim(); $('selfStopNote').classList.toggle('hidden', !(d.stops.length && v.length >= 2 && !d.stops.some(x => normQ(x) === normQ(v)))); };
  }
  async function find(){
    showErr('');
    $('selfRes').innerHTML = '';
    const q = ($('selfQuery').value || '').trim();
    if (!q) { showErr(t('selfNeedOne')); return; }
    const isCode = /^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(q);
    const nameWords = q.split(/\s+/).filter(Boolean);
    if (!isCode && nameWords.length < 3) { showErr(t('errNameTriple')); return; }
    const body = isCode ? { code: q } : { name: q };
    curQuery = q;
    const btn = $('selfFindBtn'); btn.disabled = true;
    try {
      const r = await fetch('/api/public/my-line', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const d = await r.json();
      if (r.status === 429) { showErr(t('errRate')); return; }
      if (!d.found) { showErr(d.multi ? (d.code ? t('selfContactAdmin') : t('selfMultiName')) : t('selfNotFound')); return; }
      if (window.__elsRememberCode) window.__elsRememberCode(d.code);
      if (window.__elsBadge) window.__elsBadge(d.kind);
      render(d);
    } catch (e) { showErr(t('selfNotFound')); }
    finally { btn.disabled = false; }
  }
  async function save(){
    if (!cur) return;
    let stop = $('selfStopInp') ? $('selfStopInp').value.trim() : '';
    if (!stop || stop.length < 2) { showErr(t('pickStop')); return; }
    showErr('');
    const btn = $('selfSaveBtn'); btn.disabled = true; btn.textContent = t('selfSaving');
    try {
      const isCodeQ = /^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      const idBody = isCodeQ ? { code: curQuery } : { name: curQuery };
      idBody.stop = stop;
      const r = await fetch('/api/public/my-stop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(idBody) });
      const d = await r.json();
      if (r.status === 429) { showErr(t('errRate')); return; }
      if (!d.ok) { if (d.error === 'locked') { cur.locked = true; render(cur); showErr(t('selfLocked')); return; } showErr(t('selfNotFound')); return; }
      cur.stop = d.stop; cur.warn = d.official === false;
      const box = $('selfOkBox'); if (box) box.classList.remove('hidden');
      const msg = $('selfOkMsg'); if (msg) msg.textContent = d.unchanged ? t('selfSame') : t('selfSaved') + ' ' + d.stop;
      cur.locked = true;
      render(cur);
      const box2 = $('selfOkBox'); if (box2) box2.classList.remove('hidden');
      const msg2 = $('selfOkMsg'); if (msg2) msg2.textContent = (d.official === false ? t('selfSavedWarn') : t('selfSaved')) + ' ' + d.stop;
    } catch (e) { showErr(t('selfNotFound')); }
    finally { const b2 = $('selfSaveBtn'); if (b2) { b2.disabled = false; b2.textContent = t('selfSave'); } }
  }
  $('selfFindBtn').onclick = find;
  $('selfQuery').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); find(); } });
})();

$('loginBtn').onclick = async () => {
  $('loginErr').classList.add('hidden');
  try {
    const lr = await api('/api/login', { username: $('loginUser').value.trim(), password: $('loginPass').value, role: ($('loginRole') || {}).value || '' });
    document.body.classList.toggle('is-viewer', !!(lr && lr.role === 'viewer'));
    await bootAdmin();
  } catch (e) { $('loginErr').classList.remove('hidden'); }
};
$('loginPass').addEventListener('keydown', e => { if (e.key === 'Enter') $('loginBtn').click(); });
$('refreshBtn').onclick = async () => {
  const btn = $('refreshBtn'); if (btn.classList.contains('spin')) return;
  btn.classList.add('spin');
  try {
    if (!$('adminView').classList.contains('hidden')) await loadAdmin();
    else if (!$('regView').classList.contains('hidden')) await loadPublic();
  } catch (e) { if (e && e.status === 401) { ADMIN_DATA = null; show('login'); } }
  setTimeout(() => btn.classList.remove('spin'), 600);
};
$('logoutBtn').onclick = async () => { await api('/api/logout', {}); ADMIN_DATA = null; show('reg'); };
$('pwBtn').onclick = async () => {
  const msg = $('pwMsg');
  const show = (txt, ok) => { msg.textContent = txt; msg.style.color = ok ? '#4caf50' : '#e53935'; msg.classList.remove('hidden'); };
  const next = $('pwNew').value;
  if (next.length < 6) { show(t('pwShort'), false); return; }
  try {
    await api('/api/admin/password', { next });
    $('pwNew').value = '';
    show(t('pwDone'), true);
  } catch (e) { show(t('pwErr'), false); }
};


/* ---------- line details: 3D seat view ---------- */
Object.assign(I.ar, {
  lvDetails:'تفاصيل الخط', lvSeats:'مقاعد العربية', lvRegList:'المسجلين في الخط', lCar:'نوع العربية', lTrip:'الحالة', lTripNone:'—', lShared:'شركة مشتركة', lSharedYes:'أيوه — شركة مشتركة', lSharedNo:'لأ — خط عادي',
  lvStopW:'محطة', lvNoTime:'الميعاد مش مسجل', lvCapUnset:'السعة مش محددة',
  lvCapUnsetHint:'النسبة والزيادة مش بيتحسبوا لأن عدد كراسي العربية مش متسجل على الخط ده.',
  lvCapHint:'عدد كراسي العربية بيتسجل من الخانة اللي تحت.',
  lvCapSave:'حفظ السعة', lvCapEdit:'تعديل السعة', lvSeatW:'كرسي', lvRiderW:'راكب',
  lvEmptySeat:'مقعد فاضي', lvSeatedRider:'راكب مسجل', lvStandingW:'واقف',
  lvOver:'زيادة {n} عن السعة', lvPct:'{n}% من السعة', lvSecTitle:'راكبين الخط ده في ورديات تانية',
  lvScrollHint:'في مسجلين تانيين تحت، مرّر جوه القائمة',
  lvShift2:'وردية تانية', lvShift3:'وردية تالتة', lvPrimaryW:'أساسي', lvBack:'رجوع',
  lvNoRidersW:'لسه مفيش موظفين مسجلين في الخط ده', lvSaved:'اتحفظت السعة ✔', lvBadCap:'اكتب عدد كراسي صحيح',
  lvFirstSeats:'الرسم بيوضح أول {n} كرسي'
});
Object.assign(I.en, {
  lvDetails:'Line details', lvSeats:'Bus seats', lvRegList:'Registered on the line', lCar:'Vehicle type', lTrip:'Status', lTripNone:'—', lShared:'Shared company', lSharedYes:'Yes — shared company', lSharedNo:'No — normal line',
  lvStopW:'stops', lvNoTime:'No time set', lvCapUnset:'Capacity not set',
  lvCapUnsetHint:'This line has no seat count yet, so over-capacity cannot be worked out. Enter the seat count here and it is saved on the line; the seat view appears as soon as it is saved.',
  lvCapHint:'Enter the bus seat count to see the seats and any over-capacity.',
  lvCapSave:'Save capacity', lvCapEdit:'Edit capacity', lvSeatW:'seats', lvRiderW:'riders',
  lvEmptySeat:'Empty seat', lvSeatedRider:'Registered rider', lvStandingW:'standing',
  lvOver:'{n} over capacity', lvPct:'{n}% of capacity', lvSecTitle:'Riders using this line on other shifts',
  lvScrollHint:'More riders below, scroll inside the list',
  lvShift2:'Shift 2', lvShift3:'Shift 3', lvPrimaryW:'Primary', lvBack:'Back',
  lvNoRidersW:'No employees registered on this line yet', lvSaved:'Capacity saved ✔', lvBadCap:'Enter a valid seat count',
  lvFirstSeats:'The drawing shows the first {n} seats'
});

let LV_ID = null;
function lvLine(id){ const L = (ADMIN_DATA && ADMIN_DATA.lines) || []; for (let i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
function lvAll(){ const out = []; ((ADMIN_DATA && ADMIN_DATA.lines) || []).forEach(l => (l.riders || []).forEach(r => out.push(r))); return out; }
function lvHHMM(v){ const m = String(v == null ? '' : v).match(/^(\d{1,2}):(\d{2})/); return m ? (('0' + m[1]).slice(-2) + ':' + m[2]) : ''; }
function lvRep(k, n){ return String(t(k)).replace('{n}', n); }

function lvPerson(px, py, sc){
  return '<g transform="translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ') scale(' + sc.toFixed(3) + ')">' +
    '<ellipse cx="0" cy="2" rx="24" ry="8" fill="rgba(0,0,0,.5)"/>' +
    '<path d="M-19,3 C-19,-21 -12,-32 0,-32 C12,-32 19,-21 19,3 Z" fill="url(#lvBody)" stroke="rgba(195,220,255,.5)" stroke-width="1"/>' +
    '<circle cx="0" cy="-43" r="13" fill="url(#lvHead)"/>' +
    '<circle cx="-4.2" cy="-47" r="3.8" fill="rgba(255,255,255,.85)"/></g>';
}

function lvScene(cap, seatIds, standIds){
  const filled = (seatIds || []).length, over = (standIds || []).length;
  const W = 1000, H = 620, HOR = 208, F = 1180;
  const HW = 1.25, CEIL = 2.05, PITCH = 0.95, SWID = 0.42, SDEEP = 0.44, SH = 0.45, BHT = 0.86, HRT = 0.98;
  const MAXDRAW = 60, MAXSTAND = 10;
  const rows = Math.max(1, Math.ceil(Math.min(cap, MAXDRAW) / 4));
  const camX = 0.30, camY = (rows - 1) * PITCH + 2.70, camZ = 1.56;
  const yFront = -0.95, yBack = camY - 0.55;
  const seatX = [-1.00, -0.53, 0.53, 1.00];
  const items = [];
  const fY = (x0, x1, y, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  const fZ = (x0, x1, y0, y1, z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
  const fX = (x, y0, y1, z0, z1) => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]];
  const depthOf = p => camY - p[1];
  function add(pts, fill, stroke, sw, bias, dash, attrs){
    let d = 0;
    for (let i = 0; i < pts.length; i++) { const dd = depthOf(pts[i]); if (dd < 0.35) return; d += dd; }
    items.push({ kind: 'p', pts: pts, fill: fill, stroke: stroke, sw: sw || 1, dash: dash || '', attrs: attrs || '', depth: d / pts.length - (bias || 0) });
  }
  function dot(c, r, fill, stroke, sw, bias, attrs){
    const d = depthOf(c); if (d < 0.35) return;
    items.push({ kind: 'c', c: c, r: r, fill: fill, stroke: stroke, sw: sw || 1, attrs: attrs || '', depth: d - (bias || 0) });
  }

  /* ---- shell: floor / ceiling / walls / windows, split per row ---- */
  const edges = [];
  for (let i = 0; i <= rows + 2; i++) edges.push(i * PITCH - 0.80);
  edges.push(yBack);
  for (let i = 0; i < edges.length - 1; i++) {
    const a = Math.max(edges[i], yFront), b = Math.min(edges[i + 1], yBack);
    if (b - a < 0.02) continue;
    add(fZ(-HW, HW, a, b, 0), 'url(#lvFloor)', 'none', 0);
    add(fZ(-0.32, 0.32, a, b, 0.004), 'rgba(96,146,236,.17)', 'none', 0);
    add(fZ(-0.10, 0.10, a, b, 0.006), 'rgba(150,190,255,.10)', 'none', 0);
    add(fZ(-HW, HW, a, b, CEIL), 'url(#lvCeil)', 'none', 0);
    add(fX(-HW, a, b, 0, CEIL), 'url(#lvWallL)', 'rgba(120,160,240,.16)', 1);
    add(fX(HW, a, b, 0, CEIL), 'url(#lvWallR)', 'rgba(120,160,240,.16)', 1);
    if (i < rows + 1) {
      add(fX(-HW + 0.012, a + 0.20, b - 0.20, 0.98, 1.70), 'url(#lvGlassL)', 'rgba(150,190,255,.38)', 1.2, -0.02);
      add(fX(HW - 0.012, a + 0.20, b - 0.20, 0.98, 1.70), 'url(#lvGlassR)', 'rgba(150,190,255,.38)', 1.2, -0.02);
      add(fX(-HW + 0.010, a + 0.20, b - 0.20, 1.24, 1.42), 'rgba(150,196,246,.34)', 'none', 0, -0.03);
      add(fX(HW - 0.010, a + 0.20, b - 0.20, 1.24, 1.42), 'rgba(150,196,246,.34)', 'none', 0, -0.03);
      add(fX(-HW + 0.008, a + 0.20, b - 0.20, 0.955, 0.995), 'rgba(190,214,250,.30)', 'none', 0, -0.035);
      add(fX(HW - 0.008, a + 0.20, b - 0.20, 0.955, 0.995), 'rgba(190,214,250,.30)', 'none', 0, -0.035);
      add(fX(-HW + 0.008, a + 0.20, b - 0.20, 1.685, 1.715), 'rgba(190,214,250,.26)', 'none', 0, -0.035);
      add(fX(HW - 0.008, a + 0.20, b - 0.20, 1.685, 1.715), 'rgba(190,214,250,.26)', 'none', 0, -0.035);
    }
  }
  add(fZ(-0.46, -0.24, yFront, yBack, CEIL - 0.020), 'rgba(255,206,140,.13)', 'none', 0, -0.5);
  add(fZ(0.24, 0.46, yFront, yBack, CEIL - 0.020), 'rgba(255,206,140,.13)', 'none', 0, -0.5);
  add(fZ(-0.40, -0.30, yFront, yBack, CEIL - 0.022), 'rgba(255,222,166,.42)', 'none', 0, -0.5);
  add(fZ(0.30, 0.40, yFront, yBack, CEIL - 0.022), 'rgba(255,222,166,.42)', 'none', 0, -0.5);

  /* ---- front: windshield, driver ---- */
  add(fY(-HW, HW, yFront, 0.06, 1.02), 'url(#lvWindLow)', 'none', 0);
  add(fY(-HW, HW, yFront, 1.02, CEIL - 0.06), 'url(#lvWindSky)', 'rgba(170,205,255,.45)', 1.8);
  add(fY(-HW, HW, yFront - 0.002, 1.02, 1.34), 'url(#lvWindRoad)', 'none', 0, -0.01);
  add(fY(-HW, HW, yFront - 0.004, 1.335, 1.345), 'rgba(214,234,255,.5)', 'none', 0, -0.02);
  add(fY(-HW, HW, yFront - 0.006, CEIL - 0.20, CEIL - 0.06), 'rgba(9,15,26,.92)', 'none', 0, -0.03);
  add(fX(-0.98, yFront - 0.006, yFront - 0.004, 1.02, CEIL - 0.06), 'rgba(8,13,24,.9)', 'none', 0, -0.05);
  add(fX(0.98, yFront - 0.006, yFront - 0.004, 1.02, CEIL - 0.06), 'rgba(8,13,24,.9)', 'none', 0, -0.05);
  add(fY(-1.04, -0.44, yFront + 0.82, 0.52, 1.02), 'url(#lvBody)', 'rgba(190,215,255,.32)', 1, 0.25);
  dot([-0.74, yFront + 0.80, 1.16], 0.11, 'url(#lvHead)', 'none', 0, 0.3);
  dot([-0.74, yFront + 0.62, 0.98], 0.18, 'none', 'rgba(200,222,255,.55)', 2.4, 0.35);

  /* ---- seats + riders ---- */
  const total = Math.min(cap, MAXDRAW);
  let idx = 0;
  for (let rr = 0; rr < rows; rr++) {
    const r = rr;
    const yb = r * PITCH, rear = yb + SDEEP, front = yb + 0.04;
    for (let c = 0; c < 4; c++) {
      if (r * 4 + c >= total) continue;
      const cx = seatX[c], on = idx < filled;
      const rid = on ? seatIds[idx] : -1;
      const RA = rid >= 0 ? ' data-ri="' + rid + '"' : '';
      const vx = (((idx * 37) % 11) - 5) / 220, vz = (((idx * 53) % 7) - 3) / 95, vr = 0.089 + ((idx * 29) % 5) / 520;
      idx++;
      const sFill = on ? 'url(#lvSeatB)' : 'url(#lvSeatE)';
      const sEdge = on ? 'rgba(150,190,255,.34)' : 'rgba(140,180,255,.30)';
      /* cushion + its front lip */
      add(fZ(cx - SWID / 2, cx + SWID / 2, front, rear, SH), on ? 'url(#lvSeatC)' : 'rgba(40,58,92,.95)', on ? 'rgba(150,190,255,.28)' : 'rgba(150,195,255,.42)', on ? 1 : 1.4, 0, on ? '' : '7 5');
      add(fY(cx - SWID / 2, cx + SWID / 2, front, SH - 0.10, SH), 'rgba(52,84,140,.65)', 'none', 0, 0.01);
      /* backrest box: rear face, top, two sides */
      add(fY(cx - SWID / 2, cx + SWID / 2, rear, SH, BHT), sFill, sEdge, 1.1, 0.02, on ? '' : '6 5', RA);
      add(fZ(cx - SWID / 2, cx + SWID / 2, rear - 0.09, rear, BHT), 'rgba(176,208,255,.42)', 'none', 0, 0.03);
      add(fX(cx - SWID / 2, rear - 0.09, rear, SH, BHT), 'rgba(24,38,64,.95)', sEdge, 0.8, 0.04);
      add(fX(cx + SWID / 2, rear - 0.09, rear, SH, BHT), 'rgba(30,46,76,.95)', sEdge, 0.8, 0.04);
      /* headrest */
      add(fY(cx - 0.13, cx + 0.13, rear, BHT, HRT), sFill, sEdge, 1, 0.05);
      add(fZ(cx - 0.13, cx + 0.13, rear - 0.08, rear, HRT), 'rgba(186,214,255,.5)', 'none', 0, 0.06);
      if (on) {
        add([[cx - 0.215 + vx, rear - 0.15, 0.80], [cx + 0.215 + vx, rear - 0.15, 0.80], [cx + 0.180 + vx, rear - 0.15, 1.170], [cx + 0.105 + vx, rear - 0.15, 1.245], [cx - 0.105 + vx, rear - 0.15, 1.245], [cx - 0.180 + vx, rear - 0.15, 1.170]], 'url(#lvShirt)', 'rgba(150,190,255,.28)', 0.9, -0.06, '', RA);
        add([[cx - 0.070 + vx, rear - 0.15, 1.225], [cx + 0.070 + vx, rear - 0.15, 1.225], [cx + 0.060 + vx, rear - 0.15, 1.315], [cx - 0.060 + vx, rear - 0.15, 1.315]], 'rgba(52,84,140,.9)', 'none', 0, -0.05);
        dot([cx + vx, rear - 0.15, 1.412 + vz], vr, 'url(#lvHead)', 'rgba(255,255,255,.16)', 0.5, 0.24, RA);
      } else {
        add(fY(cx - 0.13, cx + 0.13, rear - 0.02, SH + 0.02, SH + 0.08), 'rgba(120,160,240,.20)', 'none', 0, 0.1);
      }
    }
  }
  /* ---- standing riders when over capacity ---- */
  for (let k = 0; k < Math.min(over, MAXSTAND); k++) {
    const sy = Math.max(yFront + 0.9, yBack - 1.95 - k * 0.50);
    const sx = (k % 2 ? 0.13 : -0.13);
    add(fZ(sx - 0.21, sx + 0.21, sy - 0.15, sy + 0.15, 0.006), 'rgba(226,36,63,.34)', 'none', 0, 0.3);
    const sid = standIds && standIds[k] !== undefined ? standIds[k] : -1;
    const SA = sid >= 0 ? ' data-ri="' + sid + '"' : '';
    add(fY(sx - 0.185, sx + 0.185, sy, 0.70, 1.36), 'url(#lvShirt)', 'rgba(226,130,150,.45)', 1, 0.12, '', SA);
    dot([sx, sy, 1.50], 0.105, 'url(#lvHead)', 'rgba(226,130,150,.4)', 0.8, 0.16, SA);
  }

  items.sort((a, b) => b.depth - a.depth);
  const f1 = n => n.toFixed(1);
  const pr = p => { const d = camY - p[1]; return [W / 2 + F * (p[0] - camX) / d, HOR + F * (camZ - p[2]) / d]; };
  let s = '<svg class="lv-scene" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img">';
  s += '<defs>' +
    '<linearGradient id="lvFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1428"/><stop offset="1" stop-color="#17253f"/></linearGradient>' +
    '<linearGradient id="lvCeil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1b31"/><stop offset="1" stop-color="#1c2a44"/></linearGradient>' +
    '<linearGradient id="lvWallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f1a30"/><stop offset="1" stop-color="#1a2a46"/></linearGradient>' +
    '<linearGradient id="lvWallR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0f1a30"/><stop offset="1" stop-color="#1a2a46"/></linearGradient>' +
    '<linearGradient id="lvGlassL" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stop-color="#31507f"/><stop offset="0.6" stop-color="#1b2f52"/><stop offset="1" stop-color="#27405f"/></linearGradient>' +
    '<linearGradient id="lvGlassR" x1="1" y1="0" x2="0" y2="0.4"><stop offset="0" stop-color="#31507f"/><stop offset="0.6" stop-color="#1b2f52"/><stop offset="1" stop-color="#27405f"/></linearGradient>' +
    '<linearGradient id="lvWind" x1="0" y1="0" x2="0.15" y2="1"><stop offset="0" stop-color="#3c5c88"/><stop offset="0.45" stop-color="#24405f"/><stop offset="1" stop-color="#17263f"/></linearGradient>' +
    '<linearGradient id="lvWindSky" x1="0" y1="0" x2="0.08" y2="1"><stop offset="0" stop-color="#24405f"/><stop offset="0.45" stop-color="#3a5f88"/><stop offset="0.80" stop-color="#5b83ab"/><stop offset="1" stop-color="#6d93b6"/></linearGradient>' +
    '<linearGradient id="lvWindRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26313d"/><stop offset="0.5" stop-color="#1a222c"/><stop offset="1" stop-color="#10161f"/></linearGradient>' +
    '<linearGradient id="lvWindLow" x1="0" y1="0" x2="0.1" y2="1"><stop offset="0" stop-color="#1a2c46"/><stop offset="1" stop-color="#0c1524"/></linearGradient>' +
    '<linearGradient id="lvShirt" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stop-color="#40679f"/><stop offset="0.5" stop-color="#24405f"/><stop offset="1" stop-color="#16263f"/></linearGradient>' +
    '<linearGradient id="lvBody" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#93b4ff"/><stop offset="0.45" stop-color="#3f6ce4"/><stop offset="1" stop-color="#1b3480"/></linearGradient>' +
    '<linearGradient id="lvSeatB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a5a8e"/><stop offset="1" stop-color="#1e2f4e"/></linearGradient>' +
    '<linearGradient id="lvSeatC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#44639a"/><stop offset="1" stop-color="#24334f"/></linearGradient>' +
    '<linearGradient id="lvSeatE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a5c"/><stop offset="1" stop-color="#1a2540"/></linearGradient>' +
    '<radialGradient id="lvHead" cx="0.36" cy="0.28" r="0.82"><stop offset="0" stop-color="#fff6ec"/><stop offset="0.55" stop-color="#eccfb4"/><stop offset="1" stop-color="#bd9a78"/></radialGradient>' +
    '<radialGradient id="lvVig" cx="0.5" cy="0.5" r="0.78"><stop offset="0.42" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></radialGradient>' +
    '</defs>';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0a1324" pointer-events="none"/>';
  items.forEach(it => {
    if (it.kind === 'c') {
      const p = pr(it.c), d = camY - it.c[1], r = Math.max(1.2, Math.min(34, F * it.r / d));
      s += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + f1(r) + '" fill="' + it.fill + '"' + (it.stroke !== 'none' ? ' stroke="' + it.stroke + '" stroke-width="' + it.sw + '"' : '') + (it.attrs || '') + '/>';
    } else {
      const pts = it.pts.map(pr);
      s += '<polygon points="' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ') + '" fill="' + it.fill + '"' + (it.stroke && it.stroke !== 'none' ? ' stroke="' + it.stroke + '" stroke-width="' + it.sw + '" stroke-linejoin="round"' : '') + (it.dash ? ' stroke-dasharray="' + it.dash + '"' : '') + (it.attrs || '') + '/>';
    }
  });
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="url(#lvVig)" pointer-events="none"/>';
  s += '</svg>';
  return { svg: s, drawn: total, rows: rows };
}
function lvRowHtml(r, shift, ri){
  const nm = String(r.name || '');
  const ini = nm.trim().charAt(0) || '•';
  const stop = shift === 2 ? (r.stop2 || '') : shift === 3 ? (r.stop3 || '') : (r.stop || '');
  const tm = shift === 2 ? lvHHMM(r.time2) : shift === 3 ? lvHHMM(r.time3) : lvHHMM(r.time);
  const chip = shift ? '<span class="lv-chip ' + (shift === 2 ? 's2' : 's3') + '">' + esc(t(shift === 2 ? 'lvShift2' : 'lvShift3')) + '</span>' : '';
  return '<div class="lv-r" data-ri="' + (ri === undefined ? -1 : ri) + '" data-sh="' + (shift || 0) + '"><div class="lv-av">' + esc(ini) + '</div>' +
    '<div class="lv-nm">' + esc(nm) + (r.code ? '<span>#' + esc(r.code) + '</span>' : '') + '</div>' +
    '<div class="lv-st">' + (stop ? esc(stop) : '—') + (chip ? ' ' + chip : '') + '</div>' +
    '<div class="lv-tm">' + (tm || '—') + '</div></div>';
}

let LV_RIDERS = [], LV_SEL = -1;
function lvMark(i){
  const all = document.querySelectorAll('#lvScene .lv-hi');
  for (let k = 0; k < all.length; k++) all[k].classList.remove('lv-hi');
  if (i < 0) return;
  const els = document.querySelectorAll('#lvScene [data-ri="' + i + '"]');
  for (let k = 0; k < els.length; k++) els[k].classList.add('lv-hi');
}
function lvPopClose(){ const c = document.getElementById('lvPop'); if (c) c.parentNode.removeChild(c); }
function lvSelect(i){
  LV_SEL = i;
  lvMark(i);
  const rows = document.querySelectorAll('#lvRiders .lv-r.sel');
  for (let k = 0; k < rows.length; k++) rows[k].classList.remove('sel');
  const row = document.querySelector('#lvRiders .lv-r[data-ri="' + i + '"]');
  if (row) row.classList.add('sel');
  const r = LV_RIDERS[i];
  const host = document.getElementById('lvScene');
  if (!r || !host) { lvPopClose(); return; }
  const card0 = host.closest('.lv-card') || host.parentNode;
  let card = document.getElementById('lvPop');
  if (!card) { card = document.createElement('div'); card.id = 'lvPop'; card.className = 'lv-pop'; }
  if (card.parentNode !== card0) card0.insertBefore(card, host.nextSibling);
  const cap = +(lvLine(LV_ID) || {}).capacity || 0;
  const standing = cap > 0 && i >= cap;
  card.innerHTML = '<b>' + esc(String(r.name || '')) + '</b>' +
    '<div class="k">#' + esc(String(r.code || '—')) + '</div>' +
    '<div><span class="k">' + esc(t('lvStopW')) + ':</span> ' + esc(String(r.stop || '—')) + '</div>' +
    '<div><span class="k">' + esc(t('time')) + ':</span> ' + (lvHHMM(r.time) || '—') + '</div>' +
    (standing ? '<div class="st">' + esc(t('lvStandingW')) + '</div>' : '');
}
function lvBindScene(riders){
  const host = document.getElementById('lvScene');
  if (!host) return;
  lvPopClose();
  host.onclick = ev => {
    const tgt = ev.target.closest ? ev.target.closest('[data-ri]') : null;
    if (!tgt) { LV_SEL = -1; lvMark(-1); lvPopClose(); return; }
    lvSelect(+tgt.getAttribute('data-ri'));
  };
  host.onmouseover = ev => {
    const tgt = ev.target.closest ? ev.target.closest('[data-ri]') : null;
    if (tgt) lvMark(+tgt.getAttribute('data-ri'));
  };
  host.onmouseleave = () => lvMark(LV_SEL);
  const box = document.getElementById('lvRiders');
  if (!box) return;
  box.onmouseover = ev => {
    const row = ev.target.closest ? ev.target.closest('.lv-r') : null;
    if (!row) return;
    const ri = +row.getAttribute('data-ri');
    if (ri >= 0) lvMark(ri);
  };
  box.onmouseleave = () => lvMark(LV_SEL);
  box.onclick = ev => {
    const row = ev.target.closest ? ev.target.closest('.lv-r') : null;
    if (!row) return;
    const ri = +row.getAttribute('data-ri');
    if (ri >= 0) lvSelect(ri);
  };
}

function renderLineView(){
  const l = lvLine(LV_ID);
  if (!l) { show('admin'); return; }
  const cap = +l.capacity || 0;
  const riders = (l.riders || []).slice();
  const all = lvAll();
  const s2 = all.filter(r => r.line2Id === l.id);
  const s3 = all.filter(r => r.line3Id === l.id);
  const stOf = (r, sh) => String((sh === 2 ? r.stop2 : sh === 3 ? r.stop3 : r.stop) || '').trim();
  const byStop = (a, b, sh) => {
    const x = stOf(a, sh), y = stOf(b, sh);
    if (!x !== !y) return x ? -1 : 1;
    const c = x.localeCompare(y, 'ar');
    return c !== 0 ? c : String(a.name || '').localeCompare(String(b.name || ''), 'ar');
  };
  riders.sort((a, b) => byStop(a, b, 0));
  s2.sort((a, b) => byStop(a, b, 2));
  s3.sort((a, b) => byStop(a, b, 3));
  const stopsN = (l.officialStops && l.officialStops.length) ? l.officialStops.length : (l.stops || []).length;
  const time = lvHHMM(l.time);
  $('lvName').textContent = l.name;
  const _lv = lvLine(LV_ID) || {};
  $('lvSub').textContent = stopsN + ' ' + t('lvStopW') + ' · ' + (time ? t('time') + ' ' + time : t('lvNoTime'))
    + (_lv.carType ? ' · ' + _lv.carType : '') + (_lv.tripStatus ? ' · ' + _lv.tripStatus : '');
  const st = $('lvStatus');
  st.textContent = l.active ? t('active') : t('suspended');
  st.className = 'badge ' + (l.active ? 'on' : 'off');
  $('lvExport').setAttribute('href', '/api/admin/export.xlsx?line=' + encodeURIComponent(l.id));
  $('lvPrint').setAttribute('href', '/api/admin/line/sheet?id=' + encodeURIComponent(l.id));
  const over = cap > 0 ? Math.max(0, riders.length - cap) : 0;
  const head = $('lvCapHead');
  if (cap > 0) {
    head.className = 'lv-cap' + (over > 0 ? ' over' : '');
    head.innerHTML = '<b>' + riders.length + '</b><span>/ ' + cap + ' ' + esc(t('lvRiderW')) + '</span>' + (over > 0 ? '<span class="lv-warn">' + esc(lvRep('lvOver', over)) + '</span>' : '');
  } else {
    head.className = 'lv-cap';
    head.innerHTML = '<b>' + riders.length + '</b><span>' + esc(t('lvRiderW')) + '</span>';
  }
  $('lvChips').innerHTML = '<span class="lv-chip"><b>' + riders.length + '</b> ' + esc(t('lvPrimaryW')) + '</span>' +
    '<span class="lv-chip s2"><b>' + s2.length + '</b> ' + esc(t('lvShift2')) + '</span>' +
    '<span class="lv-chip s3"><b>' + s3.length + '</b> ' + esc(t('lvShift3')) + '</span>';
  const sceneBox = $('lvScene');
  const seated = riders.length;
  const drawN = cap > 0 ? Math.max(cap, seated) : seated;
  if (drawN > 0) {
    const seatIds = riders.map((r, i) => i);
    LV_RIDERS = riders;
    const out = lvScene(drawN, seatIds, []);
    sceneBox.innerHTML = out.svg;
    lvBindScene(riders);
    let leg = '<span class="lv-lg1"><i></i>' + esc(t('lvSeatedRider')) + '</span>';
    if (drawN > seated) leg += '<span class="lv-lg2"><i></i>' + esc(t('lvEmptySeat')) + ' ' + (drawN - seated) + '</span>';
    if (over > 0) leg += '<span class="lv-lg3"><i></i>' + esc(lvRep('lvOver', over)) + '</span>';
    if (cap > 0) leg += '<span>' + esc(lvRep('lvPct', Math.round(riders.length * 100 / cap))) + '</span>';
    if (drawN > 60) leg += '<span>' + esc(lvRep('lvFirstSeats', 60)) + '</span>';
    $('lvLegend').innerHTML = leg;
  } else {
    sceneBox.innerHTML = '<div class="lv-empty">' + esc(t('lvNoRidersW')) + '</div>';
    $('lvLegend').innerHTML = '';
  }
  $('lvCapBox').innerHTML = '<input id="lvCapIn" inputmode="numeric" autocomplete="off" placeholder="' + esc(t('lvSeatW')) + '" value="' + (cap || '') + '">' +
    '<button class="btn small" id="lvCapSave" type="button">' + esc(t('lvCapSave')) + '</button>' +
    '<span class="mut" id="lvCapMsg" style="font-size:11.5px"></span>';
  $('lvCapSave').onclick = async () => {
    let v = ($('lvCapIn').value || '').replace(/[^0-9]/g, '');
    if (v === '0') v = '';
    const msg = $('lvCapMsg');
    if (v && (+v < 1 || +v > 500)) { msg.textContent = t('lvBadCap'); msg.style.color = '#e66'; return; }
    try {
      await api('/api/admin/line/update', { id: l.id, capacity: v || '0' });
      await loadAdmin();
      renderLineView();
      const m2 = $('lvCapMsg');
      if (m2) { m2.textContent = t('lvSaved'); m2.style.color = '#4caf50'; }
    } catch (e) { msg.textContent = t('pwErr'); msg.style.color = '#e66'; }
  };
  const note = $('lvNote');
  if (cap > 0) { note.className = 'lv-note hidden'; note.innerHTML = ''; }
  else { note.className = 'lv-note'; note.innerHTML = '<b>' + esc(t('lvCapUnset')) + '</b> — ' + esc(t('lvCapUnsetHint')); }
  const box = $('lvRiders');
  if (!riders.length && !s2.length && !s3.length) { box.innerHTML = '<div class="lv-empty">' + esc(t('lvNoRidersW')) + '</div>'; return; }
  let html = '';
  riders.forEach((r, i) => { html += lvRowHtml(r, 0, i); });
  if (s2.length || s3.length) {
    html += '<div class="lv-sec"><h4>' + esc(t('lvSecTitle')) + '</h4>';
    s2.forEach(r => { html += lvRowHtml(r, 2, -1); });
    s3.forEach(r => { html += lvRowHtml(r, 3, -1); });
    html += '</div>';
  }
  box.innerHTML = html;
  setTimeout(() => {
    const more = $('lvMore');
    if (!more) return;
    const can = box.scrollHeight > box.clientHeight + 6;
    more.classList.toggle('hidden', !can);
    more.textContent = can ? t('lvScrollHint') : '';
    box.classList.toggle('has-more', can);
  }, 0);
}

function openLine(id){
  LV_ID = id;
  renderLineView();
  show('line');
  window.scrollTo(0, 0);
}

/* ---------- admin ---------- */
let ADMIN_DATA = null;
let MM_DATA = null;
async function loadMismatch(){
  try { MM_DATA = await api('/api/admin/stops/mismatch'); } catch (e) { MM_DATA = null; }
  const badge = $('mmCount');
  if (!badge) return;
  if (MM_DATA && MM_DATA.count) { badge.textContent = MM_DATA.count; badge.classList.remove('hidden'); }
  else { badge.textContent = ''; badge.classList.add('hidden'); }
}
function renderMismatch(){
  const box = $('mmList');
  if (!box) return;
  const rows = (MM_DATA && MM_DATA.rows) || [];
  if (!rows.length) { box.innerHTML = '<div class="mut">' + esc(t('mmEmpty')) + '</div>'; return; }
  box.innerHTML = '';
  rows.forEach(r => {
    const d = document.createElement('div');
    d.className = 'mrow';
    d.style.marginBottom = '8px';
    d.innerHTML = '<div class="t1">' + esc(r.name) + ' <span class="mut">' + (r.code ? '• ' + esc(r.code) : '') + '</span></div>' +
      '<div class="t2">' + esc(r.line) + '<br>' + esc(t('stop')) + ': <b>' + esc(r.stop || '—') + '</b></div>' +
      '<div style="margin-top:6px"><button class="btn small ghost" data-edit="' + esc(r.id) + '">' + esc(t('edit')) + '</button></div>';
    box.appendChild(d);
  });
  box.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => {
    const rid = b.dataset.edit;
    let found = null;
    (ADMIN_DATA.lines || []).forEach(l => l.riders.forEach(rr => { if (rr.id === rid) found = rr; }));
    if (found) { $('mmModal').classList.add('hidden'); openEdit(found); }
  });
}
async function bootAdmin(){ show('admin'); await loadAdmin(); }
async function loadAdmin(){
  ADMIN_DATA = await api('/api/admin/lines');
  renderAdmin();
  renderCompanies();
  renderEmpSearch();
  await loadMismatch();
}
function renderCompanies(){
  const list = (ADMIN_DATA && ADMIN_DATA.companies) || [];
  $('compCount').textContent = list.length;
  const box = $('compChips'); box.innerHTML = '';
  list.forEach(c => {
    const chip = document.createElement('span');
    chip.className = 'st';
    chip.innerHTML = `${esc(c)} <b style="cursor:pointer;color:#d33" data-comdel="${esc(c)}">✕</b>`;
    box.appendChild(chip);
  });
  box.querySelectorAll('[data-comdel]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmCompDel'))) return;
    await api('/api/admin/companies', { remove: b.dataset.comdel });
    await loadAdmin();
  });
}
$('compHead').onclick = () => $('compBody').classList.toggle('hidden');
$('compAddBtn').onclick = async () => {
  const v = $('compNew').value.trim();
  if (v.length < 2) return;
  await api('/api/admin/companies', { add: v });
  $('compNew').value = '';
  await loadAdmin();
};
function normQ(s){
  return String(s || '').toLowerCase()
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0))
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
}
function empHits(){
  const q = ($('empSearch').value || '').trim();
  const nq = normQ(q);
  const hits = [];
  if (nq) ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (normQ(r.name).includes(nq) || (r.code && normQ(r.code).includes(nq))) hits.push({ r, l }); }));
  return { nq, hits };
}
function empFullCard(h){
  const r = h.r, l = h.l;
  const row = (k, v) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><b>${k}:</b> ${v || '\u2014'}</div>`;
  const shifts = r.kind === 'flex' ? row(t('shift2'), `${esc(r.line2)} \u2022 ${esc(r.stop2)} \u2022 ${esc(r.time2)}`) + row(t('shift3'), `${esc(r.line3)} \u2022 ${esc(r.stop3)} \u2022 ${esc(r.time3)}`) : '';
  const when = r.createdAt ? new Date(r.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long' }) : '';
  return `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${esc(r.name)}</span></div>`
    + row(t('colCode'), esc(r.code))
    + row(t('colCompany'), esc(r.company))
    + row(t('colDept'), esc(r.department))
    + row(t('line'), esc(l.name))
    + row(t('colStop'), esc(r.stop) + (r.stop ? ' <a class="btn small ghost" style="margin-inline-start:6px" target="_blank" rel="noopener" href="' + gmapsUrl(r.stop, normQ(r.stop)) + '">' + t('mapGm') + '</a>' : '') + (r.selfLocked ? ' <span class="badge" style="margin-inline-start:6px">' + t('lockedBadge') + '</span>' : ''))
    + row(t('colTime'), esc(r.time))
    + row(t('colKind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'))
    + shifts
    + row(t('regAt'), when)
    + (r.selfLocked ? `<div style="margin-top:10px"><button class="btn small ghost" data-unlock="${r.id}">${t('unlockBtn')}</button></div>` : '')
    + `<div style="display:flex;gap:6px;margin-top:10px"><button class="btn small" data-edit="${r.id}">${t('edit')}</button><button class="btn small danger" data-del="${r.id}">${t('del')}</button></div></div>`;
}
function wireEmpButtons(sr, hits){
  sr.querySelectorAll('[data-unlock]').forEach(b => b.onclick = async () => { await api('/api/admin/rider/unlock', { id: b.dataset.unlock }); await loadAdmin(); renderEmpCard(); });
  sr.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('confirmDel'))) return; await api('/api/admin/rider/delete', { id: b.dataset.del }); $('empSearch').value = ''; await loadAdmin(); });
  sr.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const h = hits.find(x => x.r.id === b.dataset.edit); if (h) openEdit(h.r); });
}
let GEO = {};
function gmapsUrl(name, key){
  const g = key && GEO[key];
  const q = g && g.found && !g.auto ? g.lat + ',' + g.lon : name + ' \u0645\u0635\u0631';
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
}
function stopCard(nq, exact){
  if (!nq) return '';
  const groups = {};
  const add = (stop, r, line, time) => {
    const k = normQ(stop || ''); if (!k || (exact ? k !== nq : !k.includes(nq))) return;
    const g = groups[k] = groups[k] || { names: {}, lines: {} };
    g.names[stop] = (g.names[stop] || 0) + 1;
    const lg = g.lines[line] = g.lines[line] || { n: 0, riders: [] };
    lg.n++; lg.riders.push({ id: r.id, txt: r.name + (time ? ' (' + time + ')' : '') });
  };
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => {
    add(r.stop, r, l.name, r.time);
    if (r.kind === 'flex') { add(r.stop2, r, r.line2 || l.name, r.time2); add(r.stop3, r, r.line3 || l.name, r.time3); }
  }));
  const keys = Object.keys(groups);
  if (!keys.length) return '';
  return keys.map(k => {
    const g = groups[k];
    const nm = Object.keys(g.names).sort((a, b) => g.names[b] - g.names[a])[0];
    const total = Object.keys(g.lines).reduce((n, x) => n + g.lines[x].n, 0);
    const rows = Object.keys(g.lines).map(x => `<div style="padding:6px 0;border-bottom:1px solid var(--line)"><b>${esc(x)}</b> <span class="badge" style="margin-inline-start:6px">${g.lines[x].n} ${t('riders')}</span><div style="margin-top:4px">${g.lines[x].riders.map(z => `<button type="button" class="btn small ghost" data-stoprider="${esc(z.id)}" style="margin:3px 0;display:block;width:100%;text-align:start">${esc(z.txt)}</button>`).join('')}</div></div>`).join('');
    return `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${t('stopLabel')}: ${esc(nm)}</span><span style="display:flex;gap:6px;align-items:center"><a class="btn small ghost" target="_blank" rel="noopener" href="${gmapsUrl(nm, k)}">${t('mapGm')}</a><span class="badge">${total} ${t('riders')}</span></span></div>${rows}</div>`;
  }).join('');
}
function renderEmpCard(){
  const sr = $('searchRes');
  const { nq, hits } = empHits();
  if (!nq) { sr.innerHTML = ''; return; }
  if (!hits.length) { sr.innerHTML = `<div class="card mut" style="margin-bottom:12px">${t('mEmpty')}</div>`; return; }
  let one = hits.length === 1 ? hits[0] : null;
  if (!one) {
    const exact = hits.filter(h => (h.r.code && normQ(h.r.code) === nq) || normQ(h.r.name) === nq);
    if (exact.length === 1) one = exact[0];
  }
  if (!one) { renderEmpSearch(); return; }
  sr.innerHTML = empFullCard(one);
  wireEmpButtons(sr, hits);
}
function renderEmpSearch(){
  const q = ($('empSearch').value || '').trim();
  const sr = $('searchRes');
  if (!q) { sr.innerHTML = ''; return; }
  const nq = normQ(q);
  const hits = [];
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (normQ(r.name).includes(nq) || (r.code && normQ(r.code).includes(nq))) hits.push({ r, l }); }));
  sr.innerHTML = hits.length ? `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${t('searchResults')} (${hits.length})</span></div>` + hits.map(h => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><span><b>${esc(h.r.name)}</b>${h.r.code ? ' \u2022 ' + esc(h.r.code) : ''} \u2022 ${esc(h.l.name)} \u2022 ${esc(h.r.stop)} \u2022 ${esc(h.r.time || '')}</span><span style="display:flex;gap:6px"><button class="btn small" data-edit="${h.r.id}">${t('edit')}</button><button class="btn small danger" data-del="${h.r.id}">${t('del')}</button></span></div>`).join('') + '</div>' : `<div class="card mut" style="margin-bottom:12px">${t('mEmpty')}</div>`;
  sr.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('confirmDel'))) return; await api('/api/admin/rider/delete', { id: b.dataset.del }); await loadAdmin(); });
  sr.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const h = hits.find(x => x.r.id === b.dataset.edit); if (h) openEdit(h.r); });
}
let OPEN_STOPS = null;
function renderLineSearch(box, lines){
  const panel = document.createElement('div');
  panel.className = 'card sr-panel';
  const showList = () => {
    panel.innerHTML = `<div class="sr-head"><span class="sr-title">${t('srTitle')}</span><span class="sr-count">${lines.length}</span></div>` +
      (lines.length ? lines.map((l, i) => {
        const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
        return `<div class="sr-row" data-i="${i}"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="nm">${esc(l.name)}</span>${badge}</div>` +
          `<div class="mut" style="margin-top:4px">${l.time ? esc(l.time.slice(0, 5)) + ' \u2022 ' : ''}${l.stops.length} ${t('stop')} \u2022 ${l.riders.length} ${t('riders')}</div></div>`;
      }).join('') : `<div class="sr-empty">${t('noMatch')}</div>`);
    panel.querySelectorAll('.sr-row').forEach(row => row.onclick = () => showDetail(lines[+row.dataset.i], true));
  };
  const showDetail = (l, withBack) => {
    const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
    const cap = +l.capacity || 0;
    const comp = {};
    l.riders.forEach(r => { const c = r.company || '\u2014'; comp[c] = (comp[c] || 0) + 1; });
    const compHtml = Object.keys(comp).length ? `<div class="sr-comp">${Object.keys(comp).map(c => `<span class="sr-chip">${esc(c)} <b>${comp[c]}</b></span>`).join('')}</div>` : '';
    panel.innerHTML = `<div class="sr-head">${withBack ? `<button class="btn small ghost" data-back type="button">\u2039 ${t('srBack')}</button>` : ''}<span class="sr-title">${t('srTitle')}</span></div>` +
      `<div class="sr-dname">${esc(l.name)} ${badge}</div>` +
      `<div class="sr-grid">` +
        `<div class="sr-item"><span class="k">${t('time')}</span><span class="v">${esc(l.time ? l.time.slice(0, 5) : '\u2014')}</span></div>` +
        `<div class="sr-item"><span class="k">${t('stop')}</span><span class="v">${l.stops.length}</span></div>` +
        `<div class="sr-item"><span class="k">${t('riders')}</span><span class="v">${l.riders.length}${cap ? ' / ' + cap : ''}</span></div>` +
      `</div>${compHtml}` +
      `<button class="btn sr-go" type="button">${t('srShowRiders')} (${l.riders.length})</button>`;
    if (withBack) panel.querySelector('[data-back]').onclick = showList;
    panel.querySelector('.sr-go').onclick = () => openStatModal('line', l);
  };
  if (lines.length === 1) showDetail(lines[0], false); else showList();
  box.appendChild(panel);
}
let CAT = null; /* null = home, or a category key */
const CAT_ORDER = { 'بقاء': 0, 'ورادى': 1, '': 2 };
function catOf(l){ if (l.shared) return 'shared'; return l.carType || 'none'; }
function isCarLine(l){ return catOf(l) === 'ملاكى'; }
function busTotal(){ return ADMIN_DATA.lines.filter(l => !isCarLine(l)); }
function catCounts(){
  const m = {};
  ['ميكروباص','ميني باص','ملاكى','shared','none'].forEach(k => m[k] = {b:0,w:0,n:0});
  ADMIN_DATA.lines.forEach(l => { const c = catOf(l); const e = m[c] || (m[c] = {b:0,w:0,n:0}); e.n++; if (l.tripStatus === 'بقاء') e.b++; else if (l.tripStatus === 'ورادى') e.w++; });
  return m;
}
function renderCatHome(){
  const home = $('catHome'); if (!home) return;
  home.classList.remove('hidden');
  const m = catCounts();
  const ic = k => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + k + '</svg>';
  const van = '<rect x="3" y="8" width="14" height="7" rx="1.6"/><path d="M17 10.5h3l2 3.2V15h-5z"/><circle cx="7" cy="16.6" r="1.7"/><circle cx="16" cy="16.6" r="1.7"/>';
  const bus = '<rect x="4" y="5" width="16" height="11" rx="2.2"/><path d="M4 11.2h16"/><circle cx="8" cy="17.6" r="1.7"/><circle cx="16" cy="17.6" r="1.7"/>';
  const car = '<path d="M3 15.2l1.7-4.4a2 2 0 0 1 1.9-1.3h10.8a2 2 0 0 1 1.9 1.3L21 15.2"/><path d="M3 15.2h18V18h-2.2"/><path d="M5.2 18H3v-2.8"/><circle cx="7.6" cy="18" r="1.6"/><circle cx="16.4" cy="18" r="1.6"/>';
  const two = '<circle cx="9.2" cy="12" r="4.2"/><circle cx="14.8" cy="12" r="4.2"/>';
  const row = (key, title, icon) => {
    const e = m[key] || {b:0,w:0,n:0};
    const sub = key === 'shared' ? 'النوع والحالة مش محددين' : (e.b + ' بقاء · ' + e.w + ' ورداى');
    return '<button class="cat-row" type="button" data-cat="' + key + '">' +
      '<span class="cat-ic">' + icon + '</span>' +
      '<span class="cat-t"><b>' + title + '</b><small>' + sub + '</small></span>' +
      '<span class="cat-n">' + e.n + ' خط</span><span class="cat-ch">&#8249;</span></button>';
  };
  const bt = busTotal();
  home.innerHTML = '<div class="cat-tot">' +
      '<div class="ct"><b>' + bt.length + '</b><span>إجمالي الخطوط</span></div>' +
      '<button class="ct ct-car" type="button" data-cat="ملاكى"><b>' + ((m['ملاكى'] || { n: 0 }).n) + '</b><span>الملاكي</span><i class="ct-ch">&#8249;</i></button>' +
    '</div>' +
    '<div class="cat-title">أقسام الخطوط</div>' +
    row('ميكروباص', 'ميكروباص', ic(van)) + row('ميني باص', 'ميني باص', ic(bus)) +
    row('shared', 'شركة مشتركة', ic(two)) +
    ((m['none'] && m['none'].n) ? ('<button class="cat-row" type="button" data-cat="none"><span class="cat-ic">' + ic('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.2v.2"/>') + '</span><span class="cat-t"><b>بدون تصنيف</b><small>من غير نوع عربية أو حالة</small></span><span class="cat-n">' + m['none'].n + ' خط</span><span class="cat-ch">&#8249;</span></button>') : '') +
    '<button class="cat-all" type="button" data-cat="all">عرض كل الخطوط (' + bt.length + ')</button>';
  home.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { if (b.dataset.cat === 'all') { openStatModal('linelist'); return; } CAT = b.dataset.cat; renderAdmin(); window.scrollTo(0, 0); });
}
function renderCatHead(){
  const head = $('catHead'); if (!head) return;
  const key = CAT;
  if (!key || key === 'all') { head.classList.add('hidden'); return; }
  const m = catCounts(); const e = m[key] || {b:0,w:0,n:0};
  const title = key === 'shared' ? 'شركة مشتركة' : (key === 'none' ? 'بدون تصنيف' : (key === 'ملاكى' ? 'الملاكي' : key));
  const stats = key === 'shared'
    ? '<span class="cat-chip"><b>&mdash;</b><span>بقاء</span></span><span class="cat-chip"><b>&mdash;</b><span>ورادى</span></span>'
    : '<span class="cat-chip"><b>' + e.b + '</b><span>بقاء</span></span><span class="cat-chip"><b>' + e.w + '</b><span>ورادى</span></span>';
  head.classList.remove('hidden');
  head.innerHTML = '<div class="cat-head-top"><button class="cat-back" type="button" id="catBack">&#8249; رجوع</button>' +
    '<span class="cat-head-t">' + title + '</span></div>' +
    '<div class="cat-chips"><span class="cat-chip hi"><b>' + e.n + '</b><span>خط</span></span>' + stats + '</div>';
  const back = head.querySelector('#catBack');
  if (back) back.onclick = () => { CAT = null; renderAdmin(); window.scrollTo(0, 0); };
}
function renderAdmin(){
  const q = ($('admSearch').value || '').trim();
  const nq = normQ(q);
  const catLines = ADMIN_DATA.lines.filter(l => CAT ? (CAT === 'all' ? !isCarLine(l) : catOf(l) === CAT) : true);
  const lines = catLines.filter(l => !nq || normQ(l.name).includes(nq));
  const counts = {};
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (r.code && r.company !== 'بروفيشنال') (counts[r.code] = counts[r.code] || []).push(r.name); }));
  $('dupWarn').innerHTML = Object.keys(counts).filter(c => counts[c].length > 1).map(c => `<div class="dup-warn">\u26a0 ${t('dupWarn')}: \u00ab${esc(c)}\u00bb ${counts[c].map(esc).join(', ')}</div>`).join('');
  const today = new Date().toDateString();
  $('stLines').textContent = busTotal().filter(l => l.active).length;
  $('stRiders').textContent = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.length, 0);
  $('stToday').textContent = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.filter(r => new Date(r.createdAt).toDateString() === today).length, 0);
  renderStats();
  const box = $('linesList'); box.innerHTML = '';
  if (!nq && CAT === null) { ['companiesCard','addLineHead','statsHead','pwNew'].forEach(function(id){ const el = $(id); const card = el && el.closest('.card'); if (card) card.classList.remove('hidden'); });
    var _tr = document.querySelector('.tools-row'), _tp = document.getElementById('toolPanel');
    if (_tr) _tr.classList.remove('hidden'); if (_tp) _tp.classList.remove('hidden'); renderCatHome(); const h0 = $('catHead'); if (h0) h0.classList.add('hidden'); return; }
  const homeEl = $('catHome'); if (homeEl) homeEl.classList.add('hidden');
  if (!nq) renderCatHead();
  if (nq) { renderLineSearch(box, lines); return; }
  ['companiesCard','addLineHead','statsHead','pwNew'].forEach(function(id){ const el = $(id); const card = el && el.closest('.card'); if (card) card.classList.toggle('hidden', !!CAT); });
  var _tr = document.querySelector('.tools-row'), _tp = document.getElementById('toolPanel');
  if (_tr) _tr.classList.toggle('hidden', !!CAT); if (_tp) _tp.classList.toggle('hidden', !!CAT);
  if (CAT && CAT !== 'all') lines.sort((a,b) => (CAT_ORDER[a.tripStatus || ''] || 0) - (CAT_ORDER[b.tripStatus || ''] || 0) || String(a.name).localeCompare(String(b.name), 'ar'));
  let curG = null, _rk = 0;
  window.LS_MAX = Math.max(1, lines.reduce((m,x)=>Math.max(m,x.riders.length),0));
  lines.forEach(l => {
    if (CAT && CAT !== 'all') {
      const gk = l.tripStatus === 'ورادى' ? 'ورادى' : (l.tripStatus === 'بقاء' ? 'بقاء' : 'بدون حالة');
      if (gk !== curG) { curG = gk; const h = document.createElement('div'); h.className = 'cat-g';
        const nn = lines.filter(x => (x.tripStatus === 'ورادى' ? 'ورادى' : (x.tripStatus === 'بقاء' ? 'بقاء' : 'بدون حالة')) === gk).length;
        h.innerHTML = '<span>' + gk + '</span><b>' + nn + ' خط</b>'; box.appendChild(h); }
    }
    const card = document.createElement('div'); card.className = 'card lcard';
    const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
    const cap = +l.capacity || 0;
    let warn = '', pillTxt = `${l.riders.length} ${t('riders')}`;
    if (cap > 0) {
      pillTxt = `${l.riders.length}/${cap} ${t('capSeats')}`;
      if (l.riders.length >= cap) warn = ` <span class="badge off">${t('capFull')}</span>`;
      else if (l.riders.length >= cap * 0.8) warn = ` <span class="badge warn">${t('capNear')}</span>`;
    }
    const _cols = Object.keys(l.riders.reduce(function(m,r){var c=r.company||'—';m[c]=(m[c]||0)+1;return m;},{})).length;
    const _mix = (function(){var m={};l.riders.forEach(function(r){var c=r.company||'—';m[c]=(m[c]||0)+1;});return Object.keys(m).map(function(k){return [k,m[k]];}).sort(function(a,b){return b[1]-a[1];});})();
    const _dots = _mix.slice(0,3).map(function(c){return '<i style="background:'+(LS_COL[c[0]]||'#8fa0b8')+'"></i>';}).join('') + (_mix.length>3?'<em dir="ltr">+'+(_mix.length-3)+'</em>':'');
    const _w = Math.min(1, l.riders.length / (window.LS_MAX||1));
    card.innerHTML = `<button class="lc-main" type="button" aria-label="${esc(l.name)}">
        <span class="lc-top"><span class="lc-rk num">${(++_rk<10?'0':'')+_rk}</span><span class="lc-name">${esc(l.name)}</span>${badge}${warn}</span>
        <span class="lc-mid"><span class="lc-stw"><b class="num">${l.stops.length}</b><span>${t('stop')}</span></span>${l.tripStatus?'<span class="lc-tag">'+esc(l.tripStatus)+'</span>':''}<span class="lc-dots">${_dots}</span></span>
        <span class="lc-bot"><span class="lc-cnt num"><b>${l.riders.length}</b><span>${t('riders')}</span></span><span class="lc-bar"><i style="--w:${_w.toFixed(4)}"></i></span></span>
        <span class="lc-chev"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></span>
      </button>
      <div class="lc-foot"><button class="btn small ghost" data-tools type="button">أدوات الخط</button>${cap>0?'<span class="lc-cap-pill">'+pillTxt+'</span>':''}</div>
      <div class="lc-tools hidden">
        <button class="btn small" data-editline type="button">${t('editLine')}</button>
        <button class="btn small ghost" data-cap type="button">${t('cap')}</button>
        <a class="btn small ghost" href="/api/admin/export.xlsx?line=${l.id}">${t('expOne')}</a>
        <a class="btn small ghost" href="/api/admin/line/sheet?id=${l.id}" target="_blank">${t('printSheet')}</a>
        <button class="btn small ghost" data-stops type="button">${t('lineStopsBtn')}</button>
        <button class="btn small ${l.active ? 'danger' : ''}" data-tg type="button">${l.active ? t('suspend') : t('activate')}</button>
      </div>
      <div class="cap-box hidden" style="margin-top:10px;display:flex;gap:8px;align-items:center">
        <input class="cap-in" inputmode="numeric" placeholder="${t('capPh')}" style="flex:1" value="${cap || ''}">
        <button class="btn small" data-capsave type="button">${t('capSave')}</button>
        <button class="btn small danger" data-delline type="button">${t('delLine')}</button>
      </div>
      <div class="line-edit hidden" style="margin-top:10px;display:flex;flex-direction:column;gap:8px">
        <label style="font-weight:700">${t('lineNameLbl')}</label>
        <input class="le-name" maxlength="120" value="${esc(l.name)}">
        <label style="font-weight:700">${t('cap')}</label>
        <input class="le-cap" inputmode="numeric" placeholder="${t('capPh')}" value="${cap || ''}">
        <label style="font-weight:700">${t('lCar')}</label>
        <select class="le-car">
          <option value=""${l.carType ? '' : ' selected'}>${t('lTripNone')}</option>
          <option value="ميكروباص"${l.carType === 'ميكروباص' ? ' selected' : ''}>ميكروباص</option>
          <option value="ميني باص"${l.carType === 'ميني باص' ? ' selected' : ''}>ميني باص</option>
          <option value="ملاكى"${l.carType === 'ملاكى' ? ' selected' : ''}>ملاكى</option>
        </select>
        <label style="font-weight:700">${t('lTrip')}</label>
        <select class="le-trip">
          <option value=""${l.tripStatus ? '' : ' selected'}>${t('lTripNone')}</option>
          <option value="بقاء"${l.tripStatus === 'بقاء' ? ' selected' : ''}>بقاء</option>
          <option value="ورادى"${l.tripStatus === 'ورادى' ? ' selected' : ''}>ورادى</option>
        </select>
        <label style="font-weight:700">${t('lShared')}</label>
        <select class="le-shared">
          <option value=""${l.shared ? '' : ' selected'}>${t('lSharedNo')}</option>
          <option value="1"${l.shared ? ' selected' : ''}>${t('lSharedYes')}</option>
        </select>
        <div class="mut" style="font-size:12px">${t('lineEditHint')}</div>
        <div class="le-err hidden" style="color:#e66;font-weight:700"></div>
        <div style="display:flex;gap:8px"><button class="btn small" data-lesave type="button">${t('lineEditSave')}</button><button class="btn small ghost" data-lecancel type="button">${t('lineEditCancel')}</button></div>
      </div>
      <div class="stops-box${OPEN_STOPS === l.id ? '' : ' hidden'}" style="margin-top:10px">
        <div class="mut" style="font-weight:700;margin-bottom:6px">${t('lineStopsTitle')} (${(l.officialStops || []).length})</div>
        <div class="stop-list">${(l.officialStops || []).map(s => `<span class="st">${esc(s)} <b data-stren="${esc(s)}" style="cursor:pointer;color:#d33">\u270E</b> <b data-strem="${esc(s)}" style="cursor:pointer;color:#d33">\u2715</b></span>`).join('')}</div>
        ${(l.officialStops || []).length ? '' : `<div class="mut" style="font-size:12px">${t('lineStopsEmpty')}</div>`}
        <div style="display:flex;gap:8px;margin-top:10px"><input data-stnew placeholder="${t('stopPh2')}" style="flex:1"><button class="btn small" data-stadd type="button">${t('compAdd')}</button></div>
      </div>
      <div class="riders-box hidden"></div>`;
    const ridersBox = card.querySelector('.riders-box');
    card.querySelector('.lc-main').addEventListener('click', () => openLineSheet(l));
    card.querySelector('[data-tools]').addEventListener('click', () => card.querySelector('.lc-tools').classList.toggle('hidden'));
    card.querySelector('[data-tg]').onclick = async () => { await api('/api/admin/line/toggle', { id: l.id }); await loadAdmin(); };
    (function(){
      const eb = card.querySelector('.line-edit');
      const er = m => { const e = eb.querySelector('.le-err'); e.textContent = m; e.classList.remove('hidden'); };
      card.querySelector('[data-editline]').onclick = () => eb.classList.toggle('hidden');
      eb.querySelector('[data-lecancel]').onclick = () => eb.classList.add('hidden');
      eb.querySelector('[data-lesave]').onclick = async () => {
        eb.querySelector('.le-err').classList.add('hidden');
        const name = eb.querySelector('.le-name').value.trim();
        if (name.length < 2) return er(t('errLineName'));
        if (ADMIN_DATA.lines.some(x => x.id !== l.id && normQ(x.name) === normQ(name))) return er(t('errLineDup'));
        const body = { id: l.id, name, capacity: eb.querySelector('.le-cap').value.trim(), carType: eb.querySelector('.le-car').value, tripStatus: eb.querySelector('.le-trip').value, shared: eb.querySelector('.le-shared').value === '1' };
        try { await api('/api/admin/line/update', body); await loadAdmin(); }
        catch (e) { er(t('pwErr')); }
      };
    })();
    card.querySelector('[data-cap]').onclick = () => card.querySelector('.cap-box').classList.toggle('hidden');
    card.querySelector('[data-stops]').onclick = () => { const sb = card.querySelector('.stops-box'); sb.classList.toggle('hidden'); OPEN_STOPS = sb.classList.contains('hidden') ? null : l.id; };
    (function(){
      const sb = card.querySelector('.stops-box');
      if (!sb) return;
      sb.querySelector('[data-stadd]').onclick = async () => {
        const inp = sb.querySelector('[data-stnew]');
        const v = inp.value.trim();
        if (v.length < 2) return;
        try { await api('/api/admin/line/stops', { lineId: l.id, op: 'add', name: v }); OPEN_STOPS = l.id; await loadAdmin(); }
        catch (e) { alert(t('pwErr')); }
      };
      sb.querySelectorAll('[data-strem]').forEach(bt => bt.onclick = async () => {
        if (!confirm(t('confirmStopDel'))) return;
        await api('/api/admin/line/stops', { lineId: l.id, op: 'remove', name: bt.dataset.strem });
        OPEN_STOPS = l.id; await loadAdmin();
      });
      sb.querySelectorAll('[data-stren]').forEach(bt => bt.onclick = async () => {
        const cur = bt.dataset.stren;
        const v = prompt(t('stopRenamePh'), cur);
        if (v === null) return;
        const nm = v.trim();
        if (nm.length < 2 || nm === cur) return;
        await api('/api/admin/line/stops', { lineId: l.id, op: 'rename', from: cur, to: nm });
        OPEN_STOPS = l.id; await loadAdmin();
      });
    })();
    const det = document.createElement('button');
    det.type = 'button'; det.className = 'btn small ghost'; det.setAttribute('data-detail', ''); det.textContent = t('lvDetails');
    det.onclick = ev => { ev.stopPropagation(); openLine(l.id); };
    (card.querySelector('.lc-foot') || card).appendChild(det);
    card.querySelector('[data-capsave]').onclick = async () => { await api('/api/admin/line/update', { id: l.id, capacity: card.querySelector('.cap-in').value.trim() }); await loadAdmin(); };
    card.querySelector('[data-delline]').onclick = async () => {
      if (!confirm(t('confirmDelLine'))) return;
      try { await api('/api/admin/line/delete', { id: l.id }); await loadAdmin(); }
      catch (e) { alert(e.payload && e.payload.error === 'hasriders' ? t('errHasRiders') : t('pwErr')); }
    };
    box.appendChild(card);
  });
}
function fitRiderTable(box){ if (!box) return; box.classList.toggle('narrow', box.clientWidth < 760); }
window.addEventListener('resize', () => document.querySelectorAll('.riders-box:not(.hidden)').forEach(fitRiderTable));
function renderRiders(box, l){
  if (!l.riders.length) { box.innerHTML = `<div class="mut">${t('noRiders')}</div>`; return; }
  const kindTxt = r => r.kind === 'flex' ? t('kFlex') : t('kFixed');
  let html = `<table><colgroup><col class="c-stop"><col class="c-time"><col class="c-name"><col class="c-code"><col class="c-comp"><col class="c-dept"><col class="c-kind"><col class="c-line2"><col class="c-stop2"><col class="c-time2"><col class="c-line3"><col class="c-stop3"><col class="c-time3"><col class="c-del"></colgroup><tr><th>${t('hStop')}</th><th>${t('hTime')}</th><th>${t('hName')}</th><th>${t('hCode')}</th><th>${t('hComp')}</th><th>${t('hDept')}</th><th>${t('hKind')}</th><th>${t('hL2')}</th><th>${t('hS2')}</th><th>${t('hT2')}</th><th>${t('hL3')}</th><th>${t('hS3')}</th><th>${t('hT3')}</th><th></th></tr>`;
  l.riders.forEach(r => {
    html += `<tr><td>${esc(r.stop)}</td><td>${esc((r.time || ''))}</td><td>${esc(r.name)}</td><td>${esc(r.code) || '—'}</td><td>${esc(r.company||'')}</td><td>${esc(r.department||'')}</td><td>${kindTxt(r)}</td><td>${esc(r.line2||'')}</td><td>${esc(r.stop2||'')}</td><td>${esc((r.time2||''))}</td><td>${esc(r.line3||'')}</td><td>${esc(r.stop3||'')}</td><td>${esc((r.time3||''))}</td>
      <td style="white-space:nowrap"><button class="btn small" data-edit="${r.id}">${t('edit')}</button> <button class="btn small danger" data-del="${r.id}">${t('del')}</button></td></tr>`;
  });
  html += '</table><div class="rider-cards">';
  l.riders.forEach(r => {
    html += `<div class="rider-card">
      <div class="rc-name">${esc(r.name)}</div>
      <div class="rc-row"><span class="k">${t('colStop')}</span><span class="v">${esc(r.stop)}</span></div>
      <div class="rc-row"><span class="k">${t('colTime')}</span><span class="v">${esc((r.time || ''))}</span></div>
      <div class="rc-row"><span class="k">${t('colCode')}</span><span class="v">${esc(r.code) || '—'}</span></div>
      <div class="rc-row"><span class="k">${t('colCompany')}</span><span class="v">${esc(r.company||'')}</span></div>
      ${r.department ? `<div class="rc-row"><span class="k">${t('colDept')}</span><span class="v">${esc(r.department)}</span></div>` : ''}
      <div class="rc-row"><span class="k">${t('colKind')}</span><span class="v">${kindTxt(r)}</span></div>
      ${r.stop2 ? `<div class="rc-row"><span class="k">${t('shift2')}</span><span class="v">${esc(r.line2||'')} • ${esc(r.stop2)} • ${esc((r.time2||''))}</span></div>` : ''}
      ${r.stop3 ? `<div class="rc-row"><span class="k">${t('shift3')}</span><span class="v">${esc(r.line3||'')} • ${esc(r.stop3)} • ${esc((r.time3||''))}</span></div>` : ''}
      <div class="rc-foot"><button class="btn small" data-edit="${r.id}">${t('edit')}</button><button class="btn small danger" data-del="${r.id}">${t('del')}</button></div>
    </div>`;
  });
  html += '</div>';
  box.innerHTML = html;
  fitRiderTable(box);
  box.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmDel'))) return;
    await api('/api/admin/rider/delete', { id: b.dataset.del });
    await loadAdmin();
  });
  box.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const r = l.riders.find(x => x.id === b.dataset.edit); if (r) openEdit(r); });
}
/* ---------- stats / trash / log ---------- */
let stCompany = 'ALL', stSortMode = 'n';
const DB_COLORS = ['#16294d', '#c8102e', '#E8A632', '#2f6b5d', '#4a6fa5', '#8a5a2b', '#7a4a8a', '#5a7a94', '#a83a5a', '#3a6a8a'];
function drawDonut(comp, total){
  const C = 2 * Math.PI * 44;
  const keys = Object.keys(comp).sort((a, b) => comp[b] - comp[a]);
  let acc = 0, rings = '';
  keys.forEach((k, i) => {
    const frac = total ? comp[k] / total : 0;
    const dash = Math.max(0, frac * C - 1.5);
    rings += `<circle cx="60" cy="60" r="44" fill="none" stroke="${DB_COLORS[i % DB_COLORS.length]}" stroke-width="16" stroke-dasharray="${dash} ${C - dash}" stroke-dashoffset="${-acc}"/>`;
    acc += frac * C;
  });
  $('dbDonut').innerHTML = `<circle cx="60" cy="60" r="44" fill="none" stroke="#e9edf4" stroke-width="16"/>` +
    (total ? `<g transform="rotate(-90 60 60)">${rings}</g>` : '') +
    `<text x="60" y="57" text-anchor="middle" font-size="17" font-weight="800" fill="#16294d">${total}</text>` +
    `<text x="60" y="72" text-anchor="middle" font-size="9" fill="#5a6a86">${t('riders')}</text>`;
  $('dbLegend').innerHTML = keys.map((k, i) => `<div class="lg"><span class="dot" style="background:${DB_COLORS[i % DB_COLORS.length]}"></span><span>${esc(k)}</span><span class="cnt">${comp[k]}</span></div>`).join('') || `<span class="mut">${t('mEmpty')}</span>`;
}
function renderStats(){
  const comp = {};
  let total = 0;
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { const c = r.company || '\u2014'; comp[c] = (comp[c] || 0) + 1; total++; }));
  $('statsTotal').textContent = `${total} ${t('riders')}`;
  const activeLines = busTotal().filter(l => l.active).length;
  const today = new Date().toDateString();
  const todayN = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.filter(r => new Date(r.createdAt).toDateString() === today).length, 0);
  const busN = busTotal().length;
  const avg = busN ? Math.round(total / busN * 10) / 10 : 0;
  $('dbKpis').innerHTML = [[activeLines, t('sLines')], [total, t('sRiders')], [todayN, t('sToday')], [avg, t('stAvg')]]
    .map(x => `<div class="db-kpi"><div class="n">${x[0]}</div><div class="l">${x[1]}</div></div>`).join('');
  drawDonut(comp, total);
  const tabs = $('stCompTabs');
  tabs.innerHTML = '';
  const mkTab = (label, n, key) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'st2-tab' + (stCompany === key ? ' on' : '');
    el.innerHTML = `${esc(label)} <span class="st2-n">${n}</span>`;
    el.onclick = () => { stCompany = key; renderStats(); };
    tabs.appendChild(el);
  };
  if (total) { mkTab(t('stAll'), total, 'ALL'); Object.keys(comp).sort((a, b) => comp[b] - comp[a]).forEach(c => mkTab(c, comp[c], c)); }
  else tabs.innerHTML = `<span class="mut">${t('mEmpty')}</span>`;
  const rows = ADMIN_DATA.lines.map(l => ({ name: l.name, n: stCompany === 'ALL' ? l.riders.length : l.riders.filter(r => (r.company || '\u2014') === stCompany).length })).filter(x => x.n > 0);
  const max = rows.reduce((m, x) => Math.max(m, x.n), 0) || 1;
  rows.sort((a, b) => stSortMode === 'n' ? (b.n - a.n) || a.name.localeCompare(b.name, 'ar') : a.name.localeCompare(b.name, 'ar'));
  $('dbTop10').innerHTML = rows.slice(0, 10).map(x =>
    `<div class="db-br"><span class="db-bn">${esc(x.name)}</span><span class="db-bw"><span class="db-b" style="width:${Math.max(4, Math.round(x.n / max * 100))}%"></span></span><b>${x.n}</b></div>`).join('')
    || `<div class="mut" style="text-align:center;padding:14px">${t('mEmpty')}</div>`;
  const q = normQ(($('stLineQ').value || '').trim());
  const shown = rows.filter(x => !q || normQ(x.name).includes(q));
  $('stLineRows').innerHTML = shown.map((x, i) =>
    `<div class="db-br db-rk"><span class="db-rn">${i + 1}</span><span class="db-bn">${esc(x.name)}</span><span class="db-bw"><span class="db-b" style="width:${Math.max(4, Math.round(x.n / max * 100))}%"></span></span><b>${x.n}</b></div>`).join('')
    || `<div class="mut" style="text-align:center;padding:14px">${t('mEmpty')}</div>`;
}
$('statsHead').onclick = () => $('statsBody').classList.toggle('hidden');
$('stLineQ').addEventListener('input', renderStats);
$('stSort').onclick = () => { stSortMode = stSortMode === 'n' ? 'az' : 'n'; $('stSort').textContent = t(stSortMode === 'n' ? 'stSortN' : 'stSortAZ'); renderStats(); };
function fmtAt(at){
  const d = new Date(at);
  if (isNaN(d)) return '';
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
async function renderTrash(){
  const j = await api('/api/admin/trash');
  const box = $('trashList'); box.innerHTML = '';
  if (!j.items.length) { box.innerHTML = `<div class="mut" style="text-align:center;padding:18px">${t('trashEmpty')}</div>`; return; }
  j.items.forEach(r => {
    const d = document.createElement('div'); d.className = 'mrow';
    d.innerHTML = `<div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span></div>` +
      `<div class="t2">${esc(r.line)} • ${esc(r.stop)} • ${esc((r.time || ''))} • ${t('deletedAt')}: ${fmtAt(r.deletedAt)}</div>` +
      `<div style="margin-top:8px;display:flex;gap:6px"><button class="btn small" type="button" data-restore>${t('restore')}</button><button class="btn small danger" type="button" data-purge>${t('purge')}</button></div>`;
    d.querySelector('[data-restore]').onclick = async () => { await api('/api/admin/rider/restore', { id: r.id }); await renderTrash(); await loadAdmin(); };
    d.querySelector('[data-purge]').onclick = async () => { if (!confirm(t('confirmPurge'))) return; await api('/api/admin/rider/purge', { id: r.id }); await renderTrash(); await loadAdmin(); };
    box.appendChild(d);
  });
}
$('trashBtn').onclick = () => { $('trashModal').classList.remove('hidden'); renderTrash(); };
$('trashClose').onclick = () => $('trashModal').classList.add('hidden');
$('mmBtn').onclick = async () => { $('mmModal').classList.remove('hidden'); $('mmList').innerHTML = '<div class="mut">…</div>'; await loadMismatch(); renderMismatch(); };
$('mmClose').onclick = () => $('mmModal').classList.add('hidden');
$('mmModal').addEventListener('click', e => { if (e.target === $('mmModal')) $('mmModal').classList.add('hidden'); });
$('trashModal').addEventListener('click', e => { if (e.target === $('trashModal')) $('trashModal').classList.add('hidden'); });
async function openLog(){
  $('logModal').classList.remove('hidden');
  const box = $('logList'); box.innerHTML = '';
  const j = await api('/api/admin/log');
  if (!j.items.length) { box.innerHTML = `<div class="mut" style="text-align:center;padding:18px">${t('logEmpty')}</div>`; return; }
  j.items.forEach(e => {
    const d = document.createElement('div'); d.className = 'mrow';
    d.innerHTML = `<div class="t1">${esc(e.action)}${e.riderName ? ': ' + esc(e.riderName) : ''} <span class="mut">${e.code ? '• ' + esc(e.code) : ''}</span></div>` +
      `<div class="t2">${fmtAt(e.at)} • ${esc(e.line)}${e.details ? '<br>' + esc(e.details) : ''}</div>`;
    box.appendChild(d);
  });
}
$('logBtn').onclick = openLog;
$('logClose').onclick = () => $('logModal').classList.add('hidden');
$('logModal').addEventListener('click', e => { if (e.target === $('logModal')) $('logModal').classList.add('hidden'); });

/* ---------- shifts: ثابت (written once, never moves) + ورادي (rotates weekly) ---------- */
let SHIFT_FILTER = 'all';   // all | fixed | flex | picked | not
function shiftLabA(n){ return n === 1 ? 'الوردية الأولى' : n === 2 ? 'الوردية التانية' : n === 3 ? 'الوردية التالتة' : '—'; }
function shiftNumA(n){ return n === 1 ? '١' : n === 2 ? '٢' : n === 3 ? '٣' : '—'; }
function shiftKindA(r){ return (r && r.kind === 'flex') ? 'ورادي' : 'ثابت'; }
function shiftRows(){
  const out = [];
  ((ADMIN_DATA && ADMIN_DATA.lines) || []).forEach(l => (l.riders || []).forEach(r => {
    out.push(Object.assign({ lineName: l.name }, r));
  }));
  return out;
}
/* same rule as shift.js on the server: a rotating pick belongs to the week it was made in
   and moves one step every Saturday 00:00 Cairo; a fixed pick never moves */
const SHIFT_WEEK_MS = 7 * 24 * 3600 * 1000;
const SHIFT_CAIRO_MS = 2 * 3600 * 1000;
function shiftWeekStart(ts){
  const local = ts + SHIFT_CAIRO_MS, day = 24 * 3600 * 1000;
  const back = (new Date(local).getUTCDay() + 1) % 7;
  return Math.floor(local / day) * day - back * day - SHIFT_CAIRO_MS;
}
function shiftStep(picked, steps){ return ((picked - 1 + steps) % 3 + 3) % 3 + 1; }
function shiftInfo(r){
  const picked = (r && r.shift >= 1 && r.shift <= 3) ? r.shift : 0;
  const fixed = !!(r && r.kind !== 'flex');
  if (!picked) return { picked: 0, now: 0, next: 0, fixed: fixed };
  const at = r.shiftPickedAt ? Date.parse(r.shiftPickedAt) : NaN;
  const base = isNaN(at) ? shiftWeekStart(Date.now()) : shiftWeekStart(at);
  const steps = fixed ? 0 : Math.round((shiftWeekStart(Date.now()) - base) / SHIFT_WEEK_MS);
  return { picked: picked, now: shiftStep(picked, steps), next: shiftStep(picked, steps + (fixed ? 0 : 1)), fixed: fixed };
}
const SHIFT_PCT = (n, tot) => tot ? (Math.round(n / tot * 1000) / 10) + '%' : '—';
const SHIFT_CARD = 'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.10);border-radius:14px';
function shiftKpi(n, label, color){
  return '<div style="' + SHIFT_CARD + ';padding:12px 8px;text-align:center">'
    + '<div style="font-size:24px;font-weight:800;color:' + (color || '#F2F4F8') + '">' + n + '</div>'
    + '<div style="font-size:11.5px;color:#9AA6B9;margin-top:2px">' + label + '</div></div>';
}
function shiftTrack(n, tot){
  return '<span style="flex:1;height:8px;border-radius:4px;background:rgba(255,255,255,.09);overflow:hidden;display:block">'
    + '<span style="display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#F2455A,#B3182B);width:' + (tot ? Math.max(3, Math.round(n / tot * 100)) : 0) + '%"></span></span>';
}
function shiftStatsHtml(rows){
  const fixedRows = rows.filter(r => r.kind !== 'flex');
  const flexRows = rows.filter(r => r.kind === 'flex');
  const pFixed = fixedRows.filter(r => shiftInfo(r).picked);
  const pFlex = flexRows.filter(r => shiftInfo(r).picked);
  const cur = [0, 0, 0], nxt = [0, 0, 0], fxd = [0, 0, 0];
  pFlex.forEach(r => { const s = shiftInfo(r); cur[s.now - 1]++; nxt[s.next - 1]++; });
  pFixed.forEach(r => { const s = shiftInfo(r); fxd[s.now - 1]++; });
  const totPicked = pFixed.length + pFlex.length;
  const byLine = {};
  pFlex.forEach(r => {
    const b = byLine[r.lineName] = byLine[r.lineName] || { n: 0, s: [0, 0, 0] };
    b.n++; b.s[shiftInfo(r).now - 1]++;
  });
  const lines = Object.keys(byLine).map(k => ({ name: k, n: byLine[k].n, s: byLine[k].s }))
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name, 'ar')).slice(0, 8);
  const max = lines.reduce((m, x) => Math.max(m, x.n), 0) || 1;
  const weekCard = (title, arr, tot, sub) => '<div style="' + SHIFT_CARD + ';padding:10px 12px;flex:1 1 240px;min-width:0">'
    + '<div style="font-size:12px;color:#9AA6B9;margin-bottom:8px">' + title + '</div>'
    + [1, 2, 3].map(n => '<div style="display:flex;align-items:center;gap:8px;margin:6px 0">'
      + '<span style="width:80px;flex:0 0 auto;font-size:12px;color:#C9D2E0">' + shiftLabA(n) + '</span>'
      + shiftTrack(arr[n - 1], tot)
      + '<b style="font-size:12.5px;min-width:24px;text-align:left;color:#F2F4F8">' + arr[n - 1] + '</b>'
      + '<span style="font-size:11px;color:#9AA6B9;min-width:44px;text-align:left">' + SHIFT_PCT(arr[n - 1], tot) + '</span>'
      + '</div>').join('')
    + (sub ? '<div style="font-size:11px;color:#7d8aa0;margin-top:6px">' + sub + '</div>' : '')
    + '</div>';
  return '<div class="shift-kpis">'
      + shiftKpi(rows.length, 'كل المسجلين')
      + shiftKpi(fixedRows.length, 'ثابت', '#E8A632')
      + shiftKpi(flexRows.length, 'ورادي', '#7fb2ff')
      + shiftKpi(totPicked, 'اختاروا', '#4ade80')
      + shiftKpi(rows.length - totPicked, 'لسه ما اختاروش', '#e0a252')
      + '</div>'
    + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">'
      + weekCard('الورادي — توزيع الأسبوع ده', cur, pFlex.length, pFlex.length + ' ورادي اختاروا')
      + weekCard('الورادي — توزيع الأسبوع الجاي', nxt, pFlex.length, 'بعد حركة السبت')
      + weekCard('الثابت — توزيع الورديات', fxd, pFixed.length, pFixed.length + ' ثابت كتبوا ورديتهم')
      + '</div>'
    + '<div style="' + SHIFT_CARD + ';padding:10px 12px;margin-bottom:12px">'
      + '<div style="font-size:12px;color:#9AA6B9;margin-bottom:8px">أعلى الخطوط بالورادي (وردية الأسبوع ده)</div>'
      + (lines.length ? lines.map(x => '<div style="display:flex;align-items:center;gap:8px;margin:6px 0">'
          + '<span style="font-size:12px;color:#C9D2E0;min-width:120px;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(x.name) + '</span>'
          + shiftTrack(x.n, max)
          + '<b style="font-size:12.5px;min-width:24px;text-align:left;color:#F2F4F8">' + x.n + '</b>'
          + '<span style="display:flex;gap:4px">' + [1, 2, 3].map(n => '<span style="font-size:10.5px;white-space:nowrap;padding:1px 6px;border:1px solid rgba(255,255,255,.10);border-radius:999px;color:#C9D2E0">' + shiftNumA(n) + ' ' + x.s[n - 1] + '</span>').join(' ') + '</span>'
          + '</div>').join('') : '<div style="text-align:center;padding:10px;color:#9AA6B9">لسه محدش اختار — التقسيم هيظهر أول ما الناس تختار</div>')
      + '</div>'
    + (totPicked ? '' : '<div style="font-size:12px;margin-bottom:10px;color:#e0a252">الأرقام فوق صفر لأن محدش اختار ورديته لسه — اللي ما اختارش مش محسوب في أي وردية.</div>');
}
async function renderShifts(){
  const box = $('shiftList');
  if (!box) return;
  let j = null;
  try { j = await api('/api/admin/shifts'); } catch (e) { j = null; }
  const rows = shiftRows();
  const stats = $('shiftStats');
  if (stats) stats.innerHTML = shiftStatsHtml(rows);
  const q = normQ(($('shiftQ').value || '').trim());
  let list = rows.filter(r => {
    const p = !!shiftInfo(r).picked;
    const flex = r.kind === 'flex';
    if (SHIFT_FILTER === 'fixed' && flex) return false;
    if (SHIFT_FILTER === 'flex' && !flex) return false;
    if (SHIFT_FILTER === 'picked' && !p) return false;
    if (SHIFT_FILTER === 'not' && p) return false;
    if (!q) return true;
    return normQ(r.name).includes(q) || normQ(r.code).includes(q) || normQ(r.lineName).includes(q);
  });
  list.sort((a, b) => (shiftInfo(a).picked ? 1 : 0) - (shiftInfo(b).picked ? 1 : 0) || String(a.name).localeCompare(String(b.name), 'ar'));
  const shown = list.slice(0, 300);
  box.innerHTML = shown.map(r => {
    const s = shiftInfo(r);
    const on = !!s.picked;
    const btns = [1, 2, 3, 0].map(n => {
      const lbl = n === 0 ? '—' : shiftNumA(n);
      const act = (n === 0 && !on) || (n === r.shift);
      return `<button class="btn small ${act ? '' : 'ghost'}" type="button" data-sset="${n}" data-rid="${esc(r.id)}" style="min-width:34px;padding:5px 7px">${lbl}</button>`;
    }).join('');
    const cell = (lab, v) => `<span style="font-size:11px;border:1px solid rgba(255,255,255,.10);border-radius:999px;padding:2px 8px;color:${v ? '#4ade80' : '#8b97aa'}">${lab}: ${v ? shiftLabA(v) : '—'}</span>`;
    const kindTag = `<span style="font-size:10.5px;padding:1px 8px;border-radius:999px;border:1px solid ${r.kind === 'flex' ? 'rgba(127,178,255,.45)' : 'rgba(232,166,50,.45)'};background:${r.kind === 'flex' ? 'rgba(127,178,255,.12)' : 'rgba(232,166,50,.12)'};color:${r.kind === 'flex' ? '#7fb2ff' : '#E8A632'}">${shiftKindA(r)}</span>`;
    const pills = !on ? ''
      : (r.kind === 'flex'
        ? cell('الأسبوع ده', s.now) + cell('الأسبوع الجاي', s.next)
        : cell('ورديته الثابتة', s.now));
    return `<div class="mrow" style="display:flex;gap:12px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap"><div style="min-width:0;flex:1 1 240px"><div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span> ${kindTag}${on ? '' : ' <span class="badge" style="color:#e0a252">لسه ما اختارش</span>'}</div>`
      + `<div class="t2">${esc(r.lineName)}${r.shiftPickedAt ? ' • اختار ' + fmtAt(r.shiftPickedAt) : ''}</div>`
      + (pills ? `<div style="margin-top:7px;display:flex;gap:6px;flex-wrap:wrap">${pills}</div>` : '')
      + `</div><div style="display:flex;gap:6px;flex:none;align-self:center">${btns}</div></div>`;
  }).join('') || `<div class="mut" style="text-align:center;padding:18px">مفيش نتايج</div>`;
  if (list.length > shown.length) box.innerHTML += `<div class="mut" style="text-align:center;padding:10px">معروض ${shown.length} من ${list.length} — ابحث لتضييق النتايج</div>`;
  box.querySelectorAll('[data-sset]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { await api('/api/admin/shift/set', { riderId: b.dataset.rid, shift: +b.dataset.sset }); } catch (e) { }
    await loadAdmin(); await renderShifts();
  });
}
(function(){
  const bar = $('logBtn') && $('logBtn').parentNode;
  if (!bar || document.getElementById('shiftBtn')) return;
  if (!document.getElementById('shiftStatsStyle')) {
    const st = document.createElement('style'); st.id = 'shiftStatsStyle';
    st.textContent = '#shiftStats .shift-kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:10px}'
      + '@media(max-width:700px){#shiftStats .shift-kpis{grid-template-columns:repeat(2,1fr)}}'
      + '#shiftModal .modal-card{max-width:820px;width:min(820px,96vw)}'
      + '#shiftStats *{min-width:0;box-sizing:border-box}';
    document.head.appendChild(st);
  }
  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'shiftBtn'; btn.className = 'btn small ghost'; btn.textContent = 'الورديات';
  bar.insertBefore(btn, $('logBtn').nextSibling);
  const bg = document.createElement('div');
  bg.className = 'modal-bg hidden'; bg.id = 'shiftModal';
  bg.innerHTML = '<div class="modal-card">'
    + '<div class="modal-head"><h2>الورديات — كل الموظفين</h2><button class="icon-btn" id="shiftClose" type="button">✕</button></div>'
    + '<div id="shiftStats" style="padding:0 2px 12px"></div>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;padding:0 2px 10px">'
    + '<button class="btn small ghost" type="button" id="shiftFAll">الكل</button>'
    + '<button class="btn small ghost" type="button" id="shiftFFixed">ثابت</button>'
    + '<button class="btn small ghost" type="button" id="shiftFFlex">ورادي</button>'
    + '<button class="btn small ghost" type="button" id="shiftFPicked">اختاروا</button>'
    + '<button class="btn small ghost" type="button" id="shiftFNot">لسه ما اختاروش</button>'
    + '<input class="search" id="shiftQ" style="flex:1;margin:0" placeholder="ابحث باسم أو كود أو خط…">'
    + '</div>'
    + '<div class="modal-list" id="shiftList"></div>'
    + '</div>';
  document.body.appendChild(bg);
  btn.onclick = () => { bg.classList.remove('hidden'); renderShifts(); };
  $('shiftClose').onclick = () => bg.classList.add('hidden');
  bg.addEventListener('click', e => { if (e.target === bg) bg.classList.add('hidden'); });
  $('shiftFAll').onclick = () => { SHIFT_FILTER = 'all'; renderShifts(); };
  $('shiftFFixed').onclick = () => { SHIFT_FILTER = 'fixed'; renderShifts(); };
  $('shiftFFlex').onclick = () => { SHIFT_FILTER = 'flex'; renderShifts(); };
  $('shiftFPicked').onclick = () => { SHIFT_FILTER = 'picked'; renderShifts(); };
  $('shiftFNot').onclick = () => { SHIFT_FILTER = 'not'; renderShifts(); };
  $('shiftQ').addEventListener('input', () => renderShifts());
})();

/* ---------- add line ---------- */
function nlStopRow(v){
  const d = document.createElement('div');
  d.style.cssText = 'display:flex;gap:8px;margin-bottom:8px';
  d.innerHTML = `<input class="nl-stop" placeholder="${t('stopPh2')}" style="flex:1" value="${esc(v || '')}"><button class="btn small danger" type="button">✕</button>`;
  d.querySelector('button').onclick = () => d.remove();
  return d;
}
/* replaced by preview line modal */
$('nlAddStop').onclick = () => $('nlStops').appendChild(nlStopRow());
$('nlStops').appendChild(nlStopRow());
$('nlSave').onclick = async () => {
  const err = m => { const e = $('nlErr'); e.textContent = m; e.classList.remove('hidden'); };
  $('nlErr').classList.add('hidden');
  const name = $('nlName').value.trim();
  const stops = [...document.querySelectorAll('.nl-stop')].map(x => x.value.trim()).filter(x => x.length >= 2);
  if (name.length < 2) return err(t('errLineName'));
  if (ADMIN_DATA && ADMIN_DATA.lines.some(l => normQ(l.name) === normQ(name))) return err(t('errLineDup'));
  try {
    await api('/api/admin/line/add', { name, stops });
    $('nlName').value = '';
    $('nlStops').innerHTML = ''; $('nlStops').appendChild(nlStopRow());
    await loadAdmin();
  } catch (e) {
    err(e.payload && e.payload.error === 'dup' ? t('errLineDup') : e.payload && e.payload.error === 'stops' ? t('errNeedStop') : t('pwErr'));
  }
};

/* ---------- edit rider ---------- */
let EDIT_R = null;
function openEdit(r){
  EDIT_R = r;
  $('edName').value = r.name || '';
  $('edCode').value = r.code || '';
  $('edCompany').innerHTML = (ADMIN_DATA.companies || []).map(c => `<option ${c === r.company ? 'selected' : ''}>${esc(c)}</option>`).join('');
  syncEdProf(r.company === 'بروفيشنال', r.code || '');
  $('edDept').value = r.department || '';
  $('edStop').value = r.stop || '';
  fillEdLine(r);
  fillEdStops(r.lineId, r.stop);
  $('edTime').value = (r.time || '');
  openEditRest(r);
}
function fillEdLine(r){
  const sel = $('edLine');
  sel.innerHTML = (ADMIN_DATA.lines || []).map(l => { const cap = +l.capacity || 0, n = l.riders.length; const tag = cap ? ` (${n}/${cap}${n >= cap ? ' - ' + t('capFull') : ''})` : ` (${n})`; return `<option value="${esc(l.id)}"${l.id === r.lineId ? ' selected' : ''}>${esc(l.name)}${tag}</option>`; }).join('');
  const warn = () => {
    const l = (ADMIN_DATA.lines || []).find(x => x.id === sel.value) || {}; const cap = +l.capacity || 0;
    const full = sel.value !== r.lineId && cap > 0 && l.riders.length >= cap;
    const w = $('edLineWarn'); w.textContent = full ? t('edLineFull') : ''; w.classList.toggle('hidden', !full);
  };
  sel.onchange = () => { warn(); fillEdStops(sel.value, sel.value === r.lineId ? r.stop : ''); };
  warn();
}
function fillEdStops(lineId, curStop){
  const r = { stop: curStop };
  (function(){
    const ln = (ADMIN_DATA && ADMIN_DATA.lines || []).find(l => l.id === lineId) || {};
    const off = Array.isArray(ln.officialStops) ? ln.officialStops : [];
    const sel = $('edStopSel'), inp = $('edStop');
    if (off.length) {
      const cur = String(r.stop || '').trim();
      const extra = (cur && !off.includes(cur)) ? '<option value="' + esc(cur) + '" selected>' + esc(cur) + '</option>' : '';
      sel.innerHTML = off.map(s => '<option value="' + esc(s) + '"' + (s === cur ? ' selected' : '') + '>' + esc(s) + '</option>').join('') + extra + '<option value="__other__">' + esc(t('stopOther')) + '</option>';
      sel.classList.remove('hidden'); inp.classList.add('hidden'); inp.value = '';
      sel.onchange = () => { inp.classList.toggle('hidden', sel.value !== '__other__'); if (sel.value === '__other__') inp.focus(); };
    } else { sel.classList.add('hidden'); sel.innerHTML = ''; inp.classList.remove('hidden'); inp.value = r.stop || ''; }
  })();
}
function openEditRest(r){
  $('edKind').value = r.kind === 'flex' ? 'flex' : 'fixed';
  $('edStop2').value = r.stop2 || ''; $('edTime2').value = (r.time2 || '');
  $('edStop3').value = r.stop3 || ''; $('edTime3').value = (r.time3 || '');
  $('edShifts').style.display = r.kind === 'flex' ? 'flex' : 'none';
  $('edErr').classList.add('hidden');
  $('editModal').classList.remove('hidden');
}
function syncEdProf(prof, cur){
  $('edCodeLbl').textContent = prof ? t('fWorkplace') : t('fCode');
  $('edCode').classList.toggle('hidden', prof);
  $('edWorkplace').classList.toggle('hidden', !prof);
  if (prof) {
    const list = (ADMIN_DATA.companies || []).filter(c => c !== 'بروفيشنال');
    const extra = cur && !list.includes(cur) ? `<option selected>${esc(cur)}</option>` : '';
    $('edWorkplace').innerHTML = list.map(c => `<option ${c === cur ? 'selected' : ''}>${esc(c)}</option>`).join('') + extra;
  }
}
$('edCompany').addEventListener('change', () => syncEdProf($('edCompany').value === 'بروفيشنال', ''));
function closeEdit(){ $('editModal').classList.add('hidden'); EDIT_R = null; }
$('editClose').onclick = closeEdit;
$('editModal').addEventListener('click', e => { if (e.target === $('editModal')) closeEdit(); });
$('edKind').onchange = () => { $('edShifts').style.display = $('edKind').value === 'flex' ? 'flex' : 'none'; };
$('edCode').addEventListener('input', e => { const el = e.target; if ($('edCompany').value === 'بروفيشنال') return; el.value = el.value.replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x6F0)).replace(/[^0-9]/g, ''); });
['edTime', 'edTime2', 'edTime3'].forEach(id => $(id).addEventListener('blur', () => { const el = $(id); const n = normTime(el.value); if (n) el.value = n; }));
$('edSave').onclick = async () => {
  if (!EDIT_R) return;
  const err = m => { const e = $('edErr'); e.textContent = m; e.classList.remove('hidden'); };
  const edProf = $('edCompany').value === 'بروفيشنال';
  const payload = { id: EDIT_R.id, name: $('edName').value.trim(), code: edProf ? $('edWorkplace').value : $('edCode').value.trim(), company: $('edCompany').value, department: $('edDept').value.trim(), stopName: ($('edStopSel').classList.contains('hidden') || $('edStopSel').value === '__other__' ? $('edStop').value : $('edStopSel').value || '').trim(), time: normTime($('edTime').value) || $('edTime').value.trim(), kind: $('edKind').value, lineId: $('edLine').value, stop2: $('edStop2').value.trim(), time2: normTime($('edTime2').value) || $('edTime2').value.trim(), stop3: $('edStop3').value.trim(), time3: normTime($('edTime3').value) || $('edTime3').value.trim() };
  if (!validTripleName(payload.name)) return err(t('errNameTriple'));
  if (payload.company === 'بروفيشنال' ? payload.code.length < 2 : !payload.code) return err(payload.company === 'بروفيشنال' ? t('errWorkplace') : t('errCode'));
  if (!payload.time) return err(t('errTime'));
  if (payload.stopName.length < 2) return err(t('errStop'));
  if (payload.kind === 'flex') {
    if (payload.stop2.length < 2 || !payload.time2) return err(t('errStop2'));
    if (payload.stop3.length < 2 || !payload.time3) return err(t('errStop3'));
  }
  await api('/api/admin/rider/update', payload);
  closeEdit(); await loadAdmin();
};
$('admSearch').addEventListener('input', renderAdmin);
$('empSearch').addEventListener('input', renderEmpSearch);
function allStops(){
  const g = {};
  const add = stop => { const k = normQ(stop || ''); if (!k) return; const e = g[k] = g[k] || { k, names: {}, n: 0 }; e.names[stop] = (e.names[stop] || 0) + 1; e.n++; };
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { add(r.stop); if (r.kind === 'flex') { add(r.stop2); add(r.stop3); } }));
  return Object.values(g).map(e => ({ k: e.k, name: Object.keys(e.names).sort((a, b) => e.names[b] - e.names[a])[0], n: e.n })).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}
let STOP_EXACT = null;
/* ---------- stop map (Leaflet + OpenStreetMap, no keys) ---------- */
let LMAP = null, LLAYER = null, MAP_PICK = null, MAP_BUSY = false;
function loadLeaflet(){
  if (window.L) return Promise.resolve();
  return new Promise((ok, bad) => {
    const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(c);
    const j = document.createElement('script'); j.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; j.onload = ok; j.onerror = bad; document.head.appendChild(j);
  });
}
function mapStatusTxt(){
  const st = allStops(); let a = 0, m = 0, n = 0;
  st.forEach(x => { const g = GEO[x.k]; if (g && g.found) { if (g.auto) a++; else m++; } else n++; });
  $('mapCount').textContent = st.length;
  $('mapStatus').textContent = MAP_PICK ? t('mapPick') + ': ' + MAP_PICK.name : `${a} ${t('mapNAuto')} \u2022 ${m} ${t('mapNMan')} \u2022 ${n} ${t('mapNNone')}` + (MAP_BUSY ? ' \u2022 ' + t('mapWorking') : '');
}
function renderMap(fit){
  if (!LMAP) return;
  LLAYER.clearLayers();
  const pts = [];
  const miss = [];
  allStops().forEach(x => {
    const g = GEO[x.k];
    if (!g || !g.found) { miss.push(x); return; }
    const col = g.auto ? '#f2a33a' : '#2e9e6b';
    const mk = L.circleMarker([g.lat, g.lon], { radius: 6 + Math.min(x.n, 10), color: '#fff', weight: 2, fillColor: col, fillOpacity: .85 });
    const wrap = document.createElement('div'); wrap.style.cssText = 'direction:rtl;text-align:start;min-width:170px';
    wrap.innerHTML = `<b>${esc(x.name)}</b><div>${x.n} ${t('riders')}</div><div style="font-size:12px;color:#666;margin:4px 0">${g.auto ? esc(t('mapGuess')) + (g.place ? ': ' + esc(g.place) : '') : esc(t('mapManual'))}</div>`
      + `<div style="display:flex;gap:6px;flex-wrap:wrap"><a target="_blank" rel="noopener" href="${gmapsUrl(x.name, x.k)}">${t('mapGm')}</a><a href="#" data-fix>${t('mapFix')}</a>${g.auto ? '' : `<a href="#" data-clr>${t('mapClear')}</a>`}</div>`;
    wrap.querySelector('[data-fix]').onclick = e => { e.preventDefault(); mapStartPick(x); };
    const c = wrap.querySelector('[data-clr]'); if (c) c.onclick = async e => { e.preventDefault(); const r = await api('/api/admin/stopgeo/set', { key: x.k, clear: true }); GEO = r.geo || {}; renderMap(); };
    mk.bindPopup(wrap); mk.on('click', () => showMapStop(x)); mk.addTo(LLAYER); pts.push([g.lat, g.lon]);
  });
  if (fit && pts.length) LMAP.fitBounds(pts, { padding: [20, 20], maxZoom: 12 });
  $('mapMissing').innerHTML = miss.length ? `<div class="mut" style="font-weight:700;margin-bottom:6px">${t('mapNoLoc')} (${miss.length})</div>` + miss.map(x => `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid var(--line)"><span>${esc(x.name)} <span class="badge">${x.n}</span></span><span style="display:flex;gap:6px"><a class="btn small ghost" target="_blank" rel="noopener" href="${gmapsUrl(x.name, x.k)}">${t('mapGm')}</a><button class="btn small ghost" type="button" data-pickk="${esc(x.k)}">${t('mapFix')}</button></span></div>`).join('') : '';
  $('mapMissing').querySelectorAll('[data-pickk]').forEach(b => b.onclick = () => { const x = miss.find(y => y.k === b.dataset.pickk); if (x) mapStartPick(x); });
  mapStatusTxt();
}
function showMapStop(x){
  const p = $('mapStopPanel');
  p.innerHTML = '<div id="mapStopDetail"></div>' + stopCard(x.k, true);
  p.querySelectorAll('[data-stoprider]').forEach(b => b.onclick = () => {
    let h = null;
    ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (!h && r.id === b.dataset.stoprider) h = { r, l }; }));
    if (!h) return;
    const d = $('mapStopDetail');
    d.innerHTML = empFullCard(h);
    wireEmpButtons(d, [h]);
    d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
function mapStartPick(x){
  MAP_PICK = x; mapStatusTxt(); LMAP.closePopup();
  $('stopMap').scrollIntoView({ block: 'center' });
}
async function mapResolveLoop(limit){
  if (MAP_BUSY) return; MAP_BUSY = true; let stuck = 0, done = 0;
  try {
    while (!$('mapBody').classList.contains('hidden')) {
      const pend = allStops().filter(x => !GEO[x.k]).slice(0, Math.min(4, limit - done));
      if (!pend.length || done >= limit) break;
      done += pend.length;
      const before = Object.keys(GEO).length;
      const r = await api('/api/admin/stopgeo/resolve', { items: pend.map(x => ({ key: x.k, name: x.name })) });
      GEO = r.geo || GEO; renderMap();
      if (Object.keys(GEO).length === before) { if (++stuck >= 3) break; await new Promise(z => setTimeout(z, 3000)); } else stuck = 0;
    }
  } catch (e) {}
  MAP_BUSY = false; mapStatusTxt();
}
if ($('mapHead')) $('mapHead').onclick = async () => {
  const b = $('mapBody'); b.classList.toggle('hidden');
  if (b.classList.contains('hidden')) return;
  try { await loadLeaflet(); } catch (e) { $('mapStatus').textContent = t('mapOffline'); return; }
  if (!LMAP) {
    LMAP = L.map('stopMap').setView([30.3, 31.6], 8);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(LMAP);
    LLAYER = L.layerGroup().addTo(LMAP);
    LMAP.on('click', async e => {
      if (!MAP_PICK) return;
      const x = MAP_PICK; MAP_PICK = null;
      const r = await api('/api/admin/stopgeo/set', { key: x.k, name: x.name, lat: e.latlng.lat, lon: e.latlng.lng });
      GEO = r.geo || GEO; renderMap();
    });
  }
  setTimeout(() => LMAP.invalidateSize(), 150);
  try { GEO = (await api('/api/admin/stopgeo')).geo || {}; } catch (e) {}
  renderMap(true);
  $('mapAutoBtn').onclick = () => { if (!MAP_BUSY && confirm(t('mapAutoAsk'))) mapResolveLoop(20); };
};
function renderStopPick(open){
  const pk = $('stopPick');
  if (!open) { pk.classList.add('hidden'); return; }
  const nq = normQ(($('stopSearch').value || '').trim());
  const list = allStops().filter(x => !nq || x.k.includes(nq));
  pk.innerHTML = `<div class="mut" style="padding:6px 10px;font-size:12px">${t('stopsAll')} (${list.length})</div>` + (list.map(x => `<button type="button" class="btn small ghost" data-pickstop="${esc(x.k)}" data-pickname="${esc(x.name)}" style="display:flex;justify-content:space-between;width:100%;margin:2px 0;text-align:start"><span>${esc(x.name)}</span><span class="badge">${x.n}</span></button>`).join('') || `<div class="mut" style="padding:8px 10px">${t('stopNone')}</div>`);
  pk.classList.remove('hidden');
  pk.querySelectorAll('[data-pickstop]').forEach(b => b.onclick = () => { $('stopSearch').value = b.dataset.pickname; STOP_EXACT = b.dataset.pickstop; renderStopPick(false); renderStopSearch(); });
}
function renderStopSearch(){
  const nq = normQ(($('stopSearch').value || '').trim());
  const box = $('stopRes');
  box.innerHTML = nq ? ('<div id="stopDetail"></div>' + (stopCard(nq, STOP_EXACT === nq) || `<div class="card mut" style="margin-bottom:12px">${t('stopNone')}</div>`)) : '';
  box.querySelectorAll('[data-stoprider]').forEach(b => b.onclick = () => {
    let h = null;
    ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (!h && r.id === b.dataset.stoprider) h = { r, l }; }));
    if (!h) return;
    const d = $('stopDetail');
    d.innerHTML = empFullCard(h);
    wireEmpButtons(d, [h]);
    d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
$('stopSearch').addEventListener('input', () => { STOP_EXACT = null; renderStopPick(true); renderStopSearch(); });
$('stopSearch').addEventListener('focus', () => renderStopPick(true));
$('stopSearch').addEventListener('click', () => renderStopPick(true));
document.addEventListener('click', e => { if (e.target !== $('stopSearch') && !$('stopPick').contains(e.target)) renderStopPick(false); });
$('empSearch').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); renderEmpCard(); } });

/* ---------- boot ---------- */
(async () => {
  applyLang(); applyTheme();
  try {
    const me = await api('/api/me');
    if (me.user) { document.body.classList.toggle('is-viewer', me.user.role === 'viewer'); await bootAdmin(); return; }
  } catch (e) {}
  show('reg');
  document.addEventListener('click', function(ev){
    var t = ev.target && ev.target.closest ? ev.target.closest('#mdGoReg') : null;
    if (t && !LINES.length) loadPublic().catch(function(){});
  }, true);
  if (!document.getElementById('regFormCard').classList.contains('hidden')) loadPublic().catch(function(){});
})();
/* PWA: register the install-only service worker (no caching, network always) */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
window.addEventListener('appinstalled', () => { deferredInstall = null; const b = $('dlPC'); if (b) b.classList.add('hidden'); });
if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) { const b = $('dlPC'); if (b) b.classList.add('hidden'); }
$('dlPC').onclick = async () => {
  if (deferredInstall) {
    deferredInstall.prompt();
    try { await deferredInstall.userChoice; } catch (e) {}
    deferredInstall = null;
  } else {
    $('pcHint').classList.toggle('hidden');
  }
};

/* زرار التطبيق بينزّل ملف APK جديد متوقّع على السيرفر الحالي */

;

(function(){
 function proc(){
  const names={};((typeof ADMIN_DATA!=='undefined'&&ADMIN_DATA&&ADMIN_DATA.lines)||[]).forEach(l=>names[l.name]=l);
  document.querySelectorAll('#linesList > .card').forEach(card=>{
   const nm=card.querySelector('.nm');const l=nm&&names[nm.textContent.trim()];
   const mut=card.querySelector('.line-head .mut');
   if(l&&mut&&!mut.dataset.t){mut.dataset.t=1;mut.innerHTML=(l.time?'<span class="ltime">'+l.time.slice(0,5)+'</span> • ':'')+mut.innerHTML;}
   const g=card.querySelector('.line-head > div:last-child');
   if(!g||g.dataset.m)return;g.dataset.m=1;
   const d=document.createElement('details');d.className='lmore';
   const s=document.createElement('summary');s.textContent='⋮';
   const b=document.createElement('div');b.className='lmore-b';
   [...g.querySelectorAll('button,a')].forEach(x=>b.appendChild(x));
   d.append(s,b);
   d.addEventListener('click',e=>e.stopPropagation());
   d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('details.lmore[open]').forEach(o=>{if(o!==d)o.open=false;});});
   b.addEventListener('click',e=>{if(e.target.closest('button,a'))d.open=false;});
   g.appendChild(d);
  });
 }
 const box=document.getElementById('linesList');
 new MutationObserver(proc).observe(box,{childList:true});
 const closeOpen=()=>{const o=document.querySelector('details.lmore[open]');if(o)o.open=false;};
 document.addEventListener('click',e=>{const o=document.querySelector('details.lmore[open]');if(o&&!o.contains(e.target))o.open=false;},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOpen();});
 window.addEventListener('scroll',closeOpen,{capture:true,passive:true});
 proc();
})();

;

(function(){
 try{document.documentElement.dataset.theme='light';localStorage.setItem('els-theme','light');}catch(e){}
 const av=document.getElementById('adminView');
 const cards=[['companiesCard','الشركات'],['addLineHead','إضافة خط'],['statsHead','الإحصائيات'],['pwNew','كلمة السر']].map(([id,l])=>{const el=document.getElementById(id);return {el:el&&el.closest('.card'),id,l};}).filter(x=>x.el);
 const row=document.createElement('div');row.className='tools-row';
 const panel=document.createElement('div');panel.id='toolPanel';
 const anchor=document.getElementById('dupWarn');
 av.insertBefore(row,anchor);av.insertBefore(panel,anchor);
 const openers={companiesCard:'compBody',addLineHead:'addLineBody',statsHead:'statsBody'};
 const heads={companiesCard:'compHead',addLineHead:'addLineHead',statsHead:'statsHead'};
 cards.forEach(c=>{
  c.el.classList.add('hidden');panel.appendChild(c.el);
  const b=document.createElement('button');b.type='button';b.className='tchip';b.textContent=c.l;
  b.onclick=()=>{
   const was=!c.el.classList.contains('hidden');
   cards.forEach(o=>o.el.classList.add('hidden'));row.querySelectorAll('.tchip').forEach(x=>x.classList.remove('on'));
   if(!was){c.el.classList.remove('hidden');b.classList.add('on');
    const body=openers[c.id];if(body&&document.getElementById(body).classList.contains('hidden'))document.getElementById(heads[c.id]).click();}
   upd();
  };
  row.appendChild(b);
 });
 function upd(){
  const adm=!av.classList.contains('hidden');
  const t=adm?document.getElementById('stopSearch'):document.querySelector('header.brand');
  if(!t)return;const r=t.getBoundingClientRect();
  document.body.style.setProperty('--bandH',Math.round(r.bottom+window.scrollY+(adm?14:40))+'px');
 }
 window.addEventListener('resize',upd);
 new ResizeObserver(upd).observe(document.body);
 const prev=window.__after;window.__after=function(){if(prev)prev();upd();};
 setInterval(upd,700);
})();

;

(function(){
  var map={regView:'reg',loginView:'login',adminView:'admin',lineView:'line'};
  function sync(){
    for(var id in map){var el=document.getElementById(id);if(el&&!el.classList.contains('hidden')){document.documentElement.setAttribute('data-view',map[id]);return;}}
  }
  try{
    var obs=new MutationObserver(sync);
    Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)obs.observe(el,{attributes:true,attributeFilter:['class']});});
  }catch(e){}
  sync();
  var tb=document.getElementById('themeBtn');if(tb)tb.style.display='none';
  var go=document.getElementById('mdGoReg');
  if(go)go.addEventListener('click',function(){var f=document.getElementById('regFormCard');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});});
})();

;

(function(){
  /* الفلاج الوحيد: كارت 02 القديم بيظهر تاني لو اتحول لـ true */
  var SHOW_SELF=false;

  var root=document.documentElement, reg=document.getElementById('regView'),
      go=document.getElementById('mdGoReg'), f=document.getElementById('regFormCard'),
      body=document.getElementById('selfBody');
  if(!go||!f||!reg) return;
  if(SHOW_SELF) root.classList.add('show-self');

  if(!go.querySelector('.dd-arrow')){
    var ar=document.createElement('span');ar.className='dd-arrow';ar.textContent='\u25BE';go.appendChild(ar);
  }

  var NEWSTATUS='الخدمة متاحة · تسجيل في خط سير';
  try{ if(typeof I!=='undefined'&&I.ar) I.ar.heroStatus=NEWSTATUS; }catch(e){}
  var stEl=document.querySelector('[data-i18n="heroStatus"]');
  if(stEl) stEl.textContent=NEWSTATUS;

  /* ---------- صفحة تعديل الخط ---------- */
  var ev=document.createElement('div');ev.id='editView';ev.className='hidden';
  ev.innerHTML=''
   +'<div class="ed-top"><button type="button" class="ed-back" id="edBack">→ رجوع للتسجيل</button></div>'
   +'<div class="card">'
   +'<h2>تعديل خط السير</h2>'
   +'<div class="mut">اكتب كودك أو اسمك الثلاثي، وشوف تسجيلك وغيّر خط السير ومحطة الركوب.</div>'
   +'<div class="md-sec"><em>01</em><b>تأكيد هويتك</b><s></s></div>'
   +'<label for="edQuery">كودك أو اسمك الثلاثي</label>'
   +'<input id="edQuery" autocomplete="off" placeholder="مثال: 1533 أو أحمد محمد علي">'
   +'<div style="margin-top:12px"><button type="button" class="btn" id="edFindBtn" style="width:100%">اعرض تسجيلي</button></div>'
   +'<div class="err hidden" id="edErr"></div>'
   +'</div>'
   +'<div class="card hidden" id="edCard">'
   +'<div class="md-sec"><em>02</em><b>خط السير ومحطة الركوب</b><s></s></div>'
   +'<label>خط السير</label>'
   +'<div class="dd" id="lineEDD">'
   +'<div class="dd-field has-val" id="lineEField" role="button" tabindex="0" aria-haspopup="listbox"><span id="lineEFieldVal">— اختار الخط —</span><span class="dd-arrow">▾</span></div>'
   +'<div class="dd-panel" id="lineEPanel" hidden><input class="search" id="lineESearch" placeholder="ابحث عن الخط…"><div class="line-list" id="lineEList" role="listbox"></div></div>'
   +'</div>'
   +'<label for="edStop">محطة الركوب</label>'
   +'<input id="edStop" autocomplete="off" placeholder="اختار محطتك من القايمة">'
   +'<select id="edStopSel" class="hidden"></select>'
   +'<div class="ed-stops-hint hidden" id="edStopsHint"></div>'
   +'<label>ميعاد الركوب</label><div class="ed-ro"><span id="edTime">—</span></div>'
   +'<div class="md-sec"><em>03</em><b>بيانات الموظف</b><s></s></div>'
   +'<label>الاسم</label><div class="ed-ro"><span id="edName">—</span></div>'
   +'<label>الكود</label><div class="ed-ro"><span id="edCode">—</span></div>'
   +'<label>الحالة</label><div class="ed-ro"><span id="edKind">—</span></div>'
   +'<div class="ed-note">بتغيّر خط السير ومحطة الركوب من هنا. الميعاد وبياناتك بتتغيّر من مسؤول النقل.</div>'
   +'<div class="ok-box hidden" id="edOk" style="margin-top:12px"><div class="big" id="edOkBig">تم الحفظ ✔</div><div id="edOkMsg"></div></div>'
   +'<div class="ed-warn hidden" id="edPending"></div>'
   +'<div class="ed-warn hidden" id="edLocked">عدّلت تسجيلك مرة واحدة. أي تعديل جديد بيتبعت كطلب لمسؤول النقل يوافق عليه.</div>'
   +'<div id="edShift"></div>'
   +'<div style="margin-top:14px" id="edSaveWrap"><button type="button" class="btn" id="edSaveBtn" style="width:100%">حفظ التعديل</button></div>'
   +'</div>';
  reg.appendChild(ev);

  var link=document.createElement('button');
  link.id='editCard';link.type='button';link.className='md-row on';
  link.innerHTML='<span class="md-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></span>'
    +'<span class="md-t"><b>تعديل خط السير</b><small>لو مسجل قبل كده وعايز تغيّر خطك</small></span>'
    +'<em>02</em>';
  f.parentNode.insertBefore(link,f.nextSibling);

  /* ---------- لافتة الورادي على الصفحة الرئيسية ---------- */
  var shiftBanner=go.cloneNode(true);
  shiftBanner.id='shiftBanner';
  shiftBanner.removeAttribute('data-i18n');
  var sbIc=shiftBanner.querySelector('.md-ic');
  if(sbIc){ sbIc.innerHTML='<b style="font-size:15px;font-weight:800">و</b>'; }
  var sbT=shiftBanner.querySelector('.md-t b'); if(sbT) sbT.textContent='الورادي: اختار ورديتك من هنا';
  var sbS=shiftBanner.querySelector('.md-t small'); if(sbS) sbS.textContent='ورديتك بتتغير كل سبت — اختارها مرة واحدة بس';
  var sbE=shiftBanner.querySelector('em'); if(sbE) sbE.textContent='و';
  var sbAr=shiftBanner.querySelector('.dd-arrow'); if(sbAr) sbAr.remove();
  var sbSlot=document.getElementById('dxShiftSlot');
  if(sbSlot){ sbSlot.appendChild(shiftBanner); } else { go.parentNode.insertBefore(shiftBanner,go); }
  shiftBanner.onclick=function(){ openEdit(); setTimeout(function(){ if(edQ&&!cur) edQ.focus(); },180); };

  /* البادج بيظهر بس للموظف الورادي — الثابت ملهوش دعوة بالوردية */
  window.__elsBadge=function(kind){
    try{
      if(kind) localStorage.setItem('els-kind',kind);
      if(!shiftBanner) return;
      if(kind==='flex') shiftBanner.classList.add('flexon'); else shiftBanner.classList.remove('flexon');
    }catch(e){}
  };
  try{ if(localStorage.getItem('els-kind')==='flex') shiftBanner.classList.add('flexon'); }catch(e){}
  /* لو الجهاز حافظ كود الموظف، اسأل السيرفر عن نوعه بس واظهر البادج للورادي من أول دخول */
  window.__elsRememberCode=function(c){
    try{ var k=String(c==null?'':c).replace(/[^0-9]/g,''); if(k) localStorage.setItem('els-code',k); }catch(e){}
  };
  try{
    var savedCode=localStorage.getItem('els-code');
    if(savedCode){
      fetch('/api/public/kind',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:savedCode})})
        .then(function(r){ return r.json(); })
        .then(function(j){ if(j && j.found) window.__elsBadge(j.kind); })
        .catch(function(){});
    }
  }catch(e){}

  var $=function(id){return document.getElementById(id);};
  var edQ=$('edQuery'), edStop=$('edStop'), edCard=$('edCard'), edErr=$('edErr'),
      edFind=$('edFindBtn'), edSave=$('edSaveBtn'), edOk=$('edOk'), edOkMsg=$('edOkMsg'),
      field=$('lineEField'), panel=$('lineEPanel'), search=$('lineESearch'), list=$('lineEList');
  var cur=null, curQuery='', edLineId=null, curLineId='';

  function showErr(m){ if(!m){edErr.classList.add('hidden');edErr.textContent='';return;} edErr.textContent=m;edErr.classList.remove('hidden'); }
  function allLines(){ try{ return (typeof LINES!=='undefined'&&LINES)?LINES:[]; }catch(e){ return []; } }
  function lineById(id){ return allLines().filter(function(l){return l.id===id;})[0]||null; }

  function stopsHint(l){
    var h=$('edStopsHint');
    if(!l){ h.classList.add('hidden'); return; }
    var off=(l.officialStops||[]);
    if(off.length){
      var show=off.slice(0,6).join(' · ')+(off.length>6?' …':'');
      h.innerHTML='<b>نقط الخط ('+off.length+'):</b> '+show;
    } else {
      h.innerHTML='الخط ده مش محددله نقط — اكتب محطتك بنفسك.';
    }
    h.classList.remove('hidden');
  }
  function setLine(id,clearStop){
    var l=lineById(id);
    edLineId=l?l.id:null;
    $('lineEFieldVal').textContent=l?l.name:'— اختار الخط —';
    field.classList.toggle('has-val',!!l);
    if(clearStop) edStop.value='';
    try{ if(typeof fillStopPicker==='function') fillStopPicker('edStopSel','edStop',l); }catch(e){}
    try{ edStop.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    stopsHint(l);
  }
  function fillList(q){
    var qq=(q||'').trim(); list.innerHTML='';
    var items=allLines().filter(function(l){return !qq||l.name.indexOf(qq)>=0;});
    if(!items.length){ var em=document.createElement('div');em.className='line-empty';em.textContent='لا يوجد خط بهذا الاسم';list.appendChild(em);return; }
    items.forEach(function(l){
      var d=document.createElement('div');
      d.className='line-opt'+(l.id===edLineId?' on':'');
      d.setAttribute('role','option');
      d.appendChild(document.createTextNode(l.name));
      if(l.id===curLineId){ var b=document.createElement('span');b.className='ed-cur';b.textContent='الحالي';d.appendChild(b); }
      d.onclick=function(){ var changed=(l.id!==edLineId); setLine(l.id,changed); openPanel(false); };
      list.appendChild(d);
    });
  }
  function openPanel(o){
    panel.hidden=!o; field.classList.toggle('open',o);
    if(o){ fillList(search.value); ddOpenFX(field, panel, list); setTimeout(function(){search.focus();},60); }
    else panel.classList.remove('has-more');
  }
  field.addEventListener('click',function(){ openPanel(panel.hidden); });
  field.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();openPanel(panel.hidden);} });
  search.addEventListener('input',function(e){ fillList(e.target.value); });
  document.addEventListener('click',function(e){ if(!e.target.closest('#lineEDD')) openPanel(false); });

  function openEdit(){
    root.classList.add('edit-mode'); ev.classList.remove('hidden');
    window.scrollTo({top:0,behavior:'auto'});
    setTimeout(function(){ if(edQ && !cur) edQ.focus(); },120);
  }
  function closeEdit(){
    root.classList.remove('edit-mode'); ev.classList.add('hidden');
    window.scrollTo({top:0,behavior:'auto'});
  }
  link.addEventListener('click',function(e){e.preventDefault();openEdit();});
  $('edBack').addEventListener('click',function(e){e.preventDefault();closeEdit();});

  function render(d){
    cur=d;
    $('edTime').textContent=d.time||'—';
    $('edName').textContent=d.name||'—';
    $('edCode').textContent=d.code||'—';
    $('edKind').textContent=d.kind==='flex'?'متغير':'ثابت';
    var cl=allLines().filter(function(l){return l.name===d.line;})[0]||null;
    curLineId=cl?cl.id:'';
    edCard.classList.remove('hidden');
    setLine(curLineId,false);
    edStop.value=d.stop||'';
    try{ edStop.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    var locked=!!d.locked;
    edSave.textContent=locked?'إرسال طلب تعديل':'حفظ التعديل';
    $('edLocked').classList.toggle('hidden',!locked);
    var pend=d.pending||null;
    var pb=$('edPending');
    if(pend){ pb.innerHTML='طلبك المعلّق: <b>'+pend.toLine+'</b> · '+pend.toStop+' — مستني موافقة مسؤول النقل.'; pb.classList.remove('hidden'); }
    else pb.classList.add('hidden');
    edCard.scrollIntoView({behavior:'smooth',block:'start'});
    renderShift(d);
  }

  /* ---------- ورديتك: الموظف الورادي يختار ورديته الحالية مرة واحدة ---------- */
  function shiftLab(n){ return n===1?'الوردية الأولى':n===2?'الوردية التانية':'الوردية التالتة'; }
  function shiftNum(n){ return n===1?'١':n===2?'٢':'٣'; }
  function shiftCardHtml(d){
    var s=d.shift||{}, picked=(s.picked===1||s.picked===2||s.picked===3)?s.picked:0;
    var head='<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">'
      +'<span style="width:26px;height:26px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(180deg,#E2213A,#9E1024);color:#fff;font-weight:700;font-size:13px">و</span>'
      +'<b style="font-size:15px">ورديتك</b>'
      +'<span style="font-size:11px;opacity:.75;border:1px solid var(--line);border-radius:999px;padding:2px 8px">ورادي — بتتغير كل سبت</span>'
      +(picked?'':'<span style="font-size:11px;color:#e0a252;border:1px solid rgba(224,162,82,.4);border-radius:999px;padding:2px 8px">لسه ما اختارش</span>')+'</div>';
    if(picked){
      return '<div class="card" id="edShiftCard" style="margin-top:14px;border-color:rgba(74,222,128,.35)">'+head
        +'<div style="font-size:12.5px;opacity:.8;line-height:1.8">ورديتك اتسجلت واتقفلت. لو فيها غلط كلّم المسؤول وهو بيعدّلها.</div>'
        +'<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">'
        +'<div style="flex:1 1 130px;border:1px solid var(--line);border-radius:12px;padding:9px 11px"><div style="font-size:11.5px;opacity:.7">ورديتك دلوقتي</div><div style="font-size:16px;font-weight:700;margin-top:3px;color:#4ade80">'+shiftLab(s.now||picked)+'</div></div>'
        +'<div style="flex:1 1 130px;border:1px solid var(--line);border-radius:12px;padding:9px 11px"><div style="font-size:11.5px;opacity:.7">الأسبوع الجاي</div><div style="font-size:16px;font-weight:700;margin-top:3px">'+shiftLab(s.next||((picked%3)+1))+'</div></div>'
        +'</div>'
        +'<div style="font-size:11.5px;opacity:.7;margin-top:8px">الدورة: ١ ← ٢ ← ٣ ← ١، وبتتقدم خطوة كل يوم سبت.</div>'
        +'</div>';
    }
    return '<div class="card" id="edShiftCard" style="margin-top:14px">'+head
      +'<div style="font-size:12.5px;line-height:1.8;margin-bottom:10px">أنت مسجل <b>ورادي</b>، فورديتك بتتغير كل يوم سبت. اختار ورديتك الحالية مرة واحدة بس: لو اخترت <b>التانية</b>، يبقى الأسبوع الجاي <b>التالتة</b>، واللي بعده <b>الأولى</b>، وهكذا.</div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap" id="edShiftBtns">'
      +[1,2,3].map(function(n){return '<button type="button" class="btn ed-sh-btn" data-n="'+n+'" style="flex:1 1 90px;padding:12px 6px;font-weight:700">'+shiftNum(n)+' · '+shiftLab(n)+'</button>';}).join('')
      +'</div>'
      +'<div id="edShiftPrev" style="font-size:12px;opacity:.75;margin-top:9px;min-height:18px"></div>'
      +'<div style="margin-top:10px"><button type="button" class="btn" id="edShiftSave" disabled style="width:100%">تأكيد ورديتي</button></div>'
      +'<div style="font-size:11px;opacity:.7;margin-top:7px">تقدر تختار مرة واحدة بس — بعد التأكيد مش هتقدر تغيرها لوحدك.</div>'
      +'</div>';
  }
  function renderShift(d){
    if(window.__elsRememberCode && d && d.code) window.__elsRememberCode(d.code);
    if(window.__elsBadge) window.__elsBadge(d && d.kind);
    var box=$('edShift'); if(!box) return;
    if(!d || d.kind!=='flex'){ box.innerHTML=''; return; }
    box.innerHTML=shiftCardHtml(d);
    var save=$('edShiftSave');
    if(!save) return; /* already picked and locked */
    var chosen=0, prev=$('edShiftPrev'), wrap=$('edShiftBtns');
    wrap.querySelectorAll('.ed-sh-btn').forEach(function(b){
      b.onclick=function(){
        chosen=+b.dataset.n;
        wrap.querySelectorAll('.ed-sh-btn').forEach(function(x){ x.style.outline=''; x.style.background=''; });
        b.style.outline='2px solid #E2213A'; b.style.background='rgba(226,33,58,.18)';
        var nx=(chosen%3)+1;
        if(prev) prev.innerHTML='لو أكدت: ورديتك دلوقتي <b>'+shiftLab(chosen)+'</b> — والأسبوع الجاي <b>'+shiftLab(nx)+'</b>';
        save.disabled=false;
      };
    });
    save.onclick=function(){
      if(!chosen) return;
      save.disabled=true; save.textContent='بيتحفظ…';
      var isCodeQ=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      var body=isCodeQ?{code:curQuery}:{name:curQuery};
      body.shift=chosen;
      fetch('/api/public/my-shift',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
        .then(function(r){return r.json();})
        .then(function(j){
          if(j && j.ok){ cur.shift=j.shift; renderShift(cur); }
          else { save.disabled=false; save.textContent='تأكيد ورديتي';
            if(j && j.error==='locked' && j.shift){ cur.shift=j.shift; renderShift(cur); }
            else showErr('مش عارفين نسجل ورديتك دلوقتي. جرب تاني أو كلّم مسؤول النقل.'); }
        })
        .catch(function(){ save.disabled=false; save.textContent='تأكيد ورديتي'; showErr('حصل خطأ، جرب تاني.'); });
    };
  }

  async function find(){
    showErr(''); edCard.classList.add('hidden'); edOk.classList.add('hidden');
    var q=(edQ.value||'').trim();
    if(!q){showErr('اكتب الكود أو اسمك الثلاثي.');return;}
    var isCode=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(q);
    if(!isCode && q.split(/\s+/).filter(Boolean).length<3){showErr('اكتب اسمك ثلاثي.');return;}
    edFind.disabled=true; edFind.textContent='بيدوّر…';
    try{
      var r=await fetch('/api/public/my-line',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(isCode?{code:q}:{name:q})});
      var d=await r.json();
      if(r.status===429){showErr('محاولات كتير من الجهاز ده، استنى شوية وجرب تاني.');return;}
      if(!d.found){showErr(d.multi?'البيانات دي مطابقة لأكتر من تسجيل. اكتب الكود.':'مفيش تسجيل مطابق. راجع الكود أو اسمك الثلاثي.');return;}
      curQuery=q; render(d);
    }catch(e){showErr('حصل خطأ، جرب تاني.');}
    finally{ edFind.disabled=false; edFind.textContent='اعرض تسجيلي'; }
  }

  async function save(){
    if(!cur) return;
    var stop=(edStop.value||'').trim();
    if(!edLineId){showErr('اختار خط السير');return;}
    if(!stop||stop.length<2){showErr('اختار محطتك من نقط الخط');return;}
    var l=lineById(edLineId), off=(l&&l.officialStops)||[];
    if(edLineId!==curLineId && off.length && !off.some(function(x){return x.trim()===stop;})){
      showErr('الخط الجديد ليه نقط — اختار محطتك من نقط الخط الجديد'); return;
    }
    showErr('');
    var isReq=!!cur.locked;
    edSave.disabled=true; edSave.textContent=isReq?'بيتبعت…':'بيتحفظ…';
    try{
      var isCodeQ=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      var body=isCodeQ?{code:curQuery}:{name:curQuery};
      body.lineId=edLineId; body.stop=stop;
      var r=await fetch(isReq?'/api/public/my-request':'/api/public/my-stop',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      var d=await r.json();
      if(r.status===429){showErr('محاولات كتير من الجهاز ده، استنى شوية وجرب تاني.');return;}
      if(!d.ok){
        if(d.error==='locked'){ cur.locked=true; render(cur); showErr('تسجيلك اتعدل مرة واحدة، التعديل الجديد بيتبعت كطلب للمسؤول.'); return; }
        if(d.error==='line'){ showErr('الخط ده مش متاح، اختار خط تاني.'); return; }
        if(d.error==='stopPick'){ showErr('اختار محطة من نقط الخط.'); return; }
        showErr('مفيش تسجيل مطابق. راجع الكود.'); return;
      }
      if(isReq){
        cur.pending={toLine:d.toLine||'',toStop:d.toStop||''};
        render(cur);
        $('edOkBig').textContent='تم إرسال الطلب ✔';
        edOkMsg.textContent='الخط: '+(d.toLine||'')+' · المحطة: '+d.toStop+' — مستني موافقة مسؤول النقل.';
        edOk.classList.remove('hidden');
        setTimeout(function(){edOk.scrollIntoView({behavior:'smooth',block:'center'});},120);
        return;
      }
      cur.stop=d.stop; cur.line=d.line||cur.line; if(!d.unchanged) cur.locked=true;
      render(cur);
      $('edOkBig').textContent='تم الحفظ ✔';
      if(d.unchanged){ edOkMsg.textContent='تسجيلك زي ما هو ✔'; }
      else if(d.official===false){ edOkMsg.textContent='تم الحفظ على خط «'+(d.line||'')+'». النقطة دي مش في نقط الخط الرسمية، هيراجعها مسؤول النقل.'; }
      else { edOkMsg.textContent='خط السير: '+(d.line||'')+' · المحطة: '+d.stop; }
      edOk.classList.remove('hidden');
      setTimeout(function(){edOk.scrollIntoView({behavior:'smooth',block:'center'});},120);
    }catch(e){showErr('حصل خطأ، جرب تاني.');}
    finally{ edSave.disabled=false; edSave.textContent=cur&&cur.locked?'إرسال طلب تعديل':'حفظ التعديل'; }
  }

  edFind.addEventListener('click',find);
  edQ.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();find();}});
  edSave.addEventListener('click',save);

  function formOpen(){return root.classList.contains('form-open');}
  document.addEventListener('click',function(e){
    if(e.target.closest('#mdGoReg')){
      e.preventDefault(); e.stopPropagation();
      if(formOpen()){ root.classList.remove('form-open'); return; }
      root.classList.add('form-open');
      if(body) body.classList.add('hidden');
      setTimeout(function(){var t=f.getBoundingClientRect().top+window.pageYOffset-200;window.scrollTo({top:t,behavior:'smooth'});},30);
    }
  },true);

  /* ---------- لوحة المسؤول: طلبات تعديل الخطوط ---------- */
  var mmBtn=document.getElementById('mmBtn'), adminView=document.getElementById('adminView');
  if(mmBtn&&adminView){
    var rqBtn=document.createElement('button');
    rqBtn.type='button';rqBtn.id='rqBtn';rqBtn.className='btn small ghost';
    rqBtn.innerHTML='<span>طلبات التعديل</span> <span class="badge hidden" id="rqCount"></span>';
    mmBtn.parentNode.insertBefore(rqBtn,mmBtn.nextSibling);
    var mb=document.createElement('div');mb.className='modal-bg hidden';mb.id='rqModal';
    mb.innerHTML='<div class="modal-card"><div class="modal-head"><h2>طلبات تعديل الخطوط</h2>'
      +'<button class="icon-btn" id="rqClose" type="button">✕</button></div>'
      +'<div class="mut" style="margin-bottom:8px;font-size:12.5px">الطلبات اللي الموظفين بعتوها بعد ما استخدموا تعديلهم الواحد.</div>'
      +'<div class="modal-list" id="rqList"></div></div>';
    document.body.appendChild(mb);
    var rqList=document.getElementById('rqList'), rqCount=document.getElementById('rqCount');
    function escH(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
    function whenH(iso){ try{ var d=new Date(iso); return d.toLocaleDateString('ar-EG')+' '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}); }catch(e){ return ''; } }
    async function loadRequests(){
      try{
        var r=await fetch('/api/admin/requests'); if(!r.ok) return;
        var d=await r.json(); var items=d.items||[];
        if(items.length){ rqCount.textContent=items.length; rqCount.classList.remove('hidden'); }
        else rqCount.classList.add('hidden');
        if(!items.length){ rqList.innerHTML='<div class="mut" style="text-align:center;padding:14px">مفيش طلبات معلّقة</div>'; return; }
        rqList.innerHTML=items.map(function(q){
          return '<div class="card" style="margin:0">'
            +'<div class="line-head"><span class="nm">'+escH(q.name)+'</span><span class="badge">'+escH(q.code||'—')+'</span></div>'
            +'<div style="margin-top:8px;font-size:12.5px;line-height:1.95">'
            +'<div>من: <b>'+escH(q.fromLine||'—')+'</b> · '+escH(q.fromStop||'—')+'</div>'
            +'<div>إلى: <b>'+escH(q.toLine||'—')+'</b> · '+escH(q.toStop||'—')+'</div>'
            +'<div class="mut" style="font-size:11px">'+escH(whenH(q.at))+'</div></div>'
            +'<div style="display:flex;gap:8px;margin-top:10px">'
            +'<button class="btn small" type="button" data-acc="'+escH(q.id)+'">قبول</button>'
            +'<button class="btn small ghost" type="button" data-rej="'+escH(q.id)+'">رفض</button>'
            +'</div></div>';
        }).join('');
      }catch(e){}
    }
    async function decide(id,acc){
      try{
        await fetch(acc?'/api/admin/request/accept':'/api/admin/request/reject',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id})});
        await loadRequests();
        if(acc && typeof loadAdmin==='function'){ try{ await loadAdmin(); }catch(e){} }
      }catch(e){}
    }
    rqList.addEventListener('click',function(e){
      var a=e.target.closest('[data-acc]'), j=e.target.closest('[data-rej]');
      if(a){ e.preventDefault(); a.disabled=true; decide(a.getAttribute('data-acc'),true); }
      if(j){ e.preventDefault(); j.disabled=true; decide(j.getAttribute('data-rej'),false); }
    });
    rqBtn.addEventListener('click',function(){ mb.classList.remove('hidden'); rqList.innerHTML='<div class="mut">…</div>'; loadRequests(); });
    document.getElementById('rqClose').addEventListener('click',function(){ mb.classList.add('hidden'); });
    mb.addEventListener('click',function(e){ if(e.target===mb) mb.classList.add('hidden'); });
    new MutationObserver(function(){ if(!adminView.classList.contains('hidden')) loadRequests(); })
      .observe(adminView,{attributes:true,attributeFilter:['class']});
    /* polling متوقّف لما التاب يبقى مخفي: التاب المخفي ميكلّفش سيرفر */
    var rqTimer = null, rqLast = 0;
    function rqVisible(){ return !adminView.classList.contains('hidden') && !document.hidden; }
    function rqTick(){
      if(!rqVisible()) return;
      var now = Date.now();
      if(now - rqLast < 60000) return;
      rqLast = now;
      loadRequests();
    }
    function rqStart(){ if(rqTimer) return; rqTimer = setInterval(rqTick, 120000); }
    function rqStop(){ if(rqTimer){ clearInterval(rqTimer); rqTimer = null; } }
    document.addEventListener('visibilitychange', function(){
      if(document.hidden){ rqStop(); return; }
      if(rqVisible()){ rqLast = 0; loadRequests(); rqStart(); }
    });
    if(!document.hidden) rqStart();
    window.__loadRequests=loadRequests;
  }
})();


;

/* ===== preview additions: per-line share link, full line editor, add/delete with rider move ===== */
(function(){
  'use strict';
  var BASE = (location.protocol === 'file:') ? 'https://elsewedy-lines-c5qw.onrender.com' : location.origin;
  function E(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function toast(msg){
    var t = document.getElementById('pvToast');
    if(!t){ t=document.createElement('div'); t.id='pvToast'; t.className='pv-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove('on'); }, 2800);
  }
  function shareUrl(line){ return BASE + '/?line=' + line.id; }
  function copyText(txt){
    return new Promise(function(res){
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){res(true);}, function(){res(false);}); }
      else res(false);
    }).then(function(ok){
      if(ok) return true;
      try{ var ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); return true; }catch(e){ return false; }
    });
  }
  function shell(title){
    var bg = document.createElement('div'); bg.className='modal-bg pv-modal';
    bg.innerHTML = '<div class="modal-card"><div class="modal-head"><h2>'+E(title)+'</h2><button class="icon-btn pv-x" type="button">\u2715</button></div><div class="modal-list pv-body"></div></div>';
    bg.addEventListener('click', function(e){ if(e.target===bg) bg.remove(); });
    bg.querySelector('.pv-x').onclick = function(){ bg.remove(); };
    document.body.appendChild(bg);
    return { bg: bg, body: bg.querySelector('.pv-body') };
  }

  /* ---------- full line editor (edit + add) ---------- */
  function openLineModal(line){
    var isNew = !line;
    var stops = line ? (line.officialStops || []).slice() : [];
    var m = shell(isNew ? 'إضافة خط جديد' : 'تعديل الخط');
    m.body.innerHTML =
      '<div class="pv-grid">'+
        '<label class="pv-lbl">اسم الخط</label>'+
        '<input class="pv-name" maxlength="120" value="'+E(line?line.name:'')+'" placeholder="مثال: العاشر الإدارية - بقاء">'+
        '<div class="pv-2">'+
          '<div><label class="pv-lbl">ميعاد القيام</label><input class="pv-time" inputmode="numeric" value="'+E(line?(line.time||'').slice(0,5):'')+'" placeholder="06:10"></div>'+
          '<div><label class="pv-lbl">السعة (كراسي)</label><input class="pv-cap" inputmode="numeric" value="'+E(line&&line.capacity?line.capacity:'')+'" placeholder="0 = بدون حد"></div>'+
        '</div>'+
        '<label class="pv-lbl">اسم السائق</label>'+
        '<input class="pv-drv" maxlength="120" value="'+E(line?line.driver||'':'')+'" placeholder="اسم السائق (اختياري)">'+
        '<label class="pv-lbl">المحطات (<span class="pv-sc">'+stops.length+'</span>)</label>'+
        '<div class="pv-chips"></div>'+
        '<div class="pv-add"><input class="pv-stnew" placeholder="اسم المحطة الجديدة"><button class="btn small pv-stadd" type="button">إضافة</button></div>'+
        '<div class="pv-err hidden"></div>'+
        '<div class="pv-actions"><button class="btn pv-save" type="button">'+(isNew?'إنشاء الخط':'حفظ التعديلات')+'</button><button class="btn small ghost pv-cancel" type="button">إلغاء</button></div>'+
        (isNew ? '' : '<div class="pv-sep"></div><div class="pv-danger"><div class="pv-dn">منطقة الخطر</div><button class="btn pv-delbtn" type="button">\u062d\u0630\u0641 \u0627\u0644\u062e\u0637</button><div class="pv-dh">هيسألك تأكيد، ولو عليه موظفين هيسألك تنقلهم على أنهي خط الأول.</div></div>')+
      '</div>';
    var chips = m.body.querySelector('.pv-chips'), sc = m.body.querySelector('.pv-sc');
    function drawChips(){
      chips.innerHTML = stops.length ? stops.map(function(s,i){ return '<span class="pv-chip">'+E(s)+' <b data-i="'+i+'">\u2715</b></span>'; }).join('')
        : '<span class="pv-note">مفيش محطات — أضف محطة واحدة على الأقل.</span>';
      sc.textContent = stops.length;
      chips.querySelectorAll('b[data-i]').forEach(function(b){ b.onclick = function(){ stops.splice(+b.dataset.i,1); drawChips(); }; });
    }
    drawChips();
    m.body.querySelector('.pv-stadd').onclick = function(){
      var inp = m.body.querySelector('.pv-stnew'), v = inp.value.trim();
      if(v.length < 2) return;
      if(!stops.some(function(x){ return x === v; })) stops.push(v);
      inp.value=''; drawChips();
    };
    m.body.querySelector('.pv-stnew').addEventListener('keydown', function(e){ if(e.key==='Enter'){ e.preventDefault(); m.body.querySelector('.pv-stadd').click(); } });
    m.body.querySelector('.pv-cancel').onclick = function(){ m.bg.remove(); };
    var delBtn = m.body.querySelector('.pv-delbtn');
    if(delBtn){
      var S = function(k,v){ delBtn.style.setProperty(k,v,'important'); };
      S('background','transparent'); S('background-image','none'); S('box-shadow','none');
      S('border','1.5px solid rgba(200,16,46,.85)'); S('color','#FF8A95');
      S('font-weight','800'); S('border-radius','12px'); S('padding','11px'); S('width','100%'); S('font-size','14px');
      delBtn.onclick = function(){ m.bg.remove(); openDeleteModal(line); };
    }
    m.body.querySelector('.pv-save').onclick = async function(){
      var err = m.body.querySelector('.pv-err'); err.classList.add('hidden');
      var name = m.body.querySelector('.pv-name').value.trim();
      var time = m.body.querySelector('.pv-time').value.trim();
      var cap  = m.body.querySelector('.pv-cap').value.trim();
      var drv  = m.body.querySelector('.pv-drv').value.trim();
      var show = function(msg){ err.textContent = msg; err.classList.remove('hidden'); };
      if(name.length < 2) return show('اسم الخط لازم يكون حرفين على الأقل.');
      if(ADMIN_DATA.lines.some(function(x){ return (!line || x.id!==line.id) && String(x.name).trim()===name; })) return show('فيه خط بنفس الاسم بالفعل.');
      if(isNew && stops.length < 1) return show('أضف محطة واحدة على الأقل.');
      if(time && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(time)) return show('الميعاد لازم يكون بالشكل 06:10.');
      this.disabled = true;
      try{
        if(isNew){
          var j = await api('/api/admin/line/add', { name: name, stops: stops });
          if(j && j.id) await api('/api/admin/line/update', { id: j.id, time: time, capacity: cap, driver: drv });
        } else {
          await api('/api/admin/line/update', { id: line.id, name: name, time: time, capacity: cap, driver: drv });
          var cur = line.officialStops || [];
          var jobs = [];
          cur.forEach(function(s){ if(stops.indexOf(s) < 0) jobs.push(api('/api/admin/line/stops', { lineId: line.id, op:'remove', name: s })); });
          stops.forEach(function(s){ if(cur.indexOf(s) < 0) jobs.push(api('/api/admin/line/stops', { lineId: line.id, op:'add', name: s })); });
          await Promise.all(jobs);
        }
        m.bg.remove();
        await loadAdmin();
        toast(isNew ? 'تم إنشاء الخط' : 'تم حفظ التعديلات');
      }catch(e){ this.disabled = false; show('مش عارف أحفظ التعديل — جرّب تاني.'); }
    };
  }

  /* ---------- delete with rider move ---------- */
  function openDeleteModal(line){
    var n = line.riders.length;
    var others = ADMIN_DATA.lines.filter(function(l){ return l.id !== line.id; });
    var m = shell('حذف الخط');
    var opts = others.map(function(l){ return '<option value="'+E(l.id)+'">'+E(l.name)+' ('+l.riders.length+')</option>'; }).join('');
    m.body.innerHTML =
      '<div class="pv-grid">'+
        '<div class="pv-warn">هتحذف الخط \u00ab'+E(line.name)+'\u00bb نهائيًا.</div>'+
        (n ? '<div class="pv-count"><b>'+n+'</b> موظف مسجل على الخط ده.</div>'+
             '<label class="pv-lbl">هينقلوا على أنهي خط؟</label>'+
             '<select class="pv-target">'+opts+'</select>'+
             '<div class="pv-note">هيتنقلوا بنفس بياناتهم (الاسم والكود والشركة) على أول محطة في الخط الجديد، وبعدها الخط يتحذف. العملية تتسجل في سجل العمليات.</div>'
           : '<div class="pv-count">مفيش موظفين على الخط، ينفع يتحذف على طول.</div>')+
        '<div class="pv-actions">'+
          '<button class="btn pv-del pv-go" type="button">'+(n ? 'انقل '+n+' موظف واحذف الخط' : 'تأكيد الحذف')+'</button>'+
          '<button class="btn small ghost pv-cancel" type="button">إلغاء</button>'+
        '</div>'+
        '<div class="pv-err hidden"></div>'+
      '</div>';
    m.body.querySelector('.pv-cancel').onclick = function(){ m.bg.remove(); };
    m.body.querySelector('.pv-go').onclick = async function(){
      var btn = this; btn.disabled = true;
      var err = m.body.querySelector('.pv-err');
      try{
        if(n){
          var target = m.body.querySelector('.pv-target').value;
          for(var i=0;i<line.riders.length;i++){
            await api('/api/admin/rider/update', { id: line.riders[i].id, lineId: target });
          }
        }
        await api('/api/admin/line/delete', { id: line.id });
        m.bg.remove(); await loadAdmin();
        toast('تم حذف الخط' + (n ? ' ونقل '+n+' موظف' : ''));
      }catch(e){ btn.disabled = false; err.textContent = 'حصلت مشكلة أثناء الحذف — مفيش تغيير اتحفظ، جرّب تاني.'; err.classList.remove('hidden'); }
    };
  }

  /* ---------- card decoration: share link + editor buttons ---------- */
  function decorateCards(){
    var box = document.getElementById('linesList'); if(!box || typeof ADMIN_DATA === 'undefined' || !ADMIN_DATA) return;
    box.querySelectorAll('.card').forEach(function(card){
      if(card.getAttribute('data-pv') === '1') return;
      var nmEl = card.querySelector('.nm'); if(!nmEl) return;
      var line = (ADMIN_DATA.lines||[]).filter(function(l){ return l.name === nmEl.textContent; })[0];
      if(!line) return;
      card.setAttribute('data-pv','1');
      var row = card.querySelector('.line-head > div:last-child') || card.querySelector('.line-head');
      var eb = card.querySelector('[data-editline]');
      if(eb){ eb.textContent = 'تعديل الخط'; eb.onclick = function(ev){ ev.stopPropagation(); openLineModal(line); }; }
      var db = card.querySelector('[data-delline]');
      if(db){ db.onclick = function(ev){ ev.stopPropagation(); openDeleteModal(line); }; }
      var tg = card.querySelector('[data-tg]');
      if(tg && !card.querySelector('[data-pvdel]')){
        var kb = document.createElement('button');
        kb.type='button'; kb.className='btn small ghost'; kb.setAttribute('data-pvdel','');
        kb.textContent = '\u062d\u0630\u0641 \u0627\u0644\u062e\u0637';
        var K = function(k,v){ kb.style.setProperty(k,v,'important'); };
        K('background','transparent'); K('background-image','none'); K('box-shadow','none');
        K('border','1.5px solid rgba(200,16,46,.75)'); K('color','#FF8A95'); K('font-weight','800');
        kb.onclick = function(ev){ ev.stopPropagation(); openDeleteModal(line); };
        tg.parentNode.insertBefore(kb, tg.nextSibling);
      }
      var sb = document.createElement('button');
      sb.type='button'; sb.className='btn small ghost'; sb.setAttribute('data-share',''); sb.textContent='نسخ لينك التسجيل';
      sb.onclick = function(ev){
        ev.stopPropagation();
        var url = shareUrl(line);
        copyText(url).then(function(){ toast('اتنسخ: ' + url); });
      };
      if(row) row.appendChild(sb);
      var bar = document.createElement('div');
      bar.className = 'pv-sharebar hidden';
      bar.innerHTML = '<code>'+E(shareUrl(line))+'</code><button class="btn small" type="button">نسخ</button>';
      bar.querySelector('button').onclick = function(ev){ ev.stopPropagation(); copyText(shareUrl(line)).then(function(){ toast('اتنسخ: ' + shareUrl(line)); }); };
      var head = card.querySelector('.line-head');
      if(head) head.parentNode.insertBefore(bar, head.nextSibling);
      sb.addEventListener('dblclick', function(){ bar.classList.toggle('hidden'); });
    });
  }
  var _renderAdmin = renderAdmin;
  renderAdmin = function(){ _renderAdmin.apply(this, arguments); try{ decorateCards(); }catch(e){} };

  /* ---------- add-line card in the toolbar opens the full editor ---------- */
  function hookAdd(){
    var ah = document.getElementById('addLineHead');
    if(ah && !ah.getAttribute('data-pvaddline')){
      ah.setAttribute('data-pvaddline','1');
      ah.onclick = function(ev){ ev.stopPropagation(); openLineModal(null); };
    }
  }
  setTimeout(hookAdd, 60);
  document.addEventListener('DOMContentLoaded', hookAdd);

  /* ---------- add-line button in the toolbar ---------- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-pvaddline]');
    if(b){ e.preventDefault(); openLineModal(null); }
  }, true);

  /* ---------- deep link: ?line=<id> preselects the line on the registration form ---------- */
  function deepLink(){
    var id = null;
    try{ id = new URLSearchParams(location.search).get('line'); }catch(e){}
    if(!id || !LINES || !LINES.length) return;
    var l = LINES.filter(function(x){ return x.id === id; })[0];
    if(!l) return;
    try{ dd1.setId(l.id); }catch(e){}
    document.documentElement.classList.add('form-open');
    setTimeout(function(){
      var f = document.getElementById('regFormCard');
      if(f) f.scrollIntoView({ block:'start' });
      toast('الخط متحدد: ' + l.name);
    }, 200);
  }
  var _loadPublic = loadPublic;
  loadPublic = async function(){ var r = await _loadPublic.apply(this, arguments); deepLink(); return r; };
  var tries = 0;
  var t = setInterval(function(){ if(LINES && LINES.length){ clearInterval(t); deepLink(); } else if(++tries > 40){ clearInterval(t); } }, 250);
})();

;

/* ===== seating panel: «الممر» (flat seat chart, selected rider marked in place) ===== */
(function(){
  var V = 'B';
  var NS='http://www.w3.org/2000/svg';
  function el(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
  function txt(x,y,s,size,fill,anchor,weight){
    var t=el('text',{x:x,y:y,'text-anchor':anchor||'middle','font-size':size,fill:fill,
      'font-family':"'Noto Kufi Arabic','Segoe UI',Tahoma,sans-serif",'font-weight':weight||400});
    t.textContent=s; return t;
  }
  function fig(cx, cy, s, cls, ri){
    var g = el('g', {'class':'seatfig '+cls, 'data-ri': (ri===undefined||ri<0?'':ri)});
    g.appendChild(el('circle',{cx:cx, cy:cy-s*0.60, r:s*0.40,'class':'fig-head'}));
    var w=s*0.74, top=cy-s*0.12, h=s*0.66, r=s*0.28;
    g.appendChild(el('path',{'d':'M '+(cx-w)+' '+(top+h)+' L '+(cx-w)+' '+(top+r)+' Q '+(cx-w)+' '+top+' '+(cx-w+r)+' '+top+
      ' L '+(cx+w-r)+' '+top+' Q '+(cx+w)+' '+top+' '+(cx+w)+' '+(top+r)+' L '+(cx+w)+' '+(top+h)+' Z','class':'fig-body'}));
    return g;
  }
  function nameOf(rid){
    try { if (rid>=0 && typeof LV_RIDERS!=='undefined' && LV_RIDERS[rid]) return String(LV_RIDERS[rid].name||''); } catch(e){}
    return '';
  }
  window.lvScene = function(cap, seatIds, standIds){
    var W=1000;
    var filled=(seatIds||[]).length;
    var total=Math.max(Math.min(cap||0,60), Math.ceil(filled/4)*4, 8);
    var rows=Math.max(2, Math.ceil(total/4));
    var pitch = V==='C' ? 96 : 88;
    var H = 150 + rows*pitch + 56;
    var svg=el('svg',{'class':'lv-scene bm-'+V,'viewBox':'0 0 '+W+' '+H,'xmlns':NS,'role':'img'});
    // shell
    svg.appendChild(el('rect',{x:24,y:18,width:W-48,height:H-36,rx:34,fill:'rgba(255,255,255,.015)',stroke:'rgba(255,255,255,.10)','stroke-width':2}));
    svg.appendChild(el('path',{'d':'M 120 20 L 880 20 L 830 92 L 170 92 Z',fill:'rgba(150,190,255,.05)',stroke:'rgba(255,255,255,.09)','stroke-width':1.4}));
    svg.appendChild(fig(110, 66, 40, 'fig-driver', -1));
    svg.appendChild(txt(880, 62, 'مقدمة الأتوبيس', 15, 'rgba(255,255,255,.28)', 'end'));
    // aisle (centre)
    var aisleX = W/2, aisleW = V==='C' ? 150 : 190;
    svg.appendChild(el('rect',{x:aisleX-aisleW/2,y:112,width:aisleW,height:H-152,rx:16,fill:'rgba(255,255,255,.012)',stroke:'rgba(255,255,255,.05)','stroke-width':1}));
    var colX = V==='C' ? [190, 380, 620, 810] : [236, 392, 608, 764];
    var y0=132, sW = V==='C' ? 182 : 138, sH= V==='C' ? 84 : 68;
    for (var r=0;r<rows;r++){
      for (var c=0;c<4;c++){
        var idx=r*4+c; if(idx>=total) continue;
        var cx=colX[c], cy=y0+r*pitch+sH/2;
        var on=idx<filled, rid = on ? (seatIds[idx]!==undefined?seatIds[idx]:-1) : -1;
        var g = el('g',{'class':'seat'+(on?' on':' empty')});
        g.appendChild(el('rect',{'class':'seat-tile',x:cx-sW/2,y:cy-sH/2,width:sW,height:sH,rx:14,
          fill: on?'rgba(104,148,232,.22)':'rgba(255,255,255,.038)',
          stroke: on?'rgba(150,192,255,.62)':'rgba(150,182,236,.32)','stroke-width': on?1.8:1.6,
          'stroke-dasharray': on?'':'7 5'}));
        if(on){
          if (V==='C'){
            g.appendChild(fig(cx, cy-12, 34, 'fig-on', rid));
            var nm = nameOf(rid);
            var short = nm.length>14 ? nm.slice(0,14)+'…' : nm;
            var nmEl=txt(cx, cy+26, short, 19, 'rgba(238,243,255,.94)', 'middle', 700); nmEl.setAttribute('textLength', String(sW-18)); nmEl.setAttribute('lengthAdjust','spacingAndGlyphs'); g.appendChild(nmEl);
          } else {
            g.appendChild(fig(cx, cy+2, 38, 'fig-on', rid));
          }
        }
        svg.appendChild(g);
      }
    }
    return {svg: new XMLSerializer().serializeToString(svg), drawn: total, rows: rows};
  };
})();

;

/* ===== rider detail: A = full-page profile, B = organised sheet ===== */
(function(){
  function L(ar, en){ try { return (lang === 'en') ? en : ar; } catch(e){ return ar; } }
  var SAVE_Y = 0, R_EL = null, PAGE = null, SHEET = null;

  function variant(){
    try { var p = new URLSearchParams(location.search).get('rdv'); return (p === 'A' || p === 'a') ? 'A' : 'B'; } catch(e){ return 'B'; }
  }
  function initials(n){
    var s = String(n || '').trim();
    if(!s) return '•';
    var parts = s.split(/\s+/);
    return (parts[0].charAt(0) + (parts[1] ? parts[1].charAt(0) : '')).slice(0,2);
  }
  function val(v, mono){
    var empty = (v === undefined || v === null || String(v).trim() === '');
    return '<span class="v' + (empty ? ' empty' : '') + (mono ? ' mono' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(v))) + '</span>';
  }
  function pRow(k, v, mono){
    return '<div class="rdp-row"><span class="k">' + esc(k) + '</span>' + val(v, mono) + '</div>';
  }
  function sCell(k, v, mono, wide){
    var empty = (v === undefined || v === null || String(v).trim() === '');
    return '<div class="rds-cell' + (wide ? ' wide' : '') + '"><span>' + esc(k) + '</span><b class="'
      + (empty ? 'empty' : '') + (mono ? ' mono' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(v))) + '</b></div>';
  }
  function lineOf(r){ try { return lvLine(r.lineId) || {}; } catch(e){ return {}; } }
  function timeOf(v){ return lvHHMM(v) || v; }

  /* ---------- shared actions ---------- */
  function doEdit(){
    var r = R_EL; close(); if(r) openEdit(r);
  }
  function doDelete(){
    var r = R_EL; if(!r) return;
    if(!confirm(t('confirmDel'))) return;
    api('/api/admin/rider/delete', { id: r.id }).then(function(){ close(); return loadAdmin(); }).catch(function(){});
  }

  /* ---------- A: full page ---------- */
  function buildPage(){
    if(PAGE) return;
    PAGE = document.createElement('div');
    PAGE.className = 'rdp hidden';
    PAGE.id = 'rdPage';
    PAGE.innerHTML = '<div class="rdp-bar">'
      + '<button class="rdp-back" type="button" id="rdpBack">\u203A</button>'
      + '<h2>' + L('بيانات الموظف','Employee details') + '</h2></div>'
      + '<div class="rdp-body" id="rdpBody"></div>'
      + '<div class="rdp-actions">'
      + '<button class="btn rd-edit" type="button" id="rdpEdit">' + L('تعديل','Edit') + '</button>'
      + '<button class="btn rd-del" type="button" id="rdpDel">' + L('مسح','Delete') + '</button></div>';
    document.body.appendChild(PAGE);
    document.getElementById('rdpBack').onclick = close;
    document.getElementById('rdpEdit').onclick = doEdit;
    document.getElementById('rdpDel').onclick = doDelete;
  }
  function renderPage(r){
    buildPage();
    var line = lineOf(r);
    var h = '<div class="rdp-hero"><div class="rdp-av">' + esc(initials(r.name)) + '</div>'
      + '<div class="rdp-id"><h1>' + (r.name ? esc(r.name) : L('من غير اسم','no name')) + '</h1>'
      + '<div class="sub"><b>#' + (r.code ? esc(r.code) : '—') + '</b>'
      + (r.company ? ' • ' + esc(r.company) : '') + '</div></div></div>';

    h += '<div class="rdp-card"><h3>' + L('بيانات أساسية','Basics') + '</h3>';
    h += pRow(L('الاسم','Name'), r.name);
    h += pRow(L('الكود','Code'), r.code, true);
    h += pRow(L('الشركة','Company'), r.company);
    h += pRow(L('القسم','Department'), r.department);
    h += pRow(L('نوع الراكب','Rider type'), r.rtype === 'external' ? L('من خارج الشركة','external') : L('موظف بالسويدي','Elsewedy employee'));
    h += pRow(L('نوع التسجيل','Registration kind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'));
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('الخط','Line') + '</h3>';
    h += pRow(L('الخط','Line'), line.name || '');
    h += pRow(L('محطة الركوب','Boarding stop'), r.stop);
    h += pRow(L('ميعاد الركوب','Boarding time'), timeOf(r.time));
    h += pRow(L('ترتيب المحطة في الخط','Stop position'), (r.stopPos !== undefined && r.stopPos !== null && +r.stopPos !== 999) ? r.stopPos : '');
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('الورديات','Shifts') + '</h3>';
    h += pRow(L('الوردية التانية — الخط','Second shift — line'), r.line2);
    h += pRow(L('الوردية التانية — المحطة','Second shift — stop'), r.stop2);
    h += pRow(L('الوردية التانية — الميعاد','Second shift — time'), timeOf(r.time2));
    h += pRow(L('الوردية التالتة — الخط','Third shift — line'), r.line3);
    h += pRow(L('الوردية التالتة — المحطة','Third shift — stop'), r.stop3);
    h += pRow(L('الوردية التالتة — الميعاد','Third shift — time'), timeOf(r.time3));
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('بيانات التسجيل','Record') + '</h3>';
    h += pRow(L('تاريخ التسجيل','Registered at'), r.createdAt ? fmtAt(r.createdAt) : '');
    h += pRow(L('رقم التسجيل','Record id'), r.id, true);
    h += pRow(L('مقفول بعد تعديل الموظف','Locked after employee edit'), r.selfLocked ? L('أيوه','yes') : L('لأ','no'));
    h += pRow(L('تاريخ تعديل الموظف','Employee edit date'), r.selfEditedAt ? fmtAt(r.selfEditedAt) : '');
    h += '</div>';
    document.getElementById('rdpBody').innerHTML = h;
    PAGE.classList.remove('hidden');
    PAGE.scrollTop = 0;
  }

  /* ---------- B: organised sheet ---------- */
  function buildSheet(){
    if(SHEET) return;
    SHEET = document.createElement('div');
    SHEET.className = 'modal-bg hidden';
    SHEET.id = 'rdsModal';
    SHEET.innerHTML = '<div class="modal-card rds-card">'
      + '<div class="modal-head"><h2>' + L('بيانات الموظف','Employee details') + '</h2>'
      + '<button class="icon-btn" type="button" id="rdsClose">\u2715</button></div>'
      + '<div class="modal-list" id="rdsBody"></div>'
      + '<div class="rds-actions">'
      + '<button class="btn rd-edit" type="button" id="rdsEdit">' + L('تعديل','Edit') + '</button>'
      + '<button class="btn rd-del" type="button" id="rdsDel">' + L('مسح','Delete') + '</button></div></div>';
    document.body.appendChild(SHEET);
    SHEET.addEventListener('click', function(e){ if(e.target === SHEET) close(); });
    document.getElementById('rdsClose').onclick = close;
    document.getElementById('rdsEdit').onclick = doEdit;
    document.getElementById('rdsDel').onclick = doDelete;
  }
  function chip(txt, mut){
    var empty = (txt === undefined || txt === null || String(txt).trim() === '');
    return '<span class="rds-chip' + (empty || mut ? ' mut' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(txt))) + '</span>';
  }
  function renderSheet(r){
    buildSheet();
    var line = lineOf(r);
    var h = '<div class="rds-sum"><div class="rds-av">' + esc(initials(r.name)) + '</div>'
      + '<div class="rds-id"><b>' + (r.name ? esc(r.name) : L('من غير اسم','no name')) + '</b>'
      + '<span>#' + (r.code ? esc(r.code) : '—') + (r.company ? ' • ' + esc(r.company) : '') + '</span></div></div>';

    h += '<div class="rds-chips">'
      + chip(line.name || L('الخط مش مسجل','line not recorded'))
      + chip(r.stop) + chip(timeOf(r.time)) + '</div>';

    h += '<div class="rds-sec">' + L('بيانات أساسية','Basics') + '</div><div class="rds-grid">';
    h += sCell(L('الشركة','Company'), r.company);
    h += sCell(L('القسم','Department'), r.department);
    h += sCell(L('نوع الراكب','Rider type'), r.rtype === 'external' ? L('من خارج الشركة','external') : L('موظف بالسويدي','Elsewedy employee'));
    h += sCell(L('نوع التسجيل','Kind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'));
    h += '</div>';

    h += '<div class="rds-sec">' + L('الخط','Line') + '</div><div class="rds-grid">';
    h += sCell(L('الخط','Line'), line.name || '', false, true);
    h += sCell(L('محطة الركوب','Boarding stop'), r.stop);
    h += sCell(L('ميعاد الركوب','Boarding time'), timeOf(r.time));
    h += sCell(L('ترتيب المحطة في الخط','Stop position'), (r.stopPos !== undefined && r.stopPos !== null && +r.stopPos !== 999) ? r.stopPos : '', false, true);
    h += '</div>';

    h += '<div class="rds-sec">' + L('الورديات','Shifts') + '</div><div class="rds-grid">';
    h += sCell(L('الوردية التانية — الخط','Shift 2 line'), r.line2);
    h += sCell(L('الوردية التانية — المحطة','Shift 2 stop'), r.stop2);
    h += sCell(L('الوردية التانية — الميعاد','Shift 2 time'), timeOf(r.time2));
    h += sCell(L('الوردية التالتة — الخط','Shift 3 line'), r.line3);
    h += sCell(L('الوردية التالتة — المحطة','Shift 3 stop'), r.stop3);
    h += sCell(L('الوردية التالتة — الميعاد','Shift 3 time'), timeOf(r.time3));
    h += '</div>';

    h += '<div class="rds-sec">' + L('بيانات التسجيل','Record') + '</div><div class="rds-grid">';
    h += sCell(L('تاريخ التسجيل','Registered at'), r.createdAt ? fmtAt(r.createdAt) : '');
    h += sCell(L('رقم التسجيل','Record id'), r.id, true);
    h += sCell(L('مقفول بعد تعديل الموظف','Locked'), r.selfLocked ? L('أيوه','yes') : L('لأ','no'));
    h += sCell(L('تاريخ تعديل الموظف','Employee edit date'), r.selfEditedAt ? fmtAt(r.selfEditedAt) : '');
    h += '</div>';

    document.getElementById('rdsBody').innerHTML = h;
    SHEET.classList.remove('hidden');
    document.getElementById('rdsBody').scrollTop = 0;
  }

  function open(r){
    R_EL = r;
    if(variant() === 'B') renderSheet(r); else renderPage(r);
  }
  function close(){
    var was = false;
    if(PAGE && !PAGE.classList.contains('hidden')){ PAGE.classList.add('hidden'); was = true; }
    if(SHEET && !SHEET.classList.contains('hidden')){ SHEET.classList.add('hidden'); was = true; }
    R_EL = null;
    if(was){ try { window.scrollTo(0, SAVE_Y); } catch(e){} }
  }

  var _lvBindScene = lvBindScene;
  lvBindScene = function(riders){
    _lvBindScene.apply(this, arguments);
    var box = document.getElementById('lvRiders');
    if(!box) return;
    box.onclick = function(ev){
      var el = ev.target && ev.target.closest ? ev.target.closest('.lv-r') : null;
      if(!el) return;
      var ri = +el.getAttribute('data-ri');
      if(!(ri >= 0)) return;
      var r = (typeof LV_RIDERS !== 'undefined' && LV_RIDERS[ri]) ? LV_RIDERS[ri] : null;
      if(!r) return;
      try { lvSelect(ri); } catch(e){}
      SAVE_Y = window.scrollY || window.pageYOffset || 0;
      open(r);
    };
  };
})();

/* ---------- line cards: sheet (2026-12-14) ---------- */
var LS_COL={'إيجيتك':'#4d7fd6','الألمونيوم':'#e0526b','بروفيشنال':'#E8A632','العربيه الكابلات':'#3f9c86',
 'الاسلاك':'#5f8ed0','المتحدة للصناعات':'#b07a3c','الهندسية':'#a273b5','بيدي وير':'#7fa3c0','العالمية':'#3f9fa8'};
function lsHH(v){ var m=String(v==null?'':v).match(/^(\d{1,2}):(\d{2})/); return m?(('0'+m[1]).slice(-2)+':'+m[2]):''; }
function lsBuild(){
  if (document.getElementById('lsSheet')) return;
  var d=document.createElement('div'); d.id='lsSheet';
  d.innerHTML='<div class="ls-scrim" data-ls-close></div>'+
    '<div class="ls-panel" role="dialog" aria-modal="true">'+
      '<div class="ls-hd">'+
        '<button class="ls-back" type="button" data-ls-close aria-label="رجوع"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>'+
        '<div class="ls-t"><h2 id="lsName"></h2><div class="ls-meta" id="lsMeta"></div></div>'+
        '<span class="ls-adm">الإدارة</span>'+
      '</div>'+
      '<div class="ls-body" id="lsBody"></div>'+
    '</div>';
  document.body.appendChild(d);
  d.addEventListener('click',function(e){ if(e.target.closest('[data-ls-close]')) lsClose(); });
}
function lsDetailHTML(l){
  var rs=l.riders||[], g={}, order=[];
  rs.forEach(function(r){ var s=r.stop||'بدون محطة'; if(!g[s]){g[s]=[];order.push(s);} g[s].push(r); });
  var cm={}; rs.forEach(function(r){var c=r.company||'—'; cm[c]=(cm[c]||0)+1;});
  var cs=Object.keys(cm).map(function(k){return [k,cm[k]];}).sort(function(a,b){return b[1]-a[1];});
  var h='<div class="ls-stats">'+
    '<div><b class="num">'+rs.length+'</b><span>مسجل</span></div>'+
    '<div><b class="num">'+l.stops.length+'</b><span>محطة على الخط</span></div>'+
    '<div><b class="num">'+order.length+'</b><span>محطة فيها مسجلين</span></div>'+
    '<div><b class="num">'+(lsHH(l.time)||'—')+'</b><span>ميعاد الخط</span></div>'+
    '</div>';
  if(cs.length) h+='<div class="ls-comps">'+cs.map(function(c){
    return '<div><i style="background:'+(LS_COL[c[0]]||'#8fa0b8')+'"></i>'+esc(c[0])+'<b class="num">'+c[1]+'</b></div>';}).join('')+'</div>';
  h+='<div class="ls-pl"><div class="ls-plh"><span>المسجلين على الخط</span><b class="num">'+rs.length+'</b></div>';
  if(!rs.length) h+='<div class="ls-empty">'+t('noRiders')+'</div>';
  var j=0;
  order.forEach(function(s){
    h+='<div class="ls-grp"><span>'+esc(s)+'</span><b class="num">'+g[s].length+'</b></div>';
    h+=g[s].map(function(r){
      var times=[r.time,r.time2,r.time3].map(lsHH).filter(Boolean), uniq=[];
      times.forEach(function(x){ if(uniq.indexOf(x)<0) uniq.push(x); });
      var sub=[r.department||'', r.kind==='flex'?t('kFlex'):t('kFixed')].filter(Boolean).join(' · ');
      return '<div class="ls-per" style="--j:'+(j>18?18:j++)+'">'+
        '<span class="ls-code num">'+(r.code?esc(r.code):'—')+'</span>'+
        '<span class="ls-pn">'+esc(r.name)+'</span>'+
        '<span class="ls-pc"><i style="background:'+(LS_COL[r.company]||'#8fa0b8')+'"></i>'+esc(r.company||'—')+'</span>'+
        '<span class="ls-ps">'+esc(sub)+'</span>'+
        '<span class="ls-tm num">'+(uniq.length?uniq.join(' · '):'—')+'</span>'+
        '</div>';
    }).join('');
  });
  h+='</div>';
  h+='<div class="ls-foot"><button class="btn small" type="button" id="lsFull">الجدول الكامل والتعديل</button></div>';
  return h;
}
function openLineSheet(l){
  lsBuild();
  var sh=document.getElementById('lsSheet');
  document.getElementById('lsName').textContent=l.name;
  document.getElementById('lsMeta').textContent=[l.stops.length+' محطة', l.time?('ميعاد '+lsHH(l.time)):'', l.carType||'', l.tripStatus||''].filter(Boolean).join(' · ');
  document.getElementById('lsBody').innerHTML=lsDetailHTML(l);
  sh.classList.add('on'); document.body.style.overflow='hidden';
  document.getElementById('lsBody').scrollTop=0;
  var b=document.getElementById('lsFull');
  if(b) b.onclick=function(){ var id=l.id; lsClose(); openLine(id); };
}
function lsClose(){
  var sh=document.getElementById('lsSheet'); if(!sh) return;
  sh.classList.remove('on'); document.body.style.overflow='';
}
document.addEventListener('keydown',function(e){ if(e.key==='Escape') lsClose(); });

/* ===== شكل فقط: شريط الفورم (رجوع + كود QR) ونافذة QR كبيرة ===== */
(function(){
  if(document.getElementById('qrModal')) return;
  var img=document.querySelector('.dlcard-qr img');
  var src=img?img.getAttribute('src'):'/qr.png';
'use strict';
const $ = id => document.getElementById(id);
const I = {
  ar:{heroEyebrow:'خدمات النقل الداخلي',heroTitle:'سجّل خط سيرك',heroLede:'اختار الخط، حدّد محطة الركوب والميعاد، وأكّد بياناتك في صفحة واحدة.',heroStatus:'الخدمة متاحة · تسجيل في خط سير',row1t:'تسجيل في خط سير',row1s:'للموظفين الجدد على الخط',row2s:'لو عندك تسجيل موجود',secRide:'بيانات الركوب',secEmp:'بيانات الموظف',title:'خطوط سير العربيات',subtitle:'السويدي إيجيتك — تسجيل الموظفين في خطوط النقل',regTitle:'تسجيل في خط سير',regHint:'اختار الخط ومحطة الركوب واكتب بياناتك. هتظهر في قايمة الخط فورًا.',fType:'نوع الراكب',tEmp:'موظف بالسويدي',tExt:'من خارج الشركة',fLine:'خط السير',fStop:'محطة الركوب',stopPh:'اكتب محطة الركوب',fTime:'ميعاد الركوب',fName:'الاسم',fCode:'الكود',fCodeOpt:'الكود (اختياري)',fCompany:'الشركة',fDept:'القسم',deptPh:'اكتب القسم',companyNote:'الشركة: السويدي (تلقائي)',companyEmp:'السويدي',badgeExt:'خارجي',fKind:'الحالة',companiesTitle:'شركات السويدي التابعة',compAdd:'إضافة',compPh:'اسم الشركة الجديدة',confirmCompDel:'تمسح الشركة دي من القايمة؟',kFixed:'ثابت',kFlex:'متغير',kindNote:'ثابت: بتنزل وردية أولى ثابتة كل يوم.\nمتغير: بتنزل ورديات مختلفة (ورادي).',shift2:'الوردية التانية',shift3:'الوردية التالتة',errStop2:'اكتب محطة الركوب في الوردية التانية',errTime2:'اختار ميعاد الركوب في الوردية التانية',errStop3:'اكتب محطة الركوب في الوردية التالتة',errTime3:'اختار ميعاد الركوب في الوردية التالتة',errLine2:'اختار خط الوردية التانية',errLine3:'اختار خط الوردية التالتة',colLine2:'خط الوردية التانية',colStop2:'محطة الوردية التانية',colTime2:'ميعاد الوردية التانية',colLine3:'خط الوردية التالتة',colStop3:'محطة الوردية التالتة',colTime3:'ميعاد الوردية التالتة',submit:'تسجيل',done:'تم التسجيل ✔',again:'تسجيل موظف تاني',adminLogin:'دخول المسؤول',adminSub:'متابعة الخطوط وتسجيل الحضور',qrDl:'تحميل الكود',loginTitle:'دخول المسؤول',loginHint:'المنطقة دي لمسؤول النقل بس',fRole:'نوع الحساب',roleAdmin:'مسؤول',roleViewer:'متابع',fUser:'اسم المستخدم',fPass:'كلمة السر',loginBtn:'دخول',loginErr:'بيانات الدخول غير صحيحة',back:'رجوع للتسجيل',sLines:'خط نشط',sRiders:'موظف مسجل',sToday:'سجل النهارده',expAll:'تنزيل Excel كل الخطوط',logout:'خروج',foot:'ELSEWEDY ELECTRIC — Egytech Transport Lines',qrHint:'امسح الكود تفتح الموقع على موبايلك',searchPh:'ابحث عن الخط…',empSearchPh:'ابحث عن موظف بالاسم أو الكود…',stopLabel:'المحطة',stopSearchPh:'ابحث عن محطة أو اختار من القائمة…',stopsAll:'كل المحطات',stopNone:'مفيش موظفين على محطة بالاسم ده',selfTitle:'عدّل محطة ركوبك',selfLocked:'محطتك اتعدلت مرة واحدة ومقفولة. لو محتاج تغيير تاني كلم مسؤول النقل.',selfLockedHead:'تم تعديل المحطة',unlockBtn:'فتح التعديل للموظف',lockedBadge:'مقفول بعد تعديل الموظف',selfQueryLbl:'كودك أو اسمك الثلاثي',stopOther:'مش لاقي نقطتي - هكتبها',stopWarn:'النقطة دي مش في نقط الخط الرسمية. هتتسجل عادي وهنبلّغ مسؤول النقل يراجعها.',selfSavedWarn:'تم الحفظ. النقطة دي مش في نقط الخط الرسمية، هيراجعها مسؤول النقل.',selfHint:'اكتب كودك أو اسمك الثلاثي — واحد منهم يكفي.',selfMultiName:'الاسم ده مطابق لأكتر من تسجيل. اكتب كودك بدل الاسم.',selfNeedBoth:'البيانات دي مطابقة لأكتر من تسجيل. اكتب الكود والاسم الثلاثي مع بعض.',selfContactAdmin:'محتاج مسؤول النقل يساعدك في الحالة دي — كلم مسؤول النقل.',selfNeedOne:'اكتب الكود أو اسمك الثلاثي.',selfBtn:'اعرض تسجيلي',selfNotFound:'مفيش تسجيل مطابق. راجع الكود أو اكتب اسمك الثلاثي زي ما سجلت.',selfMulti:'البيانات دي مطابقة لأكتر من تسجيل. راجع الكود بتاعك.',selfCurrent:'محطتك الحالية',selfPick:'اختار محطتك الصح من نقط الخط',selfSave:'حفظ المحطة',selfSaved:'تم تحديث محطتك ✔',selfNoStops:'الخط ده مش محددله نقط لسه. كلم مسؤول النقل.',selfSame:'محطتك مطابقة لنقط الخط ✔',selfSaving:'بيتحفظ…',noMatch:'لا يوجد خط بهذا الاسم',pickLine:'— اختار الخط —',pickCompany:'اختار الشركة',pickStop:'— اختار المحطة —',fillAll:'املأ البيانات المطلوبة واختار الخط والمحطة',dup:'الكود ده مسجل قبل كده في خط: ',time:'الميعاد',stop:'المحطة',line:'الخط',active:'شغال',suspended:'موقوف',riders:'موظف',noRiders:'لسه مفيش موظفين مسجلين في الخط ده',expOne:'Excel',del:'مسح',suspend:'إيقاف',activate:'تشغيل',confirmDel:'تمسح الموظف ده؟',colCode:'الكود',colName:'الاسم',colCompany:'الشركة',colDept:'القسم',colStop:'محطة الركوب بالتحديد',colTime:'ميعاد الركوب',hStop:'المحطة',hTime:'الميعاد',hName:'الاسم',hCode:'الكود',hComp:'الشركة',hDept:'القسم',hKind:'الحالة',hL2:'خط 2',hS2:'محطة ٢',hT2:'ميعاد ٢',hL3:'خط 3',hS3:'محطة ٣',hT3:'ميعاد ٣',colKind:'الحالة',errName:'اكتب اسم صحيح (٣ حروف على الأقل)',errCode:'اكتب كود صحيح (أرقام بس، رقمين على الأقل)',errCompany:'اكتب اسم الشركة',errStop:'اكتب محطة الركوب',errStopPick:'اختار محطتك من القايمة',mmBtn:'نقط مش مطابقة',mmTitle:'محطات مش من نقط الخط',mmEmpty:'كل المحطات مطابقة',mmHint:'دول موظفين محطة نزولهم مش موجودة في نقط خطهم اللي في الشيت. افتح تعديل الموظف واختارله محطة من القايمة.',lineStopsBtn:'نقط الخط',lineStopsTitle:'النقط اللي الموظف يختار منها (إجباري)',lineStopsEmpty:'مفيش نقط محددة — الموظف بيكتب محطته بنفسه',confirmStopDel:'تحذف النقطة دي من قايمة اختيار الموظفين؟ بيانات الموظفين نفسها مش هتتغير.',stopRenamePh:'اسم النقطة الجديد',errTime:'اختار ميعاد الركوب',errDept:'اكتب القسم',errLine:'اختار خط السير',timePh:'مثال: 07:30 أو 7',pwTitle:'تغيير كلمة السر',pwNewPh:'كلمة السر الجديدة (٦ حروف أو أكتر)',pwBtn:'تغيير',pwShort:'كلمة السر لازم تكون ٦ حروف أو أكتر',pwDone:'اتغيرت كلمة السر ✔',pwErr:'حصل خطأ، جرب تاني',errRate:'محاولات كتير من الجهاز ده، استنى شوية وجرب تاني',errTimeBad:'الميعاد مش صحيح: الساعة من 0 لـ 23 والدقايق من 0 لـ 59',errNameTriple:'اكتب اسمك ثلاثي',fWorkplace:'شغال في شركة إيه؟',workplacePh:'اكتب اسم الشركة اللي شغال فيها',errWorkplace:'اكتب اسم الشركة اللي شغال فيها',edit:'تعديل',save:'حفظ',editTitle:'تعديل بيانات الموظف',dupWarn:'تنبيه: نفس الكود مسجل أكتر من مرة',printSheet:'طباعة كشف',searchResults:'نتايج البحث عن الموظفين',srTitle:'نتيجة البحث',srShowRiders:'عرض الموظفين',srBack:'كل النتايج',regAt:'اتسجل',mClose:'✕',mEmpty:'مفيش بيانات للعرض',mStopsCount:'محطة',mRidersCount:'موظف',dlApp:'تحميل التطبيق',apkNote:'لو عندك التطبيق القديم متثبت على الموبايل، امسحه الأول وبعدين نزّل النسخة دي.',dlPC:'تحميل على الكمبيوتر',pcHint:'من Chrome أو Edge على الكمبيوتر: دوس على أيقونة التثبيت الصغيرة في شريط العنوان (جنب النجمة) واختار «تثبيت»',iosNote:'للآيفون: افتح الموقع في Safari واختار «إضافة إلى الشاشة الرئيسية»',trashBtn:'سلة المحذوفات',logBtn:'سجل العمليات',trashTitle:'سلة المحذوفات',trashEmpty:'السلة فاضية',restore:'استرجاع',purge:'حذف نهائي',confirmPurge:'حذف نهائي: مش هتقدر ترجعه أبدًا. متأكد؟',deletedAt:'اتمسح',logTitle:'سجل العمليات',logEmpty:'مفيش عمليات مسجلة لسه',expLog:'تنزيل CSV',statsTitle:'الإحصائيات',stAvg:'متوسط المسجلين في الخط',stDonut:'توزيع الموظفين حسب الشركة',stTop10:'أكثر ١٠ خطوط تسجيلًا',stPerCompany:'حسب الشركة',stBusiest:'حسب الخط (الأكثر تسجيلًا أولًا)',stAll:'الكل',stSortN:'الأكثر تسجيلًا ▾',stSortAZ:'أبجدي ▾',stLineH:'الخط',stRidersH:'مسجل',cap:'السعة',mapTitle:'خريطة المحطات',mapGm:'خرائط جوجل',mapFix:'حدد المكان',mapClear:'شيل التحديد',mapPick:'دوس على الخريطة في مكان المحطة',mapGuess:'مكان تقريبي متخمّن من الاسم',mapManual:'مكان محدد بالإيد',mapNoLoc:'محطات من غير مكان',mapNAuto:'تقريبي',mapNMan:'بالإيد',mapNNone:'من غير مكان',mapWorking:'بدوّر على الأماكن…',mapAutoBtn:'بحث تقريبي عن ٢٠ محطة من غير مكان',mapAutoAsk:'هيبعت أسماء المحطات بس (من غير أسماء موظفين أو أكواد أو خطوط) لخدمة OpenStreetMap عشان يخمّن مكانها. أقصى حاجة ٢٠ محطة في المرة. تكمل؟',edLineFull:'الخط ده ممتلئ حسب السعة. هتقدر تنقل الموظف برضه، بس السعة هتتعدى.',mapOffline:'الخريطة مش متاحة (مفيش اتصال بخدمة الخرائط)',mapLegendAuto:'مكان تقريبي (تخمين من الاسم)',mapLegendManual:'مكان محدد بالإيد',editLine:'تعديل الخط',lineNameLbl:'اسم الخط',lineEditHint:'تعديل اسم الخط بيفضل كل الموظفين المسجلين عليه. المحطات من زر «محطات الخط».',lineEditSave:'حفظ التعديل',lineEditCancel:'إلغاء',capSeats:'كرسي',capPh:'عدد الكراسي (اتركه فاضي لو مفيش حد)',capSave:'حفظ السعة',capFull:'ممتلئ',capNear:'قرب يمتلئ',addLineTitle:'إضافة خط جديد',lineNameLbl:'اسم الخط',lineNamePh:'مثال: العاشر الأندلس 2',stopsLbl:'المحطات (اختياري)',stopsOptHint:'لو سبتها فاضية، الموظف هيكتب محطته بنفسه عند التسجيل وبتتضاف للخط تلقائيًا',stopPh2:'اسم المحطة',addStop:'+ إضافة محطة',addLineBtn:'إضافة الخط',errLineName:'اكتب اسم الخط',errLineDup:'فيه خط بنفس الاسم',errNeedStop:'أضف محطة واحدة على الأقل',delLine:'حذف الخط',confirmDelLine:'تمسح الخط ده نهائي؟ مينفعش ترجعه.',errHasRiders:'الخط فيه موظفين مسجلين (أو في السلة)، امسحهم الأول'},
  en:{heroEyebrow:'Internal transport services',heroTitle:'Register your route',heroLede:'Pick your line, set the boarding stop and time, and confirm your details on one page.',heroStatus:'Service available · register or edit your stop',row1t:'Register on a line',row1s:'For employees new to the line',row2s:'If you already registered',secRide:'Ride details',secEmp:'Employee details',title:'Bus Line Registration',subtitle:'Elsewedy Egytech — employee transport lines',regTitle:'Register on a line',regHint:'Pick the line and boarding stop and enter your details. You appear on the line roster immediately.',fType:'Rider type',tEmp:'Elsewedy employee',tExt:'From outside',fLine:'Line',fStop:'Boarding stop',stopPh:'Type your boarding stop',fTime:'Boarding time',fName:'Name',fCode:'Code',fCodeOpt:'Code (optional)',fCompany:'Company',fDept:'Department',deptPh:'Type the department',companyNote:'Company: Elsewedy (automatic)',companyEmp:'Elsewedy',badgeExt:'external',fKind:'Status',companiesTitle:'Affiliated Elsewedy companies',compAdd:'Add',compPh:'New company name',confirmCompDel:'Remove this company from the list?',kFixed:'Fixed',kFlex:'Variable',kindNote:'Fixed: you ride the fixed first shift every day.\nVariable: you ride different shifts (rotating).',shift2:'Second shift',shift3:'Third shift',errStop2:'Enter the boarding stop for the second shift',errTime2:'Pick the boarding time for the second shift',errStop3:'Enter the boarding stop for the third shift',errTime3:'Pick the boarding time for the third shift',errLine2:'Pick the second-shift line',errLine3:'Pick the third-shift line',colLine2:'Shift-2 line',colStop2:'Shift-2 stop',colTime2:'Shift-2 time',colLine3:'Shift-3 line',colStop3:'Shift-3 stop',colTime3:'Shift-3 time',submit:'Register',done:'Registered ✔',again:'Register another employee',adminLogin:'Admin sign in',adminSub:'Manage lines and attendance',qrDl:'Download the code',loginTitle:'Admin sign in',loginHint:'This area is for the transport office only',fRole:'Account type',roleAdmin:'Admin',roleViewer:'Viewer',fUser:'Username',fPass:'Password',loginBtn:'Sign in',loginErr:'Wrong username or password',back:'Back to registration',sLines:'active lines',sRiders:'registered employees',sToday:'registered today',expAll:'Download all lines (Excel)',logout:'Sign out',foot:'ELSEWEDY ELECTRIC — Egytech Transport Lines',qrHint:'Scan the code to open the site on your phone',searchPh:'Search lines…',empSearchPh:'Search an employee by name or code…',stopLabel:'Stop',stopSearchPh:'Search a stop or pick from the list…',stopsAll:'All stops',stopNone:'No employees on a stop with that name',selfTitle:'Fix my boarding stop',selfLocked:'Your stop was already changed once and is now locked. Contact the transport office if you need another change.',selfLockedHead:'Stop already changed',unlockBtn:'Allow the employee to edit again',lockedBadge:'Locked after the employee edit',selfQueryLbl:'Your code or your triple name',stopOther:'My stop is not listed - I will type it',stopWarn:'This stop is not on the official line list. It will be saved and the transport office will review it.',selfSavedWarn:'Saved. This stop is not on the official line list; the transport office will review it.',selfHint:'Enter your code or your full triple name - one of them is enough.',selfMultiName:'This name matches more than one registration. Enter your code instead of the name.',selfNeedBoth:'These details match more than one registration. Enter the code and the triple name together.',selfContactAdmin:'This needs the transport office - please contact the transport office.',selfNeedOne:'Enter your code or your triple name.',selfBtn:'Show my registration',selfNotFound:'No matching registration. Check the code, or type your full triple name as you registered it.',selfMulti:'These details match more than one registration. Check your code.',selfCurrent:'Your current stop',selfPick:'Pick your correct stop from the line stops',selfSave:'Save stop',selfSaved:'Your stop was updated ✔',selfNoStops:'This line has no stops set yet. Contact the transport office.',selfSame:'Your stop already matches the line stops ✔',selfSaving:'Saving...',noMatch:'No line matches this name',pickLine:'— pick a line —',pickCompany:'Pick the company',pickStop:'— pick a stop —',fillAll:'Fill the required fields and pick the line and stop',dup:'This code is already registered on line: ',time:'Time',stop:'Stop',line:'Line',active:'active',suspended:'suspended',riders:'employees',noRiders:'No employees registered on this line yet',expOne:'Excel',del:'Delete',suspend:'Suspend',activate:'Activate',confirmDel:'Delete this employee?',colCode:'Code',colName:'Name',colCompany:'Company',colDept:'Department',colStop:'Exact boarding stop',colTime:'Boarding time',hStop:'Stop',hTime:'Time',hName:'Name',hCode:'Code',hComp:'Company',hDept:'Dept',hKind:'Status',hL2:'Line 2',hS2:'Stop 2',hT2:'Time 2',hL3:'Line 3',hS3:'Stop 3',hT3:'Time 3',colKind:'Status',errName:'Enter a valid name (3+ letters)',errCode:'Enter a valid code (digits only, 2+ digits)',errCompany:'Enter the company name',errStop:'Enter the boarding stop',errStopPick:'Pick your stop from the list',mmBtn:'Mismatched stops',mmTitle:'Stops not on the line list',mmEmpty:'All stops match',mmHint:'These riders have a boarding stop that is not one of the stops on their line in the sheet. Open the rider and pick a stop from the list.',lineStopsBtn:'Line stops',lineStopsTitle:'Stops employees pick from (mandatory)',lineStopsEmpty:'No stops set - employees type their stop',confirmStopDel:'Remove this stop from the picker? Rider data itself is not changed.',stopRenamePh:'New stop name',errTime:'Pick the boarding time',errDept:'Enter the department',errLine:'Pick the line',timePh:'e.g. 07:30 or 7',pwTitle:'Change password',pwNewPh:'New password (6+ characters)',pwBtn:'Change',pwShort:'Password must be at least 6 characters',pwDone:'Password changed ✔',pwErr:'Something went wrong, try again',errRate:'Too many attempts from this device, wait a bit and retry',errTimeBad:'Invalid time: hour 0-23, minute 0-59',errNameTriple:'Enter the full triple name (3 words, each 2+ letters)',fWorkplace:'Which company do you work for?',workplacePh:'Type the company you work for',errWorkplace:'Enter the company you work for',edit:'Edit',save:'Save',editTitle:'Edit employee',dupWarn:'Warning: the same code is registered more than once',printSheet:'Print sheet',searchResults:'Employee search results',srTitle:'Search results',srShowRiders:'Show employees',srBack:'All results',regAt:'Registered',mClose:'✕',mEmpty:'Nothing to show',mStopsCount:'stops',mRidersCount:'employees',dlApp:'Download the app',apkNote:'If the old app is already on your phone, delete it first, then download this one.',dlPC:'Download for PC',pcHint:'In Chrome or Edge on your computer: click the small install icon in the address bar (next to the star) and choose Install',iosNote:'On iPhone: open the site in Safari and choose "Add to Home Screen"',trashBtn:'Trash',logBtn:'Activity log',trashTitle:'Trash',trashEmpty:'Trash is empty',restore:'Restore',purge:'Delete forever',confirmPurge:'Delete forever? This cannot be undone.',deletedAt:'deleted',logTitle:'Admin activity log',logEmpty:'No actions recorded yet',expLog:'Download CSV',statsTitle:'Statistics',stAvg:'Avg per line',stDonut:'Employees by company',stTop10:'Top 10 lines',stPerCompany:'By company',stBusiest:'By line (busiest first)',stAll:'All',stSortN:'Most registered ▾',stSortAZ:'A-Z ▾',stLineH:'Line',stRidersH:'Registered',cap:'Capacity',mapTitle:'Stops map',mapGm:'Google Maps',mapFix:'Set location',mapClear:'Clear pin',mapPick:'Tap the map where the stop is',mapGuess:'Approximate, guessed from the name',mapManual:'Set by hand',mapNoLoc:'Stops without a location',mapNAuto:'approximate',mapNMan:'by hand',mapNNone:'no location',mapWorking:'looking up places…',mapAutoBtn:'Approximate lookup for 20 stops without a location',mapAutoAsk:'This sends only the stop names (no employee names, codes or lines) to OpenStreetMap to guess a location. At most 20 stops per click. Continue?',edLineFull:'This line is full by capacity. You can still move the employee, but it will go over capacity.',mapOffline:'Map unavailable (no connection to the map service)',mapLegendAuto:'Approximate (guessed from the name)',mapLegendManual:'Set by hand',editLine:'Edit line',lineNameLbl:'Line name',lineEditHint:'Renaming keeps all registered employees on the line. Edit stops with the line stops button.',lineEditSave:'Save changes',lineEditCancel:'Cancel',capSeats:'seats',capPh:'Seat count (empty = no limit)',capSave:'Save capacity',capFull:'Full',capNear:'Almost full',addLineTitle:'Add a new line',lineNameLbl:'Line name',lineNamePh:'e.g. 10th Andalus 2',stopsLbl:'Stops (optional)',stopsOptHint:'If left empty, the employee types the stop when registering and it is added to the line automatically',stopPh2:'Stop name',addStop:'+ Add stop',addLineBtn:'Add the line',errLineName:'Enter the line name',errLineDup:'A line with this name already exists',errNeedStop:'Add at least one stop',delLine:'Delete line',confirmDelLine:'Delete this line forever? This cannot be undone.',errHasRiders:'The line has registered employees (or in trash), remove them first'}
};
let lang = localStorage.getItem('els-lang') || 'ar';
const t = k => (I[lang] && I[lang][k]) || I.ar[k] || k;
/* مفاتيح الفورم المحسّن: تحقق شامل + تلميحات الميعاد */
Object.assign(I.ar, {
  errKind: 'اختار الحالة: ثابت أو متغير',
  errStartShift: 'اختار ورديتك الحالية عشان تكمل التسجيل',
  timeFormats: 'الصيغ المقبولة: 07:30 أو 7:30 أو 7 — الساعة من 0 لـ 23 والدقايق من 0 لـ 59',
  errSumTitle: 'فيه {n} حاجة محتاجة تتظبط قبل التسجيل',
  errSumOne: 'فيه حاجة واحدة محتاجة تتظبط قبل التسجيل'
});
Object.assign(I.en, {
  errKind: 'Choose your status: fixed or variable',
  errStartShift: 'Pick your current shift to finish registering',
  timeFormats: 'Accepted: 07:30, 7:30 or 7 - hour 0-23, minutes 0-59',
  errSumTitle: 'Fix {n} things before registering',
  errSumOne: 'Fix one thing before registering'
});
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
  dd1.setField(); dd2.setField(); dd3.setField();
  if (LINES.length) { dd1.fill($('lineSearch').value); dd2.fill($('line2Search').value); dd3.fill($('line3Search').value); }
  if (ADMIN_DATA) { renderAdmin(); renderEmpSearch(); }
}
function applyTheme(){
  const th = document.documentElement.dataset.theme;
  $('themeBtn').textContent = th === 'dark' ? '☀' : '🌙';
}
$('langBtn').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('els-lang', lang); applyLang();  if (typeof syncCodeRow === 'function') syncCodeRow(); };
$('themeBtn').onclick = () => { const th = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = th; localStorage.setItem('els-theme', th); applyTheme(); };

async function api(p, body){
  const r = await fetch(p, body !== undefined ? { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) } : undefined);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || 'err'); e.payload = j; e.status = r.status; throw e; }
  return j;
}

/* ---------- registration ---------- */
let LINES = [], kind = null;
let COMPANIES = [];
async function loadPublic(){
  const j = await api('/api/public/lines');
  LINES = j.lines;
  COMPANIES = j.companies || [];
  fillCompanySel();
  dd1.fill(''); dd2.fill(''); dd3.fill('');
}
function fillCompanySel(){
  const s = $('companySel'); s.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = ''; ph.textContent = t('pickCompany'); ph.disabled = true; ph.selected = true;
  s.appendChild(ph);
  COMPANIES.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; s.appendChild(o); });
  fillWorkplaceSel();
}
function fillWorkplaceSel(){
  const s = $('workplaceSel'); if (!s) return;
  const cur = s.value;
  s.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = ''; ph.textContent = t('pickCompany'); ph.disabled = true; ph.selected = true;
  s.appendChild(ph);
  COMPANIES.filter(c => c !== 'بروفيشنال').forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; s.appendChild(o); });
  if (cur && [...s.options].some(o => o.value === cur)) s.value = cur;
}
/* شكل: لما القايمة تفتح — نضبط السكرول ونبين مؤشر «فيه المزيد» (شكل بس) */
function ddOpenFX(field, panel, list){
  if (!field || !panel || !list) return;
  if (!list.__fxScroll){
    list.__fxScroll = 1;
    list.addEventListener('scroll', function(){
      panel.classList.toggle('has-more', list.scrollHeight - list.scrollTop - list.clientHeight > 8);
    }, { passive: true });
  }
  var r = field.getBoundingClientRect();
  if (r.top < 96) window.scrollBy(0, r.top - 96);
  var pr = panel.getBoundingClientRect();
  var room = window.innerHeight - pr.top - 12;
  if (pr.height > room){
    var maxUp = Math.max(0, field.getBoundingClientRect().top - 96);
    var d = Math.min(pr.height - room, maxUp);
    if (d > 0) window.scrollBy(0, d);
  }
  list.scrollTop = 0;
  panel.classList.toggle('has-more', list.scrollHeight > list.clientHeight + 8);
}
function makeLineDD(p){
  const DD = $('line' + p + 'DD'), field = $('line' + p + 'Field'), panel = $('line' + p + 'Panel'), search = $('line' + p + 'Search'), list = $('line' + p + 'List'), val = $('line' + p + 'FieldVal');
  const st = { id: null };
  function setField(){
    const l = LINES.find(x => x.id === st.id);
    val.textContent = l ? l.name : t('pickLine');
    field.classList.toggle('has-val', !!l);
  }
  function open(o){
    panel.hidden = !o;
    field.classList.toggle('open', o);
    if (o){ fill(search.value); ddOpenFX(field, panel, list); setTimeout(() => search.focus(), 60); }
    else panel.classList.remove('has-more');
  }
  function fill(q){
    list.innerHTML = '';
    const qq = (q || '').trim();
    const items = LINES.filter(l => !qq || l.name.includes(qq));
    if (!items.length){ const em = document.createElement('div'); em.className = 'line-empty'; em.textContent = t('noMatch'); list.appendChild(em); return; }
    items.forEach(l => {
      const d = document.createElement('div');
      d.className = 'line-opt' + (l.id === st.id ? ' on' : '');
      var _m = l.shared ? t('lShared') : [l.carType, l.tripStatus].filter(Boolean).join(' · ');
      d.textContent = l.name + (_m ? ' — ' + _m : '');
      d.setAttribute('role','option');
      d.onclick = () => { st.id = l.id; setField(); field.classList.remove('field-err'); open(false); syncStopPickers(); };
      list.appendChild(d);
    });
  }
  field.addEventListener('click', () => open(panel.hidden));
  field.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(panel.hidden); } });
  document.addEventListener('click', e => { if (!e.target.closest('#' + DD.id)) open(false); });
  search.addEventListener('input', e => fill(e.target.value));
  return { getId: () => st.id, setId: v => { st.id = v; setField(); syncStopPickers(); }, fill, setField, open };
}
const dd1 = makeLineDD('');
const dd2 = makeLineDD('2');
const dd3 = makeLineDD('3');
function curLine(){ return LINES.find(l => l.id === dd1.getId()) || null; }
/* stop picker: when a line has official stops (from Ibrahim's sheet) the free-text stop
   becomes a mandatory select of exactly those stops; lines without a sheet list keep free text. */
function fillStopPicker(selId, inpId, line){
  const sel = $(selId), inp = $(inpId);
  if (!sel || !inp) return;
  const off = (line && Array.isArray(line.officialStops)) ? line.officialStops : [];
  /* manual entry: the select stays hidden; the text box gets the official stops as optional suggestions
     and a soft (non-blocking) warning when the typed stop is not on the official list. */
  sel.classList.add('hidden'); sel.classList.remove('field-err'); sel.innerHTML = '';
  inp.classList.remove('hidden');
  let dl = $(selId + 'DL');
  if (!dl) { dl = document.createElement('datalist'); dl.id = selId + 'DL'; inp.parentNode.insertBefore(dl, inp.nextSibling); }
  dl.innerHTML = off.map(x => '<option value="' + esc(x) + '"></option>').join('');
  if (off.length) inp.setAttribute('list', dl.id); else inp.removeAttribute('list');
  let note = $(selId + 'Note');
  if (!note) { note = document.createElement('div'); note.id = selId + 'Note'; note.className = 'mut hidden'; note.style.cssText = 'color:#e0a252;font-size:12px;margin-top:4px'; inp.parentNode.insertBefore(note, dl.nextSibling); }
  note.textContent = t('stopWarn');
  const chk = () => { const v = inp.value.trim(); note.classList.toggle('hidden', !(off.length && v.length >= 2 && !off.some(x => normQ(x) === normQ(v)))); };
  inp.oninput = chk; inp.onchange = chk; chk();
}
const OTHER = '__other__';
function stopPickerOn(selId){ const s = $(selId); return !!s && !s.classList.contains('hidden'); }
function stopValue(selId, inpId){ return (stopPickerOn(selId) && $(selId).value !== OTHER ? $(selId).value : $(inpId).value).trim(); }
function syncStopPickers(){
  fillStopPicker('stopSel', 'stopIn', curLine());
  fillStopPicker('stop2Sel', 'stop2In', LINES.find(l => l.id === dd2.getId()) || null);
  fillStopPicker('stop3Sel', 'stop3In', LINES.find(l => l.id === dd3.getId()) || null);
}

let STAT_MODE = '', STAT_LINE = null;
function riderRow(r, lineName){
  return `<div class="mrow"><div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span></div>` +
    `<div class="t2">${esc(r.company || '')}${r.department ? ' • ' + esc(r.department) : ''}<br>` +
    `${t('line')}: ${esc(lineName)} • ${t('stop')}: ${esc(r.stop || '')} • ${t('time')}: ${esc((r.time || ''))} • ${r.kind === 'flex' ? t('kFlex') : t('kFixed')}${r.stop2 ? '<br>' + t('shift2') + ': ' + esc(r.line2 || '') + ' • ' + esc(r.stop2) + ' • ' + esc((r.time2 || '')) + '<br>' + t('shift3') + ': ' + esc(r.line3 || '') + ' • ' + esc(r.stop3 || '') + ' • ' + esc((r.time3 || '')) : ''}</div></div>`;
}
function renderStatList(){
  const q = ($('statSearch').value || '').trim();
  const list = $('statList'); list.innerHTML = '';
  const today = new Date().toDateString();
  let html = '';
  if (STAT_MODE === 'linelist') {
    const nq2 = normQ(q);
    const ls = ADMIN_DATA.lines.filter(l => !isCarLine(l) && (!nq2 || normQ(l.name).includes(nq2)));
    html = ls.map((l, i) => {
      const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
      return `<div class="mrow ll-row" data-li="${i}"><div class="t1">${esc(l.name)} ${badge}</div>` +
        `<div class="t2">${l.time ? esc(String(l.time).slice(0, 5)) + ' \u2022 ' : ''}${l.stops.length} ${t('mStopsCount')} \u2022 ${l.riders.length} ${t('mRidersCount')}</div></div>`;
    }).join('');
    list.innerHTML = html || `<div class="mut" style="text-align:center;padding:18px">${t('noMatch')}</div>`;
    list.querySelectorAll('.ll-row').forEach(row => {
      row.style.cursor = 'pointer';
      row.onclick = () => openStatModal('line', ls[+row.dataset.li]);
    });
    return;
  }
  if (STAT_MODE === 'lines') {
    const ls = ADMIN_DATA.lines.filter(l => l.active && (!q || l.name.includes(q)));
    html = ls.map(l => `<div class="mrow"><div class="t1">${esc(l.name)}</div>` +
      `<div class="t2">${l.stops.length} ${t('mStopsCount')} • ${l.riders.length} ${t('mRidersCount')}</div></div>`).join('');
  } else {
    let rows = [];
    if (STAT_MODE === 'line' && STAT_LINE) {
      STAT_LINE.riders.forEach(r => rows.push({ r, lineName: STAT_LINE.name }));
    } else {
      ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => {
        if (STAT_MODE === 'today' && new Date(r.createdAt).toDateString() !== today) return;
        rows.push({ r, lineName: l.name });
      }));
    }
    rows.sort((a, b) => b.r.createdAt.localeCompare(a.r.createdAt));
    if (q) rows = rows.filter(x => x.r.name.includes(q) || (x.r.code || '').includes(q) || (x.r.company || '').includes(q) || x.lineName.includes(q));
    html = rows.map(x => riderRow(x.r, x.lineName)).join('');
  }
  list.innerHTML = html || `<div class="mut" style="text-align:center;padding:18px">${t('mEmpty')}</div>`;
}
function openStatModal(mode, line){
  const fromList = mode === 'line' && STAT_MODE === 'linelist';
  STAT_MODE = mode; STAT_LINE = line || null;
  $('statTitle').textContent = mode === 'line' && STAT_LINE ? STAT_LINE.name : mode === 'linelist' ? 'قائمة الخطوط' : t(mode === 'lines' ? 'sLines' : mode === 'today' ? 'sToday' : 'sRiders');
  const bk = $('statBack'); if (bk) bk.classList.toggle('hidden', !fromList);
  $('statSearch').value = '';
  renderStatList();
  $('statModal').classList.remove('hidden');
  if (mode === 'linelist') setTimeout(() => { try { $('statSearch').focus(); } catch (e) {} }, 80);
}
function closeStatModal(){ $('statModal').classList.add('hidden'); }
$('cardLines').onclick = () => openStatModal('lines');
$('cardRiders').onclick = () => openStatModal('riders');
$('cardToday').onclick = () => openStatModal('today');
$('statClose').onclick = closeStatModal;
if ($('statBack')) $('statBack').onclick = () => openStatModal('linelist');
$('statModal').addEventListener('click', e => { if (e.target === $('statModal')) closeStatModal(); });
$('statSearch').addEventListener('input', renderStatList);
const AR_D = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9'};
function validTripleName(v){
  const words = String(v || '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 3) return false;
  return words.every(w => (w.match(/[\u0600-\u06FFa-zA-Z]/g) || []).length >= 2);
}
function normTime(v){
  v = String(v || '').replace(/[٠-٩۰-۹]/g, d => AR_D[d]).trim();
  const m = v.match(/^(\d{1,2})\s*[:：.\-]?\s*(\d{2})\s*(?:ص|am|AM|a\.m\.)?$/i) || v.match(/^(\d{1,2})\s*[:：.\-]\s*(\d{2})\s*(?:م|pm|PM|p\.m\.)$/i);
  if (!m) return '';
  let h = +m[1]; const mi = +m[2];
  if (/(?:م|pm)/i.test(v) && h < 12) h += 12;
  if (h > 23 || mi > 59) return '';
  return String(h).padStart(2,'0') + ':' + String(mi).padStart(2,'0');
}
function fmtTimeDigits(v){
  const d = String(v || '').replace(/[٠-٩۰-۹]/g, x => AR_D[x]).replace(/\D/g, '').slice(0, 4);
  if (d.length <= 2) return d;
  if (d.length === 3) return d[0] + ':' + d.slice(1);
  return d.slice(0, 2) + ':' + d.slice(2);
}
function timeLiveCheck(forceBad, inId, hintId){
  const el = $(inId || 'timeIn'), hint = $(hintId || 'timeHint'), d = el.value.replace(/\D/g, '');
  let bad = !!forceBad;
  if (d.length === 4 && (+d.slice(0, 2) > 23 || +d.slice(2) > 59)) bad = true;
  hint.classList.toggle('hidden', !(bad && d.length));
  el.classList.toggle('field-err', bad && !!d.length);
}
['timeIn', 'time2In', 'time3In'].forEach(id => $(id).addEventListener('blur', () => { const el = $(id); const n = normTime(el.value); if (n) el.value = n; }));
function clearFieldErrs(){ document.querySelectorAll('.field-err').forEach(x => x.classList.remove('field-err')); }
['stopIn','timeIn','nameIn','codeIn','deptIn','companySel','workplaceSel','stop2In','time2In','stop3In','time3In'].forEach(id => $(id).addEventListener('input', e => e.target.classList.remove('field-err')));
['stopSel','stop2Sel','stop3Sel'].forEach(id => $(id).addEventListener('change', e => e.target.classList.remove('field-err')));
function syncCodeRow(){
  const prof = $('companySel').value === 'بروفيشنال';
  $('codeLbl').textContent = prof ? t('fWorkplace') : t('fCode');
  $('codeIn').classList.toggle('hidden', prof);
  $('workplaceSel').classList.toggle('hidden', !prof);
  if (prof) fillWorkplaceSel();
  $('codeIn').inputMode = 'numeric';
  $('codeIn').placeholder = '';
  $('codeIn').value = ''; $('codeIn').classList.remove('field-err');
  $('workplaceSel').classList.remove('field-err');
}
$('companySel').addEventListener('change', syncCodeRow);
$('codeIn').addEventListener('input', e => { const el = e.target; if ($('companySel').value === 'بروفيشنال') return; el.value = el.value.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0)).replace(/[^0-9]/g, ''); });
/* ---- تحقق شامل: كل الأخطاء مرة واحدة، وكل خطأ جنب حقله ---- */
function regMsgSlot(fieldId){
  if (fieldId === 'startShiftRow') return $('startShiftErr');
  if (fieldId === 'kindRow') return $('kindErr');
  const el = $(fieldId);
  if (!el) return null;
  const anchor = el.classList.contains('dd-field') ? el.closest('.dd') : el;
  if (!anchor || !anchor.parentNode) return null;
  let box = anchor.nextElementSibling;
  if (!box || !box.classList.contains('fld-msg') || box.dataset.for !== fieldId) {
    box = document.createElement('div');
    box.className = 'fld-msg';
    box.dataset.for = fieldId;
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }
  return box;
}
function regFieldErr(fieldId, msg){
  const el = $(fieldId);
  if (el) el.classList.add('field-err');
  const box = regMsgSlot(fieldId);
  if (box) { box.textContent = msg; box.classList.remove('hidden'); }
}
function clearRegErrs(){
  clearFieldErrs();
  document.querySelectorAll('#regFormCard .fld-msg[data-for]').forEach(x => x.remove());
  ['timeBad','time2Bad','time3Bad','kindErr','startShiftErr'].forEach(id => { const el = $(id); if (el) el.classList.add('hidden'); });
  const box = $('regErr'); if (box) { box.classList.add('hidden'); box.innerHTML = ''; }
}
function timeLooksOk(v){
  const x = String(v || '').replace(/[٠-٩۰-۹]/g, d => AR_D[d]).trim();
  if (!x) return false;
  if (normTime(x)) return true;
  return /^\d{1,2}$/.test(x);
}
function collectRegErrs(){
  const out = [];
  const add = (f, m) => out.push({ f: f, m: m });
  const l = curLine();
  const stopName = stopValue('stopSel','stopIn');
  const rawTime = $('timeIn').value.trim();
  const name = $('nameIn').value.trim();
  const company = $('companySel').value;
  const prof = company === 'بروفيشنال';
  const code = prof ? $('workplaceSel').value : $('codeIn').value.trim();
  const department = $('deptIn').value.trim();
  const flex = kind === 'flex';
  const stopFieldId = (stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn';
  const l2id = flex ? dd2.getId() : null;
  const l3id = flex ? dd3.getId() : null;
  const stop2 = flex ? stopValue('stop2Sel','stop2In') : '';
  const raw2 = flex ? $('time2In').value.trim() : '';
  const stop3 = flex ? stopValue('stop3Sel','stop3In') : '';
  const raw3 = flex ? $('time3In').value.trim() : '';
  if (!l) add('lineField', t('errLine'));
  if (!stopName) add(stopFieldId, t('errStop'));
  if (!rawTime) add('timeIn', t('errTime')); else if (!timeLooksOk(rawTime)) add('timeIn', t('errTimeBad'));
  if (!validTripleName(name)) add('nameIn', t('errNameTriple'));
  if (!company) add('companySel', t('errCompany'));
  if (!code) add(prof ? 'workplaceSel' : 'codeIn', prof ? t('errWorkplace') : t('errCode'));
  if (!department) add('deptIn', t('errDept'));
  if (!kind) add('kindRow', t('errKind'));
  if (flex) {
    const ss = (typeof window.__elsStartShift === 'function') ? window.__elsStartShift() : 0;
    if (!(ss === 1 || ss === 2 || ss === 3)) add('startShiftRow', t('errStartShift'));
    if (!l2id) add('line2Field', t('errLine2'));
    if (!stop2) add((stopPickerOn('stop2Sel') && $('stop2Sel').value !== OTHER) ? 'stop2Sel' : 'stop2In', t('errStop2'));
    if (!raw2) add('time2In', t('errTime2')); else if (!timeLooksOk(raw2)) add('time2In', t('errTimeBad'));
    if (!l3id) add('line3Field', t('errLine3'));
    if (!stop3) add((stopPickerOn('stop3Sel') && $('stop3Sel').value !== OTHER) ? 'stop3Sel' : 'stop3In', t('errStop3'));
    if (!raw3) add('time3In', t('errTime3')); else if (!timeLooksOk(raw3)) add('time3In', t('errTimeBad'));
  }
  return { errs: out, l: l, stopName: stopName, btime: normTime(rawTime) || rawTime, name: name, company: company, code: code, department: department, flex: flex, l2id: l2id, l3id: l3id, stop2: stop2, btime2: normTime(raw2) || raw2, stop3: stop3, btime3: normTime(raw3) || raw3, prof: prof };
}
$('kindFixed').onclick = () => { kind = 'fixed'; $('kindFixed').classList.add('on'); $('kindFlex').classList.remove('on'); $('flex2').classList.add('hidden'); clearRegErrs(); };
$('kindFlex').onclick = () => { kind = 'flex'; $('kindFlex').classList.add('on'); $('kindFixed').classList.remove('on'); $('flex2').classList.remove('hidden'); clearRegErrs(); };
$('regBtn').onclick = async () => {
  clearRegErrs();
  const v = collectRegErrs();
  if (v.errs.length) {
    v.errs.forEach(e => regFieldErr(e.f, e.m));
    const box = $('regErr');
    const head = v.errs.length === 1 ? t('errSumOne') : t('errSumTitle').replace('{n}', String(v.errs.length));
    box.innerHTML = '<div class="rs-t">' + esc(head) + '</div><ul>' + v.errs.map(e => '<li>' + esc(e.m) + '</li>').join('') + '</ul>';
    box.classList.remove('hidden');
    const first = $(v.errs[0].f);
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const l = v.l, stopName = v.stopName, btime = v.btime, name = v.name, code = v.code, company = v.company, department = v.department, flex = v.flex, l2id = v.l2id, l3id = v.l3id, stop2 = v.stop2, btime2 = v.btime2, stop3 = v.stop3, btime3 = v.btime3, prof = v.prof;
  const err = $('regErr');
  if (btime) $('timeIn').value = btime;
  if (btime2) $('time2In').value = btime2;
  if (btime3) $('time3In').value = btime3;
  $('regBtn').disabled = true;
  try {
    const j = await api('/api/public/register', { lineId: l.id, stopName, time: btime, name, code, company, department, kind, line2Id: l2id, stop2, time2: btime2, line3Id: l3id, stop3, time3: btime3 });
    $('doneInfo').innerHTML = `<div>${t('line')}: <b>${esc(j.line)}</b></div><div>${t('stop')}: <b>${esc(j.stop)}</b></div>` +
      (j.time ? `<div>${t('time')}: <b>${esc(j.time)}</b></div>` : '') +
      (j.time2 ? `<div>${t('shift2')}: <b>${esc(j.line2)} • ${esc(j.stop2)} • ${esc(String(j.time2))}</b></div>` : '') +
      (j.time3 ? `<div>${t('shift3')}: <b>${esc(j.line3)} • ${esc(j.stop3)} • ${esc(String(j.time3))}</b></div>` : '');
    if(window.__elsRememberCode) window.__elsRememberCode(code);
    if(window.__elsBadge) window.__elsBadge(kind==='flex'?'flex':'fixed');
    $('doneCard').classList.remove('hidden');
    $('regBtn').closest('.card').classList.add('hidden');
    $('nameIn').value = ''; $('codeIn').value = ''; $('deptIn').value = ''; $('stopIn').value = ''; $('timeIn').value = ''; $('stop2In').value = ''; $('time2In').value = ''; $('stop3In').value = ''; $('time3In').value = ''; $('workplaceSel').selectedIndex = 0; dd2.setId(null); dd3.setId(null); ['stopSel','stop2Sel','stop3Sel'].forEach(id => { const s = $(id); if (s && s.options.length) s.selectedIndex = 0; });
  } catch (e) {
    const code = e.payload && e.payload.error;
    err.textContent = e.status === 409 ? t('dup') + (e.payload.line || '')
      : code === 'name' ? t('errNameTriple')
      : code === 'code' ? t('errCode')
      : code === 'rate' ? t('errRate')
      : code === 'company' ? t('errCompany')
      : code === 'stop' ? t('errStop')
      : code === 'stopPick' ? t('errStopPick')
      : code === 'stopPick2' ? t('errStopPick')
      : code === 'stopPick3' ? t('errStopPick')
      : code === 'time' ? t('errTime')
      : code === 'department' ? t('errDept')
      : code === 'line' ? t('errLine')
      : code === 'line2' ? t('errLine2')
      : code === 'line3' ? t('errLine3')
      : code === 'stop2' ? t('errStop2')
      : code === 'time2' ? t('errTime2')
      : code === 'stop3' ? t('errStop3')
      : code === 'time3' ? t('errTime3')
      : t('fillAll');
    err.classList.remove('hidden');
    const fid = { name:'nameIn', code:'codeIn', company:'companySel', stop: ((stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn'), stopPick: ((stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn'), stopPick2: ((stopPickerOn('stop2Sel') && $('stop2Sel').value !== OTHER) ? 'stop2Sel' : 'stop2In'), stopPick3: ((stopPickerOn('stop3Sel') && $('stop3Sel').value !== OTHER) ? 'stop3Sel' : 'stop3In'), time:'timeIn', department:'deptIn', line:'lineField', line2:'line2Field', line3:'line3Field', stop2:'stop2In', time2:'time2In', stop3:'stop3In', time3:'time3In' }[code];
    if (fid) { const el = $(fid); el.classList.add('field-err'); regMsgSlot(fid); regFieldErr(fid, err.textContent); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  } finally { $('regBtn').disabled = false; }
};
$('againBtn').onclick = () => { $('doneCard').classList.add('hidden'); $('regBtn').closest('.card').classList.remove('hidden'); };
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------- views ---------- */
function show(v){
  $('regView').classList.toggle('hidden', v !== 'reg');
  $('loginView').classList.toggle('hidden', v !== 'login');
  $('adminView').classList.toggle('hidden', v !== 'admin');
  $('lineView').classList.toggle('hidden', v !== 'line');
  if (v === 'line') { if (window.LV_TH === undefined) window.LV_TH = document.documentElement.getAttribute('data-theme') || 'light'; document.documentElement.setAttribute('data-theme', 'dark'); }
  else if (window.LV_TH) { document.documentElement.setAttribute('data-theme', window.LV_TH); window.LV_TH = undefined; }
}
$('goLogin').onclick = () => show('login');
$('lvBack').onclick = () => show('admin');
$('backToReg').onclick = () => show('reg');

/* ---------- login ---------- */
/* ---- employee self-service: my registration / my stop ---- */
(function(){
  const head = $('selfHead'), body = $('selfBody');
  if (!head || !body) return;
  head.onclick = () => body.classList.toggle('hidden');
  const showErr = (msg) => { const e = $('selfErr'); if (!msg) { e.classList.add('hidden'); e.textContent=''; return; } e.textContent = msg; e.classList.remove('hidden'); };
  const row = (k, v) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><b>${k}:</b> ${v || '\u2014'}</div>`;
  let cur = null;
  let curQuery = '';
  function render(d){
    cur = d;
    const inList = d.stops.some(x => normQ(x) === normQ(d.stop));
    const sel = (inList ? '' : `<option value="" selected>${t('pickStop')}</option>`)
      + d.stops.map(x => `<option value="${esc(x)}"${inList && normQ(x) === normQ(d.stop) ? ' selected' : ''}>${esc(x)}</option>`).join('');
    $('selfRes').innerHTML = `<div class="card" style="margin-top:10px"><div class="line-head"><span class="nm">${esc(d.line)}</span> <span class="badge" style="margin-inline-start:6px">${t('line')}</span></div>`
      + (d.locked
        ? `<div class="mut" style="margin-top:6px;color:#e0a252">${t('selfLocked')}</div>`
        : `<label style="margin-top:4px">${t('selfPick')}</label><input id="selfStopInp" list="selfStopDL" autocomplete="off" placeholder="${esc(t('stopPh'))}"><datalist id="selfStopDL">${d.stops.map(x => `<option value="${esc(x)}"></option>`).join('')}</datalist><div class="mut hidden" id="selfStopNote" style="color:#e0a252;font-size:12px;margin-top:4px">${t('stopWarn')}</div>`
          + `<div style="margin-top:12px"><button class="btn" id="selfSaveBtn" style="width:100%">${t('selfSave')}</button></div>`)
      + row(t('colName'), esc(d.name)) + row(t('colCode'), esc(d.code))
      + row(t('selfCurrent'), esc(d.stop)) + row(t('colTime'), esc(d.time))
      + `<div class="ok-box hidden" id="selfOkBox" style="margin-top:10px"><div id="selfOkMsg"></div></div></div>`;
    const b = $('selfSaveBtn');
    if (b) b.onclick = save;
    const si = $('selfStopInp');
    if (si) si.oninput = () => { const v = si.value.trim(); $('selfStopNote').classList.toggle('hidden', !(d.stops.length && v.length >= 2 && !d.stops.some(x => normQ(x) === normQ(v)))); };
  }
  async function find(){
    showErr('');
    $('selfRes').innerHTML = '';
    const q = ($('selfQuery').value || '').trim();
    if (!q) { showErr(t('selfNeedOne')); return; }
    const isCode = /^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(q);
    const nameWords = q.split(/\s+/).filter(Boolean);
    if (!isCode && nameWords.length < 3) { showErr(t('errNameTriple')); return; }
    const body = isCode ? { code: q } : { name: q };
    curQuery = q;
    const btn = $('selfFindBtn'); btn.disabled = true;
    try {
      const r = await fetch('/api/public/my-line', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const d = await r.json();
      if (r.status === 429) { showErr(t('errRate')); return; }
      if (!d.found) { showErr(d.multi ? (d.code ? t('selfContactAdmin') : t('selfMultiName')) : t('selfNotFound')); return; }
      if (window.__elsRememberCode) window.__elsRememberCode(d.code);
      if (window.__elsBadge) window.__elsBadge(d.kind);
      render(d);
    } catch (e) { showErr(t('selfNotFound')); }
    finally { btn.disabled = false; }
  }
  async function save(){
    if (!cur) return;
    let stop = $('selfStopInp') ? $('selfStopInp').value.trim() : '';
    if (!stop || stop.length < 2) { showErr(t('pickStop')); return; }
    showErr('');
    const btn = $('selfSaveBtn'); btn.disabled = true; btn.textContent = t('selfSaving');
    try {
      const isCodeQ = /^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      const idBody = isCodeQ ? { code: curQuery } : { name: curQuery };
      idBody.stop = stop;
      const r = await fetch('/api/public/my-stop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(idBody) });
      const d = await r.json();
      if (r.status === 429) { showErr(t('errRate')); return; }
      if (!d.ok) { if (d.error === 'locked') { cur.locked = true; render(cur); showErr(t('selfLocked')); return; } showErr(t('selfNotFound')); return; }
      cur.stop = d.stop; cur.warn = d.official === false;
      const box = $('selfOkBox'); if (box) box.classList.remove('hidden');
      const msg = $('selfOkMsg'); if (msg) msg.textContent = d.unchanged ? t('selfSame') : t('selfSaved') + ' ' + d.stop;
      cur.locked = true;
      render(cur);
      const box2 = $('selfOkBox'); if (box2) box2.classList.remove('hidden');
      const msg2 = $('selfOkMsg'); if (msg2) msg2.textContent = (d.official === false ? t('selfSavedWarn') : t('selfSaved')) + ' ' + d.stop;
    } catch (e) { showErr(t('selfNotFound')); }
    finally { const b2 = $('selfSaveBtn'); if (b2) { b2.disabled = false; b2.textContent = t('selfSave'); } }
  }
  $('selfFindBtn').onclick = find;
  $('selfQuery').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); find(); } });
})();

$('loginBtn').onclick = async () => {
  $('loginErr').classList.add('hidden');
  try {
    const lr = await api('/api/login', { username: $('loginUser').value.trim(), password: $('loginPass').value, role: ($('loginRole') || {}).value || '' });
    document.body.classList.toggle('is-viewer', !!(lr && lr.role === 'viewer'));
    await bootAdmin();
  } catch (e) { $('loginErr').classList.remove('hidden'); }
};
$('loginPass').addEventListener('keydown', e => { if (e.key === 'Enter') $('loginBtn').click(); });
$('refreshBtn').onclick = async () => {
  const btn = $('refreshBtn'); if (btn.classList.contains('spin')) return;
  btn.classList.add('spin');
  try {
    if (!$('adminView').classList.contains('hidden')) await loadAdmin();
    else if (!$('regView').classList.contains('hidden')) await loadPublic();
  } catch (e) { if (e && e.status === 401) { ADMIN_DATA = null; show('login'); } }
  setTimeout(() => btn.classList.remove('spin'), 600);
};
$('logoutBtn').onclick = async () => { await api('/api/logout', {}); ADMIN_DATA = null; show('reg'); };
$('pwBtn').onclick = async () => {
  const msg = $('pwMsg');
  const show = (txt, ok) => { msg.textContent = txt; msg.style.color = ok ? '#4caf50' : '#e53935'; msg.classList.remove('hidden'); };
  const next = $('pwNew').value;
  if (next.length < 6) { show(t('pwShort'), false); return; }
  try {
    await api('/api/admin/password', { next });
    $('pwNew').value = '';
    show(t('pwDone'), true);
  } catch (e) { show(t('pwErr'), false); }
};


/* ---------- line details: 3D seat view ---------- */
Object.assign(I.ar, {
  lvDetails:'تفاصيل الخط', lvSeats:'مقاعد العربية', lvRegList:'المسجلين في الخط', lCar:'نوع العربية', lTrip:'الحالة', lTripNone:'—', lShared:'شركة مشتركة', lSharedYes:'أيوه — شركة مشتركة', lSharedNo:'لأ — خط عادي',
  lvStopW:'محطة', lvNoTime:'الميعاد مش مسجل', lvCapUnset:'السعة مش محددة',
  lvCapUnsetHint:'النسبة والزيادة مش بيتحسبوا لأن عدد كراسي العربية مش متسجل على الخط ده.',
  lvCapHint:'عدد كراسي العربية بيتسجل من الخانة اللي تحت.',
  lvCapSave:'حفظ السعة', lvCapEdit:'تعديل السعة', lvSeatW:'كرسي', lvRiderW:'راكب',
  lvEmptySeat:'مقعد فاضي', lvSeatedRider:'راكب مسجل', lvStandingW:'واقف',
  lvOver:'زيادة {n} عن السعة', lvPct:'{n}% من السعة', lvSecTitle:'راكبين الخط ده في ورديات تانية',
  lvScrollHint:'في مسجلين تانيين تحت، مرّر جوه القائمة',
  lvShift2:'وردية تانية', lvShift3:'وردية تالتة', lvPrimaryW:'أساسي', lvBack:'رجوع',
  lvNoRidersW:'لسه مفيش موظفين مسجلين في الخط ده', lvSaved:'اتحفظت السعة ✔', lvBadCap:'اكتب عدد كراسي صحيح',
  lvFirstSeats:'الرسم بيوضح أول {n} كرسي'
});
Object.assign(I.en, {
  lvDetails:'Line details', lvSeats:'Bus seats', lvRegList:'Registered on the line', lCar:'Vehicle type', lTrip:'Status', lTripNone:'—', lShared:'Shared company', lSharedYes:'Yes — shared company', lSharedNo:'No — normal line',
  lvStopW:'stops', lvNoTime:'No time set', lvCapUnset:'Capacity not set',
  lvCapUnsetHint:'This line has no seat count yet, so over-capacity cannot be worked out. Enter the seat count here and it is saved on the line; the seat view appears as soon as it is saved.',
  lvCapHint:'Enter the bus seat count to see the seats and any over-capacity.',
  lvCapSave:'Save capacity', lvCapEdit:'Edit capacity', lvSeatW:'seats', lvRiderW:'riders',
  lvEmptySeat:'Empty seat', lvSeatedRider:'Registered rider', lvStandingW:'standing',
  lvOver:'{n} over capacity', lvPct:'{n}% of capacity', lvSecTitle:'Riders using this line on other shifts',
  lvScrollHint:'More riders below, scroll inside the list',
  lvShift2:'Shift 2', lvShift3:'Shift 3', lvPrimaryW:'Primary', lvBack:'Back',
  lvNoRidersW:'No employees registered on this line yet', lvSaved:'Capacity saved ✔', lvBadCap:'Enter a valid seat count',
  lvFirstSeats:'The drawing shows the first {n} seats'
});

let LV_ID = null;
function lvLine(id){ const L = (ADMIN_DATA && ADMIN_DATA.lines) || []; for (let i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
function lvAll(){ const out = []; ((ADMIN_DATA && ADMIN_DATA.lines) || []).forEach(l => (l.riders || []).forEach(r => out.push(r))); return out; }
function lvHHMM(v){ const m = String(v == null ? '' : v).match(/^(\d{1,2}):(\d{2})/); return m ? (('0' + m[1]).slice(-2) + ':' + m[2]) : ''; }
function lvRep(k, n){ return String(t(k)).replace('{n}', n); }

function lvPerson(px, py, sc){
  return '<g transform="translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ') scale(' + sc.toFixed(3) + ')">' +
    '<ellipse cx="0" cy="2" rx="24" ry="8" fill="rgba(0,0,0,.5)"/>' +
    '<path d="M-19,3 C-19,-21 -12,-32 0,-32 C12,-32 19,-21 19,3 Z" fill="url(#lvBody)" stroke="rgba(195,220,255,.5)" stroke-width="1"/>' +
    '<circle cx="0" cy="-43" r="13" fill="url(#lvHead)"/>' +
    '<circle cx="-4.2" cy="-47" r="3.8" fill="rgba(255,255,255,.85)"/></g>';
}

function lvScene(cap, seatIds, standIds){
  const filled = (seatIds || []).length, over = (standIds || []).length;
  const W = 1000, H = 620, HOR = 208, F = 1180;
  const HW = 1.25, CEIL = 2.05, PITCH = 0.95, SWID = 0.42, SDEEP = 0.44, SH = 0.45, BHT = 0.86, HRT = 0.98;
  const MAXDRAW = 60, MAXSTAND = 10;
  const rows = Math.max(1, Math.ceil(Math.min(cap, MAXDRAW) / 4));
  const camX = 0.30, camY = (rows - 1) * PITCH + 2.70, camZ = 1.56;
  const yFront = -0.95, yBack = camY - 0.55;
  const seatX = [-1.00, -0.53, 0.53, 1.00];
  const items = [];
  const fY = (x0, x1, y, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  const fZ = (x0, x1, y0, y1, z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
  const fX = (x, y0, y1, z0, z1) => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]];
  const depthOf = p => camY - p[1];
  function add(pts, fill, stroke, sw, bias, dash, attrs){
    let d = 0;
    for (let i = 0; i < pts.length; i++) { const dd = depthOf(pts[i]); if (dd < 0.35) return; d += dd; }
    items.push({ kind: 'p', pts: pts, fill: fill, stroke: stroke, sw: sw || 1, dash: dash || '', attrs: attrs || '', depth: d / pts.length - (bias || 0) });
  }
  function dot(c, r, fill, stroke, sw, bias, attrs){
    const d = depthOf(c); if (d < 0.35) return;
    items.push({ kind: 'c', c: c, r: r, fill: fill, stroke: stroke, sw: sw || 1, attrs: attrs || '', depth: d - (bias || 0) });
  }

  /* ---- shell: floor / ceiling / walls / windows, split per row ---- */
  const edges = [];
  for (let i = 0; i <= rows + 2; i++) edges.push(i * PITCH - 0.80);
  edges.push(yBack);
  for (let i = 0; i < edges.length - 1; i++) {
    const a = Math.max(edges[i], yFront), b = Math.min(edges[i + 1], yBack);
    if (b - a < 0.02) continue;
    add(fZ(-HW, HW, a, b, 0), 'url(#lvFloor)', 'none', 0);
    add(fZ(-0.32, 0.32, a, b, 0.004), 'rgba(96,146,236,.17)', 'none', 0);
    add(fZ(-0.10, 0.10, a, b, 0.006), 'rgba(150,190,255,.10)', 'none', 0);
    add(fZ(-HW, HW, a, b, CEIL), 'url(#lvCeil)', 'none', 0);
    add(fX(-HW, a, b, 0, CEIL), 'url(#lvWallL)', 'rgba(120,160,240,.16)', 1);
    add(fX(HW, a, b, 0, CEIL), 'url(#lvWallR)', 'rgba(120,160,240,.16)', 1);
    if (i < rows + 1) {
      add(fX(-HW + 0.012, a + 0.20, b - 0.20, 0.98, 1.70), 'url(#lvGlassL)', 'rgba(150,190,255,.38)', 1.2, -0.02);
      add(fX(HW - 0.012, a + 0.20, b - 0.20, 0.98, 1.70), 'url(#lvGlassR)', 'rgba(150,190,255,.38)', 1.2, -0.02);
      add(fX(-HW + 0.010, a + 0.20, b - 0.20, 1.24, 1.42), 'rgba(150,196,246,.34)', 'none', 0, -0.03);
      add(fX(HW - 0.010, a + 0.20, b - 0.20, 1.24, 1.42), 'rgba(150,196,246,.34)', 'none', 0, -0.03);
      add(fX(-HW + 0.008, a + 0.20, b - 0.20, 0.955, 0.995), 'rgba(190,214,250,.30)', 'none', 0, -0.035);
      add(fX(HW - 0.008, a + 0.20, b - 0.20, 0.955, 0.995), 'rgba(190,214,250,.30)', 'none', 0, -0.035);
      add(fX(-HW + 0.008, a + 0.20, b - 0.20, 1.685, 1.715), 'rgba(190,214,250,.26)', 'none', 0, -0.035);
      add(fX(HW - 0.008, a + 0.20, b - 0.20, 1.685, 1.715), 'rgba(190,214,250,.26)', 'none', 0, -0.035);
    }
  }
  add(fZ(-0.46, -0.24, yFront, yBack, CEIL - 0.020), 'rgba(255,206,140,.13)', 'none', 0, -0.5);
  add(fZ(0.24, 0.46, yFront, yBack, CEIL - 0.020), 'rgba(255,206,140,.13)', 'none', 0, -0.5);
  add(fZ(-0.40, -0.30, yFront, yBack, CEIL - 0.022), 'rgba(255,222,166,.42)', 'none', 0, -0.5);
  add(fZ(0.30, 0.40, yFront, yBack, CEIL - 0.022), 'rgba(255,222,166,.42)', 'none', 0, -0.5);

  /* ---- front: windshield, driver ---- */
  add(fY(-HW, HW, yFront, 0.06, 1.02), 'url(#lvWindLow)', 'none', 0);
  add(fY(-HW, HW, yFront, 1.02, CEIL - 0.06), 'url(#lvWindSky)', 'rgba(170,205,255,.45)', 1.8);
  add(fY(-HW, HW, yFront - 0.002, 1.02, 1.34), 'url(#lvWindRoad)', 'none', 0, -0.01);
  add(fY(-HW, HW, yFront - 0.004, 1.335, 1.345), 'rgba(214,234,255,.5)', 'none', 0, -0.02);
  add(fY(-HW, HW, yFront - 0.006, CEIL - 0.20, CEIL - 0.06), 'rgba(9,15,26,.92)', 'none', 0, -0.03);
  add(fX(-0.98, yFront - 0.006, yFront - 0.004, 1.02, CEIL - 0.06), 'rgba(8,13,24,.9)', 'none', 0, -0.05);
  add(fX(0.98, yFront - 0.006, yFront - 0.004, 1.02, CEIL - 0.06), 'rgba(8,13,24,.9)', 'none', 0, -0.05);
  add(fY(-1.04, -0.44, yFront + 0.82, 0.52, 1.02), 'url(#lvBody)', 'rgba(190,215,255,.32)', 1, 0.25);
  dot([-0.74, yFront + 0.80, 1.16], 0.11, 'url(#lvHead)', 'none', 0, 0.3);
  dot([-0.74, yFront + 0.62, 0.98], 0.18, 'none', 'rgba(200,222,255,.55)', 2.4, 0.35);

  /* ---- seats + riders ---- */
  const total = Math.min(cap, MAXDRAW);
  let idx = 0;
  for (let rr = 0; rr < rows; rr++) {
    const r = rr;
    const yb = r * PITCH, rear = yb + SDEEP, front = yb + 0.04;
    for (let c = 0; c < 4; c++) {
      if (r * 4 + c >= total) continue;
      const cx = seatX[c], on = idx < filled;
      const rid = on ? seatIds[idx] : -1;
      const RA = rid >= 0 ? ' data-ri="' + rid + '"' : '';
      const vx = (((idx * 37) % 11) - 5) / 220, vz = (((idx * 53) % 7) - 3) / 95, vr = 0.089 + ((idx * 29) % 5) / 520;
      idx++;
      const sFill = on ? 'url(#lvSeatB)' : 'url(#lvSeatE)';
      const sEdge = on ? 'rgba(150,190,255,.34)' : 'rgba(140,180,255,.30)';
      /* cushion + its front lip */
      add(fZ(cx - SWID / 2, cx + SWID / 2, front, rear, SH), on ? 'url(#lvSeatC)' : 'rgba(40,58,92,.95)', on ? 'rgba(150,190,255,.28)' : 'rgba(150,195,255,.42)', on ? 1 : 1.4, 0, on ? '' : '7 5');
      add(fY(cx - SWID / 2, cx + SWID / 2, front, SH - 0.10, SH), 'rgba(52,84,140,.65)', 'none', 0, 0.01);
      /* backrest box: rear face, top, two sides */
      add(fY(cx - SWID / 2, cx + SWID / 2, rear, SH, BHT), sFill, sEdge, 1.1, 0.02, on ? '' : '6 5', RA);
      add(fZ(cx - SWID / 2, cx + SWID / 2, rear - 0.09, rear, BHT), 'rgba(176,208,255,.42)', 'none', 0, 0.03);
      add(fX(cx - SWID / 2, rear - 0.09, rear, SH, BHT), 'rgba(24,38,64,.95)', sEdge, 0.8, 0.04);
      add(fX(cx + SWID / 2, rear - 0.09, rear, SH, BHT), 'rgba(30,46,76,.95)', sEdge, 0.8, 0.04);
      /* headrest */
      add(fY(cx - 0.13, cx + 0.13, rear, BHT, HRT), sFill, sEdge, 1, 0.05);
      add(fZ(cx - 0.13, cx + 0.13, rear - 0.08, rear, HRT), 'rgba(186,214,255,.5)', 'none', 0, 0.06);
      if (on) {
        add([[cx - 0.215 + vx, rear - 0.15, 0.80], [cx + 0.215 + vx, rear - 0.15, 0.80], [cx + 0.180 + vx, rear - 0.15, 1.170], [cx + 0.105 + vx, rear - 0.15, 1.245], [cx - 0.105 + vx, rear - 0.15, 1.245], [cx - 0.180 + vx, rear - 0.15, 1.170]], 'url(#lvShirt)', 'rgba(150,190,255,.28)', 0.9, -0.06, '', RA);
        add([[cx - 0.070 + vx, rear - 0.15, 1.225], [cx + 0.070 + vx, rear - 0.15, 1.225], [cx + 0.060 + vx, rear - 0.15, 1.315], [cx - 0.060 + vx, rear - 0.15, 1.315]], 'rgba(52,84,140,.9)', 'none', 0, -0.05);
        dot([cx + vx, rear - 0.15, 1.412 + vz], vr, 'url(#lvHead)', 'rgba(255,255,255,.16)', 0.5, 0.24, RA);
      } else {
        add(fY(cx - 0.13, cx + 0.13, rear - 0.02, SH + 0.02, SH + 0.08), 'rgba(120,160,240,.20)', 'none', 0, 0.1);
      }
    }
  }
  /* ---- standing riders when over capacity ---- */
  for (let k = 0; k < Math.min(over, MAXSTAND); k++) {
    const sy = Math.max(yFront + 0.9, yBack - 1.95 - k * 0.50);
    const sx = (k % 2 ? 0.13 : -0.13);
    add(fZ(sx - 0.21, sx + 0.21, sy - 0.15, sy + 0.15, 0.006), 'rgba(226,36,63,.34)', 'none', 0, 0.3);
    const sid = standIds && standIds[k] !== undefined ? standIds[k] : -1;
    const SA = sid >= 0 ? ' data-ri="' + sid + '"' : '';
    add(fY(sx - 0.185, sx + 0.185, sy, 0.70, 1.36), 'url(#lvShirt)', 'rgba(226,130,150,.45)', 1, 0.12, '', SA);
    dot([sx, sy, 1.50], 0.105, 'url(#lvHead)', 'rgba(226,130,150,.4)', 0.8, 0.16, SA);
  }

  items.sort((a, b) => b.depth - a.depth);
  const f1 = n => n.toFixed(1);
  const pr = p => { const d = camY - p[1]; return [W / 2 + F * (p[0] - camX) / d, HOR + F * (camZ - p[2]) / d]; };
  let s = '<svg class="lv-scene" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img">';
  s += '<defs>' +
    '<linearGradient id="lvFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1428"/><stop offset="1" stop-color="#17253f"/></linearGradient>' +
    '<linearGradient id="lvCeil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1b31"/><stop offset="1" stop-color="#1c2a44"/></linearGradient>' +
    '<linearGradient id="lvWallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f1a30"/><stop offset="1" stop-color="#1a2a46"/></linearGradient>' +
    '<linearGradient id="lvWallR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0f1a30"/><stop offset="1" stop-color="#1a2a46"/></linearGradient>' +
    '<linearGradient id="lvGlassL" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stop-color="#31507f"/><stop offset="0.6" stop-color="#1b2f52"/><stop offset="1" stop-color="#27405f"/></linearGradient>' +
    '<linearGradient id="lvGlassR" x1="1" y1="0" x2="0" y2="0.4"><stop offset="0" stop-color="#31507f"/><stop offset="0.6" stop-color="#1b2f52"/><stop offset="1" stop-color="#27405f"/></linearGradient>' +
    '<linearGradient id="lvWind" x1="0" y1="0" x2="0.15" y2="1"><stop offset="0" stop-color="#3c5c88"/><stop offset="0.45" stop-color="#24405f"/><stop offset="1" stop-color="#17263f"/></linearGradient>' +
    '<linearGradient id="lvWindSky" x1="0" y1="0" x2="0.08" y2="1"><stop offset="0" stop-color="#24405f"/><stop offset="0.45" stop-color="#3a5f88"/><stop offset="0.80" stop-color="#5b83ab"/><stop offset="1" stop-color="#6d93b6"/></linearGradient>' +
    '<linearGradient id="lvWindRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26313d"/><stop offset="0.5" stop-color="#1a222c"/><stop offset="1" stop-color="#10161f"/></linearGradient>' +
    '<linearGradient id="lvWindLow" x1="0" y1="0" x2="0.1" y2="1"><stop offset="0" stop-color="#1a2c46"/><stop offset="1" stop-color="#0c1524"/></linearGradient>' +
    '<linearGradient id="lvShirt" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stop-color="#40679f"/><stop offset="0.5" stop-color="#24405f"/><stop offset="1" stop-color="#16263f"/></linearGradient>' +
    '<linearGradient id="lvBody" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#93b4ff"/><stop offset="0.45" stop-color="#3f6ce4"/><stop offset="1" stop-color="#1b3480"/></linearGradient>' +
    '<linearGradient id="lvSeatB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a5a8e"/><stop offset="1" stop-color="#1e2f4e"/></linearGradient>' +
    '<linearGradient id="lvSeatC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#44639a"/><stop offset="1" stop-color="#24334f"/></linearGradient>' +
    '<linearGradient id="lvSeatE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a5c"/><stop offset="1" stop-color="#1a2540"/></linearGradient>' +
    '<radialGradient id="lvHead" cx="0.36" cy="0.28" r="0.82"><stop offset="0" stop-color="#fff6ec"/><stop offset="0.55" stop-color="#eccfb4"/><stop offset="1" stop-color="#bd9a78"/></radialGradient>' +
    '<radialGradient id="lvVig" cx="0.5" cy="0.5" r="0.78"><stop offset="0.42" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></radialGradient>' +
    '</defs>';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0a1324" pointer-events="none"/>';
  items.forEach(it => {
    if (it.kind === 'c') {
      const p = pr(it.c), d = camY - it.c[1], r = Math.max(1.2, Math.min(34, F * it.r / d));
      s += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + f1(r) + '" fill="' + it.fill + '"' + (it.stroke !== 'none' ? ' stroke="' + it.stroke + '" stroke-width="' + it.sw + '"' : '') + (it.attrs || '') + '/>';
    } else {
      const pts = it.pts.map(pr);
      s += '<polygon points="' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ') + '" fill="' + it.fill + '"' + (it.stroke && it.stroke !== 'none' ? ' stroke="' + it.stroke + '" stroke-width="' + it.sw + '" stroke-linejoin="round"' : '') + (it.dash ? ' stroke-dasharray="' + it.dash + '"' : '') + (it.attrs || '') + '/>';
    }
  });
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="url(#lvVig)" pointer-events="none"/>';
  s += '</svg>';
  return { svg: s, drawn: total, rows: rows };
}
function lvRowHtml(r, shift, ri){
  const nm = String(r.name || '');
  const ini = nm.trim().charAt(0) || '•';
  const stop = shift === 2 ? (r.stop2 || '') : shift === 3 ? (r.stop3 || '') : (r.stop || '');
  const tm = shift === 2 ? lvHHMM(r.time2) : shift === 3 ? lvHHMM(r.time3) : lvHHMM(r.time);
  const chip = shift ? '<span class="lv-chip ' + (shift === 2 ? 's2' : 's3') + '">' + esc(t(shift === 2 ? 'lvShift2' : 'lvShift3')) + '</span>' : '';
  return '<div class="lv-r" data-ri="' + (ri === undefined ? -1 : ri) + '" data-sh="' + (shift || 0) + '"><div class="lv-av">' + esc(ini) + '</div>' +
    '<div class="lv-nm">' + esc(nm) + (r.code ? '<span>#' + esc(r.code) + '</span>' : '') + '</div>' +
    '<div class="lv-st">' + (stop ? esc(stop) : '—') + (chip ? ' ' + chip : '') + '</div>' +
    '<div class="lv-tm">' + (tm || '—') + '</div></div>';
}

let LV_RIDERS = [], LV_SEL = -1;
function lvMark(i){
  const all = document.querySelectorAll('#lvScene .lv-hi');
  for (let k = 0; k < all.length; k++) all[k].classList.remove('lv-hi');
  if (i < 0) return;
  const els = document.querySelectorAll('#lvScene [data-ri="' + i + '"]');
  for (let k = 0; k < els.length; k++) els[k].classList.add('lv-hi');
}
function lvPopClose(){ const c = document.getElementById('lvPop'); if (c) c.parentNode.removeChild(c); }
function lvSelect(i){
  LV_SEL = i;
  lvMark(i);
  const rows = document.querySelectorAll('#lvRiders .lv-r.sel');
  for (let k = 0; k < rows.length; k++) rows[k].classList.remove('sel');
  const row = document.querySelector('#lvRiders .lv-r[data-ri="' + i + '"]');
  if (row) row.classList.add('sel');
  const r = LV_RIDERS[i];
  const host = document.getElementById('lvScene');
  if (!r || !host) { lvPopClose(); return; }
  const card0 = host.closest('.lv-card') || host.parentNode;
  let card = document.getElementById('lvPop');
  if (!card) { card = document.createElement('div'); card.id = 'lvPop'; card.className = 'lv-pop'; }
  if (card.parentNode !== card0) card0.insertBefore(card, host.nextSibling);
  const cap = +(lvLine(LV_ID) || {}).capacity || 0;
  const standing = cap > 0 && i >= cap;
  card.innerHTML = '<b>' + esc(String(r.name || '')) + '</b>' +
    '<div class="k">#' + esc(String(r.code || '—')) + '</div>' +
    '<div><span class="k">' + esc(t('lvStopW')) + ':</span> ' + esc(String(r.stop || '—')) + '</div>' +
    '<div><span class="k">' + esc(t('time')) + ':</span> ' + (lvHHMM(r.time) || '—') + '</div>' +
    (standing ? '<div class="st">' + esc(t('lvStandingW')) + '</div>' : '');
}
function lvBindScene(riders){
  const host = document.getElementById('lvScene');
  if (!host) return;
  lvPopClose();
  host.onclick = ev => {
    const tgt = ev.target.closest ? ev.target.closest('[data-ri]') : null;
    if (!tgt) { LV_SEL = -1; lvMark(-1); lvPopClose(); return; }
    lvSelect(+tgt.getAttribute('data-ri'));
  };
  host.onmouseover = ev => {
    const tgt = ev.target.closest ? ev.target.closest('[data-ri]') : null;
    if (tgt) lvMark(+tgt.getAttribute('data-ri'));
  };
  host.onmouseleave = () => lvMark(LV_SEL);
  const box = document.getElementById('lvRiders');
  if (!box) return;
  box.onmouseover = ev => {
    const row = ev.target.closest ? ev.target.closest('.lv-r') : null;
    if (!row) return;
    const ri = +row.getAttribute('data-ri');
    if (ri >= 0) lvMark(ri);
  };
  box.onmouseleave = () => lvMark(LV_SEL);
  box.onclick = ev => {
    const row = ev.target.closest ? ev.target.closest('.lv-r') : null;
    if (!row) return;
    const ri = +row.getAttribute('data-ri');
    if (ri >= 0) lvSelect(ri);
  };
}

function renderLineView(){
  const l = lvLine(LV_ID);
  if (!l) { show('admin'); return; }
  const cap = +l.capacity || 0;
  const riders = (l.riders || []).slice();
  const all = lvAll();
  const s2 = all.filter(r => r.line2Id === l.id);
  const s3 = all.filter(r => r.line3Id === l.id);
  const stOf = (r, sh) => String((sh === 2 ? r.stop2 : sh === 3 ? r.stop3 : r.stop) || '').trim();
  const byStop = (a, b, sh) => {
    const x = stOf(a, sh), y = stOf(b, sh);
    if (!x !== !y) return x ? -1 : 1;
    const c = x.localeCompare(y, 'ar');
    return c !== 0 ? c : String(a.name || '').localeCompare(String(b.name || ''), 'ar');
  };
  riders.sort((a, b) => byStop(a, b, 0));
  s2.sort((a, b) => byStop(a, b, 2));
  s3.sort((a, b) => byStop(a, b, 3));
  const stopsN = (l.officialStops && l.officialStops.length) ? l.officialStops.length : (l.stops || []).length;
  const time = lvHHMM(l.time);
  $('lvName').textContent = l.name;
  const _lv = lvLine(LV_ID) || {};
  $('lvSub').textContent = stopsN + ' ' + t('lvStopW') + ' · ' + (time ? t('time') + ' ' + time : t('lvNoTime'))
    + (_lv.carType ? ' · ' + _lv.carType : '') + (_lv.tripStatus ? ' · ' + _lv.tripStatus : '');
  const st = $('lvStatus');
  st.textContent = l.active ? t('active') : t('suspended');
  st.className = 'badge ' + (l.active ? 'on' : 'off');
  $('lvExport').setAttribute('href', '/api/admin/export.xlsx?line=' + encodeURIComponent(l.id));
  $('lvPrint').setAttribute('href', '/api/admin/line/sheet?id=' + encodeURIComponent(l.id));
  const over = cap > 0 ? Math.max(0, riders.length - cap) : 0;
  const head = $('lvCapHead');
  if (cap > 0) {
    head.className = 'lv-cap' + (over > 0 ? ' over' : '');
    head.innerHTML = '<b>' + riders.length + '</b><span>/ ' + cap + ' ' + esc(t('lvRiderW')) + '</span>' + (over > 0 ? '<span class="lv-warn">' + esc(lvRep('lvOver', over)) + '</span>' : '');
  } else {
    head.className = 'lv-cap';
    head.innerHTML = '<b>' + riders.length + '</b><span>' + esc(t('lvRiderW')) + '</span>';
  }
  $('lvChips').innerHTML = '<span class="lv-chip"><b>' + riders.length + '</b> ' + esc(t('lvPrimaryW')) + '</span>' +
    '<span class="lv-chip s2"><b>' + s2.length + '</b> ' + esc(t('lvShift2')) + '</span>' +
    '<span class="lv-chip s3"><b>' + s3.length + '</b> ' + esc(t('lvShift3')) + '</span>';
  const sceneBox = $('lvScene');
  const seated = riders.length;
  const drawN = cap > 0 ? Math.max(cap, seated) : seated;
  if (drawN > 0) {
    const seatIds = riders.map((r, i) => i);
    LV_RIDERS = riders;
    const out = lvScene(drawN, seatIds, []);
    sceneBox.innerHTML = out.svg;
    lvBindScene(riders);
    let leg = '<span class="lv-lg1"><i></i>' + esc(t('lvSeatedRider')) + '</span>';
    if (drawN > seated) leg += '<span class="lv-lg2"><i></i>' + esc(t('lvEmptySeat')) + ' ' + (drawN - seated) + '</span>';
    if (over > 0) leg += '<span class="lv-lg3"><i></i>' + esc(lvRep('lvOver', over)) + '</span>';
    if (cap > 0) leg += '<span>' + esc(lvRep('lvPct', Math.round(riders.length * 100 / cap))) + '</span>';
    if (drawN > 60) leg += '<span>' + esc(lvRep('lvFirstSeats', 60)) + '</span>';
    $('lvLegend').innerHTML = leg;
  } else {
    sceneBox.innerHTML = '<div class="lv-empty">' + esc(t('lvNoRidersW')) + '</div>';
    $('lvLegend').innerHTML = '';
  }
  $('lvCapBox').innerHTML = '<input id="lvCapIn" inputmode="numeric" autocomplete="off" placeholder="' + esc(t('lvSeatW')) + '" value="' + (cap || '') + '">' +
    '<button class="btn small" id="lvCapSave" type="button">' + esc(t('lvCapSave')) + '</button>' +
    '<span class="mut" id="lvCapMsg" style="font-size:11.5px"></span>';
  $('lvCapSave').onclick = async () => {
    let v = ($('lvCapIn').value || '').replace(/[^0-9]/g, '');
    if (v === '0') v = '';
    const msg = $('lvCapMsg');
    if (v && (+v < 1 || +v > 500)) { msg.textContent = t('lvBadCap'); msg.style.color = '#e66'; return; }
    try {
      await api('/api/admin/line/update', { id: l.id, capacity: v || '0' });
      await loadAdmin();
      renderLineView();
      const m2 = $('lvCapMsg');
      if (m2) { m2.textContent = t('lvSaved'); m2.style.color = '#4caf50'; }
    } catch (e) { msg.textContent = t('pwErr'); msg.style.color = '#e66'; }
  };
  const note = $('lvNote');
  if (cap > 0) { note.className = 'lv-note hidden'; note.innerHTML = ''; }
  else { note.className = 'lv-note'; note.innerHTML = '<b>' + esc(t('lvCapUnset')) + '</b> — ' + esc(t('lvCapUnsetHint')); }
  const box = $('lvRiders');
  if (!riders.length && !s2.length && !s3.length) { box.innerHTML = '<div class="lv-empty">' + esc(t('lvNoRidersW')) + '</div>'; return; }
  let html = '';
  riders.forEach((r, i) => { html += lvRowHtml(r, 0, i); });
  if (s2.length || s3.length) {
    html += '<div class="lv-sec"><h4>' + esc(t('lvSecTitle')) + '</h4>';
    s2.forEach(r => { html += lvRowHtml(r, 2, -1); });
    s3.forEach(r => { html += lvRowHtml(r, 3, -1); });
    html += '</div>';
  }
  box.innerHTML = html;
  setTimeout(() => {
    const more = $('lvMore');
    if (!more) return;
    const can = box.scrollHeight > box.clientHeight + 6;
    more.classList.toggle('hidden', !can);
    more.textContent = can ? t('lvScrollHint') : '';
    box.classList.toggle('has-more', can);
  }, 0);
}

function openLine(id){
  LV_ID = id;
  renderLineView();
  show('line');
  window.scrollTo(0, 0);
}

/* ---------- admin ---------- */
let ADMIN_DATA = null;
let MM_DATA = null;
async function loadMismatch(){
  try { MM_DATA = await api('/api/admin/stops/mismatch'); } catch (e) { MM_DATA = null; }
  const badge = $('mmCount');
  if (!badge) return;
  if (MM_DATA && MM_DATA.count) { badge.textContent = MM_DATA.count; badge.classList.remove('hidden'); }
  else { badge.textContent = ''; badge.classList.add('hidden'); }
}
function renderMismatch(){
  const box = $('mmList');
  if (!box) return;
  const rows = (MM_DATA && MM_DATA.rows) || [];
  if (!rows.length) { box.innerHTML = '<div class="mut">' + esc(t('mmEmpty')) + '</div>'; return; }
  box.innerHTML = '';
  rows.forEach(r => {
    const d = document.createElement('div');
    d.className = 'mrow';
    d.style.marginBottom = '8px';
    d.innerHTML = '<div class="t1">' + esc(r.name) + ' <span class="mut">' + (r.code ? '• ' + esc(r.code) : '') + '</span></div>' +
      '<div class="t2">' + esc(r.line) + '<br>' + esc(t('stop')) + ': <b>' + esc(r.stop || '—') + '</b></div>' +
      '<div style="margin-top:6px"><button class="btn small ghost" data-edit="' + esc(r.id) + '">' + esc(t('edit')) + '</button></div>';
    box.appendChild(d);
  });
  box.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => {
    const rid = b.dataset.edit;
    let found = null;
    (ADMIN_DATA.lines || []).forEach(l => l.riders.forEach(rr => { if (rr.id === rid) found = rr; }));
    if (found) { $('mmModal').classList.add('hidden'); openEdit(found); }
  });
}
async function bootAdmin(){ show('admin'); await loadAdmin(); }
async function loadAdmin(){
  ADMIN_DATA = await api('/api/admin/lines');
  renderAdmin();
  renderCompanies();
  renderEmpSearch();
  await loadMismatch();
}
function renderCompanies(){
  const list = (ADMIN_DATA && ADMIN_DATA.companies) || [];
  $('compCount').textContent = list.length;
  const box = $('compChips'); box.innerHTML = '';
  list.forEach(c => {
    const chip = document.createElement('span');
    chip.className = 'st';
    chip.innerHTML = `${esc(c)} <b style="cursor:pointer;color:#d33" data-comdel="${esc(c)}">✕</b>`;
    box.appendChild(chip);
  });
  box.querySelectorAll('[data-comdel]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmCompDel'))) return;
    await api('/api/admin/companies', { remove: b.dataset.comdel });
    await loadAdmin();
  });
}
$('compHead').onclick = () => $('compBody').classList.toggle('hidden');
$('compAddBtn').onclick = async () => {
  const v = $('compNew').value.trim();
  if (v.length < 2) return;
  await api('/api/admin/companies', { add: v });
  $('compNew').value = '';
  await loadAdmin();
};
function normQ(s){
  return String(s || '').toLowerCase()
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0))
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
}
function empHits(){
  const q = ($('empSearch').value || '').trim();
  const nq = normQ(q);
  const hits = [];
  if (nq) ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (normQ(r.name).includes(nq) || (r.code && normQ(r.code).includes(nq))) hits.push({ r, l }); }));
  return { nq, hits };
}
function empFullCard(h){
  const r = h.r, l = h.l;
  const row = (k, v) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><b>${k}:</b> ${v || '\u2014'}</div>`;
  const shifts = r.kind === 'flex' ? row(t('shift2'), `${esc(r.line2)} \u2022 ${esc(r.stop2)} \u2022 ${esc(r.time2)}`) + row(t('shift3'), `${esc(r.line3)} \u2022 ${esc(r.stop3)} \u2022 ${esc(r.time3)}`) : '';
  const when = r.createdAt ? new Date(r.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long' }) : '';
  return `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${esc(r.name)}</span></div>`
    + row(t('colCode'), esc(r.code))
    + row(t('colCompany'), esc(r.company))
    + row(t('colDept'), esc(r.department))
    + row(t('line'), esc(l.name))
    + row(t('colStop'), esc(r.stop) + (r.stop ? ' <a class="btn small ghost" style="margin-inline-start:6px" target="_blank" rel="noopener" href="' + gmapsUrl(r.stop, normQ(r.stop)) + '">' + t('mapGm') + '</a>' : '') + (r.selfLocked ? ' <span class="badge" style="margin-inline-start:6px">' + t('lockedBadge') + '</span>' : ''))
    + row(t('colTime'), esc(r.time))
    + row(t('colKind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'))
    + shifts
    + row(t('regAt'), when)
    + (r.selfLocked ? `<div style="margin-top:10px"><button class="btn small ghost" data-unlock="${r.id}">${t('unlockBtn')}</button></div>` : '')
    + `<div style="display:flex;gap:6px;margin-top:10px"><button class="btn small" data-edit="${r.id}">${t('edit')}</button><button class="btn small danger" data-del="${r.id}">${t('del')}</button></div></div>`;
}
function wireEmpButtons(sr, hits){
  sr.querySelectorAll('[data-unlock]').forEach(b => b.onclick = async () => { await api('/api/admin/rider/unlock', { id: b.dataset.unlock }); await loadAdmin(); renderEmpCard(); });
  sr.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('confirmDel'))) return; await api('/api/admin/rider/delete', { id: b.dataset.del }); $('empSearch').value = ''; await loadAdmin(); });
  sr.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const h = hits.find(x => x.r.id === b.dataset.edit); if (h) openEdit(h.r); });
}
let GEO = {};
function gmapsUrl(name, key){
  const g = key && GEO[key];
  const q = g && g.found && !g.auto ? g.lat + ',' + g.lon : name + ' \u0645\u0635\u0631';
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
}
function stopCard(nq, exact){
  if (!nq) return '';
  const groups = {};
  const add = (stop, r, line, time) => {
    const k = normQ(stop || ''); if (!k || (exact ? k !== nq : !k.includes(nq))) return;
    const g = groups[k] = groups[k] || { names: {}, lines: {} };
    g.names[stop] = (g.names[stop] || 0) + 1;
    const lg = g.lines[line] = g.lines[line] || { n: 0, riders: [] };
    lg.n++; lg.riders.push({ id: r.id, txt: r.name + (time ? ' (' + time + ')' : '') });
  };
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => {
    add(r.stop, r, l.name, r.time);
    if (r.kind === 'flex') { add(r.stop2, r, r.line2 || l.name, r.time2); add(r.stop3, r, r.line3 || l.name, r.time3); }
  }));
  const keys = Object.keys(groups);
  if (!keys.length) return '';
  return keys.map(k => {
    const g = groups[k];
    const nm = Object.keys(g.names).sort((a, b) => g.names[b] - g.names[a])[0];
    const total = Object.keys(g.lines).reduce((n, x) => n + g.lines[x].n, 0);
    const rows = Object.keys(g.lines).map(x => `<div style="padding:6px 0;border-bottom:1px solid var(--line)"><b>${esc(x)}</b> <span class="badge" style="margin-inline-start:6px">${g.lines[x].n} ${t('riders')}</span><div style="margin-top:4px">${g.lines[x].riders.map(z => `<button type="button" class="btn small ghost" data-stoprider="${esc(z.id)}" style="margin:3px 0;display:block;width:100%;text-align:start">${esc(z.txt)}</button>`).join('')}</div></div>`).join('');
    return `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${t('stopLabel')}: ${esc(nm)}</span><span style="display:flex;gap:6px;align-items:center"><a class="btn small ghost" target="_blank" rel="noopener" href="${gmapsUrl(nm, k)}">${t('mapGm')}</a><span class="badge">${total} ${t('riders')}</span></span></div>${rows}</div>`;
  }).join('');
}
function renderEmpCard(){
  const sr = $('searchRes');
  const { nq, hits } = empHits();
  if (!nq) { sr.innerHTML = ''; return; }
  if (!hits.length) { sr.innerHTML = `<div class="card mut" style="margin-bottom:12px">${t('mEmpty')}</div>`; return; }
  let one = hits.length === 1 ? hits[0] : null;
  if (!one) {
    const exact = hits.filter(h => (h.r.code && normQ(h.r.code) === nq) || normQ(h.r.name) === nq);
    if (exact.length === 1) one = exact[0];
  }
  if (!one) { renderEmpSearch(); return; }
  sr.innerHTML = empFullCard(one);
  wireEmpButtons(sr, hits);
}
function renderEmpSearch(){
  const q = ($('empSearch').value || '').trim();
  const sr = $('searchRes');
  if (!q) { sr.innerHTML = ''; return; }
  const nq = normQ(q);
  const hits = [];
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (normQ(r.name).includes(nq) || (r.code && normQ(r.code).includes(nq))) hits.push({ r, l }); }));
  sr.innerHTML = hits.length ? `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${t('searchResults')} (${hits.length})</span></div>` + hits.map(h => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><span><b>${esc(h.r.name)}</b>${h.r.code ? ' \u2022 ' + esc(h.r.code) : ''} \u2022 ${esc(h.l.name)} \u2022 ${esc(h.r.stop)} \u2022 ${esc(h.r.time || '')}</span><span style="display:flex;gap:6px"><button class="btn small" data-edit="${h.r.id}">${t('edit')}</button><button class="btn small danger" data-del="${h.r.id}">${t('del')}</button></span></div>`).join('') + '</div>' : `<div class="card mut" style="margin-bottom:12px">${t('mEmpty')}</div>`;
  sr.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('confirmDel'))) return; await api('/api/admin/rider/delete', { id: b.dataset.del }); await loadAdmin(); });
  sr.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const h = hits.find(x => x.r.id === b.dataset.edit); if (h) openEdit(h.r); });
}
let OPEN_STOPS = null;
function renderLineSearch(box, lines){
  const panel = document.createElement('div');
  panel.className = 'card sr-panel';
  const showList = () => {
    panel.innerHTML = `<div class="sr-head"><span class="sr-title">${t('srTitle')}</span><span class="sr-count">${lines.length}</span></div>` +
      (lines.length ? lines.map((l, i) => {
        const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
        return `<div class="sr-row" data-i="${i}"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="nm">${esc(l.name)}</span>${badge}</div>` +
          `<div class="mut" style="margin-top:4px">${l.time ? esc(l.time.slice(0, 5)) + ' \u2022 ' : ''}${l.stops.length} ${t('stop')} \u2022 ${l.riders.length} ${t('riders')}</div></div>`;
      }).join('') : `<div class="sr-empty">${t('noMatch')}</div>`);
    panel.querySelectorAll('.sr-row').forEach(row => row.onclick = () => showDetail(lines[+row.dataset.i], true));
  };
  const showDetail = (l, withBack) => {
    const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
    const cap = +l.capacity || 0;
    const comp = {};
    l.riders.forEach(r => { const c = r.company || '\u2014'; comp[c] = (comp[c] || 0) + 1; });
    const compHtml = Object.keys(comp).length ? `<div class="sr-comp">${Object.keys(comp).map(c => `<span class="sr-chip">${esc(c)} <b>${comp[c]}</b></span>`).join('')}</div>` : '';
    panel.innerHTML = `<div class="sr-head">${withBack ? `<button class="btn small ghost" data-back type="button">\u2039 ${t('srBack')}</button>` : ''}<span class="sr-title">${t('srTitle')}</span></div>` +
      `<div class="sr-dname">${esc(l.name)} ${badge}</div>` +
      `<div class="sr-grid">` +
        `<div class="sr-item"><span class="k">${t('time')}</span><span class="v">${esc(l.time ? l.time.slice(0, 5) : '\u2014')}</span></div>` +
        `<div class="sr-item"><span class="k">${t('stop')}</span><span class="v">${l.stops.length}</span></div>` +
        `<div class="sr-item"><span class="k">${t('riders')}</span><span class="v">${l.riders.length}${cap ? ' / ' + cap : ''}</span></div>` +
      `</div>${compHtml}` +
      `<button class="btn sr-go" type="button">${t('srShowRiders')} (${l.riders.length})</button>`;
    if (withBack) panel.querySelector('[data-back]').onclick = showList;
    panel.querySelector('.sr-go').onclick = () => openStatModal('line', l);
  };
  if (lines.length === 1) showDetail(lines[0], false); else showList();
  box.appendChild(panel);
}
let CAT = null; /* null = home, or a category key */
const CAT_ORDER = { 'بقاء': 0, 'ورادى': 1, '': 2 };
function catOf(l){ if (l.shared) return 'shared'; return l.carType || 'none'; }
function isCarLine(l){ return catOf(l) === 'ملاكى'; }
function busTotal(){ return ADMIN_DATA.lines.filter(l => !isCarLine(l)); }
function catCounts(){
  const m = {};
  ['ميكروباص','ميني باص','ملاكى','shared','none'].forEach(k => m[k] = {b:0,w:0,n:0});
  ADMIN_DATA.lines.forEach(l => { const c = catOf(l); const e = m[c] || (m[c] = {b:0,w:0,n:0}); e.n++; if (l.tripStatus === 'بقاء') e.b++; else if (l.tripStatus === 'ورادى') e.w++; });
  return m;
}
function renderCatHome(){
  const home = $('catHome'); if (!home) return;
  home.classList.remove('hidden');
  const m = catCounts();
  const ic = k => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + k + '</svg>';
  const van = '<rect x="3" y="8" width="14" height="7" rx="1.6"/><path d="M17 10.5h3l2 3.2V15h-5z"/><circle cx="7" cy="16.6" r="1.7"/><circle cx="16" cy="16.6" r="1.7"/>';
  const bus = '<rect x="4" y="5" width="16" height="11" rx="2.2"/><path d="M4 11.2h16"/><circle cx="8" cy="17.6" r="1.7"/><circle cx="16" cy="17.6" r="1.7"/>';
  const car = '<path d="M3 15.2l1.7-4.4a2 2 0 0 1 1.9-1.3h10.8a2 2 0 0 1 1.9 1.3L21 15.2"/><path d="M3 15.2h18V18h-2.2"/><path d="M5.2 18H3v-2.8"/><circle cx="7.6" cy="18" r="1.6"/><circle cx="16.4" cy="18" r="1.6"/>';
  const two = '<circle cx="9.2" cy="12" r="4.2"/><circle cx="14.8" cy="12" r="4.2"/>';
  const row = (key, title, icon) => {
    const e = m[key] || {b:0,w:0,n:0};
    const sub = key === 'shared' ? 'النوع والحالة مش محددين' : (e.b + ' بقاء · ' + e.w + ' ورداى');
    return '<button class="cat-row" type="button" data-cat="' + key + '">' +
      '<span class="cat-ic">' + icon + '</span>' +
      '<span class="cat-t"><b>' + title + '</b><small>' + sub + '</small></span>' +
      '<span class="cat-n">' + e.n + ' خط</span><span class="cat-ch">&#8249;</span></button>';
  };
  const bt = busTotal();
  home.innerHTML = '<div class="cat-tot">' +
      '<div class="ct"><b>' + bt.length + '</b><span>إجمالي الخطوط</span></div>' +
      '<button class="ct ct-car" type="button" data-cat="ملاكى"><b>' + ((m['ملاكى'] || { n: 0 }).n) + '</b><span>الملاكي</span><i class="ct-ch">&#8249;</i></button>' +
    '</div>' +
    '<div class="cat-title">أقسام الخطوط</div>' +
    row('ميكروباص', 'ميكروباص', ic(van)) + row('ميني باص', 'ميني باص', ic(bus)) +
    row('shared', 'شركة مشتركة', ic(two)) +
    ((m['none'] && m['none'].n) ? ('<button class="cat-row" type="button" data-cat="none"><span class="cat-ic">' + ic('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.2v.2"/>') + '</span><span class="cat-t"><b>بدون تصنيف</b><small>من غير نوع عربية أو حالة</small></span><span class="cat-n">' + m['none'].n + ' خط</span><span class="cat-ch">&#8249;</span></button>') : '') +
    '<button class="cat-all" type="button" data-cat="all">عرض كل الخطوط (' + bt.length + ')</button>';
  home.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { if (b.dataset.cat === 'all') { openStatModal('linelist'); return; } CAT = b.dataset.cat; renderAdmin(); window.scrollTo(0, 0); });
}
function renderCatHead(){
  const head = $('catHead'); if (!head) return;
  const key = CAT;
  if (!key || key === 'all') { head.classList.add('hidden'); return; }
  const m = catCounts(); const e = m[key] || {b:0,w:0,n:0};
  const title = key === 'shared' ? 'شركة مشتركة' : (key === 'none' ? 'بدون تصنيف' : (key === 'ملاكى' ? 'الملاكي' : key));
  const stats = key === 'shared'
    ? '<span class="cat-chip"><b>&mdash;</b><span>بقاء</span></span><span class="cat-chip"><b>&mdash;</b><span>ورادى</span></span>'
    : '<span class="cat-chip"><b>' + e.b + '</b><span>بقاء</span></span><span class="cat-chip"><b>' + e.w + '</b><span>ورادى</span></span>';
  head.classList.remove('hidden');
  head.innerHTML = '<div class="cat-head-top"><button class="cat-back" type="button" id="catBack">&#8249; رجوع</button>' +
    '<span class="cat-head-t">' + title + '</span></div>' +
    '<div class="cat-chips"><span class="cat-chip hi"><b>' + e.n + '</b><span>خط</span></span>' + stats + '</div>';
  const back = head.querySelector('#catBack');
  if (back) back.onclick = () => { CAT = null; renderAdmin(); window.scrollTo(0, 0); };
}
function renderAdmin(){
  const q = ($('admSearch').value || '').trim();
  const nq = normQ(q);
  const catLines = ADMIN_DATA.lines.filter(l => CAT ? (CAT === 'all' ? !isCarLine(l) : catOf(l) === CAT) : true);
  const lines = catLines.filter(l => !nq || normQ(l.name).includes(nq));
  const counts = {};
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (r.code && r.company !== 'بروفيشنال') (counts[r.code] = counts[r.code] || []).push(r.name); }));
  $('dupWarn').innerHTML = Object.keys(counts).filter(c => counts[c].length > 1).map(c => `<div class="dup-warn">\u26a0 ${t('dupWarn')}: \u00ab${esc(c)}\u00bb ${counts[c].map(esc).join(', ')}</div>`).join('');
  const today = new Date().toDateString();
  $('stLines').textContent = busTotal().filter(l => l.active).length;
  $('stRiders').textContent = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.length, 0);
  $('stToday').textContent = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.filter(r => new Date(r.createdAt).toDateString() === today).length, 0);
  renderStats();
  const box = $('linesList'); box.innerHTML = '';
  if (!nq && CAT === null) { ['companiesCard','addLineHead','statsHead','pwNew'].forEach(function(id){ const el = $(id); const card = el && el.closest('.card'); if (card) card.classList.remove('hidden'); });
    var _tr = document.querySelector('.tools-row'), _tp = document.getElementById('toolPanel');
    if (_tr) _tr.classList.remove('hidden'); if (_tp) _tp.classList.remove('hidden'); renderCatHome(); const h0 = $('catHead'); if (h0) h0.classList.add('hidden'); return; }
  const homeEl = $('catHome'); if (homeEl) homeEl.classList.add('hidden');
  if (!nq) renderCatHead();
  if (nq) { renderLineSearch(box, lines); return; }
  ['companiesCard','addLineHead','statsHead','pwNew'].forEach(function(id){ const el = $(id); const card = el && el.closest('.card'); if (card) card.classList.toggle('hidden', !!CAT); });
  var _tr = document.querySelector('.tools-row'), _tp = document.getElementById('toolPanel');
  if (_tr) _tr.classList.toggle('hidden', !!CAT); if (_tp) _tp.classList.toggle('hidden', !!CAT);
  if (CAT && CAT !== 'all') lines.sort((a,b) => (CAT_ORDER[a.tripStatus || ''] || 0) - (CAT_ORDER[b.tripStatus || ''] || 0) || String(a.name).localeCompare(String(b.name), 'ar'));
  let curG = null, _rk = 0;
  window.LS_MAX = Math.max(1, lines.reduce((m,x)=>Math.max(m,x.riders.length),0));
  lines.forEach(l => {
    if (CAT && CAT !== 'all') {
      const gk = l.tripStatus === 'ورادى' ? 'ورادى' : (l.tripStatus === 'بقاء' ? 'بقاء' : 'بدون حالة');
      if (gk !== curG) { curG = gk; const h = document.createElement('div'); h.className = 'cat-g';
        const nn = lines.filter(x => (x.tripStatus === 'ورادى' ? 'ورادى' : (x.tripStatus === 'بقاء' ? 'بقاء' : 'بدون حالة')) === gk).length;
        h.innerHTML = '<span>' + gk + '</span><b>' + nn + ' خط</b>'; box.appendChild(h); }
    }
    const card = document.createElement('div'); card.className = 'card lcard';
    const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
    const cap = +l.capacity || 0;
    let warn = '', pillTxt = `${l.riders.length} ${t('riders')}`;
    if (cap > 0) {
      pillTxt = `${l.riders.length}/${cap} ${t('capSeats')}`;
      if (l.riders.length >= cap) warn = ` <span class="badge off">${t('capFull')}</span>`;
      else if (l.riders.length >= cap * 0.8) warn = ` <span class="badge warn">${t('capNear')}</span>`;
    }
    const _cols = Object.keys(l.riders.reduce(function(m,r){var c=r.company||'—';m[c]=(m[c]||0)+1;return m;},{})).length;
    const _mix = (function(){var m={};l.riders.forEach(function(r){var c=r.company||'—';m[c]=(m[c]||0)+1;});return Object.keys(m).map(function(k){return [k,m[k]];}).sort(function(a,b){return b[1]-a[1];});})();
    const _dots = _mix.slice(0,3).map(function(c){return '<i style="background:'+(LS_COL[c[0]]||'#8fa0b8')+'"></i>';}).join('') + (_mix.length>3?'<em dir="ltr">+'+(_mix.length-3)+'</em>':'');
    const _w = Math.min(1, l.riders.length / (window.LS_MAX||1));
    card.innerHTML = `<button class="lc-main" type="button" aria-label="${esc(l.name)}">
        <span class="lc-top"><span class="lc-rk num">${(++_rk<10?'0':'')+_rk}</span><span class="lc-name">${esc(l.name)}</span>${badge}${warn}</span>
        <span class="lc-mid"><span class="lc-stw"><b class="num">${l.stops.length}</b><span>${t('stop')}</span></span>${l.tripStatus?'<span class="lc-tag">'+esc(l.tripStatus)+'</span>':''}<span class="lc-dots">${_dots}</span></span>
        <span class="lc-bot"><span class="lc-cnt num"><b>${l.riders.length}</b><span>${t('riders')}</span></span><span class="lc-bar"><i style="--w:${_w.toFixed(4)}"></i></span></span>
        <span class="lc-chev"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></span>
      </button>
      <div class="lc-foot"><button class="btn small ghost" data-tools type="button">أدوات الخط</button>${cap>0?'<span class="lc-cap-pill">'+pillTxt+'</span>':''}</div>
      <div class="lc-tools hidden">
        <button class="btn small" data-editline type="button">${t('editLine')}</button>
        <button class="btn small ghost" data-cap type="button">${t('cap')}</button>
        <a class="btn small ghost" href="/api/admin/export.xlsx?line=${l.id}">${t('expOne')}</a>
        <a class="btn small ghost" href="/api/admin/line/sheet?id=${l.id}" target="_blank">${t('printSheet')}</a>
        <button class="btn small ghost" data-stops type="button">${t('lineStopsBtn')}</button>
        <button class="btn small ${l.active ? 'danger' : ''}" data-tg type="button">${l.active ? t('suspend') : t('activate')}</button>
      </div>
      <div class="cap-box hidden" style="margin-top:10px;display:flex;gap:8px;align-items:center">
        <input class="cap-in" inputmode="numeric" placeholder="${t('capPh')}" style="flex:1" value="${cap || ''}">
        <button class="btn small" data-capsave type="button">${t('capSave')}</button>
        <button class="btn small danger" data-delline type="button">${t('delLine')}</button>
      </div>
      <div class="line-edit hidden" style="margin-top:10px;display:flex;flex-direction:column;gap:8px">
        <label style="font-weight:700">${t('lineNameLbl')}</label>
        <input class="le-name" maxlength="120" value="${esc(l.name)}">
        <label style="font-weight:700">${t('cap')}</label>
        <input class="le-cap" inputmode="numeric" placeholder="${t('capPh')}" value="${cap || ''}">
        <label style="font-weight:700">${t('lCar')}</label>
        <select class="le-car">
          <option value=""${l.carType ? '' : ' selected'}>${t('lTripNone')}</option>
          <option value="ميكروباص"${l.carType === 'ميكروباص' ? ' selected' : ''}>ميكروباص</option>
          <option value="ميني باص"${l.carType === 'ميني باص' ? ' selected' : ''}>ميني باص</option>
          <option value="ملاكى"${l.carType === 'ملاكى' ? ' selected' : ''}>ملاكى</option>
        </select>
        <label style="font-weight:700">${t('lTrip')}</label>
        <select class="le-trip">
          <option value=""${l.tripStatus ? '' : ' selected'}>${t('lTripNone')}</option>
          <option value="بقاء"${l.tripStatus === 'بقاء' ? ' selected' : ''}>بقاء</option>
          <option value="ورادى"${l.tripStatus === 'ورادى' ? ' selected' : ''}>ورادى</option>
        </select>
        <label style="font-weight:700">${t('lShared')}</label>
        <select class="le-shared">
          <option value=""${l.shared ? '' : ' selected'}>${t('lSharedNo')}</option>
          <option value="1"${l.shared ? ' selected' : ''}>${t('lSharedYes')}</option>
        </select>
        <div class="mut" style="font-size:12px">${t('lineEditHint')}</div>
        <div class="le-err hidden" style="color:#e66;font-weight:700"></div>
        <div style="display:flex;gap:8px"><button class="btn small" data-lesave type="button">${t('lineEditSave')}</button><button class="btn small ghost" data-lecancel type="button">${t('lineEditCancel')}</button></div>
      </div>
      <div class="stops-box${OPEN_STOPS === l.id ? '' : ' hidden'}" style="margin-top:10px">
        <div class="mut" style="font-weight:700;margin-bottom:6px">${t('lineStopsTitle')} (${(l.officialStops || []).length})</div>
        <div class="stop-list">${(l.officialStops || []).map(s => `<span class="st">${esc(s)} <b data-stren="${esc(s)}" style="cursor:pointer;color:#d33">\u270E</b> <b data-strem="${esc(s)}" style="cursor:pointer;color:#d33">\u2715</b></span>`).join('')}</div>
        ${(l.officialStops || []).length ? '' : `<div class="mut" style="font-size:12px">${t('lineStopsEmpty')}</div>`}
        <div style="display:flex;gap:8px;margin-top:10px"><input data-stnew placeholder="${t('stopPh2')}" style="flex:1"><button class="btn small" data-stadd type="button">${t('compAdd')}</button></div>
      </div>
      <div class="riders-box hidden"></div>`;
    const ridersBox = card.querySelector('.riders-box');
    card.querySelector('.lc-main').addEventListener('click', () => openLineSheet(l));
    card.querySelector('[data-tools]').addEventListener('click', () => card.querySelector('.lc-tools').classList.toggle('hidden'));
    card.querySelector('[data-tg]').onclick = async () => { await api('/api/admin/line/toggle', { id: l.id }); await loadAdmin(); };
    (function(){
      const eb = card.querySelector('.line-edit');
      const er = m => { const e = eb.querySelector('.le-err'); e.textContent = m; e.classList.remove('hidden'); };
      card.querySelector('[data-editline]').onclick = () => eb.classList.toggle('hidden');
      eb.querySelector('[data-lecancel]').onclick = () => eb.classList.add('hidden');
      eb.querySelector('[data-lesave]').onclick = async () => {
        eb.querySelector('.le-err').classList.add('hidden');
        const name = eb.querySelector('.le-name').value.trim();
        if (name.length < 2) return er(t('errLineName'));
        if (ADMIN_DATA.lines.some(x => x.id !== l.id && normQ(x.name) === normQ(name))) return er(t('errLineDup'));
        const body = { id: l.id, name, capacity: eb.querySelector('.le-cap').value.trim(), carType: eb.querySelector('.le-car').value, tripStatus: eb.querySelector('.le-trip').value, shared: eb.querySelector('.le-shared').value === '1' };
        try { await api('/api/admin/line/update', body); await loadAdmin(); }
        catch (e) { er(t('pwErr')); }
      };
    })();
    card.querySelector('[data-cap]').onclick = () => card.querySelector('.cap-box').classList.toggle('hidden');
    card.querySelector('[data-stops]').onclick = () => { const sb = card.querySelector('.stops-box'); sb.classList.toggle('hidden'); OPEN_STOPS = sb.classList.contains('hidden') ? null : l.id; };
    (function(){
      const sb = card.querySelector('.stops-box');
      if (!sb) return;
      sb.querySelector('[data-stadd]').onclick = async () => {
        const inp = sb.querySelector('[data-stnew]');
        const v = inp.value.trim();
        if (v.length < 2) return;
        try { await api('/api/admin/line/stops', { lineId: l.id, op: 'add', name: v }); OPEN_STOPS = l.id; await loadAdmin(); }
        catch (e) { alert(t('pwErr')); }
      };
      sb.querySelectorAll('[data-strem]').forEach(bt => bt.onclick = async () => {
        if (!confirm(t('confirmStopDel'))) return;
        await api('/api/admin/line/stops', { lineId: l.id, op: 'remove', name: bt.dataset.strem });
        OPEN_STOPS = l.id; await loadAdmin();
      });
      sb.querySelectorAll('[data-stren]').forEach(bt => bt.onclick = async () => {
        const cur = bt.dataset.stren;
        const v = prompt(t('stopRenamePh'), cur);
        if (v === null) return;
        const nm = v.trim();
        if (nm.length < 2 || nm === cur) return;
        await api('/api/admin/line/stops', { lineId: l.id, op: 'rename', from: cur, to: nm });
        OPEN_STOPS = l.id; await loadAdmin();
      });
    })();
    const det = document.createElement('button');
    det.type = 'button'; det.className = 'btn small ghost'; det.setAttribute('data-detail', ''); det.textContent = t('lvDetails');
    det.onclick = ev => { ev.stopPropagation(); openLine(l.id); };
    (card.querySelector('.lc-foot') || card).appendChild(det);
    card.querySelector('[data-capsave]').onclick = async () => { await api('/api/admin/line/update', { id: l.id, capacity: card.querySelector('.cap-in').value.trim() }); await loadAdmin(); };
    card.querySelector('[data-delline]').onclick = async () => {
      if (!confirm(t('confirmDelLine'))) return;
      try { await api('/api/admin/line/delete', { id: l.id }); await loadAdmin(); }
      catch (e) { alert(e.payload && e.payload.error === 'hasriders' ? t('errHasRiders') : t('pwErr')); }
    };
    box.appendChild(card);
  });
}
function fitRiderTable(box){ if (!box) return; box.classList.toggle('narrow', box.clientWidth < 760); }
window.addEventListener('resize', () => document.querySelectorAll('.riders-box:not(.hidden)').forEach(fitRiderTable));
function renderRiders(box, l){
  if (!l.riders.length) { box.innerHTML = `<div class="mut">${t('noRiders')}</div>`; return; }
  const kindTxt = r => r.kind === 'flex' ? t('kFlex') : t('kFixed');
  let html = `<table><colgroup><col class="c-stop"><col class="c-time"><col class="c-name"><col class="c-code"><col class="c-comp"><col class="c-dept"><col class="c-kind"><col class="c-line2"><col class="c-stop2"><col class="c-time2"><col class="c-line3"><col class="c-stop3"><col class="c-time3"><col class="c-del"></colgroup><tr><th>${t('hStop')}</th><th>${t('hTime')}</th><th>${t('hName')}</th><th>${t('hCode')}</th><th>${t('hComp')}</th><th>${t('hDept')}</th><th>${t('hKind')}</th><th>${t('hL2')}</th><th>${t('hS2')}</th><th>${t('hT2')}</th><th>${t('hL3')}</th><th>${t('hS3')}</th><th>${t('hT3')}</th><th></th></tr>`;
  l.riders.forEach(r => {
    html += `<tr><td>${esc(r.stop)}</td><td>${esc((r.time || ''))}</td><td>${esc(r.name)}</td><td>${esc(r.code) || '—'}</td><td>${esc(r.company||'')}</td><td>${esc(r.department||'')}</td><td>${kindTxt(r)}</td><td>${esc(r.line2||'')}</td><td>${esc(r.stop2||'')}</td><td>${esc((r.time2||''))}</td><td>${esc(r.line3||'')}</td><td>${esc(r.stop3||'')}</td><td>${esc((r.time3||''))}</td>
      <td style="white-space:nowrap"><button class="btn small" data-edit="${r.id}">${t('edit')}</button> <button class="btn small danger" data-del="${r.id}">${t('del')}</button></td></tr>`;
  });
  html += '</table><div class="rider-cards">';
  l.riders.forEach(r => {
    html += `<div class="rider-card">
      <div class="rc-name">${esc(r.name)}</div>
      <div class="rc-row"><span class="k">${t('colStop')}</span><span class="v">${esc(r.stop)}</span></div>
      <div class="rc-row"><span class="k">${t('colTime')}</span><span class="v">${esc((r.time || ''))}</span></div>
      <div class="rc-row"><span class="k">${t('colCode')}</span><span class="v">${esc(r.code) || '—'}</span></div>
      <div class="rc-row"><span class="k">${t('colCompany')}</span><span class="v">${esc(r.company||'')}</span></div>
      ${r.department ? `<div class="rc-row"><span class="k">${t('colDept')}</span><span class="v">${esc(r.department)}</span></div>` : ''}
      <div class="rc-row"><span class="k">${t('colKind')}</span><span class="v">${kindTxt(r)}</span></div>
      ${r.stop2 ? `<div class="rc-row"><span class="k">${t('shift2')}</span><span class="v">${esc(r.line2||'')} • ${esc(r.stop2)} • ${esc((r.time2||''))}</span></div>` : ''}
      ${r.stop3 ? `<div class="rc-row"><span class="k">${t('shift3')}</span><span class="v">${esc(r.line3||'')} • ${esc(r.stop3)} • ${esc((r.time3||''))}</span></div>` : ''}
      <div class="rc-foot"><button class="btn small" data-edit="${r.id}">${t('edit')}</button><button class="btn small danger" data-del="${r.id}">${t('del')}</button></div>
    </div>`;
  });
  html += '</div>';
  box.innerHTML = html;
  fitRiderTable(box);
  box.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmDel'))) return;
    await api('/api/admin/rider/delete', { id: b.dataset.del });
    await loadAdmin();
  });
  box.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const r = l.riders.find(x => x.id === b.dataset.edit); if (r) openEdit(r); });
}
/* ---------- stats / trash / log ---------- */
let stCompany = 'ALL', stSortMode = 'n';
const DB_COLORS = ['#16294d', '#c8102e', '#E8A632', '#2f6b5d', '#4a6fa5', '#8a5a2b', '#7a4a8a', '#5a7a94', '#a83a5a', '#3a6a8a'];
function drawDonut(comp, total){
  const C = 2 * Math.PI * 44;
  const keys = Object.keys(comp).sort((a, b) => comp[b] - comp[a]);
  let acc = 0, rings = '';
  keys.forEach((k, i) => {
    const frac = total ? comp[k] / total : 0;
    const dash = Math.max(0, frac * C - 1.5);
    rings += `<circle cx="60" cy="60" r="44" fill="none" stroke="${DB_COLORS[i % DB_COLORS.length]}" stroke-width="16" stroke-dasharray="${dash} ${C - dash}" stroke-dashoffset="${-acc}"/>`;
    acc += frac * C;
  });
  $('dbDonut').innerHTML = `<circle cx="60" cy="60" r="44" fill="none" stroke="#e9edf4" stroke-width="16"/>` +
    (total ? `<g transform="rotate(-90 60 60)">${rings}</g>` : '') +
    `<text x="60" y="57" text-anchor="middle" font-size="17" font-weight="800" fill="#16294d">${total}</text>` +
    `<text x="60" y="72" text-anchor="middle" font-size="9" fill="#5a6a86">${t('riders')}</text>`;
  $('dbLegend').innerHTML = keys.map((k, i) => `<div class="lg"><span class="dot" style="background:${DB_COLORS[i % DB_COLORS.length]}"></span><span>${esc(k)}</span><span class="cnt">${comp[k]}</span></div>`).join('') || `<span class="mut">${t('mEmpty')}</span>`;
}
function renderStats(){
  const comp = {};
  let total = 0;
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { const c = r.company || '\u2014'; comp[c] = (comp[c] || 0) + 1; total++; }));
  $('statsTotal').textContent = `${total} ${t('riders')}`;
  const activeLines = busTotal().filter(l => l.active).length;
  const today = new Date().toDateString();
  const todayN = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.filter(r => new Date(r.createdAt).toDateString() === today).length, 0);
  const busN = busTotal().length;
  const avg = busN ? Math.round(total / busN * 10) / 10 : 0;
  $('dbKpis').innerHTML = [[activeLines, t('sLines')], [total, t('sRiders')], [todayN, t('sToday')], [avg, t('stAvg')]]
    .map(x => `<div class="db-kpi"><div class="n">${x[0]}</div><div class="l">${x[1]}</div></div>`).join('');
  drawDonut(comp, total);
  const tabs = $('stCompTabs');
  tabs.innerHTML = '';
  const mkTab = (label, n, key) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'st2-tab' + (stCompany === key ? ' on' : '');
    el.innerHTML = `${esc(label)} <span class="st2-n">${n}</span>`;
    el.onclick = () => { stCompany = key; renderStats(); };
    tabs.appendChild(el);
  };
  if (total) { mkTab(t('stAll'), total, 'ALL'); Object.keys(comp).sort((a, b) => comp[b] - comp[a]).forEach(c => mkTab(c, comp[c], c)); }
  else tabs.innerHTML = `<span class="mut">${t('mEmpty')}</span>`;
  const rows = ADMIN_DATA.lines.map(l => ({ name: l.name, n: stCompany === 'ALL' ? l.riders.length : l.riders.filter(r => (r.company || '\u2014') === stCompany).length })).filter(x => x.n > 0);
  const max = rows.reduce((m, x) => Math.max(m, x.n), 0) || 1;
  rows.sort((a, b) => stSortMode === 'n' ? (b.n - a.n) || a.name.localeCompare(b.name, 'ar') : a.name.localeCompare(b.name, 'ar'));
  $('dbTop10').innerHTML = rows.slice(0, 10).map(x =>
    `<div class="db-br"><span class="db-bn">${esc(x.name)}</span><span class="db-bw"><span class="db-b" style="width:${Math.max(4, Math.round(x.n / max * 100))}%"></span></span><b>${x.n}</b></div>`).join('')
    || `<div class="mut" style="text-align:center;padding:14px">${t('mEmpty')}</div>`;
  const q = normQ(($('stLineQ').value || '').trim());
  const shown = rows.filter(x => !q || normQ(x.name).includes(q));
  $('stLineRows').innerHTML = shown.map((x, i) =>
    `<div class="db-br db-rk"><span class="db-rn">${i + 1}</span><span class="db-bn">${esc(x.name)}</span><span class="db-bw"><span class="db-b" style="width:${Math.max(4, Math.round(x.n / max * 100))}%"></span></span><b>${x.n}</b></div>`).join('')
    || `<div class="mut" style="text-align:center;padding:14px">${t('mEmpty')}</div>`;
}
$('statsHead').onclick = () => $('statsBody').classList.toggle('hidden');
$('stLineQ').addEventListener('input', renderStats);
$('stSort').onclick = () => { stSortMode = stSortMode === 'n' ? 'az' : 'n'; $('stSort').textContent = t(stSortMode === 'n' ? 'stSortN' : 'stSortAZ'); renderStats(); };
function fmtAt(at){
  const d = new Date(at);
  if (isNaN(d)) return '';
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
async function renderTrash(){
  const j = await api('/api/admin/trash');
  const box = $('trashList'); box.innerHTML = '';
  if (!j.items.length) { box.innerHTML = `<div class="mut" style="text-align:center;padding:18px">${t('trashEmpty')}</div>`; return; }
  j.items.forEach(r => {
    const d = document.createElement('div'); d.className = 'mrow';
    d.innerHTML = `<div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span></div>` +
      `<div class="t2">${esc(r.line)} • ${esc(r.stop)} • ${esc((r.time || ''))} • ${t('deletedAt')}: ${fmtAt(r.deletedAt)}</div>` +
      `<div style="margin-top:8px;display:flex;gap:6px"><button class="btn small" type="button" data-restore>${t('restore')}</button><button class="btn small danger" type="button" data-purge>${t('purge')}</button></div>`;
    d.querySelector('[data-restore]').onclick = async () => { await api('/api/admin/rider/restore', { id: r.id }); await renderTrash(); await loadAdmin(); };
    d.querySelector('[data-purge]').onclick = async () => { if (!confirm(t('confirmPurge'))) return; await api('/api/admin/rider/purge', { id: r.id }); await renderTrash(); await loadAdmin(); };
    box.appendChild(d);
  });
}
$('trashBtn').onclick = () => { $('trashModal').classList.remove('hidden'); renderTrash(); };
$('trashClose').onclick = () => $('trashModal').classList.add('hidden');
$('mmBtn').onclick = async () => { $('mmModal').classList.remove('hidden'); $('mmList').innerHTML = '<div class="mut">…</div>'; await loadMismatch(); renderMismatch(); };
$('mmClose').onclick = () => $('mmModal').classList.add('hidden');
$('mmModal').addEventListener('click', e => { if (e.target === $('mmModal')) $('mmModal').classList.add('hidden'); });
$('trashModal').addEventListener('click', e => { if (e.target === $('trashModal')) $('trashModal').classList.add('hidden'); });
async function openLog(){
  $('logModal').classList.remove('hidden');
  const box = $('logList'); box.innerHTML = '';
  const j = await api('/api/admin/log');
  if (!j.items.length) { box.innerHTML = `<div class="mut" style="text-align:center;padding:18px">${t('logEmpty')}</div>`; return; }
  j.items.forEach(e => {
    const d = document.createElement('div'); d.className = 'mrow';
    d.innerHTML = `<div class="t1">${esc(e.action)}${e.riderName ? ': ' + esc(e.riderName) : ''} <span class="mut">${e.code ? '• ' + esc(e.code) : ''}</span></div>` +
      `<div class="t2">${fmtAt(e.at)} • ${esc(e.line)}${e.details ? '<br>' + esc(e.details) : ''}</div>`;
    box.appendChild(d);
  });
}
$('logBtn').onclick = openLog;
$('logClose').onclick = () => $('logModal').classList.add('hidden');
$('logModal').addEventListener('click', e => { if (e.target === $('logModal')) $('logModal').classList.add('hidden'); });

/* ---------- shifts: ثابت (written once, never moves) + ورادي (rotates weekly) ---------- */
let SHIFT_FILTER = 'all';   // all | fixed | flex | picked | not
function shiftLabA(n){ return n === 1 ? 'الوردية الأولى' : n === 2 ? 'الوردية التانية' : n === 3 ? 'الوردية التالتة' : '—'; }
function shiftNumA(n){ return n === 1 ? '١' : n === 2 ? '٢' : n === 3 ? '٣' : '—'; }
function shiftKindA(r){ return (r && r.kind === 'flex') ? 'ورادي' : 'ثابت'; }
function shiftRows(){
  const out = [];
  ((ADMIN_DATA && ADMIN_DATA.lines) || []).forEach(l => (l.riders || []).forEach(r => {
    out.push(Object.assign({ lineName: l.name }, r));
  }));
  return out;
}
/* same rule as shift.js on the server: a rotating pick belongs to the week it was made in
   and moves one step every Saturday 00:00 Cairo; a fixed pick never moves */
const SHIFT_WEEK_MS = 7 * 24 * 3600 * 1000;
const SHIFT_CAIRO_MS = 2 * 3600 * 1000;
function shiftWeekStart(ts){
  const local = ts + SHIFT_CAIRO_MS, day = 24 * 3600 * 1000;
  const back = (new Date(local).getUTCDay() + 1) % 7;
  return Math.floor(local / day) * day - back * day - SHIFT_CAIRO_MS;
}
function shiftStep(picked, steps){ return ((picked - 1 + steps) % 3 + 3) % 3 + 1; }
function shiftInfo(r){
  const picked = (r && r.shift >= 1 && r.shift <= 3) ? r.shift : 0;
  const fixed = !!(r && r.kind !== 'flex');
  if (!picked) return { picked: 0, now: 0, next: 0, fixed: fixed };
  const at = r.shiftPickedAt ? Date.parse(r.shiftPickedAt) : NaN;
  const base = isNaN(at) ? shiftWeekStart(Date.now()) : shiftWeekStart(at);
  const steps = fixed ? 0 : Math.round((shiftWeekStart(Date.now()) - base) / SHIFT_WEEK_MS);
  return { picked: picked, now: shiftStep(picked, steps), next: shiftStep(picked, steps + (fixed ? 0 : 1)), fixed: fixed };
}
const SHIFT_PCT = (n, tot) => tot ? (Math.round(n / tot * 1000) / 10) + '%' : '—';
const SHIFT_CARD = 'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.10);border-radius:14px';
function shiftKpi(n, label, color){
  return '<div style="' + SHIFT_CARD + ';padding:12px 8px;text-align:center">'
    + '<div style="font-size:24px;font-weight:800;color:' + (color || '#F2F4F8') + '">' + n + '</div>'
    + '<div style="font-size:11.5px;color:#9AA6B9;margin-top:2px">' + label + '</div></div>';
}
function shiftTrack(n, tot){
  return '<span style="flex:1;height:8px;border-radius:4px;background:rgba(255,255,255,.09);overflow:hidden;display:block">'
    + '<span style="display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#F2455A,#B3182B);width:' + (tot ? Math.max(3, Math.round(n / tot * 100)) : 0) + '%"></span></span>';
}
function shiftStatsHtml(rows){
  const fixedRows = rows.filter(r => r.kind !== 'flex');
  const flexRows = rows.filter(r => r.kind === 'flex');
  const pFixed = fixedRows.filter(r => shiftInfo(r).picked);
  const pFlex = flexRows.filter(r => shiftInfo(r).picked);
  const cur = [0, 0, 0], nxt = [0, 0, 0], fxd = [0, 0, 0];
  pFlex.forEach(r => { const s = shiftInfo(r); cur[s.now - 1]++; nxt[s.next - 1]++; });
  pFixed.forEach(r => { const s = shiftInfo(r); fxd[s.now - 1]++; });
  const totPicked = pFixed.length + pFlex.length;
  const byLine = {};
  pFlex.forEach(r => {
    const b = byLine[r.lineName] = byLine[r.lineName] || { n: 0, s: [0, 0, 0] };
    b.n++; b.s[shiftInfo(r).now - 1]++;
  });
  const lines = Object.keys(byLine).map(k => ({ name: k, n: byLine[k].n, s: byLine[k].s }))
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name, 'ar')).slice(0, 8);
  const max = lines.reduce((m, x) => Math.max(m, x.n), 0) || 1;
  const weekCard = (title, arr, tot, sub) => '<div style="' + SHIFT_CARD + ';padding:10px 12px;flex:1 1 240px;min-width:0">'
    + '<div style="font-size:12px;color:#9AA6B9;margin-bottom:8px">' + title + '</div>'
    + [1, 2, 3].map(n => '<div style="display:flex;align-items:center;gap:8px;margin:6px 0">'
      + '<span style="width:80px;flex:0 0 auto;font-size:12px;color:#C9D2E0">' + shiftLabA(n) + '</span>'
      + shiftTrack(arr[n - 1], tot)
      + '<b style="font-size:12.5px;min-width:24px;text-align:left;color:#F2F4F8">' + arr[n - 1] + '</b>'
      + '<span style="font-size:11px;color:#9AA6B9;min-width:44px;text-align:left">' + SHIFT_PCT(arr[n - 1], tot) + '</span>'
      + '</div>').join('')
    + (sub ? '<div style="font-size:11px;color:#7d8aa0;margin-top:6px">' + sub + '</div>' : '')
    + '</div>';
  return '<div class="shift-kpis">'
      + shiftKpi(rows.length, 'كل المسجلين')
      + shiftKpi(fixedRows.length, 'ثابت', '#E8A632')
      + shiftKpi(flexRows.length, 'ورادي', '#7fb2ff')
      + shiftKpi(totPicked, 'اختاروا', '#4ade80')
      + shiftKpi(rows.length - totPicked, 'لسه ما اختاروش', '#e0a252')
      + '</div>'
    + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">'
      + weekCard('الورادي — توزيع الأسبوع ده', cur, pFlex.length, pFlex.length + ' ورادي اختاروا')
      + weekCard('الورادي — توزيع الأسبوع الجاي', nxt, pFlex.length, 'بعد حركة السبت')
      + weekCard('الثابت — توزيع الورديات', fxd, pFixed.length, pFixed.length + ' ثابت كتبوا ورديتهم')
      + '</div>'
    + '<div style="' + SHIFT_CARD + ';padding:10px 12px;margin-bottom:12px">'
      + '<div style="font-size:12px;color:#9AA6B9;margin-bottom:8px">أعلى الخطوط بالورادي (وردية الأسبوع ده)</div>'
      + (lines.length ? lines.map(x => '<div style="display:flex;align-items:center;gap:8px;margin:6px 0">'
          + '<span style="font-size:12px;color:#C9D2E0;min-width:120px;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(x.name) + '</span>'
          + shiftTrack(x.n, max)
          + '<b style="font-size:12.5px;min-width:24px;text-align:left;color:#F2F4F8">' + x.n + '</b>'
          + '<span style="display:flex;gap:4px">' + [1, 2, 3].map(n => '<span style="font-size:10.5px;white-space:nowrap;padding:1px 6px;border:1px solid rgba(255,255,255,.10);border-radius:999px;color:#C9D2E0">' + shiftNumA(n) + ' ' + x.s[n - 1] + '</span>').join(' ') + '</span>'
          + '</div>').join('') : '<div style="text-align:center;padding:10px;color:#9AA6B9">لسه محدش اختار — التقسيم هيظهر أول ما الناس تختار</div>')
      + '</div>'
    + (totPicked ? '' : '<div style="font-size:12px;margin-bottom:10px;color:#e0a252">الأرقام فوق صفر لأن محدش اختار ورديته لسه — اللي ما اختارش مش محسوب في أي وردية.</div>');
}
async function renderShifts(){
  const box = $('shiftList');
  if (!box) return;
  let j = null;
  try { j = await api('/api/admin/shifts'); } catch (e) { j = null; }
  const rows = shiftRows();
  const stats = $('shiftStats');
  if (stats) stats.innerHTML = shiftStatsHtml(rows);
  const q = normQ(($('shiftQ').value || '').trim());
  let list = rows.filter(r => {
    const p = !!shiftInfo(r).picked;
    const flex = r.kind === 'flex';
    if (SHIFT_FILTER === 'fixed' && flex) return false;
    if (SHIFT_FILTER === 'flex' && !flex) return false;
    if (SHIFT_FILTER === 'picked' && !p) return false;
    if (SHIFT_FILTER === 'not' && p) return false;
    if (!q) return true;
    return normQ(r.name).includes(q) || normQ(r.code).includes(q) || normQ(r.lineName).includes(q);
  });
  list.sort((a, b) => (shiftInfo(a).picked ? 1 : 0) - (shiftInfo(b).picked ? 1 : 0) || String(a.name).localeCompare(String(b.name), 'ar'));
  const shown = list.slice(0, 300);
  box.innerHTML = shown.map(r => {
    const s = shiftInfo(r);
    const on = !!s.picked;
    const btns = [1, 2, 3, 0].map(n => {
      const lbl = n === 0 ? '—' : shiftNumA(n);
      const act = (n === 0 && !on) || (n === r.shift);
      return `<button class="btn small ${act ? '' : 'ghost'}" type="button" data-sset="${n}" data-rid="${esc(r.id)}" style="min-width:34px;padding:5px 7px">${lbl}</button>`;
    }).join('');
    const cell = (lab, v) => `<span style="font-size:11px;border:1px solid rgba(255,255,255,.10);border-radius:999px;padding:2px 8px;color:${v ? '#4ade80' : '#8b97aa'}">${lab}: ${v ? shiftLabA(v) : '—'}</span>`;
    const kindTag = `<span style="font-size:10.5px;padding:1px 8px;border-radius:999px;border:1px solid ${r.kind === 'flex' ? 'rgba(127,178,255,.45)' : 'rgba(232,166,50,.45)'};background:${r.kind === 'flex' ? 'rgba(127,178,255,.12)' : 'rgba(232,166,50,.12)'};color:${r.kind === 'flex' ? '#7fb2ff' : '#E8A632'}">${shiftKindA(r)}</span>`;
    const pills = !on ? ''
      : (r.kind === 'flex'
        ? cell('الأسبوع ده', s.now) + cell('الأسبوع الجاي', s.next)
        : cell('ورديته الثابتة', s.now));
    return `<div class="mrow" style="display:flex;gap:12px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap"><div style="min-width:0;flex:1 1 240px"><div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span> ${kindTag}${on ? '' : ' <span class="badge" style="color:#e0a252">لسه ما اختارش</span>'}</div>`
      + `<div class="t2">${esc(r.lineName)}${r.shiftPickedAt ? ' • اختار ' + fmtAt(r.shiftPickedAt) : ''}</div>`
      + (pills ? `<div style="margin-top:7px;display:flex;gap:6px;flex-wrap:wrap">${pills}</div>` : '')
      + `</div><div style="display:flex;gap:6px;flex:none;align-self:center">${btns}</div></div>`;
  }).join('') || `<div class="mut" style="text-align:center;padding:18px">مفيش نتايج</div>`;
  if (list.length > shown.length) box.innerHTML += `<div class="mut" style="text-align:center;padding:10px">معروض ${shown.length} من ${list.length} — ابحث لتضييق النتايج</div>`;
  box.querySelectorAll('[data-sset]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { await api('/api/admin/shift/set', { riderId: b.dataset.rid, shift: +b.dataset.sset }); } catch (e) { }
    await loadAdmin(); await renderShifts();
  });
}
(function(){
  const bar = $('logBtn') && $('logBtn').parentNode;
  if (!bar || document.getElementById('shiftBtn')) return;
  if (!document.getElementById('shiftStatsStyle')) {
    const st = document.createElement('style'); st.id = 'shiftStatsStyle';
    st.textContent = '#shiftStats .shift-kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:10px}'
      + '@media(max-width:700px){#shiftStats .shift-kpis{grid-template-columns:repeat(2,1fr)}}'
      + '#shiftModal .modal-card{max-width:820px;width:min(820px,96vw)}'
      + '#shiftStats *{min-width:0;box-sizing:border-box}';
    document.head.appendChild(st);
  }
  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'shiftBtn'; btn.className = 'btn small ghost'; btn.textContent = 'الورديات';
  bar.insertBefore(btn, $('logBtn').nextSibling);
  const bg = document.createElement('div');
  bg.className = 'modal-bg hidden'; bg.id = 'shiftModal';
  bg.innerHTML = '<div class="modal-card">'
    + '<div class="modal-head"><h2>الورديات — كل الموظفين</h2><button class="icon-btn" id="shiftClose" type="button">✕</button></div>'
    + '<div id="shiftStats" style="padding:0 2px 12px"></div>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;padding:0 2px 10px">'
    + '<button class="btn small ghost" type="button" id="shiftFAll">الكل</button>'
    + '<button class="btn small ghost" type="button" id="shiftFFixed">ثابت</button>'
    + '<button class="btn small ghost" type="button" id="shiftFFlex">ورادي</button>'
    + '<button class="btn small ghost" type="button" id="shiftFPicked">اختاروا</button>'
    + '<button class="btn small ghost" type="button" id="shiftFNot">لسه ما اختاروش</button>'
    + '<input class="search" id="shiftQ" style="flex:1;margin:0" placeholder="ابحث باسم أو كود أو خط…">'
    + '</div>'
    + '<div class="modal-list" id="shiftList"></div>'
    + '</div>';
  document.body.appendChild(bg);
  btn.onclick = () => { bg.classList.remove('hidden'); renderShifts(); };
  $('shiftClose').onclick = () => bg.classList.add('hidden');
  bg.addEventListener('click', e => { if (e.target === bg) bg.classList.add('hidden'); });
  $('shiftFAll').onclick = () => { SHIFT_FILTER = 'all'; renderShifts(); };
  $('shiftFFixed').onclick = () => { SHIFT_FILTER = 'fixed'; renderShifts(); };
  $('shiftFFlex').onclick = () => { SHIFT_FILTER = 'flex'; renderShifts(); };
  $('shiftFPicked').onclick = () => { SHIFT_FILTER = 'picked'; renderShifts(); };
  $('shiftFNot').onclick = () => { SHIFT_FILTER = 'not'; renderShifts(); };
  $('shiftQ').addEventListener('input', () => renderShifts());
})();

/* ---------- add line ---------- */
function nlStopRow(v){
  const d = document.createElement('div');
  d.style.cssText = 'display:flex;gap:8px;margin-bottom:8px';
  d.innerHTML = `<input class="nl-stop" placeholder="${t('stopPh2')}" style="flex:1" value="${esc(v || '')}"><button class="btn small danger" type="button">✕</button>`;
  d.querySelector('button').onclick = () => d.remove();
  return d;
}
/* replaced by preview line modal */
$('nlAddStop').onclick = () => $('nlStops').appendChild(nlStopRow());
$('nlStops').appendChild(nlStopRow());
$('nlSave').onclick = async () => {
  const err = m => { const e = $('nlErr'); e.textContent = m; e.classList.remove('hidden'); };
  $('nlErr').classList.add('hidden');
  const name = $('nlName').value.trim();
  const stops = [...document.querySelectorAll('.nl-stop')].map(x => x.value.trim()).filter(x => x.length >= 2);
  if (name.length < 2) return err(t('errLineName'));
  if (ADMIN_DATA && ADMIN_DATA.lines.some(l => normQ(l.name) === normQ(name))) return err(t('errLineDup'));
  try {
    await api('/api/admin/line/add', { name, stops });
    $('nlName').value = '';
    $('nlStops').innerHTML = ''; $('nlStops').appendChild(nlStopRow());
    await loadAdmin();
  } catch (e) {
    err(e.payload && e.payload.error === 'dup' ? t('errLineDup') : e.payload && e.payload.error === 'stops' ? t('errNeedStop') : t('pwErr'));
  }
};

/* ---------- edit rider ---------- */
let EDIT_R = null;
function openEdit(r){
  EDIT_R = r;
  $('edName').value = r.name || '';
  $('edCode').value = r.code || '';
  $('edCompany').innerHTML = (ADMIN_DATA.companies || []).map(c => `<option ${c === r.company ? 'selected' : ''}>${esc(c)}</option>`).join('');
  syncEdProf(r.company === 'بروفيشنال', r.code || '');
  $('edDept').value = r.department || '';
  $('edStop').value = r.stop || '';
  fillEdLine(r);
  fillEdStops(r.lineId, r.stop);
  $('edTime').value = (r.time || '');
  openEditRest(r);
}
function fillEdLine(r){
  const sel = $('edLine');
  sel.innerHTML = (ADMIN_DATA.lines || []).map(l => { const cap = +l.capacity || 0, n = l.riders.length; const tag = cap ? ` (${n}/${cap}${n >= cap ? ' - ' + t('capFull') : ''})` : ` (${n})`; return `<option value="${esc(l.id)}"${l.id === r.lineId ? ' selected' : ''}>${esc(l.name)}${tag}</option>`; }).join('');
  const warn = () => {
    const l = (ADMIN_DATA.lines || []).find(x => x.id === sel.value) || {}; const cap = +l.capacity || 0;
    const full = sel.value !== r.lineId && cap > 0 && l.riders.length >= cap;
    const w = $('edLineWarn'); w.textContent = full ? t('edLineFull') : ''; w.classList.toggle('hidden', !full);
  };
  sel.onchange = () => { warn(); fillEdStops(sel.value, sel.value === r.lineId ? r.stop : ''); };
  warn();
}
function fillEdStops(lineId, curStop){
  const r = { stop: curStop };
  (function(){
    const ln = (ADMIN_DATA && ADMIN_DATA.lines || []).find(l => l.id === lineId) || {};
    const off = Array.isArray(ln.officialStops) ? ln.officialStops : [];
    const sel = $('edStopSel'), inp = $('edStop');
    if (off.length) {
      const cur = String(r.stop || '').trim();
      const extra = (cur && !off.includes(cur)) ? '<option value="' + esc(cur) + '" selected>' + esc(cur) + '</option>' : '';
      sel.innerHTML = off.map(s => '<option value="' + esc(s) + '"' + (s === cur ? ' selected' : '') + '>' + esc(s) + '</option>').join('') + extra + '<option value="__other__">' + esc(t('stopOther')) + '</option>';
      sel.classList.remove('hidden'); inp.classList.add('hidden'); inp.value = '';
      sel.onchange = () => { inp.classList.toggle('hidden', sel.value !== '__other__'); if (sel.value === '__other__') inp.focus(); };
    } else { sel.classList.add('hidden'); sel.innerHTML = ''; inp.classList.remove('hidden'); inp.value = r.stop || ''; }
  })();
}
function openEditRest(r){
  $('edKind').value = r.kind === 'flex' ? 'flex' : 'fixed';
  $('edStop2').value = r.stop2 || ''; $('edTime2').value = (r.time2 || '');
  $('edStop3').value = r.stop3 || ''; $('edTime3').value = (r.time3 || '');
  $('edShifts').style.display = r.kind === 'flex' ? 'flex' : 'none';
  $('edErr').classList.add('hidden');
  $('editModal').classList.remove('hidden');
}
function syncEdProf(prof, cur){
  $('edCodeLbl').textContent = prof ? t('fWorkplace') : t('fCode');
  $('edCode').classList.toggle('hidden', prof);
  $('edWorkplace').classList.toggle('hidden', !prof);
  if (prof) {
    const list = (ADMIN_DATA.companies || []).filter(c => c !== 'بروفيشنال');
    const extra = cur && !list.includes(cur) ? `<option selected>${esc(cur)}</option>` : '';
    $('edWorkplace').innerHTML = list.map(c => `<option ${c === cur ? 'selected' : ''}>${esc(c)}</option>`).join('') + extra;
  }
}
$('edCompany').addEventListener('change', () => syncEdProf($('edCompany').value === 'بروفيشنال', ''));
function closeEdit(){ $('editModal').classList.add('hidden'); EDIT_R = null; }
$('editClose').onclick = closeEdit;
$('editModal').addEventListener('click', e => { if (e.target === $('editModal')) closeEdit(); });
$('edKind').onchange = () => { $('edShifts').style.display = $('edKind').value === 'flex' ? 'flex' : 'none'; };
$('edCode').addEventListener('input', e => { const el = e.target; if ($('edCompany').value === 'بروفيشنال') return; el.value = el.value.replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x6F0)).replace(/[^0-9]/g, ''); });
['edTime', 'edTime2', 'edTime3'].forEach(id => $(id).addEventListener('blur', () => { const el = $(id); const n = normTime(el.value); if (n) el.value = n; }));
$('edSave').onclick = async () => {
  if (!EDIT_R) return;
  const err = m => { const e = $('edErr'); e.textContent = m; e.classList.remove('hidden'); };
  const edProf = $('edCompany').value === 'بروفيشنال';
  const payload = { id: EDIT_R.id, name: $('edName').value.trim(), code: edProf ? $('edWorkplace').value : $('edCode').value.trim(), company: $('edCompany').value, department: $('edDept').value.trim(), stopName: ($('edStopSel').classList.contains('hidden') || $('edStopSel').value === '__other__' ? $('edStop').value : $('edStopSel').value || '').trim(), time: normTime($('edTime').value) || $('edTime').value.trim(), kind: $('edKind').value, lineId: $('edLine').value, stop2: $('edStop2').value.trim(), time2: normTime($('edTime2').value) || $('edTime2').value.trim(), stop3: $('edStop3').value.trim(), time3: normTime($('edTime3').value) || $('edTime3').value.trim() };
  if (!validTripleName(payload.name)) return err(t('errNameTriple'));
  if (payload.company === 'بروفيشنال' ? payload.code.length < 2 : !payload.code) return err(payload.company === 'بروفيشنال' ? t('errWorkplace') : t('errCode'));
  if (!payload.time) return err(t('errTime'));
  if (payload.stopName.length < 2) return err(t('errStop'));
  if (payload.kind === 'flex') {
    if (payload.stop2.length < 2 || !payload.time2) return err(t('errStop2'));
    if (payload.stop3.length < 2 || !payload.time3) return err(t('errStop3'));
  }
  await api('/api/admin/rider/update', payload);
  closeEdit(); await loadAdmin();
};
$('admSearch').addEventListener('input', renderAdmin);
$('empSearch').addEventListener('input', renderEmpSearch);
function allStops(){
  const g = {};
  const add = stop => { const k = normQ(stop || ''); if (!k) return; const e = g[k] = g[k] || { k, names: {}, n: 0 }; e.names[stop] = (e.names[stop] || 0) + 1; e.n++; };
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { add(r.stop); if (r.kind === 'flex') { add(r.stop2); add(r.stop3); } }));
  return Object.values(g).map(e => ({ k: e.k, name: Object.keys(e.names).sort((a, b) => e.names[b] - e.names[a])[0], n: e.n })).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}
let STOP_EXACT = null;
/* ---------- stop map (Leaflet + OpenStreetMap, no keys) ---------- */
let LMAP = null, LLAYER = null, MAP_PICK = null, MAP_BUSY = false;
function loadLeaflet(){
  if (window.L) return Promise.resolve();
  return new Promise((ok, bad) => {
    const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(c);
    const j = document.createElement('script'); j.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; j.onload = ok; j.onerror = bad; document.head.appendChild(j);
  });
}
function mapStatusTxt(){
  const st = allStops(); let a = 0, m = 0, n = 0;
  st.forEach(x => { const g = GEO[x.k]; if (g && g.found) { if (g.auto) a++; else m++; } else n++; });
  $('mapCount').textContent = st.length;
  $('mapStatus').textContent = MAP_PICK ? t('mapPick') + ': ' + MAP_PICK.name : `${a} ${t('mapNAuto')} \u2022 ${m} ${t('mapNMan')} \u2022 ${n} ${t('mapNNone')}` + (MAP_BUSY ? ' \u2022 ' + t('mapWorking') : '');
}
function renderMap(fit){
  if (!LMAP) return;
  LLAYER.clearLayers();
  const pts = [];
  const miss = [];
  allStops().forEach(x => {
    const g = GEO[x.k];
    if (!g || !g.found) { miss.push(x); return; }
    const col = g.auto ? '#f2a33a' : '#2e9e6b';
    const mk = L.circleMarker([g.lat, g.lon], { radius: 6 + Math.min(x.n, 10), color: '#fff', weight: 2, fillColor: col, fillOpacity: .85 });
    const wrap = document.createElement('div'); wrap.style.cssText = 'direction:rtl;text-align:start;min-width:170px';
    wrap.innerHTML = `<b>${esc(x.name)}</b><div>${x.n} ${t('riders')}</div><div style="font-size:12px;color:#666;margin:4px 0">${g.auto ? esc(t('mapGuess')) + (g.place ? ': ' + esc(g.place) : '') : esc(t('mapManual'))}</div>`
      + `<div style="display:flex;gap:6px;flex-wrap:wrap"><a target="_blank" rel="noopener" href="${gmapsUrl(x.name, x.k)}">${t('mapGm')}</a><a href="#" data-fix>${t('mapFix')}</a>${g.auto ? '' : `<a href="#" data-clr>${t('mapClear')}</a>`}</div>`;
    wrap.querySelector('[data-fix]').onclick = e => { e.preventDefault(); mapStartPick(x); };
    const c = wrap.querySelector('[data-clr]'); if (c) c.onclick = async e => { e.preventDefault(); const r = await api('/api/admin/stopgeo/set', { key: x.k, clear: true }); GEO = r.geo || {}; renderMap(); };
    mk.bindPopup(wrap); mk.on('click', () => showMapStop(x)); mk.addTo(LLAYER); pts.push([g.lat, g.lon]);
  });
  if (fit && pts.length) LMAP.fitBounds(pts, { padding: [20, 20], maxZoom: 12 });
  $('mapMissing').innerHTML = miss.length ? `<div class="mut" style="font-weight:700;margin-bottom:6px">${t('mapNoLoc')} (${miss.length})</div>` + miss.map(x => `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid var(--line)"><span>${esc(x.name)} <span class="badge">${x.n}</span></span><span style="display:flex;gap:6px"><a class="btn small ghost" target="_blank" rel="noopener" href="${gmapsUrl(x.name, x.k)}">${t('mapGm')}</a><button class="btn small ghost" type="button" data-pickk="${esc(x.k)}">${t('mapFix')}</button></span></div>`).join('') : '';
  $('mapMissing').querySelectorAll('[data-pickk]').forEach(b => b.onclick = () => { const x = miss.find(y => y.k === b.dataset.pickk); if (x) mapStartPick(x); });
  mapStatusTxt();
}
function showMapStop(x){
  const p = $('mapStopPanel');
  p.innerHTML = '<div id="mapStopDetail"></div>' + stopCard(x.k, true);
  p.querySelectorAll('[data-stoprider]').forEach(b => b.onclick = () => {
    let h = null;
    ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (!h && r.id === b.dataset.stoprider) h = { r, l }; }));
    if (!h) return;
    const d = $('mapStopDetail');
    d.innerHTML = empFullCard(h);
    wireEmpButtons(d, [h]);
    d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
function mapStartPick(x){
  MAP_PICK = x; mapStatusTxt(); LMAP.closePopup();
  $('stopMap').scrollIntoView({ block: 'center' });
}
async function mapResolveLoop(limit){
  if (MAP_BUSY) return; MAP_BUSY = true; let stuck = 0, done = 0;
  try {
    while (!$('mapBody').classList.contains('hidden')) {
      const pend = allStops().filter(x => !GEO[x.k]).slice(0, Math.min(4, limit - done));
      if (!pend.length || done >= limit) break;
      done += pend.length;
      const before = Object.keys(GEO).length;
      const r = await api('/api/admin/stopgeo/resolve', { items: pend.map(x => ({ key: x.k, name: x.name })) });
      GEO = r.geo || GEO; renderMap();
      if (Object.keys(GEO).length === before) { if (++stuck >= 3) break; await new Promise(z => setTimeout(z, 3000)); } else stuck = 0;
    }
  } catch (e) {}
  MAP_BUSY = false; mapStatusTxt();
}
if ($('mapHead')) $('mapHead').onclick = async () => {
  const b = $('mapBody'); b.classList.toggle('hidden');
  if (b.classList.contains('hidden')) return;
  try { await loadLeaflet(); } catch (e) { $('mapStatus').textContent = t('mapOffline'); return; }
  if (!LMAP) {
    LMAP = L.map('stopMap').setView([30.3, 31.6], 8);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(LMAP);
    LLAYER = L.layerGroup().addTo(LMAP);
    LMAP.on('click', async e => {
      if (!MAP_PICK) return;
      const x = MAP_PICK; MAP_PICK = null;
      const r = await api('/api/admin/stopgeo/set', { key: x.k, name: x.name, lat: e.latlng.lat, lon: e.latlng.lng });
      GEO = r.geo || GEO; renderMap();
    });
  }
  setTimeout(() => LMAP.invalidateSize(), 150);
  try { GEO = (await api('/api/admin/stopgeo')).geo || {}; } catch (e) {}
  renderMap(true);
  $('mapAutoBtn').onclick = () => { if (!MAP_BUSY && confirm(t('mapAutoAsk'))) mapResolveLoop(20); };
};
function renderStopPick(open){
  const pk = $('stopPick');
  if (!open) { pk.classList.add('hidden'); return; }
  const nq = normQ(($('stopSearch').value || '').trim());
  const list = allStops().filter(x => !nq || x.k.includes(nq));
  pk.innerHTML = `<div class="mut" style="padding:6px 10px;font-size:12px">${t('stopsAll')} (${list.length})</div>` + (list.map(x => `<button type="button" class="btn small ghost" data-pickstop="${esc(x.k)}" data-pickname="${esc(x.name)}" style="display:flex;justify-content:space-between;width:100%;margin:2px 0;text-align:start"><span>${esc(x.name)}</span><span class="badge">${x.n}</span></button>`).join('') || `<div class="mut" style="padding:8px 10px">${t('stopNone')}</div>`);
  pk.classList.remove('hidden');
  pk.querySelectorAll('[data-pickstop]').forEach(b => b.onclick = () => { $('stopSearch').value = b.dataset.pickname; STOP_EXACT = b.dataset.pickstop; renderStopPick(false); renderStopSearch(); });
}
function renderStopSearch(){
  const nq = normQ(($('stopSearch').value || '').trim());
  const box = $('stopRes');
  box.innerHTML = nq ? ('<div id="stopDetail"></div>' + (stopCard(nq, STOP_EXACT === nq) || `<div class="card mut" style="margin-bottom:12px">${t('stopNone')}</div>`)) : '';
  box.querySelectorAll('[data-stoprider]').forEach(b => b.onclick = () => {
    let h = null;
    ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (!h && r.id === b.dataset.stoprider) h = { r, l }; }));
    if (!h) return;
    const d = $('stopDetail');
    d.innerHTML = empFullCard(h);
    wireEmpButtons(d, [h]);
    d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
$('stopSearch').addEventListener('input', () => { STOP_EXACT = null; renderStopPick(true); renderStopSearch(); });
$('stopSearch').addEventListener('focus', () => renderStopPick(true));
$('stopSearch').addEventListener('click', () => renderStopPick(true));
document.addEventListener('click', e => { if (e.target !== $('stopSearch') && !$('stopPick').contains(e.target)) renderStopPick(false); });
$('empSearch').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); renderEmpCard(); } });

/* ---------- boot ---------- */
(async () => {
  applyLang(); applyTheme();
  try {
    const me = await api('/api/me');
    if (me.user) { document.body.classList.toggle('is-viewer', me.user.role === 'viewer'); await bootAdmin(); return; }
  } catch (e) {}
  show('reg');
  document.addEventListener('click', function(ev){
    var t = ev.target && ev.target.closest ? ev.target.closest('#mdGoReg') : null;
    if (t && !LINES.length) loadPublic().catch(function(){});
  }, true);
  if (!document.getElementById('regFormCard').classList.contains('hidden')) loadPublic().catch(function(){});
})();
/* PWA: register the install-only service worker (no caching, network always) */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
window.addEventListener('appinstalled', () => { deferredInstall = null; const b = $('dlPC'); if (b) b.classList.add('hidden'); });
if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) { const b = $('dlPC'); if (b) b.classList.add('hidden'); }
$('dlPC').onclick = async () => {
  if (deferredInstall) {
    deferredInstall.prompt();
    try { await deferredInstall.userChoice; } catch (e) {}
    deferredInstall = null;
  } else {
    $('pcHint').classList.toggle('hidden');
  }
};

/* زرار التطبيق بينزّل ملف APK جديد متوقّع على السيرفر الحالي */

;

(function(){
 function proc(){
  const names={};((typeof ADMIN_DATA!=='undefined'&&ADMIN_DATA&&ADMIN_DATA.lines)||[]).forEach(l=>names[l.name]=l);
  document.querySelectorAll('#linesList > .card').forEach(card=>{
   const nm=card.querySelector('.nm');const l=nm&&names[nm.textContent.trim()];
   const mut=card.querySelector('.line-head .mut');
   if(l&&mut&&!mut.dataset.t){mut.dataset.t=1;mut.innerHTML=(l.time?'<span class="ltime">'+l.time.slice(0,5)+'</span> • ':'')+mut.innerHTML;}
   const g=card.querySelector('.line-head > div:last-child');
   if(!g||g.dataset.m)return;g.dataset.m=1;
   const d=document.createElement('details');d.className='lmore';
   const s=document.createElement('summary');s.textContent='⋮';
   const b=document.createElement('div');b.className='lmore-b';
   [...g.querySelectorAll('button,a')].forEach(x=>b.appendChild(x));
   d.append(s,b);
   d.addEventListener('click',e=>e.stopPropagation());
   d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('details.lmore[open]').forEach(o=>{if(o!==d)o.open=false;});});
   b.addEventListener('click',e=>{if(e.target.closest('button,a'))d.open=false;});
   g.appendChild(d);
  });
 }
 const box=document.getElementById('linesList');
 new MutationObserver(proc).observe(box,{childList:true});
 const closeOpen=()=>{const o=document.querySelector('details.lmore[open]');if(o)o.open=false;};
 document.addEventListener('click',e=>{const o=document.querySelector('details.lmore[open]');if(o&&!o.contains(e.target))o.open=false;},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOpen();});
 window.addEventListener('scroll',closeOpen,{capture:true,passive:true});
 proc();
})();

;

(function(){
 try{document.documentElement.dataset.theme='light';localStorage.setItem('els-theme','light');}catch(e){}
 const av=document.getElementById('adminView');
 const cards=[['companiesCard','الشركات'],['addLineHead','إضافة خط'],['statsHead','الإحصائيات'],['pwNew','كلمة السر']].map(([id,l])=>{const el=document.getElementById(id);return {el:el&&el.closest('.card'),id,l};}).filter(x=>x.el);
 const row=document.createElement('div');row.className='tools-row';
 const panel=document.createElement('div');panel.id='toolPanel';
 const anchor=document.getElementById('dupWarn');
 av.insertBefore(row,anchor);av.insertBefore(panel,anchor);
 const openers={companiesCard:'compBody',addLineHead:'addLineBody',statsHead:'statsBody'};
 const heads={companiesCard:'compHead',addLineHead:'addLineHead',statsHead:'statsHead'};
 cards.forEach(c=>{
  c.el.classList.add('hidden');panel.appendChild(c.el);
  const b=document.createElement('button');b.type='button';b.className='tchip';b.textContent=c.l;
  b.onclick=()=>{
   const was=!c.el.classList.contains('hidden');
   cards.forEach(o=>o.el.classList.add('hidden'));row.querySelectorAll('.tchip').forEach(x=>x.classList.remove('on'));
   if(!was){c.el.classList.remove('hidden');b.classList.add('on');
    const body=openers[c.id];if(body&&document.getElementById(body).classList.contains('hidden'))document.getElementById(heads[c.id]).click();}
   upd();
  };
  row.appendChild(b);
 });
 function upd(){
  const adm=!av.classList.contains('hidden');
  const t=adm?document.getElementById('stopSearch'):document.querySelector('header.brand');
  if(!t)return;const r=t.getBoundingClientRect();
  document.body.style.setProperty('--bandH',Math.round(r.bottom+window.scrollY+(adm?14:40))+'px');
 }
 window.addEventListener('resize',upd);
 new ResizeObserver(upd).observe(document.body);
 const prev=window.__after;window.__after=function(){if(prev)prev();upd();};
 setInterval(upd,700);
})();

;

(function(){
  var map={regView:'reg',loginView:'login',adminView:'admin',lineView:'line'};
  function sync(){
    for(var id in map){var el=document.getElementById(id);if(el&&!el.classList.contains('hidden')){document.documentElement.setAttribute('data-view',map[id]);return;}}
  }
  try{
    var obs=new MutationObserver(sync);
    Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)obs.observe(el,{attributes:true,attributeFilter:['class']});});
  }catch(e){}
  sync();
  var tb=document.getElementById('themeBtn');if(tb)tb.style.display='none';
  var go=document.getElementById('mdGoReg');
  if(go)go.addEventListener('click',function(){var f=document.getElementById('regFormCard');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});});
})();

;

(function(){
  /* الفلاج الوحيد: كارت 02 القديم بيظهر تاني لو اتحول لـ true */
  var SHOW_SELF=false;

  var root=document.documentElement, reg=document.getElementById('regView'),
      go=document.getElementById('mdGoReg'), f=document.getElementById('regFormCard'),
      body=document.getElementById('selfBody');
  if(!go||!f||!reg) return;
  if(SHOW_SELF) root.classList.add('show-self');

  if(!go.querySelector('.dd-arrow')){
    var ar=document.createElement('span');ar.className='dd-arrow';ar.textContent='\u25BE';go.appendChild(ar);
  }

  var NEWSTATUS='الخدمة متاحة · تسجيل في خط سير';
  try{ if(typeof I!=='undefined'&&I.ar) I.ar.heroStatus=NEWSTATUS; }catch(e){}
  var stEl=document.querySelector('[data-i18n="heroStatus"]');
  if(stEl) stEl.textContent=NEWSTATUS;

  /* ---------- صفحة تعديل الخط ---------- */
  var ev=document.createElement('div');ev.id='editView';ev.className='hidden';
  ev.innerHTML=''
   +'<div class="ed-top"><button type="button" class="ed-back" id="edBack">→ رجوع للتسجيل</button></div>'
   +'<div class="card">'
   +'<h2>تعديل خط السير</h2>'
   +'<div class="mut">اكتب كودك أو اسمك الثلاثي، وشوف تسجيلك وغيّر خط السير ومحطة الركوب.</div>'
   +'<div class="md-sec"><em>01</em><b>تأكيد هويتك</b><s></s></div>'
   +'<label for="edQuery">كودك أو اسمك الثلاثي</label>'
   +'<input id="edQuery" autocomplete="off" placeholder="مثال: 1533 أو أحمد محمد علي">'
   +'<div style="margin-top:12px"><button type="button" class="btn" id="edFindBtn" style="width:100%">اعرض تسجيلي</button></div>'
   +'<div class="err hidden" id="edErr"></div>'
   +'</div>'
   +'<div class="card hidden" id="edCard">'
   +'<div class="md-sec"><em>02</em><b>خط السير ومحطة الركوب</b><s></s></div>'
   +'<label>خط السير</label>'
   +'<div class="dd" id="lineEDD">'
   +'<div class="dd-field has-val" id="lineEField" role="button" tabindex="0" aria-haspopup="listbox"><span id="lineEFieldVal">— اختار الخط —</span><span class="dd-arrow">▾</span></div>'
   +'<div class="dd-panel" id="lineEPanel" hidden><input class="search" id="lineESearch" placeholder="ابحث عن الخط…"><div class="line-list" id="lineEList" role="listbox"></div></div>'
   +'</div>'
   +'<label for="edStop">محطة الركوب</label>'
   +'<input id="edStop" autocomplete="off" placeholder="اختار محطتك من القايمة">'
   +'<select id="edStopSel" class="hidden"></select>'
   +'<div class="ed-stops-hint hidden" id="edStopsHint"></div>'
   +'<label>ميعاد الركوب</label><div class="ed-ro"><span id="edTime">—</span></div>'
   +'<div class="md-sec"><em>03</em><b>بيانات الموظف</b><s></s></div>'
   +'<label>الاسم</label><div class="ed-ro"><span id="edName">—</span></div>'
   +'<label>الكود</label><div class="ed-ro"><span id="edCode">—</span></div>'
   +'<label>الحالة</label><div class="ed-ro"><span id="edKind">—</span></div>'
   +'<div class="ed-note">بتغيّر خط السير ومحطة الركوب من هنا. الميعاد وبياناتك بتتغيّر من مسؤول النقل.</div>'
   +'<div class="ok-box hidden" id="edOk" style="margin-top:12px"><div class="big" id="edOkBig">تم الحفظ ✔</div><div id="edOkMsg"></div></div>'
   +'<div class="ed-warn hidden" id="edPending"></div>'
   +'<div class="ed-warn hidden" id="edLocked">عدّلت تسجيلك مرة واحدة. أي تعديل جديد بيتبعت كطلب لمسؤول النقل يوافق عليه.</div>'
   +'<div id="edShift"></div>'
   +'<div style="margin-top:14px" id="edSaveWrap"><button type="button" class="btn" id="edSaveBtn" style="width:100%">حفظ التعديل</button></div>'
   +'</div>';
  reg.appendChild(ev);

  var link=document.createElement('button');
  link.id='editCard';link.type='button';link.className='md-row on';
  link.innerHTML='<span class="md-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></span>'
    +'<span class="md-t"><b>تعديل خط السير</b><small>لو مسجل قبل كده وعايز تغيّر خطك</small></span>'
    +'<em>02</em>';
  f.parentNode.insertBefore(link,f.nextSibling);

  /* ---------- لافتة الورادي على الصفحة الرئيسية ---------- */
  var shiftBanner=go.cloneNode(true);
  shiftBanner.id='shiftBanner';
  shiftBanner.removeAttribute('data-i18n');
  var sbIc=shiftBanner.querySelector('.md-ic');
  if(sbIc){ sbIc.innerHTML='<b style="font-size:15px;font-weight:800">و</b>'; }
  var sbT=shiftBanner.querySelector('.md-t b'); if(sbT) sbT.textContent='الورادي: اختار ورديتك من هنا';
  var sbS=shiftBanner.querySelector('.md-t small'); if(sbS) sbS.textContent='ورديتك بتتغير كل سبت — اختارها مرة واحدة بس';
  var sbE=shiftBanner.querySelector('em'); if(sbE) sbE.textContent='و';
  var sbAr=shiftBanner.querySelector('.dd-arrow'); if(sbAr) sbAr.remove();
  var sbSlot=document.getElementById('dxShiftSlot');
  if(sbSlot){ sbSlot.appendChild(shiftBanner); } else { go.parentNode.insertBefore(shiftBanner,go); }
  shiftBanner.onclick=function(){ openEdit(); setTimeout(function(){ if(edQ&&!cur) edQ.focus(); },180); };

  /* البادج بيظهر بس للموظف الورادي — الثابت ملهوش دعوة بالوردية */
  window.__elsBadge=function(kind){
    try{
      if(kind) localStorage.setItem('els-kind',kind);
      if(!shiftBanner) return;
      if(kind==='flex') shiftBanner.classList.add('flexon'); else shiftBanner.classList.remove('flexon');
    }catch(e){}
  };
  try{ if(localStorage.getItem('els-kind')==='flex') shiftBanner.classList.add('flexon'); }catch(e){}
  /* لو الجهاز حافظ كود الموظف، اسأل السيرفر عن نوعه بس واظهر البادج للورادي من أول دخول */
  window.__elsRememberCode=function(c){
    try{ var k=String(c==null?'':c).replace(/[^0-9]/g,''); if(k) localStorage.setItem('els-code',k); }catch(e){}
  };
  try{
    var savedCode=localStorage.getItem('els-code');
    if(savedCode){
      fetch('/api/public/kind',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:savedCode})})
        .then(function(r){ return r.json(); })
        .then(function(j){ if(j && j.found) window.__elsBadge(j.kind); })
        .catch(function(){});
    }
  }catch(e){}

  var $=function(id){return document.getElementById(id);};
  var edQ=$('edQuery'), edStop=$('edStop'), edCard=$('edCard'), edErr=$('edErr'),
      edFind=$('edFindBtn'), edSave=$('edSaveBtn'), edOk=$('edOk'), edOkMsg=$('edOkMsg'),
      field=$('lineEField'), panel=$('lineEPanel'), search=$('lineESearch'), list=$('lineEList');
  var cur=null, curQuery='', edLineId=null, curLineId='';

  function showErr(m){ if(!m){edErr.classList.add('hidden');edErr.textContent='';return;} edErr.textContent=m;edErr.classList.remove('hidden'); }
  function allLines(){ try{ return (typeof LINES!=='undefined'&&LINES)?LINES:[]; }catch(e){ return []; } }
  function lineById(id){ return allLines().filter(function(l){return l.id===id;})[0]||null; }

  function stopsHint(l){
    var h=$('edStopsHint');
    if(!l){ h.classList.add('hidden'); return; }
    var off=(l.officialStops||[]);
    if(off.length){
      var show=off.slice(0,6).join(' · ')+(off.length>6?' …':'');
      h.innerHTML='<b>نقط الخط ('+off.length+'):</b> '+show;
    } else {
      h.innerHTML='الخط ده مش محددله نقط — اكتب محطتك بنفسك.';
    }
    h.classList.remove('hidden');
  }
  function setLine(id,clearStop){
    var l=lineById(id);
    edLineId=l?l.id:null;
    $('lineEFieldVal').textContent=l?l.name:'— اختار الخط —';
    field.classList.toggle('has-val',!!l);
    if(clearStop) edStop.value='';
    try{ if(typeof fillStopPicker==='function') fillStopPicker('edStopSel','edStop',l); }catch(e){}
    try{ edStop.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    stopsHint(l);
  }
  function fillList(q){
    var qq=(q||'').trim(); list.innerHTML='';
    var items=allLines().filter(function(l){return !qq||l.name.indexOf(qq)>=0;});
    if(!items.length){ var em=document.createElement('div');em.className='line-empty';em.textContent='لا يوجد خط بهذا الاسم';list.appendChild(em);return; }
    items.forEach(function(l){
      var d=document.createElement('div');
      d.className='line-opt'+(l.id===edLineId?' on':'');
      d.setAttribute('role','option');
      d.appendChild(document.createTextNode(l.name));
      if(l.id===curLineId){ var b=document.createElement('span');b.className='ed-cur';b.textContent='الحالي';d.appendChild(b); }
      d.onclick=function(){ var changed=(l.id!==edLineId); setLine(l.id,changed); openPanel(false); };
      list.appendChild(d);
    });
  }
  function openPanel(o){
    panel.hidden=!o; field.classList.toggle('open',o);
    if(o){ fillList(search.value); ddOpenFX(field, panel, list); setTimeout(function(){search.focus();},60); }
    else panel.classList.remove('has-more');
  }
  field.addEventListener('click',function(){ openPanel(panel.hidden); });
  field.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();openPanel(panel.hidden);} });
  search.addEventListener('input',function(e){ fillList(e.target.value); });
  document.addEventListener('click',function(e){ if(!e.target.closest('#lineEDD')) openPanel(false); });

  function openEdit(){
    root.classList.add('edit-mode'); ev.classList.remove('hidden');
    window.scrollTo({top:0,behavior:'auto'});
    setTimeout(function(){ if(edQ && !cur) edQ.focus(); },120);
  }
  function closeEdit(){
    root.classList.remove('edit-mode'); ev.classList.add('hidden');
    window.scrollTo({top:0,behavior:'auto'});
  }
  link.addEventListener('click',function(e){e.preventDefault();openEdit();});
  $('edBack').addEventListener('click',function(e){e.preventDefault();closeEdit();});

  function render(d){
    cur=d;
    $('edTime').textContent=d.time||'—';
    $('edName').textContent=d.name||'—';
    $('edCode').textContent=d.code||'—';
    $('edKind').textContent=d.kind==='flex'?'متغير':'ثابت';
    var cl=allLines().filter(function(l){return l.name===d.line;})[0]||null;
    curLineId=cl?cl.id:'';
    edCard.classList.remove('hidden');
    setLine(curLineId,false);
    edStop.value=d.stop||'';
    try{ edStop.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    var locked=!!d.locked;
    edSave.textContent=locked?'إرسال طلب تعديل':'حفظ التعديل';
    $('edLocked').classList.toggle('hidden',!locked);
    var pend=d.pending||null;
    var pb=$('edPending');
    if(pend){ pb.innerHTML='طلبك المعلّق: <b>'+pend.toLine+'</b> · '+pend.toStop+' — مستني موافقة مسؤول النقل.'; pb.classList.remove('hidden'); }
    else pb.classList.add('hidden');
    edCard.scrollIntoView({behavior:'smooth',block:'start'});
    renderShift(d);
  }

  /* ---------- ورديتك: الموظف الورادي يختار ورديته الحالية مرة واحدة ---------- */
  function shiftLab(n){ return n===1?'الوردية الأولى':n===2?'الوردية التانية':'الوردية التالتة'; }
  function shiftNum(n){ return n===1?'١':n===2?'٢':'٣'; }
  function shiftCardHtml(d){
    var s=d.shift||{}, picked=(s.picked===1||s.picked===2||s.picked===3)?s.picked:0;
    var head='<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">'
      +'<span style="width:26px;height:26px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(180deg,#E2213A,#9E1024);color:#fff;font-weight:700;font-size:13px">و</span>'
      +'<b style="font-size:15px">ورديتك</b>'
      +'<span style="font-size:11px;opacity:.75;border:1px solid var(--line);border-radius:999px;padding:2px 8px">ورادي — بتتغير كل سبت</span>'
      +(picked?'':'<span style="font-size:11px;color:#e0a252;border:1px solid rgba(224,162,82,.4);border-radius:999px;padding:2px 8px">لسه ما اختارش</span>')+'</div>';
    if(picked){
      return '<div class="card" id="edShiftCard" style="margin-top:14px;border-color:rgba(74,222,128,.35)">'+head
        +'<div style="font-size:12.5px;opacity:.8;line-height:1.8">ورديتك اتسجلت واتقفلت. لو فيها غلط كلّم المسؤول وهو بيعدّلها.</div>'
        +'<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">'
        +'<div style="flex:1 1 130px;border:1px solid var(--line);border-radius:12px;padding:9px 11px"><div style="font-size:11.5px;opacity:.7">ورديتك دلوقتي</div><div style="font-size:16px;font-weight:700;margin-top:3px;color:#4ade80">'+shiftLab(s.now||picked)+'</div></div>'
        +'<div style="flex:1 1 130px;border:1px solid var(--line);border-radius:12px;padding:9px 11px"><div style="font-size:11.5px;opacity:.7">الأسبوع الجاي</div><div style="font-size:16px;font-weight:700;margin-top:3px">'+shiftLab(s.next||((picked%3)+1))+'</div></div>'
        +'</div>'
        +'<div style="font-size:11.5px;opacity:.7;margin-top:8px">الدورة: ١ ← ٢ ← ٣ ← ١، وبتتقدم خطوة كل يوم سبت.</div>'
        +'</div>';
    }
    return '<div class="card" id="edShiftCard" style="margin-top:14px">'+head
      +'<div style="font-size:12.5px;line-height:1.8;margin-bottom:10px">أنت مسجل <b>ورادي</b>، فورديتك بتتغير كل يوم سبت. اختار ورديتك الحالية مرة واحدة بس: لو اخترت <b>التانية</b>، يبقى الأسبوع الجاي <b>التالتة</b>، واللي بعده <b>الأولى</b>، وهكذا.</div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap" id="edShiftBtns">'
      +[1,2,3].map(function(n){return '<button type="button" class="btn ed-sh-btn" data-n="'+n+'" style="flex:1 1 90px;padding:12px 6px;font-weight:700">'+shiftNum(n)+' · '+shiftLab(n)+'</button>';}).join('')
      +'</div>'
      +'<div id="edShiftPrev" style="font-size:12px;opacity:.75;margin-top:9px;min-height:18px"></div>'
      +'<div style="margin-top:10px"><button type="button" class="btn" id="edShiftSave" disabled style="width:100%">تأكيد ورديتي</button></div>'
      +'<div style="font-size:11px;opacity:.7;margin-top:7px">تقدر تختار مرة واحدة بس — بعد التأكيد مش هتقدر تغيرها لوحدك.</div>'
      +'</div>';
  }
  function renderShift(d){
    if(window.__elsRememberCode && d && d.code) window.__elsRememberCode(d.code);
    if(window.__elsBadge) window.__elsBadge(d && d.kind);
    var box=$('edShift'); if(!box) return;
    if(!d || d.kind!=='flex'){ box.innerHTML=''; return; }
    box.innerHTML=shiftCardHtml(d);
    var save=$('edShiftSave');
    if(!save) return; /* already picked and locked */
    var chosen=0, prev=$('edShiftPrev'), wrap=$('edShiftBtns');
    wrap.querySelectorAll('.ed-sh-btn').forEach(function(b){
      b.onclick=function(){
        chosen=+b.dataset.n;
        wrap.querySelectorAll('.ed-sh-btn').forEach(function(x){ x.style.outline=''; x.style.background=''; });
        b.style.outline='2px solid #E2213A'; b.style.background='rgba(226,33,58,.18)';
        var nx=(chosen%3)+1;
        if(prev) prev.innerHTML='لو أكدت: ورديتك دلوقتي <b>'+shiftLab(chosen)+'</b> — والأسبوع الجاي <b>'+shiftLab(nx)+'</b>';
        save.disabled=false;
      };
    });
    save.onclick=function(){
      if(!chosen) return;
      save.disabled=true; save.textContent='بيتحفظ…';
      var isCodeQ=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      var body=isCodeQ?{code:curQuery}:{name:curQuery};
      body.shift=chosen;
      fetch('/api/public/my-shift',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
        .then(function(r){return r.json();})
        .then(function(j){
          if(j && j.ok){ cur.shift=j.shift; renderShift(cur); }
          else { save.disabled=false; save.textContent='تأكيد ورديتي';
            if(j && j.error==='locked' && j.shift){ cur.shift=j.shift; renderShift(cur); }
            else showErr('مش عارفين نسجل ورديتك دلوقتي. جرب تاني أو كلّم مسؤول النقل.'); }
        })
        .catch(function(){ save.disabled=false; save.textContent='تأكيد ورديتي'; showErr('حصل خطأ، جرب تاني.'); });
    };
  }

  async function find(){
    showErr(''); edCard.classList.add('hidden'); edOk.classList.add('hidden');
    var q=(edQ.value||'').trim();
    if(!q){showErr('اكتب الكود أو اسمك الثلاثي.');return;}
    var isCode=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(q);
    if(!isCode && q.split(/\s+/).filter(Boolean).length<3){showErr('اكتب اسمك ثلاثي.');return;}
    edFind.disabled=true; edFind.textContent='بيدوّر…';
    try{
      var r=await fetch('/api/public/my-line',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(isCode?{code:q}:{name:q})});
      var d=await r.json();
      if(r.status===429){showErr('محاولات كتير من الجهاز ده، استنى شوية وجرب تاني.');return;}
      if(!d.found){showErr(d.multi?'البيانات دي مطابقة لأكتر من تسجيل. اكتب الكود.':'مفيش تسجيل مطابق. راجع الكود أو اسمك الثلاثي.');return;}
      curQuery=q; render(d);
    }catch(e){showErr('حصل خطأ، جرب تاني.');}
    finally{ edFind.disabled=false; edFind.textContent='اعرض تسجيلي'; }
  }

  async function save(){
    if(!cur) return;
    var stop=(edStop.value||'').trim();
    if(!edLineId){showErr('اختار خط السير');return;}
    if(!stop||stop.length<2){showErr('اختار محطتك من نقط الخط');return;}
    var l=lineById(edLineId), off=(l&&l.officialStops)||[];
    if(edLineId!==curLineId && off.length && !off.some(function(x){return x.trim()===stop;})){
      showErr('الخط الجديد ليه نقط — اختار محطتك من نقط الخط الجديد'); return;
    }
    showErr('');
    var isReq=!!cur.locked;
    edSave.disabled=true; edSave.textContent=isReq?'بيتبعت…':'بيتحفظ…';
    try{
      var isCodeQ=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      var body=isCodeQ?{code:curQuery}:{name:curQuery};
      body.lineId=edLineId; body.stop=stop;
      var r=await fetch(isReq?'/api/public/my-request':'/api/public/my-stop',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      var d=await r.json();
      if(r.status===429){showErr('محاولات كتير من الجهاز ده، استنى شوية وجرب تاني.');return;}
      if(!d.ok){
        if(d.error==='locked'){ cur.locked=true; render(cur); showErr('تسجيلك اتعدل مرة واحدة، التعديل الجديد بيتبعت كطلب للمسؤول.'); return; }
        if(d.error==='line'){ showErr('الخط ده مش متاح، اختار خط تاني.'); return; }
        if(d.error==='stopPick'){ showErr('اختار محطة من نقط الخط.'); return; }
        showErr('مفيش تسجيل مطابق. راجع الكود.'); return;
      }
      if(isReq){
        cur.pending={toLine:d.toLine||'',toStop:d.toStop||''};
        render(cur);
        $('edOkBig').textContent='تم إرسال الطلب ✔';
        edOkMsg.textContent='الخط: '+(d.toLine||'')+' · المحطة: '+d.toStop+' — مستني موافقة مسؤول النقل.';
        edOk.classList.remove('hidden');
        setTimeout(function(){edOk.scrollIntoView({behavior:'smooth',block:'center'});},120);
        return;
      }
      cur.stop=d.stop; cur.line=d.line||cur.line; if(!d.unchanged) cur.locked=true;
      render(cur);
      $('edOkBig').textContent='تم الحفظ ✔';
      if(d.unchanged){ edOkMsg.textContent='تسجيلك زي ما هو ✔'; }
      else if(d.official===false){ edOkMsg.textContent='تم الحفظ على خط «'+(d.line||'')+'». النقطة دي مش في نقط الخط الرسمية، هيراجعها مسؤول النقل.'; }
      else { edOkMsg.textContent='خط السير: '+(d.line||'')+' · المحطة: '+d.stop; }
      edOk.classList.remove('hidden');
      setTimeout(function(){edOk.scrollIntoView({behavior:'smooth',block:'center'});},120);
    }catch(e){showErr('حصل خطأ، جرب تاني.');}
    finally{ edSave.disabled=false; edSave.textContent=cur&&cur.locked?'إرسال طلب تعديل':'حفظ التعديل'; }
  }

  edFind.addEventListener('click',find);
  edQ.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();find();}});
  edSave.addEventListener('click',save);

  function formOpen(){return root.classList.contains('form-open');}
  document.addEventListener('click',function(e){
    if(e.target.closest('#mdGoReg')){
      e.preventDefault(); e.stopPropagation();
      if(formOpen()){ root.classList.remove('form-open'); return; }
      root.classList.add('form-open');
      if(body) body.classList.add('hidden');
      setTimeout(function(){var t=f.getBoundingClientRect().top+window.pageYOffset-200;window.scrollTo({top:t,behavior:'smooth'});},30);
    }
  },true);

  /* ---------- لوحة المسؤول: طلبات تعديل الخطوط ---------- */
  var mmBtn=document.getElementById('mmBtn'), adminView=document.getElementById('adminView');
  if(mmBtn&&adminView){
    var rqBtn=document.createElement('button');
    rqBtn.type='button';rqBtn.id='rqBtn';rqBtn.className='btn small ghost';
    rqBtn.innerHTML='<span>طلبات التعديل</span> <span class="badge hidden" id="rqCount"></span>';
    mmBtn.parentNode.insertBefore(rqBtn,mmBtn.nextSibling);
    var mb=document.createElement('div');mb.className='modal-bg hidden';mb.id='rqModal';
    mb.innerHTML='<div class="modal-card"><div class="modal-head"><h2>طلبات تعديل الخطوط</h2>'
      +'<button class="icon-btn" id="rqClose" type="button">✕</button></div>'
      +'<div class="mut" style="margin-bottom:8px;font-size:12.5px">الطلبات اللي الموظفين بعتوها بعد ما استخدموا تعديلهم الواحد.</div>'
      +'<div class="modal-list" id="rqList"></div></div>';
    document.body.appendChild(mb);
    var rqList=document.getElementById('rqList'), rqCount=document.getElementById('rqCount');
    function escH(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
    function whenH(iso){ try{ var d=new Date(iso); return d.toLocaleDateString('ar-EG')+' '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}); }catch(e){ return ''; } }
    async function loadRequests(){
      try{
        var r=await fetch('/api/admin/requests'); if(!r.ok) return;
        var d=await r.json(); var items=d.items||[];
        if(items.length){ rqCount.textContent=items.length; rqCount.classList.remove('hidden'); }
        else rqCount.classList.add('hidden');
        if(!items.length){ rqList.innerHTML='<div class="mut" style="text-align:center;padding:14px">مفيش طلبات معلّقة</div>'; return; }
        rqList.innerHTML=items.map(function(q){
          return '<div class="card" style="margin:0">'
            +'<div class="line-head"><span class="nm">'+escH(q.name)+'</span><span class="badge">'+escH(q.code||'—')+'</span></div>'
            +'<div style="margin-top:8px;font-size:12.5px;line-height:1.95">'
            +'<div>من: <b>'+escH(q.fromLine||'—')+'</b> · '+escH(q.fromStop||'—')+'</div>'
            +'<div>إلى: <b>'+escH(q.toLine||'—')+'</b> · '+escH(q.toStop||'—')+'</div>'
            +'<div class="mut" style="font-size:11px">'+escH(whenH(q.at))+'</div></div>'
            +'<div style="display:flex;gap:8px;margin-top:10px">'
            +'<button class="btn small" type="button" data-acc="'+escH(q.id)+'">قبول</button>'
            +'<button class="btn small ghost" type="button" data-rej="'+escH(q.id)+'">رفض</button>'
            +'</div></div>';
        }).join('');
      }catch(e){}
    }
    async function decide(id,acc){
      try{
        await fetch(acc?'/api/admin/request/accept':'/api/admin/request/reject',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id})});
        await loadRequests();
        if(acc && typeof loadAdmin==='function'){ try{ await loadAdmin(); }catch(e){} }
      }catch(e){}
    }
    rqList.addEventListener('click',function(e){
      var a=e.target.closest('[data-acc]'), j=e.target.closest('[data-rej]');
      if(a){ e.preventDefault(); a.disabled=true; decide(a.getAttribute('data-acc'),true); }
      if(j){ e.preventDefault(); j.disabled=true; decide(j.getAttribute('data-rej'),false); }
    });
    rqBtn.addEventListener('click',function(){ mb.classList.remove('hidden'); rqList.innerHTML='<div class="mut">…</div>'; loadRequests(); });
    document.getElementById('rqClose').addEventListener('click',function(){ mb.classList.add('hidden'); });
    mb.addEventListener('click',function(e){ if(e.target===mb) mb.classList.add('hidden'); });
    new MutationObserver(function(){ if(!adminView.classList.contains('hidden')) loadRequests(); })
      .observe(adminView,{attributes:true,attributeFilter:['class']});
    /* polling متوقّف لما التاب يبقى مخفي: التاب المخفي ميكلّفش سيرفر */
    var rqTimer = null, rqLast = 0;
    function rqVisible(){ return !adminView.classList.contains('hidden') && !document.hidden; }
    function rqTick(){
      if(!rqVisible()) return;
      var now = Date.now();
      if(now - rqLast < 60000) return;
      rqLast = now;
      loadRequests();
    }
    function rqStart(){ if(rqTimer) return; rqTimer = setInterval(rqTick, 120000); }
    function rqStop(){ if(rqTimer){ clearInterval(rqTimer); rqTimer = null; } }
    document.addEventListener('visibilitychange', function(){
      if(document.hidden){ rqStop(); return; }
      if(rqVisible()){ rqLast = 0; loadRequests(); rqStart(); }
    });
    if(!document.hidden) rqStart();
    window.__loadRequests=loadRequests;
  }
})();


;

/* ===== preview additions: per-line share link, full line editor, add/delete with rider move ===== */
(function(){
  'use strict';
  var BASE = (location.protocol === 'file:') ? 'https://elsewedy-lines-c5qw.onrender.com' : location.origin;
  function E(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function toast(msg){
    var t = document.getElementById('pvToast');
    if(!t){ t=document.createElement('div'); t.id='pvToast'; t.className='pv-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove('on'); }, 2800);
  }
  function shareUrl(line){ return BASE + '/?line=' + line.id; }
  function copyText(txt){
    return new Promise(function(res){
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){res(true);}, function(){res(false);}); }
      else res(false);
    }).then(function(ok){
      if(ok) return true;
      try{ var ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); return true; }catch(e){ return false; }
    });
  }
  function shell(title){
    var bg = document.createElement('div'); bg.className='modal-bg pv-modal';
    bg.innerHTML = '<div class="modal-card"><div class="modal-head"><h2>'+E(title)+'</h2><button class="icon-btn pv-x" type="button">\u2715</button></div><div class="modal-list pv-body"></div></div>';
    bg.addEventListener('click', function(e){ if(e.target===bg) bg.remove(); });
    bg.querySelector('.pv-x').onclick = function(){ bg.remove(); };
    document.body.appendChild(bg);
    return { bg: bg, body: bg.querySelector('.pv-body') };
  }

  /* ---------- full line editor (edit + add) ---------- */
  function openLineModal(line){
    var isNew = !line;
    var stops = line ? (line.officialStops || []).slice() : [];
    var m = shell(isNew ? 'إضافة خط جديد' : 'تعديل الخط');
    m.body.innerHTML =
      '<div class="pv-grid">'+
        '<label class="pv-lbl">اسم الخط</label>'+
        '<input class="pv-name" maxlength="120" value="'+E(line?line.name:'')+'" placeholder="مثال: العاشر الإدارية - بقاء">'+
        '<div class="pv-2">'+
          '<div><label class="pv-lbl">ميعاد القيام</label><input class="pv-time" inputmode="numeric" value="'+E(line?(line.time||'').slice(0,5):'')+'" placeholder="06:10"></div>'+
          '<div><label class="pv-lbl">السعة (كراسي)</label><input class="pv-cap" inputmode="numeric" value="'+E(line&&line.capacity?line.capacity:'')+'" placeholder="0 = بدون حد"></div>'+
        '</div>'+
        '<label class="pv-lbl">اسم السائق</label>'+
        '<input class="pv-drv" maxlength="120" value="'+E(line?line.driver||'':'')+'" placeholder="اسم السائق (اختياري)">'+
        '<label class="pv-lbl">المحطات (<span class="pv-sc">'+stops.length+'</span>)</label>'+
        '<div class="pv-chips"></div>'+
        '<div class="pv-add"><input class="pv-stnew" placeholder="اسم المحطة الجديدة"><button class="btn small pv-stadd" type="button">إضافة</button></div>'+
        '<div class="pv-err hidden"></div>'+
        '<div class="pv-actions"><button class="btn pv-save" type="button">'+(isNew?'إنشاء الخط':'حفظ التعديلات')+'</button><button class="btn small ghost pv-cancel" type="button">إلغاء</button></div>'+
        (isNew ? '' : '<div class="pv-sep"></div><div class="pv-danger"><div class="pv-dn">منطقة الخطر</div><button class="btn pv-delbtn" type="button">\u062d\u0630\u0641 \u0627\u0644\u062e\u0637</button><div class="pv-dh">هيسألك تأكيد، ولو عليه موظفين هيسألك تنقلهم على أنهي خط الأول.</div></div>')+
      '</div>';
    var chips = m.body.querySelector('.pv-chips'), sc = m.body.querySelector('.pv-sc');
    function drawChips(){
      chips.innerHTML = stops.length ? stops.map(function(s,i){ return '<span class="pv-chip">'+E(s)+' <b data-i="'+i+'">\u2715</b></span>'; }).join('')
        : '<span class="pv-note">مفيش محطات — أضف محطة واحدة على الأقل.</span>';
      sc.textContent = stops.length;
      chips.querySelectorAll('b[data-i]').forEach(function(b){ b.onclick = function(){ stops.splice(+b.dataset.i,1); drawChips(); }; });
    }
    drawChips();
    m.body.querySelector('.pv-stadd').onclick = function(){
      var inp = m.body.querySelector('.pv-stnew'), v = inp.value.trim();
      if(v.length < 2) return;
      if(!stops.some(function(x){ return x === v; })) stops.push(v);
      inp.value=''; drawChips();
    };
    m.body.querySelector('.pv-stnew').addEventListener('keydown', function(e){ if(e.key==='Enter'){ e.preventDefault(); m.body.querySelector('.pv-stadd').click(); } });
    m.body.querySelector('.pv-cancel').onclick = function(){ m.bg.remove(); };
    var delBtn = m.body.querySelector('.pv-delbtn');
    if(delBtn){
      var S = function(k,v){ delBtn.style.setProperty(k,v,'important'); };
      S('background','transparent'); S('background-image','none'); S('box-shadow','none');
      S('border','1.5px solid rgba(200,16,46,.85)'); S('color','#FF8A95');
      S('font-weight','800'); S('border-radius','12px'); S('padding','11px'); S('width','100%'); S('font-size','14px');
      delBtn.onclick = function(){ m.bg.remove(); openDeleteModal(line); };
    }
    m.body.querySelector('.pv-save').onclick = async function(){
      var err = m.body.querySelector('.pv-err'); err.classList.add('hidden');
      var name = m.body.querySelector('.pv-name').value.trim();
      var time = m.body.querySelector('.pv-time').value.trim();
      var cap  = m.body.querySelector('.pv-cap').value.trim();
      var drv  = m.body.querySelector('.pv-drv').value.trim();
      var show = function(msg){ err.textContent = msg; err.classList.remove('hidden'); };
      if(name.length < 2) return show('اسم الخط لازم يكون حرفين على الأقل.');
      if(ADMIN_DATA.lines.some(function(x){ return (!line || x.id!==line.id) && String(x.name).trim()===name; })) return show('فيه خط بنفس الاسم بالفعل.');
      if(isNew && stops.length < 1) return show('أضف محطة واحدة على الأقل.');
      if(time && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(time)) return show('الميعاد لازم يكون بالشكل 06:10.');
      this.disabled = true;
      try{
        if(isNew){
          var j = await api('/api/admin/line/add', { name: name, stops: stops });
          if(j && j.id) await api('/api/admin/line/update', { id: j.id, time: time, capacity: cap, driver: drv });
        } else {
          await api('/api/admin/line/update', { id: line.id, name: name, time: time, capacity: cap, driver: drv });
          var cur = line.officialStops || [];
          var jobs = [];
          cur.forEach(function(s){ if(stops.indexOf(s) < 0) jobs.push(api('/api/admin/line/stops', { lineId: line.id, op:'remove', name: s })); });
          stops.forEach(function(s){ if(cur.indexOf(s) < 0) jobs.push(api('/api/admin/line/stops', { lineId: line.id, op:'add', name: s })); });
          await Promise.all(jobs);
        }
        m.bg.remove();
        await loadAdmin();
        toast(isNew ? 'تم إنشاء الخط' : 'تم حفظ التعديلات');
      }catch(e){ this.disabled = false; show('مش عارف أحفظ التعديل — جرّب تاني.'); }
    };
  }

  /* ---------- delete with rider move ---------- */
  function openDeleteModal(line){
    var n = line.riders.length;
    var others = ADMIN_DATA.lines.filter(function(l){ return l.id !== line.id; });
    var m = shell('حذف الخط');
    var opts = others.map(function(l){ return '<option value="'+E(l.id)+'">'+E(l.name)+' ('+l.riders.length+')</option>'; }).join('');
    m.body.innerHTML =
      '<div class="pv-grid">'+
        '<div class="pv-warn">هتحذف الخط \u00ab'+E(line.name)+'\u00bb نهائيًا.</div>'+
        (n ? '<div class="pv-count"><b>'+n+'</b> موظف مسجل على الخط ده.</div>'+
             '<label class="pv-lbl">هينقلوا على أنهي خط؟</label>'+
             '<select class="pv-target">'+opts+'</select>'+
             '<div class="pv-note">هيتنقلوا بنفس بياناتهم (الاسم والكود والشركة) على أول محطة في الخط الجديد، وبعدها الخط يتحذف. العملية تتسجل في سجل العمليات.</div>'
           : '<div class="pv-count">مفيش موظفين على الخط، ينفع يتحذف على طول.</div>')+
        '<div class="pv-actions">'+
          '<button class="btn pv-del pv-go" type="button">'+(n ? 'انقل '+n+' موظف واحذف الخط' : 'تأكيد الحذف')+'</button>'+
          '<button class="btn small ghost pv-cancel" type="button">إلغاء</button>'+
        '</div>'+
        '<div class="pv-err hidden"></div>'+
      '</div>';
    m.body.querySelector('.pv-cancel').onclick = function(){ m.bg.remove(); };
    m.body.querySelector('.pv-go').onclick = async function(){
      var btn = this; btn.disabled = true;
      var err = m.body.querySelector('.pv-err');
      try{
        if(n){
          var target = m.body.querySelector('.pv-target').value;
          for(var i=0;i<line.riders.length;i++){
            await api('/api/admin/rider/update', { id: line.riders[i].id, lineId: target });
          }
        }
        await api('/api/admin/line/delete', { id: line.id });
        m.bg.remove(); await loadAdmin();
        toast('تم حذف الخط' + (n ? ' ونقل '+n+' موظف' : ''));
      }catch(e){ btn.disabled = false; err.textContent = 'حصلت مشكلة أثناء الحذف — مفيش تغيير اتحفظ، جرّب تاني.'; err.classList.remove('hidden'); }
    };
  }

  /* ---------- card decoration: share link + editor buttons ---------- */
  function decorateCards(){
    var box = document.getElementById('linesList'); if(!box || typeof ADMIN_DATA === 'undefined' || !ADMIN_DATA) return;
    box.querySelectorAll('.card').forEach(function(card){
      if(card.getAttribute('data-pv') === '1') return;
      var nmEl = card.querySelector('.nm'); if(!nmEl) return;
      var line = (ADMIN_DATA.lines||[]).filter(function(l){ return l.name === nmEl.textContent; })[0];
      if(!line) return;
      card.setAttribute('data-pv','1');
      var row = card.querySelector('.line-head > div:last-child') || card.querySelector('.line-head');
      var eb = card.querySelector('[data-editline]');
      if(eb){ eb.textContent = 'تعديل الخط'; eb.onclick = function(ev){ ev.stopPropagation(); openLineModal(line); }; }
      var db = card.querySelector('[data-delline]');
      if(db){ db.onclick = function(ev){ ev.stopPropagation(); openDeleteModal(line); }; }
      var tg = card.querySelector('[data-tg]');
      if(tg && !card.querySelector('[data-pvdel]')){
        var kb = document.createElement('button');
        kb.type='button'; kb.className='btn small ghost'; kb.setAttribute('data-pvdel','');
        kb.textContent = '\u062d\u0630\u0641 \u0627\u0644\u062e\u0637';
        var K = function(k,v){ kb.style.setProperty(k,v,'important'); };
        K('background','transparent'); K('background-image','none'); K('box-shadow','none');
        K('border','1.5px solid rgba(200,16,46,.75)'); K('color','#FF8A95'); K('font-weight','800');
        kb.onclick = function(ev){ ev.stopPropagation(); openDeleteModal(line); };
        tg.parentNode.insertBefore(kb, tg.nextSibling);
      }
      var sb = document.createElement('button');
      sb.type='button'; sb.className='btn small ghost'; sb.setAttribute('data-share',''); sb.textContent='نسخ لينك التسجيل';
      sb.onclick = function(ev){
        ev.stopPropagation();
        var url = shareUrl(line);
        copyText(url).then(function(){ toast('اتنسخ: ' + url); });
      };
      if(row) row.appendChild(sb);
      var bar = document.createElement('div');
      bar.className = 'pv-sharebar hidden';
      bar.innerHTML = '<code>'+E(shareUrl(line))+'</code><button class="btn small" type="button">نسخ</button>';
      bar.querySelector('button').onclick = function(ev){ ev.stopPropagation(); copyText(shareUrl(line)).then(function(){ toast('اتنسخ: ' + shareUrl(line)); }); };
      var head = card.querySelector('.line-head');
      if(head) head.parentNode.insertBefore(bar, head.nextSibling);
      sb.addEventListener('dblclick', function(){ bar.classList.toggle('hidden'); });
    });
  }
  var _renderAdmin = renderAdmin;
  renderAdmin = function(){ _renderAdmin.apply(this, arguments); try{ decorateCards(); }catch(e){} };

  /* ---------- add-line card in the toolbar opens the full editor ---------- */
  function hookAdd(){
    var ah = document.getElementById('addLineHead');
    if(ah && !ah.getAttribute('data-pvaddline')){
      ah.setAttribute('data-pvaddline','1');
      ah.onclick = function(ev){ ev.stopPropagation(); openLineModal(null); };
    }
  }
  setTimeout(hookAdd, 60);
  document.addEventListener('DOMContentLoaded', hookAdd);

  /* ---------- add-line button in the toolbar ---------- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-pvaddline]');
    if(b){ e.preventDefault(); openLineModal(null); }
  }, true);

  /* ---------- deep link: ?line=<id> preselects the line on the registration form ---------- */
  function deepLink(){
    var id = null;
    try{ id = new URLSearchParams(location.search).get('line'); }catch(e){}
    if(!id || !LINES || !LINES.length) return;
    var l = LINES.filter(function(x){ return x.id === id; })[0];
    if(!l) return;
    try{ dd1.setId(l.id); }catch(e){}
    document.documentElement.classList.add('form-open');
    setTimeout(function(){
      var f = document.getElementById('regFormCard');
      if(f) f.scrollIntoView({ block:'start' });
      toast('الخط متحدد: ' + l.name);
    }, 200);
  }
  var _loadPublic = loadPublic;
  loadPublic = async function(){ var r = await _loadPublic.apply(this, arguments); deepLink(); return r; };
  var tries = 0;
  var t = setInterval(function(){ if(LINES && LINES.length){ clearInterval(t); deepLink(); } else if(++tries > 40){ clearInterval(t); } }, 250);
})();

;

/* ===== seating panel: «الممر» (flat seat chart, selected rider marked in place) ===== */
(function(){
  var V = 'B';
  var NS='http://www.w3.org/2000/svg';
  function el(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
  function txt(x,y,s,size,fill,anchor,weight){
    var t=el('text',{x:x,y:y,'text-anchor':anchor||'middle','font-size':size,fill:fill,
      'font-family':"'Noto Kufi Arabic','Segoe UI',Tahoma,sans-serif",'font-weight':weight||400});
    t.textContent=s; return t;
  }
  function fig(cx, cy, s, cls, ri){
    var g = el('g', {'class':'seatfig '+cls, 'data-ri': (ri===undefined||ri<0?'':ri)});
    g.appendChild(el('circle',{cx:cx, cy:cy-s*0.60, r:s*0.40,'class':'fig-head'}));
    var w=s*0.74, top=cy-s*0.12, h=s*0.66, r=s*0.28;
    g.appendChild(el('path',{'d':'M '+(cx-w)+' '+(top+h)+' L '+(cx-w)+' '+(top+r)+' Q '+(cx-w)+' '+top+' '+(cx-w+r)+' '+top+
      ' L '+(cx+w-r)+' '+top+' Q '+(cx+w)+' '+top+' '+(cx+w)+' '+(top+r)+' L '+(cx+w)+' '+(top+h)+' Z','class':'fig-body'}));
    return g;
  }
  function nameOf(rid){
    try { if (rid>=0 && typeof LV_RIDERS!=='undefined' && LV_RIDERS[rid]) return String(LV_RIDERS[rid].name||''); } catch(e){}
    return '';
  }
  window.lvScene = function(cap, seatIds, standIds){
    var W=1000;
    var filled=(seatIds||[]).length;
    var total=Math.max(Math.min(cap||0,60), Math.ceil(filled/4)*4, 8);
    var rows=Math.max(2, Math.ceil(total/4));
    var pitch = V==='C' ? 96 : 88;
    var H = 150 + rows*pitch + 56;
    var svg=el('svg',{'class':'lv-scene bm-'+V,'viewBox':'0 0 '+W+' '+H,'xmlns':NS,'role':'img'});
    // shell
    svg.appendChild(el('rect',{x:24,y:18,width:W-48,height:H-36,rx:34,fill:'rgba(255,255,255,.015)',stroke:'rgba(255,255,255,.10)','stroke-width':2}));
    svg.appendChild(el('path',{'d':'M 120 20 L 880 20 L 830 92 L 170 92 Z',fill:'rgba(150,190,255,.05)',stroke:'rgba(255,255,255,.09)','stroke-width':1.4}));
    svg.appendChild(fig(110, 66, 40, 'fig-driver', -1));
    svg.appendChild(txt(880, 62, 'مقدمة الأتوبيس', 15, 'rgba(255,255,255,.28)', 'end'));
    // aisle (centre)
    var aisleX = W/2, aisleW = V==='C' ? 150 : 190;
    svg.appendChild(el('rect',{x:aisleX-aisleW/2,y:112,width:aisleW,height:H-152,rx:16,fill:'rgba(255,255,255,.012)',stroke:'rgba(255,255,255,.05)','stroke-width':1}));
    var colX = V==='C' ? [190, 380, 620, 810] : [236, 392, 608, 764];
    var y0=132, sW = V==='C' ? 182 : 138, sH= V==='C' ? 84 : 68;
    for (var r=0;r<rows;r++){
      for (var c=0;c<4;c++){
        var idx=r*4+c; if(idx>=total) continue;
        var cx=colX[c], cy=y0+r*pitch+sH/2;
        var on=idx<filled, rid = on ? (seatIds[idx]!==undefined?seatIds[idx]:-1) : -1;
        var g = el('g',{'class':'seat'+(on?' on':' empty')});
        g.appendChild(el('rect',{'class':'seat-tile',x:cx-sW/2,y:cy-sH/2,width:sW,height:sH,rx:14,
          fill: on?'rgba(104,148,232,.22)':'rgba(255,255,255,.038)',
          stroke: on?'rgba(150,192,255,.62)':'rgba(150,182,236,.32)','stroke-width': on?1.8:1.6,
          'stroke-dasharray': on?'':'7 5'}));
        if(on){
          if (V==='C'){
            g.appendChild(fig(cx, cy-12, 34, 'fig-on', rid));
            var nm = nameOf(rid);
            var short = nm.length>14 ? nm.slice(0,14)+'…' : nm;
            var nmEl=txt(cx, cy+26, short, 19, 'rgba(238,243,255,.94)', 'middle', 700); nmEl.setAttribute('textLength', String(sW-18)); nmEl.setAttribute('lengthAdjust','spacingAndGlyphs'); g.appendChild(nmEl);
          } else {
            g.appendChild(fig(cx, cy+2, 38, 'fig-on', rid));
          }
        }
        svg.appendChild(g);
      }
    }
    return {svg: new XMLSerializer().serializeToString(svg), drawn: total, rows: rows};
  };
})();

;

/* ===== rider detail: A = full-page profile, B = organised sheet ===== */
(function(){
  function L(ar, en){ try { return (lang === 'en') ? en : ar; } catch(e){ return ar; } }
  var SAVE_Y = 0, R_EL = null, PAGE = null, SHEET = null;

  function variant(){
    try { var p = new URLSearchParams(location.search).get('rdv'); return (p === 'A' || p === 'a') ? 'A' : 'B'; } catch(e){ return 'B'; }
  }
  function initials(n){
    var s = String(n || '').trim();
    if(!s) return '•';
    var parts = s.split(/\s+/);
    return (parts[0].charAt(0) + (parts[1] ? parts[1].charAt(0) : '')).slice(0,2);
  }
  function val(v, mono){
    var empty = (v === undefined || v === null || String(v).trim() === '');
    return '<span class="v' + (empty ? ' empty' : '') + (mono ? ' mono' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(v))) + '</span>';
  }
  function pRow(k, v, mono){
    return '<div class="rdp-row"><span class="k">' + esc(k) + '</span>' + val(v, mono) + '</div>';
  }
  function sCell(k, v, mono, wide){
    var empty = (v === undefined || v === null || String(v).trim() === '');
    return '<div class="rds-cell' + (wide ? ' wide' : '') + '"><span>' + esc(k) + '</span><b class="'
      + (empty ? 'empty' : '') + (mono ? ' mono' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(v))) + '</b></div>';
  }
  function lineOf(r){ try { return lvLine(r.lineId) || {}; } catch(e){ return {}; } }
  function timeOf(v){ return lvHHMM(v) || v; }

  /* ---------- shared actions ---------- */
  function doEdit(){
    var r = R_EL; close(); if(r) openEdit(r);
  }
  function doDelete(){
    var r = R_EL; if(!r) return;
    if(!confirm(t('confirmDel'))) return;
    api('/api/admin/rider/delete', { id: r.id }).then(function(){ close(); return loadAdmin(); }).catch(function(){});
  }

  /* ---------- A: full page ---------- */
  function buildPage(){
    if(PAGE) return;
    PAGE = document.createElement('div');
    PAGE.className = 'rdp hidden';
    PAGE.id = 'rdPage';
    PAGE.innerHTML = '<div class="rdp-bar">'
      + '<button class="rdp-back" type="button" id="rdpBack">\u203A</button>'
      + '<h2>' + L('بيانات الموظف','Employee details') + '</h2></div>'
      + '<div class="rdp-body" id="rdpBody"></div>'
      + '<div class="rdp-actions">'
      + '<button class="btn rd-edit" type="button" id="rdpEdit">' + L('تعديل','Edit') + '</button>'
      + '<button class="btn rd-del" type="button" id="rdpDel">' + L('مسح','Delete') + '</button></div>';
    document.body.appendChild(PAGE);
    document.getElementById('rdpBack').onclick = close;
    document.getElementById('rdpEdit').onclick = doEdit;
    document.getElementById('rdpDel').onclick = doDelete;
  }
  function renderPage(r){
    buildPage();
    var line = lineOf(r);
    var h = '<div class="rdp-hero"><div class="rdp-av">' + esc(initials(r.name)) + '</div>'
      + '<div class="rdp-id"><h1>' + (r.name ? esc(r.name) : L('من غير اسم','no name')) + '</h1>'
      + '<div class="sub"><b>#' + (r.code ? esc(r.code) : '—') + '</b>'
      + (r.company ? ' • ' + esc(r.company) : '') + '</div></div></div>';

    h += '<div class="rdp-card"><h3>' + L('بيانات أساسية','Basics') + '</h3>';
    h += pRow(L('الاسم','Name'), r.name);
    h += pRow(L('الكود','Code'), r.code, true);
    h += pRow(L('الشركة','Company'), r.company);
    h += pRow(L('القسم','Department'), r.department);
    h += pRow(L('نوع الراكب','Rider type'), r.rtype === 'external' ? L('من خارج الشركة','external') : L('موظف بالسويدي','Elsewedy employee'));
    h += pRow(L('نوع التسجيل','Registration kind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'));
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('الخط','Line') + '</h3>';
    h += pRow(L('الخط','Line'), line.name || '');
    h += pRow(L('محطة الركوب','Boarding stop'), r.stop);
    h += pRow(L('ميعاد الركوب','Boarding time'), timeOf(r.time));
    h += pRow(L('ترتيب المحطة في الخط','Stop position'), (r.stopPos !== undefined && r.stopPos !== null && +r.stopPos !== 999) ? r.stopPos : '');
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('الورديات','Shifts') + '</h3>';
    h += pRow(L('الوردية التانية — الخط','Second shift — line'), r.line2);
    h += pRow(L('الوردية التانية — المحطة','Second shift — stop'), r.stop2);
    h += pRow(L('الوردية التانية — الميعاد','Second shift — time'), timeOf(r.time2));
    h += pRow(L('الوردية التالتة — الخط','Third shift — line'), r.line3);
    h += pRow(L('الوردية التالتة — المحطة','Third shift — stop'), r.stop3);
    h += pRow(L('الوردية التالتة — الميعاد','Third shift — time'), timeOf(r.time3));
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('بيانات التسجيل','Record') + '</h3>';
    h += pRow(L('تاريخ التسجيل','Registered at'), r.createdAt ? fmtAt(r.createdAt) : '');
    h += pRow(L('رقم التسجيل','Record id'), r.id, true);
    h += pRow(L('مقفول بعد تعديل الموظف','Locked after employee edit'), r.selfLocked ? L('أيوه','yes') : L('لأ','no'));
    h += pRow(L('تاريخ تعديل الموظف','Employee edit date'), r.selfEditedAt ? fmtAt(r.selfEditedAt) : '');
    h += '</div>';
    document.getElementById('rdpBody').innerHTML = h;
    PAGE.classList.remove('hidden');
    PAGE.scrollTop = 0;
  }

  /* ---------- B: organised sheet ---------- */
  function buildSheet(){
    if(SHEET) return;
    SHEET = document.createElement('div');
    SHEET.className = 'modal-bg hidden';
    SHEET.id = 'rdsModal';
    SHEET.innerHTML = '<div class="modal-card rds-card">'
      + '<div class="modal-head"><h2>' + L('بيانات الموظف','Employee details') + '</h2>'
      + '<button class="icon-btn" type="button" id="rdsClose">\u2715</button></div>'
      + '<div class="modal-list" id="rdsBody"></div>'
      + '<div class="rds-actions">'
      + '<button class="btn rd-edit" type="button" id="rdsEdit">' + L('تعديل','Edit') + '</button>'
      + '<button class="btn rd-del" type="button" id="rdsDel">' + L('مسح','Delete') + '</button></div></div>';
    document.body.appendChild(SHEET);
    SHEET.addEventListener('click', function(e){ if(e.target === SHEET) close(); });
    document.getElementById('rdsClose').onclick = close;
    document.getElementById('rdsEdit').onclick = doEdit;
    document.getElementById('rdsDel').onclick = doDelete;
  }
  function chip(txt, mut){
    var empty = (txt === undefined || txt === null || String(txt).trim() === '');
    return '<span class="rds-chip' + (empty || mut ? ' mut' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(txt))) + '</span>';
  }
  function renderSheet(r){
    buildSheet();
    var line = lineOf(r);
    var h = '<div class="rds-sum"><div class="rds-av">' + esc(initials(r.name)) + '</div>'
      + '<div class="rds-id"><b>' + (r.name ? esc(r.name) : L('من غير اسم','no name')) + '</b>'
      + '<span>#' + (r.code ? esc(r.code) : '—') + (r.company ? ' • ' + esc(r.company) : '') + '</span></div></div>';

    h += '<div class="rds-chips">'
      + chip(line.name || L('الخط مش مسجل','line not recorded'))
      + chip(r.stop) + chip(timeOf(r.time)) + '</div>';

    h += '<div class="rds-sec">' + L('بيانات أساسية','Basics') + '</div><div class="rds-grid">';
    h += sCell(L('الشركة','Company'), r.company);
    h += sCell(L('القسم','Department'), r.department);
    h += sCell(L('نوع الراكب','Rider type'), r.rtype === 'external' ? L('من خارج الشركة','external') : L('موظف بالسويدي','Elsewedy employee'));
    h += sCell(L('نوع التسجيل','Kind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'));
    h += '</div>';

    h += '<div class="rds-sec">' + L('الخط','Line') + '</div><div class="rds-grid">';
    h += sCell(L('الخط','Line'), line.name || '', false, true);
    h += sCell(L('محطة الركوب','Boarding stop'), r.stop);
    h += sCell(L('ميعاد الركوب','Boarding time'), timeOf(r.time));
    h += sCell(L('ترتيب المحطة في الخط','Stop position'), (r.stopPos !== undefined && r.stopPos !== null && +r.stopPos !== 999) ? r.stopPos : '', false, true);
    h += '</div>';

    h += '<div class="rds-sec">' + L('الورديات','Shifts') + '</div><div class="rds-grid">';
    h += sCell(L('الوردية التانية — الخط','Shift 2 line'), r.line2);
    h += sCell(L('الوردية التانية — المحطة','Shift 2 stop'), r.stop2);
    h += sCell(L('الوردية التانية — الميعاد','Shift 2 time'), timeOf(r.time2));
    h += sCell(L('الوردية التالتة — الخط','Shift 3 line'), r.line3);
    h += sCell(L('الوردية التالتة — المحطة','Shift 3 stop'), r.stop3);
    h += sCell(L('الوردية التالتة — الميعاد','Shift 3 time'), timeOf(r.time3));
    h += '</div>';

    h += '<div class="rds-sec">' + L('بيانات التسجيل','Record') + '</div><div class="rds-grid">';
    h += sCell(L('تاريخ التسجيل','Registered at'), r.createdAt ? fmtAt(r.createdAt) : '');
    h += sCell(L('رقم التسجيل','Record id'), r.id, true);
    h += sCell(L('مقفول بعد تعديل الموظف','Locked'), r.selfLocked ? L('أيوه','yes') : L('لأ','no'));
    h += sCell(L('تاريخ تعديل الموظف','Employee edit date'), r.selfEditedAt ? fmtAt(r.selfEditedAt) : '');
    h += '</div>';

    document.getElementById('rdsBody').innerHTML = h;
    SHEET.classList.remove('hidden');
    document.getElementById('rdsBody').scrollTop = 0;
  }

  function open(r){
    R_EL = r;
    if(variant() === 'B') renderSheet(r); else renderPage(r);
  }
  function close(){
    var was = false;
    if(PAGE && !PAGE.classList.contains('hidden')){ PAGE.classList.add('hidden'); was = true; }
    if(SHEET && !SHEET.classList.contains('hidden')){ SHEET.classList.add('hidden'); was = true; }
    R_EL = null;
    if(was){ try { window.scrollTo(0, SAVE_Y); } catch(e){} }
  }

  var _lvBindScene = lvBindScene;
  lvBindScene = function(riders){
    _lvBindScene.apply(this, arguments);
    var box = document.getElementById('lvRiders');
    if(!box) return;
    box.onclick = function(ev){
      var el = ev.target && ev.target.closest ? ev.target.closest('.lv-r') : null;
      if(!el) return;
      var ri = +el.getAttribute('data-ri');
      if(!(ri >= 0)) return;
      var r = (typeof LV_RIDERS !== 'undefined' && LV_RIDERS[ri]) ? LV_RIDERS[ri] : null;
      if(!r) return;
      try { lvSelect(ri); } catch(e){}
      SAVE_Y = window.scrollY || window.pageYOffset || 0;
      open(r);
    };
  };
})();

/* ---------- line cards: sheet (2026-12-14) ---------- */
var LS_COL={'إيجيتك':'#4d7fd6','الألمونيوم':'#e0526b','بروفيشنال':'#E8A632','العربيه الكابلات':'#3f9c86',
 'الاسلاك':'#5f8ed0','المتحدة للصناعات':'#b07a3c','الهندسية':'#a273b5','بيدي وير':'#7fa3c0','العالمية':'#3f9fa8'};
function lsHH(v){ var m=String(v==null?'':v).match(/^(\d{1,2}):(\d{2})/); return m?(('0'+m[1]).slice(-2)+':'+m[2]):''; }
function lsBuild(){
  if (document.getElementById('lsSheet')) return;
  var d=document.createElement('div'); d.id='lsSheet';
  d.innerHTML='<div class="ls-scrim" data-ls-close></div>'+
    '<div class="ls-panel" role="dialog" aria-modal="true">'+
      '<div class="ls-hd">'+
        '<button class="ls-back" type="button" data-ls-close aria-label="رجوع"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>'+
        '<div class="ls-t"><h2 id="lsName"></h2><div class="ls-meta" id="lsMeta"></div></div>'+
        '<span class="ls-adm">الإدارة</span>'+
      '</div>'+
      '<div class="ls-body" id="lsBody"></div>'+
    '</div>';
  document.body.appendChild(d);
  d.addEventListener('click',function(e){ if(e.target.closest('[data-ls-close]')) lsClose(); });
}
function lsDetailHTML(l){
  var rs=l.riders||[], g={}, order=[];
  rs.forEach(function(r){ var s=r.stop||'بدون محطة'; if(!g[s]){g[s]=[];order.push(s);} g[s].push(r); });
  var cm={}; rs.forEach(function(r){var c=r.company||'—'; cm[c]=(cm[c]||0)+1;});
  var cs=Object.keys(cm).map(function(k){return [k,cm[k]];}).sort(function(a,b){return b[1]-a[1];});
  var h='<div class="ls-stats">'+
    '<div><b class="num">'+rs.length+'</b><span>مسجل</span></div>'+
    '<div><b class="num">'+l.stops.length+'</b><span>محطة على الخط</span></div>'+
    '<div><b class="num">'+order.length+'</b><span>محطة فيها مسجلين</span></div>'+
    '<div><b class="num">'+(lsHH(l.time)||'—')+'</b><span>ميعاد الخط</span></div>'+
    '</div>';
  if(cs.length) h+='<div class="ls-comps">'+cs.map(function(c){
    return '<div><i style="background:'+(LS_COL[c[0]]||'#8fa0b8')+'"></i>'+esc(c[0])+'<b class="num">'+c[1]+'</b></div>';}).join('')+'</div>';
  h+='<div class="ls-pl"><div class="ls-plh"><span>المسجلين على الخط</span><b class="num">'+rs.length+'</b></div>';
  if(!rs.length) h+='<div class="ls-empty">'+t('noRiders')+'</div>';
  var j=0;
  order.forEach(function(s){
    h+='<div class="ls-grp"><span>'+esc(s)+'</span><b class="num">'+g[s].length+'</b></div>';
    h+=g[s].map(function(r){
      var times=[r.time,r.time2,r.time3].map(lsHH).filter(Boolean), uniq=[];
      times.forEach(function(x){ if(uniq.indexOf(x)<0) uniq.push(x); });
      var sub=[r.department||'', r.kind==='flex'?t('kFlex'):t('kFixed')].filter(Boolean).join(' · ');
      return '<div class="ls-per" style="--j:'+(j>18?18:j++)+'">'+
        '<span class="ls-code num">'+(r.code?esc(r.code):'—')+'</span>'+
        '<span class="ls-pn">'+esc(r.name)+'</span>'+
        '<span class="ls-pc"><i style="background:'+(LS_COL[r.company]||'#8fa0b8')+'"></i>'+esc(r.company||'—')+'</span>'+
        '<span class="ls-ps">'+esc(sub)+'</span>'+
        '<span class="ls-tm num">'+(uniq.length?uniq.join(' · '):'—')+'</span>'+
        '</div>';
    }).join('');
  });
  h+='</div>';
  h+='<div class="ls-foot"><button class="btn small" type="button" id="lsFull">الجدول الكامل والتعديل</button></div>';
  return h;
}
function openLineSheet(l){
  lsBuild();
  var sh=document.getElementById('lsSheet');
  document.getElementById('lsName').textContent=l.name;
  document.getElementById('lsMeta').textContent=[l.stops.length+' محطة', l.time?('ميعاد '+lsHH(l.time)):'', l.carType||'', l.tripStatus||''].filter(Boolean).join(' · ');
  document.getElementById('lsBody').innerHTML=lsDetailHTML(l);
  sh.classList.add('on'); document.body.style.overflow='hidden';
  document.getElementById('lsBody').scrollTop=0;
  var b=document.getElementById('lsFull');
  if(b) b.onclick=function(){ var id=l.id; lsClose(); openLine(id); };
}
function lsClose(){
  var sh=document.getElementById('lsSheet'); if(!sh) return;
  sh.classList.remove('on'); document.body.style.overflow='';
}
'use strict';
const $ = id => document.getElementById(id);
const I = {
  ar:{heroEyebrow:'خدمات النقل الداخلي',heroTitle:'سجّل خط سيرك',heroLede:'اختار الخط، حدّد محطة الركوب والميعاد، وأكّد بياناتك في صفحة واحدة.',heroStatus:'الخدمة متاحة · تسجيل في خط سير',row1t:'تسجيل في خط سير',row1s:'للموظفين الجدد على الخط',row2s:'لو عندك تسجيل موجود',secRide:'بيانات الركوب',secEmp:'بيانات الموظف',title:'خطوط سير العربيات',subtitle:'السويدي إيجيتك — تسجيل الموظفين في خطوط النقل',regTitle:'تسجيل في خط سير',regHint:'اختار الخط ومحطة الركوب واكتب بياناتك. هتظهر في قايمة الخط فورًا.',fType:'نوع الراكب',tEmp:'موظف بالسويدي',tExt:'من خارج الشركة',fLine:'خط السير',fStop:'محطة الركوب',stopPh:'اكتب محطة الركوب',fTime:'ميعاد الركوب',fName:'الاسم',fCode:'الكود',fCodeOpt:'الكود (اختياري)',fCompany:'الشركة',fDept:'القسم',deptPh:'اكتب القسم',companyNote:'الشركة: السويدي (تلقائي)',companyEmp:'السويدي',badgeExt:'خارجي',fKind:'الحالة',companiesTitle:'شركات السويدي التابعة',compAdd:'إضافة',compPh:'اسم الشركة الجديدة',confirmCompDel:'تمسح الشركة دي من القايمة؟',kFixed:'ثابت',kFlex:'متغير',kindNote:'ثابت: بتنزل وردية أولى ثابتة كل يوم.\nمتغير: بتنزل ورديات مختلفة (ورادي).',shift2:'الوردية التانية',shift3:'الوردية التالتة',errStop2:'اكتب محطة الركوب في الوردية التانية',errTime2:'اختار ميعاد الركوب في الوردية التانية',errStop3:'اكتب محطة الركوب في الوردية التالتة',errTime3:'اختار ميعاد الركوب في الوردية التالتة',errLine2:'اختار خط الوردية التانية',errLine3:'اختار خط الوردية التالتة',colLine2:'خط الوردية التانية',colStop2:'محطة الوردية التانية',colTime2:'ميعاد الوردية التانية',colLine3:'خط الوردية التالتة',colStop3:'محطة الوردية التالتة',colTime3:'ميعاد الوردية التالتة',submit:'تسجيل',done:'تم التسجيل ✔',again:'تسجيل موظف تاني',adminLogin:'دخول المسؤول',adminSub:'متابعة الخطوط وتسجيل الحضور',qrDl:'تحميل الكود',loginTitle:'دخول المسؤول',loginHint:'المنطقة دي لمسؤول النقل بس',fRole:'نوع الحساب',roleAdmin:'مسؤول',roleViewer:'متابع',fUser:'اسم المستخدم',fPass:'كلمة السر',loginBtn:'دخول',loginErr:'بيانات الدخول غير صحيحة',back:'رجوع للتسجيل',sLines:'خط نشط',sRiders:'موظف مسجل',sToday:'سجل النهارده',expAll:'تنزيل Excel كل الخطوط',logout:'خروج',foot:'ELSEWEDY ELECTRIC — Egytech Transport Lines',qrHint:'امسح الكود تفتح الموقع على موبايلك',searchPh:'ابحث عن الخط…',empSearchPh:'ابحث عن موظف بالاسم أو الكود…',stopLabel:'المحطة',stopSearchPh:'ابحث عن محطة أو اختار من القائمة…',stopsAll:'كل المحطات',stopNone:'مفيش موظفين على محطة بالاسم ده',selfTitle:'عدّل محطة ركوبك',selfLocked:'محطتك اتعدلت مرة واحدة ومقفولة. لو محتاج تغيير تاني كلم مسؤول النقل.',selfLockedHead:'تم تعديل المحطة',unlockBtn:'فتح التعديل للموظف',lockedBadge:'مقفول بعد تعديل الموظف',selfQueryLbl:'كودك أو اسمك الثلاثي',stopOther:'مش لاقي نقطتي - هكتبها',stopWarn:'النقطة دي مش في نقط الخط الرسمية. هتتسجل عادي وهنبلّغ مسؤول النقل يراجعها.',selfSavedWarn:'تم الحفظ. النقطة دي مش في نقط الخط الرسمية، هيراجعها مسؤول النقل.',selfHint:'اكتب كودك أو اسمك الثلاثي — واحد منهم يكفي.',selfMultiName:'الاسم ده مطابق لأكتر من تسجيل. اكتب كودك بدل الاسم.',selfNeedBoth:'البيانات دي مطابقة لأكتر من تسجيل. اكتب الكود والاسم الثلاثي مع بعض.',selfContactAdmin:'محتاج مسؤول النقل يساعدك في الحالة دي — كلم مسؤول النقل.',selfNeedOne:'اكتب الكود أو اسمك الثلاثي.',selfBtn:'اعرض تسجيلي',selfNotFound:'مفيش تسجيل مطابق. راجع الكود أو اكتب اسمك الثلاثي زي ما سجلت.',selfMulti:'البيانات دي مطابقة لأكتر من تسجيل. راجع الكود بتاعك.',selfCurrent:'محطتك الحالية',selfPick:'اختار محطتك الصح من نقط الخط',selfSave:'حفظ المحطة',selfSaved:'تم تحديث محطتك ✔',selfNoStops:'الخط ده مش محددله نقط لسه. كلم مسؤول النقل.',selfSame:'محطتك مطابقة لنقط الخط ✔',selfSaving:'بيتحفظ…',noMatch:'لا يوجد خط بهذا الاسم',pickLine:'— اختار الخط —',pickCompany:'اختار الشركة',pickStop:'— اختار المحطة —',fillAll:'املأ البيانات المطلوبة واختار الخط والمحطة',dup:'الكود ده مسجل قبل كده في خط: ',time:'الميعاد',stop:'المحطة',line:'الخط',active:'شغال',suspended:'موقوف',riders:'موظف',noRiders:'لسه مفيش موظفين مسجلين في الخط ده',expOne:'Excel',del:'مسح',suspend:'إيقاف',activate:'تشغيل',confirmDel:'تمسح الموظف ده؟',colCode:'الكود',colName:'الاسم',colCompany:'الشركة',colDept:'القسم',colStop:'محطة الركوب بالتحديد',colTime:'ميعاد الركوب',hStop:'المحطة',hTime:'الميعاد',hName:'الاسم',hCode:'الكود',hComp:'الشركة',hDept:'القسم',hKind:'الحالة',hL2:'خط 2',hS2:'محطة ٢',hT2:'ميعاد ٢',hL3:'خط 3',hS3:'محطة ٣',hT3:'ميعاد ٣',colKind:'الحالة',errName:'اكتب اسم صحيح (٣ حروف على الأقل)',errCode:'اكتب كود صحيح (أرقام بس، رقمين على الأقل)',errCompany:'اكتب اسم الشركة',errStop:'اكتب محطة الركوب',errStopPick:'اختار محطتك من القايمة',mmBtn:'نقط مش مطابقة',mmTitle:'محطات مش من نقط الخط',mmEmpty:'كل المحطات مطابقة',mmHint:'دول موظفين محطة نزولهم مش موجودة في نقط خطهم اللي في الشيت. افتح تعديل الموظف واختارله محطة من القايمة.',lineStopsBtn:'نقط الخط',lineStopsTitle:'النقط اللي الموظف يختار منها (إجباري)',lineStopsEmpty:'مفيش نقط محددة — الموظف بيكتب محطته بنفسه',confirmStopDel:'تحذف النقطة دي من قايمة اختيار الموظفين؟ بيانات الموظفين نفسها مش هتتغير.',stopRenamePh:'اسم النقطة الجديد',errTime:'اختار ميعاد الركوب',errDept:'اكتب القسم',errLine:'اختار خط السير',timePh:'مثال: 07:30 أو 7',pwTitle:'تغيير كلمة السر',pwNewPh:'كلمة السر الجديدة (٦ حروف أو أكتر)',pwBtn:'تغيير',pwShort:'كلمة السر لازم تكون ٦ حروف أو أكتر',pwDone:'اتغيرت كلمة السر ✔',pwErr:'حصل خطأ، جرب تاني',errRate:'محاولات كتير من الجهاز ده، استنى شوية وجرب تاني',errTimeBad:'الميعاد مش صحيح: الساعة من 0 لـ 23 والدقايق من 0 لـ 59',errNameTriple:'اكتب اسمك ثلاثي',fWorkplace:'شغال في شركة إيه؟',workplacePh:'اكتب اسم الشركة اللي شغال فيها',errWorkplace:'اكتب اسم الشركة اللي شغال فيها',edit:'تعديل',save:'حفظ',editTitle:'تعديل بيانات الموظف',dupWarn:'تنبيه: نفس الكود مسجل أكتر من مرة',printSheet:'طباعة كشف',searchResults:'نتايج البحث عن الموظفين',srTitle:'نتيجة البحث',srShowRiders:'عرض الموظفين',srBack:'كل النتايج',regAt:'اتسجل',mClose:'✕',mEmpty:'مفيش بيانات للعرض',mStopsCount:'محطة',mRidersCount:'موظف',dlApp:'تحميل التطبيق',apkNote:'لو عندك التطبيق القديم متثبت على الموبايل، امسحه الأول وبعدين نزّل النسخة دي.',dlPC:'تحميل على الكمبيوتر',pcHint:'من Chrome أو Edge على الكمبيوتر: دوس على أيقونة التثبيت الصغيرة في شريط العنوان (جنب النجمة) واختار «تثبيت»',iosNote:'للآيفون: افتح الموقع في Safari واختار «إضافة إلى الشاشة الرئيسية»',trashBtn:'سلة المحذوفات',logBtn:'سجل العمليات',trashTitle:'سلة المحذوفات',trashEmpty:'السلة فاضية',restore:'استرجاع',purge:'حذف نهائي',confirmPurge:'حذف نهائي: مش هتقدر ترجعه أبدًا. متأكد؟',deletedAt:'اتمسح',logTitle:'سجل العمليات',logEmpty:'مفيش عمليات مسجلة لسه',expLog:'تنزيل CSV',statsTitle:'الإحصائيات',stAvg:'متوسط المسجلين في الخط',stDonut:'توزيع الموظفين حسب الشركة',stTop10:'أكثر ١٠ خطوط تسجيلًا',stPerCompany:'حسب الشركة',stBusiest:'حسب الخط (الأكثر تسجيلًا أولًا)',stAll:'الكل',stSortN:'الأكثر تسجيلًا ▾',stSortAZ:'أبجدي ▾',stLineH:'الخط',stRidersH:'مسجل',cap:'السعة',mapTitle:'خريطة المحطات',mapGm:'خرائط جوجل',mapFix:'حدد المكان',mapClear:'شيل التحديد',mapPick:'دوس على الخريطة في مكان المحطة',mapGuess:'مكان تقريبي متخمّن من الاسم',mapManual:'مكان محدد بالإيد',mapNoLoc:'محطات من غير مكان',mapNAuto:'تقريبي',mapNMan:'بالإيد',mapNNone:'من غير مكان',mapWorking:'بدوّر على الأماكن…',mapAutoBtn:'بحث تقريبي عن ٢٠ محطة من غير مكان',mapAutoAsk:'هيبعت أسماء المحطات بس (من غير أسماء موظفين أو أكواد أو خطوط) لخدمة OpenStreetMap عشان يخمّن مكانها. أقصى حاجة ٢٠ محطة في المرة. تكمل؟',edLineFull:'الخط ده ممتلئ حسب السعة. هتقدر تنقل الموظف برضه، بس السعة هتتعدى.',mapOffline:'الخريطة مش متاحة (مفيش اتصال بخدمة الخرائط)',mapLegendAuto:'مكان تقريبي (تخمين من الاسم)',mapLegendManual:'مكان محدد بالإيد',editLine:'تعديل الخط',lineNameLbl:'اسم الخط',lineEditHint:'تعديل اسم الخط بيفضل كل الموظفين المسجلين عليه. المحطات من زر «محطات الخط».',lineEditSave:'حفظ التعديل',lineEditCancel:'إلغاء',capSeats:'كرسي',capPh:'عدد الكراسي (اتركه فاضي لو مفيش حد)',capSave:'حفظ السعة',capFull:'ممتلئ',capNear:'قرب يمتلئ',addLineTitle:'إضافة خط جديد',lineNameLbl:'اسم الخط',lineNamePh:'مثال: العاشر الأندلس 2',stopsLbl:'المحطات (اختياري)',stopsOptHint:'لو سبتها فاضية، الموظف هيكتب محطته بنفسه عند التسجيل وبتتضاف للخط تلقائيًا',stopPh2:'اسم المحطة',addStop:'+ إضافة محطة',addLineBtn:'إضافة الخط',errLineName:'اكتب اسم الخط',errLineDup:'فيه خط بنفس الاسم',errNeedStop:'أضف محطة واحدة على الأقل',delLine:'حذف الخط',confirmDelLine:'تمسح الخط ده نهائي؟ مينفعش ترجعه.',errHasRiders:'الخط فيه موظفين مسجلين (أو في السلة)، امسحهم الأول'},
  en:{heroEyebrow:'Internal transport services',heroTitle:'Register your route',heroLede:'Pick your line, set the boarding stop and time, and confirm your details on one page.',heroStatus:'Service available · register or edit your stop',row1t:'Register on a line',row1s:'For employees new to the line',row2s:'If you already registered',secRide:'Ride details',secEmp:'Employee details',title:'Bus Line Registration',subtitle:'Elsewedy Egytech — employee transport lines',regTitle:'Register on a line',regHint:'Pick the line and boarding stop and enter your details. You appear on the line roster immediately.',fType:'Rider type',tEmp:'Elsewedy employee',tExt:'From outside',fLine:'Line',fStop:'Boarding stop',stopPh:'Type your boarding stop',fTime:'Boarding time',fName:'Name',fCode:'Code',fCodeOpt:'Code (optional)',fCompany:'Company',fDept:'Department',deptPh:'Type the department',companyNote:'Company: Elsewedy (automatic)',companyEmp:'Elsewedy',badgeExt:'external',fKind:'Status',companiesTitle:'Affiliated Elsewedy companies',compAdd:'Add',compPh:'New company name',confirmCompDel:'Remove this company from the list?',kFixed:'Fixed',kFlex:'Variable',kindNote:'Fixed: you ride the fixed first shift every day.\nVariable: you ride different shifts (rotating).',shift2:'Second shift',shift3:'Third shift',errStop2:'Enter the boarding stop for the second shift',errTime2:'Pick the boarding time for the second shift',errStop3:'Enter the boarding stop for the third shift',errTime3:'Pick the boarding time for the third shift',errLine2:'Pick the second-shift line',errLine3:'Pick the third-shift line',colLine2:'Shift-2 line',colStop2:'Shift-2 stop',colTime2:'Shift-2 time',colLine3:'Shift-3 line',colStop3:'Shift-3 stop',colTime3:'Shift-3 time',submit:'Register',done:'Registered ✔',again:'Register another employee',adminLogin:'Admin sign in',adminSub:'Manage lines and attendance',qrDl:'Download the code',loginTitle:'Admin sign in',loginHint:'This area is for the transport office only',fRole:'Account type',roleAdmin:'Admin',roleViewer:'Viewer',fUser:'Username',fPass:'Password',loginBtn:'Sign in',loginErr:'Wrong username or password',back:'Back to registration',sLines:'active lines',sRiders:'registered employees',sToday:'registered today',expAll:'Download all lines (Excel)',logout:'Sign out',foot:'ELSEWEDY ELECTRIC — Egytech Transport Lines',qrHint:'Scan the code to open the site on your phone',searchPh:'Search lines…',empSearchPh:'Search an employee by name or code…',stopLabel:'Stop',stopSearchPh:'Search a stop or pick from the list…',stopsAll:'All stops',stopNone:'No employees on a stop with that name',selfTitle:'Fix my boarding stop',selfLocked:'Your stop was already changed once and is now locked. Contact the transport office if you need another change.',selfLockedHead:'Stop already changed',unlockBtn:'Allow the employee to edit again',lockedBadge:'Locked after the employee edit',selfQueryLbl:'Your code or your triple name',stopOther:'My stop is not listed - I will type it',stopWarn:'This stop is not on the official line list. It will be saved and the transport office will review it.',selfSavedWarn:'Saved. This stop is not on the official line list; the transport office will review it.',selfHint:'Enter your code or your full triple name - one of them is enough.',selfMultiName:'This name matches more than one registration. Enter your code instead of the name.',selfNeedBoth:'These details match more than one registration. Enter the code and the triple name together.',selfContactAdmin:'This needs the transport office - please contact the transport office.',selfNeedOne:'Enter your code or your triple name.',selfBtn:'Show my registration',selfNotFound:'No matching registration. Check the code, or type your full triple name as you registered it.',selfMulti:'These details match more than one registration. Check your code.',selfCurrent:'Your current stop',selfPick:'Pick your correct stop from the line stops',selfSave:'Save stop',selfSaved:'Your stop was updated ✔',selfNoStops:'This line has no stops set yet. Contact the transport office.',selfSame:'Your stop already matches the line stops ✔',selfSaving:'Saving...',noMatch:'No line matches this name',pickLine:'— pick a line —',pickCompany:'Pick the company',pickStop:'— pick a stop —',fillAll:'Fill the required fields and pick the line and stop',dup:'This code is already registered on line: ',time:'Time',stop:'Stop',line:'Line',active:'active',suspended:'suspended',riders:'employees',noRiders:'No employees registered on this line yet',expOne:'Excel',del:'Delete',suspend:'Suspend',activate:'Activate',confirmDel:'Delete this employee?',colCode:'Code',colName:'Name',colCompany:'Company',colDept:'Department',colStop:'Exact boarding stop',colTime:'Boarding time',hStop:'Stop',hTime:'Time',hName:'Name',hCode:'Code',hComp:'Company',hDept:'Dept',hKind:'Status',hL2:'Line 2',hS2:'Stop 2',hT2:'Time 2',hL3:'Line 3',hS3:'Stop 3',hT3:'Time 3',colKind:'Status',errName:'Enter a valid name (3+ letters)',errCode:'Enter a valid code (digits only, 2+ digits)',errCompany:'Enter the company name',errStop:'Enter the boarding stop',errStopPick:'Pick your stop from the list',mmBtn:'Mismatched stops',mmTitle:'Stops not on the line list',mmEmpty:'All stops match',mmHint:'These riders have a boarding stop that is not one of the stops on their line in the sheet. Open the rider and pick a stop from the list.',lineStopsBtn:'Line stops',lineStopsTitle:'Stops employees pick from (mandatory)',lineStopsEmpty:'No stops set - employees type their stop',confirmStopDel:'Remove this stop from the picker? Rider data itself is not changed.',stopRenamePh:'New stop name',errTime:'Pick the boarding time',errDept:'Enter the department',errLine:'Pick the line',timePh:'e.g. 07:30 or 7',pwTitle:'Change password',pwNewPh:'New password (6+ characters)',pwBtn:'Change',pwShort:'Password must be at least 6 characters',pwDone:'Password changed ✔',pwErr:'Something went wrong, try again',errRate:'Too many attempts from this device, wait a bit and retry',errTimeBad:'Invalid time: hour 0-23, minute 0-59',errNameTriple:'Enter the full triple name (3 words, each 2+ letters)',fWorkplace:'Which company do you work for?',workplacePh:'Type the company you work for',errWorkplace:'Enter the company you work for',edit:'Edit',save:'Save',editTitle:'Edit employee',dupWarn:'Warning: the same code is registered more than once',printSheet:'Print sheet',searchResults:'Employee search results',srTitle:'Search results',srShowRiders:'Show employees',srBack:'All results',regAt:'Registered',mClose:'✕',mEmpty:'Nothing to show',mStopsCount:'stops',mRidersCount:'employees',dlApp:'Download the app',apkNote:'If the old app is already on your phone, delete it first, then download this one.',dlPC:'Download for PC',pcHint:'In Chrome or Edge on your computer: click the small install icon in the address bar (next to the star) and choose Install',iosNote:'On iPhone: open the site in Safari and choose "Add to Home Screen"',trashBtn:'Trash',logBtn:'Activity log',trashTitle:'Trash',trashEmpty:'Trash is empty',restore:'Restore',purge:'Delete forever',confirmPurge:'Delete forever? This cannot be undone.',deletedAt:'deleted',logTitle:'Admin activity log',logEmpty:'No actions recorded yet',expLog:'Download CSV',statsTitle:'Statistics',stAvg:'Avg per line',stDonut:'Employees by company',stTop10:'Top 10 lines',stPerCompany:'By company',stBusiest:'By line (busiest first)',stAll:'All',stSortN:'Most registered ▾',stSortAZ:'A-Z ▾',stLineH:'Line',stRidersH:'Registered',cap:'Capacity',mapTitle:'Stops map',mapGm:'Google Maps',mapFix:'Set location',mapClear:'Clear pin',mapPick:'Tap the map where the stop is',mapGuess:'Approximate, guessed from the name',mapManual:'Set by hand',mapNoLoc:'Stops without a location',mapNAuto:'approximate',mapNMan:'by hand',mapNNone:'no location',mapWorking:'looking up places…',mapAutoBtn:'Approximate lookup for 20 stops without a location',mapAutoAsk:'This sends only the stop names (no employee names, codes or lines) to OpenStreetMap to guess a location. At most 20 stops per click. Continue?',edLineFull:'This line is full by capacity. You can still move the employee, but it will go over capacity.',mapOffline:'Map unavailable (no connection to the map service)',mapLegendAuto:'Approximate (guessed from the name)',mapLegendManual:'Set by hand',editLine:'Edit line',lineNameLbl:'Line name',lineEditHint:'Renaming keeps all registered employees on the line. Edit stops with the line stops button.',lineEditSave:'Save changes',lineEditCancel:'Cancel',capSeats:'seats',capPh:'Seat count (empty = no limit)',capSave:'Save capacity',capFull:'Full',capNear:'Almost full',addLineTitle:'Add a new line',lineNameLbl:'Line name',lineNamePh:'e.g. 10th Andalus 2',stopsLbl:'Stops (optional)',stopsOptHint:'If left empty, the employee types the stop when registering and it is added to the line automatically',stopPh2:'Stop name',addStop:'+ Add stop',addLineBtn:'Add the line',errLineName:'Enter the line name',errLineDup:'A line with this name already exists',errNeedStop:'Add at least one stop',delLine:'Delete line',confirmDelLine:'Delete this line forever? This cannot be undone.',errHasRiders:'The line has registered employees (or in trash), remove them first'}
};
let lang = localStorage.getItem('els-lang') || 'ar';
const t = k => (I[lang] && I[lang][k]) || I.ar[k] || k;
/* مفاتيح الفورم المحسّن: تحقق شامل + تلميحات الميعاد */
Object.assign(I.ar, {
  errKind: 'اختار الحالة: ثابت أو متغير',
  errStartShift: 'اختار ورديتك الحالية عشان تكمل التسجيل',
  timeFormats: 'الصيغ المقبولة: 07:30 أو 7:30 أو 7 — الساعة من 0 لـ 23 والدقايق من 0 لـ 59',
  errSumTitle: 'فيه {n} حاجة محتاجة تتظبط قبل التسجيل',
  errSumOne: 'فيه حاجة واحدة محتاجة تتظبط قبل التسجيل'
});
Object.assign(I.en, {
  errKind: 'Choose your status: fixed or variable',
  errStartShift: 'Pick your current shift to finish registering',
  timeFormats: 'Accepted: 07:30, 7:30 or 7 - hour 0-23, minutes 0-59',
  errSumTitle: 'Fix {n} things before registering',
  errSumOne: 'Fix one thing before registering'
});
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
  dd1.setField(); dd2.setField(); dd3.setField();
  if (LINES.length) { dd1.fill($('lineSearch').value); dd2.fill($('line2Search').value); dd3.fill($('line3Search').value); }
  if (ADMIN_DATA) { renderAdmin(); renderEmpSearch(); }
}
function applyTheme(){
  const th = document.documentElement.dataset.theme;
  $('themeBtn').textContent = th === 'dark' ? '☀' : '🌙';
}
$('langBtn').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('els-lang', lang); applyLang();  if (typeof syncCodeRow === 'function') syncCodeRow(); };
$('themeBtn').onclick = () => { const th = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = th; localStorage.setItem('els-theme', th); applyTheme(); };

async function api(p, body){
  const r = await fetch(p, body !== undefined ? { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) } : undefined);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || 'err'); e.payload = j; e.status = r.status; throw e; }
  return j;
}

/* ---------- registration ---------- */
let LINES = [], kind = null;
let COMPANIES = [];
async function loadPublic(){
  const j = await api('/api/public/lines');
  LINES = j.lines;
  COMPANIES = j.companies || [];
  fillCompanySel();
  dd1.fill(''); dd2.fill(''); dd3.fill('');
}
function fillCompanySel(){
  const s = $('companySel'); s.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = ''; ph.textContent = t('pickCompany'); ph.disabled = true; ph.selected = true;
  s.appendChild(ph);
  COMPANIES.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; s.appendChild(o); });
  fillWorkplaceSel();
}
function fillWorkplaceSel(){
  const s = $('workplaceSel'); if (!s) return;
  const cur = s.value;
  s.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = ''; ph.textContent = t('pickCompany'); ph.disabled = true; ph.selected = true;
  s.appendChild(ph);
  COMPANIES.filter(c => c !== 'بروفيشنال').forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; s.appendChild(o); });
  if (cur && [...s.options].some(o => o.value === cur)) s.value = cur;
}
/* شكل: لما القايمة تفتح — نضبط السكرول ونبين مؤشر «فيه المزيد» (شكل بس) */
function ddOpenFX(field, panel, list){
  if (!field || !panel || !list) return;
  if (!list.__fxScroll){
    list.__fxScroll = 1;
    list.addEventListener('scroll', function(){
      panel.classList.toggle('has-more', list.scrollHeight - list.scrollTop - list.clientHeight > 8);
    }, { passive: true });
  }
  var r = field.getBoundingClientRect();
  if (r.top < 96) window.scrollBy(0, r.top - 96);
  var pr = panel.getBoundingClientRect();
  var room = window.innerHeight - pr.top - 12;
  if (pr.height > room){
    var maxUp = Math.max(0, field.getBoundingClientRect().top - 96);
    var d = Math.min(pr.height - room, maxUp);
    if (d > 0) window.scrollBy(0, d);
  }
  list.scrollTop = 0;
  panel.classList.toggle('has-more', list.scrollHeight > list.clientHeight + 8);
}
function makeLineDD(p){
  const DD = $('line' + p + 'DD'), field = $('line' + p + 'Field'), panel = $('line' + p + 'Panel'), search = $('line' + p + 'Search'), list = $('line' + p + 'List'), val = $('line' + p + 'FieldVal');
  const st = { id: null };
  function setField(){
    const l = LINES.find(x => x.id === st.id);
    val.textContent = l ? l.name : t('pickLine');
    field.classList.toggle('has-val', !!l);
  }
  function open(o){
    panel.hidden = !o;
    field.classList.toggle('open', o);
    if (o){ fill(search.value); ddOpenFX(field, panel, list); setTimeout(() => search.focus(), 60); }
    else panel.classList.remove('has-more');
  }
  function fill(q){
    list.innerHTML = '';
    const qq = (q || '').trim();
    const items = LINES.filter(l => !qq || l.name.includes(qq));
    if (!items.length){ const em = document.createElement('div'); em.className = 'line-empty'; em.textContent = t('noMatch'); list.appendChild(em); return; }
    items.forEach(l => {
      const d = document.createElement('div');
      d.className = 'line-opt' + (l.id === st.id ? ' on' : '');
      var _m = l.shared ? t('lShared') : [l.carType, l.tripStatus].filter(Boolean).join(' · ');
      d.textContent = l.name + (_m ? ' — ' + _m : '');
      d.setAttribute('role','option');
      d.onclick = () => { st.id = l.id; setField(); field.classList.remove('field-err'); open(false); syncStopPickers(); };
      list.appendChild(d);
    });
  }
  field.addEventListener('click', () => open(panel.hidden));
  field.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(panel.hidden); } });
  document.addEventListener('click', e => { if (!e.target.closest('#' + DD.id)) open(false); });
  search.addEventListener('input', e => fill(e.target.value));
  return { getId: () => st.id, setId: v => { st.id = v; setField(); syncStopPickers(); }, fill, setField, open };
}
const dd1 = makeLineDD('');
const dd2 = makeLineDD('2');
const dd3 = makeLineDD('3');
function curLine(){ return LINES.find(l => l.id === dd1.getId()) || null; }
/* stop picker: when a line has official stops (from Ibrahim's sheet) the free-text stop
   becomes a mandatory select of exactly those stops; lines without a sheet list keep free text. */
function fillStopPicker(selId, inpId, line){
  const sel = $(selId), inp = $(inpId);
  if (!sel || !inp) return;
  const off = (line && Array.isArray(line.officialStops)) ? line.officialStops : [];
  /* manual entry: the select stays hidden; the text box gets the official stops as optional suggestions
     and a soft (non-blocking) warning when the typed stop is not on the official list. */
  sel.classList.add('hidden'); sel.classList.remove('field-err'); sel.innerHTML = '';
  inp.classList.remove('hidden');
  let dl = $(selId + 'DL');
  if (!dl) { dl = document.createElement('datalist'); dl.id = selId + 'DL'; inp.parentNode.insertBefore(dl, inp.nextSibling); }
  dl.innerHTML = off.map(x => '<option value="' + esc(x) + '"></option>').join('');
  if (off.length) inp.setAttribute('list', dl.id); else inp.removeAttribute('list');
  let note = $(selId + 'Note');
  if (!note) { note = document.createElement('div'); note.id = selId + 'Note'; note.className = 'mut hidden'; note.style.cssText = 'color:#e0a252;font-size:12px;margin-top:4px'; inp.parentNode.insertBefore(note, dl.nextSibling); }
  note.textContent = t('stopWarn');
  const chk = () => { const v = inp.value.trim(); note.classList.toggle('hidden', !(off.length && v.length >= 2 && !off.some(x => normQ(x) === normQ(v)))); };
  inp.oninput = chk; inp.onchange = chk; chk();
}
const OTHER = '__other__';
function stopPickerOn(selId){ const s = $(selId); return !!s && !s.classList.contains('hidden'); }
function stopValue(selId, inpId){ return (stopPickerOn(selId) && $(selId).value !== OTHER ? $(selId).value : $(inpId).value).trim(); }
function syncStopPickers(){
  fillStopPicker('stopSel', 'stopIn', curLine());
  fillStopPicker('stop2Sel', 'stop2In', LINES.find(l => l.id === dd2.getId()) || null);
  fillStopPicker('stop3Sel', 'stop3In', LINES.find(l => l.id === dd3.getId()) || null);
}

let STAT_MODE = '', STAT_LINE = null;
function riderRow(r, lineName){
  return `<div class="mrow"><div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span></div>` +
    `<div class="t2">${esc(r.company || '')}${r.department ? ' • ' + esc(r.department) : ''}<br>` +
    `${t('line')}: ${esc(lineName)} • ${t('stop')}: ${esc(r.stop || '')} • ${t('time')}: ${esc((r.time || ''))} • ${r.kind === 'flex' ? t('kFlex') : t('kFixed')}${r.stop2 ? '<br>' + t('shift2') + ': ' + esc(r.line2 || '') + ' • ' + esc(r.stop2) + ' • ' + esc((r.time2 || '')) + '<br>' + t('shift3') + ': ' + esc(r.line3 || '') + ' • ' + esc(r.stop3 || '') + ' • ' + esc((r.time3 || '')) : ''}</div></div>`;
}
function renderStatList(){
  const q = ($('statSearch').value || '').trim();
  const list = $('statList'); list.innerHTML = '';
  const today = new Date().toDateString();
  let html = '';
  if (STAT_MODE === 'linelist') {
    const nq2 = normQ(q);
    const ls = ADMIN_DATA.lines.filter(l => !isCarLine(l) && (!nq2 || normQ(l.name).includes(nq2)));
    html = ls.map((l, i) => {
      const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
      return `<div class="mrow ll-row" data-li="${i}"><div class="t1">${esc(l.name)} ${badge}</div>` +
        `<div class="t2">${l.time ? esc(String(l.time).slice(0, 5)) + ' \u2022 ' : ''}${l.stops.length} ${t('mStopsCount')} \u2022 ${l.riders.length} ${t('mRidersCount')}</div></div>`;
    }).join('');
    list.innerHTML = html || `<div class="mut" style="text-align:center;padding:18px">${t('noMatch')}</div>`;
    list.querySelectorAll('.ll-row').forEach(row => {
      row.style.cursor = 'pointer';
      row.onclick = () => openStatModal('line', ls[+row.dataset.li]);
    });
    return;
  }
  if (STAT_MODE === 'lines') {
    const ls = ADMIN_DATA.lines.filter(l => l.active && (!q || l.name.includes(q)));
    html = ls.map(l => `<div class="mrow"><div class="t1">${esc(l.name)}</div>` +
      `<div class="t2">${l.stops.length} ${t('mStopsCount')} • ${l.riders.length} ${t('mRidersCount')}</div></div>`).join('');
  } else {
    let rows = [];
    if (STAT_MODE === 'line' && STAT_LINE) {
      STAT_LINE.riders.forEach(r => rows.push({ r, lineName: STAT_LINE.name }));
    } else {
      ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => {
        if (STAT_MODE === 'today' && new Date(r.createdAt).toDateString() !== today) return;
        rows.push({ r, lineName: l.name });
      }));
    }
    rows.sort((a, b) => b.r.createdAt.localeCompare(a.r.createdAt));
    if (q) rows = rows.filter(x => x.r.name.includes(q) || (x.r.code || '').includes(q) || (x.r.company || '').includes(q) || x.lineName.includes(q));
    html = rows.map(x => riderRow(x.r, x.lineName)).join('');
  }
  list.innerHTML = html || `<div class="mut" style="text-align:center;padding:18px">${t('mEmpty')}</div>`;
}
function openStatModal(mode, line){
  const fromList = mode === 'line' && STAT_MODE === 'linelist';
  STAT_MODE = mode; STAT_LINE = line || null;
  $('statTitle').textContent = mode === 'line' && STAT_LINE ? STAT_LINE.name : mode === 'linelist' ? 'قائمة الخطوط' : t(mode === 'lines' ? 'sLines' : mode === 'today' ? 'sToday' : 'sRiders');
  const bk = $('statBack'); if (bk) bk.classList.toggle('hidden', !fromList);
  $('statSearch').value = '';
  renderStatList();
  $('statModal').classList.remove('hidden');
  if (mode === 'linelist') setTimeout(() => { try { $('statSearch').focus(); } catch (e) {} }, 80);
}
function closeStatModal(){ $('statModal').classList.add('hidden'); }
$('cardLines').onclick = () => openStatModal('lines');
$('cardRiders').onclick = () => openStatModal('riders');
$('cardToday').onclick = () => openStatModal('today');
$('statClose').onclick = closeStatModal;
if ($('statBack')) $('statBack').onclick = () => openStatModal('linelist');
$('statModal').addEventListener('click', e => { if (e.target === $('statModal')) closeStatModal(); });
$('statSearch').addEventListener('input', renderStatList);
const AR_D = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9'};
function validTripleName(v){
  const words = String(v || '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 3) return false;
  return words.every(w => (w.match(/[\u0600-\u06FFa-zA-Z]/g) || []).length >= 2);
}
function normTime(v){
  v = String(v || '').replace(/[٠-٩۰-۹]/g, d => AR_D[d]).trim();
  const m = v.match(/^(\d{1,2})\s*[:：.\-]?\s*(\d{2})\s*(?:ص|am|AM|a\.m\.)?$/i) || v.match(/^(\d{1,2})\s*[:：.\-]\s*(\d{2})\s*(?:م|pm|PM|p\.m\.)$/i);
  if (!m) return '';
  let h = +m[1]; const mi = +m[2];
  if (/(?:م|pm)/i.test(v) && h < 12) h += 12;
  if (h > 23 || mi > 59) return '';
  return String(h).padStart(2,'0') + ':' + String(mi).padStart(2,'0');
}
function fmtTimeDigits(v){
  const d = String(v || '').replace(/[٠-٩۰-۹]/g, x => AR_D[x]).replace(/\D/g, '').slice(0, 4);
  if (d.length <= 2) return d;
  if (d.length === 3) return d[0] + ':' + d.slice(1);
  return d.slice(0, 2) + ':' + d.slice(2);
}
function timeLiveCheck(forceBad, inId, hintId){
  const el = $(inId || 'timeIn'), hint = $(hintId || 'timeHint'), d = el.value.replace(/\D/g, '');
  let bad = !!forceBad;
  if (d.length === 4 && (+d.slice(0, 2) > 23 || +d.slice(2) > 59)) bad = true;
  hint.classList.toggle('hidden', !(bad && d.length));
  el.classList.toggle('field-err', bad && !!d.length);
}
['timeIn', 'time2In', 'time3In'].forEach(id => $(id).addEventListener('blur', () => { const el = $(id); const n = normTime(el.value); if (n) el.value = n; }));
function clearFieldErrs(){ document.querySelectorAll('.field-err').forEach(x => x.classList.remove('field-err')); }
['stopIn','timeIn','nameIn','codeIn','deptIn','companySel','workplaceSel','stop2In','time2In','stop3In','time3In'].forEach(id => $(id).addEventListener('input', e => e.target.classList.remove('field-err')));
['stopSel','stop2Sel','stop3Sel'].forEach(id => $(id).addEventListener('change', e => e.target.classList.remove('field-err')));
function syncCodeRow(){
  const prof = $('companySel').value === 'بروفيشنال';
  $('codeLbl').textContent = prof ? t('fWorkplace') : t('fCode');
  $('codeIn').classList.toggle('hidden', prof);
  $('workplaceSel').classList.toggle('hidden', !prof);
  if (prof) fillWorkplaceSel();
  $('codeIn').inputMode = 'numeric';
  $('codeIn').placeholder = '';
  $('codeIn').value = ''; $('codeIn').classList.remove('field-err');
  $('workplaceSel').classList.remove('field-err');
}
$('companySel').addEventListener('change', syncCodeRow);
$('codeIn').addEventListener('input', e => { const el = e.target; if ($('companySel').value === 'بروفيشنال') return; el.value = el.value.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0)).replace(/[^0-9]/g, ''); });
/* ---- تحقق شامل: كل الأخطاء مرة واحدة، وكل خطأ جنب حقله ---- */
function regMsgSlot(fieldId){
  if (fieldId === 'startShiftRow') return $('startShiftErr');
  if (fieldId === 'kindRow') return $('kindErr');
  const el = $(fieldId);
  if (!el) return null;
  const anchor = el.classList.contains('dd-field') ? el.closest('.dd') : el;
  if (!anchor || !anchor.parentNode) return null;
  let box = anchor.nextElementSibling;
  if (!box || !box.classList.contains('fld-msg') || box.dataset.for !== fieldId) {
    box = document.createElement('div');
    box.className = 'fld-msg';
    box.dataset.for = fieldId;
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }
  return box;
}
function regFieldErr(fieldId, msg){
  const el = $(fieldId);
  if (el) el.classList.add('field-err');
  const box = regMsgSlot(fieldId);
  if (box) { box.textContent = msg; box.classList.remove('hidden'); }
}
function clearRegErrs(){
  clearFieldErrs();
  document.querySelectorAll('#regFormCard .fld-msg[data-for]').forEach(x => x.remove());
  ['timeBad','time2Bad','time3Bad','kindErr','startShiftErr'].forEach(id => { const el = $(id); if (el) el.classList.add('hidden'); });
  const box = $('regErr'); if (box) { box.classList.add('hidden'); box.innerHTML = ''; }
}
function timeLooksOk(v){
  const x = String(v || '').replace(/[٠-٩۰-۹]/g, d => AR_D[d]).trim();
  if (!x) return false;
  if (normTime(x)) return true;
  return /^\d{1,2}$/.test(x);
}
function collectRegErrs(){
  const out = [];
  const add = (f, m) => out.push({ f: f, m: m });
  const l = curLine();
  const stopName = stopValue('stopSel','stopIn');
  const rawTime = $('timeIn').value.trim();
  const name = $('nameIn').value.trim();
  const company = $('companySel').value;
  const prof = company === 'بروفيشنال';
  const code = prof ? $('workplaceSel').value : $('codeIn').value.trim();
  const department = $('deptIn').value.trim();
  const flex = kind === 'flex';
  const stopFieldId = (stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn';
  const l2id = flex ? dd2.getId() : null;
  const l3id = flex ? dd3.getId() : null;
  const stop2 = flex ? stopValue('stop2Sel','stop2In') : '';
  const raw2 = flex ? $('time2In').value.trim() : '';
  const stop3 = flex ? stopValue('stop3Sel','stop3In') : '';
  const raw3 = flex ? $('time3In').value.trim() : '';
  if (!l) add('lineField', t('errLine'));
  if (!stopName) add(stopFieldId, t('errStop'));
  if (!rawTime) add('timeIn', t('errTime')); else if (!timeLooksOk(rawTime)) add('timeIn', t('errTimeBad'));
  if (!validTripleName(name)) add('nameIn', t('errNameTriple'));
  if (!company) add('companySel', t('errCompany'));
  if (!code) add(prof ? 'workplaceSel' : 'codeIn', prof ? t('errWorkplace') : t('errCode'));
  if (!department) add('deptIn', t('errDept'));
  if (!kind) add('kindRow', t('errKind'));
  if (flex) {
    const ss = (typeof window.__elsStartShift === 'function') ? window.__elsStartShift() : 0;
    if (!(ss === 1 || ss === 2 || ss === 3)) add('startShiftRow', t('errStartShift'));
    if (!l2id) add('line2Field', t('errLine2'));
    if (!stop2) add((stopPickerOn('stop2Sel') && $('stop2Sel').value !== OTHER) ? 'stop2Sel' : 'stop2In', t('errStop2'));
    if (!raw2) add('time2In', t('errTime2')); else if (!timeLooksOk(raw2)) add('time2In', t('errTimeBad'));
    if (!l3id) add('line3Field', t('errLine3'));
    if (!stop3) add((stopPickerOn('stop3Sel') && $('stop3Sel').value !== OTHER) ? 'stop3Sel' : 'stop3In', t('errStop3'));
    if (!raw3) add('time3In', t('errTime3')); else if (!timeLooksOk(raw3)) add('time3In', t('errTimeBad'));
  }
  return { errs: out, l: l, stopName: stopName, btime: normTime(rawTime) || rawTime, name: name, company: company, code: code, department: department, flex: flex, l2id: l2id, l3id: l3id, stop2: stop2, btime2: normTime(raw2) || raw2, stop3: stop3, btime3: normTime(raw3) || raw3, prof: prof };
}
$('kindFixed').onclick = () => { kind = 'fixed'; $('kindFixed').classList.add('on'); $('kindFlex').classList.remove('on'); $('flex2').classList.add('hidden'); clearRegErrs(); };
$('kindFlex').onclick = () => { kind = 'flex'; $('kindFlex').classList.add('on'); $('kindFixed').classList.remove('on'); $('flex2').classList.remove('hidden'); clearRegErrs(); };
$('regBtn').onclick = async () => {
  clearRegErrs();
  const v = collectRegErrs();
  if (v.errs.length) {
    v.errs.forEach(e => regFieldErr(e.f, e.m));
    const box = $('regErr');
    const head = v.errs.length === 1 ? t('errSumOne') : t('errSumTitle').replace('{n}', String(v.errs.length));
    box.innerHTML = '<div class="rs-t">' + esc(head) + '</div><ul>' + v.errs.map(e => '<li>' + esc(e.m) + '</li>').join('') + '</ul>';
    box.classList.remove('hidden');
    const first = $(v.errs[0].f);
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const l = v.l, stopName = v.stopName, btime = v.btime, name = v.name, code = v.code, company = v.company, department = v.department, flex = v.flex, l2id = v.l2id, l3id = v.l3id, stop2 = v.stop2, btime2 = v.btime2, stop3 = v.stop3, btime3 = v.btime3, prof = v.prof;
  const err = $('regErr');
  if (btime) $('timeIn').value = btime;
  if (btime2) $('time2In').value = btime2;
  if (btime3) $('time3In').value = btime3;
  $('regBtn').disabled = true;
  try {
    const j = await api('/api/public/register', { lineId: l.id, stopName, time: btime, name, code, company, department, kind, line2Id: l2id, stop2, time2: btime2, line3Id: l3id, stop3, time3: btime3 });
    $('doneInfo').innerHTML = `<div>${t('line')}: <b>${esc(j.line)}</b></div><div>${t('stop')}: <b>${esc(j.stop)}</b></div>` +
      (j.time ? `<div>${t('time')}: <b>${esc(j.time)}</b></div>` : '') +
      (j.time2 ? `<div>${t('shift2')}: <b>${esc(j.line2)} • ${esc(j.stop2)} • ${esc(String(j.time2))}</b></div>` : '') +
      (j.time3 ? `<div>${t('shift3')}: <b>${esc(j.line3)} • ${esc(j.stop3)} • ${esc(String(j.time3))}</b></div>` : '');
    if(window.__elsRememberCode) window.__elsRememberCode(code);
    if(window.__elsBadge) window.__elsBadge(kind==='flex'?'flex':'fixed');
    $('doneCard').classList.remove('hidden');
    $('regBtn').closest('.card').classList.add('hidden');
    $('nameIn').value = ''; $('codeIn').value = ''; $('deptIn').value = ''; $('stopIn').value = ''; $('timeIn').value = ''; $('stop2In').value = ''; $('time2In').value = ''; $('stop3In').value = ''; $('time3In').value = ''; $('workplaceSel').selectedIndex = 0; dd2.setId(null); dd3.setId(null); ['stopSel','stop2Sel','stop3Sel'].forEach(id => { const s = $(id); if (s && s.options.length) s.selectedIndex = 0; });
  } catch (e) {
    const code = e.payload && e.payload.error;
    err.textContent = e.status === 409 ? t('dup') + (e.payload.line || '')
      : code === 'name' ? t('errNameTriple')
      : code === 'code' ? t('errCode')
      : code === 'rate' ? t('errRate')
      : code === 'company' ? t('errCompany')
      : code === 'stop' ? t('errStop')
      : code === 'stopPick' ? t('errStopPick')
      : code === 'stopPick2' ? t('errStopPick')
      : code === 'stopPick3' ? t('errStopPick')
      : code === 'time' ? t('errTime')
      : code === 'department' ? t('errDept')
      : code === 'line' ? t('errLine')
      : code === 'line2' ? t('errLine2')
      : code === 'line3' ? t('errLine3')
      : code === 'stop2' ? t('errStop2')
      : code === 'time2' ? t('errTime2')
      : code === 'stop3' ? t('errStop3')
      : code === 'time3' ? t('errTime3')
      : t('fillAll');
    err.classList.remove('hidden');
    const fid = { name:'nameIn', code:'codeIn', company:'companySel', stop: ((stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn'), stopPick: ((stopPickerOn('stopSel') && $('stopSel').value !== OTHER) ? 'stopSel' : 'stopIn'), stopPick2: ((stopPickerOn('stop2Sel') && $('stop2Sel').value !== OTHER) ? 'stop2Sel' : 'stop2In'), stopPick3: ((stopPickerOn('stop3Sel') && $('stop3Sel').value !== OTHER) ? 'stop3Sel' : 'stop3In'), time:'timeIn', department:'deptIn', line:'lineField', line2:'line2Field', line3:'line3Field', stop2:'stop2In', time2:'time2In', stop3:'stop3In', time3:'time3In' }[code];
    if (fid) { const el = $(fid); el.classList.add('field-err'); regMsgSlot(fid); regFieldErr(fid, err.textContent); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  } finally { $('regBtn').disabled = false; }
};
$('againBtn').onclick = () => { $('doneCard').classList.add('hidden'); $('regBtn').closest('.card').classList.remove('hidden'); };
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------- views ---------- */
function show(v){
  $('regView').classList.toggle('hidden', v !== 'reg');
  $('loginView').classList.toggle('hidden', v !== 'login');
  $('adminView').classList.toggle('hidden', v !== 'admin');
  $('lineView').classList.toggle('hidden', v !== 'line');
  if (v === 'line') { if (window.LV_TH === undefined) window.LV_TH = document.documentElement.getAttribute('data-theme') || 'light'; document.documentElement.setAttribute('data-theme', 'dark'); }
  else if (window.LV_TH) { document.documentElement.setAttribute('data-theme', window.LV_TH); window.LV_TH = undefined; }
}
$('goLogin').onclick = () => show('login');
$('lvBack').onclick = () => show('admin');
$('backToReg').onclick = () => show('reg');

/* ---------- login ---------- */
/* ---- employee self-service: my registration / my stop ---- */
(function(){
  const head = $('selfHead'), body = $('selfBody');
  if (!head || !body) return;
  head.onclick = () => body.classList.toggle('hidden');
  const showErr = (msg) => { const e = $('selfErr'); if (!msg) { e.classList.add('hidden'); e.textContent=''; return; } e.textContent = msg; e.classList.remove('hidden'); };
  const row = (k, v) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><b>${k}:</b> ${v || '\u2014'}</div>`;
  let cur = null;
  let curQuery = '';
  function render(d){
    cur = d;
    const inList = d.stops.some(x => normQ(x) === normQ(d.stop));
    const sel = (inList ? '' : `<option value="" selected>${t('pickStop')}</option>`)
      + d.stops.map(x => `<option value="${esc(x)}"${inList && normQ(x) === normQ(d.stop) ? ' selected' : ''}>${esc(x)}</option>`).join('');
    $('selfRes').innerHTML = `<div class="card" style="margin-top:10px"><div class="line-head"><span class="nm">${esc(d.line)}</span> <span class="badge" style="margin-inline-start:6px">${t('line')}</span></div>`
      + (d.locked
        ? `<div class="mut" style="margin-top:6px;color:#e0a252">${t('selfLocked')}</div>`
        : `<label style="margin-top:4px">${t('selfPick')}</label><input id="selfStopInp" list="selfStopDL" autocomplete="off" placeholder="${esc(t('stopPh'))}"><datalist id="selfStopDL">${d.stops.map(x => `<option value="${esc(x)}"></option>`).join('')}</datalist><div class="mut hidden" id="selfStopNote" style="color:#e0a252;font-size:12px;margin-top:4px">${t('stopWarn')}</div>`
          + `<div style="margin-top:12px"><button class="btn" id="selfSaveBtn" style="width:100%">${t('selfSave')}</button></div>`)
      + row(t('colName'), esc(d.name)) + row(t('colCode'), esc(d.code))
      + row(t('selfCurrent'), esc(d.stop)) + row(t('colTime'), esc(d.time))
      + `<div class="ok-box hidden" id="selfOkBox" style="margin-top:10px"><div id="selfOkMsg"></div></div></div>`;
    const b = $('selfSaveBtn');
    if (b) b.onclick = save;
    const si = $('selfStopInp');
    if (si) si.oninput = () => { const v = si.value.trim(); $('selfStopNote').classList.toggle('hidden', !(d.stops.length && v.length >= 2 && !d.stops.some(x => normQ(x) === normQ(v)))); };
  }
  async function find(){
    showErr('');
    $('selfRes').innerHTML = '';
    const q = ($('selfQuery').value || '').trim();
    if (!q) { showErr(t('selfNeedOne')); return; }
    const isCode = /^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(q);
    const nameWords = q.split(/\s+/).filter(Boolean);
    if (!isCode && nameWords.length < 3) { showErr(t('errNameTriple')); return; }
    const body = isCode ? { code: q } : { name: q };
    curQuery = q;
    const btn = $('selfFindBtn'); btn.disabled = true;
    try {
      const r = await fetch('/api/public/my-line', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const d = await r.json();
      if (r.status === 429) { showErr(t('errRate')); return; }
      if (!d.found) { showErr(d.multi ? (d.code ? t('selfContactAdmin') : t('selfMultiName')) : t('selfNotFound')); return; }
      if (window.__elsRememberCode) window.__elsRememberCode(d.code);
      if (window.__elsBadge) window.__elsBadge(d.kind);
      render(d);
    } catch (e) { showErr(t('selfNotFound')); }
    finally { btn.disabled = false; }
  }
  async function save(){
    if (!cur) return;
    let stop = $('selfStopInp') ? $('selfStopInp').value.trim() : '';
    if (!stop || stop.length < 2) { showErr(t('pickStop')); return; }
    showErr('');
    const btn = $('selfSaveBtn'); btn.disabled = true; btn.textContent = t('selfSaving');
    try {
      const isCodeQ = /^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      const idBody = isCodeQ ? { code: curQuery } : { name: curQuery };
      idBody.stop = stop;
      const r = await fetch('/api/public/my-stop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(idBody) });
      const d = await r.json();
      if (r.status === 429) { showErr(t('errRate')); return; }
      if (!d.ok) { if (d.error === 'locked') { cur.locked = true; render(cur); showErr(t('selfLocked')); return; } showErr(t('selfNotFound')); return; }
      cur.stop = d.stop; cur.warn = d.official === false;
      const box = $('selfOkBox'); if (box) box.classList.remove('hidden');
      const msg = $('selfOkMsg'); if (msg) msg.textContent = d.unchanged ? t('selfSame') : t('selfSaved') + ' ' + d.stop;
      cur.locked = true;
      render(cur);
      const box2 = $('selfOkBox'); if (box2) box2.classList.remove('hidden');
      const msg2 = $('selfOkMsg'); if (msg2) msg2.textContent = (d.official === false ? t('selfSavedWarn') : t('selfSaved')) + ' ' + d.stop;
    } catch (e) { showErr(t('selfNotFound')); }
    finally { const b2 = $('selfSaveBtn'); if (b2) { b2.disabled = false; b2.textContent = t('selfSave'); } }
  }
  $('selfFindBtn').onclick = find;
  $('selfQuery').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); find(); } });
})();

$('loginBtn').onclick = async () => {
  $('loginErr').classList.add('hidden');
  try {
    const lr = await api('/api/login', { username: $('loginUser').value.trim(), password: $('loginPass').value, role: ($('loginRole') || {}).value || '' });
    document.body.classList.toggle('is-viewer', !!(lr && lr.role === 'viewer'));
    await bootAdmin();
  } catch (e) { $('loginErr').classList.remove('hidden'); }
};
$('loginPass').addEventListener('keydown', e => { if (e.key === 'Enter') $('loginBtn').click(); });
$('refreshBtn').onclick = async () => {
  const btn = $('refreshBtn'); if (btn.classList.contains('spin')) return;
  btn.classList.add('spin');
  try {
    if (!$('adminView').classList.contains('hidden')) await loadAdmin();
    else if (!$('regView').classList.contains('hidden')) await loadPublic();
  } catch (e) { if (e && e.status === 401) { ADMIN_DATA = null; show('login'); } }
  setTimeout(() => btn.classList.remove('spin'), 600);
};
$('logoutBtn').onclick = async () => { await api('/api/logout', {}); ADMIN_DATA = null; show('reg'); };
$('pwBtn').onclick = async () => {
  const msg = $('pwMsg');
  const show = (txt, ok) => { msg.textContent = txt; msg.style.color = ok ? '#4caf50' : '#e53935'; msg.classList.remove('hidden'); };
  const next = $('pwNew').value;
  if (next.length < 6) { show(t('pwShort'), false); return; }
  try {
    await api('/api/admin/password', { next });
    $('pwNew').value = '';
    show(t('pwDone'), true);
  } catch (e) { show(t('pwErr'), false); }
};


/* ---------- line details: 3D seat view ---------- */
Object.assign(I.ar, {
  lvDetails:'تفاصيل الخط', lvSeats:'مقاعد العربية', lvRegList:'المسجلين في الخط', lCar:'نوع العربية', lTrip:'الحالة', lTripNone:'—', lShared:'شركة مشتركة', lSharedYes:'أيوه — شركة مشتركة', lSharedNo:'لأ — خط عادي',
  lvStopW:'محطة', lvNoTime:'الميعاد مش مسجل', lvCapUnset:'السعة مش محددة',
  lvCapUnsetHint:'النسبة والزيادة مش بيتحسبوا لأن عدد كراسي العربية مش متسجل على الخط ده.',
  lvCapHint:'عدد كراسي العربية بيتسجل من الخانة اللي تحت.',
  lvCapSave:'حفظ السعة', lvCapEdit:'تعديل السعة', lvSeatW:'كرسي', lvRiderW:'راكب',
  lvEmptySeat:'مقعد فاضي', lvSeatedRider:'راكب مسجل', lvStandingW:'واقف',
  lvOver:'زيادة {n} عن السعة', lvPct:'{n}% من السعة', lvSecTitle:'راكبين الخط ده في ورديات تانية',
  lvScrollHint:'في مسجلين تانيين تحت، مرّر جوه القائمة',
  lvShift2:'وردية تانية', lvShift3:'وردية تالتة', lvPrimaryW:'أساسي', lvBack:'رجوع',
  lvNoRidersW:'لسه مفيش موظفين مسجلين في الخط ده', lvSaved:'اتحفظت السعة ✔', lvBadCap:'اكتب عدد كراسي صحيح',
  lvFirstSeats:'الرسم بيوضح أول {n} كرسي'
});
Object.assign(I.en, {
  lvDetails:'Line details', lvSeats:'Bus seats', lvRegList:'Registered on the line', lCar:'Vehicle type', lTrip:'Status', lTripNone:'—', lShared:'Shared company', lSharedYes:'Yes — shared company', lSharedNo:'No — normal line',
  lvStopW:'stops', lvNoTime:'No time set', lvCapUnset:'Capacity not set',
  lvCapUnsetHint:'This line has no seat count yet, so over-capacity cannot be worked out. Enter the seat count here and it is saved on the line; the seat view appears as soon as it is saved.',
  lvCapHint:'Enter the bus seat count to see the seats and any over-capacity.',
  lvCapSave:'Save capacity', lvCapEdit:'Edit capacity', lvSeatW:'seats', lvRiderW:'riders',
  lvEmptySeat:'Empty seat', lvSeatedRider:'Registered rider', lvStandingW:'standing',
  lvOver:'{n} over capacity', lvPct:'{n}% of capacity', lvSecTitle:'Riders using this line on other shifts',
  lvScrollHint:'More riders below, scroll inside the list',
  lvShift2:'Shift 2', lvShift3:'Shift 3', lvPrimaryW:'Primary', lvBack:'Back',
  lvNoRidersW:'No employees registered on this line yet', lvSaved:'Capacity saved ✔', lvBadCap:'Enter a valid seat count',
  lvFirstSeats:'The drawing shows the first {n} seats'
});

let LV_ID = null;
function lvLine(id){ const L = (ADMIN_DATA && ADMIN_DATA.lines) || []; for (let i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
function lvAll(){ const out = []; ((ADMIN_DATA && ADMIN_DATA.lines) || []).forEach(l => (l.riders || []).forEach(r => out.push(r))); return out; }
function lvHHMM(v){ const m = String(v == null ? '' : v).match(/^(\d{1,2}):(\d{2})/); return m ? (('0' + m[1]).slice(-2) + ':' + m[2]) : ''; }
function lvRep(k, n){ return String(t(k)).replace('{n}', n); }

function lvPerson(px, py, sc){
  return '<g transform="translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ') scale(' + sc.toFixed(3) + ')">' +
    '<ellipse cx="0" cy="2" rx="24" ry="8" fill="rgba(0,0,0,.5)"/>' +
    '<path d="M-19,3 C-19,-21 -12,-32 0,-32 C12,-32 19,-21 19,3 Z" fill="url(#lvBody)" stroke="rgba(195,220,255,.5)" stroke-width="1"/>' +
    '<circle cx="0" cy="-43" r="13" fill="url(#lvHead)"/>' +
    '<circle cx="-4.2" cy="-47" r="3.8" fill="rgba(255,255,255,.85)"/></g>';
}

function lvScene(cap, seatIds, standIds){
  const filled = (seatIds || []).length, over = (standIds || []).length;
  const W = 1000, H = 620, HOR = 208, F = 1180;
  const HW = 1.25, CEIL = 2.05, PITCH = 0.95, SWID = 0.42, SDEEP = 0.44, SH = 0.45, BHT = 0.86, HRT = 0.98;
  const MAXDRAW = 60, MAXSTAND = 10;
  const rows = Math.max(1, Math.ceil(Math.min(cap, MAXDRAW) / 4));
  const camX = 0.30, camY = (rows - 1) * PITCH + 2.70, camZ = 1.56;
  const yFront = -0.95, yBack = camY - 0.55;
  const seatX = [-1.00, -0.53, 0.53, 1.00];
  const items = [];
  const fY = (x0, x1, y, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  const fZ = (x0, x1, y0, y1, z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
  const fX = (x, y0, y1, z0, z1) => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]];
  const depthOf = p => camY - p[1];
  function add(pts, fill, stroke, sw, bias, dash, attrs){
    let d = 0;
    for (let i = 0; i < pts.length; i++) { const dd = depthOf(pts[i]); if (dd < 0.35) return; d += dd; }
    items.push({ kind: 'p', pts: pts, fill: fill, stroke: stroke, sw: sw || 1, dash: dash || '', attrs: attrs || '', depth: d / pts.length - (bias || 0) });
  }
  function dot(c, r, fill, stroke, sw, bias, attrs){
    const d = depthOf(c); if (d < 0.35) return;
    items.push({ kind: 'c', c: c, r: r, fill: fill, stroke: stroke, sw: sw || 1, attrs: attrs || '', depth: d - (bias || 0) });
  }

  /* ---- shell: floor / ceiling / walls / windows, split per row ---- */
  const edges = [];
  for (let i = 0; i <= rows + 2; i++) edges.push(i * PITCH - 0.80);
  edges.push(yBack);
  for (let i = 0; i < edges.length - 1; i++) {
    const a = Math.max(edges[i], yFront), b = Math.min(edges[i + 1], yBack);
    if (b - a < 0.02) continue;
    add(fZ(-HW, HW, a, b, 0), 'url(#lvFloor)', 'none', 0);
    add(fZ(-0.32, 0.32, a, b, 0.004), 'rgba(96,146,236,.17)', 'none', 0);
    add(fZ(-0.10, 0.10, a, b, 0.006), 'rgba(150,190,255,.10)', 'none', 0);
    add(fZ(-HW, HW, a, b, CEIL), 'url(#lvCeil)', 'none', 0);
    add(fX(-HW, a, b, 0, CEIL), 'url(#lvWallL)', 'rgba(120,160,240,.16)', 1);
    add(fX(HW, a, b, 0, CEIL), 'url(#lvWallR)', 'rgba(120,160,240,.16)', 1);
    if (i < rows + 1) {
      add(fX(-HW + 0.012, a + 0.20, b - 0.20, 0.98, 1.70), 'url(#lvGlassL)', 'rgba(150,190,255,.38)', 1.2, -0.02);
      add(fX(HW - 0.012, a + 0.20, b - 0.20, 0.98, 1.70), 'url(#lvGlassR)', 'rgba(150,190,255,.38)', 1.2, -0.02);
      add(fX(-HW + 0.010, a + 0.20, b - 0.20, 1.24, 1.42), 'rgba(150,196,246,.34)', 'none', 0, -0.03);
      add(fX(HW - 0.010, a + 0.20, b - 0.20, 1.24, 1.42), 'rgba(150,196,246,.34)', 'none', 0, -0.03);
      add(fX(-HW + 0.008, a + 0.20, b - 0.20, 0.955, 0.995), 'rgba(190,214,250,.30)', 'none', 0, -0.035);
      add(fX(HW - 0.008, a + 0.20, b - 0.20, 0.955, 0.995), 'rgba(190,214,250,.30)', 'none', 0, -0.035);
      add(fX(-HW + 0.008, a + 0.20, b - 0.20, 1.685, 1.715), 'rgba(190,214,250,.26)', 'none', 0, -0.035);
      add(fX(HW - 0.008, a + 0.20, b - 0.20, 1.685, 1.715), 'rgba(190,214,250,.26)', 'none', 0, -0.035);
    }
  }
  add(fZ(-0.46, -0.24, yFront, yBack, CEIL - 0.020), 'rgba(255,206,140,.13)', 'none', 0, -0.5);
  add(fZ(0.24, 0.46, yFront, yBack, CEIL - 0.020), 'rgba(255,206,140,.13)', 'none', 0, -0.5);
  add(fZ(-0.40, -0.30, yFront, yBack, CEIL - 0.022), 'rgba(255,222,166,.42)', 'none', 0, -0.5);
  add(fZ(0.30, 0.40, yFront, yBack, CEIL - 0.022), 'rgba(255,222,166,.42)', 'none', 0, -0.5);

  /* ---- front: windshield, driver ---- */
  add(fY(-HW, HW, yFront, 0.06, 1.02), 'url(#lvWindLow)', 'none', 0);
  add(fY(-HW, HW, yFront, 1.02, CEIL - 0.06), 'url(#lvWindSky)', 'rgba(170,205,255,.45)', 1.8);
  add(fY(-HW, HW, yFront - 0.002, 1.02, 1.34), 'url(#lvWindRoad)', 'none', 0, -0.01);
  add(fY(-HW, HW, yFront - 0.004, 1.335, 1.345), 'rgba(214,234,255,.5)', 'none', 0, -0.02);
  add(fY(-HW, HW, yFront - 0.006, CEIL - 0.20, CEIL - 0.06), 'rgba(9,15,26,.92)', 'none', 0, -0.03);
  add(fX(-0.98, yFront - 0.006, yFront - 0.004, 1.02, CEIL - 0.06), 'rgba(8,13,24,.9)', 'none', 0, -0.05);
  add(fX(0.98, yFront - 0.006, yFront - 0.004, 1.02, CEIL - 0.06), 'rgba(8,13,24,.9)', 'none', 0, -0.05);
  add(fY(-1.04, -0.44, yFront + 0.82, 0.52, 1.02), 'url(#lvBody)', 'rgba(190,215,255,.32)', 1, 0.25);
  dot([-0.74, yFront + 0.80, 1.16], 0.11, 'url(#lvHead)', 'none', 0, 0.3);
  dot([-0.74, yFront + 0.62, 0.98], 0.18, 'none', 'rgba(200,222,255,.55)', 2.4, 0.35);

  /* ---- seats + riders ---- */
  const total = Math.min(cap, MAXDRAW);
  let idx = 0;
  for (let rr = 0; rr < rows; rr++) {
    const r = rr;
    const yb = r * PITCH, rear = yb + SDEEP, front = yb + 0.04;
    for (let c = 0; c < 4; c++) {
      if (r * 4 + c >= total) continue;
      const cx = seatX[c], on = idx < filled;
      const rid = on ? seatIds[idx] : -1;
      const RA = rid >= 0 ? ' data-ri="' + rid + '"' : '';
      const vx = (((idx * 37) % 11) - 5) / 220, vz = (((idx * 53) % 7) - 3) / 95, vr = 0.089 + ((idx * 29) % 5) / 520;
      idx++;
      const sFill = on ? 'url(#lvSeatB)' : 'url(#lvSeatE)';
      const sEdge = on ? 'rgba(150,190,255,.34)' : 'rgba(140,180,255,.30)';
      /* cushion + its front lip */
      add(fZ(cx - SWID / 2, cx + SWID / 2, front, rear, SH), on ? 'url(#lvSeatC)' : 'rgba(40,58,92,.95)', on ? 'rgba(150,190,255,.28)' : 'rgba(150,195,255,.42)', on ? 1 : 1.4, 0, on ? '' : '7 5');
      add(fY(cx - SWID / 2, cx + SWID / 2, front, SH - 0.10, SH), 'rgba(52,84,140,.65)', 'none', 0, 0.01);
      /* backrest box: rear face, top, two sides */
      add(fY(cx - SWID / 2, cx + SWID / 2, rear, SH, BHT), sFill, sEdge, 1.1, 0.02, on ? '' : '6 5', RA);
      add(fZ(cx - SWID / 2, cx + SWID / 2, rear - 0.09, rear, BHT), 'rgba(176,208,255,.42)', 'none', 0, 0.03);
      add(fX(cx - SWID / 2, rear - 0.09, rear, SH, BHT), 'rgba(24,38,64,.95)', sEdge, 0.8, 0.04);
      add(fX(cx + SWID / 2, rear - 0.09, rear, SH, BHT), 'rgba(30,46,76,.95)', sEdge, 0.8, 0.04);
      /* headrest */
      add(fY(cx - 0.13, cx + 0.13, rear, BHT, HRT), sFill, sEdge, 1, 0.05);
      add(fZ(cx - 0.13, cx + 0.13, rear - 0.08, rear, HRT), 'rgba(186,214,255,.5)', 'none', 0, 0.06);
      if (on) {
        add([[cx - 0.215 + vx, rear - 0.15, 0.80], [cx + 0.215 + vx, rear - 0.15, 0.80], [cx + 0.180 + vx, rear - 0.15, 1.170], [cx + 0.105 + vx, rear - 0.15, 1.245], [cx - 0.105 + vx, rear - 0.15, 1.245], [cx - 0.180 + vx, rear - 0.15, 1.170]], 'url(#lvShirt)', 'rgba(150,190,255,.28)', 0.9, -0.06, '', RA);
        add([[cx - 0.070 + vx, rear - 0.15, 1.225], [cx + 0.070 + vx, rear - 0.15, 1.225], [cx + 0.060 + vx, rear - 0.15, 1.315], [cx - 0.060 + vx, rear - 0.15, 1.315]], 'rgba(52,84,140,.9)', 'none', 0, -0.05);
        dot([cx + vx, rear - 0.15, 1.412 + vz], vr, 'url(#lvHead)', 'rgba(255,255,255,.16)', 0.5, 0.24, RA);
      } else {
        add(fY(cx - 0.13, cx + 0.13, rear - 0.02, SH + 0.02, SH + 0.08), 'rgba(120,160,240,.20)', 'none', 0, 0.1);
      }
    }
  }
  /* ---- standing riders when over capacity ---- */
  for (let k = 0; k < Math.min(over, MAXSTAND); k++) {
    const sy = Math.max(yFront + 0.9, yBack - 1.95 - k * 0.50);
    const sx = (k % 2 ? 0.13 : -0.13);
    add(fZ(sx - 0.21, sx + 0.21, sy - 0.15, sy + 0.15, 0.006), 'rgba(226,36,63,.34)', 'none', 0, 0.3);
    const sid = standIds && standIds[k] !== undefined ? standIds[k] : -1;
    const SA = sid >= 0 ? ' data-ri="' + sid + '"' : '';
    add(fY(sx - 0.185, sx + 0.185, sy, 0.70, 1.36), 'url(#lvShirt)', 'rgba(226,130,150,.45)', 1, 0.12, '', SA);
    dot([sx, sy, 1.50], 0.105, 'url(#lvHead)', 'rgba(226,130,150,.4)', 0.8, 0.16, SA);
  }

  items.sort((a, b) => b.depth - a.depth);
  const f1 = n => n.toFixed(1);
  const pr = p => { const d = camY - p[1]; return [W / 2 + F * (p[0] - camX) / d, HOR + F * (camZ - p[2]) / d]; };
  let s = '<svg class="lv-scene" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img">';
  s += '<defs>' +
    '<linearGradient id="lvFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1428"/><stop offset="1" stop-color="#17253f"/></linearGradient>' +
    '<linearGradient id="lvCeil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1b31"/><stop offset="1" stop-color="#1c2a44"/></linearGradient>' +
    '<linearGradient id="lvWallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f1a30"/><stop offset="1" stop-color="#1a2a46"/></linearGradient>' +
    '<linearGradient id="lvWallR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0f1a30"/><stop offset="1" stop-color="#1a2a46"/></linearGradient>' +
    '<linearGradient id="lvGlassL" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stop-color="#31507f"/><stop offset="0.6" stop-color="#1b2f52"/><stop offset="1" stop-color="#27405f"/></linearGradient>' +
    '<linearGradient id="lvGlassR" x1="1" y1="0" x2="0" y2="0.4"><stop offset="0" stop-color="#31507f"/><stop offset="0.6" stop-color="#1b2f52"/><stop offset="1" stop-color="#27405f"/></linearGradient>' +
    '<linearGradient id="lvWind" x1="0" y1="0" x2="0.15" y2="1"><stop offset="0" stop-color="#3c5c88"/><stop offset="0.45" stop-color="#24405f"/><stop offset="1" stop-color="#17263f"/></linearGradient>' +
    '<linearGradient id="lvWindSky" x1="0" y1="0" x2="0.08" y2="1"><stop offset="0" stop-color="#24405f"/><stop offset="0.45" stop-color="#3a5f88"/><stop offset="0.80" stop-color="#5b83ab"/><stop offset="1" stop-color="#6d93b6"/></linearGradient>' +
    '<linearGradient id="lvWindRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26313d"/><stop offset="0.5" stop-color="#1a222c"/><stop offset="1" stop-color="#10161f"/></linearGradient>' +
    '<linearGradient id="lvWindLow" x1="0" y1="0" x2="0.1" y2="1"><stop offset="0" stop-color="#1a2c46"/><stop offset="1" stop-color="#0c1524"/></linearGradient>' +
    '<linearGradient id="lvShirt" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stop-color="#40679f"/><stop offset="0.5" stop-color="#24405f"/><stop offset="1" stop-color="#16263f"/></linearGradient>' +
    '<linearGradient id="lvBody" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#93b4ff"/><stop offset="0.45" stop-color="#3f6ce4"/><stop offset="1" stop-color="#1b3480"/></linearGradient>' +
    '<linearGradient id="lvSeatB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a5a8e"/><stop offset="1" stop-color="#1e2f4e"/></linearGradient>' +
    '<linearGradient id="lvSeatC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#44639a"/><stop offset="1" stop-color="#24334f"/></linearGradient>' +
    '<linearGradient id="lvSeatE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a5c"/><stop offset="1" stop-color="#1a2540"/></linearGradient>' +
    '<radialGradient id="lvHead" cx="0.36" cy="0.28" r="0.82"><stop offset="0" stop-color="#fff6ec"/><stop offset="0.55" stop-color="#eccfb4"/><stop offset="1" stop-color="#bd9a78"/></radialGradient>' +
    '<radialGradient id="lvVig" cx="0.5" cy="0.5" r="0.78"><stop offset="0.42" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></radialGradient>' +
    '</defs>';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0a1324" pointer-events="none"/>';
  items.forEach(it => {
    if (it.kind === 'c') {
      const p = pr(it.c), d = camY - it.c[1], r = Math.max(1.2, Math.min(34, F * it.r / d));
      s += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + f1(r) + '" fill="' + it.fill + '"' + (it.stroke !== 'none' ? ' stroke="' + it.stroke + '" stroke-width="' + it.sw + '"' : '') + (it.attrs || '') + '/>';
    } else {
      const pts = it.pts.map(pr);
      s += '<polygon points="' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ') + '" fill="' + it.fill + '"' + (it.stroke && it.stroke !== 'none' ? ' stroke="' + it.stroke + '" stroke-width="' + it.sw + '" stroke-linejoin="round"' : '') + (it.dash ? ' stroke-dasharray="' + it.dash + '"' : '') + (it.attrs || '') + '/>';
    }
  });
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="url(#lvVig)" pointer-events="none"/>';
  s += '</svg>';
  return { svg: s, drawn: total, rows: rows };
}
function lvRowHtml(r, shift, ri){
  const nm = String(r.name || '');
  const ini = nm.trim().charAt(0) || '•';
  const stop = shift === 2 ? (r.stop2 || '') : shift === 3 ? (r.stop3 || '') : (r.stop || '');
  const tm = shift === 2 ? lvHHMM(r.time2) : shift === 3 ? lvHHMM(r.time3) : lvHHMM(r.time);
  const chip = shift ? '<span class="lv-chip ' + (shift === 2 ? 's2' : 's3') + '">' + esc(t(shift === 2 ? 'lvShift2' : 'lvShift3')) + '</span>' : '';
  return '<div class="lv-r" data-ri="' + (ri === undefined ? -1 : ri) + '" data-sh="' + (shift || 0) + '"><div class="lv-av">' + esc(ini) + '</div>' +
    '<div class="lv-nm">' + esc(nm) + (r.code ? '<span>#' + esc(r.code) + '</span>' : '') + '</div>' +
    '<div class="lv-st">' + (stop ? esc(stop) : '—') + (chip ? ' ' + chip : '') + '</div>' +
    '<div class="lv-tm">' + (tm || '—') + '</div></div>';
}

let LV_RIDERS = [], LV_SEL = -1;
function lvMark(i){
  const all = document.querySelectorAll('#lvScene .lv-hi');
  for (let k = 0; k < all.length; k++) all[k].classList.remove('lv-hi');
  if (i < 0) return;
  const els = document.querySelectorAll('#lvScene [data-ri="' + i + '"]');
  for (let k = 0; k < els.length; k++) els[k].classList.add('lv-hi');
}
function lvPopClose(){ const c = document.getElementById('lvPop'); if (c) c.parentNode.removeChild(c); }
function lvSelect(i){
  LV_SEL = i;
  lvMark(i);
  const rows = document.querySelectorAll('#lvRiders .lv-r.sel');
  for (let k = 0; k < rows.length; k++) rows[k].classList.remove('sel');
  const row = document.querySelector('#lvRiders .lv-r[data-ri="' + i + '"]');
  if (row) row.classList.add('sel');
  const r = LV_RIDERS[i];
  const host = document.getElementById('lvScene');
  if (!r || !host) { lvPopClose(); return; }
  const card0 = host.closest('.lv-card') || host.parentNode;
  let card = document.getElementById('lvPop');
  if (!card) { card = document.createElement('div'); card.id = 'lvPop'; card.className = 'lv-pop'; }
  if (card.parentNode !== card0) card0.insertBefore(card, host.nextSibling);
  const cap = +(lvLine(LV_ID) || {}).capacity || 0;
  const standing = cap > 0 && i >= cap;
  card.innerHTML = '<b>' + esc(String(r.name || '')) + '</b>' +
    '<div class="k">#' + esc(String(r.code || '—')) + '</div>' +
    '<div><span class="k">' + esc(t('lvStopW')) + ':</span> ' + esc(String(r.stop || '—')) + '</div>' +
    '<div><span class="k">' + esc(t('time')) + ':</span> ' + (lvHHMM(r.time) || '—') + '</div>' +
    (standing ? '<div class="st">' + esc(t('lvStandingW')) + '</div>' : '');
}
function lvBindScene(riders){
  const host = document.getElementById('lvScene');
  if (!host) return;
  lvPopClose();
  host.onclick = ev => {
    const tgt = ev.target.closest ? ev.target.closest('[data-ri]') : null;
    if (!tgt) { LV_SEL = -1; lvMark(-1); lvPopClose(); return; }
    lvSelect(+tgt.getAttribute('data-ri'));
  };
  host.onmouseover = ev => {
    const tgt = ev.target.closest ? ev.target.closest('[data-ri]') : null;
    if (tgt) lvMark(+tgt.getAttribute('data-ri'));
  };
  host.onmouseleave = () => lvMark(LV_SEL);
  const box = document.getElementById('lvRiders');
  if (!box) return;
  box.onmouseover = ev => {
    const row = ev.target.closest ? ev.target.closest('.lv-r') : null;
    if (!row) return;
    const ri = +row.getAttribute('data-ri');
    if (ri >= 0) lvMark(ri);
  };
  box.onmouseleave = () => lvMark(LV_SEL);
  box.onclick = ev => {
    const row = ev.target.closest ? ev.target.closest('.lv-r') : null;
    if (!row) return;
    const ri = +row.getAttribute('data-ri');
    if (ri >= 0) lvSelect(ri);
  };
}

function renderLineView(){
  const l = lvLine(LV_ID);
  if (!l) { show('admin'); return; }
  const cap = +l.capacity || 0;
  const riders = (l.riders || []).slice();
  const all = lvAll();
  const s2 = all.filter(r => r.line2Id === l.id);
  const s3 = all.filter(r => r.line3Id === l.id);
  const stOf = (r, sh) => String((sh === 2 ? r.stop2 : sh === 3 ? r.stop3 : r.stop) || '').trim();
  const byStop = (a, b, sh) => {
    const x = stOf(a, sh), y = stOf(b, sh);
    if (!x !== !y) return x ? -1 : 1;
    const c = x.localeCompare(y, 'ar');
    return c !== 0 ? c : String(a.name || '').localeCompare(String(b.name || ''), 'ar');
  };
  riders.sort((a, b) => byStop(a, b, 0));
  s2.sort((a, b) => byStop(a, b, 2));
  s3.sort((a, b) => byStop(a, b, 3));
  const stopsN = (l.officialStops && l.officialStops.length) ? l.officialStops.length : (l.stops || []).length;
  const time = lvHHMM(l.time);
  $('lvName').textContent = l.name;
  const _lv = lvLine(LV_ID) || {};
  $('lvSub').textContent = stopsN + ' ' + t('lvStopW') + ' · ' + (time ? t('time') + ' ' + time : t('lvNoTime'))
    + (_lv.carType ? ' · ' + _lv.carType : '') + (_lv.tripStatus ? ' · ' + _lv.tripStatus : '');
  const st = $('lvStatus');
  st.textContent = l.active ? t('active') : t('suspended');
  st.className = 'badge ' + (l.active ? 'on' : 'off');
  $('lvExport').setAttribute('href', '/api/admin/export.xlsx?line=' + encodeURIComponent(l.id));
  $('lvPrint').setAttribute('href', '/api/admin/line/sheet?id=' + encodeURIComponent(l.id));
  const over = cap > 0 ? Math.max(0, riders.length - cap) : 0;
  const head = $('lvCapHead');
  if (cap > 0) {
    head.className = 'lv-cap' + (over > 0 ? ' over' : '');
    head.innerHTML = '<b>' + riders.length + '</b><span>/ ' + cap + ' ' + esc(t('lvRiderW')) + '</span>' + (over > 0 ? '<span class="lv-warn">' + esc(lvRep('lvOver', over)) + '</span>' : '');
  } else {
    head.className = 'lv-cap';
    head.innerHTML = '<b>' + riders.length + '</b><span>' + esc(t('lvRiderW')) + '</span>';
  }
  $('lvChips').innerHTML = '<span class="lv-chip"><b>' + riders.length + '</b> ' + esc(t('lvPrimaryW')) + '</span>' +
    '<span class="lv-chip s2"><b>' + s2.length + '</b> ' + esc(t('lvShift2')) + '</span>' +
    '<span class="lv-chip s3"><b>' + s3.length + '</b> ' + esc(t('lvShift3')) + '</span>';
  const sceneBox = $('lvScene');
  const seated = riders.length;
  const drawN = cap > 0 ? Math.max(cap, seated) : seated;
  if (drawN > 0) {
    const seatIds = riders.map((r, i) => i);
    LV_RIDERS = riders;
    const out = lvScene(drawN, seatIds, []);
    sceneBox.innerHTML = out.svg;
    lvBindScene(riders);
    let leg = '<span class="lv-lg1"><i></i>' + esc(t('lvSeatedRider')) + '</span>';
    if (drawN > seated) leg += '<span class="lv-lg2"><i></i>' + esc(t('lvEmptySeat')) + ' ' + (drawN - seated) + '</span>';
    if (over > 0) leg += '<span class="lv-lg3"><i></i>' + esc(lvRep('lvOver', over)) + '</span>';
    if (cap > 0) leg += '<span>' + esc(lvRep('lvPct', Math.round(riders.length * 100 / cap))) + '</span>';
    if (drawN > 60) leg += '<span>' + esc(lvRep('lvFirstSeats', 60)) + '</span>';
    $('lvLegend').innerHTML = leg;
  } else {
    sceneBox.innerHTML = '<div class="lv-empty">' + esc(t('lvNoRidersW')) + '</div>';
    $('lvLegend').innerHTML = '';
  }
  $('lvCapBox').innerHTML = '<input id="lvCapIn" inputmode="numeric" autocomplete="off" placeholder="' + esc(t('lvSeatW')) + '" value="' + (cap || '') + '">' +
    '<button class="btn small" id="lvCapSave" type="button">' + esc(t('lvCapSave')) + '</button>' +
    '<span class="mut" id="lvCapMsg" style="font-size:11.5px"></span>';
  $('lvCapSave').onclick = async () => {
    let v = ($('lvCapIn').value || '').replace(/[^0-9]/g, '');
    if (v === '0') v = '';
    const msg = $('lvCapMsg');
    if (v && (+v < 1 || +v > 500)) { msg.textContent = t('lvBadCap'); msg.style.color = '#e66'; return; }
    try {
      await api('/api/admin/line/update', { id: l.id, capacity: v || '0' });
      await loadAdmin();
      renderLineView();
      const m2 = $('lvCapMsg');
      if (m2) { m2.textContent = t('lvSaved'); m2.style.color = '#4caf50'; }
    } catch (e) { msg.textContent = t('pwErr'); msg.style.color = '#e66'; }
  };
  const note = $('lvNote');
  if (cap > 0) { note.className = 'lv-note hidden'; note.innerHTML = ''; }
  else { note.className = 'lv-note'; note.innerHTML = '<b>' + esc(t('lvCapUnset')) + '</b> — ' + esc(t('lvCapUnsetHint')); }
  const box = $('lvRiders');
  if (!riders.length && !s2.length && !s3.length) { box.innerHTML = '<div class="lv-empty">' + esc(t('lvNoRidersW')) + '</div>'; return; }
  let html = '';
  riders.forEach((r, i) => { html += lvRowHtml(r, 0, i); });
  if (s2.length || s3.length) {
    html += '<div class="lv-sec"><h4>' + esc(t('lvSecTitle')) + '</h4>';
    s2.forEach(r => { html += lvRowHtml(r, 2, -1); });
    s3.forEach(r => { html += lvRowHtml(r, 3, -1); });
    html += '</div>';
  }
  box.innerHTML = html;
  setTimeout(() => {
    const more = $('lvMore');
    if (!more) return;
    const can = box.scrollHeight > box.clientHeight + 6;
    more.classList.toggle('hidden', !can);
    more.textContent = can ? t('lvScrollHint') : '';
    box.classList.toggle('has-more', can);
  }, 0);
}

function openLine(id){
  LV_ID = id;
  renderLineView();
  show('line');
  window.scrollTo(0, 0);
}

/* ---------- admin ---------- */
let ADMIN_DATA = null;
let MM_DATA = null;
async function loadMismatch(){
  try { MM_DATA = await api('/api/admin/stops/mismatch'); } catch (e) { MM_DATA = null; }
  const badge = $('mmCount');
  if (!badge) return;
  if (MM_DATA && MM_DATA.count) { badge.textContent = MM_DATA.count; badge.classList.remove('hidden'); }
  else { badge.textContent = ''; badge.classList.add('hidden'); }
}
function renderMismatch(){
  const box = $('mmList');
  if (!box) return;
  const rows = (MM_DATA && MM_DATA.rows) || [];
  if (!rows.length) { box.innerHTML = '<div class="mut">' + esc(t('mmEmpty')) + '</div>'; return; }
  box.innerHTML = '';
  rows.forEach(r => {
    const d = document.createElement('div');
    d.className = 'mrow';
    d.style.marginBottom = '8px';
    d.innerHTML = '<div class="t1">' + esc(r.name) + ' <span class="mut">' + (r.code ? '• ' + esc(r.code) : '') + '</span></div>' +
      '<div class="t2">' + esc(r.line) + '<br>' + esc(t('stop')) + ': <b>' + esc(r.stop || '—') + '</b></div>' +
      '<div style="margin-top:6px"><button class="btn small ghost" data-edit="' + esc(r.id) + '">' + esc(t('edit')) + '</button></div>';
    box.appendChild(d);
  });
  box.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => {
    const rid = b.dataset.edit;
    let found = null;
    (ADMIN_DATA.lines || []).forEach(l => l.riders.forEach(rr => { if (rr.id === rid) found = rr; }));
    if (found) { $('mmModal').classList.add('hidden'); openEdit(found); }
  });
}
async function bootAdmin(){ show('admin'); await loadAdmin(); }
async function loadAdmin(){
  ADMIN_DATA = await api('/api/admin/lines');
  renderAdmin();
  renderCompanies();
  renderEmpSearch();
  await loadMismatch();
}
function renderCompanies(){
  const list = (ADMIN_DATA && ADMIN_DATA.companies) || [];
  $('compCount').textContent = list.length;
  const box = $('compChips'); box.innerHTML = '';
  list.forEach(c => {
    const chip = document.createElement('span');
    chip.className = 'st';
    chip.innerHTML = `${esc(c)} <b style="cursor:pointer;color:#d33" data-comdel="${esc(c)}">✕</b>`;
    box.appendChild(chip);
  });
  box.querySelectorAll('[data-comdel]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmCompDel'))) return;
    await api('/api/admin/companies', { remove: b.dataset.comdel });
    await loadAdmin();
  });
}
$('compHead').onclick = () => $('compBody').classList.toggle('hidden');
$('compAddBtn').onclick = async () => {
  const v = $('compNew').value.trim();
  if (v.length < 2) return;
  await api('/api/admin/companies', { add: v });
  $('compNew').value = '';
  await loadAdmin();
};
function normQ(s){
  return String(s || '').toLowerCase()
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0))
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
}
function empHits(){
  const q = ($('empSearch').value || '').trim();
  const nq = normQ(q);
  const hits = [];
  if (nq) ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (normQ(r.name).includes(nq) || (r.code && normQ(r.code).includes(nq))) hits.push({ r, l }); }));
  return { nq, hits };
}
function empFullCard(h){
  const r = h.r, l = h.l;
  const row = (k, v) => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><b>${k}:</b> ${v || '\u2014'}</div>`;
  const shifts = r.kind === 'flex' ? row(t('shift2'), `${esc(r.line2)} \u2022 ${esc(r.stop2)} \u2022 ${esc(r.time2)}`) + row(t('shift3'), `${esc(r.line3)} \u2022 ${esc(r.stop3)} \u2022 ${esc(r.time3)}`) : '';
  const when = r.createdAt ? new Date(r.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long' }) : '';
  return `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${esc(r.name)}</span></div>`
    + row(t('colCode'), esc(r.code))
    + row(t('colCompany'), esc(r.company))
    + row(t('colDept'), esc(r.department))
    + row(t('line'), esc(l.name))
    + row(t('colStop'), esc(r.stop) + (r.stop ? ' <a class="btn small ghost" style="margin-inline-start:6px" target="_blank" rel="noopener" href="' + gmapsUrl(r.stop, normQ(r.stop)) + '">' + t('mapGm') + '</a>' : '') + (r.selfLocked ? ' <span class="badge" style="margin-inline-start:6px">' + t('lockedBadge') + '</span>' : ''))
    + row(t('colTime'), esc(r.time))
    + row(t('colKind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'))
    + shifts
    + row(t('regAt'), when)
    + (r.selfLocked ? `<div style="margin-top:10px"><button class="btn small ghost" data-unlock="${r.id}">${t('unlockBtn')}</button></div>` : '')
    + `<div style="display:flex;gap:6px;margin-top:10px"><button class="btn small" data-edit="${r.id}">${t('edit')}</button><button class="btn small danger" data-del="${r.id}">${t('del')}</button></div></div>`;
}
function wireEmpButtons(sr, hits){
  sr.querySelectorAll('[data-unlock]').forEach(b => b.onclick = async () => { await api('/api/admin/rider/unlock', { id: b.dataset.unlock }); await loadAdmin(); renderEmpCard(); });
  sr.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('confirmDel'))) return; await api('/api/admin/rider/delete', { id: b.dataset.del }); $('empSearch').value = ''; await loadAdmin(); });
  sr.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const h = hits.find(x => x.r.id === b.dataset.edit); if (h) openEdit(h.r); });
}
let GEO = {};
function gmapsUrl(name, key){
  const g = key && GEO[key];
  const q = g && g.found && !g.auto ? g.lat + ',' + g.lon : name + ' \u0645\u0635\u0631';
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
}
function stopCard(nq, exact){
  if (!nq) return '';
  const groups = {};
  const add = (stop, r, line, time) => {
    const k = normQ(stop || ''); if (!k || (exact ? k !== nq : !k.includes(nq))) return;
    const g = groups[k] = groups[k] || { names: {}, lines: {} };
    g.names[stop] = (g.names[stop] || 0) + 1;
    const lg = g.lines[line] = g.lines[line] || { n: 0, riders: [] };
    lg.n++; lg.riders.push({ id: r.id, txt: r.name + (time ? ' (' + time + ')' : '') });
  };
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => {
    add(r.stop, r, l.name, r.time);
    if (r.kind === 'flex') { add(r.stop2, r, r.line2 || l.name, r.time2); add(r.stop3, r, r.line3 || l.name, r.time3); }
  }));
  const keys = Object.keys(groups);
  if (!keys.length) return '';
  return keys.map(k => {
    const g = groups[k];
    const nm = Object.keys(g.names).sort((a, b) => g.names[b] - g.names[a])[0];
    const total = Object.keys(g.lines).reduce((n, x) => n + g.lines[x].n, 0);
    const rows = Object.keys(g.lines).map(x => `<div style="padding:6px 0;border-bottom:1px solid var(--line)"><b>${esc(x)}</b> <span class="badge" style="margin-inline-start:6px">${g.lines[x].n} ${t('riders')}</span><div style="margin-top:4px">${g.lines[x].riders.map(z => `<button type="button" class="btn small ghost" data-stoprider="${esc(z.id)}" style="margin:3px 0;display:block;width:100%;text-align:start">${esc(z.txt)}</button>`).join('')}</div></div>`).join('');
    return `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${t('stopLabel')}: ${esc(nm)}</span><span style="display:flex;gap:6px;align-items:center"><a class="btn small ghost" target="_blank" rel="noopener" href="${gmapsUrl(nm, k)}">${t('mapGm')}</a><span class="badge">${total} ${t('riders')}</span></span></div>${rows}</div>`;
  }).join('');
}
function renderEmpCard(){
  const sr = $('searchRes');
  const { nq, hits } = empHits();
  if (!nq) { sr.innerHTML = ''; return; }
  if (!hits.length) { sr.innerHTML = `<div class="card mut" style="margin-bottom:12px">${t('mEmpty')}</div>`; return; }
  let one = hits.length === 1 ? hits[0] : null;
  if (!one) {
    const exact = hits.filter(h => (h.r.code && normQ(h.r.code) === nq) || normQ(h.r.name) === nq);
    if (exact.length === 1) one = exact[0];
  }
  if (!one) { renderEmpSearch(); return; }
  sr.innerHTML = empFullCard(one);
  wireEmpButtons(sr, hits);
}
function renderEmpSearch(){
  const q = ($('empSearch').value || '').trim();
  const sr = $('searchRes');
  if (!q) { sr.innerHTML = ''; return; }
  const nq = normQ(q);
  const hits = [];
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (normQ(r.name).includes(nq) || (r.code && normQ(r.code).includes(nq))) hits.push({ r, l }); }));
  sr.innerHTML = hits.length ? `<div class="card" style="margin-bottom:12px"><div class="line-head"><span class="nm">${t('searchResults')} (${hits.length})</span></div>` + hits.map(h => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><span><b>${esc(h.r.name)}</b>${h.r.code ? ' \u2022 ' + esc(h.r.code) : ''} \u2022 ${esc(h.l.name)} \u2022 ${esc(h.r.stop)} \u2022 ${esc(h.r.time || '')}</span><span style="display:flex;gap:6px"><button class="btn small" data-edit="${h.r.id}">${t('edit')}</button><button class="btn small danger" data-del="${h.r.id}">${t('del')}</button></span></div>`).join('') + '</div>' : `<div class="card mut" style="margin-bottom:12px">${t('mEmpty')}</div>`;
  sr.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm(t('confirmDel'))) return; await api('/api/admin/rider/delete', { id: b.dataset.del }); await loadAdmin(); });
  sr.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const h = hits.find(x => x.r.id === b.dataset.edit); if (h) openEdit(h.r); });
}
let OPEN_STOPS = null;
function renderLineSearch(box, lines){
  const panel = document.createElement('div');
  panel.className = 'card sr-panel';
  const showList = () => {
    panel.innerHTML = `<div class="sr-head"><span class="sr-title">${t('srTitle')}</span><span class="sr-count">${lines.length}</span></div>` +
      (lines.length ? lines.map((l, i) => {
        const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
        return `<div class="sr-row" data-i="${i}"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="nm">${esc(l.name)}</span>${badge}</div>` +
          `<div class="mut" style="margin-top:4px">${l.time ? esc(l.time.slice(0, 5)) + ' \u2022 ' : ''}${l.stops.length} ${t('stop')} \u2022 ${l.riders.length} ${t('riders')}</div></div>`;
      }).join('') : `<div class="sr-empty">${t('noMatch')}</div>`);
    panel.querySelectorAll('.sr-row').forEach(row => row.onclick = () => showDetail(lines[+row.dataset.i], true));
  };
  const showDetail = (l, withBack) => {
    const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
    const cap = +l.capacity || 0;
    const comp = {};
    l.riders.forEach(r => { const c = r.company || '\u2014'; comp[c] = (comp[c] || 0) + 1; });
    const compHtml = Object.keys(comp).length ? `<div class="sr-comp">${Object.keys(comp).map(c => `<span class="sr-chip">${esc(c)} <b>${comp[c]}</b></span>`).join('')}</div>` : '';
    panel.innerHTML = `<div class="sr-head">${withBack ? `<button class="btn small ghost" data-back type="button">\u2039 ${t('srBack')}</button>` : ''}<span class="sr-title">${t('srTitle')}</span></div>` +
      `<div class="sr-dname">${esc(l.name)} ${badge}</div>` +
      `<div class="sr-grid">` +
        `<div class="sr-item"><span class="k">${t('time')}</span><span class="v">${esc(l.time ? l.time.slice(0, 5) : '\u2014')}</span></div>` +
        `<div class="sr-item"><span class="k">${t('stop')}</span><span class="v">${l.stops.length}</span></div>` +
        `<div class="sr-item"><span class="k">${t('riders')}</span><span class="v">${l.riders.length}${cap ? ' / ' + cap : ''}</span></div>` +
      `</div>${compHtml}` +
      `<button class="btn sr-go" type="button">${t('srShowRiders')} (${l.riders.length})</button>`;
    if (withBack) panel.querySelector('[data-back]').onclick = showList;
    panel.querySelector('.sr-go').onclick = () => openStatModal('line', l);
  };
  if (lines.length === 1) showDetail(lines[0], false); else showList();
  box.appendChild(panel);
}
let CAT = null; /* null = home, or a category key */
const CAT_ORDER = { 'بقاء': 0, 'ورادى': 1, '': 2 };
function catOf(l){ if (l.shared) return 'shared'; return l.carType || 'none'; }
function isCarLine(l){ return catOf(l) === 'ملاكى'; }
function busTotal(){ return ADMIN_DATA.lines.filter(l => !isCarLine(l)); }
function catCounts(){
  const m = {};
  ['ميكروباص','ميني باص','ملاكى','shared','none'].forEach(k => m[k] = {b:0,w:0,n:0});
  ADMIN_DATA.lines.forEach(l => { const c = catOf(l); const e = m[c] || (m[c] = {b:0,w:0,n:0}); e.n++; if (l.tripStatus === 'بقاء') e.b++; else if (l.tripStatus === 'ورادى') e.w++; });
  return m;
}
function renderCatHome(){
  const home = $('catHome'); if (!home) return;
  home.classList.remove('hidden');
  const m = catCounts();
  const ic = k => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + k + '</svg>';
  const van = '<rect x="3" y="8" width="14" height="7" rx="1.6"/><path d="M17 10.5h3l2 3.2V15h-5z"/><circle cx="7" cy="16.6" r="1.7"/><circle cx="16" cy="16.6" r="1.7"/>';
  const bus = '<rect x="4" y="5" width="16" height="11" rx="2.2"/><path d="M4 11.2h16"/><circle cx="8" cy="17.6" r="1.7"/><circle cx="16" cy="17.6" r="1.7"/>';
  const car = '<path d="M3 15.2l1.7-4.4a2 2 0 0 1 1.9-1.3h10.8a2 2 0 0 1 1.9 1.3L21 15.2"/><path d="M3 15.2h18V18h-2.2"/><path d="M5.2 18H3v-2.8"/><circle cx="7.6" cy="18" r="1.6"/><circle cx="16.4" cy="18" r="1.6"/>';
  const two = '<circle cx="9.2" cy="12" r="4.2"/><circle cx="14.8" cy="12" r="4.2"/>';
  const row = (key, title, icon) => {
    const e = m[key] || {b:0,w:0,n:0};
    const sub = key === 'shared' ? 'النوع والحالة مش محددين' : (e.b + ' بقاء · ' + e.w + ' ورداى');
    return '<button class="cat-row" type="button" data-cat="' + key + '">' +
      '<span class="cat-ic">' + icon + '</span>' +
      '<span class="cat-t"><b>' + title + '</b><small>' + sub + '</small></span>' +
      '<span class="cat-n">' + e.n + ' خط</span><span class="cat-ch">&#8249;</span></button>';
  };
  const bt = busTotal();
  home.innerHTML = '<div class="cat-tot">' +
      '<div class="ct"><b>' + bt.length + '</b><span>إجمالي الخطوط</span></div>' +
      '<button class="ct ct-car" type="button" data-cat="ملاكى"><b>' + ((m['ملاكى'] || { n: 0 }).n) + '</b><span>الملاكي</span><i class="ct-ch">&#8249;</i></button>' +
    '</div>' +
    '<div class="cat-title">أقسام الخطوط</div>' +
    row('ميكروباص', 'ميكروباص', ic(van)) + row('ميني باص', 'ميني باص', ic(bus)) +
    row('shared', 'شركة مشتركة', ic(two)) +
    ((m['none'] && m['none'].n) ? ('<button class="cat-row" type="button" data-cat="none"><span class="cat-ic">' + ic('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.2v.2"/>') + '</span><span class="cat-t"><b>بدون تصنيف</b><small>من غير نوع عربية أو حالة</small></span><span class="cat-n">' + m['none'].n + ' خط</span><span class="cat-ch">&#8249;</span></button>') : '') +
    '<button class="cat-all" type="button" data-cat="all">عرض كل الخطوط (' + bt.length + ')</button>';
  home.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { if (b.dataset.cat === 'all') { openStatModal('linelist'); return; } CAT = b.dataset.cat; renderAdmin(); window.scrollTo(0, 0); });
}
function renderCatHead(){
  const head = $('catHead'); if (!head) return;
  const key = CAT;
  if (!key || key === 'all') { head.classList.add('hidden'); return; }
  const m = catCounts(); const e = m[key] || {b:0,w:0,n:0};
  const title = key === 'shared' ? 'شركة مشتركة' : (key === 'none' ? 'بدون تصنيف' : (key === 'ملاكى' ? 'الملاكي' : key));
  const stats = key === 'shared'
    ? '<span class="cat-chip"><b>&mdash;</b><span>بقاء</span></span><span class="cat-chip"><b>&mdash;</b><span>ورادى</span></span>'
    : '<span class="cat-chip"><b>' + e.b + '</b><span>بقاء</span></span><span class="cat-chip"><b>' + e.w + '</b><span>ورادى</span></span>';
  head.classList.remove('hidden');
  head.innerHTML = '<div class="cat-head-top"><button class="cat-back" type="button" id="catBack">&#8249; رجوع</button>' +
    '<span class="cat-head-t">' + title + '</span></div>' +
    '<div class="cat-chips"><span class="cat-chip hi"><b>' + e.n + '</b><span>خط</span></span>' + stats + '</div>';
  const back = head.querySelector('#catBack');
  if (back) back.onclick = () => { CAT = null; renderAdmin(); window.scrollTo(0, 0); };
}
function renderAdmin(){
  const q = ($('admSearch').value || '').trim();
  const nq = normQ(q);
  const catLines = ADMIN_DATA.lines.filter(l => CAT ? (CAT === 'all' ? !isCarLine(l) : catOf(l) === CAT) : true);
  const lines = catLines.filter(l => !nq || normQ(l.name).includes(nq));
  const counts = {};
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (r.code && r.company !== 'بروفيشنال') (counts[r.code] = counts[r.code] || []).push(r.name); }));
  $('dupWarn').innerHTML = Object.keys(counts).filter(c => counts[c].length > 1).map(c => `<div class="dup-warn">\u26a0 ${t('dupWarn')}: \u00ab${esc(c)}\u00bb ${counts[c].map(esc).join(', ')}</div>`).join('');
  const today = new Date().toDateString();
  $('stLines').textContent = busTotal().filter(l => l.active).length;
  $('stRiders').textContent = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.length, 0);
  $('stToday').textContent = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.filter(r => new Date(r.createdAt).toDateString() === today).length, 0);
  renderStats();
  const box = $('linesList'); box.innerHTML = '';
  if (!nq && CAT === null) { ['companiesCard','addLineHead','statsHead','pwNew'].forEach(function(id){ const el = $(id); const card = el && el.closest('.card'); if (card) card.classList.remove('hidden'); });
    var _tr = document.querySelector('.tools-row'), _tp = document.getElementById('toolPanel');
    if (_tr) _tr.classList.remove('hidden'); if (_tp) _tp.classList.remove('hidden'); renderCatHome(); const h0 = $('catHead'); if (h0) h0.classList.add('hidden'); return; }
  const homeEl = $('catHome'); if (homeEl) homeEl.classList.add('hidden');
  if (!nq) renderCatHead();
  if (nq) { renderLineSearch(box, lines); return; }
  ['companiesCard','addLineHead','statsHead','pwNew'].forEach(function(id){ const el = $(id); const card = el && el.closest('.card'); if (card) card.classList.toggle('hidden', !!CAT); });
  var _tr = document.querySelector('.tools-row'), _tp = document.getElementById('toolPanel');
  if (_tr) _tr.classList.toggle('hidden', !!CAT); if (_tp) _tp.classList.toggle('hidden', !!CAT);
  if (CAT && CAT !== 'all') lines.sort((a,b) => (CAT_ORDER[a.tripStatus || ''] || 0) - (CAT_ORDER[b.tripStatus || ''] || 0) || String(a.name).localeCompare(String(b.name), 'ar'));
  let curG = null, _rk = 0;
  window.LS_MAX = Math.max(1, lines.reduce((m,x)=>Math.max(m,x.riders.length),0));
  lines.forEach(l => {
    if (CAT && CAT !== 'all') {
      const gk = l.tripStatus === 'ورادى' ? 'ورادى' : (l.tripStatus === 'بقاء' ? 'بقاء' : 'بدون حالة');
      if (gk !== curG) { curG = gk; const h = document.createElement('div'); h.className = 'cat-g';
        const nn = lines.filter(x => (x.tripStatus === 'ورادى' ? 'ورادى' : (x.tripStatus === 'بقاء' ? 'بقاء' : 'بدون حالة')) === gk).length;
        h.innerHTML = '<span>' + gk + '</span><b>' + nn + ' خط</b>'; box.appendChild(h); }
    }
    const card = document.createElement('div'); card.className = 'card lcard';
    const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
    const cap = +l.capacity || 0;
    let warn = '', pillTxt = `${l.riders.length} ${t('riders')}`;
    if (cap > 0) {
      pillTxt = `${l.riders.length}/${cap} ${t('capSeats')}`;
      if (l.riders.length >= cap) warn = ` <span class="badge off">${t('capFull')}</span>`;
      else if (l.riders.length >= cap * 0.8) warn = ` <span class="badge warn">${t('capNear')}</span>`;
    }
    const _cols = Object.keys(l.riders.reduce(function(m,r){var c=r.company||'—';m[c]=(m[c]||0)+1;return m;},{})).length;
    const _mix = (function(){var m={};l.riders.forEach(function(r){var c=r.company||'—';m[c]=(m[c]||0)+1;});return Object.keys(m).map(function(k){return [k,m[k]];}).sort(function(a,b){return b[1]-a[1];});})();
    const _dots = _mix.slice(0,3).map(function(c){return '<i style="background:'+(LS_COL[c[0]]||'#8fa0b8')+'"></i>';}).join('') + (_mix.length>3?'<em dir="ltr">+'+(_mix.length-3)+'</em>':'');
    const _w = Math.min(1, l.riders.length / (window.LS_MAX||1));
    card.innerHTML = `<button class="lc-main" type="button" aria-label="${esc(l.name)}">
        <span class="lc-top"><span class="lc-rk num">${(++_rk<10?'0':'')+_rk}</span><span class="lc-name">${esc(l.name)}</span>${badge}${warn}</span>
        <span class="lc-mid"><span class="lc-stw"><b class="num">${l.stops.length}</b><span>${t('stop')}</span></span>${l.tripStatus?'<span class="lc-tag">'+esc(l.tripStatus)+'</span>':''}<span class="lc-dots">${_dots}</span></span>
        <span class="lc-bot"><span class="lc-cnt num"><b>${l.riders.length}</b><span>${t('riders')}</span></span><span class="lc-bar"><i style="--w:${_w.toFixed(4)}"></i></span></span>
        <span class="lc-chev"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></span>
      </button>
      <div class="lc-foot"><button class="btn small ghost" data-tools type="button">أدوات الخط</button>${cap>0?'<span class="lc-cap-pill">'+pillTxt+'</span>':''}</div>
      <div class="lc-tools hidden">
        <button class="btn small" data-editline type="button">${t('editLine')}</button>
        <button class="btn small ghost" data-cap type="button">${t('cap')}</button>
        <a class="btn small ghost" href="/api/admin/export.xlsx?line=${l.id}">${t('expOne')}</a>
        <a class="btn small ghost" href="/api/admin/line/sheet?id=${l.id}" target="_blank">${t('printSheet')}</a>
        <button class="btn small ghost" data-stops type="button">${t('lineStopsBtn')}</button>
        <button class="btn small ${l.active ? 'danger' : ''}" data-tg type="button">${l.active ? t('suspend') : t('activate')}</button>
      </div>
      <div class="cap-box hidden" style="margin-top:10px;display:flex;gap:8px;align-items:center">
        <input class="cap-in" inputmode="numeric" placeholder="${t('capPh')}" style="flex:1" value="${cap || ''}">
        <button class="btn small" data-capsave type="button">${t('capSave')}</button>
        <button class="btn small danger" data-delline type="button">${t('delLine')}</button>
      </div>
      <div class="line-edit hidden" style="margin-top:10px;display:flex;flex-direction:column;gap:8px">
        <label style="font-weight:700">${t('lineNameLbl')}</label>
        <input class="le-name" maxlength="120" value="${esc(l.name)}">
        <label style="font-weight:700">${t('cap')}</label>
        <input class="le-cap" inputmode="numeric" placeholder="${t('capPh')}" value="${cap || ''}">
        <label style="font-weight:700">${t('lCar')}</label>
        <select class="le-car">
          <option value=""${l.carType ? '' : ' selected'}>${t('lTripNone')}</option>
          <option value="ميكروباص"${l.carType === 'ميكروباص' ? ' selected' : ''}>ميكروباص</option>
          <option value="ميني باص"${l.carType === 'ميني باص' ? ' selected' : ''}>ميني باص</option>
          <option value="ملاكى"${l.carType === 'ملاكى' ? ' selected' : ''}>ملاكى</option>
        </select>
        <label style="font-weight:700">${t('lTrip')}</label>
        <select class="le-trip">
          <option value=""${l.tripStatus ? '' : ' selected'}>${t('lTripNone')}</option>
          <option value="بقاء"${l.tripStatus === 'بقاء' ? ' selected' : ''}>بقاء</option>
          <option value="ورادى"${l.tripStatus === 'ورادى' ? ' selected' : ''}>ورادى</option>
        </select>
        <label style="font-weight:700">${t('lShared')}</label>
        <select class="le-shared">
          <option value=""${l.shared ? '' : ' selected'}>${t('lSharedNo')}</option>
          <option value="1"${l.shared ? ' selected' : ''}>${t('lSharedYes')}</option>
        </select>
        <div class="mut" style="font-size:12px">${t('lineEditHint')}</div>
        <div class="le-err hidden" style="color:#e66;font-weight:700"></div>
        <div style="display:flex;gap:8px"><button class="btn small" data-lesave type="button">${t('lineEditSave')}</button><button class="btn small ghost" data-lecancel type="button">${t('lineEditCancel')}</button></div>
      </div>
      <div class="stops-box${OPEN_STOPS === l.id ? '' : ' hidden'}" style="margin-top:10px">
        <div class="mut" style="font-weight:700;margin-bottom:6px">${t('lineStopsTitle')} (${(l.officialStops || []).length})</div>
        <div class="stop-list">${(l.officialStops || []).map(s => `<span class="st">${esc(s)} <b data-stren="${esc(s)}" style="cursor:pointer;color:#d33">\u270E</b> <b data-strem="${esc(s)}" style="cursor:pointer;color:#d33">\u2715</b></span>`).join('')}</div>
        ${(l.officialStops || []).length ? '' : `<div class="mut" style="font-size:12px">${t('lineStopsEmpty')}</div>`}
        <div style="display:flex;gap:8px;margin-top:10px"><input data-stnew placeholder="${t('stopPh2')}" style="flex:1"><button class="btn small" data-stadd type="button">${t('compAdd')}</button></div>
      </div>
      <div class="riders-box hidden"></div>`;
    const ridersBox = card.querySelector('.riders-box');
    card.querySelector('.lc-main').addEventListener('click', () => openLineSheet(l));
    card.querySelector('[data-tools]').addEventListener('click', () => card.querySelector('.lc-tools').classList.toggle('hidden'));
    card.querySelector('[data-tg]').onclick = async () => { await api('/api/admin/line/toggle', { id: l.id }); await loadAdmin(); };
    (function(){
      const eb = card.querySelector('.line-edit');
      const er = m => { const e = eb.querySelector('.le-err'); e.textContent = m; e.classList.remove('hidden'); };
      card.querySelector('[data-editline]').onclick = () => eb.classList.toggle('hidden');
      eb.querySelector('[data-lecancel]').onclick = () => eb.classList.add('hidden');
      eb.querySelector('[data-lesave]').onclick = async () => {
        eb.querySelector('.le-err').classList.add('hidden');
        const name = eb.querySelector('.le-name').value.trim();
        if (name.length < 2) return er(t('errLineName'));
        if (ADMIN_DATA.lines.some(x => x.id !== l.id && normQ(x.name) === normQ(name))) return er(t('errLineDup'));
        const body = { id: l.id, name, capacity: eb.querySelector('.le-cap').value.trim(), carType: eb.querySelector('.le-car').value, tripStatus: eb.querySelector('.le-trip').value, shared: eb.querySelector('.le-shared').value === '1' };
        try { await api('/api/admin/line/update', body); await loadAdmin(); }
        catch (e) { er(t('pwErr')); }
      };
    })();
    card.querySelector('[data-cap]').onclick = () => card.querySelector('.cap-box').classList.toggle('hidden');
    card.querySelector('[data-stops]').onclick = () => { const sb = card.querySelector('.stops-box'); sb.classList.toggle('hidden'); OPEN_STOPS = sb.classList.contains('hidden') ? null : l.id; };
    (function(){
      const sb = card.querySelector('.stops-box');
      if (!sb) return;
      sb.querySelector('[data-stadd]').onclick = async () => {
        const inp = sb.querySelector('[data-stnew]');
        const v = inp.value.trim();
        if (v.length < 2) return;
        try { await api('/api/admin/line/stops', { lineId: l.id, op: 'add', name: v }); OPEN_STOPS = l.id; await loadAdmin(); }
        catch (e) { alert(t('pwErr')); }
      };
      sb.querySelectorAll('[data-strem]').forEach(bt => bt.onclick = async () => {
        if (!confirm(t('confirmStopDel'))) return;
        await api('/api/admin/line/stops', { lineId: l.id, op: 'remove', name: bt.dataset.strem });
        OPEN_STOPS = l.id; await loadAdmin();
      });
      sb.querySelectorAll('[data-stren]').forEach(bt => bt.onclick = async () => {
        const cur = bt.dataset.stren;
        const v = prompt(t('stopRenamePh'), cur);
        if (v === null) return;
        const nm = v.trim();
        if (nm.length < 2 || nm === cur) return;
        await api('/api/admin/line/stops', { lineId: l.id, op: 'rename', from: cur, to: nm });
        OPEN_STOPS = l.id; await loadAdmin();
      });
    })();
    const det = document.createElement('button');
    det.type = 'button'; det.className = 'btn small ghost'; det.setAttribute('data-detail', ''); det.textContent = t('lvDetails');
    det.onclick = ev => { ev.stopPropagation(); openLine(l.id); };
    (card.querySelector('.lc-foot') || card).appendChild(det);
    card.querySelector('[data-capsave]').onclick = async () => { await api('/api/admin/line/update', { id: l.id, capacity: card.querySelector('.cap-in').value.trim() }); await loadAdmin(); };
    card.querySelector('[data-delline]').onclick = async () => {
      if (!confirm(t('confirmDelLine'))) return;
      try { await api('/api/admin/line/delete', { id: l.id }); await loadAdmin(); }
      catch (e) { alert(e.payload && e.payload.error === 'hasriders' ? t('errHasRiders') : t('pwErr')); }
    };
    box.appendChild(card);
  });
}
function fitRiderTable(box){ if (!box) return; box.classList.toggle('narrow', box.clientWidth < 760); }
window.addEventListener('resize', () => document.querySelectorAll('.riders-box:not(.hidden)').forEach(fitRiderTable));
function renderRiders(box, l){
  if (!l.riders.length) { box.innerHTML = `<div class="mut">${t('noRiders')}</div>`; return; }
  const kindTxt = r => r.kind === 'flex' ? t('kFlex') : t('kFixed');
  let html = `<table><colgroup><col class="c-stop"><col class="c-time"><col class="c-name"><col class="c-code"><col class="c-comp"><col class="c-dept"><col class="c-kind"><col class="c-line2"><col class="c-stop2"><col class="c-time2"><col class="c-line3"><col class="c-stop3"><col class="c-time3"><col class="c-del"></colgroup><tr><th>${t('hStop')}</th><th>${t('hTime')}</th><th>${t('hName')}</th><th>${t('hCode')}</th><th>${t('hComp')}</th><th>${t('hDept')}</th><th>${t('hKind')}</th><th>${t('hL2')}</th><th>${t('hS2')}</th><th>${t('hT2')}</th><th>${t('hL3')}</th><th>${t('hS3')}</th><th>${t('hT3')}</th><th></th></tr>`;
  l.riders.forEach(r => {
    html += `<tr><td>${esc(r.stop)}</td><td>${esc((r.time || ''))}</td><td>${esc(r.name)}</td><td>${esc(r.code) || '—'}</td><td>${esc(r.company||'')}</td><td>${esc(r.department||'')}</td><td>${kindTxt(r)}</td><td>${esc(r.line2||'')}</td><td>${esc(r.stop2||'')}</td><td>${esc((r.time2||''))}</td><td>${esc(r.line3||'')}</td><td>${esc(r.stop3||'')}</td><td>${esc((r.time3||''))}</td>
      <td style="white-space:nowrap"><button class="btn small" data-edit="${r.id}">${t('edit')}</button> <button class="btn small danger" data-del="${r.id}">${t('del')}</button></td></tr>`;
  });
  html += '</table><div class="rider-cards">';
  l.riders.forEach(r => {
    html += `<div class="rider-card">
      <div class="rc-name">${esc(r.name)}</div>
      <div class="rc-row"><span class="k">${t('colStop')}</span><span class="v">${esc(r.stop)}</span></div>
      <div class="rc-row"><span class="k">${t('colTime')}</span><span class="v">${esc((r.time || ''))}</span></div>
      <div class="rc-row"><span class="k">${t('colCode')}</span><span class="v">${esc(r.code) || '—'}</span></div>
      <div class="rc-row"><span class="k">${t('colCompany')}</span><span class="v">${esc(r.company||'')}</span></div>
      ${r.department ? `<div class="rc-row"><span class="k">${t('colDept')}</span><span class="v">${esc(r.department)}</span></div>` : ''}
      <div class="rc-row"><span class="k">${t('colKind')}</span><span class="v">${kindTxt(r)}</span></div>
      ${r.stop2 ? `<div class="rc-row"><span class="k">${t('shift2')}</span><span class="v">${esc(r.line2||'')} • ${esc(r.stop2)} • ${esc((r.time2||''))}</span></div>` : ''}
      ${r.stop3 ? `<div class="rc-row"><span class="k">${t('shift3')}</span><span class="v">${esc(r.line3||'')} • ${esc(r.stop3)} • ${esc((r.time3||''))}</span></div>` : ''}
      <div class="rc-foot"><button class="btn small" data-edit="${r.id}">${t('edit')}</button><button class="btn small danger" data-del="${r.id}">${t('del')}</button></div>
    </div>`;
  });
  html += '</div>';
  box.innerHTML = html;
  fitRiderTable(box);
  box.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
    if (!confirm(t('confirmDel'))) return;
    await api('/api/admin/rider/delete', { id: b.dataset.del });
    await loadAdmin();
  });
  box.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const r = l.riders.find(x => x.id === b.dataset.edit); if (r) openEdit(r); });
}
/* ---------- stats / trash / log ---------- */
let stCompany = 'ALL', stSortMode = 'n';
const DB_COLORS = ['#16294d', '#c8102e', '#E8A632', '#2f6b5d', '#4a6fa5', '#8a5a2b', '#7a4a8a', '#5a7a94', '#a83a5a', '#3a6a8a'];
function drawDonut(comp, total){
  const C = 2 * Math.PI * 44;
  const keys = Object.keys(comp).sort((a, b) => comp[b] - comp[a]);
  let acc = 0, rings = '';
  keys.forEach((k, i) => {
    const frac = total ? comp[k] / total : 0;
    const dash = Math.max(0, frac * C - 1.5);
    rings += `<circle cx="60" cy="60" r="44" fill="none" stroke="${DB_COLORS[i % DB_COLORS.length]}" stroke-width="16" stroke-dasharray="${dash} ${C - dash}" stroke-dashoffset="${-acc}"/>`;
    acc += frac * C;
  });
  $('dbDonut').innerHTML = `<circle cx="60" cy="60" r="44" fill="none" stroke="#e9edf4" stroke-width="16"/>` +
    (total ? `<g transform="rotate(-90 60 60)">${rings}</g>` : '') +
    `<text x="60" y="57" text-anchor="middle" font-size="17" font-weight="800" fill="#16294d">${total}</text>` +
    `<text x="60" y="72" text-anchor="middle" font-size="9" fill="#5a6a86">${t('riders')}</text>`;
  $('dbLegend').innerHTML = keys.map((k, i) => `<div class="lg"><span class="dot" style="background:${DB_COLORS[i % DB_COLORS.length]}"></span><span>${esc(k)}</span><span class="cnt">${comp[k]}</span></div>`).join('') || `<span class="mut">${t('mEmpty')}</span>`;
}
function renderStats(){
  const comp = {};
  let total = 0;
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { const c = r.company || '\u2014'; comp[c] = (comp[c] || 0) + 1; total++; }));
  $('statsTotal').textContent = `${total} ${t('riders')}`;
  const activeLines = busTotal().filter(l => l.active).length;
  const today = new Date().toDateString();
  const todayN = ADMIN_DATA.lines.reduce((n, l) => n + l.riders.filter(r => new Date(r.createdAt).toDateString() === today).length, 0);
  const busN = busTotal().length;
  const avg = busN ? Math.round(total / busN * 10) / 10 : 0;
  $('dbKpis').innerHTML = [[activeLines, t('sLines')], [total, t('sRiders')], [todayN, t('sToday')], [avg, t('stAvg')]]
    .map(x => `<div class="db-kpi"><div class="n">${x[0]}</div><div class="l">${x[1]}</div></div>`).join('');
  drawDonut(comp, total);
  const tabs = $('stCompTabs');
  tabs.innerHTML = '';
  const mkTab = (label, n, key) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'st2-tab' + (stCompany === key ? ' on' : '');
    el.innerHTML = `${esc(label)} <span class="st2-n">${n}</span>`;
    el.onclick = () => { stCompany = key; renderStats(); };
    tabs.appendChild(el);
  };
  if (total) { mkTab(t('stAll'), total, 'ALL'); Object.keys(comp).sort((a, b) => comp[b] - comp[a]).forEach(c => mkTab(c, comp[c], c)); }
  else tabs.innerHTML = `<span class="mut">${t('mEmpty')}</span>`;
  const rows = ADMIN_DATA.lines.map(l => ({ name: l.name, n: stCompany === 'ALL' ? l.riders.length : l.riders.filter(r => (r.company || '\u2014') === stCompany).length })).filter(x => x.n > 0);
  const max = rows.reduce((m, x) => Math.max(m, x.n), 0) || 1;
  rows.sort((a, b) => stSortMode === 'n' ? (b.n - a.n) || a.name.localeCompare(b.name, 'ar') : a.name.localeCompare(b.name, 'ar'));
  $('dbTop10').innerHTML = rows.slice(0, 10).map(x =>
    `<div class="db-br"><span class="db-bn">${esc(x.name)}</span><span class="db-bw"><span class="db-b" style="width:${Math.max(4, Math.round(x.n / max * 100))}%"></span></span><b>${x.n}</b></div>`).join('')
    || `<div class="mut" style="text-align:center;padding:14px">${t('mEmpty')}</div>`;
  const q = normQ(($('stLineQ').value || '').trim());
  const shown = rows.filter(x => !q || normQ(x.name).includes(q));
  $('stLineRows').innerHTML = shown.map((x, i) =>
    `<div class="db-br db-rk"><span class="db-rn">${i + 1}</span><span class="db-bn">${esc(x.name)}</span><span class="db-bw"><span class="db-b" style="width:${Math.max(4, Math.round(x.n / max * 100))}%"></span></span><b>${x.n}</b></div>`).join('')
    || `<div class="mut" style="text-align:center;padding:14px">${t('mEmpty')}</div>`;
}
$('statsHead').onclick = () => $('statsBody').classList.toggle('hidden');
$('stLineQ').addEventListener('input', renderStats);
$('stSort').onclick = () => { stSortMode = stSortMode === 'n' ? 'az' : 'n'; $('stSort').textContent = t(stSortMode === 'n' ? 'stSortN' : 'stSortAZ'); renderStats(); };
function fmtAt(at){
  const d = new Date(at);
  if (isNaN(d)) return '';
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
async function renderTrash(){
  const j = await api('/api/admin/trash');
  const box = $('trashList'); box.innerHTML = '';
  if (!j.items.length) { box.innerHTML = `<div class="mut" style="text-align:center;padding:18px">${t('trashEmpty')}</div>`; return; }
  j.items.forEach(r => {
    const d = document.createElement('div'); d.className = 'mrow';
    d.innerHTML = `<div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span></div>` +
      `<div class="t2">${esc(r.line)} • ${esc(r.stop)} • ${esc((r.time || ''))} • ${t('deletedAt')}: ${fmtAt(r.deletedAt)}</div>` +
      `<div style="margin-top:8px;display:flex;gap:6px"><button class="btn small" type="button" data-restore>${t('restore')}</button><button class="btn small danger" type="button" data-purge>${t('purge')}</button></div>`;
    d.querySelector('[data-restore]').onclick = async () => { await api('/api/admin/rider/restore', { id: r.id }); await renderTrash(); await loadAdmin(); };
    d.querySelector('[data-purge]').onclick = async () => { if (!confirm(t('confirmPurge'))) return; await api('/api/admin/rider/purge', { id: r.id }); await renderTrash(); await loadAdmin(); };
    box.appendChild(d);
  });
}
$('trashBtn').onclick = () => { $('trashModal').classList.remove('hidden'); renderTrash(); };
$('trashClose').onclick = () => $('trashModal').classList.add('hidden');
$('mmBtn').onclick = async () => { $('mmModal').classList.remove('hidden'); $('mmList').innerHTML = '<div class="mut">…</div>'; await loadMismatch(); renderMismatch(); };
$('mmClose').onclick = () => $('mmModal').classList.add('hidden');
$('mmModal').addEventListener('click', e => { if (e.target === $('mmModal')) $('mmModal').classList.add('hidden'); });
$('trashModal').addEventListener('click', e => { if (e.target === $('trashModal')) $('trashModal').classList.add('hidden'); });
async function openLog(){
  $('logModal').classList.remove('hidden');
  const box = $('logList'); box.innerHTML = '';
  const j = await api('/api/admin/log');
  if (!j.items.length) { box.innerHTML = `<div class="mut" style="text-align:center;padding:18px">${t('logEmpty')}</div>`; return; }
  j.items.forEach(e => {
    const d = document.createElement('div'); d.className = 'mrow';
    d.innerHTML = `<div class="t1">${esc(e.action)}${e.riderName ? ': ' + esc(e.riderName) : ''} <span class="mut">${e.code ? '• ' + esc(e.code) : ''}</span></div>` +
      `<div class="t2">${fmtAt(e.at)} • ${esc(e.line)}${e.details ? '<br>' + esc(e.details) : ''}</div>`;
    box.appendChild(d);
  });
}
$('logBtn').onclick = openLog;
$('logClose').onclick = () => $('logModal').classList.add('hidden');
$('logModal').addEventListener('click', e => { if (e.target === $('logModal')) $('logModal').classList.add('hidden'); });

/* ---------- shifts: ثابت (written once, never moves) + ورادي (rotates weekly) ---------- */
let SHIFT_FILTER = 'all';   // all | fixed | flex | picked | not
function shiftLabA(n){ return n === 1 ? 'الوردية الأولى' : n === 2 ? 'الوردية التانية' : n === 3 ? 'الوردية التالتة' : '—'; }
function shiftNumA(n){ return n === 1 ? '١' : n === 2 ? '٢' : n === 3 ? '٣' : '—'; }
function shiftKindA(r){ return (r && r.kind === 'flex') ? 'ورادي' : 'ثابت'; }
function shiftRows(){
  const out = [];
  ((ADMIN_DATA && ADMIN_DATA.lines) || []).forEach(l => (l.riders || []).forEach(r => {
    out.push(Object.assign({ lineName: l.name }, r));
  }));
  return out;
}
/* same rule as shift.js on the server: a rotating pick belongs to the week it was made in
   and moves one step every Saturday 00:00 Cairo; a fixed pick never moves */
const SHIFT_WEEK_MS = 7 * 24 * 3600 * 1000;
const SHIFT_CAIRO_MS = 2 * 3600 * 1000;
function shiftWeekStart(ts){
  const local = ts + SHIFT_CAIRO_MS, day = 24 * 3600 * 1000;
  const back = (new Date(local).getUTCDay() + 1) % 7;
  return Math.floor(local / day) * day - back * day - SHIFT_CAIRO_MS;
}
function shiftStep(picked, steps){ return ((picked - 1 + steps) % 3 + 3) % 3 + 1; }
function shiftInfo(r){
  const picked = (r && r.shift >= 1 && r.shift <= 3) ? r.shift : 0;
  const fixed = !!(r && r.kind !== 'flex');
  if (!picked) return { picked: 0, now: 0, next: 0, fixed: fixed };
  const at = r.shiftPickedAt ? Date.parse(r.shiftPickedAt) : NaN;
  const base = isNaN(at) ? shiftWeekStart(Date.now()) : shiftWeekStart(at);
  const steps = fixed ? 0 : Math.round((shiftWeekStart(Date.now()) - base) / SHIFT_WEEK_MS);
  return { picked: picked, now: shiftStep(picked, steps), next: shiftStep(picked, steps + (fixed ? 0 : 1)), fixed: fixed };
}
const SHIFT_PCT = (n, tot) => tot ? (Math.round(n / tot * 1000) / 10) + '%' : '—';
const SHIFT_CARD = 'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.10);border-radius:14px';
function shiftKpi(n, label, color){
  return '<div style="' + SHIFT_CARD + ';padding:12px 8px;text-align:center">'
    + '<div style="font-size:24px;font-weight:800;color:' + (color || '#F2F4F8') + '">' + n + '</div>'
    + '<div style="font-size:11.5px;color:#9AA6B9;margin-top:2px">' + label + '</div></div>';
}
function shiftTrack(n, tot){
  return '<span style="flex:1;height:8px;border-radius:4px;background:rgba(255,255,255,.09);overflow:hidden;display:block">'
    + '<span style="display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#F2455A,#B3182B);width:' + (tot ? Math.max(3, Math.round(n / tot * 100)) : 0) + '%"></span></span>';
}
function shiftStatsHtml(rows){
  const fixedRows = rows.filter(r => r.kind !== 'flex');
  const flexRows = rows.filter(r => r.kind === 'flex');
  const pFixed = fixedRows.filter(r => shiftInfo(r).picked);
  const pFlex = flexRows.filter(r => shiftInfo(r).picked);
  const cur = [0, 0, 0], nxt = [0, 0, 0], fxd = [0, 0, 0];
  pFlex.forEach(r => { const s = shiftInfo(r); cur[s.now - 1]++; nxt[s.next - 1]++; });
  pFixed.forEach(r => { const s = shiftInfo(r); fxd[s.now - 1]++; });
  const totPicked = pFixed.length + pFlex.length;
  const byLine = {};
  pFlex.forEach(r => {
    const b = byLine[r.lineName] = byLine[r.lineName] || { n: 0, s: [0, 0, 0] };
    b.n++; b.s[shiftInfo(r).now - 1]++;
  });
  const lines = Object.keys(byLine).map(k => ({ name: k, n: byLine[k].n, s: byLine[k].s }))
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name, 'ar')).slice(0, 8);
  const max = lines.reduce((m, x) => Math.max(m, x.n), 0) || 1;
  const weekCard = (title, arr, tot, sub) => '<div style="' + SHIFT_CARD + ';padding:10px 12px;flex:1 1 240px;min-width:0">'
    + '<div style="font-size:12px;color:#9AA6B9;margin-bottom:8px">' + title + '</div>'
    + [1, 2, 3].map(n => '<div style="display:flex;align-items:center;gap:8px;margin:6px 0">'
      + '<span style="width:80px;flex:0 0 auto;font-size:12px;color:#C9D2E0">' + shiftLabA(n) + '</span>'
      + shiftTrack(arr[n - 1], tot)
      + '<b style="font-size:12.5px;min-width:24px;text-align:left;color:#F2F4F8">' + arr[n - 1] + '</b>'
      + '<span style="font-size:11px;color:#9AA6B9;min-width:44px;text-align:left">' + SHIFT_PCT(arr[n - 1], tot) + '</span>'
      + '</div>').join('')
    + (sub ? '<div style="font-size:11px;color:#7d8aa0;margin-top:6px">' + sub + '</div>' : '')
    + '</div>';
  return '<div class="shift-kpis">'
      + shiftKpi(rows.length, 'كل المسجلين')
      + shiftKpi(fixedRows.length, 'ثابت', '#E8A632')
      + shiftKpi(flexRows.length, 'ورادي', '#7fb2ff')
      + shiftKpi(totPicked, 'اختاروا', '#4ade80')
      + shiftKpi(rows.length - totPicked, 'لسه ما اختاروش', '#e0a252')
      + '</div>'
    + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">'
      + weekCard('الورادي — توزيع الأسبوع ده', cur, pFlex.length, pFlex.length + ' ورادي اختاروا')
      + weekCard('الورادي — توزيع الأسبوع الجاي', nxt, pFlex.length, 'بعد حركة السبت')
      + weekCard('الثابت — توزيع الورديات', fxd, pFixed.length, pFixed.length + ' ثابت كتبوا ورديتهم')
      + '</div>'
    + '<div style="' + SHIFT_CARD + ';padding:10px 12px;margin-bottom:12px">'
      + '<div style="font-size:12px;color:#9AA6B9;margin-bottom:8px">أعلى الخطوط بالورادي (وردية الأسبوع ده)</div>'
      + (lines.length ? lines.map(x => '<div style="display:flex;align-items:center;gap:8px;margin:6px 0">'
          + '<span style="font-size:12px;color:#C9D2E0;min-width:120px;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(x.name) + '</span>'
          + shiftTrack(x.n, max)
          + '<b style="font-size:12.5px;min-width:24px;text-align:left;color:#F2F4F8">' + x.n + '</b>'
          + '<span style="display:flex;gap:4px">' + [1, 2, 3].map(n => '<span style="font-size:10.5px;white-space:nowrap;padding:1px 6px;border:1px solid rgba(255,255,255,.10);border-radius:999px;color:#C9D2E0">' + shiftNumA(n) + ' ' + x.s[n - 1] + '</span>').join(' ') + '</span>'
          + '</div>').join('') : '<div style="text-align:center;padding:10px;color:#9AA6B9">لسه محدش اختار — التقسيم هيظهر أول ما الناس تختار</div>')
      + '</div>'
    + (totPicked ? '' : '<div style="font-size:12px;margin-bottom:10px;color:#e0a252">الأرقام فوق صفر لأن محدش اختار ورديته لسه — اللي ما اختارش مش محسوب في أي وردية.</div>');
}
async function renderShifts(){
  const box = $('shiftList');
  if (!box) return;
  let j = null;
  try { j = await api('/api/admin/shifts'); } catch (e) { j = null; }
  const rows = shiftRows();
  const stats = $('shiftStats');
  if (stats) stats.innerHTML = shiftStatsHtml(rows);
  const q = normQ(($('shiftQ').value || '').trim());
  let list = rows.filter(r => {
    const p = !!shiftInfo(r).picked;
    const flex = r.kind === 'flex';
    if (SHIFT_FILTER === 'fixed' && flex) return false;
    if (SHIFT_FILTER === 'flex' && !flex) return false;
    if (SHIFT_FILTER === 'picked' && !p) return false;
    if (SHIFT_FILTER === 'not' && p) return false;
    if (!q) return true;
    return normQ(r.name).includes(q) || normQ(r.code).includes(q) || normQ(r.lineName).includes(q);
  });
  list.sort((a, b) => (shiftInfo(a).picked ? 1 : 0) - (shiftInfo(b).picked ? 1 : 0) || String(a.name).localeCompare(String(b.name), 'ar'));
  const shown = list.slice(0, 300);
  box.innerHTML = shown.map(r => {
    const s = shiftInfo(r);
    const on = !!s.picked;
    const btns = [1, 2, 3, 0].map(n => {
      const lbl = n === 0 ? '—' : shiftNumA(n);
      const act = (n === 0 && !on) || (n === r.shift);
      return `<button class="btn small ${act ? '' : 'ghost'}" type="button" data-sset="${n}" data-rid="${esc(r.id)}" style="min-width:34px;padding:5px 7px">${lbl}</button>`;
    }).join('');
    const cell = (lab, v) => `<span style="font-size:11px;border:1px solid rgba(255,255,255,.10);border-radius:999px;padding:2px 8px;color:${v ? '#4ade80' : '#8b97aa'}">${lab}: ${v ? shiftLabA(v) : '—'}</span>`;
    const kindTag = `<span style="font-size:10.5px;padding:1px 8px;border-radius:999px;border:1px solid ${r.kind === 'flex' ? 'rgba(127,178,255,.45)' : 'rgba(232,166,50,.45)'};background:${r.kind === 'flex' ? 'rgba(127,178,255,.12)' : 'rgba(232,166,50,.12)'};color:${r.kind === 'flex' ? '#7fb2ff' : '#E8A632'}">${shiftKindA(r)}</span>`;
    const pills = !on ? ''
      : (r.kind === 'flex'
        ? cell('الأسبوع ده', s.now) + cell('الأسبوع الجاي', s.next)
        : cell('ورديته الثابتة', s.now));
    return `<div class="mrow" style="display:flex;gap:12px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap"><div style="min-width:0;flex:1 1 240px"><div class="t1">${esc(r.name)} <span class="mut">${r.code ? '• ' + esc(r.code) : ''}</span> ${kindTag}${on ? '' : ' <span class="badge" style="color:#e0a252">لسه ما اختارش</span>'}</div>`
      + `<div class="t2">${esc(r.lineName)}${r.shiftPickedAt ? ' • اختار ' + fmtAt(r.shiftPickedAt) : ''}</div>`
      + (pills ? `<div style="margin-top:7px;display:flex;gap:6px;flex-wrap:wrap">${pills}</div>` : '')
      + `</div><div style="display:flex;gap:6px;flex:none;align-self:center">${btns}</div></div>`;
  }).join('') || `<div class="mut" style="text-align:center;padding:18px">مفيش نتايج</div>`;
  if (list.length > shown.length) box.innerHTML += `<div class="mut" style="text-align:center;padding:10px">معروض ${shown.length} من ${list.length} — ابحث لتضييق النتايج</div>`;
  box.querySelectorAll('[data-sset]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { await api('/api/admin/shift/set', { riderId: b.dataset.rid, shift: +b.dataset.sset }); } catch (e) { }
    await loadAdmin(); await renderShifts();
  });
}
(function(){
  const bar = $('logBtn') && $('logBtn').parentNode;
  if (!bar || document.getElementById('shiftBtn')) return;
  if (!document.getElementById('shiftStatsStyle')) {
    const st = document.createElement('style'); st.id = 'shiftStatsStyle';
    st.textContent = '#shiftStats .shift-kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:10px}'
      + '@media(max-width:700px){#shiftStats .shift-kpis{grid-template-columns:repeat(2,1fr)}}'
      + '#shiftModal .modal-card{max-width:820px;width:min(820px,96vw)}'
      + '#shiftStats *{min-width:0;box-sizing:border-box}';
    document.head.appendChild(st);
  }
  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'shiftBtn'; btn.className = 'btn small ghost'; btn.textContent = 'الورديات';
  bar.insertBefore(btn, $('logBtn').nextSibling);
  const bg = document.createElement('div');
  bg.className = 'modal-bg hidden'; bg.id = 'shiftModal';
  bg.innerHTML = '<div class="modal-card">'
    + '<div class="modal-head"><h2>الورديات — كل الموظفين</h2><button class="icon-btn" id="shiftClose" type="button">✕</button></div>'
    + '<div id="shiftStats" style="padding:0 2px 12px"></div>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;padding:0 2px 10px">'
    + '<button class="btn small ghost" type="button" id="shiftFAll">الكل</button>'
    + '<button class="btn small ghost" type="button" id="shiftFFixed">ثابت</button>'
    + '<button class="btn small ghost" type="button" id="shiftFFlex">ورادي</button>'
    + '<button class="btn small ghost" type="button" id="shiftFPicked">اختاروا</button>'
    + '<button class="btn small ghost" type="button" id="shiftFNot">لسه ما اختاروش</button>'
    + '<input class="search" id="shiftQ" style="flex:1;margin:0" placeholder="ابحث باسم أو كود أو خط…">'
    + '</div>'
    + '<div class="modal-list" id="shiftList"></div>'
    + '</div>';
  document.body.appendChild(bg);
  btn.onclick = () => { bg.classList.remove('hidden'); renderShifts(); };
  $('shiftClose').onclick = () => bg.classList.add('hidden');
  bg.addEventListener('click', e => { if (e.target === bg) bg.classList.add('hidden'); });
  $('shiftFAll').onclick = () => { SHIFT_FILTER = 'all'; renderShifts(); };
  $('shiftFFixed').onclick = () => { SHIFT_FILTER = 'fixed'; renderShifts(); };
  $('shiftFFlex').onclick = () => { SHIFT_FILTER = 'flex'; renderShifts(); };
  $('shiftFPicked').onclick = () => { SHIFT_FILTER = 'picked'; renderShifts(); };
  $('shiftFNot').onclick = () => { SHIFT_FILTER = 'not'; renderShifts(); };
  $('shiftQ').addEventListener('input', () => renderShifts());
})();

/* ---------- add line ---------- */
function nlStopRow(v){
  const d = document.createElement('div');
  d.style.cssText = 'display:flex;gap:8px;margin-bottom:8px';
  d.innerHTML = `<input class="nl-stop" placeholder="${t('stopPh2')}" style="flex:1" value="${esc(v || '')}"><button class="btn small danger" type="button">✕</button>`;
  d.querySelector('button').onclick = () => d.remove();
  return d;
}
/* replaced by preview line modal */
$('nlAddStop').onclick = () => $('nlStops').appendChild(nlStopRow());
$('nlStops').appendChild(nlStopRow());
$('nlSave').onclick = async () => {
  const err = m => { const e = $('nlErr'); e.textContent = m; e.classList.remove('hidden'); };
  $('nlErr').classList.add('hidden');
  const name = $('nlName').value.trim();
  const stops = [...document.querySelectorAll('.nl-stop')].map(x => x.value.trim()).filter(x => x.length >= 2);
  if (name.length < 2) return err(t('errLineName'));
  if (ADMIN_DATA && ADMIN_DATA.lines.some(l => normQ(l.name) === normQ(name))) return err(t('errLineDup'));
  try {
    await api('/api/admin/line/add', { name, stops });
    $('nlName').value = '';
    $('nlStops').innerHTML = ''; $('nlStops').appendChild(nlStopRow());
    await loadAdmin();
  } catch (e) {
    err(e.payload && e.payload.error === 'dup' ? t('errLineDup') : e.payload && e.payload.error === 'stops' ? t('errNeedStop') : t('pwErr'));
  }
};

/* ---------- edit rider ---------- */
let EDIT_R = null;
function openEdit(r){
  EDIT_R = r;
  $('edName').value = r.name || '';
  $('edCode').value = r.code || '';
  $('edCompany').innerHTML = (ADMIN_DATA.companies || []).map(c => `<option ${c === r.company ? 'selected' : ''}>${esc(c)}</option>`).join('');
  syncEdProf(r.company === 'بروفيشنال', r.code || '');
  $('edDept').value = r.department || '';
  $('edStop').value = r.stop || '';
  fillEdLine(r);
  fillEdStops(r.lineId, r.stop);
  $('edTime').value = (r.time || '');
  openEditRest(r);
}
function fillEdLine(r){
  const sel = $('edLine');
  sel.innerHTML = (ADMIN_DATA.lines || []).map(l => { const cap = +l.capacity || 0, n = l.riders.length; const tag = cap ? ` (${n}/${cap}${n >= cap ? ' - ' + t('capFull') : ''})` : ` (${n})`; return `<option value="${esc(l.id)}"${l.id === r.lineId ? ' selected' : ''}>${esc(l.name)}${tag}</option>`; }).join('');
  const warn = () => {
    const l = (ADMIN_DATA.lines || []).find(x => x.id === sel.value) || {}; const cap = +l.capacity || 0;
    const full = sel.value !== r.lineId && cap > 0 && l.riders.length >= cap;
    const w = $('edLineWarn'); w.textContent = full ? t('edLineFull') : ''; w.classList.toggle('hidden', !full);
  };
  sel.onchange = () => { warn(); fillEdStops(sel.value, sel.value === r.lineId ? r.stop : ''); };
  warn();
}
function fillEdStops(lineId, curStop){
  const r = { stop: curStop };
  (function(){
    const ln = (ADMIN_DATA && ADMIN_DATA.lines || []).find(l => l.id === lineId) || {};
    const off = Array.isArray(ln.officialStops) ? ln.officialStops : [];
    const sel = $('edStopSel'), inp = $('edStop');
    if (off.length) {
      const cur = String(r.stop || '').trim();
      const extra = (cur && !off.includes(cur)) ? '<option value="' + esc(cur) + '" selected>' + esc(cur) + '</option>' : '';
      sel.innerHTML = off.map(s => '<option value="' + esc(s) + '"' + (s === cur ? ' selected' : '') + '>' + esc(s) + '</option>').join('') + extra + '<option value="__other__">' + esc(t('stopOther')) + '</option>';
      sel.classList.remove('hidden'); inp.classList.add('hidden'); inp.value = '';
      sel.onchange = () => { inp.classList.toggle('hidden', sel.value !== '__other__'); if (sel.value === '__other__') inp.focus(); };
    } else { sel.classList.add('hidden'); sel.innerHTML = ''; inp.classList.remove('hidden'); inp.value = r.stop || ''; }
  })();
}
function openEditRest(r){
  $('edKind').value = r.kind === 'flex' ? 'flex' : 'fixed';
  $('edStop2').value = r.stop2 || ''; $('edTime2').value = (r.time2 || '');
  $('edStop3').value = r.stop3 || ''; $('edTime3').value = (r.time3 || '');
  $('edShifts').style.display = r.kind === 'flex' ? 'flex' : 'none';
  $('edErr').classList.add('hidden');
  $('editModal').classList.remove('hidden');
}
function syncEdProf(prof, cur){
  $('edCodeLbl').textContent = prof ? t('fWorkplace') : t('fCode');
  $('edCode').classList.toggle('hidden', prof);
  $('edWorkplace').classList.toggle('hidden', !prof);
  if (prof) {
    const list = (ADMIN_DATA.companies || []).filter(c => c !== 'بروفيشنال');
    const extra = cur && !list.includes(cur) ? `<option selected>${esc(cur)}</option>` : '';
    $('edWorkplace').innerHTML = list.map(c => `<option ${c === cur ? 'selected' : ''}>${esc(c)}</option>`).join('') + extra;
  }
}
$('edCompany').addEventListener('change', () => syncEdProf($('edCompany').value === 'بروفيشنال', ''));
function closeEdit(){ $('editModal').classList.add('hidden'); EDIT_R = null; }
$('editClose').onclick = closeEdit;
$('editModal').addEventListener('click', e => { if (e.target === $('editModal')) closeEdit(); });
$('edKind').onchange = () => { $('edShifts').style.display = $('edKind').value === 'flex' ? 'flex' : 'none'; };
$('edCode').addEventListener('input', e => { const el = e.target; if ($('edCompany').value === 'بروفيشنال') return; el.value = el.value.replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x6F0)).replace(/[^0-9]/g, ''); });
['edTime', 'edTime2', 'edTime3'].forEach(id => $(id).addEventListener('blur', () => { const el = $(id); const n = normTime(el.value); if (n) el.value = n; }));
$('edSave').onclick = async () => {
  if (!EDIT_R) return;
  const err = m => { const e = $('edErr'); e.textContent = m; e.classList.remove('hidden'); };
  const edProf = $('edCompany').value === 'بروفيشنال';
  const payload = { id: EDIT_R.id, name: $('edName').value.trim(), code: edProf ? $('edWorkplace').value : $('edCode').value.trim(), company: $('edCompany').value, department: $('edDept').value.trim(), stopName: ($('edStopSel').classList.contains('hidden') || $('edStopSel').value === '__other__' ? $('edStop').value : $('edStopSel').value || '').trim(), time: normTime($('edTime').value) || $('edTime').value.trim(), kind: $('edKind').value, lineId: $('edLine').value, stop2: $('edStop2').value.trim(), time2: normTime($('edTime2').value) || $('edTime2').value.trim(), stop3: $('edStop3').value.trim(), time3: normTime($('edTime3').value) || $('edTime3').value.trim() };
  if (!validTripleName(payload.name)) return err(t('errNameTriple'));
  if (payload.company === 'بروفيشنال' ? payload.code.length < 2 : !payload.code) return err(payload.company === 'بروفيشنال' ? t('errWorkplace') : t('errCode'));
  if (!payload.time) return err(t('errTime'));
  if (payload.stopName.length < 2) return err(t('errStop'));
  if (payload.kind === 'flex') {
    if (payload.stop2.length < 2 || !payload.time2) return err(t('errStop2'));
    if (payload.stop3.length < 2 || !payload.time3) return err(t('errStop3'));
  }
  await api('/api/admin/rider/update', payload);
  closeEdit(); await loadAdmin();
};
$('admSearch').addEventListener('input', renderAdmin);
$('empSearch').addEventListener('input', renderEmpSearch);
function allStops(){
  const g = {};
  const add = stop => { const k = normQ(stop || ''); if (!k) return; const e = g[k] = g[k] || { k, names: {}, n: 0 }; e.names[stop] = (e.names[stop] || 0) + 1; e.n++; };
  ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { add(r.stop); if (r.kind === 'flex') { add(r.stop2); add(r.stop3); } }));
  return Object.values(g).map(e => ({ k: e.k, name: Object.keys(e.names).sort((a, b) => e.names[b] - e.names[a])[0], n: e.n })).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}
let STOP_EXACT = null;
/* ---------- stop map (Leaflet + OpenStreetMap, no keys) ---------- */
let LMAP = null, LLAYER = null, MAP_PICK = null, MAP_BUSY = false;
function loadLeaflet(){
  if (window.L) return Promise.resolve();
  return new Promise((ok, bad) => {
    const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(c);
    const j = document.createElement('script'); j.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; j.onload = ok; j.onerror = bad; document.head.appendChild(j);
  });
}
function mapStatusTxt(){
  const st = allStops(); let a = 0, m = 0, n = 0;
  st.forEach(x => { const g = GEO[x.k]; if (g && g.found) { if (g.auto) a++; else m++; } else n++; });
  $('mapCount').textContent = st.length;
  $('mapStatus').textContent = MAP_PICK ? t('mapPick') + ': ' + MAP_PICK.name : `${a} ${t('mapNAuto')} \u2022 ${m} ${t('mapNMan')} \u2022 ${n} ${t('mapNNone')}` + (MAP_BUSY ? ' \u2022 ' + t('mapWorking') : '');
}
function renderMap(fit){
  if (!LMAP) return;
  LLAYER.clearLayers();
  const pts = [];
  const miss = [];
  allStops().forEach(x => {
    const g = GEO[x.k];
    if (!g || !g.found) { miss.push(x); return; }
    const col = g.auto ? '#f2a33a' : '#2e9e6b';
    const mk = L.circleMarker([g.lat, g.lon], { radius: 6 + Math.min(x.n, 10), color: '#fff', weight: 2, fillColor: col, fillOpacity: .85 });
    const wrap = document.createElement('div'); wrap.style.cssText = 'direction:rtl;text-align:start;min-width:170px';
    wrap.innerHTML = `<b>${esc(x.name)}</b><div>${x.n} ${t('riders')}</div><div style="font-size:12px;color:#666;margin:4px 0">${g.auto ? esc(t('mapGuess')) + (g.place ? ': ' + esc(g.place) : '') : esc(t('mapManual'))}</div>`
      + `<div style="display:flex;gap:6px;flex-wrap:wrap"><a target="_blank" rel="noopener" href="${gmapsUrl(x.name, x.k)}">${t('mapGm')}</a><a href="#" data-fix>${t('mapFix')}</a>${g.auto ? '' : `<a href="#" data-clr>${t('mapClear')}</a>`}</div>`;
    wrap.querySelector('[data-fix]').onclick = e => { e.preventDefault(); mapStartPick(x); };
    const c = wrap.querySelector('[data-clr]'); if (c) c.onclick = async e => { e.preventDefault(); const r = await api('/api/admin/stopgeo/set', { key: x.k, clear: true }); GEO = r.geo || {}; renderMap(); };
    mk.bindPopup(wrap); mk.on('click', () => showMapStop(x)); mk.addTo(LLAYER); pts.push([g.lat, g.lon]);
  });
  if (fit && pts.length) LMAP.fitBounds(pts, { padding: [20, 20], maxZoom: 12 });
  $('mapMissing').innerHTML = miss.length ? `<div class="mut" style="font-weight:700;margin-bottom:6px">${t('mapNoLoc')} (${miss.length})</div>` + miss.map(x => `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid var(--line)"><span>${esc(x.name)} <span class="badge">${x.n}</span></span><span style="display:flex;gap:6px"><a class="btn small ghost" target="_blank" rel="noopener" href="${gmapsUrl(x.name, x.k)}">${t('mapGm')}</a><button class="btn small ghost" type="button" data-pickk="${esc(x.k)}">${t('mapFix')}</button></span></div>`).join('') : '';
  $('mapMissing').querySelectorAll('[data-pickk]').forEach(b => b.onclick = () => { const x = miss.find(y => y.k === b.dataset.pickk); if (x) mapStartPick(x); });
  mapStatusTxt();
}
function showMapStop(x){
  const p = $('mapStopPanel');
  p.innerHTML = '<div id="mapStopDetail"></div>' + stopCard(x.k, true);
  p.querySelectorAll('[data-stoprider]').forEach(b => b.onclick = () => {
    let h = null;
    ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (!h && r.id === b.dataset.stoprider) h = { r, l }; }));
    if (!h) return;
    const d = $('mapStopDetail');
    d.innerHTML = empFullCard(h);
    wireEmpButtons(d, [h]);
    d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
function mapStartPick(x){
  MAP_PICK = x; mapStatusTxt(); LMAP.closePopup();
  $('stopMap').scrollIntoView({ block: 'center' });
}
async function mapResolveLoop(limit){
  if (MAP_BUSY) return; MAP_BUSY = true; let stuck = 0, done = 0;
  try {
    while (!$('mapBody').classList.contains('hidden')) {
      const pend = allStops().filter(x => !GEO[x.k]).slice(0, Math.min(4, limit - done));
      if (!pend.length || done >= limit) break;
      done += pend.length;
      const before = Object.keys(GEO).length;
      const r = await api('/api/admin/stopgeo/resolve', { items: pend.map(x => ({ key: x.k, name: x.name })) });
      GEO = r.geo || GEO; renderMap();
      if (Object.keys(GEO).length === before) { if (++stuck >= 3) break; await new Promise(z => setTimeout(z, 3000)); } else stuck = 0;
    }
  } catch (e) {}
  MAP_BUSY = false; mapStatusTxt();
}
if ($('mapHead')) $('mapHead').onclick = async () => {
  const b = $('mapBody'); b.classList.toggle('hidden');
  if (b.classList.contains('hidden')) return;
  try { await loadLeaflet(); } catch (e) { $('mapStatus').textContent = t('mapOffline'); return; }
  if (!LMAP) {
    LMAP = L.map('stopMap').setView([30.3, 31.6], 8);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(LMAP);
    LLAYER = L.layerGroup().addTo(LMAP);
    LMAP.on('click', async e => {
      if (!MAP_PICK) return;
      const x = MAP_PICK; MAP_PICK = null;
      const r = await api('/api/admin/stopgeo/set', { key: x.k, name: x.name, lat: e.latlng.lat, lon: e.latlng.lng });
      GEO = r.geo || GEO; renderMap();
    });
  }
  setTimeout(() => LMAP.invalidateSize(), 150);
  try { GEO = (await api('/api/admin/stopgeo')).geo || {}; } catch (e) {}
  renderMap(true);
  $('mapAutoBtn').onclick = () => { if (!MAP_BUSY && confirm(t('mapAutoAsk'))) mapResolveLoop(20); };
};
function renderStopPick(open){
  const pk = $('stopPick');
  if (!open) { pk.classList.add('hidden'); return; }
  const nq = normQ(($('stopSearch').value || '').trim());
  const list = allStops().filter(x => !nq || x.k.includes(nq));
  pk.innerHTML = `<div class="mut" style="padding:6px 10px;font-size:12px">${t('stopsAll')} (${list.length})</div>` + (list.map(x => `<button type="button" class="btn small ghost" data-pickstop="${esc(x.k)}" data-pickname="${esc(x.name)}" style="display:flex;justify-content:space-between;width:100%;margin:2px 0;text-align:start"><span>${esc(x.name)}</span><span class="badge">${x.n}</span></button>`).join('') || `<div class="mut" style="padding:8px 10px">${t('stopNone')}</div>`);
  pk.classList.remove('hidden');
  pk.querySelectorAll('[data-pickstop]').forEach(b => b.onclick = () => { $('stopSearch').value = b.dataset.pickname; STOP_EXACT = b.dataset.pickstop; renderStopPick(false); renderStopSearch(); });
}
function renderStopSearch(){
  const nq = normQ(($('stopSearch').value || '').trim());
  const box = $('stopRes');
  box.innerHTML = nq ? ('<div id="stopDetail"></div>' + (stopCard(nq, STOP_EXACT === nq) || `<div class="card mut" style="margin-bottom:12px">${t('stopNone')}</div>`)) : '';
  box.querySelectorAll('[data-stoprider]').forEach(b => b.onclick = () => {
    let h = null;
    ADMIN_DATA.lines.forEach(l => l.riders.forEach(r => { if (!h && r.id === b.dataset.stoprider) h = { r, l }; }));
    if (!h) return;
    const d = $('stopDetail');
    d.innerHTML = empFullCard(h);
    wireEmpButtons(d, [h]);
    d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
$('stopSearch').addEventListener('input', () => { STOP_EXACT = null; renderStopPick(true); renderStopSearch(); });
$('stopSearch').addEventListener('focus', () => renderStopPick(true));
$('stopSearch').addEventListener('click', () => renderStopPick(true));
document.addEventListener('click', e => { if (e.target !== $('stopSearch') && !$('stopPick').contains(e.target)) renderStopPick(false); });
$('empSearch').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); renderEmpCard(); } });

/* ---------- boot ---------- */
(async () => {
  applyLang(); applyTheme();
  try {
    const me = await api('/api/me');
    if (me.user) { document.body.classList.toggle('is-viewer', me.user.role === 'viewer'); await bootAdmin(); return; }
  } catch (e) {}
  show('reg');
  document.addEventListener('click', function(ev){
    var t = ev.target && ev.target.closest ? ev.target.closest('#mdGoReg') : null;
    if (t && !LINES.length) loadPublic().catch(function(){});
  }, true);
  if (!document.getElementById('regFormCard').classList.contains('hidden')) loadPublic().catch(function(){});
})();
/* PWA: register the install-only service worker (no caching, network always) */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
window.addEventListener('appinstalled', () => { deferredInstall = null; const b = $('dlPC'); if (b) b.classList.add('hidden'); });
if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) { const b = $('dlPC'); if (b) b.classList.add('hidden'); }
$('dlPC').onclick = async () => {
  if (deferredInstall) {
    deferredInstall.prompt();
    try { await deferredInstall.userChoice; } catch (e) {}
    deferredInstall = null;
  } else {
    $('pcHint').classList.toggle('hidden');
  }
};

/* زرار التطبيق بينزّل ملف APK جديد متوقّع على السيرفر الحالي */

;

(function(){
 function proc(){
  const names={};((typeof ADMIN_DATA!=='undefined'&&ADMIN_DATA&&ADMIN_DATA.lines)||[]).forEach(l=>names[l.name]=l);
  document.querySelectorAll('#linesList > .card').forEach(card=>{
   const nm=card.querySelector('.nm');const l=nm&&names[nm.textContent.trim()];
   const mut=card.querySelector('.line-head .mut');
   if(l&&mut&&!mut.dataset.t){mut.dataset.t=1;mut.innerHTML=(l.time?'<span class="ltime">'+l.time.slice(0,5)+'</span> • ':'')+mut.innerHTML;}
   const g=card.querySelector('.line-head > div:last-child');
   if(!g||g.dataset.m)return;g.dataset.m=1;
   const d=document.createElement('details');d.className='lmore';
   const s=document.createElement('summary');s.textContent='⋮';
   const b=document.createElement('div');b.className='lmore-b';
   [...g.querySelectorAll('button,a')].forEach(x=>b.appendChild(x));
   d.append(s,b);
   d.addEventListener('click',e=>e.stopPropagation());
   d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('details.lmore[open]').forEach(o=>{if(o!==d)o.open=false;});});
   b.addEventListener('click',e=>{if(e.target.closest('button,a'))d.open=false;});
   g.appendChild(d);
  });
 }
 const box=document.getElementById('linesList');
 new MutationObserver(proc).observe(box,{childList:true});
 const closeOpen=()=>{const o=document.querySelector('details.lmore[open]');if(o)o.open=false;};
 document.addEventListener('click',e=>{const o=document.querySelector('details.lmore[open]');if(o&&!o.contains(e.target))o.open=false;},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOpen();});
 window.addEventListener('scroll',closeOpen,{capture:true,passive:true});
 proc();
})();

;

(function(){
 try{document.documentElement.dataset.theme='light';localStorage.setItem('els-theme','light');}catch(e){}
 const av=document.getElementById('adminView');
 const cards=[['companiesCard','الشركات'],['addLineHead','إضافة خط'],['statsHead','الإحصائيات'],['pwNew','كلمة السر']].map(([id,l])=>{const el=document.getElementById(id);return {el:el&&el.closest('.card'),id,l};}).filter(x=>x.el);
 const row=document.createElement('div');row.className='tools-row';
 const panel=document.createElement('div');panel.id='toolPanel';
 const anchor=document.getElementById('dupWarn');
 av.insertBefore(row,anchor);av.insertBefore(panel,anchor);
 const openers={companiesCard:'compBody',addLineHead:'addLineBody',statsHead:'statsBody'};
 const heads={companiesCard:'compHead',addLineHead:'addLineHead',statsHead:'statsHead'};
 cards.forEach(c=>{
  c.el.classList.add('hidden');panel.appendChild(c.el);
  const b=document.createElement('button');b.type='button';b.className='tchip';b.textContent=c.l;
  b.onclick=()=>{
   const was=!c.el.classList.contains('hidden');
   cards.forEach(o=>o.el.classList.add('hidden'));row.querySelectorAll('.tchip').forEach(x=>x.classList.remove('on'));
   if(!was){c.el.classList.remove('hidden');b.classList.add('on');
    const body=openers[c.id];if(body&&document.getElementById(body).classList.contains('hidden'))document.getElementById(heads[c.id]).click();}
   upd();
  };
  row.appendChild(b);
 });
 function upd(){
  const adm=!av.classList.contains('hidden');
  const t=adm?document.getElementById('stopSearch'):document.querySelector('header.brand');
  if(!t)return;const r=t.getBoundingClientRect();
  document.body.style.setProperty('--bandH',Math.round(r.bottom+window.scrollY+(adm?14:40))+'px');
 }
 window.addEventListener('resize',upd);
 new ResizeObserver(upd).observe(document.body);
 const prev=window.__after;window.__after=function(){if(prev)prev();upd();};
 setInterval(upd,700);
})();

;

(function(){
  var map={regView:'reg',loginView:'login',adminView:'admin',lineView:'line'};
  function sync(){
    for(var id in map){var el=document.getElementById(id);if(el&&!el.classList.contains('hidden')){document.documentElement.setAttribute('data-view',map[id]);return;}}
  }
  try{
    var obs=new MutationObserver(sync);
    Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)obs.observe(el,{attributes:true,attributeFilter:['class']});});
  }catch(e){}
  sync();
  var tb=document.getElementById('themeBtn');if(tb)tb.style.display='none';
  var go=document.getElementById('mdGoReg');
  if(go)go.addEventListener('click',function(){var f=document.getElementById('regFormCard');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});});
})();

;

(function(){
  /* الفلاج الوحيد: كارت 02 القديم بيظهر تاني لو اتحول لـ true */
  var SHOW_SELF=false;

  var root=document.documentElement, reg=document.getElementById('regView'),
      go=document.getElementById('mdGoReg'), f=document.getElementById('regFormCard'),
      body=document.getElementById('selfBody');
  if(!go||!f||!reg) return;
  if(SHOW_SELF) root.classList.add('show-self');

  if(!go.querySelector('.dd-arrow')){
    var ar=document.createElement('span');ar.className='dd-arrow';ar.textContent='\u25BE';go.appendChild(ar);
  }

  var NEWSTATUS='الخدمة متاحة · تسجيل في خط سير';
  try{ if(typeof I!=='undefined'&&I.ar) I.ar.heroStatus=NEWSTATUS; }catch(e){}
  var stEl=document.querySelector('[data-i18n="heroStatus"]');
  if(stEl) stEl.textContent=NEWSTATUS;

  /* ---------- صفحة تعديل الخط ---------- */
  var ev=document.createElement('div');ev.id='editView';ev.className='hidden';
  ev.innerHTML=''
   +'<div class="ed-top"><button type="button" class="ed-back" id="edBack">→ رجوع للتسجيل</button></div>'
   +'<div class="card">'
   +'<h2>تعديل خط السير</h2>'
   +'<div class="mut">اكتب كودك أو اسمك الثلاثي، وشوف تسجيلك وغيّر خط السير ومحطة الركوب.</div>'
   +'<div class="md-sec"><em>01</em><b>تأكيد هويتك</b><s></s></div>'
   +'<label for="edQuery">كودك أو اسمك الثلاثي</label>'
   +'<input id="edQuery" autocomplete="off" placeholder="مثال: 1533 أو أحمد محمد علي">'
   +'<div style="margin-top:12px"><button type="button" class="btn" id="edFindBtn" style="width:100%">اعرض تسجيلي</button></div>'
   +'<div class="err hidden" id="edErr"></div>'
   +'</div>'
   +'<div class="card hidden" id="edCard">'
   +'<div class="md-sec"><em>02</em><b>خط السير ومحطة الركوب</b><s></s></div>'
   +'<label>خط السير</label>'
   +'<div class="dd" id="lineEDD">'
   +'<div class="dd-field has-val" id="lineEField" role="button" tabindex="0" aria-haspopup="listbox"><span id="lineEFieldVal">— اختار الخط —</span><span class="dd-arrow">▾</span></div>'
   +'<div class="dd-panel" id="lineEPanel" hidden><input class="search" id="lineESearch" placeholder="ابحث عن الخط…"><div class="line-list" id="lineEList" role="listbox"></div></div>'
   +'</div>'
   +'<label for="edStop">محطة الركوب</label>'
   +'<input id="edStop" autocomplete="off" placeholder="اختار محطتك من القايمة">'
   +'<select id="edStopSel" class="hidden"></select>'
   +'<div class="ed-stops-hint hidden" id="edStopsHint"></div>'
   +'<label>ميعاد الركوب</label><div class="ed-ro"><span id="edTime">—</span></div>'
   +'<div class="md-sec"><em>03</em><b>بيانات الموظف</b><s></s></div>'
   +'<label>الاسم</label><div class="ed-ro"><span id="edName">—</span></div>'
   +'<label>الكود</label><div class="ed-ro"><span id="edCode">—</span></div>'
   +'<label>الحالة</label><div class="ed-ro"><span id="edKind">—</span></div>'
   +'<div class="ed-note">بتغيّر خط السير ومحطة الركوب من هنا. الميعاد وبياناتك بتتغيّر من مسؤول النقل.</div>'
   +'<div class="ok-box hidden" id="edOk" style="margin-top:12px"><div class="big" id="edOkBig">تم الحفظ ✔</div><div id="edOkMsg"></div></div>'
   +'<div class="ed-warn hidden" id="edPending"></div>'
   +'<div class="ed-warn hidden" id="edLocked">عدّلت تسجيلك مرة واحدة. أي تعديل جديد بيتبعت كطلب لمسؤول النقل يوافق عليه.</div>'
   +'<div id="edShift"></div>'
   +'<div style="margin-top:14px" id="edSaveWrap"><button type="button" class="btn" id="edSaveBtn" style="width:100%">حفظ التعديل</button></div>'
   +'</div>';
  reg.appendChild(ev);

  var link=document.createElement('button');
  link.id='editCard';link.type='button';link.className='md-row on';
  link.innerHTML='<span class="md-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></span>'
    +'<span class="md-t"><b>تعديل خط السير</b><small>لو مسجل قبل كده وعايز تغيّر خطك</small></span>'
    +'<em>02</em>';
  f.parentNode.insertBefore(link,f.nextSibling);

  /* ---------- لافتة الورادي على الصفحة الرئيسية ---------- */
  var shiftBanner=go.cloneNode(true);
  shiftBanner.id='shiftBanner';
  shiftBanner.removeAttribute('data-i18n');
  var sbIc=shiftBanner.querySelector('.md-ic');
  if(sbIc){ sbIc.innerHTML='<b style="font-size:15px;font-weight:800">و</b>'; }
  var sbT=shiftBanner.querySelector('.md-t b'); if(sbT) sbT.textContent='الورادي: اختار ورديتك من هنا';
  var sbS=shiftBanner.querySelector('.md-t small'); if(sbS) sbS.textContent='ورديتك بتتغير كل سبت — اختارها مرة واحدة بس';
  var sbE=shiftBanner.querySelector('em'); if(sbE) sbE.textContent='و';
  var sbAr=shiftBanner.querySelector('.dd-arrow'); if(sbAr) sbAr.remove();
  var sbSlot=document.getElementById('dxShiftSlot');
  if(sbSlot){ sbSlot.appendChild(shiftBanner); } else { go.parentNode.insertBefore(shiftBanner,go); }
  shiftBanner.onclick=function(){ openEdit(); setTimeout(function(){ if(edQ&&!cur) edQ.focus(); },180); };

  /* البادج بيظهر بس للموظف الورادي — الثابت ملهوش دعوة بالوردية */
  window.__elsBadge=function(kind){
    try{
      if(kind) localStorage.setItem('els-kind',kind);
      if(!shiftBanner) return;
      if(kind==='flex') shiftBanner.classList.add('flexon'); else shiftBanner.classList.remove('flexon');
    }catch(e){}
  };
  try{ if(localStorage.getItem('els-kind')==='flex') shiftBanner.classList.add('flexon'); }catch(e){}
  /* لو الجهاز حافظ كود الموظف، اسأل السيرفر عن نوعه بس واظهر البادج للورادي من أول دخول */
  window.__elsRememberCode=function(c){
    try{ var k=String(c==null?'':c).replace(/[^0-9]/g,''); if(k) localStorage.setItem('els-code',k); }catch(e){}
  };
  try{
    var savedCode=localStorage.getItem('els-code');
    if(savedCode){
      fetch('/api/public/kind',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:savedCode})})
        .then(function(r){ return r.json(); })
        .then(function(j){ if(j && j.found) window.__elsBadge(j.kind); })
        .catch(function(){});
    }
  }catch(e){}

  var $=function(id){return document.getElementById(id);};
  var edQ=$('edQuery'), edStop=$('edStop'), edCard=$('edCard'), edErr=$('edErr'),
      edFind=$('edFindBtn'), edSave=$('edSaveBtn'), edOk=$('edOk'), edOkMsg=$('edOkMsg'),
      field=$('lineEField'), panel=$('lineEPanel'), search=$('lineESearch'), list=$('lineEList');
  var cur=null, curQuery='', edLineId=null, curLineId='';

  function showErr(m){ if(!m){edErr.classList.add('hidden');edErr.textContent='';return;} edErr.textContent=m;edErr.classList.remove('hidden'); }
  function allLines(){ try{ return (typeof LINES!=='undefined'&&LINES)?LINES:[]; }catch(e){ return []; } }
  function lineById(id){ return allLines().filter(function(l){return l.id===id;})[0]||null; }

  function stopsHint(l){
    var h=$('edStopsHint');
    if(!l){ h.classList.add('hidden'); return; }
    var off=(l.officialStops||[]);
    if(off.length){
      var show=off.slice(0,6).join(' · ')+(off.length>6?' …':'');
      h.innerHTML='<b>نقط الخط ('+off.length+'):</b> '+show;
    } else {
      h.innerHTML='الخط ده مش محددله نقط — اكتب محطتك بنفسك.';
    }
    h.classList.remove('hidden');
  }
  function setLine(id,clearStop){
    var l=lineById(id);
    edLineId=l?l.id:null;
    $('lineEFieldVal').textContent=l?l.name:'— اختار الخط —';
    field.classList.toggle('has-val',!!l);
    if(clearStop) edStop.value='';
    try{ if(typeof fillStopPicker==='function') fillStopPicker('edStopSel','edStop',l); }catch(e){}
    try{ edStop.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    stopsHint(l);
  }
  function fillList(q){
    var qq=(q||'').trim(); list.innerHTML='';
    var items=allLines().filter(function(l){return !qq||l.name.indexOf(qq)>=0;});
    if(!items.length){ var em=document.createElement('div');em.className='line-empty';em.textContent='لا يوجد خط بهذا الاسم';list.appendChild(em);return; }
    items.forEach(function(l){
      var d=document.createElement('div');
      d.className='line-opt'+(l.id===edLineId?' on':'');
      d.setAttribute('role','option');
      d.appendChild(document.createTextNode(l.name));
      if(l.id===curLineId){ var b=document.createElement('span');b.className='ed-cur';b.textContent='الحالي';d.appendChild(b); }
      d.onclick=function(){ var changed=(l.id!==edLineId); setLine(l.id,changed); openPanel(false); };
      list.appendChild(d);
    });
  }
  function openPanel(o){
    panel.hidden=!o; field.classList.toggle('open',o);
    if(o){ fillList(search.value); ddOpenFX(field, panel, list); setTimeout(function(){search.focus();},60); }
    else panel.classList.remove('has-more');
  }
  field.addEventListener('click',function(){ openPanel(panel.hidden); });
  field.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();openPanel(panel.hidden);} });
  search.addEventListener('input',function(e){ fillList(e.target.value); });
  document.addEventListener('click',function(e){ if(!e.target.closest('#lineEDD')) openPanel(false); });

  function openEdit(){
    root.classList.add('edit-mode'); ev.classList.remove('hidden');
    window.scrollTo({top:0,behavior:'auto'});
    setTimeout(function(){ if(edQ && !cur) edQ.focus(); },120);
  }
  function closeEdit(){
    root.classList.remove('edit-mode'); ev.classList.add('hidden');
    window.scrollTo({top:0,behavior:'auto'});
  }
  link.addEventListener('click',function(e){e.preventDefault();openEdit();});
  $('edBack').addEventListener('click',function(e){e.preventDefault();closeEdit();});

  function render(d){
    cur=d;
    $('edTime').textContent=d.time||'—';
    $('edName').textContent=d.name||'—';
    $('edCode').textContent=d.code||'—';
    $('edKind').textContent=d.kind==='flex'?'متغير':'ثابت';
    var cl=allLines().filter(function(l){return l.name===d.line;})[0]||null;
    curLineId=cl?cl.id:'';
    edCard.classList.remove('hidden');
    setLine(curLineId,false);
    edStop.value=d.stop||'';
    try{ edStop.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    var locked=!!d.locked;
    edSave.textContent=locked?'إرسال طلب تعديل':'حفظ التعديل';
    $('edLocked').classList.toggle('hidden',!locked);
    var pend=d.pending||null;
    var pb=$('edPending');
    if(pend){ pb.innerHTML='طلبك المعلّق: <b>'+pend.toLine+'</b> · '+pend.toStop+' — مستني موافقة مسؤول النقل.'; pb.classList.remove('hidden'); }
    else pb.classList.add('hidden');
    edCard.scrollIntoView({behavior:'smooth',block:'start'});
    renderShift(d);
  }

  /* ---------- ورديتك: الموظف الورادي يختار ورديته الحالية مرة واحدة ---------- */
  function shiftLab(n){ return n===1?'الوردية الأولى':n===2?'الوردية التانية':'الوردية التالتة'; }
  function shiftNum(n){ return n===1?'١':n===2?'٢':'٣'; }
  function shiftCardHtml(d){
    var s=d.shift||{}, picked=(s.picked===1||s.picked===2||s.picked===3)?s.picked:0;
    var head='<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">'
      +'<span style="width:26px;height:26px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(180deg,#E2213A,#9E1024);color:#fff;font-weight:700;font-size:13px">و</span>'
      +'<b style="font-size:15px">ورديتك</b>'
      +'<span style="font-size:11px;opacity:.75;border:1px solid var(--line);border-radius:999px;padding:2px 8px">ورادي — بتتغير كل سبت</span>'
      +(picked?'':'<span style="font-size:11px;color:#e0a252;border:1px solid rgba(224,162,82,.4);border-radius:999px;padding:2px 8px">لسه ما اختارش</span>')+'</div>';
    if(picked){
      return '<div class="card" id="edShiftCard" style="margin-top:14px;border-color:rgba(74,222,128,.35)">'+head
        +'<div style="font-size:12.5px;opacity:.8;line-height:1.8">ورديتك اتسجلت واتقفلت. لو فيها غلط كلّم المسؤول وهو بيعدّلها.</div>'
        +'<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">'
        +'<div style="flex:1 1 130px;border:1px solid var(--line);border-radius:12px;padding:9px 11px"><div style="font-size:11.5px;opacity:.7">ورديتك دلوقتي</div><div style="font-size:16px;font-weight:700;margin-top:3px;color:#4ade80">'+shiftLab(s.now||picked)+'</div></div>'
        +'<div style="flex:1 1 130px;border:1px solid var(--line);border-radius:12px;padding:9px 11px"><div style="font-size:11.5px;opacity:.7">الأسبوع الجاي</div><div style="font-size:16px;font-weight:700;margin-top:3px">'+shiftLab(s.next||((picked%3)+1))+'</div></div>'
        +'</div>'
        +'<div style="font-size:11.5px;opacity:.7;margin-top:8px">الدورة: ١ ← ٢ ← ٣ ← ١، وبتتقدم خطوة كل يوم سبت.</div>'
        +'</div>';
    }
    return '<div class="card" id="edShiftCard" style="margin-top:14px">'+head
      +'<div style="font-size:12.5px;line-height:1.8;margin-bottom:10px">أنت مسجل <b>ورادي</b>، فورديتك بتتغير كل يوم سبت. اختار ورديتك الحالية مرة واحدة بس: لو اخترت <b>التانية</b>، يبقى الأسبوع الجاي <b>التالتة</b>، واللي بعده <b>الأولى</b>، وهكذا.</div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap" id="edShiftBtns">'
      +[1,2,3].map(function(n){return '<button type="button" class="btn ed-sh-btn" data-n="'+n+'" style="flex:1 1 90px;padding:12px 6px;font-weight:700">'+shiftNum(n)+' · '+shiftLab(n)+'</button>';}).join('')
      +'</div>'
      +'<div id="edShiftPrev" style="font-size:12px;opacity:.75;margin-top:9px;min-height:18px"></div>'
      +'<div style="margin-top:10px"><button type="button" class="btn" id="edShiftSave" disabled style="width:100%">تأكيد ورديتي</button></div>'
      +'<div style="font-size:11px;opacity:.7;margin-top:7px">تقدر تختار مرة واحدة بس — بعد التأكيد مش هتقدر تغيرها لوحدك.</div>'
      +'</div>';
  }
  function renderShift(d){
    if(window.__elsRememberCode && d && d.code) window.__elsRememberCode(d.code);
    if(window.__elsBadge) window.__elsBadge(d && d.kind);
    var box=$('edShift'); if(!box) return;
    if(!d || d.kind!=='flex'){ box.innerHTML=''; return; }
    box.innerHTML=shiftCardHtml(d);
    var save=$('edShiftSave');
    if(!save) return; /* already picked and locked */
    var chosen=0, prev=$('edShiftPrev'), wrap=$('edShiftBtns');
    wrap.querySelectorAll('.ed-sh-btn').forEach(function(b){
      b.onclick=function(){
        chosen=+b.dataset.n;
        wrap.querySelectorAll('.ed-sh-btn').forEach(function(x){ x.style.outline=''; x.style.background=''; });
        b.style.outline='2px solid #E2213A'; b.style.background='rgba(226,33,58,.18)';
        var nx=(chosen%3)+1;
        if(prev) prev.innerHTML='لو أكدت: ورديتك دلوقتي <b>'+shiftLab(chosen)+'</b> — والأسبوع الجاي <b>'+shiftLab(nx)+'</b>';
        save.disabled=false;
      };
    });
    save.onclick=function(){
      if(!chosen) return;
      save.disabled=true; save.textContent='بيتحفظ…';
      var isCodeQ=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      var body=isCodeQ?{code:curQuery}:{name:curQuery};
      body.shift=chosen;
      fetch('/api/public/my-shift',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
        .then(function(r){return r.json();})
        .then(function(j){
          if(j && j.ok){ cur.shift=j.shift; renderShift(cur); }
          else { save.disabled=false; save.textContent='تأكيد ورديتي';
            if(j && j.error==='locked' && j.shift){ cur.shift=j.shift; renderShift(cur); }
            else showErr('مش عارفين نسجل ورديتك دلوقتي. جرب تاني أو كلّم مسؤول النقل.'); }
        })
        .catch(function(){ save.disabled=false; save.textContent='تأكيد ورديتي'; showErr('حصل خطأ، جرب تاني.'); });
    };
  }

  async function find(){
    showErr(''); edCard.classList.add('hidden'); edOk.classList.add('hidden');
    var q=(edQ.value||'').trim();
    if(!q){showErr('اكتب الكود أو اسمك الثلاثي.');return;}
    var isCode=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(q);
    if(!isCode && q.split(/\s+/).filter(Boolean).length<3){showErr('اكتب اسمك ثلاثي.');return;}
    edFind.disabled=true; edFind.textContent='بيدوّر…';
    try{
      var r=await fetch('/api/public/my-line',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(isCode?{code:q}:{name:q})});
      var d=await r.json();
      if(r.status===429){showErr('محاولات كتير من الجهاز ده، استنى شوية وجرب تاني.');return;}
      if(!d.found){showErr(d.multi?'البيانات دي مطابقة لأكتر من تسجيل. اكتب الكود.':'مفيش تسجيل مطابق. راجع الكود أو اسمك الثلاثي.');return;}
      curQuery=q; render(d);
    }catch(e){showErr('حصل خطأ، جرب تاني.');}
    finally{ edFind.disabled=false; edFind.textContent='اعرض تسجيلي'; }
  }

  async function save(){
    if(!cur) return;
    var stop=(edStop.value||'').trim();
    if(!edLineId){showErr('اختار خط السير');return;}
    if(!stop||stop.length<2){showErr('اختار محطتك من نقط الخط');return;}
    var l=lineById(edLineId), off=(l&&l.officialStops)||[];
    if(edLineId!==curLineId && off.length && !off.some(function(x){return x.trim()===stop;})){
      showErr('الخط الجديد ليه نقط — اختار محطتك من نقط الخط الجديد'); return;
    }
    showErr('');
    var isReq=!!cur.locked;
    edSave.disabled=true; edSave.textContent=isReq?'بيتبعت…':'بيتحفظ…';
    try{
      var isCodeQ=/^[0-9\u0660-\u0669\u06F0-\u06F9\s]{2,}$/.test(curQuery);
      var body=isCodeQ?{code:curQuery}:{name:curQuery};
      body.lineId=edLineId; body.stop=stop;
      var r=await fetch(isReq?'/api/public/my-request':'/api/public/my-stop',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      var d=await r.json();
      if(r.status===429){showErr('محاولات كتير من الجهاز ده، استنى شوية وجرب تاني.');return;}
      if(!d.ok){
        if(d.error==='locked'){ cur.locked=true; render(cur); showErr('تسجيلك اتعدل مرة واحدة، التعديل الجديد بيتبعت كطلب للمسؤول.'); return; }
        if(d.error==='line'){ showErr('الخط ده مش متاح، اختار خط تاني.'); return; }
        if(d.error==='stopPick'){ showErr('اختار محطة من نقط الخط.'); return; }
        showErr('مفيش تسجيل مطابق. راجع الكود.'); return;
      }
      if(isReq){
        cur.pending={toLine:d.toLine||'',toStop:d.toStop||''};
        render(cur);
        $('edOkBig').textContent='تم إرسال الطلب ✔';
        edOkMsg.textContent='الخط: '+(d.toLine||'')+' · المحطة: '+d.toStop+' — مستني موافقة مسؤول النقل.';
        edOk.classList.remove('hidden');
        setTimeout(function(){edOk.scrollIntoView({behavior:'smooth',block:'center'});},120);
        return;
      }
      cur.stop=d.stop; cur.line=d.line||cur.line; if(!d.unchanged) cur.locked=true;
      render(cur);
      $('edOkBig').textContent='تم الحفظ ✔';
      if(d.unchanged){ edOkMsg.textContent='تسجيلك زي ما هو ✔'; }
      else if(d.official===false){ edOkMsg.textContent='تم الحفظ على خط «'+(d.line||'')+'». النقطة دي مش في نقط الخط الرسمية، هيراجعها مسؤول النقل.'; }
      else { edOkMsg.textContent='خط السير: '+(d.line||'')+' · المحطة: '+d.stop; }
      edOk.classList.remove('hidden');
      setTimeout(function(){edOk.scrollIntoView({behavior:'smooth',block:'center'});},120);
    }catch(e){showErr('حصل خطأ، جرب تاني.');}
    finally{ edSave.disabled=false; edSave.textContent=cur&&cur.locked?'إرسال طلب تعديل':'حفظ التعديل'; }
  }

  edFind.addEventListener('click',find);
  edQ.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();find();}});
  edSave.addEventListener('click',save);

  function formOpen(){return root.classList.contains('form-open');}
  document.addEventListener('click',function(e){
    if(e.target.closest('#mdGoReg')){
      e.preventDefault(); e.stopPropagation();
      if(formOpen()){ root.classList.remove('form-open'); return; }
      root.classList.add('form-open');
      if(body) body.classList.add('hidden');
      setTimeout(function(){var t=f.getBoundingClientRect().top+window.pageYOffset-200;window.scrollTo({top:t,behavior:'smooth'});},30);
    }
  },true);

  /* ---------- لوحة المسؤول: طلبات تعديل الخطوط ---------- */
  var mmBtn=document.getElementById('mmBtn'), adminView=document.getElementById('adminView');
  if(mmBtn&&adminView){
    var rqBtn=document.createElement('button');
    rqBtn.type='button';rqBtn.id='rqBtn';rqBtn.className='btn small ghost';
    rqBtn.innerHTML='<span>طلبات التعديل</span> <span class="badge hidden" id="rqCount"></span>';
    mmBtn.parentNode.insertBefore(rqBtn,mmBtn.nextSibling);
    var mb=document.createElement('div');mb.className='modal-bg hidden';mb.id='rqModal';
    mb.innerHTML='<div class="modal-card"><div class="modal-head"><h2>طلبات تعديل الخطوط</h2>'
      +'<button class="icon-btn" id="rqClose" type="button">✕</button></div>'
      +'<div class="mut" style="margin-bottom:8px;font-size:12.5px">الطلبات اللي الموظفين بعتوها بعد ما استخدموا تعديلهم الواحد.</div>'
      +'<div class="modal-list" id="rqList"></div></div>';
    document.body.appendChild(mb);
    var rqList=document.getElementById('rqList'), rqCount=document.getElementById('rqCount');
    function escH(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
    function whenH(iso){ try{ var d=new Date(iso); return d.toLocaleDateString('ar-EG')+' '+d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}); }catch(e){ return ''; } }
    async function loadRequests(){
      try{
        var r=await fetch('/api/admin/requests'); if(!r.ok) return;
        var d=await r.json(); var items=d.items||[];
        if(items.length){ rqCount.textContent=items.length; rqCount.classList.remove('hidden'); }
        else rqCount.classList.add('hidden');
        if(!items.length){ rqList.innerHTML='<div class="mut" style="text-align:center;padding:14px">مفيش طلبات معلّقة</div>'; return; }
        rqList.innerHTML=items.map(function(q){
          return '<div class="card" style="margin:0">'
            +'<div class="line-head"><span class="nm">'+escH(q.name)+'</span><span class="badge">'+escH(q.code||'—')+'</span></div>'
            +'<div style="margin-top:8px;font-size:12.5px;line-height:1.95">'
            +'<div>من: <b>'+escH(q.fromLine||'—')+'</b> · '+escH(q.fromStop||'—')+'</div>'
            +'<div>إلى: <b>'+escH(q.toLine||'—')+'</b> · '+escH(q.toStop||'—')+'</div>'
            +'<div class="mut" style="font-size:11px">'+escH(whenH(q.at))+'</div></div>'
            +'<div style="display:flex;gap:8px;margin-top:10px">'
            +'<button class="btn small" type="button" data-acc="'+escH(q.id)+'">قبول</button>'
            +'<button class="btn small ghost" type="button" data-rej="'+escH(q.id)+'">رفض</button>'
            +'</div></div>';
        }).join('');
      }catch(e){}
    }
    async function decide(id,acc){
      try{
        await fetch(acc?'/api/admin/request/accept':'/api/admin/request/reject',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id})});
        await loadRequests();
        if(acc && typeof loadAdmin==='function'){ try{ await loadAdmin(); }catch(e){} }
      }catch(e){}
    }
    rqList.addEventListener('click',function(e){
      var a=e.target.closest('[data-acc]'), j=e.target.closest('[data-rej]');
      if(a){ e.preventDefault(); a.disabled=true; decide(a.getAttribute('data-acc'),true); }
      if(j){ e.preventDefault(); j.disabled=true; decide(j.getAttribute('data-rej'),false); }
    });
    rqBtn.addEventListener('click',function(){ mb.classList.remove('hidden'); rqList.innerHTML='<div class="mut">…</div>'; loadRequests(); });
    document.getElementById('rqClose').addEventListener('click',function(){ mb.classList.add('hidden'); });
    mb.addEventListener('click',function(e){ if(e.target===mb) mb.classList.add('hidden'); });
    new MutationObserver(function(){ if(!adminView.classList.contains('hidden')) loadRequests(); })
      .observe(adminView,{attributes:true,attributeFilter:['class']});
    /* polling متوقّف لما التاب يبقى مخفي: التاب المخفي ميكلّفش سيرفر */
    var rqTimer = null, rqLast = 0;
    function rqVisible(){ return !adminView.classList.contains('hidden') && !document.hidden; }
    function rqTick(){
      if(!rqVisible()) return;
      var now = Date.now();
      if(now - rqLast < 60000) return;
      rqLast = now;
      loadRequests();
    }
    function rqStart(){ if(rqTimer) return; rqTimer = setInterval(rqTick, 120000); }
    function rqStop(){ if(rqTimer){ clearInterval(rqTimer); rqTimer = null; } }
    document.addEventListener('visibilitychange', function(){
      if(document.hidden){ rqStop(); return; }
      if(rqVisible()){ rqLast = 0; loadRequests(); rqStart(); }
    });
    if(!document.hidden) rqStart();
    window.__loadRequests=loadRequests;
  }
})();


;

/* ===== preview additions: per-line share link, full line editor, add/delete with rider move ===== */
(function(){
  'use strict';
  var BASE = (location.protocol === 'file:') ? 'https://elsewedy-lines-c5qw.onrender.com' : location.origin;
  function E(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function toast(msg){
    var t = document.getElementById('pvToast');
    if(!t){ t=document.createElement('div'); t.id='pvToast'; t.className='pv-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove('on'); }, 2800);
  }
  function shareUrl(line){ return BASE + '/?line=' + line.id; }
  function copyText(txt){
    return new Promise(function(res){
      if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){res(true);}, function(){res(false);}); }
      else res(false);
    }).then(function(ok){
      if(ok) return true;
      try{ var ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); return true; }catch(e){ return false; }
    });
  }
  function shell(title){
    var bg = document.createElement('div'); bg.className='modal-bg pv-modal';
    bg.innerHTML = '<div class="modal-card"><div class="modal-head"><h2>'+E(title)+'</h2><button class="icon-btn pv-x" type="button">\u2715</button></div><div class="modal-list pv-body"></div></div>';
    bg.addEventListener('click', function(e){ if(e.target===bg) bg.remove(); });
    bg.querySelector('.pv-x').onclick = function(){ bg.remove(); };
    document.body.appendChild(bg);
    return { bg: bg, body: bg.querySelector('.pv-body') };
  }

  /* ---------- full line editor (edit + add) ---------- */
  function openLineModal(line){
    var isNew = !line;
    var stops = line ? (line.officialStops || []).slice() : [];
    var m = shell(isNew ? 'إضافة خط جديد' : 'تعديل الخط');
    m.body.innerHTML =
      '<div class="pv-grid">'+
        '<label class="pv-lbl">اسم الخط</label>'+
        '<input class="pv-name" maxlength="120" value="'+E(line?line.name:'')+'" placeholder="مثال: العاشر الإدارية - بقاء">'+
        '<div class="pv-2">'+
          '<div><label class="pv-lbl">ميعاد القيام</label><input class="pv-time" inputmode="numeric" value="'+E(line?(line.time||'').slice(0,5):'')+'" placeholder="06:10"></div>'+
          '<div><label class="pv-lbl">السعة (كراسي)</label><input class="pv-cap" inputmode="numeric" value="'+E(line&&line.capacity?line.capacity:'')+'" placeholder="0 = بدون حد"></div>'+
        '</div>'+
        '<label class="pv-lbl">اسم السائق</label>'+
        '<input class="pv-drv" maxlength="120" value="'+E(line?line.driver||'':'')+'" placeholder="اسم السائق (اختياري)">'+
        '<label class="pv-lbl">المحطات (<span class="pv-sc">'+stops.length+'</span>)</label>'+
        '<div class="pv-chips"></div>'+
        '<div class="pv-add"><input class="pv-stnew" placeholder="اسم المحطة الجديدة"><button class="btn small pv-stadd" type="button">إضافة</button></div>'+
        '<div class="pv-err hidden"></div>'+
        '<div class="pv-actions"><button class="btn pv-save" type="button">'+(isNew?'إنشاء الخط':'حفظ التعديلات')+'</button><button class="btn small ghost pv-cancel" type="button">إلغاء</button></div>'+
        (isNew ? '' : '<div class="pv-sep"></div><div class="pv-danger"><div class="pv-dn">منطقة الخطر</div><button class="btn pv-delbtn" type="button">\u062d\u0630\u0641 \u0627\u0644\u062e\u0637</button><div class="pv-dh">هيسألك تأكيد، ولو عليه موظفين هيسألك تنقلهم على أنهي خط الأول.</div></div>')+
      '</div>';
    var chips = m.body.querySelector('.pv-chips'), sc = m.body.querySelector('.pv-sc');
    function drawChips(){
      chips.innerHTML = stops.length ? stops.map(function(s,i){ return '<span class="pv-chip">'+E(s)+' <b data-i="'+i+'">\u2715</b></span>'; }).join('')
        : '<span class="pv-note">مفيش محطات — أضف محطة واحدة على الأقل.</span>';
      sc.textContent = stops.length;
      chips.querySelectorAll('b[data-i]').forEach(function(b){ b.onclick = function(){ stops.splice(+b.dataset.i,1); drawChips(); }; });
    }
    drawChips();
    m.body.querySelector('.pv-stadd').onclick = function(){
      var inp = m.body.querySelector('.pv-stnew'), v = inp.value.trim();
      if(v.length < 2) return;
      if(!stops.some(function(x){ return x === v; })) stops.push(v);
      inp.value=''; drawChips();
    };
    m.body.querySelector('.pv-stnew').addEventListener('keydown', function(e){ if(e.key==='Enter'){ e.preventDefault(); m.body.querySelector('.pv-stadd').click(); } });
    m.body.querySelector('.pv-cancel').onclick = function(){ m.bg.remove(); };
    var delBtn = m.body.querySelector('.pv-delbtn');
    if(delBtn){
      var S = function(k,v){ delBtn.style.setProperty(k,v,'important'); };
      S('background','transparent'); S('background-image','none'); S('box-shadow','none');
      S('border','1.5px solid rgba(200,16,46,.85)'); S('color','#FF8A95');
      S('font-weight','800'); S('border-radius','12px'); S('padding','11px'); S('width','100%'); S('font-size','14px');
      delBtn.onclick = function(){ m.bg.remove(); openDeleteModal(line); };
    }
    m.body.querySelector('.pv-save').onclick = async function(){
      var err = m.body.querySelector('.pv-err'); err.classList.add('hidden');
      var name = m.body.querySelector('.pv-name').value.trim();
      var time = m.body.querySelector('.pv-time').value.trim();
      var cap  = m.body.querySelector('.pv-cap').value.trim();
      var drv  = m.body.querySelector('.pv-drv').value.trim();
      var show = function(msg){ err.textContent = msg; err.classList.remove('hidden'); };
      if(name.length < 2) return show('اسم الخط لازم يكون حرفين على الأقل.');
      if(ADMIN_DATA.lines.some(function(x){ return (!line || x.id!==line.id) && String(x.name).trim()===name; })) return show('فيه خط بنفس الاسم بالفعل.');
      if(isNew && stops.length < 1) return show('أضف محطة واحدة على الأقل.');
      if(time && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(time)) return show('الميعاد لازم يكون بالشكل 06:10.');
      this.disabled = true;
      try{
        if(isNew){
          var j = await api('/api/admin/line/add', { name: name, stops: stops });
          if(j && j.id) await api('/api/admin/line/update', { id: j.id, time: time, capacity: cap, driver: drv });
        } else {
          await api('/api/admin/line/update', { id: line.id, name: name, time: time, capacity: cap, driver: drv });
          var cur = line.officialStops || [];
          var jobs = [];
          cur.forEach(function(s){ if(stops.indexOf(s) < 0) jobs.push(api('/api/admin/line/stops', { lineId: line.id, op:'remove', name: s })); });
          stops.forEach(function(s){ if(cur.indexOf(s) < 0) jobs.push(api('/api/admin/line/stops', { lineId: line.id, op:'add', name: s })); });
          await Promise.all(jobs);
        }
        m.bg.remove();
        await loadAdmin();
        toast(isNew ? 'تم إنشاء الخط' : 'تم حفظ التعديلات');
      }catch(e){ this.disabled = false; show('مش عارف أحفظ التعديل — جرّب تاني.'); }
    };
  }

  /* ---------- delete with rider move ---------- */
  function openDeleteModal(line){
    var n = line.riders.length;
    var others = ADMIN_DATA.lines.filter(function(l){ return l.id !== line.id; });
    var m = shell('حذف الخط');
    var opts = others.map(function(l){ return '<option value="'+E(l.id)+'">'+E(l.name)+' ('+l.riders.length+')</option>'; }).join('');
    m.body.innerHTML =
      '<div class="pv-grid">'+
        '<div class="pv-warn">هتحذف الخط \u00ab'+E(line.name)+'\u00bb نهائيًا.</div>'+
        (n ? '<div class="pv-count"><b>'+n+'</b> موظف مسجل على الخط ده.</div>'+
             '<label class="pv-lbl">هينقلوا على أنهي خط؟</label>'+
             '<select class="pv-target">'+opts+'</select>'+
             '<div class="pv-note">هيتنقلوا بنفس بياناتهم (الاسم والكود والشركة) على أول محطة في الخط الجديد، وبعدها الخط يتحذف. العملية تتسجل في سجل العمليات.</div>'
           : '<div class="pv-count">مفيش موظفين على الخط، ينفع يتحذف على طول.</div>')+
        '<div class="pv-actions">'+
          '<button class="btn pv-del pv-go" type="button">'+(n ? 'انقل '+n+' موظف واحذف الخط' : 'تأكيد الحذف')+'</button>'+
          '<button class="btn small ghost pv-cancel" type="button">إلغاء</button>'+
        '</div>'+
        '<div class="pv-err hidden"></div>'+
      '</div>';
    m.body.querySelector('.pv-cancel').onclick = function(){ m.bg.remove(); };
    m.body.querySelector('.pv-go').onclick = async function(){
      var btn = this; btn.disabled = true;
      var err = m.body.querySelector('.pv-err');
      try{
        if(n){
          var target = m.body.querySelector('.pv-target').value;
          for(var i=0;i<line.riders.length;i++){
            await api('/api/admin/rider/update', { id: line.riders[i].id, lineId: target });
          }
        }
        await api('/api/admin/line/delete', { id: line.id });
        m.bg.remove(); await loadAdmin();
        toast('تم حذف الخط' + (n ? ' ونقل '+n+' موظف' : ''));
      }catch(e){ btn.disabled = false; err.textContent = 'حصلت مشكلة أثناء الحذف — مفيش تغيير اتحفظ، جرّب تاني.'; err.classList.remove('hidden'); }
    };
  }

  /* ---------- card decoration: share link + editor buttons ---------- */
  function decorateCards(){
    var box = document.getElementById('linesList'); if(!box || typeof ADMIN_DATA === 'undefined' || !ADMIN_DATA) return;
    box.querySelectorAll('.card').forEach(function(card){
      if(card.getAttribute('data-pv') === '1') return;
      var nmEl = card.querySelector('.nm'); if(!nmEl) return;
      var line = (ADMIN_DATA.lines||[]).filter(function(l){ return l.name === nmEl.textContent; })[0];
      if(!line) return;
      card.setAttribute('data-pv','1');
      var row = card.querySelector('.line-head > div:last-child') || card.querySelector('.line-head');
      var eb = card.querySelector('[data-editline]');
      if(eb){ eb.textContent = 'تعديل الخط'; eb.onclick = function(ev){ ev.stopPropagation(); openLineModal(line); }; }
      var db = card.querySelector('[data-delline]');
      if(db){ db.onclick = function(ev){ ev.stopPropagation(); openDeleteModal(line); }; }
      var tg = card.querySelector('[data-tg]');
      if(tg && !card.querySelector('[data-pvdel]')){
        var kb = document.createElement('button');
        kb.type='button'; kb.className='btn small ghost'; kb.setAttribute('data-pvdel','');
        kb.textContent = '\u062d\u0630\u0641 \u0627\u0644\u062e\u0637';
        var K = function(k,v){ kb.style.setProperty(k,v,'important'); };
        K('background','transparent'); K('background-image','none'); K('box-shadow','none');
        K('border','1.5px solid rgba(200,16,46,.75)'); K('color','#FF8A95'); K('font-weight','800');
        kb.onclick = function(ev){ ev.stopPropagation(); openDeleteModal(line); };
        tg.parentNode.insertBefore(kb, tg.nextSibling);
      }
      var sb = document.createElement('button');
      sb.type='button'; sb.className='btn small ghost'; sb.setAttribute('data-share',''); sb.textContent='نسخ لينك التسجيل';
      sb.onclick = function(ev){
        ev.stopPropagation();
        var url = shareUrl(line);
        copyText(url).then(function(){ toast('اتنسخ: ' + url); });
      };
      if(row) row.appendChild(sb);
      var bar = document.createElement('div');
      bar.className = 'pv-sharebar hidden';
      bar.innerHTML = '<code>'+E(shareUrl(line))+'</code><button class="btn small" type="button">نسخ</button>';
      bar.querySelector('button').onclick = function(ev){ ev.stopPropagation(); copyText(shareUrl(line)).then(function(){ toast('اتنسخ: ' + shareUrl(line)); }); };
      var head = card.querySelector('.line-head');
      if(head) head.parentNode.insertBefore(bar, head.nextSibling);
      sb.addEventListener('dblclick', function(){ bar.classList.toggle('hidden'); });
    });
  }
  var _renderAdmin = renderAdmin;
  renderAdmin = function(){ _renderAdmin.apply(this, arguments); try{ decorateCards(); }catch(e){} };

  /* ---------- add-line card in the toolbar opens the full editor ---------- */
  function hookAdd(){
    var ah = document.getElementById('addLineHead');
    if(ah && !ah.getAttribute('data-pvaddline')){
      ah.setAttribute('data-pvaddline','1');
      ah.onclick = function(ev){ ev.stopPropagation(); openLineModal(null); };
    }
  }
  setTimeout(hookAdd, 60);
  document.addEventListener('DOMContentLoaded', hookAdd);

  /* ---------- add-line button in the toolbar ---------- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-pvaddline]');
    if(b){ e.preventDefault(); openLineModal(null); }
  }, true);

  /* ---------- deep link: ?line=<id> preselects the line on the registration form ---------- */
  function deepLink(){
    var id = null;
    try{ id = new URLSearchParams(location.search).get('line'); }catch(e){}
    if(!id || !LINES || !LINES.length) return;
    var l = LINES.filter(function(x){ return x.id === id; })[0];
    if(!l) return;
    try{ dd1.setId(l.id); }catch(e){}
    document.documentElement.classList.add('form-open');
    setTimeout(function(){
      var f = document.getElementById('regFormCard');
      if(f) f.scrollIntoView({ block:'start' });
      toast('الخط متحدد: ' + l.name);
    }, 200);
  }
  var _loadPublic = loadPublic;
  loadPublic = async function(){ var r = await _loadPublic.apply(this, arguments); deepLink(); return r; };
  var tries = 0;
  var t = setInterval(function(){ if(LINES && LINES.length){ clearInterval(t); deepLink(); } else if(++tries > 40){ clearInterval(t); } }, 250);
})();

;

/* ===== seating panel: «الممر» (flat seat chart, selected rider marked in place) ===== */
(function(){
  var V = 'B';
  var NS='http://www.w3.org/2000/svg';
  function el(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
  function txt(x,y,s,size,fill,anchor,weight){
    var t=el('text',{x:x,y:y,'text-anchor':anchor||'middle','font-size':size,fill:fill,
      'font-family':"'Noto Kufi Arabic','Segoe UI',Tahoma,sans-serif",'font-weight':weight||400});
    t.textContent=s; return t;
  }
  function fig(cx, cy, s, cls, ri){
    var g = el('g', {'class':'seatfig '+cls, 'data-ri': (ri===undefined||ri<0?'':ri)});
    g.appendChild(el('circle',{cx:cx, cy:cy-s*0.60, r:s*0.40,'class':'fig-head'}));
    var w=s*0.74, top=cy-s*0.12, h=s*0.66, r=s*0.28;
    g.appendChild(el('path',{'d':'M '+(cx-w)+' '+(top+h)+' L '+(cx-w)+' '+(top+r)+' Q '+(cx-w)+' '+top+' '+(cx-w+r)+' '+top+
      ' L '+(cx+w-r)+' '+top+' Q '+(cx+w)+' '+top+' '+(cx+w)+' '+(top+r)+' L '+(cx+w)+' '+(top+h)+' Z','class':'fig-body'}));
    return g;
  }
  function nameOf(rid){
    try { if (rid>=0 && typeof LV_RIDERS!=='undefined' && LV_RIDERS[rid]) return String(LV_RIDERS[rid].name||''); } catch(e){}
    return '';
  }
  window.lvScene = function(cap, seatIds, standIds){
    var W=1000;
    var filled=(seatIds||[]).length;
    var total=Math.max(Math.min(cap||0,60), Math.ceil(filled/4)*4, 8);
    var rows=Math.max(2, Math.ceil(total/4));
    var pitch = V==='C' ? 96 : 88;
    var H = 150 + rows*pitch + 56;
    var svg=el('svg',{'class':'lv-scene bm-'+V,'viewBox':'0 0 '+W+' '+H,'xmlns':NS,'role':'img'});
    // shell
    svg.appendChild(el('rect',{x:24,y:18,width:W-48,height:H-36,rx:34,fill:'rgba(255,255,255,.015)',stroke:'rgba(255,255,255,.10)','stroke-width':2}));
    svg.appendChild(el('path',{'d':'M 120 20 L 880 20 L 830 92 L 170 92 Z',fill:'rgba(150,190,255,.05)',stroke:'rgba(255,255,255,.09)','stroke-width':1.4}));
    svg.appendChild(fig(110, 66, 40, 'fig-driver', -1));
    svg.appendChild(txt(880, 62, 'مقدمة الأتوبيس', 15, 'rgba(255,255,255,.28)', 'end'));
    // aisle (centre)
    var aisleX = W/2, aisleW = V==='C' ? 150 : 190;
    svg.appendChild(el('rect',{x:aisleX-aisleW/2,y:112,width:aisleW,height:H-152,rx:16,fill:'rgba(255,255,255,.012)',stroke:'rgba(255,255,255,.05)','stroke-width':1}));
    var colX = V==='C' ? [190, 380, 620, 810] : [236, 392, 608, 764];
    var y0=132, sW = V==='C' ? 182 : 138, sH= V==='C' ? 84 : 68;
    for (var r=0;r<rows;r++){
      for (var c=0;c<4;c++){
        var idx=r*4+c; if(idx>=total) continue;
        var cx=colX[c], cy=y0+r*pitch+sH/2;
        var on=idx<filled, rid = on ? (seatIds[idx]!==undefined?seatIds[idx]:-1) : -1;
        var g = el('g',{'class':'seat'+(on?' on':' empty')});
        g.appendChild(el('rect',{'class':'seat-tile',x:cx-sW/2,y:cy-sH/2,width:sW,height:sH,rx:14,
          fill: on?'rgba(104,148,232,.22)':'rgba(255,255,255,.038)',
          stroke: on?'rgba(150,192,255,.62)':'rgba(150,182,236,.32)','stroke-width': on?1.8:1.6,
          'stroke-dasharray': on?'':'7 5'}));
        if(on){
          if (V==='C'){
            g.appendChild(fig(cx, cy-12, 34, 'fig-on', rid));
            var nm = nameOf(rid);
            var short = nm.length>14 ? nm.slice(0,14)+'…' : nm;
            var nmEl=txt(cx, cy+26, short, 19, 'rgba(238,243,255,.94)', 'middle', 700); nmEl.setAttribute('textLength', String(sW-18)); nmEl.setAttribute('lengthAdjust','spacingAndGlyphs'); g.appendChild(nmEl);
          } else {
            g.appendChild(fig(cx, cy+2, 38, 'fig-on', rid));
          }
        }
        svg.appendChild(g);
      }
    }
    return {svg: new XMLSerializer().serializeToString(svg), drawn: total, rows: rows};
  };
})();

;

/* ===== rider detail: A = full-page profile, B = organised sheet ===== */
(function(){
  function L(ar, en){ try { return (lang === 'en') ? en : ar; } catch(e){ return ar; } }
  var SAVE_Y = 0, R_EL = null, PAGE = null, SHEET = null;

  function variant(){
    try { var p = new URLSearchParams(location.search).get('rdv'); return (p === 'A' || p === 'a') ? 'A' : 'B'; } catch(e){ return 'B'; }
  }
  function initials(n){
    var s = String(n || '').trim();
    if(!s) return '•';
    var parts = s.split(/\s+/);
    return (parts[0].charAt(0) + (parts[1] ? parts[1].charAt(0) : '')).slice(0,2);
  }
  function val(v, mono){
    var empty = (v === undefined || v === null || String(v).trim() === '');
    return '<span class="v' + (empty ? ' empty' : '') + (mono ? ' mono' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(v))) + '</span>';
  }
  function pRow(k, v, mono){
    return '<div class="rdp-row"><span class="k">' + esc(k) + '</span>' + val(v, mono) + '</div>';
  }
  function sCell(k, v, mono, wide){
    var empty = (v === undefined || v === null || String(v).trim() === '');
    return '<div class="rds-cell' + (wide ? ' wide' : '') + '"><span>' + esc(k) + '</span><b class="'
      + (empty ? 'empty' : '') + (mono ? ' mono' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(v))) + '</b></div>';
  }
  function lineOf(r){ try { return lvLine(r.lineId) || {}; } catch(e){ return {}; } }
  function timeOf(v){ return lvHHMM(v) || v; }

  /* ---------- shared actions ---------- */
  function doEdit(){
    var r = R_EL; close(); if(r) openEdit(r);
  }
  function doDelete(){
    var r = R_EL; if(!r) return;
    if(!confirm(t('confirmDel'))) return;
    api('/api/admin/rider/delete', { id: r.id }).then(function(){ close(); return loadAdmin(); }).catch(function(){});
  }

  /* ---------- A: full page ---------- */
  function buildPage(){
    if(PAGE) return;
    PAGE = document.createElement('div');
    PAGE.className = 'rdp hidden';
    PAGE.id = 'rdPage';
    PAGE.innerHTML = '<div class="rdp-bar">'
      + '<button class="rdp-back" type="button" id="rdpBack">\u203A</button>'
      + '<h2>' + L('بيانات الموظف','Employee details') + '</h2></div>'
      + '<div class="rdp-body" id="rdpBody"></div>'
      + '<div class="rdp-actions">'
      + '<button class="btn rd-edit" type="button" id="rdpEdit">' + L('تعديل','Edit') + '</button>'
      + '<button class="btn rd-del" type="button" id="rdpDel">' + L('مسح','Delete') + '</button></div>';
    document.body.appendChild(PAGE);
    document.getElementById('rdpBack').onclick = close;
    document.getElementById('rdpEdit').onclick = doEdit;
    document.getElementById('rdpDel').onclick = doDelete;
  }
  function renderPage(r){
    buildPage();
    var line = lineOf(r);
    var h = '<div class="rdp-hero"><div class="rdp-av">' + esc(initials(r.name)) + '</div>'
      + '<div class="rdp-id"><h1>' + (r.name ? esc(r.name) : L('من غير اسم','no name')) + '</h1>'
      + '<div class="sub"><b>#' + (r.code ? esc(r.code) : '—') + '</b>'
      + (r.company ? ' • ' + esc(r.company) : '') + '</div></div></div>';

    h += '<div class="rdp-card"><h3>' + L('بيانات أساسية','Basics') + '</h3>';
    h += pRow(L('الاسم','Name'), r.name);
    h += pRow(L('الكود','Code'), r.code, true);
    h += pRow(L('الشركة','Company'), r.company);
    h += pRow(L('القسم','Department'), r.department);
    h += pRow(L('نوع الراكب','Rider type'), r.rtype === 'external' ? L('من خارج الشركة','external') : L('موظف بالسويدي','Elsewedy employee'));
    h += pRow(L('نوع التسجيل','Registration kind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'));
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('الخط','Line') + '</h3>';
    h += pRow(L('الخط','Line'), line.name || '');
    h += pRow(L('محطة الركوب','Boarding stop'), r.stop);
    h += pRow(L('ميعاد الركوب','Boarding time'), timeOf(r.time));
    h += pRow(L('ترتيب المحطة في الخط','Stop position'), (r.stopPos !== undefined && r.stopPos !== null && +r.stopPos !== 999) ? r.stopPos : '');
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('الورديات','Shifts') + '</h3>';
    h += pRow(L('الوردية التانية — الخط','Second shift — line'), r.line2);
    h += pRow(L('الوردية التانية — المحطة','Second shift — stop'), r.stop2);
    h += pRow(L('الوردية التانية — الميعاد','Second shift — time'), timeOf(r.time2));
    h += pRow(L('الوردية التالتة — الخط','Third shift — line'), r.line3);
    h += pRow(L('الوردية التالتة — المحطة','Third shift — stop'), r.stop3);
    h += pRow(L('الوردية التالتة — الميعاد','Third shift — time'), timeOf(r.time3));
    h += '</div>';

    h += '<div class="rdp-card"><h3>' + L('بيانات التسجيل','Record') + '</h3>';
    h += pRow(L('تاريخ التسجيل','Registered at'), r.createdAt ? fmtAt(r.createdAt) : '');
    h += pRow(L('رقم التسجيل','Record id'), r.id, true);
    h += pRow(L('مقفول بعد تعديل الموظف','Locked after employee edit'), r.selfLocked ? L('أيوه','yes') : L('لأ','no'));
    h += pRow(L('تاريخ تعديل الموظف','Employee edit date'), r.selfEditedAt ? fmtAt(r.selfEditedAt) : '');
    h += '</div>';
    document.getElementById('rdpBody').innerHTML = h;
    PAGE.classList.remove('hidden');
    PAGE.scrollTop = 0;
  }

  /* ---------- B: organised sheet ---------- */
  function buildSheet(){
    if(SHEET) return;
    SHEET = document.createElement('div');
    SHEET.className = 'modal-bg hidden';
    SHEET.id = 'rdsModal';
    SHEET.innerHTML = '<div class="modal-card rds-card">'
      + '<div class="modal-head"><h2>' + L('بيانات الموظف','Employee details') + '</h2>'
      + '<button class="icon-btn" type="button" id="rdsClose">\u2715</button></div>'
      + '<div class="modal-list" id="rdsBody"></div>'
      + '<div class="rds-actions">'
      + '<button class="btn rd-edit" type="button" id="rdsEdit">' + L('تعديل','Edit') + '</button>'
      + '<button class="btn rd-del" type="button" id="rdsDel">' + L('مسح','Delete') + '</button></div></div>';
    document.body.appendChild(SHEET);
    SHEET.addEventListener('click', function(e){ if(e.target === SHEET) close(); });
    document.getElementById('rdsClose').onclick = close;
    document.getElementById('rdsEdit').onclick = doEdit;
    document.getElementById('rdsDel').onclick = doDelete;
  }
  function chip(txt, mut){
    var empty = (txt === undefined || txt === null || String(txt).trim() === '');
    return '<span class="rds-chip' + (empty || mut ? ' mut' : '') + '">'
      + (empty ? L('مش مسجل','not recorded') : esc(String(txt))) + '</span>';
  }
  function renderSheet(r){
    buildSheet();
    var line = lineOf(r);
    var h = '<div class="rds-sum"><div class="rds-av">' + esc(initials(r.name)) + '</div>'
      + '<div class="rds-id"><b>' + (r.name ? esc(r.name) : L('من غير اسم','no name')) + '</b>'
      + '<span>#' + (r.code ? esc(r.code) : '—') + (r.company ? ' • ' + esc(r.company) : '') + '</span></div></div>';

    h += '<div class="rds-chips">'
      + chip(line.name || L('الخط مش مسجل','line not recorded'))
      + chip(r.stop) + chip(timeOf(r.time)) + '</div>';

    h += '<div class="rds-sec">' + L('بيانات أساسية','Basics') + '</div><div class="rds-grid">';
    h += sCell(L('الشركة','Company'), r.company);
    h += sCell(L('القسم','Department'), r.department);
    h += sCell(L('نوع الراكب','Rider type'), r.rtype === 'external' ? L('من خارج الشركة','external') : L('موظف بالسويدي','Elsewedy employee'));
    h += sCell(L('نوع التسجيل','Kind'), r.kind === 'flex' ? t('kFlex') : t('kFixed'));
    h += '</div>';

    h += '<div class="rds-sec">' + L('الخط','Line') + '</div><div class="rds-grid">';
    h += sCell(L('الخط','Line'), line.name || '', false, true);
    h += sCell(L('محطة الركوب','Boarding stop'), r.stop);
    h += sCell(L('ميعاد الركوب','Boarding time'), timeOf(r.time));
    h += sCell(L('ترتيب المحطة في الخط','Stop position'), (r.stopPos !== undefined && r.stopPos !== null && +r.stopPos !== 999) ? r.stopPos : '', false, true);
    h += '</div>';

    h += '<div class="rds-sec">' + L('الورديات','Shifts') + '</div><div class="rds-grid">';
    h += sCell(L('الوردية التانية — الخط','Shift 2 line'), r.line2);
    h += sCell(L('الوردية التانية — المحطة','Shift 2 stop'), r.stop2);
    h += sCell(L('الوردية التانية — الميعاد','Shift 2 time'), timeOf(r.time2));
    h += sCell(L('الوردية التالتة — الخط','Shift 3 line'), r.line3);
    h += sCell(L('الوردية التالتة — المحطة','Shift 3 stop'), r.stop3);
    h += sCell(L('الوردية التالتة — الميعاد','Shift 3 time'), timeOf(r.time3));
    h += '</div>';

    h += '<div class="rds-sec">' + L('بيانات التسجيل','Record') + '</div><div class="rds-grid">';
    h += sCell(L('تاريخ التسجيل','Registered at'), r.createdAt ? fmtAt(r.createdAt) : '');
    h += sCell(L('رقم التسجيل','Record id'), r.id, true);
    h += sCell(L('مقفول بعد تعديل الموظف','Locked'), r.selfLocked ? L('أيوه','yes') : L('لأ','no'));
    h += sCell(L('تاريخ تعديل الموظف','Employee edit date'), r.selfEditedAt ? fmtAt(r.selfEditedAt) : '');
    h += '</div>';

    document.getElementById('rdsBody').innerHTML = h;
    SHEET.classList.remove('hidden');
    document.getElementById('rdsBody').scrollTop = 0;
  }

  function open(r){
    R_EL = r;
    if(variant() === 'B') renderSheet(r); else renderPage(r);
  }
  function close(){
    var was = false;
    if(PAGE && !PAGE.classList.contains('hidden')){ PAGE.classList.add('hidden'); was = true; }
    if(SHEET && !SHEET.classList.contains('hidden')){ SHEET.classList.add('hidden'); was = true; }
    R_EL = null;
    if(was){ try { window.scrollTo(0, SAVE_Y); } catch(e){} }
  }

  var _lvBindScene = lvBindScene;
  lvBindScene = function(riders){
    _lvBindScene.apply(this, arguments);
    var box = document.getElementById('lvRiders');
    if(!box) return;
    box.onclick = function(ev){
      var el = ev.target && ev.target.closest ? ev.target.closest('.lv-r') : null;
      if(!el) return;
      var ri = +el.getAttribute('data-ri');
      if(!(ri >= 0)) return;
      var r = (typeof LV_RIDERS !== 'undefined' && LV_RIDERS[ri]) ? LV_RIDERS[ri] : null;
      if(!r) return;
      try { lvSelect(ri); } catch(e){}
      SAVE_Y = window.scrollY || window.pageYOffset || 0;
      open(r);
    };
  };
})();

/* ---------- line cards: sheet (2026-12-14) ---------- */
var LS_COL={'إيجيتك':'#4d7fd6','الألمونيوم':'#e0526b','بروفيشنال':'#E8A632','العربيه الكابلات':'#3f9c86',
 'الاسلاك':'#5f8ed0','المتحدة للصناعات':'#b07a3c','الهندسية':'#a273b5','بيدي وير':'#7fa3c0','العالمية':'#3f9fa8'};
function lsHH(v){ var m=String(v==null?'':v).match(/^(\d{1,2}):(\d{2})/); return m?(('0'+m[1]).slice(-2)+':'+m[2]):''; }
function lsBuild(){
  if (document.getElementById('lsSheet')) return;
  var d=document.createElement('div'); d.id='lsSheet';
  d.innerHTML='<div class="ls-scrim" data-ls-close></div>'+
    '<div class="ls-panel" role="dialog" aria-modal="true">'+
      '<div class="ls-hd">'+
        '<button class="ls-back" type="button" data-ls-close aria-label="رجوع"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>'+
        '<div class="ls-t"><h2 id="lsName"></h2><div class="ls-meta" id="lsMeta"></div></div>'+
        '<span class="ls-adm">الإدارة</span>'+
      '</div>'+
      '<div class="ls-body" id="lsBody"></div>'+
    '</div>';
  document.body.appendChild(d);
  d.addEventListener('click',function(e){ if(e.target.closest('[data-ls-close]')) lsClose(); });
}
function lsDetailHTML(l){
  var rs=l.riders||[], g={}, order=[];
  rs.forEach(function(r){ var s=r.stop||'بدون محطة'; if(!g[s]){g[s]=[];order.push(s);} g[s].push(r); });
  var cm={}; rs.forEach(function(r){var c=r.company||'—'; cm[c]=(cm[c]||0)+1;});
  var cs=Object.keys(cm).map(function(k){return [k,cm[k]];}).sort(function(a,b){return b[1]-a[1];});
  var h='<div class="ls-stats">'+
    '<div><b class="num">'+rs.length+'</b><span>مسجل</span></div>'+
    '<div><b class="num">'+l.stops.length+'</b><span>محطة على الخط</span></div>'+
    '<div><b class="num">'+order.length+'</b><span>محطة فيها مسجلين</span></div>'+
    '<div><b class="num">'+(lsHH(l.time)||'—')+'</b><span>ميعاد الخط</span></div>'+
    '</div>';
  if(cs.length) h+='<div class="ls-comps">'+cs.map(function(c){
    return '<div><i style="background:'+(LS_COL[c[0]]||'#8fa0b8')+'"></i>'+esc(c[0])+'<b class="num">'+c[1]+'</b></div>';}).join('')+'</div>';
  h+='<div class="ls-pl"><div class="ls-plh"><span>المسجلين على الخط</span><b class="num">'+rs.length+'</b></div>';
  if(!rs.length) h+='<div class="ls-empty">'+t('noRiders')+'</div>';
  var j=0;
  order.forEach(function(s){
    h+='<div class="ls-grp"><span>'+esc(s)+'</span><b class="num">'+g[s].length+'</b></div>';
    h+=g[s].map(function(r){
      var times=[r.time,r.time2,r.time3].map(lsHH).filter(Boolean), uniq=[];
      times.forEach(function(x){ if(uniq.indexOf(x)<0) uniq.push(x); });
      var sub=[r.department||'', r.kind==='flex'?t('kFlex'):t('kFixed')].filter(Boolean).join(' · ');
      return '<div class="ls-per" style="--j:'+(j>18?18:j++)+'">'+
        '<span class="ls-code num">'+(r.code?esc(r.code):'—')+'</span>'+
        '<span class="ls-pn">'+esc(r.name)+'</span>'+
        '<span class="ls-pc"><i style="background:'+(LS_COL[r.company]||'#8fa0b8')+'"></i>'+esc(r.company||'—')+'</span>'+
        '<span class="ls-ps">'+esc(sub)+'</span>'+
        '<span class="ls-tm num">'+(uniq.length?uniq.join(' · '):'—')+'</span>'+
        '</div>';
    }).join('');
  });
  h+='</div>';
  h+='<div class="ls-foot"><button class="btn small" type="button" id="lsFull">الجدول الكامل والتعديل</button></div>';
  return h;
}
function openLineSheet(l){
  lsBuild();
  var sh=document.getElementById('lsSheet');
  document.getElementById('lsName').textContent=l.name;
  document.getElementById('lsMeta').textContent=[l.stops.length+' محطة', l.time?('ميعاد '+lsHH(l.time)):'', l.carType||'', l.tripStatus||''].filter(Boolean).join(' · ');
  document.getElementById('lsBody').innerHTML=lsDetailHTML(l);
  sh.classList.add('on'); document.body.style.overflow='hidden';
  document.getElementById('lsBody').scrollTop=0;
  var b=document.getElementById('lsFull');
  if(b) b.onclick=function(){ var id=l.id; lsClose(); openLine(id); };
}
function lsClose(){
  var sh=document.getElementById('lsSheet'); if(!sh) return;
  sh.classList.remove('on'); document.body.style.overflow='';
}
