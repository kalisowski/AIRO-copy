import { useMemo } from 'react';
import Tabs from '../../shared/components/ui/tabs/Tabs.tsx';
import TabButton from '@/shared/components/ui/tabs/TabButton.tsx';
import { DataFormatTopicKey } from '@/enum/TopicKeys.ts';
import { JsonFormatFields } from '@/components/form/JsonFormatFields.tsx';
import { Label } from '@/shared/components/ui/input/shadcn-components/label.tsx';

interface DataFormatTabsProps {
  value: DataFormatTopicKey;
  onChange: (val: DataFormatTopicKey) => void;
}
const dataFormatLabel = 'Data format';
const topics = Object.values(DataFormatTopicKey);
const topicLabels: Record<DataFormatTopicKey, string> = {
  [DataFormatTopicKey.JSON_VALUE_TAB]: 'JSON Value',
  [DataFormatTopicKey.SINGLE_VALUE_TAB]: 'Single Value',
};

export default function DataFormatTabs({ value, onChange }: DataFormatTabsProps) {
  const renderedContent = useMemo(() => {
    switch (value) {
      case DataFormatTopicKey.JSON_VALUE_TAB:
        return <JsonFormatFields />;
      case DataFormatTopicKey.SINGLE_VALUE_TAB:
        return <></>;
    }
  }, [value]);

  return (
    <>
      <Label>{dataFormatLabel}</Label>
      <Tabs
        buttons={
          <>
            {topics.map((topic) => (
              <TabButton
                key={topic}
                type="button"
                className="h-8.5 px-4 py-1.5"
                isSelected={value === topic}
                onClick={() => {
                  onChange(topic);
                }}
              >
                {topicLabels[topic]}
              </TabButton>
            ))}
          </>
        }
      >
        <div className="space-y-2 pt-2 lg:space-y-3 lg:pt-3">{renderedContent}</div>
      </Tabs>
    </>
  );
}
