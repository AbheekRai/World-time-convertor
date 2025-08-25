import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TimeZone } from '@/types/timezone';
import { Clock, MapPin } from 'lucide-react';

interface TimeZoneCardProps {
  timezone: TimeZone;
  showDate?: boolean;
  isSelected?: boolean;
  onClick?: () => void;
}

export const TimeZoneCard = ({ timezone, showDate = true, isSelected = false, onClick }: TimeZoneCardProps) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date());
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date, tz: string) => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
  };

  const formatDate = (date: Date, tz: string) => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const getTimeOfDay = (date: Date, tz: string) => {
    const hour = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour: 'numeric',
      hour12: false,
    }).format(date);
    
    const h = parseInt(hour);
    if (h >= 5 && h < 12) return 'morning';
    if (h >= 12 && h < 17) return 'afternoon';
    if (h >= 17 && h < 21) return 'evening';
    return 'night';
  };

  const timeOfDay = getTimeOfDay(currentTime, timezone.timezone);
  const cardClasses = `glass-card smooth-transition hover:glow-effect cursor-pointer p-6 h-full ${
    isSelected ? 'ring-2 ring-primary glow-effect' : ''
  } ${onClick ? 'hover:scale-[1.02]' : ''}`;

  return (
    <Card className={cardClasses} onClick={onClick}>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{timezone.flag}</span>
            <div>
              <h3 className="font-semibold text-lg text-foreground">{timezone.city}</h3>
              <p className="text-sm text-muted-foreground">{timezone.country}</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs">
            {timezone.offset}
          </Badge>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center text-center mb-4">
          <div className="time-display text-4xl font-bold gradient-text mb-2">
            {formatTime(currentTime, timezone.timezone)}
          </div>
          {showDate && (
            <div className="text-sm text-muted-foreground mb-2">
              {formatDate(currentTime, timezone.timezone)}
            </div>
          )}
          <div className="flex items-center gap-1 text-xs text-accent">
            <Clock className="w-3 h-3" />
            <span className="capitalize">{timeOfDay}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            <span>{timezone.timezone}</span>
          </div>
          <div className={`w-2 h-2 rounded-full ${
            timeOfDay === 'morning' ? 'bg-yellow-400' :
            timeOfDay === 'afternoon' ? 'bg-orange-400' :
            timeOfDay === 'evening' ? 'bg-purple-400' : 'bg-blue-400'
          }`} />
        </div>
      </div>
    </Card>
  );
};