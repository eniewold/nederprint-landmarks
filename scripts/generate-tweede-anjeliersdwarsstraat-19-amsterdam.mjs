// Tweede Anjeliersdwarsstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173234",
  origin: [120584.52,487854.81],
  groundHeight: 43.586,
  groundSamplePoints: [[1.3,-3.674],[-0.845,-4.433],[3.446,-2.915],[1.651,-4.664]],
  groundNapM: 0.596,
  parts: [
  {
    vertices: [
      [3.516,3.849,-0.55],
      [5.143,-0.893,-0.55],
      [-3.383,-3.912,-0.55],
      [-3.868,-2.328,-0.55],
      [-3.973,-2.368,-0.55],
      [-5.118,0.966,-0.55],
      [-4.301,-1.414,-0.55],
      [4.279,1.625,-0.55],
      [3.516,3.849,9.683],
      [-5.118,0.966,9.517],
      [-4.301,-1.414,13.342],
      [-3.868,-2.328,11.778],
      [-3.383,-3.912,9.21],
      [5.143,-0.893,9.121],
      [4.279,1.625,13.255],
      [-3.973,-2.368,11.775],
    ],
    faces: [
      [3,4,6],
      [7,5,0],
      [3,1,2],
      [5,7,6],
      [1,3,7],
      [6,7,3],
      [5,9,0],
      [8,0,9],
      [9,5,6],
      [6,10,9],
      [12,3,2],
      [3,12,11],
      [13,2,1],
      [2,13,12],
      [0,8,7],
      [14,7,8],
      [7,14,13],
      [13,1,7],
      [15,6,4],
      [6,15,10],
      [15,4,3],
      [3,11,15],
      [9,10,8],
      [14,8,10],
      [14,12,13],
      [11,14,10],
      [10,15,11],
      [12,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.122,0.977],[-3.44,-3.92]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.2,0.563],[4.39,6.5,0.563],[7.51,9.61,0.563]],
    depth: 0.41,
    arch: 0,
    crown: 10.25,
    sill: false,
    ledge: 3.72,
    top: {"center":2.59,"width":4.1,"peak":13.23,"eave":10.1,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.44,-3.92],[5.14,-0.883]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.1,0.543],[4.29,6.29,0.543],[7.3,9.3,0.543]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-anjeliersdwarsstraat-19-amsterdam",
  name: "Tweede Anjeliersdwarsstraat 19 (Amsterdam)",
  description: "Tweede Anjeliersdwarsstraat 19 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01129/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002567?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
