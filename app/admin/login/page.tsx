import { permanentRedirect } from "next/navigation";

export default function AdminLoginRedirectPage() {
  permanentRedirect("/login");
}
