import Instagram from "@components/Instagram";
import { Clock, Users } from "lucide-react";
import {
  formatDate,
  formatTime,
  formatDuration,
  getEndTime,
} from "../lib/event-utils";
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
import { cn } from "cn";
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
    <Card
      data-booked={isFullyBooked}
      className="event-card transition-colors hover:bg-gray-50"
    >
      <CardHeader>
        <div className="flex items-center gap-3">
          {event.emoji && <span>{event.emoji}</span>}
          <CardTitle className="text-xl">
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
              <Badge
                variant="outline"
                className="border-blue-200 bg-blue-100 text-blue-800 hover:bg-blue-200"
              >
                {event.price === 0 ? "Gratuit" : `${event.price}€`}
              </Badge>
            )}
          </div>
        </CardDescription>
      </CardHeader>

      {(event.description || event.reservationLink) && (
        <CardContent>
          {event.description && (
            <div className="prose max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {event.description}
              </ReactMarkdown>
            </div>
          )}
          {reservation && (
            <>
              {event.description && <br />}
              <span
                className={cn(isFullyBooked && "line-through text-gray-500")}
              >
                {reservation.text}
                <a
                  href={event.reservationLink}
                  aria-label={`Ici – Réserver l’atelier « ${event.name} » du ${formatDate(event.date)} à ${formatTime(event.date)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "underline",
                    isFullyBooked
                      ? "line-through text-gray-500"
                      : "text-blue-600 hover:text-blue-800",
                  )}
                  data-umami-event="Click on Event Reservation"
                >
                  {reservation.linkText}
                </a>
              </span>
            </>
          )}
        </CardContent>
      )}

      {event.instructor && (
        <CardFooter>
          <div className="flex w-full flex-col gap-3 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="bg-gray-100 text-gray-600"
                aria-hidden="true"
              >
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
                aria-label={`${event.instagram} – Suivre ${event.instructor.trim()} sur Instagram`}
                data-umami-event="Click on Instructor Instagram"
              >
                <Badge
                  variant="secondary"
                  className="bg-purple-100 text-purple-800 hover:bg-purple-200"
                >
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