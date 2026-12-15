import Instagram from "@components/Instagram";
import { Clock, Users } from "lucide-react";
import { formatDate, formatTime, formatDuration, getEndTime } from "../lib/event-utils";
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
import { cn } from "@components/lib/utils";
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
    <Card
      className={cn(
        "border-gray-200 backdrop-blur-md hover:bg-gray-50 transition-colors",
        isFullyBooked ? "bg-gray-100" : "bg-white"
      )}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {event.emoji && <span className="text-3xl">{event.emoji}</span>}
            <CardTitle className="text-gray-900 text-3xl font-normal">
              <h3>
                {event.name}
                {isFullyBooked && (
                  <span className="text-red-600 font-medium text-xl ml-2">
                    (complet)
                  </span>
                )}
              </h3>
            </CardTitle>
          </div>
        </div>
        <CardDescription className="text-gray-600">
          <div className="flex flex-wrap gap-2 text-base">
            <div className="flex items-center gap-1 text-gray-700">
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
                className="bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200"
              >
                {event.price === 0 ? "Gratuit" : `${event.price}€`}
              </Badge>
            )}
          </div>
        </CardDescription>
      </CardHeader>

      {(event.description || event.reservationLink) && (
        <CardContent>
          <div className="text-gray-700 text-base leading-relaxed text-left">
            {event.description && (
              <div className="prose prose-base prose-neutral max-w-none">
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
                        : "text-blue-600 hover:text-blue-800"
                    )}
                    data-umami-event="Click on Event Reservation"
                  >
                    {reservation.linkText}
                  </a>
                </span>
              </>
            )}
          </div>
        </CardContent>
      )}

      <CardFooter className="w-full">
        {event.instructor && (
          <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="size-8 bg-gray-100 rounded-full flex p-0 border-0"
                aria-hidden="true"
              >
                <Users className="size-4 text-gray-600" />
              </Badge>
              <span className="text-lg font-normal text-gray-900">
                {event.instructor}
              </span>
            </div>
            {event.instagram && (
              <a
                href={`https://instagram.com/${cleanInstagramHandle(
                  event.instagram
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${event.instagram} – Suivre ${event.instructor.trim()} sur Instagram`}
                data-umami-event="Click on Instructor Instagram"
              >
                <Badge
                  variant="secondary"
                  className="flex gap-1.5 bg-purple-100 hover:bg-purple-200 text-purple-800 border-0 px-3 py-1.5 rounded-full transition-colors"
                >
                  <Instagram
                    className="size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-lg font-normal leading-none">
                    {event.instagram}
                  </span>
                </Badge>
              </a>
            )}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
