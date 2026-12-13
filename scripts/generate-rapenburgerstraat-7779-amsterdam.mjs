// Rapenburgerstraat 77–79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181115",
  origin: [122378.86,486909.6],
  groundHeight: 45.412,
  groundSamplePoints: [[-4.003,6.218],[-1.378,7.915],[-6.628,4.52],[-4.573,7.099]],
  groundNapM: 2.422,
  parts: [
  {
    vertices: [
      [-8.52,1.674,-0.55],
      [1.98,8.466,-0.55],
      [8.52,-1.731,-0.55],
      [-2.008,-8.48,-0.55],
      [-7.967,0.814,-0.55],
      [3.983,5.342,-0.55],
      [-8.52,1.674,14.55],
      [-7.967,0.814,15.984],
      [-6.459,1.537,21.243],
      [-6.459,1.537,16.275],
      [-7.967,0.814,21.375],
      [8.52,-1.731,14.47],
      [3.983,5.342,19.703],
      [-2.008,-8.48,14.501],
      [1.98,8.466,14.505],
      [-5.825,-0.974,19.716],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [6,0,4],
      [4,7,6],
      [7,10,9],
      [8,9,10],
      [5,12,11],
      [11,2,5],
      [13,4,3],
      [7,13,10],
      [4,13,7],
      [0,6,14],
      [14,1,0],
      [11,3,2],
      [3,11,13],
      [1,14,5],
      [12,5,14],
      [8,15,9],
      [6,7,9],
      [12,14,15],
      [9,15,14],
      [6,9,14],
      [11,12,15],
      [15,8,10],
      [13,11,15],
      [15,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.98,8.479],[-8.52,1.689]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.88,0.677],[4.07,5.93,0.65],[6.94,8.81,0.65],[9.82,11.68,0.65],[12.69,14.56,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 15.2,
    sill: false,
    ledge: 3.4,
  },
  {
    line: [[-2.008,-8.467],[8.519,-1.718]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.79,0.677],[3.98,5.76,0.65],[6.77,8.55,0.65],[9.56,11.34,0.65],[12.35,14.13,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburgerstraat-7779-amsterdam",
  name: "Rapenburgerstraat 77–79 (Amsterdam)",
  description: "Rapenburgerstraat 77–79 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_00766/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004617?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
