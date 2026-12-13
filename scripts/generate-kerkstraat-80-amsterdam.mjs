// Kerkstraat 80 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177639",
  origin: [120888.47,486427.26],
  groundHeight: 44.589,
  groundSamplePoints: [[4.55,5.415],[6.028,5.365],[5.32,6.129],[6.736,4.602]],
  groundNapM: 1.599,
  parts: [
  {
    vertices: [
      [-2.743,-2.624,-0.55],
      [-2.525,-2.422,-0.55],
      [-3.909,-1.107,-0.55],
      [2.851,5.246,-0.55],
      [5.684,2.192,-0.55],
      [-1.246,-4.167,-0.55],
      [4.195,3.796,-0.55],
      [-1.246,-4.167,9.407],
      [5.684,2.192,9.315],
      [2.851,5.246,9.255],
      [-3.909,-1.107,9.399],
      [-2.525,-2.422,12.256],
      [-2.743,-2.624,12.258],
      [4.195,3.796,12.219],
    ],
    faces: [
      [1,3,6],
      [1,4,5],
      [5,0,1],
      [3,1,2],
      [4,1,6],
      [8,5,4],
      [5,8,7],
      [2,10,9],
      [9,3,2],
      [10,2,1],
      [1,11,10],
      [7,0,5],
      [0,7,12],
      [6,13,8],
      [8,4,6],
      [3,9,6],
      [13,6,9],
      [0,12,11],
      [11,1,0],
      [10,11,9],
      [13,9,11],
      [8,13,11],
      [12,7,11],
      [8,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.685,2.206],[2.852,5.26]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.59,0.72],[4.67,6.56,0.58],[7.46,9.34,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.98,
    sill: true,
    ledge: 4.11,
    top: {"center":2.08,"width":3.09,"peak":12.37,"eave":9.83,"form":"tuit","depth":0.17},
  },
  {
    line: [[-1.246,-4.167],[5.684,2.192]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.59,0.559],[4.67,6.56,0.559],[7.46,9.35,0.559]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-80-amsterdam",
  name: "Kerkstraat 80 (Amsterdam)",
  description: "Kerkstraat 80 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0954_Track17_Sphere_00026/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
