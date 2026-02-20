import { useEffect, useRef, useState, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store';
import { MapControls } from './MapControls';
import { generateHeatmapData } from '@/data/mockData';
import { mockCities } from '@/data/mockData';
import type { City } from '@/types';

interface MapContainerProps {
  city?: City;
  className?: string;
  height?: string;
}

const mapContainerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '28px',
};

const mapOptions = {
  styles: [
    { elementType: 'geometry', stylers: [{ color: '#0E111A' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#07080B' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#A6AAB8' }] },
    {
      featureType: 'administrative.locality',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#F4F6FA' }],
    },
    {
      featureType: 'poi',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#A6AAB8' }],
    },
    {
      featureType: 'poi.park',
      elementType: 'geometry',
      stylers: [{ color: '#1a2a1a' }],
    },
    {
      featureType: 'road',
      elementType: 'geometry',
      stylers: [{ color: '#1a1d26' }],
    },
    {
      featureType: 'road',
      elementType: 'geometry.stroke',
      stylers: [{ color: '#07080B' }],
    },
    {
      featureType: 'road.highway',
      elementType: 'geometry',
      stylers: [{ color: '#2a2d36' }],
    },
    {
      featureType: 'transit',
      elementType: 'geometry',
      stylers: [{ color: '#1a1d26' }],
    },
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [{ color: '#0a1628' }],
    },
    {
      featureType: 'water',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#4a6a88' }],
    },
  ],
  disableDefaultUI: true,
  zoomControl: false,
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: false,
};

export function MapContainer({ city, className, height = '100%' }: MapContainerProps) {
  const mapRef = useRef<google.maps.Map | null>(null);
  const [heatmapData, setHeatmapData] = useState<google.maps.LatLng[]>([]);
  const heatmapLayerRef = useRef<google.maps.visualization.HeatmapLayer | null>(null);
  
  const { 
    map: mapState, 
    setMapCenter, 
    setMapZoom,
    toggleHeatmap,
    toggleGrid,
    toggleFogOfWar,
  } = useAppStore();
  
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
    libraries: ['visualization'],
  });

  // Use NYC as default if no city provided
  const activeCity = city || mockCities[0];

  useEffect(() => {
    if (activeCity && isLoaded) {
      // Generate mock heatmap data
      const points = generateHeatmapData(activeCity, 150);
      setHeatmapData(points.map(p => new google.maps.LatLng(p.lat, p.lng)));
    }
  }, [activeCity, isLoaded]);

  // Manage heatmap layer
  useEffect(() => {
    if (!isLoaded || !mapRef.current || heatmapData.length === 0) return;

    if (mapState.heatmapVisible) {
      if (!heatmapLayerRef.current) {
        heatmapLayerRef.current = new google.maps.visualization.HeatmapLayer({
          data: heatmapData,
          radius: 25,
          opacity: 0.7,
          gradient: [
            'rgba(7, 8, 11, 0)',
            'rgba(57, 255, 20, 0.2)',
            'rgba(57, 255, 20, 0.4)',
            'rgba(57, 255, 20, 0.6)',
            'rgba(0, 212, 170, 0.8)',
            'rgba(57, 255, 20, 1)',
          ],
          dissipating: true,
          maxIntensity: 5,
        });
      }
      heatmapLayerRef.current.setMap(mapRef.current);
    } else {
      if (heatmapLayerRef.current) {
        heatmapLayerRef.current.setMap(null);
      }
    }

    return () => {
      if (heatmapLayerRef.current) {
        heatmapLayerRef.current.setMap(null);
      }
    };
  }, [isLoaded, mapState.heatmapVisible, heatmapData]);

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  const onUnmount = useCallback(() => {
    mapRef.current = null;
  }, []);

  const onCenterChanged = useCallback(() => {
    // Disabled to prevent infinite loop - map state is controlled by props
    // if (mapRef.current) {
    //   const center = mapRef.current.getCenter();
    //   if (center) {
    //     setMapCenter({ lat: center.lat(), lng: center.lng() });
    //   }
    // }
  }, []);

  const onZoomChanged = useCallback(() => {
    // Disabled to prevent infinite loop - map state is controlled by props
    // if (mapRef.current) {
    //   setMapZoom(mapRef.current.getZoom() || 12);
    // }
  }, []);

  if (loadError) {
    return (
      <div 
        className={cn(
          'glass-card flex items-center justify-center',
          className
        )}
        style={{ height }}
      >
        <div className="text-center">
          <p className="text-[#A6AAB8]">Failed to load Google Maps</p>
          <p className="text-sm text-[#A6AAB8]/60 mt-1">Please check your API key</p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div 
        className={cn(
          'glass-card flex items-center justify-center',
          className
        )}
        style={{ height }}
      >
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-[#39FF14] border-t-transparent rounded-full animate-spin" />
          <span className="text-[#A6AAB8]">Loading map...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative', className)} style={{ height }}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={mapState.center}
        zoom={mapState.zoom}
        options={mapOptions}
        onLoad={onLoad}
        onUnmount={onUnmount}
        onCenterChanged={onCenterChanged}
        onZoomChanged={onZoomChanged}
      >
        {/* City Center Marker */}
        <Marker
          position={{ lat: activeCity.centerLat, lng: activeCity.centerLng }}
          icon={{
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#39FF14',
            fillOpacity: 1,
            strokeColor: '#07080B',
            strokeWeight: 2,
          }}
        />
      </GoogleMap>
      
      {/* Map Controls */}
      <MapControls
        heatmapVisible={mapState.heatmapVisible}
        gridVisible={mapState.gridVisible}
        fogVisible={mapState.fogOfWarVisible}
        onToggleHeatmap={toggleHeatmap}
        onToggleGrid={toggleGrid}
        onToggleFog={toggleFogOfWar}
      />
      
      {/* City Info Overlay */}
      <div className="absolute bottom-6 left-6 z-10">
        <div className="glass-strong px-4 py-3 rounded-2xl">
          <h3 className="text-lg font-bold text-[#F4F6FA] font-[family-name:var(--font-heading)]">
            {activeCity.name}
          </h3>
          <p className="text-sm text-[#A6AAB8]">{activeCity.country}</p>
        </div>
      </div>
      
      {/* Exploration Percentage Badge */}
      <div className="absolute top-6 right-6 z-10">
        <div className="glass-strong px-4 py-2 rounded-full flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#39FF14] animate-pulse" />
          <span className="text-sm font-medium text-[#F4F6FA]">
            12% Explored
          </span>
        </div>
      </div>
    </div>
  );
}

export default MapContainer;
