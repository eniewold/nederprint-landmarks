// Tuinstraat 211 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174627",
  origin: [120427.6,487722.18],
  groundHeight: 43.778,
  groundSamplePoints: [[1.34,-3.851],[2.273,-3.526],[0.408,-4.176],[1.686,-4.842]],
  groundNapM: 0.788,
  parts: [
  {
    vertices: [
      [2.764,-1.937,-0.55],
      [-0.965,-3.237,-0.55],
      [-2.765,1.927,-0.55],
      [0.971,3.212,-0.55],
      [1.714,1.078,-0.55],
      [2.359,-0.772,-0.55],
      [-1.368,-2.082,-0.55],
      [-2.02,-0.209,-0.55],
      [-2.02,-0.209,7.991],
      [-1.368,-2.082,5.716],
      [-2.765,1.927,5.34],
      [0.971,3.212,5.323],
      [1.714,1.078,7.972],
      [-0.965,-3.237,5.657],
      [2.764,-1.937,5.665],
      [2.359,-0.772,5.724],
    ],
    faces: [
      [6,5,0],
      [0,1,6],
      [7,2,3],
      [5,6,4],
      [4,7,3],
      [7,4,6],
      [9,7,6],
      [7,9,8],
      [10,2,7],
      [7,8,10],
      [2,10,11],
      [11,3,2],
      [3,11,4],
      [12,4,11],
      [13,1,0],
      [0,14,13],
      [5,15,14],
      [14,0,5],
      [4,12,15],
      [15,5,4],
      [13,6,1],
      [6,13,9],
      [10,8,11],
      [12,11,8],
      [9,12,8],
      [12,9,15],
      [14,15,9],
      [9,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.969,-3.226],[2.761,-1.926]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.87,0.72],[3.9,5.0,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 5.64,
    sill: true,
    ledge: 3.39,
  },
  {
    line: [[0.967,3.223],[-2.768,1.938]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.03,0.72],[4.11,5.25,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-211-amsterdam",
  name: "Tuinstraat 211 (Amsterdam)",
  description: "Tuinstraat 211 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_000970/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
