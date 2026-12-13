// Egelantiersstraat 174–176 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170111",
  origin: [120501.39,487731.87],
  groundHeight: 43.639,
  groundSamplePoints: [[-2.228,6.996],[-4.763,6.202],[0.307,7.79],[-2.542,7.998]],
  groundNapM: 0.649,
  parts: [
  {
    vertices: [
      [-6.892,4.11,-0.55],
      [3.198,7.442,-0.55],
      [6.993,-4.05,-0.55],
      [-3.311,-7.451,-0.55],
      [3.198,7.442,11.326],
      [-6.892,4.11,11.356],
      [6.993,-4.05,11.359],
      [-3.311,-7.451,11.389],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.315,-7.441],[6.99,-4.04]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.65,0.623],[3.84,5.45,0.623],[6.46,8.07,0.623],[9.08,10.68,0.623]],
    depth: 0.41,
    arch: 0,
    crown: 11.32,
    sill: false,
    ledge: 3.17,
  },
  {
    line: [[3.194,7.453],[-6.895,4.12]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.64,0.614],[3.83,5.43,0.614],[6.44,8.04,0.614],[9.05,10.65,0.614]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-174176-amsterdam",
  name: "Egelantiersstraat 174–176 (Amsterdam)",
  description: "Egelantiersstraat 174–176 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00833/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
