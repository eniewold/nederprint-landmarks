// Wethouder Van Wijckstraat 40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132910",
  origin: [128065.62,478619.34],
  groundHeight: 42.084,
  groundSamplePoints: [[-0.885,-6.405],[-1.852,-6.408],[0.084,-6.403],[-0.882,-7.455]],
  groundNapM: -0.906,
  parts: [
  {
    vertices: [
      [-2.807,4.868,-0.55],
      [2.893,4.86,-0.55],
      [2.881,-4.457,-0.55],
      [1.047,-4.462,-0.55],
      [1.048,-5.061,-0.55],
      [-2.823,-5.071,-0.55],
      [2.882,-4.074,-0.55],
      [-2.822,-4.265,-0.55],
      [-2.823,-5.071,2.94],
      [1.048,-5.061,2.944],
      [1.047,-4.462,2.876],
      [2.881,-4.457,2.878],
      [2.882,-4.074,2.835],
      [-2.822,-4.265,2.85],
      [2.893,4.86,8.247],
      [-2.807,4.868,8.261],
      [-2.822,-4.265,8.303],
      [2.882,-4.074,8.288],
    ],
    faces: [
      [3,6,2],
      [3,4,5],
      [3,7,0],
      [3,1,6],
      [7,3,5],
      [1,3,0],
      [8,5,4],
      [4,9,8],
      [3,10,4],
      [9,4,10],
      [10,3,2],
      [2,11,10],
      [6,12,2],
      [11,2,12],
      [13,7,5],
      [5,8,13],
      [0,15,14],
      [14,1,0],
      [13,0,7],
      [13,16,15],
      [0,13,15],
      [1,14,12],
      [12,6,1],
      [17,12,14],
      [17,13,12],
      [13,17,16],
      [10,11,12],
      [8,9,10],
      [12,13,10],
      [8,10,13],
      [14,15,17],
      [16,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.824,-5.06],[2.881,-4.446]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.22,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
    top: {"center":2.87,"width":4.66,"peak":8.3,"eave":2.71,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-40-amsterdam",
  name: "Wethouder Van Wijckstraat 40",
  description: "De gevel aan de waterzijde is circa 5,74 m breed met tuitgevel. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00342/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
