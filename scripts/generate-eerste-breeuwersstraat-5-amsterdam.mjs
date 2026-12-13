// Eerste Breeuwersstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173331",
  origin: [120825.03,488833.99],
  groundHeight: 44.321,
  groundSamplePoints: [[0.358,4.84],[1.704,4.74],[-0.988,4.94],[0.436,5.887]],
  groundNapM: 1.331,
  parts: [
  {
    vertices: [
      [-2.432,3.696,-0.55],
      [2.95,3.296,-0.55],
      [2.432,-3.684,-0.55],
      [-2.95,-3.286,-0.55],
      [2.95,3.296,14.416],
      [-2.432,3.696,14.4],
      [2.432,-3.684,14.716],
      [-2.95,-3.286,14.7],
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
    line: [[2.95,3.294],[-2.433,3.693]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.97,0.584],[5.05,7.35,0.58],[8.25,10.55,0.58],[11.45,13.75,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.39,
    sill: true,
    ledge: 4.49,
    top: {"center":2.7,"width":4.32,"peak":16.78,"eave":14.24,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-breeuwersstraat-5-amsterdam",
  name: "Eerste Breeuwersstraat 5 (Amsterdam)",
  description: "Eerste Breeuwersstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01014/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002534?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
