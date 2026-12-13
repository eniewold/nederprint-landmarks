// Elandsgracht 43 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170196",
  origin: [120526.05,486968.62],
  groundHeight: 43.352,
  groundSamplePoints: [[-3.967,7.288],[-5.134,6.68],[-2.8,7.896],[-4.452,8.219]],
  groundNapM: 0.362,
  parts: [
  {
    vertices: [
      [-5.676,4.862,-0.55],
      [-1.01,7.293,-0.55],
      [3.796,-2.174,-0.55],
      [1.379,-3.799,-0.55],
      [1.529,-4.103,-0.55],
      [-0.57,-5.196,-0.55],
      [0.455,-4.663,-0.55],
      [-4.532,5.459,-0.55],
      [-3.462,6.016,-0.55],
      [-3.462,6.016,12.429],
      [-4.532,5.459,10.128],
      [-1.01,7.293,7.198],
      [3.796,-2.174,6.996],
      [-5.676,4.862,10.221],
      [-0.57,-5.196,10.234],
      [1.379,-3.799,12.458],
      [0.455,-4.663,10.15],
      [1.529,-4.103,12.459],
    ],
    faces: [
      [3,6,5],
      [3,0,7],
      [2,8,1],
      [8,2,3],
      [6,3,4],
      [3,7,8],
      [0,3,5],
      [7,10,8],
      [9,8,10],
      [8,9,11],
      [11,1,8],
      [1,11,12],
      [12,2,1],
      [13,0,5],
      [5,14,13],
      [12,3,2],
      [3,12,15],
      [0,13,10],
      [10,7,0],
      [16,5,6],
      [5,16,14],
      [3,15,4],
      [17,4,15],
      [16,6,4],
      [4,17,16],
      [11,9,12],
      [15,12,9],
      [13,14,16],
      [16,10,13],
      [15,16,17],
      [15,9,10],
      [16,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.01,7.306],[-5.677,4.875]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.22,0.571],[4.3,5.94,0.571],[6.84,8.47,0.571]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.11,
    sill: true,
    ledge: 3.74,
    top: {"center":2.63,"width":4.18,"peak":12.14,"eave":8.96,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.676,4.862],[-0.57,-5.196]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.66,0.548],[4.74,6.68,0.548],[7.58,9.53,0.548]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-43-amsterdam",
  name: "Elandsgracht 43 (Amsterdam)",
  description: "Elandsgracht 43 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
