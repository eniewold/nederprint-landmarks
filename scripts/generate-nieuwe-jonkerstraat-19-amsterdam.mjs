// Nieuwe Jonkerstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181777",
  origin: [121978.66,487415.73],
  groundHeight: 44.702,
  groundSamplePoints: [[-3.372,-3.776],[-4.197,-3.036],[-2.546,-4.516],[-4.073,-4.558]],
  groundNapM: 1.712,
  parts: [
  {
    vertices: [
      [-0.821,-4.246,-0.55],
      [-4.122,-1.286,-0.55],
      [0.835,4.274,-0.55],
      [4.1,1.28,-0.55],
      [2.189,3.033,-0.55],
      [-2.621,-2.632,-0.55],
      [2.189,3.033,15.859],
      [0.835,4.274,12.005],
      [4.1,1.28,10.75],
      [-4.122,-1.286,11.792],
      [-2.621,-2.632,16.022],
      [-0.821,-4.246,11.255],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [9,2,1],
      [2,9,7],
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
    line: [[-4.121,-1.291],[-0.82,-4.251]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.49,0.72],[4.57,6.52,0.58],[7.42,9.37,0.58],[10.27,12.22,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.86,
    sill: true,
    ledge: 4.01,
    top: {"center":2.22,"width":3.35,"peak":15.61,"eave":12.71,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-jonkerstraat-19-amsterdam",
  name: "Nieuwe Jonkerstraat 19 (Amsterdam)",
  description: "Nieuwe Jonkerstraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002863/pano_0001_000013/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
