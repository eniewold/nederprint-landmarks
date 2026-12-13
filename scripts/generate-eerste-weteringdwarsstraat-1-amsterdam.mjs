// Eerste Weteringdwarsstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177366",
  origin: [120983.34,486140.36],
  groundHeight: 43.67,
  groundSamplePoints: [[-0.534,-3.422],[-2.124,-3.062],[1.055,-3.783],[-0.767,-4.446]],
  groundNapM: 0.68,
  parts: [
  {
    vertices: [
      [-3.416,-1.39,-0.55],
      [-2.266,3.558,-0.55],
      [3.669,0.289,-0.55],
      [2.944,-2.834,-0.55],
      [-2.907,-1.505,-0.55],
      [-2.986,0.456,-0.55],
      [3.357,-1.056,-0.55],
      [-3.416,-1.39,14.614],
      [-2.907,-1.505,10.52],
      [-2.907,-1.505,14.296],
      [3.669,0.289,12.56],
      [-2.266,3.558,10.279],
      [3.357,-1.056,14.32],
      [2.944,-2.834,10.637],
      [-2.986,0.456,14.364],
      [-2.986,0.456,14.335],
      [-2.252,0.062,13.903],
      [-2.252,0.062,14.606],
      [-2.958,0.441,14.346],
      [-2.169,0.261,14.334],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [4,6,3],
      [6,4,5],
      [6,5,2],
      [8,0,4],
      [8,9,7],
      [0,8,7],
      [1,11,2],
      [10,2,11],
      [2,10,6],
      [12,6,10],
      [6,12,13],
      [13,3,6],
      [15,5,0],
      [15,7,14],
      [7,15,0],
      [11,1,5],
      [5,15,11],
      [16,17,18],
      [14,18,15],
      [16,19,17],
      [8,16,9],
      [8,4,3],
      [3,13,8],
      [15,18,19],
      [10,11,19],
      [19,12,10],
      [17,19,18],
      [15,19,11],
      [14,7,18],
      [16,18,7],
      [9,16,7],
      [16,13,12],
      [12,19,16],
      [13,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.415,-1.384],[2.944,-2.828]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.667],[3.91,5.6,0.65],[6.61,8.29,0.65],[9.3,10.99,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.63,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-1-amsterdam",
  name: "Eerste Weteringdwarsstraat 1 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00379/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
