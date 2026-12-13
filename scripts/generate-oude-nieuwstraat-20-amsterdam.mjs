// Oude Nieuwstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175128",
  origin: [121280.97,487728.26],
  groundHeight: 43.626,
  groundSamplePoints: [[4.046,-3.707],[4.614,-3.003],[3.479,-4.412],[4.864,-4.366]],
  groundNapM: 0.636,
  parts: [
  {
    vertices: [
      [4.131,-1.467,-0.55],
      [1.862,-4.285,-0.55],
      [-3.448,0.694,-0.55],
      [-2.5,1.918,-0.55],
      [-3.748,3.089,-0.55],
      [-2.598,4.574,-0.55],
      [4.131,-1.467,10.791],
      [1.862,-4.285,10.805],
      [-3.748,3.089,10.765],
      [-2.5,1.918,10.771],
      [-2.598,4.574,10.757],
      [-3.448,0.694,10.778],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,6,1],
      [7,1,6],
      [8,4,3],
      [3,9,8],
      [10,5,4],
      [4,8,10],
      [5,10,0],
      [6,0,10],
      [9,3,2],
      [2,11,9],
      [11,2,1],
      [1,7,11],
      [10,8,9],
      [7,6,9],
      [9,11,7],
      [10,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.86,-4.27],[4.13,-1.451]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,7.1,0.58],[8.0,10.11,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.75,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-nieuwstraat-20-amsterdam",
  name: "Oude Nieuwstraat 20 (Amsterdam)",
  description: "Oude Nieuwstraat 20 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004765?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
