import type { Project } from './catalog';
// Photo-based descriptions; operation is proposed, not verified.
export const photoProjects: Project[] = [
    {
        id: 'sensor-gripper-robot', category: 'robotics', difficulty: 'intermediate', status: 'prototype', relatedExperiments: [1, 6, 15],
        photo: { src: 'images/projects/img_0775.webp', thumbnail: 'images/projects/img_0775-thumb.webp', width: 1200, height: 900, source: 'IMG_0775.HEIC' },
        translations: {
            kk: {
                title: 'Ультрадыбыстық датчигі бар қармауыш робот',
                intro: 'Дөңгелекті шасси, екі сары қармауыш, тісті берілістер және алдыңғы ультрадыбыстық датчик біріктірілген оқу прототипі.',
                photoAlt: 'Екі сары қармауышы, тісті механизмі және көк ультрадыбыстық датчигі бар дөңгелекті робот.',
                problem: 'Затқа жақындап, оны ұстау кезінде қашықтық өлшемін механизм қозғалысымен үйлестіру қажет.',
                goal: 'Датчик көрсеткіші, тоқтау қашықтығы және қармауыш ашылуының байланысын зерттеу.',
                steps: ['Алдыңғы датчикті белгілі қашықтықтарда тексеру ұсынылады.', 'Бағдарламада жақындау және тоқтау шартын анықтауға болады.', 'Тісті механизм мен қармауыштардың қозғалысын бөлек тексеріңіз.', 'Қозғалу мен ұстауды бірізді алгоритмге біріктіруге болады.'],
                connection: 'Тісті беріліс айналу қозғалысын жеткізеді; үйкеліс дөңгелектердің қозғалысына әсер етеді. Ультрадыбыстық өлшеу дыбыс импульсінің барып-қайту уақытына негізделеді.',
                tools: ['Фотода: дөңгелекті шасси және сары қармауыштар', 'Фотода: тісті дөңгелектер, ультрадыбыстық модуль және micro:bit', 'Тексеруге: сызғыш және жеңіл жұмсақ зат'],
                phases: ['Механизмнің қозғалу шектерін анықтау.', 'Датчикті тексеріп, тоқтау шартын баптау.', 'Жеңіл затты ұстау әрекеттерін қайталау.'],
                verification: 'Бір жеңіл затқа 5 рет жақындауды бақылаңыз. Датчик көрсеткішін, нақты қашықтықты (см) және затты түсірмей ұстау санын тіркеңіз.',
                expected: 'Жақындау жылдамдығы мен қармауыш аралығының ұстауға әсерін салыстыруға болады.',
                limits: 'Фотодан бағдарлама, датчик дәлдігі, көтеретін масса немесе ұстаудың орындалатыны анықталмайды. Алгоритм зерттеуге ұсынылған.',
                safety: 'Механизмді қорек өшкенде реттеңіз. Саусақты тісті дөңгелектер мен қармауыштар арасына салмаңыз.',
                tags: ['қармауыш', 'ультрадыбыс', 'датчик', 'micro:bit']
            },
            ru: {
                title: 'Робот-захват с ультразвуковым датчиком',
                intro: 'Учебный прототип с колёсным шасси, двумя жёлтыми захватами, зубчатой передачей и передним ультразвуковым модулем.',
                photoAlt: 'Колёсный робот с жёлтыми захватами, зубчатым механизмом и синим ультразвуковым датчиком.',
                problem: 'При приближении и захвате предмета нужно согласовать измерение расстояния с движением механизма.',
                goal: 'Исследовать связь между показанием датчика, расстоянием остановки и раскрытием захвата.',
                steps: ['Предлагается проверить передний датчик на известных расстояниях.', 'В программе можно задать приближение и остановку.', 'Движение шестерён и захватов следует проверить отдельно.', 'Затем можно объединить движение и захват в последовательный алгоритм.'],
                connection: 'Шестерни передают вращение, а трение влияет на движение колёс. Ультразвуковое измерение использует время прохождения звукового импульса туда и обратно.',
                tools: ['На фото: колёсное шасси и жёлтые захваты', 'На фото: шестерни, ультразвуковой модуль и micro:bit', 'Для проверки: линейка и лёгкий мягкий предмет'],
                phases: ['Определить пределы движения механизма.', 'Проверить датчик и настроить остановку.', 'Повторить попытки захвата лёгкого предмета.'],
                verification: 'Наблюдайте 5 приближений к одному лёгкому предмету. Запишите показание датчика, реальное расстояние (см) и число удержаний без падения.',
                expected: 'Можно сравнить влияние скорости приближения и раскрытия захвата на удержание предмета.',
                limits: 'По фото нельзя установить программу, точность датчика, допустимую массу или работоспособность захвата. Алгоритм предложен для исследования.',
                safety: 'Регулируйте механизм при отключённом питании. Не помещайте пальцы между шестернями и захватами.',
                tags: ['захват', 'ультразвук', 'датчик', 'micro:bit']
            },
            en: {
                title: 'Gripper robot with an ultrasonic sensor',
                intro: 'An educational prototype with a wheeled chassis, two yellow grippers, exposed gears and a front ultrasonic module.',
                photoAlt: 'Wheeled robot with yellow grippers, a gear mechanism and a blue ultrasonic sensor.',
                problem: 'Approaching and gripping an object requires coordination between distance measurements and mechanical motion.',
                goal: 'Investigate the relationship between sensor readings, stopping distance and gripper opening.',
                steps: ['Check the front sensor at several known distances.', 'A program could define approach and stopping conditions.', 'Check the gears and gripper mechanism separately.', 'Motion and gripping could then be combined into a sequential algorithm.'],
                connection: 'Gears transmit rotation, while friction affects wheel-driven movement. Ultrasonic ranging uses the round-trip travel time of a sound pulse.',
                tools: ['Visible: wheeled chassis and yellow grippers', 'Visible: gears, ultrasonic module and micro:bit', 'For testing: ruler and a light soft object'],
                phases: ['Establish the mechanism travel limits.', 'Check the sensor and configure stopping.', 'Repeat attempts to hold a light object.'],
                verification: 'Observe 5 approaches to the same light object. Record sensor readings, actual distance (cm) and successful holds without dropping it.',
                expected: 'The investigation can compare how approach speed and gripper opening affect retention.',
                limits: 'The photo does not establish software, sensor accuracy, payload or working gripping behaviour. The algorithm is a research proposal.',
                safety: 'Disconnect power before adjusting the mechanism. Keep fingers away from gears and closing grippers.',
                tags: ['gripper', 'ultrasonic', 'sensor', 'micro:bit']
            }
        }
    },
    {
        id: 'front-platform-rover', category: 'robotics', difficulty: 'intermediate', status: 'prototype', relatedExperiments: [1, 6, 8],
        photo: { src: 'images/projects/img_0780.webp', thumbnail: 'images/projects/img_0780-thumb.webp', width: 1200, height: 900, source: 'IMG_0780.HEIC' },
        translations: {
            kk: {
                title: 'Алдыңғы платформасы бар робот-арбаша',
                intro: 'Көк-сұр құрастырмалы шасси мен алдыңғы тірек платформасы бар дөңгелекті модель. Жүк орналастыру мен тепе-теңдікті зерттеуге негіз болады.',
                photoAlt: 'Көк-сұр дөңгелекті робот, алдыңғы көлденең платформасы және тік тірек панелі бар.',
                problem: 'Алдыңғы платформаға салынған жүк дөңгелектерге түсетін күшті және арбашаның орнықтылығын өзгертеді.',
                goal: 'Жүк орнының қозғалысқа, тоқтауға және аударылуға қарсы орнықтылыққа әсерін салыстыру.',
                steps: ['Платформаға жеңіл сынақ жүгін бекіту ұсынылады.', 'Бірдей қозғалыс командасымен түзу жолдағы жүру уақытын өлшеуге болады.', 'Жүктің орнын өзгертіп, шассидің көлбеюі мен қозғалысын бақылаңыз.', 'Платформаның қозғалатыны тек механизмді жеке тексергенде анықталады.'],
                connection: 'Қорытқы күш пен масса үдеуді анықтайды. Жүктің орналасуы ауырлық центріне және тірек реакцияларының таралуына әсер етеді.',
                tools: ['Фотода: дөңгелекті құрастырмалы шасси', 'Фотода: алдыңғы платформа, тік панель және сымдар', 'Тексеруге: жеңіл жүктер, таразы, сызғыш және секундомер'],
                phases: ['Платформа мен дөңгелектердің бекітілуін тексеру.', 'Жүксіз қозғалысты тіркеу.', 'Жеңіл жүкті екі орында бекітіп, нәтижелерді салыстыру.'],
                verification: 'Бірдей қашықтықты жүксіз және бір жеңіл жүкпен 3 рет өтіңіз. Жүру уақытын (с), жүк массасын (г) және платформаның жерге тиюін тіркеңіз.',
                expected: 'Жүк орны мен массасының қозғалыс пен орнықтылыққа әсері байқалуы мүмкін; нақты нәтиже сынақпен анықталады.',
                limits: 'Фотодан платформаның көтерілуі, көтеру биіктігі, жүк көтергіштігі немесе басқару тәсілі расталмайды.',
                safety: 'Жүкті бекітіп, төмен жылдамдықтан бастаңыз. Платформа мен дөңгелектер арасына қол салмаңыз.',
                tags: ['платформа', 'жүк', 'тепе-теңдік', 'арбаша']
            },
            ru: {
                title: 'Робот-тележка с передней платформой',
                intro: 'Колёсная модель с сине-серым сборным шасси и передней опорной платформой — основа для изучения размещения груза и равновесия.',
                photoAlt: 'Сине-серый колёсный робот с горизонтальной передней платформой и вертикальной опорной панелью.',
                problem: 'Груз на передней платформе изменяет нагрузки на колёса и устойчивость тележки.',
                goal: 'Сравнить влияние положения груза на движение, остановку и устойчивость к опрокидыванию.',
                steps: ['Предлагается закрепить на платформе лёгкий пробный груз.', 'При одинаковой команде можно измерять время движения по прямой.', 'Перемещайте груз и наблюдайте наклон и движение шасси.', 'Подвижность платформы устанавливается только отдельной проверкой механизма.'],
                connection: 'Результирующая сила и масса определяют ускорение. Размещение груза влияет на центр тяжести и распределение опорных реакций.',
                tools: ['На фото: сборное колёсное шасси', 'На фото: передняя платформа, вертикальная панель и провода', 'Для проверки: лёгкие грузы, весы, линейка и секундомер'],
                phases: ['Проверить крепления платформы и колёс.', 'Записать движение без груза.', 'Закрепить лёгкий груз в двух положениях и сравнить результаты.'],
                verification: 'Пройдите одинаковую дистанцию без груза и с одним лёгким грузом по 3 раза. Запишите время (с), массу груза (г) и касания платформой пола.',
                expected: 'Может проявиться влияние массы и положения груза на движение и устойчивость; результат устанавливается испытанием.',
                limits: 'Фотография не подтверждает подъём платформы, высоту подъёма, грузоподъёмность или способ управления.',
                safety: 'Закрепите груз и начинайте с малой скорости. Не помещайте руки между платформой и колёсами.',
                tags: ['платформа', 'груз', 'равновесие', 'тележка']
            },
            en: {
                title: 'Robot rover with a front platform',
                intro: 'A wheeled model with a blue-and-grey construction chassis and a front support platform for investigating load placement and balance.',
                photoAlt: 'Blue-and-grey wheeled robot with a horizontal front platform and an upright support panel.',
                problem: 'A load on the front platform changes wheel loading and rover stability.',
                goal: 'Compare how load position affects movement, stopping and resistance to tipping.',
                steps: ['Secure a light test load on the platform.', 'Use the same motion command to time travel along a straight course.', 'Move the load and observe chassis tilt and motion.', 'Whether the platform moves requires a separate mechanical check.'],
                connection: 'Resultant force and mass determine acceleration. Load placement affects the centre of gravity and support-force distribution.',
                tools: ['Visible: construction-based wheeled chassis', 'Visible: front platform, upright panel and connecting wires', 'For testing: light loads, scales, ruler and stopwatch'],
                phases: ['Check platform and wheel fastenings.', 'Record travel without a load.', 'Secure a light load in two positions and compare results.'],
                verification: 'Travel the same distance unloaded and with one light load, 3 times each. Record time (s), load mass (g) and any platform contact with the floor.',
                expected: 'Mass and load position may influence movement and stability; testing determines the result.',
                limits: 'The photo does not confirm a lifting function, lifting height, payload capacity or control method.',
                safety: 'Secure the load and begin at low speed. Keep hands away from the space between platform and wheels.',
                tags: ['platform', 'load', 'balance', 'rover']
            }
        }
    },
    {
        id: 'insect-shaped-rover', category: 'robotics', difficulty: 'beginner', status: 'prototype', relatedExperiments: [1, 6, 15],
        photo: { src: 'images/projects/img_0787.webp', thumbnail: 'images/projects/img_0787-thumb.webp', width: 1200, height: 900, source: 'IMG_0787.HEIC' },
        translations: {
            kk: {
                title: 'Жәндік пішінді дөңгелекті робот',
                intro: 'Аяққа ұқсайтын көк элементтері, дөңгелекті шассиі және алдыңғы қызыл-жасыл модульдері бар робот макеті.',
                photoAlt: 'Көк аяқтәрізді бөлшектері, екі көрінетін дөңгелегі және қызыл-жасыл алдыңғы модульдері бар робот.',
                problem: 'Жәндікке ұқсайтын сыртқы пішін мен нақты қозғалу механизмін ажырату қажет.',
                goal: 'Дөңгелектер арқылы қозғалуын және сыртқы элементтердің қозғалысқа әсерін бақылау.',
                steps: ['Қай дөңгелек пен аяқтәрізді бөлшек жерге тиетінін анықтаңыз.', 'Қозғалыс бағдарламасы бар болса, тегіс бетте баяу жүргізіп бақылаңыз.', 'Алдыңғы модульдердің қызметін бөлек тексеру ұсынылады.', 'Сымдар мен сыртқы бөлшектердің қозғалысқа кедергі келтірмеуін салыстырыңыз.'],
                connection: 'Үйкеліс дөңгелектің бетке тіреліп қозғалуына мүмкіндік береді. Тірек нүктелері мен ауырлық центрі орнықтылыққа әсер етеді.',
                tools: ['Фотода: дөңгелекті шасси және көк сыртқы элементтер', 'Фотода: қызыл-жасыл алдыңғы модульдер мен сымдар', 'Тексеруге: тегіс жолақ, сызғыш және бейнежазба'],
                phases: ['Қозғалатын және сәндік элементтерді ажырату.', 'Бекітулер мен сымдарды тексеру.', 'Бірдей бетте қозғалыс бағыты мен орнықтылықты бақылау.'],
                verification: 'Түзу жолда 3 жүрісті жазыңыз. Жүру уақытын (с), бүйірге ауытқуды (см) және сыртқы элементтердің еденге тиюін салыстырыңыз.',
                expected: 'Зерттеу роботтың жүру тәсілін және аяқтәрізді элементтердің нақты рөлін анықтауға көмектеседі.',
                limits: 'Фотода дөңгелектер көрінеді; аяғымен жүретіні расталмаған. Қызыл-жасыл модульдердің жарық, датчик не басқа қызметі фотодан анықталмайды.',
                safety: 'Сымдарды дөңгелектерден алыс бекітіңіз. Қозғалатын бөлшектерді қорек өшкенде реттеңіз.',
                tags: ['жәндік', 'дөңгелек', 'орнықтылық', 'робот']
            },
            ru: {
                title: 'Колёсный робот в форме насекомого',
                intro: 'Макет робота с синими деталями, похожими на ноги, колёсным шасси и красно-зелёными передними модулями.',
                photoAlt: 'Робот с синими деталями в форме ног, двумя видимыми колёсами и красно-зелёными передними модулями.',
                problem: 'Нужно отличать внешний облик насекомого от реального механизма передвижения.',
                goal: 'Наблюдать движение на колёсах и влияние наружных деталей на движение.',
                steps: ['Определите, какие колёса и похожие на ноги детали касаются поверхности.', 'Если программа доступна, наблюдайте медленный ход по ровной поверхности.', 'Назначение передних модулей предлагается проверить отдельно.', 'Проверьте, не мешают ли движению провода и наружные детали.'],
                connection: 'Трение позволяет колёсам взаимодействовать с поверхностью и двигать шасси. Точки опоры и центр тяжести влияют на устойчивость.',
                tools: ['На фото: колёсное шасси и синие наружные элементы', 'На фото: красно-зелёные передние модули и провода', 'Для проверки: ровная дорожка, линейка и видеозапись'],
                phases: ['Отличить движущиеся детали от декоративных.', 'Проверить крепления и провода.', 'Наблюдать направление движения и устойчивость.'],
                verification: 'Запишите 3 прохода по прямой. Сравните время (с), боковое отклонение (см) и касание пола наружными деталями.',
                expected: 'Исследование поможет определить способ передвижения и реальную роль деталей в форме ног.',
                limits: 'На фото видны колёса; ходьба на ногах не подтверждена. Назначение красно-зелёных модулей — свет, датчик или другое — по фото не определяется.',
                safety: 'Закрепите провода вдали от колёс. Регулируйте детали при отключённом питании.',
                tags: ['насекомое', 'колесо', 'устойчивость', 'робот']
            },
            en: {
                title: 'Insect-shaped wheeled robot',
                intro: 'A robot model with blue leg-like parts, a wheeled chassis and red-and-green front modules.',
                photoAlt: 'Robot with blue leg-like parts, two visible wheels and red-and-green front modules.',
                problem: 'The insect-like appearance needs to be distinguished from the actual locomotion mechanism.',
                goal: 'Observe wheel-driven movement and the influence of external parts on travel.',
                steps: ['Identify which wheels and leg-like parts touch the surface.', 'If movement software is available, observe slow travel on a level surface.', 'Check the purpose of the front modules separately.', 'Compare whether wires or external parts interfere with movement.'],
                connection: 'Friction allows wheels to interact with the surface and move the chassis. Support points and the centre of gravity affect stability.',
                tools: ['Visible: wheeled chassis and blue external parts', 'Visible: red-and-green front modules and wiring', 'For testing: level track, ruler and video recording'],
                phases: ['Distinguish moving parts from decorative ones.', 'Check fastenings and wire routing.', 'Observe travel direction and stability.'],
                verification: 'Record 3 straight-line runs. Compare travel time (s), lateral deviation (cm) and floor contact by external parts.',
                expected: 'The investigation should clarify locomotion and the actual role of the leg-like elements.',
                limits: 'Wheels are visible; walking on legs is not established. The photo does not establish whether the red-and-green modules are lights, sensors or other components.',
                safety: 'Secure wires away from wheels. Disconnect power before adjusting moving components.',
                tags: ['insect', 'wheel', 'stability', 'robot']
            }
        }
    },
    {
        id: 'mobile-container-robot', category: 'robotics', difficulty: 'intermediate', status: 'prototype', relatedExperiments: [1, 6, 15],
        photo: { src: 'images/projects/img_0798.webp', thumbnail: 'images/projects/img_0798-thumb.webp', width: 1200, height: 900, source: 'IMG_0798.HEIC' },
        translations: {
            kk: {
                title: 'Arduino негізіндегі жылжымалы контейнер',
                intro: 'Дөңгелекті шасси үстіндегі көк контейнер, қара қақпақ және көрінетін Arduino UNO тақшасынан тұратын прототип.',
                photoAlt: 'Сары дөңгелектері, көк контейнері, қара қақпағы және Arduino UNO тақшасы бар робот-арбаша.',
                problem: 'Контейнері бар арбашада жүк орны мен массасы қозғалыс пен тепе-теңдікке әсер етеді.',
                goal: 'Контейнерді тасымалдау идеясын және жүк орнының шасси қозғалысына әсерін зерттеу.',
                steps: ['Контейнердің шассиге қалай бекітілгенін тексеріңіз.', 'Қозғалыс коды бар болса, бос контейнермен баяу жүрісті бақылаңыз.', 'Жеңіл жүкті әртүрлі орында бекітіп, қозғалысты салыстыру ұсынылады.', 'Қақпақ пен жанындағы механизмнің қызметі жеке тексеру арқылы анықталады.'],
                connection: 'Масса мен қорытқы күш үдеуге әсер етеді. Жүк ауырлық центрін өзгертеді, ал қорек басқару тақшасы мен жетектерге энергия береді.',
                tools: ['Фотода: көк контейнер, қара қақпақ және дөңгелекті шасси', 'Фотода: Arduino UNO, сымдар және қорек бөлімі', 'Тексеруге: жеңіл жүктер, таразы, сызғыш және секундомер'],
                phases: ['Контейнерді, қақпақты және сымдарды бекіту.', 'Бос шассидің қозғалысын тексеру.', 'Жеңіл жүктің екі орналасуын бірдей жолда салыстыру.'],
                verification: 'Бір жеңіл жүкті ортасына және шетке бекітіп, 3 реттен баяу жүрісті бақылаңыз. Уақытты (с), ауытқуды (см) және шассидің көлбеюін жазыңыз.',
                expected: 'Жүк орналасуының қозғалысқа әсерін бақылап, контейнерді орнықты бекіту шарттарын зерттеуге болады.',
                limits: 'Фотодан автоматты қақпақ, қоқыс тану, қашықтан басқару немесе автономды қозғалыс расталмайды. Бағдарлама мен сынақ нәтижелері берілмеген.',
                safety: 'Сұйықтық пен ауыр жүк салмаңыз. Ашық контактілерді қысқа тұйықтамаңыз; сымдарды қорек өшкенде жалғаңыз.',
                tags: ['Arduino', 'контейнер', 'жүк', 'шасси']
            },
            ru: {
                title: 'Мобильный контейнер на базе Arduino',
                intro: 'Прототип с синим контейнером, чёрной крышкой и видимой платой Arduino UNO на колёсном шасси.',
                photoAlt: 'Робот-тележка с жёлтыми колёсами, синим контейнером, чёрной крышкой и платой Arduino UNO.',
                problem: 'На тележке с контейнером положение и масса груза влияют на движение и равновесие.',
                goal: 'Исследовать перевозку контейнера и влияние размещения груза на движение шасси.',
                steps: ['Проверьте крепление контейнера к шасси.', 'Если код доступен, наблюдайте медленный ход с пустым контейнером.', 'Закрепите лёгкий груз в разных положениях и сравните движение.', 'Назначение крышки и бокового механизма устанавливается отдельной проверкой.'],
                connection: 'Масса и результирующая сила влияют на ускорение. Груз смещает центр тяжести, а источник питания передаёт энергию плате и приводам.',
                tools: ['На фото: синий контейнер, чёрная крышка и колёсное шасси', 'На фото: Arduino UNO, проводка и отсек питания', 'Для проверки: лёгкие грузы, весы, линейка и секундомер'],
                phases: ['Проверить крепление контейнера, крышки и проводов.', 'Проверить движение пустого шасси.', 'Сравнить два положения лёгкого груза на одном маршруте.'],
                verification: 'Закрепите один лёгкий груз по центру и у края, наблюдая по 3 медленных прохода. Запишите время (с), отклонение (см) и наклон шасси.',
                expected: 'Наблюдение позволит изучить влияние груза и условия устойчивого крепления контейнера.',
                limits: 'Фото не подтверждает автоматическую крышку, распознавание отходов, дистанционное управление или автономность. Программа и результаты испытаний не предоставлены.',
                safety: 'Не используйте жидкости или тяжёлые грузы. Не замыкайте контакты; подключайте провода при отключённом питании.',
                tags: ['Arduino', 'контейнер', 'груз', 'шасси']
            },
            en: {
                title: 'Arduino-based mobile container',
                intro: 'A prototype with a blue container, black lid and visible Arduino UNO board mounted on a wheeled chassis.',
                photoAlt: 'Robot rover with yellow wheels, a blue container, black lid and Arduino UNO board.',
                problem: 'Load position and mass affect movement and balance on a container-carrying rover.',
                goal: 'Explore container transport and the effect of load placement on chassis movement.',
                steps: ['Inspect how the container is attached to the chassis.', 'If movement code is available, observe slow travel with an empty container.', 'Secure a light load in different positions and compare travel.', 'The purpose of the lid and side mechanism requires a separate check.'],
                connection: 'Mass and resultant force affect acceleration. A load shifts the centre of gravity, while the power source supplies energy to the controller and drives.',
                tools: ['Visible: blue container, black lid and wheeled chassis', 'Visible: Arduino UNO, wiring and power compartment', 'For testing: light loads, scales, ruler and stopwatch'],
                phases: ['Check container, lid and wire fastenings.', 'Check movement of the empty chassis.', 'Compare two light-load positions along the same course.'],
                verification: 'Secure the same light load centrally and near an edge, observing 3 slow runs for each. Record time (s), lateral deviation (cm) and chassis tilt.',
                expected: 'Observation can help investigate load-placement effects and stable container mounting.',
                limits: 'The photo does not establish an automatic lid, waste recognition, remote control or autonomy. Software and test results were not supplied.',
                safety: 'Avoid liquids and heavy loads. Do not short exposed contacts; disconnect power before wiring.',
                tags: ['Arduino', 'container', 'load', 'chassis']
            }
        }
    },
    {
        id: 'four-rotor-airframe', category: 'robotics', difficulty: 'intermediate', status: 'prototype', relatedExperiments: [1, 13, 15],
        photo: { src: 'images/projects/img_0800.webp', thumbnail: 'images/projects/img_0800-thumb.webp', width: 1200, height: 900, source: 'IMG_0800.HEIC' },
        translations: {
            kk: {
                title: 'Төрт роторлы ұшу аппаратының прототипі',
                intro: 'Төрт иінге орнатылған қозғалтқыштары, пропеллерлері және ортадағы электрондық тақшалары бар квадрокоптер құрылымы.',
                photoAlt: 'Төрт иінді рама, төрт қозғалтқыш, түрлі түсті пропеллерлер және ортадағы ашық электрондық тақшалар.',
                problem: 'Төрт роторлы аппаратта қозғалтқыштардың орналасуын, күш бағыттарын және тепе-теңдікті үйлестіру қажет.',
                goal: 'Рама құрылымын және роторлардың күш пен айналу моментіне ықпалын оқу деңгейінде түсіндіру.',
                steps: ['Қорек ажыратылғанда рама, қозғалтқыш бекітулері және сымдар қаралады.', 'Роторлардың орналасуын сызбаға түсіріп, күш бағыттарын белгілеуге болады.', 'Электрониканы тексеру қажет болса, пропеллерлерді шешіп орындаңыз.', 'Ұшу мен тұрақтандыру мүмкіндігі бөлек техникалық тексеруден кейін ғана бағаланады.'],
                connection: 'Роторлар ауамен әрекеттесіп тарту күшін тудырады. Аппарат қозғалысы қорытқы күшке, ал бұрылуы күш моменттеріне тәуелді.',
                tools: ['Фотода: төрт иінді рама, қозғалтқыштар және пропеллерлер', 'Фотода: электрондық тақшалар, жалғағыштар және сымдар', 'Зерттеуге: рама сызбасы, сызғыш және қорек ажыратылған жұмыс орны'],
                phases: ['Бекітулер мен сымдардың көрінетін күйін тіркеу.', 'Роторлар орнын және ауырлық центрін сызбада талдау.', 'Басқару мен тұрақтандыруға қажет, бірақ фотодан белгісіз деректерді тізімдеу.'],
                verification: 'Қозғалтқыштарды қоспай, иін ұзындықтарын (см) салыстырыңыз және күш бағыттарының сызбасын жасаңыз. Ұшу уақыты мен тарту күшін фотодан бағаламаңыз.',
                expected: 'Құрылымдық талдау роторлардың орналасуы күш пен моментті басқаруға қалай қатысты екенін түсіндіруге көмектеседі.',
                limits: 'Фотодан ұшуға жарамдылық, тұрақтандыру, байланыс жүйесі, қорек сипаттамалары және ұшу уақыты расталмайды. Бұл бет ұшыру нұсқаулығы емес.',
                safety: 'Ашық пропеллерлер айналғанда қауіпті. Үстелде тексеру алдында қоректі ажыратып, пропеллерлерді шешіңіз; адамдар жанында айналдырмаңыз.',
                tags: ['квадрокоптер', 'ротор', 'аэродинамика', 'тепе-теңдік']
            },
            ru: {
                title: 'Прототип четырёхроторного аппарата',
                intro: 'Конструкция квадрокоптера с двигателями на четырёх лучах, пропеллерами и электронными платами в центре.',
                photoAlt: 'Четырёхлучевая рама с четырьмя двигателями, разноцветными пропеллерами и открытой электроникой в центре.',
                problem: 'Четырёхроторный аппарат требует согласования расположения двигателей, направлений сил и равновесия.',
                goal: 'На учебном уровне объяснить конструкцию рамы и влияние роторов на силы и моменты.',
                steps: ['При отключённом питании осмотрите раму, крепления двигателей и провода.', 'Нанесите роторы на схему и обозначьте направления сил.', 'Если требуется проверка электроники, снимите пропеллеры.', 'Полёт и стабилизацию оценивают только после отдельной технической проверки.'],
                connection: 'Роторы взаимодействуют с воздухом и создают тягу. Движение зависит от результирующей силы, а вращение — от моментов сил.',
                tools: ['На фото: четырёхлучевая рама, двигатели и пропеллеры', 'На фото: электронные платы, соединители и проводка', 'Для исследования: схема рамы, линейка и рабочее место с отключённым питанием'],
                phases: ['Зафиксировать видимое состояние креплений и проводов.', 'Проанализировать расположение роторов и центр тяжести.', 'Перечислить неизвестные по фото данные для управления и стабилизации.'],
                verification: 'Не включая двигатели, сравните длины лучей (см) и составьте схему направлений сил. Не оценивайте по фото время полёта и тягу.',
                expected: 'Разбор конструкции поможет связать расположение роторов с управлением силами и моментами.',
                limits: 'Фото не подтверждает лётную пригодность, стабилизацию, систему связи, параметры питания или время полёта. Это не инструкция по запуску.',
                safety: 'Вращающиеся пропеллеры опасны. Перед настольной проверкой отключите питание и снимите пропеллеры; не вращайте их рядом с людьми.',
                tags: ['квадрокоптер', 'ротор', 'аэродинамика', 'равновесие']
            },
            en: {
                title: 'Four-rotor aircraft prototype',
                intro: 'A quadcopter structure with motors on four arms, propellers and centrally mounted electronic boards.',
                photoAlt: 'Four-arm frame with four motors, coloured propellers and exposed electronics in the centre.',
                problem: 'A four-rotor aircraft needs coordinated motor placement, force directions and balance.',
                goal: 'Explain the frame layout and the contribution of rotors to forces and moments at an educational level.',
                steps: ['Inspect the frame, motor fastenings and wires with power disconnected.', 'Map rotor positions and force directions on a diagram.', 'Remove propellers before any electronics checks.', 'Flight and stabilisation require a separate technical assessment.'],
                connection: 'Rotors interact with air to generate thrust. Translation depends on resultant force and rotation on moments of force.',
                tools: ['Visible: four-arm frame, motors and propellers', 'Visible: electronic boards, connectors and wiring', 'For investigation: frame diagram, ruler and an unpowered work area'],
                phases: ['Record the visible condition of fastenings and wiring.', 'Analyse rotor placement and centre of gravity.', 'List information needed for control and stabilisation that the photo does not provide.'],
                verification: 'With motors off, compare arm lengths (cm) and draw force directions. Do not infer flight time or thrust from the photograph.',
                expected: 'Structural analysis should help explain how rotor placement relates to controlling forces and moments.',
                limits: 'The photo does not establish airworthiness, stabilisation, radio systems, power specifications or flight time. This is not a launch guide.',
                safety: 'Spinning propellers are hazardous. Disconnect power and remove propellers before bench checks; do not spin them near people.',
                tags: ['quadcopter', 'rotor', 'aerodynamics', 'balance']
            }
        }
    }
];
