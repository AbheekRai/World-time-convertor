import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { SearchBar } from './SearchBar';
import { TimeZone, MAJOR_TIMEZONES } from '@/types/timezone';
import { ArrowUpDown, Clock, Calendar } from 'lucide-react';

export const TimeConverter = () => {
  const [fromTimezone, setFromTimezone] = useState<TimeZone | null>(MAJOR_TIMEZONES[0]);
  const [toTimezone, setToTimezone] = useState<TimeZone | null>(MAJOR_TIMEZONES[1]);
  const [inputTime, setInputTime] = useState<string>('');
  const [inputDate, setInputDate] = useState<string>('');
  const [convertedTime, setConvertedTime] = useState<Date | null>(null);

  useEffect(() => {
    // Initialize with current time
    const now = new Date();
    const timeString = now.toTimeString().slice(0, 5); // HH:MM format
    const dateString = now.toISOString().slice(0, 10); // YYYY-MM-DD format
    setInputTime(timeString);
    setInputDate(dateString);
  }, []);

  useEffect(() => {
    if (fromTimezone && toTimezone && inputTime && inputDate) {
      convertTime();
    }
  }, [fromTimezone, toTimezone, inputTime, inputDate]);

  const convertTime = () => {
    if (!fromTimezone || !toTimezone || !inputTime || !inputDate) return;

    try {
      // Create a date object with the input date and time
      const inputDateTime = new Date(`${inputDate}T${inputTime}:00`);
      
      // Format as if it's in the source timezone
      const timeInFromTz = new Intl.DateTimeFormat('sv-SE', {
        timeZone: fromTimezone.timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).format(inputDateTime);

      // Parse back to create a proper Date object
      const sourceDate = new Date(timeInFromTz.replace(' ', 'T'));
      
      // Calculate the offset difference
      const fromOffset = getTimezoneOffset(fromTimezone.timezone, sourceDate);
      const toOffset = getTimezoneOffset(toTimezone.timezone, sourceDate);
      const offsetDiff = toOffset - fromOffset;
      
      // Apply the offset difference
      const result = new Date(inputDateTime.getTime() + offsetDiff);
      setConvertedTime(result);
    } catch (error) {
      console.error('Time conversion error:', error);
    }
  };

  const getTimezoneOffset = (timezone: string, date: Date): number => {
    const utc1 = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
    const utc2 = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
    return utc2.getTime() - utc1.getTime();
  };

  const swapTimezones = () => {
    const temp = fromTimezone;
    setFromTimezone(toTimezone);
    setToTimezone(temp);
  };

  const formatConvertedTime = (date: Date, tz: string) => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
  };

  return (
    <Card className="glass-card p-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-2">Time Zone Converter</h2>
        <p className="text-muted-foreground">Convert time between any two time zones instantly</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* From Timezone */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="from-timezone" className="text-sm font-medium mb-2 block">From</Label>
            <SearchBar
              onSelect={setFromTimezone}
              placeholder="Select source timezone..."
              selectedTimezone={fromTimezone || undefined}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="input-date" className="text-sm font-medium mb-2 block flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Date
              </Label>
              <Input
                id="input-date"
                type="date"
                value={inputDate}
                onChange={(e) => setInputDate(e.target.value)}
                className="glass-card border-border bg-card/50 backdrop-blur-lg shadow-input"
              />
            </div>
            <div>
              <Label htmlFor="input-time" className="text-sm font-medium mb-2 block flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Time
              </Label>
              <Input
                id="input-time"
                type="time"
                step="1"
                value={inputTime}
                onChange={(e) => setInputTime(e.target.value)}
                className="glass-card border-border bg-card/50 backdrop-blur-lg shadow-input time-display"
              />
            </div>
          </div>

          {fromTimezone && (
            <div className="p-4 glass-card rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{fromTimezone.flag}</span>
                <div>
                  <div className="font-medium">{fromTimezone.city}</div>
                  <div className="text-sm text-muted-foreground">{fromTimezone.country}</div>
                </div>
                <Badge variant="secondary" className="ml-auto">{fromTimezone.offset}</Badge>
              </div>
            </div>
          )}
        </div>

        {/* Swap Button */}
        <div className="lg:hidden flex justify-center">
          <Button
            onClick={swapTimezones}
            variant="outline"
            size="icon"
            className="glass-card border-border hover:glow-effect"
          >
            <ArrowUpDown className="w-4 h-4" />
          </Button>
        </div>

        <div className="hidden lg:flex justify-center items-center">
          <Button
            onClick={swapTimezones}
            variant="outline"
            size="icon"
            className="glass-card border-border hover:glow-effect"
          >
            <ArrowUpDown className="w-4 h-4" />
          </Button>
        </div>

        {/* To Timezone */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="to-timezone" className="text-sm font-medium mb-2 block">To</Label>
            <SearchBar
              onSelect={setToTimezone}
              placeholder="Select target timezone..."
              selectedTimezone={toTimezone || undefined}
            />
          </div>

          {toTimezone && convertedTime && (
            <div className="p-6 glass-card rounded-lg border-2 border-primary/20 glow-effect">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">{toTimezone.flag}</span>
                <div>
                  <div className="font-medium">{toTimezone.city}</div>
                  <div className="text-sm text-muted-foreground">{toTimezone.country}</div>
                </div>
                <Badge variant="secondary" className="ml-auto">{toTimezone.offset}</Badge>
              </div>
              <div className="text-center">
                <div className="time-display text-2xl font-bold gradient-text mb-2">
                  {convertedTime.toLocaleTimeString('en-US', {
                    timeZone: toTimezone.timezone,
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: true
                  })}
                </div>
                <div className="text-sm text-muted-foreground">
                  {formatConvertedTime(convertedTime, toTimezone.timezone).split(', ').slice(0, -1).join(', ')}
                </div>
              </div>
            </div>
          )}

          {toTimezone && !convertedTime && (
            <div className="p-4 glass-card rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{toTimezone.flag}</span>
                <div>
                  <div className="font-medium">{toTimezone.city}</div>
                  <div className="text-sm text-muted-foreground">{toTimezone.country}</div>
                </div>
                <Badge variant="secondary" className="ml-auto">{toTimezone.offset}</Badge>
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};