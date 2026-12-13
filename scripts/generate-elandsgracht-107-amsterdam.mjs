// Elandsgracht 107 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174153",
  origin: [120383.03,486891.56],
  groundHeight: 44.195,
  groundSamplePoints: [[-4.042,8.535],[-5.524,7.788],[-2.56,9.282],[-4.515,9.472]],
  groundNapM: 1.205,
  parts: [
  {
    vertices: [
      [-6.397,5.83,-0.55],
      [-0.469,8.819,-0.55],
      [6.426,-5.904,-0.55],
      [0.443,-8.777,-0.55],
      [-1.805,-3.976,-0.55],
      [4.138,-1.018,-0.55],
      [2.211,-7.927,-0.55],
      [-6.397,5.83,11.513],
      [-1.805,-3.976,8.874],
      [-1.805,-3.976,11.613],
      [0.033,-3.062,10.649],
      [0.033,-3.062,11.563],
      [2.211,-7.927,10.698],
      [6.426,-5.904,10.832],
      [0.443,-8.777,9.001],
      [-0.469,8.819,11.351],
      [4.138,-1.018,10.78],
      [4.138,-1.018,11.452],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [8,0,4],
      [8,9,7],
      [0,8,7],
      [9,8,10],
      [10,11,9],
      [12,6,2],
      [2,13,12],
      [8,4,3],
      [3,14,8],
      [0,7,15],
      [15,1,0],
      [14,3,6],
      [6,12,14],
      [11,10,16],
      [16,17,11],
      [1,15,16],
      [16,5,1],
      [17,16,15],
      [5,16,2],
      [13,2,16],
      [10,8,12],
      [14,12,8],
      [9,11,7],
      [15,7,11],
      [17,15,11],
      [10,12,13],
      [13,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.47,8.824],[-6.398,5.835]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.14,0.51],[5.22,7.51,0.51],[8.41,10.7,0.51]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.34,
    sill: true,
    ledge: 4.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-107-amsterdam",
  name: "Elandsgracht 107 (Amsterdam)",
  description: "Elandsgracht 107 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00193/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
