import { useAppApi, useAppEvents } from '@kirocrew/app-sdk'
import { Card, CardTitle, PageHeader, StatCard, Badge, EmptyState } from '@kirocrew/app-sdk/ui'
import { useState, useEffect } from 'react'

interface StandupEntry {
  date: string
  commits: number
  summary: string
  repos: string[]
}

export default function StandupDashboard() {
  const api = useAppApi()
  const [standups, setStandups] = useState<StandupEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/apps/standup-bot/history')
      .then((data) => {
        setStandups(data?.entries || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  useAppEvents('notification', (event: any) => {
    if (event.app === 'standup-bot') {
      api.get('/api/apps/standup-bot/history').then((data) => {
        setStandups(data?.entries || [])
      })
    }
  })

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
  const todayEntry = standups[0]
  const totalCommits = standups.reduce((sum, s) => sum + s.commits, 0)

  return (
    <>
      <PageHeader title="Daily Standups" subtitle="Auto-generated from git activity" />
      <div className="px-6 pb-8 overflow-y-auto flex-1 min-h-0">
        {/* Stats row */}
        <div className="grid gap-3.5 grid-cols-[repeat(auto-fit,minmax(150px,1fr))] mb-6">
          <StatCard label="Today" value={todayEntry ? '✓ Ready' : 'Pending'} accent />
          <StatCard label="This Week" value={`${standups.length} standups`} />
          <StatCard label="Total Commits" value={totalCommits} />
          <StatCard label="Next Run" value="Mon 9:00 AM" />
        </div>

        {/* Standup entries */}
        {loading ? (
          <Card><CardTitle>Loading...</CardTitle></Card>
        ) : standups.length === 0 ? (
          <EmptyState
            title="No standups yet"
            description="Your first standup will be generated at 9 AM on the next weekday. Or trigger it manually by asking the agent."
          />
        ) : (
          standups.map((entry, i) => (
            <Card key={i} className="mb-4">
              <CardTitle>
                {entry.date}
                <Badge>{entry.commits} commits</Badge>
                {entry.repos.map(r => <Badge key={r}>{r}</Badge>)}
              </CardTitle>
              <div className="text-sm text-muted whitespace-pre-wrap mt-2">
                {entry.summary}
              </div>
            </Card>
          ))
        )}
      </div>
    </>
  )
}
