// Slijkstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177864",
  origin: [121564.77,487007.87],
  groundHeight: 43.652,
  groundSamplePoints: [[-1.015,-3.381],[-2.39,-2.996],[0.36,-3.766],[-1.298,-4.392]],
  groundNapM: 0.662,
  parts: [
  {
    vertices: [
      [2.096,-2.861,-0.55],
      [-3.404,-1.321,-0.55],
      [-2.003,2.934,-0.55],
      [3.407,1.171,-0.55],
      [-2.599,1.125,-0.55],
      [2.868,-0.486,-0.55],
      [-2.003,2.934,11.037],
      [-2.599,1.125,11.015],
      [-0.493,-1.905,8.794],
      [-0.493,-1.905,10.978],
      [-1.212,0.716,11.01],
      [-3.404,-1.321,8.551],
      [2.096,-2.861,8.607],
      [3.407,1.171,11.017],
      [-0.388,-1.906,8.82],
      [-0.388,-1.906,10.978],
      [2.868,-0.486,10.997],
      [1.908,-0.203,11.0],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [5,0,4],
      [2,5,4],
      [7,2,4],
      [2,7,6],
      [8,9,10],
      [11,1,0],
      [0,12,11],
      [2,6,13],
      [13,3,2],
      [9,8,14],
      [14,15,9],
      [11,4,1],
      [4,11,7],
      [5,16,12],
      [12,0,5],
      [15,14,17],
      [3,13,16],
      [16,5,3],
      [12,16,17],
      [10,7,11],
      [12,17,14],
      [8,10,11],
      [12,14,8],
      [8,11,12],
      [9,15,10],
      [6,7,10],
      [16,13,17],
      [17,10,15],
      [17,13,10],
      [6,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.401,-1.311],[2.099,-2.851]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.611],[4.27,5.89,0.58],[6.79,8.4,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.04,
    sill: true,
    ledge: 3.71,
    top: {"center":2.86,"width":4.63,"peak":11.43,"eave":8.89,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "slijkstraat-9-amsterdam",
  name: "Slijkstraat 9 (Amsterdam)",
  description: "Slijkstraat 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004535?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
