// Tweede Weteringdwarsstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177546",
  origin: [121015.14,486070.18],
  groundHeight: 43.876,
  groundSamplePoints: [[1.281,5.628],[2.374,5.4],[1.495,6.656],[0.403,6.883]],
  groundNapM: 0.886,
  parts: [
  {
    vertices: [
      [-1.179,4.756,-0.55],
      [3.191,3.847,-0.55],
      [1.732,-3.431,-0.55],
      [-0.657,-5.257,-0.55],
      [-3.088,-4.769,-0.55],
      [-0.215,-3.055,-0.55],
      [-2.719,-2.926,-0.55],
      [1.13,4.276,-0.55],
      [-0.657,-5.257,5.347],
      [-0.215,-3.055,5.39],
      [-0.406,-3.045,11.581],
      [-0.406,-3.045,5.551],
      [-0.215,-3.055,11.276],
      [1.732,-3.431,8.058],
      [-2.719,-2.926,7.502],
      [-3.088,-4.769,7.465],
      [3.191,3.847,8.158],
      [1.13,4.276,11.572],
      [-1.179,4.756,7.917],
      [-2.719,-2.926,8.035],
    ],
    faces: [
      [5,7,1],
      [1,2,5],
      [6,3,4],
      [5,6,0],
      [7,5,0],
      [3,6,5],
      [5,9,8],
      [8,3,5],
      [12,11,9],
      [11,12,10],
      [9,5,2],
      [9,13,12],
      [13,9,2],
      [15,6,4],
      [6,15,14],
      [7,17,16],
      [16,1,7],
      [8,4,3],
      [4,8,15],
      [14,0,6],
      [14,19,18],
      [0,14,18],
      [19,14,11],
      [11,10,19],
      [1,16,13],
      [13,2,1],
      [0,18,7],
      [17,7,18],
      [8,9,11],
      [14,15,8],
      [8,11,14],
      [17,10,12],
      [13,16,12],
      [17,12,16],
      [17,18,19],
      [19,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.191,3.851],[-1.179,4.761]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.16,0.72],[4.24,5.83,0.58],[6.73,8.32,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.96,
    sill: true,
    ledge: 3.68,
    top: {"center":2.23,"width":3.38,"peak":11.38,"eave":8.81,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-16-amsterdam",
  name: "Tweede Weteringdwarsstraat 16 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 16 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00535/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
