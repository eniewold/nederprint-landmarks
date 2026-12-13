// Nieuwezijds Voorburgwal 129 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175575",
  origin: [121235.93,487475.71],
  groundHeight: 44.379,
  groundSamplePoints: [[-1.524,4.173],[0.495,4.917],[-3.544,3.43],[-1.887,5.159]],
  groundNapM: 1.389,
  parts: [
  {
    vertices: [
      [-5.095,1.406,-0.55],
      [2.982,4.379,-0.55],
      [5.085,-1.465,-0.55],
      [-3.007,-4.374,-0.55],
      [4.727,-0.47,-0.55],
      [-3.426,-3.214,-0.55],
      [2.982,4.379,8.715],
      [-5.095,1.406,8.736],
      [-3.426,-3.214,8.705],
      [-3.007,-4.374,7.189],
      [4.727,-0.47,8.682],
      [5.085,-1.465,7.382],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [9,5,3],
      [5,9,8],
      [1,6,10],
      [10,4,1],
      [9,3,2],
      [2,11,9],
      [4,10,11],
      [11,2,4],
      [7,8,6],
      [10,6,8],
      [9,10,8],
      [10,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.981,4.393],[-5.097,1.42]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.68,0.513],[3.87,5.45,0.513],[6.46,8.04,0.513]],
    depth: 0.41,
    arch: 0,
    crown: 8.68,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-voorburgwal-129-amsterdam",
  name: "Nieuwezijds Voorburgwal 129 (Amsterdam)",
  description: "Nieuwezijds Voorburgwal 129 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02457/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
