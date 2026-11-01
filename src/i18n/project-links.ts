import type {Lang} from "./index";
export const projectExperimentNotes:Record<Lang,Record<string,Record<number,string>>> = {
  "ru": {
    "sensor-gripper-robot": {
      "1": "Измените силу и массу тележки: так можно понять разгон робота при перевозке захваченного предмета.",
      "6": "Сравните покой и скольжение: сцепление колёс помогает роботу останавливаться перед захватом.",
      "15": "Замкните цепь с нагрузкой и изучите ток: это основа понимания питания робота, без модели его контроллера."
    },
    "front-platform-rover": {
      "1": "Увеличьте массу при той же силе: груз на передней платформе уменьшает ускорение робота.",
      "6": "Меняйте наклон и трение: так проще понять риск скольжения груза на платформе.",
      "8": "Сравните высоту и скорость: опыт объясняет превращение энергии при спуске платформы с грузом."
    },
    "insect-shaped-rover": {
      "1": "Меняйте силу и массу: опыт помогает связать тягу колёсного робота с его ускорением.",
      "6": "Меняйте трение и наклон: сцепление колёс влияет на движение такого шасси по склону.",
      "15": "Соберите цепь с выключателем: она показывает принцип включения питания, без модели электроники робота."
    },
    "mobile-container-robot": {
      "1": "Увеличьте массу при той же силе: наполненный контейнер разгоняется медленнее пустого.",
      "6": "Сравните наклон и трение: это помогает оценить условия скольжения груза в контейнере.",
      "15": "Изучите напряжение и ток в цепи: эти величины важны для питания привода контейнера."
    },
    "four-rotor-airframe": {
      "1": "Сравните силу и массу: ускорение вверх возникает, когда тяга превышает вес аппарата.",
      "13": "Сравните поток вокруг профиля: он помогает понять действие воздуха на лопасть. Вращающийся винт здесь не моделируется.",
      "15": "Сравните ток и мощность нагрузки: эти величины связаны с питанием аппарата. Моторы и регуляторы требуют отдельной модели."
    }
  },
  "kk": {
    "sensor-gripper-robot": {
      "1": "Күш пен массаны өзгертіңіз: бұл ұсталған затты таситын роботтың үдеуін түсінуге көмектеседі.",
      "6": "Тыныштық пен сырғанауды салыстырыңыз: дөңгелек ілінісуі роботтың затты ұстар алдында тоқтауына көмектеседі.",
      "15": "Жүктемесі бар тізбекті тұйықтап, токты зерттеңіз: бұл робот қорегін түсінудің негізі, басқару тақшасының моделі емес."
    },
    "front-platform-rover": {
      "1": "Бірдей күш кезінде массаны арттырыңыз: алдыңғы платформадағы жүк роботтың үдеуін азайтады.",
      "6": "Көлбеу мен үйкелісті өзгертіңіз: бұл платформадағы жүктің сырғу қаупін түсінуге көмектеседі.",
      "8": "Биіктік пен жылдамдықты салыстырыңыз: тәжірибе жүкті платформаның төмен түсуі кезіндегі энергия түрленуін түсіндіреді."
    },
    "insect-shaped-rover": {
      "1": "Күш пен массаны өзгертіңіз: тәжірибе дөңгелекті роботтың тарту күшін үдеумен байланыстырады.",
      "6": "Үйкеліс пен көлбеуді өзгертіңіз: дөңгелек ілінісуі мұндай шассидің беткейдегі қозғалысына әсер етеді.",
      "15": "Қосқышы бар тізбек құрастырыңыз: ол қоректі қосудың қағидасын көрсетеді, робот электроникасын модельдемейді."
    },
    "mobile-container-robot": {
      "1": "Бірдей күш кезінде массаны арттырыңыз: толы контейнер бос контейнерге қарағанда баяу үдейді.",
      "6": "Көлбеу мен үйкелісті салыстырыңыз: бұл контейнердегі жүктің сырғу шарттарын бағалауға көмектеседі.",
      "15": "Тізбектегі кернеу мен токты зерттеңіз: бұл шамалар контейнер жетегін қоректендіру үшін маңызды."
    },
    "four-rotor-airframe": {
      "1": "Күш пен массаны салыстырыңыз: тарту күші аппарат салмағынан асқанда жоғары бағытталған үдеу пайда болады.",
      "13": "Профиль айналасындағы ағынды салыстырыңыз: ол ауаның қалаққа әсерін түсіндіреді. Айналатын бұранда мұнда модельденбейді.",
      "15": "Жүктеме тогы мен қуатын салыстырыңыз: бұл шамалар аппарат қорегімен байланысты. Моторлар мен реттегіштерге бөлек модель қажет."
    }
  },
  "en": {
    "sensor-gripper-robot": {
      "1": "Change the force and mass to understand how carrying a gripped object affects the robot’s acceleration.",
      "6": "Compare rest and sliding: wheel grip helps the robot stop before picking up an object.",
      "15": "Close a circuit with a load and explore current: this explains power supply basics, without modelling the robot’s controller."
    },
    "front-platform-rover": {
      "1": "Increase mass at the same force: a load on the front platform reduces the rover’s acceleration.",
      "6": "Change slope and friction to understand when a load might slide on the platform.",
      "8": "Compare height and speed: the experiment explains energy conversion as a loaded platform moves downhill."
    },
    "insect-shaped-rover": {
      "1": "Change force and mass to connect the wheeled robot’s driving force with its acceleration.",
      "6": "Change friction and slope: wheel grip affects how this chassis moves on an incline.",
      "15": "Build a switched circuit to explore how power is turned on, without modelling the robot’s electronics."
    },
    "mobile-container-robot": {
      "1": "Increase mass at the same force: a full container accelerates more slowly than an empty one.",
      "6": "Compare slope and friction to understand when a load inside the container may slide.",
      "15": "Explore circuit voltage and current: both matter when supplying power to the container’s drive."
    },
    "four-rotor-airframe": {
      "1": "Compare force and mass: upward acceleration begins when upward thrust exceeds the aircraft’s weight.",
      "13": "Compare flow around a wing profile to understand air acting on a blade. The rotating propeller itself is not modelled.",
      "15": "Compare load current and power to explore the aircraft’s power supply. Motors and speed controllers need a separate model."
    }
  }
};
