// Wethouder Van Wijckstraat 92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073545",
  origin: [128188.34,478626.99],
  groundHeight: 42.168,
  groundSamplePoints: [[-0.008,-5.899],[1.412,-5.899],[-1.427,-5.898],[-0.008,-6.948]],
  groundNapM: -0.822,
  parts: [
  {
    vertices: [
      [-2.845,-4.56,-0.55],
      [-2.836,4.535,-0.55],
      [2.589,4.541,-0.55],
      [2.59,4.448,-0.55],
      [2.841,4.45,-0.55],
      [2.832,-4.56,-0.55],
      [-2.836,4.535,5.447],
      [-2.845,-4.56,5.459],
      [2.832,-4.56,5.465],
      [2.589,4.541,5.453],
      [2.59,4.448,5.453],
      [2.841,4.45,5.453],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [7,0,5],
      [5,8,7],
      [1,6,2],
      [9,2,6],
      [9,10,2],
      [3,2,10],
      [3,10,11],
      [11,4,3],
      [4,11,5],
      [8,5,11],
      [6,7,10],
      [10,9,6],
      [8,11,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.846,-4.548],[2.831,-4.549]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.43,0.72],[3.62,4.78,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.42,
    sill: false,
    ledge: 2.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-92-amsterdam",
  name: "Wethouder Van Wijckstraat 92",
  description: "De gevel aan de waterzijde is circa 5,68 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/06/09/TMX7316010203-002163/pano_0000_006114/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
