// Tweede Weteringdwarsstraat 38 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171988",
  origin: [121080.33,486054.79],
  groundHeight: 43.955,
  groundSamplePoints: [[1.55,7.837],[-0.422,8.231],[3.523,7.444],[1.756,8.867]],
  groundNapM: 0.965,
  parts: [
  {
    vertices: [
      [2.661,-7.291,-0.55],
      [-5.234,-5.732,-0.55],
      [-2.66,7.296,-0.55],
      [5.231,5.721,-0.55],
      [3.334,-3.88,-0.55],
      [-4.565,-2.351,-0.55],
      [5.231,5.721,12.739],
      [-2.66,7.296,12.611],
      [3.334,-3.88,12.675],
      [3.334,-3.88,3.368],
      [-4.565,-2.351,3.395],
      [-4.565,-2.351,12.546],
      [-5.234,-5.732,3.379],
      [2.661,-7.291,3.353],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [10,2,5],
      [10,11,7],
      [2,10,7],
      [11,10,9],
      [9,8,11],
      [12,5,1],
      [5,12,10],
      [13,1,0],
      [1,13,12],
      [4,9,13],
      [13,0,4],
      [6,7,8],
      [11,8,7],
      [10,12,13],
      [13,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.231,5.726],[-2.659,7.301]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,2.97,0.606],[4.16,6.08,0.606],[7.09,9.02,0.606],[10.03,11.95,0.606]],
    depth: 0.41,
    arch: 0,
    crown: 12.59,
    sill: false,
    ledge: 3.49,
  },
  {
    line: [[-5.233,-5.727],[2.661,-7.287]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.68,0.607]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-38-amsterdam",
  name: "Tweede Weteringdwarsstraat 38 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 38 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00522/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
