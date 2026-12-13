// Kerkstraat 269 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179291",
  origin: [121386.88,486216.34],
  groundHeight: 44.832,
  groundSamplePoints: [[-1.259,-6.201],[-0.228,-6.424],[-2.29,-5.978],[-1.481,-7.227]],
  groundNapM: 1.842,
  parts: [
  {
    vertices: [
      [-3.036,-4.422,-0.55],
      [-0.618,6.264,-0.55],
      [1.478,5.791,-0.55],
      [0.972,3.548,-0.55],
      [2.991,3.091,-0.55],
      [1.089,-5.314,-0.55],
      [-1.061,4.307,-0.55],
      [1.147,4.325,-0.55],
      [1.817,-2.095,-0.55],
      [-2.304,-1.186,-0.55],
      [1.147,4.325,5.397],
      [1.478,5.791,5.422],
      [0.972,3.548,6.433],
      [1.147,4.325,5.55],
      [-1.061,4.307,5.406],
      [-1.061,4.307,6.189],
      [-0.618,6.264,5.439],
      [2.991,3.091,6.356],
      [1.817,-2.095,12.25],
      [-2.304,-1.186,12.432],
      [-3.036,-4.422,8.276],
      [1.089,-5.314,8.117],
    ],
    faces: [
      [1,2,7],
      [3,4,8],
      [9,5,0],
      [3,6,7],
      [6,1,7],
      [5,9,8],
      [6,3,9],
      [8,9,3],
      [2,11,10],
      [10,7,2],
      [10,13,12],
      [3,7,10],
      [10,12,3],
      [14,15,13],
      [13,10,14],
      [14,1,6],
      [1,14,16],
      [3,12,17],
      [17,4,3],
      [4,17,8],
      [18,8,17],
      [1,16,11],
      [11,2,1],
      [20,9,0],
      [9,20,19],
      [14,6,9],
      [14,19,15],
      [19,14,9],
      [21,0,5],
      [0,21,20],
      [8,18,21],
      [21,5,8],
      [14,10,16],
      [11,16,10],
      [13,15,12],
      [18,17,12],
      [19,12,15],
      [19,18,12],
      [21,18,19],
      [19,20,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.036,-4.435],[1.089,-5.327]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.67,0.72],[5.75,8.12,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.76,
    sill: true,
    ledge: 5.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-269-amsterdam",
  name: "Kerkstraat 269 (Amsterdam)",
  description: "Kerkstraat 269 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01236/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
