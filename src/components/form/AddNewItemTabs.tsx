import { AddNewItemTopicKey } from '@/enum/TopicKeys.ts';
import TabButton from '@/shared/components/ui/tabs/TabButton.tsx';
import { useMemo, useState } from 'react';
import Tabs from '../../shared/components/ui/tabs/Tabs.tsx';
import { DeviceForm } from './DeviceForm.tsx';
import { GatewayForm } from './GatewayForm.tsx';

const topics = Object.values(AddNewItemTopicKey);
const topicLabels: Record<AddNewItemTopicKey, string> = {
  [AddNewItemTopicKey.GATEWAY_TAB]: 'Gateway',
  [AddNewItemTopicKey.DEVICE_TAB]: 'Device',
};

export default function AddNewItemTabs() {
  const [selectedTopic, setSelectedTopic] = useState<AddNewItemTopicKey>(
    AddNewItemTopicKey.GATEWAY_TAB,
  );

  const handleSelect = (topic: AddNewItemTopicKey) => {
    setSelectedTopic(topic);
  };

  const renderedContent = useMemo(() => {
    switch (selectedTopic) {
      case AddNewItemTopicKey.GATEWAY_TAB:
        return <GatewayForm />;
      case AddNewItemTopicKey.DEVICE_TAB:
        return <DeviceForm />;
      default:
        return null;
    }
  }, [selectedTopic]);

  return (
    <Tabs
      buttons={
        <>
          {topics.map((topic) => (
            <TabButton
              key={topic}
              type="button"
              isSelected={selectedTopic === topic}
              onClick={() => {
                handleSelect(topic);
              }}
            >
              {topicLabels[topic]}
            </TabButton>
          ))}
        </>
      }
    >
      <div>{renderedContent}</div>
    </Tabs>
  );
}
