// Wijde Kerksteeg 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177726",
  origin: [121631.2,487508.88],
  groundHeight: 44.714,
  groundSamplePoints: [[-1.314,-4.742],[-0.583,-4.915],[-2.046,-4.569],[-1.556,-5.764]],
  groundNapM: 1.724,
  parts: [
  {
    vertices: [
      [0.46,-3.771,-0.55],
      [-2.467,-3.079,-0.55],
      [-0.302,4.101,-0.55],
      [2.419,2.727,-0.55],
      [0.592,-3.336,-0.55],
      [-2.215,-2.243,-0.55],
      [-2.215,-2.243,11.622],
      [-2.215,-2.243,4.701],
      [0.592,-3.336,4.142],
      [0.592,-3.336,11.494],
      [2.419,2.727,11.803],
      [-0.302,4.101,11.945],
      [-2.467,-3.079,3.358],
      [0.46,-3.771,3.442],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,10],
      [10,3,2],
      [12,5,1],
      [5,12,7],
      [12,1,0],
      [0,13,12],
      [4,8,13],
      [13,0,4],
      [6,9,10],
      [10,11,6],
      [13,8,7],
      [7,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.467,-3.082],[0.46,-3.775]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.51,0.72]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.15,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wijde-kerksteeg-5-amsterdam",
  name: "Wijde Kerksteeg 5 (Amsterdam)",
  description: "Wijde Kerksteeg 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02787/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004874?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
