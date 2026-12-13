// Kalverstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175346",
  origin: [121292.23,487236.21],
  groundHeight: 44.505,
  groundSamplePoints: [[-12.736,-0.011],[-12.72,-1.351],[-12.753,1.328],[-13.786,-0.024]],
  groundNapM: 1.515,
  parts: [
  {
    vertices: [
      [-11.356,-2.685,-0.55],
      [-11.422,2.672,-0.55],
      [11.611,2.521,-0.55],
      [11.563,-2.565,-0.55],
      [8.086,2.545,-0.55],
      [7.973,-2.583,-0.55],
      [7.973,-2.583,6.899],
      [11.563,-2.565,7.017],
      [7.973,-2.583,10.112],
      [8.086,2.545,6.935],
      [8.086,2.545,10.085],
      [-11.422,2.672,10.113],
      [-11.356,-2.685,10.141],
      [11.611,2.521,7.05],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [6,5,3],
      [3,7,6],
      [9,10,8],
      [8,6,9],
      [1,11,9],
      [9,4,1],
      [10,9,11],
      [11,1,0],
      [0,12,11],
      [6,0,5],
      [6,8,12],
      [0,6,12],
      [2,13,7],
      [7,3,2],
      [4,9,2],
      [13,2,9],
      [10,11,8],
      [12,8,11],
      [6,7,9],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-11.42,2.684],[-11.353,-2.673]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.45,3.55,0.58],[4.54,6.46,0.58],[7.8,9.72,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.08,
    sill: true,
    ledge: 4.15,
  },
  {
    line: [[11.565,-2.553],[11.614,2.533]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.71,0.553],[4.79,6.34,0.553]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kalverstraat-21-amsterdam",
  name: "Kalverstraat 21 (Amsterdam)",
  description: "Kalverstraat 21 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01063/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003948?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
