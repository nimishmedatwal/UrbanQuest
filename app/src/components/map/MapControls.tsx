import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { Layers, Grid3X3, CloudFog } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MapControlsProps {
  heatmapVisible: boolean;
  gridVisible: boolean;
  fogVisible: boolean;
  onToggleHeatmap: () => void;
  onToggleGrid: () => void;
  onToggleFog: () => void;
}

export function MapControls({
  heatmapVisible,
  gridVisible,
  fogVisible,
  onToggleHeatmap,
  onToggleGrid,
  onToggleFog,
}: MapControlsProps) {
  return (
    <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
      <GlassCard variant="strong" className="p-2 flex flex-col gap-1">
        <ControlButton
          icon={Layers}
          label="Heatmap"
          active={heatmapVisible}
          onClick={onToggleHeatmap}
        />
        <ControlButton
          icon={Grid3X3}
          label="Grid"
          active={gridVisible}
          onClick={onToggleGrid}
        />
        <ControlButton
          icon={CloudFog}
          label="Fog"
          active={fogVisible}
          onClick={onToggleFog}
        />
      </GlassCard>
    </div>
  );
}

interface ControlButtonProps {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
}

function ControlButton({ icon: Icon, label, active, onClick }: ControlButtonProps) {
  return (
    <motion.button
      className={cn(
        'flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200',
        active 
          ? 'bg-[rgba(57,255,20,0.15)] text-[#39FF14]' 
          : 'bg-transparent text-[#A6AAB8] hover:bg-[rgba(244,246,250,0.05)]'
      )}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="w-4 h-4 flex items-center justify-center">
        {/* @ts-ignore */}
        <Icon className="w-4 h-4" />
      </span>
      <span className="text-xs font-medium">{label}</span>
      <span 
        className={cn(
          'w-2 h-2 rounded-full ml-1 transition-colors',
          active ? 'bg-[#39FF14]' : 'bg-[rgba(166,170,184,0.3)]'
        )} 
      />
    </motion.button>
  );
}

export default MapControls;
