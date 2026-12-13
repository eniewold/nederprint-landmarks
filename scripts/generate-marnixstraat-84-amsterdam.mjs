// Marnixstraat 84 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174066",
  origin: [120427.1,488062.87],
  groundHeight: 44.177,
  groundSamplePoints: [[6.245,-2.426],[5.696,-3.832],[6.794,-1.02],[7.223,-2.808]],
  groundNapM: 1.187,
  parts: [
  {
    vertices: [
      [-3.87,4.742,-0.55],
      [6.086,0.878,-0.55],
      [3.888,-4.745,-0.55],
      [-6.105,-0.848,-0.55],
      [-4.89,2.19,-0.55],
      [6.035,0.748,-0.55],
      [4.054,-4.321,-0.55],
      [6.035,0.748,13.054],
      [6.035,0.748,13.192],
      [5.944,0.783,13.196],
      [6.086,0.878,13.045],
      [-3.87,4.742,13.312],
      [4.054,-4.321,13.097],
      [-6.105,-0.848,12.789],
      [3.888,-4.745,12.661],
      [-4.89,2.19,16.224],
      [4.054,-4.321,13.14],
      [3.158,-0.998,16.073],
    ],
    faces: [
      [6,3,4],
      [5,0,1],
      [3,6,2],
      [0,5,4],
      [6,4,5],
      [7,8,9],
      [1,10,5],
      [7,5,10],
      [8,7,10],
      [0,11,10],
      [10,1,0],
      [5,7,6],
      [12,6,7],
      [14,3,2],
      [3,14,13],
      [11,0,4],
      [4,15,11],
      [13,4,3],
      [4,13,15],
      [12,16,14],
      [2,6,14],
      [12,14,6],
      [12,17,16],
      [10,11,9],
      [9,8,10],
      [15,17,11],
      [9,11,17],
      [13,14,17],
      [17,15,13],
      [16,17,14],
      [7,9,17],
      [17,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.889,-4.747],[6.086,0.877]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.71,0.636],[4.79,6.9,0.58],[7.8,9.91,0.58],[10.81,12.93,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.57,
    sill: true,
    ledge: 4.23,
  },
  {
    line: [[-3.87,4.74],[-6.104,-0.85]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.79,0.634],[4.87,7.04,0.58],[7.94,10.11,0.58],[11.01,13.18,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-84-amsterdam",
  name: "Marnixstraat 84 (Amsterdam)",
  description: "Marnixstraat 84 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00150/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
