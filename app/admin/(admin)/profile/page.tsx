"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import PersonalInfoForm from "@/components/forms/personal-info-form";
import { PersonalInfo } from "@/types/personal.type";
import { apiRequest } from "@/hooks/useApi";

const ProfilePage = () => {
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPersonalInfo = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await apiRequest<PersonalInfo>("/api/personal-info");
    if (result.success && result.data) {
      setPersonalInfo(result.data);
    } else {
      setError(result.error || "Failed to load personal information");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchPersonalInfo();
  }, [fetchPersonalInfo]);

  const handleUpdatePersonalInfo = async (data: Partial<PersonalInfo>) => {
    setSaving(true);
    const result = await apiRequest<PersonalInfo>("/api/personal-info", {
      method: "PUT",
      body: JSON.stringify(data),
    });

    if (result.success && result.data) {
      setPersonalInfo(result.data);
      toast.success("Personal information updated successfully!");
    } else {
      toast.error(result.error || "Failed to update personal information");
    }
    setSaving(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Manage your profile content
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={fetchPersonalInfo}
          disabled={loading || saving}
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      <Card className="bg-white/20 dark:bg-gray-800/20 backdrop-blur-xl border border-white/30 dark:border-gray-700/30">
        <CardHeader>
          <CardTitle className="text-gray-800 dark:text-white">
            Personal Information
          </CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-300">
            Update your personal details
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12 text-muted-foreground gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Loading profile...</span>
            </div>
          ) : error ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm text-destructive">{error}</p>
              <Button type="button" variant="outline" onClick={fetchPersonalInfo}>
                Try Again
              </Button>
            </div>
          ) : personalInfo ? (
            <PersonalInfoForm
              personalInfo={personalInfo}
              onSubmit={handleUpdatePersonalInfo}
              isSaving={saving}
            />
          ) : null}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProfilePage;
