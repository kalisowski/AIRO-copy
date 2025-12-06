import BroadcastIcon from '@/assets/broadcast-icon.svg?react';
import ArrowIcon from '@/assets/arrow-icon.svg?react';
import { GatewayType } from '@/features/devices/types/GatewayType';

interface GatewayListItemProps {
  gateway: GatewayType;
}

function GatewayListItem({ gateway }: GatewayListItemProps) {
  return (
    <div className="bg-background-light relative flex cursor-pointer items-center gap-5 rounded-xs p-2">
      <div className="bg-primary flex h-15 w-15 items-center justify-end rounded-full">
        <BroadcastIcon className="h-10 w-auto translate-x-2" />
      </div>
      <div>
        <p className="text-white">{gateway.name}</p>
        <p className="text-grey text-sm">{gateway.key}</p>
      </div>
      <ArrowIcon className="absolute right-5 h-4 w-auto rotate-z-270 sm:hidden" />
    </div>
  );
}

export default GatewayListItem;
