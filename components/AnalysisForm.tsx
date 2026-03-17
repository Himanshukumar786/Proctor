"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { startAnalysis } from "@/lib/api";

const analysisSchema = z.object({
  github_url: z.string().url("Please provide a valid GitHub repository URL"),
  github_token: z.string().min(8, "GitHub token is required"),
  mongo_uri: z.string().min(10, "MongoDB connection string is required"),
  mongo_db: z.string().min(1, "Database name is required"),
  mongo_collection: z.string().min(1, "Collection name is required"),
  cubeapm_url: z.string().url("CubeAPM URL must be valid"),
  cubeapm_key: z.string().min(8, "CubeAPM key is required"),
});

type AnalysisValues = z.infer<typeof analysisSchema>;

function Field({
  id,
  label,
  error,
  type = "text",
  placeholder,
  register,
}: {
  id: keyof AnalysisValues;
  label: string;
  error?: string;
  type?: string;
  placeholder: string;
  register: ReturnType<typeof useForm<AnalysisValues>>["register"];
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} placeholder={placeholder} {...register(id)} />
      {error && <p className="text-xs text-[#EF4444]">{error}</p>}
    </div>
  );
}

export function AnalysisForm() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AnalysisValues>({
    resolver: zodResolver(analysisSchema),
    defaultValues: {
      github_url: "",
      github_token: "",
      mongo_uri: "",
      mongo_db: "",
      mongo_collection: "",
      cubeapm_url: "",
      cubeapm_key: "",
    },
  });

  const onSubmit = async (values: AnalysisValues) => {
    try {
      setApiError(null);
      const response = await startAnalysis(values);
      router.push(`/analysis/${response.analysis_id}`);
    } catch (error) {
      setApiError(error instanceof Error ? error.message : "Unable to start analysis");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Repository</CardTitle>
          <CardDescription>Connect the GitHub repository Proctor should inspect.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Field
              id="github_url"
              label="GitHub Repo URL"
              placeholder="https://github.com/owner/repo"
              register={register}
              error={errors.github_url?.message}
            />
          </div>
          <Field
            id="github_token"
            label="GitHub Personal Access Token"
            type="password"
            placeholder="ghp_..."
            register={register}
            error={errors.github_token?.message}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Logs</CardTitle>
          <CardDescription>Provide MongoDB details where error logs are stored.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <Field
              id="mongo_uri"
              label="MongoDB Connection String"
              type="password"
              placeholder="mongodb+srv://..."
              register={register}
              error={errors.mongo_uri?.message}
            />
          </div>
          <Field
            id="mongo_db"
            label="MongoDB Database Name"
            placeholder="quickcart"
            register={register}
            error={errors.mongo_db?.message}
          />
          <Field
            id="mongo_collection"
            label="MongoDB Collection Name"
            placeholder="logs"
            register={register}
            error={errors.mongo_collection?.message}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>APM</CardTitle>
          <CardDescription>Add CubeAPM credentials for trace-level telemetry.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <Field
            id="cubeapm_url"
            label="CubeAPM Base URL"
            placeholder="https://your-cubeapm-instance.com"
            register={register}
            error={errors.cubeapm_url?.message}
          />
          <Field
            id="cubeapm_key"
            label="CubeAPM API Key"
            type="password"
            placeholder="••••••••••"
            register={register}
            error={errors.cubeapm_key?.message}
          />
        </CardContent>
      </Card>

      {apiError && <p className="text-sm text-[#EF4444]">{apiError}</p>}

      <Button type="submit" className="w-full md:w-auto" disabled={isSubmitting}>
        {isSubmitting ? "Starting..." : "Run Analysis"}
      </Button>
    </form>
  );
}
