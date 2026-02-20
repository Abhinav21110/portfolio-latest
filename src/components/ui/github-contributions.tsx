import { useState, useEffect } from 'react';
import { Github } from 'lucide-react';
import { ScrollReveal } from './scroll-reveal';
import { TextEffect } from './text-effect';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubContributionsProps {
  username: string;
}

export const GitHubContributions = ({ username }: GitHubContributionsProps) => {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, maxStreak: 0, currentStreak: 0 });

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        // Using GitHub's contribution graph scraper API
        const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
        const data = await response.json();
        
        if (data.contributions) {
          const contributionData: ContributionDay[] = data.contributions.map((day: any) => ({
            date: day.date,
            count: day.count,
            level: Math.min(4, Math.floor(day.count / 3)) as 0 | 1 | 2 | 3 | 4
          }));
          
          setContributions(contributionData);
          
          // Calculate stats
          const total = contributionData.reduce((sum, day) => sum + day.count, 0);
          let currentStreak = 0;
          let maxStreak = 0;
          let tempStreak = 0;
          
          for (let i = contributionData.length - 1; i >= 0; i--) {
            if (contributionData[i].count > 0) {
              tempStreak++;
              if (i === contributionData.length - 1 || currentStreak === 0) {
                currentStreak = tempStreak;
              }
            } else {
              maxStreak = Math.max(maxStreak, tempStreak);
              tempStreak = 0;
            }
          }
          maxStreak = Math.max(maxStreak, tempStreak);
          
          setStats({ total, maxStreak, currentStreak });
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching GitHub contributions:', error);
        setLoading(false);
      }
    };

    fetchContributions();
  }, [username]);

  const getLevelColor = (level: number) => {
    const colors = [
      'bg-muted/20 border-border/30',
      'bg-primary/20 border-primary/30',
      'bg-primary/40 border-primary/50',
      'bg-primary/60 border-primary/70',
      'bg-primary/80 border-primary/90',
    ];
    return colors[level];
  };

  // Group contributions by week
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];
  
  contributions.forEach((day, index) => {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });
  
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  return (
    <section id="github" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <TextEffect 
            per='word' 
            preset='blur'
            as='h2'
            className="text-5xl md:text-6xl font-bold text-center mb-8 text-primary"
          >
            GitHub Activity
          </TextEffect>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="text-center mb-12">
            <a 
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-lg"
            >
              <Github className="w-5 h-5" />
              @{username}
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="bg-card/40 backdrop-blur-xl border border-border rounded-2xl p-8 md:p-12">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                <p className="text-muted-foreground mt-4">Loading contributions...</p>
              </div>
            ) : (
              <>
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
                    <p className="text-4xl font-bold text-primary">{stats.total}</p>
                    <p className="text-muted-foreground mt-2">Total Contributions</p>
                  </div>
                  <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
                    <p className="text-4xl font-bold text-primary">{stats.maxStreak}</p>
                    <p className="text-muted-foreground mt-2">Longest Streak</p>
                  </div>
                  <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
                    <p className="text-4xl font-bold text-primary">{stats.currentStreak}</p>
                    <p className="text-muted-foreground mt-2">Current Streak</p>
                  </div>
                </div>

                {/* Contribution Graph */}
                <div className="overflow-x-auto">
                  <div className="inline-block min-w-full">
                    <p className="text-sm text-muted-foreground mb-4 text-center">
                      Last year of contributions
                    </p>
                    <div className="flex gap-1 justify-center">
                      {weeks.map((week, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-1">
                          {week.map((day, dayIndex) => (
                            <div
                              key={dayIndex}
                              className={`w-3 h-3 rounded-sm border transition-all duration-200 hover:scale-150 hover:z-10 relative group ${getLevelColor(day.level)}`}
                              title={`${day.date}: ${day.count} contributions`}
                            >
                              <div className="hidden group-hover:block absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-card border border-border rounded text-xs whitespace-nowrap z-20">
                                {day.date}: {day.count} contributions
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                    
                    {/* Legend */}
                    <div className="flex items-center justify-center gap-2 mt-6 text-xs text-muted-foreground">
                      <span>Less</span>
                      <div className="flex gap-1">
                        {[0, 1, 2, 3, 4].map(level => (
                          <div
                            key={level}
                            className={`w-3 h-3 rounded-sm border ${getLevelColor(level)}`}
                          />
                        ))}
                      </div>
                      <span>More</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
