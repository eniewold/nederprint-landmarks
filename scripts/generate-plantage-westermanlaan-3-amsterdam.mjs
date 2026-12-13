// Plantage Westermanlaan 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180969",
  origin: [122658.18,486480.39],
  groundHeight: 43.328,
  groundSamplePoints: [[5.878,-3.361],[6.508,-2.25],[5.248,-4.471],[6.792,-3.878]],
  groundNapM: 0.338,
  parts: [
  {
    vertices: [
      [-5.976,0.479,-0.55],
      [-3.441,4.904,-0.55],
      [5.962,-0.475,-0.55],
      [3.442,-4.918,-0.55],
      [1.503,2.075,-0.55],
      [-1.054,-2.342,-0.55],
      [-3.441,4.904,9.696],
      [-5.976,0.479,9.685],
      [-1.054,-2.342,15.418],
      [1.503,2.075,15.452],
      [3.442,-4.918,10.43],
      [5.962,-0.475,10.508],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [7,1,0],
      [1,7,6],
      [7,0,5],
      [5,8,7],
      [1,6,4],
      [9,4,6],
      [10,5,3],
      [5,10,8],
      [2,11,10],
      [10,3,2],
      [4,9,11],
      [11,2,4],
      [7,8,6],
      [9,6,8],
      [8,10,9],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.444,-4.916],[5.964,-0.473]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.98,0.555],[5.06,7.22,0.555],[8.12,10.28,0.555]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.92,
    sill: true,
    ledge: 4.5,
  },
  {
    line: [[-3.439,4.905],[-5.974,0.48]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.67,0.554],[4.75,6.7,0.554],[7.6,9.54,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-westermanlaan-3-amsterdam",
  name: "Plantage Westermanlaan 3 (Amsterdam)",
  description: "Plantage Westermanlaan 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01582/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004542?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
