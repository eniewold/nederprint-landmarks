// Nieuwe Jonkerstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181786",
  origin: [121962.35,487430.27],
  groundHeight: 44.759,
  groundSamplePoints: [[-3.278,-3.67],[-4.124,-2.913],[-2.432,-4.428],[-3.979,-4.453]],
  groundNapM: 1.769,
  parts: [
  {
    vertices: [
      [0.647,4.168,-0.55],
      [4.08,1.189,-0.55],
      [-0.685,-4.175,-0.55],
      [-4.071,-1.145,-0.55],
      [-1.753,1.464,-0.55],
      [1.651,-1.547,-0.55],
      [0.647,4.168,3.038],
      [-1.753,1.464,6.189],
      [-4.071,-1.145,3.163],
      [4.08,1.189,3.001],
      [-0.685,-4.175,3.141],
      [1.651,-1.547,6.191],
    ],
    faces: [
      [5,0,1],
      [3,5,2],
      [5,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [10,3,2],
      [3,10,8],
      [5,11,10],
      [10,2,5],
      [1,9,5],
      [11,5,9],
      [7,8,11],
      [10,11,8],
      [6,7,11],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.07,-1.149],[-0.685,-4.18]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.92,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.56,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-jonkerstraat-15-amsterdam",
  name: "Nieuwe Jonkerstraat 15 (Amsterdam)",
  description: "Nieuwe Jonkerstraat 15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002863/pano_0001_000017/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
