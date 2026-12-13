// Bergstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176093",
  origin: [121122.28,487622.92],
  groundHeight: 43.65,
  groundSamplePoints: [[-1.688,-3.713],[-1.284,-3.999],[-2.092,-3.428],[-2.293,-4.571]],
  groundNapM: 0.66,
  parts: [
  {
    vertices: [
      [0.452,3.457,-0.55],
      [3.185,1.579,-0.55],
      [-0.099,-3.194,-0.55],
      [-1.716,-2.054,-0.55],
      [-2.308,-2.895,-0.55],
      [-3.402,-2.123,-0.55],
      [1.503,-0.865,-0.55],
      [-1.888,-2.298,-0.55],
      [-2.993,-1.532,-0.55],
      [-1.193,1.074,-0.55],
      [3.185,1.579,12.021],
      [0.452,3.457,12.033],
      [-1.193,1.074,16.985],
      [-1.888,-2.298,13.082],
      [-1.716,-2.054,13.458],
      [1.503,-0.865,17.092],
      [-0.099,-3.194,13.543],
      [-2.993,-1.532,13.009],
      [-3.402,-2.123,13.319],
      [-2.308,-2.895,13.396],
    ],
    faces: [
      [9,1,6],
      [6,2,3],
      [7,4,5],
      [1,9,0],
      [8,7,5],
      [3,9,6],
      [7,8,3],
      [9,3,8],
      [0,11,10],
      [10,1,0],
      [11,0,9],
      [9,12,11],
      [3,14,13],
      [13,7,3],
      [1,10,6],
      [15,6,10],
      [14,3,2],
      [2,16,14],
      [6,15,16],
      [16,2,6],
      [17,9,8],
      [9,17,12],
      [17,8,5],
      [5,18,17],
      [7,13,4],
      [19,4,13],
      [18,5,4],
      [4,19,18],
      [11,12,15],
      [15,10,11],
      [18,19,13],
      [13,17,18],
      [17,13,14],
      [12,16,15],
      [14,12,17],
      [16,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.451,3.471],[-3.403,-2.11]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.55,0.522],[4.63,6.63,0.522],[7.53,9.53,0.522],[10.43,12.44,0.522]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bergstraat-2-amsterdam",
  name: "Bergstraat 2 (Amsterdam)",
  description: "Bergstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002518?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
