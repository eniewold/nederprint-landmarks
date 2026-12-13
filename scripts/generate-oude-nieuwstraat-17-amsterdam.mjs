// Oude Nieuwstraat 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175176",
  origin: [121289.54,487718.76],
  groundHeight: 43.624,
  groundSamplePoints: [[-4.647,3.215],[-3.521,4.59],[-5.773,1.84],[-5.46,3.881]],
  groundNapM: 0.634,
  parts: [
  {
    vertices: [
      [-5.859,-0.347,-0.55],
      [-1.349,5.095,-0.55],
      [4.236,1.369,-0.55],
      [3.698,0.721,-0.55],
      [5.582,-0.534,-0.55],
      [1.912,-4.961,-0.55],
      [-5.854,-0.405,-0.55],
      [-3.665,2.302,-0.55],
      [4.18,-2.225,-0.55],
      [-1.349,5.095,5.767],
      [-3.665,2.302,10.632],
      [-5.854,-0.405,5.842],
      [1.912,-4.961,5.485],
      [4.236,1.369,6.157],
      [3.698,0.721,7.288],
      [-5.859,-0.347,5.911],
      [5.582,-0.534,7.418],
      [4.18,-2.225,10.363],
    ],
    faces: [
      [3,1,2],
      [3,4,8],
      [7,5,6],
      [6,0,7],
      [1,3,7],
      [5,3,8],
      [5,7,3],
      [9,1,7],
      [7,10,9],
      [12,6,5],
      [6,12,11],
      [1,9,2],
      [13,2,9],
      [2,13,3],
      [14,3,13],
      [15,7,0],
      [7,15,10],
      [11,0,6],
      [0,11,15],
      [3,14,4],
      [16,4,14],
      [4,16,8],
      [17,8,16],
      [8,17,12],
      [12,5,8],
      [12,10,15],
      [15,11,12],
      [10,12,17],
      [13,9,14],
      [17,16,14],
      [14,9,17],
      [10,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.351,5.11],[-5.855,-0.39]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.42,0.547],[4.5,5.87,0.547]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.51,
    sill: true,
    ledge: 3.94,
    top: {"center":3.55,"width":6.03,"peak":10.54,"eave":6.36,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-nieuwstraat-17-amsterdam",
  name: "Oude Nieuwstraat 17 (Amsterdam)",
  description: "Oude Nieuwstraat 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004765?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
