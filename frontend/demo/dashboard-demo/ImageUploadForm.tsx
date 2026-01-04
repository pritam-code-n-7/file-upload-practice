'use client'

import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormField, FormItem, FormControl, Form, FormMessage } from "@/components/ui/form";
import { toast } from "sonner";
import { useState } from "react";
import { FileUploadUrl } from "@/constants";
import axios from "axios";


const FormSchema = z.object({
  // dropZoneFile: z.any().refine((file)=>{
  //   if(typeof window === 'undefined') return true; // skip check on server
  //   return file instanceof File;
  // }, 'Please upload a valid image file (JPG, JPEG, PNG).'),
  dropZoneFile: z.instanceof(File, {message: "Please upload a valid image file (JPG, JPEG, PNG)."})
});

export function ImageUploadForm() {
      const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues:{
          dropZoneFile: undefined,
        }
      });

      const [file, setFile] = useState<File | null>(null);
    
      // Handle login status
      const {isSubmitting } = form.formState;

      
        // handle image upload
      const onSubmit = async(data: z.infer<typeof FormSchema>)=>{
          try {
            const formData = new FormData();
            formData.append('dropZoneFile', data.dropZoneFile);
            console.log("Form data file is: ", data.dropZoneFile);
            console.log("Form data prepared is: ", formData.get("dropZoneFile"));

            const res = await axios.post(FileUploadUrl, formData, {headers:{"Content-Type":"multipart/form-data"}} )
            console.log(res.data);

            toast.success("Image uploaded successfully!");
              
          } catch (error) {
              console.error(error);
              toast.error("An error occurred during image upload.");
          }
      }

  return (
     <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-5">

          {/* Image file(type: JPG/JPEG/PNG) */}
          <div className="space-y-2">
            <Label htmlFor="dropzone-file">Upload an Image</Label>
            <FormField
              control={form.control}
              name="dropZoneFile"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      id="dropzone-file"
                      name="dropZoneFile"
                      required
                      type="file"
                      accept=".png, .jpg, .jpeg"
                      className="py-6 rounded-xl shadow-none"
                      onChange={(e)=>{
                        const file = e.target.files?.[0];
                        if(file){
                          setFile(file);
                          field.onChange(file);
                        }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            ></FormField>
            <div className="mt-2">
            {file && <p>
              {file.name} - {(file.size / 1024).toFixed(2)} KB
              </p>}
              </div>
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Uploading..." : "Upload"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
