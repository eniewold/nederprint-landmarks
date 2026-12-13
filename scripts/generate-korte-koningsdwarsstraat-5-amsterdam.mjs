// Korte Koningsdwarsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182099",
  origin: [122071.37,487201.49],
  groundHeight: 44.528,
  groundSamplePoints: [[-5.285,5.366],[-4.158,6.229],[-6.413,4.504],[-5.923,6.2]],
  groundNapM: 1.538,
  parts: [
  {
    vertices: [
      [6.516,-2.298,-0.55],
      [2.5,-6.227,-0.55],
      [-6.721,2.568,-0.55],
      [-2.211,6.019,-0.55],
      [-4.268,4.444,-0.55],
      [4.56,-4.211,-0.55],
      [-2.211,6.019,8.116],
      [-4.268,4.444,11.836],
      [2.5,-6.227,7.81],
      [4.56,-4.211,11.964],
      [6.516,-2.298,7.994],
      [-6.721,2.568,7.426],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [2,11,4],
      [7,4,11],
      [10,5,0],
      [5,10,9],
      [7,11,8],
      [8,9,7],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.21,6.019],[-6.72,2.569]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.13,0.608],[4.21,5.79,0.58],[6.69,8.26,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.9,
    sill: true,
    ledge: 3.65,
    top: {"center":2.84,"width":4.6,"peak":11.64,"eave":8.75,"form":"tuit","depth":0.17},
  },
  {
    line: [[2.501,-6.226],[6.516,-2.298]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.64,0.603],[5.72,8.06,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-koningsdwarsstraat-5-amsterdam",
  name: "Korte Koningsdwarsstraat 5 (Amsterdam)",
  description: "Korte Koningsdwarsstraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004076?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
