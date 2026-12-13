// Westerstraat 73 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172108",
  origin: [120782.38,487963.06],
  groundHeight: 43.479,
  groundSamplePoints: [[-1.836,5.675],[-0.518,6.068],[-3.153,5.283],[-2.135,6.682]],
  groundNapM: 0.489,
  parts: [
  {
    vertices: [
      [4.078,-3.486,-0.55],
      [-1.137,-5.226,-0.55],
      [-4.086,3.609,-0.55],
      [1.186,5.178,-0.55],
      [-1.287,4.443,-0.55],
      [1.714,-4.274,-0.55],
      [1.186,5.178,7.526],
      [-1.287,4.443,11.238],
      [-4.086,3.609,7.167],
      [-1.137,-5.226,7.126],
      [4.078,-3.486,7.728],
      [1.714,-4.274,11.318],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [10,5,0],
      [5,10,11],
      [9,1,5],
      [5,11,9],
      [6,7,10],
      [11,10,7],
      [8,11,7],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.185,5.166],[-4.086,3.597]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.43,0.593],[5.51,7.63,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.27,
    sill: true,
    ledge: 4.95,
    top: {"center":2.75,"width":4.42,"peak":10.96,"eave":8.12,"form":"tuit","depth":0.17},
  },
  {
    line: [[-1.137,-5.238],[4.077,-3.498]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.51,0.593],[5.59,7.79,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-73-amsterdam",
  name: "Westerstraat 73 (Amsterdam)",
  description: "Westerstraat 73 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_000158/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
