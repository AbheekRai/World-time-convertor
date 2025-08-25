import { useState } from 'react';
import { TimeZoneCard } from '@/components/TimeZoneCard';
import { TimeConverter } from '@/components/TimeConverter';
import { SearchBar } from '@/components/SearchBar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MAJOR_TIMEZONES, ALL_TIMEZONES, TimeZone } from '@/types/timezone';
import { Globe, Clock, ArrowUpDown, Zap } from 'lucide-react';

const Index = () => {
  const [selectedTimezones, setSelectedTimezones] = useState<TimeZone[]>(MAJOR_TIMEZONES);
  const [showConverter, setShowConverter] = useState(false);

  const addTimezone = (timezone: TimeZone) => {
    if (!selectedTimezones.find(tz => tz.timezone === timezone.timezone)) {
      setSelectedTimezones([...selectedTimezones, timezone]);
    }
  };

  const removeTimezone = (timezone: TimeZone) => {
    setSelectedTimezones(selectedTimezones.filter(tz => tz.timezone !== timezone.timezone));
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <header className="text-center mb-12">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="p-3 glass-card rounded-full glow-effect">
            <Globe className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-5xl font-bold gradient-text">WorldTime</h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          The most beautiful and comprehensive world time converter. Track time across all major cities and convert between any time zones instantly.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button
            onClick={() => setShowConverter(!showConverter)}
            variant={showConverter ? "default" : "outline"}
            className="glass-card border-border hover:glow-effect smooth-transition"
          >
            <ArrowUpDown className="w-4 h-4 mr-2" />
            {showConverter ? 'Show World Clock' : 'Time Converter'}
          </Button>
          <Badge variant="secondary" className="flex items-center gap-1 px-3 py-1">
            <Zap className="w-3 h-3" />
            Real-time Updates
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1 px-3 py-1">
            <Clock className="w-3 h-3" />
            {ALL_TIMEZONES.length}+ Time Zones
          </Badge>
        </div>
      </header>

      {showConverter ? (
        /* Time Converter */
        <div className="max-w-7xl mx-auto">
          <TimeConverter />
        </div>
      ) : (
        /* World Clock */
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="flex justify-center mb-8">
            <SearchBar 
              onSelect={addTimezone}
              placeholder="Add a city to your world clock..."
            />
          </div>

          {/* Current Time Zones Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {selectedTimezones.map((timezone) => (
              <div key={timezone.timezone} className="relative group">
                <TimeZoneCard 
                  timezone={timezone} 
                  showDate={true}
                />
                {selectedTimezones.length > 1 && (
                  <Button
                    onClick={() => removeTimezone(timezone)}
                    variant="destructive"
                    size="sm"
                    className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    ×
                  </Button>
                )}
              </div>
            ))}
          </div>

          {/* Quick Add Major Cities */}
          {selectedTimezones.length < ALL_TIMEZONES.length && (
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-6 gradient-text">Quick Add Popular Cities</h3>
              <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
                {ALL_TIMEZONES
                  .filter(tz => !selectedTimezones.find(selected => selected.timezone === tz.timezone))
                  .slice(0, 12)
                  .map((timezone) => (
                    <Button
                      key={timezone.timezone}
                      onClick={() => addTimezone(timezone)}
                      variant="outline"
                      size="sm"
                      className="glass-card border-border hover:glow-effect smooth-transition"
                    >
                      <span className="mr-2">{timezone.flag}</span>
                      {timezone.city}
                    </Button>
                  ))
                }
              </div>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer className="text-center mt-16 pt-8 border-t border-border">
        <div className="flex justify-center items-center gap-2 text-muted-foreground">
          <Globe className="w-4 h-4" />
          <span>Built with precision and beauty for global time tracking</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;