import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Accessibility, 
  Trophy, 
  Users, 
  Target,
  CheckCircle
} from "lucide-react";

export type Category = "normal" | "disability";

interface CategorySelectionProps {
  onCategorySelect: (category: Category) => void;
  selectedCategory?: Category;
}

export function CategorySelection({ onCategorySelect, selectedCategory }: CategorySelectionProps) {
  const categories = [
    {
      id: "normal" as Category,
      title: "Normal People",
      description: "Traditional sports and athletic activities for all skill levels",
      icon: Trophy,
      examples: ["High Jump", "Shot Put", "Javelin Throw"],
      color: "bg-primary/10 border-primary/20 hover:bg-primary/20"
    },
    {
      id: "disability" as Category,
      title: "People with Disability",
      description: "Specialized coaching for athletes with disabilities and adaptive equipment",
      icon: Accessibility,
      examples: ["Wheelchair Racing", "Goalball", "Adaptive Athletics", "Seated Sports"],
      color: "bg-green-50 border-green-200 hover:bg-green-100 dark:bg-green-950 dark:border-green-800 dark:hover:bg-green-900"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Choose Your Category</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Select the category that best matches your athletic focus. We'll customize your 
          experience with appropriate coaching techniques and feedback.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          
          return (
            <Card 
              key={category.id}
              className={`relative cursor-pointer transition-all duration-200 hover-elevate ${category.color} ${
                isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
              }`}
              onClick={() => onCategorySelect(category.id)}
              data-testid={`card-category-${category.id}`}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-background rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{category.title}</h3>
                      {isSelected && (
                        <Badge variant="secondary" className="mt-1">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Selected
                        </Badge>
                      )}
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle className="w-6 h-6 text-primary" />
                  )}
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {category.description}
                </p>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium">Example Sports:</p>
                  <div className="flex flex-wrap gap-2">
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

      {selectedCategory && (
        <div className="text-center">
          <Button 
            size="lg" 
            className="font-semibold h-12 px-8"
            onClick={() => onCategorySelect(selectedCategory)}
            data-testid="button-continue-category"
          >
            Continue with {categories.find(c => c.id === selectedCategory)?.title}
          </Button>
        </div>
      )}
    </div>
  );
}