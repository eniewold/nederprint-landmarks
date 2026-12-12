// Wethouder Van Wijckstraat 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012087969",
  origin: [128155.83,478627.0],
  groundHeight: 42.157,
  groundSamplePoints: [[0.006,-5.903],[-1.337,-5.902],[1.349,-5.903],[0.006,-6.953]],
  groundNapM: -0.833,
  parts: [
  {
    vertices: [
      [2.694,-4.564,-0.55],
      [-2.68,-4.564,-0.55],
      [-2.709,4.53,-0.55],
      [2.695,4.529,-0.55],
      [2.695,2.12,-0.55],
      [2.695,0.378,-0.55],
      [-2.68,-4.564,5.465],
      [2.694,-4.564,5.479],
      [2.695,0.378,5.48],
      [1.949,1.681,8.255],
      [1.949,1.681,5.479],
      [2.695,0.378,8.237],
      [2.695,4.529,5.481],
      [-2.709,4.53,5.467],
      [2.695,2.12,8.237],
      [2.695,2.12,5.481],
    ],
    faces: [
      [2,3,4],
      [1,5,0],
      [5,1,2],
      [5,2,4],
      [6,1,0],
      [0,7,6],
      [5,8,7],
      [7,0,5],
      [11,10,8],
      [10,11,9],
      [2,13,3],
      [12,3,13],
      [6,2,1],
      [2,6,13],
      [10,9,14],
      [14,15,10],
      [3,12,15],
      [15,4,3],
      [15,14,11],
      [5,4,8],
      [15,11,8],
      [15,8,4],
      [7,8,6],
      [13,6,10],
      [15,12,10],
      [10,6,8],
      [13,10,12],
      [14,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.68,-4.552],[2.693,-4.553]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.44,0.72],[3.63,4.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.43,
    sill: false,
    ledge: 2.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-80-amsterdam",
  name: "Wethouder Van Wijckstraat 80",
  description: "De gevel aan de waterzijde is circa 5,37 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/07/19/TMX7316010203-000848/pano_0000_002404/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
