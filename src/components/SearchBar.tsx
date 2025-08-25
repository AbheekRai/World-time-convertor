import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Search, X } from 'lucide-react';
import { TimeZone, ALL_TIMEZONES } from '@/types/timezone';

interface SearchBarProps {
  onSelect: (timezone: TimeZone) => void;
  placeholder?: string;
  selectedTimezone?: TimeZone;
}

export const SearchBar = ({ onSelect, placeholder = "Search for a city or timezone...", selectedTimezone }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredTimezones, setFilteredTimezones] = useState<TimeZone[]>([]);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.length > 0) {
      const filtered = ALL_TIMEZONES.filter(tz =>
        tz.city.toLowerCase().includes(value.toLowerCase()) ||
        tz.country.toLowerCase().includes(value.toLowerCase()) ||
        tz.timezone.toLowerCase().includes(value.toLowerCase()) ||
        tz.name.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8);
      setFilteredTimezones(filtered);
      setIsOpen(true);
    } else {
      setIsOpen(false);
      setFilteredTimezones([]);
    }
  };

  const handleSelect = (timezone: TimeZone) => {
    onSelect(timezone);
    setQuery('');
    setIsOpen(false);
    setFilteredTimezones([]);
  };

  const clearSelection = () => {
    setQuery('');
    setIsOpen(false);
    setFilteredTimezones([]);
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => query.length > 0 && setIsOpen(true)}
          className="pl-10 pr-10 glass-card border-border bg-card/50 backdrop-blur-lg shadow-input smooth-transition focus:glow-effect"
        />
        {query && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearSelection}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 hover:bg-muted/20"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {selectedTimezone && !query && (
        <div className="mt-2 p-2 glass-card rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">{selectedTimezone.flag}</span>
              <div>
                <span className="font-medium text-sm">{selectedTimezone.city}</span>
                <span className="text-muted-foreground text-xs ml-2">{selectedTimezone.country}</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearSelection}
              className="h-6 w-6 p-0"
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
        </div>
      )}

      {isOpen && filteredTimezones.length > 0 && (
        <Card className="absolute top-full left-0 right-0 mt-2 z-50 glass-card border-border backdrop-blur-lg shadow-card max-h-80 overflow-y-auto">
          <div className="p-2">
            {filteredTimezones.map((timezone) => (
              <div
                key={timezone.timezone}
                onClick={() => handleSelect(timezone)}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/20 cursor-pointer smooth-transition"
              >
                <span className="text-lg">{timezone.flag}</span>
                <div className="flex-1">
                  <div className="font-medium text-sm">{timezone.city}</div>
                  <div className="text-xs text-muted-foreground">{timezone.country} • {timezone.timezone}</div>
                </div>
                <div className="text-xs text-accent font-mono">{timezone.offset}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};