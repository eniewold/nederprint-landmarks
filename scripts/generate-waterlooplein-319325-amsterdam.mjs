// Waterlooplein 319–325 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182356",
  origin: [121978.29,486674.65],
  groundHeight: 44.027,
  groundSamplePoints: [[-4.129,2.819],[-3.316,3.923],[-4.941,1.715],[-4.974,3.442]],
  groundNapM: 1.037,
  parts: [
  {
    vertices: [
      [-1.415,4.214,-0.55],
      [4.658,0.15,-0.55],
      [1.43,-4.236,-0.55],
      [-4.666,-0.202,-0.55],
      [4.658,0.15,16.955],
      [-1.415,4.214,16.78],
      [1.43,-4.236,17.001],
      [-4.666,-0.202,16.827],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.416,4.226],[-4.667,-0.189]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.64,3.8,0.592],[5.03,7.19,0.58],[7.92,10.08,0.58],[10.86,13.02,0.58],[14.24,16.4,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.76,
    sill: true,
    ledge: 4.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "waterlooplein-319325-amsterdam",
  name: "Waterlooplein 319–325 (Amsterdam)",
  description: "Waterlooplein 319–325 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01085/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004822?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
