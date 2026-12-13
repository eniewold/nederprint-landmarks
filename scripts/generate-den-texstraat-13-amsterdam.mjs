// Den Texstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179429",
  origin: [121400.44,485794.23],
  groundHeight: 44.053,
  groundSamplePoints: [[-0.762,-7.767],[0.754,-7.917],[-2.279,-7.617],[-0.866,-8.812]],
  groundNapM: 1.063,
  parts: [
  {
    vertices: [
      [-3.662,-6.121,-0.55],
      [-2.35,6.914,-0.55],
      [0.237,6.653,-0.55],
      [0.206,6.341,-0.55],
      [3.683,5.991,-0.55],
      [2.403,-6.722,-0.55],
      [0.206,6.341,14.099],
      [0.237,6.653,14.097],
      [3.683,5.991,14.102],
      [-2.35,6.914,14.095],
      [-3.662,-6.121,14.147],
      [2.403,-6.722,14.153],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [9,1,0],
      [0,10,9],
      [1,9,2],
      [7,2,9],
      [10,0,5],
      [5,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.662,-6.124],[2.403,-6.724]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.88,0.639],[4.96,7.19,0.58],[8.09,10.33,0.58],[11.23,13.47,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.11,
    sill: true,
    ledge: 4.4,
  },
  {
    line: [[3.682,5.989],[-2.351,6.911]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.86,0.64],[4.94,7.17,0.58],[8.07,10.29,0.58],[11.19,13.42,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-13-amsterdam",
  name: "Den Texstraat 13 (Amsterdam)",
  description: "Den Texstraat 13 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track07_Sphere_00136/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
