import type { ApplicationExperimentId } from "../i18n/applicationKeys";
import type { Dictionary } from "../i18n";
export interface ApplicationPhoto {
  src: string;
  source: string;
  author: string;
  license: string;
  licenseUrl: string | null;
  altKey?: keyof Dictionary;
  fit?: "contain";
}
const photos = {
  conveyor: {
    src: "photos/applications/conveyor.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Horizontal_Belt_Conveyor.jpg",
    author: "RICHI Manufacture",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
  },
  car: {
    src: "photos/applications/car.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Tesla_Model_3_-_Ingram_Road,_Gillingham,_Medway.jpg",
    author: "Sunolafjagtenben-hur",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  },
  production: {
    src: "photos/applications/production.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Conveyor_system_in_a_factory.jpg",
    author: "falco",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  },
  elevator: {
    src: "photos/applications/elevator.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Elevator_interior_Buffalo_City_Hall_NY_2025-09-09_09-55-06_1.jpg",
    author: "G. Edward Johnson",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
  },
  robot: {
    src: "photos/applications/robot.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Forklift_AGV_with_Stabilizer_Pad,_Egemin_Automation_Inc.jpg",
    author: "AGVExpertJS",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  fall: {
    src: "photos/applications/fall.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Falling_ball.jpg",
    author: "MichaelMaggs",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  droptower: {
    src: "photos/applications/droptower.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Rectangular_Drop_Vehicle_in_the_Zero_Gravity_Research_Facility_(GRC-1969-C-00855).jpg",
    author: "NASA Glenn Research Center",
    license: "Public domain",
    licenseUrl: null,
  },
  orbit: {
    src: "photos/applications/orbit.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:STS-135_final_flyaround_of_ISS_1.jpg",
    author: "NASA",
    license: "Public domain",
    licenseUrl: null,
  },
  basketball: {
    src: "photos/applications/basketball.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Jump_Shot_(147812777).jpeg",
    author: "Devon Boutte",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
  },
  shotput: {
    src: "photos/applications/shotput.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:2025_World_Athletics_Indoor_Championships_%E2%80%93_Men%27s_shot_put_03.jpg",
    author: "三猎",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  fountain: {
    src: "photos/applications/fountain.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Water_fountain_near_the_art_museum_in_Milwaukee,_Wisconsin_6178.jpg",
    author: "Dori",
    license: "CC BY-SA 3.0 us",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/us/deed.en",
  },
  handcart: {
    src: "photos/applications/handcart.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Platform_trolley_with_luggage,_Scottish_Railway_Exhibition_-_geograph.org.uk_-_2011701.jpg",
    author: "kim traynor",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
  },
  electriccar: {
    src: "photos/applications/electriccar.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Electric_Car_recharging.jpg",
    author: "original: Michael Movchin edited by Felix Müller",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  ramp: {
    src: "photos/applications/ramp.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Queue_on_the_loading_ramp_-_geograph.org.uk_-_3133747.jpg",
    author: "Andrew Abbott",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    altKey: "photoRamp",
  },
  inclinedconveyor: {
    src: "photos/applications/inclinedconveyor.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Garments_Incliend_Conveyor_2022.jpg",
    author: "Jmadhikary",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  billiards: {
    src: "photos/applications/billiards.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Billiard_Balls_and_Rack.jpg",
    author: "TagTeamDesign",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  coupling: {
    src: "photos/applications/coupling.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:WLLR_wagon_coupling,_2016.jpg",
    author: "Rwendland",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  crashtest: {
    src: "photos/applications/crashtest.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Kia_Rio_2013_crash_test_result_(8782908888).jpg",
    author: "Riley from Christchurch, New Zealand",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  coaster: {
    src: "photos/applications/coaster.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Roller_coaster_track.jpg",
    author: "Neal Ziring",
    license: "Public domain",
    licenseUrl: null,
  },
  skatepark: {
    src: "photos/applications/skatepark.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Skateboard_ramp_between_G%C3%B6teborg_Opera_and_Nordstan.jpg",
    author: "W.carter",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  dam: {
    src: "photos/applications/dam.jpg",
    source: "https://commons.wikimedia.org/wiki/File:SantaMaria_Aereo.jpg",
    author: "INDE",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  clock: {
    src: "photos/applications/clock.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Pendulum_clock_by_Jacob_Kock,_antique_furniture_photography,_IMG_0931_edit.jpg",
    author: "Christoph Braun",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    altKey: "photoClock",
    fit: "contain",
  },
  swings: {
    src: "photos/applications/swings.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Playground_swing_01.jpg",
    author: "Kritzolina",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  spring: {
    src: "photos/applications/spring.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Compression_springs_20101109.jpg",
    author: "Batholith ( talk )",
    license: "Public domain",
    licenseUrl: null,
    altKey: "photoSpring",
  },
  suspension: {
    src: "photos/applications/suspension.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Deuce_front_suspension_detail.jpg",
    author: "Trekphiler",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
  },
  pipes: {
    src: "photos/applications/pipes.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Pumping_station_pipes_-_geograph.org.uk_-_745188.jpg",
    author: "Paul Harrop",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
  },
  venturi: {
    src: "photos/applications/venturi.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Venturi_latakas.jpg",
    author: "Aleksaite",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    altKey: "photoVenturi",
  },
  sprinkler: {
    src: "photos/applications/sprinkler.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Impact_Sprinkler_Mechanism_2.jpg",
    author:
      "JJ Harrison ( https://www.jjharrison.com.au/ ) If you enjoy my work, and would like to see more, please subscribe to my profile on Facebook .",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  tank: {
    src: "photos/applications/tank.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Butterfly_valve_on_tank_outlet.jpg",
    author: "Bitjungle",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    altKey: "photoTank",
  },
  reservoir: {
    src: "photos/applications/reservoir.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Lemon_Reservoir,_Colorado.jpg",
    author: "Radomianin",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  windtunnel: {
    src: "photos/applications/windtunnel.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Wind_Tunnel_Test_Car_(55358642479).png",
    author: "San Diego Air & Space Museum Archives",
    license: "Public domain",
    licenseUrl: null,
  },
  cyclist: {
    src: "photos/applications/cyclist.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Time_trial_cyclist_on_Penn_Common,_Staffordshire_-_geograph.org.uk_-_7248318.jpg",
    author: "Roger D Kidd",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
  },
  buildings: {
    src: "photos/applications/buildings.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Modern_Skyscrapers_at_Glorieta_de_la_Palma_(9779094766).jpg",
    author: "Gary Todd from Xinzheng, China",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  },
  wing: {
    src: "photos/applications/wing.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Oblique_Wing_Research_Aircraft_in_flight_(EC76-6048).jpg",
    author: "NASA Armstrong Flight Research Center / NASA",
    license: "Public domain",
    licenseUrl: null,
  },
  turbine: {
    src: "photos/applications/turbine.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Wind_turbine_blades_in_Mechelen-aan-de-Maas_(DSCF4409).jpg",
    author: "Trougnouf (Benoit Brummer)",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
  },
  rearwing: {
    src: "photos/applications/rearwing.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Takuma_Sato_BAR_006_Rear_Wing_Honda_RACING_Gallery_24-5-2026.jpg",
    author: "BWard 1997",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
  },
  brakingcar: {
    license: "CC BY-SA 3.0",
    author: "ProjectManhattan",
    source: "https://commons.wikimedia.org/wiki/File:Car_brake_test.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    src: "photos/applications/brakingcar.jpg",
    altKey: "photoBrakingCar",
  },
  watertank: {
    license: "CC BY-SA 4.0",
    author: "Jeuwre",
    source: "https://commons.wikimedia.org/wiki/File:Rainwater_tank.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    src: "photos/applications/watertank.jpg",
    altKey: "photoWaterTank",
  },
  hillside: {
    license: "CC BY-SA 2.0",
    author: "Basher Eyre",
    source:
      "https://commons.wikimedia.org/wiki/File:Parked_cars_on_Church_Hill_-_geograph.org.uk_-_1721219.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    src: "photos/applications/hillside.jpg",
    altKey: "photoHillside",
  },
  elevatormotor: {
    license: "CC BY 4.0",
    author: "Darklanlan",
    source:
      "https://commons.wikimedia.org/wiki/File:Elevator_motor_in_machine_room.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    src: "photos/applications/elevatormotor.jpg",
    altKey: "photoElevatorMotor",
  },
  pendulumlab: {
    license: "CC0",
    author: "Daderot",
    source:
      "https://commons.wikimedia.org/wiki/File:GSI_pendulum_apparatus,_quartz_pendulums_for_gravity_measurement,_1951_-_National_Museum_of_Nature_and_Science,_Tokyo_-_DSC07815.JPG",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    src: "photos/applications/pendulumlab.jpg",
    altKey: "photoPendulumLab",
  },
  springbalance: {
    license: "CC BY-SA 3.0",
    author:
      "No machine-readable author provided. Tano4595 assumed (based on copyright claims).",
    source: "https://commons.wikimedia.org/wiki/File:Dinam%C3%B3metro.jpg",
    licenseUrl: "http://creativecommons.org/licenses/by-sa/3.0/",
    src: "photos/applications/springbalance.jpg",
    altKey: "photoSpringBalance",
  },
} satisfies Record<string, ApplicationPhoto>;
export const applicationPhotos: Record<
  ApplicationExperimentId,
  readonly [ApplicationPhoto, ApplicationPhoto, ApplicationPhoto]
> = {
  1: [photos.conveyor, photos.car, photos.production],
  2: [photos.brakingcar, photos.elevator, photos.robot],
  3: [photos.fall, photos.droptower, photos.orbit],
  4: [photos.basketball, photos.shotput, photos.fountain],
  5: [photos.handcart, photos.electriccar, photos.elevatormotor],
  6: [photos.ramp, photos.inclinedconveyor, photos.hillside],
  7: [photos.billiards, photos.coupling, photos.crashtest],
  8: [photos.coaster, photos.skatepark, photos.dam],
  9: [photos.clock, photos.pendulumlab, photos.swings],
  10: [photos.springbalance, photos.suspension, photos.spring],
  11: [photos.pipes, photos.venturi, photos.sprinkler],
  12: [photos.watertank, photos.reservoir, photos.tank],
  13: [photos.windtunnel, photos.cyclist, photos.buildings],
  14: [photos.wing, photos.turbine, photos.rearwing],
};
