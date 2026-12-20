import { router } from "../trpc";
import { leadsRouter } from "./leads";

export const appRouter = router({
  leads: leadsRouter,
});

export type AppRouter = typeof appRouter;
