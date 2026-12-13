// Anjeliersstraat 89 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174599",
  origin: [120688.06,487868.59],
  groundHeight: 43.629,
  groundSamplePoints: [[-4.085,12.29],[-5.196,11.902],[-2.974,12.679],[-4.431,13.281]],
  groundNapM: 0.639,
  parts: [
  {
    vertices: [
      [-5.86,10.246,-0.55],
      [-1.416,11.799,-0.55],
      [5.852,-10.22,-0.55],
      [1.394,-11.729,-0.55],
      [5.691,-9.732,-0.55],
      [3.398,-11.106,-0.55],
      [-3.601,11.036,-0.55],
      [-1.416,11.799,11.003],
      [-3.601,11.036,14.437],
      [3.398,-11.106,8.072],
      [5.852,-10.22,8.466],
      [5.691,-9.732,8.867],
      [-5.86,10.246,10.886],
      [1.394,-11.729,11.051],
      [3.398,-11.106,14.163],
      [3.201,-10.484,8.581],
      [3.201,-10.484,14.17],
      [5.691,-9.732,10.757],
      [3.346,-10.44,14.394],
      [3.346,-10.44,8.598],
    ],
    faces: [
      [5,4,2],
      [4,3,0],
      [4,0,6],
      [4,6,1],
      [3,4,5],
      [6,8,7],
      [7,1,6],
      [9,5,2],
      [2,10,9],
      [4,11,10],
      [10,2,4],
      [12,0,3],
      [3,13,12],
      [15,16,14],
      [14,9,15],
      [9,3,5],
      [9,14,13],
      [3,9,13],
      [0,12,6],
      [8,6,12],
      [1,7,11],
      [11,4,1],
      [17,11,7],
      [17,19,11],
      [19,17,18],
      [16,15,19],
      [19,18,16],
      [12,18,8],
      [16,12,13],
      [13,14,16],
      [18,12,16],
      [17,7,8],
      [8,18,17],
      [10,11,19],
      [15,9,19],
      [10,19,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.417,11.793],[-5.861,10.239]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.75,0.509],[3.94,5.65,0.509],[6.66,8.37,0.509],[9.38,11.09,0.509]],
    depth: 0.41,
    arch: 0,
    crown: 11.73,
    sill: false,
    ledge: 3.27,
    top: {"center":2.35,"width":3.63,"peak":14.42,"eave":11.58,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-89-amsterdam",
  name: "Anjeliersstraat 89 (Amsterdam)",
  description: "Anjeliersstraat 89 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/17/TMX7316010203-002043/pano_0000_003372/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
