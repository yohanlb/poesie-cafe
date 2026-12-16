import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface BackLinkProps {
  href: "/" | "/agenda";
}

export default function BackLink({ href }: BackLinkProps) {
  return (
    <div className="pt-8 pb-4">
      <Link
        href={href}
        aria-label={href === "/" ? "Retour à l’accueil" : "Retour à l’agenda"}
        className="inline-flex items-center gap-2 text-lg text-white/80 hover:text-white transition-colors underline-offset-2 hover:underline cursor-pointer"
        data-umami-event="Click on Back"
      >
        <ArrowLeft size={16} />
        Retour
      </Link>
    </div>
  );
}
