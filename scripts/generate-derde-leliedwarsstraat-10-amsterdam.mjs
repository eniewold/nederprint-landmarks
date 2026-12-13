// Derde Leliedwarsstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174431",
  origin: [120387.1,487555.85],
  groundHeight: 43.412,
  groundSamplePoints: [[-1.849,5.249],[-0.398,5.771],[-3.3,4.726],[-2.205,6.236]],
  groundNapM: 0.422,
  parts: [
  {
    vertices: [
      [-1.171,-4.92,-0.55],
      [-1.482,-5.017,-0.55],
      [-4.29,2.923,-0.55],
      [-1.585,3.909,-0.55],
      [1.514,5.015,-0.55],
      [2.584,1.883,-0.55],
      [4.277,-2.983,-0.55],
      [-1.482,-5.017,8.708],
      [-1.171,-4.92,8.708],
      [-4.29,2.923,8.635],
      [1.514,5.015,8.625],
      [-1.585,3.909,8.63],
      [2.584,1.883,8.654],
      [4.277,-2.983,8.698],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,0],
      [3,0,2],
      [3,5,0],
      [7,1,0],
      [0,8,7],
      [9,2,1],
      [1,7,9],
      [3,11,10],
      [10,4,3],
      [4,10,5],
      [12,5,10],
      [2,9,11],
      [11,3,2],
      [5,12,6],
      [13,6,12],
      [13,0,6],
      [0,13,8],
      [9,7,8],
      [10,11,12],
      [8,13,12],
      [9,8,11],
      [8,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.274,-2.973],[1.51,5.024]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.65,0.628],[3.84,5.4,0.628],[6.41,7.96,0.628]],
    depth: 0.41,
    arch: 0,
    crown: 8.6,
    sill: false,
    ledge: 3.17,
  },
  {
    line: [[1.51,5.024],[-4.293,2.933]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.65,0.644],[3.84,5.39,0.644],[6.4,7.95,0.644]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "derde-leliedwarsstraat-10-amsterdam",
  name: "Derde Leliedwarsstraat 10 (Amsterdam)",
  description: "Derde Leliedwarsstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00620/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002609?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
