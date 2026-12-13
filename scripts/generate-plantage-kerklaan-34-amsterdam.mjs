// Plantage Kerklaan 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181244",
  origin: [122620.18,486576.18],
  groundHeight: 43.618,
  groundSamplePoints: [[-7.161,4.327],[-6.535,5.41],[-7.786,3.243],[-8.07,4.852]],
  groundNapM: 0.628,
  parts: [
  {
    vertices: [
      [-4.743,5.817,-0.55],
      [5.52,-0.093,-0.55],
      [4.27,-2.262,-0.55],
      [7.579,-4.168,-0.55],
      [6.331,-6.334,-0.55],
      [-7.244,1.483,-0.55],
      [4.119,-5.061,-0.55],
      [5.742,-3.11,-0.55],
      [5.52,-0.093,17.397],
      [-4.743,5.817,18.109],
      [4.27,-2.262,17.387],
      [-7.244,1.483,18.089],
      [5.742,-3.11,17.285],
      [5.742,-3.11,14.742],
      [6.331,-6.334,14.694],
      [7.579,-4.168,14.797],
      [4.119,-5.061,14.627],
      [4.119,-5.061,17.301],
    ],
    faces: [
      [2,6,5],
      [2,0,1],
      [7,3,4],
      [0,2,5],
      [6,7,4],
      [7,6,2],
      [0,9,8],
      [8,1,0],
      [1,8,10],
      [10,2,1],
      [11,0,5],
      [0,11,9],
      [2,10,13],
      [13,7,2],
      [12,13,10],
      [3,15,14],
      [14,4,3],
      [16,5,6],
      [16,17,11],
      [5,16,11],
      [7,13,3],
      [15,3,13],
      [16,6,4],
      [4,14,16],
      [13,12,17],
      [17,16,13],
      [9,11,10],
      [10,8,9],
      [17,12,10],
      [17,10,11],
      [14,15,13],
      [13,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.741,5.819],[-7.242,1.485]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.0,0.544],[5.08,7.49,0.544],[8.39,10.79,0.544],[11.69,14.09,0.544],[14.99,17.4,0.544]],
    depth: 0.41,
    arch: 0.35,
    crown: 18.04,
    sill: true,
    ledge: 4.52,
  },
  {
    line: [[7.581,-4.166],[4.272,-2.26]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.07,0.72],[5.15,7.53,0.58],[8.43,10.81,0.58],[11.71,14.09,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-kerklaan-34-amsterdam",
  name: "Plantage Kerklaan 34 (Amsterdam)",
  description: "Plantage Kerklaan 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01539/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004537?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
