// Video files for blog posts, by the id used in a post's video block.
// To link a video later: add the file to src/assets/videos/, import it here and add its id.
// Ids with no file show the poster with "Video coming soon".
import tadosHero from "@/assets/videos/tados-1080.mp4";

export const POST_VIDEOS: Record<string, string> = {
  "tados-hero": tadosHero,
  // "tados-accessories": tadosAccessories,
};
