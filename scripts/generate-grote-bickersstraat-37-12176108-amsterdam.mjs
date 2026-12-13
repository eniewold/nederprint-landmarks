// Grote Bickersstraat 37 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176108",
  origin: [121079.53,488660.34],
  groundHeight: 44.498,
  groundSamplePoints: [[7.667,-0.513],[7.514,-1.906],[7.819,0.879],[8.71,-0.628]],
  groundNapM: 1.508,
  parts: [
  {
    vertices: [
      [6.02,-3.149,-0.55],
      [-7.845,-1.981,-0.55],
      [-7.712,0.661,-0.55],
      [-4.746,0.428,-0.55],
      [-4.512,3.392,-0.55],
      [-3.341,3.24,-0.55],
      [6.63,2.421,-0.55],
      [0.898,-2.717,-0.55],
      [1.284,2.861,-0.55],
      [6.63,2.421,6.616],
      [1.284,2.861,3.671],
      [1.284,2.861,6.577],
      [0.898,-2.717,3.67],
      [0.898,-2.717,6.692],
      [-4.512,3.392,3.555],
      [-4.746,0.428,3.554],
      [-7.712,0.661,3.494],
      [-3.341,3.24,3.579],
      [-7.845,-1.981,3.495],
      [6.02,-3.149,6.73],
    ],
    faces: [
      [8,0,7],
      [3,1,2],
      [3,4,5],
      [0,8,6],
      [1,3,7],
      [8,3,5],
      [8,7,3],
      [10,11,9],
      [6,8,10],
      [10,9,6],
      [11,10,12],
      [12,13,11],
      [15,4,3],
      [4,15,14],
      [2,16,3],
      [15,3,16],
      [4,14,5],
      [17,5,14],
      [18,1,7],
      [7,12,18],
      [16,2,1],
      [1,18,16],
      [12,7,0],
      [12,19,13],
      [19,12,0],
      [6,9,0],
      [19,0,9],
      [5,17,8],
      [10,8,17],
      [11,13,19],
      [19,9,11],
      [18,12,15],
      [15,16,18],
      [17,14,15],
      [10,15,12],
      [10,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.019,-3.151],[6.63,2.419]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.602],[4.21,5.96,0.602]],
    depth: 0.41,
    arch: 0,
    crown: 6.6,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-37-12176108-amsterdam",
  name: "Grote Bickersstraat 37 (Amsterdam)",
  description: "Grote Bickersstraat 37 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003622/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
