// Nassaukade 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012236645",
  origin: [120139.96,487602.49],
  groundHeight: 43.547,
  groundSamplePoints: [[8.054,-3.178],[7.443,-4.692],[8.665,-1.665],[9.028,-3.572]],
  groundNapM: 0.557,
  parts: [
  {
    vertices: [
      [5.584,-5.709,-0.55],
      [-8.0,-0.379,-0.55],
      [-5.578,5.684,-0.55],
      [-4.216,5.172,-0.55],
      [8.029,0.345,-0.55],
      [6.898,0.79,-0.55],
      [4.623,-5.332,-0.55],
      [-7.612,0.591,-0.55],
      [-7.612,0.591,17.957],
      [-8.0,-0.379,15.587],
      [-4.216,5.172,18.391],
      [-5.578,5.684,18.387],
      [5.584,-5.709,15.939],
      [8.029,0.345,16.054],
      [4.623,-5.332,15.43],
      [4.623,-5.332,16.264],
      [4.752,-4.984,16.274],
      [5.016,-4.275,16.294],
      [5.016,-4.275,17.992],
      [6.898,0.79,18.415],
      [6.898,0.79,16.437],
    ],
    faces: [
      [6,4,0],
      [7,6,1],
      [7,2,3],
      [4,6,5],
      [3,6,7],
      [5,6,3],
      [9,7,1],
      [7,9,8],
      [2,11,3],
      [10,3,11],
      [8,2,7],
      [2,8,11],
      [4,13,12],
      [12,0,4],
      [14,15,16],
      [18,16,17],
      [14,1,6],
      [1,14,9],
      [14,6,0],
      [14,12,15],
      [12,14,0],
      [3,10,20],
      [20,5,3],
      [19,20,10],
      [20,19,18],
      [18,17,20],
      [5,20,13],
      [13,4,5],
      [8,14,16],
      [16,18,8],
      [14,8,9],
      [11,8,10],
      [19,10,18],
      [8,18,10],
      [15,12,16],
      [17,16,12],
      [13,20,17],
      [13,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.58,-5.7],[8.025,0.354]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.51,0.72],[4.59,6.63,0.58],[7.53,9.57,0.58],[10.47,12.51,0.58],[13.41,15.45,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.09,
    sill: true,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-106-amsterdam",
  name: "Nassaukade 106",
  description: "De gevel aan de waterzijde is circa 6,53 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01464/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
