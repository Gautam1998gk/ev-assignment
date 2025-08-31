"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { FileUploader } from "./FileUploader"
import { useRouter } from "next/navigation"

const formSchema = z.object({
  csvFile: z .any() 
  .refine((files) => files.length > 0, {
    message: "You must upload at least one CSV file.",
  }),
})

export function UploadForm() {
  const router = useRouter(); 
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            csvFile: [],
        },
      })
     
      async function onSubmit(values: z.infer<typeof formSchema>) {
        const formData = new FormData();
        
        values.csvFile.forEach((file: File) => {
          formData.append("file", file);
        });
    
        try {
          const response = await fetch("/api/upload", {
            method: "POST",
            body: formData,
          });
    
          if (!response.ok) {
            throw new Error("Failed to upload file");
          }
    
          const result = await response.json();
          console.log("Upload successful:", result);
          router.push("/");
          
        } catch (error) {
          console.error("Error uploading CSV:", error);
        }
      }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 m-4 ">
        <FormField
          control={form.control}
          name="csvFile"
          render={({ field }) => (
            <FormItem>
              {/* <FormLabel>Upload CSV File</FormLabel> */}
              <FormControl>
                <FileUploader onChange={field.onChange} files={field.value} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}
