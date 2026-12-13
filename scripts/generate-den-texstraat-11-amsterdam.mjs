// Den Texstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179430",
  origin: [121394.36,485794.79],
  groundHeight: 44.02,
  groundSamplePoints: [[-0.772,-7.832],[0.746,-7.985],[-2.289,-7.68],[-0.877,-8.877]],
  groundNapM: 1.03,
  parts: [
  {
    vertices: [
      [-3.671,-6.181,-0.55],
      [-2.354,6.964,-0.55],
      [0.233,6.705,-0.55],
      [0.202,6.393,-0.55],
      [3.698,6.041,-0.55],
      [2.398,-6.791,-0.55],
      [0.202,6.393,14.067],
      [0.233,6.705,14.064],
      [3.698,6.041,14.069],
      [-2.354,6.964,14.062],
      [-3.671,-6.181,14.188],
      [2.398,-6.791,14.192],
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
    line: [[-3.672,-6.184],[2.398,-6.794]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.89,0.64],[4.97,7.22,0.58],[8.12,10.36,0.58],[11.26,13.51,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.15,
    sill: true,
    ledge: 4.41,
  },
  {
    line: [[3.698,6.039],[-2.354,6.962]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.85,0.641],[4.93,7.15,0.58],[8.05,10.27,0.58],[11.17,13.39,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-11-amsterdam",
  name: "Den Texstraat 11 (Amsterdam)",
  description: "Den Texstraat 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00891/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
