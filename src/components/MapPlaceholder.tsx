interface MapPlaceholderProps {
  lat?: number;
  lng?: number;
  address: string;
}

/**
 * Map placeholder — replace with Google Maps or Mapbox when ready.
 * To use Google Maps, add VITE_GOOGLE_MAPS_KEY to your .env
 */
const MapPlaceholder = ({ address }: MapPlaceholderProps) => {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-secondary border border-border">
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <p className="font-body text-sm text-muted-foreground text-center max-w-xs">{address}</p>
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-primary text-primary-foreground font-body text-xs font-semibold rounded-sm hover:bg-primary/90 transition-all tracking-wide uppercase"
        >
          View on Google Maps
        </a>
      </div>
    </div>
  );
};

export default MapPlaceholder;
