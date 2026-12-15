import Instagram from "@components/Instagram";
import { Clock, Users } from "lucide-react";
import { formatTime, formatDuration, getEndTime } from "../lib/event-utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Badge } from "@components/ui/badge";
import { Event } from "../types/event";

const cleanInstagramHandle = (handle: string) => {
  return handle.replace("@", "");
};

const isInstagramLink = (url: string) => {
  return url.includes("instagram.com") || url.includes("instagram.fr");
};

const getReservationText = (reservationLink: string) => {
  if (isInstagramLink(reservationLink)) {
    return { text: "Réservation par message: ", linkText: "Ici" };
  }
  return { text: "Réservation: ", linkText: "Ici" };
};

export default function EventCard({ event }: { event: Event }) {
  const isFullyBooked = event.availability === "Complet";
  const reservation = event.reservationLink
    ? getReservationText(event.reservationLink)
    : null;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          {event.emoji && <span>{event.emoji}</span>}
          <CardTitle>
            {event.name}
            {isFullyBooked && <span className="ml-2">(complet)</span>}
          </CardTitle>
        </div>
        <CardDescription>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1">
              <Clock className="size-4" />
              <span>
                {formatTime(event.date)}-
                {getEndTime(event.date, event.duration)} (
                {formatDuration(event.duration)})
              </span>
            </div>
            {event.price !== undefined && (
              <Badge variant="outline">
                {event.price === 0 ? "Gratuit" : `${event.price}€`}
              </Badge>
            )}
          </div>
        </CardDescription>
      </CardHeader>

      {(event.description || event.reservationLink) && (
        <CardContent>
          {event.description && (
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {event.description}
              </ReactMarkdown>
            </div>
          )}
          {reservation && (
            <span className={isFullyBooked ? "line-through" : undefined}>
              {reservation.text}
              <a
                href={event.reservationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
                data-umami-event="Click on Event Reservation"
              >
                {reservation.linkText}
              </a>
            </span>
          )}
        </CardContent>
      )}

      {event.instructor && (
        <CardFooter>
          <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" aria-hidden="true">
                <Users />
              </Badge>
              <span>{event.instructor}</span>
            </div>
            {event.instagram && (
              <a
                href={`https://instagram.com/${cleanInstagramHandle(
                  event.instagram,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Suivre ${event.instructor} sur Instagram`}
                data-umami-event="Click on Instructor Instagram"
              >
                <Badge variant="secondary">
                  <Instagram aria-hidden="true" />
                  {event.instagram}
                </Badge>
              </a>
            )}
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
