// Karthuizersdwarsstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169490",
  origin: [120556.22,488033.37],
  groundHeight: 44.126,
  groundSamplePoints: [[0.249,2.674],[-3.511,2.466],[4.008,2.881],[0.191,3.722]],
  groundNapM: 1.136,
  parts: [
  {
    vertices: [
      [3.104,-0.731,-0.55],
      [-6.691,-2.297,-0.55],
      [-7.196,0.911,-0.55],
      [7.841,1.742,-0.55],
      [8.163,-0.279,-0.55],
      [3.159,-1.078,-0.55],
      [7.841,1.742,9.308],
      [-7.196,0.911,9.344],
      [-6.691,-2.297,9.415],
      [3.104,-0.731,9.368],
      [8.163,-0.279,9.352],
      [3.159,-1.078,9.376],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [2,7,6],
      [6,3,2],
      [9,1,0],
      [1,9,8],
      [7,2,1],
      [1,8,7],
      [3,6,4],
      [10,4,6],
      [9,0,5],
      [5,11,9],
      [10,5,4],
      [5,10,11],
      [7,8,9],
      [10,6,9],
      [9,11,10],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.196,0.911],[-6.69,-2.298]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.31,0.72],[4.39,6.08,0.58],[6.98,8.68,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.32,
    sill: true,
    ledge: 3.83,
  },
  {
    line: [[7.842,1.74],[-7.196,0.911]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.29,0.536],[4.37,6.06,0.536],[6.96,8.65,0.536]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "karthuizersdwarsstraat-9-amsterdam",
  name: "Karthuizersdwarsstraat 9 (Amsterdam)",
  description: "Karthuizersdwarsstraat 9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track45_Sphere_00015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003968?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
