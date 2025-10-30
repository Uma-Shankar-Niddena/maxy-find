import * as Popover from '@radix-ui/react-popover';
import { BsGrid } from 'react-icons/bs'; // Use BsGrid from react-icons


type ServiceKey = "chat" | "jobs" | "ecommerce" | "matrimony";

const services: { key: ServiceKey; title: string }[] = [
  { key: "chat", title: "Chat" },
  { key: "ecommerce", title: "E-Commerce" },
  { key: "jobs", title: "Jobs" },
  { key: "matrimony", title: "Matrimony" },
];

interface ServiceMenuProps {
  onSelect: (key: ServiceKey) => void;
}

export default function ServiceMenu({ onSelect }: ServiceMenuProps) {
  return (
    <Popover.Root>
      <Popover.Trigger className="p-2 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500">
        <BsGrid />
      </Popover.Trigger>

      <Popover.Content className="bg-white rounded-md shadow-md p-3 w-48">
        <div className="flex flex-col gap-2 z-1000">
          {services.map((service) => (
            <button
              key={service.key}
              onClick={() => onSelect(service.key)}
              style={{ zIndex: 9999 }}
              className="text-left px-3 py-2 rounded-md hover:bg-gray-100 focus:outline-none focus:bg-gray-100"
            >
              {service.title}
            </button>
          ))}
        </div>
        <Popover.Arrow className="fill-white" />
      </Popover.Content>
    </Popover.Root>
  );
}
