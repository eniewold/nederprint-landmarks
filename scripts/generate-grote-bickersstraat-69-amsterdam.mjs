// Grote Bickersstraat 69 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176041",
  origin: [121085.28,488735.61],
  groundHeight: 44.577,
  groundSamplePoints: [[8.503,-0.868],[8.618,0.257],[8.387,-1.993],[9.547,-0.975]],
  groundNapM: 1.587,
  parts: [
  {
    vertices: [
      [6.929,-2.978,-0.55],
      [-7.404,-1.489,-0.55],
      [-6.963,2.976,-0.55],
      [7.39,1.522,-0.55],
      [6.327,1.63,-0.55],
      [5.933,-2.874,-0.55],
      [-4.312,-1.81,-0.55],
      [-2.841,2.558,-0.55],
      [7.39,1.522,12.508],
      [6.327,1.63,14.665],
      [-2.841,2.558,11.861],
      [-6.963,2.976,12.029],
      [-2.841,2.558,14.637],
      [6.929,-2.978,12.655],
      [-7.404,-1.489,12.249],
      [5.933,-2.874,14.674],
      [-4.312,-1.81,14.641],
      [-4.312,-1.81,12.123],
      [-2.62,-0.487,11.986],
      [-2.62,-0.487,14.644],
      [-3.883,-0.364,14.64],
      [-3.883,-0.364,12.038],
    ],
    faces: [
      [5,3,0],
      [2,6,1],
      [6,2,7],
      [3,5,4],
      [6,7,5],
      [4,5,7],
      [4,9,8],
      [8,3,4],
      [2,11,10],
      [10,7,2],
      [10,12,9],
      [4,7,10],
      [10,9,4],
      [3,8,0],
      [13,0,8],
      [11,2,1],
      [1,14,11],
      [13,5,0],
      [5,13,15],
      [17,6,5],
      [17,15,16],
      [15,17,5],
      [12,10,18],
      [18,19,12],
      [17,1,6],
      [1,17,14],
      [20,21,17],
      [17,16,20],
      [21,20,19],
      [19,18,21],
      [8,9,15],
      [15,13,8],
      [14,17,21],
      [10,11,21],
      [21,18,10],
      [14,21,11],
      [9,12,19],
      [16,15,19],
      [19,20,16],
      [9,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.929,-2.98],[7.39,1.52]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.57,0.65],[7.58,9.75,0.65],[10.76,12.93,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.57,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-69-amsterdam",
  name: "Grote Bickersstraat 69 (Amsterdam)",
  description: "Grote Bickersstraat 69 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00153/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
