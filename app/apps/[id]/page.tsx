import { notFound } from "next/navigation"
import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { getIcon } from "@/lib/icon-map"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LikeButton } from "../like-button"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function AppDetailPage({ params }: PageProps) {
  const { id } = await params
  const app = await prisma.app.findUnique({
    where: { id },
  })

  if (!app) {
    notFound()
  }

  const IconComponent = getIcon(app.icon)

  return (
    <div className="max-w-3xl mx-auto">
      <Button variant="ghost" asChild className="mb-6">
        <Link href="/apps">← Back to Apps</Link>
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div
                className="p-4 rounded-lg"
                style={{ backgroundColor: `${app.color}20` }}
              >
                <IconComponent
                  className="size-10"
                  style={{ color: app.color }}
                />
              </div>
              <div>
                <CardTitle className="text-2xl">{app.appName}</CardTitle>
                <CardDescription className="text-base mt-1">
                  by {app.studentName}
                </CardDescription>
              </div>
            </div>
            <LikeButton appId={app.id} initialLikes={app.likesCount} />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Badge
              variant="outline"
              className="text-sm"
              style={{
                borderColor: app.color,
                color: app.color,
              }}
            >
              {app.color}
            </Badge>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">App Plan Sentences</h3>
            <div className="space-y-3">
              <div className="p-4 rounded-lg border bg-muted/50">
                <p className="text-sm font-medium mb-1">Sentence 1:</p>
                <p>{app.sentence1}</p>
              </div>
              <div className="p-4 rounded-lg border bg-muted/50">
                <p className="text-sm font-medium mb-1">Sentence 2:</p>
                <p>{app.sentence2}</p>
              </div>
              <div className="p-4 rounded-lg border bg-muted/50">
                <p className="text-sm font-medium mb-1">Sentence 3:</p>
                <p>{app.sentence3}</p>
              </div>
              <div className="p-4 rounded-lg border bg-muted/50">
                <p className="text-sm font-medium mb-1">Sentence 4:</p>
                <p>{app.sentence4}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Submitted on {new Date(app.createdAt).toLocaleDateString()}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

