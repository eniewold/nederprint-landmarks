// Korte Niezel 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178006",
  origin: [121813.15,487531.65],
  groundHeight: 44.578,
  groundSamplePoints: [[-1.91,-3.33],[-2.867,-2.768],[-0.952,-3.893],[-2.442,-4.235]],
  groundNapM: 1.588,
  parts: [
  {
    vertices: [
      [0.69,-3.288,-0.55],
      [-3.141,-1.037,-0.55],
      [-0.726,3.256,-0.55],
      [3.146,1.08,-0.55],
      [-2.164,0.699,-0.55],
      [1.776,-1.355,-0.55],
      [1.167,-2.438,-0.55],
      [-2.71,-0.272,-0.55],
      [1.167,-2.438,13.382],
      [1.776,-1.355,14.271],
      [-0.726,3.256,12.486],
      [-2.164,0.699,14.142],
      [3.146,1.08,12.694],
      [-3.141,-1.037,11.141],
      [0.69,-3.288,10.938],
      [-2.227,-0.541,15.288],
      [-2.227,-0.541,13.35],
      [-1.75,0.484,14.156],
      [-1.75,0.484,15.659],
      [-2.71,-0.272,14.696],
      [-2.71,-0.272,13.345],
      [-2.164,0.699,15.153],
    ],
    faces: [
      [5,2,3],
      [6,0,1],
      [2,5,4],
      [7,6,1],
      [6,4,5],
      [4,6,7],
      [5,9,8],
      [8,6,5],
      [10,2,4],
      [4,11,10],
      [2,10,3],
      [12,3,10],
      [14,1,0],
      [1,14,13],
      [6,8,14],
      [14,0,6],
      [17,18,15],
      [15,16,17],
      [19,20,16],
      [16,15,19],
      [13,7,1],
      [7,13,20],
      [11,21,17],
      [18,17,21],
      [20,4,7],
      [11,19,21],
      [4,20,11],
      [19,11,20],
      [3,12,5],
      [9,5,12],
      [16,13,14],
      [14,8,16],
      [13,16,20],
      [18,19,15],
      [19,18,21],
      [16,8,9],
      [9,17,16],
      [10,11,17],
      [9,12,17],
      [10,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.141,-1.041],[0.689,-3.291]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.3,0.72],[4.38,6.19,0.58],[7.09,8.91,0.58],[9.81,11.62,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.26,
    sill: true,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-niezel-1-amsterdam",
  name: "Korte Niezel 1 (Amsterdam)",
  description: "Korte Niezel 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004084?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
