import MagnifyingGlassIcon from '@/assets/magnifying-glass.svg?react';
import SettingsIcon from '@/assets/settings-icon.svg?react';
import { cn } from '@/lib/utils';
import { useSearch } from '@/features/devices/hooks/useSearch';
import { useState } from 'react';

function NavBarSearchInput({ className, type = 'text', ...props }: React.ComponentProps<'input'>) {
  const [isFocused, setIsFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { searchResults } = useSearch(searchQuery);

  return (
    <div
      className={cn(
        'relative flex h-8 w-100 max-w-100 items-center justify-between gap-2 rounded-full border-1 bg-transparent px-2',
        isFocused ? 'border-grey' : 'border-grey-2',
        className,
      )}
    >
      <SettingsIcon className="ml-2 hover:cursor-pointer" />
      <input
        className="placeholder:text-grey w-full bg-transparent font-sans text-xs leading-6 font-semibold tracking-normal text-white outline-0"
        type={type}
        onFocus={() => {
          setIsFocused(true);
        }}
        onBlur={() => {
          setIsFocused(false);
        }}
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
        }}
        {...props}
      />
      <MagnifyingGlassIcon className="hover:cursor-pointer" />
      <div className="bg-grey-2 absolute top-8 right-8 left-8 z-[1000] overflow-hidden rounded-sm">
        {searchResults.map((hit) => (
          <button
            key={hit.objectID}
            className="text-grey hover:bg-primary-light w-full p-2 text-left hover:text-white"
            type="button"
            onClick={() => {
              // open the divice on the side panel
              // access deviceId form hit.objectID
            }}
          >
            {hit.name} ({hit.location.address})
          </button>
        ))}
      </div>
    </div>
  );
}

export default NavBarSearchInput;
