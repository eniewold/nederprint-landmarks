// Pand 12177402 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012177402",
  origin: [120918.11,486380.22],
  groundHeight: 44.256,
  groundSamplePoints: [[-1.826,1.966],[-1.081,2.649],[-2.571,1.283],[-2.536,2.74]],
  groundNapM: 1.266,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120912,486374,120924,486386&WIDTH=24&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [2.425,0.43,2.31],
      [0.575,2.34,2.31],
      [-0.61,-2.35,2.31],
      [-0.61,-2.35,-0.55],
      [0.575,2.34,-0.55],
      [2.425,0.43,-0.55],
      [-2.405,-0.395,2.31],
      [-2.405,-0.395,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12177402-amsterdam", "Pand 12177402 (Amsterdam)", "Pand 12177402 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
