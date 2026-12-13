// Nieuwe Jonkerstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181785",
  origin: [121958.5,487433.65],
  groundHeight: 44.766,
  groundSamplePoints: [[-3.241,-3.635],[-4.302,-2.685],[-2.181,-4.585],[-3.942,-4.417]],
  groundNapM: 1.776,
  parts: [
  {
    vertices: [
      [0.174,4.491,-0.55],
      [4.497,0.788,-0.55],
      [-0.221,-4.525,-0.55],
      [-4.462,-0.726,-0.55],
      [-2.149,1.877,-0.55],
      [2.092,-1.922,-0.55],
      [0.174,4.491,3.209],
      [-2.149,1.877,6.25],
      [4.497,0.788,3.035],
      [2.092,-1.922,6.186],
      [-4.462,-0.726,3.191],
      [-0.221,-4.525,3.127],
    ],
    faces: [
      [5,0,1],
      [3,5,2],
      [5,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [7,10,9],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.461,-0.73],[-0.22,-4.529]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.92,0.609]],
    depth: 0.41,
    arch: 0,
    crown: 3.56,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-jonkerstraat-13-amsterdam",
  name: "Nieuwe Jonkerstraat 13 (Amsterdam)",
  description: "Nieuwe Jonkerstraat 13 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002863/pano_0001_000018/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
