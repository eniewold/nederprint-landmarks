// Wijde Kapelsteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253837",
  origin: [121271.74,487070.9],
  groundHeight: 44.136,
  groundSamplePoints: [[-0.764,-4.242],[-2.065,-3.993],[0.537,-4.492],[-0.962,-5.273]],
  groundNapM: 1.146,
  parts: [
  {
    vertices: [
      [-2.168,3.257,-0.55],
      [3.11,2.543,-0.55],
      [2.09,-3.426,-0.55],
      [-3.114,-2.428,-0.55],
      [2.268,-2.379,-0.55],
      [0.873,-3.193,-0.55],
      [-1.298,-2.776,-0.55],
      [-0.776,3.068,-0.55],
      [2.268,-2.379,16.025],
      [3.11,2.543,16.11],
      [-3.114,-2.428,12.954],
      [-1.298,-2.776,16.3],
      [-2.168,3.257,13.883],
      [-0.776,3.068,16.44],
      [2.09,-3.426,13.922],
      [0.873,-3.193,13.942],
      [0.873,-3.193,16.112],
      [1.177,-2.129,16.121],
    ],
    faces: [
      [4,2,5],
      [7,3,0],
      [7,1,4],
      [4,5,6],
      [3,7,6],
      [7,4,6],
      [1,9,8],
      [8,4,1],
      [10,3,6],
      [6,11,10],
      [10,0,3],
      [0,10,12],
      [7,13,9],
      [9,1,7],
      [4,8,14],
      [14,2,4],
      [0,12,7],
      [13,7,12],
      [14,5,2],
      [5,14,15],
      [15,17,16],
      [15,6,5],
      [15,16,11],
      [6,15,11],
      [11,12,10],
      [12,11,13],
      [17,15,14],
      [14,8,17],
      [9,13,17],
      [17,8,9],
      [11,16,17],
      [11,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.111,-2.417],[2.092,-3.416]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.12,0.574],[5.2,7.63,0.574],[8.53,10.95,0.574],[11.85,14.28,0.574]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.92,
    sill: true,
    ledge: 4.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "wijde-kapelsteeg-6-amsterdam",
  name: "Wijde Kapelsteeg 6 (Amsterdam)",
  description: "Wijde Kapelsteeg 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001659/pano_0000_000126/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
