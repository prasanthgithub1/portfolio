import Link from "next/link";
import { ArrowRight } from "@/components/Icons";

export default function NotFound() {
  return <div className="not-found section-shell"><p className="eyebrow">404 error</p><h1>That page could not be found.</h1><p>The route may have changed, or the requested project does not exist.</p><Link className="primary-button" href="/">Return Home <ArrowRight className="icon" /></Link></div>;
}
