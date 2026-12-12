// Scheepstimmermanstraat 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012076560",
  origin: [125102.01,487217.79],
  groundHeight: 44.173,
  groundSamplePoints: [[4.083,-3.342],[-2.696,-4.536]],
  groundNapM: 1.183,
  parts: [
  {
    vertices: [
      [3.447,-7.524,-0.55],
      [-0.673,-8.25,-0.55],
      [-3.45,7.508,-0.55],
      [0.67,8.235,-0.55],
      [2.155,-0.188,-0.55],
      [-1.841,-1.617,-0.55],
      [0.67,8.235,10.09],
      [-3.45,7.508,10.145],
      [-1.841,-1.617,7.585],
      [-1.841,-1.617,10.058],
      [-1.076,-0.976,7.594],
      [-1.076,-0.976,10.051],
      [2.155,-0.188,7.599],
      [2.155,-0.188,10.009],
      [-0.673,-8.25,7.473],
      [3.447,-7.524,7.475],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,6],
      [6,3,2],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [9,8,10],
      [10,11,9],
      [13,10,12],
      [10,13,11],
      [3,6,12],
      [12,4,3],
      [13,12,6],
      [14,5,1],
      [5,14,8],
      [14,1,0],
      [0,15,14],
      [4,12,15],
      [15,0,4],
      [7,9,11],
      [13,6,11],
      [7,11,6],
      [8,14,15],
      [12,10,15],
      [8,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.672,-8.242],[3.448,-7.516]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.45,0.72],[4.64,6.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.44,
    sill: false,
    ledge: 3.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-30-amsterdam",
  name: "Scheepstimmermanstraat 30",
  description: "De gevel aan de waterzijde is circa 4,18 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001498/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
