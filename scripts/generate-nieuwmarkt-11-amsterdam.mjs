// Nieuwmarkt 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181818",
  origin: [121887.19,487285.36],
  groundHeight: 44.775,
  groundSamplePoints: [[-5.002,5.031],[-4.437,6.428],[-5.567,3.633],[-5.975,5.425]],
  groundNapM: 1.785,
  parts: [
  {
    vertices: [
      [4.318,-6.832,-0.55],
      [-4.834,1.709,-0.55],
      [-4.881,1.729,-0.55],
      [-2.62,7.319,-0.55],
      [5.907,-5.804,-0.55],
      [-3.057,6.239,-0.55],
      [4.311,-3.348,-0.55],
      [1.845,-4.524,-0.55],
      [4.318,-6.832,12.081],
      [5.907,-5.804,11.772],
      [-3.057,6.239,15.08],
      [-4.881,1.729,14.793],
      [-2.62,7.319,12.216],
      [4.311,-3.348,12.904],
      [4.311,-3.348,11.818],
      [-4.834,1.709,14.795],
      [1.845,-4.524,12.266],
      [1.845,-4.524,14.953],
      [2.745,-4.562,12.138],
      [2.745,-4.562,15.006],
      [3.725,-3.802,11.937],
      [3.725,-3.802,15.095],
    ],
    faces: [
      [6,5,3],
      [6,4,0],
      [5,1,2],
      [7,6,0],
      [6,1,5],
      [1,6,7],
      [9,0,4],
      [0,9,8],
      [11,5,2],
      [5,11,10],
      [12,3,5],
      [5,10,12],
      [3,12,14],
      [14,6,3],
      [13,14,12],
      [6,14,9],
      [9,4,6],
      [16,1,7],
      [16,17,15],
      [1,16,15],
      [11,2,1],
      [1,15,11],
      [19,16,18],
      [16,19,17],
      [21,18,20],
      [18,21,19],
      [8,7,0],
      [7,8,16],
      [13,20,14],
      [20,13,21],
      [13,12,10],
      [10,21,13],
      [18,8,20],
      [18,16,8],
      [14,20,9],
      [9,20,8],
      [17,19,21],
      [10,11,15],
      [17,21,15],
      [10,15,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.62,7.319],[-4.881,1.73]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.02,0.635],[5.1,7.44,0.58],[8.34,10.68,0.58],[11.58,13.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.56,
    sill: true,
    ledge: 4.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwmarkt-11-amsterdam",
  name: "Nieuwmarkt 11 (Amsterdam)",
  description: "Nieuwmarkt 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003878?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
