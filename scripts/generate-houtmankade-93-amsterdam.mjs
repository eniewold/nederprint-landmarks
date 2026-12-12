// Houtmankade 93 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172103",
  origin: [120766.25,488905.93],
  groundHeight: 44.165,
  groundSamplePoints: [[-6.836,2.872],[-7.372,1.598],[-6.3,4.147],[-7.804,3.279]],
  groundNapM: 1.175,
  parts: [
  {
    vertices: [
      [4.512,-4.898,-0.55],
      [-6.663,-0.197,-0.55],
      [-4.519,4.901,-0.55],
      [6.652,0.202,-0.55],
      [6.432,0.294,-0.55],
      [3.28,-4.38,-0.55],
      [-5.046,3.649,-0.55],
      [-5.046,3.649,16.584],
      [-6.663,-0.197,16.644],
      [-4.519,4.901,14.172],
      [4.512,-4.898,14.288],
      [6.652,0.202,14.31],
      [3.28,-4.38,16.708],
      [6.432,0.294,14.302],
      [6.432,0.294,14.744],
      [6.147,-0.015,15.002],
      [4.944,-0.521,16.648],
    ],
    faces: [
      [4,3,0],
      [6,5,1],
      [6,2,4],
      [5,4,0],
      [5,6,4],
      [7,6,1],
      [1,8,7],
      [9,2,6],
      [6,7,9],
      [3,11,10],
      [10,0,3],
      [8,1,5],
      [5,12,8],
      [2,9,4],
      [13,4,9],
      [10,5,0],
      [5,10,12],
      [14,13,15],
      [13,14,11],
      [3,4,13],
      [13,11,3],
      [16,7,12],
      [8,12,7],
      [7,16,9],
      [13,9,15],
      [16,15,9],
      [12,10,15],
      [15,16,12],
      [11,14,15],
      [11,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.52,4.898],[-6.664,-0.2]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.27,0.65],[7.28,9.32,0.65],[10.33,12.37,0.65],[13.38,15.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.05,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-93-amsterdam",
  name: "Houtmankade 93",
  description: "De gevel aan de waterzijde is circa 5,53 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003799/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
