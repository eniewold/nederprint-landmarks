// Kalverstraat 142 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175730",
  origin: [121200.16,486921.24],
  groundHeight: 44.37,
  groundSamplePoints: [[4.115,-0.051],[4.167,1.567],[4.064,-1.67],[5.165,-0.085]],
  groundNapM: 1.38,
  parts: [
  {
    vertices: [
      [-2.716,3.242,-0.55],
      [2.866,3.216,-0.55],
      [2.66,-3.256,-0.55],
      [-2.798,-3.287,-0.55],
      [0.937,-3.265,-0.55],
      [1.401,3.224,-0.55],
      [1.401,3.224,14.347],
      [-2.716,3.242,9.118],
      [2.866,3.216,13.296],
      [-2.798,-3.287,9.538],
      [0.937,-3.265,14.279],
      [2.66,-3.256,13.044],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.663,-3.245],[2.869,3.228]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.66,0.664],[4.74,6.82,0.58],[7.72,9.81,0.58],[10.71,12.79,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.43,
    sill: true,
    ledge: 4.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "kalverstraat-142-amsterdam",
  name: "Kalverstraat 142 (Amsterdam)",
  description: "Kalverstraat 142 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/27/TMX7316010203-002628/pano_0000_000271/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003948?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
