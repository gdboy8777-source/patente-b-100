import { redirect } from "next/navigation";

// L'app "Patente B 100/100" è un unico file HTML offline (patente/ → public/patente-B-100.html).
// Next.js la serve come file statico; la home reindirizza lì.
export default function HomePage() {
  redirect("/patente-B-100.html");
}
