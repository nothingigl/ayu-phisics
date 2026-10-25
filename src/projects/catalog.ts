import { photoProjects } from "./photo-projects";
import {canonicalExperiment} from "../experiments/routes";
import type { Lang } from "../i18n";
export type ProjectCategory = "robotics" | "digital" | "energy" | "applied";
export type ProjectStatus = "idea" | "available" | "prototype";
export interface ProjectTranslation {
 photoAlt?: string;
 title: string; intro: string; problem: string; goal: string; steps: string[];
 connection: string; tools: string[]; phases: string[]; verification: string;
 expected: string; limits: string; safety?: string; tags: string[];
}
export interface Project {
 photo?: {src:string;thumbnail:string;width:number;height:number;source:string};
 action?: "experiments";
 id: string; category: ProjectCategory; status: ProjectStatus;
 difficulty: "beginner" | "intermediate"; relatedExperiments: number[];
 translations: Record<Lang, ProjectTranslation>;
}
export const projects: Project[] = [
  ...photoProjects,
  {
    "id": "obstacle-robot",
    "category": "robotics",
    "difficulty": "intermediate",
    "status": "idea",
    "relatedExperiments": [
      1,
      6
    ],
    "translations": {
      "kk": {
        "title": "Кедергіден айналып өтетін робот",
        "intro": "Қашықтықты өлшеп, кедергіге жақындағанда бағытын өзгертетін шағын робот идеясы.",
        "problem": "Робот алдындағы кедергіні анықтап, соқтығысудан бұрын бағытын өзгертуі керек.",
        "goal": "Қашықтық өлшеміне сүйенетін қозғалыс алгоритмін құрастыру.",
        "steps": [
          "Датчик алдағы қашықтықты өлшейді.",
          "Микроконтроллер өлшемді шекпен салыстырады.",
          "Кедергі жақын болса, қозғалтқыштар тоқтап, робот бұрылады.",
          "Робот қайта өлшеп, жол ашық болса қозғалады."
        ],
        "connection": "Қозғалыс, жылдамдық және үйкеліс тоқтау жолына әсер етеді. Ультрадыбыстық датчик дыбыс импульсінің барып-қайту уақытынан қашықтықты бағалайды.",
        "tools": [
          "Микроконтроллер",
          "Ультрадыбыстық датчик",
          "Шасси, қозғалтқыштар және драйвер",
          "Төмен кернеулі қорек"
        ],
        "phases": [
          "Сызба мен тоқтау шартын дайындау.",
          "Датчик пен қозғалтқыштарды жеке тексеру.",
          "Шекті қашықтықты баптап, қарапайым жолда сынау."
        ],
        "verification": "Бірдей жылдамдықта кедергіге 10 рет жақындатыңыз. Тоқтау қашықтығын (см), әрекет уақытын (с) және соқтығысулар санын жазыңыз; екі шекті мәнді салыстырыңыз.",
        "expected": "Қарапайым жағдайда кедергі алдында тоқтап, бос бағытқа бұрылуы мүмкін; бұл болжам сынақпен тексеріледі.",
        "limits": "Қарапайым алгоритм күрделі ортада толық автономды навигация бермейді. Жұмсақ не қиғаш бет өлшемді бұрмалауы мүмкін.",
        "safety": "Дөңгелектерді ұстамаңыз. Сымдарды қорек өшкенде жалғап, төмен кернеуді қолданыңыз.",
        "tags": [
          "робот",
          "датчик",
          "қозғалыс"
        ]
      },
      "ru": {
        "title": "Робот, объезжающий препятствия",
        "intro": "Идея небольшого робота, измеряющего расстояние и меняющего направление перед препятствием.",
        "problem": "Роботу нужно обнаружить преграду и изменить путь до столкновения.",
        "goal": "Разработать алгоритм движения по измеренному расстоянию.",
        "steps": [
          "Датчик измеряет расстояние.",
          "Микроконтроллер сравнивает его с порогом.",
          "При близкой преграде двигатели останавливаются и поворачивают робот.",
          "После нового измерения робот продолжает свободный путь."
        ],
        "connection": "Движение, скорость и трение влияют на тормозной путь. Ультразвуковой датчик оценивает расстояние по времени прохождения звукового импульса туда и обратно.",
        "tools": [
          "Микроконтроллер",
          "Ультразвуковой датчик",
          "Шасси, двигатели и драйвер",
          "Низковольтное питание"
        ],
        "phases": [
          "Подготовить схему и условие остановки.",
          "Проверить датчик и двигатели отдельно.",
          "Настроить порог и испытать простой маршрут."
        ],
        "verification": "При одной скорости проведите 10 подходов к преграде. Запишите расстояние остановки (см), время реакции (с) и число столкновений; сравните два порога.",
        "expected": "В простых условиях робот предположительно сможет остановиться и повернуть; это нужно проверить.",
        "limits": "Простой алгоритм не обеспечивает автономную навигацию в сложной среде. Мягкие или наклонные поверхности могут искажать измерения.",
        "safety": "Не касайтесь вращающихся колёс. Подключайте провода при отключённом низковольтном питании.",
        "tags": [
          "робот",
          "датчик",
          "движение"
        ]
      },
      "en": {
        "title": "Obstacle-avoiding robot",
        "intro": "A small robot concept that measures distance and changes direction near an obstacle.",
        "problem": "The robot needs to detect an obstacle and change course before collision.",
        "goal": "Develop a motion algorithm driven by distance measurements.",
        "steps": [
          "A sensor measures distance ahead.",
          "The microcontroller compares it with a threshold.",
          "If an obstacle is close, the motors stop and turn the robot.",
          "The robot measures again and moves if the path is clear."
        ],
        "connection": "Motion, speed and friction affect stopping distance. An ultrasonic sensor estimates distance from the round-trip travel time of a sound pulse.",
        "tools": [
          "Microcontroller",
          "Ultrasonic sensor",
          "Chassis, motors and driver",
          "Low-voltage supply"
        ],
        "phases": [
          "Plan the circuit and stopping condition.",
          "Check the sensor and motors separately.",
          "Tune the threshold and test a simple route."
        ],
        "verification": "At one speed, make 10 approaches to an obstacle. Record stopping distance (cm), response time (s) and collisions; compare two thresholds.",
        "expected": "The robot may stop and turn towards a clear path in simple conditions; testing must establish this.",
        "limits": "A simple algorithm cannot provide autonomous navigation in complex surroundings. Soft or angled surfaces can distort readings.",
        "safety": "Keep hands away from rotating wheels. Disconnect the low-voltage supply before wiring.",
        "tags": [
          "robot",
          "sensor",
          "motion"
        ]
      }
    }
  },
  {
    "id": "sorting-arm",
    "category": "robotics",
    "difficulty": "intermediate",
    "status": "idea",
    "relatedExperiments": [
      5
    ],
    "translations": {
      "kk": {
        "title": "Заттарды сұрыптайтын робот қол",
        "intro": "Түс датчигі мен сервожетектер арқылы шағын заттарды түсіне қарай бөлу идеясы.",
        "problem": "Бірдей өлшемді шағын заттарды түсі бойынша әртүрлі орынға орналастыру қажет.",
        "goal": "Түсті тану мен ұстағыш қозғалысын бір басқару тізбегіне біріктіру.",
        "steps": [
          "Датчик заттың түсін оқиды.",
          "Бағдарлама түсті бапталған топқа жатқызады.",
          "Сервожетектер ұстағышты затқа апарады.",
          "Ұстағыш затты тиісті аймаққа тасып, босатады."
        ],
        "connection": "Күш моменті, иінтірек және тепе-теңдік: иін ұзарғанда сол жүкке қажет момент артады (M = Fr).",
        "tools": [
          "Микроконтроллер",
          "Түс датчигі",
          "Сервожетектер және ұстағыш",
          "Жеңіл түсті заттар"
        ],
        "phases": [
          "Ұстағыш геометриясын таңдау.",
          "Бірдей жарықта датчикті баптау.",
          "Қозғалыс ретін жазып, жеңіл заттармен тексеру."
        ],
        "verification": "Әр түстен 10 бірдей затты сұрыптаңыз. Дұрыс орналастыру үлесін және цикл уақытын (с) жазыңыз. Жарықты өзгертіп, сынақты қайталаңыз.",
        "expected": "Тұрақты жарықта жеңіл заттарды түстеріне қарай бөлуі мүмкін; дәлдігі алдын ала белгілі емес.",
        "limits": "Жарық, зат массасы және ұстағыш пішіні әсер етеді. Танылмайтын түске тоқтау шарты керек.",
        "safety": "Саусақты буындар мен ұстағыш арасына салмаңыз; қозғалысты баяу бастап, қоректі ажырату мүмкіндігін сақтаңыз.",
        "tags": [
          "робот қол",
          "түс",
          "күш моменті"
        ]
      },
      "ru": {
        "title": "Роботизированная рука для сортировки",
        "intro": "Идея сортировки небольших предметов по цвету с датчиком цвета и сервоприводами.",
        "problem": "Предметы одного размера нужно раскладывать по цветам.",
        "goal": "Объединить распознавание цвета и движение захвата.",
        "steps": [
          "Датчик считывает цвет.",
          "Программа выбирает откалиброванную группу.",
          "Сервоприводы подводят захват к предмету.",
          "Захват переносит предмет в нужную зону и отпускает."
        ],
        "connection": "Момент силы, рычаг и равновесие: при удлинении плеча для того же груза нужен больший момент (M = Fr).",
        "tools": [
          "Микроконтроллер",
          "Датчик цвета",
          "Сервоприводы и захват",
          "Лёгкие цветные предметы"
        ],
        "phases": [
          "Выбрать геометрию захвата.",
          "Откалибровать датчик при постоянном свете.",
          "Запрограммировать движения и проверить лёгкими предметами."
        ],
        "verification": "Отсортируйте по 10 одинаковых предметов каждого цвета. Запишите долю верных размещений и время цикла (с). Повторите при другом освещении.",
        "expected": "При постоянном свете рука предположительно сможет сортировать лёгкие предметы; точность неизвестна.",
        "limits": "Влияют свет, масса и форма захвата. Для неизвестного цвета нужна остановка.",
        "safety": "Держите пальцы вне суставов и захвата; начинайте медленно и обеспечьте отключение питания.",
        "tags": [
          "робот рука",
          "цвет",
          "момент силы"
        ]
      },
      "en": {
        "title": "Colour-sorting robot arm",
        "intro": "A concept for sorting small objects by colour using a colour sensor and servos.",
        "problem": "Small objects of equal size need separate colour groups.",
        "goal": "Combine colour recognition and gripper movement into one sequence.",
        "steps": [
          "The sensor reads the colour.",
          "Software selects a calibrated colour group.",
          "Servos move the gripper to the object.",
          "The gripper carries it to the matching area and releases it."
        ],
        "connection": "Torque, levers and balance: a longer arm requires more torque for the same load (M = Fr).",
        "tools": [
          "Microcontroller",
          "Colour sensor",
          "Servos and gripper",
          "Light coloured objects"
        ],
        "phases": [
          "Choose the gripper geometry.",
          "Calibrate under steady lighting.",
          "Program the movements and check with light objects."
        ],
        "verification": "Sort 10 equal objects of each colour. Record the fraction correctly placed and cycle time (s). Repeat under different lighting.",
        "expected": "Under steady lighting the arm may sort light objects; its accuracy is not established.",
        "limits": "Lighting, object mass and gripper shape affect results. An unknown colour needs a stop condition.",
        "safety": "Keep fingers away from joints and the gripper; start slowly and provide a power disconnect.",
        "tags": [
          "robot arm",
          "colour",
          "torque"
        ]
      }
    }
  },
  {
    "id": "physics-lab",
    "action": "experiments",
    "category": "digital",
    "difficulty": "beginner",
    "status": "available",
    "relatedExperiments": [
      1,
      11,
      13
    ],
    "translations": {
      "kk": {
        "title": "Интерактивті физика зертханасы",
        "intro": "PhysicsMind — механика, гидродинамика және аэродинамика бойынша 14 интерактивті тәжірибесі бар қолданыстағы сайт.",
        "problem": "Физикалық заң мен көрінетін қозғалыстың байланысын бақылау керек.",
        "goal": "Бастапқы шарттарды өзгертіп, модельдің жауабын салыстыруға мүмкіндік беру.",
        "steps": [
          "Каталогтан тәжірибені таңдаңыз.",
          "Өрістер, слайдерлер немесе сүйреу арқылы бастапқы шарттарды өзгертіңіз.",
          "Бастау, кідірту және қалпына келтіру батырмаларын қолданыңыз.",
          "Өлшеулер мен түсіндірмені, бар тәжірибелерде қозғалыс графигін қараңыз."
        ],
        "connection": "Механика қозғалыс пен күштерді, гидродинамика сұйықтық ағынын көрсетеді. Аэродинамика — ағынның сапалық көрінісі.",
        "tools": [
          "Заманауи браузер",
          "React және TypeScript",
          "Canvas 2D"
        ],
        "phases": [
          "Сұрақ пен бастапқы шарттарды таңдау.",
          "Бір параметрді өзгертіп салыстыру.",
          "Модель шектеулерімен бірге қорытынды жазу."
        ],
        "verification": "Бірқалыпты қозғалыста бірдей уақытта екі жылдамдық үшін орын ауыстыруды (м) салыстырыңыз. Құбырда қима мен жылдамдық өзгерісін бақылаңыз. Аэротрубада пішіндер ізін тек сапалық салыстырыңыз.",
        "expected": "Оқушы параметр мен модель жауабының байланысын түсіндіре алады деп күтіледі; оқу тиімділігінің өлшенген нәтижесі берілмейді.",
        "limits": "Модельдер жуықталған. Аэродинамикада қысым, кедергі және көтергіш күш санмен есептелмейді; бұл нақты өлшеуді алмастырмайды.",
        "tags": [
          "зертхана",
          "симуляция",
          "механика",
          "гидродинамика",
          "аэродинамика"
        ]
      },
      "ru": {
        "title": "Интерактивная лаборатория физики",
        "intro": "PhysicsMind — действующий сайт с 14 интерактивными опытами по механике, гидродинамике и аэродинамике.",
        "problem": "При изучении физики важно наблюдать связь закона с видимым движением.",
        "goal": "Дать возможность менять начальные условия и сравнивать отклик модели.",
        "steps": [
          "Выберите опыт в каталоге.",
          "Измените условия полями, ползунками или перетаскиванием.",
          "Используйте запуск, паузу и сброс.",
          "Изучите измерения, объяснение и график движения там, где он предусмотрен."
        ],
        "connection": "Механика показывает движение и силы, гидродинамика — течение жидкости. Аэродинамика даёт качественную картину потока.",
        "tools": [
          "Современный браузер",
          "React и TypeScript",
          "Canvas 2D"
        ],
        "phases": [
          "Выбрать вопрос и начальные условия.",
          "Изменить один параметр и сравнить.",
          "Записать вывод с учётом ограничений."
        ],
        "verification": "В равномерном движении сравните перемещение (м) за одно время при двух скоростях. В трубе наблюдайте изменение сечения и скорости. В аэротрубе сравнивайте следы разных форм только качественно.",
        "expected": "Ожидается, что учащийся объяснит связь параметров с откликом модели; измеренных результатов эффективности обучения нет.",
        "limits": "Модели приближённые. Аэродинамика не вычисляет давление, сопротивление и подъёмную силу численно; сайт не заменяет реальные измерения.",
        "tags": [
          "лаборатория",
          "симуляция",
          "механика",
          "гидродинамика",
          "аэродинамика"
        ]
      },
      "en": {
        "title": "Interactive physics laboratory",
        "intro": "PhysicsMind is an existing site with 14 interactive experiments in mechanics, hydrodynamics and aerodynamics.",
        "problem": "Learners need to observe how a physical law relates to visible motion.",
        "goal": "Allow learners to change initial conditions and compare model responses.",
        "steps": [
          "Choose an experiment.",
          "Change initial conditions using fields, sliders or dragging.",
          "Use start, pause and reset.",
          "Read measurements, explanations and motion graphs where provided."
        ],
        "connection": "Mechanics shows motion and forces; hydrodynamics shows liquid flow. Aerodynamics provides a qualitative view of airflow.",
        "tools": [
          "Modern browser",
          "React and TypeScript",
          "Canvas 2D"
        ],
        "phases": [
          "Choose a question and initial conditions.",
          "Change one parameter and compare.",
          "Write a conclusion with the model limitations."
        ],
        "verification": "In uniform motion, compare displacement (m) over equal times at two speeds. In the pipe, observe changes in cross section and speed. In the wind tunnel, compare shape wakes qualitatively only.",
        "expected": "Learners are expected to explain parameter-response relationships; no measured learning outcomes are claimed.",
        "limits": "Models are approximate. Aerodynamics does not numerically calculate pressure, drag or lift; the site does not replace real measurements.",
        "tags": [
          "laboratory",
          "simulation",
          "mechanics",
          "hydrodynamics",
          "aerodynamics"
        ]
      }
    }
  },
  {
    "id": "study-planner",
    "category": "digital",
    "difficulty": "beginner",
    "status": "idea",
    "relatedExperiments": [],
    "translations": {
      "kk": {
        "title": "Оқу жоспарын ұйымдастыру сайты",
        "intro": "Пәндерді, тапсырмаларды және оқу уақытын бір жерде жинауға арналған сайт идеясы.",
        "problem": "Сабақ кестесі мен тапсырмалар әр жерде сақталса, мерзімдерді бақылау қиындайды.",
        "goal": "Жоспарлаудың тапсырмаларды уақытында орындауға ықпалын бағалау.",
        "steps": [
          "Оқушы пәндер тізімін жасайды.",
          "Тапсырмаларға мерзім мен оқу уақытын белгілейді.",
          "Күнтізбе жоспарланған жұмысты көрсетеді.",
          "Оқушы мәртебені жаңартып, орындалу прогресін қарайды."
        ],
        "connection": "Деректер құрылымы, күнтізбе интерфейсі және пайдаланушы әрекетін зерттеу. Прогресс орындалған тапсырмалар үлесінен есептелуі мүмкін.",
        "tools": [
          "HTML, CSS және JavaScript",
          "Күнтізбе макеті",
          "Тапсырмаларға арналған жергілікті сақтау"
        ],
        "phases": [
          "Қағазда интерфейс сызбасын жасау.",
          "Пән, мерзім және мәртебе өрістерін іске асыру.",
          "Қолдануға ыңғайлылығын тексеріп, салыстыру жоспарын дайындау."
        ],
        "verification": "Жоспарлауға дейінгі және кейінгі бірдей кезеңдерде уақытында орындалған тапсырмалар үлесін салыстырыңыз. Тапсырма саны мен қиындығын ескеріңіз; шағын топтан себеп-салдар қорытындысын жасамаңыз.",
        "expected": "Бір жердегі жоспар мерзімдерді бақылауды жеңілдетуі мүмкін; үлгерімге ықпалы зерттеумен анықталады.",
        "limits": "Сервис әзірге ұсыныс күйінде. Еске салғыштар, синхрондау және пайдаланушы нәтижелері іске асырылған деп көрсетілмейді.",
        "tags": [
          "жоспар",
          "күнтізбе",
          "тапсырма"
        ]
      },
      "ru": {
        "title": "Сайт для организации учебного плана",
        "intro": "Идея сайта, объединяющего предметы, задания и учебное время.",
        "problem": "Если расписание и задания хранятся в разных местах, сроки труднее отслеживать.",
        "goal": "Оценить влияние планирования на своевременное выполнение заданий.",
        "steps": [
          "Учащийся составляет список предметов.",
          "Назначает заданиям сроки и время работы.",
          "Календарь показывает запланированные дела.",
          "Учащийся обновляет статусы и смотрит прогресс выполнения."
        ],
        "connection": "Структуры данных, интерфейс календаря и исследование действий пользователя. Прогресс можно считать как долю выполненных заданий.",
        "tools": [
          "HTML, CSS и JavaScript",
          "Макет календаря",
          "Локальное хранение заданий"
        ],
        "phases": [
          "Нарисовать интерфейс на бумаге.",
          "Реализовать предметы, сроки и статусы.",
          "Проверить удобство и подготовить план сравнения."
        ],
        "verification": "Сравните долю заданий, выполненных вовремя, за равные периоды до и после планирования. Учитывайте количество и сложность заданий; малая группа не доказывает причинность.",
        "expected": "Единый план может упростить отслеживание сроков; влияние на успеваемость требует исследования.",
        "limits": "Сервис пока является предложением. Напоминания, синхронизация и результаты пользователей не заявляются как реализованные.",
        "tags": [
          "планирование",
          "календарь",
          "задания"
        ]
      },
      "en": {
        "title": "Study planning website",
        "intro": "A website concept for keeping subjects, assignments and study time together.",
        "problem": "Deadlines are hard to track when timetables and assignments are scattered.",
        "goal": "Assess how planning affects on-time assignment completion.",
        "steps": [
          "The learner creates a subject list.",
          "Assignments receive deadlines and study slots.",
          "A calendar shows planned work.",
          "The learner updates statuses and reviews completion progress."
        ],
        "connection": "Data structures, calendar interfaces and user research. Progress could be calculated as the fraction of completed assignments.",
        "tools": [
          "HTML, CSS and JavaScript",
          "Calendar mockup",
          "Local assignment storage"
        ],
        "phases": [
          "Sketch the interface on paper.",
          "Implement subjects, deadlines and statuses.",
          "Check usability and prepare a comparison plan."
        ],
        "verification": "Compare on-time completion rates over equal periods before and after using a plan. Account for assignment number and difficulty; a small group cannot establish causation.",
        "expected": "A shared planning space may make deadlines easier to track; any effect on attainment requires research.",
        "limits": "This service remains a proposal. Reminders, synchronisation and user outcomes are not claimed as implemented.",
        "tags": [
          "planning",
          "calendar",
          "assignments"
        ]
      }
    }
  },
  {
    "id": "solar-angle",
    "category": "energy",
    "difficulty": "beginner",
    "status": "idea",
    "relatedExperiments": [
      8
    ],
    "translations": {
      "kk": {
        "title": "Күн панелінің тиімді бұрышы",
        "intro": "Панель бағыты мен көлбеуі алынатын электр қуатына қалай әсер ететінін зерттеу идеясы.",
        "problem": "Жарықтың панельге түсу бағыты өзгергенде электр қуаты да өзгеруі мүмкін.",
        "goal": "Бірдей жүктемеде әртүрлі бұрыш үшін қуатты салыстыру.",
        "steps": [
          "Панельді өлшенген бұрышқа орнатыңыз.",
          "Бірдей жүктемеде кернеу мен токты өлшеңіз.",
          "P = UI бойынша қуатты есептеңіз.",
          "Бірнеше бұрышта қайталап, уақыт пен ауа райын жазыңыз."
        ],
        "connection": "Жарық энергиясының электр энергиясына түрленуі және P = UI. Қуат өлшемі — ватт.",
        "tools": [
          "Шағын күн панелі",
          "Мультиметрлер",
          "Бірдей резистивті жүктеме",
          "Бұрыш өлшегіш және тіреу"
        ],
        "phases": [
          "Өлшеу тізбегін дайындау.",
          "Бірдей бағытта бұрыштарды кезекпен тексеру.",
          "Қайталанған өлшемдерді кесте не графикте салыстыру."
        ],
        "verification": "Әр бұрышта U (В), I (А), P (Вт) мәндерін үш рет жазыңыз. Бастапқы бұрышқа қайта оралып, жарық өзгерісін тексеріңіз. Жарық қуаты мен панель ауданы өлшенбесе, абсолют тиімділік пайызын есептемеңіз.",
        "expected": "Берілген жағдай үшін қуаты жоғарырақ бұрыш анықталуы мүмкін; ол барлық маусымға ортақ оңтайлы бұрыш емес.",
        "limits": "Бұлт, көлеңке және температура әсер етеді. Әртүрлі уақытта алынған өлшемдерді тікелей салыстыру жаңылыстыруы мүмкін.",
        "safety": "Панельді қысқа тұйықтамаңыз. Ток өлшегішті тізбектей қосып, өлшеу шегін алдын ала тексеріңіз.",
        "tags": [
          "күн",
          "панель",
          "энергия",
          "қуат"
        ]
      },
      "ru": {
        "title": "Эффективный угол солнечной панели",
        "intro": "Идея исследования влияния направления и наклона панели на электрическую мощность.",
        "problem": "При изменении направления падающего света мощность панели может меняться.",
        "goal": "Сравнить мощность при разных углах с одинаковой нагрузкой.",
        "steps": [
          "Установите измеренный угол панели.",
          "Измерьте напряжение и ток при одной нагрузке.",
          "Рассчитайте мощность по P = UI.",
          "Повторите для нескольких углов, отмечая время и погоду."
        ],
        "connection": "Преобразование световой энергии в электрическую и P = UI. Мощность измеряется в ваттах.",
        "tools": [
          "Малая солнечная панель",
          "Мультиметры",
          "Постоянная резистивная нагрузка",
          "Угломер и опора"
        ],
        "phases": [
          "Подготовить измерительную цепь.",
          "Проверить углы при одном направлении.",
          "Сравнить повторные измерения в таблице или на графике."
        ],
        "verification": "Для каждого угла трижды запишите U (В), I (А), P (Вт). Возвращайтесь к исходному углу для проверки изменения света. Без измерения мощности падающего света и площади панели не вычисляйте абсолютный КПД в процентах.",
        "expected": "Для данных условий может обнаружиться угол с большей мощностью; это не универсальный оптимум на все сезоны.",
        "limits": "Облачность, тень и температура влияют на измерения. Сравнение результатов за разное время может вводить в заблуждение.",
        "safety": "Не замыкайте панель накоротко. Подключайте амперметр последовательно и заранее проверяйте диапазон.",
        "tags": [
          "солнце",
          "панель",
          "энергия",
          "мощность"
        ]
      },
      "en": {
        "title": "Effective solar panel angle",
        "intro": "A concept for investigating how panel orientation and tilt affect electrical power.",
        "problem": "Panel output may change with the direction of incoming light.",
        "goal": "Compare power at several angles using the same load.",
        "steps": [
          "Set a measured panel angle.",
          "Measure voltage and current under the same load.",
          "Calculate power using P = UI.",
          "Repeat at several angles and record time and weather."
        ],
        "connection": "Conversion of light energy into electrical energy and P = UI. Power is measured in watts.",
        "tools": [
          "Small solar panel",
          "Multimeters",
          "Fixed resistive load",
          "Protractor and support"
        ],
        "phases": [
          "Prepare the measuring circuit.",
          "Test angles at a fixed orientation.",
          "Compare repeated readings in a table or graph."
        ],
        "verification": "Record U (V), I (A) and P (W) three times at each angle. Return to the initial angle to check changes in light. Without incident light power and panel area, do not calculate absolute efficiency percentages.",
        "expected": "An angle with higher power may emerge for the observed conditions; it is not a universal optimum for every season.",
        "limits": "Clouds, shade and temperature affect readings. Comparing measurements taken at different times can be misleading.",
        "safety": "Do not short-circuit the panel. Connect the ammeter in series and check its range beforehand.",
        "tags": [
          "sun",
          "panel",
          "energy",
          "power"
        ]
      }
    }
  },
  {
    "id": "smart-irrigation",
    "category": "energy",
    "difficulty": "intermediate",
    "status": "idea",
    "relatedExperiments": [
      11,
      12
    ],
    "translations": {
      "kk": {
        "title": "Ақылды суару жүйесі",
        "intro": "Топырақ ылғалдылығына қарай шағын сорғымен су беретін жүйе идеясы.",
        "problem": "Тұрақты кесте топырақтың нақты су қажеттілігіне сәйкес келмеуі мүмкін.",
        "goal": "Ылғал өлшемімен суаруды басқарып, су шығынын салыстырмалы тәжірибеде бағалау.",
        "steps": [
          "Датчик топырақ ылғалдылығына қатысты сигнал береді.",
          "Микроконтроллер оны құрғақ және ылғал топырақта бапталған шекпен салыстырады.",
          "Қажет болса, сорғы қысқа уақыт қосылады.",
          "Сіңу үзілісінен кейін өлшем қайталанады; ең ұзақ жұмыс уақыты шектеледі."
        ],
        "connection": "Сұйықтық қозғалысы, қысым және электр тізбегі. Датчик сигналы калибрлеусіз дәл ылғал пайызы емес.",
        "tools": [
          "Топырақ ылғалдылығы датчигі",
          "Микроконтроллер және сорғы драйвері",
          "Төмен кернеулі сорғы, түтік, су ыдысы",
          "Бірдей құмыралар және өлшеуіш ыдыс"
        ],
        "phases": [
          "Датчикті топырақта баптау.",
          "Сорғының уақыт шегін іске асыру.",
          "Бірдей өсімдіктерді екі суару тәсілімен салыстыру."
        ],
        "verification": "Бірдей топырақ, өсімдік, жарық және мерзімде қолмен және датчикпен суаруды салыстырыңыз. Су көлемін (мл) және топырақ көрсеткіштерін тіркеңіз. Үнемдеу пайызын тек өлшенген көлемдерден, өсімдік жағдайын ескеріп есептеңіз.",
        "expected": "Топырақ жағдайына сай су беру мүмкін болуы ықтимал; су үнемдеу мөлшері өлшеуден кейін ғана белгілі болады.",
        "limits": "Датчик орны, топырақ тұздылығы және тозуы әсер етеді. Бір құмыра нәтижесін барлық өсімдікке таратуға болмайды.",
        "safety": "Суды электр қосылыстарынан алыс ұстаңыз. Төмен кернеуді қолданып, сорғыны сусыз қоспаңыз.",
        "tags": [
          "суару",
          "ылғал",
          "су",
          "экология"
        ]
      },
      "ru": {
        "title": "Умная система полива",
        "intro": "Идея системы, подающей воду небольшим насосом по состоянию почвы.",
        "problem": "Фиксированное расписание может не соответствовать реальной потребности почвы в воде.",
        "goal": "Управлять поливом по датчику и оценить расход воды сравнительным опытом.",
        "steps": [
          "Датчик выдаёт сигнал, связанный с влажностью.",
          "Микроконтроллер сравнивает его с порогом, настроенным на сухой и влажной почве.",
          "При необходимости насос ненадолго включается.",
          "После паузы на впитывание измерение повторяется; время работы ограничено."
        ],
        "connection": "Движение жидкости, давление и электрическая цепь. Без калибровки сигнал датчика не является точным процентом влажности.",
        "tools": [
          "Датчик влажности почвы",
          "Микроконтроллер и драйвер насоса",
          "Низковольтный насос, трубка и резервуар",
          "Одинаковые горшки и мерная ёмкость"
        ],
        "phases": [
          "Откалибровать датчик в почве.",
          "Реализовать ограничение времени насоса.",
          "Сравнить два способа полива одинаковых растений."
        ],
        "verification": "При одинаковых почве, растениях, свете и сроке сравните ручной и сенсорный полив. Запишите объём воды (мл) и показания почвы. Процент экономии рассчитывайте только по измеренным объёмам с учётом состояния растений.",
        "expected": "Возможно управление подачей воды по состоянию почвы; величина экономии станет известна только после измерений.",
        "limits": "Влияют положение датчика, засолённость почвы и износ. Результат одного горшка нельзя переносить на все растения.",
        "safety": "Держите воду вдали от электрических соединений. Используйте низкое напряжение и не запускайте насос без воды.",
        "tags": [
          "полив",
          "влажность",
          "вода",
          "экология"
        ]
      },
      "en": {
        "title": "Smart irrigation system",
        "intro": "A concept that uses a small pump to water plants according to soil conditions.",
        "problem": "A fixed schedule may not match the actual water needs of the soil.",
        "goal": "Control watering from sensor readings and assess water use in a comparison experiment.",
        "steps": [
          "A sensor produces a signal related to soil moisture.",
          "The microcontroller compares it with a threshold calibrated in dry and moist soil.",
          "If needed, the pump runs briefly.",
          "After an absorption pause, it measures again; maximum pump runtime is limited."
        ],
        "connection": "Liquid flow, pressure and electrical circuits. An uncalibrated signal is not an accurate moisture percentage.",
        "tools": [
          "Soil moisture sensor",
          "Microcontroller and pump driver",
          "Low-voltage pump, tube and reservoir",
          "Equal pots and measuring jug"
        ],
        "phases": [
          "Calibrate the sensor in soil.",
          "Implement a pump runtime limit.",
          "Compare watering methods with similar plants."
        ],
        "verification": "Compare manual and sensor watering with equal soil, plants, light and duration. Log water volume (ml) and soil readings. Calculate any savings percentage only from measured volumes while considering plant condition.",
        "expected": "Watering may respond to soil conditions; water savings can only be known after measurement.",
        "limits": "Sensor position, soil salinity and wear affect readings. One pot cannot represent all plants.",
        "safety": "Keep water away from electrical connections. Use low voltage and never run the pump dry.",
        "tags": [
          "irrigation",
          "moisture",
          "water",
          "ecology"
        ]
      }
    }
  },
  {
    "id": "insulation",
    "category": "applied",
    "difficulty": "beginner",
    "status": "idea",
    "relatedExperiments": [],
    "translations": {
      "kk": {
        "title": "Жылу оқшаулағыш материалдарды салыстыру",
        "intro": "Бірдей ыдыстардағы жылы судың салқындауы арқылы материалдарды салыстыру идеясы.",
        "problem": "Әртүрлі қаптаманың жылуды сақтау қабілеті қаншалықты ерекшеленетінін анықтау қажет.",
        "goal": "Бірдей жағдайда температураның уақыт бойынша өзгерісін салыстыру.",
        "steps": [
          "Бірдей ыдыстарды әртүрлі материалмен қаптаңыз; біреуін қаптамасыз қалдырыңыз.",
          "Бірдей көлемдегі және бастапқы температурадағы жылы су құйыңыз.",
          "Температураны бірдей уақыт аралығында өлшеңіз.",
          "T(t) графиктерін салыстырыңыз."
        ],
        "connection": "Жылу алмасу: жылу өткізгіштік, конвекция және сәуле шығару. Температура өзгерісі жылу жоғалту барысын сипаттайды.",
        "tools": [
          "Бірдей ыдыстар мен қақпақтар",
          "Қаптама материалдары",
          "Термометрлер",
          "Таймер және өлшеуіш ыдыс"
        ],
        "phases": [
          "Қаптама қалыңдығы мен су көлемін бекіту.",
          "Барлық ыдысты бір ортада өлшеу.",
          "Бақылау ыдысымен салыстырып, тәжірибені қайталау."
        ],
        "verification": "20 минут бойы әр 2 минутта T (°C) өлшеңіз. Бір уақыттағы температура түсуін ΔT салыстырыңыз. Су көлемі, бастапқы температура, қақпақ, қаптама қалыңдығы және орта жағдайы бірдей болсын.",
        "expected": "Кей материалдағы су баяуырақ салқындауы мүмкін; материалдардың реті өлшеуден кейін анықталады.",
        "limits": "Қақпақ саңылауы, термометр дәлдігі және бөлме ағыны әсер етеді. Бұл әдіс жылу өткізгіштік коэффициентін тікелей өлшемейді.",
        "safety": "Қайнаған су орнына қауіпсіз жылы су қолданыңыз. Ыдысты тұрақты бетке қойып, төгілуден сақтаныңыз.",
        "tags": [
          "жылу",
          "оқшаулау",
          "температура"
        ]
      },
      "ru": {
        "title": "Сравнение теплоизоляционных материалов",
        "intro": "Идея сравнения материалов по остыванию тёплой воды в одинаковых сосудах.",
        "problem": "Нужно выяснить, насколько различается способность разных оболочек сохранять тепло.",
        "goal": "Сравнить изменение температуры со временем при одинаковых условиях.",
        "steps": [
          "Оберните одинаковые сосуды разными материалами; один оставьте без оболочки.",
          "Налейте равные объёмы тёплой воды с одной начальной температурой.",
          "Измеряйте температуру через одинаковые интервалы.",
          "Сравните графики T(t)."
        ],
        "connection": "Теплообмен: теплопроводность, конвекция и излучение. Температура характеризует процесс потери тепла.",
        "tools": [
          "Одинаковые сосуды и крышки",
          "Материалы оболочки",
          "Термометры",
          "Таймер и мерная ёмкость"
        ],
        "phases": [
          "Зафиксировать толщину оболочки и объём воды.",
          "Измерить все сосуды в одной среде.",
          "Сравнить с контрольным сосудом и повторить опыт."
        ],
        "verification": "Измеряйте T (°C) каждые 2 минуты в течение 20 минут. Сравните падение температуры ΔT за одно время. Объём воды, начальная температура, крышки, толщина оболочки и окружающие условия должны совпадать.",
        "expected": "В некоторых оболочках вода может остывать медленнее; порядок материалов определится измерениями.",
        "limits": "Влияют зазоры крышки, точность термометра и движение воздуха. Метод не измеряет теплопроводность напрямую.",
        "safety": "Используйте безопасно тёплую воду вместо кипятка. Ставьте сосуды устойчиво и избегайте проливов.",
        "tags": [
          "тепло",
          "изоляция",
          "температура"
        ]
      },
      "en": {
        "title": "Comparing thermal insulation materials",
        "intro": "A concept for comparing materials by tracking warm water cooling in equal containers.",
        "problem": "How much do different coverings differ in their ability to retain heat?",
        "goal": "Compare temperature changes over time under equal conditions.",
        "steps": [
          "Wrap equal containers in different materials; leave one unwrapped.",
          "Add equal volumes of warm water at the same initial temperature.",
          "Measure temperature at equal time intervals.",
          "Compare T(t) graphs."
        ],
        "connection": "Heat transfer by conduction, convection and radiation. Temperature change describes the cooling process.",
        "tools": [
          "Equal containers and lids",
          "Wrapping materials",
          "Thermometers",
          "Timer and measuring jug"
        ],
        "phases": [
          "Fix wrapping thickness and water volume.",
          "Measure every container in the same surroundings.",
          "Compare against the control container and repeat."
        ],
        "verification": "Measure T (°C) every 2 minutes for 20 minutes. Compare temperature drop ΔT over equal times. Keep water volume, initial temperature, lids, wrapping thickness and surroundings equal.",
        "expected": "Water in some coverings may cool more slowly; the ranking must be determined by measurements.",
        "limits": "Lid gaps, thermometer accuracy and air currents affect results. This method does not directly measure thermal conductivity.",
        "safety": "Use safely warm water instead of boiling water. Place containers securely and prevent spills.",
        "tags": [
          "heat",
          "insulation",
          "temperature"
        ]
      }
    }
  },
  {
    "id": "mini-wind-tunnel",
    "category": "applied",
    "difficulty": "intermediate",
    "status": "idea",
    "relatedExperiments": [
      13,
      14
    ],
    "translations": {
      "kk": {
        "title": "Шағын аэротрубада пішіндерді зерттеу",
        "intro": "Қоршаулы желдеткіш пен жеңіл жіпшелер арқылы пішіндердің ауа ағынына әсерін бақылау идеясы.",
        "problem": "Дене пішіні ауа ағыны мен дене артындағы ізге қалай әсер ететінін көру қажет.",
        "goal": "Бірдей ағын жағдайында бірнеше пішін айналасындағы ағын бағытын сапалық салыстыру.",
        "steps": [
          "Қоршаулы желдеткішті ауа арнасына бекітіңіз.",
          "Денені бір орында ұстап, жеңіл жіпшелерді тірекке сенімді бекітіңіз.",
          "Желдеткішті бір режимде қосып, жіпшелер бағытын бақылаңыз.",
          "Денені ауыстырып, бірдей нүктелердегі көріністі салыстырыңыз."
        ],
        "connection": "Аэродинамика, ағынның бөлінуі және дене артындағы із. Жіпшелер жергілікті бағытты жуық көрсетеді.",
        "tools": [
          "Қауіпсіз қоршауы бар төмен кернеулі желдеткіш",
          "Ауа арнасы және дене тірегі",
          "Әртүрлі пішіндер",
          "Бекітілген жеңіл жіпшелер және сызғыш"
        ],
        "phases": [
          "Қоршау мен бекітулерді тексеру.",
          "Бос арнадағы ағынды бақылау.",
          "Пішіндерді бірдей орында салыстырып, сызбамен тіркеу."
        ],
        "verification": "Бірдей желдеткіш режимінде әр пішін үшін жіпшелердің ауытқу бағытын және тұрақсыздық байқалатын аймақтың ұзындығын (см) белгілеңіз. Үш рет қайталаңыз. Күш пен ағын жылдамдығы өлшенбесе, кедергі коэффициентін есептемеңіз.",
        "expected": "Әртүрлі пішін артында ағын бағыты мен із көрінісі өзгеше болуы мүмкін; сапалық болжам бақылаумен тексеріледі.",
        "limits": "Бұл кәсіби аэротруба емес. Арна қабырғалары мен біркелкі емес ағын әсер етеді; жіпше ағынды өзі де өзгертеді. Нақты кедергі коэффициенттері берілмейді.",
        "safety": "Желдеткіш қоршауын шешпеңіз. Жіптерді қалақшаға жетпейтіндей бекітіп, денені тек қорек өшкенде ауыстырыңыз.",
        "tags": [
          "аэротруба",
          "пішін",
          "ауа ағыны"
        ]
      },
      "ru": {
        "title": "Исследование форм в малой аэротрубе",
        "intro": "Идея наблюдения влияния формы на поток с помощью ограждённого вентилятора и лёгких нитей.",
        "problem": "Нужно увидеть влияние формы тела на воздух и след за ним.",
        "goal": "Качественно сравнить направления потока вокруг разных форм при одинаковых условиях.",
        "steps": [
          "Закрепите ограждённый вентилятор в канале.",
          "Зафиксируйте тело и надёжно прикрепите нити к опорам.",
          "Включите один режим и наблюдайте направления нитей.",
          "Замените тело и сравните картину в тех же точках."
        ],
        "connection": "Аэродинамика, отрыв потока и след за телом. Нити приблизительно показывают местное направление.",
        "tools": [
          "Низковольтный вентилятор с ограждением",
          "Воздушный канал и держатель",
          "Тела разных форм",
          "Закреплённые лёгкие нити и линейка"
        ],
        "phases": [
          "Проверить ограждение и крепления.",
          "Наблюдать пустой канал.",
          "Сравнить формы в одном положении и зарисовать наблюдения."
        ],
        "verification": "При одном режиме отметьте направления нитей и длину зоны заметной неустойчивости (см) для каждой формы. Повторите три раза. Без измерений силы и скорости потока не рассчитывайте коэффициент сопротивления.",
        "expected": "Направления потока и вид следа за разными формами могут различаться; качественное предположение проверяется наблюдением.",
        "limits": "Это не профессиональная аэротруба. Влияют стенки и неоднородность потока; нити сами возмущают воздух. Численные коэффициенты сопротивления не приводятся.",
        "safety": "Не снимайте ограждение. Закрепите нити вне досягаемости лопастей и меняйте тело при отключённом питании.",
        "tags": [
          "аэротруба",
          "форма",
          "воздушный поток"
        ]
      },
      "en": {
        "title": "Investigating shapes in a small wind tunnel",
        "intro": "A concept for observing shape effects on airflow using a guarded fan and light threads.",
        "problem": "Learners need to see how body shape affects airflow and the wake behind it.",
        "goal": "Compare flow directions around several shapes qualitatively under equal conditions.",
        "steps": [
          "Secure a guarded fan in an air channel.",
          "Fix the body and attach light threads firmly to supports.",
          "Run the fan at one setting and observe thread directions.",
          "Change the body and compare the same observation points."
        ],
        "connection": "Aerodynamics, flow separation and wakes. Threads give an approximate indication of local direction.",
        "tools": [
          "Guarded low-voltage fan",
          "Air channel and body support",
          "Different body shapes",
          "Secured light threads and ruler"
        ],
        "phases": [
          "Check the guard and fastenings.",
          "Observe the empty channel.",
          "Compare shapes in the same position and sketch observations."
        ],
        "verification": "At the same fan setting, note thread directions and the length of the visibly unsteady region (cm) for each shape. Repeat three times. Without force and flow-speed measurements, do not calculate drag coefficients.",
        "expected": "Flow direction and wake appearance may differ between shapes; this qualitative prediction needs observation.",
        "limits": "This is not a professional wind tunnel. Walls and uneven flow affect observations, and threads disturb the air. No numerical drag coefficients are provided.",
        "safety": "Keep the guard fitted. Secure threads beyond blade reach and disconnect power before changing bodies.",
        "tags": [
          "wind tunnel",
          "shape",
          "airflow"
        ]
      }
    }
  }
];
export const projectCategories: ProjectCategory[] = ["robotics", "digital", "energy", "applied"];
export function searchProjects(category: string, search: string): Project[] {
 const query = search.trim().normalize("NFKC").toLocaleLowerCase();
 return projects.filter(p => (category === "all" || p.category === category) &&
  Object.values(p.translations).some(v => [v.title, v.intro, ...v.tags].join(" ").normalize("NFKC").toLocaleLowerCase().includes(query)));
}

for(const project of projects)project.relatedExperiments=[...new Set(project.relatedExperiments.map(canonicalExperiment))];
