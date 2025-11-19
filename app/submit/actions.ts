"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"

export async function submitApp(formData: FormData) {
  const studentName = formData.get("studentName") as string
  const appName = formData.get("appName") as string
  const icon = formData.get("icon") as string
  const color = formData.get("color") as string
  const sentence1 = formData.get("sentence1") as string
  const sentence2 = formData.get("sentence2") as string
  const sentence3 = formData.get("sentence3") as string
  const sentence4 = formData.get("sentence4") as string

  // Validate required fields
  if (!studentName || !appName || !icon || !color || !sentence1 || !sentence2 || !sentence3 || !sentence4) {
    throw new Error("All fields are required")
  }

  // Save to database
  await prisma.app.create({
    data: {
      studentName: studentName.trim(),
      appName: appName.trim(),
      icon: icon.trim(),
      color: color.trim(),
      sentence1: sentence1.trim(),
      sentence2: sentence2.trim(),
      sentence3: sentence3.trim(),
      sentence4: sentence4.trim(),
    },
  })

  revalidatePath("/apps")
  redirect("/apps")
}

