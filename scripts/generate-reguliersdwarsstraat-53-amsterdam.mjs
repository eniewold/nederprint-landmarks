// Reguliersdwarsstraat 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175554",
  origin: [121226.67,486618.82],
  groundHeight: 43.692,
  groundSamplePoints: [[-1.104,-5.12],[-2.209,-4.862],[0.001,-5.378],[-1.343,-6.142]],
  groundNapM: 0.702,
  parts: [
  {
    vertices: [
      [-1.402,4.318,-0.55],
      [3.017,3.285,-0.55],
      [1.414,-4.316,-0.55],
      [-3.006,-3.284,-0.55],
      [-1.025,-3.746,-0.55],
      [0.656,3.836,-0.55],
      [1.414,-4.316,7.155],
      [3.017,3.285,7.383],
      [0.656,3.836,10.876],
      [-1.402,4.318,7.456],
      [-3.006,-3.284,7.475],
      [-1.025,-3.746,10.764],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [1,7,6],
      [6,2,1],
      [5,8,7],
      [7,1,5],
      [9,0,3],
      [3,10,9],
      [10,3,4],
      [4,11,10],
      [0,9,5],
      [8,5,9],
      [6,4,2],
      [4,6,11],
      [8,9,10],
      [10,11,8],
      [7,8,11],
      [11,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.007,-3.289],[1.413,-4.321]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.55,0.72],[3.74,5.19,0.65],[6.2,7.65,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.29,
    sill: false,
    ledge: 3.07,
    top: {"center":2.27,"width":3.46,"peak":10.68,"eave":8.14,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-53-amsterdam",
  name: "Reguliersdwarsstraat 53 (Amsterdam)",
  description: "Reguliersdwarsstraat 53 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0002_000044/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
