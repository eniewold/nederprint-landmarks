// Boomstraat 90 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173575",
  origin: [120694.27,488025.0],
  groundHeight: 43.506,
  groundSamplePoints: [[-1.599,5.319],[-2.632,5.008],[-0.566,5.629],[-1.901,6.324]],
  groundNapM: 0.516,
  parts: [
  {
    vertices: [
      [-3.276,3.417,-0.55],
      [0.857,4.66,-0.55],
      [3.282,-3.408,-0.55],
      [1.381,-3.963,-0.55],
      [1.253,-3.524,-0.55],
      [-0.49,-4.509,-0.55],
      [-0.86,-4.617,-0.55],
      [-0.985,4.106,-0.55],
      [0.857,4.66,6.218],
      [-0.985,4.106,8.749],
      [-0.49,-4.509,6.344],
      [1.253,-3.524,8.635],
      [3.282,-3.408,6.022],
      [-3.276,3.417,5.945],
      [-0.86,-4.617,5.892],
      [1.381,-3.963,8.629],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [0,5,6],
      [4,0,7],
      [1,4,7],
      [0,4,5],
      [7,9,8],
      [8,1,7],
      [10,5,4],
      [4,11,10],
      [1,8,12],
      [12,2,1],
      [14,0,6],
      [0,14,13],
      [12,3,2],
      [3,12,15],
      [0,13,7],
      [9,7,13],
      [14,6,5],
      [5,10,14],
      [15,4,3],
      [4,15,11],
      [13,10,11],
      [11,9,13],
      [10,13,14],
      [8,9,12],
      [15,12,11],
      [11,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.86,-4.63],[3.281,-3.419]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.52,0.72],[4.6,6.04,0.58]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-90-amsterdam",
  name: "Boomstraat 90 (Amsterdam)",
  description: "Boomstraat 90 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00116/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
