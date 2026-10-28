import {titles,descriptions,experiments} from "./catalog";
import {canonicalExperiment} from "./routes";
import type { Lang } from "../i18n";
export const shortTitles: Record<Lang, string[]> = {
  "kk": [
    "Бірқалыпты қозғалыс",
    "Үдемелі қозғалыс",
    "Еркін түсу",
    "Бұрышпен лақтыру",
    "Ньютонның екінші заңы",
    "Үйкеліс пен көлбеу",
    "Денелердің соқтығысуы",
    "Механикалық энергия",
    "Математикалық маятник",
    "Серіппелі маятник",
    "Қимасы өзгеретін құбыр",
    "Ыдыстан сұйықтық ағуы",
    "Аэротрубадағы пішіндер",
    "Қанат профилі"
  ],
  "ru": [
    "Равномерное движение",
    "Движение с ускорением",
    "Свободное падение",
    "Бросок под углом",
    "Второй закон Ньютона",
    "Трение на склоне",
    "Столкновение тел",
    "Механическая энергия",
    "Математический маятник",
    "Пружинный маятник",
    "Труба с сужением",
    "Истечение из сосуда",
    "Формы в аэротрубе",
    "Профиль крыла"
  ],
  "en": [
    "Uniform motion",
    "Accelerated motion",
    "Free fall",
    "Projectile motion",
    "Newton’s second law",
    "Friction on a slope",
    "Colliding bodies",
    "Mechanical energy",
    "Simple pendulum",
    "Spring oscillator",
    "Narrowing pipe",
    "Draining a tank",
    "Shapes in airflow",
    "Airfoil flow"
  ]
};
export const summaries: Record<Lang, string[]> = {
  "kk": [
    "Жылдамдық тұрақты болса, бірдей уақытта бірдей жол жүріледі.",
    "Тұрақты үдеу жылдамдықты уақыт бойынша өзгертеді.",
    "Еркін түскен дене жерге қарай үдейді.",
    "Траектория көлденең және тік қозғалыстан құралады.",
    "Күш артса, үдеу артады; масса артса, үдеу азаяды.",
    "Үйкеліс сырғанауды тежейді немесе денені тыныштықта ұстайды.",
    "Сыртқы күшсіз жүйенің толық импульсі сақталады.",
    "Потенциалдық және кинетикалық энергия бір-біріне айналады.",
    "Маятник ауырлық күшінің әсерінен тербеледі.",
    "Серіппе күші жүкті тепе-теңдікке қайтарады.",
    "Құбыр тарылғанда сұйықтық жылдамырақ ағады.",
    "Деңгей төмендеген сайын ағын баяулайды.",
    "Дене пішіні оның артындағы ізге әсер етеді.",
    "Шабуыл бұрышы ағынның бөлінуіне әсер етеді."
  ],
  "ru": [
    "При постоянной скорости за равное время проходят равный путь.",
    "Постоянное ускорение меняет скорость со временем.",
    "Свободно падающее тело ускоряется к земле.",
    "Траектория складывается из горизонтального и вертикального движения.",
    "Больше сила — больше ускорение; больше масса — меньше ускорение.",
    "Трение замедляет скольжение или удерживает тело в покое.",
    "Без внешней силы полный импульс системы сохраняется.",
    "Потенциальная и кинетическая энергия переходят друг в друга.",
    "Маятник колеблется под действием силы тяжести.",
    "Сила пружины возвращает груз к равновесию.",
    "В сужении трубы жидкость течёт быстрее.",
    "По мере снижения уровня струя замедляется.",
    "Форма тела влияет на след за ним.",
    "Угол атаки влияет на отрыв потока."
  ],
  "en": [
    "At constant speed, equal times give equal distances.",
    "Constant acceleration changes velocity over time.",
    "A freely falling body accelerates towards the ground.",
    "Horizontal and vertical motion combine to form the trajectory.",
    "More force gives more acceleration; more mass gives less.",
    "Friction slows sliding or holds the object at rest.",
    "Without external forces, total momentum is conserved.",
    "Potential and kinetic energy transform into each other.",
    "Gravity makes the pendulum oscillate.",
    "The spring force returns the mass towards equilibrium.",
    "Liquid moves faster in a narrower section.",
    "The jet slows as the water level drops.",
    "Body shape affects the wake behind it.",
    "Angle of attack affects flow separation."
  ]
};
export const relatedExperiments: number[][] = [[2, 5, 6], [1, 3, 4], [4, 8, 5], [3, 8, 2], [1, 2, 6], [5, 8, 1], [5, 8, 1], [4, 7, 9], [10, 8, 3], [9, 5, 8], [12, 13, 14], [11, 3, 8], [14, 11, 6], [13, 11, 5]];

for(const lang of ['kk','ru','en'] as const){shortTitles[lang][0]=titles[lang][0];shortTitles[lang][12]=titles[lang][12];for(const id of [15,17,18,19,20,21,22]){shortTitles[lang][id-1]=titles[lang][id-1];summaries[lang][id-1]=descriptions[lang][id-1]}}
for(let index=0;index<22;index++){const id=index+1;relatedExperiments[index]=[...new Set((relatedExperiments[index]||[15,17,1]).map(canonicalExperiment))].filter(other=>other!==canonicalExperiment(id)&&experiments.some(e=>e.id===other));for(const other of [1,13,15,17])if(relatedExperiments[index].length<3&&other!==canonicalExperiment(id)&&!relatedExperiments[index].includes(other))relatedExperiments[index].push(other)}
