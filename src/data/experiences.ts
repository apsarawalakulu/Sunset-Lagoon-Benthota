import { images } from "./siteConfig";

export const experiences = [
  {
    id: "river-safari",
    category: "The river",
    title: "River Safari",
    description: "Explore the peaceful waters of the Bentota River while surrounded by tropical scenery.",
    image: {
      src: "https://res.cloudinary.com/qegkbvkj/image/upload/v1796625466/Serene_Riverboat_Journey.png",
      alt: images.introduction.alt,
      width: images.introduction.width,
      height: images.introduction.height,
    },
  },
  {
    id: "mangrove-adventure",
    category: "Hidden waterways",
    title: "Mangrove Adventure",
    description: "Discover the fascinating mangrove ecosystem and the quiet channels woven through it.",
    image: {
      src: "https://res.cloudinary.com/qegkbvkj/image/upload/v1791553856/xiwiehfij7ngnbwpb0dm.jpg",
      alt: images.mangroves.alt,
      width: images.mangroves.width,
      height: images.mangroves.height,
    },
  },
  {
    id: "wildlife-discovery",
    category: "Nature encounters",
    title: "Wildlife Discovery",
    description: "Experience Sri Lanka’s riverside wildlife and natural environment at the river’s own pace.",
    image: images.wildlife,
  },
] as const;