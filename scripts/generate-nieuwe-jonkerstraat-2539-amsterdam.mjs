// Nieuwe Jonkerstraat 25–39 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181781",
  origin: [121988.8,487406.15],
  groundHeight: 44.702,
  groundSamplePoints: [[-3.245,-3.65],[-4.116,-2.846],[-2.375,-4.454],[-3.958,-4.421]],
  groundNapM: 1.712,
  parts: [
  {
    vertices: [
      [0.609,4.224,-0.55],
      [4.067,1.163,-0.55],
      [-0.588,-4.262,-0.55],
      [-4.071,-1.046,-0.55],
      [-2.578,0.636,-0.55],
      [0.898,-2.53,-0.55],
      [0.898,-2.53,11.271],
      [4.067,1.163,11.45],
      [-0.588,-4.262,7.642],
      [-4.071,-1.046,7.835],
      [0.609,4.224,11.585],
      [-2.578,0.636,11.411],
      [-2.383,-2.538,7.821],
      [-2.383,-2.538,11.264],
      [-1.711,-0.153,11.376],
      [-1.228,-3.204,8.235],
      [-1.228,-3.204,11.235],
      [0.407,-2.084,11.291],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [1,7,6],
      [6,5,1],
      [5,6,8],
      [8,2,5],
      [8,3,2],
      [3,8,9],
      [0,10,7],
      [7,1,0],
      [11,0,4],
      [0,11,10],
      [9,4,3],
      [4,9,11],
      [12,13,14],
      [13,12,15],
      [15,16,13],
      [16,15,17],
      [14,13,17],
      [10,11,14],
      [6,7,17],
      [16,17,13],
      [10,14,7],
      [14,17,7],
      [12,14,11],
      [8,6,17],
      [12,11,9],
      [8,17,15],
      [12,9,8],
      [8,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.071,-1.05],[-0.588,-4.266]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.61,0.513],[3.8,5.32,0.513],[6.33,7.84,0.513]],
    depth: 0.41,
    arch: 0,
    crown: 8.48,
    sill: false,
    ledge: 3.13,
    top: {"center":2.37,"width":3.66,"peak":11.34,"eave":8.33,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-jonkerstraat-2539-amsterdam",
  name: "Nieuwe Jonkerstraat 25–39 (Amsterdam)",
  description: "Nieuwe Jonkerstraat 25–39 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002863/pano_0001_000010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
