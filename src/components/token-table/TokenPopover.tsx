"use client";
import * as Popover from "@radix-ui/react-popover";
import { Token } from "@/types/token";

export default function TokenPopover({ token }: { token: Token }) {
  return (
    <Popover.Root>
      <Popover.Trigger className="text-gray-400 hover:text-white text-xs underline">
        info
      </Popover.Trigger>
      <Popover.Content className="bg-white text-black rounded-md p-3 shadow-xl text-xs w-44">
        <p>{token.name} — {token.symbol}</p>
        <p className="text-gray-600">Holders: {token.holders}</p>
        <p className="text-gray-600">Volume: ${token.volume.toLocaleString()}</p>
      </Popover.Content>
    </Popover.Root>
  );
}
