// Hekelveld 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179066",
  origin: [121536.53,487890.93],
  groundHeight: 44.89,
  groundSamplePoints: [[1.777,-3.919],[4.247,-3.158],[-0.693,-4.68],[2.086,-4.923]],
  groundNapM: 1.9,
  parts: [
  {
    vertices: [
      [-3.56,-4.166,-0.55],
      [-5.379,1.946,-0.55],
      [2.71,3.834,-0.55],
      [6.32,-1.122,-0.55],
      [5.169,-1.516,-0.55],
      [-4.497,-1.019,-0.55],
      [4.533,1.332,-0.55],
      [4.533,1.332,15.505],
      [2.71,3.834,13.129],
      [6.32,-1.122,13.18],
      [5.169,-1.516,13.143],
      [-3.56,-4.166,13.122],
      [-4.497,-1.019,15.788],
      [-5.379,1.946,13.205],
    ],
    faces: [
      [5,1,2],
      [4,6,3],
      [5,4,0],
      [6,5,2],
      [4,5,6],
      [2,8,6],
      [7,6,8],
      [6,7,9],
      [9,3,6],
      [10,4,3],
      [3,9,10],
      [11,0,4],
      [4,10,11],
      [11,5,0],
      [5,11,12],
      [1,13,8],
      [8,2,1],
      [13,1,5],
      [5,12,13],
      [9,7,10],
      [11,10,12],
      [7,12,10],
      [7,8,12],
      [13,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.561,-4.151],[6.32,-1.107]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.7,0.603],[4.78,6.88,0.58],[7.78,9.89,0.58],[10.79,12.9,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.54,
    sill: true,
    ledge: 4.22,
  },
  {
    line: [[6.32,-1.107],[2.709,3.849]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.73,0.642],[4.81,6.95,0.58],[7.85,9.98,0.58],[10.88,13.01,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hekelveld-1-amsterdam",
  name: "Hekelveld 1 (Amsterdam)",
  description: "Hekelveld 1 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00001/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003365?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
