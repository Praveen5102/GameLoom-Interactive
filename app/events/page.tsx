"use client";

import Image from "next/image";
import Link from "next/link";
import "./events.css";

export default function EventsPage() {
  return (
    <div className="events-page">
      <div className="purple-gradient-background">
        <div className="events-inner-wrapper">
          <h1 className="events-header">Events</h1>
          <p className="events-description">
            GameLoom hosts and participates in various events to foster
            community engagement and showcase our platform capabilities.
          </p>
        </div>
      </div>
    </div>
  );
}
