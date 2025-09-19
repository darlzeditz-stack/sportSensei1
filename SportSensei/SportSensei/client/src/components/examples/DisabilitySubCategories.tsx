import { useState } from 'react';
import { DisabilitySubCategories, DisabilityType } from '../DisabilitySubCategories';

export default function DisabilitySubCategoriesExample() {
  const [selectedSubCategory, setSelectedSubCategory] = useState<DisabilityType | undefined>();

  return (
    <div className="p-6">
      <DisabilitySubCategories
        onSubCategorySelect={(type) => {
          setSelectedSubCategory(type);
          console.log('Disability type selected:', type);
        }}
        selectedSubCategory={selectedSubCategory}
      />
    </div>
  );
}