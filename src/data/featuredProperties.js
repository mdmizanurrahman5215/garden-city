import skyVillaImg from "../assets/features/features1.png";
import emeraldResidenceImg from "../assets/features/features2.png";
import crownPenthouseImg from "../assets/features/features3.png";

export const propertyCategories = [
  "All Estates",
  "Sky Villas",
  "Penthouses",
  "Garden Residences",
  "Duplexes",
];

export const featuredProperties = [
  {
    id: "asmi-signature-sky-villa",
    index: "01",
    tag: "01 / SIGNATURE ESTATE",
    title: "ASMI SIGNATURE SKY VILLA",
    location: "Block A, Bashundhara R/A, Dhaka",
    price: "৳ 4.50 CR",
    category: "Sky Villas",
    status: "READY TO MOVE",
    beds: 4,
    baths: 5,
    area: "3,450 sq ft",
    image: skyVillaImg,
  },
  {
    id: "emerald-garden-residence",
    index: "02",
    tag: "ONGOING • ROOFTOP GARDEN",
    title: "EMERALD GARDEN RESIDENCE",
    location: "Sector 7, Uttara, Dhaka",
    price: "৳ 2.85 CR",
    category: "Garden Residences",
    status: "ONGOING",
    beds: 3,
    baths: 4,
    area: "2,150 sq ft",
    image: emeraldResidenceImg,
  },
  {
    id: "the-crown-penthouse",
    index: "03",
    tag: "UPCOMING • INFINITY POOL",
    title: "THE CROWN PENTHOUSE",
    location: "Gulshan 2, Dhaka",
    price: "৳ 7.20 CR",
    category: "Penthouses",
    status: "UPCOMING",
    beds: 5,
    baths: 6,
    area: "4,800 sq ft",
    image: crownPenthouseImg,
  },
];