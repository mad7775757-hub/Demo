import {useCallback, useEffect, useRef, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {Clock, ExternalLink, MapPin, Phone, Star} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

const INDIA_DEFAULT_CENTER = {lat: 20.5937, lng: 78.9629};

interface ResolvedPlace {
  name: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsUri?: string;
}

function isQuotaError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const candidate = err as {
    status?: unknown;
    code?: unknown;
    message?: unknown;
  };
  const statusStr = String(candidate.status ?? '');
  const codeStr = String(candidate.code ?? '');
  const messageStr = String(candidate.message ?? '');
  return (
    statusStr === '429' ||
    statusStr === 'RESOURCE_EXHAUSTED' ||
    statusStr === 'OVER_QUERY_LIMIT' ||
    codeStr === 'RESOURCE_EXHAUSTED' ||
    codeStr === 'OVER_QUERY_LIMIT' ||
    messageStr.includes('429') ||
    messageStr.includes('RESOURCE_EXHAUSTED') ||
    messageStr.includes('OVER_QUERY_LIMIT') ||
    messageStr.includes('Quota')
  );
}

interface BusinessPlaceMarkerProps {
  searchQuery: string;
  fallbackAddressQuery: string;
  directionsFallbackUrl: string;
  onResolved: (place: ResolvedPlace | null) => void;
  onLookupError: (message: string | null) => void;
}

function BusinessPlaceMarker({
  searchQuery,
  fallbackAddressQuery,
  directionsFallbackUrl,
  onResolved,
  onLookupError,
}: BusinessPlaceMarkerProps) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoWindowOpen, setInfoWindowOpen] = useState(true);

  const onResolvedRef = useRef(onResolved);
  const onLookupErrorRef = useRef(onLookupError);
  useEffect(() => {
    onResolvedRef.current = onResolved;
    onLookupErrorRef.current = onLookupError;
  });

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{key: string; promise: Promise<void>} | null>(null);

  const requestKey = `${searchQuery}||${fallbackAddressQuery}`;

  useEffect(() => {
    if (!placesLibrary || !map) return;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;

    const runSearch = async () => {
      try {
        const fields = [
          'displayName',
          'formattedAddress',
          'location',
          'googleMapsURI',
        ];

        let response = await placesLibrary.Place.searchByText({
          textQuery: searchQuery,
          fields,
          region: 'IN',
          language: 'en',
          maxResultCount: 1,
        });

        let candidate = response.places?.[0];

        if (!candidate?.location && fallbackAddressQuery) {
          response = await placesLibrary.Place.searchByText({
            textQuery: fallbackAddressQuery,
            fields,
            region: 'IN',
            language: 'en',
            maxResultCount: 1,
          });
          candidate = response.places?.[0];
        }

        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;

        const loc = candidate?.location;
        if (loc) {
          const coords: google.maps.LatLngLiteral = {
            lat: typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat),
            lng: typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng),
          };
          const resolved: ResolvedPlace = {
            name: SITE_CONFIG.businessName,
            formattedAddress:
              candidate?.formattedAddress ?? SITE_CONFIG.location,
            location: coords,
            googleMapsUri: candidate?.googleMapsURI ?? undefined,
          };
          setResolvedPlace(resolved);
          setInfoWindowOpen(true);
          onResolvedRef.current(resolved);
          onLookupErrorRef.current(null);
          map.panTo(coords);
          map.setZoom(16);
        } else {
          onResolvedRef.current(null);
          onLookupErrorRef.current(
            'Exact pin coordinates could not be resolved right now. Use the Google Maps link below to view directions.',
          );
        }
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onResolvedRef.current(null);
        onLookupErrorRef.current(
          'Unable to load interactive map pin right now. Please use the Google Maps directions link.',
        );
      } finally {
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
      }
    };

    if (inFlightRef.current?.key !== requestKey) {
      inFlightRef.current = {key: requestKey, promise: runSearch()};
    } else {
      void inFlightRef.current.promise;
    }

    return () => {
      cancelled = true;
    };
  }, [placesLibrary, map, requestKey, searchQuery, fallbackAddressQuery]);

  const handleCloseInfo = useCallback(() => setInfoWindowOpen(false), []);

  if (!resolvedPlace) return null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.location}
        title={resolvedPlace.name}
        onClick={() => setInfoWindowOpen(true)}
      >
        <Pin
          background="#12304A"
          borderColor="#FFFFFF"
          glyphColor="#16A6B6"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoWindowOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={handleCloseInfo}
        >
          <div className="p-1 text-[#263746] space-y-1.5">
            <p className="text-sm font-bold text-[#12304A]">
              {resolvedPlace.name}
            </p>
            <p className="text-xs font-semibold text-[#12304A] flex items-center gap-1">
              <span>{SITE_CONFIG.ratingValue}</span>
              <Star
                className="w-3 h-3 fill-[#16A6B6] text-[#16A6B6]"
                aria-hidden="true"
              />
              <span className="font-normal text-[#263746]/80">
                ({SITE_CONFIG.reviewCount} reviews)
              </span>
            </p>
            <p className="text-xs leading-relaxed text-[#263746]">
              {resolvedPlace.formattedAddress}
            </p>
            <p className="text-xs font-medium text-[#16A6B6]">
              {SITE_CONFIG.workingHours} · {SITE_CONFIG.phoneDisplay}
            </p>
            <a
              href={resolvedPlace.googleMapsUri ?? directionsFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#12304A] hover:text-[#16A6B6] underline pt-0.5"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function LocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [lookupNotice, setLookupNotice] = useState<string | null>(null);

  const directionsFallbackUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SITE_CONFIG.mapQuery,
  )}`;
  const activeDirectionsUrl =
    resolvedPlace?.googleMapsUri ?? directionsFallbackUrl;

  return (
    <div
      id="map"
      className="mt-12 sm:mt-14 bg-[#F6F9FB] border border-slate-200 rounded-xl overflow-hidden"
    >
      {/* Map Header Bar */}
      <div className="p-5 sm:p-6 border-b border-slate-200 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-lg sm:text-xl font-bold text-[#12304A]">
              {SITE_CONFIG.mapTitle}
            </h3>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold text-[#12304A] bg-slate-100 rounded-md">
              <span>{SITE_CONFIG.ratingValue}</span>
              <Star
                className="w-3 h-3 fill-[#16A6B6] text-[#16A6B6]"
                aria-hidden="true"
              />
              <span className="text-[#263746]/80 font-medium">
                ({SITE_CONFIG.reviewCount} reviews)
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold text-[#12304A] bg-[#16A6B6]/15 rounded-md">
              <Clock className="w-3.5 h-3.5 text-[#16A6B6]" aria-hidden="true" />
              <span>{SITE_CONFIG.workingHours}</span>
            </span>
          </div>
          <p className="text-sm text-[#263746] flex items-start gap-2">
            <MapPin
              className="w-4 h-4 text-[#16A6B6] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{SITE_CONFIG.location}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#12304A] bg-[#F6F9FB] border border-slate-200 hover:border-[#12304A] rounded-lg transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#16A6B6] shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>

          <a
            href={activeDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#12304A] hover:bg-[#193F61] rounded-lg transition-colors"
          >
            <span>Get Directions</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Interactive Map Canvas */}
      {apiKey ? (
        <div className="relative h-[340px] sm:h-[400px] w-full bg-slate-100">
          <APIProvider
            apiKey={apiKey}
            language="en"
            region="IN"
          >
            <GoogleMap
              defaultCenter={INDIA_DEFAULT_CENTER}
              defaultZoom={5}
              mapId="DEMO_MAP_ID"
              gestureHandling="cooperative"
              mapTypeControl={false}
              streetViewControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{width: '100%', height: '100%'}}
            >
              <BusinessPlaceMarker
                searchQuery={SITE_CONFIG.mapQuery}
                fallbackAddressQuery={SITE_CONFIG.fallbackAddressQuery}
                directionsFallbackUrl={directionsFallbackUrl}
                onResolved={setResolvedPlace}
                onLookupError={setLookupNotice}
              />
            </GoogleMap>
          </APIProvider>

          {lookupNotice && (
            <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-md bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-[#263746] shadow-sm">
              {lookupNotice}
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-[#12304A]">
            {SITE_CONFIG.businessName}
          </p>
          <p className="text-sm text-[#263746] max-w-lg mx-auto">
            {SITE_CONFIG.location}
          </p>
          <div>
            <a
              href={directionsFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#12304A] hover:bg-[#193F61] rounded-lg transition-colors"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
