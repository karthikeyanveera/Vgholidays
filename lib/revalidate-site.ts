import { revalidatePath, revalidateTag } from "next/cache";

export function revalidateEntireSite() {
  revalidateTag("site-content");
  revalidateTag("packages");
  revalidateTag("destinations");
  revalidateTag("tours");
  revalidateTag("images");
  revalidateTag("site-settings");
  revalidatePath("/", "layout");
}