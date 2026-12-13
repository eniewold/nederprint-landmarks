// Binnen Dommersstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169325",
  origin: [120819.63,488448.37],
  groundHeight: 43.958,
  groundSamplePoints: [[3.074,-2.893],[4.328,-1.578],[1.819,-4.208],[3.833,-3.618]],
  groundNapM: 0.968,
  parts: [
  {
    vertices: [
      [0.349,4.611,-0.55],
      [4.607,0.673,-0.55],
      [-0.41,-4.587,-0.55],
      [-4.588,-0.725,-0.55],
      [-2.875,-2.309,-0.55],
      [2.115,2.978,-0.55],
      [2.115,2.978,13.765],
      [0.349,4.611,11.707],
      [4.607,0.673,10.366],
      [-4.588,-0.725,11.779],
      [-2.875,-2.309,13.773],
      [-0.41,-4.587,10.412],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.412,-4.591],[4.606,0.669]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.41,0.559],[4.6,6.9,0.559],[7.91,10.22,0.559]],
    depth: 0.41,
    arch: 0,
    crown: 10.86,
    sill: false,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-dommersstraat-24-12169325-amsterdam",
  name: "Binnen Dommersstraat 24 (Amsterdam)",
  description: "Binnen Dommersstraat 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track07_Sphere_00012/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002941?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
