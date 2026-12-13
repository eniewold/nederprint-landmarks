// Den Texstraat 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179789",
  origin: [121523.44,485781.84],
  groundHeight: 44.157,
  groundSamplePoints: [[0.8,7.972],[2.303,7.821],[-0.702,8.123],[0.905,9.017]],
  groundNapM: 1.167,
  parts: [
  {
    vertices: [
      [0.272,-6.528,-0.55],
      [0.204,-7.17,-0.55],
      [-1.593,-6.991,-0.55],
      [-1.528,-6.341,-0.55],
      [-3.653,-6.123,-0.55],
      [-2.34,6.933,-0.55],
      [3.672,6.33,-0.55],
      [2.358,-6.743,-0.55],
      [0.204,-7.17,14.144],
      [0.272,-6.528,14.128],
      [-1.593,-6.991,14.14],
      [-1.528,-6.341,14.124],
      [2.358,-6.743,14.134],
      [3.672,6.33,13.814],
      [-2.34,6.933,13.799],
      [-3.653,-6.123,14.119],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [6,3,5],
      [6,0,3],
      [0,9,1],
      [8,1,9],
      [10,2,1],
      [1,8,10],
      [11,3,2],
      [2,10,11],
      [9,0,7],
      [7,12,9],
      [6,13,7],
      [12,7,13],
      [14,5,4],
      [4,15,14],
      [15,4,3],
      [3,11,15],
      [5,14,6],
      [13,6,14],
      [9,12,13],
      [10,8,11],
      [14,15,11],
      [9,13,11],
      [9,11,8],
      [14,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.653,-6.125],[2.357,-6.744]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.87,0.636],[4.95,7.18,0.58],[8.08,10.31,0.58],[11.21,13.44,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.08,
    sill: true,
    ledge: 4.39,
  },
  {
    line: [[3.671,6.327],[-2.34,6.931]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.77,0.636],[4.85,7.01,0.58],[7.91,10.07,0.58],[10.97,13.13,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-53-amsterdam",
  name: "Den Texstraat 53 (Amsterdam)",
  description: "Den Texstraat 53 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/26/TMX7316010203-002545/pano_0000_000507/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
