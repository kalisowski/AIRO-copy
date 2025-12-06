import * as TogglePrimitive from '@radix-ui/react-toggle';

function NavbarToggle({ ...props }: React.ComponentProps<typeof TogglePrimitive.Root>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={`border-grey data-[state=on]:bg-primary data-[state=on]:border-accent flex h-8 w-15 items-center justify-start rounded-full border-1 px-2 transition-all ease-in-out data-[state=on]:justify-end`}
      {...props}
    >
      <div className="bg-grey-3 h-5 w-5 rounded-full" />
    </TogglePrimitive.Root>
  );
}

export default NavbarToggle;
