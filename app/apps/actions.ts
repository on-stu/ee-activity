"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"

export async function likeApp(appId: string): Promise<number> {
  const app = await prisma.app.update({
    where: { id: appId },
    data: {
      likesCount: {
        increment: 1,
      },
    },
  })

  revalidatePath("/apps")
  revalidatePath(`/apps/${appId}`)

  return app.likesCount
}

