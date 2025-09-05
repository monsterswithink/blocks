"use client";

import { Label } from "@/ui/label";
import { Input } from "@/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import { Button } from "@/ui/button";
import { Minus } from "lucide-react";
import { Skills } from "@/types/processedprofile";

interface SkillsProps {
  skills: Skills[];
  isEditing: boolean;
  onSkillChange: (id: number, newName: string, newLevel: number) => void;
  onRemoveSkill: (id: number) => void;
}

export function SkillData({
  skills,
  isEditing,
  onSkillChange,
  onRemoveSkill,
}: SkillsProps) {
  return (
    <div className="space-y-4">
      {skills.map((skills, index) => (
        <div
          key={skills.id}
          className="grid grid-cols-1 md:grid-cols-3 gap-2 items-end border-b pb-4 last:border-b-0 last:pb-0"
        >
          <div className="col-span-1 md:col-span-2">
            <Label htmlFor={`skills-name-${index}`}>Skills Name</Label>
            <Input
              id={`skills-name-${index}`}
              value={skills.name}
              onChange={(e) =>
                onSkillChange(skills.id, e.target.value, skills.level)
              }
              disabled={!isEditing}
            />
          </div>
          <div>
            <Label htmlFor={`skills-level-${index}`}>Level</Label>
            <Select
              value={String(skills.level)}
              onValueChange={(value) =>
                onSkillChange(skills.id, skills.name, Number.parseInt(value))
              }
              disabled={!isEditing}
            >
              <SelectTrigger id={`skills-level-${index}`}>
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Beginner</SelectItem>
                <SelectItem value="2">Intermediate</SelectItem>
                <SelectItem value="3">Advanced</SelectItem>
                <SelectItem value="4">Expert</SelectItem>
                <SelectItem value="5">Master</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {isEditing && (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onRemoveSkill(skills.id)}
              className="col-span-full md:col-span-1 md:col-start-3 mt-2 md:mt-0"
            >
              <Minus className="w-4 h-4 mr-2" /> Remove
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
