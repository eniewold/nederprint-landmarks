// Oude Leliestraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176828",
  origin: [121037.94,487533.98],
  groundHeight: 44.448,
  groundSamplePoints: [[2.934,6.604],[2.053,6.994],[3.815,6.214],[3.359,7.564]],
  groundNapM: 1.458,
  parts: [
  {
    vertices: [
      [-4.145,-4.565,-0.55],
      [0.66,6.119,-0.55],
      [4.151,4.597,-0.55],
      [-0.623,-6.131,-0.55],
      [-2.937,-1.85,-0.55],
      [0.383,-3.872,-0.55],
      [0.383,-3.872,13.824],
      [4.151,4.597,13.76],
      [0.66,6.119,13.709],
      [-2.937,-1.85,13.769],
      [-2.937,-1.85,5.329],
      [0.383,-3.872,0.821],
      [-4.145,-4.565,6.246],
      [-0.623,-6.131,1.095],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [1,8,2],
      [7,2,8],
      [6,10,11],
      [10,6,9],
      [2,7,11],
      [11,5,2],
      [6,11,7],
      [10,1,4],
      [10,9,8],
      [1,10,8],
      [13,0,3],
      [0,13,12],
      [10,4,0],
      [0,12,10],
      [5,11,3],
      [13,3,11],
      [6,7,9],
      [8,9,7],
      [10,12,11],
      [13,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.15,4.589],[0.625,6.15]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.74,0.72],[4.82,6.96,0.58],[7.86,10.0,0.58],[10.9,13.04,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.68,
    sill: true,
    ledge: 4.26,
  },
  {
    line: [[-4.145,-4.573],[-0.623,-6.14]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.51,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-leliestraat-11-amsterdam",
  name: "Oude Leliestraat 11 (Amsterdam)",
  description: "Oude Leliestraat 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track11_Sphere_00015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004762?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
