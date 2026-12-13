// Plantage Westermanlaan 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181042",
  origin: [122670.56,486502.02],
  groundHeight: 43.237,
  groundSamplePoints: [[-5.868,3.36],[-5.228,4.477],[-6.508,2.243],[-6.779,3.882]],
  groundNapM: 0.247,
  parts: [
  {
    vertices: [
      [-5.98,0.453,-0.55],
      [-3.419,4.921,-0.55],
      [5.978,-0.461,-0.55],
      [3.429,-4.936,-0.55],
      [-0.985,-2.408,-0.55],
      [1.55,2.075,-0.55],
      [-5.98,0.453,9.88],
      [-0.985,-2.408,15.659],
      [3.429,-4.936,10.672],
      [-3.419,4.921,9.937],
      [5.978,-0.461,10.684],
      [1.55,2.075,15.688],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [6,1,0],
      [1,6,9],
      [2,10,8],
      [8,3,2],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.431,-4.934],[5.98,-0.46]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.07,0.56],[5.15,7.38,0.56],[8.28,10.51,0.56]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.15,
    sill: true,
    ledge: 4.59,
  },
  {
    line: [[-3.417,4.923],[-5.977,0.455]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.76,0.56],[4.84,6.84,0.56],[7.74,9.75,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-westermanlaan-11-amsterdam",
  name: "Plantage Westermanlaan 11 (Amsterdam)",
  description: "Plantage Westermanlaan 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01586/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004542?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
