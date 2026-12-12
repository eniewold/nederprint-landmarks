// Geldersekade 118 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170933",
  origin: [121853.12,487393.25],
  groundHeight: 44.648,
  groundSamplePoints: [[5.861,-2.674],[6.139,-1.709],[5.584,-3.639],[6.871,-2.964]],
  groundNapM: 1.658,
  parts: [
  {
    vertices: [
      [-5.187,0.365,-0.55],
      [-3.825,4.238,-0.55],
      [5.119,-0.367,-0.55],
      [4.01,-4.228,-0.55],
      [-3.825,4.238,9.307],
      [-5.187,0.365,9.299],
      [5.119,-0.367,9.264],
      [4.01,-4.228,9.255],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.009,-4.231],[5.119,-0.371]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.27,0.72],[4.35,6.01,0.58],[6.91,8.58,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.22,
    sill: true,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-118-amsterdam",
  name: "Geldersekade 118",
  description: "De gevel aan de waterzijde is circa 4,02 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00516/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
