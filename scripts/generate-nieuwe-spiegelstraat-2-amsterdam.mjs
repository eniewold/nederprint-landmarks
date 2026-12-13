// Nieuwe Spiegelstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176170",
  origin: [121138.25,486478.67],
  groundHeight: 43.996,
  groundSamplePoints: [[6.357,-2.515],[8.015,0.423],[4.699,-5.453],[7.271,-3.031]],
  groundNapM: 1.006,
  parts: [
  {
    vertices: [
      [1.653,7.549,-0.55],
      [8.498,4.03,-0.55],
      [1.867,-7.723,-0.55],
      [-7.798,-2.376,-0.55],
      [-6.222,-0.769,-0.55],
      [8.498,4.03,9.501],
      [1.653,7.549,9.471],
      [1.867,-7.723,9.527],
      [-6.222,-0.769,9.481],
      [-7.798,-2.376,9.483],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,0,2],
      [0,6,1],
      [5,1,6],
      [1,5,2],
      [7,2,5],
      [6,0,4],
      [4,8,6],
      [9,3,2],
      [2,7,9],
      [8,4,3],
      [3,9,8],
      [5,6,7],
      [9,7,8],
      [8,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.865,-7.728],[8.497,4.025]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.25,3.09,0.553],[4.52,6.26,0.553],[7.37,9.1,0.553]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.46,
    sill: true,
    ledge: 3.89,
  },
  {
    line: [[1.655,7.547],[-7.724,-2.445]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.36,0.56],[4.44,6.17,0.56],[7.07,8.8,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-spiegelstraat-2-amsterdam",
  name: "Nieuwe Spiegelstraat 2 (Amsterdam)",
  description: "Nieuwe Spiegelstraat 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00412/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
