// Oostenburgerpark 26–46 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180776",
  origin: [123487.62,486884.37],
  groundHeight: 44.662,
  groundSamplePoints: [[4.199,6.052],[0.566,7.92],[7.833,4.184],[4.679,6.986]],
  groundNapM: 1.672,
  parts: [
  {
    vertices: [
      [-3.688,8.586,-0.55],
      [10.846,1.114,-0.55],
      [1.521,-8.147,-0.55],
      [-9.402,-2.531,-0.55],
      [10.846,1.114,15.008],
      [-3.688,8.586,15.03],
      [1.521,-8.147,14.996],
      [-9.402,-2.531,15.013],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [7,0,3],
      [0,7,5],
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
    line: [[10.849,1.116],[-3.685,8.587]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.83,0.635],[4.02,5.84,0.635],[6.85,8.67,0.635],[9.68,11.5,0.635],[12.51,14.33,0.635]],
    depth: 0.41,
    arch: 0,
    crown: 14.97,
    sill: false,
    ledge: 3.35,
  },
  {
    line: [[-9.399,-2.53],[1.525,-8.146]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.83,0.67],[4.02,5.84,0.65],[6.85,8.66,0.65],[9.67,11.49,0.65],[12.5,14.32,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgerpark-2646-amsterdam",
  name: "Oostenburgerpark 26–46 (Amsterdam)",
  description: "Oostenburgerpark 26–46 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01369/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001667?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
