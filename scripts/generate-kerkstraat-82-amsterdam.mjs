// Kerkstraat 82 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177392",
  origin: [120892.11,486424.79],
  groundHeight: 44.596,
  groundSamplePoints: [[5.148,3.313],[5.214,4.787],[4.51,5.547],[5.918,4.026]],
  groundNapM: 1.606,
  parts: [
  {
    vertices: [
      [2.044,4.662,-0.55],
      [4.861,1.62,-0.55],
      [-1.998,-4.671,-0.55],
      [-4.886,-1.697,-0.55],
      [2.582,4.082,-0.55],
      [3.421,3.176,-0.55],
      [-3.432,-3.193,-0.55],
      [-4.321,-2.277,-0.55],
      [-3.432,-3.193,10.629],
      [-1.998,-4.671,8.047],
      [2.044,4.662,9.785],
      [-4.886,-1.697,9.814],
      [-4.321,-2.277,9.372],
      [4.861,1.62,7.912],
      [3.421,3.176,10.57],
      [2.582,4.082,9.353],
    ],
    faces: [
      [2,5,1],
      [5,2,6],
      [7,3,0],
      [5,6,4],
      [4,6,7],
      [4,7,0],
      [9,6,2],
      [6,9,8],
      [3,11,10],
      [10,0,3],
      [12,3,7],
      [3,12,11],
      [13,2,1],
      [2,13,9],
      [5,14,13],
      [13,1,5],
      [4,15,5],
      [14,5,15],
      [12,7,6],
      [6,8,12],
      [0,10,15],
      [15,4,0],
      [8,9,14],
      [13,14,9],
      [8,14,15],
      [15,12,8],
      [11,12,10],
      [15,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.862,1.635],[2.045,4.676]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.18,0.72],[4.26,5.87,0.58],[6.77,8.38,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.02,
    sill: true,
    ledge: 3.7,
  },
  {
    line: [[-4.885,-1.682],[-1.997,-4.657]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.24,0.72],[4.32,5.97,0.58],[6.87,8.52,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-82-amsterdam",
  name: "Kerkstraat 82 (Amsterdam)",
  description: "Kerkstraat 82 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0954_Track17_Sphere_00026/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
