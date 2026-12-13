// Tuinstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173384",
  origin: [120804.0,487877.89],
  groundHeight: 43.557,
  groundSamplePoints: [[1.708,-5.731],[2.884,-5.334],[0.533,-6.129],[2.044,-6.726]],
  groundNapM: 0.567,
  parts: [
  {
    vertices: [
      [3.629,-3.651,-0.55],
      [-1.073,-5.239,-0.55],
      [-3.575,2.622,-0.55],
      [-1.051,3.426,-0.55],
      [-1.659,5.34,-0.55],
      [0.546,6.041,-0.55],
      [-1.179,3.386,-0.55],
      [1.488,-4.374,-0.55],
      [-1.051,3.426,13.158],
      [-1.179,3.386,13.422],
      [-1.659,5.34,13.033],
      [0.546,6.041,8.498],
      [3.629,-3.651,9.135],
      [-3.575,2.622,8.828],
      [-1.073,-5.239,8.626],
      [1.488,-4.374,13.564],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [7,6,3],
      [0,3,5],
      [1,6,7],
      [6,9,8],
      [8,3,6],
      [10,4,3],
      [3,8,10],
      [4,10,11],
      [11,5,4],
      [5,11,0],
      [12,0,11],
      [2,13,6],
      [9,6,13],
      [14,1,7],
      [7,15,14],
      [14,2,1],
      [2,14,13],
      [12,7,0],
      [7,12,15],
      [13,14,15],
      [15,9,13],
      [8,9,15],
      [11,10,8],
      [15,12,8],
      [11,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.075,-5.247],[3.627,-3.658]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.64,0.54],[4.72,6.65,0.54],[7.55,9.47,0.54]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.11,
    sill: true,
    ledge: 4.16,
    top: {"center":2.48,"width":3.88,"peak":13.15,"eave":9.96,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-20-amsterdam",
  name: "Tuinstraat 20 (Amsterdam)",
  description: "Tuinstraat 20 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00917/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
