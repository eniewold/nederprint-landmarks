// Marnixstraat 247 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173517",
  origin: [120297.89,487669.26],
  groundHeight: 44.294,
  groundSamplePoints: [[-4.045,1.599],[-4.99,-0.818],[-3.1,4.016],[-5.023,1.981]],
  groundNapM: 1.304,
  parts: [
  {
    vertices: [
      [0.901,-5.959,-0.55],
      [-4.674,-3.738,-0.55],
      [-0.894,5.93,-0.55],
      [4.683,3.714,-0.55],
      [4.549,3.371,-0.55],
      [1.04,-5.601,-0.55],
      [-4.604,-3.56,-0.55],
      [-0.481,5.766,-0.55],
      [-4.674,-3.738,13.004],
      [0.901,-5.959,12.868],
      [-0.481,5.766,13.464],
      [-0.481,5.766,13.947],
      [-0.613,5.517,13.904],
      [1.04,-5.601,13.458],
      [4.549,3.371,13.376],
      [-0.894,5.93,13.378],
      [4.683,3.714,13.329],
      [-4.604,-3.56,13.296],
      [4.549,3.371,13.903],
      [4.227,3.537,13.857],
      [-0.751,-2.241,17.301],
      [1.057,2.47,17.301],
    ],
    faces: [
      [6,0,1],
      [6,2,7],
      [7,3,4],
      [0,6,5],
      [4,6,7],
      [6,4,5],
      [9,1,0],
      [1,9,8],
      [11,12,10],
      [4,14,5],
      [13,5,14],
      [2,15,7],
      [10,7,15],
      [11,10,15],
      [7,10,16],
      [16,3,7],
      [8,6,1],
      [6,8,17],
      [17,2,6],
      [2,17,15],
      [5,13,9],
      [9,0,5],
      [14,18,19],
      [3,16,4],
      [14,4,16],
      [18,14,16],
      [13,20,17],
      [17,8,9],
      [9,13,17],
      [17,21,12],
      [12,11,15],
      [21,17,20],
      [17,12,15],
      [20,13,14],
      [19,21,14],
      [20,14,21],
      [12,21,19],
      [16,10,19],
      [19,18,16],
      [12,19,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.898,5.941],[-4.678,-3.727]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.82,0.505],[4.9,7.1,0.505],[8.0,10.2,0.505],[11.1,13.3,0.505]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.94,
    sill: true,
    ledge: 4.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-247-amsterdam",
  name: "Marnixstraat 247 (Amsterdam)",
  description: "Marnixstraat 247 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02155/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
