// Eerste Lindendwarsstraat 6–10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172746",
  origin: [120756.5,488115.07],
  groundHeight: 43.471,
  groundSamplePoints: [[1.082,-3.989],[-1.31,-4.685],[3.474,-3.293],[1.375,-4.997]],
  groundNapM: 0.481,
  parts: [
  {
    vertices: [
      [-5.603,1.167,-0.55],
      [4.12,4.182,-0.55],
      [5.49,-1.288,-0.55],
      [-4.078,-4.072,-0.55],
      [-4.843,-1.444,-0.55],
      [4.807,1.437,-0.55],
      [-5.603,1.167,10.223],
      [-4.843,-1.444,13.971],
      [-4.078,-4.072,9.98],
      [4.12,4.182,10.055],
      [4.807,1.437,13.952],
      [5.49,-1.288,9.86],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [1,9,5],
      [10,5,9],
      [11,3,2],
      [3,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,9],
      [10,9,7],
      [8,10,7],
      [10,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.489,-1.301],[4.12,4.169]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.36,0.605],[4.55,6.82,0.605],[7.83,10.09,0.605]],
    depth: 0.41,
    arch: 0,
    crown: 10.73,
    sill: false,
    ledge: 3.88,
    top: {"center":2.82,"width":4.56,"peak":13.92,"eave":10.58,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.603,1.154],[-4.079,-4.085]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.43,0.589],[4.62,6.94,0.589],[7.95,10.28,0.589]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-lindendwarsstraat-610-amsterdam",
  name: "Eerste Lindendwarsstraat 6–10 (Amsterdam)",
  description: "Eerste Lindendwarsstraat 6–10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_1354_Track02_Sphere_00356/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002551?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
