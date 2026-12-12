// Tussen de Bogen 46 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177047",
  origin: [120885.79,488657.9],
  groundHeight: 44.418,
  groundSamplePoints: [[3.05,3.381],[0.428,5.811],[5.673,0.95],[3.764,4.151]],
  groundNapM: 1.428,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":236,"delta":[0.03,0.06,0.09],"roofFraction":1.0,"measured":6.39,"model":6.4},
  courts: 0,
  parts: [
  {
    vertices: [
      [-7.378,2.48,5.0003],
      [3.111,-7.244,4.9249],
      [7.377,-2.471,4.9423],
      [7.377,-2.471,-0.55],
      [3.111,-7.244,-0.55],
      [-7.378,2.48,-0.55],
      [-3.112,7.252,5.0177],
      [-3.112,7.252,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [6,0,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.377,-2.471],[-3.112,7.252]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.27,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.91,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-46-amsterdam",
  name: "Tussen de Bogen 46",
  description: "De gevel aan de waterzijde is circa 14,3 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000229/equirectangular/panorama_4000.jpg"],
});
