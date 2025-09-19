import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Eye, 
  Zap,
  Car,
  CheckCircle
} from "lucide-react";

export type DisabilityType = "leg" | "hand" | "blind";

interface DisabilitySubCategoriesProps {
  onSubCategorySelect: (disabilityType: DisabilityType) => void;
  selectedSubCategory?: DisabilityType;
}

export function DisabilitySubCategories({ onSubCategorySelect, selectedSubCategory }: DisabilitySubCategoriesProps) {
  const subCategories = [
    {
      id: "leg" as DisabilityType,
      title: "Leg Disability",
      description: "Coaching adapted for athletes with leg impairments and mobility challenges",
      icon: Car,
      examples: ["Seated Javelin Throw", "Wheelchair Racing", "Arm Strength Games"],
      color: "bg-blue-50 border-blue-200 hover:bg-blue-100 dark:bg-blue-950 dark:border-blue-800 dark:hover:bg-blue-900"
    },
    {
      id: "hand" as DisabilityType,
      title: "One/Two Hand Disability",
      description: "Specialized techniques for athletes with hand and arm impairments",
      icon: Zap,
      examples: ["One-hand Shot Put", "One-hand Javelin", "Wheelchair Racing"],
      color: "bg-purple-50 border-purple-200 hover:bg-purple-100 dark:bg-purple-950 dark:border-purple-800 dark:hover:bg-purple-900"
    },
    {
      id: "blind" as DisabilityType,
      title: "Blind People",
      description: "Audio-guided sports and techniques for blind and visually impaired athletes",
      icon: Eye,
      examples: ["Guided Running", "Goalball", "Audio-based Target Throw"],
      color: "bg-green-50 border-green-200 hover:bg-green-100 dark:bg-green-950 dark:border-green-800 dark:hover:bg-green-900"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Select Your Disability Category</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Choose the category that best describes your coaching needs. This helps us provide 
          the most relevant and effective training methods for your specific situation.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {subCategories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedSubCategory === category.id;
          
          return (
            <Card 
              key={category.id}
              className={`relative cursor-pointer transition-all duration-200 hover-elevate ${category.color} ${
                isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
              }`}
              onClick={() => onSubCategorySelect(category.id)}
              data-testid={`card-disability-${category.id}`}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-background rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold leading-tight">{category.title}</h3>
                      {isSelected && (
                        <Badge variant="secondary" className="mt-1">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Selected
                        </Badge>
                      )}
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                  )}
                </div>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {category.description}
                </p>
                
                <div className="space-y-2">
                  <p className="text-xs font-medium">Examples:</p>
                  <div className="flex flex-wrap gap-1">
                    {category.examples.map((example) => (
                      <Badge key={example} variant="outline" className="text-xs">
                        {example}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedSubCategory && (
        <div className="text-center">
          <Button 
            size="lg" 
            className="font-semibold h-12 px-8"
            onClick={() => onSubCategorySelect(selectedSubCategory)}
            data-testid="button-continue-subcategory"
          >
            Continue with {subCategories.find(c => c.id === selectedSubCategory)?.title}
          </Button>
        </div>
      )}
    </div>
  );
}