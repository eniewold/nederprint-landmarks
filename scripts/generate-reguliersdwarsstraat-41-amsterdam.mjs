// Reguliersdwarsstraat 41 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175559",
  origin: [121192.97,486628.68],
  groundHeight: 43.778,
  groundSamplePoints: [[-1.389,-7.227],[-2.756,-6.922],[-0.022,-7.532],[-1.618,-8.252]],
  groundNapM: 0.788,
  parts: [
  {
    vertices: [
      [1.641,-6.513,-0.55],
      [-3.828,-5.295,-0.55],
      [-1.662,6.538,-0.55],
      [3.869,5.243,-0.55],
      [1.197,5.869,-0.55],
      [-1.065,-5.91,-0.55],
      [1.197,5.869,13.572],
      [-1.662,6.538,9.502],
      [3.869,5.243,9.622],
      [-3.828,-5.295,9.862],
      [-1.065,-5.91,13.788],
      [1.641,-6.513,9.795],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.83,-5.3],[1.639,-6.519]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.83,0.602],[4.91,6.96,0.58],[7.86,9.91,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.55,
    sill: true,
    ledge: 4.35,
    top: {"center":2.8,"width":4.52,"peak":13.76,"eave":10.4,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.867,5.239],[-1.663,6.534]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.75,0.608],[4.83,6.83,0.58],[7.73,9.73,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-41-amsterdam",
  name: "Reguliersdwarsstraat 41 (Amsterdam)",
  description: "Reguliersdwarsstraat 41 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0002_000050/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
