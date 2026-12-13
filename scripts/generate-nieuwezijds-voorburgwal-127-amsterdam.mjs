// Nieuwezijds Voorburgwal 127 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175576",
  origin: [121241.98,487477.92],
  groundHeight: 44.361,
  groundSamplePoints: [[-1.519,4.192],[-2.527,3.821],[-0.511,4.562],[-1.882,5.177]],
  groundNapM: 1.371,
  parts: [
  {
    vertices: [
      [-3.068,2.17,-0.55],
      [0.965,3.652,-0.55],
      [3.077,-2.22,-0.55],
      [-0.965,-3.675,-0.55],
      [2.749,-1.307,-0.55],
      [1.777,-2.688,-0.55],
      [-1.332,-2.655,-0.55],
      [-3.068,2.17,8.738],
      [-1.332,-2.655,8.705],
      [0.965,3.652,8.829],
      [-0.965,-3.675,7.439],
      [2.749,-1.307,26.63],
      [2.749,-1.307,8.795],
      [1.614,-1.682,8.77],
      [1.614,-1.682,26.304],
      [3.077,-2.22,26.609],
      [1.777,-2.688,7.589],
      [1.777,-2.688,26.232],
    ],
    faces: [
      [6,0,1],
      [5,4,2],
      [6,5,3],
      [4,6,1],
      [5,6,4],
      [8,0,6],
      [0,8,7],
      [0,7,1],
      [9,1,7],
      [10,6,3],
      [6,10,8],
      [13,14,12],
      [11,12,14],
      [12,11,15],
      [2,4,12],
      [12,15,2],
      [17,13,16],
      [13,17,14],
      [16,5,2],
      [16,15,17],
      [15,16,2],
      [1,9,12],
      [12,4,1],
      [10,3,5],
      [5,16,10],
      [11,14,15],
      [17,15,14],
      [8,13,7],
      [9,7,13],
      [12,9,13],
      [10,16,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.963,3.666],[-3.069,2.183]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.65,0.72],[5.73,8.08,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.72,
    sill: true,
    ledge: 5.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-voorburgwal-127-amsterdam",
  name: "Nieuwezijds Voorburgwal 127 (Amsterdam)",
  description: "Nieuwezijds Voorburgwal 127 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02457/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
