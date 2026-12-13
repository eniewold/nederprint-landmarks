// Leidsestraat 102 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174492",
  origin: [120678.94,486427.34],
  groundHeight: 44.391,
  groundSamplePoints: [[7.718,-9.558],[6.97,-10.111],[8.465,-9.004],[7.093,-8.714]],
  groundNapM: 1.401,
  parts: [
  {
    vertices: [
      [7.785,-6.537,-0.55],
      [4.796,-8.75,-0.55],
      [-7.784,6.709,-0.55],
      [-5.135,8.903,-0.55],
      [6.226,-7.691,-0.55],
      [-6.499,7.774,-0.55],
      [-6.499,7.774,3.775],
      [-7.784,6.709,3.726],
      [-5.135,8.903,9.453],
      [-6.499,7.774,9.709],
      [4.796,-8.75,3.618],
      [6.226,-7.691,3.67],
      [-2.351,2.861,9.633],
      [-2.351,2.861,3.744],
      [6.226,-7.691,9.508],
      [7.785,-6.537,9.227],
      [-2.64,3.635,3.756],
      [-2.64,3.635,9.602],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [2,7,5],
      [6,5,7],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [10,1,4],
      [4,11,10],
      [14,13,11],
      [13,14,12],
      [3,8,15],
      [15,0,3],
      [10,2,1],
      [2,10,7],
      [11,4,0],
      [11,15,14],
      [15,11,0],
      [17,6,16],
      [6,17,9],
      [17,16,13],
      [13,12,17],
      [10,11,13],
      [6,7,16],
      [13,16,7],
      [10,13,7],
      [8,9,17],
      [14,15,12],
      [17,12,15],
      [8,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.795,-8.735],[7.785,-6.522]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.61,
    sill: false,
    ledge: null,
    top: {"center":1.86,"width":2.64,"peak":9.5,"eave":3.46,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsestraat-102-amsterdam",
  name: "Leidsestraat 102 (Amsterdam)",
  description: "Leidsestraat 102 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0954_Track13_Sphere_00054/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004157?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
