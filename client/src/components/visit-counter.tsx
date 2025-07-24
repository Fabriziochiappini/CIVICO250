import { useState, useEffect } from 'react';
import { Eye } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface VisitStats {
  totalVisits: number;
  uniqueVisits: number;
}

export function VisitCounter() {
  const [stats, setStats] = useState<VisitStats>({ totalVisits: 0, uniqueVisits: 0 });
  const [hasRecordedVisit, setHasRecordedVisit] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const recordVisit = async () => {
      // Check if visit was already recorded in this session
      const sessionKey = 'visit_recorded';
      const alreadyRecorded = sessionStorage.getItem(sessionKey);
      
      if (!alreadyRecorded && !hasRecordedVisit) {
        try {
          await fetch('/api/visits', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({})
          });
          
          sessionStorage.setItem(sessionKey, 'true');
          setHasRecordedVisit(true);
        } catch (error) {
          console.error('Failed to record visit:', error);
        }
      }
    };

    const fetchStats = async () => {
      try {
        const response = await fetch('/api/visits/count');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch visit stats:', error);
      }
    };

    recordVisit();
    fetchStats();

    // Update stats every 30 seconds
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, [hasRecordedVisit]);

  return (
    <div className="fixed bottom-4 right-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg px-3 py-2 z-50 transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
        <Eye size={14} className="text-blue-600 dark:text-blue-400" />
        <span className="font-medium text-gray-800 dark:text-gray-200">{stats.totalVisits.toLocaleString()}</span>
        <span className="text-xs">{language === 'it' ? 'visite' : 'visits'}</span>
      </div>
    </div>
  );
}