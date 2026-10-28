export const enPulley = {
  "common": {
    "fixedPulley": "Fixed pulley",
    "movingPulley": "Movable pulley",
    "pulleyMass": "Load mass",
    "ropePull": "Rope pulled",
    "liftHeight": "Lift height",
    "pullForce": "Pulling force",
    "loadWeight": "Weight",
    "inputWork": "Input work",
    "potentialGain": "Potential energy gain",
    "advantage": "Mechanical advantage",
    "pullHandle": "Rope end",
    "pulleyGuide": "Drag either load. Adjust m₁ and m₂ separately, then press Start. The position field and arrow keys provide alternatives to dragging.",
    "pulleyLimit": "An ideal rope and massless, frictionless pulleys. Two strands support the left load on the movable pulley: the right load travels twice as far. Balance occurs at m₁ = nm₂ (n = 1 or 2). Motion stops without bouncing at the travel limit; lost energy is shown separately.",
    "pulleyGraph": "Left load displacement q(t)",
    "shaft": "Shaft",
    "brushes": "Brushes",
    "loadLabel": "Load",
    "apparatusNote": "The dimensional view is a teaching illustration; the coil and frame calculations remain idealized. Contacts and supports are shown, but their losses are not calculated.",
    "leftMass": "Left load mass m₁",
    "rightMass": "Right load mass m₂",
    "leftPosition": "Initial left load position",
    "pulleyAcceleration": "Left load acceleration (up +)",
    "ropeTension": "Rope tension T",
    "leftSupport": "Support force on left load nT",
    "leftSpeed": "Left load velocity",
    "rightTravel": "Right displacement (down +)",
    "kineticLabel": "Kinetic energy",
    "potentialChange": "Potential energy change",
    "stopLoss": "Energy lost at the stop",
    "massReset": "Changing mass, mode or starting position stops motion and clears time and history. Language and theme preserve state.",
    "lampOn": "Lit",
    "lampOff": "Off",
    "lampIndicatorNote": "The lamp state follows calculated electrical power. Glow is deliberately boosted so small powers remain visible; this is not a photometric light-output model.",
    "inductionLampNote": "The bulb is the resistive load on the coil. Power is P = ε²/R; illustrative brightness reaches 100% at 2 mW. This is a sensitive teaching indicator: an ordinary bulb may need much higher voltage and power. A stationary magnet does not light the bulb; at the coil centre flux is largest, but glow decreases as the rate of change approaches zero.",
    "rotorCaption": "The shaft turns the winding → flux changes → alternating current flows in the load. The blue circular handle adjusts the angle.",
    "rotationHandle": "Rotation angle handle",
    "rotor": "Rotating winding",
    "generatorLampNote": "The generator bulb is a resistive teaching indicator: P = ε²/R. Illustrative brightness reaches 100% at 2 mW; an ordinary bulb may require more power. Stopping the shaft turns it off. Current reverses each half turn, but the bulb responds to both directions.",
    "pulleyStopped": "A load reached the travel stop. Reset or change the starting position. Stop contact forces are not calculated, so acceleration and tension are hidden after impact."
  },
  "experiments": {
    "22": {
      "title": "Pulley system with two loads",
      "goal": "Change the masses on both sides of the rope and explore the direction of motion and the pulley arrangement.",
      "guide": "Drag either load. Adjust m₁ and m₂ separately, then press Start. The position field and arrow keys provide alternatives to dragging.",
      "explanation": "With a fixed pulley the loads move equal distances in opposite directions. With a movable pulley n = 2 strands support the left load, while the right load travels twice as far. Taking upward left motion as positive gives nT − m₁g = m₁a₁ and m₂g − T = m₂na₁, so a₁ = (nm₂ − m₁)g/(m₁ + n²m₂). Tension is not simply either weight because both loads accelerate. Dragging selects a new starting state without adding velocity. Potential energy is measured relative to that state. At the travel stop, kinetic energy is recorded as stopping loss.",
      "applications": [
        {
          "title": "Elevator counterweight",
          "text": "A counterweight balances part of the cabin and payload mass. This model has no drive or friction and only illustrates mass balance."
        },
        {
          "title": "Crane hoist",
          "text": "Several rope strands jointly support a load on a movable pulley. The experiment compares support force and counterweight travel."
        },
        {
          "title": "Atwood machine",
          "text": "Varying two masses lets students study gravitational acceleration of a coupled system. A real apparatus also has pulley inertia and friction."
        }
      ]
    }
  }
};
