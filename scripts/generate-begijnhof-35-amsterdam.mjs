// Begijnhof 35 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175502",
  origin: [121115.32,486903.87],
  groundHeight: 44.083,
  groundSamplePoints: [[1.914,-5.66],[0.422,-5.896],[3.407,-5.424],[2.078,-6.697]],
  groundNapM: 1.093,
  parts: [
  {
    vertices: [
      [4.685,-3.864,-0.55],
      [-1.285,-4.81,-0.55],
      [-4.373,3.358,-0.55],
      [0.573,5.471,-0.55],
      [-0.738,-4.723,-0.55],
      [-2.076,-2.718,-0.55],
      [-1.787,4.464,-0.55],
      [1.998,-4.29,-0.55],
      [4.685,-3.864,8.32],
      [0.573,5.471,7.711],
      [-1.787,4.464,11.849],
      [1.998,-4.29,12.524],
      [-4.373,3.358,7.789],
      [-1.285,-4.81,14.185],
      [-0.738,-4.723,8.603],
      [-0.738,-4.723,14.093],
      [-2.076,-2.718,7.812],
      [-2.076,-2.718,13.992],
    ],
    faces: [
      [5,2,6],
      [7,3,0],
      [5,7,4],
      [4,1,5],
      [3,5,6],
      [3,7,5],
      [3,9,0],
      [8,0,9],
      [6,10,9],
      [9,3,6],
      [8,7,0],
      [7,8,11],
      [2,12,6],
      [10,6,12],
      [14,1,4],
      [14,15,13],
      [1,14,13],
      [16,17,14],
      [15,14,17],
      [16,5,1],
      [16,13,17],
      [13,16,1],
      [14,4,7],
      [7,11,14],
      [12,2,5],
      [5,16,12],
      [13,15,17],
      [16,10,12],
      [11,16,14],
      [10,16,11],
      [8,9,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.575,5.482],[-4.371,3.369]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.63,0.582],[3.82,5.36,0.582],[6.37,7.9,0.582]],
    depth: 0.41,
    arch: 0,
    crown: 8.54,
    sill: false,
    ledge: 3.15,
    top: {"center":2.69,"width":4.3,"peak":11.76,"eave":8.39,"form":"tuit","depth":0.17},
  },
  {
    line: [[-1.282,-4.799],[4.688,-3.854]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.77,0.636],[3.96,5.63,0.636],[6.64,8.31,0.636]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-35-amsterdam",
  name: "Begijnhof 35 (Amsterdam)",
  description: "Begijnhof 35 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
