// Verversstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178368",
  origin: [121701.07,486836.27],
  groundHeight: 44.129,
  groundSamplePoints: [[2.286,2.864],[0.59,3.872],[3.981,1.856],[2.822,3.767]],
  groundNapM: 1.139,
  parts: [
  {
    vertices: [
      [2.464,-3.977,-0.55],
      [-5.336,0.746,-0.55],
      [-4.127,2.726,-0.55],
      [-2.806,1.961,-0.55],
      [-1.793,3.708,-0.55],
      [4.988,-0.324,-0.55],
      [-2.806,1.961,10.034],
      [-4.127,2.726,10.086],
      [-1.793,3.708,10.045],
      [-5.336,0.746,10.075],
      [2.464,-3.977,9.768],
      [4.988,-0.324,9.779],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,6],
      [6,3,2],
      [6,4,3],
      [4,6,8],
      [10,1,0],
      [1,10,9],
      [9,2,1],
      [2,9,7],
      [5,11,10],
      [10,0,5],
      [4,8,11],
      [11,5,4],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.462,-3.964],[4.987,-0.312]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.49,0.72],[4.57,6.39,0.58],[7.29,9.11,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.75,
    sill: true,
    ledge: 4.01,
  },
  {
    line: [[4.987,-0.312],[-1.795,3.72]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.51,0.598],[4.59,6.42,0.58],[7.32,9.15,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-36-amsterdam",
  name: "Verversstraat 36 (Amsterdam)",
  description: "Verversstraat 36 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
