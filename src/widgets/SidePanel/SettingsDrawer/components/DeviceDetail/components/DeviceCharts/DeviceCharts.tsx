import { ChartSpecificityTopicKey } from '@/enum/TopicKeys';
import { useUser } from '@/features/authentication/hooks/useUser';
import { getUserDevices, subscribeToUserDevices } from '@/features/devices/api/firestore';
import CircuralGraphCard from '@/features/devices/components/CircuralGraphCard/CircuralGraphCard';
import LinearGraphCard from '@/features/devices/components/LinearGraphCard/LinearGraphCard';
import { DeviceType } from '@/features/devices/types/DeviceType';
import TabButton from '@/shared/components/ui/tabs/TabButton';
import Tabs from '@/shared/components/ui/tabs/Tabs';
import { useCircularMetrics } from '@/shared/hooks/useCircuralMetrics';
import { useFirestoreQuery } from '@/shared/hooks/useFirestoreQuery';
import { useLinearMetrics } from '@/shared/hooks/useLinearMetrics';
import { formatDate } from '@/shared/utils/formatDate';
import { useMemo, useState } from 'react';
import Charts from './components/Charts';
import DeleteConfirmationDialog from './components/DeleteConfirmationDialog';

const topics = Object.values(ChartSpecificityTopicKey);
const topicLabels: Record<ChartSpecificityTopicKey, string> = {
  [ChartSpecificityTopicKey.HOUR]: 'Hour',
  [ChartSpecificityTopicKey.TODAY]: 'Today',
  [ChartSpecificityTopicKey.WEEK]: 'Week',
};

const WEEK = 7 * 24 * 60 * 60 * 1000;
const DAY = 24 * 60 * 60 * 1000;
const timeNow = new Date();
const timeWeekAgo = new Date(timeNow.getTime() - WEEK);
const timeDayAgo = new Date(timeNow.getTime() - DAY);

interface DeviceChartsProps {
  device: DeviceType;
  handleCloseClick: (device: DeviceType) => void;
}

export default function DeviceCharts({ device, handleCloseClick }: DeviceChartsProps) {
  const { user } = useUser();

  const { data: userDevices = [] } = useFirestoreQuery<DeviceType[]>(
    ['userDevices', user?.uid ?? ''],
    () => getUserDevices(user?.uid ?? ''),
    (callback) => subscribeToUserDevices(user?.uid ?? '', callback),
  );

  const isDeviceInUserDevices = useMemo(() => {
    return userDevices.some((userDevice) => userDevice.id === device.id);
  }, [device.id, userDevices]);

  const [selectedTopic, setSelectedTopic] = useState<ChartSpecificityTopicKey>(
    ChartSpecificityTopicKey.HOUR,
  );

  const handleSelect = (topic: ChartSpecificityTopicKey) => {
    setSelectedTopic(topic);
  };

  const { metrics: linearHourlyMetrics } = useLinearMetrics({
    latitude: device.location.latitude,
    longitude: device.location.longitude,
    startDate: formatDate(timeDayAgo),
    endDate: formatDate(timeNow),
    granularity: 'hourly',
  });

  const { metrics: linearDailyMetrics } = useLinearMetrics({
    latitude: device.location.latitude,
    longitude: device.location.longitude,
    startDate: formatDate(timeWeekAgo),
    endDate: formatDate(timeNow),
    granularity: 'daily',
  });

  const { circularMetrics: circuralHourlyMetrics } = useCircularMetrics({
    latitude: device.location.latitude,
    longitude: device.location.longitude,
  });

  const renderedContent = useMemo(() => {
    switch (selectedTopic) {
      case ChartSpecificityTopicKey.HOUR:
        return (
          <>
            {circuralHourlyMetrics.map((metric) => (
              <CircuralGraphCard
                key={metric.title}
                title={metric.title}
                description={metric.description}
                rating={metric.rating}
                maxValue={metric.maxValue}
              />
            ))}
          </>
        );
      case ChartSpecificityTopicKey.TODAY:
        return (
          <>
            {linearHourlyMetrics.map((metric) => (
              <LinearGraphCard
                key={metric.valueKey}
                title={metric.title}
                description={metric.description}
                data={metric.data}
                valueKey={metric.valueKey}
                graphColor="#FF5C00"
                referralValue={metric.referralValue}
                timeGranularity="hourly"
              />
            ))}
          </>
        );
      case ChartSpecificityTopicKey.WEEK:
        return (
          <>
            {linearDailyMetrics.map((metric) => (
              <LinearGraphCard
                key={metric.valueKey}
                title={metric.title}
                description={metric.description}
                data={metric.data}
                valueKey={metric.valueKey}
                graphColor="#FF5C00"
                referralValue={metric.referralValue}
                timeGranularity="daily"
              />
            ))}
          </>
        );
      default:
        return null;
    }
  }, [circuralHourlyMetrics, linearDailyMetrics, linearHourlyMetrics, selectedTopic]);

  return (
    <div>
      <Tabs
        styles="lg:w-full"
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
        <Charts>{renderedContent}</Charts>
      </Tabs>

      {isDeviceInUserDevices && (
        <DeleteConfirmationDialog
          device={device}
          handleAcceptClick={() => {
            handleCloseClick(device);
          }}
        />
      )}
    </div>
  );
}
