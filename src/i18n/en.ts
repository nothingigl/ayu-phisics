import type { Dictionary } from "./kk";
export const en: Dictionary = {
  begin: "Start exploring",
  viewProjects: "View projects",
  heroFocus: "experiments",
  resume: "Continue",
  resumeNote: "Reopens the experiment page. The simulation starts again.",
  favorites: "Favourites",
  addFavorite: "Add to favourites",
  removeFavorite: "Remove from favourites",
  savedFavorite: "Saved to favourites",
  noneFavorites: "No favourites yet. Select a star on an experiment card to build your list.",
  filters: "Filters",
  howItWorks: "How does it work?",
  formulaHeading: "Formulas",
  examples: "Explore real-life examples",
  relatedExperiments: "Related experiments",
  catalogIntro: "Choose a topic or find an experiment by name.",
  quickSummary: "At a glance",
  openCard: "Open",

  initialGroup: "Initial parameters",
  liveGroup: "During the experiment",

  navigation: "Main navigation",
  menu: "Open menu",
  closeMenu: "Close menu",
  clearFilters: "Clear filters",

  home: "Home",
  catalog: "Experiments",
  about: "About",
  lab: "Virtual physics laboratory",
  hero: "Understand physics\nthrough experiments.",
  intro: "Move objects. Change parameters. See physical laws in action.",
  open: "Open the laboratory",
  explore: "Explore experiments",
  all: "All",
  mechanics: "Mechanics",
  hydro: "Hydrodynamics",
  aero: "Aerodynamics",
  search: "Find an experiment…",
  experiments: "experiments",
  start: "Start",
  pause: "Pause",
  reset: "Reset",
  refill: "Refill",
  ready: "Ready",
  running: "Experiment running",
  paused: "Paused",
  ended: "Experiment finished",
  parameters: "Initial conditions",
  live: "Adjustable during the experiment",
  initial: "Reset to change",
  drag: "What can I move?",
  dragHint:
    "Drag the object or a circular handle. The controls below provide a keyboard alternative. Dragging pauses the experiment and sets a new initial state. Press Start to run it.",
  explanation: "Explanation",
  measurements: "Measurements",
  graph: "Measurement graph",
  time: "Time",
  position: "Position",
  velocity: "Velocity",
  acceleration: "Acceleration",
  height: "Height",
  angle: "Angle",
  length: "Length",
  mass: "Mass",
  force: "Force",
  friction: "Friction coefficient",
  stiffness: "Spring stiffness",
  displacement: "Displacement",
  energy: "Energy",
  potential: "Potential",
  kinetic: "Kinetic",
  total: "Total",
  momentum: "Total momentum",
  flow: "Flow rate",
  throat: "Throat radius",
  level: "Liquid level",
  hole: "Hole height",
  aperture: "Hole radius",
  fluid: "Liquid",
  water: "Water",
  oil: "Oil",
  glycerin: "Glycerin",
  density: "Density",
  densityNote:
    "Approximate reference value near 20 °C. Density does not directly change the flow speed.",
  shape: "Object shape",
  circle: "Circle",
  plate: "Flat plate",
  drop: "Teardrop",
  car: "Car",
  collision: "Collision type",
  elastic: "Elastic",
  inelastic: "Perfectly inelastic",
  quality: "Visual quality",
  auto: "Auto",
  low: "Light",
  high: "High",
  qualitative:
    "Qualitative educational visualisation. Not intended for engineering calculations.",
  ideal: "Approximate model of an incompressible ideal fluid.",
  noAir: "Air resistance is neglected. g = 9.81 m/s².",
  other: "Another experiment",
  back: "Back to catalogue",
  none: "No experiments found. Try a different search.",
  how: "How to use the lab",
  step1: "Choose an experiment",
  step1d: "Choose a topic and open an experiment.",
  step2: "Change the conditions",
  step2d: "Move an object or change its parameters.",
  step3: "Observe and understand",
  step3d: "Compare measurements and discover the pattern.",
  featured: "Experiments",
  featuredSub: "Choose an interesting experiment and open it.",
  aboutText:
    "PhysicsMind is an open virtual laboratory for school and university students. Our aim is to make physical laws understandable through experimentation.",
  limits: "Model limitations",
  limitsText:
    "Mechanics uses idealised bodies and constant g. Body deformation is not calculated. Fluids are incompressible and viscosity is neglected. Aerodynamics shows qualitative flow; pressure, drag and lift are not calculated numerically. This does not replace measurements in a real laboratory.",
  footer: "Observe. Experiment. Understand.",
  error: "The experiment could not be loaded. Please reload the page.",
  retry: "Reload",
  loading: "Preparing the laboratory…",
  canvas: "Interactive experiment area",
  hidden: "The experiment paused because the tab was hidden.",
  initialPosition: "Initial position",
  initialVelocity: "Initial velocity",
  direction: "Direction",
  inlet: "Inlet speed",
  staticFriction: "Static friction: μs = μ; kinetic friction: μk = 0.8μ.",
  period: "Approximate period",
  smallAngle:
    "T ≈ 2π√(L/g) applies only to small angles (roughly up to 10°). A nonlinear equation is solved for larger angles.",
  hint: "Try dragging a handle",
  learn: "Explore",
  notFound: "Experiment not found.",
  stopped: "Object at rest",
  sliding: "Object sliding",
  keyboard: "Use Tab and arrow keys to operate the controls.",
  units: "All measurements use SI units",
  speed: "Airflow speed",
  lift: "Lift direction",
  restartNote: "Initial parameters become available after a reset.",
  graphEmpty: "Measurements appear when the experiment starts.",
  x2: "Second object position",
  v2: "Second object velocity",
  m2: "Second object mass",
  applicationsHeading: "Where is this used in real life?",
  application1Intro:
    "Constant velocity describes the uniform part of a journey. Real systems also involve starting, braking and resistance.",
  application1Title1: "Conveyor belt",
  application1Text1:
    "On a sorting line, a belt moving at constant speed carries a load equal distances in equal times. As in this experiment, delivery time depends on distance and speed.",
  application1Title2: "A car on a straight road",
  application1Text2:
    "This model can estimate how long a car takes to cover a straight section while maintaining its speed. Turns, acceleration and braking need separate treatment.",
  application1Title3: "Automated parts transfer",
  application1Text3:
    "Moving a part uniformly towards a machine helps schedule when a sensor should trigger. The cart’s x(t) graph explains when the part reaches the sensor.",
  application2Intro:
    "Many devices change speed. Constant acceleration is only an approximation over a selected, usually short, time interval.",
  application2Title1: "Car acceleration and braking",
  application2Text1:
    "Changes in speed during acceleration or braking can be approximated using constant acceleration. The experiment shows how negative acceleration stops an object and can reverse it if the force continues acting.",
  application2Title2: "An elevator starting and stopping",
  application2Text2:
    "An elevator gains speed at the start of a trip and slows down before reaching a floor. Part of each stage can be approximated with constant acceleration, but real controllers change acceleration smoothly for comfort.",
  application2Title3: "A robot cart’s speed control",
  application2Text3:
    "A warehouse robot increases or decreases its speed over a planned interval. The v(t) graph shows a segment of such a motion plan with approximately constant acceleration.",
  application3Intro:
    "Free fall helps estimate falling time when air resistance is negligible. The constant g used here applies to short movements near Earth’s surface.",
  application3Title1: "Estimating a falling object’s time",
  application3Text1:
    "Height can be used to estimate the fall time of a small, dense object released from rest. The result does not directly apply to a feather or other objects strongly affected by air resistance.",
  application3Title2: "Vacuum drop towers",
  application3Text2:
    "Dropping a research capsule through a low-pressure tower provides a short period of microgravity for experiments. The capsule and its contents fall freely together; gravity itself has not disappeared.",
  application3Title3: "A spacecraft in orbit",
  application3Text3:
    "An orbiting spacecraft continuously falls freely under gravity while its sideways speed carries it around Earth rather than into the surface. This experiment explains free fall, but does not calculate an orbit with Earth’s curvature and a changing direction of gravity.",
  application4Intro:
    "Launch angle and initial speed change the flight path. Air resistance, spin and the breakup of a water jet into droplets are not included here.",
  application4Title1: "Shooting a basketball",
  application4Text1:
    "A shot towards the hoop can be approximated as combined horizontal and vertical motion. Adjust the angle and speed to compare how the ball reaches the required height.",
  application4Title2: "Javelin and shot put",
  application4Text2:
    "In throwing events, launch angle and speed affect range. Aerodynamics matters more for a javelin than for a shot, so this simple parabolic model does not fully describe a real javelin’s flight.",
  application4Title3: "A fountain jet",
  application4Text3:
    "Water parcels leaving a nozzle can be treated approximately as projectiles under gravity. The trajectory here omits wind and the jet’s breakup into droplets.",
  application5Intro:
    "In F = ma, F is the net force: the sum of all forces acting on the object. The surface here is frictionless; real devices require other forces to be included too.",
  application5Title1: "Empty and loaded carts",
  application5Text1:
    "With the same net push, an empty cart accelerates more than a loaded one. The mass control lets you compare this difference directly.",
  application5Title2: "Robot and electric vehicle traction",
  application5Text2:
    "The force needed for a target acceleration is estimated from mass. A real motor must also overcome friction and air resistance, so its traction force can differ from the net force ma.",
  application5Title3: "Forces on an elevator",
  application5Text3:
    "When an elevator accelerates upwards, cable tension exceeds its weight, and the difference causes acceleration. The single force arrow in the experiment helps explain the role of this net force.",
  application6Intro:
    "On a slope, static friction can prevent slipping. Once an object slides, friction opposes its motion and may have a different magnitude.",
  application6Title1: "Moving a load on a ramp",
  application6Text1:
    "A steeper ramp increases the component of gravity along its surface. The block and slope handle help explain when a load starts sliding by itself.",
  application6Title2: "Loads on an inclined conveyor",
  application6Text2:
    "Sufficient static friction is needed for a load to move without slipping relative to the belt. The experiment explains this threshold, while a real conveyor also requires the belt’s acceleration to be considered.",
  application6Title3: "An object on a sloping shelf",
  application6Text3:
    "Whether an object remains at rest can be estimated by comparing the downslope weight component with the static friction limit. This model describes sliding; it does not calculate tipping over.",
  application7Intro:
    "System momentum is conserved when the impulse of external forces during the collision is negligible. Real collisions only approximate the ideal elastic and perfectly inelastic cases.",
  application7Title1: "Billiard balls",
  application7Text1:
    "The brief collision of billiard balls is approximately elastic: much of their kinetic energy is retained. The carts demonstrate the effects of mass and velocity, but omit ball spin and oblique impacts.",
  application7Title2: "Railway cars coupling",
  application7Text2:
    "Cars that move together after coupling can be approximated by a perfectly inelastic collision. The carts’ shared velocity depends on their initial total momentum and combined mass.",
  application7Title3: "Energy-absorbing safety devices",
  application7Text3:
    "A deformable vehicle section or safety barrier converts some kinetic energy into internal energy. The inelastic mode explains that distinction, but does not calculate deformation or forces on a passenger.",
  application8Intro:
    "As height decreases, potential energy can turn into kinetic energy. Real systems convert some mechanical energy into heat, sound and other forms.",
  application8Title1: "Roller coasters",
  application8Text1:
    "A carriage speeds up as it descends from a height. The energy indicators show this exchange, while real tracks also involve friction and air resistance.",
  application8Title2: "A U-shaped skateboard ramp",
  application8Text2:
    "A skateboarder moves fastest near the bottom and slows down near the edges. The smooth U-shaped track explains this relationship, but does not model wheel rotation or the rider’s active movements.",
  application8Title3: "Hydroelectric power",
  application8Text3:
    "Elevated water’s potential energy becomes moving flow and then, through a turbine, electrical energy. The experiment illustrates energy stored at a height, rather than calculating the turbine or generator.",
  application9Intro:
    "Pendulum oscillations help investigate time and gravity. Real clocks and swings differ from an ideal point mass on a massless string.",
  application9Title1: "Pendulum clocks",
  application9Text1:
    "Repeated pendulum swings regulate a clock mechanism. The experiment shows how length affects the period, while a real clock’s mechanism replaces energy lost during motion.",
  application9Title2: "Measuring local g",
  application9Text2:
    "The length and small-angle period of a pendulum can be used to estimate local gravitational acceleration. Timing several oscillations reduces measurement error, and the small-angle formula must be used within its limits.",
  application9Title3: "Playground swings",
  application9Text3:
    "A swing slowing as it rises and speeding up as it falls resembles a pendulum. Changes in the rider’s posture, pushes and air resistance are absent from this ideal experiment.",
  application10Intro:
    "Hooke’s law applies only within a certain range of elastic deformation. A spring stores and returns energy; a damper dissipates energy and reduces oscillations.",
  application10Title1: "Spring force meters",
  application10Text1:
    "A spring force meter measures extension and indicates force on a calibrated scale. At equilibrium, an external force balances the restoring force F = −kx shown in the experiment.",
  application10Title2: "Vehicle suspension",
  application10Text2:
    "A suspension spring stores energy when displaced by a road bump and affects wheel and body motion. The ideal spring here keeps oscillating, whereas a real suspension damper reduces those oscillations.",
  application10Title3: "Vibration in machinery",
  application10Text3:
    "Elastic mounts and springs influence the oscillation frequency of mechanisms. Changing mass and stiffness demonstrates this relationship, but the experiment does not calculate external periodic driving or resonance.",
  application11Intro:
    "For steady incompressible flow in one full pipe, average speed is higher in the narrower section. Real pipes have viscosity, friction and pressure losses; gas flow may require compressibility to be included.",
  application11Title1: "Water pipe constrictions",
  application11Text1:
    "With the same volume flow rate in one unbranched pipe, water moves faster in narrow sections and slower in wide ones. The handle demonstrates this area–speed relationship; increasing density does not necessarily increase speed.",
  application11Title2: "Venturi flow meters",
  application11Text2:
    "A Venturi meter estimates flow rate from the pressure difference between wide and narrow sections. The experiment shows the speed change at a constriction, but real measurements also need pressure data and corrections for losses.",
  application11Title3: "Irrigation nozzles",
  application11Text3:
    "A nozzle shapes the outgoing water jet, and its area affects speed at a specified flow rate. In a real irrigation system, available pressure and pipe losses also determine flow rate, so it does not always stay constant when the area changes.",
  application12Intro:
    "As the liquid column above a hole falls, the exit speed decreases. Actual flow rate also depends on the hole’s shape and size and on flow energy losses.",
  application12Title1: "Draining a water tank",
  application12Text1:
    "Water escaping through a side hole lowers the tank level, gradually weakening the jet. The experiment shows flow stopping when the level reaches the hole.",
  application12Title2: "Gravity-fed water supply",
  application12Text2:
    "Without a pump, the height difference between the water surface and outlet provides energy to the flow. The experiment demonstrates this height’s role, while a real long supply pipe introduces friction losses.",
  application12Title3: "Comparing different fill levels",
  application12Text3:
    "Tanks with identical holes can be filled to different levels to compare their initial exit speeds. The experiment links the difference to liquid head; a denser liquid does not simply flow faster under the same conditions.",
  application13Intro:
    "The flow here is a qualitative educational visualisation of shape effects. It cannot provide an exact drag force or an engineering design conclusion.",
  application13Title1: "Car body design",
  application13Text1:
    "Wind tunnels investigate how a car body affects airflow and its wake. The car silhouette here illustrates that relationship; real drag must be measured or calculated separately.",
  application13Title2: "Cyclists and sports equipment",
  application13Text2:
    "A cyclist’s posture and helmet shape change the obstacle around which air flows. Comparing a plate with a teardrop explains differences in wakes, but does not give the athlete’s actual drag.",
  application13Title3: "Wind around buildings",
  application13Text3:
    "Buildings deflect wind and create complex wakes, studied in wind tunnels or dedicated calculations. Moving the object helps explore airflow and wake qualitatively, but this experiment does not model an urban environment or wind loads.",
  application14Intro:
    "Angle of attack affects flow around an airfoil; at large angles, flow can separate and lift can decrease. This qualitative view does not calculate force magnitude.",
  application14Title1: "Aircraft wings",
  application14Text1:
    "Pressure distribution and the deflection of air around a wing are related to lift. The angle handle illustrates flow changes and indicative separation; lift does not increase without limit as angle grows.",
  application14Title2: "Wind turbine blades",
  application14Text2:
    "A component of the aerodynamic force on a blade’s airfoil turns the rotor. The experiment explains the roles of profile and angle of attack, but does not calculate a rotating blade’s relative airflow or turbine power.",
  application14Title3: "Racing car rear wings",
  application14Text3:
    "A rear wing directs aerodynamic force downwards to increase tyre loading. The angle effect illustrated here is related to that idea, but a real inverted profile’s downforce and drag need separate investigation.",
  photoCredits: "Photo credits",
  photoChanges:
    "Photos have been resized and compressed. Cards may display a cropped portion of the original image.",
  photoClock: "A wall-mounted pendulum clock",
  photoSpring: "Metal springs",
  photoVenturi: "An open Venturi flume for measuring liquid flow",
  photoTank: "A valve on a tank outlet",
  photoRamp: "Vehicles on a loading ramp",
  photoBrakingCar: "Car brake test on a roller stand",
  photoElevatorMotor: "Elevator motor and traction mechanism",
  photoHillside: "Cars parked on a sloping street",
  photoPendulumLab: "Quartz pendulum apparatus for gravity measurement",
  photoSpringBalance: "Spring balance with a hook",
  photoWaterTank: "Rainwater tank with a tap near its base",
  switchToDark: "Switch to night theme",
  switchToLight: "Switch to day theme",
electricity:"Electric circuits",optics:"Geometrical optics",
  airDirection: "Airflow direction",
  wakeLabel: "Turbulent wake behind the body",
  wakeNote: "Arrows show airflow direction; short streaks show recent particle paths. The wake has a lower mean speed and swirling mixing that weakens downstream. Tint does not indicate pollution or smoke. This is a qualitative learning model.",
  magnetism: "Magnetism",
};
