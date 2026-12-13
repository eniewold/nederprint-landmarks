// Haarlemmerstraat 54 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171144",
  origin: [121320.65,488155.85],
  groundHeight: 45.434,
  groundSamplePoints: [[-3.385,-7.63],[-2.286,-8.105],[-4.484,-7.154],[-3.802,-8.593]],
  groundNapM: 2.444,
  parts: [
  {
    vertices: [
      [0.655,7.329,-0.55],
      [5.051,5.421,-0.55],
      [-0.649,-7.348,-0.55],
      [-5.046,-5.447,-0.55],
      [-1.334,2.871,-0.55],
      [3.706,6.005,-0.55],
      [-2.779,-6.427,-0.55],
      [3.706,6.005,12.995],
      [0.655,7.329,7.361],
      [1.487,2.144,13.735],
      [1.487,2.144,11.996],
      [0.966,2.278,11.093],
      [0.966,2.278,14.624],
      [-0.649,-7.348,10.479],
      [5.051,5.421,10.54],
      [-2.779,-6.427,14.367],
      [-5.046,-5.447,10.199],
      [-1.334,2.871,7.105],
      [-1.334,2.871,10.653],
      [2.033,2.108,12.876],
    ],
    faces: [
      [4,0,5],
      [4,1,2],
      [6,3,4],
      [1,4,5],
      [2,6,4],
      [0,8,5],
      [7,5,8],
      [11,12,10],
      [9,10,12],
      [1,14,13],
      [13,2,1],
      [5,7,14],
      [14,1,5],
      [13,6,2],
      [6,13,15],
      [16,3,6],
      [6,15,16],
      [17,18,11],
      [12,11,18],
      [17,0,4],
      [0,17,8],
      [17,4,3],
      [17,16,18],
      [16,17,3],
      [9,19,10],
      [16,12,18],
      [12,16,15],
      [10,19,7],
      [11,8,17],
      [7,11,10],
      [8,11,7],
      [14,7,19],
      [15,13,19],
      [9,12,15],
      [14,19,13],
      [19,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.048,-5.44],[-0.651,-7.341]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.13,0.519],[5.21,7.5,0.519],[8.4,10.69,0.519]],
    depth: 0.41,
    arch: 0,
    crown: 11.33,
    sill: true,
    ledge: 4.65,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerstraat-54-amsterdam",
  name: "Haarlemmerstraat 54 (Amsterdam)",
  description: "Haarlemmerstraat 54 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02185/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003783?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
