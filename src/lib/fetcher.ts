// import axios from "axios";
// import { Token } from "@/types/token";

// export const fetchTokens = async (): Promise<Token[]> => {
//   const res = await axios.get<Token[]>("/api/tokens");
//   return res.data;
// };
import axios from "axios";
import { Token } from "@/types/token";

export const fetchTokens = async (): Promise<Token[]> => {
  const res = await axios.get("/api/live-tokens");
  return res.data as Token[];
};
