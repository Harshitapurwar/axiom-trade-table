"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Token } from "@/types/token";
import { Button } from "@/components/ui/button";

export default function TokenModal({ token }: { token: Token }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 py-1">
          Buy
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content className="fixed bg-white text-black p-6 rounded-xl shadow-2xl top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[350px]">
          <Dialog.Title>
            <VisuallyHidden>{token.name} Modal</VisuallyHidden>
          </Dialog.Title>

          <h2 className="text-xl font-semibold mb-2">{token.name}</h2>
          <p className="text-gray-700 mb-3">Market Cap: ${token.marketCap.toLocaleString()}</p>

          <Dialog.Close className="underline text-blue-500 cursor-pointer">
            Close
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
