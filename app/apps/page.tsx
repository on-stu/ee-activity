import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getIcon } from "@/lib/icon-map";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LikeButton } from "./like-button";

export default async function AppsPage() {
  const apps = await prisma.app.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">App Store</h1>
      {apps.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No apps submitted yet. Be the first!
          </p>
          <Button asChild className="mt-4">
            <Link href="/submit">Submit an App</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {apps.map((app) => {
            const IconComponent = getIcon(app.icon);
            return (
              <Link key={app.id} href={`/apps/${app.id}`}>
                <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: `${app.color}20` }}
                        >
                          <IconComponent
                            className="size-6"
                            style={{ color: app.color }}
                          />
                        </div>
                        <div>
                          <CardTitle className="text-lg">
                            {app.appName}
                          </CardTitle>
                          <CardDescription>{app.studentName}</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p className="line-clamp-1">{app.sentence1}</p>
                        <p className="line-clamp-1">{app.sentence2}</p>
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <LikeButton
                          appId={app.id}
                          initialLikes={app.likesCount}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
