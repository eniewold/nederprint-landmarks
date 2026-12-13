// Tweede Weteringdwarsstraat 37 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175895",
  origin: [121076.97,486077.47],
  groundHeight: 44.085,
  groundSamplePoints: [[1.677,7.674],[3.729,7.227],[-0.375,8.121],[1.9,8.7]],
  groundNapM: 1.095,
  parts: [
  {
    vertices: [
      [-2.715,7.244,-0.55],
      [5.492,5.457,-0.55],
      [2.742,-7.162,-0.55],
      [-5.504,-5.547,-0.55],
      [5.492,5.457,14.063],
      [-2.715,7.244,14.041],
      [2.742,-7.162,14.138],
      [-5.504,-5.547,14.116],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.503,-5.542],[2.742,-7.157]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.65,0.625],[3.84,5.48,0.625],[6.49,8.14,0.625],[9.15,10.79,0.625],[11.8,13.44,0.625]],
    depth: 0.41,
    arch: 0,
    crown: 14.08,
    sill: false,
    ledge: 3.17,
  },
  {
    line: [[5.493,5.461],[-2.714,7.249]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.64,0.625],[3.83,5.46,0.625],[6.47,8.09,0.625],[9.1,10.73,0.625],[11.74,13.37,0.625]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-37-amsterdam",
  name: "Tweede Weteringdwarsstraat 37 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 37 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00523/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
