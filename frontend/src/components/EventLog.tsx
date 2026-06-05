import { ValueChangedEvent } from "../hooks/useSimpleStorage";
import { shortenAddress } from "../utils/ethereum";

interface EventLogProps {
  events: ValueChangedEvent[];
}

/** Shows recent ValueChanged events for frontend event-listening practice. */
export function EventLog({ events }: EventLogProps) {
  return (
    <section className="events-card">
      <div>
        <p className="eyebrow">Events</p>
        <h2>ValueChanged</h2>
      </div>

      {events.length === 0 ? (
        <p className="muted">Write to the contract to see events appear here.</p>
      ) : (
        <ul className="event-list">
          {events.map((event) => (
            <li key={`${event.transactionHash}-${event.newValue}`} className="event-item">
              <div>
                <strong>{event.oldValue} → {event.newValue}</strong>
                <p className="muted">by {shortenAddress(event.updater)}</p>
              </div>
              <div className="event-meta">
                <span>block {event.blockNumber}</span>
                <span>{shortenAddress(event.transactionHash)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
