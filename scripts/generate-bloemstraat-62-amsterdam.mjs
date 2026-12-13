// Bloemstraat 62 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170220",
  origin: [120517.45,487482.96],
  groundHeight: 43.901,
  groundSamplePoints: [[-2.441,6.673],[-1.066,7.178],[-3.815,6.167],[-2.803,7.658]],
  groundNapM: 0.911,
  parts: [
  {
    vertices: [
      [4.717,-4.495,-0.55],
      [-0.753,-6.398,-0.55],
      [-4.719,4.386,-0.55],
      [0.777,6.407,-0.55],
      [2.365,2.015,-0.55],
      [3.954,-2.383,-0.55],
      [-1.549,-4.233,-0.55],
      [-3.256,0.408,-0.55],
      [-1.549,-4.233,14.153],
      [-0.753,-6.398,11.615],
      [-3.256,0.408,13.977],
      [-3.256,0.408,11.289],
      [-4.719,4.386,11.226],
      [2.365,2.015,13.904],
      [2.365,2.015,11.259],
      [0.777,6.407,11.19],
      [4.717,-4.495,11.601],
      [3.954,-2.383,14.072],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [3,7,2],
      [7,3,4],
      [5,6,4],
      [7,4,6],
      [9,6,1],
      [6,9,8],
      [11,7,6],
      [11,8,10],
      [8,11,6],
      [12,2,7],
      [7,11,12],
      [11,10,13],
      [13,14,11],
      [3,15,4],
      [14,4,15],
      [2,12,15],
      [15,3,2],
      [16,1,0],
      [1,16,9],
      [5,17,16],
      [16,0,5],
      [14,13,17],
      [5,4,14],
      [14,17,5],
      [11,14,15],
      [15,12,11],
      [9,17,8],
      [17,9,16],
      [10,8,13],
      [17,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.756,-6.388],[4.714,-4.485]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.86,0.617],[4.05,5.86,0.617],[6.87,8.69,0.617],[9.7,11.52,0.617]],
    depth: 0.41,
    arch: 0,
    crown: 12.16,
    sill: false,
    ledge: 3.38,
  },
  {
    line: [[0.774,6.417],[-4.723,4.395]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.622],[3.8,5.37,0.622],[6.38,7.95,0.622],[8.96,10.52,0.622]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-62-amsterdam",
  name: "Bloemstraat 62 (Amsterdam)",
  description: "Bloemstraat 62 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0006_000129/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
