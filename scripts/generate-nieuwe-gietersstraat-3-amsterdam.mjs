// Nieuwe Gietersstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173497",
  origin: [120392.09,488004.61],
  groundHeight: 44.334,
  groundSamplePoints: [[2.227,5.731],[0.663,6.35],[3.79,5.112],[2.613,6.707]],
  groundNapM: 1.344,
  parts: [
  {
    vertices: [
      [-3.59,-3.939,-0.55],
      [-4.501,-2.149,-0.55],
      [-1.397,5.714,-0.55],
      [4.856,3.24,-0.55],
      [1.299,-5.779,-0.55],
      [1.01,-5.649,-0.55],
      [-4.501,-2.149,15.343],
      [-3.59,-3.939,15.316],
      [1.01,-5.649,15.299],
      [-1.397,5.714,15.472],
      [4.856,3.24,15.446],
      [1.299,-5.779,15.298],
    ],
    faces: [
      [3,1,2],
      [5,3,4],
      [1,5,0],
      [1,3,5],
      [7,1,0],
      [1,7,6],
      [8,0,5],
      [0,8,7],
      [6,2,1],
      [2,6,9],
      [2,9,10],
      [10,3,2],
      [11,5,4],
      [5,11,8],
      [3,10,11],
      [11,4,3],
      [6,7,8],
      [10,9,6],
      [8,11,10],
      [10,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.857,3.238],[-1.397,5.713]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.92,0.518],[4.11,6.01,0.518],[7.02,8.93,0.518],[9.94,11.85,0.518],[12.86,14.77,0.518]],
    depth: 0.41,
    arch: 0,
    crown: 15.41,
    sill: false,
    ledge: 3.44,
  },
  {
    line: [[-3.59,-3.94],[1.3,-5.78]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.89,0.567],[4.08,5.96,0.567],[6.97,8.85,0.567],[9.86,11.74,0.567],[12.75,14.63,0.567]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-gietersstraat-3-amsterdam",
  name: "Nieuwe Gietersstraat 3 (Amsterdam)",
  description: "Nieuwe Gietersstraat 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/31/TMX7316010203-002924/pano_0009_000013/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003905?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
