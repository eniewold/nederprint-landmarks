// Blankenstraat 121–123 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180849",
  origin: [123867.09,487011.66],
  groundHeight: 43.933,
  groundSamplePoints: [[3.884,-3.961],[3.082,-4.758],[4.685,-3.164],[4.624,-4.706]],
  groundNapM: 0.943,
  parts: [
  {
    vertices: [
      [4.535,-1.408,-0.55],
      [1.329,-4.596,-0.55],
      [-4.329,1.061,-0.55],
      [-2.67,2.709,-0.55],
      [-3.234,3.274,-0.55],
      [-1.688,4.812,-0.55],
      [-2.718,2.661,-0.55],
      [2.946,-2.989,-0.55],
      [-2.67,2.709,15.667],
      [-2.718,2.661,15.766],
      [-3.234,3.274,15.657],
      [-1.688,4.812,12.492],
      [4.535,-1.408,12.6],
      [-4.329,1.061,12.468],
      [2.946,-2.989,15.854],
      [1.329,-4.596,12.546],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [0,3,5],
      [1,6,7],
      [6,3,7],
      [8,3,6],
      [6,9,8],
      [10,4,3],
      [3,8,10],
      [4,10,11],
      [11,5,4],
      [5,11,0],
      [12,0,11],
      [2,13,6],
      [9,6,13],
      [12,7,0],
      [7,12,14],
      [15,1,7],
      [7,14,15],
      [13,2,1],
      [1,15,13],
      [8,9,14],
      [11,10,8],
      [14,12,11],
      [11,8,14],
      [13,15,14],
      [14,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.329,-4.597],[4.535,-1.41]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.63,0.72],[4.71,6.76,0.58],[7.66,9.72,0.58],[10.62,12.67,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.31,
    sill: true,
    ledge: 4.15,
    top: {"center":2.26,"width":3.44,"peak":15.82,"eave":13.16,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-121123-amsterdam",
  name: "Blankenstraat 121–123 (Amsterdam)",
  description: "Blankenstraat 121–123 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00045/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
