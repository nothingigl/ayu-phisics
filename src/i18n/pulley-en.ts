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
    "pulleyGuide": "Pull the rope end down or drag the load up. Use the number field or arrow keys as alternatives. Changing mass or system resets the experiment.",
    "pulleyLimit": "Ideal slow, uniform lifting: the rope is inextensible; pulley mass and friction are neglected. Forces during acceleration and stopping are not calculated. A fixed pulley only redirects the force; two strands support the movable pulley. A smaller force requires a longer rope displacement: there is no energy gain.",
    "pulleyGraph": "Lift height h(t)",
    "shaft": "Shaft",
    "brushes": "Brushes",
    "loadLabel": "Load",
    "apparatusNote": "The dimensional view is a teaching illustration; the coil and frame calculations remain idealized. Contacts and supports are shown, but their losses are not calculated."
  },
  "experiments": {
    "22": {
      "title": "Pulley systems: lifting a load",
      "goal": "Compare fixed and movable pulleys: pulling force, rope displacement and lifting work.",
      "guide": "Drag the rope end or the load. One strand supports the load with a fixed pulley; two strands support the movable pulley.",
      "explanation": "For slow, uniform lifting, nF = mg and s = nh. A fixed pulley redirects the force; two supporting strands halve the force but double the rope displacement. An ideal frictionless system obeys Fs = mgh. Here n counts strands supporting the load, not simply all pulleys. Rope and pulley mass, friction, elasticity and acceleration are neglected. Work is measured from the initial level h = 0.",
      "applications": [
        {
          "title": "Construction crane",
          "text": "A tackle supports the load with several rope strands, reducing the required pulling force. Real cranes also account for pulley and rope weight and friction."
        },
        {
          "title": "Manual lifting tackle",
          "text": "A longer rope displacement trades for a shorter rise of a heavy load. The experiment illustrates this through s = nh."
        },
        {
          "title": "Flagpole",
          "text": "A fixed pulley lets you pull down on the rope to lift a flag. Ideally it provides no force advantage."
        }
      ]
    }
  }
};
