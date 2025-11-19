"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { submitApp } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { availableIcons, getIcon } from "@/lib/icon-map";
import { availableColors } from "@/lib/colors";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const formSchema = z.object({
  studentName: z.string().min(1, "Student name is required"),
  appName: z.string().min(1, "App name is required"),
  icon: z.string().min(1, "Icon is required"),
  color: z.string().min(1, "Color is required"),
  sentence1: z.string().min(1, "Sentence 1 is required"),
  sentence2: z.string().min(1, "Sentence 2 is required"),
  sentence3: z.string().min(1, "Sentence 3 is required"),
  sentence4: z.string().min(1, "Sentence 4 is required"),
});

type FormValues = z.infer<typeof formSchema>;

export default function SubmitPage() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "",
      appName: "",
      icon: "",
      color: "",
      sentence1: "",
      sentence2: "",
      sentence3: "",
      sentence4: "",
    },
  });

  async function onSubmit(data: FormValues) {
    const formData = new FormData();
    formData.append("studentName", data.studentName);
    formData.append("appName", data.appName);
    formData.append("icon", data.icon);
    formData.append("color", data.color);
    formData.append("sentence1", data.sentence1);
    formData.append("sentence2", data.sentence2);
    formData.append("sentence3", data.sentence3);
    formData.append("sentence4", data.sentence4);
    await submitApp(formData);
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Submit Your App Plan</CardTitle>
          <CardDescription>
            Fill out the form below to submit your app plan with &quot;be going
            to&quot; sentences.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="studentName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Student Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="appName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>App Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter app name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="icon"
                render={({ field }) => {
                  const IconComponent = field.value
                    ? getIcon(field.value)
                    : null;
                  return (
                    <FormItem>
                      <FormLabel>App Icon</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            {IconComponent ? (
                              <div className="flex items-center gap-2">
                                <IconComponent className="size-4" />
                                <span>{field.value}</span>
                              </div>
                            ) : (
                              <SelectValue placeholder="Select an icon" />
                            )}
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {availableIcons.map((icon) => {
                            const Icon = getIcon(icon);
                            return (
                              <SelectItem key={icon} value={icon}>
                                <div className="flex items-center gap-2">
                                  <Icon className="size-4" />
                                  <span>{icon}</span>
                                </div>
                              </SelectItem>
                            );
                          })}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  );
                }}
              />

              <FormField
                control={form.control}
                name="color"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>App Color</FormLabel>
                    <FormControl>
                      <div className="space-y-3">
                        <div className="grid grid-cols-4 gap-3">
                          {availableColors.map((color) => (
                            <button
                              key={color.value}
                              type="button"
                              onClick={() => field.onChange(color.value)}
                              className={`
                                relative h-12 w-full rounded-md border-2 transition-all
                                ${
                                  field.value === color.value
                                    ? "border-foreground ring-2 ring-offset-2 scale-105"
                                    : "border-border hover:border-foreground/50 hover:scale-105"
                                }
                              `}
                              style={{ backgroundColor: color.value }}
                              aria-label={color.name}
                              title={color.name}
                            >
                              {field.value === color.value && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="size-3 rounded-full bg-white shadow-sm" />
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                        {field.value && (
                          <p className="text-sm text-muted-foreground">
                            Selected:{" "}
                            {availableColors.find(
                              (c) => c.value === field.value
                            )?.name || field.value}
                          </p>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sentence1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sentence 1 (be going to)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="I am going to..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sentence2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sentence 2 (be going to)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="I am going to..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sentence3"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sentence 3 (be going to)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="I am going to..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sentence4"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sentence 4 (be going to)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="I am going to..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">
                Submit App
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
