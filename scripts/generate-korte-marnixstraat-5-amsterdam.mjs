// Korte Marnixstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176966",
  origin: [120677.78,488599.15],
  groundHeight: 44.561,
  groundSamplePoints: [[-4.625,3.534],[-4.086,4.836],[-5.165,2.232],[-5.595,3.936]],
  groundNapM: 1.571,
  parts: [
  {
    vertices: [
      [-4.455,0.417,-0.55],
      [-2.298,5.626,-0.55],
      [5.077,-1.312,-0.55],
      [1.518,-5.09,-0.55],
      [-2.298,5.626,16.718],
      [-4.455,0.417,16.818],
      [5.077,-1.312,16.571],
      [1.518,-5.09,16.698],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.299,5.622],[-4.457,0.413]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.66,0.605],[4.74,6.9,0.58],[7.8,9.95,0.58],[10.85,13.0,0.58],[13.9,16.05,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.69,
    sill: true,
    ledge: 4.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixstraat-5-amsterdam",
  name: "Korte Marnixstraat 5 (Amsterdam)",
  description: "Korte Marnixstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02025/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004082?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
