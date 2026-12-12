// Pand bij Dijksgracht (181069) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181069",
  origin: [122990.41,487580.26],
  groundHeight: 44.38,
  groundSamplePoints: [[3.093,11.993],[-10.973,15.62],[17.16,8.366],[3.355,13.01]],
  groundNapM: 1.39,
  parts: [
  {
    vertices: [
      [30.711,3.488,-0.55],
      [30.483,2.596,-0.55],
      [30.661,2.55,-0.55],
      [25.381,-17.929,-0.55],
      [-30.885,-3.421,-0.55],
      [-25.376,17.949,-0.55],
      [30.711,3.488,5.104],
      [-25.376,17.949,5.086],
      [25.381,-17.929,5.154],
      [30.661,2.55,5.106],
      [30.483,2.596,5.106],
      [-30.885,-3.421,5.136],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [5,7,0],
      [6,0,7],
      [2,9,3],
      [8,3,9],
      [1,10,9],
      [9,2,1],
      [7,5,4],
      [4,11,7],
      [11,4,3],
      [3,8,11],
      [0,6,1],
      [10,1,6],
      [8,9,10],
      [7,11,10],
      [10,6,7],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[30.889,3.432],[-25.377,17.94]],
    margin: 0.24,
    bays: 20,
    entrance: 10,
    storeys: [[0.53,2.25,0.72],[3.31,4.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.05,
    sill: false,
    ledge: 2.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-dijksgracht-181069-amsterdam",
  name: "Pand bij Dijksgracht (181069)",
  description: "De gevel aan de waterzijde is circa 58,11 m breed met een uitstekende daklijst. Het model heeft 20 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001982/pano_0000_000544/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
