import { redirect } from "next/navigation";

/** This content now lives on the home page; the route stays so old links keep working. */
export default function Page() {
  redirect("/#contact");
}
