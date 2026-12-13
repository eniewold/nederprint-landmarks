// Tweede Tuindwarsstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172674",
  origin: [120575.85,487826.99],
  groundHeight: 43.618,
  groundSamplePoints: [[-7.226,-2.568],[-7.665,-1.329],[-6.787,-3.808],[-8.216,-2.919]],
  groundNapM: 0.628,
  parts: [
  {
    vertices: [
      [-5.389,-1.544,-0.55],
      [-6.076,-1.774,-0.55],
      [-6.827,0.351,-0.55],
      [5.196,4.605,-0.55],
      [6.739,-0.43,-0.55],
      [-4.502,-4.407,-0.55],
      [5.923,2.231,-0.55],
      [-6.076,-1.774,11.849],
      [-5.389,-1.544,11.844],
      [-6.827,0.351,8.17],
      [5.196,4.605,7.7],
      [-4.502,-4.407,7.002],
      [6.739,-0.43,7.257],
      [5.923,2.231,11.753],
    ],
    faces: [
      [0,4,5],
      [0,1,2],
      [0,3,6],
      [4,0,6],
      [3,0,2],
      [8,1,0],
      [1,8,7],
      [9,2,1],
      [1,7,9],
      [2,9,10],
      [10,3,2],
      [11,5,4],
      [4,12,11],
      [11,0,5],
      [0,11,8],
      [3,10,6],
      [13,6,10],
      [6,13,12],
      [12,4,6],
      [7,8,9],
      [10,9,8],
      [13,10,8],
      [11,13,8],
      [13,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.735,-0.418],[5.12,4.589]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.62,0.571],[3.81,5.32,0.571],[6.33,7.85,0.571]],
    depth: 0.41,
    arch: 0,
    crown: 8.49,
    sill: false,
    ledge: 3.14,
    top: {"center":2.63,"width":4.18,"peak":11.56,"eave":8.34,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-tuindwarsstraat-6-amsterdam",
  name: "Tweede Tuindwarsstraat 6 (Amsterdam)",
  description: "Tweede Tuindwarsstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002597?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
