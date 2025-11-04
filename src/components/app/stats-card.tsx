import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import * as Icons from "lucide-react"

type StatsCardProps = {
  title: string
  value: string
  change?: string
  icon: keyof typeof Icons
}

export function StatsCard({ title, value, change, icon }: StatsCardProps) {
  const LucideIcon = Icons[icon] as Icons.LucideIcon

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {LucideIcon && <LucideIcon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">{value}</div>
        {change && <p className="text-xs text-muted-foreground">{change} from last month</p>}
      </CardContent>
    </Card>
  )
}
