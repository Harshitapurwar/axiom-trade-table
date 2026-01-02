import { useQuery } from "@tanstack/react-query";
import { fetchTokens } from "@/lib/fetcher";
import { Token } from "@/types/token";

export const useTokens = () => {
  return useQuery<Token[]>({
    queryKey: ["tokens"],
    queryFn: fetchTokens
  });
};
