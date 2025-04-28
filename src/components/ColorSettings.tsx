import React from 'react';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { ColorSettings as ColorSettingsType } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Paintbrush } from 'lucide-react';

interface ColorSettingsProps {
  colorSettings: ColorSettingsType;
  onChange: (newColors: Partial<ColorSettingsType>) => void;
}

const ColorSettings: React.FC<ColorSettingsProps> = ({ colorSettings, onChange }) => {
  const [localSettings, setLocalSettings] = React.useState<ColorSettingsType>(colorSettings);
  
  const handleHueChange = (color: keyof ColorSettingsType, value: number[]) => {
    // Parse the current color to get saturation and lightness
    const currentColor = localSettings[color];
    const [_, saturation, lightness] = currentColor.split(' ');
    
    // Update with new hue but keep saturation and lightness
    const newColor = `${value[0]} ${saturation} ${lightness}`;
    
    setLocalSettings(prev => ({ ...prev, [color]: newColor }));
  };
  
  const handleSaturationChange = (color: keyof ColorSettingsType, value: number[]) => {
    const currentColor = localSettings[color];
    const [hue, _, lightness] = currentColor.split(' ');
    
    const newColor = `${hue} ${value[0]}% ${lightness}`;
    
    setLocalSettings(prev => ({ ...prev, [color]: newColor }));
  };
  
  const handleLightnessChange = (color: keyof ColorSettingsType, value: number[]) => {
    const currentColor = localSettings[color];
    const [hue, saturation, _] = currentColor.split(' ');
    
    const newColor = `${hue} ${saturation} ${value[0]}%`;
    
    setLocalSettings(prev => ({ ...prev, [color]: newColor }));
  };
  
  const handleSaveChanges = () => {
    onChange(localSettings);
  };

  const parseHSL = (hslString: string) => {
    const [hue, saturation, lightness] = hslString.split(' ');
    return {
      hue: parseInt(hue, 10),
      saturation: parseInt(saturation, 10),
      lightness: parseInt(lightness, 10),
    };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Paintbrush className="h-5 w-5" />
          Color Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {Object.entries(localSettings).map(([key, value]) => {
          const colorKey = key as keyof ColorSettingsType;
          const { hue, saturation, lightness } = parseHSL(value);
          
          return (
            <div key={key} className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="capitalize">{key}</Label>
                <div 
                  className="w-10 h-10 rounded-full border"
                  style={{ backgroundColor: `hsl(${value})` }}
                  aria-label={`${key} color preview`}
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Hue</span>
                  <span className="text-sm font-mono">{hue}°</span>
                </div>
                <Slider
                  value={[hue]}
                  min={0}
                  max={359}
                  step={1}
                  onValueChange={(value) => handleHueChange(colorKey, value)}
                  className="[&>span:nth-child(1)]:bg-gradient-to-r [&>span:nth-child(1)]:from-red-500 [&>span:nth-child(1)]:via-yellow-500 [&>span:nth-child(1)]:via-green-500 [&>span:nth-child(1)]:via-blue-500 [&>span:nth-child(1)]:to-violet-500"
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Saturation</span>
                  <span className="text-sm font-mono">{saturation}%</span>
                </div>
                <Slider
                  value={[saturation]}
                  min={0}
                  max={100}
                  step={1}
                  onValueChange={(value) => handleSaturationChange(colorKey, value)}
                  className="[&>span:nth-child(1)]:bg-gradient-to-r [&>span:nth-child(1)]:from-gray-300 [&>span:nth-child(1)]:to-[hsl(var(--gallery-primary))]"
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Lightness</span>
                  <span className="text-sm font-mono">{lightness}%</span>
                </div>
                <Slider
                  value={[lightness]}
                  min={0}
                  max={100}
                  step={1}
                  onValueChange={(value) => handleLightnessChange(colorKey, value)}
                  className="[&>span:nth-child(1)]:bg-gradient-to-r [&>span:nth-child(1)]:from-black [&>span:nth-child(1)]:via-[hsl(var(--gallery-primary))] [&>span:nth-child(1)]:to-white"
                />
              </div>
            </div>
          );
        })}
        
        <Button className="w-full" onClick={handleSaveChanges}>
          Save Color Settings
        </Button>
      </CardContent>
    </Card>
  );
};

export default ColorSettings;
