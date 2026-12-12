// Pand bij Binnenamstel (180406) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180406",
  origin: [121486.63,486707.15],
  groundHeight: 42.922,
  groundSamplePoints: [[3.277,-0.102],[3.248,-1.185],[3.307,0.981],[4.327,-0.131]],
  groundNapM: -0.068,
  sourceNote: "Watergebouw. Peil en plaatsing volgens het PDOK-wateroppervlak rondom dit pand. Dakhoogte getoetst aan AHN.",
  groundClass: "water",
  heightCheck: {"samples":20,"delta":[0.11,0.14,0.16],"roofFraction":1.0,"measured":2.83,"model":2.7},
  parts: [
  {
    vertices: [
      [-1.872,2.216,-0.55],
      [1.987,2.104,-0.55],
      [1.87,-2.227,-0.55],
      [-1.991,-2.085,-0.55],
      [1.87,-2.227,2.671],
      [1.987,2.104,2.406],
      [-1.991,-2.085,3.111],
      [-1.872,2.216,2.848],
    ],
    faces: [
      [3,1,2],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [6,4,5],
      [5,7,6],
      [3,6,7],
      [7,0,3],
      [1,3,0],
      [5,1,0],
      [0,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.869,-2.231],[1.987,2.1]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.873,2.211],[-1.992,-2.089]],
    margin: 0.34,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.2,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-binnenamstel-180406-amsterdam",
  name: "Pand bij Binnenamstel (180406)",
  description: "De gevel aan de waterzijde is circa 4,33 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01189/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
