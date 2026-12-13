// Derde Wittenburgerdwarsstraat 75–93 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169752",
  origin: [123452.7,487382.11],
  groundHeight: 44.064,
  groundSamplePoints: [[-5.256,-5.144],[-7.387,-2.996],[-3.124,-7.293],[-6.001,-5.884]],
  groundNapM: 1.074,
  parts: [
  {
    vertices: [
      [-0.033,-8.48,-0.55],
      [-8.561,0.114,-0.55],
      [0.027,8.492,-0.55],
      [8.556,-0.099,-0.55],
      [8.556,-0.099,14.438],
      [-0.033,-8.48,14.436],
      [0.027,8.492,14.425],
      [-8.561,0.114,14.423],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [3,4,5],
      [2,6,3],
      [4,3,6],
      [1,7,2],
      [6,2,7],
      [7,1,0],
      [0,5,7],
      [4,6,5],
      [7,5,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.561,0.103],[-0.034,-8.49]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.71,0.665],[3.9,5.61,0.65],[6.62,8.32,0.65],[9.33,11.03,0.65],[12.04,13.75,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.39,
    sill: false,
    ledge: 3.23,
  },
  {
    line: [[8.555,-0.11],[0.026,8.481]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.71,0.665],[3.9,5.61,0.65],[6.62,8.32,0.65],[9.33,11.03,0.65],[12.04,13.75,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "derde-wittenburgerdwarsstraat-7593-amsterdam",
  name: "Derde Wittenburgerdwarsstraat 75–93 (Amsterdam)",
  description: "Derde Wittenburgerdwarsstraat 75–93 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01028/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002615?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
