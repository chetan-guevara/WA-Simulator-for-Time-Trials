import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, User, Calendar } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";

interface TimeTrial {
  id: number;
  visitorId: string;
  userNumber: number;
  startedAt: string;
  stoppedAt: string | null;
  durationSeconds: number | null;
}

export default function Admin() {
  const { data: trials, isLoading, error } = useQuery<TimeTrial[]>({
    queryKey: ["/api/trials"],
  });

  const formatDuration = (seconds: number | null) => {
    if (seconds === null) return "In progress";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDateTime = (dateStr: string) => {
    return format(new Date(dateStr), "MMM d, yyyy 'at' h:mm a");
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back-home">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Time Trial Admin</h1>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Completed Time Trials
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Showing trials with duration of 30 seconds or more
            </p>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading trials...
              </div>
            ) : error ? (
              <div className="text-center py-8 text-red-500">
                Failed to load trials
              </div>
            ) : trials && trials.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full" data-testid="trials-table">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">User</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Started</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trials.map((trial) => (
                      <tr 
                        key={trial.id} 
                        className="border-b hover:bg-gray-50 transition-colors"
                        data-testid={`trial-row-${trial.id}`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">USER {trial.userNumber}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-600">
                              {formatDateTime(trial.startedAt)}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-primary">
                              {formatDuration(trial.durationSeconds)}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No completed trials yet. Trials under 30 seconds are not shown.
              </div>
            )}
          </CardContent>
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          Total trials: {trials?.length || 0}
        </div>
      </div>
    </div>
  );
}
