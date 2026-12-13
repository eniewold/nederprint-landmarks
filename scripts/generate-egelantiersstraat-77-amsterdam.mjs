// Egelantiersstraat 77 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168814",
  origin: [120596.13,487746.31],
  groundHeight: 43.349,
  groundSamplePoints: [[-1.886,5.494],[-3.233,5.019],[-0.539,5.97],[-2.236,6.484]],
  groundNapM: 0.359,
  parts: [
  {
    vertices: [
      [-4.129,3.277,-0.55],
      [1.181,5.182,-0.55],
      [1.259,5.179,-0.55],
      [4.099,-3.379,-0.55],
      [-1.207,-5.139,-0.55],
      [-2.649,3.809,-0.55],
      [-3.823,2.398,-0.55],
      [1.181,5.182,11.598],
      [-2.649,3.809,9.116],
      [-2.649,3.809,11.624],
      [-2.41,2.907,11.685],
      [4.099,-3.379,12.182],
      [1.259,5.179,11.599],
      [-4.129,3.277,9.121],
      [-1.207,-5.139,12.21],
      [-3.823,2.398,11.695],
    ],
    faces: [
      [3,1,2],
      [6,3,4],
      [6,0,5],
      [1,3,5],
      [3,6,5],
      [8,9,7],
      [1,5,8],
      [8,7,1],
      [9,8,10],
      [2,12,3],
      [11,3,12],
      [1,7,2],
      [12,2,7],
      [0,13,8],
      [8,5,0],
      [11,4,3],
      [4,11,14],
      [13,0,6],
      [6,15,13],
      [15,6,4],
      [4,14,15],
      [8,13,15],
      [15,10,8],
      [7,9,10],
      [11,12,10],
      [15,14,10],
      [7,10,12],
      [11,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.257,5.172],[-4.13,3.27]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.611],[4.5,6.71,0.611],[7.72,9.94,0.611]],
    depth: 0.41,
    arch: 0,
    crown: 10.58,
    sill: false,
    ledge: 3.83,
  },
  {
    line: [[-1.209,-5.146],[4.097,-3.387]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.85,0.601],[4.04,5.85,0.601],[6.86,8.67,0.601],[9.68,11.49,0.601]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-77-amsterdam",
  name: "Egelantiersstraat 77 (Amsterdam)",
  description: "Egelantiersstraat 77 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_003124/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
