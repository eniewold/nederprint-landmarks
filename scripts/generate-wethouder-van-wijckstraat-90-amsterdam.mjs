// Wethouder Van Wijckstraat 90 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012148788",
  origin: [128182.81,478626.99],
  groundHeight: 42.176,
  groundSamplePoints: [[-0.006,-5.897],[-1.351,-5.897],[1.339,-5.898],[-0.006,-6.948]],
  groundNapM: -0.814,
  parts: [
  {
    vertices: [
      [-2.693,4.536,-0.55],
      [2.694,4.535,-0.55],
      [2.685,-4.56,-0.55],
      [-2.694,-4.559,-0.55],
      [2.694,4.535,5.452],
      [-2.693,4.536,5.463],
      [2.685,-4.56,5.438],
      [-2.694,-4.559,5.449],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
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
    line: [[-2.695,-4.547],[2.684,-4.548]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.43,0.72],[3.62,4.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.4,
    sill: false,
    ledge: 2.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-90-amsterdam",
  name: "Wethouder Van Wijckstraat 90",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/06/09/TMX7316010203-002163/pano_0000_006113/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
