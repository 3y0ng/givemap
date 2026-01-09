import { memo } from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

interface ZoomControlsProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  minZoom: number;
  maxZoom: number;
  className?: string;
}

export const ZoomControls = memo(function ZoomControls({
  zoom,
  onZoomChange,
  onZoomIn,
  onZoomOut,
  onReset,
  minZoom,
  maxZoom,
  className,
}: ZoomControlsProps) {
  return (
    <div className={cn('flex flex-col gap-1 animate-fade-in-up', className)}>
      <Button
        variant="secondary"
        size="icon"
        onClick={onZoomIn}
        disabled={zoom >= maxZoom}
        className="glass-panel hud-bracket h-9 w-9 shadow-md hover:shadow-lg transition-shadow"
      >
        <Plus className="h-4 w-4" />
      </Button>
      
      <div className="glass-panel px-2 py-3 flex flex-col items-center">
        <Slider
          value={[zoom]}
          onValueChange={(value) => onZoomChange(value[0])}
          min={minZoom}
          max={maxZoom}
          step={0.1}
          orientation="vertical"
          className="h-20 cursor-pointer"
        />
      </div>
      
      <Button
        variant="secondary"
        size="icon"
        onClick={onZoomOut}
        disabled={zoom <= minZoom}
        className="glass-panel hud-bracket h-9 w-9 shadow-md hover:shadow-lg transition-shadow"
      >
        <Minus className="h-4 w-4" />
      </Button>
      
      <Button
        variant="secondary"
        size="icon"
        onClick={onReset}
        className="glass-panel hud-bracket h-9 w-9 shadow-md hover:shadow-lg transition-shadow mt-1"
        title="Reset view"
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
    </div>
  );
});
