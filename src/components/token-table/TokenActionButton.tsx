"use client";
import { Token } from "@/types/token";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import * as Dialog from "@radix-ui/react-dialog";

export default function TokenActionButton({ token }: { token: Token }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 py-1">
          Buy
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content className="fixed bg-white text-black p-6 rounded-md top-[35%] left-[50%] -translate-x-1/2 w-[360px] shadow-lg">
          <Dialog.Title className="font-semibold text-lg mb-3">{token.name}</Dialog.Title>
          <p>Buy functionality coming next...</p>
          <Dialog.Close className="mt-6 text-blue-500 underline cursor-pointer">
            Close
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

