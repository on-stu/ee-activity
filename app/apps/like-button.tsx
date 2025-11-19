"use client"

import { useState, useTransition } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { likeApp } from "./actions"

interface LikeButtonProps {
  appId: string
  initialLikes: number
}

export function LikeButton({ appId, initialLikes }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes)
  const [isPending, startTransition] = useTransition()

  function handleLike() {
    startTransition(async () => {
      const newLikes = await likeApp(appId)
      setLikes(newLikes)
    })
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        handleLike()
      }}
      disabled={isPending}
      className="gap-2"
    >
      <Heart className="size-4" />
      <span>{likes}</span>
    </Button>
  )
}

