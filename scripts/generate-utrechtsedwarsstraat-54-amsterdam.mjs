// Utrechtsedwarsstraat 54 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178508",
  origin: [121694.78,486036.05],
  groundHeight: 44.432,
  groundSamplePoints: [[-2.4,7.986],[-0.928,8.455],[-3.871,7.516],[-2.719,8.986]],
  groundNapM: 1.442,
  parts: [
  {
    vertices: [
      [-0.771,-7.665,-0.55],
      [-0.963,-6.986,-0.55],
      [-4.932,5.762,-0.55],
      [0.955,7.641,-0.55],
      [4.81,-6.019,-0.55],
      [-4.484,5.904,-0.55],
      [0.992,7.508,-0.55],
      [2.372,-6.739,-0.55],
      [-0.963,-6.986,12.556],
      [-0.771,-7.665,12.539],
      [2.372,-6.739,16.497],
      [-4.932,5.762,12.478],
      [4.81,-6.019,13.369],
      [-4.484,5.904,13.045],
      [0.992,7.508,13.092],
      [0.955,7.641,12.94],
      [-0.794,3.715,16.536],
    ],
    faces: [
      [5,3,6],
      [6,4,7],
      [7,0,1],
      [1,2,5],
      [1,6,7],
      [6,1,5],
      [9,1,0],
      [1,9,8],
      [9,0,7],
      [7,10,9],
      [11,2,1],
      [1,8,11],
      [12,7,4],
      [7,12,10],
      [2,11,5],
      [13,5,11],
      [3,15,6],
      [14,6,15],
      [5,13,15],
      [15,3,5],
      [6,14,4],
      [12,4,14],
      [11,16,13],
      [16,11,8],
      [8,9,10],
      [16,8,10],
      [16,14,13],
      [15,13,14],
      [16,10,12],
      [12,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.954,7.639],[-4.932,5.76]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.64,3.8,0.645],[4.48,6.58,0.58],[7.48,9.58,0.58],[10.48,12.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.49,
    sill: true,
    ledge: 4.2,
  },
  {
    line: [[-0.771,-7.667],[4.81,-6.021]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.8,0.619],[4.88,7.05,0.58],[7.95,10.13,0.58],[11.03,13.21,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-54-amsterdam",
  name: "Utrechtsedwarsstraat 54 (Amsterdam)",
  description: "Utrechtsedwarsstraat 54 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01428/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
