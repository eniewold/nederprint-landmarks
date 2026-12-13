// Pand 12179071 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012179071",
  origin: [121518.92,487967.94],
  groundHeight: 45.037,
  groundSamplePoints: [[-2.063,-0.643],[-3.026,-1.062],[-1.881,-1.061],[-2.844,-1.48]],
  groundNapM: 2.047,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121515,487964,121523,487972&WIDTH=16&HEIGHT=16&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.915,0.105,9.128],
      [-0.55,-0.73,9.128],
      [0.905,-0.15,9.128],
      [0.905,-0.15,-0.55],
      [-0.55,-0.73,-0.55],
      [-0.915,0.105,-0.55],
      [0.55,0.745,9.128],
      [0.55,0.745,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12179071-amsterdam", "Pand 12179071 (Amsterdam)", "Pand 12179071 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
