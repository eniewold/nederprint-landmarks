// Ernest Staesstraat 21–23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251229",
  origin: [117766.89,487723.33],
  groundHeight: 43.664,
  groundSamplePoints: [[-2.172,-8.252],[0.281,-8.895],[-4.625,-7.608],[-2.438,-9.268]],
  groundNapM: 0.674,
  parts: [
  {
    vertices: [
      [-6.555,-5.697,-0.55],
      [-6.519,-5.56,-0.55],
      [-6.7,-5.514,-0.55],
      [-3.06,8.243,-0.55],
      [6.743,5.658,-0.55],
      [3.077,-8.223,-0.55],
      [3.077,-8.223,15.219],
      [6.743,5.658,15.325],
      [-3.06,8.243,15.337],
      [-6.7,-5.514,15.232],
      [-6.519,-5.56,15.232],
      [-6.555,-5.697,15.231],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [9,2,1],
      [1,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.736,-5.659],[3.077,-8.233]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.93,0.65],[6.94,8.8,0.65],[9.81,11.67,0.65],[12.68,14.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.19,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "ernest-staesstraat-2123-amsterdam",
  name: "Ernest Staesstraat 21–23",
  description: "De gevel aan de waterzijde is circa 10,14 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/29/TMX7316010203-002067/pano_0000_000341/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
