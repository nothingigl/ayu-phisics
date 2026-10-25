export const enExtension = {
  common: {
    electricity: "Electric circuits",
    optics: "Geometrical optics",
    motion: "Motion and force",
    tunnel: "Wind tunnel: shapes and airfoil",
    uniform: "Constant velocity",
    accelerated: "Constant acceleration",
    forceMode: "Applied net force",
    shapes: "Body shapes",
    wing: "Airfoil",
    modeReset: "Changing mode resets time, motion and graph history.",
    mode: "Mode",
    source: "Voltage source",
    resistor: "Resistor",
    capacitor: "Capacitor",
    switch: "Switch",
    ammeter: "Ammeter",
    voltmeter: "Voltmeter",
    wire: "Wire",
    add: "Add component",
    place: "Place selected",
    rotate: "Rotate 90°",
    remove: "Delete selected",
    clear: "Clear all",
    viewReset: "Restore initial view",
    preset: "Preset circuit",
    simple: "Source, resistor, switch",
    series: "Two resistors in series",
    parallel: "Two resistors in parallel",
    charge: "RC charging",
    discharge: "RC discharging",
    one: "One resistor",
    selected: "Selected component",
    value: "Value",
    initialU: "Initial voltage",
    closed: "Switch closed",
    connect: "Connect wire",
    from: "First terminal",
    to: "Second terminal",
    terminal: "Terminal",
    none: "Not selected",
    topologyReset:
      "Circuit or parameter edits stop the simulation and restore initial charge. Moving a component only pauses.",
    boardHint:
      "Choose a component → tap an empty location. Tap two terminals to wire them. Component and terminal lists provide keyboard alternatives.",
    moveHint: "Tap an empty location to place it.",
    startReading: "Press Start to obtain readings.",
    current: "Current",
    voltage: "Voltage",
    chargeQ: "Charge",
    totalCurrent: "Total current",
    equivalent: "Equivalent resistance",
    power: "Power",
    measure: "Record measurement",
    stepMeasure: "+1 V and measure",
    measurementHint:
      "The plot contains only measurements you record. Changing resistance or mode clears the points.",
    noPoints: "No measurements yet.",
    shortCircuit:
      "Short circuit: a source or charged capacitor has its terminals connected through too little resistance. Edit the circuit.",
    singularCircuit:
      "Unsolvable circuit: voltage sources may conflict or form redundant constraints. Check the connections.",
    invalidCircuit: "Invalid parameter or terminal. Edit the circuit.",
    tooLarge: "Limit: 24 components and 48 wires.",
    currentNote:
      "Dots indicate conventional current, not electron speed. Current sharing in an ideal wire loop is indeterminate, so those wires have no direction animation.",
    xPosition: "Horizontal position",
    yPosition: "Vertical position",
    rays: "Show rays",
    concave: "Concave mirror",
    convex: "Convex mirror",
    converging: "Converging lens",
    diverging: "Diverging lens",
    objectDistance: "Object distance",
    objectHeight: "Object height",
    focal: "Focal length magnitude",
    imageDistance: "Image distance",
    magnification: "Magnification",
    real: "Real image",
    virtual: "Virtual image",
    upright: "Upright",
    inverted: "Inverted",
    infinity: "Rays are parallel; the image is at infinity.",
    offscreen:
      "Image outside the viewport: its actual distance is shown below.",
    screen: "Screen distance",
    focused: "Image in focus",
    notFocused: "Screen is not in the image plane",
    noScreen: "A virtual image cannot be captured on the screen.",
    object: "Object",
    image: "Image",
    rayLegend:
      "1 — parallel ray; 2 — central ray. Solid lines are real paths; dashed lines are virtual extensions. Arrows indicate propagation.",
    signs:
      "do > 0; f > 0 for concave mirrors and converging lenses, f < 0 for convex mirrors and diverging lenses. di > 0 denotes a real image, di < 0 a virtual image; m < 0 means inverted.",
    positionReset: "Measurements and charge restored to initial state.",
  },
  experiments: {
    "15": {
      title: "Build an electric circuit",
      goal: "Connect components and explore current and capacitor charge.",
      guide:
        "Drag a component or select it and tap an empty spot. Tap two terminals to connect a wire.",
      explanation:
        "The low-voltage DC/RC model uses Kirchhoff laws and MNA. Capacitors use fixed-step backward Euler integration. The ammeter has 0.01 Ω resistance: connect it in series. The voltmeter has 10 MΩ resistance: connect it in parallel. Instrument orientation sets the reading sign. Each disconnected electrical island has its own reference; only voltage differences are measured. Inductance, AC, semiconductors, heating and electrical safety are not simulated.",
      applications: [
        {
          title: "Device power circuits",
          text: "A source, resistor and switch explain supplying current to a load. Real devices also have wire resistance and protection.",
        },
        {
          title: "RC timers",
          text: "A resistor changes how fast a capacitor charges. Real timers include additional control components.",
        },
        {
          title: "Measuring instruments",
          text: "Series ammeters and parallel voltmeters measure current and voltage. This model includes their small loading effects.",
        },
      ],
    },
    "16": {
      title: "Ohm’s law: series and parallel connections",
      goal: "Compare how connection type changes current at the same voltage.",
      guide:
        "Adjust voltage and resistance, then record your own measurements.",
      explanation:
        "For an ideal resistor at constant temperature, I = U/R. Series resistors carry the same current and their voltage drops add. Parallel resistors share voltage and their branch currents add. P = UI is electrical power in a resistor. Resistance changes due to heating are excluded.",
      applications: [
        {
          title: "Current limiting",
          text: "A resistor reduces current at a given voltage. A real circuit must also respect power ratings.",
        },
        {
          title: "Connecting loads",
          text: "Parallel loads receive the same voltage. The experiment shows that each branch current depends on its own resistance.",
        },
        {
          title: "Estimating power",
          text: "Power follows P = UI. Real devices also require thermal and cooling considerations.",
        },
      ],
    },
    "17": {
      title: "Spherical mirrors",
      goal: "Explore image position and orientation in concave and convex mirrors.",
      guide:
        "Drag the object along the axis. Distance, height and focal length also have numeric controls.",
      explanation:
        "This is the paraxial approximation for a spherical mirror, valid for rays near the axis. Large-aperture spherical aberration is excluded. A real mirror image is on the object side; a virtual image is behind the mirror.",
      applications: [
        {
          title: "Makeup mirrors",
          text: "An object inside a concave mirror’s focus has an upright, enlarged virtual image. The model explains this positioning condition.",
        },
        {
          title: "Vehicle mirrors",
          text: "A convex mirror forms an upright, smaller virtual image. Its wide field of view is not fully represented by this axial model.",
        },
        {
          title: "Reflecting telescopes",
          text: "A concave mirror brings light from distant objects near its focus. Real telescope mirror shapes and aberrations are more complex.",
        },
      ],
    },
    "18": {
      title: "Lens and image",
      goal: "Compare images formed by converging and diverging lenses.",
      guide:
        "Drag the object and screen; sliders provide the same position controls.",
      explanation:
        "This is a paraxial thin-lens model. Lens thickness, chromatic and spherical aberrations are excluded. The screen is labelled in focus within 0.01 m of the real image plane. This is a teaching tolerance; physical blur is not computed.",
      applications: [
        {
          title: "Eyeglasses",
          text: "Converging or diverging lenses redirect rays. Eyeglasses work together with the eye’s optics; this model contains only one lens.",
        },
        {
          title: "Cameras",
          text: "A converging lens forms a real image on a sensor. Moving the screen demonstrates the focusing principle.",
        },
        {
          title: "Projectors",
          text: "An object between F and 2F produces an enlarged real image through a converging lens. Real projectors include extra lenses and a light source.",
        },
      ],
    },
  },
};
